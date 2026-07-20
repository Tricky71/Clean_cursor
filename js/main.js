(function () {
  var RATES = {
    apartment: { regular: 90, general: 160, post: 220 },
    office: { regular: 70, general: 140, post: 200 },
    cottage: { regular: 100, general: 180, post: 240 }
  };

  var TYPE_COPY = {
    'type-regular': {
      title: 'Регулярная уборка',
      body: 'Поддержание чистоты по графику: квартира, офис или дом без генеральной проработки всех зон.',
      items: [
        'Сухая и влажная уборка полов',
        'Протирка пыли с доступных поверхностей',
        'Кухня: столешницы, фасады, плита снаружи',
        'Санузел: раковина, унитаз, душ / ванна',
        'Вынос мусора',
        'Зеркала и доступные стёкла внутри'
      ]
    },
    'type-general': {
      title: 'Генеральная уборка',
      body: 'Глубокая чистка всех помещений — подходит перед праздниками, после гостей или долгого перерыва.',
      items: [
        'Всё из регулярной уборки',
        'Мытьё кухонной техники внутри',
        'Плинтусы, двери, выключатели',
        'Чистка санузла до блеска, включая плитку',
        'Удаление сложных загрязнений',
        'Протирка труднодоступных зон'
      ]
    },
    'type-windows': {
      title: 'Мойка окон',
      body: 'Стёкла, рамы и подоконники без разводов. Работаем на высоте со страховкой при необходимости.',
      items: [
        'Мойка стёкол с двух сторон (где доступно)',
        'Рамы, штапики, уплотнители',
        'Подоконники',
        'Москитные сетки',
        'Балконное остекление',
        'Финишная полировка без разводов'
      ]
    },
    'type-post': {
      title: 'Мойка остекления после ремонта',
      body: 'Снятие строительной пыли, скотча, краски, пены и затирки со стёкол и рам.',
      items: [
        'Удаление защитной плёнки и скотча',
        'Смыв цементной и гипсовой пыли',
        'Очистка следов краски и затирки',
        'Мойка рам и фурнитуры',
        'Полировка стекла',
        'Контроль прозрачности на просвет'
      ]
    },
    'type-facade': {
      title: 'Мойка фасадов',
      body: 'Промышленный клининг высотных фасадов и витражей для БЦ, ТЦ и жилых комплексов.',
      items: [
        'Осмотр и оценка доступа',
        'Мойка витражей и стеклянных фасадов',
        'Работа методом промышленного альпинизма',
        'Удаление высолов и атмосферных загрязнений',
        'Соблюдение ТБ и страхование',
        'Акт выполненных работ'
      ]
    },
    'type-chem': {
      title: 'Химчистка мебели и ковров',
      body: 'Экстракторная чистка мягкой мебели и ковровых покрытий с удалением пятен и запахов.',
      items: [
        'Диваны, кресла, пуфы',
        'Матрасы и изголовья',
        'Ковролин и ковры',
        'Удаление пятен и запахов',
        'Сушка на объекте',
        'Защитная пропитка по запросу'
      ]
    }
  };

  var state = { room: 'apartment', service: 'general' };
  var lastFocus = null;

  function formatMoney(n) {
    return Math.round(n).toLocaleString('ru-RU') + ' ₽';
  }

  function calc() {
    var areaEl = document.getElementById('area');
    var area = Math.max(20, Math.min(1000, Number(areaEl.value) || 70));
    areaEl.value = area;
    var rate = RATES[state.room][state.service];
    document.getElementById('calc-total').textContent = formatMoney(rate * area);
    var preciseArea = document.getElementById('pr-area');
    if (preciseArea && !preciseArea.value) preciseArea.value = area;
  }

  document.querySelectorAll('[data-calc]').forEach(function (group) {
    var key = group.getAttribute('data-calc');
    group.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        group.querySelectorAll('button').forEach(function (b) {
          b.setAttribute('aria-pressed', 'false');
        });
        btn.setAttribute('aria-pressed', 'true');
        state[key] = btn.getAttribute('data-value');
        calc();
      });
    });
  });
  document.getElementById('area').addEventListener('input', calc);
  /* default pressed: general */
  document.querySelectorAll('[data-calc="service"] button').forEach(function (btn) {
    btn.setAttribute('aria-pressed', btn.getAttribute('data-value') === 'general' ? 'true' : 'false');
  });
  calc();

  var toggle = document.querySelector('.nav-toggle');
  var drawer = document.getElementById('mobile-nav');
  function setNavOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    drawer.hidden = !open;
    drawer.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  }
  toggle.addEventListener('click', function () {
    setNavOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      setNavOpen(false);
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href').slice(1);
      if (!id || id === 'policy') return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  function openModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    modal.classList.add('is-open');
    document.body.classList.add('modal-open');
    var focusable = modal.querySelector('input, button, textarea, select');
    if (focusable) focusable.focus();
  }

  function closeModal(modal) {
    modal.classList.remove('is-open');
    modal.hidden = true;
    if (!document.querySelector('.modal.is-open')) {
      document.body.classList.remove('modal-open');
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function closeAllModals() {
    document.querySelectorAll('.modal.is-open').forEach(closeModal);
  }

  document.querySelectorAll('[data-open-modal]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      var key = el.getAttribute('data-open-modal');
      if (el.hasAttribute('data-close-modal')) {
        var parent = el.closest('.modal');
        if (parent) closeModal(parent);
      }
      if (key === 'callback') openModal('modal-callback');
      else if (key === 'precise') openModal('modal-precise');
      else if (key === 'policy') {
        e.preventDefault();
        openModal('modal-policy');
      } else if (TYPE_COPY[key]) {
        var copy = TYPE_COPY[key];
        document.getElementById('type-title').textContent = copy.title;
        document.getElementById('type-body').textContent = copy.body;
        var list = document.getElementById('type-list');
        list.innerHTML = '';
        copy.items.forEach(function (item) {
          var li = document.createElement('li');
          li.textContent = item;
          list.appendChild(li);
        });
        openModal('modal-type');
      }
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (el) {
    el.addEventListener('click', function () {
      var modal = el.closest('.modal');
      if (modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAllModals();
      if (drawer.classList.contains('is-open')) setNavOpen(false);
    }
  });

  function validateForm(form) {
    var ok = true;
    form.querySelectorAll('[required]').forEach(function (input) {
      var field = input.closest('.field');
      var valid = String(input.value || '').trim().length > 1;
      if (input.type === 'tel') valid = /[\d+]{10,}/.test(input.value.replace(/\s/g, ''));
      field.classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    return ok;
  }

  document.querySelectorAll('form[data-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(form)) return;
      var success = form.querySelector('.form-success');
      success.classList.add('is-visible');
      form.querySelectorAll('input, textarea, button[type="submit"]').forEach(function (n) {
        if (n.type !== 'submit') n.disabled = true;
      });
      setTimeout(function () {
        var modal = form.closest('.modal');
        if (modal) closeModal(modal);
        form.reset();
        success.classList.remove('is-visible');
        form.querySelectorAll('input, textarea').forEach(function (n) {
          n.disabled = false;
        });
      }, 900);
    });
  });

  function initSlider(root) {
    var track = root.querySelector('[data-slider-track]');
    var dotsWrap = root.querySelector('[data-slider-dots]');
    if (!track || !dotsWrap) return;

    var slides = Array.prototype.slice.call(track.children);
    var index = 0;
    var timer = null;
    var autoplay = Number(root.getAttribute('data-autoplay') || 0);
    var desktopStatic = Number(root.getAttribute('data-desktop-static') || 0);
    var gap = 0;

    function perView() {
      var w = window.innerWidth;
      if (w <= 620) return 1;
      if (w <= 920) return 2;
      return 3;
    }

    function isStatic() {
      return desktopStatic > 0 && window.innerWidth >= desktopStatic;
    }

    function maxIndex() {
      return Math.max(0, slides.length - perView());
    }

    function pageCount() {
      return maxIndex() + 1;
    }

    function measureGap() {
      var style = window.getComputedStyle(track);
      gap = parseFloat(style.columnGap || style.gap) || 0;
    }

    function renderDots() {
      dotsWrap.innerHTML = '';
      if (isStatic()) return;
      var count = pageCount();
      for (var i = 0; i < count; i++) {
        (function (i) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'slider-dot' + (i === index ? ' is-active' : '');
          btn.setAttribute('aria-label', 'Слайд ' + (i + 1));
          btn.addEventListener('click', function () {
            goTo(i);
            restart();
          });
          dotsWrap.appendChild(btn);
        })(i);
      }
    }

    function apply() {
      if (isStatic()) {
        root.classList.add('is-static');
        track.style.transform = '';
        stop();
        dotsWrap.innerHTML = '';
        return;
      }
      root.classList.remove('is-static');
      measureGap();
      if (index > maxIndex()) index = maxIndex();
      var slide = slides[0];
      var slideW = slide ? slide.getBoundingClientRect().width : 0;
      var offset = index * (slideW + gap);
      track.style.transform = 'translateX(-' + offset + 'px)';
      var dots = dotsWrap.querySelectorAll('.slider-dot');
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === index);
      });
    }

    function goTo(i) {
      index = Math.max(0, Math.min(i, maxIndex()));
      apply();
      if (!dotsWrap.children.length) renderDots();
      var dots = dotsWrap.querySelectorAll('.slider-dot');
      dots.forEach(function (dot, di) {
        dot.classList.toggle('is-active', di === index);
      });
    }

    function next() {
      if (isStatic()) return;
      var nextIndex = index + 1;
      if (nextIndex > maxIndex()) nextIndex = 0;
      goTo(nextIndex);
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      stop();
      if (!autoplay || isStatic() || pageCount() <= 1) return;
      timer = setInterval(next, autoplay);
    }

    function restart() {
      stop();
      start();
    }

    function onResize() {
      renderDots();
      apply();
      restart();
    }

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', start);

    var touchX = null;
    track.addEventListener('touchstart', function (e) {
      touchX = e.touches[0].clientX;
      stop();
    }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (touchX == null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 40) {
        if (dx < 0) next();
        else goTo(index - 1);
      }
      start();
    }, { passive: true });

    renderDots();
    apply();
    start();
    window.addEventListener('resize', onResize);
  }

  document.querySelectorAll('[data-slider]').forEach(initSlider);

  /* Stats count-up */
  function animateStat(el) {
    var target = Number(el.getAttribute('data-count') || 0);
    var suffix = el.getAttribute('data-suffix') || '';
    var group = el.hasAttribute('data-group');
    var duration = 1400;
    var start = null;

    function format(n) {
      var v = Math.round(n);
      var text = group ? v.toLocaleString('ru-RU') : String(v);
      return text + suffix;
    }

    if (target === 0) {
      el.textContent = format(0);
      return;
    }

    function frame(ts) {
      if (start == null) start = ts;
      var t = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = format(target * eased);
      if (t < 1) requestAnimationFrame(frame);
      else el.textContent = format(target);
    }
    requestAnimationFrame(frame);
  }

  var statsBand = document.querySelector('.stats-band');
  if (statsBand && 'IntersectionObserver' in window) {
    var statsDone = false;
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || statsDone) return;
        statsDone = true;
        statsBand.querySelectorAll('.stat').forEach(function (stat) {
          stat.classList.add('is-visible');
        });
        statsBand.querySelectorAll('[data-count]').forEach(animateStat);
        statsObserver.disconnect();
      });
    }, { threshold: 0.35 });
    statsObserver.observe(statsBand);
  } else if (statsBand) {
    statsBand.querySelectorAll('.stat').forEach(function (stat) {
      stat.classList.add('is-visible');
    });
    statsBand.querySelectorAll('[data-count]').forEach(animateStat);
  }

  document.querySelectorAll('[data-ba]').forEach(function (ba) {
    var after = ba.querySelector('[data-ba-after]');
    var range = ba.querySelector('.ba-range');
    function sync() {
      after.style.width = range.value + '%';
    }
    range.addEventListener('input', sync);
    sync();
  });

  document.querySelectorAll('.faq-item').forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    btn.addEventListener('click', function () {
      var open = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach(function (other) {
        other.classList.remove('is-open');
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();
