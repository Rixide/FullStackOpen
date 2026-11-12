//part component
const Part = (props) =>{
  return (
    <>
      <p>{props.part + props.exercice}</p>
    </>
  )
}


//first component
const Header = (props) => {
  return (
    <>
      <h1>{props.title}</h1>
    </>
  )
}

//second component
const Content = (props) =>{
  return(
    <>
      <Part part = {props.parts[0].name} exercice = {props.parts[0].exercice}/>
      <Part part = {props.parts[1].name} exercice = {props.parts[1].exercice}/>
      <Part part = {props.parts[2].name} exercice = {props.parts[2].exercice}/>
    </>
  )
}

//Third component
const Footer = (props) => {
  return (
    <>
      <p>Number of exercises {props.parts[0].exercises + props.parts[1].exercises + props.parts[2].exercises}</p>
    </>
  )
}
const App = () => {
  const course = {
  
  name:'Half Stack application development',
  parts : [
    {
    name: 'Fundamentals of React',
    exercises: 10
  },
  {
    name: 'Using props to pass data',
    exercises: 7
  },
  {
    name: 'State of a component',
    exercises: 14
  }
  ]
}
  return (
    <div>
      <Header title={course.name}/>
      <Content parts={course.parts} />
      <Footer parts= {course.parts}/>
    </div>
  )
}

export default App
