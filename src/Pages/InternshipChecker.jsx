import { useState } from 'react'
import '../Styles/Internshipchecker.css'

function InternshipChecker() {
  const [formData, setFormData] = useState({
    companyName: '',
    role: '',
    stipend: '',
    contact: '',
    description: ''
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const checkInternship = async () => {
    if (!formData.companyName.trim() || !formData.role.trim()) {
      setError('Please fill Company Name and Role!')
      return
    }

    setError('')
    setLoading(true)
    setResult(null)

    try {
      const prompt = `You are an expert at detecting fake internships in India that scam students.
Analyze this internship and return ONLY a valid JSON object with no extra text, no markdown, no backticks:
{
  "verdict": "LIKELY_REAL" or "SUSPICIOUS" or "LIKELY_FAKE",
  "score": <trust score 0-100>,
  "red_flags": ["flag1", "flag2"],
  "green_flags": ["flag1", "flag2"],
  "recommendation": "detailed advice for the student"
}

Company Name: ${formData.companyName}
Role: ${formData.role}
Stipend: ${formData.stipend || 'Not mentioned'}
Contact Email: ${formData.contact || 'Not provided'}
Description: ${formData.description || 'Not provided'}`

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        }
      )

      const data = await response.json()
      const text = data.candidates[0].content.parts[0].text
      const clean = text.replace(/```json|```/g, '').trim()
      const parsed = JSON.parse(clean)
      setResult(parsed)

    } catch (err) {
      setError('Something went wrong. Please check your API key and try again!')
      console.error(err)
    }

    setLoading(false)
  }

  const getVerdictClass = (verdict) => {
    if (verdict === 'LIKELY_REAL') return 'verdict-real'
    if (verdict === 'SUSPICIOUS') return 'verdict-suspicious'
    return 'verdict-fake'
  }

  const getVerdictIcon = (verdict) => {
    if (verdict === 'LIKELY_REAL') return '✅'
    if (verdict === 'SUSPICIOUS') return '⚠️'
    return '🚨'
  }

  const getVerdictText = (verdict) => {
    if (verdict === 'LIKELY_REAL') return 'Looks Legitimate'
    if (verdict === 'SUSPICIOUS') return 'Suspicious - Be Careful'
    return 'Likely FAKE - Stay Away!'
  }

  const getConfidenceFill = (verdict) => {
    if (verdict === 'LIKELY_REAL') return 'confidence-fill-real'
    if (verdict === 'SUSPICIOUS') return 'confidence-fill-suspicious'
    return 'confidence-fill-fake'
  }

  return (
    <div className="internship-page">

      <div className="internship-header">
        <h1>Fake Internship <span>Checker</span></h1>
        <p>
          Protect yourself from fake internships that waste your time,
          steal your money and damage your career. Our AI will analyze
          the internship and tell you if it is real or fake.
        </p>
      </div>

      <div className="warning-banner">
        ⚠️ Never pay any registration fee, security deposit, or training fee.
        Legitimate companies NEVER ask students for money!
      </div>

      <div className="internship-form">
        <div className="form-row">
          <div className="form-group">
            <label>Company Name *</label>
            <input
              type="text"
              name="companyName"
              placeholder="e.g. Google, TechCorp Pvt Ltd"
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Internship Role *</label>
            <input
              type="text"
              name="role"
              placeholder="e.g. Web Developer Intern"
              value={formData.role}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Monthly Stipend (Rs)</label>
            <input
              type="text"
              name="stipend"
              placeholder="e.g. 5000 or unpaid"
              value={formData.stipend}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Contact Email</label>
            <input
              type="text"
              name="contact"
              placeholder="e.g. hr@company.com"
              value={formData.contact}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Internship Description / Offer Details</label>
          <textarea
            name="description"
            placeholder="Paste the internship description or offer details here..."
            value={formData.description}
            onChange={handleChange}
          />
        </div>
      </div>

      {error && (
        <div style={{ textAlign: 'center', color: '#f87171', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      <div className="internship-btn-wrapper">
        <button
          className="internship-check-btn"
          onClick={checkInternship}
          disabled={loading}
        >
          {loading ? 'AI is Checking...' : '🔍 Check This Internship'}
        </button>
      </div>

      {loading && (
        <div className="internship-loading">
          <span>AI is analyzing internship details...</span>
        </div>
      )}

      {result && (
        <div className="internship-results">

          <div className={`verdict-card ${getVerdictClass(result.verdict)}`}>
            <div className="verdict-icon">{getVerdictIcon(result.verdict)}</div>
            <div className="verdict-title">{getVerdictText(result.verdict)}</div>
            <div className="verdict-subtitle">AI Powered Analysis</div>
            <div className="confidence-bar-wrapper">
              <div className="confidence-label">
                <span>Trust Score</span>
                <span>{result.score}%</span>
              </div>
              <div className="confidence-bar">
                <div
                  className={`confidence-fill ${getConfidenceFill(result.verdict)}`}
                  style={{ width: `${result.score}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flags-grid">
            <div className="flags-box">
              <h3 className="red-flags-title">🚩 Red Flags</h3>
              <ul>
                {result.red_flags?.map((flag, i) => (
                  <li key={i} className="red-flag-item">{flag}</li>
                ))}
              </ul>
            </div>
            <div className="flags-box">
              <h3 className="green-flags-title">✅ Trust Signals</h3>
              <ul>
                {result.green_flags?.map((flag, i) => (
                  <li key={i} className="green-flag-item">{flag}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="recommendation-box">
            <h3>💡 AI Recommendation</h3>
            <p>{result.recommendation}</p>
          </div>

          <div className="safety-tips">
            <h3>🛡️ How to Stay Safe</h3>
            <ul>
              <li>Always verify the company on LinkedIn before joining</li>
              <li>Search company name + reviews or scam on Google</li>
              <li>Never pay any registration or training fee</li>
              <li>Ask for official offer letter on company letterhead</li>
              <li>Real companies always use official email domains</li>
              <li>Talk to college placement cell if anything feels wrong</li>
            </ul>
          </div>

        </div>
      )}

    </div>
  )
}

export default InternshipChecker