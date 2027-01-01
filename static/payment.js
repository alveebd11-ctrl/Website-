/* ===== আপনার তথ্য এখানে বসান ===== */
const PAY = {
  amount: 200,
  invoice: "zinf_inv" + Math.floor(100000 + Math.random() * 900000),
  telegram: "https://t.me/ALVEE_BD",
  logo: "https://raw.githubusercontent.com/alveebd11-ctrl/Website-/refs/heads/main/Picsart_26-12-29_23-46-29-199.png",
    numbers: window.PAY_NUMBERS || { bKash: "", Nagad: "", Rocket: "", Upay: "" }
};
(function () {
 
    const colors = { bKash: "#e2136e", Nagad: "#ee1c25", Rocket: "#8c3494", Upay: "#0a3d91" };
  const tile = {
    bKash: `<img src="${IMG.bKash}" alt=""><b style="color:#e2136e">bKash</b>`,
    Nagad: `<img src="${IMG.Nagad}" alt="Nagad">`,
    Rocket: `<img src="${IMG.Rocket}" alt="Rocket">`,
    Upay: `<b style="color:#0a3d91;font-size:26px">উপায়</b>`
  };
  const css = document.createElement("style");
  css.textContent = `
  .pay-bg{position:fixed;inset:0;z-index:9999;background:#000b;backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:14px}
  .pay-bg.on{display:flex}
  .pay-bg *{box-sizing:border-box}
  .pay-bg [hidden]{display:none!important}
  .pay{position:relative;width:100%;max-width:400px;max-height:94vh;overflow:auto;padding:20px 18px;border-radius:26px;border:1.5px solid #ff1f7a;background:linear-gradient(165deg,#48072a,#250316 35%,#1b0310);color:#fff;font-family:'Hind Siliguri',system-ui,sans-serif;text-align:center;box-shadow:0 0 40px #ff1f7a66}
  .pay button{font-family:inherit;cursor:pointer}
  .pay .x{position:absolute;right:10px;top:10px;width:34px;height:34px;border-radius:50%;border:1px solid #ff1f7a88;background:#0005;color:#fff;font-size:22px;line-height:1}
  .pay .head{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 14px;text-align:left}
  .pay .head img{width:60px;height:60px;object-fit:contain}
  .pay .head b{display:block;font-size:30px;line-height:1}
  .pay .head span{color:#ff1f7a;font-size:17px;letter-spacing:1px}
  .pay .card{border:1px solid #c2125f;border-radius:16px;padding:12px;margin-bottom:12px;background:#ffffff08}
  .pay .card b{font-size:18px}.pay .card small{display:block;color:#d9c3ce;font-size:13px}
  .pay .inv{border-color:#ff7a00;background:linear-gradient(100deg,#ff1f7a1f,#ff7a0033)}
  .pay .inv button{background:none;border:0;color:#ff4d9a;font-size:18px;margin-left:8px}
  .pay .title{font-weight:700;margin:14px 0 10px}
  .pay .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .pay .m{height:78px;display:flex;align-items:center;justify-content:center;gap:6px;padding:6px;border-radius:14px;border:3px solid #ff1f7a55;background:#fff;font-size:22px}
  .pay .m img{max-height:100%;max-width:100%}
  .pay .m[data-m=bKash] img{max-height:44px}
  .pay .m.sel{border-color:#ff1f7a;box-shadow:0 0 16px #ff1f7a}
  .pay .num{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px;padding:10px 12px;border-radius:12px;background:#12030a;font-weight:700;text-align:left}
  .pay .copy{border:0;border-radius:8px;background:#ff1f7a;color:#fff;padding:6px 14px;font-weight:700}
  .pay label{display:block;text-align:left;margin:12px 0 5px;font-size:14px;color:#e6d3dc}
  .pay input[type=text]{width:100%;padding:11px;border-radius:12px;border:1px solid #6b2a48;background:#12030a;color:#fff;font-size:16px}
  .pay .drop{width:100%;border:2px dashed #ff1f7a;border-radius:12px;padding:12px;background:none;color:#fff;font-size:15px}
  .pay .drop img{max-width:100%;max-height:150px;display:block;margin:auto}
  .pay .support{display:flex;align-items:center;gap:12px;margin:14px 0;padding:11px 18px;border:1px solid #c2125f;border-radius:40px;color:#fff;text-decoration:none;text-align:left}
  .pay .support i{font-style:normal;font-size:28px}.pay .support small{display:block;color:#d9c3ce}
  .pay .support em{margin-left:auto;font-style:normal;font-size:26px}
  .pay .amt{font-size:15px;color:#e6d3dc;margin-bottom:8px}.pay .amt b{font-size:28px;color:#ffc85c;margin-left:6px}
  .pay .send{width:100%;padding:15px;border:0;border-radius:14px;color:#fff;font-size:18px;font-weight:700;background:linear-gradient(90deg,#ff0f6c,#ea1fd0,#ff7a00)}
  .pay .msg{margin-top:8px;font-size:14px;color:#ffd166}.pay .msg:empty{display:none}
  .pay .safe{margin-top:12px;font-size:13px;color:#c9aebb}
  .pay:not(.pay2) .num,.pay:not(.pay2) label,.pay:not(.pay2) .drop,.pay:not(.pay2) input[type=text],.pay:not(.pay2) .inv{display:none!important}`;
  document.head.appendChild(css);

  const bg = document.createElement("div");
  bg.className = "pay-bg";
  bg.innerHTML = `<div class="pay" role="dialog" aria-modal="true" aria-label="Payment">
    <button class="x" aria-label="Close">×</button>
    <div class="head"><img src="${PAY.logo}" alt="Alvee logo"><div><b>Alvee</b><span>Community</span></div></div>
    <div class="card"><b>🛡️ Secure Payment Gateway</b><small>Fast • Safe • Trusted</small></div>
    <div class="card inv"><small>Invoice ID:</small><b>${PAY.invoice}</b><button class="ci" aria-label="Copy invoice ID">📋</button></div>
    <div class="title">Choose Your Payment Method</div>
    <div class="grid">${Object.keys(tile).map(n => `<button class="m" data-m="${n}" aria-label="${n}">${tile[n]}</button>`).join("")}</div>
    <div class="num"><span></span><button class="copy">Copy</button></div>
    <label>Transaction ID</label><input type="text" placeholder="Enter your TrxID">
    <label>Payment screenshot</label>
    <button class="drop">📷 Tap to choose from gallery</button><input type="file" accept="image/*" hidden>
    <a class="support" href="${PAY.telegram}" target="_blank" rel="noopener"><i>🎧</i><div><b>Contact Support</b><small>Need Help? We're here!</small></div><em>›</em></a>
    <div class="amt">Amount<b>৳${PAY.amount}</b></div>
    <button class="send">🛡️ Pay Securely →</button>
    <div class="msg"></div>
    <div class="safe">🔒 Your information is safe with us</div></div>`;
  document.body.appendChild(bg);

  const $ = s => bg.querySelector(s);
  const trx = $("input[type=text]"), file = $("input[type=file]"), msg = $(".msg");
  let method = "bKash";
  function pick(m) {
    method = m;
    bg.querySelectorAll("[data-m]").forEach(b => b.classList.toggle("sel", b.dataset.m === m));
    $(".num span").textContent = PAY.numbers[m] ? `${m}: ${PAY.numbers[m]}` : "Number not added yet";
    $(".num span").style.color = PAY.numbers[m] ? "#fff" : "#c9aebb";
    $(".copy").hidden = !PAY.numbers[m];
  }
  pick(method);
  const copy = t => navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject();
  bg.querySelectorAll("[data-m]").forEach(b => b.onclick = () => pick(b.dataset.m));
  $(".copy").onclick = () => copy(PAY.numbers[method]).then(() => msg.textContent = "Number copied", () => msg.textContent = "Could not copy. Write down the number.");
  $(".ci").onclick = () => copy(PAY.invoice).then(() => msg.textContent = "Invoice ID copied", () => msg.textContent = "Could not copy the invoice ID");
  $(".drop").onclick = () => file.click();
  file.onchange = () => {
    const f = file.files[0];
    if (f) $(".drop").innerHTML = `<img src="${URL.createObjectURL(f)}" alt="Screenshot">`;
  };
    $(".send").onclick = () => {
    if (method === "bKash") bg.querySelector('[data-m="bKash"]').click();
    else msg.textContent = method + " পেমেন্ট এখনো চালু হয়নি";
  };
  const close = () => bg.classList.remove("on");
  $(".x").onclick = close;
  bg.addEventListener("click", e => { if (e.target === bg) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  // এই জায়গাগুলোতে চাপ দিলে পপ-আপ খুলবে
  document.querySelectorAll("[data-go]:not(.tg .btn), .hero .play, .pv .shot, .vid").forEach(el => {
    el.style.cursor = "pointer";
    el.onclick = () => { msg.textContent = ""; bg.classList.add("on"); };
  });
})();
/* ===== bKash পপ-আপ (add-on) =====
   ফাইলের একদম শেষে, শেষ  })();  লাইনের পরে পেস্ট করুন */
(function () {
  const copy = t => navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject();
  const css2 = document.createElement("style");
  css2.textContent = `
  .pay2 h3{margin:4px 0 2px;font-size:21px}
  .pay2 .sub{margin:0 0 14px;font-size:14px;color:#d9c3ce}
  .pay2 .brand{display:flex;justify-content:center;align-items:center;margin:4px auto 10px;padding:6px 18px;width:max-content;border-radius:12px;background:#fff;color:#e2136e;font-size:22px;font-weight:700}
  .pay2 .brand img{height:34px;margin-right:6px}
  .pay2 .box{display:flex;align-items:center;gap:12px;margin-bottom:10px;padding:12px;border:1px solid #c2125f;border-radius:16px;background:#ffffff08;text-align:left}
  .pay2 .ic{flex:none;width:46px;height:46px;display:flex;align-items:center;justify-content:center;border-radius:12px;background:#ff1f7a;font-size:22px;font-weight:700}
  .pay2 .info{flex:1;min-width:0}
  .pay2 .info small{display:block;font-size:13px;color:#d9c3ce}
  .pay2 .info b{display:block;font-size:22px;overflow-wrap:anywhere}
  .pay2 .info b.gold{color:#ffc85c}
  .pay2 .drop{margin-bottom:12px}
  .pay2 .dial{display:block;margin:4px 0 14px;padding:14px;border-radius:14px;border:3px solid #ff1f7a;background:#fff;color:#e2136e;font-size:19px;font-weight:700;text-decoration:none;box-shadow:0 0 16px #ff1f7a}
  .pay2 .rules{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 14px;padding:0;list-style:none;text-align:left;counter-reset:s}
  .pay2 .rules li{counter-increment:s;display:flex;align-items:center;gap:8px;padding:8px;border:1px solid #c2125f;border-radius:14px;background:#ffffff08;font-size:13px}
  .pay2 .rules li::before{content:counter(s);flex:none;width:24px;height:24px;line-height:24px;text-align:center;border-radius:50%;background:#fff;color:#e2136e;font-weight:700}
  .pay2 .rules li:last-child{grid-column:1/-1}
  .pay2 .rules em{font-style:normal;color:#ffc85c;font-weight:700}`;
  document.head.appendChild(css2);

  const num = PAY.numbers.bKash;
  const bk = document.createElement("div");
  bk.className = "pay-bg";
  bk.style.zIndex = 10000;
  bk.innerHTML = `<div class="pay pay2" role="dialog" aria-modal="true" aria-label="bKash Payment">
    <button class="x" aria-label="Close">×</button>
    <div class="brand">${typeof IMG !== "undefined" ? `<img src="${IMG.bKash}" alt="">` : ""}bKash</div>
    <h3>বিকাশের মাধ্যমে পেমেন্ট করুন</h3>
    <p class="sub">নিচের তথ্য অনুযায়ী পেমেন্ট সম্পন্ন করুন</p>

    <div class="box"><span class="ic">📞</span>
      <div class="info"><small>পেমেন্ট নাম্বার (bKash)</small><b>${num || "Number not added yet"}</b></div>
      <button class="copy c-num" ${num ? "" : "hidden"}>Copy</button></div>

    <div class="box"><span class="ic">💰</span>
      <div class="info"><small>পেমেন্ট অ্যামাউন্ট</small><b class="gold">৳${PAY.amount}</b></div>
      <button class="copy c-amt">Copy</button></div>

    <div class="box"><span class="ic">#</span>
      <div class="info"><input type="text" class="t2" placeholder="এখানে Transaction ID লিখুন" aria-label="Transaction ID"></div></div>

    <button class="drop d2">📷 Screenshot পাঠান (gallery থেকে বাছুন)</button>
    <input type="file" class="f2" accept="image/*" hidden>

    <a class="dial" href="tel:*247%23">📞 *247# ডায়াল করুন ›</a>

    <div class="title">পেমেন্ট করার নিয়ম</div>
    <ol class="rules">
      <li><span><em>*247#</em> ডায়াল করুন</span></li>
      <li><span><em>Send Money</em> নির্বাচন করুন</span></li>
      <li><span>উপরের নাম্বারে টাকা পাঠান</span></li>
      <li><span>টাকার পরিমাণ: <em>৳${PAY.amount}</em> দিন</span></li>
      <li><span><em>Transaction ID</em> কপি করুন</span></li>
      <li><span>উপরের বক্সে Transaction ID দিন</span></li>
      <li><span>পেমেন্টের স্ক্রিনশট যোগ করে VERIFY করুন</span></li>
    </ol>

    <button class="send v2">✔ VERIFY</button>
    <div class="msg m2"></div></div>`;
  document.body.appendChild(bk);

  const q = s => bk.querySelector(s);
  const say = t => q(".m2").textContent = t;
  const doCopy = (t, label) => copy(t).then(() => say(label + " copied"), () => say("Could not copy. Write it down."));
  q(".c-num").onclick = () => doCopy(num, "Number");
  q(".c-amt").onclick = () => doCopy(String(PAY.amount), "Amount");
  q(".d2").onclick = () => q(".f2").click();
  q(".f2").onchange = () => {
    const f = q(".f2").files[0];
    if (f) q(".d2").innerHTML = `<img src="${URL.createObjectURL(f)}" alt="Screenshot">`;
  };
  q(".v2").onclick = () => {
    const id = q(".t2").value.trim();
    if (!id || !q(".f2").files.length) { say("Transaction ID দিন এবং screenshot যোগ করুন"); return; }
    copy(`${PAY.invoice} | bKash | ৳${PAY.amount} | TrxID: ${id}`).catch(() => {});
    q(".m2").innerHTML = `এখনো পাঠানো হয়নি। Telegram-এ তথ্যটি paste করে <b>screenshot পাঠান</b>।<br><a href="${PAY.telegram}" target="_blank" rel="noopener" style="color:#6ef0b0">Open Telegram</a>`;
    q(".m2").scrollIntoView({ block: "nearest" });
  };

  // bKash লোগোতে ক্লিক করলে খুলবে
  document.addEventListener("click", e => {
    if (e.target.closest('.pay [data-m="bKash"]')) { say(""); bk.classList.add("on"); }
  });
  const close2 = () => bk.classList.remove("on");
  bk.addEventListener("click", e => { if (e.target === bk || e.target.closest(".x")) close2(); });
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && bk.classList.contains("on")) { e.stopPropagation(); close2(); }
  }, true);
})();
/* ===== Nagad পপ-আপ (add-on) =====
   ফাইলের একদম শেষে, bKash add-on-এর পরে পেস্ট করুন */
