import { useState } from 'react'
import client from '../api/client'

export default function ReviewModal({ barId, barName, onClose, onSubmitted }) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [moodTag, setMoodTag] = useState('')
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (rating === 0) { setError('별점을 선택해주세요.'); return }
    if (!moodTag) { setError('분위기를 선택해주세요.'); return }
    if (!content.trim()) { setError('후기 내용을 입력해주세요.'); return }
    setSubmitting(true)
    setError('')
    try {
      await client.post(`/bars/${barId}/reviews`, { mood_tag: moodTag, rating, content: content.trim() })
      onSubmitted?.()
      onClose()
    } catch {
      setError('후기 등록에 실패했어요. 다시 시도해주세요.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        backgroundColor: 'rgba(0,0,0,0.7)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '480px',
          backgroundColor: '#1a1720',
          borderRadius: '20px 20px 0 0',
          padding: '28px 20px 36px',
          border: '1px solid #2e2a3a',
          borderBottom: 'none',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: '#f0ece6' }}>
            후기 남기기
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#7d7688', padding: '4px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <p style={{ margin: '0 0 16px', fontSize: '14px', color: '#7d7688' }}>{barName}</p>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', justifyContent: 'center' }}>
          {[1, 2, 3, 4, 5].map(n => (
            <button
              key={n}
              type="button"
              onMouseEnter={() => setHoverRating(n)}
              onMouseLeave={() => setHoverRating(0)}
              onClick={() => setRating(n)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: n <= (hoverRating || rating) ? '#e8c97a' : '#2e2a3a' }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {[
            { value: 'quiet', label: '조용한' },
            { value: 'social', label: '소셜' },
            { value: 'recreation', label: '유흥' },
            { value: 'drink', label: '음주' },
          ].map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setMoodTag(value)}
              style={{
                padding: '6px 14px',
                borderRadius: '20px',
                border: `1px solid ${moodTag === value ? '#e8c97a' : '#2e2a3a'}`,
                backgroundColor: moodTag === value ? '#e8c97a22' : '#231f2e',
                color: moodTag === value ? '#e8c97a' : '#7d7688',
                fontSize: '13px',
                cursor: 'pointer',
                fontFamily: "'Noto Serif KR', serif",
                transition: 'all 0.15s',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="이 바에서의 경험을 자유롭게 써주세요..."
            maxLength={500}
            rows={5}
            style={{
              width: '100%', resize: 'none',
              backgroundColor: '#231f2e',
              border: '1px solid #2e2a3a',
              borderRadius: '8px',
              padding: '12px',
              color: '#f0ece6',
              fontSize: '14px',
              fontFamily: "'Noto Serif KR', serif",
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          <div style={{ textAlign: 'right', fontSize: '12px', color: '#7d7688', marginTop: '4px' }}>
            {content.length} / 500
          </div>

          {error && (
            <p style={{ color: '#e87a7a', fontSize: '13px', marginTop: '8px' }}>{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            style={{
              width: '100%', marginTop: '16px',
              backgroundColor: '#e8c97a',
              color: '#0d0b0e',
              border: 'none', borderRadius: '10px',
              padding: '14px',
              fontSize: '15px', fontWeight: 600,
              fontFamily: "'Noto Serif KR', serif",
              cursor: submitting ? 'not-allowed' : 'pointer',
              opacity: submitting ? 0.7 : 1,
              transition: 'opacity 0.15s',
            }}
          >
            {submitting ? '등록 중...' : '후기 등록'}
          </button>
        </form>
      </div>
    </div>
  )
}
