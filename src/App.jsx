import { useState } from 'react';
import Lottery from './Lottery';
import TicketNum from './ticketNum';
import Ticket from './Ticket';
import {sum} from './helper';

function App() {
  // let winCondition = (ticket) => {
  //   return sum(ticket) === 15;
  // }
  let winCondition = (ticket) => {
    return ticket.every((num) => num === ticket[0]);
  }
  return (
      <Lottery n={3} winCondition = {winCondition} />

  )
}

export default App
