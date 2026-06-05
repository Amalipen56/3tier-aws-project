import { useState, useEffect } from "react";
import "./App.css";

const API_URL = process.env.REACT_APP_API_URL || "http://44.207.14.87:5000";

function App() {
  const [apiStatus, setApiStatus] = useState("checking...");
  const [dbStatus, setDbStatus] = useState("checking...");
  const [pgVersion, setPgVersion] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Test API health
    fetch(`${API_URL}/health`)
      .then((res) => res.json())
      .then((data) => setApiStatus(data.status))
      .catch(() => setApiStatus("unreachable"));

    // Test DB connection
    fetch(`${API_URL}/db-test`)
      .then((res) => res.json())
      .then((data) => {
        setDbStatus(data.status);
        if (data.postgres_version) {
          setPgVersion(data.postgres_version.split(" ").slice(0, 2).join(" "));
        }
      })
      .catch(() => setDbStatus("unreachable"))
      .finally(() => setLoading(false));
  }, []);

  const StatusBadge = ({ status }) => (
    <span style={{
      display: "inline-block",
      padding: "4px 12px",
      borderRadius: "20px",
      fontSize: "13px",
      fontWeight: "500",
      background: status === "ok" || status === "connected" ? "#e1f5ee" : "#faece7",
      color: status === "ok" || status === "connected" ? "#085041" : "#712b13",
    }}>
      {status}
    </span>
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8f9fa",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "system-ui, sans-serif",
      padding: "20px",
    }}>
      <div style={{ maxWidth: "520px", width: "100%" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "600", color: "#1c2833", margin: "0 0 8px" }}>
            3-Tier AWS Project
          </h1>
          <p style={{ color: "#5d6d7e", fontSize: "15px", margin: 0 }}>
            React · Flask · PostgreSQL · Terraform
          </p>
        </div>

        {/* Status cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>

          {/* Tier 1 */}
          <div style={{ background: "#fff", border: "0.5px solid #e0e0e0", borderRadius: "12px", padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <p style={{ margin: "0 0 3px", fontWeight: "500", color: "#1c2833", fontSize: "15px" }}>
                  Tier 1 — Frontend
                </p>
                <p style={{ margin: 0, fontSize: "13px", color: "#5d6d7e" }}>
                  React · S3 · CloudFront
                </p>
              </div>
              <StatusBadge status="ok" />
            </div>
          </div>

          {/* Tier 2 */}
          <div style={{ background: "#fff", border: "0.5px solid #e0e0e0", borderRadius: "12px", padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <p style={{ margin: "0 0 3px", fontWeight: "500", color: "#1c2833", fontSize: "15px" }}>
                  Tier 2 — API
                </p>
                <p style={{ margin: 0, fontSize: "13px", color: "#5d6d7e" }}>
                  Python Flask · EC2 · ALB
                </p>
              </div>
              {loading ? <span style={{ fontSize: "13px", color: "#888" }}>checking...</span> : <StatusBadge status={apiStatus} />}
            </div>
          </div>

          {/* Tier 3 */}
          <div style={{ background: "#fff", border: "0.5px solid #e0e0e0", borderRadius: "12px", padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <p style={{ margin: "0 0 3px", fontWeight: "500", color: "#1c2833", fontSize: "15px" }}>
                  Tier 3 — Database
                </p>
                <p style={{ margin: 0, fontSize: "13px", color: "#5d6d7e" }}>
                  PostgreSQL · RDS · Private subnet
                  {pgVersion && ` · ${pgVersion}`}
                </p>
              </div>
              {loading ? <span style={{ fontSize: "13px", color: "#888" }}>checking...</span> : <StatusBadge status={dbStatus} />}
            </div>
          </div>

        </div>

        {/* Infrastructure info */}
        <div style={{ background: "#fff", border: "0.5px solid #e0e0e0", borderRadius: "12px", padding: "18px 20px" }}>
          <p style={{ margin: "0 0 12px", fontWeight: "500", color: "#1c2833", fontSize: "14px" }}>
            Infrastructure
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              ["Cloud", "AWS (us-east-1)"],
              ["IaC", "Terraform"],
              ["VPC", "Custom — 4 subnets"],
              ["CI/CD", "GitHub Actions"],
            ].map(([label, value]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                <span style={{ color: "#5d6d7e" }}>{label}</span>
                <span style={{ color: "#1c2833", fontWeight: "500" }}>{value}</span>
              </div>
            ))}
          </div>
        </div>

        <p style={{ textAlign: "center", fontSize: "12px", color: "#aaa", marginTop: "20px" }}>
          Built by Amali Emmanuel · amaliemmanuel40@gmail.com
        </p>

      </div>
    </div>
  );
}

export default App;