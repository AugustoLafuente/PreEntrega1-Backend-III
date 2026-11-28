import { usersService } from '../services/users.service.js'

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await usersService.getAllUsers()
    res.status(200).json({ status: 'success', payload: users })
  } catch (error) {
    next(error)
  }
}

export const getUserById = async (req, res, next) => {
  try {
    const user = await usersService.getUserById(req.params.id)
    res.status(200).json({ status: 'success', payload: user })
  } catch (error) {
    next(error)
  }
}

export const createUser = async (req, res, next) => {
  try {
    const user = await usersService.createUser(req.body)
    res.status(201).json({ status: 'success', payload: user })
  } catch (error) {
    next(error)
  }
}

export const updateUser = async (req, res, next) => {
  try {
    const user = await usersService.updateUser(req.params.id, req.body)
    res.status(200).json({ status: 'success', payload: user })
  } catch (error) {
    next(error)
  }
}

export const deleteUser = async (req, res, next) => {
  try {
    await usersService.deleteUser(req.params.id)
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}
