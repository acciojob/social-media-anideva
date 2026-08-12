import React, { useState } from "react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  const handleRefresh = () => {
    setNotifications([
      "Aniket liked your post",
      "Rahul commented on your post",
      "Priya created a new post",
    ]);
  };

  return (
    <div>
      <h2>Notifications</h2>

      <button className="button" onClick={handleRefresh}>
        Refresh Notifications
      </button>

      <section className="notificationsList">
        {notifications.map((notification, index) => (
          <div key={index}>
            {notification}
          </div>
        ))}
      </section>
    </div>
  );
};

export default Notifications;