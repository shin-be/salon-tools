// GA4 funnel events. Sends event names and page path only; never input values.
function trackEvent(name){
  try{ if(typeof gtag==='function'){ gtag('event', name, {page_path: location.pathname}); } }catch(e){}
}
document.addEventListener('click', function(e){
  var a = e.target.closest ? e.target.closest('a') : null;
  if(!a || !a.href) return;
  if(a.href.indexOf('mailto:') === 0) trackEvent('cta_mail_click');
  else if(a.href.indexOf('instagram.com') !== -1) trackEvent('cta_instagram_click');
  else if(a.href.indexOf('/checklist/') !== -1) trackEvent('cta_checklist_click');
});
