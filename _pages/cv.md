---
layout: research_profile
title: CV
permalink: /cv/
nav: true
nav_order: 6
description: Curriculum vitae
subtitle: Curriculum vitae
---

<div class="academic-cv" markdown="0">
  <div class="cv-intro">
    <div>
      <p class="cv-name"><strong>Junwen Liao</strong></p>
      <p class="cv-description">Ph.D. candidate in Mathematics, Qiuzhen College, Tsinghua University</p>
      <p class="cv-contact">
        <a href="mailto:{{ site.data.socials.email }}">Email</a>
        <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar</a>
        <a href="https://github.com/{{ site.data.socials.github_username }}">GitHub</a>
      </p>
    </div>
    <a class="cv-pdf" href="{{ site.data.socials.cv_pdf | relative_url }}" download="Junwen-Liao-CV.pdf">Download full CV (PDF)</a>
  </div>

  <nav class="cv-sections" aria-label="CV sections">
    <a href="#cv-education">Education</a>
    <a href="#cv-publications">Publications</a>
    <a href="#cv-research">Research</a>
    <a href="#cv-talks">Talks &amp; posters</a>
    <a href="#cv-honors">Honors</a>
    <a href="#cv-teaching">Teaching</a>
  </nav>

  <section class="cv-section" id="cv-education" aria-labelledby="cv-education-title">
    <h2 id="cv-education-title">Education</h2>
    <ul class="cv-entries">
      <li class="cv-entry">
        <span class="cv-date">Sep 2024–present</span>
        <div>
          <h3>Ph.D. in Mathematics</h3>
          <p class="cv-description">Qiuzhen College, Tsinghua University, Beijing, China</p>
          <p class="cv-description">Advisor: Prof. <a href="https://matbc.github.io/index.html">Chenglong Bao</a></p>
        </div>
      </li>
      <li class="cv-entry">
        <span class="cv-date">Sep 2020–Jun 2024</span>
        <div>
          <h3>B.S. in Statistics</h3>
          <p class="cv-description">School of Mathematics, Sichuan University, Chengdu, China</p>
          <p class="cv-description">Advisor: Prof. Zhiguo Wang · GPA: 3.89/4.00</p>
        </div>
      </li>
    </ul>
  </section>

  <section class="cv-section" id="cv-publications" aria-labelledby="cv-publications-title">
    <h2 id="cv-publications-title">Publications &amp; preprints</h2>
    <h3 class="cv-subheading">Peer-reviewed publications</h3>
    <ul class="cv-entries">
      <li class="cv-entry">
        <span class="cv-date">2026</span>
        <div>
          <h4><a href="https://doi.org/10.1038/s42004-026-01899-7">Fine-tuning AlphaFold with limited cryo-EM observations</a></h4>
          <p class="cv-description"><strong>Junwen Liao</strong>*, Dihan Zheng*, Hui Zhang*, Linfeng Zhang, Mingxu Hu, and Chenglong Bao</p>
          <p class="cv-description">
            <em>Communications Chemistry</em> 9, 95 · <a href="https://github.com/jwliaomath/CoCoFold" aria-label="CoCoFold source code">Code</a>
          </p>
        </div>
      </li>
      <li class="cv-entry">
        <span class="cv-date">2023</span>
        <div>
          <h4>
            <a href="https://doi.org/10.1016/j.snb.2023.133806">
              Amino-acid classification based on terahertz absorption spectroscopy with Gaussian process and maximum likelihood
            </a>
          </h4>
          <p class="cv-description"><strong>Junwen Liao</strong>, Bo Wang, Zhiguo Wang, and Liguo Zhu</p>
          <p class="cv-description"><em>Sensors and Actuators B: Chemical</em> 388, 133806</p>
        </div>
      </li>
    </ul>
    <p class="cv-description">* Equal contribution.</p>

    <h3 class="cv-subheading">Preprints</h3>
    <ul class="cv-entries">
      <li class="cv-entry">
        <time class="cv-date" datetime="2026-11">Nov 2026</time>
        <div>
          <h4>
            <a href="https://doi.org/10.65215/LTSpreprints.2026.11.26.000403">
              CoCoFlex: steering a pretrained structure generator with cryo-EM particle images to model continuous conformational variation
            </a>
          </h4>
          <p class="cv-description"><strong>Junwen Liao</strong>, Mingxu Hu, and Chenglong Bao</p>
          <p class="cv-description">
            LangTaoSha Preprint Server · <a href="https://jwliaomath.github.io/cocoflex/" aria-label="CoCoFlex project">Project</a>
          </p>
        </div>
      </li>
      <li class="cv-entry">
        <time class="cv-date" datetime="2026-09">Sep 2026</time>
        <div>
          <h4>
            <a href="https://doi.org/10.65215/LTSpreprints.2026.09.15.000338">
              CoCoFold2: scalable latent refinement of diffusion-based protein structure predictions from limited-particle cryo-EM data
            </a>
          </h4>
          <p class="cv-description"><strong>Junwen Liao</strong>, Mingxu Hu, and Chenglong Bao</p>
          <p class="cv-description">
            LangTaoSha Preprint Server · <a href="https://jwliaomath.github.io/CoCoFold2/" aria-label="CoCoFold2 project">Project</a> ·
            <a href="https://github.com/jwliaomath/CoCoFold2" aria-label="CoCoFold2 source code">Code</a>
          </p>
        </div>
      </li>
    </ul>

  </section>

  <section class="cv-section" id="cv-research" aria-labelledby="cv-research-title">
    <h2 id="cv-research-title">Research experience</h2>
    <p class="cv-description">Research interests include computational structural biology, cryo-EM, scientific machine learning, and inverse problems.</p>
    <ul class="cv-entries">
      <li class="cv-entry">
        <span class="cv-date">Jun 2024–present</span>
        <div>
          <h3>Cryo-EM and protein structure modeling</h3>
          <p class="cv-description">
            Developed CoCoFold for AlphaFold refinement from limited cryo-EM observations, CoCoFold2 for latent refinement of diffusion-based predictions,
            and CoCoFlex for modeling continuous conformational variation.
          </p>
        </div>
      </li>
      <li class="cv-entry">
        <span class="cv-date">2023–2024</span>
        <div>
          <h3>Deep learning for compressed-sensing computational imaging</h3>
          <p class="cv-description">
            Undergraduate thesis advised by Prof. Chenglong Bao. Developed a model-based neural network for image reconstruction from sparse projections.
          </p>
        </div>
      </li>
      <li class="cv-entry">
        <span class="cv-date">2021–2024</span>
        <div>
          <h3>Terahertz spectroscopy and inverse problems</h3>
          <p class="cv-description">Modeled terahertz propagation in multilayer media and developed statistical methods to classify amino-acid absorption spectra.</p>
        </div>
      </li>
    </ul>
  </section>

  <section class="cv-section" id="cv-talks" aria-labelledby="cv-talks-title">
    <h2 id="cv-talks-title">Talks &amp; posters</h2>
    <ul class="cv-entries">
      <li class="cv-entry">
        <time class="cv-date" datetime="2026-11-24">Nov 24, 2026</time>
        <div>
          <h3><a href="{{ '/talks/#cas-siam-student-chapter-2026' | relative_url }}">CAS SIAM Student Chapter Seminar</a></h3>
          <p class="cv-description">Seminar talk on CoCoFold at the Academy of Mathematics and Systems Science, Chinese Academy of Sciences</p>
        </div>
      </li>
      <li class="cv-entry">
        <time class="cv-date" datetime="2026-10-18">Oct 18, 2026</time>
        <div>
          <h3><a href="https://conf.orsc.org.cn/conferences/detail?id=51">18th Annual Conference of the Operations Research Society of China</a></h3>
          <p class="cv-description">Oral presentation on CoCoFold on behalf of Prof. Chenglong Bao, Suzhou, China</p>
        </div>
      </li>
      <li class="cv-entry">
        <span class="cv-date">Aug 21–25, 2026</span>
        <div>
          <h3><a href="{{ '/talks/#posters' | relative_url }}">K.H. Kuo International Symposium on Cryo-EM</a></h3>
          <p class="cv-description">CoCoFold poster presentation, Beijing, China</p>
        </div>
      </li>
    </ul>
  </section>

  <section class="cv-section" id="cv-honors" aria-labelledby="cv-honors-title">
    <h2 id="cv-honors-title">Selected honors &amp; awards</h2>
    <ul class="cv-entries">
      <li class="cv-entry">
        <span class="cv-date">2026</span>
        <div>
          <h3>CAST Young Science and Technology Talent Cultivation Program</h3>
          <p class="cv-description">Selected for the Doctoral Student Special Plan</p>
        </div>
      </li>
      <li class="cv-entry">
        <span class="cv-date">2026</span>
        <div>
          <h3>First-Class Comprehensive Scholarship, Tsinghua University</h3>
        </div>
      </li>
      <li class="cv-entry">
        <span class="cv-date">2024</span>
        <div>
          <h3>Outstanding Graduate of Sichuan Province</h3>
          <p class="cv-description">Outstanding Undergraduate Thesis, Sichuan University</p>
        </div>
      </li>
    </ul>
  </section>

  <section class="cv-section" id="cv-teaching" aria-labelledby="cv-teaching-title">
    <h2 id="cv-teaching-title">Teaching</h2>
    <ul class="cv-entries">
      <li class="cv-entry">
        <span class="cv-date">Fall 2024 &amp; 2026</span>
        <div>
          <h3>Teaching Assistant, Linear Algebra</h3>
          <p class="cv-description">Tsinghua University. Led problem-solving tutorials and prepared course materials in Fall 2026.</p>
        </div>
      </li>
    </ul>
  </section>

  <p class="cv-updated">Updated <time datetime="2026-12">December 2026</time></p>
</div>
