// Registers the offline copy and, on the home page, says when it is ready.
(function () {
  const note = document.getElementById('offline');
  const say = t => { if (note) note.textContent = t; };
  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  navigator.serviceWorker.ready.then(() => say('Ready to play offline. Add ImmaniVerse to your home screen to open it like an app.'));
  if (!navigator.serviceWorker.controller) say('Saving every game so they work offline…');
})();
