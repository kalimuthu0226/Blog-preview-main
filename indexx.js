const button = document.getElementById('colorBtn');
const colorCodeText = document.getElementById('colorCode');

function getRandomColor() {
  const hex = Math.floor(Math.random() * 0xffffff).toString(16);
  return `#${hex.padStart(6, '0')}`;
}

button.addEventListener('click', () => {
  const randomColor = getRandomColor();
  document.body.style.backgroundColor = randomColor;
  colorCodeText.textContent = `Current Color: ${randomColor}`;
});
