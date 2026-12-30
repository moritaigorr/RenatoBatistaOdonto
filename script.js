const copyPix = document.getElementById('copy-pix');
const pixStatus = document.getElementById('pix-status');
copyPix.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyPix.dataset.pix);
    pixStatus.textContent = 'Chave copiada. Confira o destinatário no seu banco.';
  } catch {
    pixStatus.textContent = 'Não foi possível copiar. Digite a chave exibida acima no aplicativo do seu banco.';
  }
});
