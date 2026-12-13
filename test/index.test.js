import test from 'node:test'; import assert from 'node:assert/strict';
import {wifiQr,vcardQr,telQr,smsQr,mailQr,geoQr} from '../src/index.js';
test('wifi payload',()=>assert.equal(wifiQr({ssid:'Home',password:'secret'}),'WIFI:T:WPA;S:Home;P:secret;;'));
test('wifi escaping and hidden',()=>assert.equal(wifiQr({ssid:'a;b',password:'p:1',hidden:true}),'WIFI:T:WPA;S:a\\;b;P:p\\:1;H:true;;'));
test('open wifi has no password field',()=>assert.equal(wifiQr({ssid:'Cafe',security:'nopass'}),'WIFI:T:nopass;S:Cafe;;'));
test('vcard payload',()=>{const v=vcardQr({name:'王小明',phone:'0912345678',email:'a@example.com'});assert.ok(v.startsWith('BEGIN:VCARD'));assert.ok(v.includes('FN:王小明'));assert.ok(v.endsWith('END:VCARD'));});
test('tel sms mail geo',()=>{assert.equal(telQr('0912-345-678'),'tel:0912345678');assert.equal(smsQr('0912345678','hi'),'SMSTO:0912345678:hi');assert.equal(mailQr('a@example.com'),'mailto:a@example.com');assert.equal(geoQr(24.03,120.43),'geo:24.03,120.43');});
