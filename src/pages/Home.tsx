import { FaCode, FaHeart } from "react-icons/fa";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiBookOpen,
  FiCheck,
  FiClock,
  FiGithub,
  FiMail,
  FiMonitor,
  FiPhoneCall,
} from "react-icons/fi";

import Tetheus from "../assets/updated-tetheus.png";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Header from "../components/Header";
import type { PostitTone, Skill } from "../components/Postit";
import Postit from "../components/Postit";
import Project from "../components/Project";
import Resume from "../components/Resume";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import Testimonials from "../components/Testimonials";
import styles from "../styles/Home.module.scss";

type SkillGroup = {
  title: string;
  tone: PostitTone;
  rotation: number;
  todo?: boolean;
  items: Skill[];
};

type ProjectData = {
  title: string;
  repository: string;
  imgUrl: string;
  techs: string[];
  description: string;
};

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "CORE",
    tone: "yellow",
    rotation: -2.2,
    items: [
      { label: "JavaScript", learned: true },
      { label: "React", learned: true },
      { label: "Node.js", learned: true },
      { label: "HTML5", learned: true },
      { label: "CSS3", learned: true },
    ],
  },
  {
    title: "STACK",
    tone: "lilac",
    rotation: 1.8,
    items: [
      { label: "TypeScript", learned: true, favorite: true },
      { label: "NextJS", learned: true },
      { label: "PostgreSQL", learned: true },
      { label: "Express", learned: true },
      { label: "Socket.io", learned: true },
    ],
  },
  {
    title: "DADOS & TESTES",
    tone: "mint",
    rotation: -1.6,
    items: [
      { label: "Jest", learned: true },
      { label: "SQL Server", learned: true },
      { label: "Java", learned: true },
      { label: "MongoDB", learned: true },
      { label: "SQLite", learned: true },
      { label: "JSON", learned: true },
    ],
  },
  {
    title: "FERRAMENTAS",
    tone: "peach",
    rotation: 2,
    items: [
      { label: "Git", learned: true },
      { label: "GitHub", learned: true },
      { label: "API RESTful", learned: true },
      { label: "JWT", learned: true },
      { label: "Scrum", learned: true },
    ],
  },
  {
    title: "EXTRAS",
    tone: "sky",
    rotation: -1.2,
    items: [
      { label: "TypeORM", learned: true },
      { label: "JSP", learned: true },
      { label: "EJS", learned: true },
      { label: "Multer", learned: true },
      { label: "SASS", learned: true },
      { label: "Insomnia", learned: true },
    ],
  },
  {
    title: "TO-DO",
    tone: "sky",
    rotation: 2.4,
    items: [
      { label: "React Native" },
      { label: "CI/CD" },
      { label: "Docker", learned: true },
      { label: "AWS" },
      { label: "GraphQL", learned: true },
    ],
  },
  {
    title: "TO-DO",
    tone: "peach",
    rotation: -2,
    items: [
      { label: "Apache Kafka" },
      { label: "Elastic Search" },
      { label: "Electron" },
      { label: "Redis" },
      { label: "Python", learned: true },
    ],
  },
];

