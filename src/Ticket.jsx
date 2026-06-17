import TicketNum from './ticketNum';
import './Ticket.css';

export default function Ticket({ ticket }) {
    return(
        <div className="ticket">
            <p>Ticket</p><br />
            {ticket.map((num, idx) => (
                <TicketNum key={idx} num={num} />
            ))}
        </div>
    )
}