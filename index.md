---
layout: default
title: Home
home: true
hero: wheatfield
---
{% assign a = site.data.art %}
{% capture art %}{{ '/images/art/' | relative_url }}{% endcapture %}

<!-- ══ HERO: wordmark over the painting ═════════════════════════ -->
<section class="tile hero">
  <img src="{{ art }}{{ a.wheatfield.file }}" alt="{{ a.wheatfield.artist }}, {{ a.wheatfield.title }}: swirling clouds over a golden wheat field and dark cypresses" style="object-position:50% 30%">
  <p class="wordmark" aria-hidden="true">MARTÍNEZ&#8209;FOLGAR</p>
  <div class="cap">
    <span class="tag">{{ a.wheatfield.artist }} · {{ a.wheatfield.title }}, {{ a.wheatfield.year }}</span>
    <h1 class="tt tt-lg">“Cancer doesn’t discriminate..” But we know it does.</h1>
    <p class="sub">Kevin Martínez-Folgar, MD, PhD · Scientist, Cancer Surveillance Branch · IARC / WHO · Lyon, France</p>
  </div>
</section>

<!-- ══ STATEMENT ═══════════════════════════════════════════════ -->
<section class="statement">
  <div class="statement-inner">
    <p class="lede">Differences in who gets cancer, at what stage, and whether they survive are not random.</p>
    <div class="statement-body">
      <p>I argue that studying those differences is one of the most direct paths into understanding cancer.</p>
      <p>As physicians we act as lifeguards in a river, always pulling the drowning to shore. But one day we need to ask who (or what) is throwing so many people into the river? I was treating patients daily, but one day I wanted to understand the <strong>why’s</strong>. So I became an epidemiologist. I am a physician-scientist born in Guatemala and trained in Guatemala and the United States, and my work tries to answer Geoffrey Rose’s fundamental question: <em>why does this patient have this disease, in this place, at this particular time?</em></p>
      <p>My research integrates cancer surveillance, molecular epidemiology, and biomarker approaches to understand inequities in cancer outcomes and the ways in which social conditions become biologically embedded in disease. Much of my work has focused on disparities and hepato-gastro malignancies, but my broader goal is to understand how place, environment, and social context interact with biology to shape cancer etiology, risk, and treatment.</p>
      <p>My work combines quantitative epidemiology with computational methods, using tools such as R, Python, Spark, geographic information systems, and AI-assisted workflows to translate complex data into insights that can inform public health policy and clinical practice.</p>
      <p><a class="more" href="{{ '/about/' | relative_url }}">Read more about me →</a></p>
    </div>
  </div>
</section>

<!-- ══ MEET THE RESEARCHER ═════════════════════════════════════ -->
<div class="full">
<a class="tile tile-full tile-illustration" href="{{ '/about/' | relative_url }}">
  <img src="{{ '/images/kevin-who-illustration.jpeg' | relative_url }}" alt="Illustration of Kevin presenting at a lectern with a laptop showing ggplot2, in front of the WHO emblem and the flags of Costa Rica, Guatemala and Honduras" style="object-position:0% 30%">
  <div class="cap"><span class="tag">Meet the researcher</span><p class="tt">Kevin Martínez-Folgar, MD, PhD</p><p class="sub">Physician-scientist born in Guatemala · Cancer surveillance, molecular epidemiology and biomarkers</p></div>
</a>
</div>

<!-- ══ RESEARCH ════════════════════════════════════════════════ -->
<div class="two">
  <a class="tile" href="{{ '/about/' | relative_url }}#research">
    <img src="{{ art }}{{ a.pissarro_winter.file }}" alt="{{ a.pissarro_winter.artist }}, {{ a.pissarro_winter.title }}">
    <div class="cap"><span class="tag">Research · Cancer epidemiology</span><p class="tt">Cancer disparities &amp; global surveillance</p><p class="sub">From Latin American cities to global registries</p></div>
  </a>
  <a class="tile" href="{{ '/about/' | relative_url }}#research">
    <img src="{{ art }}{{ a.vitruvian.file }}" alt="{{ a.vitruvian.artist }}, {{ a.vitruvian.title }}" style="object-position:50% 42%">
    <div class="cap"><span class="tag">Research · Molecular epidemiology</span><p class="tt">Molecular &amp; exposomic approaches</p><p class="sub">Biomarkers, proteomics and the exposome</p></div>
  </a>
