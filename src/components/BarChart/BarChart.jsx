import { Bar } from "react-chartjs-2";
import {Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, plugins,} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, plugins);

export const BarChart = () => {

    const options = {
        reponsive: true,
        plugins: {
            Legend: {
                position: "bottom"
            },
            Title: {
                display: true,
                text: "Patients"
            }
        }
    };

    const data = {
        labels: ["Jan", "Feb", "March", "Apiril", "May", "June", "July", "August"],
        datasets: [
            {
                label: "Rate",
                data: [30, 40, 55, 60, 65, 70, 75, 80],
                backgroundColor: "#6A9C89",
                borderColor: "#6A9C89",
                borderWidth: 1,
            },
        ],
    };
    return <Bar options={options} data={data} />
}