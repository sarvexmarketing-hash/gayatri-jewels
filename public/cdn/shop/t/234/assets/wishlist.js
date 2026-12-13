function getLocalList(key) {
    if (!window.givaProductLists) return [];
    return window.givaProductLists.handles(key);
}

function productIdFrom(button, explicitId) {
    if (explicitId) return String(explicitId);
    if (button && button.getAttribute) return button.getAttribute("data-productId") || "";
    return "";
}

function shopifyWishlistUserId() {
    return window.__st && window.__st.cid ? String(window.__st.cid) : "";
}

let customWishlistUserId = "";

function cartUserFromWishlistHome(data) {
    const cart = data && data.data && data.data.cart;
    return cart && cart.user ? cart.user : null;
}

async function customCartWishlistUser() {
    if (window.shopifyGeneratesRefCookie === true) return null;
    if (typeof fetchCustomCartOnce !== "function") return null;
    let data = null;
    try {
        data = await fetchCustomCartOnce();
    } catch (err) {
        data = null;
    }
    let user = cartUserFromWishlistHome(data);
    if (!user || user.is_logged_in !== true) {
        cartHomePromise = null;
        if (typeof fetchCustomCart === "function") {
            try {
                data = await fetchCustomCart();
            } catch (err) {
                data = null;
            }
            user = cartUserFromWishlistHome(data);
        }
    }
    if (!user || user.is_logged_in !== true || !user.id) return null;
    return user;
}

function wishlistItemsFrom(body) {
    const data = body && body.data;
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.products)) return data.products;
    if (data && Array.isArray(data.items)) return data.items;
    return [];
}

function wishlistUserId() {
    return shopifyWishlistUserId() || customWishlistUserId;
}

async function updateCounter() {
    const list = wishlistUserId() ? loggedInUserWishList : getLocalList("wishlistObj");
    if (list.length > 0) {
        document.querySelectorAll("#wishlistCounter").forEach((counter) => {
            counter.style.display = "flex";
            counter.querySelector(".wishlist-header-counter").innerHTML = list.length;
        });
    } else {
        document.querySelectorAll("#wishlistCounter").forEach((counter) => {
            counter.style.display = "none";
        });
    }
}

loggedInUserWishList = [];
loggedInUserViewedList = [];

customElements.get("wishlist-counter") ||
    customElements.define(
        "wishlist-counter",
        class extends HTMLElement {
            constructor() {
                super();
                this.loadCount();
            }

            async loadCount() {
                if (shopifyWishlistUserId()) {
                    this.mergeWishlists();
                    return;
                }
                const user = await customCartWishlistUser();
                if (!user) {
                    updateCounter();
                    return;
                }
                customWishlistUserId = String(user.id);
                await this.loadCustomWishlist(customWishlistUserId);
            }

            async loadCustomWishlist(userId) {
                try {
                    const refId = typeof waitForCustomCartRefId === "function" ? await waitForCustomCartRefId() : "";
                    if (!refId) {
                        updateCounter();
                        return;
                    }
                    const response = await fetch(
                        "https://prod-bifrost.giva-api.com/api/catalog/wishlist?user_id=" + encodeURIComponent(userId), {
                            headers: {
                                ref_access_token: refId
                            },
                            cache: "no-store"
                        },
                    );
                    const body = await response.json();
                    loggedInUserWishList = wishlistItemsFrom(body);
                } catch (err) {
                    loggedInUserWishList = [];
                }
                updateCounter();
            }

            async mergeWishlists() {
                const userId = wishlistUserId();
                if (!userId) {
                    updateCounter();
                    return;
                }
                const fetchWishlist = async () => {
                    const response = await fetch(
                        "https://api.givadiva.co/v2/omnichannel/getWishlist?user_shopify_id=" + userId,
                    );
                    return (await response.json()).data;
                };
                const fetchViewed = async () => {
                    const response = await fetch(
                        "https://api.givadiva.co/v2/omnichannel/viewedProducts?user_shopify_id=" + userId,
                    );
                    return (await response.json()).data;
                };
                [loggedInUserWishList, loggedInUserViewedList] = await Promise.all([
                    fetchWishlist(),
                    fetchViewed(),
                ]);
                if (!Array.isArray(loggedInUserWishList)) loggedInUserWishList = [];
                if (!Array.isArray(loggedInUserViewedList)) loggedInUserViewedList = [];
                const localHandles = getLocalList("wishlistObj");
                const serverHandles = loggedInUserWishList;
                const missing = localHandles.filter((handle) => !serverHandles.includes(handle));
                if (missing.length === 0) {
                    updateCounter();
                    return;
                }
                const merged = serverHandles.concat(missing);
                for (const handle of missing) {
                    await fetch("https://api.givadiva.co/v2/omnichannel/addToWishlist", {
                        method: "POST",
                        body: JSON.stringify({
                            user_shopify_id: "" + userId,
                            handle: handle,
                        }),
                        headers: {
                            "Content-Type": "application/json"
                        },
                    }).then((response) => {
                        console.log(response);
                    });
                }
                window.givaProductLists.set("wishlistObj", merged);
                loggedInUserWishList = merged;
                updateCounter();
                if (window.location.href === "https://www.giva.co/pages/wishlist") {
                    window.location.reload();
                }
            }
        },
    );

