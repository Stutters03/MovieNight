import { ObjectId } from "mongodb"
import { favCollection, moviesCollection } from "./myMongo.js"


//Add a movie to the favourites list by id
const addToFavs = (res, id) => {
    favCollection
        .countDocuments({
            showID: id
        })

        .then(countResults => {
            if (!countResults) {
                favCollection.insertOne({ showID: id })
                    .then(result => {
                        if (result.insertedId)
                            res.status(200).json({ message: "Show added to favourites" })
                        else
                            res.status(500).json({ error: "Failed to add show to favorites" });
                    })
            }
            else
                res.status(200).json({ error: "Show already in favorites" })

        })

}


const showFaves = (res, id) => {
    favCollection
        .countDocuments({
            showID: id
        })

        .then(countResults => {
            if (!countResults) {
                favCollection.insertOne({ showID: id })
                    .then(result => {
                        if (result.insertedId)
                            res.status(200).json({ message: `Show all ${id} favourites` })
                        else
                            res.status(500).json({ error: `Failed to show all favorites` });
                    })
            }
            else
                res.status(200).json({ error: "Show not in favorites" })

        })


}

const deleteFromFaves = (res, id) => {
    favCollection
    .countDocuments({ showID: id })
        .then(counted => {
            if (counted == 0) {
                res.status(200).json({ error: `Favoraite ID: ${id} doesn't exist.` })
                return
            }
            favCollection
                .deleteOne({ showID: id })
                .then(result => {
                    if (result.deletedCount > 0) {
                        res.status(200).json({ message: "Deleted successfully." })
                    }
                    else
                        res.status(200).json({ error: "An occurred while attempting to delete that favoratie." })
                })
        })
}

const searchRating = (res, num) => {
    favCollection
    .countDocuments({ showID: num })
        .then(counted => {
            if (counted == 0) {
                res.status(200).json({ error: `Rating: ${num} doesn't exist.` })
                return
            }

            favCollection
                .deleteOne({ showID: num })
                .then(result => {
                    if (result.deletedCount > 0) {
                        res.status(200).json({ message: "Rating number found successfully." })
                    }
                    else
                        res.status(200).json({ error: "An occurred while attempting to search that rating." })
                })
        })
}

export { addToFavs, showFaves, deleteFromFaves, searchRating }