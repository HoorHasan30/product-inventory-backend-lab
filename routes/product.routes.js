const router = require('express').Router()

const { standardRateLimiter } = require("../middleware/rateLimiters");
const validateObjectId = require("../middleware/validateObjectId");

const productsController = require('../controllers/product.controller')

router.get('/low-stock', productsController.getLowStock)

router.get('/statistics', productsController.getStatistics)

router.post('/', standardRateLimiter, productsController.createProduct)

router.get('/', productsController.getAllProducts)

router.get('/:productId', validateObjectId, standardRateLimiter, productsController.getOneProductById)

router.put('/:productId', validateObjectId, productsController.updateProductById)

router.delete('/:productId', validateObjectId, productsController.deleteProductById)

module.exports = router