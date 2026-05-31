const http=require('http')
const fs=require("fs")
const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.write('<html>')
        res.write('<h1>welcome to calculator</h1>')
        res.write('<a href="http://localhost:3000/calculator">Go to calc</a>')
        res.write('</html>')
        res.end()
    }
    if(req.url==='/calculator'){
        res.write('<html>')
        res.write('<h1>welcome to calculator</h1>')
        res.write('<form action="/calculate" method="POST">')
        res.write('<br><label>enter number 1</label>')
        res.write('<br><input name="number1"></input>')
        res.write('<br><label>enter number 2</label>')
        res.write('<br><input name="number2"></input>')
        res.write('<br><input type="submit" value="Submit">');
        res.write('</form>')
        res.write('</html>')
        res.end()
    }
    if(req.url.toLocaleLowerCase()==='/calculate' && req.method=='POST'){

                const body=[];
                req.on('data',(chunk)=>{
                    //console.log(chunk)
                    body.push(chunk)
                })
                req.on("end",()=>{
                    const fullBody=Buffer.concat(body).toString()
                    const params=new URLSearchParams(fullBody)
                    console.log(fullBody)
                    console.log(typeof(params))
                    const bodyObject={}
                    
                    for(const [key,value] of params.entries()){
                        bodyObject[key]=value;
                    }
                    console.log(bodyObject)
                    let num1=Number(bodyObject["number1"]);
                    let num2=Number(bodyObject["number2"]);
                    let result=num1+num2
                    console.log(`The result is ${result}`)
                    fs.writeFileSync('user.txt',String(result))
                    res.statusCode=302
                    res.write(`
                        <html>
                        <h1>The result is ${result}</h1>
                        </html>
                        `)
                    return res.end()
                })
               
    }
})

server.listen(3000,()=>{
    console.log("server running at port 3000")
})