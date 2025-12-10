interface ControlPanelProps {
  timeSpeed: number
  setTimeSpeed: (speed: number) => void
  isRunning: boolean
  setIsRunning: (running: boolean) => void
  explodeAmount: number
  setExplodeAmount: (amount: number) => void
  selectedLayer: string | null
  setSelectedLayer: (layer: string | null) => void
  showLabels: boolean
  setShowLabels: (show: boolean) => void
  wireframe: boolean
  setWireframe: (wireframe: boolean) => void
  onReset: () => void
}

export default function ControlPanel({
  timeSpeed,
  setTimeSpeed,
  isRunning,
  setIsRunning,
  explodeAmount,
  setExplodeAmount,
  selectedLayer,
  setSelectedLayer,
  showLabels,
  setShowLabels,
  wireframe,
  setWireframe,
  onReset
}: ControlPanelProps) {
  const layers = [
    { id: 'plate', name: 'Base Plate' },
    { id: 'mainspring', name: 'Main Spring' },
    { id: 'geartrain', name: 'Gear Train' },
    { id: 'escapement', name: 'Escapement' },
    { id: 'pallet', name: 'Pallet Fork' },
    { id: 'balance', name: 'Balance Wheel' }
  ]

  return (
    <div className="controls-panel">
      <h2>Watch Controls</h2>

      <div className="control-group">
        <h3>Animation</h3>
        <div className="control-row">
          <label>Speed</label>
          <input
            type="range"
            min="0"
            max="5"
            step="0.1"
            value={timeSpeed}
            onChange={(e) => setTimeSpeed(parseFloat(e.target.value))}
          />
          <span>{timeSpeed.toFixed(1)}x</span>
        </div>
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Play'}
        </button>
      </div>

      <div className="control-group">
        <h3>Exploded View</h3>
        <div className="control-row">
          <label>Separation</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={explodeAmount}
            onChange={(e) => setExplodeAmount(parseFloat(e.target.value))}
          />
          <span>{Math.round(explodeAmount * 100)}%</span>
        </div>
      </div>

      <div className="control-group">
        <h3>View Options</h3>
        <div className="control-row">
          <label>Wireframe</label>
          <input
            type="checkbox"
            checked={wireframe}
            onChange={(e) => setWireframe(e.target.checked)}
          />
        </div>
        <div className="control-row">
          <label>Show Labels</label>
          <input
            type="checkbox"
            checked={showLabels}
            onChange={(e) => setShowLabels(e.target.checked)}
          />
        </div>
      </div>

      <div className="control-group">
        <h3>Layer Isolation</h3>
        <div className="layer-buttons">
          {layers.map(layer => (
            <button
              key={layer.id}
              className={selectedLayer === layer.id ? 'primary' : 'secondary'}
              onClick={() => setSelectedLayer(selectedLayer === layer.id ? null : layer.id)}
            >
              {layer.name}
            </button>
          ))}
        </div>
      </div>

      <button onClick={onReset} className="secondary">
        Reset All
      </button>
    </div>
  )
}
