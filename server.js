const express=require("express");
require('dotenv').config();
// import dotenv from 'dotenv'
// import express from "express"; 


const app=express(); // app acts like a server
const PORT=3000; // ;port we will be working on

// get request
app.get('/about',(req,res)=>{
    res.send("hello node and express");
});

app.get('/',(req,res)=>{
    // res.status();
    res.send("This is a home page!");
})

app.get('/login',(req,res)=>{
    res.send('<h1>this is a login page<h1/>');
})


app.listen(process.env.PORT,()=>console.log(`server running on http://localhost:${process.env.PORT}`));