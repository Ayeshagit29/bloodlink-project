import { useState } from "react"

function FindDonors() {

  const [selectedGroup, setSelectedGroup] = useState("All")

  const donors = [

    {
      name: "Fathima",
      blood: "O+",
      location: "Nagapattinam",
      phone: "9876543210",
    },

    {
      name: "Afrin",
      blood: "B+",
      location: "Tiruvarur",
      phone: "9876543211",
    },

    {
      name: "Ayesha",
      blood: "O+",
      location: "Nagapattinam",
      phone: "9876543212",
    },

    {
      name: "Farwin",
      blood: "A+",
      location: "Chennai",
      phone: "9876543213",
    },

    {
      name: "Afridi",
      blood: "AB+",
      location: "Trichy",
      phone: "9876543214",
    },

    {
      name: "Rose",
      blood: "A-",
      location: "Madurai",
      phone: "9876543215",
    },

    {
      name: "kader",
      blood: "B-",
      location: "Salem",
      phone: "9876543216",
    },

  ]

  const filteredDonors =

    selectedGroup === "All"
      ? donors
      : donors.filter(
          donor => donor.blood === selectedGroup
        )

  return (

    <div className="p-10 bg-red-50 min-h-screen">

      {/* Heading */}
      <h1 className="text-5xl font-black text-red-700 mb-8">

        Find Blood Donors

      </h1>

      <p className="text-gray-600 text-lg mb-10">

        Search and connect with available blood donors instantly.

      </p>

      {/* Filter */}
      <div className="mb-10">

        <select
          value={selectedGroup}
          onChange={(e) => setSelectedGroup(e.target.value)}
          className="p-4 rounded-xl border text-lg shadow-md outline-none"
        >

          <option>All</option>

          <option>A+</option>
          <option>A-</option>

          <option>B+</option>
          <option>B-</option>

          <option>O+</option>
          <option>O-</option>

          <option>AB+</option>
          <option>AB-</option>

        </select>

      </div>

      {/* Donor Cards */}
      <div className="grid md:grid-cols-3 gap-6">

        {filteredDonors.map((donor, index) => (

          <div
            key={index}
            className="bg-white shadow-xl p-6 rounded-3xl hover:scale-105 transition-all"
          >

            {/* Blood Badge */}
            <div className="flex justify-between items-center mb-4">

              <span className="bg-red-700 text-white px-4 py-2 rounded-full font-bold">
                {donor.blood}
              </span>

              <span className="text-green-600 font-bold">
                Available
              </span>

            </div>

            {/* Name */}
            <h2 className="text-3xl font-black text-red-700 mb-3">

              {donor.name}

            </h2>

            {/* Location */}
            <p className="text-lg mb-2">

              📍 {donor.location}

            </p>

            {/* Phone */}
            <p className="text-lg mb-5">

              📞 {donor.phone}

            </p>

            {/* WhatsApp Contact */}
            <a
              href={`https://wa.me/91${donor.phone}?text=Hello%20I%20need%20blood%20donation%20support`}
              target="_blank"
              rel="noreferrer"
              className="block text-center mt-5 bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-2xl font-bold transition-all"
            >

              Contact Donor

            </a>

          </div>

        ))}

      </div>

    </div>

  )
}

export default FindDonors