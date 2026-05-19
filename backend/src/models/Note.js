import mongoose from "mongoose";
//create schema
//create model based off that schema

const noteSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    content:{  
        type:String,
        required:true,
     },
    },
    {timestamps:true} //createdate and updatedat
    );

    const Note = mongoose.model("Note", noteSchema);
    export default Note;