document.addEventListener('DOMContentLoaded', () => {
  // State
  const state = {
    template: 'modern',
    accentColor: '#6C63FF',
    photo: '',
    name: 'Alexandra Morgan',
    designation: 'Senior Product Designer',
    company: 'Acme Corp',
    tagline: 'Crafting experiences, one pixel at a time',
    email: 'hello@example.com',
    phone: '+1 (555) 000-0000',
    website: 'https://yourwebsite.com',
    address: 'New York, NY',
    linkedin: 'linkedin.com/in/username',
    twitter: '@username',
    github: 'github.com/username',
    instagram: '@username'
  };

  // DOM Elements
  const cardWrapper = document.getElementById('cardWrapper');
  const btnFlip = document.getElementById('btnFlip');
  const btnReset = document.getElementById('btnReset');
  const btnDownloadPng = document.getElementById('btnDownloadPng');
  const btnDownloadPdf = document.getElementById('btnDownloadPdf');
  const photoInput = document.getElementById('photoInput');
  const photoUploadArea = document.getElementById('photoUploadArea');
  const photoPreviewThumb = document.getElementById('photoPreviewThumb');
  const photoPlaceholder = document.getElementById('photoPlaceholder');
  const removePhoto = document.getElementById('removePhoto');
  const customColorInput = document.getElementById('customColor');
  const toast = document.getElementById('toast');

  // Input Mapping
  const inputs = {
    name: document.getElementById('inputName'),
    designation: document.getElementById('inputDesignation'),
    company: document.getElementById('inputCompany'),
    tagline: document.getElementById('inputTagline'),
    email: document.getElementById('inputEmail'),
    phone: document.getElementById('inputPhone'),
    website: document.getElementById('inputWebsite'),
    address: document.getElementById('inputAddress'),
    linkedin: document.getElementById('inputLinkedin'),
    twitter: document.getElementById('inputTwitter'),
    github: document.getElementById('inputGithub'),
    instagram: document.getElementById('inputInstagram')
  };

  // Initialize
  function init() {
    setupEventListeners();
    renderCard();
    syncInputs();
  }

  function setupEventListeners() {
    // Text Inputs
    Object.keys(inputs).forEach(key => {
      inputs[key].addEventListener('input', (e) => {
        state[key] = e.target.value;
        renderCard();
      });
    });

    // Template Selection
    document.querySelectorAll('.tpl-thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        document.querySelectorAll('.tpl-thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        state.template = thumb.dataset.tpl;
        renderCard();
      });
    });

    // Color Swatches
    document.querySelectorAll('.swatch').forEach(swatch => {
      swatch.addEventListener('click', () => {
        document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        const color = swatch.dataset.color;
        state.accentColor = color;
        updateAccentColor(color);
      });
    });

    // Custom Color
    customColorInput.addEventListener('input', (e) => {
      const color = e.target.value;
      state.accentColor = color;
      updateAccentColor(color);
      document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    });

    // Photo Upload
    photoUploadArea.addEventListener('click', () => photoInput.click());
    photoInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          state.photo = event.target.result;
          updatePhotoPreview();
          renderCard();
        };
        reader.readAsDataURL(file);
      }
    });

    removePhoto.addEventListener('click', () => {
      state.photo = '';
      updatePhotoPreview();
      renderCard();
      photoInput.value = '';
    });

    // Flip Card
    btnFlip.addEventListener('click', () => {
      cardWrapper.classList.toggle('flipped');
    });

    // Reset
    btnReset.addEventListener('click', () => {
      if (confirm('Are you sure you want to reset all fields?')) {
        resetState();
      }
    });

    // Downloads
    btnDownloadPng.addEventListener('click', () => downloadCard('png'));
    btnDownloadPdf.addEventListener('click', () => downloadCard('pdf'));
  }

  function updateAccentColor(color) {
    document.documentElement.style.setProperty('--accent', color);
    // Darken color for hover states if needed
    const darken = (col, amt) => {
      let usePound = false;
      if (col[0] == "#") { col = col.slice(1); usePound = true; }
      let num = parseInt(col, 16);
      let r = (num >> 16) - amt;
      if (r > 255) r = 255; else if (r < 0) r = 0;
      let b = ((num >> 8) & 0x00FF) - amt;
      if (b > 255) b = 255; else if (b < 0) b = 0;
      let g = (num & 0x0000FF) - amt;
      if (g > 255) g = 255; else if (g < 0) g = 0;
      return (usePound ? "#" : "") + (g | (b << 8) | (r << 16)).toString(16).padStart(6, '0');
    };
    document.documentElement.style.setProperty('--accent-dark', darken(color, 20));
  }

  function updatePhotoPreview() {
    if (state.photo) {
      photoPreviewThumb.src = state.photo;
      photoPreviewThumb.style.display = 'block';
      photoPlaceholder.style.display = 'none';
      removePhoto.style.display = 'flex';
    } else {
      photoPreviewThumb.src = '';
      photoPreviewThumb.style.display = 'none';
      photoPlaceholder.style.display = 'flex';
      removePhoto.style.display = 'none';
    }
  }

  function syncInputs() {
    Object.keys(inputs).forEach(key => {
      inputs[key].value = state[key];
    });
    updateAccentColor(state.accentColor);
    updatePhotoPreview();
  }

  function resetState() {
    state.template = 'modern';
    state.accentColor = '#6C63FF';
    state.photo = '';
    state.name = 'Alexandra Morgan';
    state.designation = 'Senior Product Designer';
    state.company = 'Acme Corp';
    state.tagline = 'Crafting experiences, one pixel at a time';
    state.email = 'hello@example.com';
    state.phone = '+1 (555) 000-0000';
    state.website = 'https://yourwebsite.com';
    state.address = 'New York, NY';
    state.linkedin = 'linkedin.com/in/username';
    state.twitter = '@username';
    state.github = 'github.com/username';
    state.instagram = '@username';

    syncInputs();
    renderCard();
    showToast('All fields have been reset.');
  }

  function renderCard() {
    const { template, photo, name, designation, company, tagline, email, phone, website, address, linkedin, twitter, github, instagram } = state;
    
    // Maintain flipped state if it exists
    const isFlipped = cardWrapper.classList.contains('flipped');
    cardWrapper.className = `card-wrapper card-${template}${isFlipped ? ' flipped' : ''}`;
    
    const photoHtml = photo ? `<img src="${photo}" class="card-photo" alt="Profile">` : '';
    
    const socialHtml = `
      <div class="social-icons">
        ${linkedin ? '<i class="fa-brands fa-linkedin"></i>' : ''}
        ${twitter ? '<i class="fa-brands fa-x-twitter"></i>' : ''}
        ${github ? '<i class="fa-brands fa-github"></i>' : ''}
        ${instagram ? '<i class="fa-brands fa-instagram"></i>' : ''}
      </div>
    `;

    let frontInner = '';
    let backInner = '';

    switch (template) {
      case 'modern':
        frontInner = `
          <div class="card-content">
            <div class="accent-bar"></div>
            <div class="photo-box">${photoHtml}</div>
            <h2 class="card-name">${name || 'Your Name'}</h2>
            <p class="card-designation">${designation || 'Designation'}</p>
            <ul class="contact-list">
              ${email ? `<li class="contact-item"><i class="fa-solid fa-envelope"></i> ${email}</li>` : ''}
              ${phone ? `<li class="contact-item"><i class="fa-solid fa-phone"></i> ${phone}</li>` : ''}
              ${website ? `<li class="contact-item"><i class="fa-solid fa-globe"></i> ${website}</li>` : ''}
            </ul>
          </div>
        `;
        backInner = `
          <div class="card-content">
            <div class="logo"><i class="fa-solid fa-id-card"></i></div>
            <h3 class="card-company">${company || 'Company Name'}</h3>
            <p class="card-tagline">${tagline || ''}</p>
            ${socialHtml}
          </div>
        `;
        break;

      case 'classic':
        frontInner = `
          <div class="card-content">
            <div class="photo-box">${photoHtml}</div>
            <h2 class="card-name">${name || 'Your Name'}</h2>
            <p class="card-designation">${designation || 'Designation'}</p>
            <div class="divider"></div>
            <div class="contact-row">
              ${phone ? `<span>${phone}</span>` : ''}
              ${email ? `<span>${email}</span>` : ''}
            </div>
          </div>
        `;
        backInner = `
          <div class="card-content">
            <h3 class="card-company">${company || 'Company Name'}</h3>
            <p class="card-tagline">${tagline || ''}</p>
            ${socialHtml}
          </div>
        `;
        break;

      case 'minimal':
        frontInner = `
          <div class="card-content">
            <h2 class="card-name">${name || 'Your Name'}</h2>
            <p class="card-designation">${designation || 'Designation'}</p>
            <div class="contact-grid">
              ${email ? `<div>${email}</div>` : ''}
              ${phone ? `<div>${phone}</div>` : ''}
              ${website ? `<div>${website}</div>` : ''}
              ${address ? `<div>${address}</div>` : ''}
            </div>
          </div>
        `;
        backInner = `
          <div class="card-content" style="justify-content:center; align-items:center;">
            <div class="logo" style="font-size:2rem;"><i class="fa-solid fa-id-card"></i></div>
          </div>
        `;
        break;

      case 'dark':
        frontInner = `
          <div class="card-content">
            <h2 class="card-name">${name || 'Your Name'}</h2>
            <p class="card-designation">${designation || 'Designation'}</p>
            <div style="margin-top:20px;">
              ${email ? `<div class="contact-item" style="font-size:0.75rem; margin-bottom:5px;"><i class="fa-solid fa-envelope"></i> ${email}</div>` : ''}
              ${phone ? `<div class="contact-item" style="font-size:0.75rem;"><i class="fa-solid fa-phone"></i> ${phone}</div>` : ''}
            </div>
            ${socialHtml}
          </div>
        `;
        backInner = `
          <div class="card-content">
            <h3 class="card-company" style="color:white;">${company || 'Company Name'}</h3>
            <p class="card-tagline">${tagline || ''}</p>
          </div>
        `;
        break;

      case 'creative':
        frontInner = `
          <div class="card-content">
            <div class="bg-shape"></div>
            <h2 class="card-name">${name || 'Your Name'}</h2>
            <p class="card-designation" style="font-weight:700;">${designation || 'Designation'}</p>
            <p class="card-company" style="font-size:0.8rem; margin-top:10px;">${company || ''}</p>
            <div style="margin-top:auto;">
              ${email ? `<div style="font-size:0.7rem;">${email}</div>` : ''}
              ${phone ? `<div style="font-size:0.7rem;">${phone}</div>` : ''}
            </div>
          </div>
        `;
        backInner = `
          <div class="card-content" style="background:var(--accent); color:white;">
            <div class="logo"><i class="fa-solid fa-id-card" style="color:white;"></i></div>
            <p class="card-tagline" style="color:rgba(255,255,255,0.8);">${tagline || ''}</p>
            ${socialHtml.replace(/color: var\(--accent\)/g, 'color: white')}
          </div>
        `;
        break;
    }

    cardWrapper.innerHTML = `
      <div class="card-face card-front">${frontInner}</div>
      <div class="card-face card-back">${backInner}</div>
    `;
  }

  async function downloadCard(format) {
    console.log(`Starting download: ${format}`);
    const isFlipped = cardWrapper.classList.contains('flipped');
    // Ensure we capture the front side first if it's flipped
    if (isFlipped) cardWrapper.classList.remove('flipped');
    
    showToast(`Generating ${format.toUpperCase()}...`);

    try {
      console.log('Capturing card with html2canvas...');
      const canvas = await html2canvas(cardWrapper, {
        scale: 3, // High quality
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: true // Enable logging for debugging
      });

      console.log('Canvas generated successfully');

      if (format === 'png') {
        const link = document.createElement('a');
        link.download = `business-card-${state.name.replace(/\s+/g, '-').toLowerCase()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        console.log('PNG download triggered');
      } else if (format === 'pdf') {
        const { jsPDF } = window.jspdf;
        console.log('Initializing jsPDF...');
        // Business card size: 3.5 x 2 inches
        // 1 inch = 72 points
        const pdf = new jsPDF('l', 'pt', [252, 144]);
        const imgData = canvas.toDataURL('image/png');
        pdf.addImage(imgData, 'PNG', 0, 0, 252, 144);
        pdf.save(`business-card-${state.name.replace(/\s+/g, '-').toLowerCase()}.pdf`);
        console.log('PDF download triggered');
      }
      
      showToast('Download started!');
    } catch (error) {
      console.error('Export failed:', error);
      showToast('Export failed. Please check console for details.');
    } finally {
      if (isFlipped) cardWrapper.classList.add('flipped');
    }
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  init();
});
