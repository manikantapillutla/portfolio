import { useState, type FormEvent } from 'react'
import { FiArrowRight, FiCheck, FiExternalLink, FiRefreshCw, FiGrid, FiFileText, FiUsers } from 'react-icons/fi'
import { civicConnect } from '../data/portfolio'
import { advanceDemo, departmentFor, initialDemo, lifecycle, roles, type DemoAction, type Role } from '../data/civicPreview'

export function CivicConnectPreview() {
  const [role, setRole] = useState<Role>('Citizen')
  const [demo, setDemo] = useState(initialDemo)
  const [title, setTitle] = useState(initialDemo.title)
  const [locality, setLocality] = useState(initialDemo.locality)
  const [category, setCategory] = useState(initialDemo.category)
  const [officer, setOfficer] = useState('Sample officer 01')
  const [resolution, setResolution] = useState('Inspection completed and service restored.')
  const stage = lifecycle.indexOf(demo.status)
  const department = departmentFor(demo.category)
  const submitted = stage > 0
  const resolved = stage >= 4
  const closed = stage === 5

  function perform(action: DemoAction, nextRole?: Role) {
    const next = advanceDemo(demo, action)
    setDemo(next)
    if (next !== demo && nextRole) setRole(nextRole)
  }
  function submit(e: FormEvent) {
    e.preventDefault()
    perform({ type: 'submit', title, locality, category }, 'Manager')
  }
  function reset() {
    setDemo({ ...initialDemo }); setTitle(initialDemo.title); setLocality(initialDemo.locality)
    setCategory(initialDemo.category); setOfficer('Sample officer 01'); setResolution('Inspection completed and service restored.')
    setRole('Citizen')
  }
  function guidance() {
    if (stage === 0) return <button className="demo-action" type="button" onClick={() => setRole('Citizen')}>Submit a sample complaint <FiArrowRight /></button>
    if (stage === 1) return <button className="demo-action" type="button" onClick={() => setRole('Manager')}>Switch to manager <FiArrowRight /></button>
    if (stage === 2 || stage === 3) return <button className="demo-action" type="button" onClick={() => setRole('Officer')}>Switch to officer <FiArrowRight /></button>
    if (stage === 4) return <button className="demo-action" type="button" onClick={() => setRole('Citizen')}>Review as citizen <FiArrowRight /></button>
    return <button className="demo-action" type="button" onClick={() => setRole('Super Admin')}>View summary <FiArrowRight /></button>
  }
  return (
    <section id="civicconnect-preview" className="civic-preview" aria-labelledby="preview-title">
      <header className="preview-header">
        <div><h3 id="preview-title">Explore CivicConnect</h3><p>Try a sample complaint from submission through resolution and closure.</p></div>
        <span className="preview-access">No sign-in required</span>
      </header>
      <div className="demo-shell">
        <div className="demo-topbar">
          <div className="demo-brand"><span className="demo-logo" aria-hidden="true"><FiGrid /></span><strong>CivicConnect</strong><span className="demo-mode">Interactive preview</span></div>
          <button type="button" className="demo-reset" onClick={reset}><FiRefreshCw aria-hidden="true" /> Reset demo</button>
        </div>
        <nav className="demo-roles" aria-label="Preview role">
          {roles.map(item => <button key={item} type="button" aria-pressed={item === role} onClick={() => setRole(item)}>{item}</button>)}
        </nav>
        <div className="demo-body">
          <div className="demo-side">
            <div className="demo-sidebar-label">Workflow</div>
            <div className="demo-side-current"><FiFileText aria-hidden="true" /> Sample complaint</div>
            <ol className="demo-timeline">{lifecycle.slice(1).map((item, i) => <li key={item} className={stage > i ? 'is-done' : ''}><span className="demo-step-dot">{stage > i ? <FiCheck aria-hidden="true"/> : i + 1}</span><span>{item}</span></li>)}</ol>
          </div>
          <div className="demo-main">
            <div className="demo-screenheading"><div><span className="demo-eyebrow">{role} workspace</span><h4>{role === 'Citizen' ? (submitted ? 'Track your complaint' : 'Submit a complaint') : role === 'Manager' ? 'Department complaint register' : role === 'Officer' ? 'Assigned complaint' : 'Service overview'}</h4></div><span className={'demo-status ' + (closed ? 'status-closed' : '')} aria-live="polite">{demo.status}</span></div>
            {role === 'Citizen' && !submitted ? (
              <form className="demo-form" onSubmit={submit}>
                <div className="demo-fields"><label>Service category<select value={category} onChange={e => setCategory(e.target.value)}><option>Roads and transportation</option><option>Water supply</option><option>Waste and sanitation</option></select></label><label>Locality<input required maxLength={80} value={locality} onChange={e => setLocality(e.target.value)} /></label></div>
                <label>Complaint title<input required minLength={5} maxLength={100} value={title} onChange={e => setTitle(e.target.value)} /></label>
                <p className="demo-helper">Use the sample values, or enter fictional details. Nothing is sent to a server.</p>
                <button type="submit" className="demo-action">Submit sample complaint <FiArrowRight aria-hidden="true" /></button>
              </form>
            ) : role === 'Super Admin' ? (
              <div>
                <div className="demo-metrics">
                  {[['All complaints', submitted ? 1 : 0], ['Active', submitted && !resolved ? 1 : 0], ['Resolved / closed', resolved ? 1 : 0]].map(([name, value]) => <div key={name}><span>{name}</span><strong>{value}</strong></div>)}
                </div>
                <div className="demo-complaint"><h5>Department summary</h5><div className="demo-metadata"><span>Department<strong>{submitted ? department : 'No complaint yet'}</strong></span><span>Assigned officer<strong>{demo.officer || 'Not assigned'}</strong></span><span>Closed<strong>{closed ? '1' : '0'}</strong></span></div><p className="demo-helper">Sample counts update as you complete the workflow.</p></div>
                {!closed && guidance()}
              </div>
            ) : (
              <div className="demo-complaint">
                <h5>{submitted ? demo.title : 'No complaint submitted'}</h5>
                <div className="demo-metadata">
                  <span>Reference<strong>{submitted ? 'DEMO-001' : '—'}</strong></span>
                  <span>Location<strong>{submitted ? demo.locality : '—'}</strong></span>
                  <span>Department<strong>{submitted ? department : '—'}</strong></span>
                  <span>Assigned officer<strong>{demo.officer || 'Not assigned'}</strong></span>
                </div>
                {resolved && <div className="demo-resolution"><strong>Resolution summary</strong><p>{demo.resolution}</p></div>}
                {role === 'Manager' && stage === 1 ? <div className="demo-form"><label><FiUsers aria-hidden="true"/> Assign officer<select value={officer} onChange={e => setOfficer(e.target.value)}><option>Sample officer 01</option><option>Sample officer 02</option></select></label><button className="demo-action" type="button" onClick={() => perform({type:'assign',officer},'Officer')}>Assign complaint <FiArrowRight aria-hidden="true"/></button></div>
                : role === 'Officer' && stage === 2 ? <button className="demo-action" type="button" onClick={() => perform({type:'start'})}>Start work</button>
                : role === 'Officer' && stage === 3 ? <div className="demo-form"><label>Resolution summary<textarea rows={2} maxLength={300} value={resolution} onChange={e=>setResolution(e.target.value)}/></label><button className="demo-action" type="button" disabled={!resolution.trim()} onClick={() => perform({type:'resolve',resolution},'Citizen')}>Resolve complaint <FiArrowRight aria-hidden="true"/></button></div>
                : role === 'Citizen' && stage === 4 ? <button className="demo-action" type="button" onClick={() => perform({type:'close'},'Super Admin')}>Confirm resolution <FiCheck aria-hidden="true"/></button>
                : role === 'Citizen' && closed ? <p className="demo-success"><FiCheck aria-hidden="true"/> Complaint closed successfully.</p>
                : guidance()}
              </div>
            )}
          </div>
        </div>
      </div>
      <footer className="preview-footer">
        <p>Browser-only simulation with fictional data, based on the actual CivicConnect UI and workflow. No live database or privileged account is involved.</p>
        <a className="text-link" href={civicConnect.live} target="_blank" rel="noreferrer">Open actual live app <FiExternalLink aria-hidden="true"/></a>
      </footer>
    </section>
  )
}
