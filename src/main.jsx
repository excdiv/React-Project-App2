import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App';
import '../src/index.css'
import Dashboard from './components/Dashborad/Dashboard';
import DataTable from './components/Patients/PatientsTable';
//import SimpleLineChart from './Line/SimpleLineChart';
//import Line from './Line/Line';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
