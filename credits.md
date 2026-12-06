---
title: "Image credits"
layout: page
permalink: /credits/
hero: seasons
kicker: Colophon
---

Every artwork on this site is in the public domain. Images come from the open-access programmes of the institutions listed, via Wikimedia Commons.

<ul class="credit-list">
{% for pair in site.data.art %}{% assign a = pair[1] %}
  <li><span class="credit-artist">{{ a.artist }}</span>, <i>{{ a.title }}</i>, {{ a.year }}. {{ a.collection }}.</li>
{% endfor %}
</ul>

The illustration of Kevin on the homepage is the site's own image.
