import { Entity, PrimaryGeneratedColumn, Column, OneToMany, BaseEntity } from "typeorm";
import { Books } from "./books.entitiys.js";

@Entity("languages")
export class Languages extends BaseEntity{
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    title: string

    @OneToMany(() => Books, (book) => book.id)
    books: Books[]
}