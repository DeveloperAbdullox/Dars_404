import express from "express"
import { Lavels } from "../entities/lavel.entitiys.js"

const lavelRoute = express.Router()

lavelRoute.get("/lavel", async (req, res) => {
    const lavel = await Lavels.find()

    res.status(200).send({message: "get all lavel", lavel})
})

lavelRoute.post("/lavel", async (req, res) => {
    const lavel = req.body

    const lavels = await Lavels.create(lavel)

    await Lavels.save(lavels)

    res.status(201).send({message: "created lavel"})
})

lavelRoute.get("/lavel/:id", async (req, res) => {
    const id = Number(req.params.id)

    const lavel = await Lavels.findOneBy({id})

    res.status(200).send({message: "get oneId lavel", lavel})
})

lavelRoute.put("/lavel/:id" , async (req, res) => {
    const id = Number(req.params.id)

    const lavel = req.body

    const result = await Lavels.update({id}, lavel)

    res.status(200).send({message: "update oneId lavel"})
})

lavelRoute.delete("/lavel/:id", async (req, res) => {
    const id = Number(req.params.id)

    await Lavels.delete({id})

    res.status(200).send({message: "delete lavel"})
})

export default lavelRoute