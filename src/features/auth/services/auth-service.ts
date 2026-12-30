import { storage } from '@/shared/infrastructure/storage';
import type { User } from '../model/types';

const STORAGE_KEY = 'mock_user';

/**
 * Serviço de autenticação (mock, persistido no navegador).
 * Ponto único de substituição por uma API real.
 */
export const authService = {
  login(email: string, _password: string): User {
    const user: User = { id: '1', email, name: 'John Doe' };
    storage.set(STORAGE_KEY, user);
    return user;
  },

  signup(email: string, _password: string, name?: string): User {
    const user: User = { id: crypto.randomUUID(), email, name };
    storage.set(STORAGE_KEY, user);
    return user;
  },

  getCurrentUser(): User | null {
    // O localStorage é editável pelo usuário: descarta formatos inesperados.
    const stored = storage.get<Partial<User>>(STORAGE_KEY);
    if (
      !stored ||
      typeof stored.id !== 'string' ||
      typeof stored.email !== 'string' ||
      (stored.name !== undefined && typeof stored.name !== 'string')
    ) {
      storage.remove(STORAGE_KEY);
      return null;
    }
    return { id: stored.id, email: stored.email, name: stored.name };
  },

  logout(): void {
    storage.remove(STORAGE_KEY);
  },
};
