
/* =========================================
   月餅 Wariii
   LINE GIFT 風格模擬商城
   Festival JavaScript
========================================= */


document.addEventListener("DOMContentLoaded", function () {


    // ===== 1. 商品資料 =====

    const giftProducts = [

        {
            id: 1,

            name: "畢業祝福漢餅花束",

            category: "graduation",

            categoryName: "畢業季限定",

            price: 880,

            badge: "畢業季限定",

            image: "../images/113840.png",

            description:
                "畢業的日子，值得用一份特別的禮物好好紀念！將傳統漢餅與浪漫花束巧妙結合，打破以往花束只能欣賞的想像，讓美麗的花藝與經典好滋味一次擁有。無論是送給即將踏入人生新階段的朋友，還是陪伴自己一路成長的同學，都能透過這份別具巧思的禮物，將滿滿的祝福與心意傳遞出去。讓畢業不只留下美好回憶，更留下值得細細品味的幸福滋味。",

            contents:
                "內含精選傳統漢餅，搭配精緻花材裝飾與專屬畢業祝福卡片。將美味點心、花藝設計與暖心祝福融為一體，讓收禮者同時感受到視覺上的驚喜與味蕾上的滿足。",

            packaging:
                "採用精緻花束造型設計，將漢餅融入花藝之中，搭配質感緞帶與專屬祝福卡片，呈現如同收到一束花般的浪漫儀式感。從包裝到細節都充滿巧思，不需要額外費心搭配，就能送出一份兼具美感、特色與心意的畢業驚喜。",

            occasion:
                "無論是畢業典禮、同學離別、老師感謝，或是好友邁向人生新篇章，都非常適合送上這份獨特的祝福。獻給即將展翅高飛的朋友、一路並肩努力的同學，以及曾經給予自己鼓勵與陪伴的重要之人。用一束不一樣的花，傳遞一句真摯的祝福，祝福每個努力走到今天的人，都能帶著甜甜的好滋味，迎向下一段精彩旅程！"
        },


        {
            id: 2,

            name: "小小心意畢業禮盒",

            category: "graduation",

            categoryName: "畢業季限定",

            price: 520,

            badge: "季節限定",

            image: "../images/121510.png",

            description:
                "在人生的重要時刻，送上一份值得珍藏的祝福。嚴選經典漢餅，將傳統好滋味融入精緻禮盒設計，讓每一口都蘊含滿滿心意。無論是祝賀畢業、感謝陪伴，或是為即將展開的新旅程加油打氣，都能透過這份充滿溫度的禮物，將說不出口的祝福化作最真摯的心意。讓畢業不只是告別，更是另一段美好故事的開始。",

            contents:
                "精選多款經典漢餅，融合細膩餅皮與豐富內餡，呈現層次豐富的傳統風味。另附畢業主題祝福小卡，讓送禮者能寫下專屬祝福，為這份禮物增添獨一無二的紀念價值。",

            packaging:
                "以奶油白作為禮盒主色，搭配優雅棗紅色緞帶，展現低調奢雅的視覺質感。整體設計簡約而不失精緻，從開盒的第一眼就能感受到滿滿儀式感。不僅是一份美味的漢餅禮盒，更是一份適合珍藏心意與美好回憶的畢業贈禮。",

            occasion:
                "【畢業季限定推薦】適合送給即將畢業的同學、一路陪伴的好友，以及辛勤指導的師長。無論是畢業典禮、謝師感恩、同窗紀念，或是祝賀親友展開人生新篇章，都能以一份精緻漢餅傳遞祝福。讓重要的人在品嚐傳統好滋味的同時，也記住這份專屬於彼此的溫暖心意。"

        },


        {
            id: 3,

            name: "愛心月餅驚喜盲盒",

            category: "valentine",

            categoryName: "情人節限定",

            price: 520,

            badge: "情人節限定",

            image: "../images/010258.png",

            description:
                "今年情人節，讓送禮多一點期待與驚喜！以年輕人喜愛的盲盒概念為靈感，推出限定驚喜月餅禮盒。每一盒都藏著一份未知的甜蜜，可能抽中浪漫可愛的愛心造型，也可能遇見經典精緻的漢餅造型。在打開禮盒的那一刻，讓期待化作驚喜，為平凡的節日增添一點不一樣的浪漫。",

            contents:
                "內含隨機造型漢餅一盒，精選愛心造型與經典造型兩款設計，每盒隨機出貨，讓每一次開箱都充滿未知樂趣。無論抽中哪一款，都是一份精心準備的甜蜜心意。實際款式以收到的商品為準。",

            packaging:
                "以浪漫粉紅與經典棗紅為主要視覺色系，融合節日限定元素，打造甜美又不失質感的禮盒外觀。搭配精心設計的驚喜封套，將期待感從收到禮物的那一刻延續到開盒瞬間，不只是一份美味點心，更是一份值得收藏的節日心意。",

            occasion:
                "想在情人節給另一半一個不一樣的驚喜嗎？這款限定盲盒月餅非常適合情人節告白、交往紀念日、生日驚喜，也適合送給喜歡新鮮事物的朋友。無論是兩人一起開箱，還是與好友分享抽盒樂趣，都能讓送禮多一份互動與話題，讓甜蜜不只停留在味蕾，也留在彼此的回憶裡。"

        },


        {
            id: 4,

            name: "心動雙人分享禮盒",

            category: "valentine",

            categoryName: "情人節限定",

            price: 680,

            badge: "限定禮盒",

            image: "../images/010258.png",

            description:
                "想和重要的人分享一份甜蜜，卻不知道該送什麼嗎？這款雙人漢餅分享禮盒，嚴選精緻漢餅，將傳統糕餅的細膩風味融入浪漫心意。無論是戀愛中的甜蜜時刻，還是平凡日子裡的小小驚喜，都能透過一份美味，讓彼此的距離更加靠近。把想說的話藏進禮盒裡，讓每一次分享，都成為值得珍藏的回憶。",

            contents:
                "內含精選漢餅雙人分享組合，搭配專屬情人節祝福卡片。多款精緻漢餅一次品嚐，讓兩個人都能找到喜愛的滋味，享受專屬於彼此的甜蜜時光。",

            packaging:
                "以浪漫雙人分享為設計概念，採用溫柔粉棕色系搭配細緻燙金元素，呈現優雅且富有質感的禮盒外觀。簡約大方的設計，不僅傳遞送禮者的用心，也讓收禮的每一刻都充滿儀式感。從打開禮盒的瞬間開始，感受一份精心準備的甜蜜驚喜。",

            occasion:
                "適合情人節、交往紀念日、生日驚喜、約會禮物，以及想向另一半表達感謝與愛意的日常時刻。不論是想與伴侶共享甜蜜，或是為平凡的一天增添一點浪漫，都是傳遞心意的精緻好禮。"
        }

    ];


    // ===== 2. 取得 HTML 元素 =====

    const giftProductGrid =
        document.getElementById("giftProductGrid");

    const giftSearchInput =
        document.getElementById("giftSearchInput");

    const giftSearchClear =
        document.getElementById("giftSearchClear");

    const giftCategoryButtons =
        document.querySelectorAll(".line-category");

    const giftProductTitle =
        document.getElementById("giftProductTitle");

    const giftProductCount =
        document.getElementById("giftProductCount");

    const giftEmptyState =
        document.getElementById("giftEmptyState");

    const giftResetButton =
        document.getElementById("giftResetButton");


    // ===== 3. 商品詳情視窗元素 =====

    const giftModal =
        document.getElementById("giftModal");

    const giftModalOverlay =
        document.getElementById("giftModalOverlay");

    const giftModalClose =
        document.getElementById("giftModalClose");

    const giftModalImage =
        document.getElementById("giftModalImage");

    const giftModalBadge =
        document.getElementById("giftModalBadge");

    const giftModalTitle =
        document.getElementById("giftModalTitle");

    const giftModalPrice =
        document.getElementById("giftModalPrice");

    const giftModalDescription =
        document.getElementById("giftModalDescription");

    const giftModalContents =
        document.getElementById("giftModalContents");

    const giftModalPackaging =
        document.getElementById("giftModalPackaging");

    const giftModalOccasion =
        document.getElementById("giftModalOccasion");


    // ===== 4. 商品瀏覽狀態 =====

    let currentCategory = "all";

    let currentSearch = "";


    // ===== 5. 商品篩選與顯示 =====

    function renderProducts() {

        // 根據分類及搜尋文字篩選商品

        const filteredProducts = giftProducts.filter(function (product) {

            const categoryMatch =
                currentCategory === "all" ||
                currentCategory === "limited" ||
                product.category === currentCategory;


            const searchText = currentSearch.toLowerCase();

            const searchMatch = [

                product.name,

                product.categoryName,

                product.description,

                product.contents,

                product.packaging,

                product.occasion

            ].some(function (text) {

                return text.toLowerCase().includes(searchText);

            });


            return categoryMatch && searchMatch;

        });


        // 清除原本商品卡片

        giftProductGrid.innerHTML = "";


        // 更新商品數量

        giftProductCount.textContent =
            "共 " + filteredProducts.length + " 件商品";


        // 更新商品標題

        if (currentCategory === "graduation") {

            giftProductTitle.textContent = "畢業季限定好禮";

        } else if (currentCategory === "valentine") {

            giftProductTitle.textContent = "情人節限定好禮";

        } else if (currentCategory === "limited") {

            giftProductTitle.textContent = "限定送禮好物";

        } else {

            giftProductTitle.textContent = "精選送禮好物";

        }


        // 沒有符合條件的商品

        if (filteredProducts.length === 0) {

            giftEmptyState.hidden = false;

            return;

        }


        giftEmptyState.hidden = true;


        // 建立商品卡片

        filteredProducts.forEach(function (product) {

            const productCard = document.createElement("article");

            productCard.className = "line-product-card";

            productCard.tabIndex = 0;

            productCard.setAttribute("role", "button");

            productCard.setAttribute(
                "aria-label",
                "查看 " + product.name + " 商品詳情"
            );


            // 情人節商品使用不同標籤顏色

            const badgeClass =
                product.category === "valentine" ? "valentine" : "";


            // 商品卡片 HTML

            productCard.innerHTML = `

                <div class="line-product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    <span class="line-product-badge ${badgeClass}">
                        ${product.badge}
                    </span>

                </div>


                <div class="line-product-info">

                    <p class="line-product-brand">
                        舊振南 JOU SUN
                    </p>

                    <h3 class="line-product-name">
                        ${product.name}
                    </h3>

                    <p class="line-product-description">
                        ${product.description}
                    </p>

                    <div class="line-product-price">
                        NT$
                        <strong>
                            ${product.price.toLocaleString("zh-TW")}
                        </strong>
                    </div>

                    <div class="line-product-view">
                        查看商品詳情 →
                    </div>

                </div>

            `;


            // 點擊商品開啟詳情

            productCard.addEventListener("click", function () {

                openProductDetail(product);

            });


            // 支援鍵盤操作

            productCard.addEventListener("keydown", function (event) {

                if (event.key === "Enter" || event.key === " ") {

                    event.preventDefault();

                    openProductDetail(product);

                }

            });


            // 圖片載入失敗時隱藏圖片

            const productImage = productCard.querySelector("img");

            productImage.addEventListener("error", function () {

                productImage.style.display = "none";

            });


            // 加入商品列表

            giftProductGrid.appendChild(productCard);

        });

    }


    // ===== 6. 商品分類切換 =====

    giftCategoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            currentCategory = button.dataset.category;


            // 更新目前選取的分類

            giftCategoryButtons.forEach(function (item) {

                item.classList.remove("active");

            });

            button.classList.add("active");


            // 重新顯示商品

            renderProducts();

        });

    });


    // ===== 7. 搜尋商品 =====

    giftSearchInput.addEventListener("input", function () {

        currentSearch = giftSearchInput.value.trim();


        // 顯示或隱藏清除按鈕

        giftSearchClear.classList.toggle(
            "show",
            currentSearch.length > 0
        );


        // 更新商品

        renderProducts();

    });


    // ===== 8. 清除搜尋 =====

    giftSearchClear.addEventListener("click", function () {

        giftSearchInput.value = "";

        currentSearch = "";

        giftSearchClear.classList.remove("show");

        renderProducts();

        giftSearchInput.focus();

    });

    // ===== 9. 活動橫幅切換商品分類 =====

    // ===== 10. 開啟商品詳情 =====

    function openProductDetail(product) {

        // 設定商品圖片

        giftModalImage.style.display = "block";

        giftModalImage.src = product.image;

        giftModalImage.alt = product.name;


        // 設定限定標籤

        giftModalBadge.textContent = product.badge;


        // 設定商品名稱

        giftModalTitle.textContent = product.name;


        // 設定商品價格

        giftModalPrice.textContent =
            product.price.toLocaleString("zh-TW");


        // 設定商品介紹

        giftModalDescription.textContent =
            product.description;


        // 設定商品內容

        giftModalContents.textContent =
            product.contents;


        // 設定包裝特色

        giftModalPackaging.textContent =
            product.packaging;


        // 設定適合送禮情境

        giftModalOccasion.textContent =
            product.occasion;


        // 圖片載入失敗時隱藏圖片

        giftModalImage.onerror = function () {

            giftModalImage.style.display = "none";

        };


        // 顯示商品詳情

        giftModal.classList.add("show");

        giftModal.setAttribute("aria-hidden", "false");


        // 禁止背景捲動

        document.body.classList.add("gift-modal-open");


        // 將焦點移到關閉按鈕

        giftModalClose.focus();

    }


    // ===== 11. 關閉商品詳情 =====

    function closeProductDetail() {

        giftModal.classList.remove("show");

        giftModal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("gift-modal-open");

    }


    // 點擊關閉按鈕

    giftModalClose.addEventListener("click", closeProductDetail);


    // 點擊背景關閉

    giftModalOverlay.addEventListener("click", closeProductDetail);


    // 按下 ESC 關閉

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            giftModal.classList.contains("show")
        ) {

            closeProductDetail();

        }

    });


    // ===== 12. 重設商品篩選 =====

    function resetFilters() {

        currentCategory = "all";

        currentSearch = "";


        // 清空搜尋欄

        giftSearchInput.value = "";

        giftSearchClear.classList.remove("show");


        // 回到全部商品分類

        giftCategoryButtons.forEach(function (button) {

            button.classList.toggle(
                "active",
                button.dataset.category === "all"
            );

        });


        // 重新顯示全部商品

        renderProducts();

    }


    giftResetButton.addEventListener("click", resetFilters);


    // ===== 13. 初始化商城 =====

    renderProducts();

});
