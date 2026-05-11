import Navbar from "../components/Navbar"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

function Dashboard() {

  const demandData = [
    { day: "Mon", demand: 20 },
    { day: "Tue", demand: 35 },
    { day: "Wed", demand: 28 },
    { day: "Thu", demand: 40 },
    { day: "Fri", demand: 55 },
    { day: "Sat", demand: 70 },
    { day: "Sun", demand: 65 },
  ]

  return (

    <div className="min-h-screen bg-red-50">

      <Navbar />

      <div className="p-10">

        {/* Header */}
        <div className="mb-10">

          <h1 className="text-5xl font-black text-red-700">
            Admin Dashboard
          </h1>

          <p className="text-gray-600 mt-2">
            AI-powered blood bank monitoring system
          </p>

        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-10">

          <div className="bg-white shadow-xl rounded-3xl p-6">

            <h2 className="text-4xl font-black text-red-700">
              542
            </h2>

            <p className="text-gray-600 mt-2">
              Total Donors
            </p>

          </div>

          <div className="bg-white shadow-xl rounded-3xl p-6">

            <h2 className="text-4xl font-black text-green-600">
              128
            </h2>

            <p className="text-gray-600 mt-2">
              Blood Units Available
            </p>

          </div>

          <div className="bg-white shadow-xl rounded-3xl p-6">

            <h2 className="text-4xl font-black text-orange-500">
              34
            </h2>

            <p className="text-gray-600 mt-2">
              Emergency Requests
            </p>

          </div>

          <div className="bg-white shadow-xl rounded-3xl p-6">

            <h2 className="text-4xl font-black text-blue-600">
              16
            </h2>

            <p className="text-gray-600 mt-2">
              Active Hospitals
            </p>

          </div>

        </div>

        {/* AI Prediction */}
        <div className="bg-gradient-to-r from-red-700 to-red-500 text-white p-8 rounded-3xl shadow-2xl mb-10">

          <h2 className="text-3xl font-black mb-4">
            AI Blood Demand Prediction
          </h2>

          <p className="text-lg opacity-90">
            AI predicts increased demand for O+ and A+ blood groups
            within the next 7 days based on emergency requests.
          </p>

        </div>

        {/* Chart */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-3xl font-black">
              Weekly Blood Demand Analytics
            </h2>

            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold">
              AI ANALYSIS
            </span>

          </div>

          <div className="h-[350px]">

            <ResponsiveContainer width="100%" height="100%">

              <LineChart data={demandData}>

                <XAxis dataKey="day" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="demand"
                  stroke="#b3000f"
                  strokeWidth={4}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* Recent Requests */}
        <div className="bg-white rounded-3xl shadow-xl p-8">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-3xl font-black">
              Recent Emergency Requests
            </h2>

            <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full font-bold text-sm">
              LIVE
            </span>

          </div>

          <div className="space-y-4">

            <div className="flex justify-between items-center bg-red-50 p-5 rounded-2xl">

              <div>

                <h3 className="font-black text-lg">
                  Apollo Hospital
                </h3>

                <p className="text-gray-600">
                  O+ Blood Required • 4 Units
                </p>

              </div>

              <span className="bg-red-700 text-white px-4 py-2 rounded-full text-sm font-bold">
                CRITICAL
              </span>

            </div>

            <div className="flex justify-between items-center bg-red-50 p-5 rounded-2xl">

              <div>

                <h3 className="font-black text-lg">
                  City Medical Center
                </h3>

                <p className="text-gray-600">
                  A+ Blood Required • 2 Units
                </p>

              </div>

              <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                HIGH
              </span>

            </div>

            <div className="flex justify-between items-center bg-red-50 p-5 rounded-2xl">

              <div>

                <h3 className="font-black text-lg">
                  Global Care Hospital
                </h3>

                <p className="text-gray-600">
                  B+ Blood Required • 3 Units
                </p>

              </div>

              <span className="bg-yellow-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                MEDIUM
              </span>

            </div>

          </div>

        </div>

      </div>

    </div>

  )
}

export default Dashboard