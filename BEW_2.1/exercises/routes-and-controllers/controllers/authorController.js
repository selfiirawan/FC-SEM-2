let authors = [
  { id: 'a1', name: 'Author One', bio: 'Bio of Author One' },
  { id: 'a2', name: 'Author Two', bio: 'Bio of Author Two' },
];

exports.getAllAuthors = (req, res) => {
    res.json(authors)
}

exports.getAuthorById = (req, res) => {
    const authorId = req.params.id
    const author = authors.find(a => a.id === authorId)
    res.json(author)
}