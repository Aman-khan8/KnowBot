import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { getCurrentUser } from '../services/authService'
import { LogOut, User, Calendar, Mail } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'
import { Skeleton } from '../components/ui/Skeleton'

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 py-3.5 border-b border-[#202024] last:border-b-0">
      <div className="w-7 h-7 rounded-[6px] bg-[#1C1C20] border border-[#2A2A2F] flex items-center justify-center shrink-0">
        <Icon size={14} className="text-[#71717A]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-[#71717A] mb-0.5">{label}</p>
        <p className="text-sm text-[#F5F5F5] font-medium truncate">{value}</p>
      </div>
    </div>
  )
}

export default function SettingsPage() {
  const { user: localUser, logout } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const [profile, setProfile] = useState(null)
  const [loadingProfile, setLoadingProfile] = useState(true)
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    getCurrentUser()
      .then((res) => setProfile(res.data))
      .catch(() => {
        // Fall back to locally cached user if /me fails
        setProfile(localUser)
      })
      .finally(() => setLoadingProfile(false))
  }, [localUser])

  const handleLogout = async () => {
    setLoggingOut(true)
    await logout()
    addToast('Logged out successfully', 'success')
    navigate('/login')
  }

  const joined = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : null

  return (
    <div className="max-w-xl">
      <PageHeader title="Settings" description="Manage your account." />

      {/* Profile card */}
      <div className="bg-[#161619] border border-[#2A2A2F] rounded-[10px] mb-4">
        <div className="px-5 py-4 border-b border-[#2A2A2F]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F43F8C]/10 border border-[#F43F8C]/20 flex items-center justify-center shrink-0">
              <User size={18} className="text-[#F43F8C]" />
            </div>
            <div>
              {loadingProfile ? (
                <>
                  <Skeleton className="h-4 w-28 mb-1" />
                  <Skeleton className="h-3 w-36" />
                </>
              ) : (
                <>
                  <p className="text-sm font-semibold text-[#F5F5F5]">
                    {profile?.name || 'Your Account'}
                  </p>
                  <p className="text-xs text-[#71717A]">
                    {profile?.email || `ID: ${profile?.id}`}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="px-5">
          {loadingProfile ? (
            <div className="py-4 space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : (
            <>
              {profile?.name && (
                <InfoRow icon={User} label="Full name" value={profile.name} />
              )}
              {profile?.email && (
                <InfoRow icon={Mail} label="Email" value={profile.email} />
              )}
              {joined && (
                <InfoRow icon={Calendar} label="Member since" value={joined} />
              )}
            </>
          )}
        </div>
      </div>

      {/* Logout */}
      <div className="bg-[#161619] border border-[#2A2A2F] rounded-[10px] px-5 py-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[#F5F5F5]">Sign out</p>
            <p className="text-xs text-[#71717A] mt-0.5">
              You'll need to sign in again to access your account.
            </p>
          </div>
          <Button
            variant="danger"
            onClick={handleLogout}
            loading={loggingOut}
            disabled={loggingOut}
            size="sm"
          >
            <LogOut size={14} />
            {loggingOut ? 'Signing out...' : 'Sign out'}
          </Button>
        </div>
      </div>

      {/* About */}
      <div className="bg-[#161619] border border-[#2A2A2F] rounded-[10px] px-5 py-4">
        <p className="text-xs font-semibold text-[#F5F5F5] mb-1">About KnowBot</p>
        <p className="text-xs text-[#71717A] leading-relaxed">
          KnowBot is an AI-powered knowledge management platform. Upload documents,
          create bots, and get instant answers powered by semantic search and
          large language models.
        </p>
      </div>
    </div>
  )
}
