(() => {
  const { id, origin, page } = document.currentScript.dataset;
  if (!/^G-[A-Z0-9]+$/.test(id) || location.protocol !== 'https:' || location.origin !== origin) return;

  const notice = document.getElementById('analytics-consent');
  const settings = document.querySelector('.analytics-settings');
  const preference = 'kh.analytics.v1';
  const disabled = 'ga-disable-' + id;
  let loaded = false;
  let enabled = false;

  function savedChoice() {
    try { return localStorage.getItem(preference); } catch (_) { return null; }
  }

  function gtag() {
    window.dataLayer.push(arguments);
  }

  function start() {
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
    gtag('config', id, {
      // Use the published path, never a visitor's query string or a mistyped 404 URL.
      page_location: origin + page,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
      cookie_prefix: 'khsite',
      cookie_domain: 'none'
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    loaded = true;
  }

  function showNotice(show) {
    notice.hidden = !show;
    settings.setAttribute('aria-expanded', String(show));
  }

  function applyChoice(choice) {
    showNotice(choice !== 'granted' && choice !== 'denied');
    for (const button of notice.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.value === choice));
    }
    const allow = choice === 'granted';
    if (allow === enabled) return;
    enabled = allow;
    if (!loaded && enabled) {
      start();
      return;
    }
    window[disabled] = !enabled;
    gtag('consent', 'update', { analytics_storage: enabled ? 'granted' : 'denied' });
    if (!enabled) {
      for (const pair of document.cookie.split('; ')) {
        const name = pair.split('=')[0];
        if (name.startsWith('khsite_')) document.cookie = name + '=; Max-Age=0; Path=/; Secure';
      }
    }
  }

  settings.hidden = false;
  settings.addEventListener('click', () => {
    showNotice(notice.hidden);
    if (!notice.hidden) notice.querySelector('button').focus({ preventScroll: true });
  });
  notice.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    try { localStorage.setItem(preference, button.value); } catch (_) {}
    applyChoice(button.value);
    settings.focus({ preventScroll: true });
  });
  window.addEventListener('storage', event => {
    if (event.key === preference || event.key === null) applyChoice(savedChoice());
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) applyChoice(savedChoice());
  });
  applyChoice(savedChoice());

  function recordClick(event) {
    if (!enabled || event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return;
    const link = event.target.closest('a[href]');
    if (!link || !/^https?:$/.test(link.protocol)) return;
    const publication = link.closest('[data-publication]');
    const name = publication ? 'publication_click' : link.dataset.event;
    if (!name) return;
    const details = { link_url: link.origin + link.pathname };
    if (publication) {
      details.publication_id = publication.dataset.publication;
      details.resource_type = link.dataset.resource || 'overview';
    }
    gtag('event', name, details);
  }
  document.addEventListener('click', recordClick);
  document.addEventListener('auxclick', recordClick);
})();
