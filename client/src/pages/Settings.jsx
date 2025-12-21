import React, { useState } from "react";
import { HiChevronDown } from "react-icons/hi";
import { useSpring, animated } from "@react-spring/web";
import UploadButton from "../components/UploadButton";
import SubjectsCurriculum from "../components/SubjectsCurriculum";
import AcademicCalendarEngine from "../components/AcademicCalendarEngine";
import FinanceBillingSettings from "../components/FinanceBillingSettings";
import UserPermissions from "../components/UserPermissions";
import "../App.css";
// Animated container for expand/collapse
const AnimatedSection = ({ isOpen, children }) => {
  const styles = useSpring({
    from: { height: 0, opacity: 0 },
    to: {
      height: isOpen ? "auto" : 0,
      opacity: isOpen ? 1 : 0
    },
    config: { tension: 250, friction: 30 }
  });

  return (
    <animated.div style={styles} className="overflow-hidden">
      {children}
    </animated.div>
  );
};

// Animated chevron
const Chevron = ({ isOpen }) => {
  const styles = useSpring({
    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
    config: { tension: 300, friction: 20 },
  });

  return <animated.div style={styles}><HiChevronDown /></animated.div>;
};

const Settings = () => {
  const [openBranding, setOpenBranding] = useState(false);
  const [openAcademics, setOpenAcademics] = useState(false);
  const [openSubjects, setOpenSubjects] = useState(false);
  const [openFinance, setOpenFinance] = useState(false);
  const [openUsers, setOpenUsers] = useState(false);

  return (
    <div>
      <h2 className="text-2xl font-bold text-teal-400 mb-4">Settings</h2>
      <div className="w-full grid grid-cols-1 gap-6">

        {/* Branding Section */}
        <div>
          <h3
            className="flex items-center gap-2 text-xl font-bold mb-4 cursor-pointer"
            onClick={() => setOpenBranding(!openBranding)}
          >
            Branding & System Identity <Chevron isOpen={openBranding} />
          </h3>

          <AnimatedSection isOpen={openBranding}>
            <div className="flex flex-col bg-slate-900 p-6 rounded-lg border border-slate-800 max-w-5xl mx-auto relative">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                {/* Tuition Centre Identity */}
                <div className="flex flex-col gap-4 p-4 rounded-lg items-center bg-slate-800 border border-slate-700">
                  <h4 className="text-white font-semibold text-lg">Tuition Centre</h4>
                  <div className="rounded-full h-28 w-28 bg-teal-400"></div>
                  <UploadButton />
                  <input type="text" placeholder="Institution Name" className="border border-slate-600 p-2 rounded-lg w-full" />
                  <input type="email" placeholder="Institution Email" className="border border-slate-600 p-2 rounded-lg w-full" />
                  <input type="text" placeholder="Phone Number" className="border border-slate-600 p-2 rounded-lg w-full" />
                </div>

                {/* Theme & Notifications */}
                <div className="flex flex-col gap-6 p-4 rounded-lg bg-slate-800 border border-slate-700">
                  <h4 className="text-white font-semibold text-lg">Display</h4>
                  <div className="space-y-2">
                    <span className="text-white font-semibold">Theme Mode:</span>
                    <label className="flex items-center space-x-2 text-white">
                      <input type="radio" name="theme" value="light" />
                      <span>Light</span>
                    </label>
                    <label className="flex items-center space-x-2 text-white">
                      <input type="radio" name="theme" value="dark" defaultChecked />
                      <span>Dark (default)</span>
                    </label>
                  </div>

                  <div className="space-y-2">
                    <span className="text-white font-semibold">Notifications:</span>
                    <label className="flex items-center space-x-2 text-white">
                      <input type="checkbox" defaultChecked />
                      <span>Absent 3+ days email</span>
                    </label>
                    <label className="flex items-center space-x-2 text-white">
                      <input type="checkbox" defaultChecked />
                      <span>Pending results 7+ days email</span>
                    </label>
                  </div>
                </div>

                {/* Admin Profile */}
                <div className="flex flex-col gap-4 p-4 rounded-lg bg-slate-800 border border-slate-700 items-center">
                  <h4 className="text-white font-semibold text-lg">Admin Profile</h4>
                  <div className="rounded-full h-28 w-28 bg-purple-500"></div>
                  <UploadButton />
                  <input type="text" placeholder="Admin Full Name" className="border border-slate-600 p-2 rounded-lg w-full" />
                  <input type="email" placeholder="Admin Email" className="border border-slate-600 p-2 rounded-lg w-full" />
                  <input type="text" placeholder="Admin Phone" className="border border-slate-600 p-2 rounded-lg w-full" />
                  <input type="text" placeholder="Admin Username" className="border border-slate-600 p-2 rounded-lg w-full" />
                  <input type="password" placeholder="New Password" className="border border-slate-600 p-2 rounded-lg w-full" />
                </div>

              </div>

              <div className="mt-6 flex justify-end">
                <button className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition">
                  Save Changes
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Academics Section */}
        <div>
          <h3
            className="flex items-center gap-2 text-xl font-bold mb-4 cursor-pointer"
            onClick={() => setOpenAcademics(!openAcademics)}
          >
            Academic Calendar Engine <Chevron isOpen={openAcademics} />
          </h3>
          <AnimatedSection isOpen={openAcademics}>
            <AcademicCalendarEngine />
          </AnimatedSection>
        </div>

        {/* Subjects Section */}
        <div>
          <h3
            className="flex items-center gap-2 text-xl font-bold mb-4 cursor-pointer"
            onClick={() => setOpenSubjects(!openSubjects)}
          >
            Subjects & Curriculum Setup <Chevron isOpen={openSubjects} />
          </h3>
          <AnimatedSection isOpen={openSubjects}>
            <SubjectsCurriculum />
          </AnimatedSection>
        </div>

        {/* Finance Section */}
        <div>
          <h3
            className="flex items-center gap-2 text-xl font-bold mb-4 cursor-pointer"
            onClick={() => setOpenFinance(!openFinance)}
          >
            Finance & Billing <Chevron isOpen={openFinance} />
          </h3>
          <AnimatedSection isOpen={openFinance}>
            <FinanceBillingSettings />
          </AnimatedSection>
        </div>

        {/* Users Section */}
        <div>
          <h3
            className="flex items-center gap-2 text-xl font-bold mb-4 cursor-pointer"
            onClick={() => setOpenUsers(!openUsers)}
          >
            Admin Users & Permissions <Chevron isOpen={openUsers} />
          </h3>
          <AnimatedSection isOpen={openUsers}>
            <UserPermissions />
          </AnimatedSection>
        </div>

      </div>
    </div>
  );
};

export default Settings;
