import React,{useEffect, useState} from 'react'
import { supabase } from './config/supabaseClient';
import List from './components/List';


const App =() =>{
  const [records,setrecord] = useState([])


  useEffect(()=>{
    const fetchRecord = async()=>{
      try{
      const { data:response, error } = await supabase
        .from("employee")
        .select("*, company!company_id(*)")
        if(error){
          console.log("Error in fetch:",error.message);
          return;
        }
        console.log("Data Fetch:",response);
        setrecord(response)
      }catch(err){
        console.error("Error message:",err.message)
      }
    
    }
    fetchRecord()
  },[])

  return(
    <div className='min-h-screen bg-slate-100 px-4 py-10'>
      <div className='mx-auto max-w-2xl'>
        <h1 className='mb-6 text-3xl font-bold tracking-tight text-slate-900'>Employee</h1>

        <List table={records} />
      </div>
    </div>
  )
}

export default App;