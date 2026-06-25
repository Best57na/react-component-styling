import Button from "./components/Button";
import Alert from "./components/Alert";
import "./App.css";

function App() {
  return (
    <div className="App" style={{ textAlign: "left", maxWidth: "600px", margin: "0 auto", padding: "40px 20px" }}>
      <h1 style={{ color: "#0055ff", fontSize: "28px", fontWeight: "700", margin: "0 0 20px 0" }}>Buttons</h1>
      <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "0 0 40px 0" }} />

      <div className="button-components-section" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {/* Render ตัว Button 2 แบบ */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <span style={{ width: "160px", fontSize: "14px", color: "#1e293b", fontWeight: "500" }}>Primary</span>
          <Button variant="primary">Large</Button>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <span style={{ width: "160px", fontSize: "14px", color: "#1e293b", fontWeight: "500" }}>Secondary</span>
          <Button variant="secondary">Large</Button>
        </div>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "40px 0" }} />

      <h1 style={{ color: "#0055ff", fontSize: "28px", fontWeight: "700", margin: "0 0 20px 0" }}>Alert Component</h1>
      <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "0 0 40px 0" }} />

      <div className="alert-components-section" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {/* Render ตัว Alert 4 แบบ */}
        <Alert variant="error">This is error alert box</Alert>
        <Alert variant="warning">This is warning alert box</Alert>
        <Alert variant="info">This is info alert box</Alert>
        <Alert variant="success">This is success alert box</Alert>
      </div>
    </div>
  );
}

export default App;


