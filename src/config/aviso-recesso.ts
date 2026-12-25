/**
 * Aviso de recesso de fim de ano. Para tirar antes da hora: ATIVO = false.
 * Some sozinho a partir de `RETOMADA` (horário de Maceió), sem precisar de novo deploy.
 */
export const AVISO_RECESSO = {
  ATIVO: true,
  /** Primeiro dia de atendimento normal (YYYY-MM-DD). */
  RETOMADA: '2027-01-04',
  TEXTO: 'Recesso de fim de ano: o CRF-AL retoma o atendimento em 04/01/2027 (segunda-feira).',
} as const;

/** `hoje` é YYYY-MM-DD em Maceió. */
export const avisoRecessoAtivo = (hoje: string) => AVISO_RECESSO.ATIVO && hoje < AVISO_RECESSO.RETOMADA;
