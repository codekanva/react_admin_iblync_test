import Assets from "../../assets";
import { hexToRgb } from "../../utils";
import "./styles.scss";

const DashboardCard = ({ count, color, description, className, icon, onClick }) => {

  const onClickCard = () => {
    if (onClick) {
      onClick()
    }
  }

  return (
    <div className={`dashboard-container ${className}`} onClick={() => onClickCard()}>
      <div
        className={`top-corner-container`}
        style={{
          backgroundColor: hexToRgb(color, 0.1),
        }}
      >
        {
          icon === 'mutations' ? <Assets.SVG.TickCircle color={color} /> : <img src={icon} className="dashboard-icon" />
        }

      </div>

      <div className="dashboard-card-text-container">
        <label
          className={`dashboard-card-label ${onClick && 'cursor-pointer'}`}
          style={{
            color,
          }}
        >
          {count}
        </label>
        <div className="dashboard-card-bottom-container">
          <label className={`dashboard-card-description ${onClick && 'cursor-pointer'}`}>{description}</label>
          {/* <Assets.SVG.ArrowUp color={color} /> */}
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
