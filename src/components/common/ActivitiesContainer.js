import React, { useState } from "react";
import ActivitiesButtons from "./ActivitiesButtons";
import ActivitiesTabs from "./ActivitiesTabs";

export default function ActivitiesContainer() {
  const [activities, setActivities] = useState([]);
  const [activeTab, setActiveTab] = useState("Activity");

  return (
    <div>
      <ActivitiesButtons
        onAddActivity={(data) => setActivities((prev) => [...prev, data])}
        activities={activities}
        activeTab={activeTab}
      />
      <ActivitiesTabs
        activities={activities}
        setActivities={setActivities}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
     
    </div>
  );
}
