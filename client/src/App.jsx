import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import AdminLayout from "./layouts/AdminLayout"
import Dashboard from "./pages/Dashboard"
import Students from "./pages/Students"
import Settings from "./pages/Settings"
import AdminLogin from "./pages/AdminauthLoginPage"
import AdminSignup from "./pages/AdminauthSignupPage"
import {ToastContainer} from "react-toastify"
import AuthContextProvider from "./context/AuthContext"
import PrivateRoute from "./components/PrivateRoute"
function App() {
  return (
    <Router>
      <AuthContextProvider>
      <Routes>
        <Route path="/admin/auth/login" element={<AdminLogin />} />
        <Route path="/admin/auth/signup" element={<AdminSignup />} />

        <Route path="/" element={<PrivateRoute />}>
        <Route path="/" element={<Navigate to="/admin" replace />} />

    <Route path="/admin" element={<AdminLayout />}>
      <Route index element={<Dashboard />} />

      <Route path="students" element={<Students />} />
      {/* <Route path="students/add" element={<AddStudent />} />

      <Route path="classes" element={<Classes />} />
      <Route path="subjects" element={<Subjects />} />

      <Route path="fees" element={<Fees />} />
      <Route path="payments" element={<Payments />} />

      //  */}
      <Route path="settings" element={<Settings />} />
    </Route>
    </Route>

      </Routes>
      <ToastContainer  autoClose={5000}  position="top-right" hideProgressBar={false} closeOnClick={false} pauseOnHover={false} limit={1}/>
      </AuthContextProvider>
    </Router>
  )
}

export default App
