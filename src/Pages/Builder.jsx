import { useState } from 'react'
import '../Styles/Builder.css'

function Builder() {
  const [openSections, setOpenSections] = useState({
    personal: true,
    summary: true,
    experience: true,
    education: true,
    skills: true,
    projects: true
  })

  const [data, setData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
    summary: '',
    experience: [{ company: '', role: '', duration: '', description: '' }],
    education: [{ school: '', degree: '', year: '', grade: '' }],
    skills: '',
    projects: [{ name: '', tech: '', description: '' }]
  })

  const toggle = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const updateField = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }))
  }

  const updateArrayField = (arrayName, index, field, value) => {
    setData(prev => {
      const updated = [...prev[arrayName]]
      updated[index] = { ...updated[index], [field]: value }
      return { ...prev, [arrayName]: updated }
    })
  }

  const addEntry = (arrayName, emptyObj) => {
    setData(prev => ({ ...prev, [arrayName]: [...prev[arrayName], emptyObj] }))
  }

  const removeEntry = (arrayName, index) => {
    setData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].filter((_, i) => i !== index)
    }))
  }

  const downloadResume = () => {
    window.print()
  }

  const skillsList = data.skills
    .split(',')
    .map(s => s.trim())
    .filter(s => s.length > 0)

  return (
    <div className="builder-page">

      <div className="builder-header">
        <h1>Resume <span>Builder</span></h1>
        <p>Fill in your details on the left and see your ATS-friendly resume on the right</p>
      </div>

      <div className="builder-layout">

        {/* ===== FORM SIDE ===== */}
        <div className="builder-form-side">

          {/* Personal Info */}
          <div className="form-section">
            <div className="form-section-header" onClick={() => toggle('personal')}>
              <h3>👤 Personal Information</h3>
              <span className={openSections.personal ? 'open' : ''}>▼</span>
            </div>
            {openSections.personal && (
              <>
                <div className="form-field">
                  <label>Full Name</label>
                  <input placeholder="John Doe" value={data.name}
                    onChange={e => updateField('name', e.target.value)} />
                </div>
                <div className="form-row-2">
                  <div className="form-field">
                    <label>Email</label>
                    <input placeholder="john@email.com" value={data.email}
                      onChange={e => updateField('email', e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>Phone</label>
                    <input placeholder="+91 9876543210" value={data.phone}
                      onChange={e => updateField('phone', e.target.value)} />
                  </div>
                </div>
                <div className="form-row-2">
                  <div className="form-field">
                    <label>Location</label>
                    <input placeholder="Delhi, India" value={data.location}
                      onChange={e => updateField('location', e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>LinkedIn</label>
                    <input placeholder="linkedin.com/in/johndoe" value={data.linkedin}
                      onChange={e => updateField('linkedin', e.target.value)} />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Summary */}
          <div className="form-section">
            <div className="form-section-header" onClick={() => toggle('summary')}>
              <h3>📝 Professional Summary</h3>
              <span className={openSections.summary ? 'open' : ''}>▼</span>
            </div>
            {openSections.summary && (
              <div className="form-field">
                <label>Write a short summary about yourself</label>
                <textarea
                  placeholder="Motivated Computer Science student with experience in React and Node.js..."
                  value={data.summary}
                  onChange={e => updateField('summary', e.target.value)}
                />
              </div>
            )}
          </div>

          {/* Experience */}
          <div className="form-section">
            <div className="form-section-header" onClick={() => toggle('experience')}>
              <h3>💼 Work Experience</h3>
              <span className={openSections.experience ? 'open' : ''}>▼</span>
            </div>
            {openSections.experience && (
              <>
                {data.experience.map((exp, i) => (
                  <div key={i} className="entry-block">
                    {data.experience.length > 1 && (
                      <button className="remove-btn"
                        onClick={() => removeEntry('experience', i)}>✕</button>
                    )}
                    <div className="form-row-2">
                      <div className="form-field">
                        <label>Company</label>
                        <input placeholder="Google" value={exp.company}
                          onChange={e => updateArrayField('experience', i, 'company', e.target.value)} />
                      </div>
                      <div className="form-field">
                        <label>Role</label>
                        <input placeholder="Software Engineer Intern" value={exp.role}
                          onChange={e => updateArrayField('experience', i, 'role', e.target.value)} />
                      </div>
                    </div>
                    <div className="form-field">
                      <label>Duration</label>
                      <input placeholder="June 2025 - Aug 2025" value={exp.duration}
                        onChange={e => updateArrayField('experience', i, 'duration', e.target.value)} />
                    </div>
                    <div className="form-field">
                      <label>Description</label>
                      <textarea placeholder="Describe your work and achievements..."
                        value={exp.description}
                        onChange={e => updateArrayField('experience', i, 'description', e.target.value)} />
                    </div>
                  </div>
                ))}
                <button className="add-more-btn"
                  onClick={() => addEntry('experience', { company: '', role: '', duration: '', description: '' })}>
                  + Add Experience
                </button>
              </>
            )}
          </div>

          {/* Education */}
          <div className="form-section">
            <div className="form-section-header" onClick={() => toggle('education')}>
              <h3>🎓 Education</h3>
              <span className={openSections.education ? 'open' : ''}>▼</span>
            </div>
            {openSections.education && (
              <>
                {data.education.map((edu, i) => (
                  <div key={i} className="entry-block">
                    {data.education.length > 1 && (
                      <button className="remove-btn"
                        onClick={() => removeEntry('education', i)}>✕</button>
                    )}
                    <div className="form-row-2">
                      <div className="form-field">
                        <label>School / College</label>
                        <input placeholder="IIT Delhi" value={edu.school}
                          onChange={e => updateArrayField('education', i, 'school', e.target.value)} />
                      </div>
                      <div className="form-field">
                        <label>Degree</label>
                        <input placeholder="B.Tech Computer Science" value={edu.degree}
                          onChange={e => updateArrayField('education', i, 'degree', e.target.value)} />
                      </div>
                    </div>
                    <div className="form-row-2">
                      <div className="form-field">
                        <label>Year</label>
                        <input placeholder="2022 - 2026" value={edu.year}
                          onChange={e => updateArrayField('education', i, 'year', e.target.value)} />
                      </div>
                      <div className="form-field">
                        <label>Grade / CGPA</label>
                        <input placeholder="8.5 CGPA" value={edu.grade}
                          onChange={e => updateArrayField('education', i, 'grade', e.target.value)} />
                      </div>
                    </div>
                  </div>
                ))}
                <button className="add-more-btn"
                  onClick={() => addEntry('education', { school: '', degree: '', year: '', grade: '' })}>
                  + Add Education
                </button>
              </>
            )}
          </div>

          {/* Skills */}
          <div className="form-section">
            <div className="form-section-header" onClick={() => toggle('skills')}>
              <h3>⚡ Skills</h3>
              <span className={openSections.skills ? 'open' : ''}>▼</span>
            </div>
            {openSections.skills && (
              <div className="form-field">
                <label>Skills (separate with commas)</label>
                <input
                  placeholder="React, Node.js, Python, MongoDB, Git..."
                  value={data.skills}
                  onChange={e => updateField('skills', e.target.value)}
                />
              </div>
            )}
          </div>

          {/* Projects */}
          <div className="form-section">
            <div className="form-section-header" onClick={() => toggle('projects')}>
              <h3>🚀 Projects</h3>
              <span className={openSections.projects ? 'open' : ''}>▼</span>
            </div>
            {openSections.projects && (
              <>
                {data.projects.map((proj, i) => (
                  <div key={i} className="entry-block">
                    {data.projects.length > 1 && (
                      <button className="remove-btn"
                        onClick={() => removeEntry('projects', i)}>✕</button>
                    )}
                    <div className="form-row-2">
                      <div className="form-field">
                        <label>Project Name</label>
                        <input placeholder="Resume Builder" value={proj.name}
                          onChange={e => updateArrayField('projects', i, 'name', e.target.value)} />
                      </div>
                      <div className="form-field">
                        <label>Technologies Used</label>
                        <input placeholder="React, Node.js, MongoDB" value={proj.tech}
                          onChange={e => updateArrayField('projects', i, 'tech', e.target.value)} />
                      </div>
                    </div>
                    <div className="form-field">
                      <label>Description</label>
                      <textarea placeholder="Describe what you built..."
                        value={proj.description}
                        onChange={e => updateArrayField('projects', i, 'description', e.target.value)} />
                    </div>
                  </div>
                ))}
                <button className="add-more-btn"
                  onClick={() => addEntry('projects', { name: '', tech: '', description: '' })}>
                  + Add Project
                </button>
              </>
            )}
          </div>

        </div>

        {/* ===== PREVIEW SIDE ===== */}
        <div className="builder-preview-side">
          <div className="preview-header">
            <h3>👁️ Live Preview</h3>
            <button className="download-btn" onClick={downloadResume}>
              ⬇️ Download PDF
            </button>
          </div>

          <div className="resume-preview" id="resume-preview">

            {/* Name */}
            <div className="resume-name">
              {data.name || <span className="resume-empty">Your Name</span>}
            </div>

            {/* Contact */}
            <div className="resume-contact">
              {data.email && <span>{data.email}</span>}
              {data.phone && <span>| {data.phone}</span>}
              {data.location && <span>| {data.location}</span>}
              {data.linkedin && <span>| {data.linkedin}</span>}
            </div>

            <hr className="resume-divider" />

            {/* Summary */}
            {data.summary && (
              <>
                <div className="resume-section-title">Summary</div>
                <div className="resume-summary">{data.summary}</div>
              </>
            )}

            {/* Experience */}
            {data.experience.some(e => e.company) && (
              <>
                <div className="resume-section-title">Experience</div>
                {data.experience.map((exp, i) => exp.company && (
                  <div key={i} className="resume-entry">
                    <div className="resume-entry-header">
                      <div className="resume-entry-title">{exp.role}</div>
                      <div className="resume-entry-date">{exp.duration}</div>
                    </div>
                    <div className="resume-entry-subtitle">{exp.company}</div>
                    <div className="resume-entry-desc">{exp.description}</div>
                  </div>
                ))}
              </>
            )}

            {/* Education */}
            {data.education.some(e => e.school) && (
              <>
                <div className="resume-section-title">Education</div>
                {data.education.map((edu, i) => edu.school && (
                  <div key={i} className="resume-entry">
                    <div className="resume-entry-header">
                      <div className="resume-entry-title">{edu.degree}</div>
                      <div className="resume-entry-date">{edu.year}</div>
                    </div>
                    <div className="resume-entry-subtitle">
                      {edu.school} {edu.grade && `— ${edu.grade}`}
                    </div>
                  </div>
                ))}
              </>
            )}

            {/* Skills */}
            {skillsList.length > 0 && (
              <>
                <div className="resume-section-title">Skills</div>
                <div className="resume-skills-list">
                  {skillsList.map((skill, i) => (
                    <span key={i} className="resume-skill-tag">{skill}</span>
                  ))}
                </div>
              </>
            )}

            {/* Projects */}
            {data.projects.some(p => p.name) && (
              <>
                <div className="resume-section-title">Projects</div>
                {data.projects.map((proj, i) => proj.name && (
                  <div key={i} className="resume-entry">
                    <div className="resume-entry-header">
                      <div className="resume-entry-title">{proj.name}</div>
                      <div className="resume-entry-date">{proj.tech}</div>
                    </div>
                    <div className="resume-entry-desc">{proj.description}</div>
                  </div>
                ))}
              </>
            )}

          </div>
        </div>

      </div>
    </div>
  )
}

export default Builder