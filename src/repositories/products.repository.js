import ProductModel from '../models/product.model.js'

const PUBLIC_PROJECTION = '-__v'

export const productsRepository = {
  getAll: async () => {
    return ProductModel.find({}, PUBLIC_PROJECTION).sort({ createdAt: -1 })
  },
  getById: async (id) => {
    return ProductModel.findById(id, PUBLIC_PROJECTION)
  },
  create: async (productData) => {
    return ProductModel.create(productData)
  },
  updateById: async (id, updates) => {
    return ProductModel.findByIdAndUpdate(id, updates, {
      new: true,
      projection: PUBLIC_PROJECTION
    })
  },
  deleteById: async (id) => {
    return ProductModel.findByIdAndDelete(id)
  }
}
