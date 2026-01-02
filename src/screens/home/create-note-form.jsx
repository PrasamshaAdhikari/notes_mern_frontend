import React, { useState } from 'react'
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { useCreateNote } from '@/api/notes'
import {useQueryClient} from '@tanstack/react-query'

const CreateNoteForm = () => {
    const createNote= useCreateNote()
    const queryClient = useQueryClient()

    const [formValues, setFormValues] = useState({
        title: "",
        content: "",
    })
    return (
        <form 
        onSubmit= {async (e) => {
    e.preventDefault()

    try {
    await createNote.mutateAsync(formValues)

    setFormValues({
        title: "",
        content: "",
    })
    queryClient.invalidateQueries({
        queryKey: ["notes"]
    })

    } catch (error) {
        console.error("Create note failed:", error)
    }} 
}> 
            <Card className={"max-w-2xl"}>
    <CardContent>
        <div className="flex flex-col gap-6">
            <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                id="title"
                type="text"
                placeholder="My Note..."
                value={formValues.title}
                onChange={(e) =>
                    setFormValues((prev) => ({
                    ...prev,
                    title: e.target.value,
                    }))
                }
                required
                />
            </div>
        <div className="grid w-full gap-3">
    <Label htmlFor="content">Your message</Label>
    <Textarea placeholder="Type your message here." 
    id="content" 
    value={formValues.content}
                onChange={(e) =>
                    setFormValues((prev) => ({
                    ...prev,
                    content: e.target.value,
                    }))
                }/>
    </div>
            </div>

            </CardContent>
    <CardFooter>
        <Button className={"ml-auto max-w-32"}>
            Save
        </Button>
    </CardFooter>
</Card>
        </form>

    )
}

export default CreateNoteForm