const dialog = document.querySelector('.practice-dialog');
const form = document.querySelector('#practice-form');
const status = document.querySelector('#cms-status');
const fields = [
  ['heading', '#hero-title'],
  ['intro', '#hero-intro'],
  ['hours', '#opening-hours'],
].map(([name, selector]) => {
  const preview = document.querySelector(selector);
  return { input: form.elements.namedItem(name), preview, original: preview.textContent };
});

for (const { input } of fields) {
  input.addEventListener('input', () => input.setCustomValidity(''));
}

document.querySelector('.practice-trigger').addEventListener('click', () => {
  for (const { input, preview } of fields) {
    input.setCustomValidity('');
    input.value = preview.textContent;
  }
  dialog.showModal();
});

document.querySelector('#practice-close').addEventListener('click', () => dialog.close());

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const empty = fields.find(({ input }) => !input.value.trim());
  if (empty) {
    empty.input.setCustomValidity('Gib bitte einen Text ein.');
    empty.input.reportValidity();
    return;
  }

  for (const { input, preview } of fields) {
    preview.textContent = input.value.trim();
  }
  dialog.close();
  status.textContent = 'Vorschau aktualisiert';
});

document.querySelector('#practice-reset').addEventListener('click', () => {
  for (const { preview, original } of fields) {
    preview.textContent = original;
  }
  dialog.close();
  status.textContent = 'Beispiel wiederhergestellt';
});
