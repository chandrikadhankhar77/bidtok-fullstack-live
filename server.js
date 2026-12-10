const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Backend Login API
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Please enter both Username and Password' });
  }
  res.json({ success: true, user: '@' + username.replace(/^@/, '') });
});

// Live Auction State
let auction = {
  title: 'Travis Scott × Jordan 1 Low',
  host: '@SneakerVault_IN',
  highestBid: 4500,
  leader: '@Aarav_M',
  timeLeft: 30
};

setInterval(() => {
  if (auction.timeLeft > 0) {
    auction.timeLeft--;
    io.emit('timer_update', auction.timeLeft);
  }
}, 1000);

io.on('connection', (socket) => {
  socket.emit('init_state', auction);

  socket.on('place_bid', ({ user, increment }) => {
    auction.highestBid += increment;
    auction.leader = user;
    if (auction.timeLeft < 10) auction.timeLeft += 10;
    io.emit('bid_updated', auction);
  });

  socket.on('send_chat', ({ user, text }) => {
    if (text && text.trim()) io.emit('new_chat', { user, text });
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
