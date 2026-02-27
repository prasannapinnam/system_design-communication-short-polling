const express = require ('express');
const app = express();

let data = 'initial data';

//displays index.html on home path
app.get('/',(req,res)=>{
    res.sendFile(__dirname + '/index.html');
})

//sending some data when getData API is called
app.get('/getData',(req,res)=>{
    res.send({data});
})

//updating the current database ---- usually we use post/put to update data
app.get('/updateData',(req,res)=>{
    data = 'updated data'
    res.send({data});
})

const port = process.env.port || 5011;
app.listen(port, () => {
    console.log(`server is running on port ${port}`)
})