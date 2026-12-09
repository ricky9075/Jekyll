
document.addEventListener("DOMContentLoaded", function () {

    // 找出文章中的程式碼區塊
    const codeBlocks = document.querySelectorAll(
        ".post-content div.highlighter-rouge"
    );

    // 語言名稱對照表
    const languageNames = {
        "csharp": "C#",
        "cs": "C#",
        "javascript": "JavaScript",
        "js": "JavaScript",
        "powershell": "PowerShell",
        "ps1": "PowerShell",
        "sql": "SQL",
        "python": "Python",
        "py": "Python",
        "html": "HTML",
        "css": "CSS",
        "xml": "XML",
        "json": "JSON",
        "yaml": "YAML",
        "yml": "YAML",
        "bash": "Bash",
        "shell": "Shell",
        "typescript": "TypeScript",
        "ts": "TypeScript",
        "java": "Java",
        "php": "PHP",
        "ruby": "Ruby",
        "go": "Go",
        "rust": "Rust",
        "plaintext": "Text",
        "text": "Text"
    };

    // 超過幾行才顯示收合按鈕
    const COLLAPSE_LINES = 15;

    codeBlocks.forEach(function (block) {

        if (block.querySelector(".code-toolbar")) return;

        const code = block.querySelector("pre code");

        if (!code) return;

        block.style.position = "relative";

        // 判斷程式語言
        const classes = [
            ...block.classList,
            ...code.classList
        ];

        let language = "Code";

        for (const className of classes) {

            const match = className.match(
                /^(?:language-|highlight-)(.+)$/
            );

            if (match) {
                const key = match[1].toLowerCase();
                language = languageNames[key] || key;
                break;
            }
        }

        // 建立工具列
        const toolbar = document.createElement("div");
        toolbar.className = "code-toolbar";

        // 語言標籤
        const languageLabel = document.createElement("span");
        languageLabel.className = "code-language";
        languageLabel.textContent = language;

        // Copy 按鈕
        const copyButton = document.createElement("button");
        copyButton.className = "copy-code-btn";
        copyButton.type = "button";
        copyButton.textContent = "Copy";

        copyButton.addEventListener("click", async function () {

            try {
                await navigator.clipboard.writeText(code.innerText);
                copyButton.textContent = "Copied!";
            } catch (error) {
                copyButton.textContent = "Copy Failed";
            }

            setTimeout(function () {
                copyButton.textContent = "Copy";
            }, 1500);

        });

        toolbar.appendChild(languageLabel);
        toolbar.appendChild(copyButton);

        // 計算程式碼行數
        const lineCount = code.innerText.split("\n").length;

        // 超過指定行數才加入收合功能
        if (lineCount > COLLAPSE_LINES) {

            const pre = block.querySelector("pre");

            const toggleButton = document.createElement("button");

            toggleButton.className = "collapse-code-btn";
            toggleButton.type = "button";
            toggleButton.textContent = "收合";

            // 預設顯示完整程式碼
            toggleButton.setAttribute("aria-expanded", "true");

            const codeContainer = block.querySelector(".highlight");
            
            toggleButton.addEventListener("click", function () {
                const isExpanded =
                    toggleButton.getAttribute("aria-expanded") === "true";
            
                if (!codeContainer) return;
            
                if (isExpanded) {
                    codeContainer.style.setProperty("max-height", "360px", "important");
                    codeContainer.style.setProperty("overflow", "hidden", "important");
            
                    toggleButton.textContent = "展開";
                    toggleButton.setAttribute("aria-expanded", "false");
                } else {
                    codeContainer.style.removeProperty("max-height");
                    codeContainer.style.removeProperty("overflow");
            
                    toggleButton.textContent = "收合";
                    toggleButton.setAttribute("aria-expanded", "true");
                }
            });

            toolbar.appendChild(toggleButton);
        }

        block.appendChild(toolbar);

    });

});
