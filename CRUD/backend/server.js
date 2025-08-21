const express=require("express");
const app=express();
const cors=require("cors");
const mysql =require("mysql");
const PORT=3036;
app.use(cors());





//  Started Server 

app.listen(3036,()=>{
    console.log(`App is listening at http://localhost:${PORT}/`);
})