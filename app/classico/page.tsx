import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import PortfolioIdeShell from '../components/portfolio-ide-shell';
import AppProof from '../components/app-proof';
import LandingGallery from '../components/landing-gallery';
import { Reveal } from '../components/animations';
import { ArrowUpRight } from '../components/ui';
import RevealFailsafe from '../components/reveal-failsafe';
import FluxoAtendimento from '../components/fluxo-atendimento';

const featured = [
  {
    id: 'project-leadflow', n: '01', title: 'LeadFlow Engine', note: 'Backend · NestJS',
    description: 'Uma API recebe leads por webhook, valida os dados, organiza o trabalho no Redis e distribui oportunidades em rodízio. Em teste concorrente local, a diferença média entre vendedores foi de 2,2 leads.',
    stack: 'NestJS · Redis · BullMQ · Prisma · PostgreSQL',
    href: 'https://github.com/7Genesis/leadflow-engine', link: 'Explorar repositório',
    detail: 'Teste concorrente local no PostgreSQL 15: em 10 rodadas de 300 leads, com 10 simultâneos, FOR UPDATE SKIP LOCKED reduziu a diferença média entre quem mais e menos recebeu de 20,1 para 2,2 leads, comparado a FOR UPDATE. O comando npm run bench:rodizio, no repositório, repete a medição; os valores variam por máquina. A medição descreve esse teste, não tráfego de produção.',
    flow: [{ label: 'Entrada', value: 'Webhook' }, { label: 'Fila', value: 'Redis · BullMQ' }, { label: 'Entrega', value: 'Rodízio' }],
  },
  {
    id: 'project-atendimento-saae', n: '02', title: 'Atendimento SAAE', note: 'Produto em produção · Python',
    description: 'Atendimento por WhatsApp integrado ao GSAN. O chatbot consulta informações, evita solicitações duplicadas e transfere conversas à equipe com contexto.',
    stack: 'Python · Django · Celery · Redis · pytest',
    href: null, link: 'Projeto interno · código da equipe',
    detail: 'A conversa consulta informações no GSAN e pode seguir para a equipe sem perder o contexto do atendimento.',
    flow: [{ label: 'Canal', value: 'WhatsApp' }, { label: 'Consulta', value: 'GSAN' }, { label: 'Continuidade', value: 'Equipe' }],
  },
  {
    id: 'project-app-cidadao', n: '03', title: 'App do cidadão', note: 'Google Play · React Native',
    description: 'Reescrita do aplicativo de Flutter para React Native e TypeScript. Faturas, serviços e chamados em um app publicado na Google Play, hoje com quase 800 instalações e cerca de 500 usuários ativos por mês.',
    stack: 'React Native · Expo · TypeScript · 792 instalações',
    href: 'https://play.google.com/store/apps/details?id=com.saaejuazeiro.app', link: 'Ver na Google Play',
    detail: 'A reescrita modernizou a base do app e manteve em um só lugar as funções usadas pelos moradores.',
    flow: [{ label: 'Origem', value: 'Flutter' }, { label: 'Nova base', value: 'React Native' }, { label: 'Uso real', value: '792 instalações' }],
  },
];

const otherWork = [
  { id: 'project-coreacademy', title: 'CoreAcademy MeetPoint', kind: 'SaaS multi-tenant', href: 'https://novalab.me/meetpoint' },
  { id: 'project-creditflow', title: 'CreditFlow', kind: 'API · .NET · Clean Architecture', href: 'https://github.com/7Genesis/CreditFlow' },
  { id: 'project-stockflow', title: 'StockFlow', kind: 'Produto web · Next.js', href: 'https://stockflow-cyan.vercel.app' },
];

const webWork = [
  { title: 'NovaLab', kind: 'Site institucional', href: 'https://novalab.me/' },
];

