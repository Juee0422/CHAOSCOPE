import { RadialBarChart, RadialBar } from "recharts";
import crisisData from "../data/crisisData";

function RiskGauge() {

  const totalRisk = crisisData.reduce(
    (sum, crisis) => sum + crisis.risk,
    0
  );

  const globalRisk = Math.round(totalRisk / crisisData.length);

  const data = [
    {
      name: "Global Risk",
      value: globalRisk,
      fill: "#ff4d4d"
    }
  ];

  return (

    <div style={{ marginTop: "30px", textAlign: "center" }}>

      <h2>Global Risk Index</h2>

      <RadialBarChart
        width={300}
        height={200}
        cx="50%"
        cy="100%"
        innerRadius="70%"
        outerRadius="100%"
        barSize={20}
        data={data}
        startAngle={180}
        endAngle={0}
      >

        <RadialBar
          minAngle={15}
          background
          clockWise
          dataKey="value"
        />

      </RadialBarChart>

      <h1 style={{ marginTop: "-40px", color: "#ff4d4d" }}>
        {globalRisk}
      </h1>

      <p style={{ color: "#aaa" }}>
        GLOBAL RISK LEVEL
      </p>

    </div>

  );
}

export default RiskGauge;