(function () {
  const DEFAULT_DURATION = 3000;

  function ensureContainer() {
    let el = document.querySelector('.ct-toast-container');
    if (!el) {
      el = document.createElement('div');
      el.className = 'ct-toast-container';
      document.body.appendChild(el);
    }
    return el;
  }

  function showToast(type, message, opts = {}) {
    const duration = opts.duration ?? DEFAULT_DURATION;
    const container = ensureContainer();

    const toast = document.createElement('div');
    toast.className = `ct-toast ct-toast--${type}`;

    const icon = document.createElement('div');
    icon.className = 'ct-toast__icon';
    icon.textContent = type === 'success' ? '✓' : '⚠';

    const msg = document.createElement('div');
    msg.className = 'ct-toast__message';
    msg.textContent = message;

    const close = document.createElement('div');
    close.className = 'ct-toast__close';
    close.setAttribute('aria-label', 'Close');
    close.textContent = '×';

    const bar = document.createElement('div');
    bar.className = 'ct-toast__progress';

    toast.appendChild(icon);
    toast.appendChild(msg);
    toast.appendChild(close);
    toast.appendChild(bar);
    container.appendChild(toast);

    let hideTimer = setTimeout(remove, duration - 300); 

    function remove() {
      if (!toast) return;
      toast.remove();
    }

    toast.addEventListener('mouseenter', () => {
      bar.style.animationPlayState = 'paused';
      toast.style.animationPlayState = 'paused';
      clearTimeout(hideTimer);
    });
    toast.addEventListener('mouseleave', () => {
      bar.style.animationPlayState = 'running';
      toast.style.animationPlayState = 'running';
      hideTimer = setTimeout(remove, 800);
    });

    close.addEventListener('click', remove);
  }

  function handleApiResponse(res) {
    if (res?.status === 'success' || res?.statusCode === 200) {
      showToast('success', res?.message || 'Operation successful!');
      return;
    }
   
    const code = Number(res?.statusCode) || 500;
    const mapped = (window.errorMessages && window.errorMessages[code]) || null;
    const msg = mapped || res?.message || (window.errorMessages && window.errorMessages.default) || 'Error';
    showToast('error', msg);
  }

  function handleAjaxError(xhr) {
    const code = Number(xhr?.status) || Number(xhr?.responseJSON?.statusCode) || 500;
    const mapped = (window.errorMessages && window.errorMessages[code]) || null;
    const serverMsg = xhr?.responseJSON?.message;
    const msg = mapped || serverMsg || (window.errorMessages && window.errorMessages.default) || 'Error';
    showToast('error', msg);
  }

  window.showToast = showToast;
  window.handleApiResponse = handleApiResponse;
  window.handleAjaxError = handleAjaxError;
})();
