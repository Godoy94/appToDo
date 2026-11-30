import { Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { FiltroTarefa, Tarefa } from './tarefa.model';
import { TarefaService } from './tarefa.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  rascunho = '';
  filtro: FiltroTarefa = 'todas';
  itens: Tarefa[] = [];
  editandoId: string | null = null;
  textoEdicao = '';
  erroEdicao = '';
  anuncio = '';
  hoje = new Date();

  @ViewChildren('campoEdicao') camposEdicao!: QueryList<ElementRef<HTMLInputElement>>;

  constructor(private tarefaService: TarefaService) {}

  ngOnInit(): void {
    this.atualizar();
  }

  adicionar(): void {
    const criada = this.tarefaService.adicionar(this.rascunho);
    if (!criada) {
      return;
    }

    this.rascunho = '';
    this.anuncio = `Tarefa adicionada: ${criada.texto}.`;
    this.atualizar();
  }

  alternar(tarefa: Tarefa): void {
    this.tarefaService.alternar(tarefa.id);
    this.anuncio = tarefa.concluida
      ? `Tarefa reaberta: ${tarefa.texto}.`
      : `Tarefa concluída: ${tarefa.texto}.`;
    this.atualizar();
  }

  iniciarEdicao(tarefa: Tarefa): void {
    this.editandoId = tarefa.id;
    this.textoEdicao = tarefa.texto;
    this.erroEdicao = '';
    setTimeout(() => this.camposEdicao.first?.nativeElement.focus());
  }

  salvarEdicao(): void {
    if (!this.editandoId) {
      return;
    }

    const ok = this.tarefaService.editar(this.editandoId, this.textoEdicao);
    if (!ok) {
      this.erroEdicao = 'Escreva um texto para a tarefa.';
      return;
    }

    this.anuncio = 'Tarefa atualizada.';
    this.cancelarEdicao();
    this.atualizar();
  }

  cancelarEdicao(): void {
    this.editandoId = null;
    this.textoEdicao = '';
    this.erroEdicao = '';
  }

  remover(tarefa: Tarefa): void {
    this.tarefaService.remover(tarefa.id);
    if (this.editandoId === tarefa.id) {
      this.cancelarEdicao();
    }
    this.anuncio = `Tarefa removida: ${tarefa.texto}.`;
    this.atualizar();
  }

  limparConcluidas(): void {
    this.tarefaService.limparConcluidas();
    this.cancelarEdicao();
    this.anuncio = 'Tarefas concluídas removidas.';
    this.atualizar();
  }

  definirFiltro(filtro: FiltroTarefa): void {
    this.filtro = filtro;
    this.cancelarEdicao();
    this.atualizar();
  }

  rotuloHoje(): string {
    const formatado = new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }).format(this.hoje);
    return formatado.charAt(0).toUpperCase() + formatado.slice(1);
  }

  rotuloPendentes(): string {
    const total = this.tarefaService.total();
    const pendentes = this.tarefaService.pendentes();

    if (total === 0) {
      return 'Nenhuma tarefa na lista';
    }
    if (pendentes === 0) {
      return 'Tudo concluído';
    }
    if (pendentes === 1) {
      return '1 pendente';
    }
    return `${pendentes} pendentes`;
  }

  mensagemVazia(): string {
    if (this.filtro === 'pendentes') {
      return 'Nada pendente por aqui.';
    }
    if (this.filtro === 'concluidas') {
      return 'Nenhuma tarefa concluída ainda.';
    }
    return 'Nenhuma tarefa ainda. Adicione a primeira acima.';
  }

  concluidas(): number {
    return this.tarefaService.concluidas();
  }

  trackById(_index: number, tarefa: Tarefa): string {
    return tarefa.id;
  }

  private atualizar(): void {
    this.itens = this.tarefaService.listar(this.filtro);
  }
}
