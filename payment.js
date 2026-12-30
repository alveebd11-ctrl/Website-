/* ===== আপনার তথ্য এখানে বসান ===== */
const PAY = {
  amount: 200,
  telegram: "https://t.me/ALVEE_BD",
  numbers: { bKash: "", Nagad: "", Rocket: "" }   // যেমন "01XXXXXXXXX"
};
(function () {
  const colors = { bKash: "#e2136e", Nagad: "#f6921e", Rocket: "#8c3494" };
  const css = document.createElement("style");
  css.textContent = `
  .pay-bg{position:fixed;inset:0;z-index:9999;background:#000c;display:none;align-items:center;justify-content:center;padding:14px}
  .pay-bg.on{display:flex}
  .pay{width:100%;max-width:430px;max-height:94vh;overflow:auto;background:#22111a;border:2px solid #e11d48;border-radius:18px;padding:18px;color:#fff;font-family:'Hind Siliguri',sans-serif;box-shadow:0 0 30px #e11d4880;position:relative}
  .pay h3{font-size:20px;margin:0 30px 4px 0}.pay .amt{font-size:34px;font-weight:700;color:#f5c35a}
  .pay .x{position:absolute;right:12px;top:10px;background:none;border:0;color:#fff;font-size:28px}
  .pay .tabs{display:flex;gap:8px;margin:10px 0}
  .pay .tabs button{flex:1;padding:10px;border-radius:10px;border:2px solid #4a2833;background:#12060c;color:#fff;font-weight:700;font-size:15px}
  .pay .num{display:flex;justify-content:space-between;align-items:center;background:#12060c;border-radius:10px;padding:10px 12px;font-size:19px;font-weight:700}
  .pay .copy{border:0;border-radius:8px;background:#e11d48;color:#fff;padding:7px 14px;font-weight:700}
  .pay label{display:block;margin:12px 0 5px;font-size:14px;color:#ddd}
  .pay input[type=text]{width:100%;box-sizing:border-box;padding:11px;border-radius:10px;border:1px solid #5a3a46;background:#12060c;color:#fff;font-size:16px}
  .pay .drop{border:2px dashed #e11d48;border-radius:12px;text-align:center;padding:14px;cursor:pointer}
  .pay .drop img{max-width:100%;max-height:170px;display:block;margin:auto}
  .pay .send{width:100%;margin-top:14px;padding:13px;border:0;border-radius:10px;color:#fff;font-size:18px;font-weight:700;background:linear-gradient(100deg,#e11d48,#d946ef,#f97316)}
  .pay .msg{margin-top:8px;font-size:14px;color:#ffd166;text-align:center}`;
  document.head.appendChild(css);

  const bg = document.createElement("div");
  bg.className = "pay-bg";
  bg.innerHTML = `<div class="pay" role="dialog" aria-modal="true">
    <button class="x" aria-label="Close">×</button>
    <h3>Complete Your Payment</h3><div class="amt">৳${PAY.amount}</div>
    <div class="tabs">${Object.keys(colors).map(n => `<button data-m="${n}">${n}</button>`).join("")}</div>
    <div class="num"><span></span><button class="copy">Copy</button></div>
    <label>Transaction ID</label><input type="text" placeholder="Enter your TrxID">
    <label>Payment screenshot</label>
    <div class="drop">📷 Tap to choose from gallery</div><input type="file" accept="image/*" hidden>
    <button class="send">Continue on Telegram →</button>
    <div class="msg"></div></div>`;
  document.body.appendChild(bg);

  const $ = s => bg.querySelector(s);
  const trx = $("input[type=text]"), file = $("input[type=file]"), msg = $(".msg");
  let method = "bKash";
  function pick(m) {
    method = m;
    bg.querySelectorAll("[data-m]").forEach(b => b.style.borderColor = b.dataset.m === m ? colors[m] : "#4a2833");
    $(".num span").textContent = PAY.numbers[m] || "Number not added yet";
    $(".copy").hidden = !PAY.numbers[m];
  }
  pick(method);
  const copy = t => navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject();
  bg.querySelectorAll("[data-m]").forEach(b => b.onclick = () => pick(b.dataset.m));
  $(".copy").onclick = () => copy(PAY.numbers[method]).then(() => msg.textContent = "Number copied", () => msg.textContent = "Press and hold the number to copy");
  $(".drop").onclick = () => file.click();
  file.onchange = () => {
    const f = file.files[0];
    if (f) $(".drop").innerHTML = `<img src="${URL.createObjectURL(f)}" alt="Screenshot">`;
  };
  $(".send").onclick = () => {
    if (!trx.value.trim() || !file.files.length) { msg.textContent = "Enter your TrxID and add the screenshot"; return; }
    const info = `${method} | ৳${PAY.amount} | TrxID: ${trx.value.trim()}`;
    copy(info).catch(() => {});
    msg.innerHTML = "Not sent yet. Paste your TrxID and <b>send the screenshot</b> in Telegram.<br><a style='color:#6ef0b0'>Open Telegram</a>";
    const a = msg.querySelector("a");
    a.href = PAY.telegram; a.target = "_blank";
  };
  const close = () => bg.classList.remove("on");
  $(".x").onclick = close;
  bg.addEventListener("click", e => { if (e.target === bg) close(); });

  // এই জায়গাগুলোতে চাপ দিলে পপ-আপ খুলবে
  document.querySelectorAll("[data-go]:not(.tg .btn), .hero .play, .pv .shot, .vid").forEach(el => {
    el.style.cursor = "pointer";
    el.onclick = () => { msg.textContent = ""; bg.classList.add("on"); };
  });
})();
