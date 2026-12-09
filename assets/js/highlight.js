document.addEventListener("DOMContentLoaded", function () {

    // 取得文章內容區域
    const content = document.querySelector(".page-content");

    if (!content) return;

    // 找出文章中的文字節點
    const walker = document.createTreeWalker(
        content,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode: function (node) {

                // 不處理程式碼區塊、HTML 標籤等內容
                if (node.parentElement.closest(
                    "pre, code, script, style, textarea, mark, .highlight"
                )) {
                    return NodeFilter.FILTER_REJECT;
                }

                return NodeFilter.FILTER_ACCEPT;
            }
        }
    );

    const nodes = [];

    while (walker.nextNode()) {
        nodes.push(walker.currentNode);
    }

    // 將 ==文字== 轉成 mark 標籤
    nodes.forEach(function (node) {

        const text = node.nodeValue;
        const regex = /==([^=\r\n]+)==/g;

        if (!regex.test(text)) return;

        regex.lastIndex = 0;

        const fragment = document.createDocumentFragment();
        let lastIndex = 0;
        let match;

        while ((match = regex.exec(text)) !== null) {

            // 保留前面的普通文字
            fragment.appendChild(
                document.createTextNode(
                    text.substring(lastIndex, match.index)
                )
            );

            // 建立 mark 標籤
            const mark = document.createElement("mark");
            mark.textContent = match[1];

            fragment.appendChild(mark);

            lastIndex = regex.lastIndex;
        }

        // 保留最後面的普通文字
        fragment.appendChild(
            document.createTextNode(text.substring(lastIndex))
        );

        node.parentNode.replaceChild(fragment, node);
    });

});
