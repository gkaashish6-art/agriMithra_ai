let currentImageBase64 = null;
let cameraStream = null;

function initCamera() {
  const zone = document.getElementById('uploadZone');
  const fileInput = document.getElementById('fileInput');
  const captureBtn = document.getElementById('captureBtn');
  const preview = document.getElementById('imagePreview');
  const previewImg = document.getElementById('previewImg');
  const removeBtn = document.getElementById('removeImg');

  // Drag & Drop
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('dragover'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
  zone.addEventListener('drop', e => {
    e.preventDefault(); zone.classList.remove('dragover');
    if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
  });
  zone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', e => { if (e.target.files.length) handleFile(e.target.files[0]); });

  // Camera capture
  captureBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      cameraStream = stream;
      const video = document.createElement('video');
      video.srcObject = stream; video.autoplay = true; video.playsInline = true;
      
      const modal = document.createElement('div');
      modal.style.cssText = 'position:fixed;inset:0;z-index:999;background:rgba(0,0,0,0.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;';
      video.style.cssText = 'max-width:90%;max-height:70vh;border-radius:16px;';
      
      const snapBtn = document.createElement('button');
      snapBtn.textContent = '📸 Capture';
      snapBtn.className = 'btn btn-primary';
      
      const cancelBtn = document.createElement('button');
      cancelBtn.textContent = '✕ Cancel';
      cancelBtn.className = 'btn btn-secondary';
      
      const btnRow = document.createElement('div');
      btnRow.style.cssText = 'display:flex;gap:12px;';
      btnRow.appendChild(snapBtn); btnRow.appendChild(cancelBtn);
      modal.appendChild(video); modal.appendChild(btnRow);
      document.body.appendChild(modal);

      snapBtn.onclick = () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth; canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setImage(dataUrl);
        stopCamera(); document.body.removeChild(modal);
      };
      cancelBtn.onclick = () => { stopCamera(); document.body.removeChild(modal); };
    } catch (err) {
      showToast('Camera access denied or not available', 'error');
    }
  });

  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    clearImage();
  });
}

function handleFile(file) {
  if (!file.type.startsWith('image/')) { showToast('Please select an image file', 'error'); return; }
  if (file.size > 10 * 1024 * 1024) { showToast('Image must be under 10MB', 'error'); return; }

  const reader = new FileReader();
  reader.onload = (e) => setImage(e.target.result);
  reader.readAsDataURL(file);
}

function setImage(dataUrl) {
  currentImageBase64 = dataUrl;
  const preview = document.getElementById('imagePreview');
  const previewImg = document.getElementById('previewImg');
  const zone = document.getElementById('uploadZone');
  previewImg.src = dataUrl;
  preview.style.display = 'block';
  zone.style.display = 'none';
}

function clearImage() {
  currentImageBase64 = null;
  const preview = document.getElementById('imagePreview');
  const zone = document.getElementById('uploadZone');
  preview.style.display = 'none';
  zone.style.display = 'block';
  document.getElementById('fileInput').value = '';
}

function getImageBase64() {
  if (!currentImageBase64) return null;
  return currentImageBase64.split(',')[1]; // strip data:image/...;base64,
}

function getImageMimeType() {
  if (!currentImageBase64) return null;
  const match = currentImageBase64.match(/^data:(image\/\w+);/);
  return match ? match[1] : 'image/jpeg';
}

function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(t => t.stop());
    cameraStream = null;
  }
}
