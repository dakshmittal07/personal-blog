const express = require('express');
const app = express();
const user=require('./models/user.json')

app.set('view engine', 'ejs');
app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
  res.render('index')  
})
app.get("/login",(req,res)=>{
    res.render('login')
})

app.post("/login",(req,res)=>{
    let {username,password} =req.body;
    if(username===user[0].username && password===user[0].password){
        res.redirect('admin')
        return
    }
    else{   
        console.log("NOT OK")
    }
    })

app.get('/admin', (req, res) => {
    res.render('admin');
});
app.get("/new",(req,res)=>{
    res.send('addnew')
})

app.get("/edit/:id",(req,res)=>{
      
})
app.post("/edit/:id",(req,res)=>{

})
app.listen(3000,()=>{
    console.log("Server is running at port 3000"); 
})