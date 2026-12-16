import Phaser from 'phaser';
import SoundManager from './SoundManager.js';
import GameSettings from '../config/GameSettings.js';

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

        fetch("/api/health")
        .then(response => {

            if(response.ok == true){

                return response.json();

            }

            throw new Error("Error HTTP: " + response.status);


        })
        .then(data => console.log(data))

        .catch(error => {

            console.log("Error de conexión", error);

        });


        this.sound.setVolume(GameSettings.getVolume() / 100);

        this.soundManager = new SoundManager(this);
        this.soundManager.playMusic("MusicaMenu", { loop: true, volume: 0.5 });

        this.input.keyboard.on('keydown-M', () => {
            this.soundManager.toggleMute();
        });

        // Fondo
        this.cameras.main.setBackgroundColor('#000000');

        // Portada
        const logo = this.add.image(400, 180, 'logo');
        logo.setDisplaySize(650, 366);

        // Opciones del menú
        this.options = ["JUGAR", "CONFIGURACIÓN", "CRÉDITOS"];
        this.selectedOption = 0;
        this.menuTexts = [];

        for(let i = 0; i < this.options.length; i++){

            const text = this.add.text(400, 370 + i * 50, this.options[i], {
                fontFamily: 'monospace',
                fontSize: '22px',
                color: '#ffffff'
            }).setOrigin(0.5);

            this.menuTexts.push(text);

        }

        // Corazón selector
        this.selector = this.add.text(240, 370, '♥', {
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
        this.add.text(400, 560, '↑ ↓ SELECCIONAR | ENTER CONFIRMAR', {
            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#aaaaaa'
        }).setOrigin(0.5);

        this.updateSelector();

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

    selectOption(){

        switch(this.selectedOption){

            case 0:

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

        }

    }
}