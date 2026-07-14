export default function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#2874F0",
        color: "white",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
        fontSize: "20px",
      }}
    >
      <h2>🛒 Flipkart Store</h2>

      <div>
        <span style={{ marginRight: "20px" }}>Home</span>
        <span style={{ marginRight: "20px" }}>Products</span>
        <span style={{ marginRight: "20px" }}>Offers</span>
        <span>Contact</span>
      </div>
    </nav>
  );
}