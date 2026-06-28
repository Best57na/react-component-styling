import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button variant="primary" />
        <Button variant="secondary" />
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert variant="error" message="This is error alert box" />
        <Alert variant="warning" message="This is warning alert box" />
        <Alert variant="info" message="This is info alert box" />
        <Alert variant="success" message="This is success alert box" />
      </div>
    </div>
  );
}

export default App;
