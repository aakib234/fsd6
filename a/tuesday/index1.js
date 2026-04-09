const express = require('exprress');
const app = express();
const PORT = 3000;

const path = require('path')
app.use('/static',express.static(path.join(__dirname,'static files')))

app.listen(PORT,(error)=>{
    if(!error)
        console.log("server is successfully rnning"+ PORT);
    else
        console.log("error occured", error);

});