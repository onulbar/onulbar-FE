import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import client from '../api/client'
import { useAuth } from '../store/auth'

export default function BarCard({ bar, onWishlistChange }) {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [wishlisted, setWishlisted] = useState(bar.wishlisted ?? false)
  const [loading, setLoading] = useState(false)

  async function toggleWishlist(e) {
    e.stopPropagation()
    if (!user) { navigate('/profile'); return }
    if (loading) return
    setLoading(true)
    try {
      if (wishlisted) {
        await client.delete(`/wishlists/${bar.id}`)
      } else {
        await client.post(`/wishlists/${bar.id}`)
      }
      setWishlisted(!wishlisted)
      onWishlistChange?.()
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <article
      onClick={() => navigate(`/bars/${bar.id}`)}
      style={{
        backgroundColor: '#1a1720',
        border: '1px solid #2e2a3a',
        borderRadius: '12px',
        padding: '16px',
        cursor: 'pointer',
        transition: 'border-color 0.15s',
        position: 'relative',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = '#e8c97a44'}
      onMouseLeave={e => e.currentTarget.style.borderColor = '#2e2a3a'}
    >
      {bar.thumbnailUrl && (
        <img
          src={bar.thumbnailUrl}
          alt={bar.name}
          style={{
            width: '100%',
            height: '160px',
            objectFit: 'cover',
            borderRadius: '8px',
            marginBottom: '12px',
          }}
        />
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{
            margin: '0 0 4px',
            fontSize: '16px',
            fontWeight: 600,
            color: '#f0ece6',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {bar.name}
          </h3>
          <p style={{ margin: '0 0 8px', fontSize: '13px', color: '#7d7688' }}>
            {bar.address}
          </p>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {bar.moods?.map(mood => (
              <span key={mood} style={{
                fontSize: '11px',
                padding: '2px 8px',
                borderRadius: '20px',
                backgroundColor: '#231f2e',
                color: '#e8c97a',
                border: '1px solid #e8c97a33',
              }}>
                {mood}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={toggleWishlist}
          disabled={loading}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            color: wishlisted ? '#e8c97a' : '#7d7688',
            flexShrink: 0,
            marginLeft: '8px',
            transition: 'color 0.15s',
          }}
          aria-label={wishlisted ? '찜 취소' : '찜하기'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {bar.avgRating != null && (
        <div style={{
          marginTop: '10px',
          fontSize: '13px',
          color: '#7d7688',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="#e8c97a" stroke="#e8c97a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <span style={{ color: '#e8c97a', fontWeight: 500 }}>{bar.avgRating.toFixed(1)}</span>
          <span>({bar.reviewCount ?? 0})</span>
        </div>
      )}
    </article>
  )
}
