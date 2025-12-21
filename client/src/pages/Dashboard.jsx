import React, { useState,useEffect } from   'react'
import MetricCard from '../components/MetricCard';
import SeasonalGrowthCharts from '../components/SeasonalGrowthCharts';
import { FiUsers,FiUserCheck,FiClipboard,FiDollarSign } from 'react-icons/fi';
import { useLocation,useNavigate } from 'react-router-dom';
import LogOut from '../components/LogOut';

const Dashboard = () => {
  const {state} = useLocation();
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
   
  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) {
      navigate("/admin/login");
      return;
    }
    setAdmin(JSON.parse(admin));
  }, []);
  
  return (
    <div>
      <div>
          {admin ? (
            <h2 className="text-2xl font-bold">
              Welcome <span className="text-teal-400 tracking-accent">{admin.name}</span>
            </h2>
          ) : (
            <p>Loading...</p>
          )}
        </div>      {/* Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-6 mb-6 gap-6'>
            <MetricCard
            title="Total Students"
            value="100"
            trend={5}
            description="new this month"
            colorClass={{
                bg: "bg-teal-900",
                border: "border-teal-900",
                text: "text-teal-400",
            }}

            icon={<FiUsers className="w-6 h-6"/>}
            
            >

            </MetricCard>
            <MetricCard
            title="Monthly Revenue"
            value="Ksh30000"
            trend={12}
            description="vs last month"
            colorClass={{
                bg: "bg-teal-900",
                border: "border-teal-900",
                text: "text-teal-400",
            }}

            icon={<FiDollarSign className="w-6 h-6"/>}
            
            >

            </MetricCard>
            <MetricCard
            title="Total Teachers"
            value="12"
            trend={2}
            description=""
            colorClass={{
                bg: "bg-teal-900",
                border: "border-teal-900",
                text: "text-teal-400",
            }}

            icon={<FiUserCheck className="w-6 h-6"/>}
            
            >

            </MetricCard>
            <MetricCard
            title="Attendance"
            value="94%"
            trend={1}
            description="avg. today"
            colorClass={{
                bg: "bg-teal-900",
                border: "border-teal-900",
                text: "text-teal-400",
            }}

            icon={<FiClipboard className="w-6 h-6"/>}
            
            >

            </MetricCard>

        </div>
        <div className="grid grid-col-1 md:grid-cols-2 gap-6">
            <div className='bg-slate-800 border border-teal-900 p-6 rounded-md'>
                <SeasonalGrowthCharts/>
            </div>
            <div className="bg-slate-800 border border-teal-900 p-6 rounded-md overflow-x-auto">
  <table className="min-w-full divide-y divide-slate-700">
    <thead>
      <tr className="text-left text-slate-200">
        <th className="px-4 py-2">Student ID</th>
        <th className="px-4 py-2">Student Name</th>
        <th className="px-4 py-2">Parent Phone</th>
        <th className="px-4 py-2">Outstanding Balance</th>
        <th className="px-4 py-2">Actions</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-slate-700">
      <tr>
        <td className="px-4 py-2 text-slate-200">001</td>
        <td className="px-4 py-2 text-slate-200">John Doe</td>
        <td className="px-4 py-2 text-slate-200">+254712345678</td>
        <td className="px-4 py-2 text-[#fb7185] font-bold">$150 (Overdue)</td>
        <td className="px-4 py-2">
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded-md">
            Details
          </button>
        </td>
      </tr>

      <tr>
        <td className="px-4 py-2 text-slate-200">002</td>
        <td className="px-4 py-2 text-slate-200">Jane Smith</td>
        <td className="px-4 py-2 text-slate-200">+254798765432</td>
        <td className="px-4 py-2 text-[#fb7185] font-bold">$100</td>
        <td className="px-4 py-2">
          
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded-md">
            Details
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
 </div>
 {/* Main Grid Section */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
    {/* Recent Activities */}

    <div className="flex-1 bg-slate-800 border border-teal-900 p-6 rounded-md flex flex-col">

      <h2 className="text-xl font-bold text-teal-400 mb-4">Recent Activities</h2>

      <ul className="divide-y divide-slate-700 flex-1">

        <li className="py-3 text-slate-200 flex justify-between items-center">

          <span>

            <span className="font-semibold text-teal-500">John Doe</span> paid tuition for <span className="font-semibold text-teal-500">Form 3</span>

          </span>

          <span className="text-green-400 font-semibold bg-green-400/10 px-2 py-1 rounded text-xs">+5%</span>

        </li>

        <li className="py-3 text-slate-200 flex justify-between items-center">

          <span>

            <span className="font-semibold text-teal-500">Jane Smith</span> uploaded results for <span className="font-semibold text-teal-500">Math</span>

          </span>

          <span className="text-green-400 font-semibold bg-green-400/10 px-2 py-1 rounded text-xs">+8%</span>

        </li>

        <li className="py-3 text-slate-200 flex justify-between items-center">

          <span>

            <span className="font-semibold text-teal-500">Peter Mwangi</span> attended class <span className="font-semibold text-teal-500">Chemistry</span>

          </span>

          <span className="text-green-400 font-semibold bg-green-400/10 px-2 py-1 rounded text-xs">+3%</span>

        </li>

      </ul>

    </div>



    {/* Upload Results - Horizontal Scroll Table */}

    <div className="flex-[2] bg-slate-800 border border-teal-900 p-6 rounded-md overflow-hidden flex flex-col">

      <h2 className="text-xl font-bold text-teal-400 mb-4">Upload Results</h2>

      

      <div className="overflow-x-auto custom-scrollbar">

        <table className="min-w-full divide-y divide-slate-700">

          <thead>

            <tr className="text-left text-slate-400 text-sm">

              <th className="px-4 py-3 font-semibold">Student ID</th>

              <th className="px-4 py-3 font-semibold">Name</th>

              <th className="px-4 py-3 font-semibold">School</th>

              <th className="px-4 py-3 font-semibold">Grade</th>

              <th className="px-4 py-3 font-semibold">Diff</th>

              <th className="px-4 py-3 font-semibold text-teal-500">Math</th>

              <th className="px-4 py-3 font-semibold text-teal-500">Chem</th>

              <th className="px-4 py-3 font-semibold text-teal-500">Bio</th>

              <th className="px-4 py-3 font-semibold text-teal-500">Phy</th>

              <th className="px-4 py-3 font-semibold text-teal-500">Eng</th>

              <th className="px-4 py-3 font-semibold text-teal-500">Kisw</th>

            </tr>

          </thead>



          <tbody className="divide-y divide-slate-700 text-slate-200">

            <tr className="hover:bg-slate-700/30 transition-colors">

              <td className="px-4 py-3 text-xs">001</td>

              <td className="px-4 py-3 font-medium">John Doe</td>

              <td className="px-4 py-3 text-sm">St. Mary High</td>

              <td className="px-4 py-3 text-sm">A-</td>

              <td className="px-4 py-3 text-green-400 font-bold">+5%</td>

              <td className="px-4 py-3">A</td>

              <td className="px-4 py-3">B+</td>

              <td className="px-4 py-3">A-</td>

              <td className="px-4 py-3">B</td>

              <td className="px-4 py-3">A</td>

              <td className="px-4 py-3">B+</td>

            </tr>

            {/* Add more rows here */}

          </tbody>

        </table>

      </div>

    </div>


    
  </div>

    </div>
  )
}

export default Dashboard