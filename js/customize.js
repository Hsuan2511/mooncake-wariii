/* =========================================
   月餅 Wariii｜心意客製
   精品中式禮盒風格
========================================= */

document.addEventListener("DOMContentLoaded", function () {


    // =====================================
    // 1. 取得 HTML 元素
    // =====================================

    const giftCover = document.getElementById("giftCover");

    const coverTitle = document.getElementById("coverTitle");
    const coverSubtitle = document.getElementById("coverSubtitle");

    const previewCoverTitle = document.getElementById("previewCoverTitle");
    const previewCoverSubtitle = document.getElementById("previewCoverSubtitle");

    const coverPhotoInput = document.getElementById("coverPhotoInput");
    const coverPhotoLayer = document.getElementById("coverPhotoLayer");
    const coverPhotoPreview = document.getElementById("coverPhotoPreview");

    const imageUploadGroup = document.getElementById("imageUploadGroup");
    const qrCodeInfo = document.getElementById("qrCodeInfo");
    const coverQr = document.getElementById("coverQr");

    const uploadFileName = document.getElementById("uploadFileName");
    const removeCoverPhoto = document.getElementById("removeCoverPhoto");

    const boxPrice = document.getElementById("boxPrice");
    const pastryTotal = document.getElementById("pastryTotal");
    const totalPrice = document.getElementById("totalPrice");

    const selectedCount = document.getElementById("selectedCount");
    const pastryMessage = document.getElementById("pastryMessage");
    const pastryPreviewList = document.getElementById("pastryPreviewList");

    const giftOccasion = document.getElementById("giftOccasion");
    const receiverName = document.getElementById("receiverName");
    const giftMessage = document.getElementById("giftMessage");

    const previewOccasion = document.getElementById("previewOccasion");
    const previewReceiver = document.getElementById("previewReceiver");
    const previewMessage = document.getElementById("previewMessage");

    const messageCount = document.getElementById("messageCount");

    const saveDesign = document.getElementById("saveDesign");
    const resetDesign = document.getElementById("resetDesign");
    const saveHint = document.getElementById("saveHint");

    const toast = document.getElementById("toast");


    // =====================================
    // 2. 漢餅資料
    // =====================================

    const pastryData = {

        pineapple: {
            code: "P01",
            name: "鳳梨酥",
            description: "經典鳳梨風味",
            price: 45
        },

        egg: {
            code: "P02",
            name: "蛋黃酥",
            description: "酥香蛋黃風味",
            price: 55
        },

        mung: {
            code: "P03",
            name: "綠豆椪",
            description: "細緻綿密口感",
            price: 50
        },

        sun: {
            code: "P04",
            name: "太陽餅",
            description: "層層酥香口感",
            price: 40
        },

        taro: {
            code: "P05",
            name: "芋頭酥",
            description: "芋香細緻風味",
            price: 50
        },

        phoenix: {
            code: "P06",
            name: "鳳凰酥",
            description: "蛋香與果香交融",
            price: 50
        }

    };


    // =====================================
    // 3. 禮盒價格
    // =====================================

    const boxPrices = {
        4: 180,
        6: 220,
        9: 280
    };


    // =====================================
    // 4. 暫存封面照片
    // =====================================

    let coverPhotoData = "";

    let toastTimer;


    // =====================================
    // 5. 取得目前選擇的封面形式
    // =====================================

    function getCoverType() {

        const selected = document.querySelector(
            'input[name="coverType"]:checked'
        );

        return selected ? selected.value : "image";

    }


    // =====================================
    // 6. 取得目前選擇的封面主題
    // =====================================

    function getCoverTheme() {

        const selected = document.querySelector(
            'input[name="coverTheme"]:checked'
        );

        return selected ? selected.value : "cream";

    }


    // =====================================
    // 7. 取得目前禮盒格數
    // =====================================

    function getBoxSize() {

        const selected = document.querySelector(
            'input[name="boxSize"]:checked'
        );

        return selected ? Number(selected.value) : 4;

    }


    // =====================================
    // 8. 顯示提示訊息
    // =====================================

    function showToast(message) {

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {

            toast.classList.remove("show");

        }, 2500);

    }


    // =====================================
    // 9. 更新封面形式
    // =====================================

    function updateCoverType() {

        const coverType = getCoverType();

        // 先隱藏圖片上傳與 QR Code 說明
        imageUploadGroup.classList.add("hidden");
        qrCodeInfo.classList.add("hidden");

        // 先隱藏封面圖片與 QR Code
        coverPhotoLayer.classList.add("hidden");
        coverQr.classList.add("hidden");

        giftCover.classList.remove("has-photo");


        // A. 圖片封面
        if (coverType === "image") {

            imageUploadGroup.classList.remove("hidden");

            if (coverPhotoData !== "") {

                coverPhotoPreview.src = coverPhotoData;

                coverPhotoLayer.classList.remove("hidden");

                giftCover.classList.add("has-photo");

            }

        }


        // B. QR Code 封面
        else if (coverType === "qrcode") {

            qrCodeInfo.classList.remove("hidden");

            coverQr.classList.remove("hidden");

        }


        // C. 純文字封面
        else if (coverType === "text") {

            // 不顯示照片與 QR Code
            // 保留品牌名稱、封面標題及副標題

        }

    }


    // =====================================
    // 10. 更新封面顏色
    // =====================================

    function updateCoverTheme() {

        const theme = getCoverTheme();

        giftCover.classList.remove(
            "theme-cream",
            "theme-red",
            "theme-gold"
        );

        giftCover.classList.add("theme-" + theme);

    }


    // =====================================
    // 11. 更新封面文字
    // =====================================

    function updateCoverText() {

        previewCoverTitle.textContent =
            coverTitle.value.trim() || "一份專屬的心意";

        previewCoverSubtitle.textContent =
            coverSubtitle.value.trim() || "把祝福，留在每一口甜蜜裡";

    }


    // =====================================
    // 12. 上傳封面照片
    // =====================================

    coverPhotoInput.addEventListener("change", function () {

        const file = coverPhotoInput.files[0];

        if (!file) {
            return;
        }

        // 限制圖片格式
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {

            showToast("請選擇 JPG、PNG 或 WEBP 格式。");

            coverPhotoInput.value = "";

            return;

        }


        // 限制圖片大小 5MB
        if (file.size > 5 * 1024 * 1024) {

            showToast("圖片大小不能超過 5MB。");

            coverPhotoInput.value = "";

            return;

        }


        // 讀取圖片
        const reader = new FileReader();

        reader.onload = function (event) {

            coverPhotoData = event.target.result;

            coverPhotoPreview.src = coverPhotoData;

            uploadFileName.textContent = file.name;

            updateCoverType();

            showToast("封面照片已更新。");

        };


        reader.onerror = function () {

            showToast("圖片讀取失敗，請重新選擇。");

        };

        reader.readAsDataURL(file);

    });


    // =====================================
    // 13. 移除封面照片
    // =====================================

    removeCoverPhoto.addEventListener("click", function () {

        coverPhotoData = "";

        coverPhotoInput.value = "";

        coverPhotoPreview.src = "";

        uploadFileName.textContent = "尚未選擇圖片";

        coverPhotoLayer.classList.add("hidden");

        giftCover.classList.remove("has-photo");

        showToast("已移除封面照片。");

    });


    // =====================================
    // 14. 取得已選擇的漢餅
    // =====================================

    function getSelectedPastries() {

        const selected = document.querySelectorAll(
            'input[name="pastry"]:checked'
        );

        const result = [];

        selected.forEach(function (item) {

            result.push(item.value);

        });

        return result;

    }


    // =====================================
    // 15. 更新漢餅選擇數量
    // =====================================

    function updatePastryCount() {

        const selectedPastries = getSelectedPastries();

        const boxSize = getBoxSize();

        selectedCount.textContent =
            "已選 " + selectedPastries.length + " / " + boxSize + " 款";

    }


    // =====================================
    // 16. 限制漢餅選擇數量
    // =====================================

    function handlePastrySelection(event) {

        const selectedPastries = getSelectedPastries();

        const boxSize = getBoxSize();

        // 不可以超過禮盒容量
        if (selectedPastries.length > boxSize) {

            event.target.checked = false;

            pastryMessage.textContent =
                "目前是 " + boxSize + " 宮格，最多只能選擇 " +
                boxSize + " 款漢餅。";

            showToast("漢餅數量已達上限。");

        } else {

            pastryMessage.textContent =
                "請依照禮盒容量選擇漢餅。";

        }

        updatePastryCount();

        updatePastryPreview();

        updatePrice();

    }


    // =====================================
    // 17. 更新漢餅內容預覽
    // =====================================

    function updatePastryPreview() {

        const selectedPastries = getSelectedPastries();

        pastryPreviewList.innerHTML = "";


        // 尚未選擇漢餅
        if (selectedPastries.length === 0) {

            const emptyMessage = document.createElement("p");

            emptyMessage.className = "empty-message";

            emptyMessage.textContent = "尚未選擇漢餅。";

            pastryPreviewList.appendChild(emptyMessage);

            return;

        }


        // 顯示已選擇的漢餅
        selectedPastries.forEach(function (pastryKey) {

            const pastry = pastryData[pastryKey];

            const item = document.createElement("div");

            item.className = "pastry-preview-item";


            const info = document.createElement("div");

            const name = document.createElement("strong");

            name.textContent = pastry.name;

            const price = document.createElement("small");

            price.textContent = "NT$ " + pastry.price;


            info.appendChild(name);

            item.appendChild(info);

            item.appendChild(price);

            pastryPreviewList.appendChild(item);

        });

    }


    // =====================================
    // 18. 計算禮盒價格
    // =====================================

    function updatePrice() {

        const boxSize = getBoxSize();

        const selectedPastries = getSelectedPastries();

        const currentBoxPrice = boxPrices[boxSize];

        let currentPastryTotal = 0;


        // 加總漢餅價格
        selectedPastries.forEach(function (pastryKey) {

            currentPastryTotal += pastryData[pastryKey].price;

        });


        const finalPrice = currentBoxPrice + currentPastryTotal;


        // 更新畫面金額
        boxPrice.textContent = "NT$ " + currentBoxPrice;

        pastryTotal.textContent = "NT$ " + currentPastryTotal;

        totalPrice.textContent = "NT$ " + finalPrice;

    }


    // =====================================
    // 19. 更換禮盒格數
    // =====================================

    function handleBoxSizeChange() {

        const selectedPastries = getSelectedPastries();

        const boxSize = getBoxSize();


        // 如果已選數量超過新禮盒容量
        if (selectedPastries.length > boxSize) {

            const pastryCheckboxes = document.querySelectorAll(
                'input[name="pastry"]:checked'
            );


            // 取消超出容量的漢餅
            for (
                let i = pastryCheckboxes.length - 1;
                i >= boxSize;
                i--
            ) {

                pastryCheckboxes[i].checked = false;

            }

            pastryMessage.textContent =
                "禮盒格數已調整，已取消超出容量的漢餅。";

            showToast("已依照新格數調整漢餅數量。");

        } else {

            pastryMessage.textContent =
                "請依照禮盒容量選擇漢餅。";

        }


        updatePastryCount();

        updatePastryPreview();

        updatePrice();

    }


    // =====================================
    // 20. 更新祝福卡預覽
    // =====================================

    function updateMessagePreview() {

        previewOccasion.textContent = giftOccasion.value;

        previewReceiver.textContent =
            receiverName.value.trim() || "給最重要的你";

        previewMessage.textContent =
            giftMessage.value.trim() || "願每一天都充滿甜甜的好心情。";

        messageCount.textContent =
            giftMessage.value.length + " / 100";

    }


    // =====================================
    // 21. 整理目前設計資料
    // =====================================

    function getDesignData() {

        return {

            coverTheme: getCoverTheme(),

            coverType: getCoverType(),

            coverTitle: coverTitle.value,

            coverSubtitle: coverSubtitle.value,

            coverPhoto: coverPhotoData,

            boxSize: getBoxSize(),

            pastries: getSelectedPastries(),

            occasion: giftOccasion.value,

            receiver: receiverName.value,

            message: giftMessage.value

        };

    }


    // =====================================
    // 22. 儲存設計
    // =====================================

    function saveCurrentDesign() {

        const designData = getDesignData();

        try {

            localStorage.setItem(
                "wariiiCustomizeDesign",
                JSON.stringify(designData)
            );

            saveHint.textContent =
                "已儲存設計內容，下次開啟頁面時可以繼續查看。";

            showToast("專屬禮盒設計已儲存。");

        } catch (error) {

            saveHint.textContent =
                "儲存失敗，可能是照片檔案過大，請移除照片後再試。";

            showToast("儲存失敗，請稍後再試。");

        }

    }


    // =====================================
    // 23. 載入已儲存的設計
    // =====================================

    function loadSavedDesign() {

        const savedDesign = localStorage.getItem(
            "wariiiCustomizeDesign"
        );

        if (!savedDesign) {
            return;
        }

        try {

            const design = JSON.parse(savedDesign);


            // 還原封面主題
            if (["cream", "red", "gold"].includes(design.coverTheme)) {

                const themeRadio = document.querySelector(
                    'input[name="coverTheme"][value="' +
                    design.coverTheme + '"]'
                );

                if (themeRadio) {
                    themeRadio.checked = true;
                }

            }


            // 還原封面形式
            if (["image", "qrcode", "text"].includes(design.coverType)) {

                const typeRadio = document.querySelector(
                    'input[name="coverType"][value="' +
                    design.coverType + '"]'
                );

                if (typeRadio) {
                    typeRadio.checked = true;
                }

            }


            // 還原封面文字
            coverTitle.value = design.coverTitle || "";

            coverSubtitle.value = design.coverSubtitle || "";


            // 還原照片
            coverPhotoData =
                typeof design.coverPhoto === "string"
                    ? design.coverPhoto
                    : "";

            if (coverPhotoData) {

                coverPhotoPreview.src = coverPhotoData;

                uploadFileName.textContent = "已載入先前儲存的照片";

            }


            // 還原禮盒格數
            if ([4, 6, 9].includes(Number(design.boxSize))) {

                const boxRadio = document.querySelector(
                    'input[name="boxSize"][value="' +
                    design.boxSize + '"]'
                );

                if (boxRadio) {
                    boxRadio.checked = true;
                }

            }


            // 還原漢餅
            document.querySelectorAll('input[name="pastry"]').forEach(
                function (item) {

                    item.checked =
                        Array.isArray(design.pastries) &&
                        design.pastries.includes(item.value);

                }
            );


            // 還原祝福卡
            giftOccasion.value = design.occasion || "生日快樂";

            receiverName.value = design.receiver || "";

            giftMessage.value = design.message || "";


            // 更新所有畫面
            updateCoverTheme();

            updateCoverText();

            updateCoverType();

            updatePastryCount();

            updatePastryPreview();

            updatePrice();

            updateMessagePreview();


            saveHint.textContent = "已載入上次儲存的設計內容。";

        } catch (error) {

            console.error("讀取設計資料失敗：", error);

            localStorage.removeItem("wariiiCustomizeDesign");

            showToast("先前的設計資料無法讀取，請重新設計。");

        }

    }


    // =====================================
    // 24. 重新設計
    // =====================================

    function resetAllDesign() {

        const confirmReset = confirm(
            "確定要重新設計嗎？目前內容將會清空。"
        );

        if (!confirmReset) {
            return;
        }


        // 重設封面主題
        document.querySelector(
            'input[name="coverTheme"][value="cream"]'
        ).checked = true;


        // 重設封面形式
        document.querySelector(
            'input[name="coverType"][value="image"]'
        ).checked = true;


        // 重設封面文字
        coverTitle.value = "一份專屬的心意";

        coverSubtitle.value = "把祝福，留在每一口甜蜜裡";


        // 清除封面照片
        coverPhotoData = "";

        coverPhotoInput.value = "";

        coverPhotoPreview.src = "";

        uploadFileName.textContent = "尚未選擇圖片";


        // 重設禮盒格數
        document.querySelector(
            'input[name="boxSize"][value="4"]'
        ).checked = true;


        // 取消所有漢餅
        document.querySelectorAll('input[name="pastry"]').forEach(
            function (item) {

                item.checked = false;

            }
        );


        // 重設祝福卡
        giftOccasion.value = "生日快樂";

        receiverName.value = "";

        giftMessage.value = "";


        // 清除瀏覽器儲存資料
        localStorage.removeItem("wariiiCustomizeDesign");


        // 更新畫面
        updateCoverTheme();

        updateCoverText();

        updateCoverType();

        updatePastryCount();

        updatePastryPreview();

        updatePrice();

        updateMessagePreview();


        pastryMessage.textContent = "請依照禮盒容量選擇漢餅。";

        saveHint.textContent = "設計內容會暫存在目前瀏覽器中。";

        showToast("已恢復預設設計。");

    }


    // =====================================
    // 25. 封面主題事件
    // =====================================

    document.querySelectorAll('input[name="coverTheme"]').forEach(
        function (item) {

            item.addEventListener("change", updateCoverTheme);

        }
    );


    // =====================================
    // 26. 封面形式事件
    // =====================================

    document.querySelectorAll('input[name="coverType"]').forEach(
        function (item) {

            item.addEventListener("change", updateCoverType);

        }
    );


    // =====================================
    // 27. 封面文字事件
    // =====================================

    coverTitle.addEventListener("input", updateCoverText);

    coverSubtitle.addEventListener("input", updateCoverText);


    // =====================================
    // 28. 禮盒格數事件
    // =====================================

    document.querySelectorAll('input[name="boxSize"]').forEach(
        function (item) {

            item.addEventListener("change", handleBoxSizeChange);

        }
    );


    // =====================================
    // 29. 漢餅選擇事件
    // =====================================

    document.querySelectorAll('input[name="pastry"]').forEach(
        function (item) {

            item.addEventListener("change", handlePastrySelection);

        }
    );


    // =====================================
    // 30. 祝福卡事件
    // =====================================

    giftOccasion.addEventListener("change", updateMessagePreview);

    receiverName.addEventListener("input", updateMessagePreview);

    giftMessage.addEventListener("input", updateMessagePreview);


    // =====================================
    // 31. 儲存與重新設計事件
    // =====================================

    saveDesign.addEventListener("click", saveCurrentDesign);

    resetDesign.addEventListener("click", resetAllDesign);


    // =====================================
    // 32. 手機版導覽列
    // =====================================

    const menuToggle = document.getElementById("menuToggle");

    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            menuToggle.classList.toggle("active");

        });


        document.addEventListener("click", function (event) {

            if (
                !menuToggle.contains(event.target) &&
                !navMenu.contains(event.target)
            ) {

                navMenu.classList.remove("active");

                menuToggle.classList.remove("active");

            }

        });


        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");

                menuToggle.classList.remove("active");

            });

        });

    }


    // =====================================
    // 33. 回到頂端
    // =====================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 400) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        });


        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =====================================
    // 34. 導覽列捲動效果
    // =====================================

    const navbar = document.getElementById("navbar");

    if (navbar) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 30) {

                navbar.classList.add("scrolled");

            } else {

                navbar.classList.remove("scrolled");

            }

        });

    }


    // =====================================
    // 35. 更新頁尾年份
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    // =====================================
    // 36. 初始化頁面
    // =====================================

    loadSavedDesign();

    updateCoverTheme();

    updateCoverText();

    updateCoverType();

    updatePastryCount();

    updatePastryPreview();

    updatePrice();

    updateMessagePreview();

});