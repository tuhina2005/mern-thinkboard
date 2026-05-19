import express from "express"
import notesRoutes from "./routes/notesRoutes.js";
import {connectDB} from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors"

dotenv.config();
const app = express();
const port = process.env.PORT || 5001;


//middleware
app.use(express.json()); //allow access to req.body

app.use(rateLimiter);
app.use(cors({
    origin:"http://localhost:5173"
}));
//app.use((req,res,next)=>{
//  console.log(`req method is ${req.method} and req url is ${req.url}`);
 //   next();
//}); 


app.use("/api/notes",notesRoutes);


connectDB().then(()=>{
    app.listen(5001,()  => {
        console.log("Server is running on port:",port);
    });
});
