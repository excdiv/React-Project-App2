import React from "react";
import { Bar } from "react-chartjs-2";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement, Filler } from "chart.js";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faCalendarCheck, faPills, faDollarSign, faSpinner, faTimesCircle, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";
import './Dashboard.css';
import DashboardCard from "../DashboardCard/DashboardCard";


ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Filler, Title, Tooltip, Legend);

const CustomBarChart = () => {
    const options = {
        responsive: true,
        animation: {
          duration: 2000, 
          easing: 'easeInOutQuart', // Animation easing effect
        },
        plugins: {
            legend: {
                position: "bottom"
            },
            title: {
                display: true,
                text: "Patients"
            }
        }
    };

    const data = {
        labels: ["Jan", "Feb", "March", "April", "May", "June", "July", "August"],
        datasets: [
            {
                label: "Rate",
                data: [30, 40, 55, 60, 65, 70, 75, 80],
                backgroundColor: "#00945b",
                borderColor: "#00945b",
                borderWidth: 1,
                borderRadius: 4,
            },
            {
                label: "Rate of patients",
                data: [30, 40, 79, 82, 57, 90, 92, 89],
                backgroundColor: "#00945b",
                borderColor: "#00945b",
                borderWidth: 1,
                borderRadius: 4,
            },
        ],
    };

    return (
        <div className="custom-bar-chart patients-chart">
            <div className="chart-header">
                <div>
                    <FontAwesomeIcon icon={faUser}/>
                </div>
                <h2>Total Patients</h2>
            </div>
            <Bar className="bar" options={options} data={data} />
        </div>
    );
};

const CustomBarChart2 = () => {
    const options = {
        responsive: true,
        animation: {
          duration: 2000, 
          easing: 'easeInOutQuart', // Animation easing effect
        },
        plugins: {
            legend: {
                position: "bottom"
            },
            title: {
                display: true,
                text: "Appointments"
            }
        }
    };

    const data = {
        labels: ["Jan", "Feb", "March", "April", "May", "June", "July", "August"],
        datasets: [
            {
                label: "Rate",
                data: [30, 40, 55, 60, 65, 70, 75, 80],
                backgroundColor: "#ffc756",
                borderColor: "#ffc756",
                borderWidth: 1,
                borderRadius: 4,
            },
            {
                label: "Rate of appointments",
                data: [30, 40, 79, 82, 57, 90, 92, 89],
                backgroundColor: "#ffc756",
                borderColor: "#ffc756",
                borderWidth: 1,
                borderRadius: 4,
            },
        ],
    };

    return (
        <div className="custom-bar-chart appointments-chart">
            <div className="chart-header">
                <div>
                <FontAwesomeIcon icon={faCalendarCheck}/>
            </div>
            <h2>  
                Appointments
            </h2>
            </div>
            
            <Bar className="bar" options={options} data={data} />
        </div>
    );
};

const CustomBarChart3 = () => {
  const options = {
      responsive: true,
      animation: {
        duration: 2000, 
        easing: 'easeInOutQuart', // Animation easing effect
      },
      plugins: {
          legend: {
              position: "bottom"
          },
          title: {
              display: true,
              text: "Precriptions"
          }
      }
  };

  const data = {
      labels: ["Jan", "Feb", "March", "April", "May", "June", "July", "August"],
      datasets: [
          {
              label: "Rate",
              data: [30, 40, 55, 60, 65, 70, 75, 80],
              backgroundColor: "#19b65a",
              borderColor: "#19b65a",
              borderWidth: 1,
              borderRadius: 4,
          },
          {
              label: "Rate of precriptions",
              data: [30, 40, 79, 82, 57, 90, 92, 89],
              backgroundColor: "#19b65a",
              borderColor: "#19b65a",
              borderWidth: 1,
              borderRadius: 4,
          },
      ],
  };

  return (
      <div className="custom-bar-chart prescriptions-chart">
        <div className="chart-header">
            <div>
            <FontAwesomeIcon icon={faPills}/>
        </div>
        <h2>Precriptions</h2>
        </div>
        
          <Bar className="bar" options={options} data={data} />
      </div>
  );
};

