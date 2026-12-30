type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

/**
 * Renderiza dados estruturados (schema.org) no HTML do servidor.
 * O `<` é escapado para impedir que um valor feche a tag <script>.
 */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON serializado e escapado acima; padrão recomendado pelo Next.js para JSON-LD.
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
