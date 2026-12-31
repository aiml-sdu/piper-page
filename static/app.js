{
const D = window.DATA, $ = id => document.getElementById(id);
const fmt = v => v.toFixed(3).slice(1);
const row = (name, v, us) => `<div${us ? ' class="us"' : ''}><span>${name}</span><i style="--w:${v * 100}%"></i><span>${fmt(v)}</span></div>`;

$('cells').innerHTML = ['Glucose', '', 'BMI', '', 'Age'].map((h, i) => `<b${i % 2 ? '' : ' class="hot"'}>${h}</b>`).join('')
  + Array.from({ length: 35 }, (_, i) => `<i${i % 5 % 2 ? '' : ' class="hot"'}></i>`).join('');

let q = 'nl';
$('metric').innerHTML = D.metrics.map((m, i) => `<option value="${i}">${m}</option>`).join('');
$('b-ntcir').innerHTML = D.ntcir.map(d => row(d.name, 0, d.us)).join('');
const draw = () => {
  const m = +$('metric').value;
  [...$('b-ntcir').children].forEach((el, i) => {
    const v = D.ntcir[i][q][m];
    el.children[1].style.setProperty('--w', v * 100 + '%');
    el.children[2].textContent = fmt(v);
  });
  $('q-nl').setAttribute('aria-pressed', q === 'nl');
  $('q-kw').setAttribute('aria-pressed', q === 'kw');
};
$('q-nl').onclick = () => { q = 'nl'; draw(); };
$('q-kw').onclick = () => { q = 'kw'; draw(); };
$('metric').onchange = draw;
draw();

[['b-feta', 1], ['b-ott', 2]].forEach(([id, c]) => {
  $(id).innerHTML = [...D.target].sort((a, b) => b[c] - a[c]).map(r => row(r[0], r[c], r[3])).join('');
});

$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('bib').textContent); $('copy').textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('bib')); $('copy').textContent = 'Selected, press Ctrl+C'; }
  setTimeout(() => { $('copy').textContent = 'Copy BibTeX'; }, 2000);
};
}
