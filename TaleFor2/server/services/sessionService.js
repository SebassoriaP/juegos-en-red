import { randomUUID } from 'node:crypto';

const sessions = [];

export function createSession(userId){

    const session = {

        id: randomUUID(),
        userId: userId,
        lastSeen: Date.now()

    };

    sessions.push(session);

    console.log("Usuario conectado: " + userId);

    return session;

}

export function getSessionById(id){

    return sessions.find(session => session.id == id);

}

export function updateSession(id){

    const session = getSessionById(id);

    if(!session){

        return false;

    }

    session.lastSeen = Date.now();

    return true;

}

export function deleteSession(id){

    const index = sessions.findIndex(session => session.id == id);

    if(index == -1){

        return false;

    }

    console.log("Sesión desconectada: " + sessions[index].id);

    sessions.splice(index, 1);

    return true;

}

export function getConnectedCount(){

    return sessions.length;

}

setInterval(() => {

    for(let i = sessions.length - 1; i >= 0; i--){

        if(Date.now() - sessions[i].lastSeen > 10000){

            console.log("Sesión desconectada por inactividad: " + sessions[i].id);

            sessions.splice(i, 1);

        }

    }

}, 2000);