export default function PageHead({ title, sub }) {
  return (<div className="page-head"><h1>{title}</h1>
    <svg viewBox="0 0 80 20" width="60" aria-hidden="true"><path d="M2 10h26M52 10h26" stroke="currentColor" fill="none" strokeLinecap="round"/><path d="M40 10c-6-8-12-4-8 0s8 0 8 0zm0 0c6-8 12-4 8 0s-8 0-8 0z" stroke="currentColor" fill="none"/></svg>
    <p>{sub}</p></div>)
}
