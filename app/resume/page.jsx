import Link from "next/link"
import {
  FiArrowUpRight,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiDownload,
  FiExternalLink,
  FiLayers,
  FiMessageCircle,
} from "react-icons/fi"

export const metadata = {
  title: { absolute: "Currículo | Experiência, formação e competências" },
  description:
    "Conheça a experiência profissional, formação acadêmica, projetos e competências de Albérico José de Albuquerque Junior.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Currículo | Albérico Júnior",
    description:
      "Experiência profissional, formação acadêmica, projetos e competências de Albérico Júnior, desenvolvedor Front-end e Mobile em Recife/PE.",
    url: "/resume",
    locale: "pt_BR",
    type: "profile",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Albérico Júnior — Desenvolvedor Front-end & Mobile" }],
  },
  twitter: { card: "summary_large_image", title: "Currículo | Albérico Júnior", images: ["/og-image.jpg"] },
}

const experience = [
  {
    company: "UNINASSAU",
    role: "Assistente de EAD",
    period: "Dez/2025 – Atual",
    details: [
      "Suporte técnico no ambiente virtual de aprendizagem e resolução de problemas em plataformas digitais.",
      "Apoio operacional e administrativo direto à coordenação acadêmica.",
      "Atuação em equipe ágil, com foco em eficiência de processos e qualidade no atendimento.",
    ],
  },
  {
    company: "Atesteme",
    role: "Desenvolvedor Front-End (Freelancer)",
    period: "Out/2024 – Dez/2024",
    details: [
      "Implementei melhorias na página do cliente, com interface moderna, responsiva e acessível usando HTML, CSS, JavaScript e React.",
      "Desenvolvi uma landing page de teste de perguntas e respostas.",
      "Realizei prototipação no Figma e apliquei boas práticas de UX/UI.",
    ],
  },
  {
    company: "G Bombons",
    role: "Balconista Administrativo",
    period: "Jul/2014 – Dez/2022",
    details: [
      "Atendimento ao cliente e operação de sistema de gestão.",
      "Melhoria no controle de estoque e nos fluxos internos.",
    ],
  },
]

const education = [
  {
    institution: "UNIFG",
    course: "Bacharelado em Sistemas de Informação",
    period: "Cursando — conclusão prevista para 2027",
  },
  {
    institution: "Secretaria de Educação de Pernambuco",
    course: "Técnico em Desenvolvimento de Sistemas",
    period: "Concluído em 2021",
  },
  {
    institution: "IBGM",
    course: "Tecnólogo em Gestão de Recursos Humanos",
    period: "Concluído em 2013",
  },
]

const skills = [
  {
    category: "Front-End",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Inteligência Artificial",
    items: [
      "IA generativa",
      "LLMs (arquiteturas e treinamento)",
      "Agentes de IA",
      "Engenharia de prompt",
      "React com IA",
    ],
  },
  { category: "Mobile", items: ["React Native"] },
  { category: "Back-End e Dados", items: ["Node.js", "API REST", "SQL", "MongoDB"] },
  { category: "Design", items: ["Figma", "UX/UI Design", "Design Responsivo"] },
  { category: "Ferramentas", items: ["Git", "GitHub", "Terminal"] },
  { category: "Cloud e outras linguagens", items: ["AWS (fundamentos)", "Python"] },
]

