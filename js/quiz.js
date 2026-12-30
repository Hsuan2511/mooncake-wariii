
/* =========================================
   月餅 Wariii｜漢餅人格測驗
   七道題目、四種人格、結果保存
========================================= */


/* ===== 1. 四種漢餅人格設定 ===== */

const personalityTypes = {

    pineapple: {
        name: "鳳梨酥人",
        icon: "🍍",
        slogan: "把溫暖藏進日常，把甜蜜分享給重要的人。",

        description:
            "你是一個溫暖、親切，而且很懂得分享的人。你不一定喜歡熱鬧的場合，但很重視身邊的人。對你來說，一份小小的心意，就能讓平凡的日子變得特別。你擅長用自己的方式傳遞快樂。",

        culture:
            "鳳梨酥以外層酥香與內餡風味形成鮮明層次，也常作為台灣伴手禮。這份人格借用它適合分享、傳遞在地風味的形象，象徵你願意把好心情帶給別人。",

        gift:
            "你送禮時在意的是對方收到時的感受。比起昂貴的禮物，你更喜歡挑選有故事、能一起分享，或能讓對方會心一笑的心意。",

        product: "台灣風味分享禮盒",
        productDescription:
            "以鳳梨酥為靈感，搭配祝福小卡，讓每一次分享都成為值得記住的日常。"
    },


    egg: {
        name: "蛋黃酥人",
        icon: "🥮",
        slogan: "外表沉穩，內心藏著自己的細膩與堅持。",

        description:
            "你是一個觀察力很強的人，做事喜歡有自己的節奏。你可能不會把所有想法都說出口，卻會默默注意別人的需求。你重視品質，也希望每件重要的事情都能做到自己滿意。",

        culture:
            "蛋黃酥以層層酥皮包裹內餡，中心的鹹蛋黃形成鮮明風味。這份人格以層次與內在核心作為創意比喻，象徵你外表沉穩、內心卻有豐富想法。",

        gift:
            "你送禮很重視細節，會考慮包裝、口味與對方的喜好。你不追求浮誇，而是希望每個選擇都有理由。",

        product: "細緻經典漢餅禮盒",
        productDescription:
            "以層次豐富的經典糕餅為靈感，適合重視質感與細節的送禮時刻。"
    },


    mungbean: {
        name: "綠豆椪人",
        icon: "🌿",
        slogan: "溫柔而踏實，總能在細節裡照顧身邊的人。",

        description:
            "你是一個可靠、耐心又有同理心的人。你不一定是最搶眼的那個，卻常常是大家需要時會想到的人。你喜歡穩定的生活，也懂得在忙碌中留意那些容易被忽略的小事。",

        culture:
            "綠豆椪是台灣經典漢餅之一，透過餅皮與內餡的搭配呈現傳統製餅特色。這份人格以經典、樸實的糕餅形象作為文化聯想，象徵你踏實而溫和的特質。",

        gift:
            "你送禮時會先想到對方真正需要什麼。你重視實用、真誠與陪伴，常常不需要太多華麗的話，就能讓人感受到你的用心。",

        product: "經典綠豆椪風格禮盒",
        productDescription:
            "以傳統糕餅的樸實風味為靈感，適合分享給家人、朋友與重要的人。"
    },


    bigcake: {
        name: "傳統大餅人",
        icon: "🎁",
        slogan: "重視每一份承諾，也珍惜值得紀念的時刻。",

        description:
            "你是一個重視情感與儀式的人。對你而言，重要的日子值得被好好準備，重要的人也值得被認真對待。你可能不常說出感性的話，但會用實際行動表達在乎。",

        culture:
            "傳統大餅與台灣婚嫁、節慶及人情往來有深厚連結，常承載祝福與分享的意義。這份人格借用漢餅作為心意傳遞媒介的文化形象，象徵你重視承諾與情感。",

        gift:
            "你喜歡有儀式感的送禮方式。無論是生日、畢業、感謝或重要紀念日，你都希望禮物能留下回憶，而不只是完成送禮這件事。",

        product: "祝福心意典藏禮盒",
        productDescription:
            "以傳統大餅與祝福文化為靈感，適合重要節日、家庭團聚與值得紀念的時刻。"
    }

};


/* ===== 2. 七道測驗題目 ===== */

// 每個選項代表一種人格傾向。
// 測驗不是對錯題，沒有標準答案。

