import { Injectable } from '@angular/core';
import { FiltroTarefa, Tarefa } from './tarefa.model';

const STORAGE_KEY = 'todo-list.tarefas';

@Injectable({ providedIn: 'root' })
export class TarefaService {
  private tarefas: Tarefa[] = this.ler();

  listar(filtro: FiltroTarefa = 'todas'): Tarefa[] {
    return this.tarefas.filter((tarefa) => {
      if (filtro === 'pendentes') {
        return !tarefa.concluida;
      }
      if (filtro === 'concluidas') {
        return tarefa.concluida;
      }
      return true;
    });
  }

  total(): number {
    return this.tarefas.length;
  }

  pendentes(): number {
    return this.tarefas.filter((tarefa) => !tarefa.concluida).length;
  }

  concluidas(): number {
    return this.tarefas.filter((tarefa) => tarefa.concluida).length;
  }

  adicionar(texto: string): Tarefa | null {
    const limpo = texto.trim();
    if (!limpo) {
      return null;
    }

    const tarefa: Tarefa = {
      id: criarId(),
      texto: limpo,
      concluida: false
    };
    this.tarefas = [tarefa, ...this.tarefas];
    this.salvar();
    return tarefa;
  }

  alternar(id: string): void {
    this.tarefas = this.tarefas.map((tarefa) =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    );
    this.salvar();
  }

  editar(id: string, texto: string): boolean {
    const limpo = texto.trim();
    if (!limpo) {
      return false;
    }

    this.tarefas = this.tarefas.map((tarefa) =>
      tarefa.id === id ? { ...tarefa, texto: limpo } : tarefa
    );
    this.salvar();
    return true;
  }

  remover(id: string): void {
    this.tarefas = this.tarefas.filter((tarefa) => tarefa.id !== id);
    this.salvar();
  }

  limparConcluidas(): void {
    this.tarefas = this.tarefas.filter((tarefa) => !tarefa.concluida);
    this.salvar();
  }

  private ler(): Tarefa[] {
    try {
      const bruto = localStorage.getItem(STORAGE_KEY);
      if (!bruto) {
        return [];
      }

      const dados: unknown = JSON.parse(bruto);
      if (!Array.isArray(dados)) {
        return [];
      }

      return dados.filter(ehTarefa);
    } catch {
      return [];
    }
  }

  private salvar(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tarefas));
    } catch {
      // Sem localStorage (modo privado ou cota cheia), a lista segue só na memória.
    }
  }
}

function ehTarefa(valor: unknown): valor is Tarefa {
  if (!valor || typeof valor !== 'object') {
    return false;
  }

  const tarefa = valor as Partial<Tarefa>;
  return typeof tarefa.id === 'string'
    && typeof tarefa.texto === 'string'
    && typeof tarefa.concluida === 'boolean';
}

function criarId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
