import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '../src/components/Navbar/Navbar';
import Dashboard from '../src/components/Dashborad/Dashboard';
import Patients from '../src/components/Patients/Patients';
import Doctors from '../src/components/Doctors/Doctors';
import Receptions from '../src/components/Receptions/Receptions';
import Appointments from '../src/components/Appointments/Appointments';
import Campaigns from '../src/components/Campaigns/Campaigns';
import Invoices from '../src/components/Invoices/Invoices';
import Medicine from '../src/components/Medicine/Medicine';
import Payments from '../src/components/Payments/Payments';
import Services from '../src/components/Services/Services';
import Settings from '../src/components/Settings/Settings';
import PatientsTable from './components/Patients/PatientsTable';
import AddPatients from '../src/AddPatients/AddPatients';
import ProfilePage from '../src/ProfilePage/ProfilePage';
import Payment2 from './Sidebar/Components/Payment2';
import MedicalRecord from '../src/Sidebar/Components/MedicalRecord';
import Invoice2 from './Sidebar/Components/Invoice2';
import Images from '../src/Sidebar/Components/Images';
import HealthInfo from '../src/Sidebar/Components/HealthInfo';
import PatientsInfo from '../src/Sidebar/Components/PatientsInfo';
import DentalChart from '../src/Sidebar/Components/DentalChart';
import AddMedicalRecord from '../src/Sidebar/Components/AddMedicalRecord';
import Dropzone from '../src/DropZone/DropZone';
import AddMedicine from '../src/AddMedicine/AddMedicine';
import OpenView from '../src/OpenView/OpenView';
import Appointment2 from "../src/Sidebar/Components/Appointment2";
import PatientAdd from "../src/PatientAdd/PatientAdd";

function App() {
    return (    
        <Router>
            <Navbar /> {/* Navbar placed outside of Routes so it appears on every page */}
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/patients-table" element={<PatientsTable />} />
                <Route path="/add-patient" element={<AddPatients />} />
                <Route path="/profile-page" element={<ProfilePage />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/patients" element={<Patients />} />
                <Route path="/doctors" element={<Doctors />} />
                <Route path="/receptions" element={<Receptions />} />
                <Route path="/appointments" element={<Appointments />} /> {/* Adjusted path */}
                <Route path="/appointments2" element={<Appointment2 />} />
                <Route path="/campaigns" element={<Campaigns />} />
                <Route path="/invoices" element={<Invoices />} />
                <Route path="/medicine" element={<Medicine />} />
                <Route path="/payments" element={<Payments />} />
                <Route path="/services" element={<Services />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/medical-record" element={<MedicalRecord />} />
                <Route path="/drop-zone" element={<Dropzone />} />
                <Route path="/add-medicine" element={<AddMedicine />} />
                <Route path="/open-view" element={<OpenView />} />
                <Route path="/invoice" element={<Invoice2 />} /> {/* Adjusted path */}
                <Route path="/images" element={<Images />} />
                <Route path='/patient-add' element={<PatientAdd />}  />
                <Route path="/pay-ment" element={<Payment2 />} />
                <Route path="/dental-chart" element={<DentalChart />} />
                <Route path="/patient-info" element={<PatientsInfo />} />
                <Route path="/health-info" element={<HealthInfo />} />
                <Route path="/add-medical-record" element={<AddMedicalRecord />} /> 
            </Routes> 
        </Router>
    );
}

export default App;
