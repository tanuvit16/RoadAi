function Complaint() {
  return (
    <div className="page complaint-page">
      <div className="complaint-card">

        <div className="complaint-header">
          <h1>Raise a Road Damage Complaint</h1>
          <p>
            Citizens can report road damage by uploading images and
            providing accurate location details. This enables authorities
            to prioritize repairs and improve road safety.
          </p>
        </div>

        <form className="complaint-form">

          <div className="form-group">
            <label>Road Damage Image</label>
            <input type="file" />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              placeholder="Describe the road issue (pothole, crack, severity, etc.)"
            ></textarea>
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              placeholder="Enter road name, city, or GPS coordinates"
            />
          </div>

          <button className="lux-btn primary submit-btn" type="submit">
            Submit Complaint
          </button>

        </form>
      </div>
    </div>
  );
}

export default Complaint;
