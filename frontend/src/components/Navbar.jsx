function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#2563eb",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>AI Resume Builder</h2>

      <div>
        <span>Powered by CrewAI</span>
      </div>
    </nav>
  );
}

export default Navbar;