import crc16 from 'crc/crc16xmodem';

type GeneratePayloadPIXProps = {
  pixKey: string;
  nome: string;
  cidade: string;
  valor: number;
  mensagem?: string;
};

/** Remove acentos e caracteres fora do ASCII imprimível (exigência do EMV). */
function sanitize(value: string, maxLength: number) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\x20-\x7E]/g, '')
    .trim()
    .slice(0, maxLength);
}

/** Campo EMV TLV: id (2) + tamanho (2) + valor. */
function field(id: string, value: string) {
  if (value.length > 99) {
    throw new Error(`Campo PIX ${id} excede 99 caracteres`);
  }
  return `${id}${String(value.length).padStart(2, '0')}${value}`;
}

export function generatePayloadPIX({
  pixKey,
  nome,
  cidade,
  valor,
  mensagem,
}: GeneratePayloadPIXProps) {
  if (!pixKey) throw new Error('Chave PIX não configurada');
  if (!Number.isFinite(valor) || valor <= 0) {
    throw new Error('Valor PIX inválido');
  }

  const merchantAccount = field(
    '26',
    field('00', 'BR.GOV.BCB.PIX') + field('01', sanitize(pixKey, 77)),
  );

  const additionalData = mensagem
    ? field('62', field('05', sanitize(mensagem, 25) || '***'))
    : field('62', field('05', '***'));

  const payloadSemCRC =
    field('00', '01') +
    merchantAccount +
    field('52', '0000') +
    field('53', '986') +
    field('54', valor.toFixed(2)) +
    field('58', 'BR') +
    field('59', sanitize(nome, 25)) +
    field('60', sanitize(cidade, 15).toUpperCase()) +
    additionalData +
    '6304';

  const crc = crc16(payloadSemCRC).toString(16).toUpperCase().padStart(4, '0');

  return payloadSemCRC + crc;
}
