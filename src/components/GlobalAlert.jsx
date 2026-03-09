function GlobalAlert({ risk }) {

  if (risk < 70) {
    return null;
  }

  return (
    <div
      style={{
        background: "#ff4d4d",
        color: "white",
        padding: "12px",
        textAlign: "center",
        fontWeight: "bold",
        marginBottom: "20px",
        borderRadius: "6px"
      }}
    >
      ⚠ GLOBAL ALERT — Global Instability Risk Rising ({risk})
      <div className="alert-pulse"></div>
    </div>
 );
}

export default GlobalAlert;