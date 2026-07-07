import {getImages} from "./images.services.js";

export function getImagesController(req, res) {
    getImages()
        .then(results => res.json(results))
        .catch(err => res.status(500).json(err));
} 