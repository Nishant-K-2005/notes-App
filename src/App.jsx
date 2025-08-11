import { useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import {Home,Note} from './components';
import { NoteProvider } from './context';

function App() {
	const [note, setNote] = useState({});
	const navigate = useNavigate();
	const addNote = (noteTitle,noteText,noteId) => {
		const dateTime = new Date();
        const date = dateTime.toDateString();
        const time = dateTime.toLocaleTimeString();
		const newNote = {
			id:noteId,
			title:noteTitle,
			text_:noteText,
			date_:date,
			time_:time
		}
		setNote(newNote);
		let prevData = JSON.parse(localStorage.getItem('Note'));
		let newData = [];
		if(prevData && prevData.length>0){
			for(let i=0;i<prevData.length;i++){
				if(prevData[i].id!=noteId){
					newData.push(prevData[i]);
				}
			}
		}
		prevData = newData;
		let data = [newNote];
		if(newData) data = [...prevData,newNote];
		localStorage.setItem('Note',JSON.stringify(data));
		navigate('/', { replace: true });
	}
	const delNote = (id) => {
		const noteData = JSON.parse(localStorage.getItem('Note'));
		const temp = []
		for(let i=0;i<noteData.length;i++){
			if(noteData[i].id != id){
				temp.push(noteData[i]);
			}
		}
		localStorage.setItem('Note',JSON.stringify(temp));
		navigate('/',{replace:true});
	}
	return (
		<NoteProvider value={{note,addNote,delNote}}>
			<Routes>
				<Route path='/' element={<Home/>}/> 
				<Route path='/Note/:id' element={<Note/>}/> 
			</Routes>
		</NoteProvider>
	)
}

export default App
