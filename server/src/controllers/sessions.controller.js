const {
  validateSessionId,
  validateSessionPayload,
  validateListSessionsFilters,
} = require("../validators/sessions.validator");
const sessionsService = require("../services/sessions.service");

async function create(req, res, next) {
  try {
    const payload = validateSessionPayload(req.body);
    const session = await sessionsService.createSession(req.userId, payload);

    res.status(201).json({ session });
  } catch (error) {
    next(error);
  }
}

async function list(req, res, next) {
  try {
    const filters = validateListSessionsFilters(req.query);
    const sessions = await sessionsService.listSessions(req.userId, filters);

    res.status(200).json({ sessions });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const sessionId = validateSessionId(req.params.id);
    const session = await sessionsService.getSessionById(req.userId, sessionId);

    res.status(200).json({ session });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  create,
  list,
  getById,
};
