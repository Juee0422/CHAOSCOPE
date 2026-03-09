function AlertBanner({ alerts }) {

  const highestRisk = alerts.reduce((max, alert) =>
    alert.probability > max.probability ? alert : max
  );

  if (highestRisk.probability < 65) return null;

  return (
    <div
      style={{
        background: "#ff4d4d",
        color: "white",
        padding: "12px 20px",
        borderRadius: "8px",
        marginBottom: "25px",
        fontWeight: "600"
      }}
    >
      ⚠ GLOBAL ALERT — {highestRisk.title} risk rising ({highestRisk.probability}%)
    </div>
  );
}

export default AlertBanner;
