---
layout: default
title: 技術筆記
---

<!-- ===== 歡迎區塊 ===== -->

<div class="hero">

  <div class="hero-tag">MY TECH KNOWLEDGE BASE</div>

  <h1>我的技術知識庫</h1>

  <p>
    記錄每一次開發經驗，整理每一個技術問題。<br>
    從 Git、C# 到 Python、AI，讓知識持續累積。
  </p>

  <p>
    <strong>Learn · Build · Share</strong>
  </p>

</div>
<h2>🔍 搜尋文章</h2>

<div class="search-section">   <input     type="text"     id="articleSearch"     class="search-input"     placeholder="搜尋文章標題或內文，例如 Git、C#、worktree..."     autocomplete="off"   />

  <div id="searchResults" class="search-results">     <p class="search-hint">輸入關鍵字，即可搜尋文章標題及內文。</p>   </div> </div>

<script>
const articles = [
  {% for post in site.posts %}
  {
    title: {{ post.title | jsonify }},
    url: {{ post.url | relative_url | jsonify }},
    date: {{ post.date | date: "%Y-%m-%d" | jsonify }},
    content: {{ post.content | strip_html | strip_newlines | jsonify }}
  },
  {% endfor %}
];

const searchInput = document.getElementById("articleSearch");
const searchResults = document.getElementById("searchResults");

searchInput.addEventListener("input", function () {
  const keyword = this.value.trim();

  if (!keyword) {
    searchResults.innerHTML =
      '<p class="search-hint">輸入關鍵字，即可搜尋文章標題及內文。</p>';
    return;
  }

  const lowerKeyword = keyword.toLowerCase();

  const results = articles.filter(article =>
    article.title.toLowerCase().includes(lowerKeyword) ||
    article.content.toLowerCase().includes(lowerKeyword)
  );

  if (results.length === 0) {
    searchResults.innerHTML =
      '<p class="search-hint">找不到符合的文章。</p>';
    return;
  }

  const html = results.map(article => {
    const content = article.content.replace(/\s+/g, " ");
    const index = content.toLowerCase().indexOf(lowerKeyword);

    let summary = "";

    if (index >= 0) {
      const start = Math.max(0, index - 40);
      const end = Math.min(
        content.length,
        index + keyword.length + 80
      );

      summary =
        (start > 0 ? "..." : "") +
        content.substring(start, end) +
        (end < content.length ? "..." : "");
    }

    return `
      <li>
        <a href="${escapeHtml(article.url)}">
          ${highlightKeyword(article.title, keyword)}
        </a>

        <span class="search-date">${escapeHtml(article.date)}</span>

        ${summary
          ? `<div class="search-summary">${highlightKeyword(summary, keyword)}</div>`
          : ""}
      </li>
    `;
  }).join("");

  searchResults.innerHTML = `<ul>${html}</ul>`;
});


// 將符合的搜尋關鍵字標示為紅字
function highlightKeyword(text, keyword) {
  if (!keyword) return escapeHtml(text);

  const escapedKeyword = keyword.replace(
    /[.*+?^${}()|[\]\\]/g,
    '\\$&'
  );

  const regex = new RegExp(`(${escapedKeyword})`, "gi");

  return escapeHtml(text).replace(
    regex,
    '<span class="search-highlight">$1</span>'
  );
}


// 避免 HTML 特殊字元造成問題
function escapeHtml(text) {
  return text.replace(/[&<>"']/g, function (char) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char];
  });
}
</script>
<!-- ===== 最新文章 ===== -->

<h2 class="section-title">最新文章</h2>

<ul class="article-list">

{% assign recent_posts = site.posts | sort: "date" | reverse %}

{% for post in recent_posts limit:10 %}

  <li>

<a href="{{ post.url | relative_url }}">
  {{ post.title }}
</a>

<span class="article-date">

  {{ post.date | date: "%Y-%m-%d" }}

  {% for category in post.categories %}
    · {{ category }}
  {% endfor %}

</span>

  </li>

{% endfor %}

</ul>

{% if site.posts.size == 0 %}

<p>目前還沒有文章，歡迎開始新增你的第一篇技術筆記！</p>

{% endif %}

<!-- ===== 快速連結 ===== -->

<h2 class="section-title">快速導覽</h2>

<div class="quick-links">

  <a href="{{ '/archive/' | relative_url }}">     瀏覽所有文章 →   </a>

</div>
<hr>

<p style="text-align:center; color:#9ca3af; font-size:0.85em;">   Keep Learning · Keep Building · Keep Improving </p>
