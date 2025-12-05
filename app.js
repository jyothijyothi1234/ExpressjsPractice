//import express library
const express=require("express")

//initialize the express library
const app=express();

//define the port number
const PORT=5000;

// middleware we should use the json parse
app.use(express.json())


//some data
let users=[
    {
    id:1,name:"jyothi",email:"jyothi@gmail.com",dept:"cse"
},
{
    id:2,name:"jyothirlatha",email:"jyothirlatha@gmail.com",dept:"ece"
},
{
    id:3,name:"jyothika",email:"jyothika@gmail.com",dept:"mba"
}
,{
    id:4,name:"jyo",email:"jyo@gmail.com",dept:"mech"
}

]


// get to fetch all the users
app.get("/api/users",(req,res)=>{

            //HERE THIS LINE  also WE CAN USE 

    res.status(200).json({message:"sucessfully completed",data:users})

})

//one more api for posting the data
app.post("/api/users",(req,res)=>{

        // here this method  we will use below also work 
    // const newUsers={id:users.length+1,...req.body}
    // const newUsers={id:users.length+1,name}

    const {name,email,dept}=req.body 

    if(!name||!email||!dept)
        console.log("name,body,email is missing in the request body")

    // THIS METHOD ALSO WE CAN USE 

        // const newUsers={id:Date.now(),name,email,dept}

    const newUsers={id:users.length+1,name,email,dept}

    users.push(newUsers)

            //HERE THIS LINE  also WE CAN USE 

    res.status(201).json({message:"successfully added",data:newUsers})
})



//GET DATA BY USING ID 

app.get("/api/users/:id",(req,res)=>{

    const dataUsers=users.find((item)=>item.id===parseInt(req.params.id))

    if(!dataUsers) return res.status(404).send("user is not found")

        res.json(dataUsers)
})



// delete functionality to remove the user by the id
app.delete("/api/users/:id",(req,res)=>{

    const id=parseInt(req.params.id)

    const index=users.findIndex( item =>item.id===id)

    if(index === -1){

        console.log(`user is not found for delete:${id}`)

                //HERE THIS LINE  also WE CAN USE 

        // return res.status(404).json({message:"user is not found"})
        return res.status(404).send("user is not found")

    }


    const deletedUser=users.splice(index,1)
    console.log(`user deleted data :${deletedUser[0]}`)

            //HERE THIS LINE  also WE CAN USE 

    // res.status(200).json({message:"user data deleted",data:deletedUser[0]})
    res.json(deletedUser[0])
})



app.put("/api/users/:id",(req,res)=>{

    
    const id=parseInt(req.params.id)// ETRACTING THE ID FROM THE REQUEST PARAMS

  const index= users.findIndex((item)=>item.id===id)//FINDING THE INDEX OF THE USER IN THE LIST

  if(index===-1){

    console.log("user is not found for put")
    return res.status(404).send("user is not found")


  }

  users[index]={id,...req.body}
  console.log("user updated",users[index]);
  return res.json(users[index]) // RESPONDING WITH THE UPDATED DATA 

})



// app.put("/api/users/:id",(req,res)=>{

    
//     const id=parseInt(req.params.id)// ETRACTING THE ID FROM THE REQUEST PARAMS

//   const index= users.findIndex((item)=>item.id===id)//FINDING THE INDEX OF THE USER IN THE LIST

//   if(index===-1){

//     console.log("user is not found for put")

            //HERE THIS LINE  also WE CAN USE 

    // return res.status(404).json({message:"user is not found"})
//         return res.status(404).send("user is not found")


//   }



//   const {name,email,dept}=req.body

//   if(!req.body){
//     console.log("name,email,dept is missing in the request body")

            //HERE THIS LINE  ALSO  WE CAN USE 

// return res.status(400).json({message:"name is required"})
//     return res.status(404).send("user is not found")


//   }

////HERE WE CAN USE THIS LIKE ...req.body IN THE PLACE name
//   users[index]={id,name,email,dept}
//   console.log("user updated",users[index]);
          //HERE THIS LINE  also WE CAN USE 

//   res.status(200).json({message:"user is updated sucessfully",data: users[index]})
//   return res.json(users[index]) // RESPONDING WITH THE UPDATED DATA 

// })


      /* HERE THIS I HAVE DONE BY THIS ALL LIKE ARRAY IT IS SHOWING ONE ONE LETTER HERE  
      IF I DO LIKE PUT METHOD HERE IN PATCH  */

// app.patch("/api/users/:id",(req,res)=>{


//     const id=parseInt(req.params.id)
//     const index=users.findIndex((item)=>item.id===id)

//     if(index===-1){

//         console.log("user is not found for patch")
//         res.status(404).json({message:"user is not found"})
//     }

//     const {name}=req.body;


    // if(!name){
    //     console.log("name is missing in the request body")
    // return res.status(400).json({message:"name is required"})
    //   }



    // // Only update the fields provided in req.body
    // const updatedData={

//         ... users[index], // existing user
//         ...name // update only the fields sent
        
//     }



//     users[index]=updatedData
//     console.log("user updated",users[index]);
// res.status(200).json({message:"user is updated sucessfully",data: users[index]})


// })



app.patch("/api/users/:id",(req,res)=>{

    const userData=users.find((item)=>item.id===parseInt(req.params.id))

    if(!userData){

        return res.status(404).send("user is not found")
    }

    // HERE INSTEAD OF USING THE SPREAD OPERATOR WE CAN USE Object.assign here to keep that req. 
    Object.assign(userData,req.body)// merge the new data into existing data
    res.json(userData)
 
})


app.listen(PORT,()=>{

    console.log(`server is running localhost:${PORT}`)
})


