import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useNote } from '../context/NotesContext';

function NoteListItem({note,setNotes}) {
    const [noteID,setNoteID] = useState(0)
    const nav = useNavigate();
    const {delNote} = useNote();

    
    const updateNote = () =>{
        const notes =  JSON.parse(localStorage.getItem('Note'));
        notes.forEach((n)=>{
            // console.log(n)
            if(n.id==noteID){
                nav('/Note/${noteID}' ,{
                    state:{
                        NoteTitle:n.title,
                        NoteData:n.text_,
                        NoteId:noteID
                    }
                })
            }
        })
    }
    const del = () => {
        console.log('del')
        delNote(noteID);
        setNotes(JSON.parse(localStorage.getItem('Note')).reverse())
    }

    useEffect(() => {
        setNoteID(note.id);
    }, [])


    return (
        <div className='flex w-1/2 m-auto justify-center items-center mb-5 border-2 rounded-2xl'>
            <div onClick={updateNote} className='w-11/12 m-auto h-14 flex justify-between items-center hover:cursor-pointer hover:bg-amber-50'>
                <h3 className='pl-5 w-10/12  font-bold text-lg'>{note.title}</h3>
                <div className='w-2/12  mr-3'>
                    <div>{note.date_}</div>
                    <div>{note.time_}</div>
                </div>
            </div>

            <button 
                onClick={del} 
                className='w-1/12 border-l-2 h-14 hover:cursor-pointer rounded-r-2xl  bg-red-200 active:bg-red-300'>
                ❌
            </button>
        </div>
    )
}
export default NoteListItem
