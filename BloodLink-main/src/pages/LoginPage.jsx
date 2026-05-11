import { useState } from "react"
import { useNavigate } from "react-router-dom"

function LoginPage() {

  const navigate = useNavigate()

  const [role, setRole] = useState("DONOR")

  const [email, setEmail] = useState("")

  const [password, setPassword] = useState("")

  const handleLogin = (e) => {

    e.preventDefault()

    // Demo Login Logic
    if (
      email === "admin@bloodlink.com" &&
      password === "admin123"
    ) {

      localStorage.setItem("userRole", "Admin")

      navigate("/dashboard")

      return
    }

    if (
      email === "hospital@bloodlink.com" &&
      password === "hosp123"
    ) {

      localStorage.setItem("userRole", "Hospital")

      navigate("/emergency")

      return
    }

    if (
      email === "donor@bloodlink.com" &&
      password === "donor123"
    ) {

      localStorage.setItem("userRole", "Donor")

      navigate("/find-donors")

      return
    }

    alert("Invalid credentials")
  }

  return (

    <div className="min-h-screen bg-[#f5f3f2] grid lg:grid-cols-2">

      {/* LEFT SIDE */}
      <div className="flex flex-col justify-center px-16 py-10">

        <h1 className="text-[90px] font-black leading-none tracking-tight text-black">

          BloodLink

          <span className="block text-red-700">
            Precision.
          </span>

        </h1>

        <p className="mt-10 text-3xl leading-relaxed text-[#5b4642] max-w-2xl">

          The Vital Pulse of clinical donor management.
          Access the network where seconds save lives
          and precision defines care.

        </p>

        {/* Security */}
        <div className="mt-16 flex items-center gap-6">

          <div className="bg-white p-5 rounded-2xl shadow-md">

            <span className="material-symbols-outlined text-red-700 text-4xl">
              shield
            </span>

          </div>

          <div>

            <h2 className="text-2xl tracking-[0.25em] font-black text-[#5d5a7a] uppercase">
              Secured by PulseCore™
            </h2>

          </div>

        </div>

        {/* Demo Credentials */}
        <div className="mt-12 bg-[#efeded] rounded-3xl p-8 max-w-2xl">

          <h3 className="text-xl font-black tracking-[0.2em] uppercase text-[#5b4642] mb-6">
            Demo Credentials
          </h3>

          <div className="space-y-4 text-lg">

            <p>
              <span className="font-black">
                Donor:
              </span>

              {" "}
              donor@bloodlink.com / donor123
            </p>

            <p>
              <span className="font-black">
                Hospital:
              </span>

              {" "}
              hospital@bloodlink.com / hosp123
            </p>

            <p>
              <span className="font-black">
                Admin:
              </span>

              {" "}
              admin@bloodlink.com / admin123
            </p>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center justify-center p-10">

        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl p-12">

          <h1 className="text-6xl font-black text-black mb-4">
            System Entry
          </h1>

          <p className="text-2xl text-[#5b4642] mb-10">
            Select your operational role to continue
          </p>

          {/* Role Selector */}
          <div className="grid grid-cols-3 bg-[#efeded] rounded-2xl p-2 mb-10">

            {["DONOR", "HOSPITAL", "ADMIN"].map((item) => (

              <button
                key={item}
                onClick={() => setRole(item)}
                className={`py-5 rounded-xl font-black text-xl transition-all

                ${
                  role === item
                    ? "bg-white text-red-700 shadow-md"
                    : "text-[#5b4642]"
                }
                `}
              >
                {item}
              </button>

            ))}

          </div>

          {/* FORM */}
          <form
            onSubmit={handleLogin}
            className="space-y-8"
          >

            {/* Email */}
            <div>

              <label className="block text-sm font-black tracking-[0.25em] uppercase text-[#7b6d6a] mb-4">
                Email Identifier
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@bloodlink.precision"
                className="w-full bg-[#efeded] rounded-2xl p-6 text-2xl outline-none"
                required
              />

            </div>

            {/* Password */}
            <div>

              <div className="flex justify-between items-center mb-4">

                <label className="text-sm font-black tracking-[0.25em] uppercase text-[#7b6d6a]">
                  Security Key
                </label>

                <button
                  type="button"
                  className="text-red-700 font-black"
                >
                  Forgot?
                </button>

              </div>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#efeded] rounded-2xl p-6 text-2xl outline-none"
                required
              />

            </div>

            {/* Remember */}
            <div className="flex items-center gap-4">

              <input
                type="checkbox"
                className="w-8 h-8"
              />

              <label className="text-xl text-[#5b4642]">
                Keep session active
              </label>

            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-red-700 to-red-500 text-white py-6 rounded-2xl text-3xl font-black shadow-xl hover:scale-[1.01] transition-all"
            >
              INITIALIZE SESSION
            </button>

          </form>

        </div>

      </div>

    </div>

  )
}

export default LoginPage