import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import client from '../api/client'
import { useAuth } from '../store/auth'
import BarCard from '../components/BarCard'

export default function Wishlist() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [bars, setBars] = useState([])
  const [loading, setLoading] = useState(true)

  async function fetchWishlist() {
    try {
      const { data } = await client.get('/wishlists')
      const items = data.content ?? data
      setBars(items.map(item => item.bar))
    } catch { /* empty */ }
    finally { setLoading(false) }
  }

  useEffect(() => {
    if (user) fetchWishlist()
    else setLoading(false)
  }, [user])

  if (!user) {
    return <LoginPrompt onLogin={() => navigate('/profile')} message="찜 목록을 보려면 로그인이 필요해요." />
  }

  return (
    <div style={{ padding: '0 16px 16px' }}>
      <header style={{ padding: '28px 4px 20px' }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 600, color: '#f0ece6' }}>찜한 바</h1>
      </header>

      {loading && <LoadingState />}

      {!loading && bars.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <p style={{ color: '#7d7688', fontSize: '14px', marginBottom: '16px' }}>
            아직 찜한 바가 없어요.
          </p>
          <button
            onClick={() => navigate('/bars')}
            style={{ background: 'none', border: '1px solid #e8c97a', borderRadius: '8px', padding: '10px 24px', color: '#e8c97a', fontSize: '14px', cursor: 'pointer', fontFamily: "'Noto Serif KR', serif" }}
          >
            바 찾아보기
          </button>
        </div>
      )}

      {!loading && bars.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {bars.map(bar => (
            <BarCard key={bar.id} bar={{ ...bar, wishlisted: true }} onWishlistChange={fetchWishlist} />
          ))}
        </div>
      )}
    </div>
  )
}

function LoginPrompt({ onLogin, message }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', padding: '20px', textAlign: 'center' }}>
      <p style={{ color: '#7d7688', fontSize: '14px', marginBottom: '20px' }}>{message}</p>
      <button onClick={onLogin} style={{ backgroundColor: '#e8c97a', color: '#0d0b0e', border: 'none', borderRadius: '10px', padding: '12px 32px', fontSize: '15px', fontWeight: 600, cursor: 'pointer', fontFamily: "'Noto Serif KR', serif" }}>
        로그인하기
      </button>
    </div>
  )
}

function LoadingState() {
  return (
    <div style={{ textAlign: 'center', padding: '60px 0', color: '#7d7688' }}>
      <p style={{ fontSize: '14px' }}>불러오는 중...</p>
    </div>
  )
}
