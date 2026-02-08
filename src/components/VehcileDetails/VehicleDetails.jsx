import React from "react";
import { LuTruck } from "react-icons/lu";
import { FiUser } from "react-icons/fi";
import { LuMousePointer2 } from "react-icons/lu";
import { TbBrandSpeedtest } from "react-icons/tb";
import { MdOutlineLocalPhone } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";
import { FaBatteryQuarter } from "react-icons/fa";
import { LuFuel } from "react-icons/lu";
import { CiClock2 } from "react-icons/ci";

import "./VehicleDetails.scss";

import {
  convertDateAndTime,
  toCapitalized,
  toDecimalPlaces,
} from "../../utlities/utilities";
import ProgressBar from "../ProgressBar/ProgressBar";

function VehicleDetails({ selectedVehicle }) {
  const baseClass = "vehicle-details";

  return (
    <div className={baseClass}>
      <div className={`${baseClass}__vehicle_number`}>
        <LuTruck /> {selectedVehicle?.vehicleNumber}
      </div>
      <div className={`${baseClass}__driver_name`}>
        <FiUser /> {selectedVehicle?.driverName} • {toCapitalized(selectedVehicle?.status)}
      </div>

      <div className={`${baseClass}__details_container`}>
        <div>
          <label><LuMousePointer2 /> Status</label>
          <p>{toCapitalized(selectedVehicle?.status)}</p>
        </div>
        <div>
          <label><TbBrandSpeedtest /> Current Speed</label>
          <p>{selectedVehicle?.speed} mph</p>
        </div>
        <div>
          <label><FiUser /> Driver</label>
          <p>{selectedVehicle?.driverName}</p>
        </div>
        <div>
          <label><MdOutlineLocalPhone /> Phone</label>
          <p>{selectedVehicle?.driverPhone}</p>
        </div>
        <div>
          <label><CiLocationOn /> Destination</label>
          <p>{selectedVehicle?.destination}</p>
        </div>
        <div className={`${baseClass}__location`}>
          <label><LuMousePointer2 /> Location</label>
          <p>
            {toDecimalPlaces(selectedVehicle?.currentLocation?.lat, 6)},           
          </p>
          <p>
            {toDecimalPlaces(selectedVehicle?.currentLocation?.lng, 6)}
          </p>
        </div>
        <div>
          <label><FaBatteryQuarter /> Battery Level</label>
          <ProgressBar progress={selectedVehicle?.batteryLevel} />
        </div>
        <div>
          <label><LuFuel /> Fuel Level</label>
          <ProgressBar progress={selectedVehicle?.fuelLevel} />
        </div>
        <div>
          <label><CiClock2 /> Last Updated</label>
          <p>{convertDateAndTime(selectedVehicle?.lastUpdated)}</p>
        </div>
      </div>
    </div>
  );
}

export default VehicleDetails;
