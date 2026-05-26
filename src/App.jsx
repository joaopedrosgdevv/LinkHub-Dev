import './App.css'

const links = [
  {
    label: 'GitHub',
    url: 'https://github.com/joaopedrosgdevv',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/jo%C3%A3o-pedro-de-souza-gomes-b890a1300/',
  },
  {
    label: 'Portfólio',
    url: 'https://joaopedrosgdev.com',
  },
]

const projects = [
  {
    name: 'Vault Finance',
    description: 'Dashboard financeiro para controle de receitas, despesas e investimentos.',
    stack: 'React • Next.js • MySQL',
  },
  {
    name: 'DevTracker',
    description: 'Aplicação simples para acompanhar estudos, tecnologias e progresso.',
    stack: 'React • TypeScript • UI',
  },
  {
    name: 'DAFWEB',
    description: 'Calculadora tributária para comparação entre pessoa física e jurídica.',
    stack: 'React • JavaScript • Charts',
  },
]

function App() {
  return (
    <main className="app">
      <section className="profile-card">
        <span className="status">Disponível para oportunidades</span>

        <div className="avatar">JP</div>

        <h1>João Pedro</h1>
        <p className="role">Full Stack Developer</p>

        <p className="bio">
          Desenvolvedor focado em criar aplicações web modernas, interfaces limpas
          e soluções práticas com atenção à experiência do usuário.
        </p>

        <div className="techs">
          <span>React</span>
          <span>JavaScript</span>
          <span>Next.js</span>
          <span>Node.js</span>
        </div>

        <div className="links">
          {links.map((link) => (
            <a key={link.label} href={link.url} target="_blank">
              {link.label}
              <span>↗</span>
            </a>
          ))}
        </div>

        <div className="projects">
          <h2>Projetos em destaque</h2>

          {projects.map((project) => (
            <article className="project" key={project.name}>
              <div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>

              <small>{project.stack}</small>
            </article>
          ))}
        </div>

        <footer>
          <p>Fortaleza, Brasil</p>
          <a href="mailto:joaopedrosouzagomes1012@gmail.com">
            Entrar em contato
          </a>
        </footer>
      </section>
    </main>
  )
}

export default App