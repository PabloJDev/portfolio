# 🧑‍💻 Pablo Jorge — Portfólio

Portfólio pessoal moderno e responsivo desenvolvido como projeto de apresentação profissional. Construído do zero com foco em boas práticas de desenvolvimento front-end, design imersivo e experiência de usuário fluida.

🔗 **[Ver projeto](https://pablo-santos.vercel.app/)** · 💼 **[LinkedIn](https://linkedin.com/in/pablo-jorge07)** · 🐙 **[GitHub](https://github.com/PabloJDev)**

---

## 🎯 Sobre o Projeto

Este portfólio foi criado para apresentar minha trajetória, projetos e habilidades como desenvolvedor frontend em formação. O design foi pensado para transmitir personalidade e profissionalismo, com uma estética dark, tipografia marcante e animações que guiam o olhar do visitante.

O projeto simula um fluxo real de trabalho: do planejamento visual até a entrega final, passando por componentização, tipagem e boas práticas de código.

### O que o portfólio tem

- **Navbar** responsiva com menu hambúrguer animado no mobile e efeito de scroll
- **Hero** com efeito de digitação animado e indicador de disponibilidade para estágio
- **Sobre** com bloco de código estilizado apresentando o perfil
- **Projetos** com cards animados, destaque para projeto principal e status de desenvolvimento
- **Skills** com barras de progresso que animam ao entrar na tela via `IntersectionObserver`
- **Contato** com links diretos para email, LinkedIn e GitHub

---

## 🚀 Tecnologias

| Tecnologia | Uso |
|---|---|
| [Next.js 15](https://nextjs.org/) | Framework React com App Router |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [Tailwind CSS v4](https://tailwindcss.com/) | Estilização utility-first com tokens customizados |

---

## 🧠 Conceitos praticados

Cada seção do portfólio introduziu ou reforçou um conceito específico:

- **Componentização** — cada seção é um componente independente com responsabilidade única
- **TypeScript** — tipagem de dados e props em todo o projeto
- **`useState` + `useEffect`** — efeito de digitação animado no Hero com limpeza de timer
- **`useRef` + `IntersectionObserver`** — animação das barras de skill ativada ao rolar a página
- **Mobile-first** — layout responsivo adaptado para todos os tamanhos de tela
- **Separação de dados** — todo o conteúdo do portfólio vive em `lib/data.ts`, separado do visual
- **CSS custom properties** — tokens de cor e tipografia definidos no Tailwind v4 via `@theme`

---

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx        # Fontes, metadata e estrutura raiz
│   ├── page.tsx          # Página principal — importa e organiza as seções
│   └── globals.css       # Estilos globais, tokens e animações (Tailwind v4)
├── components/
│   ├── Navbar.tsx        # Barra de navegação com menu mobile
│   ├── Hero.tsx          # Seção principal com efeito de digitação
│   ├── About.tsx         # Apresentação com bloco de código estilizado
│   ├── Projects.tsx      # Cards de projetos com destaque
│   ├── Skills.tsx        # Barras de habilidades animadas
│   └── Contact.tsx       # Seção de contato e footer
└── lib/
    └── data.ts           # Dados do portfólio (projetos, skills, info pessoal)
```

---

## 🎨 Design

A identidade visual foi construída com uma estética **dark e imersiva**, com blobs de gradiente animados no fundo, textura de ruído sutil e tipografia expressiva.

| Token | Cor | Uso |
|---|---|---|
| `bg` | `#0a0a0f` | Fundo principal |
| `surface` | `#111118` | Fundo de seções alternadas |
| `card` | `#16161f` | Cards e elementos elevados |
| `accent` | `#6c63ff` | Cor primária — destaques e CTAs |
| `accent-2` | `#ff6584` | Gradientes e detalhes secundários |
| `accent-3` | `#43e97b` | Status, badges e terceiro acento |

**Fontes:**
- **Syne** — display, títulos e logo
- **DM Sans** — corpo de texto
- **JetBrains Mono** — labels, tags e blocos de código

---

## 💻 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/PabloJDev/portfolio.git

# Entre na pasta
cd portfolio

# Instale as dependências
npm install

# Rode o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

---

## 📌 Status

✔️ **Concluido** 

- [x] Setup do projeto (Next.js + TypeScript + Tailwind v4)
- [x] Navbar responsiva com menu mobile
- [x] Hero com efeito de digitação
- [x] Seção Sobre
- [x] Seção Projetos
- [x] Seção Skills com animação
- [x] Seção Contatos

---

## 👨‍💻 Autor

Desenvolvido por **Pablo Jorge**, estudante de Análise e Desenvolvimento de Sistemas (ADS) na Uninassau — Recife, PE.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-pablo--jorge07-blue?style=flat&logo=linkedin)](https://linkedin.com/in/pablo-jorge07)
[![GitHub](https://img.shields.io/badge/GitHub-PabloJDev-gray?style=flat&logo=github)](https://github.com/PabloJDev)
