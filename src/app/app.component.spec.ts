import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { TarefaService } from './tarefa.service';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [AppComponent],
      providers: [TarefaService]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('mostra o título da lista', () => {
    const titulo = fixture.nativeElement.querySelector('h1');
    expect(titulo.textContent).toContain('Lista de tarefas');
  });

  it('adiciona uma tarefa pelo formulário e limpa o campo', async () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('#nova-tarefa');
    input.value = '  Comprar café  ';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const botao: HTMLButtonElement = fixture.nativeElement.querySelector('button[type="submit"]');
    botao.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Comprar café');
    expect(fixture.componentInstance.rascunho).toBe('');
  });

  it('não adiciona tarefa em branco', () => {
    const botao: HTMLButtonElement = fixture.nativeElement.querySelector('button[type="submit"]');
    expect(botao.disabled).toBeTrue();

    fixture.componentInstance.rascunho = '   ';
    fixture.componentInstance.adicionar();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.item').length).toBe(0);
  });

  it('conclui e remove uma tarefa', () => {
    fixture.componentInstance.rascunho = 'Ler documentação';
    fixture.componentInstance.adicionar();
    fixture.detectChanges();

    const checkbox: HTMLInputElement = fixture.nativeElement.querySelector('.item input[type="checkbox"]');
    checkbox.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.item').classList).toContain('concluida');

    const remover: HTMLButtonElement = fixture.nativeElement.querySelector('.remover');
    remover.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.item')).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Nenhuma tarefa ainda');
  });

  it('filtra as tarefas pendentes', () => {
    const service = TestBed.inject(TarefaService);
    const feita = service.adicionar('Feita');
    service.adicionar('Aberta');
    service.alternar(feita!.id);

    fixture.componentInstance.definirFiltro('pendentes');
    fixture.detectChanges();

    const texto = fixture.nativeElement.textContent as string;
    expect(texto).toContain('Aberta');
    expect(texto).not.toContain('Feita');
  });
});
