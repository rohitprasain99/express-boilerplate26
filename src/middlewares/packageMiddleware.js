
const packageMiddleware = (req, res, next) => {

    if (req.query.admin === 'true') {
        next()
    } else {
        res.status(401).send('unauthorized')
    }
}

export { packageMiddleware }