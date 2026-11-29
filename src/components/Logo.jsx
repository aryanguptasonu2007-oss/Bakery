export default function Logo({ light = false, onClick }) {
  return (
    <button className={'logo' + (light ? ' light' : '')} onClick={onClick} aria-label="Cake Cottage By Vaishnavi">
      <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M24 5v6M24 5c-2 2 0 3 0 3s2-1 0-3zM10 24h28v10H10zM14 24v-6h20v6M8 34h32M12 34c0 3 3 4 6 4h12c3 0 6-1 6-4M17 29c2 2 3-2 5 0s3-2 5 0 3-2 5 0" />
      </svg>
      <span><b>Cake Cottage By Vaishnavi</b><small>CUSTOM CAKES</small></span>
    </button>
  )
}
