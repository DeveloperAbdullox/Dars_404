import express from "express"
import { Languages } from "../entities/language.entitys.js"

const languageRoute = express.Router()

languageRoute.get("/language", async (req, res) => {
    const language = await Languages.find()

    res.status(200).send({message: "get all language", language})
})

languageRoute.post("/language", async (req, res) => {
    const language = req.body

    const languages = await Languages.create(language)

    await Languages.save(languages)

    res.status(201).send({message: "created language", languages})
})

languageRoute.get("/language/:id", async (req, res) => {
    const id = Number(req.params.id)

    const language = await Languages.findOneBy({id})

    res.status(200).send({message: "get oneId language", language})
})

languageRoute.put("/language/:id" , async (req, res) => {
    const id = Number(req.params.id)

    const language = req.body

    const result = await Languages.update({id}, language)

    res.status(200).send({message: "update oneId language", result})
})

languageRoute.delete("/language/:id", async (req, res) => {
    const id = Number(req.params.id)

    await Languages.delete({id})

    res.status(200).send({message: "delete language"})
})

export default languageRoute