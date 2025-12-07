import { Routes, Route } from 'react-router-dom'
import Banner from './components/common/Banner'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home/Home'
import Blog from './pages/Support/Blog'
import About from './pages/Support/About'
import Ayurveda from './pages/Wellness/Ayurveda'
import AYUSH from './pages/Wellness/AYUSH'
import AYUServices from './pages/Wellness/AYUServices'
import AYUBenefits from './pages/Wellness/AYUBenefits'
import IntegrativeMedicine from './pages/Wellness/IntegrativeMedicine'
import MentalWellness from './pages/Wellness/MentalWellness'
import SleepApnea from './pages/Wellness/SleepApnea'
import Privacy from './pages/Support/Privacy'
import Contact from './pages/Support/Contact'
import EmergencyAlerts from './pages/Support/EmergencyAlerts'
import Security from './pages/Support/Security'
import ADVFeatures from './pages/Tech/ADVFeatures'
import BYOD from './pages/Tech/BYOD'
import EmployeeServices from './pages/Tech/EmployeeServices'
import B2B from './pages/Business/B2B'
import Chatbot from './pages/Business/Chatbot'
import CorporateSolutions from './pages/Business/CorporateSolutions'
import ROI from './pages/Business/ROI'
import EmployeeBenefits from './pages/Business/EmployeeBenefits'

const App = () => {
  return (
    <div>
      <Banner />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
        <Route path="/ayurveda" element={<Ayurveda />} />
        <Route path="/ayush" element={<AYUSH />} />
        <Route path="/ayu-services" element={<AYUServices />} />
        <Route path="/ayu-benefits" element={<AYUBenefits />} />
        <Route path="/integrative-medicine" element={<IntegrativeMedicine />} />
        <Route path="/mental-wellness" element={<MentalWellness />} />
        <Route path="/sleep-apnea" element={<SleepApnea />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/emergency-alerts" element={<EmergencyAlerts />} />
        <Route path="/security" element={<Security />} />
        <Route path="/adv-features" element={<ADVFeatures />} />
        <Route path="/byod" element={<BYOD />} />
        <Route path="/employee-services" element={<EmployeeServices />} />
        <Route path="/b2b" element={<B2B />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/corporate-solutions" element={<CorporateSolutions />} />
        <Route path="/roi" element={<ROI />} />
        <Route path="/employee-benefits" element={<EmployeeBenefits />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