const questions = [

    {
        category: "YOUR DAILY LIFE",
        title: "朋友突然傳訊息說今天心情不好，你會怎麼做？",

        answers: [
            {
                text: "約他吃點好吃的，讓心情慢慢變好。",
                type: "pineapple"
            },
            {
                text: "先了解發生什麼事，再給他實際建議。",
                type: "egg"
            },
            {
                text: "安靜陪伴，讓他知道有人在身邊。",
                type: "mungbean"
            },
            {
                text: "安排一個小驚喜，希望他重新開心起來。",
                type: "bigcake"
            }
        ]
    },

    {
        category: "YOUR PERSONALITY",
        title: "準備一份重要的禮物時，你最在意什麼？",

        answers: [
            {
                text: "能不能讓大家一起分享、一起開心。",
                type: "pineapple"
            },
            {
                text: "細節是否到位，品質是不是自己滿意的。",
                type: "egg"
            },
            {
                text: "是不是對方真正需要、用得到的東西。",
                type: "mungbean"
            },
            {
                text: "有沒有特別的意義，能不能留下回憶。",
                type: "bigcake"
            }
        ]
    },

    {
        category: "YOUR CHOICE",
        title: "如果今天有一個完全空白的下午，你會？",

        answers: [
            {
                text: "找朋友喝下午茶，聊聊最近的生活。",
                type: "pineapple"
            },
            {
                text: "整理自己的計畫，完成一直想做的事。",
                type: "egg"
            },
            {
                text: "待在熟悉的地方，好好休息放空。",
                type: "mungbean"
            },
            {
                text: "安排一場小旅行，創造新的回憶。",
                type: "bigcake"
            }
        ]
    },

    {
        category: "YOUR VALUES",
        title: "團隊一起完成一件困難的事情，你通常會？",

        answers: [
            {
                text: "負責帶動氣氛，讓大家更有動力。",
                type: "pineapple"
            },
            {
                text: "仔細檢查細節，確保成果有品質。",
                type: "egg"
            },
            {
                text: "默默補上不足的地方，讓事情順利完成。",
                type: "mungbean"
            },
            {
                text: "提醒大家共同目標，讓每個人都參與其中。",
                type: "bigcake"
            }
        ]
    },

    {
        category: "YOUR MEMORY",
        title: "收到一份意想不到的禮物時，你最感動的是？",

        answers: [
            {
                text: "對方想到我，還特別挑了我喜歡的東西。",
                type: "pineapple"
            },
            {
                text: "發現對方記得我曾經提過的小細節。",
                type: "egg"
            },
            {
                text: "感受到對方一直以來默默的關心。",
                type: "mungbean"
            },
            {
                text: "這份禮物記錄了我們共同經歷的回憶。",
                type: "bigcake"
            }
        ]
    },

    {
        category: "YOUR FUTURE",
        title: "如果要為重要的人準備一場聚會，你會？",

        answers: [
            {
                text: "準備好吃的點心，讓大家自在聊天。",
                type: "pineapple"
            },
            {
                text: "仔細安排流程，希望每個細節都完美。",
                type: "egg"
            },
            {
                text: "先了解每個人的需求，讓大家都舒服。",
                type: "mungbean"
            },
            {
                text: "設計特別的活動，讓這天成為難忘回憶。",
                type: "bigcake"
            }
        ]
    },

    {
        category: "YOUR HEART",
        title: "你認為一份真正有價值的心意是什麼？",

        answers: [
            {
                text: "能把快樂分享給更多人。",
                type: "pineapple"
            },
            {
                text: "即使不起眼，也能看見其中的用心。",
                type: "egg"
            },
            {
                text: "在需要的時候，給予真誠的陪伴。",
                type: "mungbean"
            },
            {
                text: "讓重要的人知道，這段關係值得珍惜。",
                type: "bigcake"
            }
        ]
    }

];


/* ===== 3. 取得 HTML 元素 ===== */

const startScreen = document.getElementById("startScreen");
const questionScreen = document.getElementById("questionScreen");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const retryBtn = document.getElementById("retryBtn");
const shareBtn = document.getElementById("shareBtn");

const questionTitle = document.getElementById("questionTitle");
const questionNumber = document.getElementById("questionNumber");
const questionCategory = document.getElementById("questionCategory");

const answerList = document.getElementById("answerList");
const answerStatus = document.getElementById("answerStatus");

const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");


/* ===== 4. 測驗狀態 ===== */

let currentQuestion = 0;

// 記錄每一題的答案。
// null 代表尚未作答。
let userAnswers = new Array(questions.length).fill(null);


/* ===== 5. 開始測驗 ===== */

startBtn.addEventListener("click", function () {

    userAnswers = new Array(questions.length).fill(null);

    currentQuestion = 0;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    questionScreen.classList.remove("hidden");

    showQuestion();

});


/* ===== 6. 顯示題目 ===== */

function showQuestion() {

    const question = questions[currentQuestion];

    // 顯示題目文字
    questionTitle.textContent = question.title;

    questionCategory.textContent = question.category;

    // 顯示目前題數
    questionNumber.textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;

    // 計算進度
    const progress = Math.round(
        ((currentQuestion + 1) / questions.length) * 100
    );

    progressFill.style.width = progress + "%";

    progressPercent.textContent = progress + "%";


    // 清空舊選項
    answerList.innerHTML = "";


    // 產生四個選項
    question.answers.forEach(function (answer, index) {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";

        // 顯示選項編號
        const letter = document.createElement("span");

        letter.className = "answer-letter";

        letter.textContent = String.fromCharCode(65 + index);

        // 顯示選項內容
        const text = document.createElement("span");

        text.textContent = answer.text;

        button.appendChild(letter);
        button.appendChild(text);


        // 如果這題之前選過，保留選取狀態
        if (userAnswers[currentQuestion] === index) {

            button.classList.add("selected");

        }


        // 點擊選項
        button.addEventListener("click", function () {

            selectAnswer(index);

        });


        answerList.appendChild(button);

    });


    // 更新上一題按鈕
    prevBtn.disabled = currentQuestion === 0;

    prevBtn.style.opacity =
        currentQuestion === 0 ? "0.4" : "1";


    // 更新下一題按鈕
    updateNextButton();

}


