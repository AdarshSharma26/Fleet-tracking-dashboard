import React , {useState} from "react";
import {
  toCapitalized,
  convertDateAndTime,
  toDecimalPlaces,
} from "../../utlities/utilities";
import "./VehicleDetailsTable.scss";
import Chip from "../Chip/Chip";
import Modal from "../Modal/Modal";
import VehicleDetails from "../VehcileDetails/VehicleDetails";

function VehicleDetailsTable({ filteredVehicles, isConnected }) {
  const baseClass = "vehicle-details-table";

  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getVehicleDetails = (vehicleId) => {
    const vehicle = filteredVehicles.find((v) => v.id === vehicleId);
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };


  return (
    <section className={baseClass}>
      <div className={`${baseClass}__vehicles-container`}>
        <div className={`${baseClass}__title`}>
          <h3>Vehicles ({filteredVehicles.length})</h3>
          {isConnected && <p>Live</p>}
        </div>
        <div className={`${baseClass}__table-container`}>
          <table>
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Driver</th>
                <th>Status</th>
                <th>Speed</th>
                <th>Destination</th>
                <th>ETA</th>
                <th>Last Update</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              {filteredVehicles?.map((vehicle) => (
                <tr key={vehicle?.id}>
                  <td className={`${baseClass}__vehicle_number`} onClick={() => {getVehicleDetails(vehicle?.id)}}>
                    {vehicle?.vehicleNumber}
                  </td>
                  <td>{vehicle?.driverName}</td>
                  <td><Chip label={toCapitalized(vehicle?.status)} /></td>
                  <td><Chip label={`${vehicle?.speed} mph`} /></td>
                  <td>{vehicle?.destination}</td>
                  <td>
                    {vehicle?.estimatedArrival
                      ? convertDateAndTime(vehicle?.estimatedArrival)
                      : "-"}
                  </td>
                  <td>{convertDateAndTime(vehicle?.lastUpdated)}</td>
                  <td>
                    {toDecimalPlaces(vehicle?.currentLocation.lat, 4)},{" "}
                    {toDecimalPlaces(vehicle?.currentLocation.lng, 4)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <VehicleDetails selectedVehicle={selectedVehicle} />
      </Modal>
    </section>
  );
}

export default VehicleDetailsTable;
