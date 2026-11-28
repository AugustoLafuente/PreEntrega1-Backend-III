import { productsService } from '../services/products.service.js'

export const getAllProducts = async (req, res, next) => {
  try {
    const products = await productsService.getAllProducts()
    res.status(200).json({ status: 'success', payload: products })
  } catch (error) {
    next(error)
  }
}

export const getProductById = async (req, res, next) => {
  try {
    const product = await productsService.getProductById(req.params.id)
    res.status(200).json({ status: 'success', payload: product })
  } catch (error) {
    next(error)
  }
}

export const createProduct = async (req, res, next) => {
  try {
    const product = await productsService.createProduct(req.body)
    res.status(201).json({ status: 'success', payload: product })
  } catch (error) {
    next(error)
  }
}

export const updateProduct = async (req, res, next) => {
  try {
    const product = await productsService.updateProduct(req.params.id, req.body)
    res.status(200).json({ status: 'success', payload: product })
  } catch (error) {
    next(error)
  }
}

export const deleteProduct = async (req, res, next) => {
  try {
    await productsService.deleteProduct(req.params.id)
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}
