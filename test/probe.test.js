import test from 'node:test';import assert from 'node:assert/strict';import {probe} from '../src/probe.js';
test('health is not chain authentication',async()=>{const p=await probe('http://localhost',async()=>new Response('{"status":"ok"}'));assert.equal(p.ok,true);assert.equal(p.chainAuthenticated,false)});
test('failed endpoint is unhealthy',async()=>{assert.equal((await probe('http://localhost',async()=>{throw Error('offline')})).ok,false)});
