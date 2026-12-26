window.NahaStore = (() => {
  const memory = new Map();
  let storage;
  for (const key of ["localStorage", "sessionStorage"]) {
    try {
      const s = window[key];
      const token = "naha:check:" + Date.now();
      s.setItem(token, "1");
      s.removeItem(token);
      storage = s;
      break;
    } catch {}
  }
  return {
    get temporary() {
      return !storage;
    },
    getItem(k) {
      if (memory.has(k)) return memory.get(k);
      try {
        return storage?.getItem(k);
      } catch {
        return null;
      }
    },
    setItem(k, v) {
      try {
        if (storage) {
          storage.setItem(k, v);
          return;
        }
      } catch {
        storage = null;
      }
      memory.set(k, v);
    },
  };
})();
if (NahaStore.getItem("naha-mode") === "dark") document.body.classList.add("dark");
