import React, { useState } from "react";
// import './styles.css'
function GuessTheNumber() {
const GenerateRandomeNum = () => Math.floor(Math.random()*100)

  const [guess, setGuess] = useState("")
  const [message,setMessage]=useState('')
  const [attempts,setAttempts]=useState(1)
  const [targetNum,setTargetNum]=useState(GenerateRandomeNum())
  // Function to handle guess checking
  const handleGuess = () => {
    console.log("@AM num",targetNum);
    
    const num=Number(guess)
if(guess.trim===""||Number.isNaN(num)||num<0||num>100){
setMessage("Please enter a valid number from 1 to 100")
return 
}
const newAttempt=attempts+1
setAttempts(newAttempt)
if(num<targetNum){
    setMessage('Too low! Try again')
}
else if(num>targetNum){
    setMessage('Too high! Try again')
}
else{
setMessage(`Congratulations you guess the number in ${attempts}.`)
}
  };

  // Function to reset the game
  const resetGame = () => {
    setGuess('');
    setAttempts(0);
    setMessage('');
    setTargetNum(GenerateRandomeNum())
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "50px 0" }}>
      <h2>Guess the Number</h2>
      <input
        placeholder="Enter a number between 1 and 100"
        style={{ width: "300px", padding: "5px" }}
        id="guess-input"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
      />
      <div style={{ display: 'flex', justifyContent: "center", gap: "50px", paddingTop: "20px" }}>
        <button onClick={handleGuess}>Check Guess</button>
        <button onClick={resetGame}>Reset Game</button></div>
        <div>{message}</div>
    </div>
  );
}

export default GuessTheNumber;
