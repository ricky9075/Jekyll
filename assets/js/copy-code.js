document.addEventListener("DOMContentLoaded", async function () {

    const content = document.querySelector(
        ".post-content, .page-content"
    );

    if (!content) return;

    const MAX_LINES = 15;
    const REPOSITORY = "ricky9075/Jekyll";
    const BRANCH = "main";

    // ----------------------------------------
    // 語言名稱對照表
    // ----------------------------------------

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


    // ----------------------------------------
    // CSS 樣式
    // ----------------------------------------

    const style = document.createElement("style");

    style.textContent = `
        .code-toolbar {
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 5px 8px;
            background: #f3f3f3;
            border-bottom: 1px solid #ddd;
        }

        .code-language {
            margin-right: auto;
            font-size: 12px;
            font-weight: 600;
            color: #555;
        }

        .code-toolbar button {
            cursor: pointer;
            padding: 4px 10px;
            border: 1px solid #ccc;
            border-radius: 4px;
            background: white;
            font-size: 12px;
        }

        .code-toolbar button:hover {
            background: #e8e8e8;
        }

        .code-block-collapsed {
            max-height: 360px;
            overflow: hidden !important;
        }

        .hl-code-block .highlight {
            overflow-x: auto;
        }

        .hl-code-block pre {
            white-space: pre;
        }

        .hl-code-block code {
            display: block;
            white-space: pre;
        }

        .hl-code-block .code-line {
            display: block;
            white-space: pre;
            min-height: 1.5em;
        }

        .hl-code-block .code-line.hl-line {
            background-color: #fff2a8;
        }
    `;

    document.head.appendChild(style);


    // ----------------------------------------
    // 讀取原始 Markdown
    // ----------------------------------------

    async function loadMarkdown() {

        const meta = document.querySelector(
            'meta[name="markdown-source-path"]'
        );

        if (!meta || !meta.content) {
            console.error("找不到 markdown-source-path");
            return null;
        }

        const path = meta.content;

        if (!path.startsWith("_posts/")) {
            console.error("Markdown 路徑不正確：", path);
            return null;
        }

        const encodedPath = path
            .split("/")
            .map(function (part) {
                return encodeURIComponent(part);
            })
            .join("/");

        const url =
            "https://raw.githubusercontent.com/" +
            REPOSITORY + "/" +
            BRANCH + "/" +
            encodedPath;

        try {

            const response = await fetch(url, {
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }

            return await response.text();

        } catch (error) {

            console.error("讀取原始 Markdown 失敗：", error);
            return null;
        }
    }


    // ----------------------------------------
    // 解析 hl 程式碼區塊
    // ----------------------------------------

    function parseHighlightBlocks(markdown) {

        const lines = markdown
            .replace(/\r\n/g, "\n")
            .replace(/\r/g, "\n")
            .split("\n");

        const blocks = [];

        let i = 0;

        while (i < lines.length) {

            const opening = lines[i].match(
                /^ {0,3}(`{3,}|~{3,})[ \t]*([a-zA-Z0-9_+-]+)[ \t]+hl:([^\r\n]+)[ \t]*$/
            );

            if (!opening) {
                i++;
                continue;
            }

            const fence = opening[1];
            const language = opening[2].toLowerCase();
            const highlightText = opening[3].trim();

            // 只使用半形空格分隔關鍵字
            const keywords = highlightText
                .split(/ +/)
                .filter(Boolean);

            const codeLines = [];

            i++;

            let closed = false;

            while (i < lines.length) {

                const closing = lines[i].match(
                    /^ {0,3}(`+|~+)[ \t]*$/
                );

                if (
                    closing &&
                    closing[1][0] === fence[0] &&
                    closing[1].length >= fence.length
                ) {
                    closed = true;
                    i++;
                    break;
                }

                codeLines.push(lines[i]);
                i++;
            }

            if (!closed) {

                console.warn(
                    "找不到程式碼區塊結尾：",
                    language
                );

                continue;
            }

            blocks.push({
                fence: fence,
                language: language,
                highlightText: highlightText,
                keywords: keywords,
                code: codeLines.join("\n")
            });
        }

        return blocks;
    }


    // ----------------------------------------
    // HTML 編碼
    // ----------------------------------------

    function escapeHTML(text) {

        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }


    // ----------------------------------------
    // 取得 Prism 語言名稱
    // ----------------------------------------

    function getPrismLanguage(language) {

        const aliases = {
            "cs": "csharp",
            "js": "javascript",
            "ps1": "powershell",
            "py": "python",
            "ts": "typescript",
            "yml": "yaml",
            "shell": "bash"
        };

        return aliases[language] || language;
    }


    // ----------------------------------------
    // 建立 hl 程式碼區塊
    // ----------------------------------------

    function createCodeBlock(item) {

        const wrapper = document.createElement("div");

        wrapper.className =
            "language-" + item.language +
            " highlighter-rouge hl-code-block";

        const highlight = document.createElement("div");
        highlight.className = "highlight";

        const pre = document.createElement("pre");
        pre.className = "highlight";

        const code = document.createElement("code");
        code.className = "language-" + item.language;

        const rawCode = item.code.replace(/\r/g, "");

        // 保存原始程式碼，複製時使用
        code.dataset.rawCode = rawCode;

        const lines = rawCode.split("\n");

        const prismLanguage = getPrismLanguage(
            item.language
        );

        const prismReady =
            typeof Prism !== "undefined" &&
            Prism.languages &&
            Prism.languages[prismLanguage];

        const grammar = prismReady
            ? Prism.languages[prismLanguage]
            : null;

        lines.forEach(function (line) {

            const lineElement = document.createElement("span");

            lineElement.className = "code-line";

            // 判斷這一行是否包含指定關鍵字
            const matched = item.keywords.some(
                function (keyword) {
                    return line.includes(keyword);
                }
            );

            if (matched) {
                lineElement.classList.add("hl-line");
            }

            // Prism 逐行進行語法上色
            if (prismReady) {

                try {

                    lineElement.innerHTML = Prism.highlight(
                        line,
                        grammar,
                        prismLanguage
                    );

                } catch (error) {

                    console.error(
                        "Prism 語法處理失敗：",
                        error
                    );

                    lineElement.innerHTML =
                        line === ""
                            ? "&#8203;"
                            : escapeHTML(line);
                }

            } else {

                // Prism 無法使用時，顯示純文字
                lineElement.innerHTML =
                    line === ""
                        ? "&#8203;"
                        : escapeHTML(line);
            }

            code.appendChild(lineElement);
        });

        pre.appendChild(code);
        highlight.appendChild(pre);
        wrapper.appendChild(highlight);

        return wrapper;
    }


    // ----------------------------------------
    // 修復 Kramdown 拆開的 hl 程式碼區塊
    // Kramdown 會把開頭拆成 p，後半段拆成
    // language-plaintext highlighter-rouge。
    // 不再尋找獨立的結尾反引號，直接用原始 Markdown 還原。
    // ----------------------------------------

    function rebuildHighlightBlocks(blocks) {

        blocks.forEach(function (item) {

            const paragraphs = Array.from(
                content.querySelectorAll("p")
            );

            const marker =
                item.fence +
                item.language +
                " hl:" +
                item.highlightText;

            // 找出包含 hl 開頭標記的段落
            const paragraph = paragraphs.find(
                function (p) {

                    return (
                        p.isConnected &&
                        p.textContent.trimStart().startsWith(marker)
                    );
                }
            );

            if (!paragraph) {

                console.warn(
                    "找不到原始 hl 程式碼開頭：",
                    marker
                );

                return;
            }

            // 目前 GitHub Pages 的實際 HTML：
            // p（開頭圍欄 + 前半段程式碼）
            // div.language-plaintext.highlighter-rouge（後半段程式碼 + 結尾圍欄）
            const oldCodeBlock = paragraph.nextElementSibling;

            if (
                !oldCodeBlock ||
                !oldCodeBlock.matches(
                    ".highlighter-rouge.language-plaintext"
                )
            ) {

                console.warn(
                    "找到 hl 開頭，但後面沒有緊接著的 language-plaintext 區塊：",
                    marker,
                    oldCodeBlock
                );

                return;
            }

            // 以原始 Markdown 的完整內容建立新區塊
            const newBlock = createCodeBlock(item);

            // 插入新區塊，再移除 Kramdown 產生的兩個錯誤區塊
            paragraph.parentNode.insertBefore(
                newBlock,
                paragraph
            );

            paragraph.remove();
            oldCodeBlock.remove();

            console.log(
                "已修復程式碼區塊：",
                item.language,
                item.keywords,
                "行數：",
                item.code.split("\n").length
            );
        });
    }


    // ----------------------------------------
    // 複製程式碼
    // ----------------------------------------

    async function copyText(text) {

        try {

            if (
                navigator.clipboard &&
                window.isSecureContext
            ) {

                await navigator.clipboard.writeText(text);

            } else {

                const textarea =
                    document.createElement("textarea");

                textarea.value = text;

                textarea.style.position = "fixed";
                textarea.style.opacity = "0";

                document.body.appendChild(textarea);

                textarea.select();

                const success =
                    document.execCommand("copy");

                textarea.remove();

                if (!success) {
                    throw new Error("複製失敗");
                }
            }

            return true;

        } catch (error) {

            console.error("複製失敗：", error);
            return false;
        }
    }


    // ----------------------------------------
    // 建立工具列
    // 語言名稱、複製、收合
    // ----------------------------------------

    function setupCodeToolbar() {

        content.querySelectorAll(
            ".highlighter-rouge"
        ).forEach(function (block) {

            if (block.dataset.toolbarReady === "true") {
                return;
            }

            const code = block.querySelector("pre code");

            if (!code) return;

            block.dataset.toolbarReady = "true";

            const rawCode =
                code.dataset.rawCode !== undefined
                    ? code.dataset.rawCode
                    : code.textContent;

            const lineCount =
                code.querySelectorAll(".code-line").length ||
                rawCode.split("\n").length;

            const toolbar = document.createElement("div");

            toolbar.className = "code-toolbar";

            // 語言名稱
            const languageClass = Array.from(
                block.classList
            ).find(function (name) {
                return name.startsWith("language-");
            });

            const languageKey = languageClass
                ? languageClass
                    .substring("language-".length)
                    .toLowerCase()
                : "plaintext";

            const languageLabel =
                document.createElement("span");

            languageLabel.className = "code-language";

            languageLabel.textContent =
                languageNames[languageKey] || languageKey;

            toolbar.appendChild(languageLabel);


            // 複製按鈕
            const copyButton =
                document.createElement("button");

            copyButton.type = "button";
            copyButton.textContent = "複製";

            copyButton.addEventListener(
                "click",
                async function () {

                    const success = await copyText(rawCode);

                    if (success) {

                        copyButton.textContent = "已複製";

                        setTimeout(function () {
                            copyButton.textContent = "複製";
                        }, 1500);
                    }
                }
            );

            toolbar.appendChild(copyButton);


            // 超過 15 行才提供收合功能
            const highlight = block.querySelector(".highlight");

            if (lineCount > MAX_LINES && highlight) {

                const toggleButton =
                    document.createElement("button");

                toggleButton.type = "button";
                toggleButton.textContent = "展開";

                highlight.classList.add(
                    "code-block-collapsed"
                );

                toggleButton.addEventListener(
                    "click",
                    function () {

                        const collapsed =
                            highlight.classList.toggle(
                                "code-block-collapsed"
                            );

                        toggleButton.textContent =
                            collapsed ? "展開" : "收合";
                    }
                );

                toolbar.appendChild(toggleButton);
            }

            block.insertBefore(
                toolbar,
                block.firstChild
            );
        });
    }


    // ----------------------------------------
    // 主程式
    // ----------------------------------------

    const markdown = await loadMarkdown();

    if (markdown !== null) {

        const blocks = parseHighlightBlocks(markdown);

        console.log(
            "找到 hl 程式碼區塊：",
            blocks.length
        );

        rebuildHighlightBlocks(blocks);
    }

    // 一般程式碼區塊也要建立工具列
    setupCodeToolbar();

});
