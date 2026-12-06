---
layout: research_profile
permalink: /publications/
title: Publications
description: Preprints and peer-reviewed publications.
nav: true
nav_order: 2
---

{% if site.bib_search %}

<div class="publication-filter">
<label for="bibsearch">Filter publications</label>
{% include bib_search.liquid %}
</div>
{% endif %}

<script defer src="{{ '/assets/js/common.js' | relative_url }}"></script>

{% if site.plugins contains 'al_img_tools' %}
{% include plugins/al_img_tools_scripts.liquid %}
{% endif %}

<div class="publications">

<h2 id="preprints">Preprints</h2>

{% capture preprint_list %}{% bibliography --group_by none --query @unpublished %}{% endcapture %}
{{ preprint_list | replace: '>Website</a>', '>Project</a>' }}

<h2 id="published">Peer-reviewed publications</h2>

{% bibliography --group_by year --group_order descending --query @article %}

</div>
