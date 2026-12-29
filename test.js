const { error } = require('console');
const express = require('express');
const http = require('http');

// const app = express();

app.get('/',(req,res) => res.send('hello from the express app'));

const server = app.listen(5000,() => {
    console.log('Server started ,runnig smoke test..');

    http.get('http://localhost:5000',(res) =>{
        console.log(`Status: ${res.statusCode}`);

        if(res.statusCode == 200){
            console.log('Smoke test passed');
            server.close();
            process.exit(0);
        }
        else{
            server.close();
            process.exit(1);
        }
    }).on('error',(err) => {
        console.error("request failed: ",err.message);
        server.close();
         process.exit(1);

    });
});