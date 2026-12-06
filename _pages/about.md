---
layout: research_profile
title: about
permalink: /
selected_research:
  - anchor: preprints
    name: CoCoFlex
    title: "CoCoFlex: steering a pretrained structure generator with cryo-EM particle images to model continuous conformational variation"
    coauthors: Mingxu Hu, Chenglong Bao
    venue: LangTaoSha
    year: 2026
    preprint: true
    doi: 10.65215/LTSpreprints.2026.11.26.000403
    project: https://jwliaomath.github.io/cocoflex/
    preview: cocoflex-workflow.png
    summary: Models continuous conformational changes as ensembles of atomic structures guided by cryo-EM particle images.
  - anchor: selected-publications
    name: CoCoFold
    title: Fine-tuning AlphaFold with limited cryo-EM observations
    coauthors: Dihan Zheng, Hui Zhang, Linfeng Zhang, Mingxu Hu, Chenglong Bao
    venue: Communications Chemistry
    year: 2026
    doi: 10.1038/s42004-026-01899-7
    code: https://github.com/jwliaomath/CoCoFold
    preview: pipeline.png
    summary: CoCoFold refines AlphaFold structures using limited cryo-EM particle images.
  - name: CoCoFold2
    title: "CoCoFold2: scalable latent refinement of diffusion-based protein structure predictions from limited-particle cryo-EM data"
    coauthors: Mingxu Hu, Chenglong Bao
    venue: LangTaoSha
    year: 2026
    preprint: true
    doi: 10.65215/LTSpreprints.2026.09.15.000338
    project: https://jwliaomath.github.io/CoCoFold2/
    code: https://github.com/jwliaomath/CoCoFold2
    preview: cocofold2-flow.png
    summary: Refines diffusion-based protein structure predictions from limited-particle cryo-EM data through latent optimization.
---

{% assign identity = site.data.profile_identity.mainEntity %}
{% assign socials = site.data.socials %}

<section class="intro" aria-labelledby="name" markdown="0">
  <div>
    <h1 id="name">{{ identity.name }} <span lang="zh">{{ identity.alternateName }}</span></h1>
    <p class="affiliation">Ph.D. candidate in Mathematics, Qiuzhen College, Tsinghua University</p>
    <p class="bio">
      I develop computational methods for studying protein structure and dynamics by combining cryo-EM observations with pretrained structure models.
      My advisor is <a href="https://matbc.github.io/index.html">Chenglong Bao</a>.
    </p>
    <div class="links">
      <a href="mailto:{{ socials.email }}">Email</a>
      <a href="https://scholar.google.com/citations?user={{ socials.scholar_userid }}">Google Scholar</a>
      <a href="https://github.com/{{ socials.github_username }}">GitHub</a>
    </div>
  </div>
  <img class="portrait" src="{{ '/assets/img/headshot.jpg' | relative_url }}" alt="{{ identity.name }}" width="770" height="1078">
</section>

<section id="research" aria-labelledby="research-title" markdown="0">
  <header class="section-heading">
    <h2 id="research-title">Selected Research</h2>
    <a href="{{ '/publications/' | relative_url }}">All publications</a>
  </header>

{% for paper in page.selected_research %}
{% assign paper_url = paper.doi | prepend: 'https://doi.org/' %}

<article class="paper"{% if paper.anchor %} id="{{ paper.anchor }}"{% endif %}>
<a class="paper-figure" href="{{ paper.project | default: paper_url }}" aria-label="Explore {{ paper.name }}">
<img src="{{ paper.preview | prepend: '/assets/img/publication_preview/' | relative_url }}" alt="{{ paper.name }} workflow">
</a>
<div>
<h3><a href="{{ paper_url }}">{{ paper.title | escape }}</a></h3>
<p class="authors"><strong>{{ identity.name }}</strong>, {{ paper.coauthors | escape }}</p>
<p class="venue">
{% if paper.preprint %}
<strong>Preprint</strong> · {{ paper.venue }}, {{ paper.year }}
{% else %}
<strong>{{ paper.venue }}</strong>, {{ paper.year }}
{% endif %}
</p>
<p class="paper-summary">{{ paper.summary | escape }}</p>
<div class="links">
{% if paper.project %}<a href="{{ paper.project }}">Project</a>{% endif %}
<a href="{{ paper_url }}">Paper</a>
{% if paper.code %}<a href="{{ paper.code }}">Code</a>{% endif %}
</div>
</div>
</article>
{% endfor %}

</section>

<section id="news" class="news" aria-labelledby="news-title" markdown="0">
  <header class="section-heading">
    <h2 id="news-title">News</h2>
    <a href="{{ '/news/' | relative_url }}">All news</a>
  </header>
  {% include research_news_list.liquid limit=3 %}
</section>

<script type="application/ld+json">
{{ site.data.profile_identity | jsonify }}
</script>
