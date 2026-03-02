const {Router} = require('express')
const Course = require('../models/Course')
const router = Router()

router.get('/', (req, res) => {
    res.render('add', {
        title: 'Add Course',
        isAdd: true,
    });
})

router.post('/', async (req, res) => {
    console.log('star saving', req.body)
    const newCourse = new Course(req.body.title, req.body.price, req.body.img)
    await newCourse.save()
    res.redirect(`/courses/${req.body.id}`)
})

module.exports = router;
