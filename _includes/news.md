<div class="news">
  <h2>News</h2>
  <ul>
  {% for item in site.data.news.main %}
    <li>
      <span class="news-date">{{ item.date }}</span>
      <span class="news-content">{{ item.content }}</span>
    </li>
  {% endfor %}
  </ul>
</div>
