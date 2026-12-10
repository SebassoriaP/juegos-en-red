import Phaser from 'phaser';
import GameSettings from '../config/GameSettings.js';

export default class ControlsScene extends Phaser.Scene {

    constructor() {
        super('ControlsScene');
    }

    create(){

        this.cameras.main.setBackgroundColor('#000000');

        this.controls = GameSettings.getControls();
        this.selectedOption = 0;
        this.editing = false;
        this.menuTexts = [];
        this.keyTexts = [];

        this.directions = ["up", "down", "left", "right"];
        this.labels = ["ARRIBA", "ABAJO", "IZQUIERDA", "DERECHA"];

        // Título
        this.add.text(400, 60, 'CONTROLES', {
            fontFamily: 'monospace',
            fontSize: '40px',
            color: '#ffffff'
        }).setOrigin(0.5);

        // Jugador 1
        this.add.text(210, 140, 'JUGADOR 1', {
            fontFamily: 'monospace',
            fontSize: '24px',
            color: '#ff69b4'
        }).setOrigin(0.5);

        // Jugador 2
        this.add.text(590, 140, 'JUGADOR 2', {
            fontFamily: 'monospace',
            fontSize: '24px',
            color: '#00ffff'
        }).setOrigin(0.5);

        // Controles de los jugadores
        for(let player = 0; player < 2; player++){

            const x = 130 + player * 380;
            const playerName = "player" + (player + 1);

            for(let i = 0; i < this.directions.length; i++){

                const y = 200 + i * 50;

                const text = this.add.text(x, y, this.labels[i], {
                    fontFamily: 'monospace',
                    fontSize: '20px',
                    color: '#ffffff'
                }).setOrigin(0, 0.5);

                const key = this.add.text(
                    x + 170,
                    y,
                    this.formatKey(this.controls[playerName][this.directions[i]]),
                    {
                        fontFamily: 'monospace',
                        fontSize: '24px',
                        color: '#ffffff'
                    }
                ).setOrigin(0.5);

                this.menuTexts.push(text);
                this.keyTexts.push(key);

            }

        }

        // Restablecer controles
        const reset = this.add.text(400, 440, 'RESTABLECER CONTROLES', {
            fontFamily: 'monospace',
            fontSize: '22px',
            color: '#ffffff'
        }).setOrigin(0.5);

        this.menuTexts.push(reset);

        // Volver
        const back = this.add.text(400, 490, 'VOLVER', {
            fontFamily: 'monospace',
            fontSize: '22px',
            color: '#ffffff'
        }).setOrigin(0.5);

        this.menuTexts.push(back);

        // Corazón selector
        this.selector = this.add.text(100, 200, '♥', {
            fontFamily: 'monospace',
            fontSize: '26px',
            color: '#A855F7'
        }).setOrigin(0.5);

        // Mensajes
        this.message = this.add.text(400, 390, '', {
            fontFamily: 'monospace',
            fontSize: '18px',
            color: '#A855F7'
        }).setOrigin(0.5);

        // Instrucciones
        this.add.text(400, 560, [
            'FLECHAS NAVEGAR | ENTER MODIFICAR',
            'ESC VOLVER'
        ], {
            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#aaaaaa',
            align: 'center',
            lineSpacing: 8
        }).setOrigin(0.5);

        // Teclado
        this.input.keyboard.on('keydown', (event) => {

            if(event.repeat){

                return;

            }

            if(this.editing){

                this.changeKey(event);

                return;

            }

            switch(event.key){

                case 'ArrowUp':

                    this.moveUp();

                    break;

                case 'ArrowDown':

                    this.moveDown();

                    break;

                case 'ArrowLeft':

                    if(this.selectedOption >= 4 && this.selectedOption < 8){

                        this.selectedOption -= 4;

                    }

                    break;

                case 'ArrowRight':

                    if(this.selectedOption < 4){

                        this.selectedOption += 4;

                    }

                    break;

                case 'Enter':

                    this.selectOption();

                    break;

                case 'Escape':

                    this.scene.start('SettingsScene');

                    break;

            }

            this.updateSelector();

        });

        this.updateSelector();

    }

    moveUp(){

        if(this.selectedOption == 0 || this.selectedOption == 4){

            this.selectedOption = 9;

        } else if(this.selectedOption == 8){

            this.selectedOption = 3;

        } else {

            this.selectedOption--;

        }

    }

    moveDown(){

        if(this.selectedOption == 3 || this.selectedOption == 7){

            this.selectedOption = 8;

        } else if(this.selectedOption == 9){

            this.selectedOption = 0;

        } else {

            this.selectedOption++;

        }

    }

    updateSelector(){

        const text = this.menuTexts[this.selectedOption];

        this.selector.x = text.getBounds().left - 25;
        this.selector.y = text.y;

        for(let i = 0; i < this.menuTexts.length; i++){

            if(i == this.selectedOption){

                this.menuTexts[i].setColor('#ffffff');

            } else {

                this.menuTexts[i].setColor('#aaaaaa');

            }

        }

    }

    selectOption(){

        if(this.selectedOption < 8){

            this.editing = true;
            this.message.setText("Pulsa una nueva tecla");

        } else if(this.selectedOption == 8){

            this.controls = GameSettings.resetControls();

            this.updateKeys();

            this.message.setText("Controles restablecidos");

        } else {

            this.scene.start('SettingsScene');

        }

    }

    changeKey(event){

        if(event.key == 'Escape'){

            this.editing = false;
            this.message.setText("");

            return;

        }

        let key = event.key.toUpperCase();

        switch(event.key){

            case 'ArrowUp':
                key = 'UP';
                break;

            case 'ArrowDown':
                key = 'DOWN';
                break;

            case 'ArrowLeft':
                key = 'LEFT';
                break;

            case 'ArrowRight':
                key = 'RIGHT';
                break;

        }

        // Comprobar que la tecla sea válida
        if(!/^[A-Z]$/.test(key) && !["UP", "DOWN", "LEFT", "RIGHT"].includes(key)){

            this.message.setText("Tecla no válida");

            return;

        }

        // Reservar M para silenciar el juego
        if(key == 'M'){

            this.message.setText("Tecla reservada");

            return;

        }

        const player = this.selectedOption < 4 ? "player1" : "player2";
        const direction = this.directions[this.selectedOption % 4];

        // Evitar teclas repetidas
        for(const playerName of ["player1", "player2"]){

            for(const dir of this.directions){

                if(playerName == player && dir == direction){

                    continue;

                }

                if(this.controls[playerName][dir] == key){

                    this.message.setText("Esta tecla ya está asignada");

                    return;

                }

            }

        }

        this.controls[player][direction] = key;

        GameSettings.saveControls(this.controls);

        this.updateKeys();

        this.editing = false;
        this.message.setText("Control guardado");

    }

    updateKeys(){

        for(let player = 0; player < 2; player++){

            const playerName = "player" + (player + 1);

            for(let i = 0; i < this.directions.length; i++){

                const key = this.controls[playerName][this.directions[i]];

                this.keyTexts[player * 4 + i].setText(this.formatKey(key));

            }

        }

    }

    formatKey(key){

        switch(key){

            case 'UP':
                return '↑';

            case 'DOWN':
                return '↓';

            case 'LEFT':
                return '←';

            case 'RIGHT':
                return '→';

            default:
                return key;

        }

    }

}