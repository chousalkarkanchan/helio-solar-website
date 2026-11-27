import { h as e, Component as y, Fragment as f, render as g } from "https://cdn.jsdelivr.net/npm/preact@10.24.3/dist/preact.module.js";
const t = (i, n) => (n = n.trim(), n === "true" ? !0 : n === "false" ? !1 : n === "null" ? null : /^-?\d/.test(n) ? Number(n) : /^['"]/.test(n) ? n.slice(1, -1) : n.split(".").reduce((s, l) => s?.[l], i)), o = (i) => i == null ? "" : String(i);
function m(i) {
  return [
    `

`,
    e("div", { style: "font-family: 'Source Sans 3', Arial, sans-serif; font-size: 17px; color: #1E2A2F; background: #FFFFFF; min-height: 100vh; overflow-x: clip" }, `
`, e("div", { class: "prog", "aria-hidden": "true" }), `

`, e("header", { class: t(i, "hdrClass") }, `
`, e("div", { class: "topbar", style: "background: #0F2E22; color: #DCE8E2; font-size: 14px" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: 8px 24px; display: flex; justify-content: space-between; gap: 20px; flex-wrap: wrap" }, `
`, e("div", { style: "display: flex; gap: 24px; flex-wrap: wrap" }, e("a", { href: "tel:+910000000000" }, "+91 00000 00000"), e("a", { href: "mailto:hello@yourdomain.com" }, "hello@yourdomain.com"), e("span", {}, "Mon\u2013Sat, 9am\u20137pm")), `
`, e("a", { href: "quote.html" }, "Book a free site survey \u2192"), `
`), `
`), `
`, e("div", { style: "background: #FFFFFF; border-bottom: 1px solid #E6EBE8" }, `
`, e("nav", { "aria-label": "Main", style: "max-width: 1240px; margin: 0 auto; padding: 0 24px; min-height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px" }, `
`, e("a", { href: "index.html", style: "display: flex; align-items: center; gap: 10px; text-decoration: none; color: #16232A; font: 700 23px Barlow, sans-serif" }, e("svg", { "aria-hidden": "true", width: "36", height: "36", viewBox: "0 0 32 32", fill: "none" }, e("circle", { cx: "16", cy: "16", r: "15", fill: "#F5B301" }), e("path", { d: "M7 22h18l-3-7H10z", fill: "#157347" }), e("path", { d: "M13 15l-1 7M19 15l1 7M8.5 18.5h15", stroke: "#F5B301", "stroke-width": "1.2" }), e("circle", { cx: "16", cy: "10", r: "3", fill: "#157347" })), "Helio Solar Co."), `
`, e("div", { class: "navlinks", style: "display: flex; align-items: center; gap: 30px" }, `
`, e("a", { class: "nl", href: "index.html" }, "Home"), `
`, e("a", { class: "nl", href: "services.html" }, "Services"), `
`, e("a", { class: "nl", href: "projects.html", "aria-current": "page" }, "Projects"), `
`, e("a", { class: "nl", href: "about.html" }, "About Us"), `
`, e("a", { class: "nl", href: "quote.html" }, "Contact"), `
`), `
`, e("div", { style: "display: flex; align-items: center; gap: 10px" }, `
`, e("a", { class: "btn btn-p hdr-cta", href: "quote.html", onmousemove: t(i, "magnet"), onmouseleave: t(i, "unmagnet") }, "Get a Free Quote"), `
`, e("button", { class: "burger", type: "button", "aria-label": "Menu", "aria-expanded": t(i, "menuOpen"), onclick: t(i, "toggleMenu"), style: "width: 46px; height: 46px; align-items: center; justify-content: center; border-radius: 6px; border: 1px solid #DFE5E2; background: #FFFFFF; color: #16232A; cursor: pointer" }, e("svg", { "aria-hidden": "true", width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }, e("path", { d: t(i, "burgerPath") }))), `
`), `
`), `
`, t(i, "menuOpen") ? [`
`, e("div", { class: "mm", style: "display: flex; flex-direction: column; padding: 4px 24px 20px; border-top: 1px solid #E6EBE8" }, `
`, e("a", { class: "nl", href: "index.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF" }, "Home"), `
`, e("a", { class: "nl", href: "services.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .05s" }, "Services"), `
`, e("a", { class: "nl", href: "projects.html", "aria-current": "page", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .1s" }, "Projects"), `
`, e("a", { class: "nl", href: "about.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .15s" }, "About Us"), `
`, e("a", { class: "nl", href: "quote.html", style: "padding: 14px 0; animation-delay: .2s" }, "Contact"), `
`, e("a", { class: "btn btn-p", href: "quote.html", style: "margin-top: 12px; animation-delay: .25s" }, "Get a Free Quote"), `
`), `
`] : null, `
`), `
`), `

`, e("main", {}, `
`, e("section", { "aria-labelledby": "pg-title", style: "position: relative; background: #0F2E22; color: #FFFFFF; overflow: hidden" }, `
`, e("div", { class: "ctaGrid", "aria-hidden": "true", style: "position: absolute; inset: 0" }), `
`, e("svg", { class: "rays", "aria-hidden": "true", width: "560", height: "560", viewBox: "0 0 200 200", style: "position: absolute; right: -160px; top: -200px; opacity: 0.2" }, e("g", { stroke: "#F5B301", "stroke-width": "2" }, e("line", { x1: "100", y1: "0", x2: "100", y2: "200" }), e("line", { x1: "0", y1: "100", x2: "200", y2: "100" }), e("line", { x1: "29", y1: "29", x2: "171", y2: "171" }), e("line", { x1: "171", y1: "29", x2: "29", y2: "171" })), e("circle", { cx: "100", cy: "100", r: "40", fill: "#F5B301" })), `
`, e("div", { style: "position: relative; max-width: 1240px; margin: 0 auto; padding: clamp(56px, 7vw, 96px) 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 32px" }, `
`, e("div", { style: "max-width: 760px; display: flex; flex-direction: column; gap: 18px" }, `
`, e("nav", { "aria-label": "Breadcrumb", class: "up", style: "font-size: 15px; color: #C9D8D0" }, e("a", { href: "index.html", style: "color: #C9D8D0" }, "Home"), " ", e("span", { "aria-hidden": "true" }, "\u203A"), " ", e("span", { "aria-current": "page", style: "color: #F5B301" }, "Projects")), `
`, e("h1", { id: "pg-title", style: "font-size: clamp(40px, 5.4vw, 68px); line-height: 1.04; color: #FFFFFF" }, (t(i, "h1") || []).map((n, s) => ((l) => [e("span", { class: "wr" }, e("span", { class: "wi", style: "--d: " + o(t(l, "w.d")) }, o(t(l, "w.w")))), " "])(Object.assign({}, i, { w: n, $index: s })))), `
`, e("p", { class: "up", style: "--d: .4s; font-size: 19px; line-height: 1.6; color: #DCE8E2" }, "Homes, businesses, factories and farms we have powered. Select a project to see its details."), `
`), `
`, e("div", { class: "up", style: "--d: .55s; display: flex; gap: 40px" }, `
`, e("div", {}, e("div", { style: "font: 700 44px/1 Barlow, sans-serif; color: #F5B301" }, o(t(i, "capShown"))), e("div", { style: "font-size: 15px; color: #C9D8D0; margin-top: 4px" }, "Shown in this gallery")), `
`, e("div", {}, e("div", { style: "font: 700 44px/1 Barlow, sans-serif; color: #F5B301" }, o(t(i, "total"))), e("div", { style: "font-size: 15px; color: #C9D8D0; margin-top: 4px" }, "Featured projects")), `
`), `
`), `
`), `

`, e("section", { "aria-labelledby": "gallery-title", style: "max-width: 1240px; margin: 0 auto; padding: clamp(48px, 6vw, 80px) 24px clamp(72px, 9vw, 112px); display: flex; flex-direction: column; gap: 30px" }, `
`, e("div", { style: "display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 18px" }, `
`, e("h2", { id: "gallery-title", style: "font-size: clamp(28px, 3.4vw, 40px)" }, "Solar project gallery"), `
`, e("p", { "aria-live": "polite", style: "color: #5C6A71" }, "Showing " + o(t(i, "shown")) + " of " + o(t(i, "total")) + " projects"), `
`), `
`, e("div", { role: "group", "aria-label": "Filter projects", style: "position: relative; display: flex; flex-wrap: wrap; gap: 4px; border-bottom: 2px solid #E1E7E4" }, `
`, (t(i, "filters") || []).map((n, s) => ((l) => [`
`, e("button", { class: "pill", type: "button", "aria-pressed": t(l, "f.on"), onclick: t(l, "f.pick"), ref: t(l, "f.ref"), style: "position: relative; min-height: 50px; padding: 0 18px; border: 0; background: transparent; color: " + o(t(l, "f.fg")) + "; font: 700 17px Barlow, sans-serif; cursor: pointer; transition: color .2s" }, o(t(l, "f.label")) + " ", e("span", { style: "font-weight: 600; color: #5C6A71" }, "(" + o(t(l, "f.count")) + ")")), `
`])(Object.assign({}, i, { f: n, $index: s }))), `
`, e("span", { class: "ind", "aria-hidden": "true", style: "position: absolute; bottom: -2px; height: 3px; background: #157347; left: " + o(t(i, "indLeft")) + "; width: " + o(t(i, "indW")) }), `
`), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px" }, `
`, (t(i, "items") || []).map((n, s) => ((l) => [`
`, e("button", { class: "card pop", type: "button", key: t(l, "p.key"), onclick: t(l, "p.open"), onmousemove: t(l, "tilt"), onmouseleave: t(l, "untilt"), "aria-haspopup": "dialog", style: "display: flex; flex-direction: column; padding: 0; border: 1px solid #E1E7E4; border-radius: 8px; overflow: hidden; background: #FFFFFF; text-align: left; cursor: pointer; font: inherit; color: inherit; animation-delay: " + o(t(l, "p.delay")) }, `
`, e("div", { style: "position: relative; overflow: hidden; width: 100%" }, `
`, e("div", { class: "ph zoom", role: "img", "aria-label": t(l, "p.alt"), style: "height: 250px" }, e("svg", { "aria-hidden": "true", width: "40", height: "40", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }, e("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }), e("circle", { cx: "9", cy: "10", r: "2" }), e("path", { d: "M21 16l-5-5-9 9" })), e("span", { class: "ph-c" }, o(t(l, "p.cap")))), `
`, e("span", { style: "position: absolute; top: 14px; left: 14px; padding: 6px 10px; border-radius: 4px; background: #F5B301; color: #16232A; font: 700 14px Barlow, sans-serif" }, o(t(l, "p.kw"))), `
`, e("div", { class: "ov", "aria-hidden": "true" }, e("span", { class: "ov-t", style: "display: inline-flex; align-items: center; gap: 8px; padding: 12px 18px; border-radius: 6px; background: #FFFFFF; color: #157347; font: 700 16px Barlow, sans-serif" }, "View project ", e("svg", { class: "arr", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M5 12h14M13 6l6 6-6 6" })))), `
`), `
`, e("div", { style: "padding: 18px 20px 22px; display: flex; flex-direction: column; gap: 4px; width: 100%" }, `
`, e("span", { style: "font: 700 14px Barlow, sans-serif; text-transform: uppercase; letter-spacing: .06em; color: #157347" }, o(t(l, "p.typeLabel"))), `
`, e("span", { style: "font: 700 22px Barlow, sans-serif; color: #16232A" }, o(t(l, "p.title"))), `
`, e("span", { style: "color: #5C6A71; font-size: 16px" }, o(t(l, "p.save"))), `
`), `
`), `
`])(Object.assign({}, i, { p: n, $index: s }))), `
`), `
`), `

`, e("section", { "aria-labelledby": "pj-cta", style: "position: relative; background: #157347; color: #FFFFFF; overflow: hidden" }, `
`, e("div", { class: "ctaGrid", "aria-hidden": "true", style: "position: absolute; inset: 0" }), `
`, e("div", { class: "rv", style: "position: relative; max-width: 1240px; margin: 0 auto; padding: clamp(56px, 7vw, 80px) 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px" }, `
`, e("div", { style: "max-width: 640px; display: flex; flex-direction: column; gap: 10px" }, e("h2", { id: "pj-cta", style: "font-size: clamp(28px, 3.6vw, 42px); line-height: 1.1; color: #FFFFFF" }, "Want results like these on your roof?"), e("p", { style: "color: #E3F0E8; font-size: 18px" }, "Tell us about your property and we will design a system around it.")), `
`, e("a", { class: "btn btn-y", href: "quote.html", onmousemove: t(i, "magnet"), onmouseleave: t(i, "unmagnet"), style: "min-height: 58px; padding: 0 30px; font-size: 17px" }, "Start My Quote"), `
`), `
`), `
`), `

`, t(i, "hasSel") ? [`
`, e("div", { class: "fade", onclick: t(i, "close"), style: "position: fixed; inset: 0; z-index: 90; background: rgba(10,25,19,0.7); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px)" }), `
`, e("div", { class: "dlg", role: "dialog", "aria-modal": "true", "aria-labelledby": "dlg-title", onkeydown: t(i, "onDlgKey"), style: "position: fixed; z-index: 91; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(960px, calc(100% - 32px)); max-height: calc(100% - 32px); overflow-y: auto; border-radius: 10px; background: #FFFFFF" }, `
`, e("div", { style: "display: flex; flex-wrap: wrap" }, `
`, e("div", { class: "ph", role: "img", "aria-label": t(i, "sel.alt"), style: "flex: 1 1 360px; min-height: 340px" }, e("svg", { "aria-hidden": "true", width: "48", height: "48", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }, e("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }), e("circle", { cx: "9", cy: "10", r: "2" }), e("path", { d: "M21 16l-5-5-9 9" })), e("span", { class: "ph-c" }, o(t(i, "sel.cap")))), `
`, e("div", { style: "flex: 1 1 360px; min-width: 0; padding: 30px; display: flex; flex-direction: column; gap: 18px" }, `
`, e("div", { style: "display: flex; justify-content: space-between; align-items: flex-start; gap: 16px" }, `
`, e("div", { style: "display: flex; flex-direction: column; gap: 4px" }, e("span", { style: "font: 700 14px Barlow, sans-serif; text-transform: uppercase; letter-spacing: .06em; color: #157347" }, o(t(i, "sel.typeLabel"))), e("h3", { id: "dlg-title", style: "font-size: 30px; line-height: 1.1" }, o(t(i, "sel.title"))), e("span", { style: "color: #5C6A71" }, "Commissioned " + o(t(i, "sel.year")))), `
`, e("button", { type: "button", "aria-label": "Close project details", autofocus: t(i, "true"), onclick: t(i, "close"), style: "flex-shrink: 0; width: 44px; height: 44px; border-radius: 50%; border: 1px solid #DFE5E2; background: #FFFFFF; cursor: pointer; display: flex; align-items: center; justify-content: center" }, e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#16232A", "stroke-width": "2.4", "stroke-linecap": "round" }, e("path", { d: "M6 6l12 12M18 6L6 18" }))), `
`), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px" }, `
`, e("div", { class: "up", style: "--d: .1s; padding: 14px 16px; border-radius: 8px; background: #F3F6F4" }, e("div", { style: "font-size: 14px; color: #5C6A71" }, "System size"), e("div", { style: "font: 700 22px Barlow, sans-serif" }, o(t(i, "sel.kw")))), `
`, e("div", { class: "up", style: "--d: .16s; padding: 14px 16px; border-radius: 8px; background: #F3F6F4" }, e("div", { style: "font-size: 14px; color: #5C6A71" }, "Annual generation"), e("div", { style: "font: 700 22px Barlow, sans-serif" }, o(t(i, "sel.gen")))), `
`, e("div", { class: "up", style: "--d: .22s; padding: 14px 16px; border-radius: 8px; background: #F3F6F4" }, e("div", { style: "font-size: 14px; color: #5C6A71" }, "Savings"), e("div", { style: "font: 700 22px Barlow, sans-serif" }, o(t(i, "sel.save")))), `
`, e("div", { class: "up", style: "--d: .28s; padding: 14px 16px; border-radius: 8px; background: #F3F6F4" }, e("div", { style: "font-size: 14px; color: #5C6A71" }, "Panels"), e("div", { style: "font: 700 22px Barlow, sans-serif" }, o(t(i, "sel.panels")))), `
`), `
`, e("p", { style: "color: #4B5960; line-height: 1.65" }, o(t(i, "sel.story"))), `
`, e("div", { style: "display: flex; flex-wrap: wrap; gap: 10px" }, `
`, e("button", { class: "btn btn-o", type: "button", onclick: t(i, "prev"), style: "min-height: 46px; padding: 0 18px" }, "Previous"), `
`, e("button", { class: "btn btn-o", type: "button", onclick: t(i, "next"), style: "min-height: 46px; padding: 0 18px" }, "Next"), `
`, e("a", { class: "btn btn-p", href: "quote.html", style: "min-height: 46px" }, "Get a Similar System"), `
`), `
`, e("p", { style: "font-size: 13px; color: #5C6A71" }, "Sample project details \u2014 replace with your own."), `
`), `
`), `
`), `
`] : null, `

`, e("footer", { style: "background: #0F2E22; color: #C9D8D0; font-size: 15px" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: 40px 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px" }, `
`, e("div", { style: "display: flex; align-items: center; gap: 10px; color: #FFFFFF; font: 700 20px Barlow, sans-serif" }, e("svg", { "aria-hidden": "true", width: "28", height: "28", viewBox: "0 0 32 32", fill: "none" }, e("circle", { cx: "16", cy: "16", r: "15", fill: "#F5B301" }), e("path", { d: "M7 22h18l-3-7H10z", fill: "#0F2E22" }), e("circle", { cx: "16", cy: "10", r: "3", fill: "#0F2E22" })), "Helio Solar Co."), `
`, e("nav", { "aria-label": "Footer", style: "display: flex; flex-wrap: wrap; gap: 22px" }, e("a", { href: "index.html", style: "color: #C9D8D0" }, "Home"), e("a", { href: "services.html", style: "color: #C9D8D0" }, "Services"), e("a", { href: "about.html", style: "color: #C9D8D0" }, "About Us"), e("a", { href: "quote.html", style: "color: #C9D8D0" }, "Contact")), `
`, e("span", {}, "\xA9 2026 Helio Solar Co."), `
`), `
`), `
`),
    `
`
  ];
}
class w extends y {
  render() {
    return e(f, null, m(this.renderVals()));
  }
}
class h extends w {
  constructor(n) {
    super(n), this.state = { menuOpen: !1, hide: !1, scrolled: !1, filter: "all", sel: -1, ind: { l: 0, w: 0 } }, this.btns = {}, this.refs5 = {}, ["all", "res", "com", "ind", "agri"].forEach((s) => {
      this.refs5[s] = (l) => {
        l && (this.btns[s] = l, s === this.state.filter && this.measure(s));
      };
    }), this.tilt = (s) => {
      const l = s.currentTarget, a = l.getBoundingClientRect();
      l.style.setProperty("--ry", (((s.clientX - a.left) / a.width - 0.5) * 8).toFixed(2) + "deg"), l.style.setProperty("--rx", ((0.5 - (s.clientY - a.top) / a.height) * 8).toFixed(2) + "deg");
    }, this.untilt = (s) => {
      s.currentTarget.style.setProperty("--rx", "0deg"), s.currentTarget.style.setProperty("--ry", "0deg");
    }, this.magnet = (s) => {
      const l = s.currentTarget, a = l.getBoundingClientRect();
      l.style.setProperty("--tx", ((s.clientX - a.left - a.width / 2) * 0.2).toFixed(1) + "px"), l.style.setProperty("--ty", ((s.clientY - a.top - a.height / 2) * 0.3).toFixed(1) + "px");
    }, this.unmagnet = (s) => {
      s.currentTarget.style.setProperty("--tx", "0px"), s.currentTarget.style.setProperty("--ty", "0px");
    };
  }
  measure(n) {
    const s = this.btns[n];
    if (!s) return;
    const l = s.offsetLeft, a = s.offsetWidth, d = s.offsetTop;
    (l !== this.state.ind.l || a !== this.state.ind.w) && this.setState({ ind: { l, w: a, t: d } });
  }
  componentDidMount() {
    this.lastY = window.scrollY || 0, this.onScroll = () => {
      this.ticking || (this.ticking = !0, requestAnimationFrame(() => {
        const n = window.scrollY || 0, s = this.state;
        let l = s.hide;
        n < 120 ? l = !1 : n > this.lastY + 6 ? l = !0 : n < this.lastY - 6 && (l = !1);
        const a = n > 10;
        (l !== s.hide || a !== s.scrolled) && this.setState({ hide: l, scrolled: a, menuOpen: l ? !1 : s.menuOpen }), this.lastY = n, this.ticking = !1;
      }));
    }, this.onResize = () => this.measure(this.state.filter), window.addEventListener("scroll", this.onScroll, { passive: !0 }), window.addEventListener("resize", this.onResize), setTimeout(() => this.measure(this.state.filter), 400);
  }
  componentWillUnmount() {
    window.removeEventListener("scroll", this.onScroll), window.removeEventListener("resize", this.onResize);
  }
  renderVals() {
    const n = this.state, s = { res: "Residential", com: "Commercial", ind: "Industrial", agri: "Agriculture" }, l = [
      { type: "res", title: "Villa rooftop", year: "2025", kw: "6 kW", gen: "8,600 units/yr", save: "\u20B95,200 saved per month", panels: "11 \xD7 550 W", cap: "Photo \u2014 villa rooftop", alt: "Photo placeholder: villa with rooftop solar", mw: 6e-3 },
      { type: "ind", title: "Auto-parts factory", year: "2025", kw: "450 kW", gen: "6.4 lakh units/yr", save: "\u20B942 lakh saved per year", panels: "820 \xD7 550 W", cap: "Photo \u2014 factory roof, aerial", alt: "Photo placeholder: aerial view of factory roof solar", mw: 0.45 },
      { type: "com", title: "School campus", year: "2024", kw: "60 kW", gen: "86,000 units/yr", save: "\u20B96.8 lakh saved per year", panels: "110 \xD7 550 W", cap: "Photo \u2014 school roof", alt: "Photo placeholder: school building with solar panels", mw: 0.06 },
      { type: "agri", title: "Farm solar pumps", year: "2024", kw: "15 kW", gen: "21,000 units/yr", save: "Diesel-free irrigation", panels: "28 \xD7 550 W", cap: "Photo \u2014 farm pump array", alt: "Photo placeholder: ground-mount solar on farmland", mw: 0.015 },
      { type: "res", title: "Housing society terrace", year: "2025", kw: "40 kW", gen: "57,000 units/yr", save: "Common-area bill near zero", panels: "73 \xD7 550 W", cap: "Photo \u2014 apartment terrace", alt: "Photo placeholder: apartment terrace solar", mw: 0.04 },
      { type: "com", title: "Office park carport", year: "2023", kw: "200 kW", gen: "2.9 lakh units/yr", save: "\u20B924 lakh saved per year", panels: "364 \xD7 550 W", cap: "Photo \u2014 solar carport", alt: "Photo placeholder: solar carport at an office park", mw: 0.2 },
      { type: "ind", title: "Textile mill", year: "2024", kw: "1.1 MW", gen: "15.8 lakh units/yr", save: "\u20B91 crore saved per year", panels: "2,000 \xD7 550 W", cap: "Photo \u2014 mill roof", alt: "Photo placeholder: large industrial roof solar", mw: 1.1 },
      { type: "res", title: "Bungalow with battery", year: "2025", kw: "8 kW + 10 kWh", gen: "11,500 units/yr", save: "Backup through outages", panels: "15 \xD7 550 W", cap: "Photo \u2014 bungalow and battery", alt: "Photo placeholder: bungalow rooftop solar and battery", mw: 8e-3 },
      { type: "agri", title: "Cold-storage ground mount", year: "2023", kw: "300 kW", gen: "4.4 lakh units/yr", save: "\u20B930 lakh saved per year", panels: "545 \xD7 550 W", cap: "Photo \u2014 ground-mount rows", alt: "Photo placeholder: ground-mounted solar rows", mw: 0.3 }
    ].map((r, p) => Object.assign({ idx: p, typeLabel: s[r.type], story: "Short project story: the customer\u2019s challenge, the design choice that solved it \u2014 structure, panel type, inverter \u2014 and the result after the first months of operation." }, r)), a = n.filter === "all" ? l : l.filter((r) => r.type === n.filter), d = a.findIndex((r) => r.idx === n.sel), x = d >= 0 ? a[d] : l[0], c = a.reduce((r, p) => r + p.mw, 0);
    return {
      hdrClass: "hdr" + (n.hide ? " hide" : "") + (n.scrolled ? " shadow" : ""),
      menuOpen: n.menuOpen,
      burgerPath: n.menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16",
      toggleMenu: () => this.setState({ menuOpen: !n.menuOpen }),
      tilt: this.tilt,
      untilt: this.untilt,
      magnet: this.magnet,
      unmagnet: this.unmagnet,
      h1: ["Our", "solar", "projects"].map((r, p) => ({ w: r, d: (0.1 * p).toFixed(2) + "s" })),
      capShown: c >= 1 ? c.toFixed(2) + " MW" : Math.round(c * 1e3) + " kW",
      filters: [{ id: "all", label: "All" }, { id: "res", label: "Residential" }, { id: "com", label: "Commercial" }, { id: "ind", label: "Industrial" }, { id: "agri", label: "Agriculture" }].map((r) => {
        const p = n.filter === r.id;
        return { label: r.label, on: p, ref: this.refs5[r.id], count: r.id === "all" ? l.length : l.filter((u) => u.type === r.id).length, fg: p ? "#157347" : "#4B5960", pick: () => {
          this.setState({ filter: r.id }), this.measure(r.id);
        } };
      }),
      indLeft: n.ind.l + "px",
      indW: n.ind.w + "px",
      shown: a.length,
      total: l.length,
      items: a.map((r, p) => Object.assign({}, r, { key: n.filter + "-" + r.idx, delay: (p * 0.07).toFixed(2) + "s", open: () => this.setState({ sel: r.idx }) })),
      hasSel: d >= 0,
      sel: x,
      close: () => this.setState({ sel: -1 }),
      onDlgKey: (r) => {
        r.key === "Escape" && this.setState({ sel: -1 });
      },
      prev: () => this.setState({ sel: a[(d - 1 + a.length) % a.length].idx }),
      next: () => this.setState({ sel: a[(d + 1) % a.length].idx })
    };
  }
}
const b = {};
g(e(h, b), document.getElementById("app"));
export {
  h as Component,
  b as defaults,
  e as h
};
