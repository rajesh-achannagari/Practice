const distancekm = 10;
const vehicleType = "MINI";
const ispeakHour = true;

if (distancekm <= 0) {
  console.log("Invalid distance");
} else {
  let baseFare;
  let ratePerKm;

  switch (vehicleType) {
    case "SEDAN":
      baseFare = 80;
      ratePerKm = 20;
      break;
    case "MINI":
      baseFare = 50;
      ratePerKm = 15;
      break;
    case "AUTO":
      baseFare = 30;
      ratePerKm = 12;
      break;
    default:
      console.log("Invalid vehicle type");
  }
  let rideFare = baseFare + distancekm * ratePerKm;
  console.log(`Ride Fare: ${rideFare}`);
  let discount = 0;

  if (distancekm >= 20) {
    discount = rideFare * 0.1;
  } else if (distancekm >= 10) {
    discount = rideFare * 0.05;
  } else {
    discount = 0;
  }

  let surgeCharge = 0;
  if (ispeakHour) {
    surgeCharge = 40;
  }

  let totalFare = rideFare - discount + surgeCharge;
  console.log(`Total Fare: ${totalFare}`);
}
