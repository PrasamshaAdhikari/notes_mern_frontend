import { useGetNotesById } from '@/api/notes'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Loader } from 'lucide-react'
import React from 'react'
import { useNavigate, useNavigation, useParams } from 'react-router'
import EditNoteForm from './edit-note-form'

const EditNote = () => {
    const {id} = useParams()
    const {isLoading, isError, data, error} = useGetNotesById(id)
    const navigate = useNavigate()

    if (isLoading){
        return (
            <div className='flex justify-center items-center h-screen'>
                <Loader className='size-5 animate-spin' />
            </div>
        )
    }


    

    return (
    <div className='container mx-auto py-12'>
        <Button
        onClick={()=> {
            navigate("/")
        }}>
            <ArrowLeft size={18} /> Back
        </Button>
        <div className='justify-center mt-5'>
            {
                isError? (
                    <div className='flex justify-center items-center h-screen'>
                {error?.response?.data?.message || error.message || "Note not found"}
            </div>
                ):
            <EditNoteForm defaultData={data} />
            }
        </div>
    </div>
    )
}

export default EditNote