const express = require('express');
const app = express();
const ai_routes= require('././routes/ai_routes.js');


app.use('/ai',ai_routes)
module.exports=app;