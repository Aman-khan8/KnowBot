import React from 'react'
import { Link } from 'react-router-dom'
import {
  Zap,
  Upload,
  Bot,
  MessageSquare,
  ArrowRight,
  CheckCircle,
  FileText,
  Search,
  Shield,
} from 'lucide-react'

// ── Reusable pieces ──────────────────────────────────────────────────────────

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-7 h-7 rounded-[6px] bg-[#F43F8C] flex items-center justify-center">
        <Zap size={14} className="text-white" fill="white" />
      </div>
      <span className="text-[15px] font-semibold text-[#F5F5F5] tracking-tight">
        KnowBot
      </span>
    </div>
  )
}

function StepCard({ number, icon: Icon, title, description }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#F43F8C]/10 border border-[#F43F8C]/20 flex items-center justify-center shrink-0">
          <span className="text-xs font-semibold text-[#F43F8C]">{number}</span>
        </div>
        <div className="h-px flex-1 bg-[#2A2A2F]" />
      </div>
      <div className="w-10 h-10 rounded-[10px] bg-[#161619] border border-[#2A2A2F] flex items-center justify-center">
        <Icon size={19} className="text-[#A1A1AA]" />
      </div>
      <div>
        <h3 className="text-[15px] font-semibold text-[#F5F5F5] mb-1">{title}</h3>
        <p className="text-sm text-[#71717A] leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

function FeatureRow({ icon: Icon, title, description }) {
  return (
    <div className="flex gap-4 py-5 border-b border-[#202024] last:border-b-0">
      <div className="w-9 h-9 rounded-[8px] bg-[#161619] border border-[#2A2A2F] flex items-center justify-center shrink-0 mt-0.5">
        <Icon size={17} className="text-[#F43F8C]" />
      </div>
      <div>
        <p className="text-sm font-semibold text-[#F5F5F5] mb-0.5">{title}</p>
        <p className="text-sm text-[#71717A] leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F5F5F5]">
      {/* Nav */}
      <header className="border-b border-[#2A2A2F] px-5 sm:px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between h-14">
          <Logo />
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-[#F43F8C] hover:bg-[#FF5A9D] text-white text-sm font-medium px-4 py-2 rounded-[8px] transition-colors"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-[#F43F8C]/10 border border-[#F43F8C]/20 text-[#F43F8C] text-xs font-medium px-3 py-1.5 rounded-full mb-7">
          <Zap size={11} fill="currentColor" />
          AI-powered knowledge management
        </div>
        <h1 className="text-[40px] sm:text-[52px] font-semibold text-[#F5F5F5] leading-[1.15] tracking-tight mb-5 max-w-3xl mx-auto">
          Turn your documents into{' '}
          <span className="text-[#F43F8C]">AI-powered</span> knowledge bots
        </h1>
        <p className="text-[17px] text-[#A1A1AA] leading-relaxed max-w-xl mx-auto mb-9">
          Upload PDFs and documents, create intelligent bots from your knowledge,
          and get instant answers — all in one dashboard.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 bg-[#F43F8C] hover:bg-[#FF5A9D] text-white font-medium px-6 py-3 rounded-[8px] transition-colors text-[15px]"
          >
            Start for free
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-transparent border border-[#2A2A2F] hover:bg-[#161619] text-[#F5F5F5] font-medium px-6 py-3 rounded-[8px] transition-colors text-[15px]"
          >
            Sign in
          </Link>
        </div>
      </section>

      {/* Product mockup strip */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-20">
        <div className="bg-[#111114] border border-[#2A2A2F] rounded-[12px] overflow-hidden">
          {/* Fake browser chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[#2A2A2F]">
            <div className="w-2.5 h-2.5 rounded-full bg-[#2A2A2F]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#2A2A2F]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#2A2A2F]" />
            <div className="ml-3 flex-1 h-5 max-w-[240px] bg-[#1C1C20] rounded-[4px]" />
          </div>
          {/* Dashboard preview */}
          <div className="flex h-52 sm:h-64">
            {/* Sidebar */}
            <div className="w-[160px] shrink-0 border-r border-[#2A2A2F] p-3 hidden sm:block">
              <div className="flex items-center gap-2 mb-4 px-1">
                <div className="w-5 h-5 rounded bg-[#F43F8C]" />
                <div className="h-3 w-16 bg-[#1C1C20] rounded" />
              </div>
              {['Dashboard', 'Bots', 'Settings'].map((item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-2 px-2 py-2 rounded-[6px] mb-0.5 ${
                    i === 0 ? 'bg-[#F43F8C]/10' : ''
                  }`}
                >
                  <div
                    className={`w-3 h-3 rounded-sm ${
                      i === 0 ? 'bg-[#F43F8C]' : 'bg-[#2A2A2F]'
                    }`}
                  />
                  <div
                    className={`h-2.5 w-14 rounded ${
                      i === 0 ? 'bg-[#F43F8C]/40' : 'bg-[#2A2A2F]'
                    }`}
                  />
                </div>
              ))}
            </div>
            {/* Content */}
            <div className="flex-1 p-5">
              <div className="h-4 w-36 bg-[#1C1C20] rounded mb-4" />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="bg-[#161619] border border-[#2A2A2F] rounded-[8px] p-3"
                  >
                    <div className="h-2.5 w-12 bg-[#2A2A2F] rounded mb-2" />
                    <div className="h-5 w-8 bg-[#F43F8C]/20 rounded" />
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-8 bg-[#161619] border border-[#2A2A2F] rounded-[8px]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-20">
        <div className="mb-10">
          <p className="text-xs font-semibold text-[#F43F8C] uppercase tracking-widest mb-2">
            How it works
          </p>
          <h2 className="text-[28px] font-semibold text-[#F5F5F5] leading-tight">
            From documents to answers in minutes
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <StepCard
            number="1"
            icon={Upload}
            title="Upload your documents"
            description="Upload any PDF. KnowBot extracts and processes all the text into a searchable knowledge base."
          />
          <StepCard
            number="2"
            icon={Bot}
            title="Create a knowledge bot"
            description="Give your bot a name, describe what it does, and assign your documents to it."
          />
          <StepCard
            number="3"
            icon={MessageSquare}
            title="Get instant answers"
            description="Your bot uses AI to search your documents and answer questions with precision."
          />
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
          <div>
            <p className="text-xs font-semibold text-[#F43F8C] uppercase tracking-widest mb-2">
              Features
            </p>
            <h2 className="text-[28px] font-semibold text-[#F5F5F5] leading-tight mb-3">
              Everything you need to manage knowledge
            </h2>
            <p className="text-[15px] text-[#71717A] leading-relaxed">
              KnowBot gives you a complete platform for building AI bots backed by
              your own documents — no technical setup required.
            </p>
            <div className="mt-6 space-y-2">
              {[
                'Document upload and processing',
                'Multiple bots per account',
                'Secure document storage',
                'Rename and manage documents',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle size={15} className="text-[#4ADE80] shrink-0" />
                  <span className="text-sm text-[#A1A1AA]">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#111114] border border-[#2A2A2F] rounded-[12px] overflow-hidden">
            <FeatureRow
              icon={FileText}
              title="Document management"
              description="Upload, view, rename and delete documents. Keep your bot's knowledge base clean and up to date."
            />
            <FeatureRow
              icon={Search}
              title="Semantic search"
              description="Powered by vector embeddings and pgvector, KnowBot finds the most relevant content from your documents."
            />
            <FeatureRow
              icon={Shield}
              title="Secure by default"
              description="Documents are stored securely on AWS S3. Access is controlled per bot and per user."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-20">
        <div className="bg-[#111114] border border-[#2A2A2F] rounded-[12px] px-8 py-12 text-center">
          <h2 className="text-[28px] font-semibold text-[#F5F5F5] mb-3">
            Ready to build your first bot?
          </h2>
          <p className="text-[15px] text-[#71717A] mb-7 max-w-sm mx-auto">
            Create an account, upload your documents, and have an AI bot answering
            questions in minutes.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 bg-[#F43F8C] hover:bg-[#FF5A9D] text-white font-medium px-7 py-3 rounded-[8px] transition-colors text-[15px]"
          >
            Get started free
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2A2A2F] px-5 sm:px-8 py-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <Logo />
          <p className="text-xs text-[#71717A]">
            © {new Date().getFullYear()} KnowBot. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-xs text-[#71717A] hover:text-[#A1A1AA] transition-colors">
              Sign in
            </Link>
            <Link to="/signup" className="text-xs text-[#71717A] hover:text-[#A1A1AA] transition-colors">
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
