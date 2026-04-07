export const portfolioData = {
  name: "Pablo Santos",
  role: "Dev Frontend",
  tagline: "Construindo interfaces que importam.",
  bio: "Desenvolvedor Front-end especializado em React, Next.js e Tailwind CSS. Crio interfaces modernas, rápidas e responsivas com foco em performance e experiência do usuário.",
  location: "Recife, PE — Brasil",
  email: "pablodosantos2007@gmail.com",
  github: "https://github.com/PabloJDev",
  linkedin: "https://linkedin.com/in/pablo-jorge07",

  skills: [
    { name: "React", level: 0.78, category: "Frontend" },
    { name: "TypeScript", level: 0.72, category: "Frontend" },
    { name: "Next.js", level: 0.68, category: "Frontend" },
    { name: "Tailwind CSS", level: 0.82, category: "Frontend" },
    { name: "JavaScript ES6+", level: 0.85, category: "Core" },
    { name: "NestJS", level: 0.55, category: "Backend" },
    { name: "Git & GitHub", level: 0.75, category: "Tools" },
    { name: "HTML & CSS", level: 0.9, category: "Core" },
  ],

  projects: [
    {
      id: 1,
      title: "Barbearia Nobre",
      description:
        "Landing page para barbearia com estética Vintage/Clássica — tons escuros, detalhes dourados e tipografia cuidadosa. Projeto de portfólio com foco em design e animações suaves.",
      tags: ["Next.js", "TypeScript", "Tailwind v4"],
      accent: "#c9a84c",
      status: "Em desenvolvimento",
      github: "https://github.com/PabloJDev",
      featured: true,
    },
    {
      id: 2,
      title: "Pacientes API",
      description:
        "API REST construída com NestJS explorando arquitetura em três camadas (Controller, Service, Model). Projeto de aprendizado com foco em boas práticas de backend.",
      tags: ["NestJS", "TypeScript", "REST API"],
      accent: "#6c63ff",
      status: "Concluído",
      github: "https://github.com/PabloJDev/paciente-api",
      featured: false,
    },
    {
      id: 3,
      title: "Simulador de Bolsa de Valores",
      description:
        "Simulador de mercado de ações desenvolvido em equipe. Responsável pelo formulario frontend completo, utilizando React e TypeScript aprendidos durante o projeto.",
      tags: ["React", "TypeScript", "Team Project"],
      accent: "#43e97b",
      status: "Em Desenvolvimento",
      github: "https://github.com/dbfcode/bolsa-Next.js-React.js-front-end",
      featured: false,
    },
  ],

  experience: [
    {
      period: "2025 — presente",
      title: "Estudante de Análise e Desenvolvimento de Sistemas",
      company: "Uninassau",
      description:
        "3º semestre de Análise e Desenvolvimento de Sistemas. Desenvolvendo projetos práticos com React, TypeScript, Next.js e NestJS paralelamente ao currículo acadêmico.",
    },
  ],

  stack: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "NestJS",
    "JavaScript",
    "Git",
    "Figma",
    "HTML",
    "CSS",
    "REST APIs",
    "Node.js",
  ],
};
