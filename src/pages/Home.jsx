import { useNavigate } from 'react-router-dom'

const MOODS = [
  { id: 'quiet',      emoji: '🕯️', label: '조용히 혼자 마시고 싶어',    desc: '혼자 생각 정리하고 싶을 때' },
  { id: 'social',     emoji: '🥂', label: '낯선 사람과 얘기하고 싶어',  desc: '새로운 인연을 만나고 싶을 때' },
  { id: 'recreation', emoji: '🎱', label: '뭔가 재밌는 게 있으면 좋겠어', desc: '다트, 당구, 보드게임이 있는 바' },
  { id: 'drink',      emoji: '🍸', label: '술 자체를 즐기고 싶어',      desc: '위스키, 칵테일, 크래프트 맥주' },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div style={{ padding: '0 20px 20px' }}>
      <header style={{ padding: '52px 0 32px', textAlign: 'center' }}>
        <p style={{ margin: '0 0 8px', fontSize: '13px', color: '#7d7688', letterSpacing: '3px' }}>
          ONULBAR
        </p>
        <h1 style={{
          margin: 0,
          fontSize: '26px',
          fontWeight: 600,
          color: '#f0ece6',
          lineHeight: 1.4,
        }}>
          오늘 밤, 어떤 기분인가요?
        </h1>
        <div style={{
          width: '32px', height: '2px',
          backgroundColor: '#e8c97a',
          margin: '16px auto 0',
        }} />
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {MOODS.map(mood => (
          <button
            key={mood.id}
            onClick={() => navigate(`/bars?mood=${mood.id}`)}
            style={{
              backgroundColor: '#1a1720',
              border: '1px solid #2e2a3a',
              borderRadius: '14px',
              padding: '20px 16px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'border-color 0.15s, background-color 0.15s',
              fontFamily: "'Noto Serif KR', serif",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#e8c97a66'
              e.currentTarget.style.backgroundColor = '#231f2e'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#2e2a3a'
              e.currentTarget.style.backgroundColor = '#1a1720'
            }}
          >
            <span style={{ fontSize: '28px', display: 'block', marginBottom: '10px' }}>
              {mood.emoji}
            </span>
            <span style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 600,
              color: '#f0ece6',
              marginBottom: '4px',
            }}>
              {mood.label}
            </span>
            <span style={{ display: 'block', fontSize: '11px', color: '#7d7688', lineHeight: 1.4 }}>
              {mood.desc}
            </span>
          </button>
        ))}
      </div>

      <div style={{
        marginTop: '24px',
        padding: '16px',
        backgroundColor: '#1a1720',
        border: '1px solid #2e2a3a',
        borderRadius: '12px',
        textAlign: 'center',
      }}>
        <p style={{ margin: '0 0 12px', fontSize: '13px', color: '#7d7688' }}>
          기분을 고르기 어렵다면
        </p>
        <button
          onClick={() => navigate('/bars')}
          style={{
            background: 'none',
            border: '1px solid #e8c97a',
            borderRadius: '8px',
            padding: '10px 24px',
            color: '#e8c97a',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            fontFamily: "'Noto Serif KR', serif",
          }}
        >
          전체 혼술바 보기
        </button>
      </div>
    </div>
  )
}
