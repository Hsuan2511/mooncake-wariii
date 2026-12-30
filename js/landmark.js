
// =========================================
// 月餅 Wariii｜全台門市集章
// Landmark & Store Collection
// =========================================


// ===== 1. 門市資料 =====

// 一般門市資料
// region 用來判斷門市所屬地區
// city 用來顯示縣市名稱
// stampText 是每間門市印章上的代表文字

const regularStores = [

    // ---------- 北部地區 ----------

    {
        id: "taipei-big-dome",
        region: "north",
        regionName: "北部地區",
        city: "台北市",
        name: "遠東 Garden City 大巨蛋店",
        address: "台北市信義區忠孝東路四段505號B2",
        phone: "02-27683618",
        stampText: "巨蛋"
    },

    {
        id: "taipei-a8",
        region: "north",
        regionName: "北部地區",
        city: "台北市",
        name: "新光三越信義A8店",
        address: "台北市信義區松高路12號B2F",
        phone: "02-27588356",
        stampText: "信義"
    },

    {
        id: "taipei-regent",
        region: "north",
        regionName: "北部地區",
        city: "台北市",
        name: "晶華酒店門市（台北旗艦店）",
        address: "台北市中山區中山北路二段39巷3號1F",
        phone: "02-25112295",
        stampText: "晶華"
    },

    {
        id: "taipei-nanshi",
        region: "north",
        regionName: "北部地區",
        city: "台北市",
        name: "台北新光三越南西店",
        address: "台北市中山區南京西路12號B2",
        phone: "02-25217798",
        stampText: "南西"
    },

    {
        id: "taipei-sogo",
        region: "north",
        regionName: "北部地區",
        city: "台北市",
        name: "台北忠孝SOGO店",
        address: "台北市大安區忠孝東路四段45號B2",
        phone: "02-77112959",
        stampText: "忠孝"
    },

    {
        id: "hsinchu-big-city",
        region: "north",
        regionName: "北部地區",
        city: "新竹市",
        name: "新竹遠東巨城店",
        address: "新竹市東區中央路229號B1",
        phone: "03-5355986",
        stampText: "巨城"
    },


    // ---------- 中部地區 ----------

    {
        id: "taichung-hanshin",
        region: "central",
        regionName: "中部地區",
        city: "台中市",
        name: "台中漢神洲際店",
        address: "台中市北屯區崇德路三段865號B1",
        phone: "04-24222990",
        stampText: "洲際"
    },

    {
        id: "taichung-sogo",
        region: "central",
        regionName: "中部地區",
        city: "台中市",
        name: "台中新光三越",
        address: "台中市西屯區台灣大道三段301號B2",
        phone: "04-22513403",
        stampText: "新光"
    },


    // ---------- 南部地區 ----------

    {
        id: "tainan-flagship",
        region: "south",
        regionName: "南部地區",
        city: "台南市",
        name: "台南旗艦店（林森路門市）",
        address: "台南市東區林森路二段184號",
        phone: "06-2387666",
        stampText: "林森"
    },

    {
        id: "tainan-skm",
        region: "south",
        regionName: "南部地區",
        city: "台南市",
        name: "台南新光三越新天地",
        address: "台南市中西區西門路一段658號B2",
        phone: "06-3030453",
        stampText: "新天地"
    },

    {
        id: "kaohsiung-hanshin",
        region: "south",
        regionName: "南部地區",
        city: "高雄市",
        name: "高雄漢神本館",
        address: "高雄市前金區成功一路266-1號B3F",
        phone: "07-2013599",
        stampText: "漢神"
    },

    {
        id: "kaohsiung-hanbing",
        region: "south",
        regionName: "南部地區",
        city: "高雄市",
        name: "高雄漢餅房",
        address: "高雄市大寮區捷西路298號",
        phone: "07-7018986",
        stampText: "漢餅"
    },

    {
        id: "kaohsiung-arena",
        region: "south",
        regionName: "南部地區",
        city: "高雄市",
        name: "漢神巨蛋店",
        address: "高雄市左營區博愛二路777號B1",
        phone: "07-5225608",
        stampText: "巨蛋"
    },

    {
        id: "kaohsiung-zhongzheng",
        region: "south",
        regionName: "南部地區",
        city: "高雄市",
        name: "高雄中正店",
        address: "高雄市前金區中正四路84號",
        phone: "07-2888202",
        stampText: "中正"
    }

];


