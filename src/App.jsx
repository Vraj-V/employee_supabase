import React,{useEffect, useState} from 'react'
import { supabase } from './config/supabaseClient';
import List from './components/List';
import Form from './components/Form';


const App =() =>{
  const [records,setrecord] = useState([])


  const [editing,setEditing] = useState(null)
  const [formKey,setFormKey] = useState(0)

  const fetchRecord = async()=>{
    try{
      const { data:response, error } = await supabase
        .from("employee")
        .select("*, company!company_id(*)")
        .order("created_at")
      if(error){
        console.log("Error in fetch:",error.message);
        return;
      }
      setrecord(response)
    }catch(err){
      console.error("Error message:",err.message)
    }
  }

  useEffect(()=>{
    fetchRecord()
  },[])

  // a new key gives the form fresh, empty fields
  const resetForm = ()=>{
    setEditing(null)
    setFormKey((k)=>k+1)
  }

  const handleSaved = async()=>{
    await fetchRecord()
    resetForm()
  }

  return(
    <div className='min-h-screen bg-slate-100 px-4 py-10'>
      <div className='mx-auto max-w-2xl'>
        <h1 className='mb-6 text-3xl font-bold tracking-tight text-slate-900'>Employee</h1>

        <Form
          key={editing?.id ?? `new-${formKey}`}
          employee={editing}
          onSaved={handleSaved}
          onCancel={resetForm}
        />

        <List table={records} onEdit={setEditing} />
      </div>
    </div>
  )
}

export default App;