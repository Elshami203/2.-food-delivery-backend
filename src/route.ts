import {Router} from "express";
import {healthRouter} from "./app/health/health.routes.js";

const routes = Router();
routes.use("/health", healthRouter);

export {routes};