(function () {
  const copy = t => navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject();
  const css3 = document.createElement("style");
  css3.textContent = `
  .pay.pay3{border-color:#f7941d;background:linear-gradient(165deg,#d4141c,#a80c12 45%,#6e060a);box-shadow:0 0 40px #ee1c2588}
  .pay3 .brand{color:#ee1c25}
  .pay3 .sub,.pay3 .info small{color:#ffe3d6}
  .pay3 .x{border-color:#ffffff88}
  .pay3 .box,.pay3 .rules li{border-color:#ffffff40;background:#ffffff14}
  .pay3 .ic{background:#f7941d}
  .pay.pay3 .copy{background:#fff;color:#c4121a}
  .pay.pay3 input[type=text]{background:#fff;color:#222;border-color:#f7941d}
  .pay.pay3 .drop{border-color:#ffc85c}
  .pay3 .dial{border-color:#f7941d;color:#c4121a;box-shadow:0 0 16px #f7941d}
  .pay3 .rules{grid-template-columns:1fr 1fr}
  .pay3 .rules li{font-size:11px;line-height:1.35;padding:5px 6px;gap:6px}
  .pay3 .rules li::before{color:#c4121a;width:18px;height:18px;line-height:18px}
  .pay3 .rules em{color:#ffe08a}
  .pay.pay3 .send{background:linear-gradient(90deg,#f7941d,#ee1c25);border:1px solid #fff6}`;
  document.head.appendChild(css3);

  const num = PAY.numbers.Nagad;
  const ng = document.createElement("div");
  ng.className = "pay-bg";
  ng.style.zIndex = 10000;
  ng.innerHTML = `<div class="pay pay2 pay3" role="dialog" aria-modal="true" aria-label="Nagad Payment">
    <button class="x" aria-label="Close">×</button>
    <div class="brand">${typeof IMG !== "undefined" ? `<img src="${IMG.Nagad}" alt="Nagad">` : "Nagad"}</div>
    <h3>নগদের মাধ্যমে পেমেন্ট করুন</h3>
    <p class="sub">নিচের তথ্য অনুযায়ী পেমেন্ট সম্পন্ন করুন</p>

    <div class="box"><span class="ic">📞</span>
      <div class="info"><small>পেমেন্ট নাম্বার (Nagad)</small><b>${num || "Number not added yet"}</b></div>
      <button class="copy c-num" ${num ? "" : "hidden"}>Copy</button></div>

    <div class="box"><span class="ic">💰</span>
      <div class="info"><small>টাকার পরিমাণ</small><b class="gold">৳${PAY.amount}</b></div>
      <button class="copy c-amt">Copy</button></div>

    <div class="box"><span class="ic">#</span>
      <div class="info"><input type="text" class="t2" placeholder="ট্রান্সজেকশন আইডি দিন" aria-label="Transaction ID"></div></div>

    <button class="drop d2">📷 Screenshot পাঠান (gallery থেকে বাছুন)</button>
    <input type="file" class="f2" accept="image/*" hidden>

    <a class="dial" href="tel:*167%23">📞 *167# ডায়াল করুন</a>

    <div class="title">পেমেন্ট করার নিয়ম</div>
    <ol class="rules">
      <li><span><em>*167#</em> ডায়াল করে আপনার NAGAD মোবাইল মেনুতে যান অথবা NAGAD অ্যাপে যান।</span></li>
      <li><span><em>"Send Money"</em> -এ ক্লিক করুন।</span></li>
      <li><span>প্রাপক নম্বর হিসেবে এই নম্বরটি লিখুনঃ <em>${num || "Number not added yet"}</em></span></li>
      <li><span>টাকার পরিমাণঃ <em>৳${PAY.amount}</em></span></li>
      <li><span>নিশ্চিত করতে এখন আপনার NAGAD মোবাইল মেনু পিন লিখুন।</span></li>
      <li><span>সবকিছু ঠিক থাকলে, আপনি NAGAD থেকে একটি নিশ্চিতকরণ বার্তা পাবেন।</span></li>
      <li><span>এখন উপরের বক্সে আপনার <em>Transaction ID</em> দিন এবং নিচের <em>VERIFY</em> বাটনে ক্লিক করুন।</span></li>
    </ol>

    <button class="send v2">VERIFY</button>
    <div class="msg m2"></div></div>`;
  document.body.appendChild(ng);

  const q = s => ng.querySelector(s);
  const say = t => q(".m2").textContent = t;
  const doCopy = (t, label) => copy(t).then(() => say(label + " copied"), () => say("Could not copy. Write it down."));
  q(".c-num").onclick = () => doCopy(num, "Number");
  q(".c-amt").onclick = () => doCopy(String(PAY.amount), "Amount");
  q(".d2").onclick = () => q(".f2").click();
  q(".f2").onchange = () => {
    const f = q(".f2").files[0];
    if (f) q(".d2").innerHTML = `<img src="${URL.createObjectURL(f)}" alt="Screenshot">`;
  };
  q(".v2").onclick = () => {
    const id = q(".t2").value.trim();
    if (!id || !q(".f2").files.length) { say("Transaction ID দিন এবং screenshot যোগ করুন"); return; }
    copy(`${PAY.invoice} | Nagad | ৳${PAY.amount} | TrxID: ${id}`).catch(() => {});
    q(".m2").innerHTML = `এখনো পাঠানো হয়নি। Telegram-এ তথ্যটি paste করে <b>screenshot পাঠান</b>।<br><a href="${PAY.telegram}" target="_blank" rel="noopener" style="color:#fff">Open Telegram</a>`;
    q(".m2").scrollIntoView({ block: "nearest" });
  };

  // Nagad লোগো, অথবা Nagad সিলেক্ট রেখে Pay Securely চাপলে খুলবে
  document.addEventListener("click", e => {
    const logo = e.target.closest('.pay [data-m="Nagad"]');
    const pay = e.target.closest(".pay:not(.pay2) .send");
    if (logo || (pay && pay.closest(".pay").querySelector('[data-m="Nagad"].sel'))) {
      if (pay) pay.closest(".pay").querySelector(".msg").textContent = "";
      say(""); ng.classList.add("on");
    }
  });
  const close3 = () => ng.classList.remove("on");
  ng.addEventListener("click", e => { if (e.target === ng || e.target.closest(".x")) close3(); });
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && ng.classList.contains("on")) { e.stopPropagation(); close3(); }
  }, true);
})();
/* ===== Nagad ভাষা বাটন (add-on) =====
   ফাইলের একদম শেষে, Nagad add-on-এর পরে পেস্ট করুন */
