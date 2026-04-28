import React from "react";
import { useNavigate } from "react-router-dom";
import Assets from "../../assets";
import Strings from '../../utils/strings';
import "./styles.scss";
const HelpAndSupport = () => {

  const navigate = useNavigate();

  const helpSupport = [
    {
      icon: Assets.Icons.help_login,
      title: Strings.login,
      description: Strings.loginDescription
    },
    {
      icon: Assets.Icons.help_dashboard,
      title: Strings.dashboard,
      description: Strings.dashboardDescription
    },
    {
      icon: Assets.Icons.help_datasource,
      title: Strings.dataSource,
      description: Strings.dataSourceDescription
    },
    {
      icon: Assets.Icons.help_replication,
      title: Strings.replication,
      description: Strings.replicationDescription
    },
    {
      icon: Assets.Icons.help_reports,
      title: Strings.reports,
      description: Strings.reportsDescription
    }
  ]

  const onClickCard = (title) => {
    navigate('/main/help-support-view', { state: { title } })
  }

  return (
    <>
      <label className="help-support-title">{Strings.helpAndSupport}</label>

      <div className="help-support-card-list">
        {helpSupport.map((it, index) => (
          <div key={`${index + 1}`} className="help-support-card" onClick={() => onClickCard(it.title)}>
            <img src={it.icon} alt={`${it.title}_${index}`} className="help-icon" /><br />
            <label className="help-title">{it.title}</label><br />
            <label className="help-description">{it.description}</label>
          </div>
        ))}
      </div>

    </>
  );
};

export default HelpAndSupport;
