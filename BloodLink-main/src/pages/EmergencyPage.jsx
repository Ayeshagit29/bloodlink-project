import { useState } from "react"

function EmergencyPage() {

  const [bloodGroup, setBloodGroup] = useState("")

  const [matchedDonors, setMatchedDonors] = useState([])

  const donors = [

    {
      id: 1,
      name: "Fathima",
      blood: "O+",
      location: "Nagapattinam",
      phone: "9876543210",
    },

    {
      id: 2,
      name: "Rahul",
      blood: "A+",
      location: "Chennai",
      phone: "9876543211",
    },

    {
      id: 3,
      name: "Karthik",
      blood: "B+",
      location: "Trichy",
      phone: "9876543212",
    },

    {
      id: 4,
      name: "Sneha",
      blood: "AB+",
      location: "Madurai",
      phone: "9876543213",
    },

    {
      id: 5,
      name: "Arun",
      blood: "O-",
      location: "Salem",
      phone: "9876543214",
    },

  ]

  const handleSubmit = (e) => {

    e.preventDefault()

    const matches = donors.filter(

      donor => donor.blood === bloodGroup

    )

    setMatchedDonors(matches)
  }

  return (

    <div className="min-h-screen bg-red-50 p-10">

      <h1 className="text-5xl font-black text-red-700 mb-10">

        Emergency Blood Request

      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-3xl shadow-xl max-w-xl"
      >

        <div className="mb-6">

          <label className="block mb-3 font-bold">

            Select Blood Group

          </label>

          <select
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
            className="w-full p-4 rounded-xl border"
          >

            <option value="">
              Select Blood Group
            </option>

            <option>O+</option>
            <option>O-</option>

            <option>A+</option>
            <option>A-</option>

            <option>B+</option>
            <option>B-</option>

            <option>AB+</option>
            <option>AB-</option>

          </select>

        </div>

        <button
          type="submit"
          className="w-full bg-red-700 hover:bg-red-800 text-white py-4 rounded-2xl font-black text-xl"
        >

          Broadcast Emergency

        </button>

      </form>

      {/* MATCHED DONORS */}
      <div className="mt-16">

        <h2 className="text-4xl font-black text-red-700 mb-8">

          Matched Donors

        </h2>

        {
          matchedDonors.length === 0 ? (

            <div className="bg-white p-10 rounded-3xl shadow-lg text-center">

              <h2 className="text-2xl font-bold">

                No Donors Matched Yet

              </h2>

            </div>

          ) : (

            <div className="grid md:grid-cols-3 gap-6">

              {matchedDonors.map((donor) => (

                <div
                  key={donor.id}
                  className="bg-white shadow-xl rounded-3xl p-6"
                >

                  <div className="flex justify-between items-center mb-5">

                    <h2 className="text-3xl font-black text-red-700">

                      {donor.name}

                    </h2>

                    <span className="bg-red-700 text-white px-4 py-2 rounded-full font-bold">

                      {donor.blood}

                    </span>

                  </div>

                  <p className="mb-3">

                    📍 {donor.location}

                  </p>

                  <p className="mb-5">

                    📞 {donor.phone}

                  </p>

                  <a
                    href={`https://wa.me/91${donor.phone}?text=🚨%20Emergency%20Blood%20Request%20Needed`}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-center bg-red-700 hover:bg-red-800 text-white py-3 rounded-2xl font-bold"
                  >

                    🚨 Send Alert

                  </a>

                </div>

              ))}

            </div>

          )
        }

      </div>

    </div>

  )
}

export default EmergencyPage