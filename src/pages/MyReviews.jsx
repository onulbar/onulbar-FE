import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import client from '../api/client'
import { useAuth } from '../store/auth'

export default function MyReviews() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) { setLoading(false); return }
    client.get('/reviews/me')
      .then(({ data }) => setReviews(data.content ?? data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user])

  if (!user) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', padding: '20px', textAlign: 'center' }}>
        <p style={{ color: '#7d7688', fontSize: '14px', marginBottom: '20px' }}>내 후기를 보려면 로그인이 필요해요.</p>
        <button onClick={() => navigate('/profile')} style={{ backgroundColor: '#e8c97a', color: '#0d0b0e', border: 'none', borderRadius: '10px', padding: '12px 32px', fontSize: '15px', fontWeight: 600, cursor: 'pointer', fontFamily: "'Noto Serif KR', serif" }}>
          로그인하기
        </button>
      </div>
    )
  }

  return (
    <div style={{ padding: '0 16px 16px' }}>
      <header style={{ padding: '28px 4px 20px' }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 600, color: '#f0ece6' }}>내 후기</h1>
      </header>

      {loading && (
        <p style={{ textAlign: 'center', padding: '40px 0', color: '#7d7688', fontSize: '14px' }}>불러오는 중...</p>
      )}

      {!loading && reviews.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <p style={{ color: '#7d7688', fontSize: '14px', marginBottom: '16px' }}>아직 작성한 후기가 없어요.</p>
          <button onClick={() => navigate('/bars')} style={{ background: 'none', border: '1px solid #e8c97a', borderRadius: '8px', padding: '10px 24px', color: '#e8c97a', fontSize: '14px', cursor: 'pointer', fontFamily: "'Noto Serif KR', serif" }}>
            바 찾아보기
          </button>
        </div>
      )}

      {!loading && reviews.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {reviews.map(review => (
            <div
              key={review.id}
              onClick={() => navigate(`/bars/${review.bar_id}`)}
              style={{ backgroundColor: '#1a1720', border: '1px solid #2e2a3a', borderRadius: '12px', padding: '16px', cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '15px', fontWeight: 600, color: '#f0ece6' }}>
                  {review.bar?.name ?? review.bar_name ?? `바 #${review.bar_id}`}
                </span>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[1, 2, 3, 4, 5].map(n => (
                    <svg key={n} width="12" height="12" viewBox="0 0 24 24" fill={n <= review.rating ? '#e8c97a' : '#2e2a3a'} stroke={n <= review.rating ? '#e8c97a' : '#2e2a3a'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
              </div>
              <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#b8b2c0', lineHeight: 1.6 }}>{review.content}</p>
              {review.createdAt && (
                <p style={{ margin: 0, fontSize: '11px', color: '#7d7688' }}>
                  {new Date(review.createdAt).toLocaleDateString('ko-KR')}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
