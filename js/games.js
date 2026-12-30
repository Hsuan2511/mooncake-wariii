
/* =========================================
   月餅 Wariii｜趣味遊戲
   Games JavaScript
========================================= */


document.addEventListener("DOMContentLoaded", function () {


    // ===== 1. 取得 HTML 元素 =====

    const moodButtons = document.querySelectorAll(".mood-button");

    const drawButton = document.getElementById("drawButton");

    const fortuneIntro = document.getElementById("fortuneIntro");

    const fortuneResult = document.getElementById("fortuneResult");

    const drawAgainButton = document.getElementById("drawAgainButton");

    const shareButton = document.getElementById("shareButton");

    const resultLevel = document.getElementById("resultLevel");

    const resultTitle = document.getElementById("resultTitle");

    const resultPoem = document.getElementById("resultPoem");

    const resultMessage = document.getElementById("resultMessage");

    const resultPastry = document.getElementById("resultPastry");

    const resultPastryReason = document.getElementById("resultPastryReason");

    const menuToggle = document.getElementById("menuToggle");

    const navMenu = document.getElementById("navMenu");

    const backToTop = document.getElementById("backToTop");


    // ===== 2. 儲存目前選擇的心情 =====

    let selectedMood = "";

    let currentFortune = null;


    // ===== 3. Z 世代心情籤詩資料 =====

    const fortuneData = {

        // 01. 今天想轟炸學校
        school: [
            {
                level: "情緒釋放籤",
                title: "今日宜保持冷靜",
                poem: "千般煩惱先放下，\n明日再來戰天下。",
                message: "今天的學校好像特別不順眼？先深呼吸，讓怒氣暫時下線。你可以不喜歡今天，但別讓今天毀掉你的好心情。",
                pastry: "鳳梨酥",
                reason: "酸甜滋味提醒你，苦日子裡也能找到一點甜。"
            },
            {
                level: "逆轉勝籤",
                title: "忍一時風平浪靜",
                poem: "今日不與煩事爭，\n留得好心情再出征。",
                message: "想發瘋的時候，就先讓自己離開煩人的事情一下。今天的任務不是征服世界，而是平安下課、順利回家。",
                pastry: "蛋黃酥",
                reason: "經典好滋味，適合獎勵努力忍住脾氣的自己。"
            }
        ],

        // 02. 霹靂卡霹靂拉拉主管變成狗
        boss: [
            {
                level: "魔法願望籤",
                title: "願望先放在心裡",
                poem: "咒語念完心情好，\n煩惱通通變小狗。",
                message: "如果今天能施展魔法，希望所有難搞的事情都變得溫馴。現實中先別急著施法，保持距離、保護心情才是王道。",
                pastry: "芋頭酥",
                reason: "溫柔細膩的滋味，安撫今天被工作消耗的心。"
            },
            {
                level: "奇蹟降臨籤",
                title: "好運正在讀取",
                poem: "咒語一響好運來，\n煩人事情快走開。",
                message: "今天的你需要的不是更多指令，而是一點自由。希望主管突然變得好溝通，待辦事項自動消失一半。",
                pastry: "綠豆椪",
                reason: "清爽溫潤的滋味，讓心情重新回到平靜。"
            }
        ],

        // 03. 想躺平一下
        lazy: [
            {
                level: "躺平上上籤",
                title: "休息也是種努力",
                poem: "花開不必日日催，\n好好休息再起飛。",
                message: "今天不想努力也沒關係！你不是機器，不需要每天都滿格運轉。躺一下、放空一下，明天再繼續也不遲。",
                pastry: "太陽餅",
                reason: "酥香甜美，適合搭配一段什麼都不做的時光。"
            },
            {
                level: "放空吉籤",
                title: "今日宜無所事事",
                poem: "清風明月皆自在，\n不趕時間也可愛。",
                message: "今日行程：吃飯、睡覺、發呆。若能完成以上三件事，你今天已經非常優秀了。",
                pastry: "鳳凰酥",
                reason: "甜甜的滋味，讓今天的放鬆更有儀式感。"
            }
        ],

        // 04. 電量只剩 1%
        battery: [
            {
                level: "充電吉籤",
                title: "請立即補充能量",
                poem: "雲淡風輕慢慢走，\n養足精神再出手。",
                message: "你的身心電量已經亮紅燈，請停止無限加班模式。今天先把自己照顧好，不需要勉強自己成為超人。",
                pastry: "綠豆椪",
                reason: "溫和細緻的滋味，陪你慢慢恢復能量。"
            },
            {
                level: "低耗能籤",
                title: "省電模式啟動",
                poem: "一日三餐皆重要，\n睡飽吃好煩惱少。",
                message: "今天只開啟必要功能就好！不重要的訊息晚點回、不急的事情明天做，先讓自己充飽電。",
                pastry: "蛋黃酥",
                reason: "熟悉的經典滋味，給自己一份簡單的慰勞。"
            }
        ],

        // 05. 社交電量耗盡
        social: [
            {
                level: "獨處上上籤",
                title: "安靜也是種幸福",
                poem: "不問人間喧鬧事，\n一人也有好風景。",
                message: "今天不想聊天、不想聚會，完全可以理解。獨處不是孤單，而是把時間留給真正需要被照顧的自己。",
                pastry: "芋頭酥",
                reason: "細膩的口感，適合一個人安靜享受。"
            },
            {
                level: "免社交吉籤",
                title: "訊息晚點再回",
                poem: "人情往來不必急，\n留點空間給自己。",
                message: "今天可以安心當個安靜的旁觀者。不是每個邀約都要答應，也不是每則訊息都要秒回。",
                pastry: "太陽餅",
                reason: "配上一杯喜歡的飲料，享受自己的小世界。"
            }
        ],

        // 06. 事情好多好煩
        busy: [
            {
                level: "整理思緒籤",
                title: "一件一件慢慢來",
                poem: "千頭萬緒先理清，\n一步一步自有晴。",
                message: "待辦事項看起來很多，但你不需要一次完成全部。先挑最重要的一件開始，完成一件就少一份壓力。",
                pastry: "鳳梨酥",
                reason: "酸甜滋味，為忙碌的日子增添一點好心情。"
            },
            {
                level: "效率加持籤",
                title: "忙中也要有甜",
                poem: "手中事情雖繁多，\n心留一處好生活。",
                message: "先把腦袋裡的事情寫下來吧！不用全部記在心裡。安排順序、逐一處理，你會發現事情沒有想像中可怕。",
                pastry: "鳳凰酥",
                reason: "香甜滋味，提醒自己忙碌之餘也要好好吃飯。"
            }
        ],

        // 07. 選擇困難中
        choice: [
            {
                level: "方向指引籤",
                title: "跟著心意走就好",
                poem: "前方道路千萬條，\n選定一條便逍遙。",
                message: "沒有哪個選擇能保證百分之百正確。先想想什麼對現在的你最重要，再做決定。選了就勇敢走下去。",
                pastry: "蛋黃酥",
                reason: "經典滋味不容易出錯，今天先給自己一點確定感。"
            },
            {
                level: "隨心所欲籤",
                title: "別讓猶豫困住你",
                poem: "花有百樣各自美，\n不必事事求完美。",
                message: "如果兩個選項都不錯，就不用一直糾結哪個才是最佳解。人生不是考試，沒有每一題都只有標準答案。",
                pastry: "芋頭酥",
                reason: "換個口味，也許就能發現新的喜歡。"
            }
        ],

        // 08. 有點小內耗
        overthink: [
            {
                level: "放過自己籤",
                title: "別替明天煩惱",
                poem: "昨日之事隨風去，\n今日之心好好惜。",
                message: "你是不是又在腦中重播剛剛的對話？也許別人早就忘記了。別用自己的想像，懲罰已經很努力的自己。",
                pastry: "綠豆椪",
                reason: "溫潤的滋味，陪你把心裡的結慢慢打開。"
            },
            {
                level: "心靈放晴籤",
                title: "你沒有想得那麼糟",
                poem: "月有陰晴雲有散，\n心寬一寸路更寬。",
                message: "不是所有事情都需要反覆檢討，也不是每個人的反應都代表你做錯了什麼。今天試著對自己溫柔一點。",
                pastry: "鳳梨酥",
                reason: "酸甜交織，就像生活不完美也依然值得期待。"
            }
        ],

        // 09. 想被肯定一下
        recognition: [
            {
                level: "值得被看見籤",
                title: "你的努力沒有白費",
                poem: "無聲耕耘終有日，\n一點一滴皆成詩。",
                message: "你可能覺得自己做得還不夠好，但別忘了，你已經比昨天多努力了一點。請不要只看見不足，也看看自己走了多遠。",
                pastry: "鳳凰酥",
                reason: "香甜豐富的滋味，送給值得被好好肯定的你。"
            },
            {
                level: "自我肯定籤",
                title: "你已經很棒了",
                poem: "不必等人來喝采，\n心中自有花盛開。",
                message: "即使今天沒有人稱讚你，也不代表你的付出沒有價值。你做過的努力，都值得自己好好記住。",
                pastry: "蛋黃酥",
                reason: "經典而踏實，像是給努力生活的自己一份獎勵。"
            }
        ],

        // 10. 期待好事發生
        lucky: [
            {
                level: "好運降臨籤",
                title: "幸運正在靠近",
                poem: "春風送暖好花開，\n驚喜悄悄入夢來。",
                message: "今天請保持期待！也許是一份意外的好消息、一頓好吃的晚餐，或是一個剛好出現的好機會。",
                pastry: "鳳梨酥",
                reason: "鳳梨寓意好運旺來，為今天添一點好兆頭。"
            },
            {
                level: "驚喜加倍籤",
                title: "今天適合遇見美好",
                poem: "心懷期待向前行，\n好事自會來敲門。",
                message: "生活偶爾會偷偷準備驚喜給你。今天多留意身邊的小美好，說不定幸運就在下一個轉角。",
                pastry: "鳳凰酥",
                reason: "甜甜的好滋味，讓好運從今天開始。"
            }
        ],

        // 11. 戀愛腦上線
        love: [
            {
                level: "桃花甜蜜籤",
                title: "心有所念皆是甜",
                poem: "一念相思藏心底，\n微風也似有甜意。",
                message: "想念一個人的心情，有時候真的藏不住。可以傳一則訊息、分享一件小事，也別忘了好好照顧自己的生活。",
                pastry: "鳳凰酥",
                reason: "甜蜜滋味，適合把喜歡化成一份小小心意。"
            },
            {
                level: "心動吉籤",
                title: "喜歡自己也重要",
                poem: "花開自有芬芳日，\n心中有愛便晴朗。",
                message: "喜歡一個人很美好，但也別忘了把自己放在心上。願你的心意有人珍惜，也願你一直保有自己的光芒。",
                pastry: "芋頭酥",
                reason: "溫柔細膩的滋味，送給正在心動的你。"
            }
        ],

        // 12. 想偷偷變厲害
        improve: [
            {
                level: "潛力爆發籤",
                title: "默默努力終有回響",
                poem: "今日埋下小小種，\n他日枝頭見花紅。",
                message: "現在的進步可能還不明顯，但你正在累積實力。別急著和別人比較，持續前進的你，已經很值得驕傲。",
                pastry: "太陽餅",
                reason: "層層酥香，就像每一次努力累積的成果。"
            },
            {
                level: "實力養成籤",
                title: "未來的你會感謝現在",
                poem: "日日精進不求快，\n水滴石穿自有成。",
                message: "不用一夜之間變得很厲害。每天學一點、做一點，慢慢累積的能力，終究會在某一天派上用場。",
                pastry: "綠豆椪",
                reason: "細緻而踏實，獻給持續成長的自己。"
            }
        ],

        // 13. 今天超有能量
        energy: [
            {
                level: "能量滿格籤",
                title: "乘風破浪正當時",
                poem: "胸懷熱望向前行，\n萬里晴空任你行。",
                message: "今天的你根本自帶主角光環！趁著這股好狀態，把一直想做的事情拿出來完成吧。",
                pastry: "鳳梨酥",
                reason: "旺來好寓意，搭配滿滿行動力，今天就要順順利利。"
            },
            {
                level: "氣勢如虹籤",
                title: "今天就是你的主場",
                poem: "心中有光步不停，\n所向之處皆風景。",
                message: "你現在的狀態非常適合挑戰新事物。保持這份熱情，但也記得適時休息，讓好狀態持續更久。",
                pastry: "蛋黃酥",
                reason: "經典好滋味，犒賞今天充滿行動力的你。"
            }
        ],

        // 14. 只想當個快樂的人
        happy: [
            {
                level: "快樂無敵籤",
                title: "開心最大其他隨意",
                poem: "人生苦短須盡歡，\n一點甜蜜勝千言。",
                message: "今天不需要想太多大道理！吃喜歡的東西、聽喜歡的歌、和喜歡的人待在一起，快樂就是最好的答案。",
                pastry: "鳳凰酥",
                reason: "香甜好滋味，讓今天的快樂再多一點。"
            },
            {
                level: "幸福加倍籤",
                title: "把日子過成喜歡的樣子",
                poem: "尋常日子有歡喜，\n一餐一飯皆珍惜。",
                message: "不一定要有什麼大成就才值得開心。今天能笑一笑、吃頓好飯、平安度過，就是值得收藏的一天。",
                pastry: "鳳梨酥",
                reason: "甜甜的好滋味，為平凡生活加上一點幸福。"
            }
        ]

    };


    // ===== 4. 選擇今日心情 =====

    moodButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedMood = button.dataset.mood;

            moodButtons.forEach(function (item) {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            if (drawButton) {
                drawButton.disabled = false;
                drawButton.textContent = "抽取今日祝福";
            }

        });

    });


    // ===== 5. 抽取籤詩 =====

    function drawFortune() {

        if (selectedMood === "") {
            return;
        }

        const availableFortunes = fortuneData[selectedMood];

        const randomIndex = Math.floor(
            Math.random() * availableFortunes.length
        );

        currentFortune = availableFortunes[randomIndex];

        showFortuneResult(currentFortune);

    }


    // ===== 6. 顯示籤詩結果 =====

    function showFortuneResult(fortune) {

        if (!fortuneIntro || !fortuneResult) {
            return;
        }

        resultLevel.textContent = fortune.level;
        resultTitle.textContent = fortune.title;
        resultPoem.textContent = fortune.poem;
        resultMessage.textContent = fortune.message;
        resultPastry.textContent = fortune.pastry;
        resultPastryReason.textContent = fortune.reason;

        fortuneIntro.hidden = true;

        fortuneResult.hidden = false;

        fortuneResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    // ===== 7. 點擊抽籤按鈕 =====

    if (drawButton) {

        drawButton.addEventListener("click", function () {
            drawFortune();
        });

    }


    // ===== 8. 再抽一次 =====

    if (drawAgainButton) {

        drawAgainButton.addEventListener("click", function () {

            fortuneResult.hidden = true;

            fortuneIntro.hidden = false;

            currentFortune = null;

            drawButton.textContent = "再次抽取祝福";

            fortuneIntro.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

    }


    // ===== 9. 複製今日祝福 =====

    if (shareButton) {

        shareButton.addEventListener("click", async function () {

            if (currentFortune === null) {
                return;
            }

            const shareText =
                "【月餅 Wariii｜今日解憂運勢籤】\n\n" +
                currentFortune.level + "\n" +
                currentFortune.title + "\n\n" +
                currentFortune.poem + "\n\n" +
                currentFortune.message + "\n\n" +
                "今日心意推薦：" + currentFortune.pastry + "\n" +
                currentFortune.reason;

            try {

                await navigator.clipboard.writeText(shareText);

                shareButton.textContent = "已複製祝福！";

            } catch (error) {

                shareButton.textContent = "目前無法複製，請手動選取";

            }

            setTimeout(function () {

                shareButton.textContent = "複製我的今日祝福";

            }, 2000);

        });

    }


    // ===== 10. 手機版選單 =====

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("open");

        });

        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("open");

            });

        });

    }


    // ===== 11. 回到頂部 =====

    window.addEventListener("scroll", function () {

        if (backToTop) {

            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }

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


    // =========================================
    // 12. 幸運刮刮卡遊戲
    // =========================================


    // ===== 12-1. 取得 HTML 元素 =====

    const scratchCanvas = document.getElementById("scratchCanvas");

    const scratchCard = document.getElementById("scratchCard");

    const scratchHint = document.getElementById("scratchHint");

    const scratchPrizeTitle = document.getElementById("scratchPrizeTitle");

    const scratchPrizeDescription = document.getElementById("scratchPrizeDescription");

    const scratchProgressText = document.getElementById("scratchProgressText");

    const scratchProgressBar = document.getElementById("scratchProgressBar");

    const scratchInstruction = document.getElementById("scratchInstruction");

    const scratchResultMessage = document.getElementById("scratchResultMessage");

    const scratchAgainButton = document.getElementById("scratchAgainButton");


    // ===== 12-2. 取得 Canvas 繪圖工具 =====

    const scratchContext = scratchCanvas
        ? scratchCanvas.getContext("2d")
        : null;


    // ===== 12-3. 刮刮卡獎項資料 =====

    const scratchPrizes = [

        {
            title: "鳳梨酥小驚喜",
            description: "酸甜交織的好滋味，願你今天好運旺來。",
            message: "恭喜你！今天適合收下一份甜甜的心意。"
        },

        {
            title: "幸福蛋黃酥",
            description: "經典美味，陪伴每一個值得紀念的時刻。",
            message: "今天的你，值得被好好犒賞！"
        },

        {
            title: "綠豆椪的溫柔",
            description: "細緻溫潤的滋味，讓生活多一點平靜。",
            message: "願你今天的煩惱，都能慢慢放下。"
        },

        {
            title: "今日好運加倍",
            description: "願每一件期待的事情，都有美好的回應。",
            message: "今天請帶著期待，迎接生活中的小驚喜。"
        },

        {
            title: "專屬祝福一份",
            description: "願你所想的美好，都能一點一點實現。",
            message: "這份祝福只送給今天的你。"
        },

        {
            title: "心意收藏家",
            description: "生活中的小小幸福，也值得好好收藏。",
            message: "別忘了，平凡的日子也有值得開心的事。"
        },

        {
            title: "幸福正在靠近",
            description: "願你遇見好事，也遇見更喜歡的自己。",
            message: "今天請對自己好一點，好運正在路上。"
        }

    ];


    // ===== 12-4. 刮刮卡狀態 =====

    let isScratching = false;

    let isScratchFinished = false;

    let scratchPercent = 0;

    let currentScratchPrize = null;

    let scratchLastCheck = 0;

    let scratchLastPosition = null;


    // 刮除比例達到 45% 即可揭曉

    const scratchTarget = 45;


    // ===== 12-5. 隨機選擇獎項 =====

    function selectScratchPrize() {

        const randomIndex = Math.floor(
            Math.random() * scratchPrizes.length
        );

        currentScratchPrize = scratchPrizes[randomIndex];

        if (scratchPrizeTitle) {
            scratchPrizeTitle.textContent = currentScratchPrize.title;
        }

        if (scratchPrizeDescription) {
            scratchPrizeDescription.textContent = currentScratchPrize.description;
        }

    }


    // ===== 12-6. 建立刮刮卡塗層 =====

    function createScratchCover() {

        if (!scratchCanvas || !scratchContext || !scratchCard) {
            return;
        }

        const rect = scratchCard.getBoundingClientRect();

        const pixelRatio = window.devicePixelRatio || 1;

        const canvasWidth = rect.width;

        const canvasHeight = rect.height;


        // 避免容器尚未完成排版
        if (canvasWidth <= 0 || canvasHeight <= 0) {
            return;
        }


        // 設定 Canvas 實際解析度
        scratchCanvas.width = Math.round(canvasWidth * pixelRatio);

        scratchCanvas.height = Math.round(canvasHeight * pixelRatio);


        // 讓 Canvas 繪圖尺寸對應 CSS 尺寸
        scratchContext.setTransform(
            pixelRatio,
            0,
            0,
            pixelRatio,
            0,
            0
        );


        // 清除原本塗層
        scratchContext.globalCompositeOperation = "source-over";

        scratchContext.clearRect(
            0,
            0,
            canvasWidth,
            canvasHeight
        );


        // 建立香檳金漸層
        const gradient = scratchContext.createLinearGradient(
            0,
            0,
            canvasWidth,
            canvasHeight
        );

        gradient.addColorStop(0, "#D7C49F");
        gradient.addColorStop(0.35, "#B89B6B");
        gradient.addColorStop(0.65, "#E4D3B0");
        gradient.addColorStop(1, "#B99B6A");


        scratchContext.fillStyle = gradient;

        scratchContext.fillRect(
            0,
            0,
            canvasWidth,
            canvasHeight
        );


        // 加入細緻的金色紋理
        scratchContext.globalAlpha = 0.16;

        scratchContext.strokeStyle = "#FFF8E9";

        scratchContext.lineWidth = 1;


        for (
            let x = -canvasHeight;
            x < canvasWidth + canvasHeight;
            x += 18
        ) {

            scratchContext.beginPath();

            scratchContext.moveTo(x, 0);

            scratchContext.lineTo(
                x + canvasHeight,
                canvasHeight
            );

            scratchContext.stroke();

        }


        // 還原透明度
        scratchContext.globalAlpha = 1;


        /*
            重要修改：

            不再使用 Canvas 繪製文字或問號。

            原因：
            HTML 的 scratch-cover-hint
            已經負責顯示提示文字。

            Canvas 只負責金色塗層，
            避免兩層文字重疊。
        */


        // 設定刮除模式
        scratchContext.globalCompositeOperation = "destination-out";


        // 重設刮卡狀態
        isScratching = false;

        isScratchFinished = false;

        scratchPercent = 0;

        scratchLastCheck = 0;

        scratchLastPosition = null;


        // 顯示刮刮卡表面
        scratchCanvas.style.pointerEvents = "auto";

        if (scratchHint) {
            scratchHint.style.display = "flex";
        }


        // 重設進度
        if (scratchProgressText) {
            scratchProgressText.textContent = "0%";
        }

        if (scratchProgressBar) {
            scratchProgressBar.style.width = "0%";
        }


        // 重設提示文字
        if (scratchInstruction) {

            scratchInstruction.innerHTML =
                '<span>✦</span> 用手指或滑鼠滑動卡片，即可揭曉今日驚喜';

        }

        if (scratchResultMessage) {

            scratchResultMessage.textContent =
                "今天的幸運，等你親手揭曉。";

        }

        if (scratchAgainButton) {

            scratchAgainButton.textContent = "再抽一張刮刮卡";

        }

    }


    // ===== 12-7. 取得滑鼠或手指位置 =====

    function getScratchPosition(event) {

        const rect = scratchCanvas.getBoundingClientRect();

        return {

            x: event.clientX - rect.left,

            y: event.clientY - rect.top

        };

    }


    // ===== 12-8. 開始刮卡 =====

    function startScratching(event) {

        if (isScratchFinished || !scratchContext) {
            return;
        }

        isScratching = true;

        event.preventDefault();


        const position = getScratchPosition(event);

        scratchLastPosition = position;


        // 刮除按下位置
        scratchContext.beginPath();

        scratchContext.arc(
            position.x,
            position.y,
            20,
            0,
            Math.PI * 2
        );

        scratchContext.fill();


        // 捕捉目前操作指標
        if (scratchCanvas.setPointerCapture) {

            try {
                scratchCanvas.setPointerCapture(event.pointerId);
            } catch (error) {
                // 部分裝置可能不支援，忽略即可
            }

        }

    }


    // ===== 12-9. 移動滑鼠或手指刮開塗層 =====

    function moveScratching(event) {

        if (!isScratching || isScratchFinished || !scratchContext) {
            return;
        }

        event.preventDefault();


        const position = getScratchPosition(event);


        // 設定刮除筆刷
        scratchContext.lineWidth = 40;

        scratchContext.lineCap = "round";

        scratchContext.lineJoin = "round";


        // 從上一個位置連續刮除
        scratchContext.beginPath();

        if (scratchLastPosition) {

            scratchContext.moveTo(
                scratchLastPosition.x,
                scratchLastPosition.y
            );

        } else {

            scratchContext.moveTo(
                position.x,
                position.y
            );

        }


        scratchContext.lineTo(
            position.x,
            position.y
        );

        scratchContext.stroke();


        // 更新筆刷位置
        scratchLastPosition = position;


        // 每隔一小段時間檢查刮除比例
        const now = Date.now();

        if (now - scratchLastCheck > 180) {

            scratchLastCheck = now;

            checkScratchProgress();

        }

    }


    // ===== 12-10. 結束刮卡 =====

    function stopScratching() {

        if (!isScratching) {
            return;
        }

        isScratching = false;

        scratchLastPosition = null;

        if (scratchContext) {
            scratchContext.beginPath();
        }

        checkScratchProgress();

    }


    // ===== 12-11. 計算刮除比例 =====

    function checkScratchProgress() {

        if (isScratchFinished || !scratchContext || !scratchCanvas) {
            return;
        }


        const width = scratchCanvas.width;

        const height = scratchCanvas.height;


        // 取得 Canvas 像素資料
        const imageData = scratchContext.getImageData(
            0,
            0,
            width,
            height
        );


        const pixels = imageData.data;

        let transparentPixels = 0;

        let totalPixels = 0;


        // 每隔幾個像素檢查一次，降低運算量
        for (let i = 3; i < pixels.length; i += 16) {

            totalPixels++;

            if (pixels[i] < 128) {
                transparentPixels++;
            }

        }


        // 計算刮除百分比
        scratchPercent = Math.floor(
            (transparentPixels / totalPixels) * 100
        );


        // 更新進度文字
        if (scratchProgressText) {

            scratchProgressText.textContent =
                scratchPercent + "%";

        }


        // 更新進度條
        if (scratchProgressBar) {

            scratchProgressBar.style.width =
                scratchPercent + "%";

        }


        // 刮除達到指定比例
        if (scratchPercent >= scratchTarget) {

            finishScratchCard();

        }

    }


    // ===== 12-12. 揭曉刮刮卡結果 =====

    function finishScratchCard() {

        if (isScratchFinished || !scratchContext || !scratchCanvas) {
            return;
        }


        isScratchFinished = true;

        isScratching = false;

        scratchLastPosition = null;


        // 完全清除塗層
        scratchContext.save();

        scratchContext.setTransform(1, 0, 0, 1, 0, 0);

        scratchContext.clearRect(
            0,
            0,
            scratchCanvas.width,
            scratchCanvas.height
        );

        scratchContext.restore();


        // 隱藏刮卡提示
        if (scratchHint) {
            scratchHint.style.display = "none";
        }


        // 禁止繼續刮卡
        scratchCanvas.style.pointerEvents = "none";


        // 更新進度
        if (scratchProgressText) {
            scratchProgressText.textContent = "100%";
        }

        if (scratchProgressBar) {
            scratchProgressBar.style.width = "100%";
        }


        // 顯示結果訊息
        if (scratchInstruction) {

            scratchInstruction.innerHTML =
                '<span>✦</span> 恭喜你，成功揭曉今日驚喜！';

        }

        if (scratchResultMessage && currentScratchPrize) {

            scratchResultMessage.textContent =
                currentScratchPrize.message;

        }


        // 更改按鈕文字
        if (scratchAgainButton) {

            scratchAgainButton.textContent = "再領取一張驚喜";

        }


        // 讓使用者看到完整結果
        if (scratchCard) {

            scratchCard.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    }


    // ===== 12-13. 重新抽取刮刮卡 =====

    function resetScratchCard() {

        // 隨機產生新的獎項
        selectScratchPrize();

        // 重新建立刮刮塗層
        createScratchCover();

    }


    // ===== 12-14. 綁定滑鼠與手指事件 =====

    if (scratchCanvas && scratchContext && scratchCard) {

        // 滑鼠或手指按下
        scratchCanvas.addEventListener(
            "pointerdown",
            startScratching
        );


        // 滑鼠或手指移動
        scratchCanvas.addEventListener(
            "pointermove",
            moveScratching
        );


        // 滑鼠或手指放開
        scratchCanvas.addEventListener(
            "pointerup",
            stopScratching
        );


        // 手指或滑鼠離開畫布
        scratchCanvas.addEventListener(
            "pointerleave",
            stopScratching
        );


        // 中斷操作
        scratchCanvas.addEventListener(
            "pointercancel",
            stopScratching
        );


        // 點擊重新抽卡
        if (scratchAgainButton) {

            scratchAgainButton.addEventListener(
                "click",
                resetScratchCard
            );

        }


        // 第一次載入遊戲
        selectScratchPrize();


        // 等待頁面排版完成再建立塗層
        requestAnimationFrame(function () {

            createScratchCover();

        });


        // 視窗尺寸改變時重新建立刮刮卡
        window.addEventListener("resize", function () {

            if (!isScratchFinished) {

                createScratchCover();

            }

        });

    }


    // ===== 13. 顯示目前年份 =====

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


});
