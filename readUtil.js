import { format } from "date-and-time"
import { favCollection, moviesCollection } from "./myMongo.js"
import { ObjectId } from "mongodb"

const getMovies = (res, type, page = 0) => {
    moviesCollection.find({
        type: type
    }, {
        limit: 10,
        skip: page,
        sort: { year: -1 }
    })
        .project({
            plot: 1,
            genres: 1,
            runtime: 1,
            title: 1,
            year: 1,
            poster: 1,
            rating:1,
        })
        .toArray()
        .then(resp => {
            if (!resp)
                resp = { "error": "no data found" }
            else {
                for (let doc of resp) {
                    if (doc.runtime) {
                        let hours = Math.floor(doc.runtime / 60)
                        let minutes = doc.runtime % 60
                        doc.runtime = `${hours} ${hours == 1 ? "hr" : "hrs"} ${minutes} ${minutes == 1 ? "min" : "mins"}`

                    }

                }
            }
            res.status(200).json(resp)
        })
}

const getMovie = (res, movieID) => {
    moviesCollection.
        findOne({ _id: new ObjectId(movieID) }, {
            projection: {
                fullplot: 1,
                imdb: { rating: 1 },
                genres: 1,
                cast: 1,
                title: 1,
                year: 1,
                poster: 1,
                released: 1,
                directors: 1,
                rated: 1

            }
        },)

        .then(doc => {
            if (!doc)
                doc = { "error": "no data found" }
            if (doc.released) {
                doc.released = format(doc.released, "YYYY,MMMM,DDDD")
            }
            console.log(doc.released)
            res.status(200).json(doc)
        })
}

//retrieve all favuorites
const getFaves = (res) => {
    favCollection
        .find({})
        .toArray()
        .then(favDocs => {
            if (!favDocs)
                favDocs = { "error": "no data found" }
            res.status(200).json(favDocs)
        })
}

const RatingSearch = (res, rating) => {
    moviesCollection.find({
        "imdb.rating": { $gte: rating }
    })
    .limit(20)
    .toArray()
    .then(data => res.json(data))
}

const YearSearch = (res, year) => {
    moviesCollection.find({
        year: year
    })
    .limit(20)
    .toArray()
    .then(data => res.json(data))
}

export { getMovies, getMovie, getFaves, RatingSearch,YearSearch }