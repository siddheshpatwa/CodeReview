const express = require('express');
const app = express();
const ai_routes= require('././routes/ai_routes.js');
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use('/ai',ai_routes)
module.exports=app;