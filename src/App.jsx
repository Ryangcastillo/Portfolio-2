import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

import { Navbar, Footer, ChatBot } from '@/components'
import Home from '@/pages/Home'
import DataAnalysis from '@/pages/DataAnalysis'
import MachineLearning from '@/pages/MachineLearning'
import WebApps from '@/pages/WebApps'
import AIAgents from '@/pages/AIAgents'
import { ThemeProvider } from '@/contexts/ThemeContext'

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-background text-foreground">
          <Navbar />

          <main className="flex-1" id="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/data-analysis" element={<DataAnalysis />} />
              <Route path="/machine-learning" element={<MachineLearning />} />
              <Route path="/web-apps" element={<WebApps />} />
              <Route path="/ai-agents" element={<AIAgents />} />
            </Routes>
          </main>

          <Footer />
          <ChatBot />
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
