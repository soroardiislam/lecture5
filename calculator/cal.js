const {sumRequestHandaler} = require("./clre")
const requestHandaler =((req ,res )=>{
  console.log(req.url, req.method)

  if (req.url === '/'){
     res.setHeader('Content-Type', 'text/html')
     res.write(`<html>
  <head><title>Complite Coding </head></title>
  <body><h1>welcome to calculator</h1>
  <a href="./calculator">go to calculator</a>
  
  
  </body>
  </html>`);
  res.end();
  }
   else if (req.url.toLowerCase() === '/calculator'){
     res.setHeader('Content-Type', 'text/html')
       res.write(`<html>
  <head><title>Complite Coding </head></title>
  <body>
  <h1> Here is acalculator </h1>

         <form action="/calculator-result" method="post">
               <input type="text" placeholder="enter your first num" name="first">
            <input type="text" placeholder="enter your secound" name="secound">
            <input type="submit" value="submit">
            </form>

   </body>
  </html>`);
  res.end();
  }
   else if (req.url.toLowerCase() === '/calculator-result' && req.method === "POST"){
    return sumRequestHandaler(req, res);
  }
})
 

exports.requestHandaler =requestHandaler;