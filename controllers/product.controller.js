const router = require('express').Router()
const mongoose = require('mongoose')
const Product = require('../models/Product')

// BONUS(1):
router.get('/low-stock',
    async (req, res) => {
        try{
            const lowStockProducts = await Product.find({ quantity: { $lt: 3}})
            res.status(200).json(lowStockProducts)
        }
        catch(err){
           res.status(500).jsonp({message: err.message}) 
        }
    }
)

router.get('/statistics',
    async (req, res) => {
        try{

            let totalProducts = 0
            let totalValue = 0
            const allProducts = await Product.find()

            allProducts.forEach( item => {
                return totalProducts += item.quantity
            })

            allProducts.forEach( item => {
                return totalValue += item.price
            })

            const lowStockProducts = await Product.find({ quantity: { $lt: 3}})

            const statistics = {
                "Total Products" : totalProducts,
                "Total Value": totalValue,
                "Low Stock Items" : lowStockProducts.length
            }

            res.status(200).json(statistics)
        }
        catch(err){
            res.status(500).json({message: err.message})
        }
    }
)

router.post('/',
    async (req, res) => {
        try {
            const { title, description, category, price, quantity } = req.body
            const newProduct = await Product.create(
                {
                    title, description, category, price, quantity
                }
            )
            res.status(201).json(newProduct)
        }
        catch (err) {
            if (err.name === 'ValidationError') {
                return res.status(400).json({ message: err.message })
            }
            if (err.code === 11000) {
                return res.status(409).json({ message: 'Product is already in db' })
            }
            res.status(500).json({ message: err.message })
        }
    }
)


router.get('/', 
    async (req, res) => {
        try {
            const allProducts = await Product.find()
            res.status(200).json(allProducts)
        }
        catch(err){
            res.status(500).jsonp({message: err.message})
        }
    }
)


router.get('/:productId',
    async (req, res) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(req.params.productId)) {
                return res.status(404).json({ message: 'No product matches id provided' })
            }
            
            const foundProduct = await Product.findById(req.params.productId) 

            if(!foundProduct){
                return res.status(404).json({ message: 'No product matches id provided' })
            }

            res.status(200).json(foundProduct)
        }
        catch (err) {
            res.status(500).json({ message: err.message })
        }
    }
)


router.put('/:productId', 
    async (req, res) => {
        try{
            if (!mongoose.Types.ObjectId.isValid(req.params.productId)) {
                return res.status(404).json({ message: 'No product matches id provided' })
            }

            const { title, description, category, price, quantity } = req.body
            const updatedProduct = await Product.findByIdAndUpdate(req.params.productId,
                {
                    title, description, category, price, quantity
                },
                { new: true, runValidators: true }
            ) 

            if(!updatedProduct){
                return res.status(404).json({ message: 'No product matches id provided' })
            }

            res.status(200).json(updatedProduct)

        }
        catch(err){
            if (err.name === 'ValidationError') {
                return res.status(400).json({ message: err.message })
            }
            res.status(500).json({ message: err.message })
        }
    }
)


router.delete('/:productId',
    async (req, res) => {
        try{
            if (!mongoose.Types.ObjectId.isValid(req.params.productId)) {
                return res.status(404).json({ message: 'No product matches id provided' })
            }

            const deletedProduct = await Product.findByIdAndDelete(req.params.productId) 

            if(!deletedProduct){
                return res.status(404).json({ message: 'No product matches id provided' })
            }

            res.status(200).json({message: 'Product deleted succuessfully'})

        }
        catch(err){
            res.status(500).jsonp({message: err.message})
        }
    }
)


module.exports = router