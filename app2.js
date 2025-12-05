const express=require("express");

const app=express();

const port=3000;


const users=[

    {id:1,name:"Admin user",role:"admin"},
    {id:2,name:"Regural user",role:"user"}
]


//UTILITY FUNCTIONS
const getUserRole=(req)=>{

    //extract the role from the request header
    return req.headers['role']

}

//Define the admin only route
app.get('/admin',(req,res)=>{


    //check the user's role
    const role=getUserRole(req);


    //allow access only if the role is admin

    if(role==="admin"){

        res.status(200).json({message:"Welcome to admin...You have full access"})
    }else{

        res.status(403).json({message:"access denied...only for admins"})
    }

})

// define the route 

app.get('/user',(req,res)=>{

    //check the user's role
    const role=getUserRole(req);


    //allow access only if the role is admin || user

    if(role==="user"||role==="admin"){

        res.status(200).json({message:`Welcome to ${role}...You have full access`})
    }else{

        res.status(403).json({message:"access denied..."})
    }

})



app.get('/public',(req,res)=>{

    res.status(200).json({message:"welcome to the public users"})
})


app.listen(port,()=>{

    console.log(`server running localhost:${port}`)
})


