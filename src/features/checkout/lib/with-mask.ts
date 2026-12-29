import type { UseFormRegisterReturn } from 'react-hook-form';

/**
 * Aplica a máscara antes do react-hook-form ler o valor, para que o estado do
 * formulário e o que o usuário vê sejam sempre iguais.
 */
export function withMask<T extends UseFormRegisterReturn>(
  field: T,
  mask: (value: string) => string,
): T {
  return {
    ...field,
    onChange: (event) => {
      const target = event.target as HTMLInputElement;
      target.value = mask(target.value);
      return field.onChange(event);
    },
  };
}