(function () {
  const box = document.querySelector(".pay3");
  if (!box) return;
  const style = document.createElement("style");
  style.textContent = `
  .pay3 .lang{position:absolute;left:10px;top:11px;display:grid;grid-template-columns:54px 54px;padding:3px;border-radius:30px;border:1px solid #ffd27a;background:linear-gradient(180deg,#5c0307,#8f0a10);box-shadow:0 4px 12px #0007,inset 0 1px 4px #0009}
  .pay3 .lang::before{content:"";position:absolute;top:3px;bottom:3px;left:3px;width:54px;border-radius:30px;background:linear-gradient(135deg,#fff3c4,#ffc85c 55%,#f7941d);box-shadow:0 2px 6px #0008;transition:transform .25s}
  .pay3 .lang:has([data-l=en].on)::before{transform:translateX(54px)}
  .pay.pay3 .lang button{position:relative;border:0;background:none;color:#ffe3d6;padding:6px 0;font-size:12px;font-weight:700;transition:color .25s}
  .pay.pay3 .lang button.on{color:#7a0509}`;
  document.head.appendChild(style);

  const sw = document.createElement("div");
  sw.className = "lang";
  sw.innerHTML = `<button data-l="bn" class="on">বাংলা</button><button data-l="en">EN</button>`;
  box.appendChild(sw);

  const all = s => [...box.querySelectorAll(s)];
  const els = [...all("h3, .sub, .info small, .dial, .title"), ...all(".rules li span")];
  const bn = els.map(e => e.innerHTML);
  const num = PAY.numbers.Nagad || "Number not added yet";
  const en = [
    "Pay with Nagad",
    "Complete your payment using the details below",
    "Payment number (Nagad)",
    "Amount",
    "📞 Dial *167#",
    "How to pay",
    "Dial <em>*167#</em> to open your NAGAD mobile menu, or open the NAGAD app.",
    'Tap <em>"Send Money"</em>.',
    `Enter this number as the recipient: <em>${num}</em>`,
    `Amount: <em>৳${PAY.amount}</em>`,
    "To confirm, enter your NAGAD mobile menu PIN.",
    "If everything is correct, you will get a confirmation message from NAGAD.",
    "Now enter your <em>Transaction ID</em> in the box above and tap <em>VERIFY</em> below."
  ];
  const input = box.querySelector(".t2"), drop = box.querySelector(".d2"), msg = box.querySelector(".m2");
  let lang = "bn";

  function set(l) {
    lang = l;
    els.forEach((e, i) => e.innerHTML = l === "en" ? en[i] : bn[i]);
    input.placeholder = l === "en" ? "Enter Transaction ID" : "ট্রান্সজেকশন আইডি দিন";
    if (!drop.querySelector("img")) drop.textContent = l === "en" ? "📷 Upload screenshot (choose from gallery)" : "📷 Screenshot পাঠান (gallery থেকে বাছুন)";
    msg.textContent = "";
    sw.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.l === l));
  }
  sw.querySelectorAll("button").forEach(b => b.onclick = () => set(b.dataset.l));

  const verify = box.querySelector(".v2"), old = verify.onclick;
  verify.onclick = () => {
    old();
    if (lang !== "en") return;
    if (!input.value.trim() || !box.querySelector(".f2").files.length) msg.textContent = "Enter your Transaction ID and add the screenshot";
    else msg.innerHTML = `Not sent yet. Paste the details in Telegram and <b>send the screenshot</b>.<br><a href="${PAY.telegram}" target="_blank" rel="noopener" style="color:#fff">Open Telegram</a>`;
  };
})();
/* ===== bKash ভাষা বাটন (add-on) =====
   ফাইলের একদম শেষে পেস্ট করুন */
