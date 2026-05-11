import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function HomePage() {

  const [bloodGroup, setBloodGroup] = useState('')

  const [city, setCity] = useState('')

  const navigate = useNavigate()

  const handleSearch = () => {

    const params = new URLSearchParams()

    if (bloodGroup) params.set('blood', bloodGroup)

    if (city) params.set('city', city)

    navigate('/map?' + params.toString())

  }

  const handleGPS = () => {

    if (!navigator.geolocation) {

      alert('Geolocation is not supported by your browser.')

      return
    }

    navigator.geolocation.getCurrentPosition(

      (pos) => {

        sessionStorage.setItem(
          'userLat',
          pos.coords.latitude
        )

        sessionStorage.setItem(
          'userLng',
          pos.coords.longitude
        )

        setCity('My Location')

      },

      () =>
        alert(
          'Unable to retrieve your location. Please enter city manually.'
        )

    )

  }

  return (

    <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed min-h-screen flex flex-col">

      <Navbar />

      <main className="flex-1">

        {/* HERO */}
        <section className="relative hero-gradient min-h-[870px] flex items-center overflow-hidden">

          <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none">

            <div
              className="w-full h-full"
              style={{
                backgroundImage:
                  "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')"
              }}
            ></div>

          </div>

          <div className="container mx-auto px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">

            <div className="max-w-2xl">

              <h1 className="text-6xl md:text-7xl font-extrabold text-white leading-tight tracking-tighter mb-6">

                Find Blood Donors Near You —

                <span className="text-primary-fixed">
                  Instantly
                </span>

              </h1>

              <p className="text-xl text-on-primary-container font-light leading-relaxed mb-10 opacity-90">

                Bridging the gap between life-saving generosity
                and urgent medical needs with real-time precision
                and AI-driven matching.

              </p>

              {/* SEARCH */}
              <div className="glass-card p-2 rounded-xl shadow-2xl flex flex-col md:flex-row gap-2">

                {/* Blood */}
                <div className="flex-1 min-w-[140px] bg-surface-container-high rounded-lg p-3 flex items-center gap-3">

                  <span className="material-symbols-outlined text-primary">
                    bloodtype
                  </span>

                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="bg-transparent border-none focus:ring-0 text-on-surface font-bold w-full appearance-none cursor-pointer"
                  >

                    <option value="">
                      Select Blood Group
                    </option>

                    {[
                      'O+',
                      'O-',
                      'A+',
                      'A-',
                      'B+',
                      'B-',
                      'AB+',
                      'AB-'
                    ].map((bg) => (

                      <option
                        key={bg}
                        value={bg}
                      >
                        {bg}
                      </option>

                    ))}

                  </select>

                </div>

                {/* City */}
                <div className="flex-[1.5] bg-surface-container-high rounded-lg p-3 flex items-center gap-3">

                  <span className="material-symbols-outlined text-primary">
                    location_on
                  </span>

                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="bg-transparent border-none focus:ring-0 text-on-surface w-full outline-none"
                    placeholder="Enter City"
                    type="text"
                  />

                  <button
                    onClick={handleGPS}
                    className="text-primary hover:text-primary-container p-1 rounded-md transition-all"
                    title="Use My Location"
                  >

                    <span className="material-symbols-outlined">
                      my_location
                    </span>

                  </button>

                </div>

                {/* Search Button */}
                <button
                  onClick={handleSearch}
                  className="bg-primary text-on-primary px-8 py-4 rounded-lg font-bold hover:bg-primary-container transition-all active:scale-95 flex items-center justify-center gap-2"
                >

                  <span>Search</span>

                  <span className="material-symbols-outlined">
                    search
                  </span>

                </button>

              </div>

              {/* CTA */}
              <div className="flex gap-4 mt-6">

                <Link
                  to="/register"
                  className="bg-white/20 text-white px-6 py-3 rounded-lg font-bold hover:bg-white/30 transition-all border border-white/30"
                >
                  Register as Donor
                </Link>

                <Link
                  to="/emergency"
                  className="bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-primary-fixed transition-all"
                >
                  Request Blood
                </Link>

              </div>

            </div>

          </div>

        </section>

        {/* FEATURES */}
        <section className="py-24 bg-surface">

          <div className="container mx-auto px-8">

            <div className="grid md:grid-cols-3 gap-8">

              {/* AI Matching */}
              <div className="bg-surface-container-low p-10 rounded-2xl hover:bg-surface-bright transition-all duration-300 group">

                <div className="w-14 h-14 bg-surface-container-highest rounded-xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-on-primary transition-colors">

                  <span className="material-symbols-outlined text-3xl">
                    psychology
                  </span>

                </div>

                <h3 className="text-2xl font-bold mb-4 tracking-tight">
                  AI Matching
                </h3>

                <p className="text-on-surface-variant leading-relaxed mb-6">

                  AI predicts supply and demand shifts,
                  connecting donors with hospitals before crisis.

                </p>

                <Link
                  to="/find-donors"
                  className="inline-flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all"
                >

                  Learn more

                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>

                </Link>

              </div>

              {/* LIVE MAP */}
              <div className="bg-surface-container-low p-10 rounded-2xl hover:bg-surface-bright transition-all duration-300 group">

                <div className="w-14 h-14 bg-surface-container-highest rounded-xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-on-primary transition-colors">

                  <span className="material-symbols-outlined text-3xl">
                    map
                  </span>

                </div>

                <h3 className="text-2xl font-bold mb-4 tracking-tight">
                  Live Map
                </h3>

                <p className="text-on-surface-variant leading-relaxed mb-6">

                  Real-time map interface showing nearby donors,
                  blood availability and emergency requests.

                </p>

                <Link
                  to="/map"
                  className="inline-flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all"
                >

                  View map

                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>

                </Link>

              </div>

              {/* Emergency */}
              <div className="bg-primary p-10 rounded-2xl shadow-xl relative overflow-hidden group">

                <div className="absolute top-0 right-0 p-4">

                  <span
                    className="material-symbols-outlined text-primary-fixed opacity-30 text-8xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    emergency
                  </span>

                </div>

                <div className="w-14 h-14 bg-primary-container rounded-xl flex items-center justify-center mb-8 relative z-10">

                  <span className="material-symbols-outlined text-on-primary-container text-3xl">
                    campaign
                  </span>

                </div>

                <h3 className="text-2xl font-bold mb-4 tracking-tight text-on-primary relative z-10">
                  Emergency Alert
                </h3>

                <p className="text-primary-fixed leading-relaxed mb-6 relative z-10">

                  Instantly broadcast critical requests to nearby donors.

                </p>

                <Link
                  to="/emergency"
                  className="inline-flex items-center gap-2 text-on-primary font-bold group-hover:gap-4 transition-all relative z-10"
                >

                  Set alerts

                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>

                </Link>

              </div>

            </div>

          </div>

        </section>

        {/* Statistics */}
        <section className="py-24 bg-surface-container-low overflow-hidden">

          <div className="container mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">

            <div>

              <span className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-4 block">
                The Donor Inventory
              </span>

              <h2 className="text-5xl font-black tracking-tighter text-on-surface mb-8">

                Precision Tracking for Every Blood Type

              </h2>

              <p className="text-lg text-on-surface-variant leading-relaxed mb-8">

                Real-time dashboard for regional blood availability,
                emergency monitoring and AI analytics.

              </p>

              <Link
                to="/dashboard"
                className="bg-on-surface text-surface px-10 py-4 rounded-lg font-bold hover:bg-primary transition-all inline-block"
              >
                View Full Statistics
              </Link>

            </div>

          </div>

        </section>

      </main>

      <Footer />

      {/* Mobile FAB */}
      <div className="fixed bottom-8 right-8 z-50 md:hidden">

        <Link
          to="/emergency"
          className="bg-primary text-on-primary w-14 h-14 rounded-full shadow-2xl flex items-center justify-center active:scale-95 transition-transform"
        >

          <span className="material-symbols-outlined text-3xl">
            emergency
          </span>

        </Link>

      </div>

    </div>

  )
}