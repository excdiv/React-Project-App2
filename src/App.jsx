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
import DropImage from './DropImage/DropImage';
import Navigation from './Navigation/Navigation';
import PersonalInformation from "../src/Navigation/PersonalInformation/PersonalInformation";
import Patient2 from "../src/Navigation/PersonalInformation/Patient2";
import Appoint from "../src/Navigation/PersonalInformation/Appoint";
import Pay from "../src/Navigation/PersonalInformation/Pay";
import Invoice3 from "../src/Navigation/PersonalInformation/Invoice3";
import AccessControl from "../src/Navigation/PersonalInformation/AccessControl";
import ChangePassword from "../src/Navigation/PersonalInformation/ChangePassword";
import Dropped from './Dropped/Dropped';
import PaymentsTable from "../src/components/Payments/PaymentsTable"
import PaymentPreview from "../src/components/Payments/PaymentPreview"
import EditPayment from "../src/components/Payments/EditPayment"
import CreateInvoice from "../src/components/Invoices/CreateInvoice"
import PersonalInfomation2 from "../src/components/Settings/PersonalInfomation2"
import ChangePass from "../src/components/Settings/ChangePass"
import data from "./components/Campaigns/data"
import Cards from './components/Campaigns/Cards';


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
                <Route path='/drop-image' element={<DropImage />} />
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
                <Route path='/navi-gation' element={<Navigation />} />
                <Route path='/personal-information' element={<PersonalInformation />} />
                <Route path='/patient2' element={<Patient2 />} />
                <Route path='/appoint' element={<Appoint />} />
                <Route path='/pay' element={<Pay />} />
                <Route path='/in-voice' element={<Invoice3 />} />
                <Route path='/access-control' element={<AccessControl />} />
                <Route path='/change-password' element={<ChangePassword />} />
                <Route path='/dropped' element={<Dropped />} />
                <Route path='payments-table' element={<PaymentsTable />} />
                <Route path='payment-preview' element={<PaymentPreview />} />
                <Route path='edit-payment' element={<EditPayment />} />
                <Route path='create-invoice' element={<CreateInvoice />} />
                <Route path='person-info' element={<PersonalInfomation2 />} />
                <Route path='chan-pass' element={<ChangePass />} />
                <Route path='data' element={<data />} />
                <Route path='cards' element={<Cards />} />
                


                
            </Routes> 
        </Router>
    );
}

export default App;
