import { productsRepository } from '../repositories/products.repository.js'
import { PRODUCT_STATUS } from '../constants/index.js'
import { ServiceError } from '../utils/service-error.js'

export const productsService = {
  getAllProducts: async () => {
    return productsRepository.getAll()
  },
  getProductById: async (id) => {
    const product = await productsRepository.getById(id)
    if (!product) {
      throw new ServiceError('Producto no encontrado', 404)
    }
    return product
  },
  createProduct: async (productData) => {
    const { name, price, stock } = productData

    if (!name || price === undefined) {
      throw new ServiceError('Faltan datos obligatorios del producto', 400)
    }

    const status = stock > 0 ? PRODUCT_STATUS.AVAILABLE : PRODUCT_STATUS.OUT_OF_STOCK

    return productsRepository.create({
      ...productData,
      status
    })
  },
  updateProduct: async (id, updates) => {
    const existingProduct = await productsRepository.getById(id)
    if (!existingProduct) {
      throw new ServiceError('Producto no encontrado', 404)
    }

    if (updates.stock !== undefined) {
      updates.status = updates.stock > 0 ? PRODUCT_STATUS.AVAILABLE : PRODUCT_STATUS.OUT_OF_STOCK
    }

    return productsRepository.updateById(id, updates)
  },
  deleteProduct: async (id) => {
    const existingProduct = await productsRepository.getById(id)
    if (!existingProduct) {
      throw new ServiceError('Producto no encontrado', 404)
    }

    return productsRepository.deleteById(id)
  }
}
