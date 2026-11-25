# API de Clínica Médica

API REST desenvolvida com **NestJS**, **MongoDB** e **Mongoose** para gerenciamento de pacientes, médicos e consultas médicas.

## Tecnologias utilizadas

- Node.js
- NestJS
- TypeScript
- MongoDB
- Mongoose
- Class Validator

## Funcionalidades

- Cadastro e consulta de pacientes.
- Cadastro e consulta de médicos.
- Cadastro e consulta de consultas médicas.
- Validação de dados com DTOs.
- Verificação de CPF, CRM e código de atendimento duplicados.
- Filtros e paginação.
- Tratamento de erros HTTP.
- Relacionamento entre pacientes, médicos e consultas.

## Pré-requisitos

Antes de executar o projeto, instale:

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/try/download/community)
- [Git](https://git-scm.com/)

## Instalação

Clone o repositório:

```bash
git clone URL_DO_SEU_REPOSITORIO
```

Entre na pasta:

```bash
cd clinica-api
```

Instale as dependências:

```bash
npm install
```

## Configuração do ambiente

Crie um arquivo `.env` na raiz do projeto e configure a conexão com o MongoDB:

```env
DATABASE_URL=mongodb://localhost:27017/clinica
```

Caso utilize MongoDB Atlas, substitua a URL pela string de conexão do seu banco.

## Executando a aplicação

Para iniciar em modo de desenvolvimento:

```bash
npm run start:dev
```

A API ficará disponível em:

```text
http://localhost:3000
```

## Endpoints

### Pacientes

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/pacientes` | Cadastrar paciente |
| GET | `/pacientes` | Listar pacientes |
| GET | `/pacientes/:id` | Buscar paciente por ID |

### Médicos

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/medicos` | Cadastrar médico |
| GET | `/medicos` | Listar médicos |
| GET | `/medicos/:id` | Buscar médico por ID |

### Consultas

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/consultas` | Cadastrar consulta |
| GET | `/consultas` | Listar consultas |
| GET | `/consultas/:id` | Buscar consulta por ID |

## Exemplos de utilização

### Cadastrar paciente

`POST /pacientes`

```json
{
  "cpf": "12345678900",
  "nome": "João Silva",
  "idade": 30,
  "convenio": "Unimed"
}
```

### Cadastrar médico

`POST /medicos`

```json
{
  "crm": "123456",
  "nome": "Maria Oliveira",
  "especialidade": "Cardiologia",
  "valorConsulta": 250
}
```

### Cadastrar consulta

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

**Observação:** substitua `ID_DO_PACIENTE` e `ID_DO_MEDICO` pelos IDs reais retornados pela API após cadastrar o paciente e o médico.

## Testes

As rotas podem ser testadas utilizando ferramentas como Insomnia ou Postman.

Configure as requisições com a URL base:

```text
http://localhost:3000
```

## Autor

Projeto acadêmico desenvolvido para fins de estudo de desenvolvimento de APIs REST com NestJS e MongoDB.