const {
  validateClientPayload,
  validateClientUpdatePayload,
  validateClientId,
} = require('../validators/clients.validator')
const clientsService = require('../services/clients.service')

async function list(req, res, next) {
  try {
    const clients = await clientsService.listClients(req.userId)

    res.status(200).json({ clients })
  } catch (error) {
    next(error)
  }
}

async function create(req, res, next) {
  try {
    const payload = validateClientPayload(req.body)
    const client = await clientsService.createClient(req.userId, payload)

    res.status(201).json({ client })
  } catch (error) {
    next(error)
  }
}

async function getById(req, res, next) {
  try {
    const clientId = validateClientId(req.params.id)
    const client = await clientsService.getClientById(req.userId, clientId)

    res.status(200).json({ client })
  } catch (error) {
    next(error)
  }
}

async function update(req, res, next) {
  try {
    const clientId = validateClientId(req.params.id)
    const payload = validateClientUpdatePayload(req.body)
    const client = await clientsService.updateClient(req.userId, clientId, payload)

    res.status(200).json({ client })
  } catch (error) {
    next(error)
  }
}

async function remove(req, res, next) {
  try {
    const clientId = validateClientId(req.params.id)
    await clientsService.deleteClient(req.userId, clientId)

    res.status(204).send()
  } catch (error) {
    next(error)
  }
}

module.exports = {
  list,
  create,
  getById,
  update,
  remove,
}
