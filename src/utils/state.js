const TTL = 5 * 60 * 1000;

class Cache {
  #m = new Map();
  set(k, v) {
    this.#m.set(k, { v, t: Date.now() });
  }
  get(k) {
    const it = this.#m.get(k);
    if (!it) return null;
    if (Date.now() - it.t > TTL) {
      this.#m.delete(k);
      return null;
    }
    return it.v;
  }
  clear() {
    this.#m.clear();
  }
}
export const state = new Cache();
