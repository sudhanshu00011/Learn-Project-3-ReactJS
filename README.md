# 🎰 Lottery Ticket

A simple, interactive lottery ticket game built with React. Click a button, get a random ticket, and find out if you've won — instantly.

## 🌟 Highlights

- 🎟️ Generates a random lottery ticket on every click
- ✅ Pluggable win condition — swap in any rule you like
- ⚡ Lightning-fast dev experience powered by Vite
- 🪶 Tiny footprint — only React as a runtime dependency

## ℹ️ Overview

Lottery Ticket is a small React app that simulates a lottery game. On each "buy," it randomly generates `n` numbers (0–9) and evaluates them against a configurable win condition. Out of the box, the win condition checks whether all numbers on the ticket are identical — but you can swap in any logic you want (e.g., numbers that sum to 15).

The project is a great starting point for learning React state management, component composition, and passing functions as props.

## 🚀 Usage

Once running, you'll see a ticket with randomly generated numbers and a **Buy Ticket** button. Click it to get a new ticket. A win message appears when your ticket satisfies the win condition.

To change the win condition, edit `src/App.jsx`:

```jsx
// Current: all numbers must match
let winCondition = (ticket) => ticket.every((num) => num === ticket[0]);

// Alternative: numbers must sum to 15
let winCondition = (ticket) => sum(ticket) === 15;
```

To change the number of digits on each ticket, update the `n` prop:

```jsx
<Lottery n={5} winCondition={winCondition} />
```

## ⬇️ Installation

Requires **Node.js 18+**.

```bash
# Clone the repo
git clone <your-repo-url>
cd lottery-ticket

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Other available scripts:

```bash
npm run build    # Production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## 🗂️ Project Structure

```
src/
├── App.jsx        # Root component — sets the win condition and ticket size
├── Lottery.jsx    # Core game logic and state
├── Ticket.jsx     # Renders the ticket UI
├── ticketNum.jsx  # Individual number display
└── helper.js      # genTicket() and sum() utilities
```

## 💭 Feedback & Contributions

Found a bug or have an idea? Open an issue or start a discussion — contributions are welcome!
