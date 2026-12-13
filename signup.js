(() => {
  'use strict';
  const form = document.getElementById('signup');
  const status = document.getElementById('status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity() || form.elements.website.value) return;
    const body = [
      'I would like to register my interest in an AI dossier about myself.',
      '', 'Name: ' + form.elements.name.value.trim(),
      'Contact email: ' + form.elements.email.value.trim(),
      'Disambiguating keyword or LinkedIn profile: ' + form.elements.disambiguation.value.trim(),
      '', 'I confirm I am requesting a dossier about myself. I agree that Cedar Research may use these details to manage my request and contact me about it, as described in the privacy notice at https://aidossier.org/#privacy.',
      '', 'I understand this is an expression of interest, not a guarantee of delivery or a general newsletter subscription.'
    ].join('\n');
    const url = 'mailto:info@cedarresearch.org?subject=' + encodeURIComponent('[AI Dossier signup] Request about myself') + '&body=' + encodeURIComponent(body);
    status.textContent = 'Press Send in your email app to register. Nothing has been submitted yet.';
    window.location.href = url;
  });
})();
