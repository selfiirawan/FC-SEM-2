const Show = require("../models/Show");

exports.addNewShow = async (req, res) => {
  try {
    const newShow = new Show(req.body);
    await newShow.save();
    res.status(201).json(newShow);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateShow = async (req, res) => {
  const showId = req.params.id;
  const show = await Show.findById(showId);

  const { title, creator, premiere_year, end_year, seasons, genre, rating } =
    req.body;

  if (title != undefined) show.title = title;
  if (creator != undefined) show.creator = creator;
  if (premiere_year != undefined) show.premiere_year = premiere_year;
  if (end_year != undefined) show.end_year = end_year;
  if (seasons != undefined) show.seasons = seasons;
  if (genre != undefined) show.genre = genre;
  if (rating != undefined) show.rating = rating;

  await show.save();
  res.json(show);
};

exports.deleteShow = async (req, res) => {
  const showId = req.params.id;
  const deletedShow = await Show.findByIdAndDelete(showId);
  const existingShows = await Show.find();

  const response = {
    message: "Show deleted",
    deletedShow: deletedShow,
    existingShows: existingShows,
  };
  res.json(response);
};

exports.addShowAfterDelete = async (req, res) => {
  const newShow = new Show(req.body);
  await newShow.save();
  res.json(newShow);
};

exports.getAllShows = async (req, res) => {
  const allShows = await Show.find();
  res.json(allShows);
};

// ==== COMBINATION ===
exports.getShows = async (req, res) => {
  const {
    genre,
    rating,
    premiere_year,
    rating_symbol = 1,
    premiere_year_symbol = 1,
  } = req.query;

  const requestQuery = {};

  if (genre != undefined) requestQuery.genre = genre;

  if (rating != undefined) {
    if (rating_symbol == 1) {
      requestQuery.rating = { $gte: rating };
    } else {
      requestQuery.rating = { $lte: rating };
    }
  }

  if (premiere_year != undefined) {
    if (premiere_year_symbol == 1) {
      requestQuery.premiere_year = { $gte: premiere_year };
    } else {
      requestQuery.premiere_year = { $lte: premiere_year };
    }
  }

  const shows = await Show.find(requestQuery);
  res.json(shows);
};

exports.getShowById = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id);
    if (!show) res.status(404).json({ message: "Show not found" });
    res.status(200).json(show);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// =========================================================
// Seperated

// exports.getShowbyGenre= async (req, res) =>{
//     const genre = req.query.genre
//     res.json(await Show.find({genre: genre}))
// }

// exports.getShowbyMinimumRating= async (req, res) =>{
//     const minRating = req.query.rating
//     const shows = await Show.find ({rating:{$gte:minRating}})
//     res.json(shows)
//     // res.json(await Show.find ({rating:{$gte: req.query.rating}}))
// }

// exports.getShowbyMinPremiereYear= async (req, res) =>{
//     const minYear = req.query.premiere_year
//     const shows = await Show.find ({premiere_year:{$gte:minYear}})
//     res.json(shows)
//     // res.json(await Show.find ({rating:{$gte: req.query.rating}}))
