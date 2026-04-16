import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { QueryClient,QueryClientProvider } from '@tanstack/react-query'
import {ReactQueryDevtools} from "@tanstack/react-query-devtools"
import { BrowserRouter } from 'react-router-dom'
const queryclient= new QueryClient({defaultOptions:{queries:{staleTime:6000,gcTime: 6000}}})
createRoot(document.getElementById('root')).render(
  
    <QueryClientProvider client={queryclient}>

       
       <App/>
    <ReactQueryDevtools/>
    </QueryClientProvider>
  
)
