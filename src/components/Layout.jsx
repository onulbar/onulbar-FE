import { Outlet, NavLink, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/',           label: '홈',     icon: HomeIcon },
  { to: '/bars',       label: '바 목록', icon: GlassIcon },
  { to: '/wishlist',   label: '찜',     icon: HeartIcon },
  { to: '/my-reviews', label: '후기',   icon: StarIcon },
  { to: '/profile',    label: '프로필', icon: UserIcon },
]

export default function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="app-shell">
      <main style={{ flex: 1, overflowY: 'auto', paddingBottom: '72px' }}>
        <Outlet />
      </main>

      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '480px',
        backgroundColor: '#1a1720',
        borderTop: '1px solid #2e2a3a',
        display: 'flex',
        zIndex: 50,
      }}>
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const active = to === '/' ? pathname === '/' : pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '3px',
                padding: '10px 0 12px',
                color: active ? '#e8c97a' : '#7d7688',
                textDecoration: 'none',
                fontSize: '10px',
                fontFamily: "'Noto Serif KR', serif",
                transition: 'color 0.15s',
              }}
            >
              <Icon size={22} active={active} />
              {label}
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}

function HomeIcon({ size, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
      <path d="M9 21V12h6v9" />
    </svg>
  )
}

function GlassIcon({ size, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2h8l-1 9H9L8 2z" />
      <path d="M9 11c0 5 1.5 7 3 8s3-3 3-8" />
      <line x1="7" y1="22" x2="17" y2="22" />
    </svg>
  )
}

function HeartIcon({ size, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={active ? '#e8c97a' : 'none'} stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

function StarIcon({ size, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={active ? '#e8c97a' : 'none'} stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function UserIcon({ size, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}
