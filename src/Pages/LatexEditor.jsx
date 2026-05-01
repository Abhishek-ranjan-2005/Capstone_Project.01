import { useState } from 'react'
import Editor from '@monaco-editor/react'
import '../Styles/Latexeditor.css'

const TEMPLATES = {
  classic: {
    name: 'Classic',
    desc: 'Clean professional',
    code: `% ==========================================
% CLASSIC RESUME TEMPLATE
% ==========================================
\\documentclass[11pt]{article}

% Personal Information
\\name{John Doe}
\\email{john@email.com}
\\phone{+91 9876543210}
\\location{Delhi, India}
\\linkedin{linkedin.com/in/johndoe}

% Summary
\\begin{summary}
Motivated Computer Science student with 2 years of experience
in full stack web development. Passionate about building
scalable applications using React and Node.js.
\\end{summary}

% Experience
\\begin{experience}
\\entry{Software Engineer Intern}{Google}{June 2025 - Aug 2025}
{Built React components reducing load time by 40 percent.
Collaborated with team of 10 engineers on production features.}

\\entry{Web Developer}{Freelance}{Jan 2025 - May 2025}
{Developed 5 client websites using React and Node.js.
Increased client revenue by 25 percent through better UX.}
\\end{experience}

% Education
\\begin{education}
\\entry{B.Tech Computer Science}{IIT Delhi}{2022 - 2026}
{CGPA: 8.5 | Relevant: DSA, OS, DBMS, Networks}
\\end{education}

% Skills
\\begin{skills}
React, Node.js, Python, MongoDB, PostgreSQL,
Git, Docker, AWS, Tailwind CSS, TypeScript
\\end{skills}

% Projects
\\begin{projects}
\\entry{Resume Builder SaaS}{React, Node.js, MongoDB}{}
{Built full stack resume builder with ATS scoring,
fake internship detection and LaTeX editor.}

\\entry{E-Commerce Platform}{Next.js, Stripe, PostgreSQL}{}
{Developed complete shopping platform with payment
integration serving 500 plus active users.}
\\end{projects}`
  },

  modern: {
    name: 'Modern',
    desc: 'Bold and stylish',
    code: `% ==========================================
% MODERN RESUME TEMPLATE
% ==========================================
\\documentclass[11pt]{article}

\\name{Jane Smith}
\\email{jane@email.com}
\\phone{+91 8765432109}
\\location{Mumbai, India}
\\linkedin{linkedin.com/in/janesmith}

\\begin{summary}
Frontend Developer with expertise in React and modern CSS.
3 years of experience creating beautiful user interfaces
for startups and enterprise companies.
\\end{summary}

\\begin{experience}
\\entry{Frontend Developer}{Startup XYZ}{2024 - Present}
{Led development of company design system used by 20 devs.
Improved page performance scores from 65 to 95 on Lighthouse.}

\\entry{UI Developer Intern}{Tech Corp}{2023 - 2024}
{Created responsive dashboards for 10000 plus users.
Reduced CSS bundle size by 60 percent using Tailwind CSS.}
\\end{experience}

\\begin{education}
\\entry{B.Tech Information Technology}{NIT Mumbai}{2020 - 2024}
{CGPA: 9.1 | Gold Medalist}
\\end{education}

\\begin{skills}
React, TypeScript, Next.js, Tailwind CSS, Figma,
GraphQL, Redux, Jest, Storybook, Webpack
\\end{skills}

\\begin{projects}
\\entry{Design System Library}{React, Storybook, TypeScript}{}
{Built reusable component library with 50 plus components
used across 3 products in the company.}
\\end{projects}`
  },

  minimal: {
    name: 'Minimal',
    desc: 'Simple and clean',
    code: `% ==========================================
% MINIMAL RESUME TEMPLATE  
% ==========================================
\\documentclass[11pt]{article}

\\name{Alex Kumar}
\\email{alex@email.com}
\\phone{+91 7654321098}
\\location{Bangalore, India}

\\begin{summary}
Backend Engineer specializing in Python and cloud
infrastructure. Experience with high traffic systems
handling 1 million plus requests per day.
\\end{summary}

\\begin{experience}
\\entry{Backend Engineer}{Amazon}{2024 - Present}
{Designed microservices architecture for order processing.
Reduced API response time from 800ms to 120ms.}
\\end{experience}

\\begin{education}
\\entry{B.Tech Computer Science}{BITS Pilani}{2019 - 2023}
{CGPA: 8.8}
\\end{education}

\\begin{skills}
Python, Django, FastAPI, PostgreSQL, Redis,
AWS, Docker, Kubernetes, Celery, RabbitMQ
\\end{skills}

\\begin{projects}
\\entry{API Gateway}{Python, FastAPI, Redis}{}
{Built high performance API gateway handling
500000 requests per minute with 99.9 percent uptime.}
\\end{projects}`
  }
}

