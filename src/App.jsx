import FlipClock from './FlipClock'
import FlipMatrix from './FlipMatrix'
import './App.css'

function App() {
  return (
    <div className="app">
      <h1 className="app-title">FLIP CLOCK</h1>
      <FlipClock />
      <div className="section-divider" />
      <FlipMatrix />
    </div>
  )
}

export default App
