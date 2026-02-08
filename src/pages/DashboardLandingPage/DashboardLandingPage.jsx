import React, { useEffect, useState } from "react";

import { on, off } from "../../services/service";

import "./DashboardLandingPage.scss";
import VehicleDetailsTable from "../../components/VehicleDetailsTable/VehicleDetailsTable";
import VehicleLiveUpdates from "../../components/VehicleLiveUpdates/VehicleLiveUpdates";

function DashboardLandingPage() {
  const baseClass = "dashboard-landing-page";

  const [isConnected, setIsConnected] = useState(false);
  const [vehicles, setVehicles] = React.useState([]);
  const [currentTimestamp, setCurrentTimestamp] = React.useState(null);
  const [selectedFilter, setSelectedFilter] = React.useState("All");
  const [filteredVehicles, setFilteredVehicles] = React.useState([]);

  const applyStatusFilter = (vehicles, filter) => {
    setSelectedFilter(filter);
    let vehiclesToDisplay = [];

    switch (filter) {
      case "Idle":
        vehiclesToDisplay = vehicles.filter((v) => v.status === "idle");
        setFilteredVehicles(vehiclesToDisplay);
        break;
      case "En Route":
        vehiclesToDisplay = vehicles.filter((v) => v.status === "en_route");
        setFilteredVehicles(vehiclesToDisplay);
        break;
      case "Delivered":
        vehiclesToDisplay = vehicles.filter((v) => v.status === "delivered");
        setFilteredVehicles(vehiclesToDisplay);
        break;
      default:
        vehiclesToDisplay = vehicles;
        setFilteredVehicles(vehiclesToDisplay);
    }
  };

  useEffect(() => {
    const connectedHandler = (connectionStatus) => {
      setIsConnected(connectionStatus);
    };

    const initialDataHandler = (data) => {
      const timestamp = new Date().toISOString();
      setCurrentTimestamp(timestamp);
      setVehicles(data);
      setFilteredVehicles(data);
    };

    const vehicleUpdateHandler = (data) => {
      const timestamp = new Date().toISOString();
      setCurrentTimestamp(timestamp);
      setVehicles(data);
      applyStatusFilter(data, selectedFilter);
    };

    on("connected", connectedHandler);
    on("initial_data", initialDataHandler);
    on("vehicle_update", vehicleUpdateHandler);

    return () => {
      off("connected", connectedHandler);
      off("initial_data", initialDataHandler);
      off("vehicle_update", vehicleUpdateHandler);
    };
  }, []);

  return (
    <div className={baseClass}>
      <header className={`${baseClass}__header`}>
        <h2>🚛 Fleet Tracking Dashboard</h2>
        <h4>Real-time vehicle monitoring • LogiNext Case Study</h4>
      </header>

      <div className={`${baseClass}__dashboard-layout`}>
        <VehicleLiveUpdates
          isConnected={isConnected}
          filteredVehicles={filteredVehicles}
          vehicles={vehicles}
          currentTimestamp={currentTimestamp}
          selectedFilter={selectedFilter}
          applyStatusFilter={applyStatusFilter}
        />
        <VehicleDetailsTable
          filteredVehicles={filteredVehicles}
          isConnected={isConnected}
        />
      </div>
    </div>
  );
}

export default DashboardLandingPage;
