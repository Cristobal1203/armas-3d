// Guarda en el navegador sin interrumpir nada si el almacenamiento está lleno o bloqueado.
export const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento: el ajuste dura hasta cerrar la página */ } };
