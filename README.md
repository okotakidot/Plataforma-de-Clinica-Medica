# Clinica-API

API REST para gerenciamento de uma clínica médica, desenvolvida com **NestJS**, **TypeScript**, **MongoDB** e **Mongoose**.

O projeto implementa o ciclo completo de CRUD para pacientes, médicos e consultas, incluindo validações, filtros, paginação, atualização parcial, exclusão segura e regras de negócio.

## Tecnologias utilizadas

- Node.js
- NestJS
- TypeScript
- MongoDB
- Mongoose
- Class Validator
- Class Transformer

## Funcionalidades

### Pacientes
- Cadastro de pacientes.
- Listagem com filtros por nome e convênio.
- Busca por ID.
- Atualização parcial de dados cadastrais.
- Soft Delete (desativação lógica).
- Reativação de pacientes.
- Contador de consultas realizadas.
- Bloqueio de desativação quando existem consultas agendadas.

### Médicos
- Cadastro de médicos.
- Listagem com filtros por especialidade e faixa de valor da consulta.
- Busca por ID.
- Atualização parcial de dados.
- Alerta quando o valor da consulta é inferior a R$ 50,00.
- Hard Delete com verificações de proteção e integridade referencial.
- Bloqueio de exclusão de médicos protegidos ou com histórico de consultas.

### Consultas
- Agendamento de consultas.
- Listagem com filtros por status e faixa de valor.
- Busca por ID.
- Atualização parcial de dados.
- Finalização de atendimentos.
- Cancelamento de atendimentos.
- Registro de observações médicas.
- Registro da data de cancelamento.
- Incremento automático do contador de consultas realizadas do paciente.
- Hard Delete permitido somente para consultas canceladas.

### Recursos gerais
- Validação de dados por DTOs.
- Validação de campos utilizando Mongoose.
- Tratamento de erros HTTP.
- Prevenção de registros duplicados.
- Paginação e ordenação.
- Utilização dos operadores atômicos `$set` e `$inc`.
- Exclusão lógica e física conforme as regras de negócio.

## Pré-requisitos

