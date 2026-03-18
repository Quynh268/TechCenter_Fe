import React from "react";

const Placeholder: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div style={{ backgroundColor: "#fff", padding: "24px", borderRadius: "8px" }}>
      <h2>{title}</h2>
      <p>Tính năng đang được phát triển.</p>
    </div>
  );
};

export default Placeholder;
