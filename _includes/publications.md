<!-- <h2 id="publications" style="margin: 2px 0px -15px;">Publications</h2> -->

<div class="publications">
<h3>Conferences and Journal Papers</h3>
<ol class="bibliography">

{% for link in site.data.publications.main %}

<li id="paper-{{ link.title | slugify }}">
<div class="pub-row">
  <div class="col-sm-3 abbr">
    {% if link.conference_short %} 
      <abbr class="badge">{{ link.conference_short }}</abbr>
    {% endif %}
    {% if link.image %} 
      <a class="teaser-frame" href="{{ link.image | replace: '.webp', '-large.webp' }}" aria-label="Show details: {{ link.title | escape }}"><img src="{{ link.image }}" alt="{{ link.title | escape }}" class="teaser" loading="lazy" decoding="async"></a>
    {% endif %}
  </div>
  <div class="col-sm-9">
      {% include paper-title.html paper=link %}
      <div class="author">{{ link.authors }}</div>
      <div class="periodical"><em>{{ link.conference }}</em>
      </div>
    <div class="links">
      {% if link.arxiv %}
      <a href="{{ link.arxiv }}" class="btn" target="_blank" rel="noopener">Paper</a>
      {% elsif link.pdf %}
      <a href="{{ link.pdf }}" class="btn" target="_blank" rel="noopener">Paper</a>
      {% endif %}
      {% if link.acmdl %} 
      <a href="{{ link.acmdl }}" class="btn" target="_blank" rel="noopener">ACM DL</a>
      {% endif %}
      {% if link.page %} 
      <a href="{{ link.page }}" class="btn" target="_blank" rel="noopener">Project Page</a>
      {% endif %}
      {% if link.code %} 
      <a href="{{ link.code }}" class="btn" target="_blank" rel="noopener">Code</a>
      {% endif %}
      {% if link.video %} 
      <a href="{{ link.video }}" class="btn" target="_blank" rel="noopener">Video</a>
      {% endif %}
      {% if link.bibtex %} 
      <a href="{{ link.bibtex }}" class="btn" target="_blank" rel="noopener">BibTeX</a>
      {% endif %}
      {% if link.notes %} 
      <strong class="pub-note">{{ link.notes }}</strong>
      {% endif %}
      {% if link.toappear %} 
      <i class="pub-toappear">{{ link.toappear }}</i>
      {% endif %}
    </div>
    {% if link.summary or link.abstract %}
    <div class="pub-details" hidden>
      {% if link.summary %}<p class="pub-tldr">{{ link.summary }}</p>{% endif %}
      {% if link.abstract %}<p class="pub-abstract">{{ link.abstract }}</p>{% endif %}
    </div>
    {% endif %}
  </div>
</div>
</li>

{% endfor %}

</ol>
</div>
