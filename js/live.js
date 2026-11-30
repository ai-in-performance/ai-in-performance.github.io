//
// Live title: glitches a few letters every so often.
// The blinking cursor is pure CSS (.has-cursor).
//

window.addEventListener('DOMContentLoaded', () => {
    const title = document.querySelector('.live-title');
    if (!title) {
        return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const lines = [...title.querySelectorAll('.title-line')];
    const texts = lines.map(line => line.textContent);

    // Swap a few random letters for noise characters, with a colour split
    const noise = '#%&@*01<>/\\_=+?$!';
    const glitch = (index) => {
        const line = lines[index];
        const original = texts[index];
        const chars = original.split('');
        const positions = chars
            .map((c, p) => (c === ' ' ? -1 : p))
            .filter(p => p >= 0);
        const count = 2 + Math.floor(Math.random() * 3);
        for (let n = 0; n < count; n++) {
            const p = positions[Math.floor(Math.random() * positions.length)];
            chars[p] = noise[Math.floor(Math.random() * noise.length)];
        }
        line.textContent = chars.join('');
        line.classList.add('is-glitching');
        setTimeout(() => {
            line.textContent = original;
            line.classList.remove('is-glitching');
        }, 180 + Math.random() * 180);
    };

    const glitchLoop = () => {
        const index = Math.floor(Math.random() * lines.length);
        glitch(index);
        // Sometimes stutter twice in a row
        if (Math.random() < 0.4) {
            setTimeout(() => glitch(index), 420);
        }
        setTimeout(glitchLoop, 1800 + Math.random() * 2400);
    };
    setTimeout(glitchLoop, 1200);
});

//
// Interlude: dialogue lines appear one by one when scrolled into view.
//

window.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Dialogue
    const dialogue = document.querySelector('.dialogue');
    if (dialogue && !reduceMotion) {
        const lines = [...dialogue.querySelectorAll('.dl-line')];
        dialogue.classList.add('is-waiting');
        const reveal = () => {
            const rect = dialogue.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.75 || rect.bottom < 0) {
                return;
            }
            window.removeEventListener('scroll', reveal);
            lines.forEach((line, i) => {
                setTimeout(() => line.classList.add('is-shown'), 300 + i * 1100);
            });
        };
        window.addEventListener('scroll', reveal, { passive: true });
        reveal();
    }
});
