import { useGetMe } from '@/api/auth'
import { Button } from '@/components/ui/button'
import {useQueryClient} from '@tanstack/react-query'
import React from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

const Header = () => {
    const {data} = useGetMe()
    const navigate= useNavigate()
    const queryClient = useQueryClient()
    const onLogOut = ()=>{
            localStorage.removeItem("token")
            toast.success("LogOut success")
            navigate("/login")
            queryClient.clear()
    }
    return (
    <header className='flex items-center justify-between p-4 bg-muted shadow'>
        <h3 className='text-xl font-medium'>
        Hello <b><i>{data.name}</i></b>, Welcome to home page</h3>
        <Button
        onClick = {onLogOut}
        variant={'destructive'}>LogOut</Button>
        </header>
    )
}

export default Header