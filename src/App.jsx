
import { useLoaderData } from 'react-router'
import './App.css'
import CoffeeCard from './component/CoffeeCard';
import { useState } from 'react';

function App() {

  
  const initialCoffees = useLoaderData()
  const [coffees, setCoffees] = useState(initialCoffees)
 

  return (
    <>
     
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-20'>
        {
          coffees.map(coffee=><CoffeeCard coffees={coffees} setCoffees={setCoffees} coffee={coffee}></CoffeeCard>)
        }
      </div>
      
    </>
  )
}

export default App
