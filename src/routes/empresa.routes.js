import { Router } from "express";
import { getEmpresa } from "../controllers/empresa.controller.js";

const router = Router();
router.get('/empresa', getEmpresa);

export default router;