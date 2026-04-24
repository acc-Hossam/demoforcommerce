const  express = require('express')
const app = express()
app.use(express.json())
// const cors = require('cors')
// app.use(cors())
const mysql=require('mysql2')
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'retail'
})
db.connect((err)=>{
    if(err) throw err
    console.log('Connected to MySQL database')
})


const port = 3000


app.post('/add',(req,res)=>{
    const {name ,price,description }=req.body;
    const sql = "INSERT INTO productstow (name,price,description) VALUE(?,?,?)"
    db.query(sql,[name ,price,description],(err,result)=>{
        if(err) throw err
        res.json({message:'Product added successfully', id:result.insertId})
        })
})
app.get('/all',(req,res)=>{
    const sql = "SELECT * FROM productstow"
    db.query(sql,(err,result)=>{
        if(err) throw err
        res.json(result)
    }) })   
app.get('/product/:id',(req,res)=>{
        const {id}=req.params
        const sql = "SELECT * FROM productstow WHERE id=?"
        db.query(sql,[id],(err,result) =>{
            if(err) throw err
            res.json(result)
        })
    })
app.put('/product/:id/',(req,res)=>{
    const {id}=req.params
    console.log(id);
    const {name,price,description}=req.body
    const sql = "UPDATE productstow SET name=?, price=?, description=? WHERE id=?"
    db.query(sql,[name,price,description,id],(err,result)=>{
        if(err) throw err
        res.json({message:'Product updated successfully'})
    })
})
app.delete('/product/:id',(req,res)=>{
    const {id}=req.params
    const sql = "DELETE FROM productstow WHERE id=?"
    db.query(sql,[id],(err,result)=>{
        if(err) throw err
        res.json({message:'Product deleted successfully'})
    })
})

app.listen(port, () => console.log(`Example app listening on port ${port}!`))


