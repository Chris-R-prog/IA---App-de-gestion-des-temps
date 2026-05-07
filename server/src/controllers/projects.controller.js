const {
  validateOptionalClientId,
  validateProjectId,
  validateProjectPayload,
  validateProjectUpdatePayload,
} = require('../validators/projects.validator')
const projectsService = require('../services/projects.service')

async function list(req, res, next) {
  try {
    const clientId = validateOptionalClientId(req.query.clientId)
    const projects = await projectsService.listProjects(req.userId, clientId)

    res.status(200).json({ projects })
  } catch (error) {
    next(error)
  }
}

async function create(req, res, next) {
  try {
    const payload = validateProjectPayload(req.body)
    const project = await projectsService.createProject(req.userId, payload)

    res.status(201).json({ project })
  } catch (error) {
    next(error)
  }
}

async function getById(req, res, next) {
  try {
    const projectId = validateProjectId(req.params.id)
    const project = await projectsService.getProjectById(req.userId, projectId)

    res.status(200).json({ project })
  } catch (error) {
    next(error)
  }
}

async function update(req, res, next) {
  try {
    const projectId = validateProjectId(req.params.id)
    const payload = validateProjectUpdatePayload(req.body)
    const project = await projectsService.updateProject(req.userId, projectId, payload)

    res.status(200).json({ project })
  } catch (error) {
    next(error)
  }
}

async function remove(req, res, next) {
  try {
    const projectId = validateProjectId(req.params.id)
    await projectsService.deleteProject(req.userId, projectId)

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
