import React, {useState, useEffect} from 'react';
import axios from 'axios';

const newDeck = 'https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1'
//const shuffle = 




const Deck = () => {
//state
//state for url
//state for click?
const [deck, setDeck] = useState('')
const [card, setCard] = useState('');
const [rem, setRem] = useState('');


//functions

//onClick, display deck
//onEffect, display deck after first render, []

 useEffect(function loadDeck()  {
 async function  fetch()  {
     const res = await axios.get(newDeck)
     setDeck(res.data)
     
    
 }
 fetch()
 }, [newDeck])

async function currentCard() {

     const res = await axios.get(`https://deckofcardsapi.com/api/deck/${deck.deck_id}/draw/?count=1`);
         
         //if (res.data.remaining === 0) {
            //throw new Error("ran out! You'll need to reshuffle!")
          setCard(res.data.cards[0])
            setRem(res.data.remaining);
         

 }

 //function for shuffle

//  function shuffleDeck() {
//     async function refetch() {
//         const res = await axios.get(`https://deckofcardsapi.com/api/deck/${deck.deck_id}/shuffle/`)
//         setDeck(res.data);
//     }
    
 
//useCleanupeffect

//maybe another component, card, to pass down value and suit as css props?


return (
    <div>
        
    <button onClick={currentCard}>Click Me!</button>
        
       {card ? <div><p>{card.value + " " + card.suit }</p></div>: 
       <div><p>Click above for Cards!</p></div>}

       {rem === 0 && card ? <button>Reshuffle</button> : rem}
       
        
         <p>{deck.deck_id + "   " + rem}</p> 
        
    </div>
)


} 


export default Deck;