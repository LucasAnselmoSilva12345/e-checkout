export type CepAddress = {
  address: string;
  neighborhood: string;
  city: string;
  state: string;
};

type ViaCepResponse = {
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
  erro?: boolean | string;
};

/**
 * Consulta o endereço pelo CEP (ViaCEP, API pública e gratuita).
 * Retorna null quando o CEP não existe. Lança erro em falha de rede, e o
 * formulário continua permitindo o preenchimento manual.
 */
export async function lookupCep(
  cep: string,
  signal?: AbortSignal,
): Promise<CepAddress | null> {
  const digits = cep.replace(/\D/g, '');
  if (digits.length !== 8) return null;

  const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`, {
    signal,
  });
  if (!response.ok) throw new Error(`ViaCEP ${response.status}`);

  const data = (await response.json()) as ViaCepResponse;
  if (data.erro) return null;

  return {
    address: data.logradouro ?? '',
    neighborhood: data.bairro ?? '',
    city: data.localidade ?? '',
    state: data.uf ?? '',
  };
}
