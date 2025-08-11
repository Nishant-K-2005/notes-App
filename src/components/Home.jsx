import React, { useEffect, useState } from 'react'
import NoteListItem from './NoteListItem'
import { Link } from 'react-router-dom'

function Home() {
    const id = Date.now();
    const [notes,setNotes] = useState([])
    useEffect(() => {
        const Notes = JSON.parse(localStorage.getItem('Note'))
        if(Notes && Notes.length > 0){
            Notes.reverse();
            setNotes(Notes);
        }

    }, [])
    return (
        <div className=''>
            <h1 className='text-center text-5xl font-bold p-2 w-1/2 m-auto my-2 rounded-2xl'>Notes</h1>
            <Link to="/Note/${id}" state={{noteID:id}}
            className='border-3 rounded-2xl w-1/2 block h-14 my-5 m-auto hover:cursor-pointer text-lg font-bold hover:bg-amber-50 text-center pt-3'>
                Add Note +
            </Link>
            {notes.map((note)=>(
                <NoteListItem key={note.id} note={note} setNotes={setNotes}/>
            ))}
        </div>
    )
}

export default Home
