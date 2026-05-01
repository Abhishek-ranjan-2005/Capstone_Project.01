import { Link } from 'react-router-dom'
import '../Styles/Home.css'

function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="hero">
        <h1>Build Your <span>AI-Powered</span> Resume</h1>
        <p>
          Create professional resumes with LaTeX editor, check your ATS score,
          and detect fake internships — all in one place.
        </p>
        <div className="hero-buttons">
          <Link to="/builder" className="btn-primary">
            Build My Resume
          </Link>
          <Link to="/ats-checker" className="btn-secondary">
            Check ATS Score
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Everything You Need</h2>
        <p>Powerful features to make your resume stand out</p>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">📄</div>
            <h3>Resume Builder</h3>
            <p>Build a professional resume with our easy drag and drop editor. Choose from multiple templates.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>ATS Score Checker</h3>
            <p>Get a precise ATS score for your resume against any job description using AI analysis.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Fake Internship Detector</h3>
            <p>Our AI detects suspicious internships on your resume and tells you exactly what to fix.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>LaTeX Editor</h3>
            <p>Write your resume in LaTeX with live preview. Switch fonts and designs instantly.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Custom Templates</h3>
            <p>Choose from beautiful professionally designed resume templates for any industry.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📥</div>
            <h3>PDF Export</h3>
            <p>Download your resume as a perfectly formatted PDF file with one single click.</p>
          </div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat">
          <h3>10K+</h3>
          <p>Resumes Created</p>
        </div>
        <div className="stat">
          <h3>95%</h3>
          <p>ATS Pass Rate</p>
        </div>
        <div className="stat">
          <h3>500+</h3>
          <p>Companies Hired</p>
        </div>
        <div className="stat">
          <h3>4.9★</h3>
          <p>User Rating</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Build Your Resume?</h2>
        <p>Join thousands of job seekers who got hired using ResumeAI</p>
        <Link to="/builder" className="btn-primary">
          Get Started Free
        </Link>
      </section>

    </div>
  )
}

export default Home