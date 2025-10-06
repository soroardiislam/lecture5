const sumRequestHandaler=( (req, res)=> {
  console.log(`this is result`, req.url)
  const body = [];
  req.on('data', chunk=> body.push(chunk))
  req.on('end', ()=>{
    const bodysrt = Buffer.concat(body).toString();
    const params = new URLSearchParams(bodysrt);
    const bodyObject = Object.fromEntries(params);
    const result = Number(bodyObject.first) + Number(bodyObject.secound );
    console.log(result);
      res.write(`<html>
  <head><title>Complite Coding </head></title>
  <body><h1>The result is : ${result}</h1>
  </body>
  </html>`);
  res.end();
  })
})

exports.sumRequestHandaler = sumRequestHandaler;