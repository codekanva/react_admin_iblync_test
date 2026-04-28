import React from "react";
import Assets from "../../assets";
import "./styles.scss";

const NotificationList = ({ }) => {

  const list = [
    {
      id: 1,
      title: 'Lorem Ipsum is simply dummy text of the...'
    },
    {
      id: 2,
      title: 'Lorem Ipsum is simply dummy text of the...'
    },
    {
      id: 3,
      title: 'Lorem Ipsum is simply dummy text of the...'
    },
    {
      id: 4,
      title: 'Lorem Ipsum is simply dummy text of the...'
    },
    {
      id: 5,
      title: 'Lorem Ipsum is simply dummy text of the...'
    }
  ]

  return (
    <div className="notification-list-container mb-5">
      {
        list.map((it, index) => {
          return (
            <>
              <div key={`${index}`} className="notification-item">
                <label>{it.title}</label><br />
                <img src={Assets.Icons.notification_icon} alt="notification_icon" className="notification-icon" />
              </div>
              <hr />
            </>
          )
        })
      }
    </div>
  );
};

export default NotificationList;
