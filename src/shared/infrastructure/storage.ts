/**
 * Adaptador de persistência no navegador (localStorage).
 *
 * Fronteira de infraestrutura: as features só falam com este módulo, nunca
 * com `localStorage` diretamente. Para migrar para cookies, sessão ou uma API,
 * basta trocar a implementação aqui.
 */

function getStorage(): Storage | null {
  return typeof window === 'undefined' ? null : window.localStorage;
}

export const storage = {
  get<T>(key: string): T | null {
    const raw = getStorage()?.getItem(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      getStorage()?.removeItem(key);
      return null;
    }
  },

  set<T>(key: string, value: T): void {
    getStorage()?.setItem(key, JSON.stringify(value));
  },

  remove(key: string): void {
    getStorage()?.removeItem(key);
  },
};
