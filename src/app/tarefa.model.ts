export interface Tarefa {
  id: string;
  texto: string;
  concluida: boolean;
}

export type FiltroTarefa = 'todas' | 'pendentes' | 'concluidas';
