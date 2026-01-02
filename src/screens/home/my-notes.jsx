import { useGetNotes } from '@/api/notes'
import React from 'react'
import NoteCard from './note-card'

const MyNotes = () => {
    const { data } = useGetNotes()
    return (
    <div className='grid grid-cols-4 gap-4'>
        {data?.map((note) => (
    <NoteCard
    key={note._id || note.id}
    title={note.title}
    content={note.content}
    date = {new Date(note.createdAt).toLocaleString()}
    id = {note._id}
    />
))}
    </div>
    )    
}

export default MyNotes