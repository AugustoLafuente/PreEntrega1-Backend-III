import UserModel from '../models/user.model.js'

const PUBLIC_PROJECTION = '-password -__v'

export const usersRepository = {
  getAll: async () => {
    return UserModel.find({}, PUBLIC_PROJECTION).sort({ createdAt: -1 })
  },
  getById: async (id) => {
    return UserModel.findById(id, PUBLIC_PROJECTION)
  },
  getByEmail: async (email) => {
    return UserModel.findOne({ email })
  },
  create: async (userData) => {
    const createdUser = await UserModel.create(userData)
    return usersRepository.getById(createdUser._id)
  },
  updateById: async (id, updates) => {
    return UserModel.findByIdAndUpdate(id, updates, {
      new: true,
      projection: PUBLIC_PROJECTION
    })
  },
  deleteById: async (id) => {
    return UserModel.findByIdAndDelete(id)
  }
}
