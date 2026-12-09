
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

    codeBlocks.forEach(function (block) {

        if (block.querySelector(".copy-code-btn")) return;

        const code = block.querySelector("pre code");

        if (!code) return;

        block.style.position = "relative";

        // 從 Rouge 的 class 判斷語言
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

        // 建立右上角工具列
        const toolbar = document.createElement("div");
        toolbar.className = "code-toolbar";

        // 語言標籤
        const languageLabel = document.createElement("span");
        languageLabel.className = "code-language";
        languageLabel.textContent = language;

        // Copy 按鈕
        const button = document.createElement("button");
        button.className = "copy-code-btn";
        button.type = "button";
        button.textContent = "Copy";

        button.addEventListener("click", async function () {

            try {

                await navigator.clipboard.writeText(code.innerText);

                button.textContent = "Copied!";

            } catch (error) {

                button.textContent = "Copy Failed";

            }

            setTimeout(function () {
                button.textContent = "Copy";
            }, 1500);

        });

        toolbar.appendChild(languageLabel);
        toolbar.appendChild(button);

        block.appendChild(toolbar);

    });

});
