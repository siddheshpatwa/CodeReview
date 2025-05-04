const express= require('express');   
const aiController=require('./../controller/ai.controller.js');
const router=express.Router();

 try {
    router.get('/get-response',aiController.getResponse);
 } catch (error) {
    console.error('Error in AI routes:', error);
    ({message:error});    
 }
 
 
 

module.exports=router;