import { CarRental } from "./CarRentalClass";
export class Admin {
    #rental: CarRental
    constructor(rental: CarRental) {
        if(rental instanceof CarRental)
        {
            this.#rental = rental
        }
        else
        {
            throw new Error("Given input is not correct car rental instance!")
        }
    }
    addCar(brand: string,model: string,registerNumber: string)
    {
        this.#rental.newCar(brand,model,registerNumber)
    }
}