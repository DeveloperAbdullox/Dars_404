import "dotenv/config"
import "reflect-metadata"

import Express from "express"
import { AppDataSource } from "./config/data-source.js"
import bookRoute from "./features/books.controller.js"
import authorRoute from "./features/authors.controller.js"
import categoryRoute from "./features/category.controller.js"
import languageRoute from "./features/language.controller.js"
import ratingRoute from "./features/rating.controller.js"
import lavelRoute from "./features/lavel.controller.js"

AppDataSource.initialize()

const app = Express()
app.use(Express.json())

app.use(bookRoute)
app.use(authorRoute)
app.use(categoryRoute)
app.use(languageRoute)
app.use(ratingRoute)
app.use(lavelRoute)

app.listen(4000, ()=> {
    console.log("Server started on 4000 port✅");
})