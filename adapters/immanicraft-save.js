// Added to ImmaniCraft by the ImmaniVerse build (ImmaniCraft's own code is not changed).
// ImmaniCraft already builds and loads full save files for its Save and Load buttons;
// this keeps the same save in the browser so ImmaniVerse's Save button can use it.
(function () {
  const KEY = 'immanicraft-save';
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && applySavePayload(saved)) pauseGame('Loaded your saved world. Press Resume to keep playing.');
  } catch {}
  window.__immaniSave = function () {
    try { const save = buildSavePayload(); delete save.savedAt; localStorage.setItem(KEY, JSON.stringify(save)); } catch {}
  };
})();
