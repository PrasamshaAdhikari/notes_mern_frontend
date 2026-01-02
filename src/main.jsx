import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import {BrowserRouter, Route, Routes} from "react-router"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import Login from './screens/login/index.jsx'
import Register from './screens/register/index.jsx'
import Home from './screens/home/index.jsx'
import { Toaster } from 'react-hot-toast'
import EditNote from './screens/notes/edit/index.jsx'

// Create a client
const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  // Provide the client to your App
    <QueryClientProvider client={queryClient}>


    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Register />}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/notes/:id' element={<EditNote />}/>
        <Route index element={<Home />}/>
        
      </Routes>
    </BrowserRouter>
    <ReactQueryDevtools />
    <Toaster/>
    {/* <App /> */}
  
    </QueryClientProvider>

)
