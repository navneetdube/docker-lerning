import express from 'express';
const app = express();
const port = 4000;

app.get('/:id',async(req,res)=>{
     const response = await fetch('https://api.github.com/users/navNd', {
      headers: {
        'User-Agent': 'node.js' 
      }
    });
    const data = await response.json();
 
    res.status(200).json({
      message: 'Health check',
      data: data
    });

})

app.listen(port, ()=>{
    console.log(`server running on ${port}`)
})