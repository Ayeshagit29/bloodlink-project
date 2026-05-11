import { useState } from "react"
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet"

import "leaflet/dist/leaflet.css"

function MapPage() {

  const [selectedBlood, setSelectedBlood] = useState("All")

  // Dummy donor data
  const donors = [
    {
      id: 1,
      name: "Ayesha",
      bloodGroup: "A+",
      location: "Chennai",
      phone: "9876543210",
      available: true,
      position: [13.0827, 80.2707],
    },

    {
      id: 2,
      name: "Fathima",
      bloodGroup: "O+",
      location: "Tanjore",
      phone: "9876501234",
      available: true,
      position: [10.7905, 79.1378],
    },

    {
      id: 3,
      name: "Afrin",
      bloodGroup: "B+",
      location: "Nagapattinam",
      phone: "9876540000",
      available: false,
      position: [10.7654, 79.8428],
    },

    {
      id: 4,
      name: "Farwin",
      bloodGroup: "AB+",
      location: "Madurai",
      phone: "9876112233",
      available: true,
      position: [9.9252, 78.1198],
    },
  ]

  // Filter logic
  const filteredDonors =
    selectedBlood === "All"
      ? donors
      : donors.filter(
          (donor) => donor.bloodGroup === selectedBlood
        )

  return (

    <div className="flex h-screen bg-red-50">

      {/* Sidebar */}
      <div className="w-[350px] bg-white shadow-xl p-6 overflow-y-auto">

        <h1 className="text-4xl font-bold text-red-700 mb-2">
          BloodLink AI
        </h1>

        <p className="text-gray-600 mb-8">
          Smart Blood Donor Locator
        </p>

        {/* Blood Group Filter */}
        <h2 className="text-xl font-bold mb-4">
          Filter Blood Group
        </h2>

        <div className="grid grid-cols-3 gap-3 mb-8">

          {[
            "All",
            "A+",
            "B+",
            "O+",
            "AB+",
          ].map((group) => (

            <button
              key={group}
              onClick={() => setSelectedBlood(group)}
              className={`py-3 rounded-xl font-bold transition-all
              
              ${
                selectedBlood === group
                  ? "bg-red-700 text-white"
                  : "bg-red-100 text-red-700"
              }
              `}
            >
              {group}
            </button>

          ))}

        </div>

        {/* Donor List */}
        <h2 className="text-2xl font-bold mb-4">
          Nearby Donors
        </h2>

        <div className="space-y-4">

          {filteredDonors.map((donor) => (

            <div
              key={donor.id}
              className="bg-red-50 border border-red-100 p-4 rounded-2xl shadow-sm"
            >

              <div className="flex justify-between items-center mb-2">

                <h3 className="text-xl font-bold text-red-700">
                  {donor.name}
                </h3>

                <span className="bg-red-700 text-white px-3 py-1 rounded-full text-sm">
                  {donor.bloodGroup}
                </span>

              </div>

              <p className="text-gray-700">
                📍 {donor.location}
              </p>

              <p className="text-gray-700">
                📞 {donor.phone}
              </p>

              <p
                className={`font-semibold mt-2 ${
                  donor.available
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {donor.available
                  ? "Available"
                  : "Unavailable"}
              </p>

              <button
                onClick={() =>
                  alert(`Contacting ${donor.name}`)
                }
                className="mt-4 w-full bg-red-700 hover:bg-red-800 text-white py-2 rounded-xl"
              >
                Contact Donor
              </button>

            </div>

          ))}

        </div>

      </div>

      {/* Map */}
      <div className="flex-1">

        <MapContainer
          center={[11.1271, 78.6569]}
          zoom={7}
          className="h-full w-full"
        >

          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Markers */}
          {filteredDonors.map((donor) => (

            <Marker
              key={donor.id}
              position={donor.position}
            >

              <Popup>

                <div className="p-2">

                  <h2 className="text-lg font-bold text-red-700">
                    {donor.name}
                  </h2>

                  <p>
                    Blood Group: {donor.bloodGroup}
                  </p>

                  <p>
                    Location: {donor.location}
                  </p>

                  <p>
                    Phone: {donor.phone}
                  </p>

                  <button
                    onClick={() =>
                      alert(`Contacting ${donor.name}`)
                    }
                    className="mt-3 bg-red-700 text-white px-4 py-2 rounded-lg"
                  >
                    Contact
                  </button>

                </div>

              </Popup>

            </Marker>

          ))}

        </MapContainer>

      </div>

    </div>

  )
}

export default MapPage