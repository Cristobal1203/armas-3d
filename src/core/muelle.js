// Movimiento del muelle de un cargador: masa sobre resorte amortiguado, con una onda que recorre las espiras.
const RIGIDEZ = 2600, ROCE = 34, ONDA = 95;
export class Muelle {
  constructor() { this.x = this.v = this.onda = this.fase = 0; }
  get quieto() { return !this.x && !this.v && !this.onda; }
  /** Al salir un cartucho, la columna queda `d` más abajo y el muelle la empuja. */
  empujar(d) { this.x -= d; this.onda = Math.min(1, this.onda + 0.55); }
  /** Golpe seco (al encajar o caer): sacude sin cambiar la posición de reposo. */
  sacudir(v) { this.v -= v; this.onda = Math.min(1, this.onda + 0.4); }
  paso(dt) {
    if (this.quieto) return false; const n = Math.max(1, Math.ceil(dt / 0.002)), h = Math.min(dt, 0.1) / n;
    for (let i = 0; i < n; i++) { this.v += (-RIGIDEZ * this.x - ROCE * this.v) * h; this.x += this.v * h; if (this.x > 0.05) { this.x = 0.05; this.v *= -0.35; } } // arriba lo frenan los labios
    this.fase += dt * ONDA; this.onda *= Math.exp(-dt * 7); if (Math.abs(this.x) < 2e-3 && Math.abs(this.v) < 0.05 && this.onda < 0.02) this.x = this.v = this.onda = 0; return true;
  }
  /** Desplazamiento de una espira a una altura relativa `u` (0 base, 1 elevador): más juntas abajo y con la onda encima. */
  espira(u) { return u + 0.045 * Math.sin(Math.PI * u) * Math.cos(Math.PI * u) + this.onda * 0.035 * Math.sin(Math.PI * u) * Math.sin(3 * Math.PI * u - this.fase); }
}
