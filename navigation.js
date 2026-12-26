(() => {
  const header = document.querySelector('.header');
  if (!header) return;
  const mobile = header.querySelector('.mobile-menu');
  const summary = mobile.querySelector('summary');
  const groups = {
    'about.html': [
      ['탄소쥬크 소개', 'about.html'], ['원장 소개', 'about.html#director'], ['수업 공간', 'space.html']
    ],
    'programs.html': [
      ['전체 과정', 'programs.html'], ['EJU', 'program-eju.html'], ['JLPT', 'program-jlpt.html'],
      ['본고사·면접', 'program-exam-interview.html'], ['기초 일본어', 'program-basic.html']
    ],
    'results.html': [
      ['합격 실적', 'results.html'], ['합격 후기', 'reviews.html'], ['합격생 인터뷰', 'interviews.html']
    ],
    'admissions-info.html': [
      ['입시 정보', 'admissions-info.html'], ['비용·기간', 'budget.html'], ['EJU 시험 가이드', 'exams.html'], ['면접 준비 가이드', 'interview-guide.html']
    ]
  };
  const current = location.pathname.split('/').pop();
  let active = null;
  let leaveTimer;
  function show(group) {
    clearTimeout(leaveTimer);
    if (active === group) return;
    if (active) {
      active.panel.hidden = true;
      active.toggle.setAttribute('aria-expanded', 'false');
    }
    active = group;
    if (active) {
      active.panel.hidden = false;
      active.toggle.setAttribute('aria-expanded', 'true');
    }
  }
  function dismiss() {
    show(null);
    mobile.open = false;
  }
  function markCurrent() {
    const here = current + (current === 'about.html' && location.hash === '#director' ? '#director' : '');
    header.querySelectorAll('.nav-panel a').forEach(link => {
      if (link.getAttribute('href') === here) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }
  header.querySelectorAll('.desktop-nav, .mobile-menu nav').forEach(nav => {
    const desktop = nav.classList.contains('desktop-nav');
    nav.querySelectorAll(':scope > a').forEach((parent, index) => {
      const items = groups[parent.getAttribute('href')];
      if (!items) return;
      const wrap = document.createElement('div');
      wrap.className = 'nav-group';
      const toggle = document.createElement('button');
      const panel = document.createElement('div');
      const group = { wrap, toggle, panel };
      panel.hidden = true;
      panel.className = 'nav-panel';
      panel.id = 'nav-' + (desktop ? 'desktop-' : 'mobile-') + index;
      toggle.type = 'button';
      toggle.className = 'nav-toggle';
      toggle.setAttribute('aria-label', parent.textContent.trim() + ' 하위 메뉴');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-controls', panel.id);
      for (const [name, url] of items) {
        const link = document.createElement('a');
        link.href = url;
        link.textContent = name;
        panel.append(link);
      }
      parent.before(wrap);
      wrap.append(parent, toggle, panel);
      toggle.addEventListener('click', () => show(active === group ? null : group));
      if (desktop) {
        wrap.addEventListener('pointerenter', e => {
          if (e.pointerType !== 'mouse') return;
          if (active && active !== group && active.panel.contains(document.activeElement)) return;
          show(group);
        });
        wrap.addEventListener('pointerleave', e => {
          if (e.pointerType !== 'mouse' || active !== group) return;
          leaveTimer = setTimeout(() => {
            if (active === group && !panel.contains(document.activeElement)) show(null);
          }, 160);
        });
      }
      wrap.addEventListener('keydown', e => {
        if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
        e.preventDefault();
        show(group);
        const links = Array.from(panel.children);
        const idx = links.indexOf(e.target);
        const step = e.key === 'ArrowDown' ? 1 : -1;
        links[idx < 0 ? (step > 0 ? 0 : links.length - 1) : (idx + step + links.length) % links.length].focus();
      });
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) dismiss();
    });
  });
  markCurrent();
  window.addEventListener('hashchange', markCurrent);
  mobile.addEventListener('toggle', () => {
    summary.setAttribute('aria-label', mobile.open ? '메뉴 닫기' : '메뉴 열기');
    if (!mobile.open && active && mobile.contains(active.wrap)) show(null);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (active) {
      const { wrap, toggle } = active;
      if (wrap.contains(document.activeElement)) toggle.focus();
      show(null);
    } else if (mobile.open) {
      dismiss();
      summary.focus();
    }
  });
  function outside(e) {
    // Keep the tapped row in place until its click handler switches panels.
    if (active && !active.wrap.contains(e.target) && !mobile.contains(e.target)) show(null);
    if (mobile.open && !mobile.contains(e.target)) mobile.open = false;
  }
  document.addEventListener('pointerdown', outside);
  document.addEventListener('focusin', outside);
  matchMedia('(max-width: 760px)').addEventListener('change', dismiss);
  window.addEventListener('pageshow', dismiss);
})();