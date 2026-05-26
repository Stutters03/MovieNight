import express from 'express'
import cors from 'cors'
import { PORT } from './config.js'
import { getFaves, getMovie, getMovies, RatingSearch, YearSearch } from './readUtil.js'
import { addToFavs, deleteFromFaves, searchYear, updateMovie } from './creatUtils.js'
import { favCollection } from './myMongo.js'

const app = express()

app.use(express.json())
app.use(cors())

app.listen(PORT, () => {
    console.log(` Server is running on http://localhost:${PORT}`)
})

app.get('/', (req, res) => {
    res.send('<h1><a href="/show">Goodnight Moon, Brad!</a></h1>')
})

app.get("/calc/react/:length/:width", (req, res) => {
    let data = req.params
    res.status(206).send(`The area of a rectangle ${data.length} x ${data.width}
    is ${data.length * data.width}`)
})

app.get("/:type", (req, res) => {
    let type = req.params.type.toLowerCase()
    if (type != "movie" && type != "series") {
        res.status(400).send({ "error": "Invalid URI" })
        return
    }
    getMovies(res, type)
})
app.get("/:type/p:page", (req, res) => {
    const pageSize = 10
    let type = req.params.type.toLowerCase()
    if (type != "movie" && type != "series") {
        res.status(400).send({ "error": "Invalid URI" })
        return
    }
    let page = parseInt(req.params.page)
    if (!page || isNaN(page) || page < 1) {
        res.status(400).send({ "eror": "Invalid Page" })
        return
    }
    page = (page - 1) * pageSize
    getMovies(res, type, page)
})

app.get("/info/:id", (req, res) => {
    let MovieID = req.params.id
    if (!MovieID || MovieID.length != 24) {
        res.status(400).send({ error: "invalid id" })
        return
    }
    getMovie(res, MovieID)
})

app.post("/faves/add/:id", (req, res) => {
    let showID = req.params.id
    if (!showID || showID.length != 24)
        res.status(400).send({ error: "Invalid ID" })
    else

        addToFavs(res, showID)
})

app.get("/faves/show", (req, res) => {
    getFaves(res)
})

app.get("/faves/show/:id", (req, res) => {
    let id = req.params.id
    if (!id || id.length != 24)
        res.status(400).send({ error: "Invalid ID" })
    else

        getFaves(res, id)
})

app.delete('/faves/remove/:id', (req, res) => {
    let id = req.params.id
    if (!id || id.length != 24)
        res.status(400).send({ error: "Invalid ID" })
    else

        deleteFromFaves(res, id)
})

app.get("/year/movie/:num", (req, res) => {

    const num = Number(req.params.num);

    if (isNaN(num)) {
        return res.status(400).json({
            error: "Invalid Year"
        });
    }

    searchYear(res, num);
})


app.put("/faves/update/:id", (req, res) => {
    // const {fID, memo} = req.body
    const data = req.body
    console.log(req.body)
    if (!data || (!data.memo && !data.watch)) {
        res.status(400).json({ error: "Corrupted or missing request data" })
        return
    }
   
    updateMovie(res, req.params.id, data)
})
;