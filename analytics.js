/* 網站流量分析（Google Analytics 4）。只用來看回訪、來源與下載，不投放廣告。
   歐洲經濟區、英國與瑞士的訪客預設不使用分析 Cookie。說明見 privacy.html。 */
(function () {
  'use strict';
  var ID = 'G-463JLDVWNL';
  if (!/^G-[A-Z0-9]+$/.test(ID) || location.hostname !== 'hsebeacon.com') return;
  try { if (localStorage.getItem('hb-no-analytics') === '1') return; } catch (e) {}
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  var off = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  gtag('consent', 'default', Object.assign({ analytics_storage: 'granted' }, off));
  gtag('consent', 'default', Object.assign({ analytics_storage: 'denied', region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'] }, off));
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
})();
