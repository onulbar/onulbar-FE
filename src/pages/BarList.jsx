import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import client from '../api/client'
import BarCard from '../components/BarCard'

const MOOD_LABELS = {
  quiet:      '조용히 혼자 마시고 싶어',
  social:     '낯선 사람과 얘기하고 싶어',
  recreation: '뭔가 재밌는 게 있으면 좋겠어',
  drink:      '술 자체를 즐기고 싶어',
}

export default function BarList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const mood = searchParams.get('mood') || ''

  const [bars, setBars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchBars = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const params = mood ? { mood } : {}
      const { data } = await client.get('/bars', { params })
      setBars(data.content ?? data)
    } catch {
      setError('바 목록을 불러오지 못했어요.')
    } finally {
      setLoading(false)
    }
  }, [mood])

  useEffect(() => { fetchBars() }, [fetchBars])

  return (
    <div style={{ padding: '0 16px 16px' }}>
      <header style={{ padding: '28px 4px 20px' }}>
        <h1 style={{ margin: '0 0 4px', fontSize: '22px', fontWeight: 600, color: '#f0ece6' }}>
          {mood ? MOOD_LABELS[mood] ?? mood : '혼술바 목록'}
        </h1>
        {mood && (
          <button
            onClick={() => setSearchParams({})}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: '13px', color: '#7d7688', padding: 0,
              fontFamily: "'Noto Serif KR', serif",
            }}
          >
            ← 전체 보기
          </button>
        )}
      </header>

      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#7d7688' }}>
          <LoadingSpinner />
          <p style={{ marginTop: '12px', fontSize: '14px' }}>불러오는 중...</p>
        </div>
      )}

      {error && !loading && (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <p style={{ color: '#e87a7a', fontSize: '14px', marginBottom: '16px' }}>{error}</p>
          <button
            onClick={fetchBars}
            style={{
              backgroundColor: '#e8c97a', color: '#0d0b0e',
              border: 'none', borderRadius: '8px', padding: '10px 24px',
              fontSize: '14px', cursor: 'pointer', fontFamily: "'Noto Serif KR', serif",
            }}
          >
            다시 시도
          </button>
        </div>
      )}

      {!loading && !error && bars.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#7d7688' }}>
          <p style={{ fontSize: '14px' }}>아직 등록된 바가 없어요.</p>
        </div>
      )}

      {!loading && !error && bars.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {bars.map(bar => (
            <BarCard key={bar.id} bar={bar} onWishlistChange={fetchBars} />
          ))}
        </div>
      )}
    </div>
  )
}

function LoadingSpinner() {
  return (
    <svg
      width="32" height="32" viewBox="0 0 24 24"
      fill="none" stroke="#e8c97a" strokeWidth="2" strokeLinecap="round"
      style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  )
}
