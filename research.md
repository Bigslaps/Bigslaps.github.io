---
layout: default
title: Research
permalink: /research/
---

# Research

<div class="filters" role="group" aria-label="Filter research">
<button data-filter="all" class="filter-button is-active" aria-pressed="true">All</button>
<button data-filter="working" class="filter-button" aria-pressed="false">Working Papers</button>
<button data-filter="assistantship" class="filter-button" aria-pressed="false">Paper Assistantships</button>
<button data-filter="other" class="filter-button" aria-pressed="false">Other Research</button>
</div>
<section class="group" data-group="working"><h2>Working Papers</h2><div>
{% for paper in site.data.research.working_papers %}<article><h3>{{ paper.title | escape }}</h3><p class="meta">{{ paper.status | escape }} · {{ paper.people | escape }}</p>
<details><summary>Project summary</summary><p>{{ paper.summary | escape }}</p></details></article>{% endfor %}
</div></section>
<section class="group" data-group="assistantship"><h2>Paper Assistantships</h2><div>
{% for paper in site.data.research.paper_assistantships %}<article><h3>{{ paper.title | escape }}</h3><p class="meta">{{ paper.status | escape }} · {{ paper.people | escape }}</p>
<details><summary>Project summary</summary><p>{{ paper.summary | escape }}</p></details></article>{% endfor %}
</div></section>
<section class="group" data-group="other"><h2>Other Research</h2><div>
{% for paper in site.data.research.other_research %}<article><h3>{{ paper.title | escape }}</h3><p class="meta">{{ paper.status | escape }} · {{ paper.people | escape }}</p>
<details><summary>Project summary</summary><p>{{ paper.summary | escape }}</p></details></article>{% endfor %}
</div></section>
