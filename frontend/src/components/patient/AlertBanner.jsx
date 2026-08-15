import ErrorIcon from "@mui/icons-material/Error";
import "../../styles/patient/AlertBanner.css";

export default function AlertBanner({ status }) {
  if (status !== "EMERGENCY") return null;

  return (
    <div className="patient-alert-banner">
      <ErrorIcon className="patient-alert-banner-icon" />

      <span className="patient-alert-banner-text">
        EMERGENCY DETECTED! Immediate attention required.
      </span>
    </div>
  );
}