
import { CarRental } from "./CarRentalClass";

const rental = new CarRental();

const client = rental.newClient("Jan Kowalski");
const honda = rental.newCar("Honda", "Civic", "KRA 12345");

rental.rentCar(honda, client);

console.log(rental.whoLends(honda));
console.log(honda.lenderId);
