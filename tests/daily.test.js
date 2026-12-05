// node tests/daily.test.js — checks the seeded RNG block of index.html
const fs=require('fs'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/../index.html','utf8');
const code=src.split('/*DAILY-RNG-START*/')[1].split('/*DAILY-RNG-END*/')[0];
const m=new Function(code+';return {RND,withSeed,seedOf,dateKey,dailyGen,shuffle}')();
const gen=()=>({d:m.RND.digits(4,1,9),s:m.RND.shuffle([1,2,3,4,5,6]),i:m.RND.int(0,99),p:m.RND.pick(['a','b','c'])});
const g={id:'office',generate:gen};
const a=m.dailyGen(g,'2026-12-03'),b=m.dailyGen(g,'2026-12-03'),c=m.dailyGen(g,'2026-12-04');
assert.deepStrictEqual(a,b,'same date => same puzzle');
assert.notDeepStrictEqual(a,c,'different date => different puzzle');
assert.notDeepStrictEqual(m.dailyGen({id:'cake',generate:gen},'2026-12-03'),a,'different game differs');
const seen=new Set();for(let i=0;i<20;i++)seen.add(JSON.stringify(gen()));
assert(seen.size>1,'random mode still random after withSeed');
assert.strictEqual(m.dateKey(new Date('2026-12-03T23:59:59Z')),'2026-12-03');
console.log('daily tests ok');
