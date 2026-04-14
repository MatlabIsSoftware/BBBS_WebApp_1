// Update time display every second
function updateTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const timeString = `${hours}:${minutes}:${seconds}`;
    document.getElementById('current-time').textContent = timeString;
}

// Fetch and display login count
async function updateLoginCount() {
    try {
        const response = await fetch('/api/login');
        const data = await response.json();
        document.getElementById('login-count').textContent = data.count;
    } catch (error) {
        console.error('Error fetching login count:', error);
    }
}

// Initialize
updateTime();
setInterval(updateTime, 1000);
updateLoginCount();
