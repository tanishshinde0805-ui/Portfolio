// Portfolio JS

(function () {
  function isPlaceholderEndpoint(url) {
    if (!url) return true;
    const trimmed = url.trim();
    const lower = trimmed.toLowerCase();
    return (
      trimmed === '#' ||
      lower.includes('paste') ||
      lower.includes('your_formspree_id') ||
      lower.includes('your_form_id') ||
      lower.includes('placeholder') ||
      !/^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(trimmed)
    );
  }

  function setupContactForm() {
    const form = document.querySelector('#contact-form');
    const successEl = document.querySelector('#contact-success');
    const errorEl = document.querySelector('#contact-error');
    const submitBtn = document.querySelector('#contact-submit') || form?.querySelector('button[type="submit"]');
    if (!form || !successEl || !errorEl || !submitBtn) return;

    let hideTimer = null;
    const defaultBtnText = submitBtn.textContent;

    function showStatus(targetEl, message) {
      successEl.classList.add('hidden');
      errorEl.classList.add('hidden');
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      if (message) {
        targetEl.textContent = message;
      }
      targetEl.classList.remove('hidden');
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (submitBtn.disabled) return;

      const formData = new FormData(form);
      // Honeypot spam check: silently drop bot submissions
      if (String(formData.get('_gotcha') || '').trim() !== '') {
        return;
      }

      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const subject = String(formData.get('subject') || '').trim();
      const message = String(formData.get('message') || '').trim();
      if (!name || !email || !subject || !message) {
        showStatus(errorEl, 'Please fill in all fields before sending.');
        return;
      }

      const endpoint = form.getAttribute('action') || '';
      if (isPlaceholderEndpoint(endpoint)) {
        showStatus(
          errorEl,
          'Contact form is not connected yet. Please email tanishshinde0805@gmail.com directly.'
        );
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      successEl.classList.add('hidden');
      errorEl.classList.add('hidden');

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });

        let payload = null;
        try {
          payload = await response.json();
        } catch (_) {
          payload = null;
        }

        if (!response.ok) {
          const apiMsg =
            payload && Array.isArray(payload.errors) && payload.errors.length
              ? payload.errors.map((err) => err.message).filter(Boolean).join(', ')
              : 'Could not send your message. Please try again or email tanishshinde0805@gmail.com.';
          showStatus(errorEl, apiMsg);
          return;
        }

        showStatus(successEl, "Message sent! I'll get back to you soon.");
        form.reset();
        hideTimer = setTimeout(() => {
          successEl.classList.add('hidden');
        }, 6000);
      } catch (_) {
        showStatus(
          errorEl,
          'Network error while sending. Your message was kept—please try again or email tanishshinde0805@gmail.com.'
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnText;
      }
    });
  }

  function init() {
    setupContactForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
var typed = new Typed(".typing", {
    strings: [
        "an AI & ML Developer",
        "a Full-Stack Web Developer",
        "a Computer Science Student"
    ],
    typeSpeed: 100,
    backSpeed: 60,
    backDelay: 1500,
    loop: true
});
var typedAbout = new Typed(".typing-about", {
    strings: [
        "an Aspiring AI Engineer",
        "IPP, Rotaract Club DYPIU",
        "a Python & Web Developer",
        "building AI & web systems"
    ],
    typeSpeed: 100,
    backSpeed: 60,
    backDelay: 1500,
    loop: true
});
const navToggler = document.querySelector(".nav-toggler");
const aside = document.querySelector(".aside");

navToggler.addEventListener("click", () => {
    aside.classList.toggle("open");
});








