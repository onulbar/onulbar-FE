import { useAuth } from '../store/auth'

const KAKAO_AUTH_URL = (() => {
  const REST_API_KEY = import.meta.env.VITE_KAKAO_REST_API_KEY
  const REDIRECT_URI = import.meta.env.VITE_KAKAO_REDIRECT_URI || `${window.location.origin}/auth/callback`
  return `https://kauth.kakao.com/oauth/authorize?client_id=${REST_API_KEY}&redirect_uri=${REDIRECT_URI}&response_type=code`
})()

export default function Profile() {
  const { user, logout } = useAuth()

  if (!user) {
    return (
      <div style={{ padding: '0 20px' }}>
        <header style={{ padding: '52px 0 40px', textAlign: 'center' }}>
          <div style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: '#231f2e', border: '2px solid #2e2a3a', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7d7688" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <h2 style={{ margin: '0 0 8px', fontSize: '20px', fontWeight: 600, color: '#f0ece6' }}>로그인이 필요해요</h2>
          <p style={{ margin: 0, fontSize: '14px', color: '#7d7688' }}>로그인하고 찜 목록, 후기를 관리해보세요.</p>
        </header>

        <a
          href={KAKAO_AUTH_URL}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
            backgroundColor: '#FEE500', color: '#191919',
            borderRadius: '12px', padding: '16px',
            textDecoration: 'none', fontSize: '16px', fontWeight: 700,
            fontFamily: "'Noto Serif KR', serif",
          }}
        >
          <KakaoLogo />
          카카오로 로그인
        </a>
      </div>
    )
  }

  return (
    <div style={{ padding: '0 20px' }}>
      <header style={{ padding: '52px 0 40px', textAlign: 'center' }}>
        {user.profileImageUrl ? (
          <img src={user.profileImageUrl} alt="" style={{ width: '72px', height: '72px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 16px', display: 'block', border: '2px solid #e8c97a44' }} />
        ) : (
          <div style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: '#231f2e', border: '2px solid #e8c97a44', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e8c97a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
        )}
        <h2 style={{ margin: '0 0 4px', fontSize: '20px', fontWeight: 600, color: '#f0ece6' }}>{user.nickname ?? user.name}</h2>
        {user.email && <p style={{ margin: 0, fontSize: '13px', color: '#7d7688' }}>{user.email}</p>}
      </header>

      <div style={{ backgroundColor: '#1a1720', border: '1px solid #2e2a3a', borderRadius: '12px', overflow: 'hidden' }}>
        <MenuRow label="찜한 바" href="/wishlist" />
        <MenuRow label="내 후기" href="/my-reviews" divider={false} />
      </div>

      <button
        onClick={logout}
        style={{
          width: '100%', marginTop: '20px',
          background: 'none', border: '1px solid #2e2a3a',
          borderRadius: '12px', padding: '14px',
          color: '#7d7688', fontSize: '14px', cursor: 'pointer',
          fontFamily: "'Noto Serif KR', serif",
          transition: 'border-color 0.15s, color 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = '#e87a7a'; e.currentTarget.style.color = '#e87a7a' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = '#2e2a3a'; e.currentTarget.style.color = '#7d7688' }}
      >
        로그아웃
      </button>
    </div>
  )
}

function MenuRow({ label, href, divider = true }) {
  return (
    <a
      href={href}
      style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px', textDecoration: 'none', color: '#f0ece6', fontSize: '15px',
        borderBottom: divider ? '1px solid #2e2a3a' : 'none',
      }}
    >
      {label}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7d7688" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </a>
  )
}

function KakaoLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="#191919">
      <path d="M9 1C4.03 1 0 4.14 0 8.02c0 2.53 1.66 4.75 4.17 6.04L3.1 17.1a.3.3 0 0 0 .44.32L7.3 14.9c.56.07 1.14.11 1.7.11 4.97 0 9-3.14 9-7.02S13.97 1 9 1z" />
    </svg>
  )
}
