import express from 'express'
import { deletePackage, getPackages, patchPackage, postPackage, putPackage } from '../controllers/package.controller.js'
import { packageMiddleware } from '../middlewares/packageMiddleware.js'

const router = express.Router()

/* router level middleware  */

// router.use(packageMiddleware)

router.get('/', getPackages)
router.post('/', packageMiddleware, postPackage)
router.put('/:id', putPackage)
router.patch('/:id', patchPackage)
router.delete("/:id", deletePackage)


export default router;
