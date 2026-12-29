'use client';

import { LogOut, User as UserIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/shared/ui/hover-card';
import type { User } from '../model/types';

type UserMenuProps = {
  user: User | null;
  logoutUser: () => void;
};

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
    <HoverCard openDelay={100}>
      <HoverCardTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2">
          <UserIcon aria-hidden />
          <span className="hidden max-w-32 truncate sm:inline">
            Olá, {displayName}
          </span>
          <span className="sr-only sm:hidden">Minha conta</span>
        </Button>
      </HoverCardTrigger>
      <HoverCardContent align="end" className="w-64">
        <div className="grid gap-3 text-sm">
          <div className="grid">
            <p className="font-semibold">{displayName}</p>
            <p className="truncate text-muted-foreground">{user.email}</p>
          </div>
          <Button variant="outline" size="sm" onClick={logoutUser}>
            <LogOut aria-hidden /> Sair
          </Button>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
