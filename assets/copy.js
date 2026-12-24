// 복사 버튼은 이 스크립트가 만든다. 스크립트가 꺼져 있으면 누를 수 없는 버튼도 보이지 않는다.
const RESET_DELAY_MS = 2000;

if (navigator.clipboard) {
  for (const box of document.querySelectorAll('.code[data-copy]')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy';
    button.setAttribute('aria-live', 'polite');
    button.textContent = '복사';
    button.setAttribute('aria-label', `${box.dataset.copy} 복사`);

    button.addEventListener('click', async () => {
      const label = await navigator.clipboard
        .writeText(box.querySelector('code').textContent)
        .then(() => '복사함', () => '복사하지 못함');
      button.textContent = label;
      button.setAttribute('aria-label', label);
      setTimeout(() => {
        button.textContent = '복사';
        button.setAttribute('aria-label', `${box.dataset.copy} 복사`);
      }, RESET_DELAY_MS);
    });
    box.classList.add('has-copy');
    box.prepend(button);
  }
}