const projects = [
  {
    name: "UpFit – App Fitness",
    stack: "React Native · Node.js · MongoDB",
    description:
      "Aplicativo mobile para gerenciamento de treinos, com login, cadastro de exercícios e acompanhamento de progresso. Possui interface moderna e back-end próprio com MongoDB.",
    github: "https://github.com/AlbericoJr/UpFit",
  },
  {
    name: "GYM – Website para Academia",
    stack: "React · Vite · Tailwind CSS · React Router",
    description:
      "Site responsivo com identidade visual dark fitness, múltiplas páginas, planos com alternância mensal/anual, calculadora de IMC e formulário de contato acessível. Inclui testes unitários, CI com GitHub Actions e deploy na Vercel.",
    github: "https://github.com/AlbericoJr/GYM",
    live: "https://gym-academia.vercel.app/",
  },
  {
    name: "Nova – Agência de Design Inteligente",
    stack: "React · Tailwind CSS",
    description: "Site institucional responsivo para uma agência de design, com interface moderna.",
    github: "https://github.com/AlbericoJr/Nova",
    live: "https://nova-psi-pied.vercel.app/",
  },
  {
    name: "Brainwave",
    stack: "React · Tailwind CSS",
    description: "Aplicação web com interface responsiva.",
    github: "https://github.com/AlbericoJr/Brainwave",
    live: "https://brainwave-rho-ten.vercel.app/",
  },
]

const courses = [
  "Santander 2026 – AI React Front-end · DIO · 2026",
  "Projeto Final: Solução Inteligente com Agentes de IA · DIO · 2026",
  "Educador Financeiro Inteligente com React e IA Generativa · DIO · 2026",
  "Arquiteturas e Estruturas de LLMs · DIO · 2026",
  "Processos de Treinamento de LLMs · DIO · 2026",
  "Fundamentos da IA Moderna: ML, LLMs, IA Generativa e Agentes · DIO · 2026",
  "Dev com IA: Fundamentos de IA Generativa · Rocketseat · 2026",
  "Engenharia de Prompt · Rocketseat · 2026",
  "Inteligência Artificial e Computacional · FIAP · 2025",
  "Engenharia de Software · FIAP · 2025",
]

const softSkills = [
  "Raciocínio lógico e resolução de problemas",
  "Organização e proatividade",
  "Comunicação clara e empatia com o usuário",
  "Trabalho em equipe com foco em agilidade",
]

function SectionTitle({ icon: Icon, children }) {
  return (
    <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold">
      <Icon className="shrink-0 text-accent" aria-hidden="true" />
      {children}
    </h2>
  )
}

