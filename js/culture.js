
/* =========================================
   Wariii｜文化探索
   Culture JavaScript
========================================= */


/* ===== 01. 取得網頁元素 ===== */

const navbar = document.getElementById("navbar");

const navMenu = document.getElementById("navMenu");

const menuToggle = document.getElementById("menuToggle");

const backToTop = document.getElementById("backToTop");


/* ===== 02. 導覽列捲動效果 ===== */

window.addEventListener("scroll", function () {

    const scrollPosition = window.scrollY;


    if (scrollPosition > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }


    if (scrollPosition > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


/* ===== 03. 手機版選單 ===== */

menuToggle.addEventListener("click", function () {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


/* 點擊選單外部時關閉 */

document.addEventListener("click", function (event) {

    if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


/* ===== 04. 點擊導覽連結後關閉 ===== */

document.querySelectorAll(".nav-link").forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* ===== 05. 回到頂端 ===== */

backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ===== 06. 滑動進場動畫 ===== */

const revealElements = document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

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

        observer.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

}


/* ===== 07. 顯示年份 ===== */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* ===== 08. 開發完成訊息 ===== */

console.log("Wariii 文化探索頁面載入完成！");
