import { getUsers, getUserById, getUserByNickname, createUser } from '../services/userService.js';

export function register(req, res){

    const nickname = req.body?.nickname;

    if(typeof nickname != "string" || nickname.trim() == ""){

        return res.status(400).json({

            message: "Nickname no válido"

        });

    }

    if(getUserByNickname(nickname)){

        return res.status(409).json({

            message: "Nickname ya registrado"

        });

    }

    const user = createUser(nickname);

    res.status(201).json(user);

}

export function listUsers(req, res){

    res.status(200).json(getUsers());

}

export function findUser(req, res){

    const id = Number(req.params.id);

    const user = getUserById(id);

    if(!user){

        return res.status(404).json({

            message: "Usuario no encontrado"

        });

    }

    res.status(200).json(user);

}