const {readFileSync, writeFileSync} = require('fs');

const first = readFileSync('./content/first.txt','utf-8');
const second = readFileSync('./content/second.txt','utf-8');

writeFileSync('./content/result-sync.txt', `Here is the result: ${first}, ${second}`, {flag: 'a'});

// const fs = require('fs');

// console.log(fs);

// fs.writeFileSync('./content/result-sync.txt', 'New Text', {flag: 'a'});