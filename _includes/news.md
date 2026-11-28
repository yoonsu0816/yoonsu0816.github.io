<div class="news">
  <h2 id="news">News</h2>
  <ul class="news-list" tabindex="0" aria-label="News, newest first (scrollable)">
  {% for item in site.data.news.main %}
    <li>
      <span class="news-date">{{ item.date }}</span>
      <span class="news-content">{{ item.content }}</span>
    </li>
  {% endfor %}
  </ul>
</div>