(function () {
  const box = document.querySelector(".pay2:not(.pay3)");
  if (!box) return;
  const style = document.createElement("style");
  style.textContent = `
  .pay2 .lang-bk{position:absolute;left:10px;top:11px;display:grid;grid-template-columns:54px 54px;padding:3px;border-radius:30px;border:1px solid #ff1f7a;background:linear-gradient(180deg,#16020c,#3a0521);box-shadow:0 4px 12px #0007,inset 0 1px 4px #0009}
  .pay2 .lang-bk::before{content:"";position:absolute;top:3px;bottom:3px;left:3px;width:54px;border-radius:30px;background:linear-gradient(135deg,#ff0f6c,#ea1fd0);box-shadow:0 0 10px #ff1f7a;transition:transform .25s}
  .pay2 .lang-bk:has([data-l=en].on)::before{transform:translateX(54px)}
  .pay.pay2 .lang-bk button{position:relative;border:0;background:none;color:#d9c3ce;padding:6px 0;font-size:12px;font-weight:700;transition:color .25s}
  .pay.pay2 .lang-bk button.on{color:#fff}`;
  document.head.appendChild(style);

  const sw = document.createElement("div");
  sw.className = "lang-bk";
  sw.innerHTML = `<button data-l="bn" class="on">বাংলা</button><button data-l="en">EN</button>`;
  box.appendChild(sw);

  const all = s => [...box.querySelectorAll(s)];
  const els = [...all("h3, .sub, .info small, .dial, .title"), ...all(".rules li span")];
  const bn = els.map(e => e.innerHTML);
  const en = [
    "Pay with bKash",
    "Complete your payment using the details below",
    "Payment number (bKash)",
    "Payment amount",
    "📞 Dial *247# ›",
    "How to pay",
    "Dial <em>*247#</em>",
    "Select <em>Send Money</em>",
    "Send money to the number above",
    `Enter the amount: <em>৳${PAY.amount}</em>`,
    "Copy the <em>Transaction ID</em>",
    "Enter the Transaction ID in the box above",
    "Add the payment screenshot and tap VERIFY"
  ];
  const input = box.querySelector(".t2"), drop = box.querySelector(".d2"), msg = box.querySelector(".m2");
  let lang = "bn";

  function set(l) {
    lang = l;
    els.forEach((e, i) => e.innerHTML = l === "en" ? en[i] : bn[i]);
    input.placeholder = l === "en" ? "Enter Transaction ID" : "এখানে Transaction ID লিখুন";
    if (!drop.querySelector("img")) drop.textContent = l === "en" ? "📷 Upload screenshot (choose from gallery)" : "📷 Screenshot পাঠান (gallery থেকে বাছুন)";
    msg.textContent = "";
    sw.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.l === l));
  }
  sw.querySelectorAll("button").forEach(b => b.onclick = () => set(b.dataset.l));

  const verify = box.querySelector(".v2"), old = verify.onclick;
  verify.onclick = () => {
    old();
    if (lang !== "en") return;
    if (!input.value.trim() || !box.querySelector(".f2").files.length) msg.textContent = "Enter your Transaction ID and add the screenshot";
    else msg.innerHTML = `Not sent yet. Paste the details in Telegram and <b>send the screenshot</b>.<br><a href="${PAY.telegram}" target="_blank" rel="noopener" style="color:#6ef0b0">Open Telegram</a>`;
  };
})();
/* ===== Rocket পপ-আপ (add-on) =====
   ফাইলের একদম শেষে পেস্ট করুন */
