import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import client from '../api/client'
import { useAuth } from '../store/auth'
import ReviewModal from '../components/ReviewModal'

export default function BarDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [bar, setBar] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [wishlisted, setWishlisted] = useState(false)
  const [showReviewModal, setShowReviewModal] = useState(false)

  async function fetchData() {
    try {
      const [barRes, reviewRes] = await Promise.all([
        client.get(`/bars/${id}`),
        client.get(`/bars/${id}/reviews`),
      ])
      setBar(barRes.data)
      setWishlisted(barRes.data.wishlisted ?? false)
      setReviews(reviewRes.data.content ?? reviewRes.data)
    } catch {
      /* empty */
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [id])

  async function toggleWishlist() {
    if (!user) { navigate('/profile'); return }
    try {
      if (wishlisted) {
        await client.delete(`/wishlists/${id}`)
      } else {
        await client.post(`/wishlists/${id}`)
      }
      setWishlisted(!wishlisted)
    } catch { /* empty */ }
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e8c97a" strokeWidth="2" strokeLinecap="round" style={{ animation: 'spin 1s linear infinite' }}>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      </div>
    )
  }

  if (!bar) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px', color: '#7d7688' }}>
        <p>바 정보를 찾을 수 없어요.</p>
        <button onClick={() => navigate('/bars')} style={{ marginTop: '16px', background: 'none', border: '1px solid #e8c97a', borderRadius: '8px', padding: '10px 20px', color: '#e8c97a', cursor: 'pointer', fontFamily: "'Noto Serif KR', serif" }}>
          목록으로
        </button>
      </div>
    )
  }

  return (
    <>
      <div>
        {bar.imageUrl ? (
          <div style={{ position: 'relative', height: '240px' }}>
            <img src={bar.imageUrl} alt={bar.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #0d0b0e 0%, transparent 60%)' }} />
          </div>
        ) : (
          <div style={{ height: '80px' }} />
        )}

        <div style={{ padding: '0 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div>
              <h1 style={{ margin: '0 0 4px', fontSize: '24px', fontWeight: 700, color: '#f0ece6' }}>{bar.name}</h1>
              <p style={{ margin: 0, fontSize: '14px', color: '#7d7688' }}>{bar.address}</p>
            </div>
            <button
              onClick={toggleWishlist}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: wishlisted ? '#e8c97a' : '#7d7688', padding: '4px', flexShrink: 0, transition: 'color 0.15s' }}
              aria-label={wishlisted ? '찜 취소' : '찜하기'}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>

          {bar.moods?.length > 0 && (
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
              {bar.moods.map(m => (
                <span key={m} style={{ fontSize: '12px', padding: '3px 10px', borderRadius: '20px', backgroundColor: '#231f2e', color: '#e8c97a', border: '1px solid #e8c97a33' }}>
                  {m}
                </span>
              ))}
            </div>
          )}

          {bar.description && (
            <p style={{ fontSize: '14px', color: '#b8b2c0', lineHeight: 1.7, marginBottom: '20px' }}>
              {bar.description}
            </p>
          )}

          {bar.openHours && (
            <InfoRow icon="🕐" label="영업시간" value={bar.openHours} />
          )}
          {bar.phone && (
            <InfoRow icon="📞" label="전화" value={bar.phone} />
          )}

          <div style={{ borderTop: '1px solid #2e2a3a', marginTop: '24px', paddingTop: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: '#f0ece6' }}>
                후기 <span style={{ color: '#7d7688', fontWeight: 400, fontSize: '14px' }}>({reviews.length})</span>
              </h2>
              {user && (
                <button
                  onClick={() => setShowReviewModal(true)}
                  style={{
                    backgroundColor: '#e8c97a', color: '#0d0b0e',
                    border: 'none', borderRadius: '8px', padding: '8px 16px',
                    fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                    fontFamily: "'Noto Serif KR', serif",
                  }}
                >
                  후기 쓰기
                </button>
              )}
            </div>

            {reviews.length === 0 ? (
              <p style={{ fontSize: '14px', color: '#7d7688', textAlign: 'center', padding: '24px 0' }}>
                아직 후기가 없어요. 첫 번째 후기를 남겨보세요.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {reviews.map(review => <ReviewItem key={review.id} review={review} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {showReviewModal && (
        <ReviewModal
          barId={id}
          barName={bar.name}
          onClose={() => setShowReviewModal(false)}
          onSubmitted={fetchData}
        />
      )}
    </>
  )
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '10px', fontSize: '14px' }}>
      <span>{icon}</span>
      <span style={{ color: '#7d7688', flexShrink: 0 }}>{label}</span>
      <span style={{ color: '#f0ece6' }}>{value}</span>
    </div>
  )
}

function ReviewItem({ review }) {
  return (
    <div style={{ borderBottom: '1px solid #2e2a3a', paddingBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontSize: '13px', fontWeight: 600, color: '#f0ece6' }}>
          {review.authorNickname ?? '익명'}
        </span>
        <div style={{ display: 'flex', gap: '2px' }}>
          {[1, 2, 3, 4, 5].map(n => (
            <svg key={n} width="12" height="12" viewBox="0 0 24 24" fill={n <= review.rating ? '#e8c97a' : '#2e2a3a'} stroke={n <= review.rating ? '#e8c97a' : '#2e2a3a'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          ))}
        </div>
      </div>
      <p style={{ margin: 0, fontSize: '14px', color: '#b8b2c0', lineHeight: 1.6 }}>{review.content}</p>
      {review.createdAt && (
        <p style={{ margin: '6px 0 0', fontSize: '11px', color: '#7d7688' }}>
          {new Date(review.createdAt).toLocaleDateString('ko-KR')}
        </p>
      )}
    </div>
  )
}
