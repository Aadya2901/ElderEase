import "../../styles/patient/HealthSummary.css";

export default function HealthSummary({ score, warnings, emergencies }) {
  return (
    <div className="patient-health-summary">

      {/* Score Circle */}
      <div className="patient-health-score-circle">
        {score}
      </div>

      {/* Stats */}
      <div className="patient-health-summary-stats">
        <p>
          <b>Health Score:</b> {score}/100
        </p>

        <p>
          ⚠ Warnings: {warnings}
        </p>

        <p>
          🚨 Emergencies: {emergencies}
        </p>
      </div>

    </div>
  );
}