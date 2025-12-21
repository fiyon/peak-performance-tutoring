import React, { useState, useEffect } from "react";
import { FiUpload } from "react-icons/fi";

const FinanceBillingSettings = () => {
  // Current editable values
  const [homeRate, setHomeRate] = useState(1000);
  const [groupRate, setGroupRate] = useState(1000);
  const [notifyRateChange, setNotifyRateChange] = useState(true);
  const [currency, setCurrency] = useState("Ksh");
  const [adminName, setAdminName] = useState("John Doe");
  const [paymentDue, setPaymentDue] = useState("2025-11-01");
  const [lateFee, setLateFee] = useState(200);
  const [logoFile, setLogoFile] = useState(null);

  // Saved values (for reset)
  const [savedValues, setSavedValues] = useState({
    homeRate: 1000,
    groupRate: 1000,
    currency: "Ksh",
    adminName: "John Doe",
    paymentDue: "2025-11-01",
    lateFee: 200,
  });

  // Track previous values for highlighting changes
  const prevValues = savedValues;

  // Save Changes Handler
  const handleSave = () => {
    setSavedValues({
      homeRate,
      groupRate,
      currency,
      adminName,
      paymentDue,
      lateFee,
    });
    alert("Changes saved!");
  };

  // Reset Handler
  const handleReset = () => {
    setHomeRate(savedValues.homeRate);
    setGroupRate(savedValues.groupRate);
    setCurrency(savedValues.currency);
    setAdminName(savedValues.adminName);
    setPaymentDue(savedValues.paymentDue);
    setLateFee(savedValues.lateFee);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <h2 className="text-2xl font-bold text-teal-400">Finance & Billing Settings</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Rates & Notifications */}
        <div className="space-y-6">
          {/* Tuition Rates */}
          <div className="bg-slate-900 p-6 rounded-lg border border-slate-800 space-y-4">
            <h3 className="text-xl font-semibold text-white">Tuition Rates</h3>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col">
                <label className="text-white font-medium mb-1">Home Tuition Rate (per hour)</label>
                <input
                  type="number"
                  value={homeRate}
                  onChange={(e) => setHomeRate(e.target.value)}
                  className="p-2 rounded-lg border border-slate-600 bg-slate-800 text-white"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-white font-medium mb-1">Group Tuition Rate (per week)</label>
                <input
                  type="number"
                  value={groupRate}
                  onChange={(e) => setGroupRate(e.target.value)}
                  className="p-2 rounded-lg border border-slate-600 bg-slate-800 text-white"
                />
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-slate-900 p-6 rounded-lg border border-slate-800 space-y-4">
            <h3 className="text-xl font-semibold text-white">Notifications</h3>
            <label className="flex items-center gap-2 text-white">
              <input
                type="checkbox"
                checked={notifyRateChange}
                onChange={() => setNotifyRateChange(!notifyRateChange)}
                className="accent-teal-400"
              />
              Notify parents when tuition rates change
            </label>

            {/* Live Notification Preview */}
            {notifyRateChange && (
              <div className="mt-4 p-4 bg-slate-800 rounded border border-slate-700">
                <h4 className="text-teal-400 font-semibold mb-2">Preview Notification</h4>
                <p className="text-white">
                  Dear Parent, <br />
                  Please note that the tuition rates for our holiday programs have been updated:
                </p>
                <ul className="text-white list-disc list-inside mt-2">
                  <li
                    className={homeRate !== prevValues.homeRate ? "bg-teal-700/30 p-1 rounded" : ""}
                  >
                    Home Tuition: {currency} {homeRate} per hour
                  </li>
                  <li
                    className={groupRate !== prevValues.groupRate ? "bg-teal-700/30 p-1 rounded" : ""}
                  >
                    Group Tuition: {currency} {groupRate} per week
                  </li>
                </ul>
                <p className="text-white mt-2">
                  Payment is due by{" "}
                  <span className={paymentDue !== prevValues.paymentDue ? "bg-teal-700/30 p-1 rounded" : ""}>
                    {paymentDue}
                  </span>
                  . Late fee of{" "}
                  <span className={lateFee !== prevValues.lateFee ? "bg-teal-700/30 p-1 rounded" : ""}>
                    {currency} {lateFee}
                  </span>{" "}
                  applies after the due date. <br />
                  Thank you for your continued support. <br /> —{" "}
                  <span className={adminName !== prevValues.adminName ? "bg-teal-700/30 p-1 rounded" : ""}>
                    {adminName}
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Currency, Admin Info, Payment Deadlines */}
        <div className="space-y-6">
          {/* Currency & Invoice Settings */}
          <div className="bg-slate-900 p-6 rounded-lg border border-slate-800 space-y-4">
            <h3 className="text-xl font-semibold text-white">Currency & Invoice Settings</h3>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col">
                <label className="text-white font-medium mb-1">Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="p-2 rounded-lg border border-slate-600 bg-slate-800 text-white"
                >
                  <option value="Ksh">Ksh</option>
                  <option value="USD">USD</option>
                </select>
              </div>
              <div className="flex flex-col">
                <label className="text-white font-medium mb-1">Admin Name</label>
                <input
                  type="text"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="p-2 rounded-lg border border-slate-600 bg-slate-800 text-white"
                />
              </div>
            </div>
          </div>

          {/* Payment Deadlines / Late Fees */}
          <div className="bg-slate-900 p-6 rounded-lg border border-slate-800 space-y-4">
            <h3 className="text-xl font-semibold text-white">Payment Deadlines / Late Fees</h3>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col">
                <label className="text-white font-medium mb-1">Default Payment Due</label>
                <input
                  type="date"
                  value={paymentDue}
                  onChange={(e) => setPaymentDue(e.target.value)}
                  className="p-2 rounded-lg border border-slate-600 bg-slate-800 text-white"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-white font-medium mb-1">Late Fee</label>
                <input
                  type="number"
                  value={lateFee}
                  onChange={(e) => setLateFee(e.target.value)}
                  className="p-2 rounded-lg border border-slate-600 bg-slate-800 text-white"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Save & Reset Buttons */}
      <div className="sticky bottom-0 mt-4 bg-slate-900 border-t border-slate-700 p-4 flex justify-end gap-4">
        <button
          onClick={handleReset}
          className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg transition"
        >
          Reset to Previous Values
        </button>
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default FinanceBillingSettings;
