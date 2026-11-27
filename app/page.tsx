import Image from 'next/image'
import { PixelArrow, PixelPlanet } from '@/components/portfolio/PixelCosmos'
import ScrollReveal from '@/components/portfolio/ScrollReveal'
import ScrollToTopButton from '@/components/portfolio/ScrollToTopButton'
import Toolbox from '@/components/portfolio/Toolbox'
import { projects } from '@/content/projects'
import { passions, quickFacts } from '@/content/stack'

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar" id="top">
        <div className="shell site-header">
          <a className="wordmark" id="home-link" href="#top" aria-label="birri, back to top">birri<span>.</span></a>
          <nav aria-label="Main navigation">
            <ul className="nav-links">
              <li><a href="#projects">Projects</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#passions">Toolbox</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="shell" id="main" tabIndex={-1}>
        <section className="intro" id="hero" aria-labelledby="intro-title">
          <div className="intro-copy">
            <h1 id="intro-title"><span>Bui Doan</span>{' '}<span>Quang Huy</span></h1>
            <p>
              I’m an informatics student in Vietnam. I build Minecraft plugins
              and explore Android and web development.
            </p>
          </div>
          <PixelPlanet />
        </section>

        <section className="work" id="projects" aria-labelledby="projects-title" data-reveal>
          <div className="notebook-heading">
            <h2 id="projects-title">Projects</h2>
            <span className="margin-note" aria-hidden="true">things I build</span>
          </div>
          <ul className="project-list">
            {projects.map((project) => (
              <li className={project.id === 'insureinv' ? 'project project-featured' : 'project'} key={project.id}>
                <div className="project-copy">
                  <h3>
                    <span className="px-ico" aria-hidden="true" />
                    <a className="repo-link" href={project.repoUrl}>
                      <code>{project.title}</code><PixelArrow />
                    </a>
                  </h3>
                  <p>{project.description}</p>
                  <ul className="project-stack" aria-label="Technologies">
                    {project.tags.map((tag) => <li className="chip" key={tag}>{tag}</li>)}
                  </ul>
                </div>
                {project.id === 'insureinv' && (
                  <figure className="project-figure" data-slot="work">
                    <div className="screenshot">
                      <Image
                        src="/projects/insureinv-player-info.webp"
                        width={369}
                        height={134}
                        alt="InsureInv Player Info in Minecraft chat, showing 0 of 10 charges and protection enabled"
                        loading="eager"
                      />
                    </div>
                    <figcaption>
                      Player Info in Minecraft
                      <a href="https://modrinth.com/plugin/insureinv/gallery">Modrinth gallery</a>
                    </figcaption>
                  </figure>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="section about" id="about" aria-labelledby="about-title" data-reveal>
          <div className="about-copy">
            <div className="notebook-heading">
              <h2 id="about-title">About</h2>
            </div>
            <p>
              I like taking things apart, figuring out how they work, and building something
              with what I learn. I write Minecraft plugins, explore Android, and solve problems in
              C++ and Java.
            </p>
          </div>
          <dl className="facts">
            {quickFacts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="section" id="passions" aria-labelledby="interests-title" data-reveal>
          <div className="notebook-heading">
            <h2 id="interests-title">Interests and toolbox</h2>
            <span className="margin-note" aria-hidden="true">currently learning</span>
          </div>
          <div className="interests-layout">
            <ul className="interest-list" aria-label="Interests">
              {passions.map((passion) => <li key={passion}>{passion}</li>)}
            </ul>
            <Toolbox />
          </div>
        </section>
      </main>

      <footer className="shell contact" id="contact" aria-labelledby="contact-title" data-reveal>
        <div className="contact-layout">
          <div>
            <div className="notebook-heading">
              <h2 id="contact-title">Contact</h2>
            </div>
            <p className="location">Vietnam · UTC+7</p>
          </div>
          <address>
            <a className="contact-email" href="mailto:contact@birrii.dev">
              contact@birrii.dev<PixelArrow />
            </a>
            <ul className="social-links">
              <li><a href="https://github.com/callmebirri">GitHub<PixelArrow /></a></li>
              <li><a href="https://discord.com/users/1262316486673043472">Discord<PixelArrow /></a></li>
            </ul>
          </address>
        </div>
      </footer>
      <ScrollToTopButton />
      <ScrollReveal />
    </>
  )
}
