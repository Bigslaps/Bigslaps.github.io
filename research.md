---
layout: default
title: Research
permalink: /research/
---

<section class="research-stage" aria-labelledby="research-title">
  <div class="research-topline">
    <h1 id="research-title">Research</h1>
    <p>Public finance, urban economics, local taxation, and spatial analysis.</p>
  </div>
  <div class="branch-grid" aria-label="Research categories">
    <section class="branch" data-group="working">
      <h2><button type="button" aria-expanded="false" aria-controls="working-list">Working Papers <span aria-hidden="true">↗</span></button></h2>
      <div class="branch-preview" aria-hidden="true">{% for paper in site.data.research.working_papers %}<p>{{ paper.title | escape }}</p>{% endfor %}</div>
      <div class="branch-reading" id="working-list">
        {% for paper in site.data.research.working_papers %}<article><h3>{{ paper.title | escape }}</h3><p class="meta">{{ paper.status | escape }}</p><p>{{ paper.people | escape }}</p><details><summary>Read summary</summary><p>{{ paper.summary | escape }}</p></details></article>{% endfor %}
      </div>
    </section>
    <section class="branch" data-group="assistantship">
      <h2><button type="button" aria-expanded="false" aria-controls="assistantship-list">Paper Assistantships <span aria-hidden="true">↗</span></button></h2>
      <div class="branch-preview" aria-hidden="true">{% for paper in site.data.research.paper_assistantships %}<p>{{ paper.title | escape }}</p>{% endfor %}</div>
      <div class="branch-reading" id="assistantship-list">
        {% for paper in site.data.research.paper_assistantships %}<article><h3>{{ paper.title | escape }}</h3><p class="meta">{{ paper.status | escape }}</p><p>{{ paper.people | escape }}</p><details><summary>Read summary</summary><p>{{ paper.summary | escape }}</p></details></article>{% endfor %}
      </div>
    </section>
    <section class="branch" data-group="other">
      <h2><button type="button" aria-expanded="false" aria-controls="other-list">Other Research <span aria-hidden="true">↗</span></button></h2>
      <div class="branch-preview" aria-hidden="true">{% for paper in site.data.research.other_research %}<p>{{ paper.title | escape }}</p>{% endfor %}</div>
      <div class="branch-reading" id="other-list">
        {% for paper in site.data.research.other_research %}<article><h3>{{ paper.title | escape }}</h3><p class="meta">{{ paper.status | escape }}</p><p>{{ paper.people | escape }}</p><details><summary>Read summary</summary><p>{{ paper.summary | escape }}</p></details></article>{% endfor %}
      </div>
    </section>
  </div>
  <p class="research-instruction">Select a category to explore the work.</p>
</section>
