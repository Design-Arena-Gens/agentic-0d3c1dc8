interface StatsPanelProps {
  timeSpeed: number
  isRunning: boolean
  explodeAmount: number
}

export default function StatsPanel({ timeSpeed, isRunning, explodeAmount }: StatsPanelProps) {
  const beatsPerHour = 28800
  const effectiveBeats = Math.round(beatsPerHour * timeSpeed)

  return (
    <div className="stats">
      <div><strong>Status:</strong> {isRunning ? 'Running' : 'Paused'}</div>
      <div><strong>Speed:</strong> {timeSpeed.toFixed(1)}x</div>
      <div><strong>BPH:</strong> {effectiveBeats.toLocaleString()}</div>
      <div><strong>Exploded:</strong> {Math.round(explodeAmount * 100)}%</div>
      <div><strong>Components:</strong> 6</div>
    </div>
  )
}
