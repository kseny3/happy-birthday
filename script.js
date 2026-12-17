const openBtn = document.getElementById('openBtn');
const intro = document.getElementById('intro');
const mainContent = document.getElementById('mainContent');
const music = document.getElementById('music');

let celebrationStarted = false;

function createFallingDecorations() {
    const decorations = ['🌸', '🌷', '🌺', '🎂', '🎉', '🎊', '💗', '✨'];

    function createItem() {
        const item = document.createElement('div');

        item.className = 'falling-item';
        item.textContent =
            decorations[Math.floor(Math.random() * decorations.length)];

        item.style.left = Math.random() * 100 + 'vw';
        item.style.fontSize = (20 + Math.random() * 20) + 'px';
        item.style.animationDuration = (5 + Math.random() * 5) + 's';

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 11000);
    }

    setInterval(createItem, 450);
}

openBtn.addEventListener('click', async () => {
    intro.style.display = 'none';

    mainContent.hidden = false;
    mainContent.style.display = 'block';

    window.scrollTo(0, 0);

    if (!celebrationStarted) {
        celebrationStarted = true;
        createFallingDecorations();
    }

    try {
        await music.play();
    } catch (error) {
        console.log('Музыка не запустилась:', error);
    }
});