const CustomBarChart4 = () => {
  const options = {
      responsive: true,
      animation: {
        duration: 2000, 
        easing: 'easeInOutQuart', // Animation easing effect
      },
      plugins: {
          legend: {
              position: "bottom"
          },
          title: {
              display: true,
              text: "Total Earnings"
          }
      }
  };

  const data = {
      labels: ["Jan", "Feb", "March", "April", "May", "June", "July", "August"],
      datasets: [
          {
              label: "Rate",
              data: [30, 40, 55, 60, 65, 70, 75, 80],
              backgroundColor: "#d1344e",
              borderColor: "#d1344e",
              borderWidth: 1,
              borderRadius: 4,
          },
          {
              label: "Rate of total earnings",
              data: [30, 40, 79, 82, 57, 90, 92, 89],
              backgroundColor: "#d1344e",
              borderColor: "#d1344e",
              borderWidth: 1,
              borderRadius: 4,
          },
      ],
  };

  return (
      <div className="custom-bar-chart total-earnings-chart">
            <div className="chart-header">
                <div>
                    <FontAwesomeIcon icon={faDollarSign}/>
                </div>
                <h2>Total Earnings</h2>
            </div>
          <Bar className="bar" options={options} data={data} />
      </div>
  );
};

const AreaChart = () => {
    // Options for the area chart
    const options = {
        responsive: true,
        animation: {
          duration: 2000, 
          easing: 'easeInOutQuart', // Animation easing effect
        },
        layout: {
            padding: {
                left: 10,
                right: 40,
                top: 20,
                bottom: 10,
            },
        },
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Area Chart Example',
            },
        },
    };

    // Data for the area chart
    const data = {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                label: 'Dataset 1',
                data: [30, 25, 50, 50, 50, 30, 60, 52, 42, 60, 38, 30, 20],
                fill: true, // Enable area fill
                backgroundColor: 'rgba(75,192,192,0.2)', // Color for the filled area
                borderColor: '#ffe5d9', // Line color
                tension: 0.5, // Curve tension for smooth lines
            },
        ],
    };

    return (
      <div className="custom-bar-chart2 area-chart-container">
        <div className="top">
            <h3>Earning Reports</h3>
            <div><h3 className="value">5.44%</h3></div>
        </div>
        <Line options={options} data={data} />
      </div>
    ) 
};



