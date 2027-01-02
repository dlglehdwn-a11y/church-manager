const CACHE='church-manager-v178';
try{
 importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
 importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
 firebase.initializeApp({apiKey:"AIzaSyCC6fBPU1WdT8QRbF0KrZ5W8bfRob1Ayzc",authDomain:"church-manager-56f17.firebaseapp.com",databaseURL:"https://church-manager-56f17-default-rtdb.firebaseio.com",projectId:"church-manager-56f17",storageBucket:"church-manager-56f17.firebasestorage.app",messagingSenderId:"285882206638",appId:"1:285882206638:web:44a41870a73886b63ba03f"});
 const messaging=firebase.messaging();
 messaging.onBackgroundMessage(async payload=>{
  const n=(payload&&payload.notification)||{};const d=(payload&&payload.data)||{};
  const _cat=d.cat||d.category||({notices:'notice',board:'board',members:'member',meetingNotes:'meeting',prayers:'prayer',prayersPrivate:'prayer',visits:'visit',offerings:'finance',expenses:'finance',talentLedger:'talent',attendance:'attendance',comment:'comment'})[d.kind]||'';
  if(_cat){try{const c=await caches.open('cm-notify-cats');const r=await c.match('cats');if(r){const cats=JSON.parse(await r.text());if(Array.isArray(cats)&&!cats.includes(_cat))return}}catch(e){}}
  // 아이폰 홈 화면 앱 숫자 배지: 안 본 알림 수를 세어 아이콘에 단다.
  const bump=(async()=>{try{const c=await caches.open('cm-badge-count');const r=await c.match('count');const cur=r?parseInt(await r.text())||0:0;const next=cur+1;await c.put('count',new Response(String(next)));if(self.navigator&&self.navigator.setAppBadge)await self.navigator.setAppBadge(next)}catch(e){}})();
  return Promise.all([bump,self.registration.showNotification(n.title||d.title||'교회 관리 앱',{body:n.body||d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./'}})]);
 });
}catch(e){console.error('messaging sw failed',e)}
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 try{caches.open('cm-badge-count').then(c=>c.put('count',new Response('0')));if(self.navigator&&self.navigator.clearAppBadge)self.navigator.clearAppBadge()}catch(err){}
 const url=(e.notification.data&&e.notification.data.url)||'./';
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  for(const c of list){if('focus' in c)return c.focus()}
  return clients.openWindow(url);
 }));
});
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k!=='cm-badge-count'&&k!=='cm-notify-cats').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin!==location.origin)return;
 const isHtml=e.request.mode==='navigate'||url.pathname.endsWith('.html')||url.pathname.endsWith('/');
 e.respondWith(fetch(e.request,isHtml?{cache:'no-store'}:undefined).then(res=>{
  const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;
 }).catch(()=>caches.match(e.request)));
});
