# VehiclesCrud

Este projeto foi gerado usando Angular CLI versão 21.2.7.

---

## Visão geral da arquitetura

Este projeto adota uma arquitetura baseada em *feature-based* combinada com:

- Store reativa com Angular Signals
- Camada de API mockada em memória
- Serviços globais reutilizáveis (loading, toast, formatação das placas)
- Separação clara entre domínio, UI e infraestrutura
- Com comportamento realista (loading, delay, erro)

---

## Estrutura de pastas

```
app
├── core
│   ├── models
│   ├── pipes
│   ├── services
│   └── store
├── features
│   └── vehicles
└── shared
    └── ui
```

---

## Modelo de domínio

### Vehicle

```ts
export type Vehicle = {
    id: string;
    placa: string;
    chassi: string;
    renavam: string;
    modelo: string;
    marca: string;
    ano: number;
};
```

---

## Store (VehiclesStore)

Store baseado em Angular Signals.

### Responsabilidades

- Gerenciar estado de veículos
- Gerenciar estado de erro
- Executar ações CRUD
- Centralizar feedback de UI

### Implementação

```ts
private _vehicles = signal<Vehicle[]>([]);
private _error = signal<string | null>(null);

vehicles = this._vehicles.asReadonly();
error = this._error.asReadonly();

total = computed(() => this._vehicles().length);
```

### Decisões arquiteturais

#### Signals ao invés de NgRx

- Menos boilerplate
- Reatividade nativa do Angular moderno
- Suficiente para CRUD
- Código mais simples e legível

#### Store com responsabilidades ampliadas

O store também:
- chama API
- controla loading
- dispara toasts

---

## API Mock (VehicleApiMock)

API em memória simulando back-end.

### Funcionalidades

- CRUD completo
- Delay simulado
- Erros opcionais
- Clonagem segura com structuredClone

### Exemplo

```ts
async list(): Promise<Vehicle[]> {
    await this.sleep();
    return structuredClone(this.vehicles);
}
```

### Decisão

Essa abordagem permite:

- Desenvolvimento sem back-end
- Simulação de rede real
- Teste de loading/error states

---

## Environment

### Development

```ts
export const environment = {
    production: false,
    enableMockDelay: true,
};
```

### Production

```ts
export const environment = {
    production: true,
    enableMockDelay: false,
};
```

### Decisão

- `enableMockDelay` simula latência
- melhora testes de UX
- removido em produção

---

## Tratamento de erros

- Store captura erros da API
- API simula falhas reais
- ToastService exibe mensagens

---

## Loading

Controlado por LoadingService:

- Spinner global
- UX consistente
- Evita duplicação de lógica

---

## Toasts

ToastService centraliza feedback:

- sucesso
- erro
- desacoplado da UI

---
