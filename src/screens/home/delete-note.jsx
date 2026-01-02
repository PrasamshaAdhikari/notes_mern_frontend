import { useDeleteNote } from '@/api/notes'
import { Button } from '@/components/ui/button'
import { Ghost, Trash } from 'lucide-react'
import React from 'react'
import {useQueryClient} from '@tanstack/react-query'


const DeleteNoteButton = ({id}) => {
    const deleteNote = useDeleteNote()
    const queryClient = useQueryClient()
    const onDelete = async () =>{
        const shouldDelete =  confirm("Do you want to delete this note?")
        if(!shouldDelete) return
        try{
            await deleteNote.mutateAsync(id)
            queryClient.invalidateQueries({
        queryKey: ["notes"]
    })

        }catch(error){

        }
    }
    return (
        <Button 
        size={'icon-sm'}
        onClick = {onDelete}
        variant= {"ghost"} className = {"text-destructive"}>
            <Trash />
        </Button>
    )
}

export default DeleteNoteButton