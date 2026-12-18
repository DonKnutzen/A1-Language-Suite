const CACHE="francais-a1-cloud-navigation-v261-android-audio-262-vertiefung-264-checks-266-klar-269-radio-270-radio-271-ordnung-272-why-273-strings-274-leaderboard-275-limits-277-letter-names-278-shortcuts-280-audio-dock-286-recap-1-recap-2-ui-lang-en-1-lesson-recap-1-chime-1";
const PREFIX="francais-a1-";
const ASSETS=["../shared/recap-sheet.js?v=lesson-recap-1","../shared/recap-sheet.css?v=lesson-recap-1","./recap-content.js?v=recap-1","../shared/guide-follow.js?v=guide-words-259","../shared/radio-recordings.js?v=radio-258","../shared/radio-audio.js?v=radio-258","../shared/guide-language.js?v=vertiefung-264","../shared/audio-dock.js?v=audio-dock-286","../shared/lesson-audio-guide.js?v=audio-dock-286","./guided-audio.js?v=guide-words-259","../shared/lesson-audio-guide.css?v=audio-dock-286","../shared/game-strings-notes.js?v=strings-274","../shared/game-hard-mode.js?v=chime-1","../shared/game-hard-mode.css?v=arcade-colors-1","../shared/answer-explain.js?v=why-273","../shared/answer-explain.css?v=explain-218","../shared/explain-fr.js?v=explain-219","../shared/quiz-show.js?v=quiz-classes-221","../shared/quiz-show.css?v=entry-213","./hard-mode-arcade.js?v=arcade-232","./hard-mode-pilot.js?v=limits-275","./hard-mode-games.css?v=arcade-232","./lesson-challenge.js?v=chime-1","./lesson-challenge.css?v=compact-hardmode-191","../shared/answer-feedback.js?v=answer-autoplay-179","../shared/lesson-vocabulary-plan.js?v=ordnung-272","../shared/lesson-lexicon.js?v=didactic-161","../shared/lesson-foundations.js?v=ordnung-272","../shared/dialogue-voices.js?v=dialogue-166","./answer-audio.js?v=answer-audio-143","../shared/hard-mode-achievement.css?v=flaggen-244","../shared/review-audio.js?v=review-audio-141","../shared/review-audio.css?v=review-audio-141","../shared/daily-review.js?v=daily-165","../shared/daily-review.css?v=daily-165","../shared/writing-exam.js?v=writing-exam-1","../shared/writing-exam.css?v=writing-exam-1","../shared/vocabulary-content.js?v=vocab-decks-150","../shared/vocabulary-trainer.js?v=klar-269","../shared/vocabulary-trainer.css?v=vocabulary-pairs-160","./review-practice.js?v=noten-241","./review-practice.css?v=mistake-history-155","./grammar-practice.js?v=klar-269","./listening-audio.js?v=reports-144","./listening-player.js?v=audio-128","./hard-mode.css?v=buttons-132","./hard-mode-content.js?v=radio-270","./hard-mode.js?v=chime-1","../shared/learning-oak.js?v=oak-compact-115","../shared/learning-oak.css?v=oak-compact-115","../shared/course-home.css?v=home-112","./comprehension-content.js?v=klar-269","../shared/comprehension.js?v=inviting-checks-116","../shared/comprehension.css?v=inviting-checks-116","./intro-listening.js?v=intro-choice-104","../shared/text-size.js?v=text-size-103","../shared/exercise-review.js?v=answer-autoplay-179","./deepening-content.js?v=ordnung-272","./deepening.js?v=ordnung-272","../shared/bug-reports.js?v=reports-239","./en.js?v=ordnung-272","./i18n.js?v=dialogue-106","../shared/streak.js?v=streak-visible-111","./","./index.html","./styles.css?v=ordnung-272","./app.js?v=lesson-recap-1","./manifest.json","../shared/config.js","../shared/profile.js?v=ui-lang-en-279","../shared/learning.js","../shared/practice-progress.js?v=48","../shared/voice-selection.js?v=android-audio-262","./course-reset.js?v=lessonsteps-61","../shared/lesson-shortcuts.js?v=shortcuts-280","./lesson-flow.js?v=lesson-recap-1","../shared/pronunciation.js?v=letter-names-276","../shared/lesson-ui.css?v=shortcuts-280","../shared/lesson-topic-info.js","../shared/grammar-ui.js?v=course-context-175","../shared/exercise-engine.js?v=chime-1","../shared/answer-chime.js?v=chime-1","./data.js?v=ordnung-272","./mastery-specs.js?v=klar-269","./mastery.js?v=chime-1","./lesson1-practice.js?v=quality-222"];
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

