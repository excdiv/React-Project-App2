import React, {useState} from "react";
import '../DashboardCard/DashboardCard.css';
//import data from "../DashboardCard/data";

const DashboardCard = () => {

    return (
        <div className="app-container">
            <div className="table-section">
            <div className="main">
                <h2 className="main--text">Recent Transaction</h2>
                <h2 className="end--text">Today</h2>
                <span className="span" style={{}}>270005</span>
            </div>
            <table>
                <thead>
                    <tr className="top--tree">
                        <th>Id</th>
                        <th>Patient</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Amount</th>
                        <th>Method</th>
                    </tr>
                </thead>
                <tbody> 
                    <tr>
                        <td>1</td>
                        <td className="contact">Hugo Loris</td>
                        <td>Mar 12, 2022</td>
                        <td style={{color: '#00712D', backgroundColor: '#E0FBE2', borderRadius: '2rem'}}>Paid</td>
                        <td>1000</td>
                        <td>Cash</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td className="contact">Mauris Octor</td>
                        <td>Agus 12, 2023</td>
                        <td style={{color: '#00712D', backgroundColor: '#E0FBE2', borderRadius: '2rem'}}>Paid</td>
                        <td>2300</td>
                        <td>NHCF</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td className="contact">Micheal Owen</td>
                        <td>Jan 06, 2024</td>
                        <td style={{color: '#FF6600', backgroundColor: '#FFBF78', borderRadius: '2rem'}}>Pending</td>
                        <td>1200</td>
                        <td>Britarn</td>
                    </tr>
                    <tr>
                        <td>4</td>
                        <td className="contact">Amina Smith</td>
                        <td>Feb 18, 2025</td>
                        <td style={{color: '#FF0000', backgroundColor: '#FFC3C3', borderRadius: '2rem'}}>Cancel</td>
                        <td>1400</td>
                        <td>NHCF</td>
                    </tr>
                    <tr>
                        <td>5</td>
                        <td className="contact">Minhall Khan</td>
                        <td>Mar 13, 2022</td>
                        <td style={{color: '#FF6600', backgroundColor: '#FFBF78', borderRadius: '2rem' }}>Pending</td>
                        <td>1230</td>
                        <td>Cash</td>
                    </tr>
                </tbody>
            </table>
            </div>
        </div>
    )
}

export default DashboardCard