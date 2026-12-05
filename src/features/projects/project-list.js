import { $ } from '../../core/dom.js';
import { PROJECTS } from '../../data/projects.js';

export function init() {
  const S = (p) => Object.values(p.views).flatMap((v) => v.shots),
    sheet = (p, k) => {
      const s = S(p),
        u = s[k] || s[0];
      return (
        '<div class="pp s' +
        k +
        '">' +
        (u ? '<img src="' + u + '" alt="">' : '<span>SCREENSHOT 0' + (k + 1) + '</span>') +
        '</div>'
      );
    };
  const featured = PROJECTS.slice(0, 3);
  $('#list').innerHTML = featured.map(
    (
      p,
      i,
    ) => `<div class="row rv ${i % 2 ? 'alt' : ''}"><div class="info"><span class="num">${p.n} / ${String(featured.length).padStart(2, '0')}</span><h3>${p.title}</h3><div class="sub2">${p.sub}</div><div class="tags">${p.tech.map((t) => `<span>${t}</span>`).join('')}</div></div>
<button class="fold" data-i="${i}" aria-label="Open ${p.title} presentation"><div class="fd"><div class="bk"></div>${sheet(p, 1)}${sheet(p, 0)}<div class="pp br"><small>PROJECT BRIEF</small><p>${p.desc}</p></div><div class="fr"><b>${p.n}</b><em>OPEN PROJECT ↗</em></div></div></button></div>`,
  ).join('');

  const more = $('#more-projects');
  const remaining = PROJECTS.slice(featured.length);
  more.querySelector('ul').innerHTML = remaining.map(
    (p, i) => `<li><div><h4>${p.title}</h4><p>${p.sub}</p></div><button type="button" data-i="${featured.length + i}" aria-label="Open ${p.title} presentation">Open project</button></li>`,
  ).join('');
  more.hidden = !remaining.length;
}
