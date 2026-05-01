import { useState, useRef, useEffect } from 'react'
import "../Styles/Atschecker.css"
 
// ✅ Load PDF.js from CDN (no npm install needed, 100% works in browser)
const loadPdfJs = () => {
  return new Promise((resolve) => {
    if (window.pdfjsLib) {
      resolve(window.pdfjsLib)
      return
    }
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'
    script.onload = () => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'
      resolve(window.pdfjsLib)
    }
    document.head.appendChild(script)
  })
}
 
// ✅ Extract text from PDF using CDN pdf.js
const extractFromPDF = async (file) => {
  const pdfjsLib = await loadPdfJs()
  const arrayBuffer = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
  let fullText = ''
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()
    const pageText = content.items.map((item) => item.str).join(' ')
    fullText += pageText + '\n'
  }
  return fullText.trim()
}
 
// ✅ Extract text from DOCX using mammoth CDN
const loadMammoth = () => {
  return new Promise((resolve) => {
    if (window.mammoth) {
      resolve(window.mammoth)
      return
    }
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js'
    script.onload = () => resolve(window.mammoth)
    document.head.appendChild(script)
  })
}
 
const extractFromDOCX = async (file) => {
  const mammoth = await loadMammoth()
  const arrayBuffer = await file.arrayBuffer()
  const result = await mammoth.extractRawText({ arrayBuffer })
  return result.value.trim()
}
 
