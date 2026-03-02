const {Router} = require('express')
const Course = require('../models/Course');
const router = Router()



router.get('/', async (req, res) => {
    const courses = await Course.getAll();
    console.log(courses);
    res.render('courses', {
        title: 'courses',
        isCourse: true,
        courses: courses,
    })
})


router.get('/:id', async (req, res) => {
    const course = await Course.getById(req.params.id);

    res.render('course', {
        layout: 'empty',
        title: `THIS Course ${course.title}`,
        course: course,
    })
})

router.get('/:id/edit', async (req, res) => {
    if(!req.query.allow){
        return res.redirect('/')
    }

    const course = await Course.getById(req.params.id);

    res.render('course-edit', {
        layout: 'empty',
        title: `Edit Course ${course.title}`,
        course: course,
    })
})

router.post('/edit', async (req, res) => {

    const course = await Course.update(req.body);

    return res.redirect('/courses')
})



module.exports = router;
