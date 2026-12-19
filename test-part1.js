const assert = require('assert');
const listings = [{ title: 'Jordan 1', price: 4500, status: 'DRAFT' }];
assert.strictEqual(listings[0].status, 'DRAFT');
listings[0].status = 'PUBLISHED';
const show = { name: 'Friday Drop', lots: listings.filter(l => l.status === 'PUBLISHED') };
assert.strictEqual(show.lots.length, 1);
console.log('✅ Part 1 Tests Passed');
