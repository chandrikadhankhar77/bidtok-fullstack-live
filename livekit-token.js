const express = require('express');
const { AccessToken } = require('livekit-server-sdk');
const app = express();

// पूरे शो के लिए एक ही LiveKit रूम टोकन (Next Lot आने पर वीडियो रीकनेक्ट नहीं होगा)
app.get('/api/livekit-token', async (req, res) => {
  const { showId = 'show-01', username = 'Viewer', role = 'viewer' } = req.query;

  const at = new AccessToken(
    process.env.LIVEKIT_API_KEY,
    process.env.LIVEKIT_API_SECRET,
    { identity: username }
  );

  at.addGrant({
    roomJoin: true,
    room: showId,
    canPublish: role === 'seller', // केवल सेलर का कैमरा लाइव होगा
    canSubscribe: true // सभी व्यूअर्स बिना रीकनेक्ट के देख सकेंगे
  });

  const token = await at.toJwt();
  res.json({ token, url: process.env.LIVEKIT_URL });
});

app.listen(4000, () => console.log('LiveKit Token Server Ready'));
