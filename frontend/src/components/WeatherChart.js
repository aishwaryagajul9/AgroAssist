import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const WeatherChart = ({ data }) => {
  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data}>
          <XAxis dataKey="time" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="#ffcc00"
            strokeWidth={4}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeatherChart;