import { Router } from "express";
import { bulkData, createProduct, deleteData, getallproduct, Updateproduct } from "../controller/productlogic.js";

export const routes = Router()

routes.post("/create", createProduct)
routes.post("/bulkdata", bulkData)
routes.put("/update/:name", Updateproduct)
routes.get("/getdata",getallproduct)
routes.delete("/delete/:name", deleteData)
