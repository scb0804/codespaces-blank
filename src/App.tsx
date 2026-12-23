import { useEffect, useMemo, useState } from 'react'
import {
  BarChart3,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CirclePlus,
  Clock3,
  Flame,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Target,
  Trash2,
  X,
} from 'lucide-react'
import './App.css'

type Mistake = {
  id: number
  subject: string
  title: string
  wrong: string
  answer: string
  review: string
  due: string
  status: 'urgent' | 'soon' | 'normal'
  solved: boolean
}

const initialMistakes: Mistake[] = [
  {
    id: 1,
    subject: '소방설비기사',
    title: '화재안전기준 제연설비 문제',
    wrong: '급기구와 배기구의 설치 간격',
    answer: '급기구와 배기구는 5m 이상 이격',
    review: '오후 8:00',
    due: '오늘',
    status: 'urgent',
    solved: false,
  },
  {
    id: 2,
    subject: '정보처리기사',
    title: '데이터베이스 정규화',
    wrong: '제3정규형의 조건',
    answer: '이행적 종속성을 제거한 상태',
    review: '오후 2:30',
    due: '오늘',
    status: 'urgent',
    solved: false,
  },
  {
    id: 3,
    subject: '토익',
    title: '비즈니스 이메일 표현',
    wrong: '문맥상 적절하지 않은 시제',
    answer: '미래 계획에는 will 대신 be going to',
    review: '내일',
    due: '내일',
    status: 'soon',
    solved: false,
  },
  {
    id: 4,
    subject: '소방설비기사',
    title: '스프링클러 설비 배관',
    wrong: '헤드 간격 산정 기준',
    answer: '가연물 상태와 반응속도지수 고려',
    review: '12월 26일',
    due: 'D-2',
    status: 'normal',
    solved: true,
  },
]

const subjects = ['소방설비기사', '정보처리기사', '토익']

