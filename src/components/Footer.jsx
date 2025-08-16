export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:"1rem"}}>
        <div>© {new Date().getFullYear()} Aurora Coffee Co.</div>
        <div>Organic • Fair Trade • Small Batch</div>
      </div>
    </footer>
  );
}
