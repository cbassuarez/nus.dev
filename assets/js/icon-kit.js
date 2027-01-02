// One pass through the actual Dock frames. Slow the launch beat to give
// each letter time to read. A manual choice always wins over playback.
if (!customElements.get('nus-specimen')) {
  customElements.define('nus-specimen', class extends HTMLElement {
    connectedCallback() {
      const select = this.querySelector('select');
      const replay = this.querySelector('button');
      const frames = [...this.querySelectorAll('img')];
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      const controller = this.controller = new AbortController();
      const {signal} = controller;
      const stop = () => clearTimeout(this.timer);
      const play = () => {
        stop();
        const end = select.selectedIndex;
        let step = 0;
        const advance = () => {
          select.selectedIndex = (end + ++step) % frames.length;
          if (step < frames.length) this.timer = setTimeout(advance, 400);
        };
        advance();
      };
      this.addEventListener('focusin', stop, {signal});
      this.addEventListener('pointerdown', stop, {signal});
      select.addEventListener('change', stop, {signal});
      reduced.addEventListener('change', stop, {signal});
      replay.addEventListener('click', play, {signal});
      document.addEventListener('visibilitychange', stop, {signal});
      Promise.all(frames.map(img => img.decode())).then(() => {
        if (signal.aborted) return;
        replay.hidden = false;
        if (!reduced.matches && !document.hidden && !this.matches(':focus-within')) play();
      }).catch(() => {}); // The kit and selected SVG remain available offline.
    }

    disconnectedCallback() {
      clearTimeout(this.timer);
      this.controller.abort();
    }
  });
}
