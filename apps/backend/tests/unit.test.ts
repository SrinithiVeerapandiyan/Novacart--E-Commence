import test from 'node:test';import assert from 'node:assert/strict';import {totals,paise,rupees,canTransition} from '../src/domain.js';
test('integer money and percentage coupon',()=>{const t=totals([{price:10000,quantity:2,taxRate:18}],{type:'PERCENT',value:10},4900);assert.equal(t.subtotal,20000);assert.equal(t.discount,2000);assert.equal(t.tax,3240);assert.equal(t.total,26140)});
test('discount capped to merchandise',()=>assert.equal(totals([{price:100,quantity:1,taxRate:0}],{type:'FIXED',value:100}).total,0));
test('allocation preserves total coupon cents',()=>{const t=totals([{price:99,quantity:1,taxRate:0},{price:100,quantity:1,taxRate:0},{price:101,quantity:1,taxRate:0}],{type:'FIXED',value:.01});assert.equal(t.items.reduce((s,i)=>s+i.discount,0),1);assert.equal(t.total,299)});
test('coupon cap',()=>assert.equal(totals([{price:100000,quantity:1,taxRate:0}],{type:'PERCENT',value:50,cap:100}).discount,10000));
test('currency conversion',()=>{assert.equal(paise('2499.99'),249999);assert.equal(rupees(249999),'2499.99');assert.throws(()=>paise(-1));assert.throws(()=>paise('bad'))});
test('fulfilment transition rules',()=>{assert.equal(canTransition('CONFIRMED','PROCESSING'),true);assert.equal(canTransition('DELIVERED','CANCELLED'),false);assert.equal(canTransition('PENDING_PAYMENT','SHIPPED'),false)});
