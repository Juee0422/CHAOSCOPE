import { useEffect, useState } from "react";

function LiveStatus() {

  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        marginTop: "10px",
        marginBottom: "30px",
        color: "#9aa4b2",
        fontSize: "14px"
      }}
    >
      <span style={{ color: "#4ade80", fontWeight: "600" }}>
        ● LIVE
      </span>{" "}
      Monitoring 1200+ sources · Last update: {seconds}s ago
    </div>
  );
}

export default LiveStatus;