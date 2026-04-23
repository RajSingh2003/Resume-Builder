import { useState } from 'react'
import { FiZap, FiSend, FiLoader, FiCopy, FiCheck } from 'react-icons/fi'

const SUGGESTIONS = [
  'Improve my professional summary',
  'Make my experience bullet points more impactful',
  'Suggest skills for a software engineer',
  'Write a cover letter intro',
  'Make my resume more ATS-friendly',
]

export default function AIAssistant({ resume, onApply }) {
  const [prompt, setPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const buildContext = () => {
    const { personalInfo, experience, education, skills } = resume
    return `Resume Context:
Name: ${personalInfo?.fullName || 'N/A'}
Job Title: ${personalInfo?.jobTitle || 'N/A'}
Summary: ${personalInfo?.summary || 'None'}
Experience: ${(experience || []).map(e => `${e.position} at ${e.company}`).join(', ') || 'None'}
Education: ${(education || []).map(e => `${e.degree} from ${e.institution}`).join(', ') || 'None'}
Skills: ${(skills || []).flatMap(s => s.items).join(', ') || 'None'}`
  }

  const handleAsk = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    setResponse('')

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are an expert resume coach and career advisor. Help users improve their resumes with specific, actionable advice. Be concise, professional, and practical. Format responses clearly with bullet points where helpful.`,
          messages: [
            {
              role: 'user',
              content: `${buildContext()}\n\nUser Request: ${prompt}`
            }
          ]
        })
      })

      const data = await res.json()
      const text = data.content?.map(c => c.text || '').join('') || 'No response received.'
      setResponse(text)
    } catch (err) {
      setResponse('⚠️ AI assistant unavailable. Please check your connection or try again later.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(response)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAsk()
    }
  }

  return (
    <div className="p-4 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-violet-900/40 border border-violet-700/40 flex items-center justify-center">
          <FiZap className="text-violet-400" size={16} />
        </div>
        <div>
          <h3 className="font-display font-semibold text-white text-sm">AI Resume Assistant</h3>
          <p className="text-slate-500 text-xs">Powered by Claude</p>
        </div>
      </div>

      {/* Quick suggestions */}
      <div>
        <p className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wider">Quick Suggestions</p>
        <div className="flex flex-col gap-1.5">
          {SUGGESTIONS.map(s => (
            <button key={s} onClick={() => setPrompt(s)}
              className="text-left text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-800 px-3 py-2 rounded-lg transition-colors border border-transparent hover:border-slate-700">
              ✦ {s}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div>
        <label className="label">Ask the AI</label>
        <textarea
          className="input resize-none mb-2"
          rows={3}
          placeholder="e.g. Rewrite my summary to sound more senior..."
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleAsk} disabled={loading || !prompt.trim()} className="btn-primary w-full justify-center">
          {loading ? <FiLoader size={15} className="animate-spin" /> : <FiSend size={15} />}
          {loading ? 'Thinking...' : 'Ask AI'}
        </button>
      </div>

      {/* Response */}
      {response && (
        <div className="border border-violet-800/40 rounded-xl bg-violet-950/20 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-violet-300 flex items-center gap-1">
              <FiZap size={11} /> AI Suggestion
            </span>
            <button onClick={handleCopy} className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1">
              {copied ? <FiCheck size={12} className="text-emerald-400" /> : <FiCopy size={12} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
            {response}
          </div>
        </div>
      )}
    </div>
  )
}
