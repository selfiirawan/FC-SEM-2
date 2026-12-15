const Show = require("../models/Show")

exports.addNewShow = async (req, res) => {
    try {
        const newShow = new Show(req.body)
        await newShow.save()
        res.status(201).json(newShow)
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

exports.updateShow = async (req, res) => {
    const showId = req.params.id
    const show = await Show.findById(showId)

    const { title, creator, premiere_year, end_year, seasons, genre, rating } = req.body

    if (title != undefined) show.title = title
    if (creator != undefined) show.creator = creator
    if (premiere_year != undefined) show.premiere_year = premiere_year
    if (end_year != undefined) show.end_year = end_year
    if (seasons != undefined) show.seasons = seasons
    if (genre != undefined) show.genre = genre
    if (rating != undefined) show.rating = rating

    await show.save()
    res.json(show)
}

exports.deleteShow = async (req, res) => {
    const showId = req.params.id
    const deletedShow = await Show.findByIdAndDelete(showId)
    res.json(deletedShow)
}