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
  const [computerSelect, setComputerSelect] = useState(null)
  const [result, setResult] = useState("")

  const play = (userChoice) => {
    setUserSelect(choice[userChoice])
    let computerChoice = randomChoice()
    setComputerSelect(computerChoice)
    
    let userResult = judgement(choice[userChoice], computerChoice)
    setResult(userResult)
  }

  const judgement = (user, computer) => {
    console.log(user, computer)

    // user == computer tie
    // user == rock, computer == scissors user 이긴거지
    // user == rock, computer == paper user 진거지
    // user == scissors, computer == paper user 이긴거지
    // user == scissors computer == rock user 진거지
    // user == paper computer == rock user 이긴거지
    // user == paper computer == scissors user 진거지

    if (user.name === computer.name) {
      return "tie"
    }else if (user.name == "Rock") return computer.name == "Scissors"? "win":"lose"
    else if (user.name == "Scissors") return computer.name == "Paper"? "win":"lose"
    else if (user.name == "Paper") return computer.name == "Rock"? "win" : "lose"
  }

  const randomChoice = () => {
    let itemArray = Object.keys(choice) // 객체에 키값만 뽑아서 어레이로 만들어주는 함수다
    console.log("item array", itemArray)
    let randomItem = Math.floor(Math.random()*itemArray.length)
    let final = itemArray[randomItem]
    return choice[final]
  }

  return (
    <div>
      <div className = "main">
      <Box title="You" item={userSelect} result = {result}/>
      <Box title="Computer" item={computerSelect} result = {
        result === ""?"" :
        result === "win" ? "lose":
        result === "lose" ? "win" :
        "tie"
      }/>
    </div>

    <div className="buttons">
      <button onClick={() => play("scissors")}>✂️ 가위</button>
      <button onClick={() => play("rock")}>🪨 바위</button>
      <button onClick={() => play("paper")}>📄 보</button>
    </div>
    </div>
  )
}

export default App