/* ===== 7. 選擇答案 ===== */

function selectAnswer(index) {

    userAnswers[currentQuestion] = index;

    // 更新選項外觀
    const buttons = answerList.querySelectorAll(".answer-option");

    buttons.forEach(function (button, buttonIndex) {

        button.classList.toggle(
            "selected",
            buttonIndex === index
        );

    });

    updateNextButton();

}


/* ===== 8. 更新下一題按鈕 ===== */

function updateNextButton() {

    const hasAnswer =
        userAnswers[currentQuestion] !== null;

    nextBtn.disabled = !hasAnswer;

    if (currentQuestion === questions.length - 1) {

        nextBtn.textContent = "查看我的人格 →";

    } else {

        nextBtn.textContent = "下一題 →";

    }

    answerStatus.textContent =
        hasAnswer ? "已選擇答案" : "請選擇一個答案";

}


/* ===== 9. 上一題 ===== */

prevBtn.addEventListener("click", function () {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();

    }

});


/* ===== 10. 下一題 ===== */

nextBtn.addEventListener("click", function () {

    if (userAnswers[currentQuestion] === null) {
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        calculateResult();

    }

});


/* ===== 11. 計算人格結果 ===== */

function calculateResult() {

    // 建立四種人格的分數
    const scores = {
        pineapple: 0,
        egg: 0,
        mungbean: 0,
        bigcake: 0
    };


    // 根據使用者每題的答案加分
    questions.forEach(function (question, index) {

        const selectedIndex = userAnswers[index];

        const selectedAnswer =
            question.answers[selectedIndex];

        scores[selectedAnswer.type]++;

    });


    // 找出最高分
    const highestScore = Math.max(...Object.values(scores));


    // 取得所有最高分的人格
    const winners = Object.keys(scores).filter(function (type) {

        return scores[type] === highestScore;

    });


    // 平手時，以最後一題的選擇作為優先判斷
    const lastAnswerIndex = userAnswers[userAnswers.length - 1];

    const lastAnswerType =
        questions[questions.length - 1].answers[lastAnswerIndex].type;

    let resultType = winners.includes(lastAnswerType)
        ? lastAnswerType
        : winners[0];


    // 顯示結果
    showResult(resultType, scores);

}


/* ===== 12. 顯示人格結果 ===== */

function showResult(type, scores) {

    const result = personalityTypes[type];

    // 隱藏題目，顯示結果
    questionScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");


    // 填入人格資料
    document.getElementById("resultIcon").textContent =
        result.icon;

    document.getElementById("resultTitle").textContent =
        result.name;

    document.getElementById("resultSlogan").textContent =
        result.slogan;

    document.getElementById("resultDescription").textContent =
        result.description;

    document.getElementById("resultCulture").textContent =
        result.culture;

    document.getElementById("resultGift").textContent =
        result.gift;

    document.getElementById("resultProduct").textContent =
        result.product;

    document.getElementById("resultProductDescription").textContent =
        result.productDescription;


    // 儲存測驗結果
    const resultData = {

        type: type,

        name: result.name,

        scores: scores,

        date: new Date().toISOString()

    };

    localStorage.setItem(
        "wariiiQuizResult",
        JSON.stringify(resultData)
    );


    // 將畫面捲回上方
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ===== 13. 分享測驗結果 ===== */

shareBtn.addEventListener("click", async function () {

    const resultName =
        document.getElementById("resultTitle").textContent;

    const shareText =
        `我的漢餅人格是「${resultName}」！\n快來測測你是哪一種漢餅人？\n月餅 Wariii`;

    try {

        if (navigator.share) {

            await navigator.share({

                title: "我的漢餅人格",

                text: shareText,

                url: window.location.href

            });

        } else if (navigator.clipboard && window.isSecureContext) {

            await navigator.clipboard.writeText(shareText);

            alert("已複製分享文字，可以貼給朋友囉！");

        } else {

            window.prompt("請複製以下文字分享給朋友：", shareText);

        }

    } catch (error) {

        if (error.name !== "AbortError") {

            alert("分享功能暫時無法使用，請稍後再試。");

        }

    }

});


/* ===== 14. 重新測驗 ===== */

retryBtn.addEventListener("click", function () {

    userAnswers = new Array(questions.length).fill(null);

    currentQuestion = 0;

    resultScreen.classList.add("hidden");

    questionScreen.classList.add("hidden");

    startScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ===== 15. 頁面年份 ===== */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* ===== 16. 手機導覽列 ===== */

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

    });

}
