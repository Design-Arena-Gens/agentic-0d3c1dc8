'use client'

import dynamic from 'next/dynamic'

const WatchMechanism = dynamic(() => import('./components/WatchMechanism'), {
  ssr: false,
  loading: () => <div className="loading">Loading 3D Watch Mechanism...</div>
})

export default function Home() {
  return (
    <main className="container">
      <WatchMechanism />
    </main>
  )
}
