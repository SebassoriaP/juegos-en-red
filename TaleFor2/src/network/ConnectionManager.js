class ConnectionManager {

    constructor(){

        this.user = null;
        this.session = null;
        this.connectedCount = 0;
        this.connected = false;
        this.interval = null;
        this.checking = false;

    }

    async request(url, method = 'GET', body){

        const options = {
            method: method,
            signal: AbortSignal.timeout(2500)
        };

        if(body !== undefined){

            options.headers = {
                'Content-Type': 'application/json'
            };

            options.body = JSON.stringify(body);

        }

        const response = await fetch(url, options);
        const data = await response.json().catch(() => null);

        if(!response.ok){

            const error = new Error(
                data?.message || 'Error HTTP: ' + response.status
            );

            error.status = response.status;

            throw error;

        }

        if(data === null){

            throw new Error('Respuesta no válida');

        }

        return data;

    }

    async login(nickname){

        const data = await this.request('/api/sessions', 'POST', {
            nickname: nickname
        });

        this.user = data.user;
        this.session = data.session;
        this.connected = true;

        this.startKeepAlive();

        return data;

    }

    startKeepAlive(){

        this.stopKeepAlive();

        this.checkConnection();

        this.interval = setInterval(() => this.checkConnection(), 3000);

    }

    async checkConnection(){

        if(this.checking || !this.session) return;

        this.checking = true;

        const session = this.session;

        try{

            const data = await this.request(
                '/api/sessions/' + session.id, 'PUT'
            );

            if(this.session === session){

                this.connectedCount = data.connected;
                this.connected = true;

            }

        } catch(error){

            if(this.session !== session) return;

            this.connected = false;
            this.connectedCount = 0;

            if(error.status === 404 || error.status === 401){

                try{

                    await this.reconnect(session);

                } catch(error){

                    console.log('Esperando al servidor');

                }

            }

        } finally{

            this.checking = false;

        }

    }

    async reconnect(session){

        const data = await this.request('/api/sessions', 'POST', {
            nickname: this.user.nickname
        });

        if(this.session !== session) return;

        this.user = data.user;
        this.session = data.session;
        this.connected = true;

        console.log('Sesión recuperada');

    }

    stopKeepAlive(){

        clearInterval(this.interval);
        this.interval = null;

    }

    async logout(){

        this.stopKeepAlive();

        const session = this.session;

        this.user = null;
        this.session = null;
        this.connectedCount = 0;
        this.connected = false;

        if(!session) return;

        try{

            await this.request('/api/sessions/' + session.id, 'DELETE');

        } catch(error){

            console.log('Error al cerrar sesión', error);

        }

    }

    async startMatch(){

        if(!this.session) throw new Error('No hay sesión activa');

        return this.request('/api/matches', 'POST', {
            sessionId: this.session.id
        });

    }

    async updateMatch(matchId, action, amount){

        if(!this.session) throw new Error('No hay sesión activa');

        const session = this.session;

        const data = await this.request('/api/matches/' + matchId, 'PUT', {
            sessionId: session.id,
            action: action,
            amount: amount
        });

        if(this.session === session){

            this.user = data.user;

        }

        return data.match;

    }

    async getMatch(matchId){

        const session = this.session;

        if(!session) throw new Error('No hay sesión activa');

        let match;

        try{

            match = await this.request('/api/matches/' + matchId);

        } catch(error){

            if(error.status === 404) return null;

            throw error;

        }

        const user = await this.request('/api/users/' + session.userId);

        if(this.session !== session){

            throw new Error('La sesión ha cambiado');

        }

        this.user = user;

        return match;

    }

}

export default new ConnectionManager();