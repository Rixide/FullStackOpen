import { useState } from 'react'


const DisplayTitle = ({title}) => {
   return (
    <h1>{title}</h1>
   )
}

const Button = ({text, onClick}) => {

  return(
    <button onClick={onClick}>{text}</button>
  )

}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
   
  const [selected, setSelected] = useState(0);
  const [votes, setVotes] = useState(new Array(anecdotes.length).fill(0))
  const [maxIndex, setMaxIndex] = useState(0);

  const getMaxIndex = () => {
    const copy = [...votes];
    const val = copy.indexOf(Math.max(...copy));
    setMaxIndex(  val );
  }
  
  const getRandomValue = (max) => {
    getMaxIndex();
    return Math.floor(Math.random() * max);
  }
  
  const incrementAnectodeVotes = (anectodeIndex) => {
    const copy = [...votes];

    copy[anectodeIndex] += 1;

    setVotes(copy);
    getMaxIndex();
  }



  return (
    <>
      <DisplayTitle title='Anecdote of the day'/>
      <div>
        <p>{anecdotes[selected]}</p>
        {votes[selected]===0 ? ' ': <p>has {votes[selected]} votes</p>}
      </div>

      <Button onClick={() => incrementAnectodeVotes(selected)} text={'Votes'}/>
      <Button onClick={() => setSelected(getRandomValue(anecdotes.length))} text={'next anecdote'}/>
   
      <DisplayTitle title='Ancedote with the most votes'/>

      <div>
        <p>{anecdotes[maxIndex]}</p>
        <p>has {votes[maxIndex]} votes</p>
      </div>
    </>
  )
}

export default App