import { useState } from "react";
import Form from "./Form";

function App() {

  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  function toggleForm() {
    setShowForm(!showForm);
  }

  function handleSubmit(value) {

    setTimeout(() => {
      setMessage("You entered: " + value);
    }, 1000);

    setShowForm(false);
  }

  return (
    <>
      <button onClick={toggleForm}>
        {showForm ? "Hide" : "Show"}
      </button>

      {showForm ? <Form onSubmit={handleSubmit} /> : null}

      <p>{message}</p>
    </>
  );
}

export default App;