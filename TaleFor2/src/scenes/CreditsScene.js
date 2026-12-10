import Phaser from 'phaser';

export default class CreditsScene extends Phaser.Scene {

    constructor() {
        super('CreditsScene');
    }

    create(){

        this.cameras.main.setBackgroundColor('#000000');

        // Título
        this.add.text(400, 80, 'CRÉDITOS', {
            fontFamily: 'monospace',
            fontSize: '40px',
            color: '#ffffff'
        }).setOrigin(0.5);

        // Desarrolladores
        this.add.text(400, 180, 'DESARROLLADO POR', {
            fontFamily: 'monospace',
            fontSize: '20px',
            color: '#aaaaaa'
        }).setOrigin(0.5);

        this.add.text(400, 270, [
            'Benjamín Agüera',
            'Sebastián Soria',
            'Marcos Varona'
        ], {
            fontFamily: 'monospace',
            fontSize: '24px',
            color: '#ffffff',
            align: 'center',
            lineSpacing: 15
        }).setOrigin(0.5);

        // Universidad
        this.add.text(400, 410, [
            'Juegos en Red - Grupo D',
            'Universidad Rey Juan Carlos'
        ], {
            fontFamily: 'monospace',
            fontSize: '18px',
            color: '#aaaaaa',
            align: 'center'
        }).setOrigin(0.5);

        // Volver
        this.add.text(400, 510, '♥ VOLVER', {
            fontFamily: 'monospace',
            fontSize: '24px',
            color: '#ff69b4'
        }).setOrigin(0.5);

        this.add.text(400, 560, 'ENTER / ESC', {
            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#aaaaaa'
        }).setOrigin(0.5);

        this.input.keyboard.once('keydown-ENTER', () => {

            this.scene.start('MenuScene');

        });

        this.input.keyboard.once('keydown-ESC', () => {

            this.scene.start('MenuScene');

        });

    }
}