</div>

<div class="full">
<a class="tile tile-full" href="{{ '/about/' | relative_url }}#research">
  <img src="{{ art }}{{ a.stacks.file }}" alt="{{ a.stacks.artist }}, {{ a.stacks.title }}">
  <div class="cap"><span class="tag">Research · Methods</span><p class="tt">Data science &amp; AI in epidemiology</p><p class="sub">R, Python, Spark, GIS and AI-assisted workflows</p></div>
</a>
</div>

<!-- ══ WORK ════════════════════════════════════════════════════ -->
<div class="two">
  <a class="tile" href="https://doi.org/10.1016/S2214-109X(24)00446-7" target="_blank" rel="noopener">
    <img src="{{ art }}{{ a.pissarro_night.file }}" alt="{{ a.pissarro_night.artist }}, {{ a.pissarro_night.title }}" style="object-position:50% 60%">
    <div class="cap"><span class="tag">New · 2025</span><p class="tt">Cancer mortality in 343 Latin American cities</p><p class="sub">The Lancet Global Health · Alfaro T, Martinez-Folgar K, Bilal U, et al.</p></div>
  </a>
  <a class="tile" href="{{ '/publications/' | relative_url }}">
    <img src="{{ art }}{{ a.bible.file }}" alt="{{ a.bible.artist }}, {{ a.bible.title }}" style="object-position:45% 50%">
    <div class="cap"><span class="tag">All publications</span><p class="tt">Selected work</p><p class="sub">Excess mortality in Guatemala · SALURBAL life expectancy · Amenable mortality</p></div>
  </a>
</div>

<div class="full">
<a class="tile tile-full" href="{{ '/about/' | relative_url }}">
  <img src="{{ art }}{{ a.almond.file }}" alt="{{ a.almond.artist }}, {{ a.almond.title }}" style="object-position:50% 40%">
  <div class="cap"><span class="tag">Now at IARC</span><p class="tt">Pediatric cancer surveillance</p><p class="sub">Global cancer epidemiology and molecular epidemiology at a global scale · Cancer Surveillance Branch, Lyon</p></div>
</a>
</div>

<div class="two">
  <a class="tile" href="{{ '/appearances/' | relative_url }}">
    <img src="{{ art }}{{ a.liberty.file }}" alt="{{ a.liberty.artist }}, {{ a.liberty.title }}" style="object-position:50% 25%">
    <div class="cap"><span class="tag">Media &amp; appearances</span><p class="tt">In the press</p><p class="sub">Salud y Ciudad documentary · The New York Times · Prensa Libre · Guatevision</p></div>
  </a>
  <a class="tile" href="{{ '/projects/' | relative_url }}">
    <img src="{{ art }}{{ a.seasons.file }}" alt="{{ a.seasons.artist }}, {{ a.seasons.title }}">
    <div class="cap"><span class="tag">Projects</span><p class="tt">Data stories</p><p class="sub">Visualizations and interactive work built to communicate research</p></div>
  </a>
</div>

<div class="two">
  <a class="tile" href="{{ '/cv/' | relative_url }}">
    <img src="{{ art }}{{ a.zodiac.file }}" alt="{{ a.zodiac.artist }}, {{ a.zodiac.title }}" style="object-position:50% 35%">
    <div class="cap"><span class="tag">Curriculum vitae</span><p class="tt">CV highlights</p><p class="sub">IARC · NCI/NIH · University of Michigan · Drexel University · USAC Guatemala</p></div>
  </a>
  <a class="tile" href="{{ '/about/' | relative_url }}">
    <img src="{{ art }}{{ a.lilies.file }}" alt="{{ a.lilies.artist }}, {{ a.lilies.title }}" style="object-position:50% 60%">
    <div class="cap"><span class="tag">About</span><p class="tt">The longer story</p><p class="sub">From the clinic in Guatemala to cancer epidemiology in Lyon</p></div>
  </a>
</div>
