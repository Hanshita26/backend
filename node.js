const http=require('http');
const PORT=3000;

const server=http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/plain"}); // status code and content type
    if(req.url==='/' && req.method==="GET" ){
        res.end("hello node ")
    }else if(req.url==='/about' && req.method=="GET"){
        res.end("this is about page");
    }else{
        res.statusCode=404;
        res.end("Not found");
    }
});


server.listen(PORT, ()=>{
    console.log(`Server running at http://localhost:${PORT}`);
})