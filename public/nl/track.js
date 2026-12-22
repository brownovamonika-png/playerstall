/* PlayerStall: count the actions that matter in Google Analytics. Never sends names, emails or addresses. (22 Dec 2026) */
(function(){
var ev=function(n,p){p=p||{};p.page_path=location.pathname;p.transport_type='beacon';if(window.gtag)window.gtag('event',n,p);else(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:n},p))};
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^="mailto:"]');if(a)ev('email_click')},true);
document.addEventListener('submit',function(e){var f=e.target;if(!f||f.tagName!=='FORM'||e.defaultPrevented)return;if(/formspree\.io/.test(f.getAttribute('action')||''))ev('quote_form_sent')});
var of=window.fetch;if(!of)return;
window.fetch=function(u,o){var p=of.apply(this,arguments);try{var url=String(u&&u.url||u);var post=o&&String(o.method||'').toUpperCase()==='POST';if(post&&/formspree\.io/.test(url)&&!/design-your-locker/.test(location.pathname)){p.then(function(r){if(r&&r.ok)ev('quote_form_sent')},function(){})}if(post&&/\/api\/website-lead/.test(url)){var g=function(k){try{return o.body&&o.body.get?o.body.get(k):null}catch(_){return null}},kind=g('_form'),name='quote_form_sent';if(kind==='planner'){name='design_sent';try{if(JSON.parse(g('_design')).design.stock)name='in_stock_order_sent'}catch(_){}}p.then(function(r){if(r&&r.ok)ev(name)},function(){})}}catch(_){}return p};
})();
