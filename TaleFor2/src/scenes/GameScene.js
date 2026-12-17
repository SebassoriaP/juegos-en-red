import Phaser from 'phaser';
import SoundManager from './SoundManager.js';
import Player from '../entities/Player.js';
import HPBar from '../entities/HPBar.js';
import Obstacle_Manager from '../entities/Obstacle_Manager.js';
import HealingObstacle from '../entities/Obstacles/HealingObstacle.js';
import CursedObstacle from '../entities/Obstacles/CursedObstacle.js';
import Timer from '../entities/Timer.js';
import SpeedupplayerObstacle from '../entities/Obstacles/SpeedupplayerObstacle.js';
import SpeedupotherplayerObstacle from '../entities/Obstacles/SpeedupotherplayerObstacle.js';
import SlowplayerObstacle from '../entities/Obstacles/SlowplayerObstacle.js';
import SlowotherplayerObstacle from '../entities/Obstacles/SlowotherplayerObstacle.js';
import GameSettings from '../config/GameSettings.js';
import ConnectionManager from '../network/ConnectionManager.js';

// Benjamin, Sebastián y Marcos

export default class GameScene extends Phaser.Scene {

    constructor() {
        super('GameScene');
    }

    preload() {
        this.load.image('player1', 'assets/images/player1.png');
        this.load.image('player2', 'assets/images/player2.png');
        this.load.image('obstacle_texture', 'assets/images/obstacle_test.png');
        this.load.image('flecha', 'assets/images/Flecha.png');
        this.load.image('rotator_texture', 'assets/images/Rotador.png');
    }

    async create(){

        this.ready = false;
        this.finished = false;
        this.reconnecting = false;
        this.wasPaused = false;
        this.matchQueue = Promise.resolve();

        this.events.once('shutdown', () => {

            this.ready = false;
            this.finished = true;

        });

        this.physics.world.pause();

        try{

            this.match = await ConnectionManager.startMatch();

        } catch(error){

            console.log("Error al iniciar partida", error);

            this.physics.world.resume();

            this.scene.start('MenuScene');

            return;

        }

        this.soundManager = new SoundManager(this);
        this.soundManager.stopMusic("MusicaMenu");

        // Arena
        const arena = this.add.rectangle(
            400, 225,
            700, 400,
            0x202336
        );

        arena.setStrokeStyle(3, 0xffffff);

        // Límites físicos
        this.physics.world.setBounds(
            50, 25,
            700, 400
        );

        this.player1 = new Player(this, 250, 300, 'player1', null);
        this.player2 = new Player(this, 550, 300, 'player2', null);

        this.player1.setOtherPlayer(this.player2);
        this.player2.setOtherPlayer(this.player1);

        this.playerGroup = this.add.group([
            this.player1.sprite,
            this.player2.sprite
        ]);

        // HP y tiempo inicial del servidor
        this.hpBar = new HPBar(this, this.match.maxHP, this.match.hp);

        this.timer = new Timer(this, this.match.seconds, this.match.goalSeconds);

        // Obtener configuración de controles
        const controls = GameSettings.getControls();

        // Jugador 1
        this.controls1 = this.input.keyboard.addKeys(controls.player1);

        // Jugador 2
        this.controls2 = this.input.keyboard.addKeys(controls.player2);

        // Asignar controles
        this.player1.controls = this.controls1;
        this.player2.controls = this.controls2;

        this.obstacles = this.add.group();

        // Colisiones
        this.physics.add.overlap(
            this.playerGroup,
            this.obstacles,
            this.handleCollision,
            null,
            this
        );

        this.Obstacle_Manager = new Obstacle_Manager(this, 1000, 10000, 0.0, 0.01, 5000, 0.2, 40, false);

        this.input.keyboard.on('keydown-ESC', () => {

            if(!this.ready || this.finished || this.reconnecting || !ConnectionManager.connected){

                return;

            }

            this.scene.pause();
            this.scene.launch('PauseScene');

        });

        this.input.keyboard.on('keydown-M', () => {

            this.soundManager.toggleMute();

        });

        this.ready = true;

        this.physics.world.resume();

    }

