// Run from the repository root with node --test tests/position-size.test.cjs
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const html = readFileSync(join(__dirname,'../tools/position-size.html'),'utf8');
const source = html.split('<script>')[1].split('const form=')[0];
const calculate = require('node:vm').runInNewContext(source + '\ncalculate');
const example = {budget:40,entry:64100,stop:63400,target:66200,fee:0.05,slip:100,step:0.001,lev:3};
test('BTCUSDT example accounts for slippage and both fees',()=>{
  const r = calculate(example);
  assert.equal(r.q,0.046);
  assert.equal(r.fill,63300);
  assert.equal(r.loss.toFixed(2),'39.73');
  assert.equal(r.pnl.toFixed(2),'93.60');
});
test('fixed quantity leaves P&L unchanged across leverage settings',()=>{
  const a=calculate(example), b=calculate({...example,lev:10});
  assert.equal(a.pnl,b.pnl);
  assert.equal(a.loss,b.loss);
  assert.ok(a.margin>b.margin);
});
test('short stop slips above its trigger',()=>{
  const r=calculate({...example,stop:65000,target:61000});
  assert.equal(r.fill,65100);
  assert.equal(r.side,'SHORT');
  assert.equal(r.loss.toFixed(2),'39.39');
});
test('rejects an impossible order, fee or budget',()=>{
  for(const values of [{budget:0.01},{target:63000},{fee:-1},{step:0},{stop:64100}])
    assert.throws(()=>calculate({...example,...values}));
});
