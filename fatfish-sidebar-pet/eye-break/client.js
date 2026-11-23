window.__ModuleLoader__.load({
  id: '@local/eye-break-reminder',
  factory(require) {
    const React = require('react');

    const NS = 'eyeBreak';

    const dictionaries = {
      zh: {
        message: '“老大，咱得休息一下了”',
        announce: '老大，咱得休息一下了，该让眼睛歇一会儿。',
        dismiss: '关闭休息提醒',
      },
      en: {
        message: "“Boss, let's take a break”",
        announce: "Boss, let's take a break and rest your eyes.",
        dismiss: 'Dismiss break reminder',
      },
    };

    const ACTIVE_LIMIT_MS = 20 * 60 * 1000;
    const REMINDER_MS = 45 * 1000;
    const LEAVE_MS = 180;
    const TICK_MS = 1000;
    /* A sleeping or suspended window can jump far ahead; never count more
       than one ordinary tick for a single interval. */
    const MAX_TICK_GAP_MS = 5000;

    const styles = [
      '.dsh-eye-break-layer{display:contents;}',
      '.dsh-eye-break-bubble{position:absolute;top:14px;left:0;z-index:10;display:flex;align-items:flex-start;}',
      '.dsh-eye-break-speech{position:relative;display:flex;align-items:flex-start;gap:6px;padding:9px 8px 9px 13px;border-radius:14px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-specific-menu);backdrop-filter:var(--dsw-menu-backdrop-filter);box-shadow:var(--dsw-elevation-prominent);color:var(--dsw-alias-label-primary);white-space:nowrap;}',
      '.dsh-eye-break-text{font-size:14px;line-height:20px;font-weight:500;letter-spacing:.01em;white-space:nowrap;}',
      '.dsh-eye-break-dismiss{display:inline-flex;align-items:center;justify-content:center;flex:none;width:20px;height:20px;margin:-2px -1px 0 0;padding:0;border:0;border-radius:50%;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:14px;line-height:1;cursor:pointer;}',
      '.dsh-eye-break-dismiss:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:1px;}',
      '.dsh-eye-break-live{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0;}',
      '@media (hover:hover){.dsh-eye-break-dismiss:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);}}',
      '@media (prefers-reduced-motion:no-preference){.dsh-eye-break-bubble{animation:dsh-eye-break-in 300ms cubic-bezier(.2,.8,.2,1) both;}.dsh-eye-break-bubble.is-leaving{animation:dsh-eye-break-out 180ms ease-in both;}}',
      '@keyframes dsh-eye-break-in{from{opacity:0;transform:translateX(-10px) scale(.96)}to{opacity:1;transform:translateX(0) scale(1)}}',
      '@keyframes dsh-eye-break-out{from{opacity:1;transform:translateX(0) scale(1)}to{opacity:0;transform:translateX(-8px) scale(.97)}}',
    ].join('');

    function createBreakStore() {
      const listeners = new Set();
      let phase = 'waiting';
      let mounted = 0;
      let activeMs = 0;
      let remainingMs = 0;
      let lastTickAt = 0;
      let held = false;
      let timer = null;
      let leaveTimer = null;

      function emit() {
        for (const listener of listeners) listener();
      }

      function setPhase(next) {
        if (phase === next) return;
        phase = next;
        emit();
      }

      function beginLeave() {
        if (phase !== 'break') return;
        held = false;
        setPhase('leaving');
        clearTimeout(leaveTimer);
        leaveTimer = setTimeout(() => setPhase('waiting'), LEAVE_MS);
      }

      function tick() {
        const now = Date.now();
        const gap = Math.min(now - lastTickAt, MAX_TICK_GAP_MS);
        lastTickAt = now;
        if (document.visibilityState !== 'visible') return;
        if (phase === 'break') {
          if (held) return;
          remainingMs -= gap;
          if (remainingMs <= 0) beginLeave();
          return;
        }
        if (phase !== 'waiting') return;
        if (mounted === 0) return;
        activeMs += gap;
        if (activeMs < ACTIVE_LIMIT_MS) return;
        activeMs = 0;
        remainingMs = REMINDER_MS;
        setPhase('break');
      }

      function resync() {
        lastTickAt = Date.now();
        if (document.visibilityState !== 'visible') held = false;
      }

      function onWindowBlur() {
        held = false;
        lastTickAt = Date.now();
      }

      return {
        getSnapshot() {
          return phase;
        },
        subscribe(listener) {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
        attach() {
          mounted += 1;
          return () => {
            mounted -= 1;
            if (mounted === 0) held = false;
          };
        },
        hold() {
          held = true;
        },
        release() {
          held = false;
        },
        dismiss() {
          beginLeave();
        },
        start() {
          lastTickAt = Date.now();
          timer = setInterval(tick, TICK_MS);
          document.addEventListener('visibilitychange', resync);
          window.addEventListener('blur', onWindowBlur);
          return () => {
            clearInterval(timer);
            clearTimeout(leaveTimer);
            timer = null;
            leaveTimer = null;
            document.removeEventListener('visibilitychange', resync);
            window.removeEventListener('blur', onWindowBlur);
            listeners.clear();
          };
        },
      };
    }

    /* One style element for every conversation this plugin decorates. */
    function Styles() {
      return React.createElement('style', null, styles);
    }

    function createLayer(store, t) {
      function EyeBreakLayer(props) {
        const phase = React.useSyncExternalStore(store.subscribe, store.getSnapshot);
        /* The embedded chat in the right Sidebar shares this slot; only the
           main conversation owns the bubble. */
        const [embedded, setEmbedded] = React.useState(false);
        const hostRef = React.useRef(null);
        React.useLayoutEffect(() => {
          const host = hostRef.current;
          setEmbedded(
            host !== null &&
              host.closest('[data-sidebar-right-panel],[data-dockkit-float]') !== null,
          );
          return store.attach();
        }, []);
        const [canSpeak, setCanSpeak] = React.useState(false);
        React.useLayoutEffect(() => {
          setCanSpeak(typeof window.__ffcSay === 'function');
        }, []);
        React.useEffect(() => {
          if (phase === 'break' && typeof window.__ffcSay === 'function') {
            window.__ffcSay({ text: t('message'), kind: 'eye', ttl: 45000 });
          }
        }, [phase]);
        const announcement = phase === 'waiting' ? '' : t('announce');
        const shown = phase !== 'waiting' && !embedded && !canSpeak;
        return React.createElement(
          'div',
          { ref: hostRef, className: 'dsh-eye-break-layer' },
          React.createElement(
            'span',
            { className: 'dsh-eye-break-live', role: 'status', 'aria-live': 'polite' },
            embedded ? '' : announcement,
          ),
          shown
            ? React.createElement(
                'div',
                {
                  className:
                    phase === 'leaving'
                      ? 'dsh-eye-break-bubble is-leaving'
                      : 'dsh-eye-break-bubble',
                  onMouseEnter: () => store.hold(),
                  onMouseLeave: () => store.release(),
                  onFocus: () => store.hold(),
                  onBlur: () => store.release(),
                },
                React.createElement(
                  'div',
                  { className: 'dsh-eye-break-speech' },
                  React.createElement(
                    'span',
                    { className: 'dsh-eye-break-text' },
                    t('message'),
                  ),
                  React.createElement(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-eye-break-dismiss',
                      'aria-label': t('dismiss'),
                      title: t('dismiss'),
                      onClick: () => store.dismiss(),
                    },
                    '×',
                  ),
                ),
              )
            : null,
          props.children,
        );
      }
      return EyeBreakLayer;
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.register(NS, dictionaries),
          'eye-break: dictionaries',
        );
        const t = ctx.locale.bind(NS);
        const store = createBreakStore();
        ctx.effect(() => store.start(), 'eye-break: timer');
        ctx.slots.inject('shell.overlay', () =>
          ctx.slots.register(
            {
              name: 'shell.overlay',
              id: 'eye-break-styles',
              order: -100,
            },
            Styles,
          ),
        );
        ctx.slots.inject('conversation.hero.frame', () =>
          ctx.slots.register(
            {
              name: 'conversation.hero.frame',
              id: 'eye-break-reminder',
            },
            createLayer(store, t),
          ),
        );
      },
    };
  },
});
