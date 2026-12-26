import {Router} from "express";
import { pingDB } from "../../common/knex/knex.js";

export const healthRouter = Router();

healthRouter.get("/", async(req,res) => {
    try{
        await pingDB();
        res.status(200).json({status: "ok"});
    }
    catch(err){
        res.status(500).json({status: "error"});
    }
})  