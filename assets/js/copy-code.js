
document.addEventListener("DOMContentLoaded", function () {

    // 找出文章中的程式碼區塊
    const codeBlocks = document.querySelectorAll(
        ".post-content div.highlighter-rouge"
    );

    codeBlocks.forEach(function (block) {

        // 避免重複建立按鈕
        if (block.querySelector(".copy-code-btn")) return;

        const code = block.querySelector("pre code");

        if (!code) return;

        // 設定程式碼區塊
        block.style.position = "relative";

        // 建立 Copy 按鈕
        const button = document.createElement("button");

        button.className = "copy-code-btn";
        button.textContent = "Copy";
        button.type = "button";

        button.addEventListener("click", async function () {

            const text = code.innerText;

            try {

                await navigator.clipboard.writeText(text);

                button.textContent = "Copied!";

                setTimeout(function () {
                    button.textContent = "Copy";
                }, 1500);

            } catch (error) {

                // 備用複製方式
                const textarea = document.createElement("textarea");

                textarea.value = text;
                document.body.appendChild(textarea);

                textarea.select();

                const success = document.execCommand("copy");

                textarea.remove();

                button.textContent = success ? "Copied!" : "Failed";

                setTimeout(function () {
                    button.textContent = "Copy";
                }, 1500);

            }

        });

        block.appendChild(button);

    });

});
