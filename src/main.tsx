import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import TableData from './mycomponents/TableData.tsx'
import UserDetails from './mycomponents/UserDetails.tsx'

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/table", element: <TableData/> },
  {path : "/userdetails", element: <UserDetails/>}
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
   

  </StrictMode>,
)
