import { useState } from 'react'
import MyNav from './components/MyNav';
import Footer from './components/Footer'
import Welcome from './components/Welcome'
import Books from './components/Books'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MyNav />
      <Welcome />
      <Books />
      <Footer />
    </>
  )
}

export default App;
