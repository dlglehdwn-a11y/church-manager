const CACHE='church-manager-v4';
try{
 importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
 importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
 firebase.initializeApp({apiKey:"AIzaSyCC6fBPU1WdT8QRbF0KrZ5W8bfRob1Ayzc",authDomain:"church-manager-56f17.firebaseapp.com",databaseURL:"https://church-manager-56f17-default-rtdb.firebaseio.com",projectId:"church-manager-56f17",storageBucket:"church-manager-56f17.firebasestorage.app",messagingSenderId:"285882206638",appId:"1:285882206638:web:44a41870a73886b63ba03f"});
 const messaging=firebase.messaging();
 messaging.onBackgroundMessage(payload=>{
  const n=(payload&&payload.notification)||{};const d=(payload&&payload.data)||{};
  self.registration.showNotification(n.title||d.title||'교회 관리 앱',{body:n.body||d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./'}});
 });
}catch(e){console.error('messaging sw failed',e)}
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const url=(e.notification.data&&e.notification.data.url)||'./';
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  for(const c of list){if('focus' in c)return c.focus()}
  return clients.openWindow(url);
 }));
});
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(res=>{
  const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;
 }).catch(()=>caches.match(e.request)));
});
