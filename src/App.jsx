import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Box from "./component/Box"

const choice = {
  rock: {
    name: "Rock",
    img: "https://m.media-amazon.com/images/I/61ZMF8ub8GL.jpg"
  }, 
  scissors: {
    name: "Scissors",
    img: "https://www.bakerross.co.uk/media/catalog/product/r/u/ruler-scissors-k930.jpg"
  },
  paper: {
    name: "Paper",
    img: "https://m.media-amazon.com/images/I/51zKYuKFOeL._AC_UF894,1000_QL80_.jpg"
  }
}
function App() {
  const [userSelect, setUserSelect] = useState(null)

  const play = (userChoice) => {
    setUserSelect(choice[userChoice])
  }

  return (
    <div>
      <div className = "main">
      <Box title="You" item={userSelect}/>
      {/* <Box title="Computer"/> */}
    </div>

    <div className="main">
      <button onClick={()=>play("scissors")}>가위</button>
      <button onClick={()=>play("rock")}>바위</button>
      <button onClick={()=>play("paper")}>보</button>
    </div>
    </div>
  )
}

export default App
