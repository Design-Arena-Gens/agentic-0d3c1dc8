interface InfoPanelProps {
  partName: string
}

const partInfo: Record<string, { title: string; description: string }> = {
  plate: {
    title: 'Base Plate (Main Plate)',
    description: 'The foundation of the watch movement. All components are mounted to this plate. It provides structural stability and precise positioning for all mechanical parts.'
  },
  mainspring: {
    title: 'Main Spring (Barrel)',
    description: 'The power source of the watch. A coiled spring inside a barrel that stores mechanical energy when wound. It provides consistent power to drive the entire mechanism.'
  },
  geartrain: {
    title: 'Gear Train',
    description: 'A series of precisely meshed gears that transmit power from the mainspring to the escapement. Each gear is calculated to reduce speed and increase torque, converting the mainspring\'s energy into the precise timing needed.'
  },
  escapement: {
    title: 'Escapement Wheel',
    description: 'The heart of the watch\'s accuracy. This toothed wheel works with the pallet fork to regulate the release of energy in precise increments, creating the characteristic tick-tock of a mechanical watch.'
  },
  pallet: {
    title: 'Pallet Fork',
    description: 'Acts as a gatekeeper between the escapement wheel and balance wheel. It alternately locks and releases the escapement wheel teeth, converting continuous rotation into discrete steps.'
  },
  balance: {
    title: 'Balance Wheel',
    description: 'The watch\'s timekeeper. This weighted wheel oscillates back and forth at a constant rate (typically 28,800 beats per hour), controlled by the hairspring. Its consistent oscillation is what makes mechanical watches accurate.'
  }
}

export default function InfoPanel({ partName }: InfoPanelProps) {
  const info = partInfo[partName]

  if (!info) return null

  return (
    <div className="info-panel">
      <h3>{info.title}</h3>
      <p>{info.description}</p>
    </div>
  )
}
