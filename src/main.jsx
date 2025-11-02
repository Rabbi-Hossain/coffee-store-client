import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router';
import MainLayout from './LayOut/MainLayout.jsx';
import AddCoffee from './component/AddCoffee.jsx';
import Edit from './component/Edit.jsx';
import Update from './component/Update.jsx';
import AuthProvider from './Context/AuthProvider.jsx';
import SignUp from './component/SignUp.jsx';
import Users from './component/Users.jsx';
import Login from './component/Login.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: App,
        loader: () => fetch('http://localhost:3000/coffees')
      },
      {
        path: 'addCoffee',
        Component: AddCoffee
      },
      {
        path: 'edit/:id',
        Component: Edit,
        loader: ({ params }) => fetch(`http://localhost:3000/coffees/${params.id}`)
      },
      {
        path: '/update/:id',
        Component: Update,
        loader: ({ params }) => fetch(`http://localhost:3000/coffees/${params.id}`)
      },
      {
        path:'signUp',
        Component:SignUp,
      },
      {
        path:'users',
        loader:()=>fetch('http://localhost:3000/users'),
        Component:Users
      },
      {
        path:'login',
        Component:Login
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />,
    </AuthProvider>
  </StrictMode>,
)
