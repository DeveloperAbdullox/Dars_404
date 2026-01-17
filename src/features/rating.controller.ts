import express from "express"
import { Ratings } from "../entities/rating.entitiys.js"

const ratingRoute = express.Router()

ratingRoute.get("/rating", async (req, res) => {
    const rating = await Ratings.find()

    res.status(200).send({message: "get all rating", rating})
})

ratingRoute.post("/rating", async (req, res) => {
    const rating = req.body

    const ratings = await Ratings.create(rating)

    await Ratings.save(ratings)

    res.status(201).send({message: "created rating"})
})

ratingRoute.get("/rating/:id", async (req, res) => {
    const id = Number(req.params.id)

    const rating = await Ratings.findOneBy({id})

    res.status(200).send({message: "get oneId rating", rating})
})

ratingRoute.put("/rating/:id" , async (req, res) => {
    const id = Number(req.params.id)

    const rating = req.body

    const result = await Ratings.update({id}, rating)

    res.status(200).send({message: "update oneId rating"})
})

ratingRoute.delete("/rating/:id", async (req, res) => {
    const id = Number(req.params.id)

    await Ratings.delete({id})

    res.status(200).send({message: "delete rating"})
})

export default ratingRoute