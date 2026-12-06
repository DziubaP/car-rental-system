export class Client{
    #name: string
    readonly id: number
    constructor(name: string,id: number){
        if(typeof name === "string" && /^[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+ [a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+$/.test(name))
        {
            this.#name = name
        }
        else{
            throw new Error("Incorrect name!")
        }
        Client.validateId(id)
            this.id = id
    }
        get name(){
        return this.#name
    }
    static validateId(id:number):void{
        if(!(typeof id === "number" && Number.isFinite(id) && id > 0 && Number.isInteger(id)))
        {
            throw new Error("ID is not a number!")
        }
    }

}