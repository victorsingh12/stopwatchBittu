let startTime = 0;
let elapsedTime = 0;
let interval;

const display = document.getElementById("display");
const laps = document.getElementById("laps");
const themeToggle = document.getElementById("themeToggle");

document.getElementById("start").onclick = () => {
    if (!interval) {
        startTime = Date.now() - elapsedTime;
        interval = setInterval(updateTime, 10);
    }
};

document.getElementById("pause").onclick = () => {
    clearInterval(interval);
    interval = null;
};

document.getElementById("reset").onclick = () => {
    clearInterval(interval);
    interval = null;
    startTime = 0;
    elapsedTime = 0;
    display.textContent = "00:00:00.00";
    laps.innerHTML = "";
};

document.getElementById("lap").onclick = () => {
    if (elapsedTime > 0) {
        const li = document.createElement("li");
        li.textContent = display.textContent;
        laps.appendChild(li);
    }
};

// Update Stopwatch
function updateTime() {
    elapsedTime = Date.now() - startTime;

    let ms = Math.floor((elapsedTime % 1000) / 10);
    let sec = Math.floor((elapsedTime / 1000) % 60);
    let min = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let hr = Math.floor(elapsedTime / (1000 * 60 * 60));

    display.textContent =
        `${pad(hr)}:${pad(min)}:${pad(sec)}.${pad(ms)}`;
}

function pad(num) {
    return num.toString().padStart(2, "0");
}

// Theme Toggle
themeToggle.onclick = () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = 
        document.body.classList.contains("dark") ? "☀️" : "🌙";
};

let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent Chrome 67+ from automatically showing the prompt
    e.preventDefault();
    deferredPrompt = e;

    // Show your own "Install App" button if you want
    const installBtn = document.createElement('button');
    installBtn.textContent = 'Install App';
    installBtn.style.position = 'fixed';
    installBtn.style.bottom = '80px';
    installBtn.style.right = '20px';
    installBtn.style.padding = '10px 20px';
    installBtn.style.zIndex = '1000';
    document.body.appendChild(installBtn);

    installBtn.addEventListener('click', async () => {
        installBtn.style.display = 'none';
        deferredPrompt.prompt();  // Show browser install prompt
        const choiceResult = await deferredPrompt.userChoice;
        console.log(choiceResult.outcome);
        deferredPrompt = null;
    });
});

