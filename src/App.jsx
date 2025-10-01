import { useState } from 'react'
import MyNav from './components/MyNav';
import Footer from './components/Footer'
import Welcome from './components/Welcome'
import BookList from './components/BookList'
import fantasy from "./data/fantasy.json";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MyNav />
      <Welcome />
      <BookList books={fantasy} />
      <Footer />
    </>
  )
}

export default App;
