import Phaser from 'phaser';
import SoundManager from './SoundManager.js';
import GameSettings from '../config/GameSettings.js';
import ConnectionManager from '../network/ConnectionManager.js';

export default class MenuScene extends Phaser.Scene {

    constructor() {
        super('MenuScene');
    }

    preload() {
        this.load.image('logo', 'assets/images/talefor2-logo.png');

        this.load.audio("Hit", "assets/audio/Hit.wav");
        this.load.audio("PowerUp", "assets/audio/PowerUp.wav");
        this.load.audio("Muerte", "assets/audio/Muerte.wav");
        this.load.audio("MusicaMenu", "assets/audio/MusicaMenu.wav");
        this.load.audio("Start", "assets/audio/Start.wav");
        this.load.audio("SlowObstacle", "assets/audio/SlowObstacle.mp3");
        this.load.audio("heal_04", "assets/audio/heal_04.mp3");
    }

    create() {

        if(!ConnectionManager.user){

            this.scene.start('LoginScene');

            return;

        }

        this.loggingOut = false;

        this.sound.setVolume(GameSettings.getVolume() / 100);

        this.soundManager = new SoundManager(this);
        this.soundManager.playMusic("MusicaMenu", { loop: true, volume: 0.5 });

        this.input.keyboard.on('keydown-M', () => {
            this.soundManager.toggleMute();
        });

        // Fondo
        this.cameras.main.setBackgroundColor('#000000');

        // Portada
        const logo = this.add.image(400, 140, 'logo');
        logo.setDisplaySize(500, 281);

        // Usuario
        this.add.text(20, 20, 'Usuario: ' + ConnectionManager.user.nickname, {

            fontFamily: 'monospace',
            fontSize: '16px',
            color: '#ffffff'

        });

        // Estado de conexión
        this.connectionText = this.add.text(780, 20, '', {

            fontFamily: 'monospace',
            fontSize: '16px',
            color: '#22c55e'

        }).setOrigin(1, 0);

        // Estadísticas
        this.add.rectangle(400, 270, 600, 75, 0x111111)
        .setStrokeStyle(1, 0x444444);

        this.add.rectangle(300, 270, 1, 50, 0x444444);
        this.add.rectangle(500, 270, 1, 50, 0x444444);

        this.createStat(200, 250, "PARTIDAS", ConnectionManager.user.gamesPlayed);

        this.createStat(400, 250, "VICTORIAS", ConnectionManager.user.gamesWon);

        this.createStat(600, 250, "MEJOR HP", ConnectionManager.user.bestHP);

        // Opciones del menú
        this.options = ["JUGAR", "CONFIGURACIÓN", "CRÉDITOS", "CERRAR SESIÓN"];
        this.selectedOption = 0;
        this.menuTexts = [];

        for(let i = 0; i < this.options.length; i++){

            const text = this.add.text(400, 355 + i * 49, this.options[i], {
                fontFamily: 'monospace',
                fontSize: '22px',
                color: '#ffffff'
            }).setOrigin(0.5);

            this.menuTexts.push(text);

        }

        // Corazón selector
        this.selector = this.add.text(240, 355, '♥', {
            fontFamily: 'monospace',
            fontSize: '26px',
            color: '#A855F7'
        }).setOrigin(0.5);

        // Navegación
        this.input.keyboard.on('keydown-UP', () => {

            this.selectedOption--;

            if(this.selectedOption < 0){

                this.selectedOption = this.options.length - 1;

            }

            this.updateSelector();

        });

        this.input.keyboard.on('keydown-DOWN', () => {

            this.selectedOption++;

            if(this.selectedOption >= this.options.length){

                this.selectedOption = 0;

            }

            this.updateSelector();

        });

        // Confirmar opción
        this.input.keyboard.on('keydown-ENTER', () => {

            this.selectOption();

        });

        // Instrucciones
        this.add.text(400, 570, '↑ ↓ SELECCIONAR | ENTER CONFIRMAR', {
            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#aaaaaa'
        }).setOrigin(0.5);

        this.updateSelector();

        this.updateConnection();

    }

    createStat(x, y, title, value){

        this.add.text(x, y, title, {

            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#aaaaaa'

        }).setOrigin(0.5);

        this.add.text(x, y + 32, String(value), {

            fontFamily: 'monospace',
            fontSize: '26px',
            color: '#ffffff'

        }).setOrigin(0.5);

    }

    updateConnection(){

        if(ConnectionManager.connected){

            this.connectionText.setColor('#22c55e');

            this.connectionText.setText("● Conectados: " + ConnectionManager.connectedCount);

        } else {

            this.connectionText.setColor('#ff5555');

            this.connectionText.setText("● Desconectado");

        }

    }

    update(){

        this.updateConnection();

    }

    updateSelector(){

        this.selector.y = this.menuTexts[this.selectedOption].y;
        this.selector.x = this.menuTexts[this.selectedOption].getBounds().left - 25;

        for(let i = 0; i < this.menuTexts.length; i++){

            if(i == this.selectedOption){

                this.menuTexts[i].setColor('#ffffff');

            } else {

                this.menuTexts[i].setColor('#aaaaaa');

            }

        }

    }

    async selectOption(){

        if(this.loggingOut){

            return;

        }

        switch(this.selectedOption){

            case 0:

                if(!ConnectionManager.connected){

                    return;

                }

                this.soundManager.stopMusic("MusicaMenu");
                this.soundManager.playSfx("Start", { volume: 0.6 });
                this.scene.start('GameScene');

                break;

            case 1:

                this.soundManager.stopMusic("MusicaMenu");
                this.scene.start('SettingsScene');

                break;

            case 2:

                this.soundManager.stopMusic("MusicaMenu");
                this.scene.start('CreditsScene');

                break;

            case 3:

                this.loggingOut = true;

                this.soundManager.stopMusic("MusicaMenu");

                await ConnectionManager.logout();

                this.scene.start('LoginScene');

                break;

        }

    }
}