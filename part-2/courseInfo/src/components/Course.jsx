const Course = ({course}) => {

  const total = course.parts.reduce((acc, current ) => acc + current.exercises , 0);

  return(
    <>
      <h1>{course.name}</h1>
      <div>
        {course.parts.map((part) => 
        {
           return  <li key={part.id}>{part.name} {part.exercises}</li>
        }
        )}
      </div> 
      <h3>total of {total} exercises</h3>
    </>
  )
}
export default Course;