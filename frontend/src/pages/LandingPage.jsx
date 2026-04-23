import { Link } from 'react-router-dom'
import { FiFileText, FiZap, FiDownload, FiShield, FiArrowRight, FiCheck, FiStar } from 'react-icons/fi'

const features = [
  { icon: FiFileText, title: 'Multiple Templates', desc: '5 stunning ATS-friendly resume templates designed by professionals.' },
  { icon: FiZap, title: 'AI Suggestions', desc: 'Get intelligent recommendations to improve your resume content.' },
  { icon: FiDownload, title: 'PDF Export', desc: 'Download your resume as a polished, print-ready PDF in one click.' },
  { icon: FiShield, title: 'Secure Storage', desc: 'Save multiple resumes securely. Access and edit anytime, anywhere.' },
]

const steps = [
  { num: '01', title: 'Create Account', desc: 'Sign up for free and start building your resume immediately.' },
  { num: '02', title: 'Choose Template', desc: 'Select from professional templates and customize to your style.' },
  { num: '03', title: 'Fill Your Details', desc: 'Add your experience, skills, education, and more with our easy editor.' },
  { num: '04', title: 'Download & Share', desc: 'Export as PDF or share your live resume link with employers.' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-slate-800/60 backdrop-blur-sm sticky top-0 z-50 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
              <FiFileText className="text-white text-sm" />
            </div>
            <span className="font-display font-bold text-xl text-white">ResumeForge</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-ghost text-sm">Sign in</Link>
            <Link to="/register" className="btn-primary text-sm">Get Started Free</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 badge-primary mb-6 px-4 py-2 text-sm">
          <FiStar size={12} />
          AI-Powered Resume Builder
        </div>
        <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          Build Resumes That
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-violet-400">
            Get You Hired
          </span>
        </h1>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Create professional, ATS-optimized resumes with real-time preview, AI suggestions, and beautiful templates. Land your dream job faster.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link to="/register" className="btn-primary text-base px-8 py-3.5 shadow-2xl shadow-primary-900/50">
            Start Building Free <FiArrowRight />
          </Link>
          <Link to="/login" className="btn-secondary text-base px-8 py-3.5">
            Sign In
          </Link>
        </div>
        <div className="flex items-center justify-center gap-6 mt-8 text-sm text-slate-500">
          {['No credit card required', 'Free forever plan', 'Export as PDF'].map(t => (
            <span key={t} className="flex items-center gap-1.5"><FiCheck className="text-emerald-500" size={14} />{t}</span>
          ))}
        </div>
      </section>

      {/* Feature cards */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Everything You Need</h2>
          <p className="text-slate-400 text-lg">Professional tools to create a resume that stands out</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-6 hover:border-primary-800/60 transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-primary-900/40 border border-primary-800/40 flex items-center justify-center mb-4 group-hover:bg-primary-600/20 transition-colors">
                <Icon className="text-primary-400 text-xl" />
              </div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-slate-400 text-lg">Get your professional resume ready in minutes</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map(({ num, title, desc }) => (
            <div key={num} className="relative text-center">
              <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center mx-auto mb-4">
                <span className="font-display font-bold text-primary-400 text-lg">{num}</span>
              </div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="card p-12 border-primary-800/30 bg-gradient-to-br from-primary-950/50 to-slate-900/50">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Land Your Dream Job?
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Join thousands of professionals who built their careers with ResumeForge
          </p>
          <Link to="/register" className="btn-primary text-base px-10 py-4 mx-auto shadow-2xl shadow-primary-900/50">
            Build Your Resume Now <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/60 py-8 text-center text-slate-500 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-5 h-5 rounded bg-primary-600 flex items-center justify-center">
            <FiFileText className="text-white text-xs" />
          </div>
          <span className="font-display font-bold text-white">ResumeForge</span>
        </div>
        <p>© {new Date().getFullYear()} ResumeForge. Built for ambitious professionals.</p>
      </footer>
    </div>
  )
}
