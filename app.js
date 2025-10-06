const http = require('http');
 const requestHandaler = require('./index2')
const server = http.createServer(requestHandaler);


const PORT = 3000;
server.listen(PORT, ()=>{
  console.log(`Server running on address http://localhost:${PORT}`)
})