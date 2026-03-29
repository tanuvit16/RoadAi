function NotificationCard({ alert }) {
  return (
    <div className="card">
      <h3>{alert.type}</h3>
      <p><b>Severity:</b> {alert.severity}</p>
      <p><b>Confidence:</b> {alert.confidence}</p>
      <p><b>Location:</b> {alert.location}</p>
    </div>
  );
}

export default NotificationCard;