// ===== 2. 高鐵門市資料 =====

// 高鐵門市另外設計成旅行限定章
// 不與一般門市的地區篩選混在一起

const hsrStores = [

    {
        id: "hsr-taoyuan",
        city: "桃園市",
        name: "桃園高鐵店",
        address: "桃園市中壢區高鐵北路一段6號1樓",
        phone: "03-2611889",
        stampText: "桃園"
    },

    {
        id: "hsr-taichung",
        city: "台中市",
        name: "台中高鐵店",
        address: "台中市烏日區站區二路8號",
        phone: "04-36000521",
        stampText: "台中"
    },

    {
        id: "hsr-yunlin",
        city: "雲林縣",
        name: "雲林高鐵店",
        address: "雲林縣虎尾鎮站前東路301號",
        phone: "05-7008598",
        stampText: "雲林"
    },

    {
        id: "hsr-chiayi",
        city: "嘉義縣",
        name: "嘉義高鐵店",
        address: "嘉義縣太保市高鐵西路168號",
        phone: "05-3105515",
        stampText: "嘉義"
    },

    {
        id: "hsr-tainan",
        city: "台南市",
        name: "台南高鐵店",
        address: "台南市歸仁區歸仁大道100號",
        phone: "06-6005779",
        stampText: "台南"
    },

    {
        id: "hsr-zuoying",
        city: "高雄市",
        name: "左營高鐵店",
        address: "高雄市左營區高鐵路105號2樓",
        phone: "07-8628661",
        stampText: "左營"
    }

];


// ===== 3. localStorage 設定 =====

// 一般門市和高鐵門市分開儲存
// 重新整理網頁後，集章紀錄仍會保留

const STORE_STORAGE_KEY = "wariiiStoreStamps";
const HSR_STORAGE_KEY = "wariiiHsrStamps";


// 讀取已收藏的印章
function getSavedStamps(storageKey) {

    try {

        const savedData = localStorage.getItem(storageKey);

        if (!savedData) {
            return [];
        }

        const parsedData = JSON.parse(savedData);

        if (!Array.isArray(parsedData)) {
            return [];
        }

        return parsedData;

    } catch (error) {

        console.error("讀取集章資料失敗：", error);

        return [];

    }

}


// 儲存印章資料
function saveStamps(storageKey, stamps) {

    try {

        localStorage.setItem(
            storageKey,
            JSON.stringify(stamps)
        );

    } catch (error) {

        console.error("儲存集章資料失敗：", error);

        alert("目前無法儲存集章紀錄，請確認瀏覽器儲存空間設定。");

    }

}


// 目前已收藏的印章
let collectedStoreStamps = getSavedStamps(STORE_STORAGE_KEY);
let collectedHsrStamps = getSavedStamps(HSR_STORAGE_KEY);


// ===== 4. 取得 HTML 元素 =====

const storeGrid = document.getElementById("storeGrid");
const hsrGrid = document.getElementById("hsrGrid");

const collectedCount = document.getElementById("collectedCount");
const totalCount = document.getElementById("totalCount");
const progressPercent = document.getElementById("progressPercent");

const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const regionButtons = document.querySelectorAll(".region-btn");

const resetStampsBtn = document.getElementById("resetStampsBtn");


// ===== 5. 建立 Google Maps 連結 =====

