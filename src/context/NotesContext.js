import { useContext,createContext } from "react";

export const NotesContext = createContext({
    note:{
        id:1,
        title:"Title",
        text_:"your Note",
        date_:"01-01-2000",
        time_:"00:00:00 AM",
    },
    addNote: (noteTitle,noteText,noteId) => {},
    delNote: (id) => {},

})

export const useNote = () => {
    return useContext(NotesContext)
}

export const NoteProvider = NotesContext.Provider