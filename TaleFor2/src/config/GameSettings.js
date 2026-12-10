export default class GameSettings {

    static defaultControls(){

        return {
            player1: {
                up: 'W',
                down: 'S',
                left: 'A',
                right: 'D'
            },
            player2: {
                up: 'UP',
                down: 'DOWN',
                left: 'LEFT',
                right: 'RIGHT'
            }
        };

    }

    static getControls(){

        const controls = localStorage.getItem('controls');

        if(controls){

            return JSON.parse(controls);

        }

        return this.defaultControls();

    }

    static saveControls(controls){

        localStorage.setItem('controls', JSON.stringify(controls));

    }

    static resetControls(){

        localStorage.removeItem('controls');

        return this.defaultControls();

    }

    static getVolume(){

        const volume = localStorage.getItem('volume');

        if(volume !== null){

            return Number(volume);

        }

        return 100;

    }

    static saveVolume(volume){

        localStorage.setItem('volume', volume);

    }

}