customElements.get("manage-wishlist") ||
    customElements.define(
        "manage-wishlist",
        class extends HTMLElement {
            constructor() {
                super();
                this.btn = this.querySelector(".heart") || this.querySelector(".product-heart");
                this.btn.addEventListener("click", this.manageWishlist.bind(this, this.btn));
                this.preFillWishList(this.btn);
            }

            changeTooltip(button) {
                const filled = button.querySelectorAll(".heart-fill")[0];
                if (Array.from(button.classList).includes("product-heart") && filled.style.display === "flex") {
                    button.setAttribute("data-tooltip", "Remove from wishlist");
                } else {
                    button.setAttribute("data-tooltip", "Add to wishlist");
                }
            }

            async preFillWishList(button) {
                const handle = button.id;
                const productId = button.getAttribute("data-productId") || "";
                if (__st.cid) {
                    if (loggedInUserWishList.includes(handle)) {
                        this.swapWishlistBtn(button, "heart-no-fill", "heart-fill");
                    } else {
                        this.swapWishlistBtn(button, "heart-fill", "heart-no-fill");
                    }
                } else if (window.givaProductLists) {
                    const match = window.givaProductLists
                        .get("wishlistObj")
                        .find((item) => item.handle === handle);
                    if (match) {
                        if (productId && !match.id) {
                            window.givaProductLists.upsert("wishlistObj", {
                                handle: handle,
                                id: productId
                            });
                        }
                        this.swapWishlistBtn(button, "heart-no-fill", "heart-fill");
                    } else {
                        this.swapWishlistBtn(button, "heart-fill", "heart-no-fill");
                    }
                } else {
                    this.swapWishlistBtn(button, "heart-fill", "heart-no-fill");
                }
                this.changeTooltip(this.btn);
            }

            async manageWishlist(button) {
                const handle = button.id;
                if (button.getElementsByClassName("heart-fill")[0].style.display === "flex") {
                    this.removeFromWishlist(handle, button);
                    return;
                }
                fireAddToWishlistEvent(
                    button.dataset.productid,
                    document.querySelector("delivery-time #time1") ?
                    document.querySelector("delivery-time #time1").textContent :
                    "",
                    button.dataset.sku,
                    button.dataset.title,
                    button.dataset.price,
                );
                this.moveToWishlist(handle, button);
            }

            async moveToWishlist(handle, button, productId) {
                if (__st.cid) {
                    await fetch("https://api.givadiva.co/v2/omnichannel/addToWishlist", {
                        method: "POST",
                        body: JSON.stringify({
                            user_shopify_id: "" + __st.cid,
                            handle: handle,
                        }),
                        headers: {
                            "Content-Type": "application/json"
                        },
                    }).then(() => {
                        if (button !== "") {
                            if (button.getElementsByClassName("heart-fill")[0].style.display === "flex") {
                                this.swapWishlistBtn(button, "heart-fill", "heart-no-fill");
                            } else {
                                this.swapWishlistBtn(button, "heart-no-fill", "heart-fill");
                            }
                            this.changeTooltip(button);
                        }
                        loggedInUserWishList.push(handle);
                        updateCounter();
                    });
                    await fetch("https://api.giva.co/storeWishlistInContlo", {
                            method: "POST",
                            body: JSON.stringify({
                                email: customerDetails.email,
                                phone: customerDetails.phone,
                                product_id: button.getAttribute("data-productId"),
                                variant_id: button.getAttribute("data-variantId"),
                                first_name: customerDetails.first_name,
                                last_name: customerDetails.last_name,
                            }),
                            headers: {
                                "Content-Type": "application/json"
                            },
                        })
                        .then((response) => response.json())
                        .then((data) => {
                            console.log(data);
                        })
                        .catch((error) => {
                            console.log(error);
                        });
                    return;
                }

                const list = getLocalList("wishlistObj");
                if (list.indexOf(handle) === -1 && window.givaProductLists) {
                    window.givaProductLists.upsert("wishlistObj", {
                        handle: handle,
                        id: productIdFrom(button, productId),
                    });
                    updateCounter();
                    if (button !== "") {
                        this.swapWishlistBtn(button, "heart-no-fill", "heart-fill");
                        this.changeTooltip(button);
                    }
                }
            }

            async removeFromWishlist(handle, button) {
                if (__st.cid) {
                    await fetch("https://api.givadiva.co/v2/omnichannel/removeFromWishlist", {
                        method: "DELETE",
                        body: JSON.stringify({
                            user_shopify_id: "" + __st.cid,
                            handle: handle,
                        }),
                        headers: {
                            "Content-Type": "application/json"
                        },
                    }).then(() => {
                        if (button !== "") {
                            if (button.getElementsByClassName("heart-fill")[0].style.display === "flex") {
                                this.swapWishlistBtn(button, "heart-fill", "heart-no-fill");
                            } else {
                                this.swapWishlistBtn(button, "heart-no-fill", "heart-fill");
                            }
                            this.changeTooltip(button);
                        }
                        const index = loggedInUserWishList.indexOf(handle);
                        if (index !== -1) loggedInUserWishList.splice(index, 1);
                        updateCounter();
                    });
                    return;
                }

                if (window.givaProductLists) window.givaProductLists.remove("wishlistObj", handle);
                updateCounter();
                if (button !== "") {
                    this.swapWishlistBtn(button, "heart-fill", "heart-no-fill");
                    this.changeTooltip(button);
                }
            }

            swapWishlistBtn(button, hideClass, showClass) {
                button.getElementsByClassName(hideClass)[0].style.display = "none";
                button.getElementsByClassName(showClass)[0].style.display = "flex";
            }
        },
    );

