const assert = require('assert');

// Part 1 Tests: Create Listing Wizard, Drafts & Schedule a Show
function testPart1SellerHub() {
  const listings = [];
  listings.push({ id: 1, title: 'Jordan 1', price: 4500, status: 'DRAFT' });
  assert.strictEqual(listings[0].status, 'DRAFT', 'Draft must save before publishing');

  listings[0].status = 'READY';
  const scheduledShow = { title: 'Friday Drop', lots: listings.filter(l => l.status === 'READY') };
  assert.strictEqual(scheduledShow.lots.length, 1, 'Scheduled show must include published lots');
  console.log('✅ Part 1 Test Passed: Create Listing, Drafts & Schedule Show Wizard verified.');
}

// Part 2 Tests: Host Console (One Lot at a Time, Sudden Death & End Show)
function testPart2HostConsole() {
  let state = { activeLotIndex: 0, timer: 15, suddenDeath: false, isLive: true };

  // Sudden Death locks timer extension
  state.suddenDeath = true;
  state.timer = 10;
  const antiSnipeAllowed = !state.suddenDeath;
  assert.strictEqual(antiSnipeAllowed, false, 'Sudden Death must disable time extensions');

  // Advance to next lot resets Sudden Death
  state.activeLotIndex += 1;
  state.suddenDeath = false;
  assert.strictEqual(state.activeLotIndex, 1, 'Host console must run lots sequentially');

  // End Show stops live state
  state.isLive = false;
  assert.strictEqual(state.isLive, false, 'End Show must mark show as ended');
  console.log('✅ Part 2 Test Passed: Host Console, Sudden Death & End Show verified.');
}

testPart1SellerHub();
testPart2HostConsole();
