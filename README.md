# 🩵 Sistema de Reservas de Hotel - FullStack

## Descrição do projeto
Sistema fullstack para gerenciamento de um hotel, permitindo o cadastro de quartos e reservas. O sistema integra backend e frontend, possibilitando a visualização de quartos disponíveis e o controle de reservas de forma simples e funcional.

Projeto desenvolvido com foco em prática de integração entre API e interface web.

## Print das Telas

| ![Tela 1](./wireframes/tela1.png) | ![Tela 2](./wireframes/tela2.png) |
|:--:|:--:|
| Tela Inicial | Tela de Reservas |

| ![Tela 3](./wireframes/tela3.png) | ![Tela 4](./wireframes/tela4.png) |
|:--:|:--:|
| Cadastro de Quartos | Cadastro de Reservas |

## Inspiração do Projeto

| ![Inspiração](./wireframes/insp.png) |
|:--:|
| Interface base utilizada como referência |

## Tecnologias

**Back-end:**
- Node.js
- Express
- Prisma ORM
- SQLite / MySQL
- Cors
- Dotenv

**Front-end:**
- HTML5
- CSS3
- JavaScript

**Ferramentas utilizadas:**
- VS Code
- Navegador de sua preferência
- Node.js + npm
- Canva

## Passo a passo de como executar o projeto

### Back-end

Clone o repositório:

```bash
git clone + url-do-repositorio
```

Acesse a pasta da API:

```bash
cd api
```

Instale as dependências:

```bash
npm install
```

Configure o Prisma:

```bash
npx prisma generate
npx prisma migrate dev
```

Inicie o servidor:

```bash
npm run dev
```

---

### Front-end

Abra a pasta **web**

Execute o arquivo:

```bash
index.html
```

Ou utilize a extensão **Live Server** no VS Code para melhor funcionamento.

## Modelo de Banco de Dados

### Tabela: quarto

| Campo  | Tipo        |
|--------|-------------|
| id     | INT         |
| numero | VARCHAR(10) |
| tipo   | VARCHAR(50) |

### Tabela: reserva

| Campo        | Tipo         |
|--------------|--------------|
| id           | INT          |
| hospede      | VARCHAR(100) |
| data_entrada | DATETIME     |
| data_saida   | DATETIME     |
| quartoId     | INT          |

## Observações

- O backend precisa estar rodando para o sistema funcionar corretamente
- As reservas dependem de um quarto já cadastrado
- Qualquer erro geralmente está relacionado à API ou banco de dados