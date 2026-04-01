
const getPackages = async (req, res) => {
    try {
        res.status(200).json([{}], 'packages sent successfully')
    } catch (e) {
        console.error(e.message)
        res.status(500).json({ devMessage: e.message }, 'could not get package')
    }
}

const postPackage = async (req, res, next) => {
    try {
        const data = req.body
        //post in db
        res.status(201).json(data, 'packages added successfully')
    } catch (e) {
        console.error(e.message)
        res.status(500).json({ devMessage: e.message }, 'could not add package')
    } finally {
        next()
    }
}

const putPackage = async (req, res) => {
    try {
        const packageId = req.params.id
        const data = req.body
        //update in db
        res.status(200).json({ packageId, data }, 'package updated successfully')
    } catch (e) {
        console.error(e.message)
        res.status(500).json({ devMessage: e.message }, 'could not update package')
    }
}

const patchPackage = async (req, res) => {
    try {
        const packageId = req.params.id
        const data = req.body
        //update in db
        res.status(200).json({ packageId, data }, 'package updated successfully')
    } catch (e) {
        console.error(e.message)
        res.status(500).json({ devMessage: e.message }, 'could not update package')
    }
}

const deletePackage = async (req, res) => {
    try {
        const packageId = req.params.id
        //delete package in db
        res.status(200).json(packageId, 'package deleted successfully')
    } catch (e) {
        console.error(e.message)
        res.status(500).json({ devMessage: e.message }, 'could not delete package')
    }
}


export { getPackages, postPackage, putPackage, patchPackage, deletePackage }