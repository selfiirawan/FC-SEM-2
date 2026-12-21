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

    // this part is to update the instructor's coursesTaught 
    // step 1: find which courses are taught by the instructor
    // step 2: get the count of the total courses taught 
    // step 3: get the instruvtor by req.body or refer to instructorId
    // step 4: update the coursesTaught of the Instructor schema
    // step 5: call .save() to update the instructor's details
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

    // only do the update for Instructor's coursesTaught if instructorId is changed 
    if (instructorId !== undefined) {
        updateInstructorsCoursesTaught()
    }
    res.json(course)
}

const updateInstructorsCoursesTaught = async () => {
    // step 1: get all instructors [need their id to pass into courses filter]
    const allInstructors = await Instructor.find()

    // step 2: use .map() to iterate through all the instructors
    allInstructors.map(async (instructor) => {
        // step 3: get the id of each instructor
        const instructorId = instructor._id

        // step 4: get the course taught by the instructors based on id
        const coursesTaughtByInstructor = await Course.find({ instructor: instructorId })

        // step 5: get the number of courses taught by .length 
        const numberOfCourses = coursesTaughtByInstructor.length

        // step 6: update instructor's details with findByIdAndUpdate
        await Instructor.findByIdAndUpdate(instructorId, { coursesTaught: numberOfCourses })
    })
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