const PROJECTS: ProjectData[] = [
  {
    title: "Hermes Trading Solutions",
    repository: "https://app.hermestech.io",
    imgUrl: "./assets/hermes.png",
    techs: ["React", "Next.js", "Python", "PostgreSQL"],
    description:
      "Uma plataforma completa para dar suporte a traders de commodities, permitindo gerenciar diversas entidades e fluxos desse mercado, indo desde o controle de contratos, pedidos e faturas, até o gerenciamento de estoque, transformação de produtos, controle logístico e gerenciamento de riscos. Essa aplicação conta com uma API GraphQL feita em Python, utilizando Strawberry e SQLAlchemy com PostgresSQL. O frontend foi feito em React e depois migrado para Next.js.",
  },
  {
    title: "Neverland Heroes",
    repository: "https://github.com/Scalibacon/Neverland-Heroes-Java",
    imgUrl:
      "https://raw.githubusercontent.com/Scalibacon/Neverland-Heroes-Java/master/WebContent/img/board.jpg",
    techs: ["Java", "SQL Server", "HTML", "CSS", "JavaScript"],
    description:
      "Um jogo de cartas estratégico desenvolvido para ser jogado no navegador. É possível montar um baralho e jogar contra uma IA de qualidade duvidosa. Existem mais de 100 cartas diferentes programadas individualmente. Nesse projeto usei Java e SQL Server no backend e HTML, CSS e JavaScript no frontend.",
  },
  {
    title: "Face2Face",
    repository: "https://github.com/Scalibacon/video-call-js/",
    imgUrl:
      "https://raw.githubusercontent.com/Scalibacon/video-call-js/master/src/public/assets/face2face_home.png",
    techs: ["Node.js", "Socket.IO", "PeerJS", "JavaScript"],
    description:
      "Um projeto pessoal simples, feito para realizar chamadas de vídeo com várias pessoas facilmente. Foi feito com Node.js, HTML, CSS e JavaScript, permitindo criar salas de vídeo ou ingressar em uma já existente. É possível fechar a câmera e o microfone também. Para possibilitar a conexão simultânea e em tempo real utilizei o Socket.IO juntamente com o PeerJS.",
  },
  {
    title: "Web Service OCR + TTS",
    repository: "https://github.com/Scalibacon/webservice-ocr-tts/",
    imgUrl:
      "https://raw.githubusercontent.com/Scalibacon/webservice-ocr-tts/master/client/public/assets/client_screenshot.png",
    techs: ["Node.js", "Tesseract", "React", "TTS"],
    description:
      "Um web service, feito como parte do meu TCC, capaz de receber imagens, reconhecer e extrair o texto presente nelas e retornar o texto para o client. Também foi desenvolvido um protótipo de client para consumir o web service e utilizar um TTS para ler o texto extraído para o usuário. Utilizei Node.js e o OCR Tesseract no lado do web service e React para fazer o protótipo de client.",
  },
  {
    title: "Back-end de E-Commerce",
    repository: "https://github.com/Scalibacon/node-store-backend/",
    imgUrl:
      "https://raw.githubusercontent.com/Scalibacon/node-store-backend/master/src/public/assets/nodestore_code.png",
    techs: ["Node.js", "JWT", "Jest", "SQL"],
    description:
      "Esse projeto, feito em Node.js, teve como objetivo simular alguns comportamentos de um back-end de e-commerce. Possui: CRUD de produtos com imagens; listagem de produtos com filtros simultâneos; testes automatizados unitários e de integração; autenticação e autorização com JWT; CRUD de usuários e de administradores.",
  },
  {
    title: "Be The Hero",
    repository: "https://github.com/Scalibacon/BeTheHero",
    imgUrl:
      "https://raw.githubusercontent.com/Scalibacon/BeTheHero/master/frontend/src/assets/bethehero_home.png",
    techs: ["React", "React Native", "Node.js", "Knex", "SQLite"],
    description:
      "Esse projeto foi realizado em um evento da Rocketseat. Nessa aplicação é possível que ONGs se cadastrem e postem seus casos para que os usuários possam entrar em contato para auxiliar de alguma forma. O back-end funciona como uma API e foi feito usando Node.js, Knex e SQLite. O front-end foi feito tanto para a web com React como para mobile com React Native.",
  },
];

