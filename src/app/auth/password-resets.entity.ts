export class passwordResets {
    
    constructor(id:number, user_id:string,otp_hashed:string,expires_at:Date,created_at:Date,consumed_at:Date|null){
        this.id = id;
        this.user_id = user_id;
        this.otp_hashed = otp_hashed;
        this.expires_at = expires_at;
        this.created_at = created_at;
        this.consumed_at = consumed_at;
    } 
    
    id: number;
    user_id: string;
    otp_hashed: string;
    expires_at: Date;
    created_at: Date;
    consumed_at: Date|null; 

}