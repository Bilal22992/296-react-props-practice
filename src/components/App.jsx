import React from "react";
import Card from "./Card";
import contacts from "../contacts";

function App() {

  const cards = [];
for (var i=0; i<contacts.length; i++) { 
  cards.push(
    
    <Card 
    key={i}
      name={contacts[i].name}
      imgURL={contacts[i].imgURL}
      phone={contacts[i].phone}
      email={contacts[i].email}
    /> 
  )
   }
  
  return (
    <div>
      <h1 className="heading">My Contacts</h1>
      {cards}
      
    </div>
  );
}

export default App;
