import { TestBed } from '@angular/core/testing';
import { TarefaService } from './tarefa.service';

describe('TarefaService', () => {
  let service: TarefaService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TarefaService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('ignora texto vazio ou só com espaços', () => {
    expect(service.adicionar('   ')).toBeNull();
    expect(service.adicionar('')).toBeNull();
    expect(service.listar()).toEqual([]);
  });

  it('adiciona a tarefa com o texto aparado', () => {
    const tarefa = service.adicionar('  Estudar Angular  ');

    expect(tarefa).toEqual(jasmine.objectContaining({
      texto: 'Estudar Angular',
      concluida: false
    }));
    expect(service.listar()[0].texto).toBe('Estudar Angular');
  });

  it('remove só a tarefa escolhida quando os textos se repetem', () => {
    const primeira = service.adicionar('Repetida');
    const segunda = service.adicionar('Repetida');

    service.remover(primeira!.id);

    const restantes = service.listar();
    expect(restantes.length).toBe(1);
    expect(restantes[0].id).toBe(segunda!.id);
  });

  it('não grava uma edição vazia', () => {
    const tarefa = service.adicionar('Original');

    expect(service.editar(tarefa!.id, '   ')).toBeFalse();
    expect(service.listar()[0].texto).toBe('Original');

    expect(service.editar(tarefa!.id, '  Novo texto ')).toBeTrue();
    expect(service.listar()[0].texto).toBe('Novo texto');
  });

  it('alterna, filtra e limpa as concluídas', () => {
    const feita = service.adicionar('Feita');
    service.adicionar('Aberta');
    service.alternar(feita!.id);

    expect(service.pendentes()).toBe(1);
    expect(service.listar('pendentes').map((tarefa) => tarefa.texto)).toEqual(['Aberta']);
    expect(service.listar('concluidas').map((tarefa) => tarefa.texto)).toEqual(['Feita']);

    service.limparConcluidas();

    expect(service.listar('concluidas')).toEqual([]);
    expect(service.listar().map((tarefa) => tarefa.texto)).toEqual(['Aberta']);
  });

  it('grava no navegador e recupera numa nova instância', () => {
    service.adicionar('Persistir');
    expect(localStorage.getItem('todo-list.tarefas')).toContain('Persistir');

    TestBed.resetTestingModule();
    const recarregado = TestBed.inject(TarefaService);

    expect(recarregado.listar().map((tarefa) => tarefa.texto)).toEqual(['Persistir']);
  });

  it('ignora armazenamento inválido', () => {
    localStorage.setItem('todo-list.tarefas', '{nao-e-lista');
    TestBed.resetTestingModule();

    const novo = TestBed.inject(TarefaService);
    expect(novo.listar()).toEqual([]);
  });
});
