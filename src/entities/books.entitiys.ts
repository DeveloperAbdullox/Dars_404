import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Ratings } from "./rating.entitiys.js";
import { Languages } from "./language.entitys.js";
import { Category } from "./category.entitiys.js";
import { Lavels } from "./lavel.entitiys.js";
import { Authors } from "./authors.entitiys.js";

@Entity("book")
export class Books extends BaseEntity{
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    title: string

    @Column()
    img: string

    @Column()
    old_price: number

    @Column()
    new_price: number

    @ManyToOne(()=> Ratings, (rating) => rating.id)
    @JoinColumn({name: "ratingId"})
    ratings: Ratings

    @ManyToOne(()=> Languages, (language) => language.id)
    @JoinColumn({name: "languageId"})
    languages: Languages

    @ManyToOne(() => Category, (category) => category.id)
    @JoinColumn({name: "categoryId"})
    categorys: Category

    @ManyToOne(() => Lavels, (lavel) => lavel.id)
    @JoinColumn({name: "lavelId"})
    lavels: Lavels

    @ManyToOne(() => Authors, (author) => author.id)
    @JoinColumn({name: "authorId"})
    authors: Authors
}