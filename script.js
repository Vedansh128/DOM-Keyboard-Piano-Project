const sounds = {
    KeyA: './24.mp3',
    KeyS: './29.mp3',
    KeyD: './36.mp3',
    KeyF: './41.mp3',
    KeyG: './48.mp3',
    KeyH: './53.mp3',
    KeyJ: './65.mp3',
    KeyK: './69.mp3',
    KeyL: './72.mp3',
    KeyZ: './79.mp3',
    KeyX: './84.mp3',
    KeyC: './85.mp3',
    KeyV: './86.mp3',
    KeyB: './87.mp3',
    KeyN: './88.mp3',
    KeyM: './89.mp3',
    KeyQ: './90.mp3',
    KeyW: './91.mp3',
    KeyE: './92.mp3',
    KeyR: './93.mp3',
    KeyT: './94.mp3',
    KeyY: './95.mp3',
    KeyU: './96.mp3',
    KeyI: './97.mp3',
    KeyO: './98.mp3',
    KeyP: './99.mp3',
};

document.addEventListener('keydown', (dets) => {
    if (sounds[dets.code]) {
        const audio = new Audio(sounds[dets.code]);
        audio.currentTime = 0;
        audio.play();
    }
});
