(() => {
  const STORAGE_KEY = 'vitrin-lakay-gestion-demo-v1';
  const initial = [
    {id:1, client:'Client Exemple A', request:'Demande de devis', date:'2026-12-22', status:'À traiter'},
    {id:2, client:'Client Exemple B', request:'Commande de démonstration', date:'2026-12-23', status:'En cours'},
    {id:3, client:'Client Exemple C', request:'Mise à jour de coordonnées', date:'2026-12-24', status:'Terminée'}
  ];
  const body = document.querySelector('#requests-body');
  const form = document.querySelector('#request-form');
  const byId = id => document.getElementById(id);
  let items;
  try { items = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch { items = null; }
  if (!Array.isArray(items)) items = initial;
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { byId('feedback').textContent = 'Stockage local indisponible dans ce navigateur.'; } };
  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function render(){
    body.innerHTML = '';
    items.forEach(item => {
      const tr = document.createElement('tr');
      const className = item.status === 'Terminée' ? 'done' : item.status === 'En cours' ? 'progress' : '';
      tr.innerHTML = `<td>#${item.id}</td><td><strong>${escapeHtml(item.client)}</strong></td><td>${escapeHtml(item.request)}</td><td>${escapeHtml(item.date)}</td><td><span class="status ${className}">${escapeHtml(item.status)}</span></td><td class="row-actions"><button type="button" aria-label="Supprimer la demande ${item.id}" data-delete="${item.id}">×</button></td>`;
      body.appendChild(tr);
    });
    byId('total').textContent = String(items.length);
    byId('pending').textContent = String(items.filter(x => x.status === 'À traiter').length);
    byId('done').textContent = String(items.filter(x => x.status === 'Terminée').length);
    byId('empty').hidden = items.length > 0;
  }
  body.addEventListener('click', event => {
    const button = event.target.closest('[data-delete]');
    if (!button) return;
    items = items.filter(item => item.id !== Number(button.dataset.delete));
    save(); render();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const client = byId('client').value.trim();
    const request = byId('request').value.trim();
    const date = byId('date').value;
    const status = byId('status').value;
    if (!client || !request || !date) return;
    const nextId = Math.max(0, ...items.map(item => Number(item.id) || 0)) + 1;
    items.unshift({id:nextId, client, request, date, status});
    save(); render(); form.reset(); byId('feedback').textContent = 'Demande ajoutée à la démonstration locale.';
  });
  byId('date').value = new Date().toISOString().slice(0,10);
  byId('jump-add').addEventListener('click', () => byId('ajouter').scrollIntoView({behavior:'smooth'}));
  render();
})();
