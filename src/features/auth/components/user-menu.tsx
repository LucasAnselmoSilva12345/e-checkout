'use client';

import { LogOut, User as UserIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import type { User } from '../model/types';

type UserMenuProps = {
  user: User | null;
  logoutUser: () => void;
};

/**
 * Sem HoverCard: ele só abre por hover/foco e é inacessível em telas de
 * toque. Nome e botão "Sair" ficam sempre visíveis e operáveis por teclado.
 */
export function UserMenu({ user, logoutUser }: UserMenuProps) {
  if (!user) {
    return (
      <Button asChild variant="ghost" size="sm" className="gap-2">
        <Link href="/login">
          <UserIcon aria-hidden />
          <span className="hidden sm:inline">Entrar</span>
          <span className="sr-only sm:hidden">Entrar na conta</span>
        </Link>
      </Button>
    );
  }

  const displayName = user.name ?? user.email;

  return (
    <div className="flex items-center gap-1">
      <span className="hidden max-w-32 items-center gap-2 truncate px-2 text-sm font-medium sm:flex">
        <UserIcon aria-hidden className="size-4 shrink-0" />
        <span className="truncate">Olá, {displayName}</span>
      </span>
      <Button
        variant="ghost"
        size="sm"
        className="gap-2"
        onClick={logoutUser}
        aria-label={`Sair da conta de ${displayName}`}
      >
        <LogOut aria-hidden />
        <span className="hidden sm:inline">Sair</span>
      </Button>
    </div>
  );
}