const Home = () => {
  return (
    <>
      <Header />

      <main className={styles.wrapper}>
        <section id="intro" className={styles.hero}>
          <div className={`container ${styles.heroGrid}`}>
            <div className={styles.heroContent}>
              <span className={styles.availability}>
                <span className={styles.dot} aria-hidden="true" />
                Disponível para novos projetos
              </span>

              <p className={styles.hello}>Olá, eu sou</p>
              <h1 className={styles.title}>
                Matheus <span className={styles.highlight}>“Scali”</span>{" "}
                Nascimento
              </h1>

              <p className={styles.lead}>
                Desenvolvedor full-stack apaixonado por criar coisas fora do
                CRUD padrão — de dashboards a jogos de cartas online. No dia a
                dia, React, Node.js e TypeScript.
              </p>

              <ul className={styles.roles}>
                <li className={styles.roleMain}>Desenvolvedor Web</li>
                <li>Full-Stack</li>
                <li>Eterno aprendiz</li>
              </ul>

              <div className={styles.ctas}>
                <a className={styles.primaryCta} href="#projects">
                  Ver projetos
                  <FiArrowDown aria-hidden="true" />
                </a>
                <a className={styles.secondaryCta} href="#contact">
                  Falar comigo
                  <FiMail aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.portraitFrame}>
                <div className={styles.portraitInner}>
                  <img
                    src={Tetheus}
                    alt="Ilustração do Tetheus, o avatar do Matheus"
                  />
                </div>
              </div>

              <span className={`${styles.floatChip} ${styles.chipReact}`}>
                React
              </span>
              <span className={`${styles.floatChip} ${styles.chipNode}`}>
                Node.js
              </span>
              <span className={`${styles.floatChip} ${styles.chipTs}`}>
                TypeScript
              </span>

              <span className={styles.expBadge}>
                <strong>11+</strong>
                <span>anos codando</span>
              </span>
            </div>
          </div>

          <div className={`container ${styles.testimonialWrap}`}>
            <Testimonials />
          </div>
        </section>

        <section id="resume" className={styles.section}>
          <div className="container">
            <SectionTitle
              index="01"
              kicker="Sobre"
              title="Resumão"
              icon={<FiBookOpen />}
              description="Quem é o cara por trás do código?"
            />

            <Reveal>
              <Resume />
            </Reveal>
          </div>
        </section>

        <section id="skills" className={styles.section}>
          <div className="container">
            <SectionTitle
              index="02"
              kicker="Skills"
              title="Habilidades"
              icon={<FaCode />}
              description="O que eu já domino e o que está na lista de próximos desafios."
            />

            <div className={styles.board}>
              <div className={styles.notes}>
                {SKILL_GROUPS.map((group, index) => (
                  <Reveal
                    key={`${group.title}-${index}`}
                    className={styles.noteItem}
                    delay={index * 60}
                  >
                    <Postit
                      title={group.title}
                      items={group.items}
                      tone={group.tone}
                      rotation={group.rotation}
                    />
                  </Reveal>
                ))}
              </div>

              <div className={styles.legend}>
                <span>
                  <FiCheck
                    className={styles.legendLearned}
                    aria-hidden="true"
                  />{" "}
                  já domino
                </span>
                <span>
                  <FiClock
                    className={styles.legendPlanned}
                    aria-hidden="true"
                  />{" "}
                  quero aprender
                </span>
                <span>
                  <FaHeart
                    className={styles.legendFavorite}
                    aria-hidden="true"
                  />{" "}
                  favorita
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className={styles.section}>
          <div className="container">
            <SectionTitle
              index="03"
              kicker="Portfólio"
              title="Projetos"
              icon={<FiMonitor />}
              description="Alguns projetos que mostram na prática o que eu curto construir."
            />

            <div className={styles.projectsGrid}>
              {PROJECTS.map((project, index) => (
                <Reveal
                  key={project.title}
                  className={styles.projectItem}
                  delay={index * 70}
                >
                  <Project
                    title={project.title}
                    repository={project.repository}
                    imgUrl={project.imgUrl}
                    techs={project.techs}
                    index={index + 1}
                  >
                    {project.description}
                  </Project>
                </Reveal>
              ))}
            </div>

            <div className={styles.projectsFooter}>
              <a
                className={styles.allProjects}
                href="https://github.com/Scalibacon"
                target="_blank"
                rel="noreferrer"
              >
                <FiGithub aria-hidden="true" />
                Ver todos no GitHub
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className={styles.section}>
          <div className="container">
            <SectionTitle
              index="04"
              kicker="Contato"
              title="Contato"
              icon={<FiPhoneCall />}
              description="Tem uma ideia, uma vaga ou só quer trocar uma conversa? Escolhe o canal que preferir."
            />

            <Contact />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;
