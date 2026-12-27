// First start only: settings for a dedicated graphics card. Everything can be changed
// in the game's Settings afterwards.
const KEY = 'horizon-run-save-v2';
if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, JSON.stringify({ version: 2, settings: { gfxRev: 2, gpu: 'dedicated', quality: 'auto', pacing: false } }));