    update(){

        if(!this.ready || this.finished || this.reconnecting){

            return;

        }

        if(!ConnectionManager.connected){

            this.showDisconnect();

            return;

        }

        this.player1.update();
        this.player2.update();

        this.Obstacle_Manager.update();

        this.obstacles.getChildren().slice().forEach(obstacle => {

            obstacle.parentClass.update();

        });

    }

    sendMatchAction(action, amount){

        if(!this.ready || this.finished || this.reconnecting || !ConnectionManager.connected){

            return;

        }

        const matchId = this.match.id;

        this.matchQueue = this.matchQueue.then(async () => {

            if(!this.ready || this.finished || this.reconnecting || this.match.id != matchId){

                return;

            }

            if(!ConnectionManager.connected){

                this.showDisconnect();

                return;

            }

            const match = await ConnectionManager.updateMatch(
                matchId,
                action,
                amount
            );

            if(!this.ready || this.finished || this.reconnecting || this.match.id != matchId){

                return;

            }

            this.applyMatchState(match);

        }).catch(error => {

            if(!this.ready || this.finished || this.match.id != matchId){

                return;

            }

            console.log("Error al actualizar partida", error);

            ConnectionManager.connected = false;
            ConnectionManager.connectedCount = 0;

            this.showDisconnect();

        });

    }

    applyMatchState(match){

        this.match = match;

        this.hpBar.setHP(match.hp);
        this.timer.setSeconds(match.seconds);

        if(match.status == "lost"){

            this.finished = true;

            this.soundManager.playSfx("Muerte", { volume: 0.8 });

            this.scene.stop('PauseScene');

            this.scene.start('EndScene', { winner: false });

        } else if(match.status == "won"){

            this.finished = true;

            this.scene.stop('PauseScene');

            this.scene.start('EndScene', { winner: true });

        }

    }

    showDisconnect(){

        if(!this.ready || this.finished || this.reconnecting){

            return;

        }

        this.reconnecting = true;

        this.wasPaused = this.scene.isActive('PauseScene');

        this.input.keyboard.resetKeys();

        if(this.wasPaused){

            this.scene.pause('PauseScene');

        }

        this.scene.pause('GameScene');

        this.scene.launch('DisconnectScene');

    }

    handleCollision(playerSprite, obstacleSprite){

        if(!this.ready || this.finished || this.reconnecting || !ConnectionManager.connected){

            return;

        }

        const player = playerSprite.parentClass;
        const obstacle = obstacleSprite.parentClass;

        const colision = obstacle.executeCollision(player);

        if(colision){

            if(obstacle instanceof SpeedupplayerObstacle || obstacle instanceof SpeedupotherplayerObstacle){

                // Obstáculos que dan velocidad al jugador o al compañero
                this.soundManager.playSfx("PowerUp", { volume: 0.65 });

            } else if(obstacle instanceof CursedObstacle){

                // Obstáculo rojo que quita 2 puntos de vida
                this.soundManager.playSfx("Hit", { volume: 0.7 });

            } else if(obstacle instanceof SlowplayerObstacle || obstacle instanceof SlowotherplayerObstacle){

                // Obstáculo que ralentiza al jugador
                this.soundManager.playSfx("SlowObstacle", { volume: 0.7 });

            } else if(obstacle instanceof HealingObstacle){

                // Obstáculo que cura al jugador
                this.soundManager.playSfx("heal_04", { volume: 0.4 });

            } else {

                // Obstáculo normal que quita 1 punto de vida
                this.soundManager.playSfx("Hit", { volume: 0.7 });

            }

            obstacle.destroy();

        }

    }

    addObstacle(obstacle){

        this.obstacles.add(obstacle.sprite);

    }

    getRandomPlayerCoordinates(){

        const players = [this.player1, this.player2];

        const randomPlayer = Phaser.Utils.Array.GetRandom(players);

        return {

            x: randomPlayer.sprite.x,
            y: randomPlayer.sprite.y

        };

    }

}