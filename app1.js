const express=require("express")

const app=express();


const PORT=6000;

app.use(express.json())


let Users=[

    {id:1,name:"jyothikaa",email:"jyothikaa@gmail.com",dept:"it"},
    {id:2,name:"jyothi",email:"jyothi@gmail.com",dept:"non it"},
    {id:3,name:"jyothirlatha",email:"jyothirlatha@gmail.com",dept:"software"},
    {id:4,name:"latha",email:"latha@gmail.com",dept:"developer"},
    {id:5,name:"jyothipriya",email:"jyothipriya@gmail.com",dept:"cse"}
]


//fetching data
app.get('/users',(req,res)=>{


res.json(Users)

})


//fetching by id that particular data
app.get('/users/:id',(req,res)=>{


    const userData=Users.find((item)=>item.id===parseInt(req.params.id))
    if(!userData)  return res.status(404).send("data is not found");

    res.json(userData)
})


//Post method is adding extra data for existing data Total Id data it will change 
app.post('/users',(req,res)=>{

    // IF WE R USING Date.now()  IT IS A CURRENT ID WILL GIVE TO U 
    const data={id: Date.now(),...req.body}

    Users.push(data)
    if(!data)  return res.status(404).send("data not found")

    res.status(201).json(data)
})


// PATCH IT WILL DELETE THE ONE FIELD IN THAT DATA NOT ENTIRE  ID DATA
app.patch('/users/:id',(req,res)=>{


    const Data=Users.find((item)=>item.id===parseInt(req.params.id))


    if(!Data)  return res.status(404).send("data not found")

        
      // SIMPLE WE NEED U CAN USE THIS 
      Object.assign(Data,req.body)

      res.json(Data)


        /*  HERE THIS LINES OF METHOD WE CAN USE 

        // THIS LINE WE CAN USE AT UP
        const id =parseInt(req.params.id)

    const deter={

       ... Data,
       ...req.body
    }

      // IMPORTANT: Update the array also
      const index = Users.findIndex((item) => item.id === id);
      Users[index] = deter;
      res.json(deter)

      */
   
})



// PUT METHOD IS USED TO REPLACE ENTIER DATA IN THAT ID
app.put('/users/:id',(req,res)=>{


    //GETING THE INDEX
    const id=parseInt(req.params.id)

    const index=Users.findIndex((item)=>item.id===id)

    if(index===-1)  return res.status(404).send("data not found")

        //GETING THE DATA 

        const {name,email,dept}=req.body;

        if(!name||!email||!dept)  return res.status(400).send("name,email,dept this fields are required")

        Users[index]={id,name,email,dept}// replacing in that all data

        res.json(Users[index])

})


//DELET METHOD TO DELETE BASED ON ID
app.delete('/users/:id',(req,res)=>{

    const id=parseInt(req.params.id)

   Users=Users.filter((item)=>item.id!==id)

res.status(204).send()

})


app.listen(PORT,()=>{
    console.log(`server is running localhost:${PORT}`)
})