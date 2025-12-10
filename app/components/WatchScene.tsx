'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import EscapementWheel from './parts/EscapementWheel'
import BalanceWheel from './parts/BalanceWheel'
import MainSpring from './parts/MainSpring'
import GearTrain from './parts/GearTrain'
import Hairspring from './parts/Hairspring'
import Pallet from './parts/Pallet'
import WatchPlate from './parts/WatchPlate'

interface WatchSceneProps {
  timeSpeed: number
  isRunning: boolean
  explodeAmount: number
  selectedLayer: string | null
  wireframe: boolean
  onPartSelect: (part: string | null) => void
  selectedPart: string | null
}

export default function WatchScene({
  timeSpeed,
  isRunning,
  explodeAmount,
  selectedLayer,
  wireframe,
  onPartSelect,
  selectedPart
}: WatchSceneProps) {
  const groupRef = useRef<Group>(null)
  const timeRef = useRef(0)

  useFrame((state, delta) => {
    if (isRunning) {
      timeRef.current += delta * timeSpeed
    }
  })

  const getLayerVisibility = (layerName: string) => {
    if (!selectedLayer) return true
    return selectedLayer === layerName
  }

  const getLayerOpacity = (layerName: string) => {
    if (!selectedLayer) return 1
    return selectedLayer === layerName ? 1 : 0.2
  }

  const getExplodeOffset = (index: number) => {
    const offsets = [
      [0, 0.5, 0],
      [0, 1.0, 0],
      [0, 1.5, 0],
      [0, 2.0, 0],
      [0, -0.5, 0],
      [0, -1.0, 0],
    ]
    return offsets[index] || [0, 0, 0]
  }

  return (
    <group ref={groupRef}>
      <group position={[0, getExplodeOffset(0)[1] * explodeAmount, 0]}>
        <WatchPlate
          visible={getLayerVisibility('plate')}
          opacity={getLayerOpacity('plate')}
          wireframe={wireframe}
          onSelect={onPartSelect}
          isSelected={selectedPart === 'plate'}
        />
      </group>

      <group position={[0, getExplodeOffset(1)[1] * explodeAmount, 0]}>
        <MainSpring
          time={timeRef.current}
          visible={getLayerVisibility('mainspring')}
          opacity={getLayerOpacity('mainspring')}
          wireframe={wireframe}
          onSelect={onPartSelect}
          isSelected={selectedPart === 'mainspring'}
        />
      </group>

      <group position={[0, getExplodeOffset(2)[1] * explodeAmount, 0]}>
        <GearTrain
          time={timeRef.current}
          visible={getLayerVisibility('geartrain')}
          opacity={getLayerOpacity('geartrain')}
          wireframe={wireframe}
          onSelect={onPartSelect}
          isSelected={selectedPart === 'geartrain'}
        />
      </group>

      <group position={[0, getExplodeOffset(3)[1] * explodeAmount, 0]}>
        <EscapementWheel
          time={timeRef.current}
          visible={getLayerVisibility('escapement')}
          opacity={getLayerOpacity('escapement')}
          wireframe={wireframe}
          onSelect={onPartSelect}
          isSelected={selectedPart === 'escapement'}
        />
      </group>

      <group position={[0, getExplodeOffset(4)[1] * explodeAmount, 0]}>
        <Pallet
          time={timeRef.current}
          visible={getLayerVisibility('pallet')}
          opacity={getLayerOpacity('pallet')}
          wireframe={wireframe}
          onSelect={onPartSelect}
          isSelected={selectedPart === 'pallet'}
        />
      </group>

      <group position={[0, getExplodeOffset(5)[1] * explodeAmount, 0]}>
        <BalanceWheel
          time={timeRef.current}
          visible={getLayerVisibility('balance')}
          opacity={getLayerOpacity('balance')}
          wireframe={wireframe}
          onSelect={onPartSelect}
          isSelected={selectedPart === 'balance'}
        />
        <Hairspring
          time={timeRef.current}
          visible={getLayerVisibility('balance')}
          opacity={getLayerOpacity('balance')}
          wireframe={wireframe}
        />
      </group>
    </group>
  )
}
