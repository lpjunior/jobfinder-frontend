# Jobfinder Frontend

## Introdução
O Jobfinder Frontend é uma aplicação de página única desenvolvida com Angular para consultar e administrar vagas de emprego. Ele consome um backend REST localizado em `/api` e utiliza autenticação baseada em JSON Web Tokens (JWT) para proteger operações que alteram dados.

## Componentes do projeto
- **`src/app/auth`** – módulo responsável pelo processo de autenticação e pelo componente de login.
- **`src/app/core`** – serviços de infraestrutura, guardas de rota e interceptadores HTTP.
- **`src/app/jobs`** – componentes para listagem, criação e edição de vagas.
- **`src/app/shared`** – recursos compartilhados, como componentes utilitários e pipes.
- **`src/app`** – módulo raiz da aplicação e configuração de rotas.
- **`public`** – arquivos estáticos utilizados em tempo de execução.
- **`proxy.conf.json`** – configuração de proxy utilizada durante o desenvolvimento para redirecionar as requisições `/api` ao servidor backend.

## Recursos utilizados
- **Angular** – framework principal para construção da SPA.
- **TypeScript** – linguagem de programação que adiciona tipagem estática ao JavaScript.
- **Angular Material** – biblioteca de componentes visuais padronizados.
- **RxJS** – biblioteca reativa para manipulação de fluxos assíncronos.
- **Karma e Jasmine** – ferramentas de teste unitário.
- **Sass** – pré-processador de CSS para estilização avançada.
- **JSON Web Token (JWT)** – mecanismo de autenticação e autorização.

## Execução do projeto
1. **Pré-requisitos**
   - Node.js 18 ou superior e npm.
   - Backend executando em `http://localhost:8080`.

2. **Instalação das dependências**
   ```bash
   npm install
   ```

3. **Execução em ambiente de desenvolvimento**
   ```bash
   npm start
   ```
   O aplicativo será disponibilizado em `http://localhost:4200` e as chamadas para `/api` serão encaminhadas automaticamente ao backend.

4. **Geração do build de produção**
   ```bash
   npm run build
   ```
   Os arquivos compilados serão gerados no diretório `dist/`.

5. **Execução dos testes**
   ```bash
   npm test
   ```
   Os testes utilizam Karma e Jasmine e requerem um navegador Chrome instalado no sistema.
