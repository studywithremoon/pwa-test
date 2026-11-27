(function(){
"use strict";
var KEY='sd-sum-v';
function lastV(){try{return parseInt(localStorage.getItem(KEY)||'0',10)||0}catch(e){return 0}}
function setV(v){try{localStorage.setItem(KEY,String(v))}catch(e){}}
function toast(t){var d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;bottom:130px;left:50%;transform:translateX(-50%);background:#132a4a;color:#fde68a;border:1px solid #fbbf24;border-radius:12px;padding:10px 16px;z-index:99999;font-size:14px;max-width:86vw;text-align:center';document.body.appendChild(d);setTimeout(function(){d.remove()},3200)}
function check(askFirst){
  fetch('summaries.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
    var v=parseInt(j.v,10)||0, seen=lastV();
    if(seen===0){setV(v);return}
    if(v>seen){
      setV(v);
      if(window.Notification&&Notification.permission==='granted'){
        try{new Notification('مذاكرة',{body:'نزل ملخصات جديدة على الموقع 🔔',icon:'icon-192.png',dir:'rtl',lang:'ar'})}catch(e){}
      } else { toast('نزل ملخصات جديدة على الموقع'); }
    }
  }).catch(function(){});
}
function enable(){
  if(!('Notification' in window)){toast('المتصفح ده مش بيدعم إشعارات');return}
  Notification.requestPermission().then(function(p){
    if(p==='granted'){
      toast('تمام، الإشعارات شغالة 🔔 هيوصلك تنبيه لما تنزل ملخصات جديدة');
      if(navigator.serviceWorker){
        navigator.serviceWorker.ready.then(function(reg){
          if('periodicSync' in reg){reg.periodicSync.register('sum-check',{minInterval:12*60*60*1000}).catch(function(){})}
        }).catch(function(){});
      }
      check();
    } else { toast('الإشعارات متقفولة — فعّلها من إعدادات المتصفح لو حبيت'); }
  });
}
function boot(){
  if(document.querySelector('.notif-bell'))return;
  var b=document.createElement('button');
  b.type='button';b.className='notif-bell';b.textContent='🔔 إشعارات الملخصات';
  b.style.cssText='position:fixed;bottom:74px;left:14px;z-index:9998;background:#0b2a4a;color:#fde68a;border:1.5px solid #fbbf24;border-radius:999px;padding:9px 15px;font-size:13px;font-family:inherit;box-shadow:0 4px 14px rgba(0,0,0,.45)';
  b.onclick=enable;
  document.body.appendChild(b);
  if(window.Notification&&Notification.permission==='granted'){check()}
  if('serviceWorker' in navigator){navigator.serviceWorker.ready.then(function(reg){if('periodicSync' in reg){reg.periodicSync.register('sum-check',{minInterval:12*60*60*1000}).catch(function(){})}}).catch(function(){})}
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',boot)}else{boot()}
})();