(function () {
  const copy = t => navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject();
  const css = document.createElement("style");
  css.textContent = `
  .pay.pay4{border-color:#c86bd8;background:linear-gradient(165deg,#8c3494,#5a1a66 45%,#2b0833);box-shadow:0 0 40px #8c3494aa}
  .pay4 .brand{color:#8c3494}
  .pay4 .sub,.pay4 .info small{color:#ecd3f0}
  .pay4 .x{border-color:#ffffff88}
  .pay4 .box,.pay4 .rules li{border-color:#ffffff40;background:#ffffff14}
  .pay4 .ic{background:#a93fb4}
  .pay.pay4 .copy{background:#fff;color:#7a2383}
  .pay.pay4 input[type=text]{background:#fff;color:#222;border-color:#c86bd8}
  .pay.pay4 .drop{border-color:#e9a8f2}
  .pay4 .dial{border-color:#c86bd8;color:#7a2383;box-shadow:0 0 16px #c86bd8}
  .pay4 .rules li{font-size:12px;line-height:1.4}
  .pay4 .rules li::before{color:#7a2383}
  .pay.pay4 .send{background:linear-gradient(90deg,#8c3494,#d04fdc);border:1px solid #fff6}
  .pay4 .lang4{position:absolute;left:10px;top:11px;display:grid;grid-template-columns:54px 54px;padding:3px;border-radius:30px;border:1px solid #e9a8f2;background:#2b0833;box-shadow:0 4px 12px #0007,inset 0 1px 4px #0009}
  .pay4 .lang4::before{content:"";position:absolute;top:3px;bottom:3px;left:3px;width:54px;border-radius:30px;background:linear-gradient(135deg,#fff,#e9a8f2);transition:transform .25s}
  .pay4 .lang4:has([data-l=en].on)::before{transform:translateX(54px)}
  .pay.pay4 .lang4 button{position:relative;border:0;background:none;color:#ecd3f0;padding:6px 0;font-size:12px;font-weight:700}
  .pay.pay4 .lang4 button.on{color:#5a1a66}`;
  document.head.appendChild(css);

  const num = PAY.numbers.Rocket, amt = PAY.amount;
  const text = {
    bn: {
      title: "রকেটের মাধ্যমে পেমেন্ট করুন", sub: "নিচের তথ্য অনুযায়ী পেমেন্ট সম্পন্ন করুন",
      numL: "পেমেন্ট নাম্বার (Rocket)", amtL: "পেমেন্ট অ্যামাউন্ট", ph: "এখানে Transaction ID লিখুন",
      drop: "📷 Screenshot পাঠান (gallery থেকে বাছুন)", dial: "📞 *322# ডায়াল করুন ›", how: "পেমেন্ট করার নিয়ম",
      need: "Transaction ID দিন এবং screenshot যোগ করুন",
      done: "এখনো পাঠানো হয়নি। Telegram-এ তথ্যটি paste করে <b>screenshot পাঠান</b>।",
      steps: ["<em>*322#</em> ডায়াল করুন অথবা Rocket অ্যাপ খুলুন", "<em>Send Money</em> নির্বাচন করুন", "উপরের Rocket নাম্বারটি দিন", `টাকার পরিমাণ <em>৳${amt}</em> দিন`, "Rocket PIN দিয়ে পেমেন্ট নিশ্চিত করুন", "SMS থেকে <em>Transaction ID</em> কপি করুন", "উপরের বক্সে Transaction ID দিন, screenshot যোগ করে <em>VERIFY</em> করুন"]
    },
    en: {
      title: "Pay with Rocket", sub: "Complete your payment using the details below",
      numL: "Payment number (Rocket)", amtL: "Payment amount", ph: "Enter Transaction ID",
      drop: "📷 Upload screenshot (choose from gallery)", dial: "📞 Dial *322# ›", how: "How to pay",
      need: "Enter your Transaction ID and add the screenshot",
      done: "Not sent yet. Paste the details in Telegram and <b>send the screenshot</b>.",
      steps: ["Dial <em>*322#</em> or open the Rocket app", "Select <em>Send Money</em>", "Enter the Rocket number above", `Enter the amount: <em>৳${amt}</em>`, "Confirm with your Rocket PIN", "Copy the <em>Transaction ID</em> from the SMS", "Enter the Transaction ID above, add the screenshot and tap <em>VERIFY</em>"]
    }
  };

  const rk = document.createElement("div");
  rk.className = "pay-bg";
  rk.style.zIndex = 10000;
  rk.innerHTML = `<div class="pay pay2 pay4" role="dialog" aria-modal="true" aria-label="Rocket Payment">
    <button class="x" aria-label="Close">×</button>
    <div class="lang4"><button data-l="bn" class="on">বাংলা</button><button data-l="en">EN</button></div>
    <div class="brand" style="margin-top:36px">${typeof IMG !== "undefined" ? `<img src="${IMG.Rocket}" alt="Rocket">` : "Rocket"}</div>
    <h3 data-t="title"></h3><p class="sub" data-t="sub"></p>
    <div class="box"><span class="ic">📞</span>
      <div class="info"><small data-t="numL"></small><b>${num || "Number not added yet"}</b></div>
      <button class="copy c-num" ${num ? "" : "hidden"}>Copy</button></div>
    <div class="box"><span class="ic">💰</span>
      <div class="info"><small data-t="amtL"></small><b class="gold">৳${amt}</b></div>
      <button class="copy c-amt">Copy</button></div>
    <div class="box"><span class="ic">#</span>
      <div class="info"><input type="text" class="t2" aria-label="Transaction ID"></div></div>
    <button class="drop d2" data-t="drop"></button>
    <input type="file" class="f2" accept="image/*" hidden>
    <a class="dial" href="tel:*322%23" data-t="dial"></a>
    <div class="title" data-t="how"></div>
    <ol class="rules"></ol>
    <button class="send v2">✔ VERIFY</button>
    <div class="msg m2"></div></div>`;
  document.body.appendChild(rk);

  const q = s => rk.querySelector(s);
  const say = t => q(".m2").textContent = t;
  let lang = "bn";
  function set(l) {
    lang = l;
    rk.querySelectorAll("[data-t]").forEach(e => {
      if (!e.querySelector("img")) e.innerHTML = text[l][e.dataset.t];
    });
    q(".t2").placeholder = text[l].ph;
    q(".rules").innerHTML = text[l].steps.map(s => `<li><span>${s}</span></li>`).join("");
    rk.querySelectorAll("[data-l]").forEach(b => b.classList.toggle("on", b.dataset.l === l));
    say("");
  }
  set("bn");
  rk.querySelectorAll("[data-l]").forEach(b => b.onclick = () => set(b.dataset.l));

  const doCopy = (t, label) => copy(t).then(() => say(label + " copied"), () => say("Could not copy. Write it down."));
  q(".c-num").onclick = () => doCopy(num, "Number");
  q(".c-amt").onclick = () => doCopy(String(amt), "Amount");
  q(".d2").onclick = () => q(".f2").click();
  q(".f2").onchange = () => {
    const f = q(".f2").files[0];
    if (f) q(".d2").innerHTML = `<img src="${URL.createObjectURL(f)}" alt="Screenshot">`;
  };
  q(".v2").onclick = () => {
    const id = q(".t2").value.trim();
    if (!id || !q(".f2").files.length) { say(text[lang].need); return; }
    copy(`${PAY.invoice} | Rocket | ৳${amt} | TrxID: ${id}`).catch(() => {});
    q(".m2").innerHTML = `${text[lang].done}<br><a href="${PAY.telegram}" target="_blank" rel="noopener" style="color:#fff">Open Telegram</a>`;
    q(".m2").scrollIntoView({ block: "nearest" });
  };

  // Rocket লোগো, অথবা Rocket সিলেক্ট রেখে Pay Securely চাপলে খুলবে
  document.addEventListener("click", e => {
    const logo = e.target.closest('.pay [data-m="Rocket"]');
    const pay = e.target.closest(".pay:not(.pay2) .send");
    if (logo || (pay && pay.closest(".pay").querySelector('[data-m="Rocket"].sel'))) {
      if (pay) pay.closest(".pay").querySelector(".msg").textContent = "";
      say(""); rk.classList.add("on");
    }
  });
  const close = () => rk.classList.remove("on");
  rk.addEventListener("click", e => { if (e.target === rk || e.target.closest(".x")) close(); });
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && rk.classList.contains("on")) { e.stopPropagation(); close(); }
  }, true);
})();
/* ===== Verify-এর পরের পপ-আপ (add-on) =====
   ফাইলের একদম শেষে পেস্ট করুন */
