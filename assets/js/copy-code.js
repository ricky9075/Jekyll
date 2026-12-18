
document.addEventListener("DOMContentLoaded", async function () {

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

    // --------------------------------------------------
    // 1. 讀取文章原始 Markdown
    // --------------------------------------------------

    async function loadMarkdown() {

        const pathElement = document.querySelector(
            'meta[name="markdown-source-path"]'
        );

        if (!pathElement) {
            console.warn("找不到 Markdown 原始檔路徑");
            return;
        }

        const markdownPath = pathElement.content;

        if (!markdownPath.startsWith("_posts/")) {
            return;
        }

        const rawUrl =
            "https://raw.githubusercontent.com/ricky9075/Jekyll/main/" +
            encodeURI(markdownPath);

        try {

            const response = await fetch(rawUrl);

            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }

            return await response.text();

        } catch (error) {

            console.error("讀取 Markdown 失敗：", error);
            return null;
        }
    }

    // --------------------------------------------------
    // 2. 解析 hl: 程式碼區塊
    // --------------------------------------------------

    function parseHighlightBlocks(markdown) {

        const blocks = [];

        const regex =
            /^ {0,3}(`{3,}|~{3,})[ \t]*([^\s`~]+)[ \t]+hl:([^\r\n]+)\r?\n([\s\S]*?)^ {0,3}\1[ \t]*$/gm;

        let match;

        while ((match = regex.exec(markdown)) !== null) {

            blocks.push({
                fence: match[1],
                language: match[2].toLowerCase(),
                keywords: match[3]
                    .split(",")
                    .map(x => x.trim())
                    .filter(Boolean),
                code: match[4]
            });
        }

        return blocks;
    }

    // --------------------------------------------------
    // 3. 使用 Prism.js 產生語法高亮
    // --------------------------------------------------

    function createCodeBlock(item) {

        const language = item.language;

        const prismLanguage = {
            "cs": "csharp"
        }[language] || language;

        const prismReady =
            typeof Prism !== "undefined" &&
            Prism.languages &&
            Prism.languages[prismLanguage];
        
        const grammar = prismReady
            ? Prism.languages[prismLanguage]
            : null;

        const block = document.createElement("div");

        block.className =
            "language-" + language + " highlighter-rouge";

        block.style.position = "relative";

        const highlight = document.createElement("div");
        highlight.className = "highlight";

        const pre = document.createElement("pre");
        pre.className = "highlight";

        const code = document.createElement("code");

        code.className = "language-" + language;

        // 保存原始程式碼，Copy 時使用
        code.dataset.rawCode = item.code;

        // 逐行處理，保留 Prism 的語法顏色
        const lines = item.code.split("\n");

        // 避免最後一個換行產生多餘空白行
        if (lines[lines.length - 1] === "") {
            lines.pop();
        }

        lines.forEach(function (line) {

            const lineElement = document.createElement("span");

            lineElement.className = "code-line";

            // 判斷這一行是否包含指定關鍵字
            const matched = item.keywords.some(function (keyword) {
                return line.includes(keyword);
            });

            if (matched) {
                lineElement.classList.add("hl-line");
            }

            if (grammar) {

                lineElement.innerHTML = Prism.highlight(
                    line,
                    grammar,
                    prismLanguage
                );

            } else {

                lineElement.textContent = line;
            }

            code.appendChild(lineElement);
        });

        pre.appendChild(code);
        highlight.appendChild(pre);
        block.appendChild(highlight);

        return block;
    }

    // --------------------------------------------------
    // 4. 將原始 Markdown 的 hl 區塊替換成新區塊
    // --------------------------------------------------

    async function rebuildHighlightBlocks() {

        const markdown = await loadMarkdown();

        if (!markdown) return;

        const blocks = parseHighlightBlocks(markdown);

        if (blocks.length === 0) return;

        const paragraphs = [
            ...document.querySelectorAll(".post-content p")
        ];

        blocks.forEach(function (item) {

            const openingText =
                item.fence + item.language + " hl:";

            const paragraph = paragraphs.find(function (p) {
                return p.isConnected &&
                    p.textContent.includes(openingText);
            });

            if (!paragraph) {
                console.warn("找不到對應的 hl 程式碼區塊");
                return;
            }

            let nextBlock = paragraph.nextElementSibling;
            
            while (
                nextBlock &&
                !nextBlock.matches(".highlighter-rouge")
            ) {
                nextBlock = nextBlock.nextElementSibling;
            }
            
            if (!nextBlock) {
                console.warn("找不到原始程式碼區塊");
                return;
            }

            const newBlock = createCodeBlock(item);

            paragraph.replaceWith(newBlock);
            nextBlock.remove();
        });
    }

    // --------------------------------------------------
    // 5. 建立工具列：語言、Copy、收合
    // --------------------------------------------------

    function setupCodeToolbar() {

        const codeBlocks = document.querySelectorAll(
            ".post-content div.highlighter-rouge"
        );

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

                    const rawCode =
                        code.dataset.rawCode !== undefined
                            ? code.dataset.rawCode
                            : code.innerText;

                    await navigator.clipboard.writeText(rawCode);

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

                const toggleButton = document.createElement("button");

                toggleButton.className = "collapse-code-btn";
                toggleButton.type = "button";
                toggleButton.textContent = "收合";

                toggleButton.setAttribute("aria-expanded", "true");

                const codeContainer = block.querySelector(".highlight");

                toggleButton.addEventListener("click", function () {

                    const isExpanded =
                        toggleButton.getAttribute("aria-expanded") === "true";

                    if (!codeContainer) return;

                    if (isExpanded) {

                        codeContainer.style.setProperty(
                            "max-height", "360px", "important"
                        );

                        codeContainer.style.setProperty(
                            "overflow", "hidden", "important"
                        );

                        toggleButton.textContent = "展開";

                        toggleButton.setAttribute(
                            "aria-expanded", "false"
                        );

                    } else {

                        codeContainer.style.removeProperty("max-height");
                        codeContainer.style.removeProperty("overflow");

                        toggleButton.textContent = "收合";

                        toggleButton.setAttribute(
                            "aria-expanded", "true"
                        );
                    }
                });

                toolbar.appendChild(toggleButton);
            }

            block.appendChild(toolbar);
        });
    }

    // --------------------------------------------------
    // 6. 執行順序
    // --------------------------------------------------

    await rebuildHighlightBlocks();

    setupCodeToolbar();

});
