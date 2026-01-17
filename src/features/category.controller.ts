import express from "express"
import { Category } from "../entities/category.entitiys.js"

const categoryRoute = express.Router()

categoryRoute.get("/category", async (req, res) => {
    const category = await Category.find()

    res.status(200).send({message: "get all category", category})
})

categoryRoute.post("/category", async (req, res) => {
    const category = req.body

    const categorys = await Category.create(category)

    await Category.save(categorys)

    res.status(201).send({message: "created category", categorys})
})

categoryRoute.get("/category/:id", async (req, res) => {
    const id = Number(req.params.id)

    const category = await Category.findOneBy({id})

    res.status(200).send({message: "get oneId category", category})
})

categoryRoute.put("/category/:id" , async (req, res) => {
    const id = Number(req.params.id)

    const category = req.body

    const result = await Category.update({id}, category)

    res.status(200).send({message: "update oneId category", result})
})

categoryRoute.delete("/category/:id", async (req, res) => {
    const id = Number(req.params.id)

    await Category.delete({id})

    res.status(200).send({message: "delete category"})
})

export default categoryRoute