const experience = [
  { period: '2024 — 2025', title: 'Consultor de Vendas', company: 'Grupo Batalha', text: 'Atendimento consultivo, gestão de pipeline no CRM e relacionamento com clientes. A experiência me ensinou a ouvir antes de propor uma solução.' },
  { period: '2025 — 2026', title: 'Assistente de Compras', company: 'Gráfica Copylan', text: 'Negociação com fornecedores, acompanhamento de pedidos e controles operacionais. Redução de cerca de 10% nos custos negociados.' },
  { period: '2026', title: 'Gestor de Tráfego Pago', company: 'NovaLab', text: 'Campanhas de aquisição com Meta Pixel, Conversion API e GTM. Rotina orientada por CPA, CPC, CTR e ROAS.' },
  { period: '2025 — atual', title: 'Desenvolvedor Backend', company: 'Projetos próprios e freelance', text: 'APIs, automações, produtos web e landing pages. Do levantamento do problema ao deploy e acompanhamento.' },
  { period: 'ago/2026 — atual', title: 'Estagiário de Desenvolvimento (manhã)', company: 'SAAE Juazeiro', text: 'Integrações em Python/Django com o GSAN, atendimento por WhatsApp e webchat com IA (LLM/RAG), colaboração em pull requests e app do cidadão em React Native na Google Play, hoje com quase 800 instalações e cerca de 500 usuários ativos por mês.' },
  { period: 'nov/2026 — atual', title: 'Desenvolvedor Backend e Full Stack Júnior (tarde)', company: 'Autocenter App', text: 'Atendimento por WhatsApp com IA integrado ao ERP de autocentros e autopeças, consulta de peças em estoque, encaminhamento por setor e painel de atendimento. NestJS, TypeScript, PostgreSQL e Redis.' },
];

const repositories = [
  ['finance-control-api', 'TypeScript', 'API financeira com PostgreSQL, JWT e dashboard Next.js.'],
  ['chatlab', 'Java', 'Hub de atendimento multi-tenant com Spring Boot e PostgreSQL.'],
  ['Sistema-de-Notifica-o-de-Falta-de-gua-por-Bairro', 'Python', 'Ocorrências de falta de água por bairro, com painel e mapa.'],
  ['tinder-pet', 'TypeScript', 'Protótipo de adoção de pets para ONGs.'],
  ['Industry-control-system', 'Java', 'Sugestão de produção com base no estoque e valor dos produtos.'],
  ['Ethan', 'Dart', 'Plataforma B2B de cotação e compras com validação de XML.'],
];

function FolioLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return <div className="folio-label"><span>{n}</span><span>{children}</span></div>;
}

