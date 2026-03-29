
document.addEventListener('DOMContentLoaded', () => {
  const particles = document.getElementById('particles');
  if (particles) {
    for (let i = 0; i < 18; i++) {
      const s = document.createElement('span');
      s.className = 'particle';
      s.style.left = (Math.random() * 100) + '%';
      s.style.top = (Math.random() * 100) + '%';
      s.style.setProperty('--dur', (2.4 + Math.random() * 2.4) + 's');
      s.style.setProperty('--delay', (Math.random() * 2.4) + 's');
      particles.appendChild(s);
    }
  }

  const envelope = document.querySelector('.envelope');
  if (envelope) {
    setTimeout(() => envelope.classList.add('open'), 320);
  }
});

function typeBlock(containerId, textPieces, onComplete) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  let pieceIndex = 0;

  function typeNextPiece() {
    if (pieceIndex >= textPieces.length) {
      if (onComplete) onComplete();
      return;
    }

    const piece = textPieces[pieceIndex];
    const el = document.createElement(piece.tag || 'p');
    el.className = piece.className || '';
    container.appendChild(el);

    const chars = [...piece.text];
    let idx = 0;

    function typeChar() {
      if (idx < chars.length) {
        el.textContent += chars[idx];
        idx++;
        setTimeout(typeChar, 18);
      } else {
        pieceIndex++;
        setTimeout(typeNextPiece, 460);
      }
    }

    typeChar();
  }

  typeNextPiece();
}

function openSearch() {
  const q = encodeURIComponent('три метра над уровнем неба смотреть');
  window.open('https://www.google.com/search?q=' + q, '_blank');
}
