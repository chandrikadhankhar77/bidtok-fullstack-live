<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>BidTok Seller Hub & Host Console</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  body { background: #050507; color: #fff; display: flex; justify-content: center; }
  .shell { width: 100%; max-width: 430px; min-height: 100vh; background: #0d0d0f; border-left: 1px solid #1f1f24; border-right: 1px solid #1f1f24; padding: 16px 16px 90px; position: relative; }
  .top { display: flex; justify-content: space-between; align-items: center; padding-bottom: 14px; border-bottom: 1px solid #1f1f24; margin-bottom: 16px; }
  .top h1 { font-size: 19px; font-weight: 900; }
  .top span { color: #ffde00; }
  .tabs { display: flex; gap: 8px; margin-bottom: 16px; }
  .tab { flex: 1; background: #16161b; color: #9ca3af; border: 1px solid #27272f; padding: 9px; border-radius: 10px; font-size: 12px; font-weight: 700; cursor: pointer; }
  .tab.active { background: #ffde00; color: #000; border-color: #ffde00; }
  .card { background: #16161b; border: 1px solid #25252e; border-radius: 14px; padding: 14px; margin-bottom: 12px; }
  .card h3 { font-size: 15px; margin-bottom: 10px; color: #ffde00; }
  input { width: 100%; background: #0d0d0f; border: 1px solid #2e2e38; color: #fff; padding: 10px; border-radius: 10px; font-size: 13px; margin-bottom: 10px; }
  .btn-row { display: flex; gap: 8px; }
  .btn-yellow { flex: 1; background: #ffde00; color: #000; border: none; padding: 11px; border-radius: 10px; font-weight: 800; font-size: 13px; cursor: pointer; }
  .btn-dark { flex: 1; background: #23232c; color: #fff; border: 1px solid #343440; padding: 11px; border-radius: 10px; font-weight: 700; font-size: 13px; cursor: pointer; }
  .btn-red { background: #dc2626; color: #fff; border: none; padding: 10px 14px; border-radius: 10px; font-weight: 800; font-size: 12px; cursor: pointer; }
  .badge { font-size: 10px; padding: 3px 8px; border-radius: 6px; font-weight: 800; }
  .badge-live { background: #ef4444; color: #fff; }
  .badge-sd { background: #f59e0b; color: #000; }
  .timer-box { background: #0d0d0f; border: 1px solid #2e2e38; border-radius: 12px; padding: 14px; text-align: center; margin: 10px 0; }
  .timer-num { font-size: 34px; font-weight: 900; color: #ffde00; }
  .timer-num.sd { color: #ef4444; }
  .mini-bar { position: fixed; bottom: 12px; width: calc(100% - 32px); max-width: 398px; background: #1b1b22; border: 1px solid #ffde00; border-radius: 14px; padding: 10px 14px; display: none; justify-content: space-between; align-items: center; box-shadow: 0 8px 24px rgba(0,0,0,0.7); z-index: 50; }
  .mini-bar.show { display: flex; }
</style>
</head>
<body>
<div class="shell">
  <div class="top">
    <h1>Seller <span>Hub</span></h1>
    <a href="index.html" style="color:#9ca3af;font-size:12px;text-decoration:none;">← Buyer Feed</a>
  </div>

  <div class="tabs">
    <button class="tab active" id="t-hub" onclick="switchView('hub')">Part 1: Seller Hub</button>
    <button class="tab" id="t-host" onclick="switchView('host')">Part 2: Host Console</button>
  </div>

  <!-- PART 1: Create Listing & Schedule a Show Wizards + Drafts -->
  <div id="view-hub">
    <div class="card">
      <h3>Step 1: Create Listing Wizard</h3>
      <input id="lotTitle" placeholder="Item Title (e.g., Jordan 1 Retro High)" />
      <input id="lotPrice" type="number" placeholder="Starting Bid ₹ (e.g., 3500)" />
      <div class="btn-row">
        <button class="btn-dark" onclick="addListing('DRAFT')">Save Draft</button>
        <button class="btn-yellow" onclick="addListing('READY')">Add to Show Queue</button>
      </div>
    </div>

    <div class="card">
      <h3>Step 2: Schedule a Show Wizard</h3>
      <input id="showName" placeholder="Show Title (e.g., Friday Sneaker Drop)" />
      <input id="showTime" type="datetime-local" />
      <button class="btn-yellow" style="width:100%;" onclick="scheduleShow()">Schedule Show & Open Host Console</button>
      <p id="showStatus" style="font-size:12px;color:#10b981;margin-top:8px;"></p>
    </div>

    <div class="card">
      <h3>Your Lots & Drafts (<span id="lotCount">2</span>)</h3>
      <div id="lotList"></div>
    </div>
  </div>

  <!-- PART 2: Host Console -->
  <div id="view-host" style="display:none;">
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="badge badge-live" id="showBadge">SHOW LIVE</span>
        <button class="btn-dark" style="flex:none;padding:6px 10px;font-size:11px;" onclick="minimizeBar()">Minimize Bar ▁</button>
      </div>

      <div class="timer-box">
        <div style="font-size:11px;color:#9ca3af;" id="activeLotMeta">ACTIVE LOT #1 OF 2</div>
        <h2 id="activeLotTitle" style="margin:4px 0;">Travis Scott x Jordan 1</h2>
        <div style="font-size:20px;font-weight:800;color:#10b981;" id="activeLotPrice">₹4,500</div>
        <div class="timer-num" id="timerDisplay">00:20</div>
        <div id="sdTag" style="display:none;margin-top:4px;"><span class="badge badge-sd">⚡ SUDDEN DEATH (NO TIME EXTENSIONS)</span></div>
      </div>

      <div class="btn-row" style="margin-bottom:8px;">
        <button class="btn-yellow" onclick="startLotTimer()">▶ Start Lot Timer</button>
        <button class="btn-dark" onclick="enableSuddenDeath()">⚡ Sudden Death</button>
      </div>

      <div class="btn-row">
        <button class="btn-dark" onclick="nextHostLot()">Next Lot ➔</button>
        <button class="btn-red" onclick="endShow()">End Show</button>
      </div>
    </div>
  </div>

  <!-- Minimized Live Bar -->
  <div class="mini-bar" id="miniBar">
    <div>
      <div style="font-size:10px;color:#ef4444;font-weight:800;">● LIVE HOSTING</div>
      <div style="font-size:12px;font-weight:700;" id="miniTitle">Lot #1 • 00:20</div>
    </div>
    <button class="btn-yellow" style="flex:none;padding:7px 12px;font-size:11px;" onclick="restoreConsole()">Expand Console</button>
  </div>
</div>

<script>
  let lots = [
    { id: 1, title: 'Travis Scott x Jordan 1', price: 4500, status: 'READY' },
    { id: 2, title: 'Vintage Seiko Watch', price: 3200, status: 'DRAFT' }
  ];
  let currentIdx = 0, timeLeft = 20, suddenDeath = false, interval = null, showLive = true;

  function renderLots() {
    document.getElementById('lotCount').innerText = lots.length;
    document.getElementById('lotList').innerHTML = lots.map((l, i) => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #25252e;">
        <div>
          <div style="font-size:13px;font-weight:700;">${l.title}</div>
          <div style="font-size:11px;color:#9ca3af;">₹${l.price.toLocaleString()}</div>
        </div>
        ${l.status === 'DRAFT'
          ? `<button class="btn-dark" style="flex:none;padding:5px 10px;font-size:11px;" onclick="publishDraft(${i})">Publish Draft</button>`
          : `<span class="badge" style="background:#065f46;color:#34d399;">READY</span>`}
      </div>
    `).join('');
    updateHostUI();
  }

  function addListing(status) {
    const title = document.getElementById('lotTitle').value.trim();
    const price = Number(document.getElementById('lotPrice').value);
    if (!title || !price) return alert('Enter title and starting price');
    lots.push({ id: lots.length + 1, title, price, status });
    document.getElementById('lotTitle').value = '';
    document.getElementById('lotPrice').value = '';
    renderLots();
  }

  function publishDraft(idx) {
    lots[idx].status = 'READY';
    renderLots();
  }

  function scheduleShow() {
    const name = document.getElementById('showName').value.trim() || 'Live Drop Show';
    document.getElementById('showStatus').innerText = `✅ Scheduled: "${name}"`;
    setTimeout(() => switchView('host'), 600);
  }

  function switchView(v) {
    document.getElementById('view-hub').style.display = v === 'hub' ? 'block' : 'none';
    document.getElementById('view-host').style.display = v === 'host' ? 'block' : 'none';
    document.getElementById('t-hub').classList.toggle('active', v === 'hub');
    document.getElementById('t-host').classList.toggle('active', v === 'host');
    document.getElementById('miniBar').classList.remove('show');
  }

  function updateHostUI() {
    const activeLot = lots[currentIdx] || lots[0];
    document.getElementById('activeLotMeta').innerText = `ACTIVE LOT #${currentIdx + 1} OF ${lots.length}`;
    document.getElementById('activeLotTitle').innerText = activeLot.title;
    document.getElementById('activeLotPrice').innerText = `₹${activeLot.price.toLocaleString()}`;
    document.getElementById('timerDisplay').innerText = `00:${timeLeft < 10 ? '0' + timeLeft : timeLeft}`;
    document.getElementById('miniTitle').innerText = `${activeLot.title} • 00:${timeLeft < 10 ? '0' + timeLeft : timeLeft}`;
  }

  function startLotTimer() {
    if (!showLive) return;
    clearInterval(interval);
    interval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateHostUI();
      } else {
        clearInterval(interval);
      }
    }, 1000);
  }

  function enableSuddenDeath() {
    suddenDeath = true;
    timeLeft = Math.min(timeLeft, 10);
    document.getElementById('sdTag').style.display = 'block';
    document.getElementById('timerDisplay').classList.add('sd');
    updateHostUI();
  }

  function nextHostLot() {
    clearInterval(interval);
    suddenDeath = false;
    document.getElementById('sdTag').style.display = 'none';
    document.getElementById('timerDisplay').classList.remove('sd');
    currentIdx = (currentIdx + 1) % lots.length;
    timeLeft = 20;
    updateHostUI();
  }

  function endShow() {
    clearInterval(interval);
    showLive = false;
    document.getElementById('showBadge').innerText = 'SHOW ENDED';

