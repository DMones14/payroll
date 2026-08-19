/* Backs app.js's Store/window.storage contract with the PHP + MySQL API in /api.
   If the API is unreachable (e.g. opening the HTML file directly, no PHP server running),
   Store's own try/catch falls back to in-memory demo mode automatically. */
window.storage = {
  async get(key) {
    if (key === 'payrollx-db') {
      const res = await fetch('api/state_get.php');
      if (!res.ok) throw new Error('state_get failed');
      return res.json(); // {value: "<json string>"} or {value: null}
    }
    const res = await fetch('api/kv.php?key=' + encodeURIComponent(key));
    if (!res.ok) throw new Error('kv get failed');
    return res.json();
  },
  async set(key, value) {
    if (key === 'payrollx-db') {
      const res = await fetch('api/state_save.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: value,
      });
      if (!res.ok) throw new Error('state_save failed');
      return true;
    }
    const res = await fetch('api/kv.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, value }),
    });
    if (!res.ok) throw new Error('kv set failed');
    return true;
  },
};
