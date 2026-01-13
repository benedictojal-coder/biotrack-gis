import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Registering the components Chart.js needs to render a Line chart
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const TrendChart = ({ speciesName }) => {
  // This generates dummy data points for the graph
  const data = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: `${speciesName} Population`,
        data: [65, 59, 80, 81], // Sample data points
        borderColor: 'rgb(37, 99, 235)', // A clean blue color
        backgroundColor: 'rgba(37, 99, 235, 0.5)',
        tension: 0.3, // Makes the line slightly curved
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Hiding the legend to keep the sidebar clean
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return <Line data={data} options={options} />;
};

export default TrendChart;