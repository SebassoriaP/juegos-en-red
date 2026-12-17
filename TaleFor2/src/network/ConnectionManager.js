export default class ConnectionManager {

    static user = null;

    static session = null;

    static connectedCount = 0;

    static connected = false;

    static interval = null;

    static async login(nickname){

        const response = await fetch('/api/sessions', {

            method: 'POST',

            headers: {

                'Content-Type': 'application/json'

            },

            body: JSON.stringify({

                nickname: nickname

            }),

            signal: AbortSignal.timeout(2500)

        });

        const data = await response.json();

        if(!response.ok){

            throw new Error(data.message);

        }

        this.user = data.user;

        this.session = data.session;

        this.connected = true;

        this.startKeepAlive();

        return data;

    }

    static async keepAlive(){

        if(!this.session){

            throw new Error("No hay sesión activa");

        }

        const session = this.session;

        const response = await fetch('/api/sessions/' + session.id, {

            method: 'PUT',

            signal: AbortSignal.timeout(2500)

        });

        const data = await response.json();

        if(!response.ok){

            const error = new Error(data.message);

            error.status = response.status;

            throw error;

        }

        if(this.session == session){

            this.connectedCount = data.connected;

            this.connected = true;

        }

        return data;

    }

    static startKeepAlive(){

        this.stopKeepAlive();

        let checking = false;

        const checkConnection = async () => {

            if(checking || !this.session){

                return;

            }

            checking = true;

            const session = this.session;

            try{

                await this.keepAlive();

            } catch(error){

                if(this.session !== session){

                    return;

                }

                this.connected = false;
                this.connectedCount = 0;

                if(error.status == 404 || error.status == 401){

                    try{

                        await this.reconnect(session);

                    } catch(error){

                        console.log("Esperando al servidor");

                    }

                }

            } finally{

                checking = false;

            }

        };

        checkConnection();

        this.interval = setInterval(checkConnection, 3000);

    }

    static async reconnect(session){

        const response = await fetch('/api/sessions', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                nickname: this.user.nickname
            }),

            signal: AbortSignal.timeout(2500)

        });

        const data = await response.json();

        if(!response.ok){

            throw new Error(data.message);

        }

        if(this.session !== session){

            return;

        }

        this.user = data.user;
        this.session = data.session;
        this.connected = true;

        console.log("Sesión recuperada");

    }

    static async getMatch(matchId){

        const response = await fetch('/api/matches/' + matchId, {

            signal: AbortSignal.timeout(2500)

        });

        if(response.status == 404){

            return null;

        }

        if(!response.ok){

            throw new Error("Error al recuperar la partida");

        }

        const match = await response.json();

        const userResponse = await fetch('/api/users/' + this.user.id, {

            signal: AbortSignal.timeout(2500)

        });

        if(!userResponse.ok){

            throw new Error("Error al recuperar el usuario");

        }

        this.user = await userResponse.json();

        return match;

    }

    static stopKeepAlive(){

        if(this.interval != null){

            clearInterval(this.interval);

            this.interval = null;

        }

    }

    static async logout(){

        this.stopKeepAlive();

        const session = this.session;

        this.user = null;

        this.session = null;

        this.connectedCount = 0;

        this.connected = false;

        try{

            if(session){

                await fetch('/api/sessions/' + session.id, {

                    method: 'DELETE',

                    signal: AbortSignal.timeout(2500)

                });

            }

        } catch(error){

            console.log("Error al cerrar sesión", error);

        }

    }

    static async startMatch(){

        if(!this.session){

            throw new Error("No hay sesión activa");

        }

        const response = await fetch('/api/matches', {

            method: 'POST',

            headers: {

                'Content-Type': 'application/json'

            },

            body: JSON.stringify({

                sessionId: this.session.id

            }),

            signal: AbortSignal.timeout(2500)

        });

        const data = await response.json();

        if(!response.ok){

            throw new Error(data.message);

        }

        return data;

    }

    static async updateMatch(matchId, action, amount){

        if(!this.session){

            throw new Error("No hay sesión activa");

        }

        const session = this.session;

        const response = await fetch('/api/matches/' + matchId, {

            method: 'PUT',

            headers: {

                'Content-Type': 'application/json'

            },

            body: JSON.stringify({

                sessionId: session.id,
                action: action,
                amount: amount

            }),

            signal: AbortSignal.timeout(2500)

        });

        const data = await response.json();

        if(!response.ok){

            throw new Error(data.message);

        }

        if(this.session == session){

            this.user = data.user;

        }

        return data.match;

    }

}