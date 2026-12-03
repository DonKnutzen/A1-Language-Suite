/* Retired: English B1 with French explanations moved to ../englisch/?expl=fr.
   Installed copies of the old worker update to this one, drop their offline
   cache and unregister, so the redirect page is always loaded from the network. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith('anglais-b1-')).map(k=>caches.delete(k)));
  await self.registration.unregister();
  for(const client of await self.clients.matchAll({type:'window'}))client.navigate(client.url).catch(()=>{});
})()));
