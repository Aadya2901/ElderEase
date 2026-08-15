import { colors } from "../../styles/colors";
import PsychologyIcon from "@mui/icons-material/Psychology";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import BoltIcon from "@mui/icons-material/Bolt";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import "../../styles/patient/AIInsightsCard.css";

export default function AIInsightsCard({
  riskLevel,
  explanation,
  medical,
  actions,
}) {
  const getRiskStyles = () => {
    if (riskLevel === "HIGH") {
      return {
        bg: colors.status.dangerBg,
        color: colors.status.danger,
      };
    }

    if (riskLevel === "MEDIUM") {
      return {
        bg: colors.status.warningBg,
        color: colors.status.warning,
      };
    }

    return {
      bg: colors.status.successBg,
      color: colors.status.success,
    };
  };

  const riskStyle = getRiskStyles();

  const getRiskIcon = () => {
    if (riskLevel === "HIGH") {
      return <ErrorIcon style={{ color: colors.status.danger }} />;
    }

    if (riskLevel === "MEDIUM") {
      return <WarningIcon style={{ color: colors.status.warning }} />;
    }

    return <CheckCircleIcon style={{ color: colors.status.success }} />;
  };

  const iconStyle = { fontSize: "18px" };

  return (
    <div
      className={`patient-ai-insights-card ${
        riskLevel === "HIGH" ? "patient-risk-high" : ""
      }`}
      style={{
        background: colors.background.card,
        boxShadow: colors.ui.shadowCard,
        borderLeft:
          riskLevel === "HIGH"
            ? `4px solid ${colors.status.danger}`
            : "none",
      }}
    >
      {/* 🧠 AI TAG */}
      <div
        className="patient-ai-tag"
        style={{ color: colors.brand.secondary }}
      >
        <PsychologyIcon style={iconStyle} />
        SMART HEALTH ANALYSIS
      </div>

      {/* TITLE */}
      <h3 className="patient-ai-insights-title">
        🧠 Health Risk Analysis
      </h3>

      <div
        className="patient-ai-description"
        style={{ color: colors.text.muted }}
      >
        Based on real-time patient vitals
      </div>

      {/* 🔴 RISK LEVEL */}
      <div className="patient-ai-risk-level">
        {getRiskIcon()}

        <span
          className="patient-ai-risk-badge"
          style={{
            background: riskStyle.bg,
            color: riskStyle.color,
          }}
        >
          {riskLevel}
        </span>
      </div>

      <div
        className="patient-ai-status"
        style={{ color: colors.text.muted }}
      >
        Live monitoring active
      </div>

      {/* 🧠 EXPLANATION */}
      <div className="patient-ai-section">
        <div className="patient-ai-section-heading">
          <PsychologyIcon style={iconStyle} />
          <strong>Assessment</strong>
        </div>

        <p
          className="patient-ai-section-text"
          style={{ color: colors.text.secondary }}
        >
          {explanation || "Analyzing current vitals..."}
        </p>
      </div>

      {/* 🏥 MEDICAL */}
      <div className="patient-ai-section">
        <div className="patient-ai-section-heading">
          <LocalHospitalIcon style={iconStyle} />
          <strong>Medical Insight</strong>
        </div>

        <p
          className="patient-ai-section-text"
          style={{ color: colors.text.secondary }}
        >
          {medical || "Generating medical insights..."}
        </p>
      </div>

      {/* ⚡ ACTIONS */}
      <div>
        <div className="patient-ai-section-heading">
          <BoltIcon style={iconStyle} />
          <strong>Recommended Actions</strong>
        </div>

        <ul className="patient-ai-actions">
          {(actions?.length
            ? actions
            : ["Analyzing recommendations..."]
          ).map((act, i) => (
            <li key={i}>{act}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}