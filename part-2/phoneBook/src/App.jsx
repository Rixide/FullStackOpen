import { useState } from 'react'
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Persons from './components/Persons';

const App = () => {
  const [persons, setPersons] = useState([
      { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ]) 
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [filterValue, setFilterValue] = useState('');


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