'use client'

import { useState } from 'react'
import { Activity, ArrowDownToLine, ArrowRight, CalendarDays, Check, CirclePlus, Dumbbell, FileText, Gauge, Shield, Sparkles, Target, Trophy, Users } from 'lucide-react'

type Athlete = { name: string; sport: string; team: string; score: number; change: string; initials: string; tone: string }
type Props = { section: string; athletes: Athlete[]; onAddAthlete: () => void; onNotice: (message: string) => void; onSection: (section: string) => void }

const coaches = [
  { name: 'Priya Anand', sport: 'Athletics', athletes: 18, initials: 'PA' },
  { name: 'Daniel Cooper', sport: 'Football', athletes: 21, initials: 'DC' },
  { name: 'Jordan Lee', sport: 'Strength & conditioning', athletes: 24, initials: 'JL' },
]
const programs = [
  { name: 'Athletics', athletes: 18, score: 88, tone: 'orange' },
  { name: 'Cricket', athletes: 24, score: 84, tone: 'blue' },
  { name: 'Football', athletes: 21, score: 81, tone: 'purple' },
  { name: 'Basketball', athletes: 16, score: 78, tone: 'green' },
]

export default function WorkspacePanel({ section, athletes, onAddAthlete, onNotice, onSection }: Props) {
  const [sessions, setSessions] = useState([
    { time: 'Today · 10:30 AM', name: 'Speed & acceleration', place: 'Track A · Coach Priya' },
    { time: 'Today · 2:00 PM', name: 'Match preparation', place: 'Main field · Coach Daniel' },
    { time: 'Tomorrow · 9:00 AM', name: 'Strength fundamentals', place: 'Performance gym · Coach Lee' },
  ])
  const [showSessionForm, setShowSessionForm] = useState(false)
  const [sessionName, setSessionName] = useState('')
  const [analysisRange, setAnalysisRange] = useState('This month')
  const [weeklyDigest, setWeeklyDigest] = useState(true)
  const [sessionReminders, setSessionReminders] = useState(false)
  const [sportName, setSportName] = useState('')
  const [addedSports, setAddedSports] = useState<string[]>([])
  const [coachCount, setCoachCount] = useState(coaches.length)

  function downloadReport(title: string) {
    const rows = [['Athlete', 'Sport', 'Team', 'Score'], ...athletes.map((item) => [item.name, item.sport, item.team, String(item.score)])]
    const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(',')).join('\n')
    const href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = href
    anchor.download = `${title.toLowerCase().replaceAll(' ', '-')}.csv`
    anchor.click()
    URL.revokeObjectURL(href)
    onNotice(`${title} downloaded as CSV.`)
  }

  if (section === 'Athletes') return <section className="surface workspace-panel">
    <PanelHeader icon={<Users />} title="Athlete directory" description="Manage your roster and review each athlete’s current performance." action={<button className="button-primary" onClick={onAddAthlete}><CirclePlus /> Add athlete</button>} />
    <div className="module-summary"><strong>{athletes.length + 74}</strong><span>athletes across all programs</span><strong>{athletes.filter((athlete) => athlete.score >= 85).length}</strong><span>featured athletes shown</span></div>
    <div className="table-scroll"><table className="athletes-table"><thead><tr><th>ATHLETE</th><th>SPORT</th><th>TEAM</th><th>SCORE</th><th>CHANGE</th></tr></thead><tbody>{athletes.map((athlete) => <tr key={athlete.name}><td><div className="athlete-person"><span className={`person-avatar avatar-${athlete.tone}`}>{athlete.initials}</span><strong>{athlete.name}</strong></div></td><td>{athlete.sport}</td><td><span className="team-pill">{athlete.team}</span></td><td><strong className="table-score">{athlete.score || '—'}</strong></td><td><span className={athlete.change === 'New' ? 'change-neutral' : 'change-positive'}>{athlete.change}</span></td></tr>)}</tbody></table>{athletes.length === 0 && <div className="no-results">No athletes match your search.</div>}</div>
    <div className="module-footer"><span>Search and filters are available in the top bar.</span><button className="card-link" onClick={() => onSection('Performance')}>Open performance calculator <ArrowRight /></button></div>
  </section>

  if (section === 'Coaches') return <section className="surface workspace-panel">
    <PanelHeader icon={<Shield />} title="Coaching team" description="Review coaching assignments and athlete coverage." action={<button className="button-primary" onClick={() => { setCoachCount((count) => count + 1); onNotice('Coach invitation prepared. Coach changes are session-only in this preview.') }}><CirclePlus /> Invite coach</button>} />
    <div className="module-summary"><strong>{coachCount + 9}</strong><span>active coaches</span><strong>1:12</strong><span>coach-to-athlete ratio</span></div>
    <div className="module-grid">{coaches.map((coach) => <article className="module-card" key={coach.name}><div className="module-person"><span className="person-avatar avatar-blue">{coach.initials}</span><div><strong>{coach.name}</strong><small>{coach.sport} coach</small></div></div><div className="module-card-bottom"><span><Users /> {coach.athletes} athletes</span><button onClick={() => onNotice(`${coach.name}’s coaching profile selected.`)}>View profile <ArrowRight /></button></div></article>)}</div>
  </section>

  if (section === 'Sports') return <section className="surface workspace-panel">
    <PanelHeader icon={<Trophy />} title="Sports programs" description="Track participation and average performance across programs." action={<form className="inline-add" onSubmit={(event) => { event.preventDefault(); if (!sportName.trim()) return; setAddedSports((items) => [...items, sportName.trim()]); setSportName(''); onNotice('Sports program added for this session.') }}><input aria-label="New sport program name" value={sportName} onChange={(event) => setSportName(event.target.value)} placeholder="New program" /><button className="button-primary" type="submit"><CirclePlus /> Add program</button></form>} />
    <div className="module-grid">{[...programs, ...addedSports.map((name) => ({ name, athletes: 0, score: 0, tone: 'orange' }))].map((program) => <article className="module-card program-card" key={program.name}><div className={`sport-symbol ${program.tone}`}><Dumbbell /></div><div className="program-card-title"><strong>{program.name}</strong><small>{program.athletes} athletes enrolled</small></div><div className="program-score"><strong>{program.score || '—'}</strong><small>avg score</small></div><div className="sport-progress"><span className={program.tone} style={{ width: `${program.score}%` }} /></div><button className="card-link" onClick={() => { onSection('Athletes'); onNotice(`Showing the athlete directory. Use search to find ${program.name} athletes.`) }}>View athletes <ArrowRight /></button></article>)}</div>
  </section>

  if (section === 'Training') return <section className="surface workspace-panel">
    <PanelHeader icon={<CalendarDays />} title="Training schedule" description="Plan sessions and keep your teams on track." action={<button className="button-primary" onClick={() => setShowSessionForm((open) => !open)}><CirclePlus /> Schedule session</button>} />
    {showSessionForm && <form className="session-create" onSubmit={(event) => { event.preventDefault(); if (!sessionName.trim()) return; setSessions((items) => [{ time: 'Upcoming · 3:30 PM', name: sessionName.trim(), place: 'Training ground · Jordan Davis' }, ...items]); setSessionName(''); setShowSessionForm(false); onNotice('Training session added to this week.') }}><label>Session name<input autoFocus value={sessionName} onChange={(event) => setSessionName(event.target.value)} placeholder="e.g. Recovery and mobility" required /></label><button className="button-primary" type="submit">Add to schedule</button></form>}
    <div className="schedule-list">{sessions.map((session, index) => <article className="schedule-row" key={`${session.name}-${index}`}><span className="schedule-icon"><Dumbbell /></span><div><small>{session.time}</small><strong>{session.name}</strong><span>{session.place}</span></div><button className="button-secondary" onClick={() => { setSessions((items) => items.filter((_, itemIndex) => itemIndex !== index)); onNotice('Training session removed.') }}>Remove</button></article>)}</div>
  </section>

  if (section === 'Performance') return <section className="surface workspace-panel">
    <PanelHeader icon={<Gauge />} title="Performance calculator" description="Open the calculator to adjust speed, strength, endurance, flexibility, height, and weight." action={<button className="button-primary" onClick={() => document.querySelector('.calculator-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}><Activity /> Go to calculator</button>} />
    <div className="module-grid performance-shortcuts">{[['Fitness score', 'Strength, endurance, and flexibility'], ['Overall score', 'Fitness and speed weighted together'], ['Body mass index', 'Calculated from height and weight']].map(([title, detail]) => <article className="module-card" key={title}><span className="module-kicker">CALCULATOR METRIC</span><strong>{title}</strong><p>{detail}</p></article>)}</div>
    <div className="module-footer"><span>Update the measurement fields in the calculator below to see results instantly.</span><button className="card-link" onClick={() => document.querySelector('.calculator-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>Calculate now <ArrowRight /></button></div>
  </section>

  if (section === 'Analysis') return <section className="surface workspace-panel">
    <PanelHeader icon={<Activity />} title="Performance analysis" description="Explore team trends and identify where training is making an impact." action={<label className="select-wrap"><select aria-label="Analysis time range" value={analysisRange} onChange={(event) => setAnalysisRange(event.target.value)}><option>This month</option><option>This season</option><option>Last 12 months</option></select></label>} />
    <div className="module-grid analysis-grid"><article className="module-card analysis-spotlight"><span className="module-kicker">TEAM AVERAGE · {analysisRange.toUpperCase()}</span><strong>84.6 <small>/ 100</small></strong><p>Overall performance is trending upward across active programs.</p><div className="analysis-bars">{[44, 56, 51, 68, 62, 78, 72, 91, 84, 100].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div></article><article className="module-card"><span className="module-kicker">AREAS TO BUILD</span><h3>Flexibility & recovery</h3><p>These metrics have the most room to improve across your featured roster.</p><button className="card-link" onClick={() => onSection('Training')}>Plan a session <ArrowRight /></button></article><article className="module-card"><span className="module-kicker">TOP PROGRAM</span><h3>Athletics</h3><p>Leading with an average score of 88 this reporting period.</p><button className="card-link" onClick={() => onSection('Sports')}>Explore programs <ArrowRight /></button></article></div>
  </section>

  if (section === 'Reports') return <section className="surface workspace-panel">
    <PanelHeader icon={<FileText />} title="Reports & exports" description="Download roster and performance summaries for your coaching team." action={<button className="button-primary" onClick={() => downloadReport('athlete-performance-report')}><ArrowDownToLine /> Export roster CSV</button>} />
    <div className="report-list">{[['Athlete performance roster', 'Athlete names, programs, teams, and featured scores'], ['Team progress snapshot', 'Current roster summary and training performance data'], ['Sports program overview', 'Participation and average program scores']].map(([title, description]) => <article className="report-row" key={title}><span className="report-icon"><FileText /></span><div><strong>{title}</strong><small>{description}</small></div><button className="button-secondary" onClick={() => downloadReport(title)}><ArrowDownToLine /> Download CSV</button></article>)}</div>
  </section>

  return <section className="surface workspace-panel">
    <PanelHeader icon={<Sparkles />} title="Workspace settings" description="Manage your local preview preferences. Settings are not saved after this session." />
    <div className="settings-list"><label><span><strong>Weekly performance digest</strong><small>Show a summary of team performance every Monday.</small></span><input type="checkbox" checked={weeklyDigest} onChange={(event) => { setWeeklyDigest(event.target.checked); onNotice(`Weekly digest ${event.target.checked ? 'enabled' : 'disabled'}.`) }} /></label><label><span><strong>Training reminders</strong><small>Display reminders for upcoming training sessions.</small></span><input type="checkbox" checked={sessionReminders} onChange={(event) => { setSessionReminders(event.target.checked); onNotice(`Training reminders ${event.target.checked ? 'enabled' : 'disabled'}.`) }} /></label><div className="settings-note"><Check /> Changes apply to this preview session only.</div></div>
  </section>
}

function PanelHeader({ icon, title, description, action }: { icon: React.ReactNode; title: string; description: string; action?: React.ReactNode }) {
  return <div className="module-header"><div className="module-heading"><span className="heading-mark orange-mark">{icon}</span><div><h2>{title}</h2><p>{description}</p></div></div>{action && <div className="module-action">{action}</div>}</div>
}
