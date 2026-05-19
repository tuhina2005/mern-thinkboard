import express from "express"
import notesRoutes from "./routes/notesRoutes.js";
import {connectDB} from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors"
import path from "path"

dotenv.config();
const app = express();
const port = process.env.PORT || 5001;
const __dirname= path.resolve()


//middleware
app.use(express.json()); //allow access to req.body

app.use(rateLimiter);

if (process.env.NODE_ENV !=="production"){
    app.use(cors({
        origin:"http://localhost:5173"
        }));
}


//app.use((req,res,next)=>{
//  console.log(`req method is ${req.method} and req url is ${req.url}`);
 //   next();
//}); 


app.use("/api/notes",notesRoutes);

if (process.env.NODE_ENV==="production"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")))
    
    app.get("*",(req,res)=>{
        res.sendFile(path.join(__dirname,"../frontend","dist","index.html"))
    })
}


connectDB().then(()=>{
    app.listen(5001,()  => {
        console.log("Server is running on port:",port);
    });
});
