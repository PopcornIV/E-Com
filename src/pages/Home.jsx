import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container" style={{ textAlign: "center" }}>
          <h1>Brew Better. Live Better.</h1>
          <p style={{ maxWidth: "600px", margin: "1rem auto" }}>
            Meet <strong>Aurora Roast</strong>: ethically sourced, organic coffee
            beans. Smooth chocolate notes, a hint of citrus, and a clean finish —
            fuel your focus.
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <Link className="btn btn-primary" to="/product">
              Get 15% Off First Order
            </Link>
          </div>

          {/* Coffee Image */}
          <div style={{ marginTop: "2rem" }}>
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
              alt="Coffee cup"
              style={{
                maxWidth: "600px",
                width: "100%",
                borderRadius: "16px",
                boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
              }}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section">
        <div className="container grid-3">
          <div className="card">
            <h3>🌱 Ethically Sourced</h3>
            <p>Supporting farmers with fair-trade practices and sustainability.</p>
          </div>
          <div className="card">
            <h3>🔥 Freshly Roasted</h3>
            <p>Beans roasted weekly to bring out vibrant flavors in every cup.</p>
          </div>
          <div className="card">
            <h3>☕ Barista Approved</h3>
            <p>Trusted by local cafés, crafted for home brewers worldwide.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section" style={{ background: "var(--clr-accent)" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>
            Loved by Coffee People
          </h2>
          <div className="grid-3">
            <div className="card">
              <p>"Barista-level at home. The flavor is unbeatable!"</p>
               <div className="stars">⭐⭐⭐⭐⭐</div>
              <strong>— Jason</strong>
            </div>
            <div className="card">
              <p>
                "The freshness is amazing. You can taste the difference in every
                sip."
              </p>
               <div className="stars">⭐⭐⭐⭐⭐</div>
              <strong>— Maria</strong>
            </div>
            <div className="card">
              <p>
                "Finally found beans that match the quality of my local café."
              </p>
               <div className="stars">⭐⭐⭐⭐</div>
              <strong>— Aisha</strong>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
