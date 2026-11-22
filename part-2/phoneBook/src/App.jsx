import { useState, useEffect } from 'react'
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Persons from './components/Persons';
import axios from 'axios';

const App = () => {
  const [persons, setPersons] = useState([]); 
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [filterValue, setFilterValue] = useState('');


useEffect(
  () => {
    axios
      .get('http://localhost:3001/persons')
      .then(
        response => {
          setPersons(response.data);
        }
      )
  }

  ,[]);


const tableFiltered = persons.filter(person => person.name.toLowerCase().includes(filterValue.toLocaleLowerCase()))

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPerson = { name: newName, number: newPhone, id: persons.length + 1};
    const alreadyExist = persons.find( person => newPerson.name === person.name);
    if(alreadyExist){
      alert(`${newName} is already added to phonebook `)
      return
    }

    setPersons(persons.concat(newPerson));
    setNewName('');
    setNewPhone('');
  }

  return (
    <div>
      <h2>PhoneBook</h2>
     <Filter value={filterValue} handleChange={(e)=> setFilterValue(e.target.value)}/>
      <h2>add a new</h2>
     <PersonForm name={newName} phone={newPhone} handleName={(e) => setNewName(e.target.value)} handlePhone={(e) => setNewPhone(e.target.value)} handleSubmit={handleSubmit}/>
      <h2>Numbers</h2>
      <Persons tableFiltered={tableFiltered} persons={persons}/>
    </div>
  )
}

export default App