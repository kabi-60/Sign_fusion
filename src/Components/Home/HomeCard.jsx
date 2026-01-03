import React from "react";

const HomeCard = ({ title, message }) => {
  return (
    <div
      style={{
        width: "320px",
        border: "4px solid #2B788B",
        backgroundColor: "#fff",
        padding: "1.5rem",
        boxShadow: "10px 10px 0 #2B788B",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "1rem",
          borderBottom: "2px solid #000",
          paddingBottom: "1rem",
        }}
      >
        <div
          style={{
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#2B788B",
            padding: "0.5rem",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            style={{ height: "1.5rem", width: "1.5rem", fill: "#fff" }}
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 
                     10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
          </svg>
        </div>
        <div
          style={{
            fontWeight: 900,
            color: "#000",
            fontSize: "1.5rem",
            textTransform: "uppercase",
          }}
        >
          {title}
        </div>
      </div>

      {/* Message */}
      <div
        style={{
          marginTop: "1rem",
          color: "#000",
          fontSize: "0.9rem",
          lineHeight: "1.4",
          borderBottom: "2px solid #000",
          paddingBottom: "1rem",
          fontWeight: 600,
        }}
      >
        {message}
      </div>

   
    </div>
  );
};

export default HomeCard;