const FONTS = [
  { label: 'Georgia (Serif)', value: 'Georgia, serif' },
  { label: 'Arial (Sans)', value: 'Arial, sans-serif' },
  { label: 'Times New Roman', value: '"Times New Roman", serif' },
  { label: 'Courier New (Mono)', value: '"Courier New", monospace' },
  { label: 'Palatino', value: 'Palatino, serif' },
  { label: 'Garamond', value: 'Garamond, serif' },
]

function parseLatex(code) {
  const get = (tag) => {
    const m = code.match(new RegExp(`\\\\${tag}\\{([^}]*)\\}`))
    return m ? m[1] : ''
  }

  const getBlock = (tag) => {
    const m = code.match(new RegExp(`\\\\begin\\{${tag}\\}([\\s\\S]*?)\\\\end\\{${tag}\\}`))
    return m ? m[1].trim() : ''
  }

  const parseEntries = (block) => {
    const entries = []
    const regex = /\\entry\{([^}]*)\}\{([^}]*)\}\{([^}]*)\}\s*\{([^}]*)\}/g
    let m
    while ((m = regex.exec(block)) !== null) {
      entries.push({ a: m[1], b: m[2], c: m[3], d: m[4] })
    }
    return entries
  }

  return {
    name: get('name'),
    email: get('email'),
    phone: get('phone'),
    location: get('location'),
    linkedin: get('linkedin'),
    summary: getBlock('summary'),
    experience: parseEntries(getBlock('experience')),
    education: parseEntries(getBlock('education')),
    skills: getBlock('skills').split(',').map(s => s.trim()).filter(Boolean),
    projects: parseEntries(getBlock('projects'))
  }
}

