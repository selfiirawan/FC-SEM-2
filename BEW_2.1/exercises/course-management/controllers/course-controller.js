const Course = require("../models/Course")
const Instructor = require("../models/Instructor")

exports.getAllCourses = async (req, res) => {
    res.json(await Course.find().populate("instructor"))
}

exports.getCourseById = async (req, res) => {
    res.json(await Course.findById(req.params.id).populate("instructor"))
}

exports.createCourse = async (req, res) => {
    const newCourse = new Course(req.body)
    await newCourse.save()

    const instructorId = req.body.instructor

    const courseTaughtByInstructor = await Course.find({ instructor: instructorId }) // Find all courses taught by same instructor
    const numberOfCourses = courseTaughtByInstructor.length // Get the number of courses

    const instructor = await Instructor.findById(instructorId) // Find the instructor
    instructor.coursesTaught = numberOfCourses // Update his number of courses taught based on latest number
    await instructor.save()

    res.json(newCourse)
}

exports.updateCourse = async (req, res) => {
    const courseId = req.params.id
    const course = await Course.findById(courseId)

    const { title, instructor: instructorId, startDate, endDate, subject, description, enrollmentCount } = req.body

    if (title !== undefined) course.title = title
    if (instructorId !== undefined) course.instructor = instructorId
    if (startDate !== undefined) course.startDate = startDate
    if (endDate !== undefined) course.endDate = endDate
    if (subject !== undefined) course.subject = subject
    if (description !== undefined) course.description = description
    if (enrollmentCount !== undefined) course.enrollmentCount = enrollmentCount

    await course.save()

    if (instructorId !== undefined) {
        const coursesTaughtByInstructor = await Course.find({ instructor: instructorId})
        const numberOfCourses = coursesTaughtByInstructor.length

        const instructor = await Instructor.findById(instructorId)
        instructor.coursesTaught = numberOfCourses
        await instructor.save()
    }
    res.json(course)
}

exports.deleteCourse = async (req, res) => {
    const courseId = req.params.id
    const deletedCourse = await Course.findByIdAndDelete(courseId)
    const remainingCourse = await Course.find()

    const response = {
        message: "Course deleted",
        deletedCourse: deletedCourse,
        remainingCourse: remainingCourse
    }

    res.json(response)
}