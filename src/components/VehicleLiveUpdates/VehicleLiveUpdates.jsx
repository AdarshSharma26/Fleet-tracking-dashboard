import React, { useState, useEffect } from "react";
import { FaWifi } from "react-icons/fa6";
import { CiWavePulse1 } from "react-icons/ci";
import { FiUsers } from "react-icons/fi";
import { HiArrowTrendingUp } from "react-icons/hi2";
import { MdOutlineAccessTime } from "react-icons/md";
import {toDecimalPlaces} from "../../utlities/utilities";
import "./VehicleLiveUpdates.scss";

function VehicleLiveUpdates({
  isConnected = false,
  vehicles = [],
  currentTimestamp = null,
  selectedFilter = "All",
  applyStatusFilter = () => {},
}) {
  const baseClass = "vehicle-live-updates";
  const [timeSinceUpdate, setTimeSinceUpdate] = useState(0);
  const [fleetStats, setFleetStats] = useState({
    totalFleet: 0,
    movingVehicles: 0,
    avgSpeed: 0,
    lastUpdate: "N/A",
  });

  const countAll = vehicles?.length || 0;
  const countIdle = vehicles?.filter((v) => v.status === "idle").length || 0;
  const countEnRoute =
    vehicles?.filter((v) => v.status === "en_route").length || 0;
  const countDelivered =
    vehicles?.filter((v) => v.status === "delivered").length || 0;

  const formatTimeSinceUpdate = (seconds) => {
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    return `${Math.floor(seconds / 3600)}h ago`;
  };

  useEffect(() => {
    const totalFleet = vehicles?.length || 0;
    const movingVehicles =
      vehicles?.filter((v) => v.status === "en_route").length || 0;
    const avgSpeed =
      vehicles?.reduce((acc, v) => acc + v.speed, 0) /
        (vehicles?.length || 1) || 0;
    const lastUpdate = currentTimestamp
      ? new Date(currentTimestamp).toLocaleTimeString("en-GB", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        })
      : "Never";

    setFleetStats({
      totalFleet,
      movingVehicles,
      avgSpeed,
      lastUpdate,
    });
  }, [vehicles, currentTimestamp]);

  useEffect(() => {
    const updateTimer = setInterval(() => {
      if (currentTimestamp) {
        const now = new Date().getTime();
        const lastUpdate = new Date(currentTimestamp).getTime();
        const diffInSeconds = Math.floor((now - lastUpdate) / 1000);
        setTimeSinceUpdate(diffInSeconds);
      }
    }, 1000);

    return () => clearInterval(updateTimer);
  }, [currentTimestamp]);

  return (
    <section className={`${baseClass}`}>
      {isConnected ? (
        <div className={`${baseClass}__live-updates-container`}>
          <p>
            <FaWifi /> Live Updates Active
          </p>
        </div>
      ) : (
        <div className={`${baseClass}__live-updates-container ${baseClass}__live-updates-container-loading`}>
          <p>Connecting...</p>
        </div>
      )}

      <div className={`${baseClass}__filter-container`}>
        <div className={`${baseClass}__filter-title`}>
          <CiWavePulse1 /> Filter by Status
        </div>
        <div className={`${baseClass}__filter-group`}>
          <button
            className={`${selectedFilter === "All" ? "active" : ""} status-button`}
            onClick={() => applyStatusFilter(vehicles, "All")}
          >
            {`All ( ${countAll} )`}
          </button>
          <button
            className={`${selectedFilter === "Idle" ? "active" : ""} status-button`}
            onClick={() => applyStatusFilter(vehicles, "Idle")}
          >
            {`Idle ( ${countIdle} )`}
          </button>
          <button
            className={`${selectedFilter === "En Route" ? "active" : ""} status-button`}
            onClick={() => applyStatusFilter(vehicles, "En Route")}
          >
            {`En Route ( ${countEnRoute} )`}
          </button>
          <button
            className={`${selectedFilter === "Delivered" ? "active" : ""} status-button`}
            onClick={() => applyStatusFilter(vehicles, "Delivered")}
          >
            {`Delivered ( ${countDelivered} ) `}
          </button>
        </div>
      </div>

      <div className={`${baseClass}__fleet-stats-container`}>
        <div className={`fleet-stats-title`}>
          <MdOutlineAccessTime /> Fleet Statistics
        </div>
        <div className={`stats-grid`}>
          <div>
            <h3>{fleetStats.totalFleet}</h3>
            <p>
              <FiUsers /> TOTAL FLEET
            </p>
          </div>

          <div>
            <h3>{toDecimalPlaces(fleetStats.avgSpeed, 2)}</h3>
            <p>
              <HiArrowTrendingUp /> AVG SPEED
            </p>
          </div>

          <div>
            <h3>{fleetStats.movingVehicles}</h3>
            <p>
              <CiWavePulse1 /> MOVING
            </p>
          </div>
          <div>
            <h3>{fleetStats.lastUpdate}</h3>
            <p>
              <MdOutlineAccessTime /> LAST UPDATE
            </p>
          </div>
        </div>
        <div className="last-update-info">
          <p>
            <MdOutlineAccessTime />
            {currentTimestamp &&
              `Updated ${formatTimeSinceUpdate(timeSinceUpdate)} • ${`Next update in ~ ${3 - (timeSinceUpdate / 60).toFixed(0)} minutes`}`}
          </p>
        </div>
      </div>
    </section>
  );
}

export default VehicleLiveUpdates;
