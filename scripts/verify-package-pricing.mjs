import assert from 'node:assert/strict';
import { loadTypeScript } from './test-loader.mjs';
const { calculateEstimate, requestPricing, pricing } = loadTypeScript('src/lib/pricing.ts');
let count = 0;
for (const [level, rate] of Object.entries(pricing.engineerHourly)) {
  for (const [engagement, hours] of [['hourly',3],['halfDay',4],['fullDay',8]]) {
    for (const engineers of [1,2,5]) for (const days of [1,2,7]) {
      const input = { level, engagement, engineers, days, hours:3, additionalHours:2, mode:'onsite', weekend:false, travel:true };
      const estimate = calculateEstimate(input);
      assert.equal(estimate.base, rate * hours * engineers * days);
      assert.equal(estimate.additional, rate * 2 * engineers);
      assert.equal(estimate.labourSubtotal, rate * (hours * days + 2) * engineers);
      assert.equal(estimate.total, null);
      assert.equal(requestPricing({ level, duration:String(estimate.billableHours), engineers:String(engineers) }, 'en').labour, estimate.labourSubtotal);
      assert.equal(calculateEstimate({...input,travel:false}).total, estimate.labourSubtotal);
      assert.equal(calculateEstimate({...input,weekend:true,travel:false}).labourSubtotal, estimate.labourSubtotal);
      count++;
    }
  }
}
const example = { level:'L2', engagement:'fullDay', engineers:1, days:1, hours:1, additionalHours:0, mode:'onsite', weekend:false, travel:false };
assert.equal(calculateEstimate(example).base,472);
assert.equal(calculateEstimate({...example,engineers:2,days:2}).base,1888);
for (const bad of [NaN, Infinity, -1, 0, 1.5, 51]) assert.equal(calculateEstimate({...example,engineers:bad}).valid,false);
assert.equal(calculateEstimate({...example,additionalHours:17}).valid,false);
assert.equal(pricing.packageHoursApproved,false);
console.log(`PASS ${count} package/day/quantity/additional-hour combinations, booking parity, $472/$1888 examples, pending charges and input bounds. Package durations remain proposals.`);
