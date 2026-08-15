import "../../styles/patient/VitalCard.css";

export default function VitalCard({ title, value, unit, icon, style }) {
  return (
    <div
      className="patient-vital-card"
      style={style}
    >
      {/* LEFT */}
      <div className="patient-vital-card__info">
        <p className="patient-vital-card__title">
          {title}
        </p>

        <h2 className="patient-vital-card__value">
          {value}{" "}
          <span className="patient-vital-card__unit">
            {unit}
          </span>
        </h2>
      </div>

      {/* RIGHT ICON */}
      <div className="patient-vital-card__icon">
        {icon}
      </div>
    </div>
  );
}