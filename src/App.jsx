import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Dashboard/Navbar'
import Home from './Pages/Home'
import Dashboard from './Pages/Dashboard'
import Builder from './Pages/Builder'
import AtsChecker from './Pages/AtsChecker'
import InternshipChecker from './Pages/InternshipChecker'
import LatexEditor from './Pages/LatexEditor'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/ats-checker" element={<AtsChecker />} />
        <Route path="/internship-checker" element={<InternshipChecker />} />
        <Route path="/latex-editor" element={<LatexEditor />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App