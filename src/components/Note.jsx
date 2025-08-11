import React, { useEffect, useState } from 'react'
import {useParams, useLocation} from 'react-router-dom'
import { useNote } from '../context/NotesContext'

function Note({}) {
    const {id} = useParams()
    const loc = useLocation();
    const noteID = loc.state?.noteID;
    const {NoteTitle, NoteData, NoteId} = loc.state || {};
    const {addNote} = useNote();
    const [title,setTitle] = useState("Untitled");
    const [noteData,setNoteData] = useState("your Note...");
    
    useEffect(() => {
        if(NoteTitle) setTitle(NoteTitle)
        if(NoteData) setNoteData(NoteData)
    }, [])
    
    
    function saveNote(){
        const noteTitle = document.getElementById('noteTitle').value;
        const Note = document.getElementById('textArea').value;
        console.log(noteTitle);
        console.log(Note)
        let Title = title
        let data = noteData
        if(noteTitle) Title = noteTitle;
        if(Note) data = Note;
        if(NoteId) addNote(Title,Note,NoteId);
        else addNote(Title,Note,noteID);
    }
    

    return (
        <div>
            <input type='text'  id='noteTitle'
            className='border-2 ml-2 mt-2 pl-2 rounded-lg w-3/5 text-2xl py-2 font-bold' 
            value={title}
            onChange={()=>setTitle(document.getElementById('noteTitle').value)}
            placeholder='Untitled'/>
            <textarea name="" id="textArea" 
            value={noteData}
            onChange={()=>setNoteData(document.getElementById('textArea').value)}
            className='border-2 block w-3/5 max-h-[450px] min-h-[450px] ml-2 mt-2 p-2 rounded-lg font-semibold text-lg' 
            placeholder='Text...'></textarea>
            <input type="submit" onClick={saveNote} name="" id="" value={"Save"} className='border-2 rounded mt-2 px-5 py-2 hover:cursor-pointer active:bg-green-200 ml-2'/>
        </div>
    )
}

export default Note
