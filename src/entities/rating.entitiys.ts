import { Entity, PrimaryGeneratedColumn, Column, OneToMany, BaseEntity } from "typeorm";
import { Books } from "./books.entitiys.js";

@Entity("ratings")
export class Ratings extends BaseEntity{
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    rating_icon: string

    @Column()
    rating_value: number

    @OneToMany(() => Books, (book) => book.id)
    books: Books[]
}