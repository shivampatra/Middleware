const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");
// app.use((req,res,next)=>{
//     console.log("I am 1st Middleware");
//     next();
//     console.log("I am after next");
// });

// app.use((req,res,next)=>{
//     console.log("I am 2nd Middleware");
//     // next();
//     res.send("middleware finished");
// })


// app.use((req,res,next)=>{
//     let {query} = req.query;
//     console.log(query); //Ex: http://localhost:8080/random?query=abcd
//     next();
// });

//special root - only this root accessed by middleware
// app.use(("/abcd"),(req,res,next)=>{
//     res.send("middleware finished");
// });

// app.use((req,res,next)=>{
//     // req.responseTime = Date.now();
//     req.responseTime =new Date(Date.now()).toString();
//     // console.log(req.method,req.path,req.responseTime,req.hostname);
//     console.log(req.responseTime);
//     // res.send(req.responseTime);
//     next();
// });


//API Token as Query String
// app.use("/api",(req,res,next)=>{
//     let {token} = req.query;
//     if(token === "getaccess"){
//         next();
//     }
//     res.send("ACCESS DENIED!")
// });
// app.get("/api",(req,res)=>{
//     res.send("data");
// });
const checkToken = (req,res,next) =>{
    let {token} = req.query;
    if(token === "giveaccess"){
        next();
    }
    // res.send("ACCESS DENIED!");
    // throw new Error("ACCESS DENIED");
    throw new ExpressError(401,"ACCESS DENIED");

}
app.get("/api",checkToken,(req,res)=>{
    res.send("DATA");
});

app.get("/",(req,res)=>{
    res.send("Hi , I am root")
});

// app.use(()=>{
//     console.log("hey I am in last middleware");
// })

//404
// app.use((req,res)=>{
//     // res.send("404 - Page not found ");
//     res.status(404).send("Page not found");
// });


// ERROR Handling
app.get("/err",(req,res)=>{
    abcd=abcd;                          
});
             
app.get("/admin",(req,res)=>{
    throw new ExpressError(403,"Access to admin is Forbidden");
});



// app.use((err,req,res,next)=>{
//     console.log("---------ERROR----------");
//     // next();                                    // /err - page not found  , because next() call non handling error
//     // next(err);
//     res.send(err);
// });
                                              
app.use((err,req,res,next)=>{
    // let {status,message} = err;
    let {status = 500,message = "Some Error Occurred" } = err;  //set default status and default message
    res.status(status).send(message);    
});

app.listen(8080,()=>{
    console.log("App is listening on port 8080");
})