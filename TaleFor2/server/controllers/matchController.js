import { createMatch, getMatchById, updateMatch } from '../services/matchService.js';

import { getSessionById } from '../services/sessionService.js';

import { getUserById } from '../services/userService.js';

export function startMatch(req, res){

    const sessionId = req.body?.sessionId;

    const session = getSessionById(sessionId);

    if(!session){

        return res.status(401).json({

            message: "Sesión no válida"

        });

    }

    const match = createMatch(session.userId);

    res.status(201).json(match);

}

export function findMatch(req, res){

    const match = getMatchById(req.params.id);

    if(!match){

        return res.status(404).json({

            message: "Partida no encontrada"

        });

    }

    res.status(200).json(match);

}

export function modifyMatch(req, res){

    const sessionId = req.body?.sessionId;

    const action = req.body?.action;

    const amount = req.body?.amount;

    const session = getSessionById(sessionId);

    if(!session){

        return res.status(401).json({

            message: "Sesión no válida"

        });

    }

    const match = getMatchById(req.params.id);

    if(!match){

        return res.status(404).json({

            message: "Partida no encontrada"

        });

    }

    if(match.userId != session.userId){

        return res.status(403).json({

            message: "No puedes modificar esta partida"

        });

    }

    if(action != "hp" && action != "tick"){

        return res.status(400).json({

            message: "Acción no válida"

        });

    }

    if(action == "hp" && ![-2, -1, 1].includes(amount)){

        return res.status(400).json({

            message: "Cambio de HP no válido"

        });

    }

    const updatedMatch = updateMatch(match, action, amount);

    res.status(200).json({

        match: updatedMatch,
        user: getUserById(session.userId)

    });

}