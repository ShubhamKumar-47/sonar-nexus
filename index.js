const express = require('express');
const app = express();

app.get('/',(req,res)=>{
    res.send('file from sonar nexus')
})

app.listen(3000,()=>{
    console.log("App is listen in 3000")
})