import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bot, Plus, ArrowRight, Clock, Upload, Zap } from 'lucide-react'
import { getAllBots } from '../services/botService'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'
import { SkeletonCard } from '../components/ui/Skeleton'
import ErrorMessage from '../components/ui/ErrorMessage'

function StatCard({ label, value, loading }) {
  return (
    <div className="bg-[#161619] border border-[#2A2A2F] rounded-[10px] px-5 py-4">
      <p className="text-xs text-[#71717A] mb-2 font-medium uppercase tracking-wide">{label}</p>
      {loading ? (
        <div className="h-7 w-10 bg-[#1C1C20] rounded animate-pulse" />
      ) : (
        <p className="text-[26px] font-semibold text-[#F5F5F5] leading-none">{value}</p>
      )}
    </div>
  )
}

function BotCard({ bot, onManage }) {
  const updated = bot.updated_at
    ? new Date(bot.updated_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : null

  return (
    <div className="bg-[#161619] border border-[#2A2A2F] rounded-[10px] p-5 flex flex-col gap-4 hover:border-[#3a3a40] transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[14px] font-semibold text-[#F5F5F5] leading-snug truncate">
            {bot.name}
          </h3>
          {bot.business_name && (
            <span className="inline-block text-[11px] text-[#F43F8C] bg-[#F43F8C]/10 border border-[#F43F8C]/20 px-2 py-0.5 rounded-[6px] mt-1">
              {bot.business_name}
            </span>
          )}
        </div>
        <div className="w-8 h-8 rounded-[8px] bg-[#1C1C20] border border-[#2A2A2F] flex items-center justify-center shrink-0">
          <Bot size={15} className="text-[#71717A]" />
        </div>
      </div>

      {bot.description && (
        <p className="text-sm text-[#71717A] line-clamp-2 leading-relaxed">
          {bot.description}
        </p>
      )}

      <div className="flex items-center justify-between mt-auto pt-1">
        {updated && (
          <span className="flex items-center gap-1.5 text-xs text-[#71717A]">
            <Clock size={11} />
            {updated}
          </span>
        )}
        <button
          onClick={() => onManage(bot)}
          className="flex items-center gap-1.5 text-sm text-[#F43F8C] hover:text-[#FF5A9D] transition-colors ml-auto font-medium"
        >
          Manage <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}

function OnboardingBanner({ onCreateBot }) {
  return (
    <div className="bg-[#111114] border border-[#2A2A2F] rounded-[10px] px-6 py-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-11 h-11 rounded-[10px] bg-[#F43F8C]/10 border border-[#F43F8C]/20 flex items-center justify-center shrink-0">
          <Zap size={20} className="text-[#F43F8C]" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[15px] font-semibold text-[#F5F5F5] mb-1">
            Create your first knowledge bot
          </h3>
          <p className="text-sm text-[#71717A] max-w-md">
            Upload documents, create a bot, and start getting AI-powered answers
            from your own knowledge base.
          </p>
        </div>
        <Button onClick={onCreateBot} className="shrink-0">
          <Plus size={15} />
          Create Bot
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
        {[
          { icon: Bot, step: '1', label: 'Create a bot' },
          { icon: Upload, step: '2', label: 'Upload documents' },
          { icon: Zap, step: '3', label: 'Get AI answers' },
        ].map(({ icon: Icon, step, label }) => (
          <div key={step} className="flex items-center gap-3 bg-[#161619] border border-[#2A2A2F] rounded-[8px] px-4 py-3">
            <div className="w-6 h-6 rounded-full bg-[#F43F8C]/10 border border-[#F43F8C]/20 flex items-center justify-center shrink-0">
              <span className="text-[10px] font-bold text-[#F43F8C]">{step}</span>
            </div>
            <span className="text-sm text-[#A1A1AA]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [bots, setBots] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getAllBots()
      .then((res) => setBots(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const recentBots = bots.slice(0, 4)
  const displayName = user?.name || null

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-semibold text-[#F5F5F5] leading-tight">
            {getGreeting()}{displayName ? `, ${displayName}` : ''}
          </h1>
          <p className="text-sm text-[#A1A1AA] mt-1">
            Manage your bots, documents and knowledge.
          </p>
        </div>
        <Button onClick={() => navigate('/bots/create')}>
          <Plus size={15} />
          New Bot
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
        <StatCard label="Total Bots" value={bots.length} loading={loading} />
        <StatCard label="Active Bots" value={bots.length} loading={loading} />
      </div>

      {/* Error */}
      {error && <ErrorMessage message={error} />}

      {/* Onboarding or Recent Bots */}
      {!loading && !error && bots.length === 0 ? (
        <OnboardingBanner onCreateBot={() => navigate('/bots/create')} />
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-[#F5F5F5]">Recent Bots</h2>
            <button
              onClick={() => navigate('/bots')}
              className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors flex items-center gap-1"
            >
              View all <ArrowRight size={13} />
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recentBots.map((bot) => (
                <BotCard
                  key={bot.id}
                  bot={bot}
                  onManage={(b) => navigate(`/bots/${b.id}/documents`)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Quick actions — only shown when bots exist */}
      {!loading && bots.length > 0 && (
        <div>
          <h2 className="text-[15px] font-semibold text-[#F5F5F5] mb-3">Quick actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => navigate('/bots/create')}
              className="flex items-center gap-3 bg-[#161619] border border-[#2A2A2F] rounded-[10px] px-4 py-4 text-left hover:border-[#3a3a40] transition-colors group"
            >
              <div className="w-8 h-8 rounded-[8px] bg-[#1C1C20] border border-[#2A2A2F] flex items-center justify-center shrink-0">
                <Plus size={15} className="text-[#71717A] group-hover:text-[#F43F8C] transition-colors" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#F5F5F5]">Create new bot</p>
                <p className="text-xs text-[#71717A]">Add a new knowledge bot</p>
              </div>
            </button>
            <button
              onClick={() => navigate('/bots')}
              className="flex items-center gap-3 bg-[#161619] border border-[#2A2A2F] rounded-[10px] px-4 py-4 text-left hover:border-[#3a3a40] transition-colors group"
            >
              <div className="w-8 h-8 rounded-[8px] bg-[#1C1C20] border border-[#2A2A2F] flex items-center justify-center shrink-0">
                <Bot size={15} className="text-[#71717A] group-hover:text-[#F43F8C] transition-colors" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#F5F5F5]">Manage bots</p>
                <p className="text-xs text-[#71717A]">View and edit all your bots</p>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