function LatexEditor() {
  const [code, setCode] = useState(TEMPLATES.classic.code)
  const [font, setFont] = useState(FONTS[0].value)
  const [activeTemplate, setActiveTemplate] = useState('classic')
  const [showTemplates, setShowTemplates] = useState(false)
  const [compiled, setCompiled] = useState(() => parseLatex(TEMPLATES.classic.code))
  const [error, setError] = useState('')

  const handleCompile = () => {
    try {
      const parsed = parseLatex(code)
      setCompiled(parsed)
      setError('')
    } catch (e) {
      setError('Error parsing LaTeX. Check your syntax!')
    }
  }

  const handleTemplateSelect = (key) => {
    setCode(TEMPLATES[key].code)
    setActiveTemplate(key)
    setCompiled(parseLatex(TEMPLATES[key].code))
    setShowTemplates(false)
  }

  const insertSnippet = (snippet) => {
    setCode(prev => prev + '\n' + snippet)
  }

  const handleDownload = () => {
    window.print()
  }

  return (
    <div className="latex-page">

      {/* Header */}
      <div className="latex-header">
        <div className="latex-header-left">
          <h1>LaTeX <span>Resume Editor</span></h1>
          <p>Write LaTeX code on left — see live preview on right</p>
        </div>
        <div className="latex-header-right">

          {/* Font Selector */}
          <div className="font-selector">
            <span>🔤</span>
            <select value={font} onChange={e => setFont(e.target.value)}>
              {FONTS.map(f => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>

          {/* Templates Button */}
          <button
            className="template-btn"
            onClick={() => setShowTemplates(!showTemplates)}
          >
            📄 Templates
          </button>

          {/* Compile Button */}
          <button className="compile-btn" onClick={handleCompile}>
            ▶ Compile
          </button>

        </div>
      </div>

      {/* Templates Panel */}
      {showTemplates && (
        <div className="templates-panel">
          {Object.entries(TEMPLATES).map(([key, tmpl]) => (
            <div
              key={key}
              className={`template-card ${activeTemplate === key ? 'active' : ''}`}
              onClick={() => handleTemplateSelect(key)}
            >
              <h4>{tmpl.name}</h4>
              <p>{tmpl.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* Main Layout */}
      <div className="latex-layout">

        {/* Code Editor Side */}
        <div className="latex-editor-side">
          <div className="editor-toolbar">
            <button className="toolbar-btn"
              onClick={() => insertSnippet('\\begin{experience}\n\\entry{Role}{Company}{Date}\n{Description}\n\\end{experience}')}>
              + Experience
            </button>
            <button className="toolbar-btn"
              onClick={() => insertSnippet('\\begin{education}\n\\entry{Degree}{School}{Year}\n{Grade}\n\\end{education}')}>
              + Education
            </button>
            <button className="toolbar-btn"
              onClick={() => insertSnippet('\\begin{skills}\nSkill1, Skill2, Skill3\n\\end{skills}')}>
              + Skills
            </button>
            <button className="toolbar-btn"
              onClick={() => insertSnippet('\\begin{projects}\n\\entry{Project Name}{Tech Stack}{}\n{Description}\n\\end{projects}')}>
              + Project
            </button>
          </div>

          <div className="monaco-wrapper">
            <Editor
              height="100%"
              language="latex"
              value={code}
              onChange={val => setCode(val || '')}
              theme="vs-dark"
              options={{
                fontSize: 13,
                minimap: { enabled: false },
                wordWrap: 'on',
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                fontFamily: 'Consolas, monospace'
              }}
            />
          </div>
        </div>

        {/* Preview Side */}
        <div className="latex-preview-side">
          <div className="preview-toolbar">
            <span>📄 Live Preview</span>
            <button className="preview-download-btn" onClick={handleDownload}>
              ⬇️ Download PDF
            </button>
          </div>

          {error && <div className="latex-error">{error}</div>}

          <div className="latex-preview-content">
            <div
              className="rendered-resume"
              style={{ fontFamily: font }}
            >
              {/* Name */}
              {compiled.name && (
                <div className="r-name">{compiled.name}</div>
              )}

              {/* Contact */}
              <div className="r-contact">
                {[compiled.email, compiled.phone, compiled.location, compiled.linkedin]
                  .filter(Boolean).join(' | ')}
              </div>

              <hr className="r-divider" />

              {/* Summary */}
              {compiled.summary && (
                <>
                  <div className="r-section-title">Summary</div>
                  <div className="r-text">{compiled.summary}</div>
                </>
              )}

              {/* Experience */}
              {compiled.experience.length > 0 && (
                <>
                  <div className="r-section-title">Experience</div>
                  {compiled.experience.map((e, i) => (
                    <div key={i} className="r-entry">
                      <div className="r-entry-row">
                        <span className="r-bold">{e.a}</span>
                        <span className="r-gray">{e.c}</span>
                      </div>
                      <div className="r-gray">{e.b}</div>
                      <div className="r-desc">{e.d}</div>
                    </div>
                  ))}
                </>
              )}

              {/* Education */}
              {compiled.education.length > 0 && (
                <>
                  <div className="r-section-title">Education</div>
                  {compiled.education.map((e, i) => (
                    <div key={i} className="r-entry">
                      <div className="r-entry-row">
                        <span className="r-bold">{e.a}</span>
                        <span className="r-gray">{e.c}</span>
                      </div>
                      <div className="r-gray">{e.b}</div>
                      <div className="r-desc">{e.d}</div>
                    </div>
                  ))}
                </>
              )}

              {/* Skills */}
              {compiled.skills.length > 0 && (
                <>
                  <div className="r-section-title">Skills</div>
                  <div className="r-skills">
                    {compiled.skills.map((s, i) => (
                      <span key={i} className="r-skill">{s}</span>
                    ))}
                  </div>
                </>
              )}

              {/* Projects */}
              {compiled.projects.length > 0 && (
                <>
                  <div className="r-section-title">Projects</div>
                  {compiled.projects.map((e, i) => (
                    <div key={i} className="r-entry">
                      <div className="r-entry-row">
                        <span className="r-bold">{e.a}</span>
                        <span className="r-gray">{e.b}</span>
                      </div>
                      <div className="r-desc">{e.d}</div>
                    </div>
                  ))}
                </>
              )}

            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default LatexEditor