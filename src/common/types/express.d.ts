declare namespace Express{
    interface Request{
        correlationID: string,
        user?:{
            id: number,
            role: string,
            email: string
        } 
    }
}