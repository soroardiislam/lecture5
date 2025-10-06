const http = require('http');
const {requestHandaler }=require('./cal');
const server = http.createServer(requestHandaler);

const PORT = 3000;
server.listen(PORT, ()=>{
  console.log(`the server is runnig ${PORT}`)
});