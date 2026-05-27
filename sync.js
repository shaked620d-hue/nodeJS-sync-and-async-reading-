
const startTime = Date.now();

const fs = require('node:fs')

const content1 = fs.readFileSync('file1.txt','utf8');
console.log('\nfile1: num of chars:',content1.length)
const content2 = fs.readFileSync('file2.txt','utf8');
console.log('file2: includes AAAAAAAAAAAAAAA?:',content2.includes('AAAAAAAAAAAAAAA'))
const content3 = fs.readFileSync('file3.txt','utf8');
console.log('file3: the char in index 0 is:',content3.charAt(0))

const endtTime = Date.now();
console.log( `RUN TIME: ${endtTime-startTime} ms\n`)
