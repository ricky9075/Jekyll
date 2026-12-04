---
layout: default
title: 技術筆記
---

<style> 
  /* ===== 取消 Minima 預設內容寬度限制 ===== */
.page-content .wrapper {
  max-width: none;
  width: 100%;
  padding-left: 24px;
  padding-right: 24px;
  box-sizing: border-box;
}

/* 手機版保留較小的左右間距 */
@media (max-width: 600px) {
  .page-content .wrapper {
    padding-left: 12px;
    padding-right: 12px;
  }
}
  /* ===== 首頁主視覺 ===== */ .hero {   padding: 55px 35px;   border-radius: 16px;   background: linear-gradient(135deg, #172554, #1e40af, #2563eb);   color: white;   margin: 20px 0 40px; }  .hero h1 {   color: white;   font-size: 2.2em;   margin-bottom: 15px; }  .hero p {   color: #dbeafe;   font-size: 1.05em;   line-height: 1.9; }  .hero-tag {   display: inline-block;   padding: 6px 14px;   margin-bottom: 15px;   border: 1px solid #93c5fd;   border-radius: 20px;   color: #bfdbfe;   font-size: 0.8em;   letter-spacing: 1px; }  /* ===== 區塊標題 ===== */ .section-title {   font-size: 1.5em;   font-weight: 700;   margin: 40px 0 20px;   padding-bottom: 10px;   border-bottom: 2px solid #e5e7eb; }  /* ===== 技術分類卡片 ===== */ .category-grid {   display: grid;   grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));   gap: 15px; }  .category-card {   display: block;   padding: 22px;   border: 1px solid #e5e7eb;   border-radius: 12px;   text-decoration: none !important;   transition: all 0.2s ease;   background: #ffffff; }  .category-card:hover {   transform: translateY(-4px);   border-color: #3b82f6;   box-shadow: 0 5px 18px rgba(0,0,0,0.08); }  .category-card strong {   display: block;   font-size: 1.1em;   margin-bottom: 9px;   color: #2563eb; }  .category-card span {   color: #6b7280;   font-size: 0.85em;   line-height: 1.6; }  /* ===== 最新文章 ===== */ .article-list {   list-style: none;   padding: 0;   margin: 0; }  .article-list li {   padding: 16px 10px;   border-bottom: 1px solid #e5e7eb; }  .article-list li:hover {   background: #f8fafc; }  .article-list a {   font-weight: 600;   font-size: 1.02em;   text-decoration: none; }  .article-list a:hover {   color: #2563eb; }  .article-date {   display: block;   color: #9ca3af;   font-size: 0.85em;   margin-top: 6px; }  /* ===== 快速連結 ===== */ .quick-links {   display: flex;   flex-wrap: wrap;   gap: 12px;   margin: 25px 0; }  .quick-links a {   display: inline-block;   padding: 11px 20px;   background: #eff6ff;   color: #1d4ed8;   border-radius: 8px;   text-decoration: none;   font-weight: 600;   transition: background 0.2s; }  .quick-links a:hover {   background: #dbeafe; }  /* ===== 手機版 ===== */ @media (max-width: 600px) {   .hero {     padding: 35px 22px;   }    .hero h1 {     font-size: 1.7em;   }    .category-grid {     grid-template-columns: repeat(2, minmax(0, 1fr));     gap: 10px;   }    .category-card {     padding: 15px;   } } </style>
<style> .search-section {   margin: 30px 0; }  .search-input {   width: 100%;   padding: 14px 16px;   font-size: 16px;   border: 1px solid #d1d5db;   border-radius: 10px;   box-sizing: border-box; }  .search-input:focus {   outline: none;   border-color: #2563eb;   box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12); }  .search-results {   margin-top: 15px; }  .search-results ul {   list-style: none;   padding: 0; }  .search-results li {   padding: 14px;   border-bottom: 1px solid #e5e7eb; }  .search-results a {   font-weight: 600;   text-decoration: none; }  .search-results a:hover {   color: #2563eb; }  .search-date {   display: block;   margin-top: 5px;   font-size: 13px;   color: #888; }  .search-summary {   margin-top: 8px;   color: #666;   font-size: 14px;   line-height: 1.6; }  .search-hint {   color: #777;   font-size: 14px; } </style>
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

<script> const articles = [ {% for post in site.posts %}   {     title: {{ post.title | jsonify }},     url: {{ post.url | relative_url | jsonify }},     date: {{ post.date | date: "%Y-%m-%d" | jsonify }},     content: {{ post.content | strip_html | strip_newlines | jsonify }}   }, {% endfor %} ];  const searchInput = document.getElementById("articleSearch"); const searchResults = document.getElementById("searchResults");  searchInput.addEventListener("input", function () {   const keyword = this.value.trim().toLowerCase();    if (!keyword) {     searchResults.innerHTML =       '<p class="search-hint">輸入關鍵字，即可搜尋文章標題及內文。</p>';     return;   }    const results = articles.filter(article =>     article.title.toLowerCase().includes(keyword) ||     article.content.toLowerCase().includes(keyword)   );    if (results.length === 0) {     searchResults.innerHTML =       '<p class="search-hint">找不到符合的文章。</p>';     return;   }    const html = results.map(article => {     const content = article.content.replace(/\s+/g, " ");     const index = content.toLowerCase().indexOf(keyword);      let summary = "";      if (index >= 0) {       const start = Math.max(0, index - 40);       const end = Math.min(content.length, index + keyword.length + 80);        summary =         (start > 0 ? "..." : "") +         content.substring(start, end) +         (end < content.length ? "..." : "");     }      return `       <li>         <a href="${escapeHtml(article.url)}">           ${escapeHtml(article.title)}         </a>         <span class="search-date">${article.date}</span>         ${summary ? `<div class="search-summary">${escapeHtml(summary)}</div>` : ""}       </li>     `;   }).join("");    searchResults.innerHTML = `<ul>${html}</ul>`; });  function escapeHtml(text) {   return text.replace(/[&<>"']/g, function (char) {     return {       "&": "&amp;",       "<": "&lt;",       ">": "&gt;",       '"': "&quot;",       "'": "&#39;"     }[char];   }); } </script>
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
