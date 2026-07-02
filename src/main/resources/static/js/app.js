const fileInput = document.getElementById('fileInput');
const sendButton = document.getElementById('sendButton');
const statusText = document.getElementById('status');

sendButton.addEventListener('click', async () => {
  const file = fileInput.files[0];

  if (!file) {
    statusText.textContent = 'Selecione uma planilha primeiro.';
    return;
  }

  const formData = new FormData();
  formData.append('file', file);

  statusText.textContent = 'Enviando...';

  try {
    const response = await fetch('/api/spreadsheets/process', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (!response.ok) {
      statusText.textContent = data.message || 'Erro ao enviar arquivo.';
      return;
    }

    statusText.textContent = data.message;
  } catch (error) {
    statusText.textContent = 'Não foi possível conectar ao backend.';
  }
});