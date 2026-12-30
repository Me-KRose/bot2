const { io } = require('socket.io-client');

const TOKEN = process.env.VOLTEX_BOT_TOKEN;
const API = 'https://backend.voltex.social/api/bot';

const socket = io('https://backend.voltex.social/bots', {
  auth: { token: TOKEN },
  transports: ['websocket'],
});

socket.on('connect', () => {
  console.log('Connected to Voltex Gateway');
});

socket.on('interactionCreate', async (i) => {
  if (i.commandName === 'ping') {
    await fetch(`${API}/interactions/${i.id}/reply`, {
      method: 'POST',
      headers: {
        'Authorization': `Bot ${TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ content: 'Pong! 🏓' }),
    });
  }
});

socket.on('disconnect', () => {
  console.log('Disconnected');
  process.exit(0);
});
