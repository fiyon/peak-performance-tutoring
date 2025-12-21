import React from 'react'

const AdminHeader = () => {
  return (
    <div className=' h-16 bg-[#0f172a]/60 border-b border-slate-800 backdrop-blur-md sticky top-0 z-50 px-6 flex items-center justify-between text-slate-400'>
        <input type="text" placeholder='Search' className='w-96 p-2 border border-slate-800 rounded-md bg-slate-800/80' />
        <div className='flex items-center gap-2'>
            <button className='bg-slate-800/80 hover:bg-slate-800/60 transition-colors duration-200 p-2 rounded-md'>Add</button>
            <button className='bg-slate-800/80 hover:bg-slate-800/60 transition-colors duration-200 p-2 rounded-md'>Logout</button>
        </div>
        <button className='bg-slate-800/80 hover:bg-slate-800/60 transition-colors duration-200 p-2 rounded-md'>Notifications</button>
    </div>
  )
}

export default AdminHeader