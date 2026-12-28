(() => {
  const views = document.querySelector('.q-views');
  const link = document.querySelector('.q-gallery a');
  const photo = link.querySelector('img');
  function choosePack(button) {
    const count = button.dataset.pack;
    document.querySelectorAll('[data-pack]').forEach(item => item.setAttribute('aria-pressed', item === button));
    const angles = count === '30'
      ? [['', 'С капсулами'], ['-front', 'Вид спереди'], ['-info', 'Состав']]
      : [['', 'С капсулами'], ['-side', 'Вид сбоку'], ['-info', 'Состав'], ['-back', 'Маркировка']];
    views.replaceChildren();
    for (const [suffix, title] of angles) {
      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.textContent = title;
      thumb.onclick = () => {
        for (const item of views.children) item.setAttribute('aria-pressed', item === thumb);
        link.href = photo.src = '/assets/img/q10/' + count + suffix + '.webp';
        photo.alt = 'Коэнзим Q10 Актив, ' + count + ' капсул. ' + title;
      };
      views.append(thumb);
    }
    views.firstElementChild.click();
  }
  for (const button of document.querySelectorAll('[data-pack]')) button.onclick = () => choosePack(button);
  choosePack(document.querySelector('[data-pack="30"]'));
})();
