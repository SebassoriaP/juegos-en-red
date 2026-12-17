import Phaser from 'phaser';
import ConnectionManager from '../network/ConnectionManager.js';

export default class LoginScene extends Phaser.Scene {

    constructor(){

        super('LoginScene');

    }

    preload(){

        this.load.image('logo', 'assets/images/talefor2-logo.png');

    }

    create(){

        this.cameras.main.setBackgroundColor('#000000');

        this.nickname = "";

        this.loading = false;

        const logo = this.add.image(400, 140, 'logo');

        logo.setDisplaySize(500, 281);

        this.add.text(400, 250, 'INICIAR SESIÓN', {

            fontFamily: 'monospace',
            fontSize: '28px',
            color: '#ffffff'

        }).setOrigin(0.5);

        this.add.text(400, 305, 'Introduce tu nickname', {

            fontFamily: 'monospace',
            fontSize: '18px',
            color: '#aaaaaa'

        }).setOrigin(0.5);

        this.add.rectangle(400, 352, 350, 55, 0x111111)
        .setStrokeStyle(2, 0xffffff);

        this.nicknameText = this.add.text(400, 352, '_', {

            fontFamily: 'monospace',
            fontSize: '24px',
            color: '#ffffff'

        }).setOrigin(0.5);

        const enterText = this.add.text(400, 440, '♥ ENTRAR', {

            fontFamily: 'monospace',
            fontSize: '26px',
            color: '#A855F7'

        }).setOrigin(0.5);

        enterText.setInteractive({ useHandCursor: true });

        enterText.on('pointerdown', () => {

            this.login();

        });

        this.messageText = this.add.text(400, 495, '', {

            fontFamily: 'monospace',
            fontSize: '16px',
            color: '#ff5555',
            align: 'center',
            wordWrap: { width: 650 }

        }).setOrigin(0.5);

        this.add.text(400, 560, 'ENTER CONFIRMAR', {

            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#aaaaaa'

        }).setOrigin(0.5);

        this.input.keyboard.on('keydown', (event) => {

            if(this.loading){

                return;

            }

            if(event.key == 'Enter'){

                this.login();

                return;

            }

            if(event.key == 'Backspace'){

                this.nickname = this.nickname.slice(0, -1);

            } else if(/^[a-zA-Z0-9_]$/.test(event.key) && this.nickname.length < 16){

                this.nickname += event.key;

            }

            this.nicknameText.setText(this.nickname + "_");

        });

    }

    async login(){

        if(this.loading){

            return;

        }

        if(this.nickname.trim() == ""){

            this.messageText.setText("Introduce un nickname");

            return;

        }

        this.loading = true;

        this.messageText.setColor('#aaaaaa');

        this.messageText.setText("Conectando...");

        try{

            await ConnectionManager.login(this.nickname);

            this.scene.start('MenuScene');

        } catch(error){

            console.log("Error de conexión", error);

            this.messageText.setColor('#ff5555');

            this.messageText.setText("No se pudo iniciar sesión. Inténtalo nuevamente.");

        } finally{

            this.loading = false;

        }

    }

}