function createMapUrl(address) {

    return "https://www.google.com/maps/search/?api=1&query="
        + encodeURIComponent(address);

}


// ===== 6. 建立門市卡片 =====

function createStoreCard(store, isHsr = false) {

    // 判斷這間門市是否已經集章
    const collectedList = isHsr
        ? collectedHsrStamps
        : collectedStoreStamps;

    const isCollected = collectedList.includes(store.id);

    // 決定卡片樣式
    const cardClass = isHsr
        ? "store-card hsr-card"
        : "store-card";

    // 一般門市顯示地區，高鐵門市顯示旅行限定
    const tagText = isHsr
        ? "高鐵旅行限定"
        : store.regionName;

    // 電話與地址連結
    const mapUrl = createMapUrl(store.address);

    return `

        <article class="${cardClass} ${isCollected ? "collected" : ""}"
                 data-store-id="${store.id}">

            <div class="store-card-top">

                <span class="store-region-tag">
                    ${tagText}
                </span>

                <span class="store-type-tag">
                    ${isHsr ? "HSR COLLECTION" : "STORE COLLECTION"}
                </span>

            </div>


            <div class="stamp-art">
                ${store.stampText}
            </div>


            <h3 class="store-name">
                ${store.name}
            </h3>


            <p class="store-city">
                ${store.city}
            </p>


            <p class="store-address">
                <span>⌖</span>
                <a href="${mapUrl}" target="_blank" rel="noopener noreferrer">
                    ${store.address}
                </a>
            </p>


            <p class="store-phone">
                <span>☎</span>
                <a href="tel:${store.phone}">
                    ${store.phone}
                </a>
            </p>


            <div class="store-card-bottom">

                <span class="store-status">
                    ${isCollected ? "✓ 已收藏此印章" : "尚未收藏"}
                </span>

                <button
                    class="stamp-btn ${isCollected ? "collected-btn" : ""}"
                    data-stamp-id="${store.id}"
                    data-stamp-type="${isHsr ? "hsr" : "store"}"
                >
                    ${isCollected ? "取消收藏" : "模擬集章"}
                </button>

            </div>

        </article>

    `;

}


// ===== 7. 顯示一般門市 =====

function renderStores(region = "all") {

    if (!storeGrid) {
        return;
    }

    // 依照選擇的地區篩選門市
    const filteredStores = region === "all"
        ? regularStores
        : regularStores.filter(store => store.region === region);

    // 將符合條件的門市建立成卡片
    storeGrid.innerHTML = filteredStores
        .map(store => createStoreCard(store))
        .join("");

}


// ===== 8. 顯示高鐵門市 =====

function renderHsrStores() {

    if (!hsrGrid) {
        return;
    }

    hsrGrid.innerHTML = hsrStores
        .map(store => createStoreCard(store, true))
        .join("");

}


// ===== 9. 更新集章進度 =====

function updateProgress() {

    const total = regularStores.length + hsrStores.length;

    const collected =
        collectedStoreStamps.length + collectedHsrStamps.length;

    // 計算完成百分比
    const percentage = total === 0
        ? 0
        : Math.round((collected / total) * 100);

    // 更新畫面數字
    if (collectedCount) {
        collectedCount.textContent = collected;
    }

    if (totalCount) {
        totalCount.textContent = total;
    }

    if (progressPercent) {
        progressPercent.textContent = percentage + "%";
    }

    if (progressText) {
        progressText.textContent = `${collected} / ${total}`;
    }

    // 更新進度條寬度
    if (progressFill) {
        progressFill.style.width = percentage + "%";
    }

}


// ===== 10. 模擬集章 =====

