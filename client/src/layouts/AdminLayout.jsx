// AdminLayout.jsx
import { useState,useContext  } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { Outlet } from 'react-router-dom'
import LogOut from '../components/LogOut'
import { AuthContext } from "../context/AuthContext";
 import { useNavigate } from "react-router-dom";
 import { toast } from "react-toastify";
import axios from "axios";
function AdminLayout() {
  const [showLogOutModal, setShowLogOutModal] = useState(false)
  const navigate = useNavigate();
  const {logoutAdmin} = useContext(AuthContext);
  const openLogOutModal = () => setShowLogOutModal(true)
  const closeLogOutModal = () => setShowLogOutModal(false)

  const handleLogOutConfirm = async(e) => {
    e.preventDefault();
    const toastId = toast.loading("Logging out...");

    try{
const response = await axios.post("http://localhost:3000/api/admin/auth/logout", {}, { withCredentials: true });
    if(response.status === 200){
        toast.update(toastId, {
            render: "User logged out successfully redirecting.....",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
    console.log('User logged out')
    logoutAdmin();
    setTimeout(()=>{
        navigate("/admin/auth/login");
        
        setShowLogOutModal(false)
    }, 1000)
    }
    }catch(error){
        toast.update(toastId, {
            render: response.data?.message?.error || "Something went wrong",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });
        console.log(error)
    }
    
   
   
    
  }

  return (
    <div className='h-screen w-full flex overflow-hidden bg-slate-950'>
      <AdminSidebar onLogOutClick={openLogOutModal} />

      <div className='flex flex-col flex-1 overflow-hidden'>
        <AdminHeader />
        <main className='flex-1 overflow-y-auto p-6 text-slate-200 bg-slate-900'>
          <Outlet context={{ showLogOutModal, closeLogOutModal, handleLogOutConfirm }} />
        </main>
      </div>

      {/* Modal is rendered at the layout level so it works anywhere */}
      <LogOut 
        show={showLogOutModal} 
        onCancel={closeLogOutModal} 
        onConfirm={handleLogOutConfirm} 
      />
    </div>
  )
}

export default AdminLayout
