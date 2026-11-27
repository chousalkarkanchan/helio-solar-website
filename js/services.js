import { h as e, Component as c, Fragment as x, render as h } from "https://cdn.jsdelivr.net/npm/preact@10.24.3/dist/preact.module.js";
const n = (o, i) => (i = i.trim(), i === "true" ? !0 : i === "false" ? !1 : i === "null" ? null : /^-?\d/.test(i) ? Number(i) : /^['"]/.test(i) ? i.slice(1, -1) : i.split(".").reduce((a, t) => a?.[t], o)), l = (o) => o == null ? "" : String(o);
function u(o) {
  return [
    `

`,
    e("div", { style: "font-family: 'Source Sans 3', Arial, sans-serif; font-size: 17px; color: #1E2A2F; background: #FFFFFF; min-height: 100vh; overflow-x: clip" }, `
`, e("div", { class: "prog", "aria-hidden": "true" }), `

`, e("header", { class: n(o, "hdrClass") }, `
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
`, e("a", { class: "nl", href: "services.html", "aria-current": "page" }, "Services"), `
`, e("a", { class: "nl", href: "projects.html" }, "Projects"), `
`, e("a", { class: "nl", href: "about.html" }, "About Us"), `
`, e("a", { class: "nl", href: "quote.html" }, "Contact"), `
`), `
`, e("div", { style: "display: flex; align-items: center; gap: 10px" }, `
`, e("a", { class: "btn btn-p hdr-cta", href: "quote.html", onmousemove: n(o, "magnet"), onmouseleave: n(o, "unmagnet") }, "Get a Free Quote"), `
`, e("button", { class: "burger", type: "button", "aria-label": "Menu", "aria-expanded": n(o, "menuOpen"), onclick: n(o, "toggleMenu"), style: "width: 46px; height: 46px; align-items: center; justify-content: center; border-radius: 6px; border: 1px solid #DFE5E2; background: #FFFFFF; color: #16232A; cursor: pointer" }, e("svg", { "aria-hidden": "true", width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }, e("path", { d: n(o, "burgerPath") }))), `
`), `
`), `
`, n(o, "menuOpen") ? [`
`, e("div", { class: "mm", style: "display: flex; flex-direction: column; padding: 4px 24px 20px; border-top: 1px solid #E6EBE8" }, `
`, e("a", { class: "nl", href: "index.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF" }, "Home"), `
`, e("a", { class: "nl", href: "services.html", "aria-current": "page", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .05s" }, "Services"), `
`, e("a", { class: "nl", href: "projects.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .1s" }, "Projects"), `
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
`, e("div", { style: "position: relative; max-width: 1240px; margin: 0 auto; padding: clamp(56px, 7vw, 96px) 24px; display: flex; flex-direction: column; gap: 18px" }, `
`, e("nav", { "aria-label": "Breadcrumb", class: "up", style: "font-size: 15px; color: #C9D8D0" }, e("a", { href: "index.html", style: "color: #C9D8D0" }, "Home"), " ", e("span", { "aria-hidden": "true" }, "\u203A"), " ", e("span", { "aria-current": "page", style: "color: #F5B301" }, "Services")), `
`, e("h1", { id: "pg-title", style: "font-size: clamp(40px, 5.4vw, 68px); line-height: 1.04; color: #FFFFFF; max-width: 860px" }, (n(o, "h1") || []).map((i, a) => ((t) => [e("span", { class: "wr" }, e("span", { class: "wi", style: "--d: " + l(n(t, "w.d")) }, l(n(t, "w.w")))), " "])(Object.assign({}, o, { w: i, $index: a })))), `
`, e("p", { class: "up", style: "--d: .45s; font-size: 19px; line-height: 1.6; color: #DCE8E2; max-width: 640px" }, "From a single home to a megawatt-scale factory roof \u2014 one team handles survey, design, installation, paperwork and service."), `
`), `
`), `

`, e("section", { "aria-labelledby": "list-title", style: "max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 112px) 24px; display: flex; flex-direction: column; gap: 36px" }, `
`, e("div", { class: "rv", style: "display: flex; flex-direction: column; gap: 12px; max-width: 700px" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "What we offer"), `
`, e("h2", { id: "list-title", style: "font-size: clamp(32px, 4vw, 48px); line-height: 1.08" }, "Five services, one accountable team"), `
`), `
`, e("div", { style: "display: flex; flex-direction: column; gap: 28px" }, `
`, (n(o, "svcs") || []).map((i, a) => ((t) => [`
`, e("article", { class: "stack", style: "top: " + l(n(t, "sv.top")) + "; z-index: " + l(n(t, "sv.z")) }, `
`, e("div", { class: "stack-in", style: "display: flex; flex-wrap: wrap; border-radius: 10px; overflow: hidden; background: #FFFFFF; border: 1px solid #E1E7E4; box-shadow: 0 30px 60px -40px rgba(15,46,34,0.55)" }, `
`, e("div", { style: "flex: 1 1 420px; min-width: 0; overflow: hidden" }, e("div", { class: "ph zoom", role: "img", "aria-label": n(t, "sv.alt"), style: "height: 100%; min-height: 320px" }, e("svg", { "aria-hidden": "true", width: "44", height: "44", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }, e("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }), e("circle", { cx: "9", cy: "10", r: "2" }), e("path", { d: "M21 16l-5-5-9 9" })), e("span", { class: "ph-c" }, l(n(t, "sv.cap"))), e("span", { style: "position: absolute; top: 16px; left: 16px; font: 700 56px/1 Barlow, sans-serif; color: rgba(22,35,42,0.16)" }, l(n(t, "sv.n"))))), `
`, e("div", { style: "flex: 1 1 440px; min-width: 0; padding: clamp(24px, 3.4vw, 40px); display: flex; flex-direction: column; gap: 16px" }, `
`, e("span", { style: "align-self: flex-start; padding: 5px 10px; border-radius: 4px; background: #E7F2EC; color: #157347; font: 700 14px Barlow, sans-serif" }, l(n(t, "sv.tag"))), `
`, e("h3", { style: "font-size: clamp(26px, 2.6vw, 34px)" }, l(n(t, "sv.title"))), `
`, e("p", { style: "color: #4B5960; line-height: 1.7" }, l(n(t, "sv.body"))), `
`, e("ul", { style: "list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px" }, `
`, (n(t, "sv.points") || []).map((s, r) => ((p) => [e("li", { style: "display: flex; gap: 10px; align-items: flex-start; line-height: 1.45" }, e("svg", { "aria-hidden": "true", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "#157347", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round", style: "flex-shrink: 0; margin-top: 2px" }, e("path", { d: "M20 6L9 17l-5-5" })), l(n(p, "pt")))])(Object.assign({}, t, { pt: s, $index: r }))), `
`), `
`, e("div", { style: "display: flex; flex-wrap: wrap; gap: 24px; padding-top: 14px; border-top: 1px solid #EEF2EF" }, `
`, e("div", {}, e("div", { style: "font-size: 14px; color: #5C6A71" }, "Typical size"), e("div", { style: "font: 700 20px Barlow, sans-serif" }, l(n(t, "sv.size")))), `
`, e("div", {}, e("div", { style: "font-size: 14px; color: #5C6A71" }, "Install time"), e("div", { style: "font: 700 20px Barlow, sans-serif" }, l(n(t, "sv.time")))), `
`), `
`, e("a", { class: "btn btn-p", href: "quote.html", onmousemove: n(t, "magnet"), onmouseleave: n(t, "unmagnet"), style: "align-self: flex-start" }, "Get a Quote ", e("svg", { class: "arr", "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M5 12h14M13 6l6 6-6 6" }))), `
`), `
`), `
`), `
`])(Object.assign({}, o, { sv: i, $index: a }))), `
`), `
`), `

`, e("section", { "aria-labelledby": "tech-title", style: "background: #F3F6F4" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 112px) 24px; display: flex; flex-direction: column; gap: 32px" }, `
`, e("div", { class: "rv", style: "display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px" }, `
`, e("div", { style: "max-width: 640px; display: flex; flex-direction: column; gap: 12px" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "Panel technology"), `
`, e("h2", { id: "tech-title", style: "font-size: clamp(32px, 4vw, 48px); line-height: 1.08" }, "Which solar panel is right for you?"), `
`), `
`, e("p", { style: "max-width: 420px; color: #4B5960; line-height: 1.6" }, "Industry-typical ranges. Your quote lists the exact make and model."), `
`), `
`, e("div", { class: "rvScale", style: "overflow-x: auto; border-radius: 10px; background: #FFFFFF; border: 1px solid #E1E7E4" }, `
`, e("table", { style: "width: 100%; min-width: 760px; border-collapse: collapse; font-size: 16px" }, `
`, e("caption", { style: "position: absolute; left: -9999px" }, "Comparison of solar panel technologies"), `
`, e("thead", {}, e("tr", { style: "background: #157347; color: #FFFFFF; text-align: left; font-family: Barlow, sans-serif" }, e("th", { scope: "col", style: "padding: 16px 22px" }, "Technology"), e("th", { scope: "col", style: "padding: 16px 22px" }, "Efficiency"), e("th", { scope: "col", style: "padding: 16px 22px" }, "Heat performance"), e("th", { scope: "col", style: "padding: 16px 22px" }, "Best for"), e("th", { scope: "col", style: "padding: 16px 22px" }, "Cost"))), `
`, e("tbody", {}, `
`, (n(o, "tech") || []).map((i, a) => ((t) => [`
`, e("tr", { class: "row", style: "border-top: 1px solid #E1E7E4" }, `
`, e("th", { scope: "row", style: "padding: 18px 22px; text-align: left; font: 700 18px Barlow, sans-serif; transition: background-color .2s" }, l(n(t, "r.name"))), `
`, e("td", { style: "padding: 18px 22px; transition: background-color .2s" }, e("div", { style: "display: flex; align-items: center; gap: 12px" }, e("span", { style: "font-weight: 700; min-width: 86px" }, l(n(t, "r.eff"))), e("span", { style: "flex: 1; min-width: 80px; height: 8px; border-radius: 4px; background: #EEF2EF; overflow: hidden" }, e("span", { class: "bar", style: "display: block; height: 100%; width: " + l(n(t, "r.bar")) + "; background: #F5B301; border-radius: 4px" })))), `
`, e("td", { style: "padding: 18px 22px; color: #4B5960; transition: background-color .2s" }, l(n(t, "r.heat"))), `
`, e("td", { style: "padding: 18px 22px; color: #4B5960; transition: background-color .2s" }, l(n(t, "r.fit"))), `
`, e("td", { style: "padding: 18px 22px; font-weight: 700; transition: background-color .2s" }, l(n(t, "r.cost"))), `
`), `
`])(Object.assign({}, o, { r: i, $index: a }))), `
`), `
`), `
`), `
`), `
`), `

`, e("section", { "aria-labelledby": "inc-title", style: "max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 112px) 24px; display: flex; flex-direction: column; gap: 36px" }, `
`, e("div", { class: "rv", style: "text-align: center; display: flex; flex-direction: column; gap: 12px; align-items: center" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "Included as standard"), `
`, e("h2", { id: "inc-title", style: "font-size: clamp(32px, 4vw, 48px); line-height: 1.08" }, "Everything you need, nothing hidden"), `
`), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 22px" }, `
`, (n(o, "includes") || []).map((i, a) => ((t) => [`
`, e("div", { class: "tilt spot rv", onmousemove: n(t, "tilt"), onmouseleave: n(t, "untilt"), style: "position: relative; padding: 28px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E1E7E4; display: flex; flex-direction: column; gap: 14px" }, `
`, e("div", { class: "icb", style: "width: 54px; height: 54px; border-radius: 8px; background: #157347; display: flex; align-items: center; justify-content: center" }, e("svg", { "aria-hidden": "true", width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: "#FFFFFF", "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: n(t, "i.icon") }))), `
`, e("h3", { style: "font-size: 21px" }, l(n(t, "i.title"))), `
`, e("p", { style: "color: #4B5960; line-height: 1.6" }, l(n(t, "i.body"))), `
`), `
`])(Object.assign({}, o, { i, $index: a }))), `
`), `
`), `

`, e("section", { "aria-labelledby": "fin-title", style: "background: #F3F6F4" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 112px) 24px; display: flex; flex-direction: column; gap: 36px" }, `
`, e("div", { class: "rv", style: "display: flex; flex-direction: column; gap: 12px; max-width: 700px" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "Payment options"), `
`, e("h2", { id: "fin-title", style: "font-size: clamp(32px, 4vw, 48px); line-height: 1.08" }, "Buy it, finance it, or pay per unit"), `
`), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 22px" }, `
`, (n(o, "plans") || []).map((i, a) => ((t) => [`
`, e("div", { class: "tilt rv", onmousemove: n(t, "tilt"), onmouseleave: n(t, "untilt"), style: "position: relative; padding: 32px; border-radius: 8px; background: " + l(n(t, "pl.bg")) + "; color: " + l(n(t, "pl.fg")) + "; border: 1px solid " + l(n(t, "pl.border")) + "; display: flex; flex-direction: column; gap: 14px" }, `
`, n(t, "pl.popular") ? [e("span", { style: "position: absolute; top: -12px; right: 20px; padding: 5px 10px; border-radius: 4px; background: #F5B301; color: #16232A; font: 700 13px Barlow, sans-serif" }, "Most popular")] : null, `
`, e("span", { style: "font: 700 14px Barlow, sans-serif; text-transform: uppercase; letter-spacing: .06em; opacity: .85" }, l(n(t, "pl.kicker"))), `
`, e("h3", { style: "font-size: 28px; color: " + l(n(t, "pl.fg")) }, l(n(t, "pl.title"))), `
`, e("p", { style: "line-height: 1.6; flex: 1; opacity: .9" }, l(n(t, "pl.body"))), `
`, e("a", { class: "btn " + l(n(t, "pl.btn")), href: "quote.html" }, "Discuss This Option"), `
`), `
`])(Object.assign({}, o, { pl: i, $index: a }))), `
`), `
`), `
`), `

`, e("section", { "aria-labelledby": "cta-title", style: "position: relative; background: #157347; color: #FFFFFF; overflow: hidden" }, `
`, e("div", { class: "ctaGrid", "aria-hidden": "true", style: "position: absolute; inset: 0" }), `
`, e("div", { class: "rv", style: "position: relative; max-width: 1240px; margin: 0 auto; padding: clamp(56px, 7vw, 80px) 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px" }, `
`, e("h2", { id: "cta-title", style: "font-size: clamp(28px, 3.6vw, 42px); line-height: 1.1; color: #FFFFFF; max-width: 640px" }, "Not sure which service fits? Our engineer will tell you \u2014 free."), `
`, e("a", { class: "btn btn-y", href: "quote.html", onmousemove: n(o, "magnet"), onmouseleave: n(o, "unmagnet"), style: "min-height: 58px; padding: 0 30px; font-size: 17px" }, "Book a Free Survey"), `
`), `
`), `
`), `

`, e("footer", { style: "background: #0F2E22; color: #C9D8D0; font-size: 15px" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: 40px 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px" }, `
`, e("div", { style: "display: flex; align-items: center; gap: 10px; color: #FFFFFF; font: 700 20px Barlow, sans-serif" }, e("svg", { "aria-hidden": "true", width: "28", height: "28", viewBox: "0 0 32 32", fill: "none" }, e("circle", { cx: "16", cy: "16", r: "15", fill: "#F5B301" }), e("path", { d: "M7 22h18l-3-7H10z", fill: "#0F2E22" }), e("circle", { cx: "16", cy: "10", r: "3", fill: "#0F2E22" })), "Helio Solar Co."), `
`, e("nav", { "aria-label": "Footer", style: "display: flex; flex-wrap: wrap; gap: 22px" }, e("a", { href: "index.html", style: "color: #C9D8D0" }, "Home"), e("a", { href: "projects.html", style: "color: #C9D8D0" }, "Projects"), e("a", { href: "about.html", style: "color: #C9D8D0" }, "About Us"), e("a", { href: "quote.html", style: "color: #C9D8D0" }, "Contact")), `
`, e("span", {}, "\xA9 2026 Helio Solar Co."), `
`), `
`), `
`),
    `
`
  ];
}
class g extends c {
  render() {
    return e(x, null, u(this.renderVals()));
  }
}
class d extends g {
  constructor(i) {
    super(i), this.state = { menuOpen: !1, hide: !1, scrolled: !1 }, this.tilt = (a) => {
      const t = a.currentTarget, s = t.getBoundingClientRect(), r = (a.clientX - s.left) / s.width, p = (a.clientY - s.top) / s.height;
      t.style.setProperty("--ry", ((r - 0.5) * 9).toFixed(2) + "deg"), t.style.setProperty("--rx", ((0.5 - p) * 9).toFixed(2) + "deg"), t.style.setProperty("--mx", (r * 100).toFixed(1) + "%"), t.style.setProperty("--my", (p * 100).toFixed(1) + "%");
    }, this.untilt = (a) => {
      a.currentTarget.style.setProperty("--rx", "0deg"), a.currentTarget.style.setProperty("--ry", "0deg");
    }, this.magnet = (a) => {
      const t = a.currentTarget, s = t.getBoundingClientRect();
      t.style.setProperty("--tx", ((a.clientX - s.left - s.width / 2) * 0.2).toFixed(1) + "px"), t.style.setProperty("--ty", ((a.clientY - s.top - s.height / 2) * 0.3).toFixed(1) + "px");
    }, this.unmagnet = (a) => {
      a.currentTarget.style.setProperty("--tx", "0px"), a.currentTarget.style.setProperty("--ty", "0px");
    };
  }
  componentDidMount() {
    this.lastY = window.scrollY || 0, this.onScroll = () => {
      this.ticking || (this.ticking = !0, requestAnimationFrame(() => {
        const i = window.scrollY || 0, a = this.state;
        let t = a.hide;
        i < 120 ? t = !1 : i > this.lastY + 6 ? t = !0 : i < this.lastY - 6 && (t = !1);
        const s = i > 10;
        (t !== a.hide || s !== a.scrolled) && this.setState({ hide: t, scrolled: s, menuOpen: t ? !1 : a.menuOpen }), this.lastY = i, this.ticking = !1;
      }));
    }, window.addEventListener("scroll", this.onScroll, { passive: !0 });
  }
  componentWillUnmount() {
    window.removeEventListener("scroll", this.onScroll);
  }
  renderVals() {
    const i = this.state, a = [
      { tag: "Homes and villas", title: "Residential Rooftop Solar", body: "On-grid systems sized from your actual bills, mounted on RCC, metal or tiled roofs with corrosion-resistant structures. We file the subsidy and net-meter applications for you.", points: ["Shading analysis and panel layout", "Subsidy and net-meter filing", "Tier-1 panels and inverter", "Mobile app monitoring"], size: "2\u201310 kW", time: "1\u20133 days", cap: "Photo \u2014 home rooftop array", alt: "Photo placeholder: home with rooftop solar panels" },
      { tag: "Factories, offices, warehouses", title: "Commercial and Industrial Solar", body: "Shed, RCC and carport systems that offset daytime load and reduce demand charges \u2014 engineered for structural safety and minimal disruption to your operations.", points: ["Load study and tariff analysis", "Structural audit of sheds", "String or central inverter design", "Generation reports"], size: "50 kW \u2013 2 MW", time: "2\u20138 weeks", cap: "Photo \u2014 factory shed array", alt: "Photo placeholder: industrial roof with solar panels" },
      { tag: "Open land and farms", title: "Ground-Mounted and Agri Solar", body: "Fixed-tilt arrays on open land, plus solar water pumps for farms \u2014 ideal where roof space is limited or for captive power projects.", points: ["Land and soil assessment", "Fixed or seasonal tilt structures", "Fencing, earthing and lightning protection", "Solar irrigation pumps"], size: "100 kW+", time: "4\u201312 weeks", cap: "Photo \u2014 ground-mount rows", alt: "Photo placeholder: ground-mounted solar rows" },
      { tag: "Backup during power cuts", title: "Battery Storage and Hybrid Systems", body: "Hybrid inverters with lithium batteries keep essential loads running during outages and let you use more of your solar after sunset.", points: ["Essential-load backup design", "Lithium iron phosphate batteries", "Automatic grid switchover", "Add to an existing system"], size: "5\u201330 kWh", time: "1\u20132 days", cap: "Photo \u2014 inverter and battery", alt: "Photo placeholder: wall-mounted inverter and battery" },
      { tag: "Annual care plans", title: "Operations and Maintenance", body: "Dust and loose connections quietly reduce output. Our care plans combine scheduled cleaning, inspections and remote alerts \u2014 even for systems we did not install.", points: ["Scheduled panel cleaning", "Thermal inspections", "Inverter health monitoring", "Priority breakdown visits"], size: "Any system", time: "Same-week visits", cap: "Photo \u2014 cleaning crew", alt: "Photo placeholder: technician cleaning solar panels" }
    ];
    return {
      hdrClass: "hdr" + (i.hide ? " hide" : "") + (i.scrolled ? " shadow" : ""),
      menuOpen: i.menuOpen,
      burgerPath: i.menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16",
      toggleMenu: () => this.setState({ menuOpen: !i.menuOpen }),
      tilt: this.tilt,
      untilt: this.untilt,
      magnet: this.magnet,
      unmagnet: this.unmagnet,
      h1: ["Solar", "services", "for", "every", "roof"].map((t, s) => ({ w: t, d: (0.08 * s).toFixed(2) + "s" })),
      svcs: a.map((t, s) => Object.assign({ n: "0" + (s + 1), top: 100 + s * 24 + "px", z: s + 1 }, t)),
      tech: [
        { name: "Mono PERC", eff: "20\u201322%", bar: "68%", heat: "Good", fit: "Most homes on a budget", cost: "\u20B9" },
        { name: "TOPCon (N-type)", eff: "22\u201324%", bar: "80%", heat: "Very good, lower degradation", fit: "Hot climates, limited roof space", cost: "\u20B9\u20B9" },
        { name: "Bifacial", eff: "+5\u201320% rear gain", bar: "88%", heat: "Very good", fit: "Elevated structures, ground-mount", cost: "\u20B9\u20B9" },
        { name: "Heterojunction (HJT)", eff: "23\u201325%", bar: "94%", heat: "Excellent", fit: "Premium, space-constrained roofs", cost: "\u20B9\u20B9\u20B9" }
      ],
      includes: [
        { title: "Engineering design", body: "Shading study, string design and structural checks by a qualified engineer.", icon: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" },
        { title: "Paperwork handled", body: "Subsidy, DISCOM, net-meter and inspection applications filed and tracked.", icon: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5" },
        { title: "Certified installation", body: "Trained crews, safety equipment, proper earthing and lightning protection.", icon: "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" },
        { title: "Live monitoring", body: "See generation and savings on your phone; we are alerted if output drops.", icon: "M3 12h4l3-8 4 16 3-8h4" },
        { title: "Warranty support", body: "We manage warranty claims with panel and inverter manufacturers.", icon: "M20 6L9 17l-5-5" },
        { title: "First-year care", body: "Free cleaning and health-check visits during your first year.", icon: "M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" }
      ],
      plans: [
        { kicker: "Best long-term value", title: "Outright purchase", body: "Pay upfront, claim eligible subsidy and keep all your savings from day one.", bg: "#FFFFFF", fg: "#16232A", border: "#E1E7E4", btn: "btn-o", popular: !1 },
        { kicker: "Low upfront cost", title: "Solar loan or EMI", body: "Spread the cost through partner banks \u2014 monthly savings often cover most of the EMI.", bg: "#0F2E22", fg: "#FFFFFF", border: "#0F2E22", btn: "btn-y", popular: !0 },
        { kicker: "For businesses", title: "RESCO / PPA", body: "Zero capital cost: we own and operate the plant on your roof, you pay a fixed rate per unit.", bg: "#FFFFFF", fg: "#16232A", border: "#E1E7E4", btn: "btn-o", popular: !1 }
      ]
    };
  }
}
const y = {};
h(e(d, y), document.getElementById("app"));
export {
  d as Component,
  y as defaults,
  e as h
};
