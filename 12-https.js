const http=require('http');

//first parameter represents the incoming request like 
//eg a client requesting for our webpage  req consists more
//in request object
//second parameter is the response we are sending back


//for HOMEPAGE WE USE "/" for above page we use '/above'
const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.end('Welcome to out webpage')
        return;//return is a must as in js we cannot normally run 2 separate servers on the same IP 
        //address and port combination at the same time
        //Due to this we either stop the previous server using ctrl+c or use another port , such 
        //as 5001
    }
if(req.url==='/about'){
    res.end('Here is our short history')
    return
}
//default page// if we try to find a page which is not available this is shown 
res.end(`  
<h1>Oops!</h1>
<p>We can't seem to find the page you are looking for</p>
<a href="/">back home</a>
`)
  
})
server.listen(5000) // what port our server listens to 

