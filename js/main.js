const list = document.getElementById('list');
const section = document.getElementById('projects');

projects.forEach(function (repo) {
  const item = document.createElement('li');
  item.innerHTML = `
    <a href="https://github.com/p0khrl/${repo.name}" target="_blank" rel="noopener">
      <strong>${repo.name}</strong>
      <span>${repo.about}</span>
      <small>${repo.lang}</small>
    </a>`;
  list.appendChild(item);
});

document.getElementById('toggle').addEventListener('click', function () {
  section.hidden = !section.hidden;
  if (!section.hidden) section.scrollIntoView({ behavior: 'smooth' });
});
