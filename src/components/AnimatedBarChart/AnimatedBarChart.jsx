// src/AnimatedBarChart.js
import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend } from 'chart.js';

// Register required components for Chart.js
Chart.register(BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

function AnimatedBarChart() {
  // Initial data
  const initialData = {
    labels: ['January', 'February', 'March', 'April', 'May'],
    datasets: [
      {
        label: 'Sales',
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
        data: [30, 20, 50, 60, 70],
      },
    ],
  };

  // Set up state for data
  const [chartData, setChartData] = useState(initialData);

  // Function to randomly update data (simulate moving/animated bars)
  const updateChartData = () => {
    setChartData({
      ...chartData,
      datasets: [
        {
          ...chartData.datasets[0],
          data: chartData.datasets[0].data.map(() =>
            Math.floor(Math.random() * 100)
          ), // Generate random data for the chart
        },
      ],
    });
  };

  // Use useEffect to periodically update chart data
  useEffect(() => {
    const interval = setInterval(() => {
      updateChartData(); // Update chart data every 2 seconds
    }, 2000);

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [chartData]);

  return (
    <div>
      <h2>Total Patients</h2>
      <Bar
        data={chartData}
        options={{
          responsive: true,
          animation: {
            duration: 1000, // Animation duration (in milliseconds)
            easing: 'easeInOutQuart', // Animation easing effect
          },
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        }}
      />
    </div>
  );
}

export default AnimatedBarChart;