export default function Resume() {
  return (
    <main id="conteudo" className="site-shell py-14 sm:py-20">
      <header className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Currículo profissional
        </p>
        <h1 className="h2 mt-3">Albérico José de Albuquerque Junior</h1>
        <p className="mt-3 text-lg font-semibold text-white/85">
          Desenvolvedor Front-End · React · TypeScript · React Native
        </p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/65">
          <span>Recife/PE</span>
          <a className="inline-flex min-h-6 items-center py-1 transition-colors hover:text-accent" href="https://wa.me/5581985011100" target="_blank" rel="noopener noreferrer">
            (81) 98501-1100 (WhatsApp)
          </a>
          <a className="inline-flex min-h-6 items-center py-1 transition-colors hover:text-accent" href="mailto:alberico14@live.com">
            alberico14@live.com
          </a>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="https://www.linkedin.com/in/alberico-junior/"
            target="_blank"
            rel="noopener noreferrer"
            className="site-link"
          >
            LinkedIn <FiExternalLink aria-hidden="true" />
          </a>
          <a
            href="https://github.com/AlbericoJr"
            target="_blank"
            rel="noopener noreferrer"
            className="site-link"
          >
            GitHub <FiExternalLink aria-hidden="true" />
          </a>
          <a
            href="mailto:alberico14@live.com"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            Contato <FiMessageCircle aria-hidden="true" />
          </a>
        </div>
      </header>

      <section aria-labelledby="profile-title" className="site-card mt-10 p-6 sm:p-8">
        <h2 id="profile-title" className="flex items-center gap-3 text-xl font-bold">
          <FiLayers className="text-accent" aria-hidden="true" />
          Perfil profissional
        </h2>
        <p className="mt-4 max-w-4xl leading-8 text-white/70">
          Desenvolvedor Front-End com base sólida em React, TypeScript, Next.js e Tailwind CSS,
          e experiência em mobile com React Native e back-end com Node.js. Crio interfaces
          responsivas e acessíveis, com foco em UX/UI e prototipação no Figma. Vindo da área de
          RH, uno visão de negócio, organização e comunicação clara à entrega técnica, com foco
          em resultado e experiência do usuário.
        </p>
      </section>

      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="experience-title">
          <SectionTitle icon={FiBriefcase}>
            <span id="experience-title">Experiência profissional</span>
          </SectionTitle>
          <ol className="space-y-5">
            {experience.map((item) => (
              <li key={item.company} className="site-card p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {item.period}
                </p>
                <h3 className="mt-2 text-lg font-bold">{item.role}</h3>
                <p className="mt-1 text-sm text-white/60">{item.company}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-white/70">
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="education-title">
          <SectionTitle icon={FiBookOpen}>
            <span id="education-title">Formação acadêmica</span>
          </SectionTitle>
          <ol className="space-y-5">
            {education.map((item) => (
              <li key={item.institution} className="site-card p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {item.period}
                </p>
                <h3 className="mt-2 text-lg font-bold">{item.course}</h3>
                <p className="mt-1 text-sm text-white/60">{item.institution}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section aria-labelledby="projects-title" className="mt-16">
        <SectionTitle icon={FiCode}>
          <span id="projects-title">Projetos em destaque</span>
        </SectionTitle>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.name} className="site-card flex flex-col p-6">
              <h3 className="text-lg font-bold">{project.name}</h3>
              <p className="mt-2 text-xs font-medium text-accent">{project.stack}</p>
              <p className="mt-4 flex-1 text-sm leading-7 text-white/70">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-4 border-t border-white/10 pt-4 text-sm">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center gap-2 py-1 font-semibold text-white/80 transition-colors hover:text-accent"
                >
                  Código <FiExternalLink aria-hidden="true" />
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-6 items-center gap-2 py-1 font-semibold text-white/80 transition-colors hover:text-accent"
                  >
                    Demonstração <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm text-white/55">
          Mais projetos e códigos estão disponíveis no{" "}
          <a
            href="https://github.com/AlbericoJr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-6 items-center py-1 text-accent underline underline-offset-4 hover:text-white"
          >
            GitHub
          </a>{" "}
          e na página de projetos do portfólio.
        </p>
      </section>

      <section aria-labelledby="skills-title" className="mt-16">
        <SectionTitle icon={FiCode}>
          <span id="skills-title">Competências técnicas</span>
        </SectionTitle>
        <div className="grid gap-5 md:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category} className="site-card p-6">
              <h3 className="mb-4 text-lg font-semibold">{group.category}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/15 bg-primary px-3 py-2 text-sm text-white/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="courses-title">
          <SectionTitle icon={FiBookOpen}>
            <span id="courses-title">Cursos e certificações</span>
          </SectionTitle>
          <ul className="site-card space-y-3 p-6 text-sm leading-6 text-white/70">
            {courses.map((course) => (
              <li key={course} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
                {course}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-white/60">
            Mais de 200 certificados concluídos na DIO e na Rocketseat; acima, os mais relevantes
            para desenvolvimento com IA.
          </p>
        </section>

        <section aria-labelledby="soft-skills-title">
          <SectionTitle icon={FiMessageCircle}>
            <span id="soft-skills-title">Competências comportamentais</span>
          </SectionTitle>
          <ul className="site-card space-y-4 p-6 text-sm leading-7 text-white/70">
            {softSkills.map((skill) => (
              <li key={skill} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {skill}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-14 flex flex-wrap gap-3">
        <Link href="/work" className="site-link">
          Conhecer todos os projetos <FiArrowUpRight aria-hidden="true" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-xl border border-white/25 px-6 py-3 transition-colors hover:border-accent hover:text-accent"
        >
          Entrar em contato
        </Link>
      </div>
    </main>
  )
}
