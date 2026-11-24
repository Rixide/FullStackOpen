import { useState, useEffect } from 'react'
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Person from './components/Person';
import personsService from './services/personsService';


const App = () => {
  const [persons, setPersons] = useState([]); 
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [filterValue, setFilterValue] = useState('');


useEffect(
  () => {
  personsService
        .getAll()
        .then(
          personsValue => {
            setPersons(personsValue);
            console.log('inside useEffect', personsValue)
          }
        )
  }

  ,[]);


  
  const handleSubmit = (e) => {
    e.preventDefault();
    const newPerson = { name: newName, number: newPhone, id: persons.length + 1};
    const alreadyExist = persons.find( person => newPerson.name === person.name);
    if(alreadyExist){
      if(window.confirm(`${newPerson.name} already exist, want to update the number?`)){
        updatePerson(newPerson.id, newPerson);
      }
      return
    }

   personsService
      .create(newPerson)
      .then(
        newPersonAdded => {
          setPersons(persons.concat(newPersonAdded));
        }
      )
    setNewName('');
    setNewPhone('');
  }

  const removePerson = (id) => {
    const person = persons.find(person => person.id === id);
    if(window.confirm(`Do you want to delete ${person.name}`)){
      personsService
      .deletePerson(id)
      .then(
        response => {
          setPersons(persons.filter(person => person.name !== response.name));
        }
      )
    }
  }

  const updatePerson =  (id, newObject) =>{
    personsService
      .update(id, newObject)
      .then(
        newObject => {
          setPersons(persons.map(person => person.id === newObject.id ? newObject : person));
        }
      )
  }
  
  const tableFiltered = persons.filter(person => person.name.toLowerCase().includes(filterValue.toLocaleLowerCase()))
  return (
    <div>
      <h2>PhoneBook</h2>
     <Filter value={filterValue} handleChange={(e)=> setFilterValue(e.target.value)}/>
      <h2>add a new</h2>
     <PersonForm name={newName} phone={newPhone} handleName={(e) => setNewName(e.target.value)} handlePhone={(e) => setNewPhone(e.target.value)} handleSubmit={handleSubmit}/>
      <h2>Numbers</h2>
      {
        tableFiltered.map(person  => <Person key={person.id} person={person} handleDelete={()=> removePerson(person.id)}/>)
      }
    </div>
  )
}

export default App