(function () {
  const css = document.createElement("style");
  css.textContent = `
  .done-bg{position:fixed;inset:0;z-index:10001;display:none;align-items:center;justify-content:center;padding:20px;background:#000a}
  .done-bg.on{display:flex}
  .done{width:100%;max-width:340px;max-height:94vh;overflow:auto;padding:28px 20px 20px;border-radius:26px;background:#fff;color:#16181d;text-align:center;font-family:'Hind Siliguri',system-ui,sans-serif}
  .done .ring{position:relative;width:92px;height:92px;margin:0 auto 14px}
  .done .ring::before{content:"";position:absolute;inset:0;border-radius:50%;border:6px solid #ffe2ae;border-top-color:#f29100;animation:spin 1s linear infinite}
  .done .ring svg{position:absolute;inset:20px;width:52px;height:52px;fill:none;stroke:#f29100;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:70;animation:draw 1.6s ease infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes draw{0%{stroke-dashoffset:70}60%,100%{stroke-dashoffset:0}}
  .done h3{margin:0;font-size:21px}
  .done .sum{font-size:40px;font-weight:700}
  .done p{margin:0 0 14px;color:#6b7280;font-size:14px}
  .done .via{display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;background:#f4f5f7;text-align:left}
  .done .via img{width:52px;height:44px;object-fit:contain}
  .done .via small{display:block;color:#6b7280}
  .done button,.done a{display:block;width:100%;box-sizing:border-box;margin-top:12px;padding:13px;border-radius:30px;font:700 16px inherit;text-decoration:none;cursor:pointer}
  .done button{border:0;background:#16181d;color:#fff}
  .done a{border:1px solid #16181d;color:#16181d}`;
  document.head.appendChild(css);

  const d = document.createElement("div");
  d.className = "done-bg";
  d.innerHTML = `<div class="done" role="dialog" aria-modal="true">
    <div class="ring"><svg viewBox="0 0 52 52"><path d="M10 28l11 11 21-23"/></svg></div>
    <h3>তথ্য কপি হয়েছে</h3>
    <div class="sum">৳${PAY.amount}</div>
    <p>পেমেন্ট এখনো যাচাই হয়নি। Admin-কে তথ্যটি paste করে screenshot পাঠান।</p>
    <div class="via"><span class="logo"></span><div><b class="name"></b><small class="time"></small></div></div>
    <button>Done</button>
    <a href="${PAY.telegram}" target="_blank" rel="noopener">Contact Admin</a></div>`;
  document.body.appendChild(d);
  d.querySelector("button").onclick = () => {
    d.classList.remove("on");
    document.querySelectorAll(".pay-bg.on").forEach(e => e.classList.remove("on"));
  };

  document.addEventListener("click", e => {
    const btn = e.target.closest(".v2");
    if (!btn) return;
    const box = btn.closest(".pay");
    if (!box.querySelector(".t2").value.trim() || !box.querySelector(".f2").files.length) return;
    const m = box.classList.contains("pay3") ? "Nagad" : box.classList.contains("pay4") ? "Rocket" : "bKash";
    d.querySelector(".logo").innerHTML = typeof IMG !== "undefined" ? `<img src="${IMG[m]}" alt="">` : "";
    d.querySelector(".name").textContent = m + " পেমেন্ট";
    d.querySelector(".time").textContent = new Date().toLocaleString("bn-BD", { dateStyle: "medium", timeStyle: "short" });
    d.classList.add("on");
  });
})();
/* ===== India (UPI) add-on =====
   ফাইলের একদম শেষে পেস্ট করুন */
