// Icône du paquet : image choisie, ou initiales sur un aplat.
export function drawIcon(canvas, { title, color, image }) {
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.height = 512;
  ctx.fillStyle = `#${color}`;
  ctx.fillRect(0, 0, 512, 512);
  if (image) { ctx.drawImage(image, 0, 0, 512, 512); return; }
  const words = title.trim().split(/\s+/).filter(Boolean);
  const initials = (words.length > 1 ? words[0][0] + words[1][0] : (words[0] || '?').slice(0, 2)).toUpperCase();
  ctx.fillStyle = '#fff';
  ctx.font = "600 200px 'Geist Sans', sans-serif";
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(initials, 48, 440);
}
