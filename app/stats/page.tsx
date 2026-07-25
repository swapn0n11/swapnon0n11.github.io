'use client'

import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts'

type PublicData = {
  totalViews: number
  uniqueVisitors: number
  topPages: { page: string, views: number }[]
  topCountries: { country: string, views: number }[]
  topDevices: { device: string, count: number }[]
  topBrowsers: { browser: string, count: number }[]
  dailyViews: { date: string, views: number, visitors: number }[]
}

type PrivateData = PublicData & {
  topReferrers: { referrer: string, count: number }[]
  topOS: { os: string, count: number }[]
  recentEvents: { page: string, device: string, browser: string, os: string, country: string, created_at: string }[]
}

const ACCENT = '#7b61ff'
const ACCENT2 = '#a78bfa'
const ACCENT3 = '#38bdf8'
const GREEN = '#4ade80'

export default function Stats() {
  const [data, setData] = useState<PublicData | PrivateData | null>(null)
  const [loading, setLoading] = useState(true)
  const [isPrivate, setIsPrivate] = useState(false)
  const [token, setToken] = useState<string | null>(null)
  const [showLogin, setShowLogin] = useState(false)
  const [uid, setUid] = useState('')
  const [pwd, setPwd] = useState('')
  const [loginError, setLoginError] = useState('')

  async function fetchPublic() {
    const res = await fetch('/api/analytics/public')
    const json = await res.json()
    setData(json)
    setLoading(false)
  }

  async function fetchPrivate(t: string) {
    const res = await fetch('/api/analytics/private', {
      headers: { Authorization: `Bearer ${t}` }
    })
    if (res.ok) {
      const json = await res.json()
      setData(json)
      setIsPrivate(true)
    }
    setLoading(false)
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    const res = await fetch('/api/analytics/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uid, pwd })
    })
    if (res.ok) {
      const { token: t } = await res.json()
      setToken(t)
      sessionStorage.setItem('stats_token', t)
      setShowLogin(false)
      setLoginError('')
      fetchPrivate(t)
    } else {
      setLoginError('Invalid credentials')
    }
  }

  useEffect(() => {
    const saved = sessionStorage.getItem('stats_token')
    if (saved) {
      setToken(saved)
      fetchPrivate(saved)
    } else {
      fetchPublic()
    }
  }, [])

  if (loading) return (
    <main className="stats-main">
      <div className="stats-loading">
        <div className="ghost-dot" />
        <span>loading_analytics...</span>
      </div>
    </main>
  )

  return (
    <main className="stats-main">
      <div className="stats-container">

        {/* Header */}
        <div className="stats-header">
          <div className="brand-row">
            <div className="ghost-dot" />
            <span className="brand-label">
              phantom_labss // {isPrivate ? 'private_analytics' : 'public_analytics'}
            </span>
          </div>
          <div className="stats-header-row">
            <h1 className="stats-title">
              Site <span>Analytics</span>
            </h1>
            <button
              className={`stats-mode-btn ${isPrivate ? 'private' : ''}`}
              onClick={() => isPrivate ? (setIsPrivate(false), fetchPublic()) : setShowLogin(true)}
            >
              {isPrivate ? '🔓 public view' : '🔐 private view'}
            </button>
          </div>
          <p className="page-subtitle">
            // {isPrivate ? 'full data unlocked' : 'anonymized public view'} — swapnonil.me
          </p>
        </div>

        {/* Login modal */}
        {showLogin && (
          <div className="login-overlay" onClick={() => setShowLogin(false)}>
            <div className="login-modal" onClick={e => e.stopPropagation()}>
              <div className="login-title">// auth_required</div>
              <form onSubmit={handleLogin} className="login-form">
                <input
                  type="text" placeholder="uid"
                  value={uid} onChange={e => setUid(e.target.value)}
                  className="login-input" required autoFocus
                />
                <input
                  type="password" placeholder="pwd"
                  value={pwd} onChange={e => setPwd(e.target.value)}
                  className="login-input" required
                />
                {loginError && <span className="login-error">{loginError}</span>}
                <button type="submit" className="login-btn">authenticate →</button>
              </form>
            </div>
          </div>
        )}

        {/* Stats cards */}
        <div className="stats-cards">
          <div className="stats-card">
            <div className="stats-card-label">// total_views</div>
            <div className="stats-card-value">{data?.totalViews.toLocaleString()}</div>
          </div>
          <div className="stats-card">
            <div className="stats-card-label">// unique_visitors</div>
            <div className="stats-card-value">{data?.uniqueVisitors.toLocaleString()}</div>
          </div>
          <div className="stats-card">
            <div className="stats-card-label">// pages_tracked</div>
            <div className="stats-card-value">{data?.topPages.length}</div>
          </div>
          <div className="stats-card">
            <div className="stats-card-label">// top_country</div>
            <div className="stats-card-value">{data?.topCountries[0]?.country || '—'}</div>
          </div>
        </div>

        {/* Daily views chart */}
        <div className="stats-panel">
          <div className="stats-panel-title">// daily_traffic — last 30 days</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data?.dailyViews}>
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} tickFormatter={d => d.slice(5)} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip
                contentStyle={{ background: '#05050f', border: '1px solid rgba(123,97,255,0.3)', borderRadius: 8, fontFamily: 'Space Mono' }}
                labelStyle={{ color: '#a78bfa' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Line type="monotone" dataKey="views" stroke={ACCENT} strokeWidth={2} dot={false} name="views" />
              <Line type="monotone" dataKey="visitors" stroke={ACCENT3} strokeWidth={2} dot={false} name="visitors" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Two col grid */}
        <div className="stats-grid">

          {/* Top pages */}
          <div className="stats-panel">
            <div className="stats-panel-title">// top_pages</div>
            {data?.topPages.map((p, i) => (
              <div key={i} className="stats-bar-row">
                <span className="stats-bar-label">{p.page}</span>
                <div className="stats-bar-track">
                  <div className="stats-bar-fill" style={{ width: `${(p.views / (data.topPages[0]?.views || 1)) * 100}%` }} />
                </div>
                <span className="stats-bar-count">{p.views}</span>
              </div>
            ))}
          </div>

          {/* Top countries */}
          <div className="stats-panel">
            <div className="stats-panel-title">// top_countries</div>
            {data?.topCountries.map((c, i) => (
              <div key={i} className="stats-bar-row">
                <span className="stats-bar-label">{c.country}</span>
                <div className="stats-bar-track">
                  <div className="stats-bar-fill" style={{ width: `${(c.views / (data.topCountries[0]?.views || 1)) * 100}%` }} />
                </div>
                <span className="stats-bar-count">{c.views}</span>
              </div>
            ))}
          </div>

          {/* Devices */}
          <div className="stats-panel">
            <div className="stats-panel-title">// devices</div>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={data?.topDevices}>
                <XAxis dataKey="device" tick={{ fill: '#64748b', fontSize: 10 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
                <Tooltip contentStyle={{ background: '#05050f', border: '1px solid rgba(123,97,255,0.3)', borderRadius: 8, fontFamily: 'Space Mono' }} itemStyle={{ color: '#e2e8f0' }} />
                <Bar dataKey="count" radius={[4,4,0,0]}>
                  {data?.topDevices.map((_, i) => (
                    <Cell key={i} fill={[ACCENT, ACCENT2, ACCENT3][i % 3]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Browsers */}
          <div className="stats-panel">
            <div className="stats-panel-title">// browsers</div>
            {data?.topBrowsers.map((b, i) => (
              <div key={i} className="stats-bar-row">
                <span className="stats-bar-label">{b.browser}</span>
                <div className="stats-bar-track">
                  <div className="stats-bar-fill" style={{ width: `${(b.count / (data.topBrowsers[0]?.count || 1)) * 100}%`, background: `linear-gradient(90deg, ${ACCENT2}, ${ACCENT3})` }} />
                </div>
                <span className="stats-bar-count">{b.count}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Private only sections */}
        {isPrivate && (data as PrivateData) && (
          <>
            {/* Referrers */}
            <div className="stats-panel">
              <div className="stats-panel-title">// top_referrers <span className="private-badge">private</span></div>
              {(data as PrivateData).topReferrers.length === 0
                ? <div className="stats-empty">// no referrer data yet</div>
                : (data as PrivateData).topReferrers.map((r, i) => (
                  <div key={i} className="stats-bar-row">
                    <span className="stats-bar-label">{r.referrer || 'direct'}</span>
                    <div className="stats-bar-track">
                      <div className="stats-bar-fill" style={{ width: `${(r.count / ((data as PrivateData).topReferrers[0]?.count || 1)) * 100}%`, background: `linear-gradient(90deg, ${GREEN}, ${ACCENT3})` }} />
                    </div>
                    <span className="stats-bar-count">{r.count}</span>
                  </div>
                ))
              }
            </div>

            {/* Recent events */}
            <div className="stats-panel">
              <div className="stats-panel-title">// recent_events <span className="private-badge">private</span></div>
              <div className="events-table">
                <div className="events-header">
                  <span>page</span>
                  <span>device</span>
                  <span>browser</span>
                  <span>country</span>
                  <span>time</span>
                </div>
                {(data as PrivateData).recentEvents.map((e, i) => (
                  <div key={i} className="events-row">
                    <span>{e.page}</span>
                    <span>{e.device}</span>
                    <span>{e.browser}</span>
                    <span>{e.country}</span>
                    <span>{new Date(e.created_at).toLocaleTimeString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

      </div>
    </main>
  )
}