import React from 'react';
// import React, { useState } from 'react'
import DeleteIcon from '@mui/icons-material/DeleteForever';


export default function ContactList(props) {
    //destructuring
    const {contact, removeContact } = props
    console.log(contact)
    
     const contactlist = contact.map((val) => {
    return(
        <div className='contacts' key={val.id}>
            <div style={{ marginLeft: "2px" }}>{val.data.name}</div>
            <div className='email'>{val.data.email}</div>
            <span onClick={() => removeContact(val.id)}><DeleteIcon /></span>
        </div>
    );
});

  return (
    <>
     <div className='ContactHeader'>ContactList</div>
      <div>{contactlist}</div>
    </>
  )
}
