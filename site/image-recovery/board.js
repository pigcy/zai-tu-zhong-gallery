const scopes = [
  [609, 50, document.querySelector('#note').textContent],
  [584, 42, '主图库共 4,173 份不同文件。核心样本中读回 27 份，其余样本中读回 599 份。'],
  [26, 8, '另一处存档共 20,508 份不同文件。这里保留与主图库重合的一份，仅在合并统计时扣除。']
];

const buttons = document.querySelectorAll('[role="group"] button');
buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    buttons.forEach(other => other.setAttribute('aria-pressed', String(button === other)));
    const [direct, corrected, note] = scopes[index];
    document.querySelector('#total').textContent = direct + corrected;
    document.querySelector('#direct').textContent = direct;
    document.querySelector('#corrected').textContent = corrected;
    document.querySelector('#note').textContent = note;
    document.querySelector('.bar').style.setProperty('--share', (direct * 100 / (direct + corrected)) + '%');
    let first = true;
    for (const card of document.querySelectorAll('details[data-source]')) {
      card.hidden = index !== 0 && Number(card.dataset.source) !== index;
      card.open = first && !card.hidden;
      if (card.open) first = false;
    }
  });
});
