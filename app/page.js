import Link from 'next/link';

export default function Home() {
  return (
    <main>
      {/* Subtle background grid lines */}
      <div className="page-grid">
        <span /><span /><span /><span /><span />
      </div>

      {/* ─── NAVIGATION ─── */}
      <nav className="nav">
        <Link href="/" className="nav-logo">
          Viz
        </Link>
        <ul className="nav-links">
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><Link href="/now">Now</Link></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* ─── HERO ─── */}
      <section className="hero container">
        <p className="hero-label">Builder / Developer / Maker</p>
        <h1 className="hero-name">
          Viswavendhan<br />
          <span className="accent">Senthilkumar</span>
        </h1>
        <p className="hero-positioning">
          I build AI-powered automation tools, data dashboards, and
          video systems that turn manual processes into one-click workflows.
        </p>
        <div className="hero-scroll-cue">Scroll</div>
      </section>

      {/* ─── STATUS BAR (links + availability) ─── */}
      <div className="container">
        <div className="status-bar">
          <div className="status-bar-links">
            <a
              href="https://github.com/viswaikk"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <span className="arrow">↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/viswavendhan-senthilkumar-405989274/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span className="arrow">↗</span>
            </a>
            <a href="mailto:viswavendhan@gmail.com">
              Email <span className="arrow">↗</span>
            </a>
          </div>
          <div className="status-badge">
            <span className="status-dot" />
            Available for work
          </div>
        </div>
      </div>

      {/* ─── WHAT I BUILD ─── */}
      <section id="skills" className="section container">
        <div className="section-header">
          <span className="section-number">01</span>
          <h2 className="section-title">What I Build</h2>
          <div className="section-line" />
        </div>
        <div className="about-grid">
          <div className="about-text">
            <p>
              I work across the stack — from <strong>backend APIs</strong> and
              {' '}<strong>automation workflows</strong> to{' '}
              <strong>frontend dashboards</strong> and{' '}
              <strong>programmatic video</strong>. Every project I build solves
              a real problem, ships with clean code, and comes with a case study
              explaining why it exists.
            </p>
          </div>
          <ul className="skill-list">
            <li className="skill-item">
              <span className="name">AI Automation</span>
              <span className="tag">n8n · Python</span>
            </li>
            <li className="skill-item">
              <span className="name">Data Dashboards</span>
              <span className="tag">FastAPI · React</span>
            </li>
            <li className="skill-item">
              <span className="name">Image Generation</span>
              <span className="tag">ComfyUI</span>
            </li>
            <li className="skill-item">
              <span className="name">Programmatic Video</span>
              <span className="tag">Remotion</span>
            </li>
            <li className="skill-item">
              <span className="name">Full-Stack Apps</span>
              <span className="tag">Next.js · FastAPI</span>
            </li>
          </ul>
        </div>
      </section>

      {/* ─── PROJECTS ─── */}
      <section id="projects" className="section container">
        <div className="section-header">
          <span className="section-number">02</span>
          <h2 className="section-title">Projects in Progress</h2>
          <div className="section-line" />
        </div>
        <div className="projects-grid">
          <article className="project-card">
            <span className="project-number">01</span>
            <div className="project-info">
              <h3 className="project-title">Feedback Summarizer</h3>
              <p className="project-desc">
                Submit text or CSV feedback — an AI workflow summarizes key
                issues and returns a clean report. Built with n8n + React.
              </p>
              <div className="project-stack">
                <span>n8n</span>
                <span>React</span>
                <span>AI</span>
              </div>
            </div>
            <div className="project-status">
              <span className="dot" />
              Building
            </div>
          </article>

          <article className="project-card">
            <span className="project-number">02</span>
            <div className="project-info">
              <h3 className="project-title">Data Dashboard</h3>
              <p className="project-desc">
                Interactive dashboard with KPI cards, charts, filters, and an
                AI-generated insight panel. Backed by a FastAPI service.
              </p>
              <div className="project-stack">
                <span>FastAPI</span>
                <span>React</span>
                <span>Python</span>
              </div>
            </div>
            <div className="project-status">
              <span className="dot" />
              Planned
            </div>
          </article>

          <article className="project-card">
            <span className="project-number">03</span>
            <div className="project-info">
              <h3 className="project-title">Data-to-Video Explainer</h3>
              <p className="project-desc">
                Feed in JSON or form data — get a dynamic, branded video
                rendered automatically. Weekly reports, promos, listings.
              </p>
              <div className="project-stack">
                <span>Remotion</span>
                <span>ComfyUI</span>
                <span>React</span>
              </div>
            </div>
            <div className="project-status">
              <span className="dot" />
              Planned
            </div>
          </article>

          <article className="project-card">
            <span className="project-number">04</span>
            <div className="project-info">
              <h3 className="project-title">Personal Tool</h3>
              <p className="project-desc">
                A tool I build because I need it — invoice generator, content
                planner, or freelancer CRM. Shipping and eating my own cooking.
              </p>
              <div className="project-stack">
                <span>TBD</span>
              </div>
            </div>
            <div className="project-status">
              <span className="dot" />
              Planned
            </div>
          </article>

          <article className="project-card">
            <span className="project-number">05</span>
            <div className="project-info">
              <h3 className="project-title">API Integration</h3>
              <p className="project-desc">
                Real-world API integration — Stripe, Notion, or CRM.
                Auth flows, webhooks, and production-grade data handling.
              </p>
              <div className="project-stack">
                <span>API</span>
                <span>FastAPI</span>
                <span>React</span>
              </div>
            </div>
            <div className="project-status">
              <span className="dot" />
              Planned
            </div>
          </article>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer id="contact" className="container">
        <div className="footer">
          <div className="footer-left">
            <span className="footer-name">Viswavendhan Senthilkumar</span>
            <span className="footer-note">
              Available for freelance &amp; full-time roles
            </span>
          </div>
          <div className="footer-links">
            <a
              href="https://github.com/viswaikk"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/viswavendhan-senthilkumar-405989274/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:viswavendhan@gmail.com">Email</a>
            <Link href="/now">Now</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
