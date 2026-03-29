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
      <footer className="app-footer">
        <a href="https://www.xiaohongshu.com/user/profile/5f9128be00000000010091e7" target="_blank" rel="noopener noreferrer">
          向您问好 —— 海明Dev
        </a>
      </footer>
    </div>
  )
}

export default App
