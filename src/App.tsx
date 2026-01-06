import { useState } from 'react'
import { Test } from './components/bad'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Test words={["casa","carro"]} />
    </>
  )
}

export default App
