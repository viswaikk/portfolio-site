import Link from 'next/link';

export const metadata = {
  title: 'Now — What I\'m Working On',
};

export default function NowPage() {
  return (
    <main>
      <div className="page-grid">
        <span /><span /><span /><span /><span />
      </div>

      <nav className="nav">
        <Link href="/" className="nav-logo">
          {/* ✏️ REPLACE: your initials */}
          YN
        </Link>
        <ul className="nav-links">
          <li><Link href="/#projects">Projects</Link></li>
          <li><Link href="/#skills">Skills</Link></li>
          <li><Link href="/now">Now</Link></li>
          <li><Link href="/#contact">Contact</Link></li>
        </ul>
      </nav>

      <section className="hero container" style={{ minHeight: '50vh', paddingTop: '140px' }}>
        <p className="hero-label">What I&apos;m doing now</p>
        <h1 className="hero-name" style={{ fontSize: 'clamp(36px, 6vw, 80px)' }}>
          Now
        </h1>
      </section>

      <section className="section container">
        <div className="now-content">
          {/* ✏️ REPLACE: update this monthly with what you're learning */}
          <p>
            <strong>This month I&apos;m focused on:</strong>
          </p>
          <p>
            Setting up my core development environment — ComfyUI for image
            generation, n8n for automation workflows, Remotion for programmatic
            video, and FastAPI + React for full-stack builds.
          </p>
          <p>
            Learning each tool deeply enough to build without watching every
            step of a tutorial. Writing notes, not just installing things.
          </p>
          <p>
            Shipping my first portfolio project: a <strong>Feedback
            Summarizer</strong> that takes raw text input and returns an
            AI-generated summary report.
          </p>
          <p className="now-date">
            {/* ✏️ REPLACE: update the date when you edit this */}
            Last updated — April 2026
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: '80px' }}>
        <Link
          href="/"
          style={{
            color: 'var(--accent)',
            textDecoration: 'none',
            fontSize: '13px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            borderBottom: '1px solid var(--accent)',
            paddingBottom: '4px',
          }}
        >
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
