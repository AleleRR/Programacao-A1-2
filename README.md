# Sistema de Aluguel de Móveis

Este projeto é um sistema simples de aluguel de móveis composto por um back-end em Node.js + Express + Sequelize e um front-end em React.

## Como funciona

O sistema permite:
- cadastrar categorias de móveis com um valor mensal;
- cadastrar aluguéis para clientes usando uma categoria já existente;
- listar, editar e excluir categorias e aluguéis.

O cálculo do valor total do aluguel é feito com base no número de dias entre a data de início e a data de término, convertendo esse período em fração do mês (30 dias).

---

## Como executar

### 1. Back-end

1. Abra um terminal em `back/`
2. Execute:

```bash
npm install
node index.js
```

A API fica disponível em `http://localhost:3001`.

### 2. Front-end

1. Abra outro terminal em `front/`
2. Execute:

```bash
npm install
npm start
```

A interface React será aberta em `http://localhost:3000`.

---

## Configuração do banco de dados

O backend conecta a um PostgreSQL local com as seguintes configurações em `back/Banco.js`:

- banco: `PGRA1`
- usuário: `postgres`
- senha: `postgrespw`
- host: `localhost`
- porta: `5432`

> Observação: o projeto não cria automaticamente as tabelas via migrações. Garanta que as tabelas `categorias` e `alugueis` existam e estejam compatíveis com os modelos.

---

## Endpoints da API

### Teste

- `GET /teste`
- Retorna um texto simples confirmando que a API está rodando.

### Categorias

- `GET /categoria`
  - Lista todas as categorias.

- `GET /categoria/:id`
  - Retorna a categoria com o ID especificado.

- `POST /categoria`
  - Cria uma nova categoria.
  - Corpo esperado (JSON):

```json
{
  "nome": "Cadeira",
  "valor_mensal": 120.00
}
```

- `PUT /categoria/:id`
  - Atualiza o nome ou o valor mensal de uma categoria existente.
  - Corpo esperado (JSON):

```json
{
  "nome": "Cadeira Luxo",
  "valor_mensal": 140.00
}
```

- `DELETE /categoria/:id`
  - Remove a categoria com o ID especificado.

### Aluguéis

- `GET /aluguel`
  - Lista todos os aluguéis registrados.

- `GET /aluguel/:id`
  - Retorna o aluguel com o ID especificado.

- `POST /alugar`
  - Cria um novo aluguel.
  - Corpo esperado (JSON):

```json
{
  "cliente": "João Silva",
  "data_inicio": "2026-06-01",
  "data_termino": "2026-06-15",
  "categoria_id": 1
}
```

- `PUT /aluguel/:id`
  - Atualiza informações de um aluguel existente.
  - Corpo esperado (JSON):

```json
{
  "cliente": "João Silva",
  "data_inicio": "2026-06-01",
  "data_termino": "2026-06-20",
  "categoria_id": 2
}
```

- `DELETE /aluguel/:id`
  - Remove o aluguel com o ID especificado.

---

## Como os valores são calculados

Ao criar um aluguel, o backend calcula o `valor_total` usando:

1. `data_inicio` e `data_termino` são convertidas para datas.
2. Calcula-se a diferença em dias entre as duas datas.
3. Se a diferença for menor ou igual a zero, o sistema usa `1` dia como período mínimo.
4. O valor total é calculado assim:

```text
valor_total = (dias / 30) * valor_mensal
```

Exemplo:

- Categoria com `valor_mensal = 300.00`
- Período de 15 dias
- `valor_total = (15 / 30) * 300.00 = 150.00`

O resultado é salvo com duas casas decimais.



---

## Modelos de dados

### Categoria

- `id` (inteiro, auto-increment)
- `nome` (string)
- `valor_mensal` (decimal)

### Aluguel

- `id` (inteiro, auto-increment)
- `cliente` (string)
- `data_inicio` (data no formato `YYYY-MM-DD`)
- `data_termino` (data no formato `YYYY-MM-DD`)
- `valor_total` (decimal calculado)
- `categoria_id` (inteiro, referência para `categoria`)

---

## Observações adicionais

- A API usa `Express` para rotas e `Sequelize` para acesso ao banco.
- O front-end usa `axios` em `front/src/services/api.js` com `baseURL: http://localhost:3001`.
- Para usar o sistema corretamente, crie categorias antes de cadastrar aluguéis.
- O backend valida apenas se a `categoria_id` existe ao criar aluguel; não há validação completa de formatos ou valores.

---

## Estrutura de pastas

- `back/` — API Node.js
- `front/` — aplicação React
- `back/Banco.js` — configuração do PostgreSQL
- `back/index.js` — definição das rotas e inicialização do servidor
- `back/controllers/` — lógica de categoria e aluguel
- `back/models/` — definição das tabelas `Categoria` e `Aluguel`

---

## Exemplo de fluxo

1. Crie uma categoria com `POST /categoria`.
2. Confira o ID da categoria em `GET /categoria`.
3. Cadastre um aluguel com `POST /alugar`, usando `categoria_id` válido.
4. Visualize o aluguel em `GET /aluguel`.
5. Edite ou exclua aluguéis e categorias usando `PUT` e `DELETE`.
