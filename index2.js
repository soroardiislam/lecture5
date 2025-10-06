
const fs = require('fs');
const { buffer } = require('stream/consumers');
const { log } = require('console');
 const userRequestHandaler =  ((req, res)=>{
  console.log(req.url, req.method, )
 if(req.url==='/'){
   res.setHeader('Content-Type', 'text/html')
  res.write('<html>');
  res.write('<head><title>Complite Coding </head></title>');
res.write('<h1>welcome to the from')

      res.write('<form action="/submit-details" method="POST">')
      res.write("<input type='text' name='username' placeholder='enter your name'> ")
      res.write("<br> <input type='radio' id='mail' value='mail'  name='gender'/>")
       res.write('<label for="mail">mail</label>')
      res.write("<input type='radio' id='femail' value='femail'   name='gender'>")
        res.write('<label for="femail">Femail</label>')
        res.write("<br> <input type='submit' value='submit'>")
        
       res.write('</form>')
  res.write('</html>');
  return res.end()
 }
 else if(req.method=="POST" && req.url.toLowerCase() === '/submit-details'){
    
  const body = [];
  req.on('data', chunk =>{
    console.log(chunk);
    body.push(chunk);
  })

  req.on('end', ()=>{
    const fullBody = Buffer.concat(body).toString();
    console.log(fullBody);
    // New lines starts ---------..........++++++++++++*******////////////
    const params = new URLSearchParams(fullBody);

    // const bodyObject = {};
    // for (const [key, val] of params.entries()){
    //   bodyObject[key]= val;
    // }
    
   const bodyObject = Object.fromEntries(params);
    console.log(bodyObject);

      fs.writeFileSync('user.tex', JSON.stringify(bodyObject));
    

    // New lines End .................................++++++++++++-------*****//////////////
  })


  res.statusCode =302;
  res.setHeader('Location','/');
  return res.end();
 }
else if(req.url==="/home"){
  res.setHeader('Content-Type', 'text/html')
   res.write('<html>');
  res.write('<head><title>Complite Coding </head></title>');
  res.write('<body><h1>welcome to the page no 1</h1></body>');
  res.write('</html>');
  return res.end()
 }else if(req.url==="/product"){
  res.setHeader('Content-Type', 'text/html')
   res.write('<html>');
  res.write('<head><title>Complite Coding </head></title>');
  res.write('<body><h1>welcome to the page 2</h1></body>');
  res.write('</html>');
  return res.end()
 }else{
    res.setHeader('Content-Type', 'text/html')
  res.write('<html>');
  res.write('<head><title>Complite Coding </head></title>');
  res.write('<body><h1>Like comment share </h1></body>');
  res.write('</html>');
  return res.end()
 }

})

module.exports =  userRequestHandaler;





