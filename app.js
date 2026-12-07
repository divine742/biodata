const express = require('express');
const app = express();
const conn = require('./conn.js');


app.use(express.static('public'));

app.set("view engine", "ejs");

const bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: false}));


app.get('/', (req,res)=>{
    res.render('index', {title: "Student Biodata"});
});

app.post('/addstudent', async (req,res)=>{
  const fullname = req.body.fn;
  const age = req.body.a;
  const birthdate = req.body.bd;
  const birthplace = req.body.bp;
  const gender = req.body.g;
  const weight = req.body.w;
  const height = req.body.h;
  const civilstatus = req.body.cs;
  const nationality = req.body.n;
  const religion = req.body.r;
  const address = req.body.add;
  const contact = req.body.cn;
  const email = req.body.ea;
  const fathername = req.body.fan;
  const fatheroccupation = req.body.fo;
  const mothername = req.body.mon;
  const motheroccupation = req.body.mo;
  const guardianname = req.body.gn;
  const guardiancontact = req.body.gc;
  const elemschool = req.body.es;
  const highschool = req.body.hs;
  const courseyear = req.body.cy;

  const { data, error } = await conn.from('students').insert([{
    fullname, age, gender,
    birthdate: birthdate || null,
    birthplace, civilstatus, nationality, religion, address, contact, email,
    fathername, mothername, guardianname, guardiancontact,
    elemschool, highschool, courseyear,
    fatheroccupation, motheroccupation, weight, height
  }]);
  
  if (error) { console.log(error); 
    return res.send("Error: " + error.message); }
    
    res.send(`<script>alert("1 student Biodata Added Successfully!"); 
        window.location.href='data_list'; 
        </script>`);
    });



app.get('/data_list', async (req,res)=>{
  const { data: mydata, error } = await conn.from('students').select('*').order('id', {ascending: false});

  if(error) throw error;
  res.render('data_list',{
     title: "List Page",
     action: "list",
     sampledata: mydata 
    });
});

app.get('/delete/:myid', async (req,res)=>{
  const del_id = req.params.myid;
  const { error } = await conn.from('students').delete().eq('id', del_id);

  if(error) throw error;
  res.send(`<script>alert("1 data deleted"); 
    window.location.href="/data_list";
    </script>`);
    
});

app.get('/update/:myid', async (req,res)=>{
  const id = req.params.myid;
  const { data: result, error } = await conn.from('students').select('*').eq('id', id);
  
  if(error) throw error;
  res.render('update',{ 
    title: "Update Page", 
    action: "updateList", 
    sampledata: result
 });
});

app.post('/updateList/:myid', async (req,res)=>{
  const id = req.params.myid;
  const fullname = req.body.fn;
  const age = req.body.a;
  const birthdate = req.body.bd;
  const birthplace = req.body.bp;
  const gender = req.body.g;
  const weight = req.body.w;
  const height = req.body.h;
  const civilstatus = req.body.cs;
  const nationality = req.body.n;
  const religion = req.body.r;
  const address = req.body.add;
  const contact = req.body.cn;
  const email = req.body.ea;
  const fathername = req.body.fan;
  const fatheroccupation = req.body.fo;
  const mothername = req.body.mon;
  const motheroccupation = req.body.mo;
  const guardianname = req.body.gn;
  const guardiancontact = req.body.gc;
  const elemschool = req.body.es;
  const highschool = req.body.hs;
  const courseyear = req.body.cy;

  const { error } = await conn.from('students').update({
    fullname, age, gender, birthdate: birthdate || null,
    birthplace, civilstatus, nationality, religion, address, contact, email,
    fathername, mothername, guardianname, guardiancontact,
    elemschool, highschool, courseyear,
    fatheroccupation, motheroccupation, weight, height}).eq('id', id);

  if(error) throw error;
  res.send(`<script>alert("1 data updated"); 
    window.location.href="/data_list";
    </script>`);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{ console.log("Running in port " + PORT) });

module.exports = app;
