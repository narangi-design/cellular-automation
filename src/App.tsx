import { useEffect, useRef } from 'react'
import './App.css'
import createCanvasGrid from './draw-grid'

function App() {
  const containerRef = useRef<HTMLDivElement | null> (null)

  useEffect(() => {
    if (!containerRef.current) return
    const grid: GridDef = {
      cols: 10,
      rows: 10,
      width: 100,
      height: 100
    }

    const canvas = createCanvasGrid(grid)
    containerRef.current.appendChild(canvas)

    return () => {
      canvas.remove()
    }
  }, [])

  return (
    <>
      <div className='canvas-grid' ref={containerRef}></div>
    </>
  )
}

export default App
