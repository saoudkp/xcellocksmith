'use client'

import React from 'react'

/* ── Inline SVG icons (no external deps) ── */
const ShieldIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

const KeyIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
  </svg>
)

const LockIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)

const ClockIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

const features = [
  { icon: <ShieldIcon />, title: 'Secure Access', desc: 'Role-based permissions keep your content safe' },
  { icon: <KeyIcon />, title: 'Full Control', desc: 'Manage services, quotes, reviews & more' },
  { icon: <LockIcon />, title: 'Media Library', desc: 'Upload and organize images with ease' },
  { icon: <ClockIcon />, title: '24/7 Updates', desc: 'Push changes to your site instantly' },
]

const CustomLoginView: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <div className="xcel-login-split">
      {/* ── Left: Infographic panel ── */}
      <div className="xcel-login-left">
        <div className="xcel-login-left-bg" />
        <div className="xcel-login-left-content">
          <div className="xcel-login-left-header">
            <img
              src="/xcel-logo-sm.png"
              alt="Xcel Locksmith"
              width={64}
              height={64}
              className="xcel-login-left-logo"
            />
            <div>
              <h1 className="xcel-login-left-title">Xcel Locksmith</h1>
              <p className="xcel-login-left-subtitle">Content Management System</p>
            </div>
          </div>

          <div className="xcel-login-features">
            {features.map((f, i) => (
              <div key={i} className="xcel-login-feature" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="xcel-login-feature-icon">{f.icon}</div>
                <div>
                  <div className="xcel-login-feature-title">{f.title}</div>
                  <div className="xcel-login-feature-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="xcel-login-left-footer">
            <p>&copy; 2025 Xcel Locksmith Hub. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* ── Right: Login form ── */}
      <div className="xcel-login-right">
        <div className="xcel-login-right-inner">
          <div className="xcel-login-right-header">
            <img
              src="/xcel-logo-sm.png"
              alt="Xcel Locksmith"
              width={48}
              height={48}
              className="xcel-login-right-logo"
            />
            <h2 className="xcel-login-right-title">Welcome back</h2>
            <p className="xcel-login-right-subtitle">Sign in to your dashboard</p>
          </div>
          <div className="xcel-login-form-wrap">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomLoginView
