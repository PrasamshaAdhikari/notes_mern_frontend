import { useGetMe } from '@/api/auth'
import { Loader } from 'lucide-react'
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router'
import Header from './header.jsx'
import CreateNoteForm from './create-note-form.jsx'
import MyNotes from './my-notes.jsx'

const Home = () => {
  const { data, isLoading, isError } = useGetMe()
  const navigate = useNavigate()

  // redirect if user not logged in
  useEffect(() => {
    if (!isLoading && (isError || !data)) {
      navigate("/login")
    }
  }, [isLoading, isError, data, navigate])

  if (isLoading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Loader className='animate-spin size-9' />
      </div>
    )
  }

  // extra safety: if no data, show nothing
  if (!data) return null

  return (
    <div className='space-y-5'>
      <Header />
      <main className='px-6'>
        <CreateNoteForm />
        <MyNotes />
      </main>
    </div>
  )
}

export default Home
