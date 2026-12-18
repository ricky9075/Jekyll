
document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".post-content .highlighter-rouge").forEach(function (block) {

        // 從程式碼區塊的 class 取得設定
        const classes = Array.from(block.classList);

        const highlightClass = classes.find(function (name) {
            return name.startsWith("hl:");
        });

        if (!highlightClass) return;

        // hl:key-word 或 hl:key_word 等設定
        const keywords = highlightClass
            .substring(3)
            .split(/[-_]/)
            .filter(Boolean);

        const code = block.querySelector("pre code");
        if (!code) return;

        // 取得程式碼行
        const lines = code.innerHTML.split("\n");

        const highlightedLines = lines.map(function (line) {

            const plainText = line.replace(/<[^>]*>/g, "");

            const matched = keywords.some(function (keyword) {
                return plainText.includes(keyword);
            });

            if (matched) {
                return '<span class="code-highlight-line">' +
                    line + '</span>';
            }

            return line;
        });

        code.innerHTML = highlightedLines.join("\n");
    });

});
