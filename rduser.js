var exp = require('express') 
var db = require('./db_connection')
const bodyParser= require('body-parser');
const pool = require('./db_connection');
var app = exp()
app.use(bodyParser.json())
app.get('/',  (req, res) => {
    res.send('<h1>Hello World!! this is Home page</h1>')
})
//all records from table
app.get('/allemp',async (req,res)=>{
    try{
        var result=await pool.query('select * from emp_details')
        res.json({ Employees: result.rows});
    }catch(err){
        console.error(err.message);
        res.status(500).send('{status:401}');
    }
})

//add records in table 
app.post('/addemp', async (req, res) => {
    try {
        const {ename, eaddr, emob, email, edob, egender, eadhar, epan, epost, admin_id}=req.body
     await pool.query('insert into emp_details (ename, eaddr, emob, email, edob, egender, eadhar, epan, epost, admin_id) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
            [ename, eaddr, emob, email, edob, egender, eadhar, epan, epost, admin_id])

    res.send({status: "200",message: "Insert Success "})


    }catch (err){
        console.error(err.message);
        res.status(500).send('{status:401}');
    }
})

app.listen(3000, '127.0.0.1', () => {
    console.log('Server 127.0.0.1:3000 is running')
})

