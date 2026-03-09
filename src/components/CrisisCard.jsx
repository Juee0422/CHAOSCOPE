function CrisisCard({ title, source, url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="card"
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <h3 style={{ fontSize: "18px", marginBottom: "10px" }}>
        {title}
      </h3>

      <p style={{ fontSize: "13px", color: "#9aa4b2" }}>
        Source • {source}
      </p>
    </a>
  );
}

export default CrisisCard;