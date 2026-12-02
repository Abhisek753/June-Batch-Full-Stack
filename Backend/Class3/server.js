const http=require("http");

const server=http.createServer((req,res)=>{
   
    if(req.url==='/' && req.method==="GET"){
        res.end("Welcome to home page");
    }
    else if(req.url==='/about' && req.method==='GET'){
        res.end("This is about page");
    }
    else if(req.url==='/contact' && req.method==='GET'){
        res.end("This is contact page");
    }
    // else if(req.url==='/students' && req.method==='POST'){
    //     res.end("Creating a student");
    // }
     else if(req.url==='/students' && req.method==='POST'){
        // const data=req.body;

        let body="";
        req.on('data',(chunk)=>{
            body+= chunk.toString();
        })
        req.on('end',()=>{
            console.log("body",body);
            const student=JSON.parse(body);
             console.log(student);
              res.end("Creating a student");
        })
    }
      else if(req.url==='/students' && req.method==='PATCH'){
        res.end("Updating a student");
    }
      else if(req.url==='/students' && req.method==='DELETE'){
        res.end("Deleting a student");
    }
    else{
        res.statusCode=404;
        res.end("Route not found");
    }

  });

    server.listen(5000,()=>{
        console.log("server is running on port 5000")
    });