---
layout: page
title: Gallery
permalink: /gallery/
gallery: true
description: See photos of past parties
---

<div class="gallery">
  {%- for full in site.data.gallery -%}
    <a class="gallery-item" href="{{ '/assets/gallery/' | append: full | relative_url }}">
      <img src="{{ '/assets/gallery/' | append: full | relative_url }}" alt="" loading="lazy" decoding="async">
    </a>
  {%- endfor -%}
</div>

<div id="gallery-overlay" class="gallery-overlay" role="dialog" aria-modal="true" aria-label="Photo viewer" aria-hidden="true">
  <button type="button" id="gallery-close" class="gallery-close" aria-label="Close">
    <span class="gallery-close-icon" aria-hidden="true">
      <span></span>
      <span></span>
    </span>
  </button>
  <img id="gallery-overlay-img" src="" alt="">
</div>
