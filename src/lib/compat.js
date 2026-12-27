// Kleine Ausweichlösungen für ältere Browser (v. a. altes iOS-Safari).
if (!Element.prototype.replaceChildren) {
  const rc = function (...nodes) { while (this.firstChild) this.removeChild(this.firstChild); this.append(...nodes); };
  Element.prototype.replaceChildren = rc;
  if (window.DocumentFragment) DocumentFragment.prototype.replaceChildren = rc;
}
if (!window.CSS) window.CSS = {};
if (!CSS.escape) CSS.escape = (s) => String(s).replace(/[^a-zA-Z0-9_-]/g, (c) => '\\' + c);
