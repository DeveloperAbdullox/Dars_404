import Express from "express";
import { Books } from "../entities/books.entitiys.js";

const bookRoute = Express.Router()

bookRoute.get("/book", async (req, res) => {
    const books = await Books.find()
    res.status(200).send({message: "Barcha book lar", books})
})

bookRoute.post("/book", async (req, res) => {
    const {title, img, old_price, new_price} = req.body

    const book = Books.create({title, img, old_price, new_price})
    
    await Books.save(book)

    res.status(201).send({message: "book create succes", book})
})


bookRoute.get("/book/:id", async (req , res) => {
    const id = Number(req.params.id)
    const book = await Books.findOneBy({id: id})

    res.status(200).send({message: "secces", book})
})

bookRoute.put("/book/:id", async (req, res) => {
    const id = Number(req.params.id)
    const {title, img, old_price, new_price} = req.body

    const book = await Books.update({id}, {title,img,old_price,new_price})

    const updateBook = await Books.findOneBy({id})

    res.status(200).send({mesasge: "book update succes", updateBook})
} )

bookRoute.delete("/book/:id", async (req, res) => {
    const id = Number(req.params.id)

    await Books.delete({id})

    res.status(200).send({message: "book o'chirildi"})
})

export default bookRoute