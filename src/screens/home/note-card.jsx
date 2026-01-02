import React from 'react'
import {
Card,
CardAction,
CardContent,
CardDescription,
CardFooter,
CardHeader,
CardTitle,
} from "@/components/ui/card"
import DeleteNoteButton from './delete-note'
import { Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router'

const NoteCard = ({ title, content, date, id}) => {
    const navigate = useNavigate()
    return (
    <Card className={"gap-0"}>
    <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle>
            {title}
        </CardTitle>
            <Button 
        size={'icon-sm'}
        variant= {"ghost"}
        onClick = {()=>
            navigate(`/notes/${id}`)
        }
        className={"text-muted-foreground"}>
            <Pencil />
        </Button>
            <DeleteNoteButton id = {id}/>

    </CardHeader>
    <CardContent>
    <p className='text-muted-foreground'>
        {content}
    </p>
    </CardContent>
    <CardFooter>
        <span className='text-muted-foreground ml-auto text-xs'>
            {date}
        </span>
    </CardFooter>
</Card>
    )
}

export default NoteCard