import Phaser from 'phaser';

import MenuScene from './scenes/MenuScene.js';
import GameScene from './scenes/GameScene.js';
import PauseScene from './scenes/PauseScene.js';
import EndScene from './scenes/EndScene.js';
import CreditsScene from './scenes/CreditsScene.js';
import SettingsScene from './scenes/SettingsScene.js';
import ControlsScene from './scenes/ControlsScene.js';
import LoginScene from './scenes/LoginScene.js';
import DisconnectScene from './scenes/DisconnectScene.js';

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game',
    backgroundColor: '#171725',

    physics: {
        default: 'arcade',
        arcade: {
            debug: false
        }
    },

    scene: [LoginScene, MenuScene, GameScene, PauseScene, EndScene, CreditsScene, SettingsScene, ControlsScene, DisconnectScene]
};

const game = new Phaser.Game(config);