import Phaser from 'phaser';
import ConnectionManager from '../network/ConnectionManager.js';

export default class DisconnectScene extends Phaser.Scene {

    constructor(){

        super('DisconnectScene');

    }

    create(){

        this.recovering = false;

        this.add.rectangle(
            400, 300,
            800, 600,
            0x000000,
            0.85
        );

        this.add.text(400, 200, 'CONEXIÓN PERDIDA', {
            fontFamily: 'monospace',
            fontSize: '32px',
            color: '#ffffff'
        }).setOrigin(0.5);

        const heart = this.add.text(400, 280, '♥', {
            fontSize: '40px',
            color: '#A855F7'
        }).setOrigin(0.5);

        this.add.text(400, 350, 'Intentando reconectar...', {
            fontFamily: 'monospace',
            fontSize: '20px',
            color: '#aaaaaa'
        }).setOrigin(0.5);

        this.tweens.add({

            targets: heart,
            alpha: 0.3,
            duration: 700,
            yoyo: true,
            repeat: -1

        });

    }

    update(){

        if(ConnectionManager.connected && !this.recovering){

            this.recoverMatch();

        }

    }

    async recoverMatch(){

        this.recovering = true;

        try{

            const game = this.scene.get('GameScene');

            await game.matchQueue;

            const match = await ConnectionManager.getMatch(game.match.id);

            if(!ConnectionManager.connected){

                return;

            }

            if(!match || match.userId !== ConnectionManager.user.id){

                this.scene.stop('GameScene');
                this.scene.stop('PauseScene');
                this.scene.start('MenuScene');

                return;

            }

            game.reconnecting = false;

            game.input.keyboard.resetKeys();

            game.applyMatchState(match);

            if(match.status == "playing"){

                if(game.wasPaused){

                    this.scene.resume('PauseScene');

                } else {

                    this.scene.resume('GameScene');

                }

            }

            this.scene.stop();

        } catch(error){

            ConnectionManager.connected = false;

            console.log("Esperando reconexión");

        } finally{

            this.recovering = false;

        }

    }

}