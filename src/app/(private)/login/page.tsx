'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useAuth } from '@/features/auth';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { FormField, fieldA11y } from '@/shared/ui/form-field';
import { Input } from '@/shared/ui/input';

const PASSWORD_HINT = '8 a 16 caracteres, com maiúscula, número e ! ? ou #';

const loginSchema = z.object({
  email: z.email('Informe um e-mail válido'),
  password: z
    .string()
    .min(8, 'A senha deve ter no mínimo 8 caracteres')
    .max(16, 'A senha deve ter no máximo 16 caracteres')
    .regex(/[A-Z]/, 'A senha deve conter pelo menos uma letra maiúscula')
    .regex(/\d/, 'A senha deve conter pelo menos um número')
    .regex(/[!?#]/, 'A senha deve conter pelo menos um dos caracteres: ! ? #'),
  name: z.string().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;
type Mode = 'login' | 'signup';

export default function LoginPage() {
  const { user, loginUser, signupUser } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('login');
  const isLogin = mode === 'login';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
  });

  useEffect(() => {
    if (user) router.replace('/collections');
  }, [user, router]);

  const onSubmit = (data: LoginFormData) => {
    if (isLogin) {
      loginUser(data.email, data.password);
      return;
    }
    if (!data.name || data.name.trim().length < 2) {
      setError('name', { message: 'Informe seu nome' });
      return;
    }
    signupUser(data.email, data.password, data.name);
  };

  return (
    <div className="container-page flex justify-center py-12 lg:py-20">
      <div className="grid w-full max-w-md gap-6 rounded-2xl border bg-card p-6 shadow-sm lg:p-8">
        <div className="grid gap-1 text-center">
          <h1 className="text-2xl font-bold tracking-tight">
            {isLogin ? 'Entrar na sua conta' : 'Criar conta'}
          </h1>
          <p className="text-sm text-muted-foreground">
            Acompanhe pedidos e compre mais rápido.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Tipo de acesso"
          className="grid grid-cols-2 rounded-lg bg-muted p-1"
        >
          {(['login', 'signup'] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={mode === value}
              onClick={() => setMode(value)}
              className={cn(
                'h-9 rounded-md text-sm font-medium transition-colors',
                mode === value
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {value === 'login' ? 'Entrar' : 'Criar conta'}
            </button>
          ))}
        </div>

        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-4"
        >
          {!isLogin && (
            <FormField
              id="login-name"
              label="Nome"
              error={errors.name?.message}
            >
              <Input
                {...fieldA11y('login-name', errors.name?.message)}
                autoComplete="name"
                placeholder="Seu nome completo"
                {...register('name')}
              />
            </FormField>
          )}

          <FormField
            id="login-email"
            label="E-mail"
            error={errors.email?.message}
          >
            <Input
              {...fieldA11y('login-email', errors.email?.message)}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="voce@email.com"
              {...register('email')}
            />
          </FormField>

          <FormField
            id="login-password"
            label="Senha"
            error={errors.password?.message}
            hint={isLogin ? undefined : PASSWORD_HINT}
          >
            <Input
              {...fieldA11y(
                'login-password',
                errors.password?.message,
                isLogin ? undefined : PASSWORD_HINT,
              )}
              type="password"
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              {...register('password')}
            />
          </FormField>

          <Button
            type="submit"
            variant="cta"
            size="lg"
            className="w-full"
            disabled={isSubmitting}
          >
            {isLogin ? 'Entrar' : 'Criar conta'}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Não precisa de conta para comprar.{' '}
          <Link
            href="/collections"
            className="font-medium text-primary hover:underline"
          >
            Ver ofertas
          </Link>
        </p>
      </div>
    </div>
  );
}
