import { useEffect, useState } from 'react';
import './App.css';
import AddContact from './Components/AddContact';
import ContactList from './Components/ContactList';
import Header from './Components/Header';
import { v4 as uuidv4 } from 'uuid';

function App() {
  
  const localStoragekey  = "contact"
  const [contact, setContact] = useState(()=>{
      return JSON.parse(localStorage.getItem(localStoragekey))
  || []
  });
  

  useEffect(() =>{
         localStorage.setItem(localStoragekey,JSON.stringify(contact))
  },[contact])

  const addContact = (data) => {
    setContact([...contact, { id: uuidv4(), data }]);
  };

  const removeContact = (id) => {
    const updatedList = contact.filter((val) => val.id !== id);
    setContact(updatedList);
  };

  return (
    <div>
      <Header />
      <AddContact addContact={addContact} />
      <ContactList contact={contact} removeContact={removeContact} />
    </div>
  );
}

export default App;
