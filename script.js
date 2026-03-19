const form = document.getElementById('smartForm');
const statusDiv = document.getElementById('status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const temperature = document.getElementById('temperature').value;
  const motion = document.getElementById('motion').value;
  const time = document.getElementById('time').value;

  try {
    const response = await fetch('http://localhost:5678/webhook-test/smart-home', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ temperature, motion, time })
    });

    const data = await response.json();

    // Update status
    document.getElementById('ac').textContent = `❄️ AC: ${data.ac}`;
    document.getElementById('heater').textContent = `🔥 Heater: ${data.heater}`;
    document.getElementById('light').textContent = `💡 Light: ${data.light}`;
    document.getElementById('security').textContent = `🚨 Security: ${data.security}`;

    statusDiv.classList.remove('hidden');

  } catch (err) {
    alert('Error connecting to Smart Home backend.');
    console.error(err);
  }
});