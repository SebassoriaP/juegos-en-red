import Phaser from 'phaser';
import GameSettings from '../config/GameSettings.js';

export default class SettingsScene extends Phaser.Scene {

    constructor() {
        super('SettingsScene');
    }

    create(){

        this.cameras.main.setBackgroundColor('#000000');

        this.selectedOption = 0;
        this.options = ["VOLUMEN", "CONTROLES", "VOLVER"];
        this.menuTexts = [];

        this.volume = Math.round(this.sound.volume * 100);

        // Título
        this.add.text(400, 80, 'CONFIGURACIÓN', {
            fontFamily: 'monospace',
            fontSize: '40px',
            color: '#ffffff'
        }).setOrigin(0.5);

        // Opciones
        for(let i = 0; i < this.options.length; i++){

            const text = this.add.text(300, 220 + i * 90, this.options[i], {
                fontFamily: 'monospace',
                fontSize: '24px',
                color: '#ffffff'
            }).setOrigin(0.5);

            this.menuTexts.push(text);

        }

        // Corazón selector
        this.selector = this.add.text(140, 220, '♥', {
            fontFamily: 'monospace',
            fontSize: '26px',
            color: '#A855F7'
        }).setOrigin(0.5);

        // Barra de volumen
        this.add.rectangle(500, 220, 160, 18, 0x333333);

        this.volumeBar = this.add.rectangle(
            420, 220, 160, 18, 0xA855F7
        ).setOrigin(0, 0.5);

        this.volumeText = this.add.text(640, 220, '', {
            fontFamily: 'monospace',
            fontSize: '20px',
            color: '#ffffff'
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

        // Modificar volumen
        this.input.keyboard.on('keydown-LEFT', () => {

            if(this.selectedOption == 0){

                this.changeVolume(-10);

            }

        });

        this.input.keyboard.on('keydown-RIGHT', () => {

            if(this.selectedOption == 0){

                this.changeVolume(10);

            }

        });

        // Confirmar opción
        this.input.keyboard.on('keydown-ENTER', () => {

            this.selectOption();

        });

        this.input.keyboard.once('keydown-ESC', () => {

            this.scene.start('MenuScene');

        });

        // Instrucciones
        this.add.text(400, 530, [
            '↑ ↓ SELECCIONAR | ← → AJUSTAR',
            'ENTER CONFIRMAR | ESC VOLVER'
        ], {
            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#aaaaaa',
            align: 'center',
            lineSpacing: 10
        }).setOrigin(0.5);

        this.updateSelector();
        this.updateVolume();

    }

    updateSelector(){

        this.selector.y = this.menuTexts[this.selectedOption].y;

        for(let i = 0; i < this.menuTexts.length; i++){

            if(i == this.selectedOption){

                this.menuTexts[i].setColor('#ffffff');

            } else {

                this.menuTexts[i].setColor('#aaaaaa');

            }

        }

    }

    changeVolume(amount){

        this.volume += amount;

        if(this.volume < 0){

            this.volume = 0;

        }

        if(this.volume > 100){

            this.volume = 100;

        }

        this.sound.setVolume(this.volume / 100);

        GameSettings.saveVolume(this.volume);

        this.updateVolume();

    }

    updateVolume(){

        this.volumeBar.setScale(this.volume / 100, 1);
        this.volumeText.setText(this.volume + "%");

    }

    selectOption(){

        switch(this.selectedOption){

            case 1:

                this.scene.start('ControlsScene');

                break;

            case 2:

                this.scene.start('MenuScene');

                break;

        }

    }
}