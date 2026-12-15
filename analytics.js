// Google Analytics 4 for specsbook.com.
// Off until GA_ID holds the real measurement ID from Google Analytics
// (Admin > Data streams > Web > Measurement ID, looks like G-ABC123XYZ9).
(function () {
  var GA_ID = 'G-XXXXXXXXXX';
  if (!/^G-[A-Z0-9]{6,12}$/.test(GA_ID) || GA_ID.indexOf('XXXX') !== -1) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  // Page views and Google's built-in enhanced measurement only.
  // Advertising features are off: no Google signals, no ad personalization.
  gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
  document.head.appendChild(s);

  // Count taps on App Store links once the badge becomes a real link.
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href*="apps.apple.com"]') : null;
    if (link) gtag('event', 'app_store_click', { link_url: link.href, page_location: location.href });
  });
})();
