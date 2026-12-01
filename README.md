# 💇‍♀️ AgendaPro Web — Portal de Agendamento Online

Interface web pública desenvolvida com **Next.js**, **React**, **TypeScript** e **Tailwind CSS** para o ecossistema **AgendaPro**. A aplicação permite que clientes de salão de beleza visualizem os serviços disponíveis (com preços e durações dinâmicas) e realizem agendamentos online em tempo real.

🔗 **Acesse o projeto no ar:** agendapro-web-six.vercel.app

---

## 🌐 Ecossistema AgendaPro

Este projeto faz parte de uma arquitetura completa (Full-Stack & Mobile) integrada a um único banco de dados **PostgreSQL (Neon)** na nuvem:

* 🖥️ **Front-end Web (Este repositório):** Portal público do cliente em Next.js + React.
* ⚙️ **Back-end (API RESTful):** [://github.com](https://://github.com) — Servidor Node.js, Express e Prisma ORM com regras de negócio e bloqueio de conflitos de horário.
* 📱 **Aplicativo Mobile:** [://github.com-mobile](https://://github.com-mobile) — Painel do profissional em React Native (Expo) para gestão diária, conclusão e exclusão de atendimentos.

---

## ✨ Funcionalidades

* **Catálogo Dinâmico de Serviços:** Carregamento automático dos serviços cadastrados no banco de dados, exibindo nome, valor e tempo de duração.
* **Agendamento Online:** Formulário intuitivo com validação de campos (nome, WhatsApp/telefone, serviço, data e horário) integrado via `POST` à API RESTful.
* **Acompanhamento em Tempo Real:** Listagem atualizada dos horários agendados com indicadores visuais de status (`Agendado`, `Concluído`).
* **Design Responsivo:** Interface adaptada para celulares, tablets e computadores utilizando Tailwind CSS.

---

## 🛠️ Tecnologias Utilizadas

* **[Next.js](https://nextjs.org)** (App Router)
* **[React](https://react.dev)** (Hooks: `useState`, `useEffect`, `useCallback`)
* **[TypeScript](https://typescriptlang.org)**
* **[Tailwind CSS](https://tailwindcss.com)**
* **[Vercel](https://vercel.com)** (Deploy contínuo)

---

## 🚀 Como rodar o projeto localmente

### 1. Clone o repositório
```bash
git clone https://://github.com-web.git
cd agendapro-web
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Crie um arquivo `.env.local` na raiz do projeto e adicione a URL da API do AgendaPro:
```env
NEXT_PUBLIC_API_URL=https://vercel.app
```

### 4. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para visualizar a aplicação.

---

## 👩‍💻 Desenvolvido por

**Ingrid Ferdinando**  
* GitHub: [@ingrid1322](https://github.com)
* LinkedIn: [://linkedin.com](https://://linkedin.com)
