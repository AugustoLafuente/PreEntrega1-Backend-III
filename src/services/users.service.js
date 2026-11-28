import { usersRepository } from '../repositories/users.repository.js'
import { USER_ROLES } from '../constants/index.js'
import { ServiceError } from '../utils/service-error.js'

export const usersService = {
  getAllUsers: async () => {
    return usersRepository.getAll()
  },
  getUserById: async (id) => {
    const user = await usersRepository.getById(id)
    if (!user) {
      throw new ServiceError('Usuario no encontrado', 404)
    }
    return user
  },
  createUser: async (userData) => {
    const { name, email, password, role } = userData

    if (!name || !email || !password) {
      throw new ServiceError('Faltan datos obligatorios del usuario', 400)
    }

    if (role && !Object.values(USER_ROLES).includes(role)) {
      throw new ServiceError('El rol indicado no es válido', 400)
    }

    const existingUser = await usersRepository.getByEmail(email)
    if (existingUser) {
      throw new ServiceError('Ya existe un usuario registrado con ese email', 409)
    }

    return usersRepository.create({
      name,
      email,
      password,
      role: role || USER_ROLES.USER
    })
  },
  updateUser: async (id, updates) => {
    const existingUser = await usersRepository.getById(id)
    if (!existingUser) {
      throw new ServiceError('Usuario no encontrado', 404)
    }

    if (updates.role && !Object.values(USER_ROLES).includes(updates.role)) {
      throw new ServiceError('El rol indicado no es válido', 400)
    }

    return usersRepository.updateById(id, updates)
  },
  deleteUser: async (id) => {
    const existingUser = await usersRepository.getById(id)
    if (!existingUser) {
      throw new ServiceError('Usuario no encontrado', 404)
    }

    return usersRepository.deleteById(id)
  }
}
