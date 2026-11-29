'use client'

import { useMemo, useState } from 'react'
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, CalendarDays, ChevronDown, ChevronRight, CircleHelp, Dumbbell, FileText, Gauge, LayoutDashboard, Menu, MoreHorizontal, Plus, Search, Settings, Shield, SlidersHorizontal, Sparkles, Target, TrendingUp, Trophy, Users, X } from 'lucide-react'
import WorkspacePanel from './workspace-panel'

type Athlete = { name: string; sport: string; team: string; score: number; change: string; initials: string; tone: string }
const initialAthletes: Athlete[] = [
  { name: 'Maya Singh', sport: 'Athletics', team: 'Track A', score: 94, change: '+8.2%', initials: 'MS', tone: 'orange' },
  { name: 'Aarav Mehta', sport: 'Cricket', team: 'First XI', score: 91, change: '+5.4%', initials: 'AM', tone: 'blue' },
  { name: 'Rohan Kapoor', sport: 'Football', team: 'United U18', score: 88, change: '+3.1%', initials: 'RK', tone: 'purple' },
  { name: 'Zara Khan', sport: 'Basketball', team: 'Falcons', score: 86, change: '+6.7%', initials: 'ZK', tone: 'green' },
  { name: 'Noah Williams', sport: 'Volleyball', team: 'Spikers', score: 82, change: '+2.3%', initials: 'NW', tone: 'rose' },
]
const nav = [
  { name: 'Overview', icon: LayoutDashboard }, { name: 'Athletes', icon: Users }, { name: 'Coaches', icon: Shield },
  { name: 'Sports', icon: Trophy }, { name: 'Training', icon: CalendarDays }, { name: 'Performance', icon: Gauge },
  { name: 'Analysis', icon: TrendingUp }, { name: 'Reports', icon: FileText },
]
const sportSummary = [
  { name: 'Athletics', count: 18, score: 88, color: 'orange' }, { name: 'Cricket', count: 24, score: 84, color: 'blue' },
  { name: 'Football', count: 21, score: 81, color: 'purple' }, { name: 'Basketball', count: 16, score: 78, color: 'green' },
]
const sessions = [
  { day: 'TODAY · 10:30 AM', title: 'Speed & acceleration', detail: 'Track A · Coach Priya', initials: 'PA', tone: 'orange' },
  { day: 'TODAY · 2:00 PM', title: 'Match preparation', detail: 'Main field · Coach Daniel', initials: 'DC', tone: 'blue' },
  { day: 'TOMORROW · 9:00 AM', title: 'Strength fundamentals', detail: 'Performance gym · Coach Lee', initials: 'JL', tone: 'green' },
]

