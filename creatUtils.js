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

 const searchYear = (res, num) => {

    moviesCollection
         .find({ year: num })
        .toArray()
       .then(results => {

            if (results.length === 0) {

                 return res.status(404).json({
                     error: `Year ${num} doesn't exist.`
                });

            }

            res.status(200).json(results);

         })
        .catch(err => {

            res.status(500).json({
                error: "An error occurred while searching that year."
            });

         });

}

const updateMovie = (res, mID, theMovie) => {
    // convert fID to ObjectID
    mID = new ObjectId(mID)

    // update the memo field with the new value.
    const query = { _id: mID }
    const updateData = {
        $set: theMovie
    }
    const options = { upsert: true }
    favCollection
        .updateOne(query, updateData, options)
        .then(result => {
            if (result.matchedCount == 0 || result.modifiedCount == 0) {
                res.status(400).json({
                    error: `Update failed: ${result.matchedCount} document(s) found and ${result.modifiedCount} document(s) updated.`
                })
                return
            }
            res.status(200).json({
                message: "Movie upadted successfully."
            })
        })
}

const searchByRating = (res, num) => {

    moviesCollection
        .find({ rating: Number(num) })
        .toArray()
        .then(results => {

            if (results.length === 0) {

                return res.status(404).json({
                    error: `Rating ${num} doesn't exist.`
                });

            }

            res.status(200).json(results);

        })
        .catch(err => {

            res.status(500).json({
                error: "An error occurred while searching that rating."
            });

        });

}


export { addToFavs, showFaves, deleteFromFaves, updateMovie, searchYear, searchByRating }