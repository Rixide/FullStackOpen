import { useState } from "react"


const Display = ({title}) => {
  return (
    <>
      <h1>{title}</h1>
    </>
  )
}

const Button = ({onClick, text}) => {
  return (
    <>
      <button onClick={onClick}>{text}</button>
    </>
  )
}

const Statistics = ({good, neutral, bad}) =>{

  const total = good + neutral + bad;

  const average = total === 0? 0 : (good - bad)/total;

  const positivePercent = total ===0 ? 0 :  (good * 100) / total;

  if(total === 0){
    return(
      <p>No feedback given</p>
    )
  }
    return (
    <>
      <table>
        <StatisticLine text = {'good'} value= {good}/>
        <StatisticLine text = {'neutral'} value= {neutral}/>
        <StatisticLine text = {'bad'} value= {bad}/>
        <StatisticLine text = {'all'} value= {total}/>
        <StatisticLine text = {'average'} value={average}/>
        <StatisticLine text = {'positive'} value={positivePercent + ' %'}/>
      </table>
    </>
  )

}

const StatisticLine = ({text, value}) => {

  return(
      <tr>
        <td>{text}</td>
        <td>{value}</td>
      </tr>
  )
}

function App() {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const handleGoodClick = () => {
    setGood(good + 1);
    
  }
  const handleNeutralClick = () => {
    setNeutral(neutral + 1);
    
  }
  const handleBadClick = () => {
    setBad(bad + 1);
    
  }

 

  return (
    <>
     <Display title={'give feedback'}/>
     <Button onClick={handleGoodClick} text={'good'}/>
     <Button onClick={handleNeutralClick} text={'neutral'}/>
     <Button onClick={handleBadClick} text={'bad'}/>
     <Display title={'statistics'}/>
     <Statistics good={good} bad={bad} neutral={neutral}/>
    </>
  )
}

export default App