export default function AthleteDashboard() {
  const [active, setActive] = useState('Overview')
  const [athletes, setAthletes] = useState(initialAthletes)
  const [search, setSearch] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [name, setName] = useState('')
  const [sport, setSport] = useState('Athletics')
  const [notice, setNotice] = useState('')
  const [range, setRange] = useState('Last 6 months')
  const [mobileNav, setMobileNav] = useState(false)
  const [calc, setCalc] = useState({ speed: '8.4', strength: '82', endurance: '76', flexibility: '68', height: '178', weight: '72' })
  const filteredAthletes = useMemo(() => athletes.filter((athlete) => `${athlete.name} ${athlete.sport} ${athlete.team}`.toLowerCase().includes(search.toLowerCase())), [athletes, search])
  const bmi = Number(calc.weight) / Math.pow(Number(calc.height) / 100 || 1, 2)
  const fitness = Math.round((Math.min(100, Number(calc.speed) * 10) + Number(calc.strength) + Number(calc.endurance) + Number(calc.flexibility)) / 4)
  const overall = Math.round(fitness * 0.65 + Math.min(100, Number(calc.speed) * 10) * 0.35)

  function addAthlete(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanName = name.trim()
    if (!cleanName) return
    const initials = cleanName.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    setAthletes((current) => [{ name: cleanName, sport, team: 'New squad', score: 0, change: 'New', initials, tone: 'orange' }, ...current])
    setName('')
    setShowAdd(false)
    setNotice(`${cleanName} added to your athlete list.`)
    window.setTimeout(() => setNotice(''), 3200)
  }

  return (
    <main className="sports-app">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="app-brand"><span className="app-brand-icon"><Activity /></span><span>ATHLETE<span className="brand-orange">LAB</span><small>PERFORMANCE OS</small></span><button className="sidebar-close" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X /></button></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">{nav.map(({ name: item, icon: Icon }) => <button key={item} className={`side-link ${active === item ? 'selected' : ''}`} onClick={() => { setActive(item); setMobileNav(false) }}><Icon /><span>{item}</span>{item === 'Training' && <span className="nav-count">3</span>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="coach-card"><div className="coach-card-icon"><Sparkles /></div><strong>Small steps, stronger seasons.</strong><p>Keep your whole team moving forward.</p><button onClick={() => setActive('Analysis')}>Explore insights <ArrowRight /></button></div><button className={`side-link settings-link ${active === 'Settings' ? 'selected' : ''}`} onClick={() => setActive('Settings')}><Settings /><span>Settings</span></button><div className="profile-row"><div className="person-avatar avatar-blue">JD</div><span><strong>Jordan Davis</strong><small>Head coach</small></span><ChevronDown /></div></div>
      </aside>
      {mobileNav && <button className="nav-backdrop" onClick={() => setMobileNav(false)} aria-label="Close navigation overlay" />}
      <section className="main-area">
        <header className="topbar"><button className="mobile-nav-toggle" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu /></button><div className="breadcrumbs">Workspace <ChevronRight /> <strong>{active}</strong></div><div className="topbar-actions"><label className="global-search"><Search /><input aria-label="Search athletes" placeholder="Search athletes..." value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>⌘ K</kbd></label><button className="top-icon" aria-label="Help" onClick={() => setNotice('Tip: use the athlete search to filter by name, sport, or team.')}><CircleHelp /></button><button className="top-icon notification-button" aria-label="Notifications" onClick={() => setNotice('You are all caught up with team updates.')}><Bell /><i /></button><div className="top-avatar">JD</div></div></header>
        <div className="page-content">
          <div className="welcome-row"><div><div className="eyebrow-line"><span className="live-indicator" /> MONDAY, OCTOBER 21, 2024 <span className="eyebrow-divider">/</span> WEEK 04</div><h1>{active === 'Overview' ? 'Good morning, Jordan' : active}<span className="wave-mark">{active === 'Overview' ? ' .' : ''}</span></h1><p>{active === 'Overview' ? 'Here’s your team’s performance snapshot for this week.' : `Your ${active.toLowerCase()} workspace, all in one place.`}</p></div><div className="welcome-actions"><button className="button-secondary" onClick={() => setNotice('Your latest report is ready to print from Reports.')}><ArrowDownRight /> Export report</button><button className="button-primary" onClick={() => setShowAdd(true)}><Plus /> Add athlete</button></div></div>
          {active === 'Overview' ? <>
          <div className="stat-grid">
            <StatCard label="Total athletes" value={String(athletes.length + 74)} change="8.4%" sub="vs. last month" icon={<Users />} tone="orange" />
            <StatCard label="Active coaches" value="12" change="2 new" sub="this season" icon={<Shield />} tone="blue" />
            <StatCard label="Sports programs" value="5" change="All active" sub="programs running" icon={<Trophy />} tone="purple" />
            <StatCard label="Avg. performance" value="84.6" change="6.2%" sub="vs. last month" icon={<TrendingUp />} tone="green" />
          </div>
          <div className="dashboard-grid">
            <section className="surface performance-card"><div className="card-heading"><div><div className="title-with-mark"><span className="heading-mark"><TrendingUp /></span><h2>Performance overview</h2></div><p>Team average score over time</p></div><label className="select-wrap"><select aria-label="Chart time range" value={range} onChange={(event) => setRange(event.target.value)}><option>Last 6 months</option><option>Last 12 months</option><option>This season</option></select><ChevronDown /></label></div><div className="chart-legend"><span><i className="legend-dot navy-dot" /> Current season</span><span><i className="legend-dot orange-dot" /> Previous season</span></div><div className="chart-container"><div className="chart-y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="line-chart"><div className="chart-grid-lines"><i /><i /><i /><i /><i /></div><svg viewBox="0 0 720 210" preserveAspectRatio="none" role="img" aria-label="Performance trend rising over twelve months"><defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#dce8fa" stopOpacity=".82" /><stop offset="100%" stopColor="#fff" stopOpacity="0" /></linearGradient></defs><path d="M0 152 C28 143 30 138 65 141 S104 133 130 128 S161 139 196 126 S231 117 261 123 S294 108 327 111 S361 96 392 103 S427 92 457 94 S490 76 522 84 S556 65 588 71 S621 56 654 60 S685 44 720 37 L720 210 L0 210Z" fill="url(#areaFill)"/><path d="M0 152 C28 143 30 138 65 141 S104 133 130 128 S161 139 196 126 S231 117 261 123 S294 108 327 111 S361 96 392 103 S427 92 457 94 S490 76 522 84 S556 65 588 71 S621 56 654 60 S685 44 720 37" fill="none" stroke="#285587" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round"/><path d="M0 177 C34 171 45 176 73 168 S105 159 130 165 S171 151 196 160 S235 153 261 151 S298 158 327 144 S367 145 392 140 S427 151 457 132 S493 137 522 123 S553 132 588 113 S618 122 654 104 S689 107 720 94" fill="none" stroke="#e4a071" strokeWidth="2" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" strokeLinecap="round"/><circle cx="720" cy="37" r="5" fill="#285587" stroke="white" strokeWidth="3" vectorEffect="non-scaling-stroke"/></svg><div className="chart-x-labels"><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span></div></div></div><div className="chart-footer"><span>Average score <strong>84.6</strong></span><span className="positive-copy"><ArrowUpRight /> 6.2% <small>vs. last season</small></span></div></section>
            <section className="surface sports-card"><div className="card-heading"><div><div className="title-with-mark"><span className="heading-mark orange-mark"><Target /></span><h2>By sport</h2></div><p>Average performance score</p></div><button className="quiet-icon" aria-label="More sport options"><MoreHorizontal /></button></div><div className="sports-list">{sportSummary.map((sport) => <div className="sport-row" key={sport.name}><span className={`sport-symbol ${sport.color}`}><Dumbbell /></span><div className="sport-row-info"><div><strong>{sport.name}</strong><small>{sport.count} athletes</small></div><strong className="sport-score">{sport.score}</strong></div><div className="sport-progress"><span className={sport.color} style={{ width: `${sport.score}%` }} /></div></div>)}</div><button className="card-link" onClick={() => setActive('Sports')}>View all sports <ArrowRight /></button></section>
          </div>
          <div className="lower-grid">
            <section className="surface athletes-card"><div className="card-heading"><div><div className="title-with-mark"><span className="heading-mark purple-mark"><Trophy /></span><h2>Top performers</h2></div><p>Your athletes are putting in the work</p></div><button className="table-filter" onClick={() => setSearch('')}><SlidersHorizontal /> Filter</button></div><div className="table-scroll"><table className="athletes-table"><thead><tr><th>ATHLETE</th><th>SPORT</th><th>TEAM</th><th>SCORE</th><th>CHANGE</th><th></th></tr></thead><tbody>{filteredAthletes.map((athlete) => <tr key={athlete.name}><td><div className="athlete-person"><span className={`person-avatar avatar-${athlete.tone}`}>{athlete.initials}</span><strong>{athlete.name}</strong></div></td><td>{athlete.sport}</td><td><span className="team-pill">{athlete.team}</span></td><td><strong className="table-score">{athlete.score || '—'}</strong></td><td><span className={athlete.change === 'New' ? 'change-neutral' : 'change-positive'}>{athlete.change !== 'New' && <ArrowUpRight />}{athlete.change}</span></td><td><button className="row-more" aria-label={`More options for ${athlete.name}`}><MoreHorizontal /></button></td></tr>)}</tbody></table>{filteredAthletes.length === 0 && <div className="no-results">No athletes match that search. Try a different name, sport, or team.</div>}</div><div className="table-footer"><span>Showing <strong>{filteredAthletes.length}</strong> of <strong>{athletes.length}</strong> featured athletes</span><button onClick={() => setActive('Athletes')}>View athlete directory <ArrowRight /></button></div></section>
            <section className="surface sessions-card"><div className="card-heading"><div><div className="title-with-mark"><span className="heading-mark green-mark"><CalendarDays /></span><h2>Upcoming sessions</h2></div><p>Keep the momentum going</p></div><button className="quiet-icon" aria-label="More session options"><MoreHorizontal /></button></div><div className="session-list">{sessions.map((session) => <div className="session-item" key={session.title}><div className="session-date">{session.day}</div><div className="session-body"><span className={`session-avatar ${session.tone}`}>{session.initials}</span><div><strong>{session.title}</strong><small>{session.detail}</small></div><button aria-label={`View ${session.title}`}><ChevronRight /></button></div></div>)}</div><button className="card-link" onClick={() => setActive('Training')}>View training schedule <ArrowRight /></button></section>
          </div>
          <section className="calculator-section"><div className="calculator-intro"><span className="heading-mark orange-mark"><Gauge /></span><div><div className="section-caption">PERFORMANCE TOOLKIT</div><h2>A quick read on your athlete</h2><p>Adjust the latest test data to explore how each metric moves the overall score.</p></div></div><div className="calculator-body"><div className="calculator-fields"><NumberField label="Speed" unit="m/s" value={calc.speed} onChange={(value) => setCalc({ ...calc, speed: value })} min="0" max="10" step="0.1" /><NumberField label="Strength" unit="/100" value={calc.strength} onChange={(value) => setCalc({ ...calc, strength: value })} min="0" max="100" /><NumberField label="Endurance" unit="/100" value={calc.endurance} onChange={(value) => setCalc({ ...calc, endurance: value })} min="0" max="100" /><NumberField label="Flexibility" unit="/100" value={calc.flexibility} onChange={(value) => setCalc({ ...calc, flexibility: value })} min="0" max="100" /><NumberField label="Height" unit="cm" value={calc.height} onChange={(value) => setCalc({ ...calc, height: value })} min="1" max="250" /><NumberField label="Weight" unit="kg" value={calc.weight} onChange={(value) => setCalc({ ...calc, weight: value })} min="1" max="350" /></div><div className="calculator-results"><div><span>FITNESS SCORE</span><strong>{Number.isFinite(fitness) ? fitness : 0}<small>/100</small></strong></div><div><span>OVERALL SCORE</span><strong>{Number.isFinite(overall) ? overall : 0}<small>/100</small></strong></div><div><span>BODY MASS INDEX</span><strong>{Number.isFinite(bmi) ? bmi.toFixed(1) : '0.0'}<small> BMI</small></strong></div></div></div><div className="formula-note"><Sparkles /> Overall score = fitness score × 65% + speed score × 35% <span>Live calculation</span></div></section>
          </> : <WorkspacePanel section={active} athletes={filteredAthletes} onAddAthlete={() => setShowAdd(true)} onNotice={(message) => { setNotice(message); window.setTimeout(() => setNotice(''), 3200) }} onSection={setActive} />}
          <footer className="app-footer"><span><Activity /> AthleteLab <span className="footer-muted">· Team performance workspace</span></span><span>Built for better training decisions.</span></footer>
        </div>
      </section>
      {notice && <div className="toast-notice" role="status"><span><Activity /></span>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notification"><X /></button></div>}
      {showAdd && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowAdd(false) }}><section className="add-modal" role="dialog" aria-modal="true" aria-labelledby="add-athlete-title"><div className="modal-head"><div><span className="section-caption">NEW PROFILE</span><h2 id="add-athlete-title">Add an athlete</h2></div><button className="quiet-icon" onClick={() => setShowAdd(false)} aria-label="Close form"><X /></button></div><p className="modal-description">Add a profile to your featured roster. This demo keeps changes for the current session only.</p><form onSubmit={addAthlete}><label className="form-field">Athlete name<input autoFocus required value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Alex Morgan" /></label><label className="form-field">Sport<select value={sport} onChange={(event) => setSport(event.target.value)}>{['Athletics', 'Cricket', 'Football', 'Basketball', 'Volleyball'].map((item) => <option key={item}>{item}</option>)}</select></label><div className="modal-actions"><button type="button" className="button-secondary" onClick={() => setShowAdd(false)}>Cancel</button><button type="submit" className="button-primary"><Plus /> Add athlete</button></div></form></section></div>}
    </main>
  )
}

