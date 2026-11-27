import { h as e, Component as c, Fragment as h, render as x } from "https://cdn.jsdelivr.net/npm/preact@10.24.3/dist/preact.module.js";
const n = (l, a) => (a = a.trim(), a === "true" ? !0 : a === "false" ? !1 : a === "null" ? null : /^-?\d/.test(a) ? Number(a) : /^['"]/.test(a) ? a.slice(1, -1) : a.split(".").reduce((i, t) => i?.[t], l)), r = (l) => l == null ? "" : String(l);
function y(l) {
  return [
    `

`,
    e("div", { style: "font-family: 'Source Sans 3', Arial, sans-serif; font-size: 17px; color: #1E2A2F; background: #FFFFFF; min-height: 100vh; overflow-x: clip" }, `
`, e("div", { class: "prog", "aria-hidden": "true" }), `

`, e("header", { class: n(l, "hdrClass") }, `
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
`, e("a", { class: "nl", href: "projects.html" }, "Projects"), `
`, e("a", { class: "nl", href: "about.html", "aria-current": "page" }, "About Us"), `
`, e("a", { class: "nl", href: "quote.html" }, "Contact"), `
`), `
`, e("div", { style: "display: flex; align-items: center; gap: 10px" }, `
`, e("a", { class: "btn btn-p hdr-cta", href: "quote.html", onmousemove: n(l, "magnet"), onmouseleave: n(l, "unmagnet") }, "Get a Free Quote"), `
`, e("button", { class: "burger", type: "button", "aria-label": "Menu", "aria-expanded": n(l, "menuOpen"), onclick: n(l, "toggleMenu"), style: "width: 46px; height: 46px; align-items: center; justify-content: center; border-radius: 6px; border: 1px solid #DFE5E2; background: #FFFFFF; color: #16232A; cursor: pointer" }, e("svg", { "aria-hidden": "true", width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }, e("path", { d: n(l, "burgerPath") }))), `
`), `
`), `
`, n(l, "menuOpen") ? [`
`, e("div", { class: "mm", style: "display: flex; flex-direction: column; padding: 4px 24px 20px; border-top: 1px solid #E6EBE8" }, `
`, e("a", { class: "nl", href: "index.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF" }, "Home"), `
`, e("a", { class: "nl", href: "services.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .05s" }, "Services"), `
`, e("a", { class: "nl", href: "projects.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .1s" }, "Projects"), `
`, e("a", { class: "nl", href: "about.html", "aria-current": "page", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .15s" }, "About Us"), `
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
`, e("div", { style: "position: relative; max-width: 1240px; margin: 0 auto; padding: clamp(56px, 7vw, 96px) 24px; display: flex; flex-direction: column; gap: 18px" }, `
`, e("nav", { "aria-label": "Breadcrumb", class: "up", style: "font-size: 15px; color: #C9D8D0" }, e("a", { href: "index.html", style: "color: #C9D8D0" }, "Home"), " ", e("span", { "aria-hidden": "true" }, "\u203A"), " ", e("span", { "aria-current": "page", style: "color: #F5B301" }, "About Us")), `
`, e("h1", { id: "pg-title", style: "font-size: clamp(40px, 5.4vw, 68px); line-height: 1.04; color: #FFFFFF; max-width: 860px" }, (n(l, "h1") || []).map((a, i) => ((t) => [e("span", { class: "wr" }, e("span", { class: "wi", style: "--d: " + r(n(t, "w.d")) }, r(n(t, "w.w")))), " "])(Object.assign({}, l, { w: a, $index: i })))), `
`), `
`), `

`, e("section", { "aria-labelledby": "story-title", style: "max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 112px) 24px; display: flex; flex-wrap: wrap; gap: 56px; align-items: center" }, `
`, e("div", { class: "rvClip", style: "flex: 1 1 440px; min-width: 0; position: relative" }, `
`, e("div", { style: "border-radius: 10px; overflow: hidden; height: clamp(360px, 42vw, 520px)" }, e("div", { class: "ph parallax", role: "img", "aria-label": "Photo placeholder: the Helio Solar team standing in front of an installed solar array", style: "height: 100%" }, e("svg", { "aria-hidden": "true", width: "48", height: "48", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }, e("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }), e("circle", { cx: "9", cy: "10", r: "2" }), e("path", { d: "M21 16l-5-5-9 9" })), e("span", { class: "ph-c" }, "Photo \u2014 our team on site"))), `
`), `
`, e("div", { style: "flex: 1 1 440px; min-width: 0; display: flex; flex-direction: column; gap: 20px" }, `
`, e("div", { class: "rvR", style: "display: flex; flex-direction: column; gap: 12px" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "Our story"), `
`, e("h2", { id: "story-title", style: "font-size: clamp(32px, 4vw, 48px); line-height: 1.08" }, "Started on one rooftop. Built on referrals."), `
`), `
`, e("p", { class: "rvR", style: "color: #4B5960; line-height: 1.75" }, "Replace this with your founding story \u2014 who started the company, when and why. Two or three sentences about the very first installation, and what the team still believes in today."), `
`, e("p", { class: "rvR", style: "color: #4B5960; line-height: 1.75" }, "Today our engineers, electricians and service technicians design and install every system in-house, so there is one team accountable from the first survey to the last service visit."), `
`, e("div", { ref: n(l, "statsRef"), style: "display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; padding-top: 16px; border-top: 1px solid #E1E7E4" }, `
`, (n(l, "stats") || []).map((a, i) => ((t) => [`
`, e("div", {}, e("div", { style: "font: 700 clamp(32px, 3.4vw, 44px)/1 Barlow, sans-serif; color: #157347" }, r(n(t, "st.shown"))), e("div", { style: "font-size: 15px; color: #5C6A71; margin-top: 6px" }, r(n(t, "st.label")))), `
`])(Object.assign({}, l, { st: a, $index: i }))), `
`), `
`), `
`), `

`, e("section", { "aria-labelledby": "val-title", style: "background: #F3F6F4" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 112px) 24px; display: flex; flex-direction: column; gap: 36px" }, `
`, e("div", { class: "rv", style: "text-align: center; display: flex; flex-direction: column; gap: 12px; align-items: center" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "Our values"), `
`, e("h2", { id: "val-title", style: "font-size: clamp(32px, 4vw, 48px); line-height: 1.08" }, "Four promises we keep on every job"), `
`), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 22px" }, `
`, (n(l, "values") || []).map((a, i) => ((t) => [`
`, e("div", { class: "tilt spot rv", onmousemove: n(t, "tilt"), onmouseleave: n(t, "untilt"), style: "position: relative; padding: 30px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E1E7E4; display: flex; flex-direction: column; gap: 14px" }, `
`, e("span", { class: "num", style: "display: inline-block; font: 700 48px/1 Barlow, sans-serif; color: #157347" }, r(n(t, "v.n"))), `
`, e("h3", { style: "font-size: 22px" }, r(n(t, "v.title"))), `
`, e("p", { style: "color: #4B5960; line-height: 1.6" }, r(n(t, "v.body"))), `
`), `
`])(Object.assign({}, l, { v: a, $index: i }))), `
`), `
`), `
`), `

`, e("section", { "aria-labelledby": "tl-title", style: "position: relative; background: #0F2E22; color: #FFFFFF; overflow: hidden" }, `
`, e("div", { class: "ctaGrid", "aria-hidden": "true", style: "position: absolute; inset: 0" }), `
`, e("div", { style: "position: relative; max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 112px) 24px; display: flex; flex-direction: column; gap: 36px" }, `
`, e("div", { class: "rv", style: "display: flex; flex-direction: column; gap: 12px" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #F5B301; letter-spacing: 0.06em; text-transform: uppercase" }, "Our journey"), `
`, e("h2", { id: "tl-title", style: "font-size: clamp(32px, 4vw, 48px); line-height: 1.08; color: #FFFFFF" }, "Milestones along the way"), `
`), `
`, e("div", { role: "tablist", "aria-label": "Milestone years", style: "display: grid; grid-template-columns: repeat(5, minmax(90px, 1fr)); gap: 8px; overflow-x: auto" }, `
`, (n(l, "years") || []).map((a, i) => ((t) => [`
`, e("button", { class: "yr", type: "button", role: "tab", "aria-selected": n(t, "y.on"), onclick: n(t, "y.pick"), style: "display: flex; flex-direction: column; gap: 10px; align-items: flex-start; padding: 0 0 6px; border: 0; background: transparent; color: " + r(n(t, "y.fg")) + "; font: 700 24px Barlow, sans-serif; cursor: pointer; transition: color .25s; min-height: 52px" }, r(n(t, "y.year")) + `
`, e("span", { style: "display: block; width: 100%; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.14); overflow: hidden" }, n(t, "y.on") ? [e("span", { class: "autobar", key: n(t, "y.k"), style: "display: block; height: 100%; background: #F5B301; animation-play-state: " + r(n(t, "y.play")) })] : null, n(t, "y.past") ? [e("span", { style: "display: block; height: 100%; background: #F5B301" })] : null), `
`), `
`])(Object.assign({}, l, { y: a, $index: i }))), `
`), `
`, e("div", { role: "tabpanel", class: "swap", key: n(l, "cur.year"), onmouseenter: n(l, "pause"), onmouseleave: n(l, "resume"), style: "display: flex; flex-wrap: wrap; gap: 32px; align-items: center" }, `
`, e("div", { class: "ph", role: "img", "aria-label": n(l, "cur.alt"), style: "flex: 1 1 360px; height: 300px; border-radius: 8px; background: #1B4334; color: #6E8F80" }, e("svg", { "aria-hidden": "true", width: "44", height: "44", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }, e("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }), e("circle", { cx: "9", cy: "10", r: "2" }), e("path", { d: "M21 16l-5-5-9 9" })), e("span", { class: "ph-c" }, r(n(l, "cur.cap")))), `
`, e("div", { style: "flex: 1 1 360px; min-width: 0; display: flex; flex-direction: column; gap: 14px" }, `
`, e("span", { style: "font: 700 clamp(60px, 7vw, 96px)/0.9 Barlow, sans-serif; color: #F5B301" }, r(n(l, "cur.year"))), `
`, e("h3", { style: "font-size: 30px; color: #FFFFFF" }, r(n(l, "cur.title"))), `
`, e("p", { style: "color: #DCE8E2; line-height: 1.7; font-size: 18px" }, r(n(l, "cur.body"))), `
`), `
`), `
`), `
`), `

`, e("section", { "aria-labelledby": "team-title", style: "max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 112px) 24px; display: flex; flex-direction: column; gap: 36px" }, `
`, e("div", { class: "rv", style: "display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px" }, `
`, e("div", { style: "max-width: 640px; display: flex; flex-direction: column; gap: 12px" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "Leadership"), `
`, e("h2", { id: "team-title", style: "font-size: clamp(32px, 4vw, 48px); line-height: 1.08" }, "The people behind your power"), `
`), `
`, e("a", { href: "mailto:careers@yourdomain.com", style: "font: 700 17px Barlow, sans-serif" }, "We are hiring \u2192"), `
`), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 22px" }, `
`, (n(l, "team") || []).map((a, i) => ((t) => [`
`, e("div", { class: "team rv", style: "border-radius: 8px; overflow: hidden; background: #FFFFFF; border: 1px solid #E1E7E4" }, `
`, e("div", { style: "position: relative; overflow: hidden" }, `
`, e("div", { class: "ph zoom", role: "img", "aria-label": n(t, "m.alt"), style: "height: 290px" }, e("svg", { "aria-hidden": "true", width: "56", height: "56", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.4" }, e("circle", { cx: "12", cy: "8", r: "4" }), e("path", { d: "M4 21c0-4 3.6-7 8-7s8 3 8 7" }))), `
`, e("div", { class: "soc", style: "position: absolute; left: 0; right: 0; bottom: 0; padding: 14px; display: flex; gap: 8px; justify-content: center; background: rgba(15,46,34,0.88)" }, `
`, e("a", { href: "#", "aria-label": n(t, "m.li"), style: "width: 40px; height: 40px; border-radius: 6px; background: #FFFFFF; display: flex; align-items: center; justify-content: center" }, e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "#157347" }, e("path", { d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z" }))), `
`, e("a", { href: "#", "aria-label": n(t, "m.mail"), style: "width: 40px; height: 40px; border-radius: 6px; background: #FFFFFF; display: flex; align-items: center; justify-content: center" }, e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#157347", "stroke-width": "2" }, e("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }), e("path", { d: "M3 7l9 6 9-6" }))), `
`), `
`), `
`, e("div", { style: "padding: 18px 20px 22px" }, e("h3", { style: "font-size: 21px" }, r(n(t, "m.name"))), e("span", { style: "color: #5C6A71" }, r(n(t, "m.role")))), `
`), `
`])(Object.assign({}, l, { m: a, $index: i }))), `
`), `
`), `

`, e("section", { "aria-labelledby": "cert-title", class: "marqwrap", style: "background: #F3F6F4; padding: 48px 0; overflow: hidden" }, `
`, e("h2", { id: "cert-title", class: "rv", style: "text-align: center; font-size: clamp(24px, 2.8vw, 32px); margin-bottom: 28px; padding: 0 24px" }, "Certified, registered and insured"), `
`, e("div", { class: "marq", style: "display: flex; gap: 16px; width: max-content" }, `
`, (n(l, "certs") || []).map((a, i) => ((t) => [`
`, e("span", { style: "display: inline-flex; align-items: center; gap: 12px; padding: 16px 22px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E1E7E4; font: 700 17px Barlow, sans-serif; white-space: nowrap" }, e("svg", { "aria-hidden": "true", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "#157347", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("circle", { cx: "12", cy: "9", r: "6" }), e("path", { d: "M8.5 14L7 22l5-3 5 3-1.5-8" })), r(n(t, "c"))), `
`])(Object.assign({}, l, { c: a, $index: i }))), `
`), `
`, e("p", { style: "text-align: center; font-size: 14px; color: #5C6A71; margin-top: 20px; padding: 0 24px" }, "List only the certifications your company actually holds."), `
`), `

`, e("section", { "aria-labelledby": "ab-cta", style: "position: relative; background: #157347; color: #FFFFFF; overflow: hidden" }, `
`, e("div", { class: "ctaGrid", "aria-hidden": "true", style: "position: absolute; inset: 0" }), `
`, e("div", { class: "rv", style: "position: relative; max-width: 1240px; margin: 0 auto; padding: clamp(56px, 7vw, 80px) 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px" }, `
`, e("h2", { id: "ab-cta", style: "font-size: clamp(28px, 3.6vw, 42px); line-height: 1.1; color: #FFFFFF; max-width: 640px" }, "Meet the team on your roof \u2014 the site survey is free."), `
`, e("a", { class: "btn btn-y", href: "quote.html", onmousemove: n(l, "magnet"), onmouseleave: n(l, "unmagnet"), style: "min-height: 58px; padding: 0 30px; font-size: 17px" }, "Book a Site Survey"), `
`), `
`), `
`), `

`, e("footer", { style: "background: #0F2E22; color: #C9D8D0; font-size: 15px" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: 40px 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px" }, `
`, e("div", { style: "display: flex; align-items: center; gap: 10px; color: #FFFFFF; font: 700 20px Barlow, sans-serif" }, e("svg", { "aria-hidden": "true", width: "28", height: "28", viewBox: "0 0 32 32", fill: "none" }, e("circle", { cx: "16", cy: "16", r: "15", fill: "#F5B301" }), e("path", { d: "M7 22h18l-3-7H10z", fill: "#0F2E22" }), e("circle", { cx: "16", cy: "10", r: "3", fill: "#0F2E22" })), "Helio Solar Co."), `
`, e("nav", { "aria-label": "Footer", style: "display: flex; flex-wrap: wrap; gap: 22px" }, e("a", { href: "index.html", style: "color: #C9D8D0" }, "Home"), e("a", { href: "services.html", style: "color: #C9D8D0" }, "Services"), e("a", { href: "projects.html", style: "color: #C9D8D0" }, "Projects"), e("a", { href: "quote.html", style: "color: #C9D8D0" }, "Contact")), `
`, e("span", {}, "\xA9 2026 Helio Solar Co."), `
`), `
`), `
`),
    `
`
  ];
}
class m extends c {
  render() {
    return e(h, null, y(this.renderVals()));
  }
}
class d extends m {
  constructor(a) {
    super(a), this.state = { menuOpen: !1, hide: !1, scrolled: !1, year: 0, paused: !1, c: 0, cycle: 0 }, this.statsRef = (i) => {
      !i || this.io || typeof IntersectionObserver > "u" || (this.io = new IntersectionObserver((t) => {
        if (!t[0].isIntersecting) return;
        this.io.disconnect();
        const s = Date.now(), o = () => {
          const p = Math.min(1, (Date.now() - s) / 1600);
          this.setState({ c: p }), p < 1 && (this.cr = requestAnimationFrame(o));
        };
        this.cr = requestAnimationFrame(o);
      }, { threshold: 0.5 }), this.io.observe(i));
    }, this.tilt = (i) => {
      const t = i.currentTarget, s = t.getBoundingClientRect(), o = (i.clientX - s.left) / s.width, p = (i.clientY - s.top) / s.height;
      t.style.setProperty("--ry", ((o - 0.5) * 9).toFixed(2) + "deg"), t.style.setProperty("--rx", ((0.5 - p) * 9).toFixed(2) + "deg"), t.style.setProperty("--mx", (o * 100).toFixed(1) + "%"), t.style.setProperty("--my", (p * 100).toFixed(1) + "%");
    }, this.untilt = (i) => {
      i.currentTarget.style.setProperty("--rx", "0deg"), i.currentTarget.style.setProperty("--ry", "0deg");
    }, this.magnet = (i) => {
      const t = i.currentTarget, s = t.getBoundingClientRect();
      t.style.setProperty("--tx", ((i.clientX - s.left - s.width / 2) * 0.2).toFixed(1) + "px"), t.style.setProperty("--ty", ((i.clientY - s.top - s.height / 2) * 0.3).toFixed(1) + "px");
    }, this.unmagnet = (i) => {
      i.currentTarget.style.setProperty("--tx", "0px"), i.currentTarget.style.setProperty("--ty", "0px");
    };
  }
  componentDidMount() {
    this.lastY = window.scrollY || 0, this.onScroll = () => {
      this.ticking || (this.ticking = !0, requestAnimationFrame(() => {
        const a = window.scrollY || 0, i = this.state;
        let t = i.hide;
        a < 120 ? t = !1 : a > this.lastY + 6 ? t = !0 : a < this.lastY - 6 && (t = !1);
        const s = a > 10;
        (t !== i.hide || s !== i.scrolled) && this.setState({ hide: t, scrolled: s, menuOpen: t ? !1 : i.menuOpen }), this.lastY = a, this.ticking = !1;
      }));
    }, window.addEventListener("scroll", this.onScroll, { passive: !0 }), this.auto = setInterval(() => {
      this.state.paused || this.setState((a) => ({ year: (a.year + 1) % 5, cycle: a.cycle + 1 }));
    }, 5e3);
  }
  componentWillUnmount() {
    window.removeEventListener("scroll", this.onScroll), clearInterval(this.auto), cancelAnimationFrame(this.cr), this.io && this.io.disconnect();
  }
  renderVals() {
    const a = this.state, i = 1 - Math.pow(1 - a.c, 3), t = [
      { year: "2014", title: "The first rooftop", body: "A 3 kW system on a family home \u2014 the founders did the wiring themselves.", cap: "Photo \u2014 first installation", alt: "Photo placeholder: the first rooftop installation" },
      { year: "2017", title: "First industrial client", body: "A 250 kW shed system for a local manufacturer opened our commercial business.", cap: "Photo \u2014 first factory project", alt: "Photo placeholder: first industrial project" },
      { year: "2020", title: "Registered vendor", body: "Became a registered vendor for government rooftop schemes and crossed 500 projects.", cap: "Photo \u2014 growing team", alt: "Photo placeholder: the growing team" },
      { year: "2023", title: "Batteries and care plans", body: "Launched hybrid storage systems and annual maintenance plans for any solar owner.", cap: "Photo \u2014 battery installation", alt: "Photo placeholder: battery installation" },
      { year: "2026", title: "Today", body: "In-house design, installation and service teams serving homes, businesses and industry.", cap: "Photo \u2014 recent project, aerial", alt: "Photo placeholder: aerial view of a recent project" }
    ];
    return {
      hdrClass: "hdr" + (a.hide ? " hide" : "") + (a.scrolled ? " shadow" : ""),
      menuOpen: a.menuOpen,
      burgerPath: a.menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16",
      toggleMenu: () => this.setState({ menuOpen: !a.menuOpen }),
      tilt: this.tilt,
      untilt: this.untilt,
      magnet: this.magnet,
      unmagnet: this.unmagnet,
      statsRef: this.statsRef,
      h1: ["A", "local", "solar", "company", "you", "can", "trust"].map((s, o) => ({ w: s, d: (0.07 * o).toFixed(2) + "s" })),
      stats: [{ n: 12, suf: "+", label: "Years in solar" }, { n: 85, suf: "", label: "Engineers and technicians" }, { n: 1200, suf: "+", label: "Systems installed" }].map((s) => ({ label: s.label, shown: Math.round(s.n * i).toLocaleString("en-IN") + s.suf })),
      values: [
        { n: "01", title: "Honest sizing", body: "We size to your real usage, not the biggest invoice. If solar does not suit you, we say so." },
        { n: "02", title: "Safety first", body: "Harnesses, proper earthing and code-compliant wiring on every job, without exception." },
        { n: "03", title: "Fixed pricing", body: "The price in your proposal is the price you pay. Changes are agreed in writing first." },
        { n: "04", title: "Here for 25 years", body: "Monitoring, cleaning and service long after the installation crew has left." }
      ],
      years: t.map((s, o) => ({ year: s.year, on: o === a.year, past: o < a.year, k: "b" + a.cycle + "-" + o, play: a.paused ? "paused" : "running", fg: o === a.year ? "#F5B301" : "#C9D8D0", pick: () => this.setState((p) => ({ year: o, cycle: p.cycle + 1 })) })),
      cur: t[a.year],
      pause: () => this.setState({ paused: !0 }),
      resume: () => this.setState({ paused: !1 }),
      team: [
        { name: "Founder name", role: "Founder and CEO", alt: "Portrait placeholder: founder", li: "Founder on LinkedIn", mail: "Email the founder" },
        { name: "Team member", role: "Head of Engineering", alt: "Portrait placeholder: head of engineering", li: "Head of Engineering on LinkedIn", mail: "Email the Head of Engineering" },
        { name: "Team member", role: "Head of Projects", alt: "Portrait placeholder: head of projects", li: "Head of Projects on LinkedIn", mail: "Email the Head of Projects" },
        { name: "Team member", role: "Customer Service Lead", alt: "Portrait placeholder: customer service lead", li: "Customer Service Lead on LinkedIn", mail: "Email the Customer Service Lead" }
      ],
      certs: [0, 1].flatMap(() => ["MNRE empanelled vendor", "State nodal agency registered", "ISO 9001 certified", "Licensed electrical contractor", "Fully insured"])
    };
  }
}
const u = {};
x(e(d, u), document.getElementById("app"));
export {
  d as Component,
  u as defaults,
  e as h
};
