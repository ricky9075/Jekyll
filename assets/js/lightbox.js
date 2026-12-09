
document.addEventListener("DOMContentLoaded", function () {

    // 只處理文章內容裡的圖片
    const content = document.querySelector(".post-content");

    if (!content) return;

    const images = Array.from(content.querySelectorAll("img"));

    if (images.length === 0) return;

    let currentIndex = 0;

    // 建立 Lightbox
    const lightbox = document.createElement("div");
    lightbox.id = "image-lightbox";
    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="關閉">&times;</button>
        <button class="lightbox-prev" aria-label="上一張">&#10094;</button>
        <img class="lightbox-image" alt="">
        <button class="lightbox-next" aria-label="下一張">&#10095;</button>
        <div class="lightbox-counter"></div>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const counter = lightbox.querySelector(".lightbox-counter");

    // 顯示指定圖片
    function showImage(index) {

        currentIndex = (index + images.length) % images.length;

        lightboxImage.src = images[currentIndex].src;
        lightboxImage.alt = images[currentIndex].alt || "";

        counter.textContent =
            `${currentIndex + 1} / ${images.length}`;
    }

    // 開啟 Lightbox
    function openLightbox(index) {
        showImage(index);
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    // 關閉 Lightbox
    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
    }

    // 點擊文章圖片
    images.forEach(function (img, index) {

        img.classList.add("lightbox-thumbnail");

        img.addEventListener("click", function () {
            openLightbox(index);
        });

    });

    // 上一張
    lightbox.querySelector(".lightbox-prev")
        .addEventListener("click", function (event) {
            event.stopPropagation();
            showImage(currentIndex - 1);
        });

    // 下一張
    lightbox.querySelector(".lightbox-next")
        .addEventListener("click", function (event) {
            event.stopPropagation();
            showImage(currentIndex + 1);
        });

    // 關閉按鈕
    lightbox.querySelector(".lightbox-close")
        .addEventListener("click", closeLightbox);

    // 點擊背景關閉
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // 鍵盤操作
    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowLeft") {
            showImage(currentIndex - 1);
        }

        if (event.key === "ArrowRight") {
            showImage(currentIndex + 1);
        }

    });

});
