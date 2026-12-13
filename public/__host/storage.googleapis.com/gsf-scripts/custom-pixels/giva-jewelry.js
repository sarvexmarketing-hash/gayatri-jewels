if (typeof gsf_customer_privacy !== 'undefined') {

    if (typeof gsf_analytics == 'undefined') {
        gsf_analytics = {};
    }
    if (typeof gsf_init == 'undefined') {
        gsf_init = {};
    }

    let fb_data_processing_options = {};
    window.dataLayer = window.dataLayer || [];
    (function simpCaptureFirstTouchPoint() {
        const KEY = 'gsf_first_touch';
        // console.log('First Touch Data From Custom Pixel...', sessionStorage.getItem(KEY));
        // console.log('URL ...', gsf_init.context.document.location.href);
        // already stored
        if (sessionStorage.getItem(KEY)) return;
        const href = gsf_init.context.document.location.href || '';
        const utm = simpGetTouchPoints(href);
        // if any marketing param exists
        if (Object.values(utm).some(Boolean)) {
            sessionStorage.setItem(KEY, JSON.stringify(utm));
        }
    })();

    function gsfParseQS(q) {
        const o = {};
        if (!q) return o;
        if (q[0] === '?') q = q.slice(1);
        q.split('&').forEach(p => {
            if (!p) return;
            const i = p.indexOf('=');
            const k = decodeURIComponent(p.slice(0, i < 0 ? p.length : i) || '');
            const v = i < 0 ? '' : decodeURIComponent(p.slice(i + 1) || '');
            if (k) o[k] = v;
        });
        return o;
    }

    function simpGetTouchPoints(url) {
        try {
            const u = new URL(url),
                q = gsfParseQS(u.search);
            // console.log('**** simpGetTouchPoints *******',u);
            return {
                utm_source: q.utm_source || '',
                utm_medium: q.utm_medium || '',
                utm_campaign: q.utm_campaign || '',
                utm_term: q.utm_term || '',
                utm_content: q.utm_content || '',
                gclid: q.gclid || '',
                gbraid: q.gbraid || '',
                wbraid: q.wbraid || '',
                msclkid: q.msclkid || '',
                fbclid: q.fbclid || '',
                ttclid: q.ttclid || '',
                li_fat_id: q.li_fat_id || '',
                twclid: q.twclid || ''
            };
        } catch {
            return {};
        }
    }

    function getFirstTouchPageLocation(consent) {
        const gsf_is_first_touch_allowed = false;
        // Store-level gate — only proceed for allowed stores
        if (!gsf_is_first_touch_allowed) {
            return {};
        }

        if (!consent.analytics_storage) {
            return {};
        }
        if (sessionStorage.getItem('gsf_page_location_sent')) {
            return {};
        }
        let touchData = sessionStorage.getItem('gsf_first_touch');
        let pageUrl = gsf_init.context.document.location.href;
        if (touchData) {
            try {
                let params = JSON.parse(touchData);
                let url = new URL(pageUrl);
                Object.keys(params).forEach(function(key) {
                    if (params[key] && params[key].trim() !== '') {
                        url.searchParams.set(key, params[key]);
                    }
                });
                pageUrl = url.toString();
            } catch (e) {}
        }
        sessionStorage.setItem('gsf_page_location_sent', '1');
        return {
            page_location: pageUrl
        };
    }

    window.uetq = window.uetq || [];

    let gsf_page_type = '';

    let gsf_bing_page_visit = true;


    function gtag() {
        dataLayer.push(arguments);
    }

    var gsfCustomGenerateProductItemsIds = function(items, type = 'google') {
        var gsf_pids = [];
        for (var gsf_item_i = 0; gsf_item_i < items.length; gsf_item_i++) {
            var gsf_item = items[gsf_item_i];
            const gsf_variant_item = gsf_item.merchandise || gsf_item.variant || gsf_item;
            var gsf_items = {
                product_id: gsf_variant_item.product.id,
                variant_id: gsf_variant_item.id,
                sku: gsf_variant_item.sku
            };
            var gsf_pid = gsfCustomGenerateProductItemsId(gsf_items, type);
            if (gsf_pid) {
                if (type == 'google_drms') {
                    gsf_pids.push({
                        'id': gsf_pid,
                        'value': gsf_variant_item.price.amount,
                        'currency': gsf_variant_item.price.currencyCode,
                        'google_business_vertical': 'retail'
                    });
                } else if (type == 'google_drm') {
                    gsf_pids.push({
                        'id': gsf_pid,
                        'google_business_vertical': 'retail'
                    });
                } else {
                    gsf_pids.push(gsf_pid);
                }
            }
        }
        return gsf_pids;
    };

    var gsfCustomGenerateProductItemsId = function(items, channel = 'google') {
        var bing_sku_as_product_id = '0';
        var gsf_item_pid = 'shopify_IN' + '_' + items.product_id + '_' + items.variant_id;
        if (channel == 'bing' && bing_sku_as_product_id != -1) {
            if (parseInt('0') === 1) {
                gsf_item_pid = items.sku;
            } else if (parseInt('0') === 2) {
                gsf_item_pid = items.variant_id;
            } else if (parseInt('0') === 3) {
                gsf_item_pid = items.product_id + '_' + items.variant_id;
            }
        } else {
            if (parseInt('1') === 1) {
                gsf_item_pid = items.sku;
            } else if (parseInt('1') === 2) {
                gsf_item_pid = items.variant_id;
            } else if (parseInt('1') === 3) {
                gsf_item_pid = items.product_id + '_' + items.variant_id;
            }
        }
        return gsf_item_pid;
    };

    var gsfGetShopCurrency = function(items) {
        var gsf_shop_currency = '';
        if (typeof items != 'undefined' && items.shop_currency != '') {
            gsf_shop_currency = items.shop_currency;
        }
        return gsf_shop_currency;
    };

    var gsfCustomGetShopProductData = function(items, type) {
        var gsf_shop_pdata = '';
        var gsf_shop_pids = [];
        for (var i = 0; i < items.length; i++) {
            var gsf_item = items[i];
            if (type == 'name' || type == 'title') {
                var gsf_shop_pdata = (type == 'title') ? gsf_item.product_title : gsf_item.name;
            } else if (type == 'category') {
                var gsf_shop_pdata = gsf_item.category;
            } else if (type == 'product_id') {
                var gsf_shop_pdata = gsf_item.product_id || '';
            } else if (type == 'variant_id') {
                var gsf_shop_pdata = gsf_item.variant_id || '';
            } else if (type == 'sku') {
                var gsf_shop_pdata = gsf_item.sku || '';
            } else if (type == 'vendor') {
                var gsf_shop_pdata = gsf_item.brand || '';
            } else if (type == 'type') {
                var gsf_shop_pdata = gsf_item.category || '';
            } else if (type == 'variant_title') {
                var gsf_shop_pdata = gsf_item.variant || '';
            } else if (type == 'id') {
                gsf_shop_pids.push(gsf_item.variant ? .product ? .id || gsf_item.product.id);
            } else if (type == 'v_id') {
                gsf_shop_pids.push(gsf_item.variant_id);
            }
        }
        return (type == 'id' || type == 'v_id') ? gsf_shop_pids : gsf_shop_pdata;
    };

    function gsfGetLineItems(items, channel = 'google') {
        var gsf_product_items = [];
        for (var gsf_item_i in items) {
            var gsf_item = items[gsf_item_i];
            var gsf_product_item = {};
            const gsf_variant = gsf_item.merchandise || gsf_item.variant || gsf_item;
            const gsf_product = gsf_item.merchandise ? .product || gsf_item.variant ? .product || gsf_item.product;

            var gsf_items = {
                product_id: gsf_product.id,
                variant_id: gsf_variant.id,
                sku: gsf_variant.sku
            };

            //checkout_started, payment_info_submitted, checkout_completed
            if (channel == 'google') {
                var gsf_p_item_id = gsfCustomGenerateProductItemsId(gsf_items);
                if (gsf_item.variant.product) {
                    gsf_product_item.id = gsf_p_item_id;
                }
                if (gsf_item.variant.price) {
                    gsf_product_item.price = gsf_item.variant.price.amount;
                }
                if (gsf_item.quantity) {
                    gsf_product_item.quantity = gsf_item.quantity;
                }
            } else if (channel == 'bing') {
                var gsf_p_item_id = gsfCustomGenerateProductItemsId(gsf_items, 'bing');
                if (gsf_item.variant.product) {
                    gsf_product_item.id = gsf_p_item_id;
                }
                if (gsf_item.variant.price) {
                    gsf_product_item.price = gsf_item.variant.price.amount;
                }
                if (gsf_item.quantity) {
                    gsf_product_item.quantity = gsf_item.quantity;
                }
            } else if (channel == 'pinterest') {
                if (gsf_product) {
                    gsf_product_item.product_id = gsf_product.id;
                    gsf_product_item.product_name = gsf_product.title;
                    gsf_product_item.product_brand = gsf_product.vendor;
                    gsf_product_item.product_category = gsf_product.type;
                }
                if (gsf_variant) {
                    gsf_product_item.product_variant_id = gsf_variant.id;
                    gsf_product_item.product_variant = gsf_variant.title;
                }
                if (gsf_variant.price) {
                    gsf_product_item.product_price = gsf_variant.price.amount;
                }
                if (gsf_item.quantity) {
                    gsf_product_item.product_quantity = gsf_item.quantity;
                }
            } else if (channel == 'google_analytics') {
                var gsf_p_item_id = gsfCustomGenerateProductItemsId(gsf_items);
                if (gsf_variant.product) {
                    gsf_product_item.item_id = gsf_p_item_id;
                    gsf_product_item.item_name = gsf_product.title;
                    gsf_product_item.item_brand = gsf_product.vendor;
                    gsf_product_item.item_category = gsf_product.type;
                }
                if (gsf_variant) {
                    gsf_product_item.item_variant = gsf_variant.title;
                }
                if (gsf_variant.price) {
                    gsf_product_item.price = gsf_variant.price.amount;
                }
                if (gsf_item.quantity) {
                    gsf_product_item.quantity = gsf_item.quantity;
                }
            }
            gsf_product_items.push(gsf_product_item);
        }
        return gsf_product_items;
    }


    function gsfGetItemsDiscounts(items) {
        var gsf_items_discount = [];
        for (var gsf_item_i in items) {
            var gsf_item = items[gsf_item_i];
            var gsf_item_discount = {};

            var gsf_discount_allocations = gsf_item.discountAllocations;
            for (var gsf_item_j in gsf_discount_allocations) {
                var gsf_discount_allocation = gsf_discount_allocations[gsf_item_j];
                if (gsf_discount_allocation.amount) {
                    gsf_item_discount = gsf_discount_allocation.amount;
                }
            }
            if (Object.keys(gsf_item_discount).length > 0) {
                gsf_items_discount.push(gsf_item_discount);
            }
        }
        return gsf_items_discount;
    }

    function gsfCallAWS(gsf_aws_data, gsf_aws_url) {
        var gsf_aws_data_payload = JSON.stringify({
            'MessageBody': gsf_aws_data
        });
        fetch(gsf_aws_url, {
            method: 'PUT',
            body: gsf_aws_data_payload,
            keepalive: true,
        }).then(response => {
            //console.log('AWS this_responseText: ', JSON.stringify(response));
        }).catch((exception) => {
            console.log('error:', exception.message);
        });
    }

    function gsfCallCustomPurchase(event, fbp, fbc, shopify_sa_p) {

        let gsf_custom_purchase_log = {};

        var is_submit_subtotal = 0;
        var bing_is_submit_subtotal = 0;
        var ga4_is_submit_subtotal = 0;

        var gsf_shopify_data = event.data || '';
        var gsf_shopify_data_checkout = gsf_shopify_data.checkout || '';

        var gsf_shopify_order = gsf_shopify_data_checkout.order || '';
        var gsf_shopify_order_id = gsf_shopify_order.id || '';
        var gsf_shopify_order_customer = gsf_shopify_order.customer || '';
        var gsf_shopify_order_customer_id = gsf_shopify_order_customer.id || '';
        var gsf_shopify_order_customer_isFirstOrder = gsf_shopify_order_customer.isFirstOrder || false;

        var gsf_shopify_total_price = gsf_shopify_data_checkout.totalPrice || '';
        var gsf_shopify_total_price_amount = gsf_google_total_price = gsf_bing_total_price = gsf_ga4_total_price = gsf_shopify_total_price.amount || 0;
        var gsf_shopify_total_price_currency = gsf_shopify_total_price.currencyCode || '';

        var gsf_shopify_subtotal_price = gsf_shopify_data_checkout.subtotalPrice || '';
        var gsf_shopify_subtotal_price_amount = gsf_shopify_subtotal_price.amount || 0;
        var gsf_shopify_subtotal_price_currency = gsf_shopify_subtotal_price.currencyCode || '';

        if (is_submit_subtotal) {
            gsf_google_total_price = gsf_shopify_subtotal_price_amount;
        }
        if (bing_is_submit_subtotal) {
            gsf_bing_total_price = gsf_shopify_subtotal_price_amount;
        }
        if (ga4_is_submit_subtotal) {
            gsf_ga4_total_price = gsf_shopify_subtotal_price_amount;
        }

        var gsf_shopify_line_items = gsf_shopify_data_checkout.lineItems || '';

        var gsf_shopify_total_tax = gsf_shopify_data_checkout.totalTax || '';
        var gsf_shopify_total_tax_amount = gsf_shopify_total_tax.amount || '';

        var gsf_shopify_shipping_line = gsf_shopify_data_checkout.shippingLine || '';
        var gsf_shopify_shipping_line_price = gsf_shopify_shipping_line.price || '';
        var gsf_shopify_shipping_line_price_amount = gsf_shopify_shipping_line_price.amount || '';

        var gsf_shopify_discount_codes = gsf_shopify_data_checkout.discountApplications.map((discount) => {
            if (1 || discount.type === 'DISCOUNT_CODE' || discount.type === 'AUTOMATIC') {
                return discount.title;
            }
        });

        var gsf_shopify_discounts = gsfGetItemsDiscounts(gsf_shopify_line_items);

        var gsf_bing_purchase_event_data = {
            'revenue_value': gsf_bing_total_price,
            'currency': gsf_shopify_total_price_currency,
            'transaction_id': gsf_shopify_order_id,
            'ecomm_pagetype': 'purchase',
            'ecomm_totalvalue': gsf_bing_total_price,
        };

        var gsf_bing_product_items_data = gsfGetLineItems(gsf_shopify_line_items, 'bing');
        if (gsf_bing_product_items_data.length > 0) {
            gsf_bing_purchase_event_data.items = gsf_bing_product_items_data;
        }

        var gsf_bing_ecomm_prodid = gsfCustomGenerateProductItemsIds(gsf_shopify_line_items, 'bing');
        if (gsf_bing_ecomm_prodid.length > 0) {
            gsf_bing_purchase_event_data.ecomm_prodid = gsf_bing_ecomm_prodid;
        }
        var gsf_bing_purchase_event_name = 'purchase';
        gsf_bing_purchase_event_name = 'purchase';

        window.uetq.push('event', gsf_bing_purchase_event_name, gsf_bing_purchase_event_data);
        gsf_custom_purchase_log['bing_ads'] = gsf_bing_purchase_event_data;

        if (JSON.stringify(gsf_custom_purchase_log) !== '{}') {
            gsf_custom_purchase_log = {
                ...gsf_custom_purchase_log,
                shopify_store: 'd8eba24d8545f901f302d6b7be43f0d82408ead6ce83b76af11f3733b9fba0675930f6858114cb641693946404bdabfc3ecc719972c9159d5089c872dcbb0ddc',
                order_id: gsf_shopify_order_id.toString(),
                shop_domain: gsf_init.data.shop.myshopifyDomain,
                event_data: event,
                event_status: 'success',
                user_agent: gsf_init.context.navigator.userAgent,
                init_data: gsf_init
            };
            fetch('https://conversions-gsf.simpshopifyapps.com/store-event-logs', {
                method: 'POST',
                body: JSON.stringify(gsf_custom_purchase_log),
                keepalive: true,
            }).catch(exception => {
                console.log('purchase_log error:', exception.message);
            });
        }

    }

    function gsfCallCustomBeginCheckout(event, gsf_fbp, gsf_fbc) {
        const gsf_event_data = event ? .data || '';
        const gsf_checkout_token = gsf_init.data ? .cart ? .id;

        const currency = event.data.checkout.currencyCode;
        const total_price = event.data.checkout.totalPrice ? .amount;
        const product_id = event.data.checkout.lineItems.map((lineItems) => {
            return lineItems.variant.product.id;
        });
        const variant_id = event.data.checkout.lineItems.map((lineItems) => {
            return lineItems.variant.id;
        });
        const first_name = gsf_init.data ? .customer ? .firstName || event ? .data ? .checkout ? .billingAddress ? .firstName || '';
        const last_name = gsf_init.data ? .customer ? .lastName || event ? .data ? .checkout ? .billingAddress ? .lastName || '';
        const email = gsf_init.data ? .customer ? .email || event ? .data ? .checkout ? .email || '';
        const phone = gsf_init.data ? .customer ? .phone || event.data.checkout.billingAddress.phone;
        const gsf_custom_customer_data = {
            email,
            phone,
            first_name,
            last_name
        };
        const province = event.data.checkout.billingAddress.province || event.data.checkout.shippingAddress.province;
        const city = event.data.checkout.billingAddress.city || event.data.checkout.shippingAddress.city;
        const zip = event.data.checkout.billingAddress.zip || event.data.checkout.shippingAddress.zip;
        const country = event.data.checkout.billingAddress.country || event.data.checkout.shippingAddress.country;
        const gsf_custom_customer_address_data = {
            province,
            phone,
            city,
            zip,
            country
        };

        var gsf_shopify_line_items = event.data.checkout.lineItems || '';
        const gsf_cart_total_quantity = gsf_init.data ? .cart ? .totalQuantity;

    }

    function gsfCallCustomAddToCart(event, gsf_fbp, gsf_fbc, gsf_checkout_token) {
        const gsf_cart_line = event ? .data ? .cartLine;

        const gsf_currency_code = gsf_cart_line ? .cost ? .totalAmount ? .currencyCode;
        const gsf_total_price = gsf_cart_line ? .cost ? .totalAmount ? .amount;

        const gsf_cart_line_merchandise = gsf_cart_line ? .merchandise;
        const gsf_variant_id = gsf_cart_line_merchandise ? .id;
        const gsf_variant_sku = gsf_cart_line_merchandise ? .sku;
        const gsf_variant_title = gsf_cart_line_merchandise ? .title;
        const gsf_variant_price_amount = gsf_cart_line_merchandise ? .price ? .amount;
        const gsf_variant_price_currency_code = gsf_cart_line_merchandise ? .price ? .currencyCode;
        const gsf_product_id = gsf_cart_line_merchandise ? .product ? .id;
        const gsf_product_title = gsf_cart_line_merchandise ? .product ? .title;
        const gsf_product_vendor = gsf_cart_line_merchandise ? .product ? .vendor;
        const gsf_product_type = gsf_cart_line_merchandise ? .product ? .type;
        const gsf_cart_total_quantity = gsf_cart_line ? .quantity;

        const gsf_first_name = gsf_init.data ? .customer ? .firstName || '';
        const gsf_last_name = gsf_init.data ? .customer ? .lastName || '';
        const gsf_email = gsf_init.data ? .customer ? .email || '';
        const gsf_phone = gsf_init.data ? .customer ? .phone || '';

        const gsf_province = gsf_cart_line ? .billingAddress ? .province || gsf_cart_line ? .shippingAddress ? .province || '';
        const gsf_city = gsf_cart_line ? .billingAddress ? .city || gsf_cart_line ? .shippingAddress ? .city || '';
        const gsf_zip = gsf_cart_line ? .billingAddress ? .zip || gsf_cart_line ? .shippingAddress ? .zip || '';
        const gsf_country = gsf_cart_line ? .billingAddress ? .country || gsf_cart_line ? .shippingAddress ? .country || '';
        const gsf_custom_customer_data = {
            email: gsf_email,
            phone: gsf_phone,
            first_name: gsf_first_name,
            last_name: gsf_last_name
        };
        const gsf_custom_customer_address_data = {
            province: gsf_province,
            phone: gsf_phone,
            city: gsf_city,
            zip: gsf_zip,
            country: gsf_country
        };

        var gsf_line_items = {
            product_id: gsf_product_id,
            variant_id: gsf_variant_id,
            sku: gsf_variant_sku,
        };

        const gsf_bing_page_type = gsfGetPageType(event);
        if (gsf_bing_page_type != '') {
            const gsf_bing_add_to_cart_remarketing_data = {
                'ecomm_pagetype': gsf_bing_page_type,
                'ecomm_prodid': gsfCustomGenerateProductItemsId(gsf_line_items, 'bing'),
            };
            window.uetq.push('event', 'add_to_cart', gsf_bing_add_to_cart_remarketing_data);
        }

    }

    function gsfMakeRandomID(gsf_length) {
        var gsf_random_ID = '';
        const gsf_characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const gsf_characters_length = gsf_characters.length;
        let gsf_counter = 0;
        while (gsf_counter < gsf_length) {
            gsf_random_ID += gsf_characters.charAt(Math.floor(Math.random() * gsf_characters_length));
            gsf_counter += 1;
        }
        return gsf_random_ID;
    }

    function gsfCallCustomViewSearchResults(event) {

    }

    function gsfCallCustomViewItemList(event) {

    }

    function gsfCallCustomViewItem(event, gsf_fbp, gsf_fbc) {
        const gsf_line_item = event ? .data ? .productVariant;

        const gsf_variant_id = gsf_line_item ? .id;
        const gsf_product_id = gsf_line_item ? .product ? .id;
        const gsf_product_title = gsf_line_item ? .product ? .title;
        const gsf_product_type = gsf_line_item ? .product ? .type;

        const gsf_item_price = gsf_line_item ? .price ? .amount
        const gsf_currency_code = gsf_line_item ? .price ? .currencyCode

    }

    function gsfGetPageType(event) {
        const gsf_context = event.context;
        const gsf_pathname = gsf_context.document.location.pathname;
        let gsf_page_type = ''; //Unknown
        if (gsf_pathname == '/') {
            gsf_page_type = 'home';
        } else if (gsf_pathname.includes('/products')) {
            gsf_page_type = 'product';
        } else if (gsf_pathname.includes('/collections')) {
            gsf_page_type = 'category';
        } else if (gsf_pathname.includes('/page')) {
            gsf_page_type = 'other';
        } else if (gsf_pathname.includes('/cart')) {
            gsf_page_type = 'cart';
        } else if (gsf_pathname.includes('/search')) {
            gsf_page_type = 'searchresults';
        }
        return gsf_page_type;
    }

    function gsfCallAllStandardEvents(event) {

        if (gsf_bing_page_visit) {
            const gsf_bing_page_type = gsfGetPageType(event);
            if (
                (gsf_bing_page_type != '' && event.name != 'page_viewed') ||
                (gsf_bing_page_type == 'home' && event.name == 'page_viewed')
            ) {
                let gsf_bing_drm_args = {
                    ecomm_pagetype: gsf_bing_page_type
                };
                let gsf_product_ids = '';
                switch (gsf_bing_page_type) {
                    case 'product':
                        gsf_product_ids = gsfCustomGenerateProductItemsIds([event.data.productVariant], 'bing');
                        break;
                    case 'category':
                        gsf_product_ids = gsfCustomGenerateProductItemsIds(event.data.collection.productVariants, 'bing');
                        break;
                    case 'cart':
                        gsf_product_ids = gsfCustomGenerateProductItemsIds(event.data.cart.lines, 'bing');
                        break;
                    case 'searchresults':
                        gsf_product_ids = gsfCustomGenerateProductItemsIds(event.data.searchResult.productVariants, 'bing');
                        break;
                }
                if (gsf_product_ids) {
                    gsf_bing_drm_args.ecomm_prodid = gsf_product_ids;
                }
                window.uetq.push('event', '', gsf_bing_drm_args);
            }
            gsf_bing_page_visit = false;
        }

    }

    let product_added_to_cart_event_id = '';

    function gsfCustomInitTrackerJSCode() {
        let shopify_sa_p = '';

        let event_data = {};

        gsf_analytics.subscribe('all_standard_events', async (event) => {

            event_data = event;
            setTimeout(function() {
                gsfCallAllStandardEvents(event_data)
            });

            let fbp = fbc = '';
            let gsf_checkout_token = gsf_init.data ? .cart ? .id;
            if (typeof gsf_browser !== 'undefined') {

                if (typeof(gsf_checkout_token) == 'undefined' || gsf_checkout_token == '') {
                    gsf_checkout_token = await gsf_browser.cookie.get('cart');
                }
            }
            switch (event.name) {

                case 'search_submitted':
                    gsfCallCustomViewSearchResults(event);
                    break;
                case 'collection_viewed':
                    gsfCallCustomViewItemList(event);
                    break;
                case 'product_viewed':
                    gsfCallCustomViewItem(event, fbp, fbc);
                    break;

                case 'product_added_to_cart':
                    if (product_added_to_cart_event_id != event.id) {
                        product_added_to_cart_event_id = event.id;
                        gsfCallCustomAddToCart(event, fbp, fbc, gsf_checkout_token);
                    }
                    break;

                case 'checkout_started':
                    gsfCallCustomBeginCheckout(event, fbp, fbc);
                    break;

                case 'checkout_completed':

                    gsfCallCustomPurchase(event, fbp, fbc, shopify_sa_p);
                    break;

            }

        });
    }

    function gsfCustomInitTrackerJS() {
        var gsf_is_thank_you_page = true;

        gsf_is_thank_you_page = true;

        if (gsf_is_thank_you_page) {
            (function(w, d, t, r, u) {
                var f, n, i;
                w[u] = w[u] || [], f = function() {
                    var o = {
                        ti: '149006497'
                    };
                    o.q = w[u], w[u] = new UET(o), w[u].push('pageLoad')
                }, n = d.createElement(t), n.src = r, n.async = 1, n.onload = n.onreadystatechange = function() {
                    var s = this.readyState;
                    s && s !== 'loaded' && s !== 'complete' || (f(), n.onload = n.onreadystatechange = null)
                }, i = d.getElementsByTagName(t)[0], i.parentNode.insertBefore(n, i)
            })(window, document, 'script', '//bat.bing.com/bat.js', 'uetq');
        }

    }

    function gsfCustomInitTrackerFunction() {
        gsfCustomInitTrackerJS();
        gsfCustomInitTrackerJSCode();
    }

    (function() {
        gsfCustomInitTrackerFunction();
    })();

    function gsfSetCookie(name, value, minutes) {
        var cookie = name + '=' + value + ';';
        if (minutes) {
            var expires = new Date(new Date().getTime() + parseInt(minutes) * 1000 * 60);
            cookie += 'expires=' + expires.toGMTString() + ';';
        } else {
            cookie += 'expires=0;';
        }
        cookie += 'path=/;';
        document.cookie = cookie;
    }

    function gsfGetCookie(cookie_name) {
        if (document.cookie.length > 0) {
            var cookie_start = document.cookie.indexOf(cookie_name + '=');
            if (cookie_start !== -1) {
                cookie_start = cookie_start + cookie_name.length + 1;
                var cookie_end = document.cookie.indexOf(';', cookie_start);
                if (cookie_end === -1) {
                    cookie_end = document.cookie.length;
                }
                return unescape(document.cookie.substring(cookie_start, cookie_end));
            }
        }
        return '';
    }
}