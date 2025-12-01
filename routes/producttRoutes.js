//we need express to create our router
const express = require('express')

//importing functions from controller file
const {createProduct, getAllProducts, getProductById, deleteProduct, updateProduct} = require ('../controllers/productController')



//app for product routes
const router = express.Router()


router.post("/", createProduct)

router.get('/', getAllProducts)


router.get('/:id', getProductById)

router.delete('/:id', deleteProduct)

router.put('/:id', updateProduct)

module.exports = router