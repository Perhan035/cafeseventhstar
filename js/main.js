// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
  // Ensure nav has Author and ZIP links (idempotent)
  const nav = document.getElementById('main-nav');
  if (nav) {
    if (!document.querySelector('a[href="author.html"]')) {
      const liAuthor = document.createElement('li');
      liAuthor.innerHTML = '<a href="author.html">Autor</a>';
      nav.appendChild(liAuthor);
    }
    if (!document.querySelector('#download-zip')) {
      const liZip = document.createElement('li');
      liZip.innerHTML = '<a id="download-zip" href="project.zip" download>Preuzmi ZIP</a>';
      nav.appendChild(liZip);
    }
  }

  // Example dynamic content: project cards
  const projectsData = [
    { title: 'Projekat A', desc: 'Kratak opis projekta A', tags: ['JS','UI'] },
    { title: 'Projekat B', desc: 'Kratak opis projekta B', tags: ['HTML','CSS'] }
  ];

  const projectsContainer = document.getElementById('projects');
  if (projectsContainer) {
    projectsContainer.innerHTML = ''; // clear
    projectsData.forEach(p => {
      const card = document.createElement('article');
      card.className = 'project-card';
      const h3 = document.createElement('h3');
      h3.textContent = p.title;
      const pdesc = document.createElement('p');
      pdesc.textContent = p.desc;
      const tagWrap = document.createElement('div');
      tagWrap.className = 'tags';
      p.tags.forEach(t => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = t;
        tagWrap.appendChild(span);
      });
      card.appendChild(h3);
      card.appendChild(pdesc);
      card.appendChild(tagWrap);
      projectsContainer.appendChild(card);
    });
  }

  // Form handling and validation
  const form = document.getElementById('contact-form');
  if (!form) return;

  // Regex patterns
  const patterns = {
    name: /^[A-Za-zČĆŽĐŠčćžđš'\- ]{2,50}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    phone: /^\+?\d{7,15}$/,
    message: /^.{10,1000}$/ // at least 10 chars
  };

  // Utility: show error next to field
  function showError(input, message) {
    let err = input.parentElement.querySelector('.error-msg');
    if (!err) {
      err = document.createElement('div');
      err.className = 'error-msg';
      input.parentElement.appendChild(err);
    }
    err.textContent = message;
    input.classList.add('invalid');
  }

  function clearError(input) {
    const err = input.parentElement.querySelector('.error-msg');
    if (err) err.textContent = '';
    input.classList.remove('invalid');
  }

  // Validate single field
  function validateField(input) {
    const name = input.name;
    const val = input.value.trim();
    clearError(input);

    if (name === 'name') {
      if (!patterns.name.test(val)) {
        showError(input, 'Unesite validno ime (2-50 slova).');
        return false;
      }
      return true;
    }

    if (name === 'email') {
      if (!patterns.email.test(val)) {
        showError(input, 'Nevažeća email adresa.');
        return false;
      }
      return true;
    }

    if (name === 'phone') {
      if (val && !patterns.phone.test(val)) {
        showError(input, 'Nevažeći broj telefona.');
        return false;
      }
      return true;
    }

    if (name === 'subject') {
      if (!val) {
        showError(input, 'Izaberite temu.');
        return false;
      }
      return true;
    }

    if (name === 'message') {
      if (!patterns.message.test(val)) {
        showError(input, 'Poruka mora imati najmanje 10 karaktera.');
        return false;
      }
      return true;
    }

    if (input.type === 'checkbox') {
      if (!input.checked) {
        showError(input, 'Morate prihvatiti uslove.');
        return false;
      }
      return true;
    }

    return true;
  }

  // Attach real-time validation
  const inputs = form.querySelectorAll('input[name], textarea[name], select[name]');
  inputs.forEach(inp => {
    inp.addEventListener('input', () => validateField(inp));
    inp.addEventListener('blur', () => validateField(inp));
  });

  // Submission handling: no alert(), show results in DOM
  const resultBox = document.getElementById('form-result');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    inputs.forEach(inp => {
      if (!validateField(inp)) ok = false;
    });

    if (!ok) {
      if (resultBox) {
        resultBox.className = 'error';
        resultBox.textContent = 'Izmenite označena polja i pokušajte ponovo.';
      }
      return;
    }

    // Collect data and display
    const formData = new FormData(form);
    const data = {};
    formData.forEach((v,k) => data[k] = v);
    // Show submitted data dynamically
    if (resultBox) {
      resultBox.className = 'success';
      resultBox.innerHTML = '<h4>Uspešno poslato</h4>';
      const ul = document.createElement('ul');
      Object.keys(data).forEach(k => {
        const li = document.createElement('li');
        li.textContent = `${k}: ${data[k]}`;
        ul.appendChild(li);
      });
      resultBox.appendChild(ul);
    }

    // Example of dynamic content creation after submit
    const submissionsContainer = document.getElementById('submissions');
    if (submissionsContainer) {
      const item = document.createElement('div');
      item.className = 'submission';
      item.innerHTML = `<strong>${escapeHtml(data.name || 'Anonim')}</strong> - ${escapeHtml(data.subject || '')}<p>${escapeHtml(data.message || '')}</p>`;
      submissionsContainer.prepend(item);
    }

    form.reset();
  });

  // Basic HTML escape for inserted content
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
});
// ...existing code...