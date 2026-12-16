import express from 'express';

const app =express();

app.use(express.json());

const PORT = 3000;

const users = [];

let nextUserId = 1;

const sessions = [];

let nextSessionId = 1;

app.post('/api/users', (req, res) => {

    const nickname = req.body?.nickname;

    if(typeof nickname != "string" || nickname.trim() == ""){

        return res.status(400).json({

            message:"Nickname no válido"

        });

    } 

    const existingNickname = users.find(user => user.nickname.toLowerCase() == nickname.trim().toLowerCase());
    
    if(existingNickname){

            return res.status(409).json({

                message:"Nickname ya registrado "


            });

    }

    const user = {

        id:nextUserId,
        nickname: nickname.trim(),
        gamesPlayed: 0,
        gamesWon: 0,
        bestHP:0

    }

    users.push(user);

    nextUserId++;

    res.status(201).json(user);



})

app.get('/api/health', (req, res) => {

    res.status(200);

    res.json({

        "status": "ok",
        "message": "TaleFor2 server is running"

    });


});

app.get('/api/users', (req,res) => {

    res.status(200).json(users);
})

app.get('/api/users/:id', (req, res) => {

    const id = Number(req.params.id);

    const user = users.find(user => user.id == id);

    if(!user){

        return res.status(404).json({

            message: "Usuario no encontrado"

        });

    }

    res.status(200).json(user);



});

app.post('/api/session', (req, res) => {

    const nickname = req.body?.nickname;

    const user = {

        id:nextUserId,
        nickname: nickname.trim(),
        gamesPlayed: 0,
        gamesWon: 0,
        bestHP:0
    }


    if(typeof nickname != "string" || nickname.trim() == ""){

        return res.status(400).json({

            message:"Nickname no válido"

        });

    } 

    let existingNickname = users.find(user => user.nickname.toLowerCase() == nickname.trim().toLowerCase());
    
    if(!existingNickname){

        users.push(user);

        nextUserId++;


        const session = {

        id: nextSessionId,
        userId: user.id,
        lastSeen: Date.now()

        };

        sessions.push(session);

        nextSessionId++;


        return res.status(201).json({

            user: user,
            session: session

        });

    }

    const session = {

    id: nextSessionId,
    userId: user.id,
    lastSeen: Date.now()

    };

    sessions.push(session);

    nextSessionId++;


    res.status(201).json({

        user: user,
        session: session

    });

});




app.listen(PORT,() => {

    console.log("Servidor escuchando");

});