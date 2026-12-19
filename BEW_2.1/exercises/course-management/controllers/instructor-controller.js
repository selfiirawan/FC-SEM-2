const Instructor = require("../models/Instructor")

exports.getInstructors = async (req, res) => {
    res.json(await Instructor.find())
}

exports.getInstructorById = async (req, res) => {
    res.json(await Instructor.findById(req.params.id))
}

exports.addInstructor = async (req, res) => {
    const newInstructor = new Instructor(req.body)
    await newInstructor.save()
    res.json(newInstructor)
}

exports.updateInstructor = async (req, res) => {
    const instructorId = req.params.id
    const instructor = await Instructor.findById(instructorId)

    const { name, qualification, profile, coursesTaught } = req.body

    if (name !== undefined) instructor.name = name
    if (qualification !== undefined) instructor.qualification = qualification
    if (profile !== undefined) instructor.profile = profile
    if (coursesTaught !== undefined) instructor.coursesTaught = coursesTaught

    instructor.save()
    res.json(instructor)
}

exports.deleteInstructor = async (req, res) => {
    const instructorId = req.params.id
    const deletedInstructor = await Instructor.findByIdAndDelete(instructorId)

    const remainingInstructor = await Instructor.find()

    const response = {
        message: "Instructor deleted",
        deletedInstructor: deletedInstructor,
        remainingInstructor: remainingInstructor
    }

    res.json(response)
}