/* main.js: menus, animations, tabs, filters, forms, cookie notice and small helpers.
   Every function checks that its elements exist, so a page without a feature never breaks. */
(function () {
  'use strict';

  // Connect the forms to a form service later: put its address here (for example a Formspree or CRM URL).
  // While it is empty, the forms only check the fields and show the thank-you message.
  const FORM_ENDPOINT = '';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* storage blocked */ } }
  };

  // Sticky header gets a compact style after scrolling
  function stickyHeader() {
    const header = $('#siteHeader');
    if (!header) return;
    const update = () => header.classList.toggle('is-fixed', window.scrollY > 160);
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  // Desktop mega menus and dropdowns: hover, click, keyboard focus and Esc
  function desktopMenu() {
    const items = $$('.nav-item-ui');
    if (!items.length) return;
    const wide = window.matchMedia('(min-width: 1200px)');
    const setOpen = (item, open) => {
      item.classList.toggle('is-open', open);
      $('.nav-toggle', item).setAttribute('aria-expanded', String(open));
    };
    const closeAll = except => items.forEach(i => { if (i !== except) setOpen(i, false); });
    items.forEach(item => {
      const toggle = $('.nav-toggle', item);
      let timer;
      item.addEventListener('mouseenter', () => { if (!wide.matches) return; clearTimeout(timer); closeAll(item); setOpen(item, true); });
      item.addEventListener('mouseleave', () => { if (!wide.matches) return; timer = setTimeout(() => setOpen(item, false), 150); });
      toggle.addEventListener('click', () => { const open = !item.classList.contains('is-open'); closeAll(item); setOpen(item, open); });
      item.addEventListener('focusout', e => { if (!item.contains(e.relatedTarget)) setOpen(item, false); });
      item.addEventListener('keydown', e => { if (e.key === 'Escape') { setOpen(item, false); toggle.focus(); } });
    });
    document.addEventListener('click', e => { if (!e.target.closest('.nav-item-ui')) closeAll(); });
  }

  // Close the mobile menu before the callback form opens from inside it
  function mobileMenu() {
    const menu = $('#mobileMenu');
    if (!menu || !window.bootstrap) return;
    $$('[data-bs-target="#callbackModal"]', menu).forEach(b => b.addEventListener('click', () => bootstrap.Offcanvas.getOrCreateInstance(menu).hide()));
  }

  // Scroll reveals: data-reveal becomes data-aos only when JavaScript runs, so content is never hidden without it
  function startAOS() {
    if (!window.AOS || reduceMotion) return;
    $$('[data-reveal]').forEach(el => {
      el.setAttribute('data-aos', el.dataset.reveal);
      if (el.dataset.revealDelay) el.setAttribute('data-aos-delay', el.dataset.revealDelay);
    });
    AOS.init({ duration: 700, once: true, offset: 60, easing: 'ease-out-cubic' });
  }

  // GSAP: home hero entrance, floating cards, lines that draw on scroll, signature parts in reading order
  function startGSAP() {
    if (!window.gsap || reduceMotion) return;
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    const homeHero = $('.page-index .hero-copy');
    if (homeHero) gsap.from(homeHero.children, { y: 26, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity' });
    $$('[data-float]').forEach((el, i) => gsap.to(el, { y: i % 2 ? 10 : -10, duration: 2.6 + i * 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
    if (!window.ScrollTrigger) return;
    // Sassy heading reveal: each word rises into place (the words are wrapped only when JavaScript runs)
    $$('[data-split]').forEach(h => {
      const words = splitWords(h);
      if (words.length) gsap.from(words, { yPercent: 100, opacity: 0, duration: 0.7, stagger: 0.035, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: h, start: 'top 88%' } });
    });
    $$('[data-line]').forEach(el => {
      el.style.setProperty('--line-progress', 0);
      ScrollTrigger.create({ trigger: el, start: 'top 80%', end: 'bottom 60%', scrub: true, onUpdate: s => el.style.setProperty('--line-progress', s.progress.toFixed(3)) });
    });
    $$('.layout-sig').forEach(sec => {
      const parts = $$('[data-sig-step]', sec);
      if (parts.length) gsap.from(parts, { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: sec, start: 'top 75%' } });
    });
  }

  // Tabs with arrow key support (role="tablist")
  // Wrap every word of a heading in a span (keeps inner elements such as em)
  function splitWords(el) {
    const out = [];
    const walk = node => {
      Array.from(node.childNodes).forEach(child => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const outer = document.createElement('span');
            outer.className = 'split-w';
            const inner = document.createElement('span');
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
            out.push(inner);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) walk(child);
      });
    };
    walk(el);
    return out;
  }

  // Tabs with arrow key support: works for every role="tablist", wherever its panels sit
  function tabs() {
    $$('[role="tablist"]').forEach(box => {
      const tabList = $$('[role="tab"]', box).filter(t => t.closest('[role="tablist"]') === box);
      const select = tab => {
        tabList.forEach(t => {
          const on = t === tab;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          const panel = document.getElementById(t.getAttribute('aria-controls'));
          if (panel) panel.hidden = !on;
        });
      };
      tabList.forEach((t, i) => {
        t.addEventListener('click', () => select(t));
        t.addEventListener('keydown', e => {
          const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
          if (!step) return;
          e.preventDefault();
          const next = tabList[(i + step + tabList.length) % tabList.length];
          select(next);
          next.focus();
        });
      });
    });
  }

  // "Choose one and show its panel": used by signature sections.
  // Markup: [data-choose] holds buttons [data-choose-item="key"] and panels [data-choose-panel="key"].
  // Without JavaScript every panel stays visible.
  function chooseOne() {
    $$('[data-choose]').forEach(box => {
      const buttons = $$('[data-choose-item]', box);
      const panels = $$('[data-choose-panel]', box);
      if (!buttons.length) return;
      const show = key => {
        buttons.forEach(b => { const on = b.dataset.chooseItem === key; b.setAttribute('aria-pressed', String(on)); b.classList.toggle('is-active', on); });
        panels.forEach(p => { p.hidden = p.dataset.choosePanel !== key; });
      };
      buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.chooseItem)));
      show(box.dataset.choose || buttons[0].dataset.chooseItem);
    });
  }

  // Filter and search lists (catalogue, articles, FAQs)
  // Markup: [data-filterable] holds chips [data-filter="key|all"], an optional input [data-search], items [data-item data-cat="key"] and an optional [data-empty] message.
  function filters() {
    $$('[data-filterable]').forEach(box => {
      const chips = $$('[data-filter]', box);
      const input = $('[data-search]', box);
      const items = $$('[data-item]', box);
      const empty = $('[data-empty]', box);
      let current = 'all';
      const apply = () => {
        const q = input ? input.value.trim().toLowerCase() : '';
        let shown = 0;
        items.forEach(it => {
          const catOk = current === 'all' || (it.dataset.cat || '').split(' ').includes(current);
          const textOk = !q || it.textContent.toLowerCase().includes(q);
          it.hidden = !(catOk && textOk);
          if (!it.hidden) shown++;
        });
        $$('[data-group]', box).forEach(g => { g.hidden = !$$('[data-item]', g).some(it => !it.hidden); });
        if (empty) empty.hidden = shown > 0;
      };
      chips.forEach(c => c.addEventListener('click', () => {
        current = c.dataset.filter;
        chips.forEach(x => { const on = x === c; x.setAttribute('aria-pressed', String(on)); x.classList.toggle('is-active', on); });
        apply();
      }));
      if (input) input.addEventListener('input', apply);
      if (empty) empty.hidden = true;
    });
  }

  // Legal pages and long articles: highlight the current section in the contents list
  function tocHighlight() {
    const toc = $('[data-toc]');
    if (!toc || !('IntersectionObserver' in window)) return;
    const links = $$('a[href^="#"]', toc);
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.classList.remove('is-current'));
        const a = map.get(en.target.id);
        if (a) a.classList.add('is-current');
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    map.forEach((a, id) => { const sec = document.getElementById(id); if (sec) io.observe(sec); });
  }

  // Reading progress bar: [data-progress] shows how far the reader is through [data-progress-target]
  function readingProgress() {
    const bar = $('[data-progress]');
    const target = $('[data-progress-target]');
    if (!bar || !target) return;
    const update = () => {
      const r = target.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, -r.top / (total > 0 ? total : 1)));
      bar.style.setProperty('--progress', p.toFixed(3));
      bar.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  // Callback success popup: after the "Talk to an Advisor" form is sent, the form closes and this small popup confirms it.
  // It is built once on first use (so no page needs extra markup) and closes by itself after 3 seconds.
  const SUCCESS_CLOSE_MS = 3000;
  function successPopup(message) {
    let el = document.getElementById('callbackSuccess');
    if (!el) {
      el = document.createElement('div');
      el.className = 'modal fade success-modal';
      el.id = 'callbackSuccess';
      el.tabIndex = -1;
      el.setAttribute('aria-labelledby', 'callbackSuccessTitle');
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML =
        '<div class="modal-dialog modal-dialog-centered"><div class="modal-content">' +
        '<button type="button" class="btn-close-ui" data-bs-dismiss="modal" aria-label="Close"><i class="bi bi-x-lg" aria-hidden="true"></i></button>' +
        '<span class="success-ico" aria-hidden="true"><i class="bi bi-check-lg"></i></span>' +
        '<h2 class="success-title" id="callbackSuccessTitle">Request received</h2>' +
        '<p class="success-text"></p>' +
        '<p class="success-note">This message closes on its own in 3 seconds.</p>' +
        '<span class="success-bar" aria-hidden="true"></span>' +
        '</div></div>';
      document.body.appendChild(el);
      let timer;
      el.addEventListener('shown.bs.modal', () => {
        el.classList.add('is-counting');
        timer = setTimeout(() => bootstrap.Modal.getOrCreateInstance(el).hide(), SUCCESS_CLOSE_MS);
      });
      el.addEventListener('hidden.bs.modal', () => {
        clearTimeout(timer);
        el.classList.remove('is-counting');
      });
    }
    $('.success-text', el).textContent = message;
    bootstrap.Modal.getOrCreateInstance(el).show();
  }

  // Form checks: name, 10 digit Indian mobile, email, topic, consent
  function forms() {
    const rules = {
      name: v => v.trim().length >= 2 || 'Please enter your full name.',
      mobile: v => /^[6-9]\d{9}$/.test(v.trim()) || 'Please enter a valid 10 digit Indian mobile number.',
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email address.',
      topic: v => v !== '' || 'Please choose what you need help with.',
      consent: (v, el) => el.checked || 'Please tick the box so we can contact you.'
    };
    $$('.enquiry-form').forEach(form => {
      const fields = $$('[data-check]', form);
      const check = el => {
        const result = rules[el.dataset.check](el.value, el);
        const err = document.getElementById(el.id + '-error');
        const ok = result === true;
        el.classList.toggle('is-invalid', !ok);
        el.setAttribute('aria-invalid', String(!ok));
        if (err) { err.textContent = ok ? '' : result; el.setAttribute('aria-describedby', err.id); }
        return ok;
      };
      fields.forEach(el => el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'blur', () => check(el)));
      form.addEventListener('submit', e => {
        e.preventDefault();
        const bad = fields.filter(el => !check(el));
        if (bad.length) { bad[0].focus(); return; }
        if (FORM_ENDPOINT) fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form) }).catch(() => {});
        const success = $('.form-success', form);
        const modal = form.closest('#callbackModal');
        if (modal && window.bootstrap) {
          // Callback form: close it, then confirm in the success popup (same thank-you words as the form's own message)
          const message = success ? success.textContent.trim() : 'Thank you. An advisor will call you during working hours.';
          if (success) success.hidden = true;
          modal.addEventListener('hidden.bs.modal', () => successPopup(message), { once: true });
          bootstrap.Modal.getOrCreateInstance(modal).hide();
        } else if (success) {
          success.hidden = false;
        }
        form.reset();
        fields.forEach(el => { el.classList.remove('is-invalid'); el.removeAttribute('aria-invalid'); });
      });
    });
  }

  // Cookie notice: remember the choice
  function cookieNotice() {
    const box = $('#cookieNotice');
    if (!box || store.get('ibw-cookie')) return;
    box.hidden = false;
    document.body.classList.add('has-cookie');
    $$('[data-cookie]', box).forEach(b => b.addEventListener('click', () => {
      store.set('ibw-cookie', b.dataset.cookie);
      box.hidden = true;
      document.body.classList.remove('has-cookie');
    }));
  }

  // Back to top button
  function backToTop() {
    const btn = $('#backToTop');
    if (!btn) return;
    const update = () => btn.classList.toggle('is-visible', window.scrollY > 600);
    update();
    window.addEventListener('scroll', update, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  }

  // Current year in the footer
  function currentYear() {
    $$('[data-year]').forEach(el => { el.textContent = String(new Date().getFullYear()); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    stickyHeader();
    desktopMenu();
    mobileMenu();
    tabs();
    chooseOne();
    filters();
    tocHighlight();
    readingProgress();
    forms();
    cookieNotice();
    backToTop();
    currentYear();
    startAOS();
    startGSAP();
  });
})();