function StatCard({ label, value, change, sub, icon, tone }: { label: string; value: string; change: string; sub: string; icon: React.ReactNode; tone: string }) {
  return <article className="stat-card"><span className={`stat-icon ${tone}`}>{icon}</span><span className="stat-label">{label}</span><div className="stat-main"><strong>{value}</strong><span className={tone === 'green' ? 'stat-change positive' : 'stat-change'}>{tone === 'green' && <ArrowUpRight />}{change}</span></div><span className="stat-sub">{sub}</span><div className={`stat-spark ${tone}`} aria-hidden="true"><svg viewBox="0 0 92 32" preserveAspectRatio="none"><path d={tone === 'blue' ? 'M0 25 C14 28 16 17 28 20 S42 26 51 15 S63 16 72 9 S84 12 92 3' : 'M0 27 C10 22 14 28 23 17 S37 21 46 12 S60 16 68 8 S82 13 92 2'} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg></div></article>
}
function NumberField({ label, unit, value, onChange, min, max, step }: { label: string; unit: string; value: string; onChange: (value: string) => void; min: string; max?: string; step?: string }) {
  return <label className="number-field"><span>{label}<small>{unit}</small></span><input type="number" min={min} max={max} step={step || '1'} value={value} onChange={(event) => onChange(event.target.value)} /></label>
}