function toggleStamp(storeId, stampType) {

    // 判斷是一般門市還是高鐵門市
    const isHsr = stampType === "hsr";

    let stampList = isHsr
        ? collectedHsrStamps
        : collectedStoreStamps;

    const storageKey = isHsr
        ? HSR_STORAGE_KEY
        : STORE_STORAGE_KEY;

    // 找出目前點擊的門市
    const storeList = isHsr
        ? hsrStores
        : regularStores;

    const selectedStore = storeList.find(
        store => store.id === storeId
    );

    if (!selectedStore) {
        return;
    }

    // 如果已經收藏，點擊後就取消收藏
    if (stampList.includes(storeId)) {

        stampList = stampList.filter(
            id => id !== storeId
        );

        alert(`已取消「${selectedStore.name}」的紀念印章。`);

    } else {

        // 如果還沒收藏，就新增印章
        stampList.push(storeId);

        alert(`成功收藏「${selectedStore.name}」的紀念印章！`);

    }

    // 更新目前的收藏陣列
    if (isHsr) {
        collectedHsrStamps = stampList;
    } else {
        collectedStoreStamps = stampList;
    }

    // 儲存資料
    saveStamps(storageKey, stampList);

    // 重新顯示門市卡片
    const activeRegionButton = document.querySelector(".region-btn.active");

    const currentRegion = activeRegionButton
        ? activeRegionButton.dataset.region
        : "all";

    renderStores(currentRegion);
    renderHsrStores();

    // 更新進度
    updateProgress();

}


// ===== 11. 集章按鈕事件 =====

// 使用事件委派，讓動態產生的卡片也能使用按鈕
document.addEventListener("click", function (event) {

    const stampButton = event.target.closest(".stamp-btn");

    if (!stampButton) {
        return;
    }

    const storeId = stampButton.dataset.stampId;
    const stampType = stampButton.dataset.stampType;

    toggleStamp(storeId, stampType);

});


// ===== 12. 地區篩選事件 =====

regionButtons.forEach(button => {

    button.addEventListener("click", function () {

        // 取得目前選擇的地區
        const selectedRegion = this.dataset.region;

        // 移除其他按鈕的 active
        regionButtons.forEach(item => {
            item.classList.remove("active");
        });

        // 將目前按鈕設為 active
        this.classList.add("active");

        // 顯示對應門市
        renderStores(selectedRegion);

    });

});


// ===== 13. 重設集章紀錄 =====

if (resetStampsBtn) {

    resetStampsBtn.addEventListener("click", function () {

        const confirmReset = confirm(
            "確定要重設所有一般門市與高鐵門市的集章紀錄嗎？"
        );

        if (!confirmReset) {
            return;
        }

        // 清空兩種集章紀錄
        collectedStoreStamps = [];
        collectedHsrStamps = [];

        // 更新 localStorage
        saveStamps(STORE_STORAGE_KEY, collectedStoreStamps);
        saveStamps(HSR_STORAGE_KEY, collectedHsrStamps);

        // 重新顯示畫面
        renderStores();
        renderHsrStores();
        updateProgress();

        alert("集章紀錄已重設！");

    });

}


// ===== 14. 導覽列手機選單 =====

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");
        menuToggle.classList.toggle("active");

    });

    // 點擊導覽連結後關閉選單
    navMenu.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");
            menuToggle.classList.remove("active");

        });

    });

}


// ===== 15. 回到頂端 =====

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (!backToTop) {
        return;
    }

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

if (backToTop) {

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ===== 16. 滾動顯示動畫 =====

const revealObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


// 觀察所有 reveal 元素
function observeRevealElements() {

    document.querySelectorAll(".reveal").forEach(element => {

        revealObserver.observe(element);

    });

}


// ===== 17. 更新頁尾年份 =====

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// ===== 18. 網頁初始化 =====

function initializeLandmarkPage() {

    // 顯示一般門市
    renderStores();

    // 顯示高鐵門市
    renderHsrStores();

    // 更新集章進度
    updateProgress();

    // 啟用滾動動畫
    observeRevealElements();

}


// 等待 HTML 載入完成後執行
document.addEventListener("DOMContentLoaded", initializeLandmarkPage);
