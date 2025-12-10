'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import { useState } from 'react'
import WatchScene from './WatchScene'
import ControlPanel from './ControlPanel'
import InfoPanel from './InfoPanel'
import StatsPanel from './StatsPanel'

export default function WatchMechanism() {
  const [timeSpeed, setTimeSpeed] = useState(1)
  const [isRunning, setIsRunning] = useState(true)
  const [explodeAmount, setExplodeAmount] = useState(0)
  const [selectedLayer, setSelectedLayer] = useState<string | null>(null)
  const [showLabels, setShowLabels] = useState(true)
  const [wireframe, setWireframe] = useState(false)
  const [selectedPart, setSelectedPart] = useState<string | null>(null)

  const handleReset = () => {
    setTimeSpeed(1)
    setIsRunning(true)
    setExplodeAmount(0)
    setSelectedLayer(null)
    setWireframe(false)
    setSelectedPart(null)
  }

  return (
    <>
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[5, 3, 5]} fov={50} />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={2}
          maxDistance={15}
          maxPolarAngle={Math.PI / 1.5}
        />

        <color attach="background" args={['#0a0a0f']} />
        <fog attach="fog" args={['#0a0a0f', 10, 25]} />

        <ambientLight intensity={0.3} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <directionalLight position={[-5, 5, -5]} intensity={0.5} />
        <pointLight position={[0, 3, 0]} intensity={0.8} color="#00d4ff" />

        <Environment preset="night" />

        <WatchScene
          timeSpeed={timeSpeed}
          isRunning={isRunning}
          explodeAmount={explodeAmount}
          selectedLayer={selectedLayer}
          wireframe={wireframe}
          onPartSelect={setSelectedPart}
          selectedPart={selectedPart}
        />

        <gridHelper args={[20, 20, '#222244', '#111122']} position={[0, -1.5, 0]} />
      </Canvas>

      <ControlPanel
        timeSpeed={timeSpeed}
        setTimeSpeed={setTimeSpeed}
        isRunning={isRunning}
        setIsRunning={setIsRunning}
        explodeAmount={explodeAmount}
        setExplodeAmount={setExplodeAmount}
        selectedLayer={selectedLayer}
        setSelectedLayer={setSelectedLayer}
        showLabels={showLabels}
        setShowLabels={setShowLabels}
        wireframe={wireframe}
        setWireframe={setWireframe}
        onReset={handleReset}
      />

      {selectedPart && <InfoPanel partName={selectedPart} />}

      <StatsPanel
        timeSpeed={timeSpeed}
        isRunning={isRunning}
        explodeAmount={explodeAmount}
      />
    </>
  )
}
