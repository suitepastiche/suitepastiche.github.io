---
layout: page
title: Contact
permalink: /contact/
description: Get in touch with Suite Pastiche
contact_form: true
forminit_id: lnr0wa95hw6
---

<form
  id="contact-form"
  class="contact-form"
  action="https://forminit.com/f/{{ page.forminit_id | escape }}"
  data-form-id="{{ page.forminit_id | escape }}"
  method="POST"
  enctype="multipart/form-data">
  <div class="contact-field">
    <label for="contact-name">Name (optional)</label>
    <input type="text" id="contact-name" name="fi-sender-fullName" autocomplete="name" maxlength="100">
  </div>

  <div class="contact-field">
    <label for="contact-email">Email</label>
    <input type="email" id="contact-email" name="fi-sender-email" autocomplete="email" maxlength="160" required>
  </div>

  <div class="contact-field">
    <label for="contact-message">Message</label>
    <textarea id="contact-message" name="fi-text-message" rows="6" maxlength="2000" required></textarea>
  </div>

  <input type="hidden" name="_gotcha" style="display:none !important" tabindex="-1" autocomplete="off">

  <button type="submit" class="contact-submit">Send</button>
</form>

<p id="contact-status" class="contact-status" role="status" aria-live="polite" tabindex="-1" hidden></p>