customElements.get("wish-view-list") ||
    customElements.define(
        "wish-view-list",
        class extends HTMLElement {
            constructor() {
                super();
                if (__st.cid) this.mergeRecentlyViewedLists();
                this.getWishList();
                document
                    .getElementById("recently-viewed")
                    .addEventListener("click", this.getRecentlyViewedList.bind(this));
                document.getElementById("my-wishlist").addEventListener("click", this.getWishList.bind(this));
                this.querySelector("#share-wishlist").addEventListener("click", this.shareWishlist.bind(this));
                document.getElementById("dialog-button-1").addEventListener("click", async () => {
                    await this.deleteWishItem(document.getElementById("delete-dialog").classList[0]);
                    document.getElementById("delete-dialog").style.display = "none";
                });
                document.getElementById("dialog-button-2").addEventListener("click", () => {
                    document.getElementById("delete-dialog").style.display = "none";
                });
            }

            async mergeRecentlyViewedLists() {
                window.onload = () => {
                    setTimeout(async () => {
                        const localHandles = getLocalList("recentlyViewedObj");
                        const serverHandles = loggedInUserViewedList;
                        const missing = localHandles.filter((handle) => !serverHandles.includes(handle));
                        if (missing.length === 0) return;
                        const merged = serverHandles.concat(missing);
                        for (const handle of missing) {
                            await fetch("https://api.givadiva.co/v2/omnichannel/productView", {
                                method: "POST",
                                body: JSON.stringify({
                                    user_shopify_id: "" + __st.cid,
                                    handle: handle,
                                }),
                                headers: {
                                    "Content-Type": "application/json"
                                },
                            }).then((response) => {
                                console.log(response);
                            });
                        }
                        window.givaProductLists.set("recentlyViewedObj", merged);
                        loggedInUserViewedList = merged;
                    }, 1000);
                };
            }

            swapActiveOption(inactiveId, activeId) {
                document.getElementById(inactiveId).classList.remove("wish-active-header");
                document.getElementById(activeId).classList.add("wish-active-header");
            }

            loadList(hiddenId, visibleId) {
                document.getElementById("reco-loader").style.display = "flex";
                document.getElementById(hiddenId + "-content").style.display = "none";
                document.getElementById(visibleId + "-content").style.display = "block";
                document.getElementById("wish-items").style.display = "none";
                document.getElementsByClassName("empty-wishlist")[0].style.display = "none";
                document.getElementById("recently-viewed-items").style.display = "none";
                document.getElementsByClassName("empty-recently-viewed-list")[0].style.display = "none";
                document.getElementsByClassName("section-collection-list")[0].style.display = "none";
            }

            delay(ms) {
                return new Promise((resolve) => setTimeout(resolve, ms));
            }

            async getWishList() {
                this.swapActiveOption("recently-viewed", "my-wishlist");
                this.loadList("recently-viewed", "wishlist");
                document.getElementsByClassName("wish-items-list")[0].innerHTML = "";
                const listEl = document.getElementsByClassName("wish-items-list")[0];
                if (loggedInUserWishList.length === 0) await this.delay(1000);
                const handles = __st.cid ? loggedInUserWishList : getLocalList("wishlistObj");
                if (handles.length === 0) {
                    this.showEmptyList("wishlist");
                    return;
                }
                Promise.allSettled(
                    handles.map((handle) =>
                        fetch(`/products/${handle}?view=wishlist`)
                        .then((response) => response.text())
                        .then((markup) => {
                            const doc = new DOMParser().parseFromString(markup, "text/html");
                            const card = doc.documentElement.querySelector(".wishlist-template-card");
                            return card ? card.innerHTML : null;
                        }),
                    ),
                ).then((cards) => {
                    const filled = cards.filter((card) => card.value != null);
                    if (filled.length === 0) {
                        this.showEmptyList("wishlist");
                        return;
                    }
                    filled.reverse();
                    document.getElementById("wish-items").style.display = "flex";
                    document.getElementById("reco-loader").style.display = "none";
                    filled.forEach((card, index) => {
                        listEl.innerHTML += `<li class="grid__item scroll-trigger animate--slide-in" style="--animation-order: ${index + 1};">${card.value}</li>`;
                    });
                    this.delBtn = this.querySelectorAll(".delete-wishItem");
                    this.delBtn.forEach((button) => {
                        button.addEventListener("click", this.deleteWishItemPopUp.bind(this, button.parentNode.id));
                    });
                    listEl.querySelectorAll("li").forEach((item) => {
                        executeScripts(item);
                    });
                });
            }

            showEmptyList(which) {
                if (which === "wishlist") {
                    document.getElementsByClassName("empty-wishlist")[0].style.display = "flex";
                } else {
                    document.getElementsByClassName("empty-recently-viewed-list")[0].style.display = "flex";
                }
                document.getElementsByClassName("section-collection-list")[0].style.display = "block";
                document.getElementById("reco-loader").style.display = "none";
            }

            deleteWishItemPopUp(handle) {
                document.getElementById("delete-dialog").style.display = "flex";
                document.getElementById("delete-dialog").setAttribute("class", handle);
            }

            async deleteWishItem(handle) {
                if (__st.cid) {
                    await fetch("https://api.givadiva.co/v2/omnichannel/removeFromWishlist", {
                        method: "DELETE",
                        body: JSON.stringify({
                            user_shopify_id: "" + __st.cid,
                            handle: handle,
                        }),
                        headers: {
                            "Content-Type": "application/json"
                        },
                    }).then(async (response) => {
                        console.log(response);
                        const index = loggedInUserWishList.indexOf(handle);
                        if (index !== -1) loggedInUserWishList.splice(index, 1);
                        await this.deleteLocalWishItem(handle);
                    });
                    return;
                }
                await this.deleteLocalWishItem(handle);
            }

            async deleteLocalWishItem(handle) {
                if (window.givaProductLists) {
                    const handles = getLocalList("wishlistObj");
                    if (handles.indexOf(handle) > -1) window.givaProductLists.remove("wishlistObj", handle);
                }
                await this.getWishList();
                updateCounter();
            }

            async getRecentlyViewedList() {
                this.swapActiveOption("my-wishlist", "recently-viewed");
                this.loadList("wishlist", "recently-viewed");
                const listEl = document.getElementsByClassName("recently-viewed-items-list")[0];
                listEl.innerHTML = "";
                const handles = __st.cid ? loggedInUserViewedList : getLocalList("recentlyViewedObj");
                if (handles.length === 0) {
                    this.showEmptyList("recentList");
                    return;
                }
                Promise.allSettled(
                    handles.map((handle) =>
                        fetch(`/products/${handle}?view=card`)
                        .then((response) => response.text())
                        .then((markup) => {
                            const doc = new DOMParser().parseFromString(markup, "text/html");
                            const card = doc.documentElement.querySelector(".template-card");
                            return card ? card.innerHTML : null;
                        }),
                    ),
                ).then((cards) => {
                    const filled = cards.filter((card) => card.value != null);
                    if (filled.length === 0) {
                        this.showEmptyList("recentList");
                        return;
                    }
                    document.getElementById("reco-loader").style.display = "none";
                    document.getElementById("recently-viewed-items").style.display = "flex";
                    filled.forEach((card, index) => {
                        listEl.innerHTML += `<li class="grid__item scroll-trigger animate--slide-in" style="--animation-order: ${index + 1};">${card.value}</li>`;
                    });
                });
            }

            async shareWishlist() {
                if (__st.cid) {
                    const url = "https://www.giva.co/pages/view-wishlist?user_id=" + __st.cid;
                    navigator.share({
                        url: url,
                        title: "View Wishlist"
                    });
                    return;
                }
                document.getElementById("login-dialog").style.display = "flex";
                document.getElementById("dialog-close").addEventListener("click", () => {
                    document.getElementById("login-dialog").style.display = "none";
                });
                document.getElementById("forgot-password").addEventListener("click", () => {
                    document.getElementById("main-recover").style.display = "block";
                    document.getElementById("main-login-content").style.display = "none";
                });
                document.getElementById("cancel-reset").addEventListener("click", () => {
                    document.getElementById("main-recover").style.display = "none";
                    document.getElementById("main-login-content").style.display = "block";
                });
            }
        },
    );