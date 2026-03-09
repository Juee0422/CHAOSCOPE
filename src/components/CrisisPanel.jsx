import crisisData from "../data/crisisData";

function CrisisPanel() {

  

  return (

    <div style={{ marginTop: "40px" }}>

      <h2>Crisis Intelligence</h2>

      {crisisData.map((crisis, index) => (

        <div
          key={index}
          style={{
            background: "#1e1e1e",
            padding: "14px",
            borderRadius: "8px",
            marginBottom: "10px",
            display: "flex",
            justifyContent: "space-between"
          }}
        >

          <span>{crisis.name}</span>

          <span style={{ color: "#ff4d4d", fontWeight: "bold" }}>
            Risk {crisis.risk}
          </span>

        </div>

      ))}

    </div>

  );
}

export default CrisisPanel;