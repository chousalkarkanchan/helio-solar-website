import { h as e, Component as u, Fragment as m, render as w } from "https://cdn.jsdelivr.net/npm/preact@10.24.3/dist/preact.module.js";
const t = (s, n) => (n = n.trim(), n === "true" ? !0 : n === "false" ? !1 : n === "null" ? null : /^-?\d/.test(n) ? Number(n) : /^['"]/.test(n) ? n.slice(1, -1) : n.split(".").reduce((o, i) => o?.[i], s)), l = (s) => s == null ? "" : String(s);
function v(s) {
  return [
    `

`,
    e("div", { class: t(s, "rootClass"), style: "font-family: 'Source Sans 3', Arial, sans-serif; font-size: 17px; color: #1E2A2F; background: #FFFFFF; min-height: 100vh; overflow-x: clip" }, `

`, t(s, "introOn") ? [`
`, e("div", { class: t(s, "introClass"), role: "status", "aria-label": "Loading Helio Solar Co.", style: "position: fixed; inset: 0; z-index: 200; display: flex; align-items: center; justify-content: center; overflow: hidden" }, `
`, e("div", { style: "position: absolute; inset: 0; background: #0F2E22" }), `
`, e("div", { class: "bloom", "aria-hidden": "true" }), `
`, e("button", { class: "skip", type: "button", onclick: t(s, "skipIntro"), style: "position: absolute; top: 20px; right: 20px; z-index: 3; min-height: 44px; padding: 0 18px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.3); background: transparent; color: #FFFFFF; font: 600 15px Barlow, sans-serif; cursor: pointer" }, "Skip intro"), `
`, e("div", { style: "position: relative; z-index: 2; width: min(720px, 86vw, 92vh); display: flex; flex-direction: column; align-items: center; gap: clamp(20px, 4vh, 36px)" }, `
`, e("div", { class: "sunwrap", "aria-hidden": "true", style: "width: 96px; height: 96px; position: relative" }, `
`, e("svg", { class: "rays", width: "96", height: "96", viewBox: "0 0 96 96", style: "position: absolute; inset: 0" }, e("g", { stroke: "#F5B301", "stroke-width": "3", "stroke-linecap": "round" }, e("line", { x1: "48", y1: "4", x2: "48", y2: "16" }), e("line", { x1: "48", y1: "80", x2: "48", y2: "92" }), e("line", { x1: "4", y1: "48", x2: "16", y2: "48" }), e("line", { x1: "80", y1: "48", x2: "92", y2: "48" }), e("line", { x1: "17", y1: "17", x2: "25", y2: "25" }), e("line", { x1: "71", y1: "71", x2: "79", y2: "79" }), e("line", { x1: "79", y1: "17", x2: "71", y2: "25" }), e("line", { x1: "25", y1: "71", x2: "17", y2: "79" }))), `
`, e("span", { style: "position: absolute; left: 26px; top: 26px; width: 44px; height: 44px; border-radius: 50%; background: #F5B301; box-shadow: 0 0 40px 10px rgba(245,179,1,0.45)" }), `
`), `
`, e("div", { style: "position: relative; width: 100%; aspect-ratio: 10 / 6" }, `
`, e("div", { class: "pframe", style: "position: absolute; inset: -12px; border-radius: 8px; border: 8px solid #AEB9C2; background: #0B1622; box-shadow: 0 40px 80px -30px rgba(0,0,0,0.7)" }), `
`, e("div", { style: "position: relative; width: 100%; height: 100%; display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); grid-template-rows: repeat(6, minmax(0, 1fr)); gap: 4px" }, `
`, (t(s, "cells") || []).map((n, o) => ((i) => [`
`, e("span", { class: "cw" }, e("span", { class: "cell", style: "--sx: " + l(t(i, "c.sx")) + "; --sy: " + l(t(i, "c.sy")) + "; --sr: " + l(t(i, "c.sr")) + "; --d: " + l(t(i, "c.d")) + "; --cd: " + l(t(i, "c.cd")) + "; --xd: " + l(t(i, "c.xd")) })), `
`])(Object.assign({}, s, { c: n, $index: o }))), `
`), `
`, e("div", { class: "imeta", style: "position: absolute; inset: 0; overflow: hidden; border-radius: 4px; pointer-events: none" }, e("span", { class: "psweep" })), `
`), `
`, e("div", { class: "imeta", style: "display: flex; flex-direction: column; align-items: center; gap: 14px; width: min(360px, 80vw); color: #FFFFFF" }, `
`, e("div", { style: "display: flex; align-items: center; gap: 10px; font-family: Barlow, sans-serif; font-weight: 700; font-size: 24px" }, e("svg", { "aria-hidden": "true", width: "30", height: "30", viewBox: "0 0 32 32", fill: "none" }, e("circle", { cx: "16", cy: "16", r: "15", fill: "#F5B301" }), e("path", { d: "M7 22h18l-3-7H10z", fill: "#0F2E22" }), e("path", { d: "M13 15l-1 7M19 15l1 7M8.5 18.5h15", stroke: "#F5B301", "stroke-width": "1.2" }), e("circle", { cx: "16", cy: "10", r: "3", fill: "#0F2E22" })), "Helio Solar Co."), `
`, e("div", { style: "width: 100%; height: 4px; border-radius: 999px; background: rgba(255,255,255,0.12); overflow: hidden" }, e("div", { style: "height: 100%; width: " + l(t(s, "introPct")) + "; background: #F5B301; border-radius: 999px" })), `
`, e("div", { style: "font: 600 13px Barlow, sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: #C9D8D0" }, l(t(s, "introMsg")) + " \xB7 " + l(t(s, "introPctNum")) + "%"), `
`), `
`), `
`), `
`] : null, `

`, e("div", { class: "prog", "aria-hidden": "true" }), `
`, e("a", { href: "#main", style: "position: absolute; left: -9999px" }, "Skip to content"), `

`, e("header", { class: t(s, "hdrClass") }, `
`, e("div", { class: "topbar", style: "background: #0F2E22; color: #DCE8E2; font-size: 14px" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: 8px 24px; display: flex; justify-content: space-between; gap: 20px; flex-wrap: wrap" }, `
`, e("div", { style: "display: flex; gap: 24px; flex-wrap: wrap" }, `
`, e("a", { href: "tel:+910000000000", style: "display: inline-flex; align-items: center; gap: 8px" }, e("svg", { "aria-hidden": "true", width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "#F5B301", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" })), "+91 00000 00000"), `
`, e("a", { href: "mailto:hello@yourdomain.com", style: "display: inline-flex; align-items: center; gap: 8px" }, e("svg", { "aria-hidden": "true", width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "#F5B301", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }), e("path", { d: "M3 7l9 6 9-6" })), "hello@yourdomain.com"), `
`, e("span", { style: "display: inline-flex; align-items: center; gap: 8px" }, e("svg", { "aria-hidden": "true", width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "#F5B301", "stroke-width": "2", "stroke-linecap": "round" }, e("circle", { cx: "12", cy: "12", r: "9" }), e("path", { d: "M12 7v5l3 2" })), "Mon\u2013Sat, 9am\u20137pm"), `
`), `
`, e("a", { href: "quote.html" }, "Book a free site survey \u2192"), `
`), `
`), `
`, e("div", { style: "background: #FFFFFF; border-bottom: 1px solid #E6EBE8" }, `
`, e("nav", { "aria-label": "Main", style: "max-width: 1240px; margin: 0 auto; padding: 0 24px; min-height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px" }, `
`, e("a", { href: "index.html", style: "display: flex; align-items: center; gap: 10px; text-decoration: none; color: #16232A; font: 700 23px Barlow, sans-serif" }, `
`, e("svg", { "aria-hidden": "true", width: "36", height: "36", viewBox: "0 0 32 32", fill: "none" }, e("circle", { cx: "16", cy: "16", r: "15", fill: "#F5B301" }), e("path", { d: "M7 22h18l-3-7H10z", fill: "#157347" }), e("path", { d: "M13 15l-1 7M19 15l1 7M8.5 18.5h15", stroke: "#F5B301", "stroke-width": "1.2" }), e("circle", { cx: "16", cy: "10", r: "3", fill: "#157347" })), `
Helio Solar Co.
`), `
`, e("div", { class: "navlinks", style: "display: flex; align-items: center; gap: 30px" }, `
`, e("a", { class: "nl", href: "index.html", "aria-current": "page" }, "Home"), `
`, e("a", { class: "nl", href: "services.html" }, "Services"), `
`, e("a", { class: "nl", href: "projects.html" }, "Projects"), `
`, e("a", { class: "nl", href: "about.html" }, "About Us"), `
`, e("a", { class: "nl", href: "quote.html" }, "Contact"), `
`), `
`, e("div", { style: "display: flex; align-items: center; gap: 10px" }, `
`, e("a", { class: "btn btn-p hdr-cta", href: "quote.html", onmousemove: t(s, "magnet"), onmouseleave: t(s, "unmagnet") }, "Get a Free Quote"), `
`, e("button", { class: "burger", type: "button", "aria-label": "Menu", "aria-expanded": t(s, "menuOpen"), onclick: t(s, "toggleMenu"), style: "width: 46px; height: 46px; align-items: center; justify-content: center; border-radius: 6px; border: 1px solid #DFE5E2; background: #FFFFFF; color: #16232A; cursor: pointer" }, `
`, e("svg", { "aria-hidden": "true", width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }, e("path", { d: t(s, "burgerPath") })), `
`), `
`), `
`), `
`, t(s, "menuOpen") ? [`
`, e("div", { class: "mm", style: "display: flex; flex-direction: column; padding: 4px 24px 20px; border-top: 1px solid #E6EBE8" }, `
`, e("a", { class: "nl", href: "index.html", "aria-current": "page", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF" }, "Home"), `
`, e("a", { class: "nl", href: "services.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .05s" }, "Services"), `
`, e("a", { class: "nl", href: "projects.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .1s" }, "Projects"), `
`, e("a", { class: "nl", href: "about.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .15s" }, "About Us"), `
`, e("a", { class: "nl", href: "quote.html", style: "padding: 14px 0; animation-delay: .2s" }, "Contact"), `
`, e("a", { class: "btn btn-p", href: "quote.html", style: "margin-top: 12px; animation-delay: .25s" }, "Get a Free Quote"), `
`), `
`] : null, `
`), `
`), `

`, e("main", { id: "main" }, `

`, e("section", { class: "hero", "aria-labelledby": "hero-title", style: "background: #F3F6F4; overflow: hidden" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: clamp(48px, 7vw, 96px) 24px clamp(56px, 7vw, 104px); display: flex; flex-wrap: wrap; align-items: center; gap: 56px" }, `
`, e("div", { style: "flex: 1 1 460px; min-width: 0; display: flex; flex-direction: column; gap: 24px" }, `
`, e("div", { class: "up", style: "--d: 0s; align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; padding: 7px 14px 7px 8px; border-radius: 999px; background: #FFFFFF; border: 1px solid #DFE5E2; font-size: 15px; font-weight: 600; color: #1E2A2F" }, `
`, e("span", { class: "pulse", style: "width: 22px; height: 22px; border-radius: 50%; background: #157347; display: inline-flex; align-items: center; justify-content: center" }, e("svg", { "aria-hidden": "true", width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "#FFFFFF", "stroke-width": "3.5", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M20 6L9 17l-5-5" }))), `
Free site survey \xB7 Subsidy and net-metering support
`), `
`, e("h1", { id: "hero-title", style: "font-size: clamp(42px, 5.8vw, 76px); line-height: 1.02; font-weight: 700" }, `
`, (t(s, "h1a") || []).map((n, o) => ((i) => [e("span", { class: "wr" }, e("span", { class: "wi", style: "--d: " + l(t(i, "w.d")) }, l(t(i, "w.w")))), " "])(Object.assign({}, s, { w: n, $index: o }))), e("br", {}), `
`, e("span", { class: "wr", style: "position: relative; overflow: visible; perspective: 600px" }, e("span", { class: "wi", style: "--d: .5s" }, e("span", { class: "rot", key: t(s, "word"), style: "color: #157347" }, l(t(s, "word")))), e("span", { class: "uline", "aria-hidden": "true" })), `
`), `
`, e("p", { class: "up", style: "--d: .55s; font-size: clamp(18px, 1.5vw, 20px); line-height: 1.6; color: #4B5960; max-width: 560px" }, "We design, install and maintain rooftop solar for homes, housing societies and factories \u2014 and take care of the subsidy and net-metering paperwork for you."), `
`, e("div", { class: "up", style: "--d: .7s; display: flex; flex-wrap: wrap; gap: 12px" }, `
`, e("a", { class: "btn btn-p", href: "quote.html", onmousemove: t(s, "magnet"), onmouseleave: t(s, "unmagnet"), style: "min-height: 56px; padding: 0 30px; font-size: 17px" }, "Get a Free Quote ", e("svg", { class: "arr", "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M5 12h14M13 6l6 6-6 6" }))), `
`, e("a", { class: "btn btn-o", href: "#calculator", style: "min-height: 56px; padding: 0 28px; font-size: 17px" }, "Calculate My Savings"), `
`), `
`, e("ul", { class: "up", style: "--d: .85s; list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px 26px; font-size: 16px; color: #1E2A2F" }, `
`, e("li", { style: "display: flex; align-items: center; gap: 8px" }, e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#157347", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M20 6L9 17l-5-5" })), "25-year panel warranty"), `
`, e("li", { style: "display: flex; align-items: center; gap: 8px" }, e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#157347", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M20 6L9 17l-5-5" })), "Installed in 1\u20133 days"), `
`, e("li", { style: "display: flex; align-items: center; gap: 8px" }, e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#157347", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M20 6L9 17l-5-5" })), "Easy EMI options"), `
`), `
`), `

`, e("div", { class: "up", style: "--d: .3s; flex: 1 1 460px; min-width: 0" }, `
`, e("div", { class: "scene", onmousemove: t(s, "tiltScene"), onmouseleave: t(s, "untilt"), style: "position: relative" }, `
`, e("svg", { role: "img", "aria-label": "Illustration: sun moving across the sky over a house with rooftop solar panels sending power to the home and the grid", viewBox: "0 0 640 520", style: "display: block; width: 100%; height: auto; border-radius: 10px; background: #DDEFF8; box-shadow: 0 30px 60px -30px rgba(15,46,34,0.45)" }, `
`, e("defs", {}, e("clipPath", { id: "pnl" }, e("rect", { x: "186", y: "222", width: "198", height: "76" })), e("clipPath", { id: "sky" }, e("rect", { x: "0", y: "0", width: "640", height: "520", rx: "10" }))), `
`, e("g", { "clip-path": "url(#sky)" }, `
`, e("g", { class: "orbit" }, e("g", { transform: "translate(320 150)" }, e("circle", { r: "64", fill: "#FFE7A0", opacity: "0.45" }), e("g", { class: "rays" }, e("g", { stroke: "#F5B301", "stroke-width": "4", "stroke-linecap": "round" }, e("line", { x1: "0", y1: "-50", x2: "0", y2: "-40" }), e("line", { x1: "0", y1: "40", x2: "0", y2: "50" }), e("line", { x1: "-50", y1: "0", x2: "-40", y2: "0" }), e("line", { x1: "40", y1: "0", x2: "50", y2: "0" }), e("line", { x1: "-35", y1: "-35", x2: "-28", y2: "-28" }), e("line", { x1: "28", y1: "28", x2: "35", y2: "35" }), e("line", { x1: "35", y1: "-35", x2: "28", y2: "-28" }), e("line", { x1: "-28", y1: "28", x2: "-35", y2: "35" }))), e("circle", { r: "28", fill: "#F5B301" }))), `
`, e("g", { class: "drift", opacity: "0.95" }, e("ellipse", { cx: "60", cy: "90", rx: "46", ry: "16", fill: "#FFFFFF" }), e("ellipse", { cx: "88", cy: "80", rx: "30", ry: "18", fill: "#FFFFFF" })), `
`, e("g", { class: "drift2", opacity: "0.85" }, e("ellipse", { cx: "40", cy: "150", rx: "36", ry: "12", fill: "#FFFFFF" }), e("ellipse", { cx: "62", cy: "142", rx: "22", ry: "14", fill: "#FFFFFF" })), `
`, e("path", { d: "M0 360 Q 120 300 250 340 T 520 320 T 640 330 V520 H0 Z", fill: "#BFDCC8" }), `
`, e("path", { d: "M0 400 Q 160 360 330 392 T 640 380 V520 H0 Z", fill: "#A6CF8F" }), `
`, e("rect", { x: "0", y: "430", width: "640", height: "90", fill: "#93C17A" }), `
`, e("path", { d: "M300 520 L 330 430 H 352 L 372 520 Z", fill: "#D9CDB4" }), `
`, e("g", { class: "sway" }, e("rect", { x: "82", y: "330", width: "12", height: "100", fill: "#7A5A3A" }), e("circle", { cx: "88", cy: "318", r: "40", fill: "#5E9E4E" }), e("circle", { cx: "62", cy: "340", r: "26", fill: "#6FAE5C" }), e("circle", { cx: "114", cy: "342", r: "26", fill: "#6FAE5C" })), `
`, e("rect", { x: "150", y: "300", width: "270", height: "132", fill: "#F7F3EA", stroke: "#D8CFBD", "stroke-width": "2" }), `
`, e("polygon", { points: "132,306 174,212 396,212 438,306", fill: "#6B4A3C" }), `
`, e("g", { fill: "#1F4E79", stroke: "#5A86B0", "stroke-width": "1.2" }, `
`, e("rect", { x: "188", y: "224", width: "36", height: "34" }), e("rect", { x: "228", y: "224", width: "36", height: "34" }), e("rect", { x: "268", y: "224", width: "36", height: "34" }), e("rect", { x: "308", y: "224", width: "36", height: "34" }), e("rect", { x: "348", y: "224", width: "36", height: "34" }), `
`, e("rect", { x: "188", y: "262", width: "36", height: "34" }), e("rect", { x: "228", y: "262", width: "36", height: "34" }), e("rect", { x: "268", y: "262", width: "36", height: "34" }), e("rect", { x: "308", y: "262", width: "36", height: "34" }), e("rect", { x: "348", y: "262", width: "36", height: "34" }), `
`), `
`, e("g", { stroke: "#3C6E9E", "stroke-width": "0.8" }, e("line", { x1: "188", y1: "241", x2: "384", y2: "241" }), e("line", { x1: "188", y1: "279", x2: "384", y2: "279" }), e("line", { x1: "206", y1: "224", x2: "206", y2: "296" }), e("line", { x1: "246", y1: "224", x2: "246", y2: "296" }), e("line", { x1: "286", y1: "224", x2: "286", y2: "296" }), e("line", { x1: "326", y1: "224", x2: "326", y2: "296" }), e("line", { x1: "366", y1: "224", x2: "366", y2: "296" })), `
`, e("g", { "clip-path": "url(#pnl)" }, e("rect", { class: "shine", x: "160", y: "200", width: "44", height: "120", fill: "#FFFFFF", opacity: "0.4" })), `
`, e("rect", { x: "186", y: "340", width: "60", height: "50", fill: "#FFE9A8", class: "glowWin", stroke: "#C9BEA6", "stroke-width": "3" }), `
`, e("line", { x1: "216", y1: "340", x2: "216", y2: "390", stroke: "#C9BEA6", "stroke-width": "3" }), `
`, e("rect", { x: "268", y: "350", width: "46", height: "82", fill: "#7A5A3A" }), e("circle", { cx: "305", cy: "392", r: "3", fill: "#F5B301" }), `
`, e("rect", { x: "336", y: "340", width: "52", height: "42", fill: "#FFE9A8", class: "glowWin", stroke: "#C9BEA6", "stroke-width": "3", style: "animation-delay: -1.4s" }), `
`, e("rect", { x: "396", y: "350", width: "20", height: "30", rx: "2", fill: "#E3E7EA", stroke: "#9AA6AD" }), e("circle", { class: "blink", cx: "406", cy: "358", r: "2.5", fill: "#22C55E" }), `
`, e("line", { x1: "560", y1: "432", x2: "560", y2: "250", stroke: "#7A6450", "stroke-width": "7" }), e("line", { x1: "536", y1: "262", x2: "584", y2: "262", stroke: "#7A6450", "stroke-width": "5" }), `
`, e("path", { d: "M438 306 Q 500 330 548 264", fill: "none", stroke: "#4B5960", "stroke-width": "2" }), `
`, e("path", { class: "flow", d: "M286 260 C 340 268 406 300 406 350", fill: "none", stroke: "#F5B301", "stroke-width": "3.5", "stroke-linecap": "round" }), `
`, e("path", { class: "flow", d: "M398 368 C 360 400 300 404 250 380", fill: "none", stroke: "#F5B301", "stroke-width": "3.5", "stroke-linecap": "round" }), `
`, e("path", { class: "flow", d: "M438 306 Q 500 330 548 264", fill: "none", stroke: "#22C55E", "stroke-width": "3", "stroke-linecap": "round" }), `
`, e("circle", { r: "5", fill: "#FFD34D" }, e("animateMotion", { dur: "1.8s", repeatCount: "indefinite", path: "M286 260 C 340 268 406 300 406 350" })), `
`, e("circle", { r: "5", fill: "#FFD34D" }, e("animateMotion", { dur: "1.8s", begin: "0.9s", repeatCount: "indefinite", path: "M286 260 C 340 268 406 300 406 350" })), `
`, e("circle", { r: "4", fill: "#FFD34D" }, e("animateMotion", { dur: "1.6s", begin: "0.4s", repeatCount: "indefinite", path: "M398 368 C 360 400 300 404 250 380" })), `
`, e("circle", { r: "4", fill: "#4ADE80" }, e("animateMotion", { dur: "2s", begin: "0.2s", repeatCount: "indefinite", path: "M438 306 Q 500 330 548 264" })), `
`, e("circle", { r: "4", fill: "#4ADE80" }, e("animateMotion", { dur: "2s", begin: "1.2s", repeatCount: "indefinite", path: "M438 306 Q 500 330 548 264" })), `
`), `
`), `
`, e("div", { class: "depth", style: "position: absolute; left: 3%; top: 5%" }, e("div", { class: "floatY", style: "width: 210px; padding: 14px 16px; border-radius: 8px; background: #FFFFFF; box-shadow: 0 18px 40px -16px rgba(15,46,34,0.4)" }, `
`, e("div", { style: "font-size: 14px; color: #4B5960; font-weight: 600" }, "Generating now"), `
`, e("div", { style: "display: flex; align-items: flex-end; justify-content: space-between; gap: 10px" }, e("span", { style: "font: 700 30px Barlow, sans-serif; color: #16232A" }, l(t(s, "liveKw")) + " ", e("span", { style: "font-size: 16px; color: #4B5960" }, "kW")), `
`, e("span", { "aria-hidden": "true", style: "display: flex; align-items: flex-end; gap: 3px; height: 30px" }, e("span", { class: "eq", style: "width: 5px; height: 100%; background: #F5B301; border-radius: 2px" }), e("span", { class: "eq", style: "width: 5px; height: 100%; background: #F5B301; border-radius: 2px; animation-delay: -.5s" }), e("span", { class: "eq", style: "width: 5px; height: 100%; background: #F5B301; border-radius: 2px; animation-delay: -1s" }), e("span", { class: "eq", style: "width: 5px; height: 100%; background: #F5B301; border-radius: 2px; animation-delay: -.3s" }))), `
`)), `
`, e("div", { class: "depth", style: "position: absolute; right: 3%; bottom: 6%" }, e("div", { class: "floatY2", style: "padding: 12px 16px; border-radius: 8px; background: #0F2E22; color: #FFFFFF; box-shadow: 0 18px 40px -16px rgba(0,0,0,0.5); display: flex; align-items: center; gap: 12px" }, `
`, e("span", { class: "pulse", style: "width: 12px; height: 12px; border-radius: 50%; background: #22C55E" }), `
`, e("div", {}, e("div", { style: "font-size: 13px; color: #C9D8D0" }, "Exporting to grid"), e("div", { style: "font: 700 20px Barlow, sans-serif" }, l(t(s, "exportKw")) + " kW")), `
`)), `
`, e("div", { class: "depth", style: "position: absolute; left: 4%; bottom: 8%" }, e("div", { class: "floatY2", style: "padding: 12px 16px; border-radius: 8px; background: #FFFFFF; box-shadow: 0 18px 40px -16px rgba(15,46,34,0.4); animation-delay: -4s" }, `
`, e("div", { style: "font-size: 13px; color: #4B5960; font-weight: 600" }, "Saved this month"), e("div", { style: "font: 700 22px Barlow, sans-serif; color: #157347" }, "\u20B9" + l(t(s, "savedFmt"))), `
`)), `
`, e("p", { style: "margin-top: 10px; font-size: 13px; color: #5C6A71; text-align: right" }, "Live figures are illustrative"), `
`), `
`), `
`), `
`), `

`, e("section", { "aria-label": "Why customers trust us", class: "marqwrap", style: "background: #157347; color: #FFFFFF; overflow: hidden; padding: 18px 0" }, `
`, e("div", { class: "marq", style: "display: flex; gap: 48px; width: max-content; font: 600 18px Barlow, sans-serif; white-space: nowrap" }, `
`, (t(s, "trust") || []).map((n, o) => ((i) => [`
`, e("span", { style: "display: inline-flex; align-items: center; gap: 12px" }, e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "#F5B301" }, e("path", { d: "M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1z" })), l(t(i, "t"))), `
`])(Object.assign({}, s, { t: n, $index: o }))), `
`), `
`), `

`, e("section", { "aria-labelledby": "svc-title", style: "max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 120px) 24px; display: flex; flex-direction: column; gap: 44px" }, `
`, e("div", { style: "display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px" }, `
`, e("div", { class: "rvL", style: "max-width: 660px; display: flex; flex-direction: column; gap: 12px" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "Our services"), `
`, e("h2", { id: "svc-title", style: "font-size: clamp(32px, 4vw, 50px); line-height: 1.08" }, "Complete solar solutions, from survey to switch-on"), `
`), `
`, e("a", { class: "rvR", href: "services.html", style: "display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font: 700 17px Barlow, sans-serif; text-decoration: none" }, "View all services ", e("svg", { class: "arr", "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M5 12h14M13 6l6 6-6 6" }))), `
`), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px" }, `
`, (t(s, "services") || []).map((n, o) => ((i) => [`
`, e("a", { class: "tilt spot rv", href: "services.html", onmousemove: t(i, "tilt"), onmouseleave: t(i, "untilt"), style: "position: relative; display: flex; flex-direction: column; border-radius: 8px; background: #FFFFFF; border: 1px solid #E1E7E4; text-decoration: none; color: #1E2A2F" }, `
`, e("div", { class: "rvClipUp", style: "overflow: hidden; border-radius: 8px 8px 0 0" }, e("div", { class: "ph zoom", role: "img", "aria-label": t(i, "sv.alt"), style: "height: 200px" }, e("svg", { "aria-hidden": "true", width: "40", height: "40", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }, e("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }), e("circle", { cx: "9", cy: "10", r: "2" }), e("path", { d: "M21 16l-5-5-9 9" })), e("span", { class: "ph-c" }, l(t(i, "sv.cap"))))), `
`, e("div", { class: "icb", style: "position: absolute; right: 20px; top: 172px; width: 56px; height: 56px; border-radius: 8px; background: #157347; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 20px -8px rgba(21,115,71,0.6)" }, e("svg", { "aria-hidden": "true", width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "#FFFFFF", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: t(i, "sv.icon") }))), `
`, e("div", { style: "padding: 30px 22px 24px; display: flex; flex-direction: column; gap: 10px; flex: 1" }, `
`, e("h3", { style: "font-size: 23px" }, l(t(i, "sv.title"))), `
`, e("p", { style: "color: #4B5960; line-height: 1.6; flex: 1" }, l(t(i, "sv.body"))), `
`, e("span", { style: "display: inline-flex; align-items: center; gap: 8px; font: 700 16px Barlow, sans-serif; color: #157347; margin-top: 6px" }, "Learn more ", e("svg", { class: "arr", "aria-hidden": "true", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M5 12h14M13 6l6 6-6 6" }))), `
`), `
`), `
`])(Object.assign({}, s, { sv: n, $index: o }))), `
`), `
`), `

`, e("section", { "aria-label": "Company figures", ref: t(s, "statsRef"), style: "background: #0F2E22; color: #FFFFFF; position: relative; overflow: hidden" }, `
`, e("div", { class: "ctaGrid", "aria-hidden": "true", style: "position: absolute; inset: 0" }), `
`, e("div", { style: "position: relative; max-width: 1240px; margin: 0 auto; padding: 56px 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 32px" }, `
`, (t(s, "stats") || []).map((n, o) => ((i) => [`
`, e("div", { class: "rvScale", style: "display: flex; gap: 16px; align-items: center" }, `
`, e("div", { style: "width: 58px; height: 58px; flex-shrink: 0; border-radius: 50%; border: 2px solid #F5B301; display: flex; align-items: center; justify-content: center" }, e("svg", { "aria-hidden": "true", width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: "#F5B301", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: t(i, "s.icon") }))), `
`, e("div", {}, e("div", { style: "font: 700 clamp(34px, 3.6vw, 46px)/1 Barlow, sans-serif" }, l(t(i, "s.shown"))), e("div", { style: "font-size: 16px; color: #C9D8D0; margin-top: 4px" }, l(t(i, "s.label")))), `
`), `
`])(Object.assign({}, s, { s: n, $index: o }))), `
`), `
`), `

`, e("section", { id: "calculator", "aria-labelledby": "calc-title", style: "background: #F3F6F4" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 120px) 24px; display: flex; flex-direction: column; gap: 40px" }, `
`, e("div", { class: "rv", style: "text-align: center; display: flex; flex-direction: column; gap: 12px; align-items: center" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "Solar savings calculator"), `
`, e("h2", { id: "calc-title", style: "font-size: clamp(32px, 4vw, 50px); line-height: 1.08; max-width: 720px" }, "How much could you save with solar?"), `
`, e("p", { style: "color: #4B5960; max-width: 560px; line-height: 1.6" }, "Move the slider to your average monthly electricity bill. Estimates update instantly."), `
`), `
`, e("div", { class: "rvScale", style: "display: flex; flex-wrap: wrap; border-radius: 10px; overflow: hidden; background: #FFFFFF; box-shadow: 0 30px 60px -40px rgba(15,46,34,0.5)" }, `
`, e("div", { style: "flex: 1 1 440px; min-width: 0; padding: clamp(24px, 3.4vw, 44px); display: flex; flex-direction: column; gap: 28px" }, `
`, e("fieldset", { style: "border: 0; margin: 0; padding: 0" }, `
`, e("legend", { style: "font: 700 17px Barlow, sans-serif; margin-bottom: 12px" }, "Property type"), `
`, e("div", { style: "display: inline-flex; padding: 4px; border-radius: 8px; background: #F3F6F4; gap: 4px; flex-wrap: wrap" }, `
`, (t(s, "segments") || []).map((n, o) => ((i) => [`
`, e("button", { type: "button", "aria-pressed": t(i, "g.on"), onclick: t(i, "g.pick"), style: "min-height: 46px; padding: 0 20px; border-radius: 6px; border: 0; background: " + l(t(i, "g.bg")) + "; color: " + l(t(i, "g.fg")) + "; font: 600 16px Barlow, sans-serif; cursor: pointer; box-shadow: " + l(t(i, "g.shadow")) + "; transition: all .25s" }, l(t(i, "g.label"))), `
`])(Object.assign({}, s, { g: n, $index: o }))), `
`), `
`), `
`, e("div", { style: "display: flex; flex-direction: column; gap: 14px" }, `
`, e("div", { style: "display: flex; justify-content: space-between; align-items: baseline; gap: 12px" }, e("label", { for: "bill", style: "font: 700 17px Barlow, sans-serif" }, "Monthly electricity bill"), e("output", { for: "bill", style: "font: 700 32px Barlow, sans-serif; color: #157347" }, "\u20B9" + l(t(s, "billFmt")))), `
`, e("input", { id: "bill", type: "range", min: "1000", max: "50000", step: "500", value: t(s, "bill"), oninput: t(s, "onBill"), style: "background: linear-gradient(90deg, #157347 " + l(t(s, "billPct")) + ", #DFE5E2 " + l(t(s, "billPct")) + ")" }), `
`, e("div", { style: "display: flex; justify-content: space-between; font-size: 14px; color: #5C6A71" }, e("span", {}, "\u20B91,000"), e("span", {}, "\u20B950,000+")), `
`), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px" }, `
`, (t(s, "calcTiles") || []).map((n, o) => ((i) => [`
`, e("div", { style: "padding: 16px 18px; border-radius: 8px; border: 1px solid #E1E7E4" }, e("div", { style: "font-size: 14px; color: #5C6A71" }, l(t(i, "ct.k"))), e("div", { style: "font: 700 26px Barlow, sans-serif; margin-top: 2px" }, l(t(i, "ct.v")))), `
`])(Object.assign({}, s, { ct: n, $index: o }))), `
`), `
`), `
`, e("div", { style: "flex: 1 1 400px; min-width: 0; padding: clamp(24px, 3.4vw, 44px); background: #0F2E22; color: #FFFFFF; display: flex; flex-direction: column; gap: 26px; justify-content: center" }, `
`, e("div", { style: "display: flex; align-items: center; gap: 24px; flex-wrap: wrap" }, `
`, e("div", { style: "position: relative; width: 150px; height: 150px; flex-shrink: 0" }, `
`, e("svg", { "aria-hidden": "true", width: "150", height: "150", viewBox: "0 0 150 150", style: "transform: rotate(-90deg)" }, e("circle", { cx: "75", cy: "75", r: "62", fill: "none", stroke: "rgba(255,255,255,0.12)", "stroke-width": "12" }), e("circle", { class: "ringv", cx: "75", cy: "75", r: "62", fill: "none", stroke: "#F5B301", "stroke-width": "12", "stroke-linecap": "round", "stroke-dasharray": "389.6", "stroke-dashoffset": t(s, "ringOff") })), `
`, e("div", { style: "position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center" }, e("span", { style: "font: 700 34px Barlow, sans-serif" }, l(t(s, "coverPct")) + "%"), e("span", { style: "font-size: 13px; color: #C9D8D0" }, "of bill covered")), `
`), `
`, e("div", { style: "display: flex; flex-direction: column; gap: 4px" }, e("span", { style: "color: #C9D8D0" }, "Estimated monthly saving"), e("span", { style: "font: 700 clamp(44px, 5vw, 62px)/1 Barlow, sans-serif; color: #F5B301" }, "\u20B9" + l(t(s, "saveFmt")))), `
`), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.14)" }, `
`, e("div", {}, e("div", { style: "font-size: 14px; color: #C9D8D0" }, "Payback"), e("div", { style: "font: 700 24px Barlow, sans-serif" }, l(t(s, "payback")) + " yrs")), `
`, e("div", {}, e("div", { style: "font-size: 14px; color: #C9D8D0" }, "25-yr savings"), e("div", { style: "font: 700 24px Barlow, sans-serif" }, "\u20B9" + l(t(s, "lifeFmt")))), `
`, e("div", {}, e("div", { style: "font-size: 14px; color: #C9D8D0" }, "CO\u2082 avoided"), e("div", { style: "font: 700 24px Barlow, sans-serif" }, l(t(s, "co2")) + " t/yr")), `
`), `
`, e("a", { class: "btn btn-y", href: "quote.html", onmousemove: t(s, "magnet"), onmouseleave: t(s, "unmagnet"), style: "min-height: 56px" }, "Get My Exact Quote ", e("svg", { class: "arr", "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M5 12h14M13 6l6 6-6 6" }))), `
`, e("p", { style: "font-size: 13px; line-height: 1.5; color: #C9D8D0" }, "Estimate assumes ~120 units per kW per month, \u20B9" + l(t(s, "tariff")) + "/unit tariff and \u20B9" + l(t(s, "rateFmt")) + "/kW before subsidy."), `
`), `
`), `
`), `
`), `

`, e("section", { "aria-labelledby": "how-title", style: "max-width: 1100px; margin: 0 auto; padding: clamp(72px, 9vw, 120px) 24px; display: flex; flex-direction: column; gap: 56px" }, `
`, e("div", { class: "rv", style: "text-align: center; display: flex; flex-direction: column; gap: 12px; align-items: center" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "How it works"), `
`, e("h2", { id: "how-title", style: "font-size: clamp(32px, 4vw, 50px); line-height: 1.08" }, "Going solar in four simple steps"), `
`), `
`, e("div", { class: "tl-wrap", style: "position: relative; display: flex; flex-direction: column; gap: 40px" }, `
`, e("div", { class: "tl-line", "aria-hidden": "true", style: "position: absolute; top: 0; bottom: 0; left: 50%; width: 3px; margin-left: -1.5px; background: #E1E7E4" }, e("div", { class: "tl-line-fill", style: "height: 100%; background: #157347; transform-origin: top" })), `
`, (t(s, "steps") || []).map((n, o) => ((i) => [`
`, e("div", { class: "tl-row" }, `
`, e("div", { class: "tl-dot rvScale", style: "position: relative; z-index: 1; width: 56px; height: 56px; border-radius: 50%; background: #FFFFFF; border: 3px solid #157347; display: flex; align-items: center; justify-content: center; font: 700 20px Barlow, sans-serif; color: #157347" }, l(t(i, "st.n"))), `
`, e("div", { class: t(i, "st.cls"), style: "grid-row: 1; padding: 24px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E1E7E4; box-shadow: 0 16px 30px -24px rgba(15,46,34,0.4); display: flex; flex-direction: column; gap: 8px" }, `
`, e("span", { style: "font: 700 14px Barlow, sans-serif; color: #157347; text-transform: uppercase; letter-spacing: 0.06em" }, l(t(i, "st.time"))), `
`, e("h3", { style: "font-size: 24px" }, l(t(i, "st.title"))), `
`, e("p", { style: "color: #4B5960; line-height: 1.6" }, l(t(i, "st.body"))), `
`), `
`), `
`])(Object.assign({}, s, { st: n, $index: o }))), `
`), `
`), `

`, e("section", { class: "pj", "aria-labelledby": "proj-title", style: "background: #F3F6F4" }, `
`, e("div", { class: "pj-sticky", style: "padding: clamp(64px, 8vw, 96px) 0; gap: 36px" }, `
`, e("div", { style: "max-width: 1240px; width: 100%; margin: 0 auto; padding: 0 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px" }, `
`, e("div", { style: "max-width: 640px; display: flex; flex-direction: column; gap: 12px" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "Recent projects"), `
`, e("h2", { id: "proj-title", style: "font-size: clamp(32px, 4vw, 50px); line-height: 1.08" }, "Solar installations we have completed"), `
`), `
`, e("a", { class: "btn btn-o", href: "projects.html" }, "View All Projects"), `
`), `
`, e("div", { class: "pj-scroll" }, e("div", { class: "pj-track" }, `
`, (t(s, "projects") || []).map((n, o) => ((i) => [`
`, e("a", { class: "tilt", href: "projects.html", onmousemove: t(i, "tilt"), onmouseleave: t(i, "untilt"), style: "display: block; width: min(420px, 82vw); flex-shrink: 0; border-radius: 8px; overflow: hidden; background: #FFFFFF; text-decoration: none; color: #1E2A2F" }, `
`, e("div", { style: "overflow: hidden" }, e("div", { class: "ph zoom", role: "img", "aria-label": t(i, "p.alt"), style: "height: 280px" }, e("svg", { "aria-hidden": "true", width: "40", height: "40", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }, e("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }), e("circle", { cx: "9", cy: "10", r: "2" }), e("path", { d: "M21 16l-5-5-9 9" })), e("span", { class: "ph-c" }, l(t(i, "p.cap"))), e("span", { style: "position: absolute; top: 14px; left: 14px; padding: 6px 10px; border-radius: 4px; background: #F5B301; color: #16232A; font: 700 14px Barlow, sans-serif" }, l(t(i, "p.kw"))))), `
`, e("div", { style: "padding: 18px 20px 22px; display: flex; justify-content: space-between; align-items: center; gap: 12px" }, `
`, e("div", {}, e("div", { style: "font: 700 21px Barlow, sans-serif" }, l(t(i, "p.title"))), e("div", { style: "color: #5C6A71; font-size: 15px" }, l(t(i, "p.type")))), `
`, e("span", { style: "width: 42px; height: 42px; flex-shrink: 0; border-radius: 50%; background: #F3F6F4; display: flex; align-items: center; justify-content: center" }, e("svg", { class: "arr", "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#157347", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M5 12h14M13 6l6 6-6 6" }))), `
`), `
`), `
`])(Object.assign({}, s, { p: n, $index: o }))), `
`)), `
`, e("div", { style: "max-width: 1240px; width: 100%; margin: 0 auto; padding: 0 24px" }, e("div", { style: "height: 3px; background: #DFE5E2; border-radius: 3px; overflow: hidden" }, e("div", { class: "pj-bar", style: "height: 100%; background: #157347; transform-origin: left" }))), `
`), `
`), `

`, e("section", { "aria-labelledby": "why-title", style: "max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 120px) 24px; display: flex; flex-wrap: wrap; gap: 56px; align-items: center" }, `
`, e("div", { class: "rvL", style: "flex: 1 1 440px; min-width: 0; position: relative" }, `
`, e("div", { style: "border-radius: 10px; overflow: hidden; height: clamp(380px, 44vw, 560px)" }, e("div", { class: "ph parallax", role: "img", "aria-label": "Photo placeholder: installation crew mounting solar panels on a roof", style: "height: 100%" }, e("svg", { "aria-hidden": "true", width: "48", height: "48", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }, e("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }), e("circle", { cx: "9", cy: "10", r: "2" }), e("path", { d: "M21 16l-5-5-9 9" })), e("span", { class: "ph-c" }, "Photo \u2014 crew installing panels"))), `
`, e("div", { class: "floatY", style: "position: absolute; right: -14px; bottom: 32px; padding: 20px 24px; border-radius: 8px; background: #F5B301; color: #16232A; box-shadow: 0 20px 40px -20px rgba(0,0,0,0.4)" }, e("div", { style: "font: 700 44px/1 Barlow, sans-serif" }, "12+"), e("div", { style: "font: 600 16px Barlow, sans-serif" }, "Years of experience")), `
`), `
`, e("div", { style: "flex: 1 1 440px; min-width: 0; display: flex; flex-direction: column; gap: 22px" }, `
`, e("div", { class: "rvR", style: "display: flex; flex-direction: column; gap: 12px" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "Why choose us"), `
`, e("h2", { id: "why-title", style: "font-size: clamp(32px, 4vw, 50px); line-height: 1.08" }, "A local team you can call \u2014 today and in 20 years"), `
`, e("p", { style: "color: #4B5960; line-height: 1.7" }, "Our own engineers survey, design and install every system. No subcontracted crews, no hidden charges, and one number to call for service."), `
`), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px" }, `
`, (t(s, "whys") || []).map((n, o) => ((i) => [`
`, e("div", { class: "rvR", style: "display: flex; gap: 14px; align-items: flex-start" }, `
`, e("div", { style: "width: 46px; height: 46px; flex-shrink: 0; border-radius: 8px; background: #E7F2EC; display: flex; align-items: center; justify-content: center" }, e("svg", { "aria-hidden": "true", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "#157347", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: t(i, "wy.icon") }))), `
`, e("div", {}, e("h3", { style: "font-size: 19px" }, l(t(i, "wy.title"))), e("p", { style: "color: #4B5960; line-height: 1.55; font-size: 16px; margin-top: 4px" }, l(t(i, "wy.body")))), `
`), `
`])(Object.assign({}, s, { wy: n, $index: o }))), `
`), `
`, e("a", { class: "btn btn-p rvR", href: "about.html", style: "align-self: flex-start" }, "More About Us"), `
`), `
`), `

`, e("section", { "aria-labelledby": "rev-title", style: "background: #F3F6F4" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: clamp(72px, 9vw, 120px) 24px; display: flex; flex-direction: column; gap: 40px" }, `
`, e("div", { class: "rv", style: "text-align: center; display: flex; flex-direction: column; gap: 12px; align-items: center" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "Customer reviews"), `
`, e("h2", { id: "rev-title", style: "font-size: clamp(32px, 4vw, 50px); line-height: 1.08" }, "What our customers say"), `
`), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 22px" }, `
`, (t(s, "reviews") || []).map((n, o) => ((i) => [`
`, e("figure", { class: "tilt spot rv", onmousemove: t(i, "tilt"), onmouseleave: t(i, "untilt"), style: "position: relative; margin: 0; padding: 28px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E1E7E4; display: flex; flex-direction: column; gap: 18px" }, `
`, e("div", { "aria-label": "5 out of 5 stars", role: "img", style: "display: flex; gap: 3px" }, e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "#F5B301" }, e("path", { d: "M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1z" })), e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "#F5B301" }, e("path", { d: "M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1z" })), e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "#F5B301" }, e("path", { d: "M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1z" })), e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "#F5B301" }, e("path", { d: "M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1z" })), e("svg", { "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "#F5B301" }, e("path", { d: "M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1z" }))), `
`, e("blockquote", { style: "margin: 0; line-height: 1.65; color: #2B373D; flex: 1" }, l(t(i, "r.q"))), `
`, e("figcaption", { style: "display: flex; align-items: center; gap: 12px; padding-top: 16px; border-top: 1px solid #EEF2EF" }, `
`, e("span", { style: "width: 46px; height: 46px; border-radius: 50%; background: #157347; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font: 700 17px Barlow, sans-serif" }, l(t(i, "r.init"))), `
`, e("span", {}, e("span", { style: "display: block; font: 700 17px Barlow, sans-serif" }, l(t(i, "r.name"))), e("span", { style: "display: block; font-size: 14px; color: #5C6A71" }, l(t(i, "r.meta")))), `
`), `
`), `
`])(Object.assign({}, s, { r: n, $index: o }))), `
`), `
`, e("p", { style: "text-align: center; font-size: 14px; color: #5C6A71" }, "Sample reviews for layout \u2014 replace with genuine reviews from your customers."), `
`), `
`), `

`, e("section", { "aria-labelledby": "faq-title", style: "max-width: 900px; margin: 0 auto; padding: clamp(72px, 9vw, 120px) 24px; display: flex; flex-direction: column; gap: 36px" }, `
`, e("div", { class: "rv", style: "text-align: center; display: flex; flex-direction: column; gap: 12px; align-items: center" }, `
`, e("span", { style: "font: 700 15px Barlow, sans-serif; color: #157347; letter-spacing: 0.06em; text-transform: uppercase" }, "FAQ"), `
`, e("h2", { id: "faq-title", style: "font-size: clamp(32px, 4vw, 50px); line-height: 1.08" }, "Frequently asked questions"), `
`), `
`, e("div", { style: "border-top: 1px solid #E1E7E4" }, `
`, (t(s, "faqs") || []).map((n, o) => ((i) => [`
`, e("div", { class: "rv", style: "border-bottom: 1px solid #E1E7E4" }, `
`, e("h3", { style: "margin: 0" }, `
`, e("button", { class: "faq-q", type: "button", "aria-expanded": t(i, "f.open"), onclick: t(i, "f.toggle"), style: "width: 100%; min-height: 68px; padding: 18px 0; display: flex; justify-content: space-between; align-items: center; gap: 16px; border: 0; background: transparent; text-align: left; font: 700 20px Barlow, sans-serif; color: " + l(t(i, "f.color")) + "; cursor: pointer; transition: color .2s" }, l(t(i, "f.q")) + `
`, e("span", { "aria-hidden": "true", style: "flex-shrink: 0; width: 36px; height: 36px; border-radius: 50%; background: " + l(t(i, "f.chipBg")) + "; display: flex; align-items: center; justify-content: center; transform: " + l(t(i, "f.rot")) + "; transition: transform .45s cubic-bezier(.3,1.5,.5,1), background-color .3s" }, e("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: t(i, "f.plus"), "stroke-width": "2.6", "stroke-linecap": "round" }, e("path", { d: "M12 5v14M5 12h14" }))), `
`), `
`), `
`, e("div", { class: t(i, "f.cls") }, e("div", {}, e("p", { style: "padding: 0 52px 22px 0; color: #4B5960; line-height: 1.7" }, l(t(i, "f.a"))))), `
`), `
`])(Object.assign({}, s, { f: n, $index: o }))), `
`), `
`), `

`, e("section", { "aria-labelledby": "cta-title", style: "position: relative; background: #157347; color: #FFFFFF; overflow: hidden" }, `
`, e("div", { class: "ctaGrid", "aria-hidden": "true", style: "position: absolute; inset: 0" }), `
`, e("svg", { class: "rays", "aria-hidden": "true", width: "520", height: "520", viewBox: "0 0 200 200", style: "position: absolute; right: -140px; top: -160px; opacity: 0.18; animation-duration: 50s" }, e("g", { stroke: "#F5B301", "stroke-width": "2" }, e("line", { x1: "100", y1: "0", x2: "100", y2: "200" }), e("line", { x1: "0", y1: "100", x2: "200", y2: "100" }), e("line", { x1: "29", y1: "29", x2: "171", y2: "171" }), e("line", { x1: "171", y1: "29", x2: "29", y2: "171" })), e("circle", { cx: "100", cy: "100", r: "44", fill: "#F5B301" })), `
`, e("div", { class: "rv", style: "position: relative; max-width: 1240px; margin: 0 auto; padding: clamp(56px, 7vw, 88px) 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 28px" }, `
`, e("div", { style: "max-width: 660px; display: flex; flex-direction: column; gap: 12px" }, `
`, e("h2", { id: "cta-title", style: "font-size: clamp(30px, 3.8vw, 46px); line-height: 1.1; color: #FFFFFF" }, "Ready to cut your electricity bill?"), `
`, e("p", { style: "font-size: 18px; line-height: 1.6; color: #E3F0E8" }, "Book a free, no-obligation site survey. We will tell you exactly what your roof can generate."), `
`), `
`, e("div", { style: "display: flex; flex-wrap: wrap; gap: 12px" }, `
`, e("a", { class: "btn btn-y", href: "quote.html", onmousemove: t(s, "magnet"), onmouseleave: t(s, "unmagnet"), style: "min-height: 58px; padding: 0 30px; font-size: 17px" }, "Get a Free Quote"), `
`, e("a", { class: "btn btn-w", href: "tel:+910000000000", style: "min-height: 58px; padding: 0 26px; font-size: 17px" }, "Call +91 00000 00000"), `
`), `
`), `
`), `

`), `

`, e("footer", { style: "background: #0F2E22; color: #C9D8D0; font-size: 16px" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: 72px 24px 28px; display: flex; flex-direction: column; gap: 48px" }, `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 36px" }, `
`, e("div", { style: "display: flex; flex-direction: column; gap: 14px" }, `
`, e("div", { style: "display: flex; align-items: center; gap: 10px; color: #FFFFFF; font: 700 22px Barlow, sans-serif" }, e("svg", { "aria-hidden": "true", width: "32", height: "32", viewBox: "0 0 32 32", fill: "none" }, e("circle", { cx: "16", cy: "16", r: "15", fill: "#F5B301" }), e("path", { d: "M7 22h18l-3-7H10z", fill: "#0F2E22" }), e("circle", { cx: "16", cy: "10", r: "3", fill: "#0F2E22" })), "Helio Solar Co."), `
`, e("p", { style: "line-height: 1.6" }, "Rooftop, commercial and industrial solar \u2014 designed, installed and maintained by one local team."), `
`), `
`, e("nav", { "aria-label": "Footer", style: "display: flex; flex-direction: column; gap: 10px" }, `
`, e("span", { style: "color: #FFFFFF; font: 700 18px Barlow, sans-serif; margin-bottom: 6px" }, "Quick links"), `
`, e("a", { href: "services.html", style: "color: #C9D8D0; text-decoration: none" }, "Services"), `
`, e("a", { href: "projects.html", style: "color: #C9D8D0; text-decoration: none" }, "Projects"), `
`, e("a", { href: "about.html", style: "color: #C9D8D0; text-decoration: none" }, "About us"), `
`, e("a", { href: "quote.html", style: "color: #C9D8D0; text-decoration: none" }, "Get a quote"), `
`), `
`, e("div", { style: "display: flex; flex-direction: column; gap: 10px" }, `
`, e("span", { style: "color: #FFFFFF; font: 700 18px Barlow, sans-serif; margin-bottom: 6px" }, "Contact"), `
`, e("span", {}, "Your street address, City, State 000000"), `
`, e("a", { href: "tel:+910000000000", style: "color: #C9D8D0; text-decoration: none" }, "+91 00000 00000"), `
`, e("a", { href: "mailto:hello@yourdomain.com", style: "color: #C9D8D0; text-decoration: none" }, "hello@yourdomain.com"), `
`), `
`, e("div", { style: "display: flex; flex-direction: column; gap: 10px" }, `
`, e("span", { style: "color: #FFFFFF; font: 700 18px Barlow, sans-serif; margin-bottom: 6px" }, "Newsletter"), `
`, e("label", { for: "news", style: "font-size: 15px" }, "Solar tips and offers, once a month"), `
`, e("div", { style: "display: flex; gap: 8px" }, `
`, e("input", { id: "news", type: "email", placeholder: "Your email", style: "flex: 1; min-width: 0; min-height: 48px; padding: 0 14px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.06); color: #FFFFFF; font: 16px 'Source Sans 3', sans-serif" }), `
`, e("button", { class: "btn btn-y", type: "button", style: "min-height: 48px; padding: 0 18px" }, "Subscribe"), `
`), `
`), `
`), `
`, e("div", { style: "display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.12); font-size: 14px" }, `
`, e("span", {}, "\xA9 2026 Helio Solar Co. All rights reserved."), `
`, e("span", {}, "GSTIN: 00XXXXX0000X0XX"), `
`), `
`), `
`), `

`),
    `
`
  ];
}
class b extends u {
  render() {
    return e(m, null, v(this.renderVals()));
  }
}
class f extends b {
  constructor(n) {
    super(n);
    const o = n.showIntro ?? !0;
    this.state = { menuOpen: !1, bill: 4e3, seg: "home", c: 0, faq: 0, live: 4.4, saved: 3480, word: 0, intro: o, withIntro: o, phase: "load", ip: 0, hide: !1, scrolled: !1, shownSave: 0 };
    const i = (r, a) => r + Math.random() * (a - r);
    this.cells = [];
    for (let r = 0; r < 6; r++)
      for (let a = 0; a < 10; a++) {
        const p = Math.hypot(a - 4.5, (r - 2.5) * 1.6);
        this.cells.push({ sx: i(-70, 70).toFixed(1) + "vw", sy: i(-70, 70).toFixed(1) + "vh", sr: i(-200, 200).toFixed(0) + "deg", d: i(0, 0.45).toFixed(2) + "s", cd: (1.45 + a * 0.045 + r * 0.02).toFixed(2) + "s", xd: (2.45 + p * 0.035 + i(0, 0.12)).toFixed(2) + "s" });
      }
    this.statsRef = (r) => {
      !r || this.io || typeof IntersectionObserver > "u" || (this.io = new IntersectionObserver((a) => {
        a[0].isIntersecting && (this.io.disconnect(), this.count());
      }, { threshold: 0.4 }), this.io.observe(r));
    }, this.tilt = (r) => {
      const a = r.currentTarget, p = a.getBoundingClientRect(), h = (r.clientX - p.left) / p.width, x = (r.clientY - p.top) / p.height;
      a.style.setProperty("--ry", ((h - 0.5) * 9).toFixed(2) + "deg"), a.style.setProperty("--rx", ((0.5 - x) * 9).toFixed(2) + "deg"), a.style.setProperty("--mx", (h * 100).toFixed(1) + "%"), a.style.setProperty("--my", (x * 100).toFixed(1) + "%");
    }, this.tiltScene = (r) => {
      const a = r.currentTarget, p = a.getBoundingClientRect();
      a.style.setProperty("--ry", (((r.clientX - p.left) / p.width - 0.5) * 8).toFixed(2) + "deg"), a.style.setProperty("--rx", ((0.5 - (r.clientY - p.top) / p.height) * 6).toFixed(2) + "deg");
    }, this.untilt = (r) => {
      r.currentTarget.style.setProperty("--rx", "0deg"), r.currentTarget.style.setProperty("--ry", "0deg");
    }, this.magnet = (r) => {
      const a = r.currentTarget, p = a.getBoundingClientRect();
      a.style.setProperty("--tx", ((r.clientX - p.left - p.width / 2) * 0.2).toFixed(1) + "px"), a.style.setProperty("--ty", ((r.clientY - p.top - p.height / 2) * 0.3).toFixed(1) + "px");
    }, this.unmagnet = (r) => {
      r.currentTarget.style.setProperty("--tx", "0px"), r.currentTarget.style.setProperty("--ty", "0px");
    };
  }
  calc(n, o) {
    const i = this.props.pricePerKw ?? 6e4, r = o === "home" ? this.props.tariffHome ?? 8 : this.props.tariffBiz ?? 11, a = Math.max(1, Math.round(n / r / 120 * 2) / 2), p = Math.min(a * 120 * r, n * 0.95);
    return { rate: i, tariff: r, kw: a, save: p, cost: a * i };
  }
  tweenSave(n) {
    cancelAnimationFrame(this.tw);
    const o = this.state.shownSave, i = Date.now(), r = () => {
      const a = Math.min(1, (Date.now() - i) / 500), p = 1 - Math.pow(1 - a, 3);
      this.setState({ shownSave: o + (n - o) * p }), a < 1 && (this.tw = requestAnimationFrame(r));
    };
    this.tw = requestAnimationFrame(r);
  }
  count() {
    const n = Date.now(), o = () => {
      const i = Math.min(1, (Date.now() - n) / 1800);
      this.setState({ c: i }), i < 1 && (this.cr = requestAnimationFrame(o));
    };
    this.cr = requestAnimationFrame(o);
  }
  openIntro() {
    this.state.phase === "load" && (clearTimeout(this.openT), this.setState({ phase: "open", withIntro: !1 }), this.doneT = setTimeout(() => this.setState({ phase: "done", intro: !1 }), 600));
  }
  componentDidMount() {
    const n = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.state.intro && !n ? this.openT = setTimeout(() => this.setState({ phase: "done", intro: !1 }), 3950) : this.setState({ intro: !1, withIntro: !1, phase: "done" });
    const i = Date.now(), r = () => {
      const a = Math.min(1, (Date.now() - i) / 2500);
      this.setState({ ip: a }), a < 1 && (this.raf = requestAnimationFrame(r));
    };
    this.raf = requestAnimationFrame(r), this.tweenSave(this.calc(this.state.bill, this.state.seg).save), this.liveTimer = setInterval(() => this.setState((a) => ({ live: +(3.8 + Math.random() * 1.3).toFixed(1), saved: a.saved + 3 + Math.floor(Math.random() * 6) })), 2200), this.wordTimer = setInterval(() => this.setState((a) => ({ word: (a.word + 1) % 4 })), 2600), this.lastY = window.scrollY || 0, this.onScroll = () => {
      this.ticking || (this.ticking = !0, requestAnimationFrame(() => {
        const a = window.scrollY || 0, p = this.state;
        let h = p.hide;
        a < 120 ? h = !1 : a > this.lastY + 6 ? h = !0 : a < this.lastY - 6 && (h = !1);
        const x = a > 10;
        (h !== p.hide || x !== p.scrolled) && this.setState({ hide: h, scrolled: x, menuOpen: h ? !1 : p.menuOpen }), this.lastY = a, this.ticking = !1;
      }));
    }, window.addEventListener("scroll", this.onScroll, { passive: !0 });
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf), cancelAnimationFrame(this.tw), cancelAnimationFrame(this.cr), clearInterval(this.liveTimer), clearInterval(this.wordTimer), clearTimeout(this.openT), clearTimeout(this.doneT), this.io && this.io.disconnect(), window.removeEventListener("scroll", this.onScroll);
  }
  renderVals() {
    const n = this.state, o = (d) => Math.round(d).toLocaleString("en-IN"), i = this.calc(n.bill, n.seg), r = 1 - Math.pow(1 - n.c, 3), a = Math.round(n.ip * 100), p = Math.round(i.save / n.bill * 100), h = ["home", "business", "factory", "farm"], x = [
      { q: "How much roof space do I need?", a: "Roughly 80\u2013100 sq ft of shade-free roof per kW. A typical 3 kW home system needs about 300 sq ft. Our survey maps shading across the day so every panel earns its place." },
      { q: "Is there a government subsidy?", a: "Residential rooftop systems may qualify for central and state subsidies, subject to current scheme rules and your DISCOM. We check eligibility and handle the paperwork as part of your quote." },
      { q: "What happens on cloudy days or at night?", a: "Panels still generate in diffuse light, just less. With net metering, surplus daytime units are exported to the grid and credited against what you draw at night. Add a battery if you want backup during outages." },
      { q: "How long does installation take?", a: "Most homes are installed in 1\u20133 days once materials arrive. Net-meter approval and commissioning by your DISCOM usually adds a few weeks \u2014 we track it for you." },
      { q: "What maintenance does a solar system need?", a: "Very little: periodic panel cleaning and an annual health check. Our care plans include scheduled cleaning, remote monitoring and priority service visits." }
    ], g = [
      { n: 1200, suf: "+", label: "Systems installed", icon: "M3 11l9-7 9 7M5 10v10h14V10" },
      { n: 15, suf: " MW", label: "Solar capacity installed", icon: "M13 2L3 14h8l-1 8 10-12h-8z" },
      { n: 12, suf: "+", label: "Years of experience", icon: "M12 8v4l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" },
      { n: 25, suf: " yr", label: "Panel performance warranty", icon: "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" }
    ];
    return {
      introOn: n.intro && n.phase !== "done",
      introClass: n.phase === "open" ? "intro open" : "intro",
      rootClass: n.withIntro ? "with-intro" : "",
      cells: this.cells,
      introPct: a + "%",
      introPctNum: a,
      introMsg: a < 40 ? "Assembling panels" : a < 75 ? "Catching sunlight" : "Powering up",
      skipIntro: () => this.openIntro(),
      hdrClass: "hdr" + (n.hide ? " hide" : "") + (n.scrolled ? " shadow" : ""),
      menuOpen: n.menuOpen,
      burgerPath: n.menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16",
      toggleMenu: () => this.setState({ menuOpen: !n.menuOpen }),
      statsRef: this.statsRef,
      tilt: this.tilt,
      tiltScene: this.tiltScene,
      untilt: this.untilt,
      magnet: this.magnet,
      unmagnet: this.unmagnet,
      h1a: ["Clean", "solar", "power", "for", "your"].map((d, c) => ({ w: d, d: (0.08 * c).toFixed(2) + "s" })),
      word: h[n.word],
      liveKw: n.live.toFixed(1),
      exportKw: Math.max(0.4, n.live - 2.1).toFixed(1),
      savedFmt: o(n.saved),
      trust: [0, 1].flatMap(() => ["Tier-1 solar panels", "Subsidy application support", "Net-metering handled for you", "Certified installation crews", "Free site survey", "Easy EMI and loan options"]),
      services: [
        { title: "Residential Solar", body: "Rooftop systems for independent homes and villas, sized from your electricity bills.", alt: "Photo placeholder: home with rooftop solar panels", cap: "Photo \u2014 home rooftop", icon: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" },
        { title: "Commercial and Industrial", body: "Large rooftop and shed installations that cut daytime power costs for factories and offices.", alt: "Photo placeholder: factory roof with solar panels", cap: "Photo \u2014 factory roof", icon: "M2 21V10l6 4V10l6 4V6h8v15z" },
        { title: "Battery Backup", body: "Hybrid inverters and lithium batteries that keep essentials running during power cuts.", alt: "Photo placeholder: inverter and battery on a wall", cap: "Photo \u2014 inverter and battery", icon: "M7 6h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM10 3h4M12 10l-2 4h4l-2 4" },
        { title: "Maintenance and Cleaning", body: "Scheduled cleaning, health checks and repairs that keep your system at peak output.", alt: "Photo placeholder: technician cleaning solar panels", cap: "Photo \u2014 panel cleaning", icon: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" }
      ],
      stats: g.map((d) => ({ label: d.label, icon: d.icon, shown: Math.round(d.n * r).toLocaleString("en-IN") + d.suf })),
      segments: [{ id: "home", label: "Home" }, { id: "biz", label: "Business / Factory" }].map((d) => {
        const c = n.seg === d.id;
        return { label: d.label, on: c, bg: c ? "#FFFFFF" : "transparent", fg: c ? "#157347" : "#4B5960", shadow: c ? "0 2px 8px rgba(15,46,34,.15)" : "none", pick: () => {
          this.setState({ seg: d.id }), this.tweenSave(this.calc(n.bill, d.id).save);
        } };
      }),
      bill: n.bill,
      billFmt: o(n.bill),
      billPct: ((n.bill - 1e3) / 49e3 * 100).toFixed(1) + "%",
      onBill: (d) => {
        const c = Number(d.target.value);
        this.setState({ bill: c }), this.tweenSave(this.calc(c, n.seg).save);
      },
      calcTiles: [
        { k: "Recommended system", v: i.kw.toFixed(1) + " kW" },
        { k: "Number of panels", v: String(Math.ceil(i.kw * 1e3 / 550)) },
        { k: "Roof area needed", v: o(i.kw * 90) + " sq ft" },
        { k: "Approx. system cost", v: "\u20B9" + o(i.cost) }
      ],
      saveFmt: o(n.shownSave),
      coverPct: p,
      ringOff: (389.6 * (1 - p / 100)).toFixed(1),
      payback: (i.cost / (i.save * 12)).toFixed(1),
      lifeFmt: (i.save * 12 * 25 * 0.93 / 1e5).toFixed(1) + " L",
      co2: (i.kw * 120 * 12 * 0.8 / 1e3).toFixed(1),
      tariff: i.tariff,
      rateFmt: o(i.rate),
      steps: [
        { n: "1", title: "Free site survey", body: "An engineer visits to check your roof, shading and power usage, and reviews your recent bills.", time: "Day 1\u20132" },
        { n: "2", title: "Design and quotation", body: "You get a panel layout, generation estimate and a fixed-price quote with subsidy and EMI options.", time: "Day 3\u20135" },
        { n: "3", title: "Installation", body: "Our trained crew mounts the structure, panels and inverter, then tests every connection.", time: "1\u20133 days on site" },
        { n: "4", title: "Net metering and switch-on", body: "We apply for net metering, commission the system and set up monitoring on your phone.", time: "As per DISCOM" }
      ].map((d, c) => Object.assign({ cls: c % 2 === 0 ? "tl-l rvL" : "tl-r rvR" }, d)),
      projects: [
        { title: "Villa rooftop", type: "Residential", kw: "6 kW", cap: "Photo \u2014 villa rooftop", alt: "Photo placeholder: villa rooftop solar" },
        { title: "Auto-parts factory", type: "Industrial", kw: "450 kW", cap: "Photo \u2014 factory, aerial", alt: "Photo placeholder: factory roof solar, aerial view" },
        { title: "School campus", type: "Commercial", kw: "60 kW", cap: "Photo \u2014 school roof", alt: "Photo placeholder: school building with solar" },
        { title: "Housing society", type: "Residential", kw: "40 kW", cap: "Photo \u2014 apartment terrace", alt: "Photo placeholder: apartment terrace solar" },
        { title: "Warehouse", type: "Industrial", kw: "500 kW", cap: "Photo \u2014 warehouse roof", alt: "Photo placeholder: warehouse roof solar" },
        { title: "Farm solar pumps", type: "Agriculture", kw: "15 kW", cap: "Photo \u2014 farm array", alt: "Photo placeholder: ground-mount solar on a farm" }
      ],
      whys: [
        { title: "In-house engineers", body: "Every system is designed and checked by our own team.", icon: "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" },
        { title: "Fixed, honest pricing", body: "The price in your quote is the price you pay.", icon: "M20 12V8H6a2 2 0 0 1 0-4h12v4M4 6v12a2 2 0 0 0 2 2h14v-4M18 12a2 2 0 0 0 0 4h4v-4z" },
        { title: "Paperwork handled", body: "Subsidy, net-meter and inspection forms done for you.", icon: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5" },
        { title: "Lifetime service", body: "Monitoring, cleaning and repairs for as long as you own it.", icon: "M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5" }
      ],
      reviews: [
        { q: "The survey was thorough and the quote matched what we finally paid. Our bill has dropped to a fraction of what it was.", name: "Homeowner", init: "H", meta: "5 kW rooftop \xB7 Sample review" },
        { q: "Installation on our factory shed was done in phases so production never stopped. Payback is tracking ahead of the estimate.", name: "Plant manager", init: "P", meta: "250 kW industrial \xB7 Sample review" },
        { q: "They handled the subsidy and net meter without us chasing anyone. The monitoring app shows exactly what we generate.", name: "Society secretary", init: "S", meta: "40 kW housing society \xB7 Sample review" }
      ],
      faqs: x.map((d, c) => {
        const y = n.faq === c;
        return { q: d.q, a: d.a, open: y, cls: y ? "faq-b open" : "faq-b", rot: y ? "rotate(135deg)" : "none", chipBg: y ? "#157347" : "#F3F6F4", plus: y ? "#FFFFFF" : "#16232A", color: y ? "#157347" : "#16232A", toggle: () => this.setState({ faq: y ? -1 : c }) };
      })
    };
  }
}
const F = { showIntro: !0, pricePerKw: 6e4, tariffHome: 8, tariffBiz: 11 };
w(e(f, F), document.getElementById("app"));
export {
  f as Component,
  F as defaults,
  e as h
};
