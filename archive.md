所有文章

這裡整理網站上發布的所有技術文章。

{% raw %}{% assign posts = site.posts | sort: "date" | reverse %}

<ul> {% for post in posts %}   <li>     <a href="{{ post.url | relative_url }}">       {{ post.title }}     </a>     <small>       {{ post.date | date: "%Y-%m-%d" }}     </small>   </li> {% endfor %} </ul>{% endraw %}
