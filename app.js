const http=require('http');
const fs=require('fs');
const server=http.createServer((req,res)=>{
    
    if(req.url==='/' && req.method==='GET'){

        //form

        res.setHeader('Content-Type','text/html');

        return res.end(
            `
            <form action="/submit" method="POST">
            <label>Name:</label>
            <input type="text" name="name">
            <button type="submit">Submit</button>
            </form>
            `
        );
    }

    if(req.url==='/submit' && req.method==='POST'){

        const body=[];

        req.on('data',(chunk)=>{
            body.push(chunk);
        });

        req.on('end',()=>{
            const parsedBody=Buffer.concat(body).toString();
            const name=parsedBody.split('=')[1];

            fs.writeFile('user.txt',name,(err)=>{
                if(err){
                    console.log(err);
                }
                res.statusCode=302;
                res.setHeader('Location','/');
                res.end();
            });
        });
        return ;
    }
    res.statusCode=404;
    res.end('page Not Found');

});

server.listen(3002,()=>{
    console.log("server is running");
})