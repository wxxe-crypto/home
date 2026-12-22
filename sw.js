/* WXXE service worker: shows push notifications for buy offers.
   Payload sent by the server: {"nick":"AlexTrade","amount":0.01,"asset":"BTC"} */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(x){}
  const body=d.nick&&d.amount&&d.asset?`${d.nick} offered you to buy ${d.amount} ${d.asset}.`:(d.body||'New offer');
  e.waitUntil(self.registration.showNotification(d.title||'WXXE · P2P',{body,icon:'icon-192.png',badge:'icon-192.png',tag:'offer',renotify:true,data:{asset:d.asset||''}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const a=(e.notification.data||{}).asset||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    const c=cs[0];
    if(c){c.postMessage({open:a});return c.focus()}
    return self.clients.openWindow('./?o='+encodeURIComponent(a)+'#p2p');
  }));
});
