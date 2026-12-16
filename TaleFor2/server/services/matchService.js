import { randomUUID } from 'node:crypto';

import { getUserById, saveUsers } from './userService.js';

const matches = [];

export function createMatch(userId){

    const match = {

        id: randomUUID(),
        userId: userId,
        hp: 20,
        maxHP: 20,
        seconds: 0,
        goalSeconds: 120,
        status: "playing"

    };

    matches.push(match);

    console.log("Partida iniciada: " + match.id);

    return match;

}

export function getMatchById(id){

    return matches.find(match => match.id == id);

}

export function updateMatch(match, action, amount){

    if(match.status != "playing"){

        return match;

    }

    if(action == "hp"){

        match.hp += amount;

        if(match.hp > match.maxHP){

            match.hp = match.maxHP;

        }

        if(match.hp < 0){

            match.hp = 0;

        }

    } else if(action == "tick"){

        match.seconds++;

    }

    if(match.hp <= 0){

        match.status = "lost";

        finishMatch(match);

    } else if(match.seconds >= match.goalSeconds){

        match.status = "won";

        finishMatch(match);

    }

    return match;

}

function finishMatch(match){

    const user = getUserById(match.userId);

    if(user){

        user.gamesPlayed++;

        if(match.status == "won"){

            user.gamesWon++;

            if(match.hp > user.bestHP){

                user.bestHP = match.hp;

            }

        }

        saveUsers();

    }

    console.log("Partida finalizada: " + match.id + " - " + match.status);

}