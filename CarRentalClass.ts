import {Car} from './CarClass'
import {Client} from './ClientClass'

export class CarRental{
    static clientIdCounter: number = 1
    static carIdCounter: number = 1
    #clientList: Client[] = []
    #carList: Car[] = []
    constructor(){

    }
    //walidacja
    validateClient(client: Client):void
    {
        if(!(client instanceof Client && this.#clientList.includes(client)))
        {
        throw new Error("Incorrect client!")
        }
    }
    validateCar(car: Car): void 
    {
        if(!(car instanceof Car && this.#carList.includes(car)))
        {
        throw new Error("Incorrect car!")
        }
    }
    //tworzenie/usuwanie obiektow
    newClient(name:string): Client
    {
            const client = new Client(name,CarRental.clientIdCounter)
            CarRental.clientIdCounter++
            this.#clientList.push(client)
            return client
    }
    newCar(brand: string,model: string,registerNumber: string): Car{
        const car = new Car(brand,model,registerNumber,CarRental.carIdCounter)
        CarRental.carIdCounter++
        this.#carList.push(car)
        return car
    }
    removeCar(car: Car): void{
        this.validateCar(car)
        if(car.lenderId === null)
        {
            this.#carList.splice(this.#carList.indexOf(car),1)
        }
        else{
            throw new Error("Car cannot be removed from list because it is currently rented!")
        }
    }
    removeClient(client: Client): void{
        this.validateClient(client)
        if(!this.#carList.some(car=>car.lenderId === client.id))
        {
            this.#clientList.splice(this.#clientList.indexOf(client),1)
        }
        else{
            throw new Error("Client cannot be removed from list because it is currently renting a car")
        }
    }
    //wypozycz/oddaj
    rentCar(car: Car, client: Client)
    {
        this.validateCar(car)
        this.validateClient(client)
        car.assignLender(client.id)
    }
    returnCar(car: Car, client: Client){
        this.validateCar(car)
        this.validateClient(client)
        if(client.id === car.lenderId)
        {
            car.removeLender()
        }
        else{
            throw new Error("Client id doesn't match with car lender id!")
        }
    }
    //zapytaj/znajdz
    whoLends(car: Car)
    {   this.validateCar(car)
        
            if(car.lenderId !== null)
            {
                 return this.#clientList.find(client=>client.id === car.lenderId)?.name
            }
            else{
                throw new Error("Car is not currently rented!")
            }
    }
    findCarByRegisterNumber(registerNumber: string): Car | undefined{
        Car.validateRegister(registerNumber)
        return this.#carList.find(car=>car.registerNumber === registerNumber)
    }
    findCarById(id: number): Car | undefined{
        Car.validateId(id)
        return this.#carList.find(car=>car.id === id)
    }
    findClientById(id: number): Client | undefined{
        Client.validateId(id)
        return this.#clientList.find(client=>client.id === id)
    }
    //wyswietl listy/dane
    getAvailableCars(): Car[]{
        return this.#carList.filter(car=>car.lenderId === null)
    }
    getRentedCars(): Car[]{
        return this.#carList.filter(car=>car.lenderId !== null)
    }
    
}