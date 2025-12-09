function updateTime() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');

  // Determine AM or PM
  const ampm = hours >= 12 ? 'PM' : 'AM';

  // Convert to 12-hour format
  hours = hours % 12 || 12;
  const hoursString = hours.toString().padStart(2, '0');

  // Update DOM
  document.getElementById('hours').textContent = hoursString;
  document.getElementById('minutes-seconds').textContent = `${minutes}:${seconds}`;
  document.getElementById('ampm').textContent = ampm;

  requestAnimationFrame(updateTime);
}

window.onload = updateTime;
