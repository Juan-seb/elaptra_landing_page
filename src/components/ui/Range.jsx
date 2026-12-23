// Slider with a colored fill. Pass id, min, max, step, value, onChange(number) and an optional spoken value.
export default function Range({ id, min, max, step, value, onChange, spoken }) {
  return (
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      aria-valuetext={spoken}
      onChange={(e) => onChange(Number(e.target.value))}
      className="range mt-2"
      style={{ '--fill': `${((value - min) / (max - min)) * 100}%` }}
    />
  )
}
