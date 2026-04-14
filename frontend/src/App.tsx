import { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Copy, Check, Code2, BugPlay, Wand2, Gauge, Lightbulb, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './index.css';

interface AnalysisResponse {
  explanation: string;
  bugs: string;
  complexity: string;
  improvedCode: string;
}

function App() {
  const [view, setView] = useState<'input' | 'output'>('input');
  const [code, setCode] = useState('// Write or paste your algorithm here\nfunction twoSum(nums, target) {\n  for (let i = 0; i < nums.length; i++) {\n    for (let j = i + 1; j < nums.length; j++) {\n      if (nums[i] + nums[j] == target) {\n        return [i, j];\n      }\n    }\n  }\n  return [];\n}');
  const [language, setLanguage] = useState('javascript');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    // Scroll to top when view changes
    window.scrollTo(0, 0);
  }, [view]);

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code, language }),
      });
      
      const data = await response.json();
      setResult(data);
      setView('output');
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Failed to connect to the backend. Make sure the Spring Boot server is running.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopied(section);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleBack = () => {
    setView('input');
  };

  return (
    <>
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>

      <div className="app-container">
        <header className="header">
          <h1>CodeExplain AI</h1>
          <p>Your ultimate pair programming tutor. Understand logic, optimize algorithms, and ship robust code.</p>
        </header>

        {view === 'input' && (
          <div className="view-container">
            <div className="glass-panel">
              <div className="panel-header">
                <h2><Code2 size={24} /> Neural Input</h2>
                <div className="controls">
                  <select 
                    value={language} 
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="java">Java</option>
                    <option value="python">Python</option>
                    <option value="cpp">C++</option>
                    <option value="csharp">C#</option>
                    <option value="go">Go</option>
                    <option value="rust">Rust</option>
                  </select>
                </div>
              </div>
              
              <div className="editor-container">
                <Editor
                  height="100%"
                  language={language}
                  theme="vs-dark"
                  value={code}
                  onChange={(value) => setCode(value || '')}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 16,
                    fontFamily: "'Fira Code', 'JetBrains Mono', monospace",
                    lineHeight: 26,
                    padding: { top: 20 }
                  }}
                />
              </div>

              <button 
                className="primary-btn" 
                onClick={handleAnalyze} 
                disabled={loading || !code.trim()}
              >
                {loading ? <div className="spinner"></div> : <Play size={20} />}
                {loading ? 'Synthesizing Analysis...' : 'Explain & Optimize'}
              </button>
            </div>
          </div>
        )}

        {view === 'output' && result && (
          <div className="view-container">
            <div className="glass-panel">
              <div className="panel-header-buttons">
                <h2><Wand2 size={24} /> AI Analysis Report</h2>
                <button className="secondary-btn" onClick={handleBack}>
                  <ArrowLeft size={18} /> Edit Code / Provide New
                </button>
              </div>
              
              <div className="results-grid">
                {result.explanation && (
                  <div className="result-section">
                    <h3><Lightbulb size={24} /> Conceptual Breakdown</h3>
                    <button className="copy-btn" onClick={() => copyToClipboard(result.explanation, 'explanation')}>
                      {copied === 'explanation' ? <Check size={18} color="var(--success-color)" /> : <Copy size={18} />}
                    </button>
                    <div className="markdown-content">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{result.explanation}</ReactMarkdown>
                    </div>
                  </div>
                )}

                {result.bugs && result.bugs.trim() !== '' && (
                  <div className="result-section">
                    <h3><BugPlay size={24} /> Vulnerabilities & Edge Cases</h3>
                    <button className="copy-btn" onClick={() => copyToClipboard(result.bugs, 'bugs')}>
                      {copied === 'bugs' ? <Check size={18} color="var(--success-color)" /> : <Copy size={18} />}
                    </button>
                    <div className="markdown-content">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{result.bugs}</ReactMarkdown>
                    </div>
                  </div>
                )}

                {result.complexity && result.complexity.trim() !== '' && (
                  <div className="result-section">
                    <h3><Gauge size={24} /> Asymptotic Complexity</h3>
                    <button className="copy-btn" onClick={() => copyToClipboard(result.complexity, 'complexity')}>
                      {copied === 'complexity' ? <Check size={18} color="var(--success-color)" /> : <Copy size={18} />}
                    </button>
                    <div className="markdown-content">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{result.complexity}</ReactMarkdown>
                    </div>
                  </div>
                )}

                {result.improvedCode && result.improvedCode.trim() !== '' && (
                  <div className="result-section">
                    <h3><Code2 size={24} /> Optimized Refactor</h3>
                    <button className="copy-btn" onClick={() => copyToClipboard(result.improvedCode, 'improved')}>
                      {copied === 'improved' ? <Check size={18} color="var(--success-color)" /> : <Copy size={18} />}
                    </button>
                    <div className="markdown-content">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {result.improvedCode}
                      </ReactMarkdown>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