// Main Dashboard Component
function Dashboard() {
    return (
        <div className="body--container">
            <div className="navbar--container">
                <Navbar />
            </div>

            <div className="content--container">
                <SearchBar />
                <div className="chart-container"> 
                <CustomBarChart  />
                <CustomBarChart2 />
                <CustomBarChart3 />
                <CustomBarChart4 />
                </div>
                <div className="chart--wrapper">
                    <div className="first">
                       <AreaChart style={{backgroundColor: '#caf0f8'}}/>
                    </div>
                     <div className="side--container">
                       <h2 className="side--text">Recent Patients</h2>
                        <div className="profile--1">
                            <div className="profile--textimg">
                                <div className="profile-img-container1">
                                    <img src="/images/man-face4.jpg" alt="Profile" />
                                </div>
                                <div className="profile--text">
                                    <h3 className="text" style={{color: '#000', fontWeight: 'bold'}}>John Doe</h3>
                                    <h3 className="side--num">+1 724 675 456</h3>
                                </div>
                            </div>
                            <span className="span--text">2:00 PM</span>
                        </div>

                        <span className="line"></span>

                        <div className="profile--1">
                            <div className="profile--textimg">
                                <div className="profile-img-container1">
                                    <img src="/images/man-face.jpg" alt="Profile" />
                                </div>
                                <div className="profile--text">
                                    <h3 className="text" style={{color: '#000', fontWeight: 'bold'}}>Hugo Lloris</h3>
                                    <h3 className="side--num">+1 768 675 234</h3>
                                </div>
                            </div>
                            <span className="span--text">1:00 PM</span>
                        </div> 

                        <span className="line"></span>

                        <div className="profile--1">
                            <div className="profile--textimg">
                                <div className="profile-img-container1">
                                    <img src="/images/man-face2.jpg" alt="Profile" />
                                </div>
                                <div className="profile--text">
                                    <h3 className="text" style={{color: '#000', fontWeight: 'bold'}}>Michael Owen</h3>
                                    <h3 className="side--num">+1 768 099 823</h3>
                                </div>
                            </div>
                            <span className="span--text">4:00 PM</span>
                        </div> 

                        <span className="line"></span>

                        <div className="profile--1">
                            <div className="profile--textimg">
                                <div className="profile-img-container1">
                                    <img src="/images/woman-face 1.jpg" alt="Profile" />
                                </div>
                                <div className="profile--text">
                                    <h3 className="text" style={{color: '#000', fontWeight: 'bold'}}>Amina Smith</h3>
                                    <h3 className="side--num">+1 768 675 876</h3>
                                </div>
                            </div>
                            <span className="span--text">2:00 PM</span>
                        </div> 

                        <span className="line"></span>

                        <div className="profile--1">
                            <div className="profile--textimg">
                                <div className="profile-img-container1">
                                    <img src="/images/woman-face4.jpg" alt="Profile" />
                                </div>
                                <div className="profile--text">
                                    <h3 className="text" style={{color: '#000', fontWeight: 'bold'}}>Alex Morgan</h3>
                                    <h3 className="side--num">+1 168 675 076</h3>
                                </div>
                            </div>
                            <span className="span--text">2:00 PM</span>
                        </div>           
                   </div>
               </div>
               <DashboardCard />
             <div className="appoint--time-container">
               <div className="appoint--time">
                  <div className="appoint-item">
                  <div style={{padding: '2rem', color: 'grey'}}>2 hrs later</div>
                    <div className="icon-line-container">
                    <FontAwesomeIcon icon={faSpinner} spin style={{backgroundColor: 'FF6600', width: '1.2rem', height: '1rem', borderRadius: '4rem'}} />
                   <div className="vertical-line-1"></div>
                 </div>
                 <div className="text-container">
                     <h3>Manhill Khan</h3>
                     <span>10:00am - 12:00pm</span>
                     </div>
                 </div>

                  <div className="appoint-item">
                    <div style={{padding: '2rem', color: 'grey'}}>1 hr ago</div>
                     <div className="icon-line-container">
                      <FontAwesomeIcon icon={faTimesCircle} style={{backgroundColor: 'FF0000', width: '1.2rem', height: '1rem', borderRadius: '4rem'}} />
                      <div className="vertical-line"></div>
                      </div>
                 <div className="text-container">
                      <h3>Alex Morgan</h3>
                      <span>13:00pm - 15:00pm</span>
                   </div>
                  </div>

                  <div className="appoint-item">
                    <div style={{padding: '2rem', color: 'grey'}}>2 hrs later</div>
                     <div className="icon-line-container">
                     <FontAwesomeIcon icon={faCheckCircle} style={{backgroundColor: '00712D', width: '1.2rem', height: '1rem', borderRadius: '4rem'}} />
                    <div className="vertical-line"></div>
                   </div>
                    <div className="text-container">
                      <h3>John Doe</h3>
                      <span>10:00am - 12:00pm</span>
                  </div>
                 </div>

                    <div className="appoint-item">
                        <div style={{padding: '2rem', color: 'grey'}}>5 hrs ago</div>
                        <div className="icon-line-container-2">
                       <FontAwesomeIcon icon={faSpinner} spin style={{backgroundColor: 'FF6600', width: '1.2rem', height: '1rem', borderRadius: '4rem'}} />
                      <div className="vertical-line-2"></div>
                    </div>
                  <div className="text-container">
                      <h3>David Beckham</h3>
                      <span>06:00am - 08:00am</span>
                  </div>
                  </div>

                    <div className="appoint-item">
                        <div style={{padding: '2rem', color: 'grey'}}>2 hrs ago</div>
                       <div className="icon-line-container-3">
                       <FontAwesomeIcon icon={faCheckCircle} style={{backgroundColor: '00712D', width: '1.2rem', height: '1rem', borderRadius: '4rem'}} />
                       <div className="vertical-line-3"></div>
                    </div>
                    <div className="text-container">
                        <h3>Amina Smith</h3>
                        <span>10:00am - 12:00pm</span>
                    </div>
                  </div>
             </div>
            </div>
            </div>
            </div>
    );
}

export default Dashboard;