Antes de executar a aplicação, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- [Git](https://git-scm.com/)

Também é possível utilizar o MongoDB Atlas como alternativa ao banco local.

## Como executar o projeto

### 1. Clonar o repositório

Abra um terminal e execute:

```bash
git clone https://github.com/okotakidot/Plataforma-de-Clinica-Medica.git
```

Entre na pasta do projeto:

```bash
cd clinica-api
```

### 2. Instalar as dependências

Execute:

```bash
npm install
```

### 3. Configurar as variáveis de ambiente

Na raiz do projeto, crie um arquivo chamado `.env`.

Configure a conexão com o MongoDB:

```env
DATABASE_URL=mongodb://localhost:27017/clinica
```

Essa configuração utiliza um banco MongoDB local chamado `clinica`.

Caso utilize MongoDB Atlas, substitua a URL pela string de conexão fornecida pelo serviço.

O arquivo `.env.example` também está disponível no repositório como modelo de configuração.

**Importante:** o arquivo `.env` não deve ser enviado ao GitHub, pois pode conter credenciais privadas.

### 4. Iniciar o MongoDB

Se estiver utilizando MongoDB local, certifique-se de que o serviço esteja em execução.

Se estiver utilizando MongoDB Atlas, confirme que a conexão está configurada corretamente.

### 5. Executar a aplicação

Para iniciar em modo de desenvolvimento:

```bash
npm run start:dev
```

A API ficará disponível em:

```text
http://localhost:3000
```

Para verificar a compilação do projeto:

```bash
npm run build
```

## Endpoints da API

A URL base utilizada nas requisições é:

```text
http://localhost:3000
```

### Pacientes

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/pacientes` | Cadastrar paciente |
| GET | `/pacientes` | Listar pacientes ativos |
| GET | `/pacientes/:id` | Buscar paciente por ID |
| PATCH | `/pacientes/:id` | Atualizar dados do paciente |
| PATCH | `/pacientes/:id/reativar` | Reativar paciente |
| DELETE | `/pacientes/:id` | Desativar paciente (Soft Delete) |

**Filtros disponíveis:**
- `nome`: busca parcial e sem distinção entre maiúsculas e minúsculas.
- `convenio`: filtra pelo convênio.
- `page`: número da página.
- `limit`: quantidade de registros por página.
- `sort`: ordenação dos resultados.

Exemplo:

```text
GET /pacientes?nome=João&convenio=Unimed&page=1&limit=10
```

### Médicos

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/medicos` | Cadastrar médico |
| GET | `/medicos` | Listar médicos |
| GET | `/medicos/:id` | Buscar médico por ID |
| PATCH | `/medicos/:id` | Atualizar dados do médico |
| DELETE | `/medicos/:id` | Excluir médico (Hard Delete) |

**Filtros disponíveis:**
- `especialidade`: filtra pela especialidade médica.
- `minValor`: valor mínimo da consulta.
- `maxValor`: valor máximo da consulta.
- `page`: número da página.
- `limit`: quantidade de registros por página.
- `sort`: ordenação dos resultados.

Exemplo:

```text
GET /medicos?especialidade=Cardiologia&minValor=100&maxValor=500
```

### Consultas

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/consultas` | Agendar consulta |
| GET | `/consultas` | Listar consultas |
| GET | `/consultas/:id` | Buscar consulta por ID |
| PATCH | `/consultas/:id` | Atualizar dados da consulta |
| PATCH | `/consultas/:id/finalizar` | Finalizar atendimento |
| PATCH | `/consultas/:id/cancelar` | Cancelar atendimento |
| DELETE | `/consultas/:id` | Excluir consulta cancelada |

**Filtros disponíveis:**
- `status`: filtra pelo status da consulta.
- `minValor`: valor mínimo cobrado.
- `maxValor`: valor máximo cobrado.
- `page`: número da página.
- `limit`: quantidade de registros por página.
- `sort`: ordenação dos resultados.

Exemplo:

```text
GET /consultas?status=Agendada&minValor=100&maxValor=500
```

## Exemplos de requisições

As requisições podem ser realizadas utilizando Insomnia ou Postman, selecionando o formato JSON no Body.

### 1. Cadastrar paciente

`POST /pacientes`

```json
{
  "cpf": "12345678900",
  "nome": "João Silva",
  "idade": 30,
  "convenio": "Unimed"
}
```

### 2. Cadastrar médico

`POST /medicos`

```json
{
  "crm": "123456",
  "nome": "Maria Oliveira",
  "especialidade": "Cardiologia",
  "valorConsulta": 250
}
```

### 3. Agendar consulta

`POST /consultas`

```json
{
  "codigoAtendimento": "CONS001",
  "pacienteId": "ID_DO_PACIENTE",
  "medicoId": "ID_DO_MEDICO",
  "valorCobrado": 250,
  "status": "Agendada"
}
```

Substitua os IDs pelos valores reais retornados nos cadastros de pacientes e médicos.

### 4. Atualizar paciente

`PATCH /pacientes/:id`

```json
{
  "nome": "João Silva Atualizado",
  "idade": 31
}
```

### 5. Atualizar médico

`PATCH /medicos/:id`

```json
{
  "valorConsulta": 300
}
```

### 6. Atualizar consulta

`PATCH /consultas/:id`

```json
{
  "valorCobrado": 280,
  "observacoesMedicas": "Retorno agendado para o próximo mês"
}
```

### 7. Finalizar atendimento

`PATCH /consultas/:id/finalizar`

```json
{
  "observacoesMedicas": "Atendimento realizado com sucesso."
}
```

Ao finalizar uma consulta, o sistema altera seu status para `Realizada` e incrementa automaticamente o campo `totalConsultasRealizadas` do paciente vinculado.

### 8. Cancelar atendimento

`PATCH /consultas/:id/cancelar`

Não é necessário enviar Body.

O sistema altera o status para `Cancelada` e registra a data em `deletedAt`.

### 9. Reativar paciente

`PATCH /pacientes/:id/reativar`

Não é necessário enviar Body.

O sistema altera o campo `ativo` para `true`.

## Regras de negócio

- CPF, CRM e código de atendimento devem ser únicos.
- Pacientes possuem Soft Delete, preservando seus registros no banco.
- Pacientes com consultas agendadas não podem ser desativados.
- Médicos protegidos pelo sistema não podem ser excluídos.
- Médicos com consultas vinculadas não podem ser removidos fisicamente.
- Consultas realizadas não podem ser canceladas.
- Consultas somente podem ser excluídas fisicamente quando estiverem canceladas.
- Consultas finalizadas incrementam o contador de atendimentos realizados do paciente.
- O valor mínimo de referência para consultas médicas é R$ 50,00, com alerta registrado no Logger quando esse valor é ultrapassado para baixo.

## Status HTTP utilizados

| Código | Descrição |
|---|---|
| 200 | Requisição realizada com sucesso |
| 201 | Registro criado com sucesso |
| 204 | Exclusão realizada sem conteúdo de resposta |
| 400 | Dados inválidos ou regra de negócio violada |
| 404 | Registro não encontrado |
| 409 | Conflito por registro duplicado |

## Testes

Os endpoints podem ser testados utilizando:

- [Insomnia](https://insomnia.rest/)
- [Postman](https://www.postman.com/)

É recomendado testar os fluxos de cadastro, atualização, finalização, cancelamento, reativação e exclusão para verificar as regras de negócio e a integridade dos dados.

## Autor

Projeto acadêmico desenvolvido para fins de estudo de desenvolvimento de APIs REST utilizando NestJS, MongoDB e Mongoose.