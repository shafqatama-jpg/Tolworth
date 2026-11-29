/* Tolworth Driving School: cookie consent + Google Analytics 4 (Consent Mode v2).
   To switch tracking ON, put your GA4 Measurement ID between the quotes below, e.g. 'G-ABC123XYZ'.
   While it is empty, no banner shows and nothing is tracked. */
(function(){var GA_ID='';
var d=document,K='xConsent';
window.xTrack=function(n,p){if(window.gtag)gtag('event',n,p||{})};
if(!GA_ID)return;
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
var loaded=false;function load(){if(loaded)return;loaded=true;var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;d.head.appendChild(s);gtag('js',new Date());gtag('config',GA_ID,{anonymize_ip:true})}
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function set(v){try{localStorage.setItem(K,v)}catch(e){}}
function grant(){gtag('consent','update',{analytics_storage:'granted'});load()}
function banner(){var b=d.getElementById('x-cookie');if(b){b.hidden=false;return}
b=d.createElement('div');b.id='x-cookie';b.className='x-cookie';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookie choices');
b.innerHTML='<p><b>Can we use analytics cookies?</b> They help us see which pages are useful. We don&rsquo;t use advertising cookies. <a href="/cookies/">Cookie policy</a></p><div><button type="button" data-c="no" class="x-btn x-btn-light">Reject</button><button type="button" data-c="yes" class="x-btn x-btn-light">Accept</button></div>';
d.body.appendChild(b);b.addEventListener('click',function(e){var c=e.target.getAttribute('data-c');if(!c)return;set(c);b.hidden=true;if(c==='yes')grant()})}
var c=get();if(c==='yes')grant();else if(c!=='no')d.readyState==='loading'?d.addEventListener('DOMContentLoaded',banner):banner();
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(a){var h=a.getAttribute('href')||'';
if(h.indexOf('tel:')===0)xTrack('click_call',{link_url:h});else if(h.indexOf('wa.me')>-1)xTrack('click_whatsapp',{link_url:h});
if(a.hasAttribute('data-cookie-settings')){e.preventDefault();banner()}}});
d.addEventListener('DOMContentLoaded',function(){var p=location.pathname;if(p.indexOf('/book/')===0)xTrack('view_booking_page');else if(p.indexOf('/prices/')===0)xTrack('view_prices_page');
var f=d.querySelector('.x-ft-bot');if(f&&!d.querySelector('[data-cookie-settings]')){var a=d.createElement('a');a.href='#';a.setAttribute('data-cookie-settings','');a.textContent='Cookie settings';a.style.marginLeft='12px';f.appendChild(a)}});
})();
