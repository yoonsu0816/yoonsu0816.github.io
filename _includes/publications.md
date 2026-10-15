<!-- <h2 id="publications" style="margin: 2px 0px -15px;">Publications</h2> -->

<div class="publications">
<h3>Conferences and Journal Papers</h3>
<ol class="bibliography">

{% for link in site.data.publications.main %}

<li id="paper-{{ link.title | slugify }}">
<div class="pub-row">
  <div class="col-sm-3 abbr" style="padding-right: 15px;padding-left: 15px;">
    {% if link.conference_short %} 
      <abbr class="badge">{{ link.conference_short }}</abbr>
    {% endif %}
    {% if link.image %} 
      <div class="teaser-frame"><img src="{{ link.image }}" alt="{{ link.title | escape }}" class="teaser img-fluid z-depth-1"></div>
    {% endif %}
  </div>
  <div class="col-sm-9" style="position: relative;padding-right: 15px;padding-left: 20px;">
      {% include paper-title.html paper=link %}
      <div class="author">{{ link.authors }}</div>
      <div class="periodical"><em>{{ link.conference }}</em>
      </div>
    <div class="links">
      {% if link.arxiv %}
      <a href="{{ link.arxiv }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">Paper</a>
      {% elsif link.pdf %}
      <a href="{{ link.pdf }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">Paper</a>
      {% endif %}
      {% if link.acmdl %} 
      <a href="{{ link.acmdl }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">ACM DL</a>
      {% endif %}
      {% if link.page %} 
      <a href="{{ link.page }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">Project Page</a>
      {% endif %}
      {% if link.code %} 
      <a href="{{ link.code }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">Code</a>
      {% endif %}
      {% if link.video %} 
      <a href="{{ link.video }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">Video</a>
      {% endif %}
      {% if link.bibtex %} 
      <a href="{{ link.bibtex }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">BibTex</a>
      {% endif %}
      {% if link.notes %} 
      <strong> <i style="color:#f98510">{{ link.notes }}</i></strong>
      {% endif %}
      {% if link.toappear %} 
      <i style ="font-weight: lighter">{{ link.toappear }}</i>
      {% endif %}
    </div>
  </div>
</div>
</li>

{% endfor %}

</ol>
</div>
