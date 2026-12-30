
/* =========================================
   月餅 Wariii
   Main JavaScript
========================================= */


/* ===== 01. 取得 HTML 元素 ===== */

const navbar = document.getElementById("navbar");

const navMenu = document.getElementById("navMenu");

const menuToggle = document.getElementById("menuToggle");

const backToTop = document.getElementById("backToTop");

const newsletterForm = document.getElementById("newsletterForm");

const emailInput = document.getElementById("emailInput");

const toast = document.getElementById("toast");


/* ===== 02. 顯示提示訊息 ===== */

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {

        toast.classList.remove("show");

    }, 2800);

}


/* ===== 03. 網站捲動效果 ===== */

window.addEventListener("scroll", function () {

    const scrollPosition = window.scrollY;


    // 捲動時縮小導覽列

    if (scrollPosition > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }


    // 控制回到頂端按鈕

    if (scrollPosition > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


/* ===== 04. 手機版導覽選單 ===== */

menuToggle.addEventListener("click", function () {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


/* 點擊選單後自動關閉 */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* 點擊其他區域關閉手機選單 */

document.addEventListener("click", function (event) {

    if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


/* ===== 05. 回到頁面頂端 ===== */

backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ===== 06. 滑動進場動畫 ===== */

const revealElements = document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

} else {

    // 不支援 IntersectionObserver 時直接顯示

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

}


/* ===== 07. Email 訂閱互動 ===== */

newsletterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();


    // 檢查 Email 格式

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        showToast("請輸入正確的 Email 格式！");

        return;

    }


    // 展示用訂閱回饋

    showToast("感謝你的訂閱！期待與你分享更多心意 ♡");

    newsletterForm.reset();

});


/* ===== 08. 自動顯示年份 ===== */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* ===== 09. 首頁載入完成 ===== */

console.log("月餅 Wariii 首頁載入完成！");
console.log("Welcome to Wariii ♡");
