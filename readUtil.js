import { moviesCollection } from "/myMongo.js"


const getMovies =(res) => {
    moviesCollection.find({}, {limit:10}).toArray()
    .then(resp => {
        if (!resp)
            resp ={ "error":"no data found"}
            res.status(200).json(resp)
    })
}

export {getMovies}