import React, { useState } from "react";

function Home() {
  const [url, setUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [validity, setValidity] = useState("");
  const [shortLinks, setShortLinks] = useState([]);

  const handleShorten = () => {
    if (!url) return;

    const newLink = {
      code: shortCode || "my-link",
      original: url,
      validity: validity || 10,
    };

    setShortLinks([...shortLinks, newLink]);
    setUrl("");
    setShortCode("");
    setValidity("");
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "50px" }}>
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
          width: "600px",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#1976d2" }}>🔗 URL Shortener</h1>

        {/* Input Section */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Enter URL *"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            style={{ flex: 2, padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <input
            type="text"
            placeholder="Custom Short Code (optional)"
            value={shortCode}
            onChange={(e) => setShortCode(e.target.value)}
            style={{ flex: 1, padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <input
            type="number"
            placeholder="Validity (minutes)"
            value={validity}
            onChange={(e) => setValidity(e.target.value)}
            style={{ width: "120px", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <button
            onClick={handleShorten}
            style={{
              background: "#1976d2",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            SHORTEN
          </button>
        </div>

        {/* Shortened Links */}
        <div style={{ textAlign: "left" }}>
          <h3>Your Shortened Links</h3>
          {shortLinks.map((link, index) => (
            <div
              key={index}
              style={{
                background: "#f9f9f9",
                margin: "10px 0",
                padding: "15px",
                borderRadius: "6px",
                boxShadow: "0px 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              <a
                href={`http://localhost:3000/${link.code}`}
                target="_blank"
                rel="noreferrer"
                style={{ color: "#1976d2", fontWeight: "bold" }}
              >
                {`http://localhost:3000/${link.code}`}
              </a>
              <p style={{ margin: "5px 0", color: "#555" }}>
                Original: {link.original} | Validity: {link.validity} mins
              </p>
              <button
                onClick={() => navigator.clipboard.writeText(`http://localhost:3000/${link.code}`)}
                style={{
                  background: "white",
                  border: "1px solid #ccc",
                  padding: "5px 10px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                📋 Copy
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
