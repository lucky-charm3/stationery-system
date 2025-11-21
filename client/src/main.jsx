import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
import './index.css';
import { Welcome, Login, Dashboard, Home, 
  Products, Sales, Users, Add, Edit, 
  Delete, View, NotFound, ProtectedRoute,Logout
} from './pages';


import App from './App.jsx'
import {RouterProvider,createBrowserRouter} from 'react-router-dom'

const queryClient=new QueryClient;

const router=createBrowserRouter([
  {
  element:<App/>,
  path:'/',
  children:[
    {
      element:<Welcome/>,
      index:true
    },
    {
      element:<Login/>,
      path:'login'
    },
    {
      element:<ProtectedRoute allowedRoles={['Admin','Boss','Worker']}><Dashboard/></ProtectedRoute>,
      path:'dashboard',
      children:[
      {
        element:<Home/>,
        index:true
      },
     {
       element:<Products/>,
       path:'products',
       children:[{
        element:<Add type='product'/>,
        path:'add'
       },
       {
      element:<View type='product'/>,
      path:':id/view'
       },
       {
        element:<Edit type='product'/>,
        path:':id/edit'
       },
       {
        element:<Delete type='product'/>,
        path:':id/delete'
       }
       ]
     },
     {
      element:<Sales/>,
      path:'sales',
      children:[{
        element:<Add type='sale'/>,
        path:'add'
       },
       {
      element:<View type='sale'/>,
      path:':id/view'
       },
       {
        element:<Edit type='sale'/>,
        path:':id/edit'
       },
       {
        element:<Delete type='sale'/>,
        path:':id/delete'
       }
       ]
     },
     {
    element:<Users/>,
    path:'users',
    children:[{
        element:<Add type='user'/>,
        path:'add'
       },
       {
      element:<View type='user'/>,
      path:':id/view'
       },
       {
        element:<Edit type='user'/>,
        path:':id/edit'
       },
       {
        element:<Delete type='user'/>,
        path:':id/delete'
       }
       ]
     }
      ]
    },
    {
      element:<Logout/>,
      path:'logout'
    },
    {
      element:<NotFound/>,
      path:'*'
    }
  ]
}])

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
  </QueryClientProvider>
  ,
)
