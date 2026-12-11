/* EKOS Coatings – consenso cookie + Google Tag Manager (caricato solo dopo il consenso) */
(function(){
var GTM='GTM-KP7XB6KV',KEY='ekos_cookie_consent_v1';
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
var loaded=false;
function load(){
  if(loaded)return;loaded=true;
  gtag('consent','update',{analytics_storage:'granted'});
  dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM;
  document.head.appendChild(s);
}
function css(){
  if(document.getElementById('ekck-css'))return;
  var st=document.createElement('style');st.id='ekck-css';
  st.textContent='#ekck{position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;max-width:560px;background:#fff;color:#2a2d2c;border:1px solid #d8d6d0;box-shadow:0 10px 40px rgba(0,0,0,.18);padding:22px 24px;font:13px/1.6 Montserrat,Arial,sans-serif}'+
  '#ekck b{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;margin-bottom:8px}'+
  '#ekck p{margin:0 0 14px}#ekck a{color:inherit;text-decoration:underline}'+
  '#ekck .r{display:flex;gap:10px;flex-wrap:wrap}'+
  '#ekck button{flex:1 1 140px;cursor:pointer;font:600 11px Montserrat,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:13px 16px;border:1px solid #2a2d2c;background:#2a2d2c;color:#fff}'+
  '#ekck button.n{background:#fff;color:#2a2d2c}'+
  '@media(min-width:700px){#ekck{left:24px;right:auto}}';
  document.head.appendChild(st);
}
function close(){var e=document.getElementById('ekck');if(e)e.remove()}
function show(){
  css();close();
  var d=document.createElement('div');d.id='ekck';d.setAttribute('role','dialog');d.setAttribute('aria-label','Preferenze cookie');
  d.innerHTML='<b>Cookie e statistiche</b><p>Usiamo strumenti di statistica (Google Analytics tramite Google Tag Manager) solo con il tuo consenso, per capire come viene usato il sito e migliorarlo. Puoi rifiutare senza conseguenze. <a href="https://shop.ekoscoatings.it/#/info/privacy" target="_blank" rel="noopener">Informativa privacy</a></p><div class="r"><button type="button" class="n" data-v="no">Rifiuta</button><button type="button" data-v="yes">Accetta</button></div>';
  d.addEventListener('click',function(ev){var v=ev.target&&ev.target.getAttribute&&ev.target.getAttribute('data-v');if(!v)return;set(v);close();if(v==='yes')load();else if(loaded)gtag('consent','update',{analytics_storage:'denied'})});
  document.body.appendChild(d);
}
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('[data-cookie-prefs]');if(a){ev.preventDefault();show()}});
function init(){var c=get();if(c==='yes')load();else if(c!=='no')show()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
