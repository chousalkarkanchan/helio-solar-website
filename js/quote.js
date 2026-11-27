import { h as e, Component as B, Fragment as M, render as C } from "https://cdn.jsdelivr.net/npm/preact@10.24.3/dist/preact.module.js";
const t = (n, i) => (i = i.trim(), i === "true" ? !0 : i === "false" ? !1 : i === "null" ? null : /^-?\d/.test(i) ? Number(i) : /^['"]/.test(i) ? i.slice(1, -1) : i.split(".").reduce((l, s) => l?.[s], n)), o = (n) => n == null ? "" : String(n);
function j(n) {
  return [
    `

`,
    e("div", { style: "font-family: 'Source Sans 3', Arial, sans-serif; font-size: 17px; color: #1E2A2F; background: #F3F6F4; min-height: 100vh; overflow-x: clip" }, `

`, e("header", { class: t(n, "hdrClass") }, `
`, e("div", { class: "topbar", style: "background: #0F2E22; color: #DCE8E2; font-size: 14px" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: 8px 24px; display: flex; justify-content: space-between; gap: 20px; flex-wrap: wrap" }, `
`, e("div", { style: "display: flex; gap: 24px; flex-wrap: wrap" }, e("a", { href: "tel:+910000000000" }, "+91 00000 00000"), e("a", { href: "mailto:hello@yourdomain.com" }, "hello@yourdomain.com"), e("span", {}, "Mon\u2013Sat, 9am\u20137pm")), `
`, e("span", {}, "Free, no-obligation quotes"), `
`), `
`), `
`, e("div", { style: "background: #FFFFFF; border-bottom: 1px solid #E6EBE8" }, `
`, e("nav", { "aria-label": "Main", style: "max-width: 1240px; margin: 0 auto; padding: 0 24px; min-height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px" }, `
`, e("a", { href: "index.html", style: "display: flex; align-items: center; gap: 10px; text-decoration: none; color: #16232A; font: 700 23px Barlow, sans-serif" }, e("svg", { "aria-hidden": "true", width: "36", height: "36", viewBox: "0 0 32 32", fill: "none" }, e("circle", { cx: "16", cy: "16", r: "15", fill: "#F5B301" }), e("path", { d: "M7 22h18l-3-7H10z", fill: "#157347" }), e("path", { d: "M13 15l-1 7M19 15l1 7M8.5 18.5h15", stroke: "#F5B301", "stroke-width": "1.2" }), e("circle", { cx: "16", cy: "10", r: "3", fill: "#157347" })), "Helio Solar Co."), `
`, e("div", { class: "navlinks", style: "display: flex; align-items: center; gap: 30px" }, `
`, e("a", { class: "nl", href: "index.html" }, "Home"), `
`, e("a", { class: "nl", href: "services.html" }, "Services"), `
`, e("a", { class: "nl", href: "projects.html" }, "Projects"), `
`, e("a", { class: "nl", href: "about.html" }, "About Us"), `
`, e("a", { class: "nl", href: "quote.html", "aria-current": "page" }, "Contact"), `
`), `
`, e("div", { style: "display: flex; align-items: center; gap: 10px" }, `
`, e("a", { class: "btn btn-o hdr-cta", href: "tel:+910000000000" }, "Call Us"), `
`, e("button", { class: "burger", type: "button", "aria-label": "Menu", "aria-expanded": t(n, "menuOpen"), onclick: t(n, "toggleMenu"), style: "width: 46px; height: 46px; align-items: center; justify-content: center; border-radius: 6px; border: 1px solid #DFE5E2; background: #FFFFFF; color: #16232A; cursor: pointer" }, e("svg", { "aria-hidden": "true", width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }, e("path", { d: t(n, "burgerPath") }))), `
`), `
`), `
`, t(n, "menuOpen") ? [`
`, e("div", { class: "mm", style: "display: flex; flex-direction: column; padding: 4px 24px 20px; border-top: 1px solid #E6EBE8" }, `
`, e("a", { class: "nl", href: "index.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF" }, "Home"), `
`, e("a", { class: "nl", href: "services.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .05s" }, "Services"), `
`, e("a", { class: "nl", href: "projects.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .1s" }, "Projects"), `
`, e("a", { class: "nl", href: "about.html", style: "padding: 14px 0; border-bottom: 1px solid #EEF2EF; animation-delay: .15s" }, "About Us"), `
`, e("a", { class: "nl", href: "quote.html", "aria-current": "page", style: "padding: 14px 0; animation-delay: .2s" }, "Contact"), `
`), `
`] : null, `
`), `
`), `

`, e("main", { style: "max-width: 1240px; margin: 0 auto; padding: clamp(40px, 6vw, 72px) 24px clamp(64px, 8vw, 104px); display: flex; flex-direction: column; gap: 32px" }, `
`, e("div", { style: "display: flex; flex-direction: column; gap: 12px; max-width: 760px" }, `
`, e("nav", { "aria-label": "Breadcrumb", class: "up", style: "font-size: 15px; color: #5C6A71" }, e("a", { href: "index.html", style: "color: #5C6A71" }, "Home"), " ", e("span", { "aria-hidden": "true" }, "\u203A"), " ", e("span", { "aria-current": "page", style: "color: #157347" }, "Get a quote")), `
`, e("h1", { style: "font-size: clamp(36px, 4.8vw, 60px); line-height: 1.05" }, (t(n, "h1") || []).map((i, l) => ((s) => [e("span", { class: "wr" }, e("span", { class: "wi", style: "--d: " + o(t(s, "w.d")) }, o(t(s, "w.w")))), " "])(Object.assign({}, n, { w: i, $index: l })))), `
`, e("p", { class: "up", style: "--d: .4s; font-size: 19px; color: #4B5960; line-height: 1.6" }, "Four quick steps. No spam, no obligation \u2014 an engineer reviews every request personally."), `
`), `

`, e("div", { style: "display: flex; flex-wrap: wrap; gap: 28px; align-items: flex-start" }, `
`, e("div", { class: "up", style: "--d: .2s; flex: 999 1 560px; min-width: 0; border-radius: 10px; background: #FFFFFF; border: 1px solid #E1E7E4; overflow: hidden; box-shadow: 0 30px 60px -44px rgba(15,46,34,0.5)" }, `

`, t(n, "notDone") ? [`
`, e("div", { style: "padding: clamp(20px, 3vw, 32px) clamp(20px, 3vw, 36px) 0" }, `
`, e("ol", { "aria-label": "Progress", style: "list-style: none; margin: 0; padding: 0; position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr))" }, `
`, e("span", { "aria-hidden": "true", style: "position: absolute; left: 12.5%; right: 12.5%; top: 19px; height: 3px; background: #E1E7E4" }, e("span", { class: "fillw", style: "display: block; height: 100%; width: " + o(t(n, "lineW")) + "; background: #157347" })), `
`, (t(n, "steps") || []).map((i, l) => ((s) => [`
`, e("li", { "aria-current": t(s, "st.current"), style: "position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center" }, `
`, e("span", { style: "width: 40px; height: 40px; border-radius: 50%; background: " + o(t(s, "st.bg")) + "; border: 3px solid " + o(t(s, "st.ring")) + "; color: " + o(t(s, "st.fg")) + "; display: flex; align-items: center; justify-content: center; font: 700 16px Barlow, sans-serif; transition: all .35s" }, `
`, t(s, "st.done") ? [e("svg", { class: "popCheck", "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#FFFFFF", "stroke-width": "3.2", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M20 6L9 17l-5-5" }))] : null, `
`, t(s, "st.notDone") ? [o(t(s, "st.n"))] : null, `
`), `
`, e("span", { style: "font: " + o(t(s, "st.weight")) + " 15px Barlow, sans-serif; color: " + o(t(s, "st.text")) }, o(t(s, "st.label"))), `
`), `
`])(Object.assign({}, n, { st: i, $index: l }))), `
`), `
`), `
`] : null, `

`, t(n, "is1") ? [`
`, e("fieldset", { class: t(n, "dirCls"), style: "border: 0; margin: 0; padding: clamp(20px, 3vw, 36px); display: flex; flex-direction: column; gap: 20px" }, `
`, e("legend", { style: "padding: 0; margin-bottom: 20px" }, e("h2", { style: "font-size: clamp(24px, 2.6vw, 32px)" }, "What type of property is it?")), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px" }, `
`, (t(n, "props") || []).map((i, l) => ((s) => [`
`, e("label", { class: "opt", style: "position: relative; display: flex; flex-direction: column; gap: 12px; padding: 20px; border-radius: 8px; border: 2px solid " + o(t(s, "p.border")) + "; background: " + o(t(s, "p.bg")) + "; cursor: pointer; animation: up .6s cubic-bezier(.2,.8,.2,1) both; animation-delay: " + o(t(s, "p.delay")) }, `
`, e("input", { type: "radio", name: "ptype", value: t(s, "p.id"), checked: t(s, "p.on"), onchange: t(s, "p.pick") }), `
`, e("span", { class: "ic", style: "width: 50px; height: 50px; border-radius: 8px; background: " + o(t(s, "p.iconBg")) + "; display: flex; align-items: center; justify-content: center" }, e("svg", { "aria-hidden": "true", width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: t(s, "p.iconFg"), "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: t(s, "p.icon") }))), `
`, e("span", { style: "font: 700 19px Barlow, sans-serif" }, o(t(s, "p.label"))), `
`, e("span", { style: "font-size: 15px; color: #5C6A71" }, o(t(s, "p.hint"))), `
`, t(s, "p.on") ? [e("span", { class: "popCheck", "aria-hidden": "true", style: "position: absolute; top: 12px; right: 12px; width: 24px; height: 24px; border-radius: 50%; background: #157347; display: flex; align-items: center; justify-content: center" }, e("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "#FFFFFF", "stroke-width": "3.5", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M20 6L9 17l-5-5" })))] : null, `
`), `
`])(Object.assign({}, n, { p: i, $index: l }))), `
`), `
`), `
`] : null, `

`, t(n, "is2") ? [`
`, e("div", { class: t(n, "dirCls"), style: "padding: clamp(20px, 3vw, 36px); display: flex; flex-direction: column; gap: 28px" }, `
`, e("h2", { style: "font-size: clamp(24px, 2.6vw, 32px)" }, "Tell us about your electricity use"), `
`, e("div", { style: "display: flex; flex-direction: column; gap: 12px" }, `
`, e("div", { style: "display: flex; justify-content: space-between; align-items: baseline; gap: 12px" }, e("label", { for: "qbill", style: "font: 700 17px Barlow, sans-serif" }, "Average monthly bill"), e("output", { for: "qbill", style: "font: 700 30px Barlow, sans-serif; color: #157347" }, "\u20B9" + o(t(n, "billFmt")))), `
`, e("input", { id: "qbill", type: "range", min: "1000", max: "100000", step: "500", value: t(n, "f.bill"), oninput: t(n, "onBill"), style: "background: linear-gradient(90deg, #157347 " + o(t(n, "billPct")) + ", #DFE5E2 " + o(t(n, "billPct")) + ")" }), `
`, e("p", { style: "font-size: 16px; color: #157347; font-weight: 700" }, "Suggested system size: about " + o(t(n, "kw")) + " kW"), `
`), `
`, e("fieldset", { style: "border: 0; margin: 0; padding: 0" }, `
`, e("legend", { style: "font: 700 17px Barlow, sans-serif; margin-bottom: 12px" }, "Roof or site type"), `
`, e("div", { style: "display: flex; flex-wrap: wrap; gap: 10px" }, `
`, (t(n, "roofs") || []).map((i, l) => ((s) => [`
`, e("label", { class: "opt", style: "position: relative; display: inline-flex; align-items: center; min-height: 48px; padding: 0 20px; border-radius: 6px; border: 2px solid " + o(t(s, "r.border")) + "; background: " + o(t(s, "r.bg")) + "; color: " + o(t(s, "r.fg")) + "; font: 700 16px Barlow, sans-serif; cursor: pointer" }, e("input", { type: "radio", name: "roof", value: t(s, "r.id"), checked: t(s, "r.on"), onchange: t(s, "r.pick") }), o(t(s, "r.label"))), `
`])(Object.assign({}, n, { r: i, $index: l }))), `
`), `
`), `
`, e("fieldset", { style: "border: 0; margin: 0; padding: 0" }, `
`, e("legend", { style: "font: 700 17px Barlow, sans-serif; margin-bottom: 12px" }, "I am also interested in ", e("span", { style: "font-weight: 500; color: #5C6A71" }, "(optional)")), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px" }, `
`, (t(n, "extras") || []).map((i, l) => ((s) => [`
`, e("label", { class: "opt", style: "display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 16px; border-radius: 6px; border: 1.5px solid " + o(t(s, "x.border")) + "; background: " + o(t(s, "x.bg")) + "; cursor: pointer" }, e("input", { type: "checkbox", checked: t(s, "x.on"), onchange: t(s, "x.toggle"), style: "position: static; opacity: 1; width: 20px; height: 20px; accent-color: #157347" }), e("span", { style: "font-weight: 600" }, o(t(s, "x.label")))), `
`])(Object.assign({}, n, { x: i, $index: l }))), `
`), `
`), `
`), `
`] : null, `

`, t(n, "is3") ? [`
`, e("div", { class: t(n, "dirCls"), style: "padding: clamp(20px, 3vw, 36px); display: flex; flex-direction: column; gap: 20px" }, `
`, e("h2", { style: "font-size: clamp(24px, 2.6vw, 32px)" }, "Where should we send your quote?"), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px" }, `
`, e("div", { style: "display: flex; flex-direction: column; gap: 6px" }, e("label", { for: "q-name", style: "font: 700 16px Barlow, sans-serif" }, "Full name"), e("input", { id: "q-name", class: "field", type: "text", autocomplete: "name", value: t(n, "f.name"), oninput: t(n, "onName"), "aria-invalid": t(n, "err.nameBad"), "aria-describedby": "q-name-err" }), e("span", { id: "q-name-err", role: "alert", style: "font-size: 14px; color: #B42318; min-height: 18px" }, o(t(n, "err.name")))), `
`, e("div", { style: "display: flex; flex-direction: column; gap: 6px" }, e("label", { for: "q-phone", style: "font: 700 16px Barlow, sans-serif" }, "Mobile number"), e("input", { id: "q-phone", class: "field", type: "tel", inputmode: "numeric", autocomplete: "tel", placeholder: "10-digit mobile", value: t(n, "f.phone"), oninput: t(n, "onPhone"), "aria-invalid": t(n, "err.phoneBad"), "aria-describedby": "q-phone-err" }), e("span", { id: "q-phone-err", role: "alert", style: "font-size: 14px; color: #B42318; min-height: 18px" }, o(t(n, "err.phone")))), `
`, e("div", { style: "display: flex; flex-direction: column; gap: 6px" }, e("label", { for: "q-email", style: "font: 700 16px Barlow, sans-serif" }, "Email"), e("input", { id: "q-email", class: "field", type: "email", autocomplete: "email", value: t(n, "f.email"), oninput: t(n, "onEmail"), "aria-invalid": t(n, "err.emailBad"), "aria-describedby": "q-email-err" }), e("span", { id: "q-email-err", role: "alert", style: "font-size: 14px; color: #B42318; min-height: 18px" }, o(t(n, "err.email")))), `
`, e("div", { style: "display: flex; flex-direction: column; gap: 6px" }, e("label", { for: "q-pin", style: "font: 700 16px Barlow, sans-serif" }, "PIN code"), e("input", { id: "q-pin", class: "field", type: "text", inputmode: "numeric", autocomplete: "postal-code", maxlength: "6", value: t(n, "f.pin"), oninput: t(n, "onPin"), "aria-invalid": t(n, "err.pinBad"), "aria-describedby": "q-pin-err" }), e("span", { id: "q-pin-err", role: "alert", style: "font-size: 14px; color: #B42318; min-height: 18px" }, o(t(n, "err.pin")))), `
`), `
`, e("div", { style: "display: flex; flex-direction: column; gap: 6px" }, e("label", { for: "q-time", style: "font: 700 16px Barlow, sans-serif" }, "Best time to call"), `
`, e("select", { id: "q-time", class: "field", value: t(n, "f.time"), onchange: t(n, "onTime") }, e("option", { value: "Morning (9\u201312)" }, "Morning (9\u201312)"), e("option", { value: "Afternoon (12\u20134)" }, "Afternoon (12\u20134)"), e("option", { value: "Evening (4\u20137)" }, "Evening (4\u20137)"))), `
`, e("label", { style: "display: flex; gap: 12px; align-items: flex-start; font-size: 16px; color: #4B5960; line-height: 1.5; cursor: pointer" }, e("input", { type: "checkbox", checked: t(n, "f.consent"), onchange: t(n, "onConsent"), style: "width: 20px; height: 20px; margin-top: 3px; accent-color: #157347" }), e("span", {}, "I agree to be contacted about my quote by call, SMS or WhatsApp. ", e("a", { href: "#" }, "Privacy policy"))), `
`, e("span", { role: "alert", style: "font-size: 14px; color: #B42318" }, o(t(n, "err.consent"))), `
`), `
`] : null, `

`, t(n, "is4") ? [`
`, e("div", { class: t(n, "dirCls"), style: "padding: clamp(20px, 3vw, 36px); display: flex; flex-direction: column; gap: 20px" }, `
`, e("h2", { style: "font-size: clamp(24px, 2.6vw, 32px)" }, "Please check your details"), `
`, e("dl", { style: "margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px" }, `
`, (t(n, "review") || []).map((i, l) => ((s) => [`
`, e("div", { style: "padding: 14px 16px; border-radius: 8px; background: #F3F6F4; display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; animation: up .5s cubic-bezier(.2,.8,.2,1) both; animation-delay: " + o(t(s, "rv.delay")) }, `
`, e("div", { style: "min-width: 0" }, e("dt", { style: "font-size: 14px; color: #5C6A71" }, o(t(s, "rv.k"))), e("dd", { style: "margin: 4px 0 0; font-weight: 700; overflow-wrap: anywhere" }, o(t(s, "rv.v")))), `
`, e("button", { type: "button", onclick: t(s, "rv.edit"), "aria-label": t(s, "rv.editLabel"), style: "flex-shrink: 0; min-height: 36px; padding: 0 12px; border-radius: 6px; border: 1px solid #C9D2CE; background: #FFFFFF; font: 700 14px Barlow, sans-serif; color: #157347; cursor: pointer" }, "Edit"), `
`), `
`])(Object.assign({}, n, { rv: i, $index: l }))), `
`), `
`), `
`] : null, `

`, t(n, "done") ? [`
`, e("div", { role: "status", style: "padding: clamp(40px, 6vw, 72px) clamp(20px, 3vw, 36px); display: flex; flex-direction: column; align-items: center; text-align: center; gap: 18px" }, `
`, e("div", { style: "position: relative; width: 110px; height: 110px" }, `
`, (t(n, "raysList") || []).map((i, l) => ((s) => [e("span", { class: "ray", style: "--a: " + o(t(s, "ry.a")) + "; animation-delay: " + o(t(s, "ry.d")) })])(Object.assign({}, n, { ry: i, $index: l }))), `
`, e("div", { class: "burst", style: "position: absolute; inset: 7px; border-radius: 50%; background: #157347; display: flex; align-items: center; justify-content: center" }, e("svg", { "aria-hidden": "true", width: "48", height: "48", viewBox: "0 0 24 24", fill: "none", stroke: "#FFFFFF", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { class: "draw", d: "M5 12.5l4.5 4.5L19 7.5" }))), `
`), `
`, e("h2", { class: "up", style: "font-size: clamp(28px, 3.4vw, 40px)" }, "Thank you, " + o(t(n, "firstName")) + "! Your request is in."), `
`, e("p", { class: "up", style: "--d: .1s; color: #4B5960; line-height: 1.6; max-width: 520px" }, "Reference ", e("strong", { style: "color: #16232A" }, o(t(n, "ref"))), ". One of our engineers will call you in the " + o(t(n, "timeLower")) + " to book your free site survey."), `
`, e("div", { class: "up", style: "--d: .2s; display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: 8px" }, `
`, e("a", { class: "btn btn-p", href: "index.html" }, "Back to Home"), `
`, e("button", { class: "btn btn-o", type: "button", onclick: t(n, "restart") }, "Start Another Quote"), `
`), `
`), `
`] : null, `

`, t(n, "notDone") ? [`
`, e("div", { style: "padding: 18px clamp(20px, 3vw, 36px); border-top: 1px solid #E1E7E4; background: #FAFBFA; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap" }, `
`, e("button", { class: "btn btn-o", type: "button", onclick: t(n, "back"), disabled: t(n, "isFirst"), style: "opacity: " + o(t(n, "backOpacity")) }, "Back"), `
`, e("span", { "aria-live": "polite", style: "font-size: 15px; color: #5C6A71" }, "Step " + o(t(n, "stepNo")) + " of 4"), `
`, e("button", { class: "btn btn-p " + o(t(n, "nextShake")), type: "button", key: t(n, "shakeKey"), onclick: t(n, "next"), onmousemove: t(n, "magnet"), onmouseleave: t(n, "unmagnet") }, `
`, t(n, "sending") ? [e("svg", { class: "spin", "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#F5B301", "stroke-width": "3", "stroke-linecap": "round" }, e("path", { d: "M21 12a9 9 0 1 1-9-9" }))] : null, `
` + o(t(n, "nextLabel")) + " ", e("svg", { class: "arr", "aria-hidden": "true", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round" }, e("path", { d: "M5 12h14M13 6l6 6-6 6" })), `
`), `
`), `
`] : null, `
`), `

`, e("aside", { "aria-label": "Your estimate", class: "up", style: "--d: .35s; flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 18px; position: sticky; top: 100px" }, `
`, e("div", { style: "padding: 26px; border-radius: 10px; background: #0F2E22; color: #FFFFFF; display: flex; flex-direction: column; gap: 16px" }, `
`, e("span", { style: "font: 700 14px Barlow, sans-serif; letter-spacing: 0.08em; text-transform: uppercase; color: #F5B301" }, "Your live estimate"), `
`, e("div", {}, e("div", { style: "color: #C9D8D0; font-size: 15px" }, "Estimated monthly saving"), e("span", { class: "cpulse", key: t(n, "saveFmt"), style: "font: 700 46px/1.05 Barlow, sans-serif; color: #F5B301" }, "\u20B9" + o(t(n, "saveFmt")))), `
`, e("div", { style: "display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.14)" }, `
`, e("div", {}, e("div", { style: "font-size: 14px; color: #C9D8D0" }, "System"), e("div", { style: "font: 700 20px Barlow, sans-serif" }, o(t(n, "kw")) + " kW")), `
`, e("div", {}, e("div", { style: "font-size: 14px; color: #C9D8D0" }, "Property"), e("div", { style: "font: 700 20px Barlow, sans-serif" }, o(t(n, "propLabel")))), `
`), `
`, e("p", { style: "font-size: 13px; color: #C9D8D0; line-height: 1.5" }, "Indicative only \u2014 your site survey confirms the exact output and price."), `
`), `
`, e("div", { style: "padding: 24px; border-radius: 10px; background: #FFFFFF; border: 1px solid #E1E7E4; display: flex; flex-direction: column; gap: 14px" }, `
`, e("h2", { style: "font-size: 20px" }, "What happens next"), `
`, e("ol", { style: "margin: 0; padding: 0 0 0 20px; display: flex; flex-direction: column; gap: 10px; color: #4B5960; line-height: 1.5" }, e("li", {}, "An engineer calls to confirm your details"), e("li", {}, "Free site survey at a time that suits you"), e("li", {}, "Fixed-price proposal with subsidy and EMI options")), `
`), `
`, e("div", { style: "padding: 20px 24px; border-radius: 10px; background: #FFFFFF; border: 1px solid #E1E7E4; display: flex; flex-direction: column; gap: 6px" }, `
`, e("span", { style: "font: 700 17px Barlow, sans-serif" }, "Prefer to talk?"), `
`, e("a", { href: "tel:+910000000000", style: "font: 700 22px Barlow, sans-serif; text-decoration: none" }, "+91 00000 00000"), `
`, e("span", { style: "font-size: 15px; color: #5C6A71" }, "Mon\u2013Sat, 9am\u20137pm"), `
`), `
`), `
`), `
`), `

`, e("footer", { style: "background: #0F2E22; color: #C9D8D0; font-size: 15px" }, `
`, e("div", { style: "max-width: 1240px; margin: 0 auto; padding: 40px 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px" }, `
`, e("div", { style: "display: flex; align-items: center; gap: 10px; color: #FFFFFF; font: 700 20px Barlow, sans-serif" }, e("svg", { "aria-hidden": "true", width: "28", height: "28", viewBox: "0 0 32 32", fill: "none" }, e("circle", { cx: "16", cy: "16", r: "15", fill: "#F5B301" }), e("path", { d: "M7 22h18l-3-7H10z", fill: "#0F2E22" }), e("circle", { cx: "16", cy: "10", r: "3", fill: "#0F2E22" })), "Helio Solar Co."), `
`, e("nav", { "aria-label": "Footer", style: "display: flex; flex-wrap: wrap; gap: 22px" }, e("a", { href: "index.html", style: "color: #C9D8D0" }, "Home"), e("a", { href: "services.html", style: "color: #C9D8D0" }, "Services"), e("a", { href: "projects.html", style: "color: #C9D8D0" }, "Projects"), e("a", { href: "about.html", style: "color: #C9D8D0" }, "About Us")), `
`, e("span", {}, "\xA9 2026 Helio Solar Co."), `
`), `
`), `
`),
    `
`
  ];
}
class D extends B {
  render() {
    return e(M, null, j(this.renderVals()));
  }
}
class b extends D {
  constructor(i) {
    super(i), this.state = Object.assign(this.fresh(), { menuOpen: !1, hide: !1, scrolled: !1 }), this.magnet = (l) => {
      const s = l.currentTarget, d = s.getBoundingClientRect();
      s.style.setProperty("--tx", ((l.clientX - d.left - d.width / 2) * 0.2).toFixed(1) + "px"), s.style.setProperty("--ty", ((l.clientY - d.top - d.height / 2) * 0.3).toFixed(1) + "px");
    }, this.unmagnet = (l) => {
      l.currentTarget.style.setProperty("--tx", "0px"), l.currentTarget.style.setProperty("--ty", "0px");
    };
  }
  fresh() {
    return { step: 1, dir: 1, done: !1, sending: !1, tried: !1, shake: 0, ref: "", f: { ptype: "home", bill: 5e3, roof: "rcc", extras: [], name: "", phone: "", email: "", pin: "", time: "Morning (9\u201312)", consent: !1 } };
  }
  componentDidMount() {
    this.lastY = window.scrollY || 0, this.onScroll = () => {
      this.ticking || (this.ticking = !0, requestAnimationFrame(() => {
        const i = window.scrollY || 0, l = this.state;
        let s = l.hide;
        i < 120 ? s = !1 : i > this.lastY + 6 ? s = !0 : i < this.lastY - 6 && (s = !1);
        const d = i > 10;
        (s !== l.hide || d !== l.scrolled) && this.setState({ hide: s, scrolled: d, menuOpen: s ? !1 : l.menuOpen }), this.lastY = i, this.ticking = !1;
      }));
    }, window.addEventListener("scroll", this.onScroll, { passive: !0 });
  }
  componentWillUnmount() {
    clearTimeout(this.sendT), window.removeEventListener("scroll", this.onScroll);
  }
  setF(i) {
    this.setState({ f: Object.assign({}, this.state.f, i) });
  }
  errors() {
    const i = this.state.f;
    return {
      name: i.name.trim().length < 2 ? "Please enter your name." : "",
      phone: /^[6-9]\d{9}$/.test(i.phone.replace(/\D/g, "")) ? "" : "Enter a valid 10-digit mobile number.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.email) ? "" : "Enter an email like name@example.com.",
      pin: /^\d{6}$/.test(i.pin) ? "" : "PIN code should be 6 digits.",
      consent: i.consent ? "" : "Please agree so we can contact you."
    };
  }
  renderVals() {
    const i = this.state, l = i.f, s = (a) => Math.round(a).toLocaleString("en-IN"), d = this.props.tariff ?? 8, m = Math.max(1, Math.round(l.bill / d / 120 * 2) / 2), F = Math.min(m * 120 * d, l.bill * 0.95), f = [
      { id: "home", label: "Home", hint: "Independent house or villa", icon: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" },
      { id: "society", label: "Housing society", hint: "Apartments, common areas", icon: "M4 21V5h8v16M12 21V9h8v12M7 9h2M7 13h2M7 17h2M15 13h2M15 17h2" },
      { id: "commercial", label: "Commercial", hint: "Office, shop, school, hotel", icon: "M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M9 17h6" },
      { id: "industrial", label: "Industrial", hint: "Factory, warehouse, shed", icon: "M2 21V10l6 4V10l6 4V6h8v15zM6 18h2M11 18h2M16 18h2" },
      { id: "farm", label: "Farm or land", hint: "Ground-mount, solar pumps", icon: "M12 22V12M12 12C12 7 8 4 3 4c0 5 4 8 9 8zM12 12c0-4 3-7 8-7 0 4-3 7-8 7z" }
    ], g = [{ id: "rcc", label: "RCC / concrete" }, { id: "tin", label: "Metal sheet" }, { id: "tile", label: "Tiled" }, { id: "ground", label: "Open ground" }], v = ["Battery backup", "Financing / EMI", "Subsidy assistance", "Annual maintenance"], x = this.errors(), c = (a) => i.tried ? x[a] : "", y = f.find((a) => a.id === l.ptype).label, w = ["Property", "Energy use", "Contact", "Review"], k = !x.name && !x.phone && !x.email && !x.pin && !x.consent, E = (a) => () => this.setState({ step: a, dir: a < i.step ? -1 : 1, tried: !1 });
    return {
      hdrClass: "hdr" + (i.hide ? " hide" : "") + (i.scrolled ? " shadow" : ""),
      menuOpen: i.menuOpen,
      burgerPath: i.menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16",
      toggleMenu: () => this.setState({ menuOpen: !i.menuOpen }),
      magnet: this.magnet,
      unmagnet: this.unmagnet,
      h1: ["Get", "your", "free", "solar", "quote"].map((a, r) => ({ w: a, d: (0.08 * r).toFixed(2) + "s" })),
      f: l,
      dirCls: i.dir > 0 ? "inFwd" : "inBack",
      is1: !i.done && i.step === 1,
      is2: !i.done && i.step === 2,
      is3: !i.done && i.step === 3,
      is4: !i.done && i.step === 4,
      done: i.done,
      notDone: !i.done,
      stepNo: i.step,
      isFirst: i.step === 1,
      backOpacity: i.step === 1 ? 0.4 : 1,
      lineW: (i.step - 1) / 3 * 100 + "%",
      steps: w.map((a, r) => {
        const p = r + 1, h = p < i.step, u = p === i.step;
        return { n: p, label: a, done: h, notDone: !h, current: u ? "step" : void 0, bg: h ? "#157347" : "#FFFFFF", ring: h || u ? "#157347" : "#DFE5E2", fg: u ? "#157347" : "#5C6A71", weight: u ? 700 : 600, text: p <= i.step ? "#16232A" : "#5C6A71" };
      }),
      props: f.map((a, r) => {
        const p = l.ptype === a.id;
        return Object.assign({}, a, { on: p, delay: (0.05 * r).toFixed(2) + "s", border: p ? "#157347" : "#E1E7E4", bg: p ? "#F0F8F3" : "#FFFFFF", iconBg: p ? "#157347" : "#F3F6F4", iconFg: p ? "#FFFFFF" : "#157347", pick: () => this.setF({ ptype: a.id }) });
      }),
      billFmt: s(l.bill),
      billPct: ((l.bill - 1e3) / 99e3 * 100).toFixed(1) + "%",
      onBill: (a) => this.setF({ bill: Number(a.target.value) }),
      kw: m.toFixed(1),
      saveFmt: s(F),
      propLabel: y,
      roofs: g.map((a) => {
        const r = l.roof === a.id;
        return { id: a.id, label: a.label, on: r, border: r ? "#157347" : "#C9D2CE", bg: r ? "#157347" : "#FFFFFF", fg: r ? "#FFFFFF" : "#16232A", pick: () => this.setF({ roof: a.id }) };
      }),
      extras: v.map((a) => {
        const r = l.extras.indexOf(a) >= 0;
        return { label: a, on: r, border: r ? "#157347" : "#C9D2CE", bg: r ? "#F0F8F3" : "#FFFFFF", toggle: () => this.setF({ extras: r ? l.extras.filter((p) => p !== a) : l.extras.concat([a]) }) };
      }),
      onName: (a) => this.setF({ name: a.target.value }),
      onPhone: (a) => this.setF({ phone: a.target.value.replace(/[^\d ]/g, "").slice(0, 12) }),
      onEmail: (a) => this.setF({ email: a.target.value }),
      onPin: (a) => this.setF({ pin: a.target.value.replace(/\D/g, "").slice(0, 6) }),
      onTime: (a) => this.setF({ time: a.target.value }),
      onConsent: (a) => this.setF({ consent: a.target.checked }),
      err: { name: c("name"), phone: c("phone"), email: c("email"), pin: c("pin"), consent: c("consent"), nameBad: !!c("name"), phoneBad: !!c("phone"), emailBad: !!c("email"), pinBad: !!c("pin") },
      review: [
        { k: "Property", v: y, step: 1 },
        { k: "Monthly bill", v: "\u20B9" + s(l.bill) + " \xB7 about " + m.toFixed(1) + " kW", step: 2 },
        { k: "Roof or site", v: g.find((a) => a.id === l.roof).label, step: 2 },
        { k: "Interested in", v: l.extras.length ? l.extras.join(", ") : "Solar only", step: 2 },
        { k: "Name", v: l.name, step: 3 },
        { k: "Phone", v: l.phone, step: 3 },
        { k: "Email", v: l.email, step: 3 },
        { k: "PIN code and call time", v: l.pin + " \xB7 " + l.time, step: 3 }
      ].map((a, r) => Object.assign({}, a, { delay: (0.05 * r).toFixed(2) + "s", editLabel: "Edit " + a.k, edit: E(a.step) })),
      back: () => {
        i.step > 1 && this.setState({ step: i.step - 1, dir: -1, tried: !1 });
      },
      next: () => {
        if (!i.sending) {
          if (i.step === 3 && !k) {
            this.setState({ tried: !0, shake: i.shake + 1 });
            return;
          }
          if (i.step < 4) {
            this.setState({ step: i.step + 1, dir: 1, tried: !1 });
            return;
          }
          this.setState({ sending: !0 }), this.sendT = setTimeout(() => this.setState({ sending: !1, done: !0, ref: "HSC-" + Math.floor(1e5 + Math.random() * 9e5) }), 1200);
        }
      },
      nextLabel: i.step === 4 ? i.sending ? "Sending\u2026" : "Submit Request" : "Continue",
      sending: i.sending,
      nextShake: i.shake > 0 && i.tried ? "shake" : "",
      shakeKey: "k" + i.shake,
      raysList: Array.from({ length: 12 }, (a, r) => ({ a: r * 30 + "deg", d: (0.2 + r % 3 * 0.05).toFixed(2) + "s" })),
      firstName: l.name.trim().split(" ")[0] || "there",
      ref: i.ref,
      timeLower: l.time.split(" ")[0].toLowerCase(),
      restart: () => this.setState(Object.assign(this.fresh(), { menuOpen: !1 }))
    };
  }
}
const z = { tariff: 8 };
C(e(b, z), document.getElementById("app"));
export {
  b as Component,
  z as defaults,
  e as h
};
