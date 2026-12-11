# DevSystem Web

Aplicação web em **React** com tela de login, navegação entre páginas e listagem paginada de pessoas consumindo uma API REST simulada.

## Funcionalidades

- Login com validação de usuário e senha contra a API e alertas com React Toastify
- Navegação entre páginas com React Router (início, sobre, área logada e pessoas)
- Listagem de pessoas em tabela com **paginação** feita no front-end
- Estilização com **Sass** organizada em variáveis, mixins e estilos por página
- API simulada com JSON Server, consumida com Axios

## Tecnologias

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-CC6699?style=flat&logo=sass&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat&logo=axios&logoColor=white)

React 19, Vite, React Router, Axios, Sass, React Toastify e JSON Server.

## Como rodar

O código fica na pasta `devsystem/`.

```bash
cd devsystem
npm install

# terminal 1: API simulada na porta 3000
npx json-server db.json --port 3000

# terminal 2: aplicação
npm run dev
```

Acesse o endereço mostrado pelo Vite (normalmente `http://localhost:5173`). O usuário de teste está no arquivo `db.json`.

## Autor

Fabricio Conceição Silva · [LinkedIn](https://www.linkedin.com/in/fabricio-concei%C3%A7%C3%A3o-silva-3831292b8) · [GitHub](https://github.com/Fabiz2)
