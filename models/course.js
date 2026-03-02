const uuid = require('uuid')
const fs = require('fs')
const path = require('path')

class Course {
    constructor(title, price, img) {
        this.title = title
        this.price = price
        this.img = img
        this.id = uuid()
    }
    toJSON() {
        return {
            title:this.title,
            price:this.price,
            img:this.img,
            id:this.id
        }
    }

    async save() {
        const courses = await Course.getAll()
        courses.push(this.toJSON())
        return new Promise((resolve, reject) => {
            console.log(path.join(__dirname, '..', 'data', 'courses.json'))
            fs.writeFile(
                path.join(__dirname, '..', 'data', 'courses.json'),
                JSON.stringify(courses),
                (err) => {
                    if (err) {
                        reject(err)
                        console.log(err)
                    } else {
                        resolve(courses)
                    }
                }
            )
        });

        console.log('--courses', courses)
    }

    static getAll() {
        console.log('get all', path.join(__dirname, '..', 'data', 'courses.json'));
        return new Promise((resolve, reject) => {
            fs.readFile(path.join(__dirname, '..', 'data', 'courses.json'),
                'utf8',
                (err, content) => {
                    if (err) {
                        console.log(err)
                        reject(err)
                    } else {
                        resolve(JSON.parse(content))
                    }
                })
        })

    }

    static async getById(id){
        const courses = await Course.getAll()
        return courses.find(c => c.id == id)
    }
    static async update(course){
        const courses = await Course.getAll()

        console.log(courses);
        const idx = courses.findIndex(c => c.id == course.id)
        courses[idx] =  course

        return new Promise((resolve, reject) => {
            console.log(path.join(__dirname, '..', 'data', 'courses.json'))
            fs.writeFile(
                path.join(__dirname, '..', 'data', 'courses.json'),
                JSON.stringify(courses),
                (err) => {
                    if (err) {
                        reject(err)
                        console.log(err)
                    } else {
                        resolve(courses)
                    }
                }
            )
        });

    }
}

module.exports = Course