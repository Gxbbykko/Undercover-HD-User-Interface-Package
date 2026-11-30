document.querySelectorAll('.panel').forEach(panel => {
  const frame = panel.querySelector('.compare');
  const slider = frame.querySelector('input');
  const output = panel.querySelector('output');
  const setSplit = () => {
    const v = Number(slider.value);
    frame.style.setProperty('--split', `${v}%`);
    output.textContent = `${v}% Vanilla / ${100-v}% HD`;
    slider.setAttribute('aria-valuetext', `${v}% Vanilla, ${100-v}% HD`);
  };
  slider.addEventListener('input', setSplit);
  panel.querySelectorAll('button[data-split]').forEach(button => button.addEventListener('click', () => {
    slider.value = button.dataset.split; setSplit(); slider.focus();
  }));
  setSplit();
});