function App() {
  const [mistakes, setMistakes] = useState<Mistake[]>(() => {
    const saved = localStorage.getItem('exam-mistakes')
    return saved ? JSON.parse(saved) : initialMistakes
  })
  const [activeNav, setActiveNav] = useState('대시보드')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('전체')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('exam-mistakes', JSON.stringify(mistakes))
  }, [mistakes])

  const filteredMistakes = useMemo(() => {
    return mistakes.filter((item) => {
      const matchesSearch =
        item.title.includes(search) ||
        item.subject.includes(search) ||
        item.answer.includes(search)
      const matchesFilter = filter === '전체' || item.subject === filter
      return matchesSearch && matchesFilter
    })
  }, [mistakes, search, filter])

  const solvedCount = mistakes.filter((item) => item.solved).length
  const dueCount = mistakes.filter((item) => item.due === '오늘').length

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><BookOpen size={21} strokeWidth={2.5} /></div>
          <span>오답왕</span>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)} aria-label="닫기">
            <X size={18} />
          </button>
        </div>

        <nav className="nav-list">
          {[
            ['대시보드', LayoutDashboard],
            ['오답 노트', BookOpen],
            ['복습 일정', Clock3],
            ['학습 통계', BarChart3],
          ].map(([label, Icon]) => (
            <button
              key={String(label)}
              className={`nav-item ${activeNav === label ? 'active' : ''}`}
              onClick={() => {
                setActiveNav(String(label))
                setSidebarOpen(false)
              }}
            >
              <Icon size={18} />
              <span>{String(label)}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => setActiveNav('설정')}>
            <Settings size={18} /><span>설정</span>
          </button>
          <div className="profile">
            <div className="avatar">지</div>
            <div>
              <strong>김지훈</strong>
              <span>합격 도전자</span>
            </div>
            <MoreHorizontal size={18} />
          </div>
        </div>
      </aside>
      {sidebarOpen && <button className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} aria-label="닫기" />}

      <main className="main">
        <header className="topbar">
          <button className="menu-button" onClick={() => setSidebarOpen(true)} aria-label="메뉴">
            <Menu size={21} />
          </button>
          <div className="breadcrumb">
            <span>학습 관리</span>
            <ChevronRight size={14} />
            <strong>{activeNav}</strong>
          </div>
          <div className="top-actions">
            <label className="global-search">
              <Search size={17} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="문제 검색" />
            </label>
            <button className="icon-button" aria-label="알림"><Bell size={19} /><i /></button>
            <button className="add-button" onClick={() => setIsModalOpen(true)}>
              <Plus size={18} /> 오답 추가
            </button>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">TODAY'S FOCUS</p>
              <h1>오늘의 학습 현황</h1>
            </div>
            <div className="date-chip"><span>12월 24일</span><ChevronDown size={15} /></div>
          </div>

          <section className="summary-grid">
            <article className="summary-card">
              <div className="summary-icon blue"><BookOpen size={21} /></div>
              <div className="summary-main"><span>누적 오답</span><strong>{mistakes.length}</strong><em>문제</em></div>
              <div className="trend up">+3 이번 주</div>
            </article>
            <article className="summary-card">
              <div className="summary-icon orange"><Clock3 size={21} /></div>
              <div className="summary-main"><span>오늘 복습</span><strong>{dueCount}</strong><em>문제</em></div>
              <div className="trend">복습 예정</div>
            </article>
            <article className="summary-card">
              <div className="summary-icon green"><Target size={21} /></div>
              <div className="summary-main"><span>완료율</span><strong>{mistakes.length ? Math.round((solvedCount / mistakes.length) * 100) : 0}</strong><em>%</em></div>
              <div className="mini-progress"><i style={{ width: `${mistakes.length ? (solvedCount / mistakes.length) * 100 : 0}%` }} /></div>
            </article>
            <article className="summary-card">
              <div className="summary-icon pink"><Flame size={21} /></div>
              <div className="summary-main"><span>연속 학습</span><strong>12</strong><em>일</em></div>
              <div className="trend fire">최고 기록</div>
            </article>
          </section>

          <section className="dashboard-grid">
            <article className="panel review-panel">
              <div className="panel-header">
                <div><h2>복습 일정</h2><p>오늘 복습해야 할 문제입니다</p></div>
                <button className="text-button" onClick={() => setActiveNav('복습 일정')}>전체보기 <ChevronRight size={15} /></button>
              </div>
              <div className="review-list">
                {filteredMistakes.slice(0, 3).map((item) => (
                  <div className="review-row" key={item.id}>
                    <div className={`status-dot ${item.status}`} />
                    <div className="review-info">
                      <div className="subject-line"><span>{item.subject}</span><i>•</i><b>{item.due}</b></div>
                      <h3>{item.title}</h3>
                      <p>{item.wrong}</p>
                    </div>
                    <div className="review-time"><Clock3 size={14} />{item.review}</div>
                    <button
                      className={`check-button ${item.solved ? 'checked' : ''}`}
                      onClick={() => setMistakes((list) => list.map((m) => m.id === item.id ? { ...m, solved: !m.solved } : m))}
                      aria-label="복습 완료"
                    >
                      {item.solved ? <Check size={16} /> : <CirclePlus size={17} />}
                    </button>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel stats-panel">
              <div className="panel-header">
                <div><h2>주간 학습량</h2><p>이번 주 복습 현황</p></div>
                <button className="period-button">주간 <ChevronDown size={14} /></button>
              </div>
              <div className="chart" aria-label="주간 학습량 그래프">
                {[42, 68, 54, 84, 62, 96, 72].map((height, index) => (
                  <div className="bar-wrap" key={index}>
                    <div className="bar" style={{ height: `${height}%` }}>
                      {index === 5 && <span className="bar-tip">24</span>}
                    </div>
                    <small>{['월', '화', '수', '목', '금', '토', '일'][index]}</small>
                  </div>
                ))}
              </div>
              <div className="chart-footer"><span><i className="legend" />복습 완료</span><strong>주간 목표 달성 82%</strong></div>
            </article>
          </section>

          <section className="panel notes-panel">
            <div className="panel-header notes-header">
              <div><h2>최근 오답 노트</h2><p>틀린 문제를 다시 확인하고 복습하세요</p></div>
              <div className="filter-tabs">
                {['전체', ...subjects].map((name) => (
                  <button key={name} className={filter === name ? 'active' : ''} onClick={() => setFilter(name)}>{name}</button>
                ))}
              </div>
            </div>
            <div className="notes-table">
              <div className="table-head"><span>문제</span><span>과목</span><span>다음 복습</span><span>상태</span><span /></div>
              {filteredMistakes.slice(0, 5).map((item) => (
                <div className="table-row" key={item.id}>
                  <div className="table-title"><div className="question-icon"><BookOpen size={16} /></div><div><strong>{item.title}</strong><small>{item.wrong}</small></div></div>
                  <span className="subject-badge">{item.subject}</span>
                  <span className="next-review">{item.review}</span>
                  <span className={`state-badge ${item.solved ? 'done' : item.status}`}>{item.solved ? '완료' : item.status === 'urgent' ? '오늘' : '예정'}</span>
                  <button className="row-menu" onClick={() => setMistakes((list) => list.filter((m) => m.id !== item.id))} aria-label="삭제"><Trash2 size={15} /></button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {isModalOpen && (
        <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setIsModalOpen(false)}>
          <form className="modal" onSubmit={(event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            setMistakes((list) => [{
              id: Date.now(),
              subject: String(data.get('subject')),
              title: String(data.get('title')),
              wrong: String(data.get('wrong')),
              answer: String(data.get('answer') || '복습 필요'),
              review: '오늘',
              due: '오늘',
              status: 'urgent',
              solved: false,
            }, ...list])
            setIsModalOpen(false)
          }}>
            <div className="modal-header"><div><p className="eyebrow">NEW MISTAKE</p><h2>오답 문제 추가</h2></div><button type="button" onClick={() => setIsModalOpen(false)}><X size={20} /></button></div>
            <label>과목<select name="subject">{subjects.map((subject) => <option key={subject}>{subject}</option>)}</select></label>
            <label>문제 제목<input name="title" required placeholder="예: 전압 분배 법칙 문제" /></label>
            <label>틀린 내용<textarea name="wrong" required placeholder="어떤 부분을 틀렸나요?" /></label>
            <label>정답 및 핵심 해설<textarea name="answer" placeholder="정답과 헷갈렸던 이유를 기록하세요" /></label>
            <div className="modal-actions"><button type="button" className="cancel-button" onClick={() => setIsModalOpen(false)}>취소</button><button type="submit" className="save-button"><Plus size={17} /> 노트에 추가</button></div>
          </form>
        </div>
      )}
    </div>
  )
}

export default App
