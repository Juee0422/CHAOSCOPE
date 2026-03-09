import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function RiskTrendChart() {

  const data = [
    { day: "Mon", risk: 65 },
    { day: "Tue", risk: 67 },
    { day: "Wed", risk: 70 },
    { day: "Thu", risk: 69 },
    { day: "Fri", risk: 72 },
    { day: "Sat", risk: 74 },
    { day: "Sun", risk: 71 }
  ];

  return (

    <div style={{ marginTop: "40px" }}>

      <h2>Global Risk Trend</h2>

      <ResponsiveContainer width="100%" height={250}>

        <LineChart data={data}>

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="risk"
            stroke="#ff4d4d"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );
}

export default RiskTrendChart;