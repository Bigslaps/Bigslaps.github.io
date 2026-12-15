---
layout: default
title: Arnav Singhal | Research
---

<section class="intro" id="top">
  <p class="eyebrow"><span class="status-dot"></span> Research · Public finance · Spatial analysis</p>
  <h1>Arnav Singhal</h1>
  <p class="lead">I study public finance, local taxation, and spatial questions in economics and urban systems.</p>
  <p class="intro-detail">My research spans municipal tax policy, firm behavior, wildlife movement, and the ways local institutions shape communities.</p>
  <div class="intro-links">
    <a class="pill-link" href="#research">Explore research <span aria-hidden="true">↓</span></a>
    <a class="text-link" href="mailto:arnavsgl@stanford.edu">arnavsgl@stanford.edu <span aria-hidden="true">↗</span></a>
  </div>
</section>

<section class="research-section" id="research">
  <div class="section-heading">
    <div>
      <p class="eyebrow">Selected work</p>
      <h2>Research</h2>
    </div>
  </div>
  <p class="research-interests">Research interests: public finance, urban economics, local taxation, and spatial analysis.</p>

  <div class="filters" role="group" aria-label="Filter research">
    <button class="filter-button is-active" type="button" data-filter="all" aria-pressed="true">All</button>
    <button class="filter-button" type="button" data-filter="working" aria-pressed="false">Working Papers</button>
    <button class="filter-button" type="button" data-filter="assistantship" aria-pressed="false">Paper Assistantships</button>
    <button class="filter-button" type="button" data-filter="other" aria-pressed="false">Other Research</button>
  </div>

  <div class="research-group" data-group="working">
    <h3 class="group-title">Working Papers</h3>
    <div class="paper-list">
      {% for paper in site.data.research.working_papers %}
      <article class="paper-card" tabindex="0">
        <div class="paper-main">
          <div class="paper-topline"><span class="paper-status">{{ paper.status }}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
          <h4>{{ paper.title }}</h4>
          <p class="paper-people">{{ paper.people }}</p>
          <p class="paper-summary">{{ paper.summary }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </div>

  <div class="research-group" data-group="assistantship">
    <h3 class="group-title">Paper Assistantships</h3>
    <div class="paper-list">
      {% for paper in site.data.research.paper_assistantships %}
      <article class="paper-card" tabindex="0">
        <div class="paper-main">
          <div class="paper-topline"><span class="paper-status">{{ paper.status }}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
          <h4>{{ paper.title }}</h4>
          <p class="paper-people">{{ paper.people }}</p>
          <p class="paper-summary">{{ paper.summary }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </div>

  <div class="research-group" data-group="other">
    <h3 class="group-title">Other Research</h3>
    <div class="paper-list">
      {% for paper in site.data.research.other_research %}
      <article class="paper-card" tabindex="0">
        <div class="paper-main">
          <div class="paper-topline"><span class="paper-status">{{ paper.status }}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
          <h4>{{ paper.title }}</h4>
          <p class="paper-people">{{ paper.people }}</p>
          <p class="paper-summary">{{ paper.summary }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </div>
</section>

<section class="compact-section" id="courses">
  <div><p class="eyebrow">Academic events</p><h2>Training</h2></div>
  <div class="contact-list">
    <div class="course-row"><span>Stanford GSB DARC</span>GPU computing and AI for research</div>
    <div class="course-row"><span>Milwaukee</span>Urban wildlife conference</div>
  </div>
</section>

<section class="compact-section" id="cv">
  <div><p class="eyebrow">Background</p><h2>CV</h2></div>
  <p>For a current CV, please email me.</p>
</section>

<section class="compact-section contact-section" id="contact">
  <div><p class="eyebrow">Get in touch</p><h2>Contact</h2></div>
  <div class="contact-list">
    <a href="mailto:arnav.a.singhal@gmail.com"><span>Personal</span>arnav.a.singhal@gmail.com <b>↗</b></a>
    <a href="mailto:sina9479@lgsstudent.org"><span>School</span>sina9479@lgsstudent.org <b>↗</b></a>
    <a href="mailto:arnavsgl@stanford.edu"><span>Stanford</span>arnavsgl@stanford.edu <b>↗</b></a>
  </div>
</section>

