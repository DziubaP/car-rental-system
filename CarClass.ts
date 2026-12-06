
export class Car{
    #brand: string
    #model: string
    #registerNumber: string
    readonly id:number
    #lenderID: number | null
    constructor(brand: string,model: string,registerNumber: string,id : number)
    {
        if(typeof brand === "string" && /^[a-zA-Z]{3,}[- ]?[a-zA-Z]*$/.test(brand))
        {
            this.#brand = brand
        }
        else
        {
        throw new Error("Incorrect car brand!")
        }

        if(typeof model ==="string" && /^[a-zA-Z0-9]{1,}[- ]*[a-zA-Z0-9]*$/.test(model))
        {
            this.#model = model
        }
        else{
        throw new Error("Incorrect car model")
        }
        Car.validateRegister(registerNumber)
        this.#registerNumber = registerNumber
        Car.validateId(id)
        this.id = id
        this.#lenderID = null
    }
    get lenderId(): number | null {
        return this.#lenderID
    }
    get registerNumber(): string {
        return this.#registerNumber
    }
    static validateId(id:number):void{
        if(!(typeof id === "number" && Number.isFinite(id) && id > 0 && Number.isInteger(id)))
        {
            throw new Error("ID is not a number!")
        }
    }
    static validateRegister(register:string ):void{
        if(!(typeof register ==="string" && /^[A-Z]{2,3} [A-Z0-9]{4,5}$/.test(register)))
            throw new Error("Incorrect register number")
    }
    assignLender(clientId:number ): void{
        if(this.#lenderID === null)
        {
            this.#lenderID = clientId
        }
        else{
            throw new Error("Car is currently rented!")
        }
    }
    removeLender(): void{
        if(this.#lenderID !== null)
        {
            this.#lenderID = null
        }
        else{
            throw new Error("Car is not rented")
        }
    }
    getCarInfo(): CarInfo{ 
            return {
        brand: this.#brand,
        model: this.#model,
        registerNumber: this.#registerNumber
    }
}
}
export type CarInfo = {
    brand: string,
    model: string,
    registerNumber: string
}