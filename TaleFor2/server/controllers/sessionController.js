import { getUserByNickname, createUser } from '../services/userService.js';

import { createSession, updateSession, deleteSession, getConnectedCount } from '../services/sessionService.js';

export function login(req, res){

    const nickname = req.body?.nickname;

    if(typeof nickname != "string" || nickname.trim() == ""){

        return res.status(400).json({

            message: "Nickname no válido"

        });

    }

    let user = getUserByNickname(nickname);

    if(!user){

        user = createUser(nickname);

    }

    const session = createSession(user.id);

    res.status(201).json({

        user: user,
        session: session

    });

}

export function keepAlive(req, res){

    const id = req.params.id;

    if(!updateSession(id)){

        return res.status(404).json({

            message: "Sesión no encontrada"

        });

    }

    res.status(200).json({

        message: "Conexión activa",
        connected: getConnectedCount()

    });

}

export function logout(req, res){

    const id = req.params.id;

    if(!deleteSession(id)){

        return res.status(404).json({

            message: "Sesión no encontrada"

        });

    }

    res.status(200).json({

        message: "Sesión cerrada correctamente"

    });

}