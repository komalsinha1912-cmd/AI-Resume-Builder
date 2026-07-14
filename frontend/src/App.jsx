import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const cleanMarkdown = (text) => {
    if (!text) return "";

    return text
      .replace(/```markdown/g, "")
      .replace(/```/g, "")
      .trim();
  };

  const generateResume = async () => {
    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/generate-resume"
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to connect to backend");
    } finally {
      setLoading(false);
    }
  };

  const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  marginBottom: "20px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  lineHeight: "1.8",
  color: "#222",
};
  const headingStyle = {
  color: "#111827",
};

  return (
    <div
      style={{
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#2563eb",
          }}
        >
          AI Resume Builder
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "gray",
            marginBottom: "25px",
          }}
        >
          Generate ATS-Friendly Resume using CrewAI
        </p>

        <div style={{ textAlign: "center" }}>
          <button
            onClick={generateResume}
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              padding: "12px 24px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Generate Resume
          </button>
        </div>

        {loading && (
          <h3
            style={{
              textAlign: "center",
              marginTop: "20px",
            }}
          >
            Generating Resume...
          </h3>
        )}

        {result && (
          <>
            <div style={cardStyle}>
              <h2 style={headingStyle}>📄 Resume</h2>
              <ReactMarkdown>
                {cleanMarkdown(result.resume)}
              </ReactMarkdown>
            </div>

            <div style={cardStyle}>
              <h2 style={headingStyle}>📊 ATS Report</h2>
              <ReactMarkdown>
                {cleanMarkdown(result.ats_report)}
              </ReactMarkdown>
            </div>

            <div style={cardStyle}>
              <h2 style={headingStyle}>💡 Improvement Plan</h2>
              <ReactMarkdown>
                {cleanMarkdown(result.improvement_plan)}
              </ReactMarkdown>
            </div>
            </>
        )}
      </div>
    </div>
  );
}

export default App;