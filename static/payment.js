/* ===== আপনার তথ্য এখানে বসান ===== */
const PAY = {
  amount: 200,
  invoice: "zinf_inv" + Math.floor(100000 + Math.random() * 900000),
  telegram: "https://t.me/ALVEE_BD",
  logo: "https://raw.githubusercontent.com/alveebd11-ctrl/Website-/refs/heads/main/Picsart_26-12-29_23-46-29-199.png",
  numbers: { bKash: "", Nagad: "", Rocket: "", Upay: "" }   // যেমন "01XXXXXXXXX"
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
  .pay .safe{margin-top:12px;font-size:13px;color:#c9aebb}`;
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
    if (!trx.value.trim() || !file.files.length) { msg.textContent = "Enter your TrxID and add the screenshot"; return; }
    const info = `${PAY.invoice} | ${method} | ৳${PAY.amount} | TrxID: ${trx.value.trim()}`;
    copy(info).catch(() => {});
    msg.innerHTML = `Not sent yet. Paste your payment info and <b>send the screenshot</b> in Telegram.<br><a href="${PAY.telegram}" target="_blank" rel="noopener" style="color:#6ef0b0">Open Telegram</a>`;
    msg.scrollIntoView({ block: "nearest" });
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
