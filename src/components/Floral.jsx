const petals = [0, 72, 144, 216, 288]
const Flower = ({ x, y, r, c }) => (
  <g transform={`translate(${x} ${y})`}>
    {petals.map(a => <ellipse key={a} rx={r * .5} ry={r * .8} cy={-r * .6} transform={`rotate(${a})`} fill={c} opacity=".85" />)}
    <circle r={r * .3} fill="#F3D9A4" />
  </g>)
export default function Floral({ className = '' }) {
  return (
    <svg className={'floral ' + className} viewBox="0 0 200 200" aria-hidden="true">
      <path d="M10 190C50 150 90 120 130 60M30 170c20-30 20-50 10-70M70 140c25-5 45-25 55-50" stroke="#9DB7A0" strokeWidth="2" fill="none" />
      {[[40, 95, 6], [120, 70, 5], [60, 130, 6]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 1.8} fill="#B9CDB8" transform={`rotate(${i * 50 - 30} ${x} ${y})`} />)}
      <Flower x={125} y={55} r={16} c="#F7EBDD" /><Flower x={80} y={110} r={13} c="#A9C5D5" />
      <Flower x={40} y={150} r={11} c="#F7EBDD" /><Flower x={150} y={95} r={9} c="#F2C9CF" />
    </svg>)
}
