/** Dados institucionais compartilhados; não duplicar nas páginas. */
export const ATENDIMENTO = {
  telefone: '(82) 99971-0247',
  whatsapp: '(82) 99971-0247',
  email: 'atendimento@crf-al.org.br',
};

export const LOCAIS = [
  {
    id: 'sede',
    nome: 'Sede',
    cidade: 'Maceió',
    endereco: 'Rua Oldemburgo da Silva Paranhos (antiga Rua Goiás), 290 – Farol, Maceió/AL – CEP 57055-320',
    busca: 'Rua Oldemburgo da Silva Paranhos, 290, Farol, Maceió, AL',
  },
  {
    id: 'seccional',
    nome: 'Seccional',
    cidade: 'Arapiraca',
    endereco: 'Rua Delmiro Gouveia, 1382, sala 01, 1º andar – Sen. Teotônio Vilela, Arapiraca/AL – CEP 57312-415',
    busca: 'Rua Delmiro Gouveia, 1382, Senador Teotônio Vilela, Arapiraca, AL',
  },
];


export const SETOR_CONTATOS = {
  fiscalizacao: { email: 'fiscalizacao@crf-al.org.br', telefone: ATENDIMENTO.telefone, whatsapp: '(82) 99999-8624' },
  ouvidoria: { email: 'ouvidoria@crf-al.org.br', telefone: ATENDIMENTO.telefone },
  tecnologia: { email: 'tecnologia@crf-al.org.br', telefone: '(82) 99355-8888' },
} as const;
export const EXPEDIENTE = { abre: 9, fecha: 17, dias: 'Segunda a sexta' } as const;
export const HORARIO_ATENDIMENTO = `${EXPEDIENTE.dias}, das ${EXPEDIENTE.abre}h às ${EXPEDIENTE.fecha}h`;
/**
 * Dias sem expediente (feriados, pontos facultativos), com data YYYY-MM-DD no horário de Maceió.
 * Revisar todo ano: nacionais, estaduais de AL, municipais de Maceió e recesso, se houver.
 */
export type DiaSemExpediente = { data: string; motivo?: string };
export const DIAS_SEM_EXPEDIENTE: DiaSemExpediente[] = [
  // 2026
  { data: '2026-10-30', motivo: 'Dia do Servidor Público' },
  { data: '2026-11-02', motivo: 'Finados' },
  { data: '2026-12-08', motivo: 'Nossa Senhora da Conceição' },
  { data: '2026-12-25', motivo: 'Natal' },
  { data: '2026-12-28', motivo: 'Recesso de fim de ano' },
  { data: '2026-12-29', motivo: 'Recesso de fim de ano' },
  { data: '2026-12-30', motivo: 'Recesso de fim de ano' },
  { data: '2026-12-31', motivo: 'Recesso de fim de ano' },
  // 2027
  { data: '2027-01-01', motivo: 'Confraternização Universal' },
  { data: '2027-02-08', motivo: 'Carnaval' },
  { data: '2027-02-09', motivo: 'Carnaval' },
  { data: '2027-03-26', motivo: 'Sexta-feira da Paixão' },
  { data: '2027-04-21', motivo: 'Tiradentes' },
  { data: '2027-05-27', motivo: 'Corpus Christi' },
  { data: '2027-06-24', motivo: 'São João' },
  { data: '2027-06-29', motivo: 'São Pedro' },
  { data: '2027-08-27', motivo: 'Nossa Senhora dos Prazeres' },
  { data: '2027-09-07', motivo: 'Independência do Brasil' },
  { data: '2027-09-16', motivo: 'Emancipação Política de Alagoas' },
  { data: '2027-10-12', motivo: 'Nossa Senhora Aparecida' },
  { data: '2027-10-28', motivo: 'Dia do Servidor Público' },
  { data: '2027-11-02', motivo: 'Finados' },
  { data: '2027-11-15', motivo: 'Proclamação da República' },
  { data: '2027-11-20', motivo: 'Dia da Consciência Negra' },
  { data: '2027-11-30', motivo: 'Dia do Evangélico' },
  { data: '2027-12-08', motivo: 'Nossa Senhora da Conceição' },
  { data: '2027-12-25', motivo: 'Natal' },
];
export const telefoneHref = (telefone: string) => `tel:+55${telefone.replace(/\D/g, '')}`;
