import express from "express"
import { Authors } from "../entities/authors.entitiys.js"

const authorRoute = express.Router()

authorRoute.post("/author", async (req, res) => {
    const author = req.body

    const authors = await Authors.create(author)

    await Authors.save(authors)

    res.status(200).send(authors)
})

authorRoute.get("/author", async (req, res) => {
    const author = await Authors.find()

    res.status(200).send({message: "get all author succes", author})
})

authorRoute.get("/author/:id", async (req, res) => {
    const id = Number(req.params.id)

    const author = await Authors.findOneBy({id})

    res.status(200).send({message: "succes", author})
})

authorRoute.put("/author/:id", async (req, res) => {
    const id = Number(req.params.id)
    const {fullName} = req.body

    const authors = await Authors.update({id}, {fullName})

    const author = await Authors.findOneBy({id})

    await Authors.save(author)

    res.status(200).send({message: "author update succes", author})
})

authorRoute.delete("/author/:id", async (req, res) => {
    const id = Number(req.params.id)

    await Authors.delete({id})

    res.status(200).send({message: "author delete succes"})
})

export default authorRoute