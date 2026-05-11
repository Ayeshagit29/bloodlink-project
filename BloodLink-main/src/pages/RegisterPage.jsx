import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Toast from '../components/Toast'

export default function RegisterPage() {

  const navigate = useNavigate()

  const mapPreviewRef = useRef(null)

  const leafletPreviewRef = useRef(null)

  const previewMarkerRef = useRef(null)

  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    blood: '',
    phone: '',
    email: '',
    city: '',
    lat: '',
    lng: '',
    available: true,
  })

  const [errors, setErrors] = useState({})

  const [loading, setLoading] = useState(false)

  const [toast, setToast] = useState({
    visible: false,
    message: '',
  })

  // AI Eligibility States
  const [weight, setWeight] = useState('')

  const [health, setHealth] = useState('')

  const [lastDonation, setLastDonation] = useState('')

  const [eligibility, setEligibility] = useState('')

  const showToast = (message) => {

    setToast({
      visible: true,
      message,
    })

    setTimeout(() => {

      setToast({
        visible: false,
        message: '',
      })

    }, 3500)
  }

  // AI Eligibility
  const checkEligibility = () => {

    const ageNum = parseInt(form.age)

    const weightNum = parseInt(weight)

    const donationDays = parseInt(lastDonation)

    const healthStatus = health.trim().toLowerCase()

    if (
      ageNum >= 18 &&
      ageNum <= 65 &&
      weightNum >= 50 &&
      healthStatus === 'healthy' &&
      donationDays >= 90
    ) {

      setEligibility('Eligible')

      showToast('✅ AI: Donor Eligible')

    } else {

      setEligibility('Not Eligible')

      showToast('❌ AI: Donor Not Eligible')

    }

  }

  // MAP
  const initPreviewMap = (lat, lng) => {

    const L = window.L

    if (!L) return

    if (!leafletPreviewRef.current) {

      const map = L.map('preview-map', {
        zoomControl: false,
        attributionControl: false,
      })

      leafletPreviewRef.current = map

      L.tileLayer(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
      ).addTo(map)

    }

    const map = leafletPreviewRef.current

    map.setView([lat, lng], 15)

    if (previewMarkerRef.current) {

      map.removeLayer(previewMarkerRef.current)

    }

    const icon = window.L.divIcon({
      className: '',
      html: `
        <span
          class="material-symbols-outlined"
          style="
            color:#91000a;
            font-size:2rem;
            font-variation-settings:'FILL' 1
          "
        >
          location_on
        </span>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    })

    previewMarkerRef.current = L.marker(
      [lat, lng],
      { icon }
    ).addTo(map)

  }

  const handleGPS = () => {

    if (!navigator.geolocation) {

      showToast('❌ Geolocation not supported')

      return
    }

    navigator.geolocation.getCurrentPosition(

      (pos) => {

        const lat = pos.coords.latitude.toFixed(6)

        const lng = pos.coords.longitude.toFixed(6)

        setForm((f) => ({
          ...f,
          lat,
          lng,
        }))

        showToast('📍 Location captured!')

        setTimeout(() => {

          initPreviewMap(
            parseFloat(lat),
            parseFloat(lng)
          )

        }, 100)

      },

      () => showToast('❌ Location access denied')

    )

  }

  useEffect(() => {

    const lat = parseFloat(form.lat)

    const lng = parseFloat(form.lng)

    if (
      !isNaN(lat) &&
      !isNaN(lng)
    ) {

      const timer = setTimeout(() => {

        initPreviewMap(lat, lng)

      }, 500)

      return () => clearTimeout(timer)

    }

  }, [form.lat, form.lng])

  // VALIDATION
  const validate = () => {

    const errs = {}

    if (!form.name.trim()) {
      errs.name = 'Full name required'
    }

    const age = parseInt(form.age)

    if (
      !form.age ||
      isNaN(age) ||
      age < 18 ||
      age > 65
    ) {
      errs.age = 'Age must be 18-65'
    }

    if (!form.gender) {
      errs.gender = 'Select gender'
    }

    if (!form.blood) {
      errs.blood = 'Select blood group'
    }

    const phone = form.phone.replace(/\D/g, '')

    if (phone.length !== 10) {
      errs.phone = 'Phone must be 10 digits'
    }

    if (
      !form.email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      errs.email = 'Enter valid email'
    }

    return errs
  }

  // SUBMIT
  const handleSubmit = async (e) => {

    e.preventDefault()

    const errs = validate()

    setErrors(errs)

    if (Object.keys(errs).length > 0) return

    setLoading(true)

    const { error } = await supabase
      .from('donors')
      .insert([{
        name: form.name.trim(),
        age: parseInt(form.age),
        gender: form.gender,
        blood_group: form.blood,
        phone: form.phone,
        email: form.email,
        city: form.city,
        latitude: form.lat || null,
        longitude: form.lng || null,
        is_available: form.available,
      }])

    setLoading(false)

    if (error) {

      showToast('❌ ' + error.message)

      return
    }

    showToast('✅ Registered Successfully')

    setTimeout(() => {

      navigate('/login')

    }, 2000)

  }

  const handleChange = (e) => {

    const {
      name,
      value,
      type,
      checked
    } = e.target

    setForm((f) => ({
      ...f,
      [name]:
        type === 'checkbox'
          ? checked
          : value,
    }))

  }

  return (

    <div className="bg-surface text-on-surface min-h-screen flex flex-col">

      <Navbar />

      <main className="pt-8 min-h-screen flex items-start justify-center px-4 sm:px-6 lg:px-8 pb-12">

        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT */}
          <div className="lg:col-span-5 space-y-8">

            <div className="relative overflow-hidden rounded-xl h-64 lg:h-96">

              <img
                className="w-full h-full object-cover"
                alt="blood donation"
                src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1200&auto=format&fit=crop"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 to-transparent"></div>

              <div className="absolute bottom-6 left-6 right-6">

                <h1 className="text-4xl font-extrabold text-white leading-none">

                  JOIN THE
                  <br />
                  VITAL PULSE

                </h1>

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className="lg:col-span-7 bg-white p-8 lg:p-12 rounded-3xl shadow-2xl">

            <div className="mb-10">

              <h2 className="text-3xl font-black text-red-700 mb-2">

                Donor Registration

              </h2>

              <p className="text-gray-600">

                Complete your profile to become a life-saving donor.

              </p>

            </div>

            <form
              className="space-y-6"
              onSubmit={handleSubmit}
            >

              {/* NAME + AGE */}
              <div className="grid md:grid-cols-2 gap-6">

                <div>

                  <label className="font-bold text-sm block mb-2">
                    Full Name
                  </label>

                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none"
                    placeholder="John Doe"
                    type="text"
                  />

                </div>

                <div>

                  <label className="font-bold text-sm block mb-2">
                    Age
                  </label>

                  <input
                    name="age"
                    value={form.age}
                    onChange={handleChange}
                    className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none"
                    placeholder="25"
                    type="number"
                  />

                </div>

              </div>

              {/* GENDER + BLOOD */}
              <div className="grid md:grid-cols-2 gap-6">

                <div>

                  <label className="font-bold text-sm block mb-2">
                    Gender
                  </label>

                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none"
                  >

                    <option value="">
                      Select
                    </option>

                    <option>
                      Male
                    </option>

                    <option>
                      Female
                    </option>

                  </select>

                </div>

                <div>

                  <label className="font-bold text-sm block mb-2">
                    Blood Group
                  </label>

                  <select
                    name="blood"
                    value={form.blood}
                    onChange={handleChange}
                    className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none"
                  >

                    <option value="">
                      Select
                    </option>

                    {
                      ['A+','A-','B+','B-','AB+','AB-','O+','O-']
                      .map((bg) => (

                        <option key={bg}>
                          {bg}
                        </option>

                      ))
                    }

                  </select>

                </div>

              </div>

              {/* PHONE + EMAIL */}
              <div className="grid md:grid-cols-2 gap-6">

                <div>

                  <label className="font-bold text-sm block mb-2">
                    Phone
                  </label>

                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none"
                    placeholder="9999999999"
                    type="tel"
                  />

                </div>

                <div>

                  <label className="font-bold text-sm block mb-2">
                    Email
                  </label>

                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none"
                    placeholder="you@email.com"
                    type="email"
                  />

                </div>

              </div>

              {/* CITY */}
              <div>

                <label className="font-bold text-sm block mb-2">
                  City
                </label>

                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none"
                  placeholder="Chennai"
                  type="text"
                />

              </div>

              {/* AI ELIGIBILITY */}
              <div className="bg-red-50 border border-red-200 rounded-2xl p-6 space-y-5">

                <h2 className="text-xl font-black text-red-700">
                  AI Donor Eligibility Check
                </h2>

                <div className="bg-white rounded-xl p-4 text-sm leading-7">

                  <h3 className="font-black text-red-700 mb-2">
                    AI Eligibility Conditions
                  </h3>

                  <ul className="list-disc pl-5 space-y-1">

                    <li>Age must be between 18 and 65</li>

                    <li>Weight must be above 50kg</li>

                    <li>Health condition must be healthy</li>

                    <li>Last donation should be above 90 days</li>

                  </ul>

                </div>

                <input
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-white rounded-xl px-4 py-3 outline-none"
                  placeholder="Weight (kg)"
                  type="number"
                />

                <select
                  value={health}
                  onChange={(e) => setHealth(e.target.value)}
                  className="w-full bg-white rounded-xl px-4 py-3 outline-none"
                >

                  <option value="">
                    Select Health Condition
                  </option>

                  <option value="Healthy">
                    Healthy
                  </option>

                  <option value="Sick">
                    Sick
                  </option>

                </select>

                <input
                  value={lastDonation}
                  onChange={(e) => setLastDonation(e.target.value)}
                  className="w-full bg-white rounded-xl px-4 py-3 outline-none"
                  placeholder="Days Since Last Donation"
                  type="number"
                />

                <button
                  type="button"
                  onClick={checkEligibility}
                  className="w-full bg-red-700 text-white py-4 rounded-2xl font-black"
                >

                  Check AI Eligibility

                </button>

                {
                  eligibility && (

                    <div
                      className={`p-4 rounded-2xl text-center font-black text-lg

                      ${
                        eligibility === 'Eligible'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }
                      `}
                    >

                      AI Result: {eligibility}

                    </div>

                  )
                }

              </div>

              {/* GPS */}
              <button
                type="button"
                onClick={handleGPS}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black"
              >

                📍 Use GPS Location

              </button>

              {/* REGISTER */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-red-700 to-red-500 text-white py-5 rounded-2xl font-black text-xl shadow-xl"
              >

                {
                  loading
                    ? 'Saving...'
                    : 'Complete Registration'
                }

              </button>

            </form>

          </div>

        </div>

      </main>

      <Footer />

      <Toast
        message={toast.message}
        visible={toast.visible}
      />

    </div>

  )
}