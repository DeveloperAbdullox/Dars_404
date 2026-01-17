var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Ratings } from "./rating.entitiys.js";
import { Languages } from "./language.entitys.js";
import { Category } from "./category.entitiys.js";
import { Lavels } from "./lavel.entitiys.js";
import { Authors } from "./authors.entitiys.js";
let Books = class Books extends BaseEntity {
    id;
    title;
    img;
    old_price;
    new_price;
    ratings;
    languages;
    categorys;
    lavels;
    authors;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Books.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Books.prototype, "title", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Books.prototype, "img", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], Books.prototype, "old_price", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], Books.prototype, "new_price", void 0);
__decorate([
    ManyToOne(() => Ratings, (rating) => rating.id),
    JoinColumn({ name: "ratingId" }),
    __metadata("design:type", Ratings)
], Books.prototype, "ratings", void 0);
__decorate([
    ManyToOne(() => Languages, (language) => language.id),
    JoinColumn({ name: "languageId" }),
    __metadata("design:type", Languages)
], Books.prototype, "languages", void 0);
__decorate([
    ManyToOne(() => Category, (category) => category.id),
    JoinColumn({ name: "categoryId" }),
    __metadata("design:type", Category)
], Books.prototype, "categorys", void 0);
__decorate([
    ManyToOne(() => Lavels, (lavel) => lavel.id),
    JoinColumn({ name: "lavelId" }),
    __metadata("design:type", Lavels)
], Books.prototype, "lavels", void 0);
__decorate([
    ManyToOne(() => Authors, (author) => author.id),
    JoinColumn({ name: "authorId" }),
    __metadata("design:type", Authors)
], Books.prototype, "authors", void 0);
Books = __decorate([
    Entity("book")
], Books);
export { Books };
