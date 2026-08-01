<div align="center">

# 🛒 Rastreador de Pedidos - Frontend

Aplicação Web desenvolvida com **React**, **TypeScript**, **Material UI** e **React Router**, responsável pela interface do sistema de rastreamento de pedidos.

A aplicação consome uma API REST desenvolvida em **Spring Boot**, realizando autenticação via **JWT**, gerenciamento de produtos, clientes e pedidos.

---

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite)
![Material UI](https://img.shields.io/badge/Material_UI-7-007FFF?style=for-the-badge&logo=mui)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter)
![Axios](https://img.shields.io/badge/Axios-HTTP-5A29E4?style=for-the-badge)

</div>

---

# 📚 Sobre o Projeto

Este projeto consiste no frontend de um sistema de rastreamento de pedidos desenvolvido em React, responsável por consumir a API REST disponível no repositório:

**Backend:** https://github.com/RafaellMacedo/Teste-Rastreador-Pedido

Ambos os projetos foram desenvolvidos por mim como parte de um teste técnico para um processo seletivo, aplicando boas práticas de desenvolvimento, arquitetura em camadas, autenticação via JWT e integração entre frontend e backend.

Atualmente, o projeto é mantido como parte do meu portfólio, demonstrando conhecimentos em desenvolvimento de aplicações web modernas utilizando React, TypeScript e Material UI, consumindo uma API REST desenvolvida com Spring Boot.

A aplicação permite que usuários autenticados realizem operações como:

- Login utilizando JWT
- Acesso ao dashboard da aplicação
- Cadastro de pedidos
- Consulta de pedidos
- Navegação protegida
- Layout responsivo

Toda comunicação com o backend é realizada através de requisições HTTP utilizando Axios.

---

# 🚀 Tecnologias Utilizadas

## Front-end

- React
- TypeScript
- Vite
- Material UI (MUI)
- React Router DOM
- Axios

---

## Gerenciamento de Estado

- React Context API
- React Hooks
  - useState
  - useEffect
  - useContext

---

## Autenticação

- JWT Authentication
- Protected Routes
- Context API
- LocalStorage

---

## Componentização

O projeto foi desenvolvido utilizando componentes reutilizáveis, facilitando manutenção e evolução da aplicação.

Exemplos:

- Header
- Sidebar
- Layout Privado
- Rotas protegidas

---

# 📂 Estrutura do Projeto

```text
src
│
├── assets/
│
├── components/
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   └── ...
│
├── contexts/
│   └── AuthContext.tsx
│
├── layouts/
│   └── PrivateLayout.tsx
│
├── pages/
│   ├── Dashboard/
│   ├── Login/
│   ├── Pedido/
│   ├── Produto/
│   └── ...
│
├── routes/
│   ├── AppRoutes.tsx
│   └── PrivateRoute.tsx
│
├── services/
│   ├── api.ts
│   ├── authService.ts
│   ├── pedidoService.ts
│   └── produtoService.ts
│
├── types/
│
├── App.tsx
└── main.tsx
```

---

# 🔐 Autenticação

A autenticação é realizada utilizando JWT.

Fluxo:

```text
Login
      │
      ▼
API Spring Boot
      │
      ▼
Recebe Token JWT
      │
      ▼
LocalStorage
      │
      ▼
AuthContext
      │
      ▼
PrivateRoute
      │
      ▼
Aplicação
```

---

# 🎨 Layout

O sistema utiliza Material UI para construção da interface.

Principais componentes:

- AppBar
- Drawer
- Toolbar
- Box
- Grid
- Card
- Table
- Dialog
- Snackbar
- Icons

O layout foi desenvolvido para funcionar tanto em desktop quanto em dispositivos móveis.

---

# 📌 Funcionalidades Implementadas

## Login

- Autenticação via JWT
- Persistência da sessão
- Rotas protegidas

---

## Dashboard

- Tela inicial da aplicação

---

## Produtos

- Listagem de produtos

---

## Pedidos

- Cadastro de pedidos
- Seleção de cliente
- Seleção de produtos
- Definição de quantidade
- Endereço de entrega
- Consulta de pedidos

---

## Navegação

- Sidebar responsiva
- Header fixo
- Logout
- Navegação entre páginas

---

# 🌐 Comunicação com a API

A aplicação utiliza Axios para comunicação com o backend.

Exemplo de responsabilidades:

- Login
- Produtos
- Clientes
- Pedidos

Toda requisição autenticada utiliza o token JWT armazenado no Context API e LocalStorage.

---

# ▶️ Executando o Projeto

## Instalar dependências

```bash
npm install
```

## Executar em modo de desenvolvimento

```bash
npm run dev
```

## Gerar build

```bash
npm run build
```

## Visualizar build

```bash
npm run preview
```

---

# 🏛️ Arquitetura

O projeto segue uma arquitetura baseada em responsabilidades:

- Components
- Contexts
- Layouts
- Pages
- Routes
- Services
- Types

Essa organização facilita a manutenção, reutilização de componentes e escalabilidade da aplicação.

---

# 🔮 Próximas Melhorias

- Edição de pedidos
- Exclusão de pedidos
- Cadastro de produtos
- Dashboard com indicadores
- Paginação
- Filtros de pesquisa
- Tema Dark Mode
- Testes unitários
- Testes de integração

---

# 👨‍💻 Autor

**Rafael Macedo**

Desenvolvido para fins de estudo, prática e demonstração de conhecimentos em desenvolvimento Front-end utilizando React, TypeScript e Material UI, integrando uma API REST desenvolvida em Spring Boot.

GitHub:
https://github.com/RafaellMacedo

LinkedIn:
https://www.linkedin.com/in/rafaellmacedo/
