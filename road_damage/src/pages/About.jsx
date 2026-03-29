function About() {
  return (
    <div className="about-enterprise">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <span className="about-eyebrow">ABOUT THE PLATFORM</span>
          <h1>
            Building Smarter Roads
            <span> with Artificial Intelligence</span>
          </h1>
          <p>
            This platform applies advanced computer vision and
            deep learning to transform how road infrastructure
            is monitored, maintained, and prioritized at scale.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="about-section">
        <div className="about-split">
          <div>
            <h2>Our Mission</h2>
            <p>
              Road maintenance today is largely reactive — damage is
              identified late, repairs are delayed, and safety risks
              increase. Our mission is to shift cities toward
              proactive, AI-driven infrastructure management.
            </p>
          </div>

          <div className="about-highlight">
            <p>
              <b>Vision:</b> Enable authorities to detect, understand,
              and resolve road damage before it becomes dangerous.
            </p>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="about-section alt">
        <h2>Technology Foundation</h2>

        <div className="about-tech-grid">
          <div className="about-tech">
            <h4>Computer Vision (CNN)</h4>
            <p>
              Convolutional Neural Networks analyze road images
              to detect cracks, potholes, and surface defects.
            </p>
          </div>

          <div className="about-tech">
            <h4>Severity Intelligence</h4>
            <p>
              Each detected defect is scored and classified
              to reflect urgency and potential safety risk.
            </p>
          </div>

          <div className="about-tech">
            <h4>Geo-Spatial Mapping</h4>
            <p>
              GPS data links damage to precise locations,
              enabling accurate tracking and response.
            </p>
          </div>

          <div className="about-tech">
            <h4>Priority Alerting</h4>
            <p>
              Alerts are automatically ranked so critical
              road issues are addressed first.
            </p>
          </div>
        </div>
      </section>

      {/* ARCHITECTURE FLOW */}
<section className="about-section">
  <h2>System Architecture Flow</h2>

  <div className="architecture-flow">
    <div className="arch-step">Image & GPS Input</div>
    <div className="arch-line" />
    <div className="arch-step">Preprocessing Pipeline</div>
    <div className="arch-line" />
    <div className="arch-step">CNN Damage Detection</div>
    <div className="arch-line" />
    <div className="arch-step">Severity Scoring</div>
    <div className="arch-line" />
    <div className="arch-step highlight">Priority Alert Dashboard</div>
  </div>
</section>

{/* METRICS */}
<section className="metrics-section">
  <div className="metrics-grid">
    <div className="metric">
      <h3>94%</h3>
      <p>Detection Accuracy</p>
    </div>
    <div className="metric">
      <h3>3×</h3>
      <p>Faster Response Time</p>
    </div>
    <div className="metric">
      <h3>10K+</h3>
      <p>Images Analyzed</p>
    </div>
    <div className="metric">
      <h3>Smart Cities</h3>
      <p>Government Ready</p>
    </div>
  </div>
</section>

{/* AUTHORITY */}
<section className="authority-section">
  <h2>Designed for Authorities</h2>
  <p>
    Built to support smart city initiatives, public safety departments,
    and road maintenance authorities with actionable AI insights.
  </p>

  <div className="authority-tags">
    <span>Smart City Mission</span>
    <span>AI Infrastructure</span>
    <span>Public Safety</span>
    <span>Government Deployment</span>
  </div>
</section>


      {/* IMPACT */}
      <section className="about-impact">
        <h2>Real-World Impact</h2>
        <p>
          By enabling early detection and intelligent prioritization,
          this system helps reduce accidents, lower maintenance costs,
          optimize resource allocation, and support the development
          of safer, smarter cities.
        </p>
      </section>

    </div>
  );
}

export default About;