export const metadata: Metadata = {
  title: "Genesis Melo | Portfólio clássico",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function Portfolio() {
  return (
    <div className="portfolio-folio">
      <RevealFailsafe />
      <PortfolioIdeShell>
      <section id="inicio" className="folio-welcome">
        <div className="folio-welcome__eyebrow"><span>README.md</span><span>01 · PERFIL</span></div>
        <div className="folio-welcome__body">
          <div>
            <p className="folio-welcome__comment"># Olá, eu sou</p>
            <h1>Genesis<br /><i>Melo.</i></h1>
            <p className="folio-welcome__role">Desenvolvedor Backend e Full Stack Júnior</p>
            <p className="folio-welcome__intro">Construo APIs, integrações e produtos web e mobile. Gosto de entender o problema, organizar o fluxo e entregar software que funciona no dia a dia.</p>
            <div className="folio-welcome__actions">
              <a href="#projetos">Ver projetos <ArrowUpRight /></a>
              <a href="https://www.linkedin.com/in/genesis-melo/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
            </div>
          </div>
          <FluxoAtendimento />
        </div>
        <div className="folio-welcome__footer"><span>Full Stack · Backend em destaque</span><span>Juazeiro, Bahia · Brasil</span><a href="#sobre">Leia o README ↓</a></div>
      </section>

      <section id="sobre" className="folio-intro">
        <div className="folio-origin" aria-label="A trajetória de Genesis: pessoas, processos e tecnologia">
          <span className="folio-origin__index">CAMPO DE ESTUDO · 01</span>
          <div className="folio-origin__drawing" aria-hidden="true">
            <svg viewBox="0 0 440 420" role="presentation">
              <path d="M54 98 C152 38 157 204 242 180 S311 98 385 136 C441 164 390 264 313 254 S221 209 183 288 C146 366 86 334 54 280" />
              <path className="folio-origin__thread folio-origin__thread--thin" d="M66 103 C155 53 161 215 241 191 S316 111 374 144 C423 173 383 249 313 242 S219 218 174 292 C140 349 98 327 65 276" />
              <circle cx="54" cy="98" r="8" /><circle cx="242" cy="180" r="8" /><circle cx="313" cy="254" r="8" /><circle cx="54" cy="280" r="8" />
            </svg>
            <span className="folio-origin__label folio-origin__label--one">pessoas</span>
            <span className="folio-origin__label folio-origin__label--two">processos</span>
            <span className="folio-origin__label folio-origin__label--three">software</span>
          </div>
          <span className="folio-origin__caption">Do atendimento à arquitetura.<br />O fio sempre foi entender como as coisas funcionam.</span>
        </div>
        <div className="folio-intro__copy">
          <FolioLabel n="01">De onde eu venho</FolioLabel>
          <Reveal>
            <h2>Antes do código, <i>o problema.</i></h2>
            <p className="folio-intro__lead">Passei por vendas, compras e marketing antes de encontrar na tecnologia uma forma de resolver as coisas que eu via de perto.</p>
            <p>Hoje curso Ciência da Computação na Estácio. No SAAE de Juazeiro, de manhã, e na Autocenter App, à tarde, trabalho em sistemas em produção usados por moradores, clientes e equipes de atendimento. Gosto de entender o fluxo inteiro: quem precisa, o que acontece com os dados e como saber se a solução funcionou.</p>
          </Reveal>
          <div className="folio-intro__facts">
            <div><strong>792</strong><span>instalações no app do cidadão</span></div>
            <div><strong>8 mil</strong><span>linhas migradas de Dart</span></div>
            <div><strong>10+</strong><span>repositórios públicos</span></div>
          </div>
        </div>
      </section>

      <section id="projetos" className="folio-projects">
        <div className="folio-section-head">
          <FolioLabel n="02">Trabalho selecionado</FolioLabel>
          <Reveal><h2>Software em uso.<br /><i>Problemas resolvidos.</i></h2></Reveal>
        </div>

        <div className="folio-project-list">
          {featured.map((project) => (
            <article className="folio-project" id={project.id} key={project.n}>
              <span className="folio-project__number">{project.n}</span>
              <div className="folio-project__main">
                <span className="folio-project__note">{project.note}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="folio-project__bottom">
                  <span>{project.stack}</span>
                  {project.href ? <a href={project.href} target="_blank" rel="noreferrer">{project.link}<ArrowUpRight /></a> : <span className="folio-private">{project.link}</span>}
                </div>
                <details className="folio-project__details">
                  <summary><span>Ver por dentro</span><small>3 etapas</small><i aria-hidden="true">+</i></summary>
                  <div className="folio-project__detail-body">
                    <p>{project.detail}</p>
                    <ol>
                      {project.flow.map((step) => <li key={step.label}><small>{step.label}</small><strong>{step.value}</strong></li>)}
                    </ol>
                  </div>
                </details>
              </div>
              <div className="folio-project__gesture" aria-hidden="true">
                {project.n === '01' ? (
                  <div className="projeto-visual projeto-visual--fila">
                    <span className="projeto-visual__legenda">PIPELINE · DISTRIBUIÇÃO</span>
                    <span className="gesture-flow"><i>webhook</i><b>→</b><i>fila</i><b>→</b><i>vendedor</i></span>
                    <span className="projeto-visual__rodape"><i /> evento recebido <i /> tarefa processada <i /> lead atribuído</span>
                  </div>
                ) : project.n === '02' ? (
                  <div className="projeto-visual projeto-visual--saae">
                    <span className="projeto-visual__legenda">ATENDIMENTO · SAAE</span>
                    <span className="gesture-chat"><i>“segunda via”</i><b>↗</b><i>GSAN</i></span>
                    <span className="projeto-visual__transferencia"><i /> contexto preservado <b>→</b> equipe assume</span>
                    <span className="projeto-visual__rodape">WHATSAPP <span>·</span> DJANGO <span>·</span> ATENDIMENTO HUMANO</span>
                  </div>
                ) : (
                  <div className="projeto-visual projeto-visual--app">
                    <span className="projeto-visual__legenda">APP DO CIDADÃO · GOOGLE PLAY</span>
                    <div className="projeto-visual__app-cena">
                      <figure className="projeto-visual__aparelho">
                        <Image src="/evidence/saae-inicio.jpg" alt="" width={230} height={500} sizes="120px" />
                      </figure>
                      <div><strong>792</strong><span>instalações no app</span><i>Flutter <b>→</b> React Native</i></div>
                    </div>
                    <span className="projeto-visual__rodape">FATURAS <span>·</span> SERVIÇOS <span>·</span> CHAMADOS</span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <AppProof />
        <LandingGallery />

        <div className="folio-indexes">
          <div>
            <span className="folio-indexes__heading">Outros sistemas</span>
            {otherWork.map((item) => <a id={item.id} key={item.title} href={item.href} target="_blank" rel="noreferrer"><span>{item.title}</span><small>{item.kind}</small><ArrowUpRight /></a>)}
          </div>
          <div>
            <span className="folio-indexes__heading">Web para clientes</span>
            {webWork.map((item) => <a key={item.title} href={item.href} target="_blank" rel="noreferrer"><span>{item.title}</span><small>{item.kind}</small><ArrowUpRight /></a>)}
          </div>
        </div>
      </section>

      <section id="stack" className="folio-stack">
        <div className="folio-stack__intro">
          <FolioLabel n="03">Ferramentas</FolioLabel>
          <Reveal><h2>O que uso<br />para <i>fazer acontecer.</i></h2></Reveal>
        </div>
        <div className="folio-stack__columns">
          <div><span>01 / SERVIÇOS</span><h3>Backend</h3><p>Python · Django · Node.js · NestJS · APIs REST · LLM/RAG · JWT</p></div>
          <div><span>02 / DADOS</span><h3>Persistência</h3><p>PostgreSQL · Redis · Prisma · SQL · Celery · BullMQ</p></div>
          <div><span>03 / PRODUTO</span><h3>Aplicações</h3><p>TypeScript · React · React Native · Expo · Next.js · Docker</p></div>
        </div>
      </section>

      <section id="percurso" className="folio-career">
        <div className="folio-career__head">
          <FolioLabel n="04">Percurso</FolioLabel>
          <Reveal><h2>Uma coisa levou<br />à <i>outra.</i></h2></Reveal>
          <p>Atender pessoas me levou a entender processos. Entender processos me levou a automatizá-los.</p>
        </div>
        <div className="folio-timeline">
          {experience.map((item, index) => (
            <article key={item.title}>
              <span className="folio-timeline__index">0{index + 1}</span>
              <span className="folio-timeline__period">{item.period}</span>
              <div><h3>{item.title}</h3><span>{item.company}</span></div>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="folio-study">
          <span>EM PARALELO</span>
          <div><strong>Ciência da Computação</strong><small>Estácio · cursando</small></div>
          <div><strong>Análise de Dados</strong><small>EBAC · em andamento</small></div>
          <div><strong>Power BI · Excel Avançado</strong><small>Data Science Academy · concluído</small></div>
          <div><strong>AWS Cloud Quest: Cloud Practitioner</strong><small>AWS Skill Builder · concluído · <a href="https://www.credly.com/badges/81c82451-8407-4a58-8b8e-9325bb57b01c/public_url" target="_blank" rel="noopener noreferrer">badge Credly</a></small></div>
        </div>
      </section>

      <section id="github" className="folio-github">
        <div className="folio-github__head"><FolioLabel n="05">Caderno aberto</FolioLabel><Reveal><h2>Outras coisas<br />que <i>construí.</i></h2></Reveal></div>
        <div className="folio-repos">
          {repositories.map(([name, language, description]) => (
            <a key={name} href={`https://github.com/7Genesis/${name}`} target="_blank" rel="noreferrer"><span>{language}</span><strong>{name}</strong><p>{description}</p><ArrowUpRight /></a>
          ))}
        </div>
        <a className="folio-all-repos" href="https://github.com/7Genesis?tab=repositories" target="_blank" rel="noreferrer">Ver todos os repositórios <ArrowUpRight /></a>
      </section>

      <footer id="contato" className="folio-footer">
        <FolioLabel n="06">Próxima conversa</FolioLabel>
        <div className="folio-footer__content"><h2>Tem um problema<br />interessante?</h2><a href="https://wa.me/5574998055726?text=Ol%C3%A1%20Genesis%2C%20vim%20pelo%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%21" target="_blank" rel="noreferrer">Me conta. <ArrowUpRight /></a></div>
        <div className="folio-footer__bottom"><span>Genesis Melo · Desenvolvedor Backend e Full Stack Júnior</span><div><a href="https://www.linkedin.com/in/genesis-melo/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/7Genesis" target="_blank" rel="noreferrer">GitHub</a><a href="https://wa.me/5574998055726" target="_blank" rel="noreferrer">WhatsApp</a><a href="mailto:genesis.melo4398@hotmail.com">genesis.melo4398@hotmail.com</a><span>© {new Date().getFullYear()}</span></div></div>
      </footer>
      </PortfolioIdeShell>
    </div>
  );
}
