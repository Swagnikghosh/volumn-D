const fs=require('fs')
const requestHandler=(req,res)=>{
    if (req.url === '/') {
        res.setHeader('Content-Type', 'text/html');

        res.write('<html>');
        res.write('<head><title>Complete Coding</title></head>');
        res.write('<body><h1>Enter Your Details:</h1>');

        res.write('<form action="/submit-details" method="POST">');

        res.write(
            '<input type="text" name="username" placeholder="Enter your name"><br>'
        );

        res.write('<label for="male">Male</label>');
        res.write(
            '<input type="radio" id="male" name="gender" value="male" />'
        );

        res.write('<label for="female">Female</label>');
        res.write(
            '<input type="radio" id="female" name="gender" value="female" />'
        );

        res.write('<br><input type="submit" value="Submit">');

        res.write('</form>');
        res.write('</body>');
        res.write('</html>');

        return res.end();
    }
    else if(req.url.toLocaleLowerCase()==="/submit-details" && req.method=="POST"){
        const body=[];
        req.on('data',(chunk)=>{
            //console.log(chunk)
            body.push(chunk)
        })
        req.on("end",()=>{
            const fullBody=Buffer.concat(body).toString()
            const params=new URLSearchParams(fullBody)
            console.log(fullBody)
            const bodyObject={}
            for(const [key,value] of params.entries()){
                bodyObject[key]=value;
            }
            console.log(bodyObject)
            fs.writeFile('user.txt',JSON.stringify(bodyObject),error=>{
                console.log("data written succesfully")
                res.statusCode=302
                res.setHeader('Location','/')
                return res.end()

            })
           
            
        })
        
        
    }
    else{
        res.write('<h1>hello</h1>')
    }

}

module.exports=requestHandler
