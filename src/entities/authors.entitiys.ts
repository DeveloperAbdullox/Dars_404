import { Entity, PrimaryGeneratedColumn, Column, OneToMany, BaseEntity } from "typeorm";
import { Books } from "./books.entitiys.js";

@Entity("authors")
export class Authors extends BaseEntity{
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    fullName: string

    @OneToMany(() => Books, (book) => book.id)
    books: Books[]
}