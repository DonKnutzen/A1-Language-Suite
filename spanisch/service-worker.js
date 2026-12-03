const CACHE="spanisch-a1-es-finale-games-288";
const PREFIX="spanisch-a1-";
const ASSETS=["../shared/audio-dock.js?v=audio-dock-286","../shared/vocab-play-all.js?v=vocab-all-1","../shared/vocab-play-all.css?v=vocab-all-1","./hard-mode.css?v=es-finale-280","../shared/hard-mode-achievement.css?v=es-finale-280","./hard-mode-games.css?v=es-finale-280","../shared/quiz-show.css?v=es-finale-280","./finale.css?v=es-finale-280","./hard-mode-content.js?v=es-finale-280","./hard-mode.js?v=es-finale-games-288","../shared/game-hard-mode.js?v=es-finale-games-288","./game-strings.js?v=es-finale-games-288","../francais/lesson-challenge.css?v=es-finale-games-288","../shared/game-hard-mode.css?v=es-finale-games-288","../shared/answer-explain.css?v=es-finale-games-288","./es-quiz-show.js?v=es-finale-280","./es-arcade-engine.js?v=es-finale-280","./es-arcade.js?v=es-finale-280","../shared/answer-feedback.js?v=answer-autoplay-179","../shared/streak.js","./lesson-content.js?v=es-finale-280","../shared/lesson-guide.js?v=es-finale-280","./","./index.html","./styles.css?v=es-finale-280","./app.js?v=es-finale-280","./deepening-content.js?v=es-finale-280","./check-content.js?v=es-finale-280","./lesson-practice.js?v=es-finale-280","./manifest.json","../shared/config.js","../shared/profile.js?v=last-course-278","../shared/learning.js","../shared/voice-selection.js?v=android-audio-262","../shared/lesson-flow.js?v=es-finale-games-288","../shared/pronunciation.js?v=es-finale-280","../shared/lesson-ui.css?v=dialog-45","../shared/lesson-topic-info.js?v=es-finale-280","../shared/grammar-ui.js?v=dialog-45","../shared/exercise-engine.js?v=es-finale-280","./data.js?v=es-finale-280"];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(event.request, {cache:'no-store'});
      if (response.ok) {
        event.waitUntil(cache.put(event.request, response.clone()).catch(() => {}));
        return response;
      }
      return await cache.match(event.request) || response;
    } catch {
      return await cache.match(event.request) || Response.error();
    }
  })());
});

