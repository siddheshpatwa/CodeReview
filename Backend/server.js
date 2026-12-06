const app = require('./src/app.js');
const port = 3000;
require('dotenv').config();
 app.listen(port, () => {
      console.log('Server is running on port 3000');
    }
);

app.get('/',(req,res)=>{
    res.send('Hello World!');
    }
 )


 // AIzaSyBpm1iT24L9MABo5ADvn2IUDa9sCUvFMOo 
 // api key  of ai 