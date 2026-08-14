window.__ModuleLoader__.load({
  id: 'dsh-plugin-connection-banner',
  factory: (require) => {
    const module = { exports: {} }
    const { createElement, useRef, useSyncExternalStore } = require('react')
    const { ConnectionBanner } = require('@deepseek-ai/dsh-client-ui-primitives')
    const inject = ['slots', 'connection']

    function apply(ctx) {
      const source = ctx.connection.hostDescription

      function ReconnectingBanner() {
        const connected = useSyncExternalStore(
          source.subscribe,
          () => source.getSnapshot() !== undefined,
          () => false,
        )
        const wasConnected = useRef(connected)
        if (connected) wasConnected.current = true
        return createElement(ConnectionBanner, { reconnecting: wasConnected.current && !connected })
      }

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'connection-banner',
      }, ReconnectingBanner))
    }

    module.exports = { apply, inject }
    return module.exports
  },
})
