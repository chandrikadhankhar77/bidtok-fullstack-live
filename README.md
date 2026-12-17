# BidTok.live — Real-Time Live Commerce & Auction Platform

A full-stack live shopping and real-time bidding web application built with a dark UI, yellow accents, live video streaming, and conflict-free auction logic.

## Core Architecture & Features

### 1. Conflict-Free Backend (`server.js` & `test.js`)
- **Tech Stack:** Node.js, Express, Socket.IO, and PostgreSQL.
- **Simultaneous Bid Protection:** Uses PostgreSQL row-level locking (`SELECT ... FOR UPDATE`) combined with authoritative **server clock validation** so two users bidding at the exact same millisecond never both win.
- **Automated Testing:** Includes `test.js` to verify concurrent bid handling and duplicate rejection.

### 2. Mobile-First Dark & Yellow Frontend (`index.html` & `style.css`)
- **UI Design:** Dark theme (`#0D0D0F`) with signature yellow accents (`#FFDE00`), bottom navigation bar, and a 2-column live discovery feed.
- **Live Auction Room:** Real-time bid counter, live chat overlay, and a prominent yellow **Bid** action button.

### 3. Persistent Live Video Room (`LiveRoom.html` & `livekit-token.js`)
- **Zero-Reconnect Show Architecture:** Powered by LiveKit token generation (`canPublish` for seller, `canSubscribe` for viewers) so one camera stream runs continuously across the entire show without viewers reconnecting when the seller moves to the **Next Lot**.
