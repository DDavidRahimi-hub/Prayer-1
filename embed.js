/* Prayer Times widget for any website.
   <div class="prayer-times-widget" data-city="Stockholm" data-lang="sv"></div>
   <script src="https://YOUR-DOMAIN/embed.js" async></script>
   Attributes: data-city (a city in the app) or data-lat + data-lng + data-tz + data-name,
   data-lang (en ar fa zh hi sv), data-sect (sunni|shia), data-method (MWL, Makkah, Egypt, Karachi, ISNA, Turkey, Dubai, Kuwait, Qatar, Singapore, Tehran, Jafari),
   data-asr (hanafi), data-h12 (1), data-sky (0 hides the sky), data-night (1 shows midnight and tahajjud), data-fast (1 shows suhoor and iftar) */
(function(){
  var me=document.currentScript,base=me&&me.src?me.src.replace(/[^\/]*$/,''):'',frames={},n=0;
  var KEYS=['city','lat','lng','tz','name','lang','sect','method','asr','h12','sky','night','fast'];
  function mount(el){
    if(el.getAttribute('data-pt-mounted'))return;el.setAttribute('data-pt-mounted','1');
    var id='pt'+(++n),q=['embed=1','id='+id];
    KEYS.forEach(function(k){var v=el.getAttribute('data-'+k);if(v!=null&&v!=='')q.push(k+'='+encodeURIComponent(v))});
    var f=document.createElement('iframe');
    f.src=base+'index.html?'+q.join('&');f.title=el.getAttribute('data-title')||'Prayer times';f.loading='lazy';
    f.setAttribute('scrolling','no');f.style.cssText='display:block;width:100%;height:560px;border:0;background:transparent';
    el.appendChild(f);frames[id]=f}
  window.addEventListener('message',function(e){var d=e.data;if(!d||d.type!=='prayer-times-height')return;var f=frames[d.id];
    if(f&&e.source===f.contentWindow)f.style.height=Math.max(120,Math.min(4000,d.h|0))+'px'});
  function run(){var els=document.querySelectorAll('.prayer-times-widget');for(var i=0;i<els.length;i++)mount(els[i])}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
