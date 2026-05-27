
const fs = require('node:fs')

//file1
fs.readFile('file1.txt','utf8',(err, data1)=>{
    if(err){
        console.error('Error reading file1: ',err.message);
        return;
    }
    console.log('\nreading successed: file1: num of chars:',data1.length)
})

//file2
fs.readFile('file2.txt','utf8',(err, data2)=>{
    if(err){
        console.error('Error reading file2: ',err.message);
        return;
    }
    console.log('reading successed: file2: includes AAAAAAAAAAAAAAA?:',data2.includes('AAAAAAAAAAAAAAA'));
})

//file3
fs.readFile('file3.txt','utf8',(err, data3)=>{
    if(err){
        console.error('Error reading file3: ',err.message);
        return;
    }
    console.log('reading successed: file3: the char in index 0 is:',data3.charAt(0));
})

//קובץ שלא קיים
fs.readFile('file4.txt','utf8',(err, data4)=>{
    if(err){
        console.error('\nError reading file4: ',err.message);
        return;
    }
    console.log('reading successed: file4: the char in index 0 is:',data4.charAt(0));
})