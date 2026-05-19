import Note from "../models/Note.js"

export async function getAllNotes(req,res){
    try{
        const notes= await Note.find().sort({createdAt:-1}); //newest first (desc order)
        res.status(200).json(notes)
    }catch(error){
        console.error("Error fetching notes:",error);
        res.status(500).json({message: "Error fetching notes"})
}
}
export async function getNoteById(req,res){
    try {
        // ✅ Validate ID
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid ID" });
        }
        const note = await Note.findById(req.params.id);
        if (!note){
            return res.status(404).json({message:'note not found'})
        }
        res.status(200).json(note)
    } catch (error) {
        console.error("error fetching note with this id",error);
        res.status(500).json({message:'error fetching note'})
        
    }
}
export async function createNote(req,res){
    try{
        const {title,content}= req.body;
        const note = await new Note({title,content});

        const savedNote = note.save();
        res.status(201).json(savedNote)   ; 

    }catch(error){
        res.status(500).json({message: "Error creating note"})
    }
}       

export async function updateNote(req,res){
    try{
        const {title,content}= req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true});
        if(!updatedNote){
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json(updatedNote);
        

    }catch(error){
        console.error("Error updating note:",error);
        res.status(500).json({message: "Internal server error"})
    }
}   

import mongoose from "mongoose";

export async function deleteNote(req, res) {
    try {
        const { id } = req.params;

        // ✅ Validate ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const deletedNote = await Note.findByIdAndDelete(id);

        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({ message: "Note deleted successfully" });

    } catch (error) {
        console.error("Error deleting note:", error);
        res.status(500).json({ message: "Internal server error" });
    }
} 
