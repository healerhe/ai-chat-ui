const stylesheetPrototype = CSSStyleSheet.prototype as typeof CSSStyleSheet.prototype & {
  replaceSync?: (cssText: string) => void;
};

if (typeof stylesheetPrototype.replaceSync !== 'function') {
  Object.defineProperty(stylesheetPrototype, 'replaceSync', {
    configurable: true,
    value(): void {},
  });
}

for (const hostPrototype of [Document.prototype, ShadowRoot.prototype] as const) {
  if (!Object.getOwnPropertyDescriptor(hostPrototype, 'adoptedStyleSheets')) {
    Object.defineProperty(hostPrototype, 'adoptedStyleSheets', {
      configurable: true,
      get(): CSSStyleSheet[] {
        return [];
      },
      set(_value: CSSStyleSheet[]) {
        return;
      },
    });
  }
}
