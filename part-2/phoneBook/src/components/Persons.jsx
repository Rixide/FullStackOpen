const Persons = ({tableFiltered, persons}) => {

    return(
        <div>
        {
          tableFiltered.length !== 0 ? tableFiltered.map(person => <li key={person.id}>{person.name} {person.number}</li> ):persons.map(person => <li key={person.id}>{person.name} {person.number}</li> )
        }
      </div>
    )
}

export default Persons;