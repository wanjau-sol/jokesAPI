import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
app.use(express.urlencoded({ extended: true}));

app.post("/",async (req,res)=> {
    const string  = req.body.string;
    try{
        const result = await axios.get(`https://v2.jokeapi.dev/joke/Any?contains=${string}`);
        const response = result.data;
        console.log(response);
    }catch (error) {
        console.error(`Error ${error}`);
    }
});

app.listen(port, ()=> {
    console.log(`Server listenign at port ${port}`);
});