function AtsChecker() {
  const [resumeText, setResumeText] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [fileLoading, setFileLoading] = useState(false)
  const [fileName, setFileName] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const fileInputRef = useRef(null)
 
  // Preload PDF.js on mount so first upload is faster
  useEffect(() => { loadPdfJs() }, [])
 
  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
 
    setFileLoading(true)
    setFileName(file.name)
    setError('')
    setResumeText('')
 
    try {
      let text = ''
 
      if (file.type === 'application/pdf') {
        text = await extractFromPDF(file)
      } else if (
        file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
        file.name.endsWith('.docx')
      ) {
        text = await extractFromDOCX(file)
      } else {
        setError('❌ Sirf PDF aur DOCX files supported hain!')
        setFileLoading(false)
        return
      }
 
      if (!text || text.length < 50) {
        setError('⚠️ File se text extract nahi hua. Try karo: File > Save As > PDF (text-based)')
        setFileLoading(false)
        return
      }
 
      setResumeText(text)
      setError('')
    } catch (err) {
      console.error('File read error:', err)
      setError('❌ File read nahi ho rahi. Ensure karo PDF scanned nahi hai (text-based hona chahiye).')
    }
 
    setFileLoading(false)
  }
 
  const analyzeATS = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      setError('⚠️ Resume aur Job Description dono fill karo!')
      return
    }
 
    setError('')
    setLoading(true)
    setResult(null)
 
    try {
      const prompt = `You are an expert ATS analyzer. Analyze this resume against the job description.
Return ONLY a valid JSON object with no extra text, no markdown, no backticks:
{
  "score": <number 0-100>,
  "keyword_matches": ["keyword1", "keyword2"],
  "missing_keywords": ["keyword1", "keyword2"],
  "suggestions": ["suggestion1", "suggestion2", "suggestion3"],
  "section_scores": {
    "skills": <number 0-100>,
    "experience": <number 0-100>,
    "education": <number 0-100>
  }
}
 
Resume: ${resumeText}
Job Description: ${jobDescription}`
 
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
      console.log('Gemini Response:', data)
 
      // ✅ Proper error handling
      if (!response.ok || !data.candidates || data.candidates.length === 0) {
        const reason = data?.error?.message || `Status ${response.status}`
        if (response.status === 429) {
          setError('⏳ Rate limit exceeded! 1-2 minute wait karo aur dobara try karo.')
        } else {
          setError(`❌ API Error: ${reason}`)
        }
        setLoading(false)
        return
      }
 
      const text = data.candidates[0].content.parts[0].text
      const clean = text.replace(/```json|```/g, '').trim()
      const parsed = JSON.parse(clean)
      setResult(parsed)
 
    } catch (err) {
      console.error('Analyze error:', err)
      setError('❌ Kuch galat hua. Console check karo.')
    }
 
    setLoading(false)
  }
 
  const getScoreClass = (score) => {
    if (score >= 70) return 'score-high'
    if (score >= 40) return 'score-medium'
    return 'score-low'
  }
 
  const getScoreLabel = (score) => {
    if (score >= 70) return '🎉 Great Match!'
    if (score >= 40) return '⚡ Average Match'
    return '❌ Poor Match'
  }
 
  return (
    <div className="ats-page">
 
      <div className="ats-header">
        <h1>ATS <span>Score Checker</span></h1>
        <p>PDF ya DOCX upload karo — text automatically extract ho jayega!</p>
      </div>
 
      <div className="ats-input-section">
        <div className="ats-input-box">
          <h3>📄 Your Resume</h3>
 
          {/* Upload Area */}
          <div
            className="file-upload-area"
            onClick={() => fileInputRef.current.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              const file = e.dataTransfer.files[0]
              if (file) {
                fileInputRef.current.files = e.dataTransfer.files
                handleFileUpload({ target: { files: e.dataTransfer.files } })
              }
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx"
              style={{ display: 'none' }}
              onChange={handleFileUpload}
            />
 
            {fileLoading ? (
              <div className="file-upload-loading">
                <span className="file-spinner" />
                <span>PDF se text extract ho raha hai...</span>
              </div>
            ) : fileName && resumeText ? (
              <div className="file-upload-success">
                <span style={{ fontSize: '24px' }}>✅</span>
                <div>
                  <strong>{fileName}</strong>
                  <p>{resumeText.length} characters extracted • Click to change</p>
                </div>
              </div>
            ) : (
              <div className="file-upload-empty">
                <span style={{ fontSize: '32px' }}>📁</span>
                <strong>Click karo ya drag & drop karo</strong>
                <p>PDF ya DOCX — text automatically fill ho jayega</p>
              </div>
            )}
          </div>
 
          {/* Textarea — shows extracted text, editable */}
          <textarea
            placeholder="Text yahan automatically aayega upload ke baad, ya manually paste karo..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />
        </div>
 
        <div className="ats-input-box">
          <h3>💼 Job Description</h3>
          <textarea
            placeholder="Poori job description paste karo yahan (requirements, skills, responsibilities)..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            style={{ height: '100%', minHeight: '300px' }}
          />
        </div>
      </div>
 
      {error && (
        <div style={{ textAlign: 'center', color: '#f87171', marginBottom: '20px', fontSize: '15px' }}>
          {error}
        </div>
      )}
 
      <div className="ats-btn-wrapper">
        <button
          className="ats-analyze-btn"
          onClick={analyzeATS}
          disabled={loading || fileLoading}
        >
          {loading ? '⏳ Analyzing...' : '🎯 Analyze ATS Score'}
        </button>
      </div>
 
      {loading && (
        <div className="ats-loading">
          <span>AI tumhara resume analyze kar raha hai...</span>
        </div>
      )}
 
      {result && (
        <div className="ats-results">
 
          <div className="ats-score-card">
            <h2>Your ATS Score</h2>
            <div className={`ats-score-number ${getScoreClass(result.score)}`}>
              {result.score}
            </div>
            <div className="ats-score-label">{getScoreLabel(result.score)}</div>
            <div className="ats-score-bar">
              <div className="ats-score-fill" style={{ width: `${result.score}%` }} />
            </div>
          </div>
 
          <div className="ats-results-grid">
            <div className="ats-result-box">
              <h3>✅ Matched Keywords</h3>
              <ul>
                {result.keyword_matches?.map((kw, i) => (
                  <li key={i} className="keyword-match">{kw}</li>
                ))}
              </ul>
            </div>
            <div className="ats-result-box">
              <h3>❌ Missing Keywords</h3>
              <ul>
                {result.missing_keywords?.map((kw, i) => (
                  <li key={i} className="keyword-missing">{kw}</li>
                ))}
              </ul>
            </div>
          </div>
 
          <div className="ats-suggestions">
            <h3>💡 Suggestions to Improve</h3>
            <ul>
              {result.suggestions?.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
 
          <div className="ats-section-scores">
            <h3>📊 Section Scores</h3>
            {Object.entries(result.section_scores || {}).map(([key, val]) => (
              <div key={key} className="section-score-item">
                <div className="section-score-label">
                  <span>{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                  <span>{val}%</span>
                </div>
                <div className="section-score-bar">
                  <div className="section-score-fill" style={{ width: `${val}%` }} />
                </div>
              </div>
            ))}
          </div>
 
        </div>
      )}
 
    </div>
  )
}
 
export default AtsChecker