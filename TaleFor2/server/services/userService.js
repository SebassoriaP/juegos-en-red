import fs from 'node:fs';

const file = new URL('../data/users.json', import.meta.url);

const users = JSON.parse(fs.readFileSync(file, 'utf8'));

let nextUserId = 1;

for(const user of users){

    if(user.id >= nextUserId){

        nextUserId = user.id + 1;

    }

}

export function saveUsers(){

    fs.writeFileSync(file, JSON.stringify(users, null, 4));

}

export function getUsers(){

    return users;

}

export function getUserById(id){

    return users.find(user => user.id == id);

}

export function getUserByNickname(nickname){

    return users.find(user => user.nickname.toLowerCase() == nickname.trim().toLowerCase());

}

export function createUser(nickname){

    const user = {

        id: nextUserId,
        nickname: nickname.trim(),
        gamesPlayed: 0,
        gamesWon: 0,
        bestHP: 0

    };

    users.push(user);

    nextUserId++;

    saveUsers();

    return user;

}