(function () {
    const UPI = {
    qr: "https://yourimageshare.com/ib/Zcy9yE3fGi.png",
    id: "noyon.shaikh@ptyes",
    amount: 200
  };
  const apps = { Paytm: "#00b9f1", PhonePe: "#5f259f", "Google Pay": "#1a73e8", BHIM: "#e8710a" };
  const copy = t => navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject();
  const main = document.querySelector(".pay:not(.pay2)");
  if (!main) return;

  const css = document.createElement("style");
  css.textContent = `
  .pay .cc{display:grid;grid-template-columns:1fr 1fr;position:relative;padding:5px;margin-bottom:12px;border-radius:40px;background:#f2f4f7}
  .pay .cc::before{content:"";position:absolute;top:5px;bottom:5px;left:5px;width:calc(50% - 5px);border-radius:40px;background:#2563eb;box-shadow:0 4px 12px #2563eb66;transition:transform .25s}
  .pay .cc.in::before{transform:translateX(100%)}
  .pay .cc button{position:relative;border:0;background:none;padding:10px;font-size:15px;font-weight:700;color:#6b7280}
  .pay .cc button.on{color:#fff}
  .pay .upi-grid .m{font-weight:700}
  .pay.pay5{border-color:#00baf2;background:linear-gradient(165deg,#00a6e0,#012b72 40%,#01153d);box-shadow:0 0 40px #00baf288}
  .pay5 .box,.pay5 .rules li{border-color:#ffffff40;background:#ffffff14}
  .pay5 .sub,.pay5 .info small{color:#d5ecff}
  .pay5 .ic{background:#00baf2}
  .pay.pay5 .copy{background:#fff;color:#012b72}
  .pay5 .qr{display:block;width:100%;max-width:240px;margin:0 auto 12px;border-radius:16px;background:#fff;padding:6px}
  .pay.pay5 input[type=text]{background:#fff;color:#222;border-color:#00baf2}
  .pay.pay5 .drop{border-color:#ff9933}
  .pay5 .rules li::before{color:#012b72}
  .pay.pay5 .send{background:linear-gradient(90deg,#ff7a00,#138808)}
  .pay5 .lang5{position:absolute;left:10px;top:12px;display:flex;border:1px solid #fff8;border-radius:20px;overflow:hidden}
  .pay.pay5 .lang5 button{border:0;background:#0004;color:#fff;padding:5px 9px;font-size:12px;font-weight:700}
  .pay.pay5 .lang5 button.on{background:#fff;color:#012b72}`;
  document.head.appendChild(css);

  const bd = main.querySelector(".grid");
  const sw = document.createElement("div");
  sw.className = "cc";
  sw.innerHTML = `<button data-c="bd" class="on">BDT</button><button data-c="in">INDIA</button>`;
  bd.before(sw);
  const grid = document.createElement("div");
  grid.className = "grid upi-grid";
  grid.hidden = true;
  grid.innerHTML = Object.entries(apps).map(([n, c]) => `<button class="m" data-u="${n}" style="color:${c}">${n}</button>`).join("");
  bd.after(grid);

  let india = false, app = "Paytm";
  sw.querySelectorAll("button").forEach(b => b.onclick = () => {
    india = b.dataset.c === "in";
    sw.classList.toggle("in", india);
    sw.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    bd.style.display = india ? "none" : "";
    grid.hidden = !india;
    main.querySelector(".amt b").textContent = india ? "₹" + UPI.amount : "৳" + PAY.amount;
    main.querySelector(".msg").textContent = "";
  });

  const text = {
    bn: { title: "UPI দিয়ে পেমেন্ট করুন", sub: "QR scan করুন অথবা UPI ID কপি করুন", id: "UPI ID", amt: "পেমেন্ট অ্যামাউন্ট", ph: "১২ ডিজিটের UTR নাম্বার লিখুন", drop: "📷 Screenshot পাঠান (gallery থেকে বাছুন)", how: "পেমেন্ট করার নিয়ম", need: "১২ ডিজিটের UTR দিন এবং screenshot যোগ করুন",
      steps: ["UPI অ্যাপ খুলুন", "QR scan করুন বা UPI ID দিন", `<b>₹${UPI.amount}</b> পাঠান`, "UTR নাম্বার কপি করুন", "উপরের বক্সে UTR দিন", "Screenshot যোগ করে VERIFY করুন"] },
    en: { title: "Pay with UPI", sub: "Scan the QR or copy the UPI ID", id: "UPI ID", amt: "Payment amount", ph: "Enter the 12-digit UTR number", drop: "📷 Upload screenshot (choose from gallery)", how: "How to pay", need: "Enter the 12-digit UTR and add the screenshot",
      steps: ["Open your UPI app", "Scan the QR or enter the UPI ID", `Send <b>₹${UPI.amount}</b>`, "Copy the UTR number", "Enter the UTR above", "Add the screenshot and tap VERIFY"] }
  };

  const up = document.createElement("div");
  up.className = "pay-bg";
  up.style.zIndex = 10000;
  up.innerHTML = `<div class="pay pay2 pay5" role="dialog" aria-modal="true" aria-label="UPI Payment">
    <button class="x" aria-label="Close">×</button>
    <div class="lang5"><button data-l="bn" class="on">বাংলা</button><button data-l="en">EN</button></div>
    <h3 style="margin-top:42px" data-t="title"></h3><p class="sub" data-t="sub"></p>
    <img class="qr" src="${UPI.qr}" alt="UPI QR">
        <a href="${UPI.qr}" download="upi-qr.jpg" style="display:block;margin:0 auto 14px;color:#fff;font-weight:700">⬇ Download QR</a>
    <div class="box"><div class="info"><small data-t="id"></small><b style="font-size:17px">${UPI.id}</b></div><button class="copy c-id">Copy</button></div>
    <div class="box"><div class="info"><small data-t="amt"></small><b class="gold">₹${UPI.amount}</b></div><button class="copy c-amt">Copy</button></div>
    <div class="box"><div class="info"><input type="text" class="t2" inputmode="numeric" maxlength="12" aria-label="UTR"></div></div>
    <button class="drop d2" data-t="drop"></button>
    <input type="file" class="f2" accept="image/*" hidden>
    <div class="title" data-t="how"></div><ol class="rules"></ol>
    <button class="send v-upi">✔ VERIFY</button>
    <div class="msg m2"></div></div>`;
  document.body.appendChild(up);

  const q = s => up.querySelector(s);
  const say = t => q(".m2").textContent = t;
  let lang = "bn";
  function set(l) {
    lang = l;
    up.querySelectorAll("[data-t]").forEach(e => { if (!e.querySelector("img")) e.textContent = text[l][e.dataset.t]; });
    q(".t2").placeholder = text[l].ph;
    q(".rules").innerHTML = text[l].steps.map(s => `<li><span>${s}</span></li>`).join("");
    up.querySelectorAll("[data-l]").forEach(b => b.classList.toggle("on", b.dataset.l === l));
    say("");
  }
  set("bn");
  up.querySelectorAll("[data-l]").forEach(b => b.onclick = () => set(b.dataset.l));
  const doCopy = t => copy(t).then(() => say("Copied"), () => say("Could not copy"));
  q(".c-id").onclick = () => doCopy(UPI.id);
  q(".c-amt").onclick = () => doCopy(String(UPI.amount));
  q(".d2").onclick = () => q(".f2").click();
  q(".f2").onchange = () => {
    const f = q(".f2").files[0];
    if (f) q(".d2").innerHTML = `<img src="${URL.createObjectURL(f)}" alt="Screenshot">`;
  };

  q(".v-upi").onclick = () => {
    const utr = q(".t2").value.trim();
    if (!/^\d{12}$/.test(utr) || !q(".f2").files.length) { say(text[lang].need); return; }
    copy(`${PAY.invoice} | ${app} (UPI) | ₹${UPI.amount} | UTR: ${utr}`).catch(() => {});
    const d = document.querySelector(".done-bg");
    if (!d) { q(".m2").innerHTML = `এখনো যাচাই হয়নি। <a href="${PAY.telegram}" target="_blank" rel="noopener" style="color:#fff">Admin-কে পাঠান</a>`; return; }
    d.querySelector(".sum").textContent = "₹" + UPI.amount;
    d.querySelector(".logo").textContent = "📲";
    d.querySelector(".name").textContent = app + " (UPI)";
    d.querySelector(".time").textContent = new Date().toLocaleString("bn-BD", { dateStyle: "medium", timeStyle: "short" });
    d.classList.add("on");
  };

  const open = () => { say(""); up.classList.add("on"); };
  grid.querySelectorAll("[data-u]").forEach(b => b.onclick = () => { app = b.dataset.u; open(); });
  document.addEventListener("click", e => {
    if (india && e.target.closest(".pay:not(.pay2) .send")) { e.stopPropagation(); open(); }
    const sum = document.querySelector(".done-bg .sum");
    if (sum && e.target.closest(".v2")) sum.textContent = "৳" + PAY.amount;
  }, true);
  up.addEventListener("click", e => { if (e.target === up || e.target.closest(".x")) up.classList.remove("on"); });
})();
/* ===== GIF বক্সে ক্লিক করলে পেমেন্ট পপ-আপ (add-on) ===== */
(function () {
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".gbox")) return;
    const pay = document.querySelector(".pay:not(.pay2)");
    if (!pay) return;
    e.preventDefault();
    e.stopPropagation();   // টেলিগ্রামে যাওয়া আটকায়
    pay.querySelector(".msg").textContent = "";
    pay.closest(".pay-bg").classList.add("on");
  }, true);
})();
/* ===== Admin Telegram পরিবর্তন (add-on) ===== */
(function () {
  const link = "https://t.me/Mr_Professor_Lord";

  // Verify-এর পরের "Open Telegram" লিংক
  PAY.telegram = link;

  // Contact Support, Contact Admin ইত্যাদি
  document.querySelectorAll('a[href*="t.me/ALVEE_BD"]')
    .forEach(a => a.href = link);
})();
/* ===== Admin থেকে নাম্বার, প্রাইস, UPI, QR (payment.js-এর একদম শেষে পেস্ট করুন) ===== */
(async function () {
  const PUBLIC = "/api/content"; // আপনার server-এর পাবলিক content লিংক
  let pay;
  try {
    const r = await fetch(PUBLIC, { cache: "no-store" });
    if (!r.ok) return console.warn("Payment settings not loaded:", r.status);
    pay = (await r.json()).pay;
  } catch (e) { return console.warn("Payment settings not loaded:", e); }
  if (!pay) return;

  const $ = s => document.querySelector(s);
  const copy = t => navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject();
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const oldAmt = PAY.amount;
  if (+pay.amount > 0) PAY.amount = +pay.amount;

  // পপ-আপের পুরোনো লেখা নতুন লেখা দিয়ে বদলায় (ভাষা বদলালেও)
  function swap(root, pairs) {
    const list = pairs.filter(([a, b]) => a !== b)
      .map(([a, b]) => [new RegExp(esc(a) + "(?!\\d)", "g"), b]);
    if (!root || !list.length) return;
    const run = () => {
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) {
        const t = list.reduce((s, [re, b]) => s.replace(re, () => b), n.nodeValue);
        if (t !== n.nodeValue) n.nodeValue = t;
      }
    };
    run();
    new MutationObserver(run).observe(root, { subtree: true, childList: true, characterData: true });
  }

  const amounts = [["৳" + oldAmt, "৳" + PAY.amount]];
  const popups = {
    bKash: $(".pay2:not(.pay3):not(.pay4):not(.pay5)"),
    Nagad: $(".pay3"),
    Rocket: $(".pay4")
  };

  Object.entries(popups).forEach(([name, box]) => {
    if (!box) return;
    const pairs = [...amounts];
    const num = pay[name] || PAY.numbers[name];
    if (pay[name]) {
      PAY.numbers[name] = pay[name];
      pairs.push([box.querySelector(".info b").textContent, pay[name]]);
    }
    swap(box, pairs);
    const msg = box.querySelector(".m2");
    const doCopy = t => copy(t).then(() => msg.textContent = "Copied", () => msg.textContent = "Could not copy. Write it down.");
    const cn = box.querySelector(".c-num");
    cn.hidden = !num;
    cn.onclick = () => doCopy(num);
    box.querySelector(".c-amt").onclick = () => doCopy(String(PAY.amount));
  });

  // Rocket VERIFY-তে কপি হওয়া লেখায় নতুন প্রাইস
  const rocket = popups.Rocket;
  if (rocket) rocket.querySelector(".v2").addEventListener("click", () => {
    const id = rocket.querySelector(".t2").value.trim();
    if (id && rocket.querySelector(".f2").files.length)
      copy(`${PAY.invoice} | Rocket | ৳${PAY.amount} | TrxID: ${id}`).catch(() => {});
  });

  // India (UPI)
  const upi = $(".pay5");
  const pairs = [...amounts];
  if (upi) {
    const idEl = upi.querySelector(".info b"), amtEl = upi.querySelector(".info b.gold");
    const id = pay.upiId || idEl.textContent;
    const oldInr = amtEl.textContent.replace("₹", "");
    const inr = +pay.upiAmount > 0 ? String(+pay.upiAmount) : oldInr;
    const inrPair = ["₹" + oldInr, "₹" + inr];
    pairs.push(inrPair);
    swap(upi, [inrPair, [idEl.textContent, id]]);

    if (pay.qr) {
      upi.querySelector(".qr").src = pay.qr;
      upi.querySelector("a[download]").href = pay.qr;
    }
    const msg = upi.querySelector(".m2");
    const doCopy = t => copy(t).then(() => msg.textContent = "Copied", () => msg.textContent = "Could not copy");
    upi.querySelector(".c-id").onclick = () => doCopy(id);
    upi.querySelector(".c-amt").onclick = () => doCopy(inr);
    upi.querySelector(".v-upi").addEventListener("click", () => {
      const utr = upi.querySelector(".t2").value.trim();
      if (!/^\d{12}$/.test(utr) || !upi.querySelector(".f2").files.length) return;
      const app = $(".done-bg .name") ? $(".done-bg .name").textContent : "UPI";
      copy(`${PAY.invoice} | ${app} | ₹${inr} | UTR: ${utr}`).catch(() => {});
    });
  }

  swap($(".pay:not(.pay2)")?.closest(".pay-bg"), pairs);
  swap($(".done-bg"), pairs);
})();
