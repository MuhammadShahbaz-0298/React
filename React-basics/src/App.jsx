import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className= "h1">Hello World</h1>
    <h1>Hello World</h1>

<div>
  <label htmlFor= "gender">Hellpo</label>
  <input type="text" name="" id="gender" />
</div>

    </>
  )
}
// {/* ============ RULES OF JSX ============ */}
// 1) There should be a single Parent Tag In which All Tags Must be Wrapped
// 2) Use className attribute instead of class
// 3) Use HtmlFor attribute instead of for in label tag of HTML
// 4) EveryTag Must have a closing Tag

export default App
