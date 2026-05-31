const http=require('http')

const server=http.createServer((req,res)=>{
    // console.log(req);
    if(req.url==='/'){
        res.write('<html>')
        res.write('<ul>')
        res.write('<li><a href="http://localhost:3000/home">home</a></li>')
        res.write('<li><a href="http://localhost:3000/about">about</a></li>')
        res.write('<li><a href="http://localhost:3000/services">services</a></li>')
        res.write('<li><a href="http://localhost:3000/cart">cart</a></li>')
        res.write('</ul>')
        res.write('</html>')
        res.end()
    }
    else if(req.url==='/home'){
        res.write('<html>')
        res.write('<h1>Welcome to homne</h1>')
        res.write('</html>')
          res.end()
    }
    else if(req.url==='/about'){
         res.write('<html>')
        res.write('<h1>Welcome to about</h1>')
        res.write('</html>')
          res.end()
    }
    else if(req.url==='/services'){
         res.write('<html>')
        res.write('<h1>Welcome to services</h1>')
        res.write('</html>')
    }
    else if(req.url==='/cart'){
         res.write('<html>')
        res.write('<h1>Welcome to cart</h1>')
        res.write('</html>')
          res.end()
    }
    else{
         res.write('<html>')
        res.write('<h1>Wrong url</h1>')
        res.write('</html>')
          res.end()
    }

})
const PORT=3000
server.listen(PORT,()=>{
    console.log(`Server listening at port ${PORT}`);
})