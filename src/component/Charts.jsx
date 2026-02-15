import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, LogarithmicScale, Tooltip } from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, LogarithmicScale, Tooltip);

export default function Charts({ country }) {
  const data = {
    labels: ["Area (km²)", "Population"],
    datasets: [
      {
        label: country.name.common,
        data: [country.area, country.population],
        backgroundColor: ["#46e596", "#4f46e5"],
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      y: {
        type: "logarithmic",
      },
    },
  };

  return (
    <div className="chart p-8 dark:bg-gradient-to-br from-card to-card/50 rounded-lg border border-primary/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      <Bar data={data} options={options} />
    </div>
  );
}
