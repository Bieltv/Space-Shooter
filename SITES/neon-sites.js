(() => {
  const isStore = document.body.dataset.neonPage === "store";
  const translations = {
    "pt-BR": {
      brand: "NEON VOID · CONTA VIRTUAL",
      storeTitle: "Loja Neon",
      bankTitle: "Banco Neon",
      introStore: "Compre diamantes e o Passe usando seu saldo virtual. Os itens comprados chegam à caixa de entrada do jogo.",
      introBank: "Consulte seu saldo Money-Void, trabalhe e confirme compras virtuais. Este banco usa a mesma conta Firebase do jogo.",
      login: "Entre no jogo com sua conta Firebase neste navegador para continuar.",
      loginButton: "Abrir Neon Void",
      back: "Voltar aos sites do jogo",
      language: "Idioma",
      packages: "Pacotes de diamantes",
      monthlyGoal: "Meta global mensal",
      monthlyHint: "A meta soma os diamantes-base comprados na Loja Neon; o bônus de 15% não entra na contagem.",
      goalReached: "Meta concluída! Um vale do Passe foi enviado à caixa de entrada da conta que atingiu o marco.",
      passTitle: "Passe Neon Ouro",
      passSale: "ÚLTIMAS 24 HORAS",
      passNormal: "Passe Premium",
      passDetails: "O vale do Passe comprado chega à caixa de entrada do jogo.",
      buy: "Comprar",
      base: "diamantes",
      bonus: "Bônus de 15%",
      work: "Trabalhar",
      balance: "Saldo",
      workDays: "Dias trabalhados",
      salary: "Salário estimado",
      salaryRule: "850,00 Money-Void após 25 dias trabalhados no mês; cada erro reduz 5,00.",
      dailyLimit: "Tentativas hoje",
      dots: "Ligar pontos",
      numbers: "Digitar números",
      startDots: "Iniciar ligar pontos",
      startNumbers: "Iniciar sequência",
      dotsHint: "Toque nos pontos na ordem crescente.",
      numbersHint: "Digite a sequência exibida sem errar.",
      submit: "Enviar",
      success: "Tarefa concluída. Este dia foi contado para o salário.",
      failed: "Resposta incorreta. O erro foi registrado no salário mensal.",
      purchase: "Confirmar compra",
      drag: "Arraste para confirmar",
      password: "Senha da conta do jogo",
      wait: "Aguarde {seconds}s",
      spend: "Valor",
      remaining: "Saldo após a compra",
      insufficient: "Saldo insuficiente no Banco Neon.",
      purchased: "Compra concluída. A recompensa foi enviada à caixa de entrada do jogo.",
      error: "Não foi possível concluir. Tente novamente.",
      passStarts: "A pré-venda termina em",
      passOpensAt: "A pré-venda abre nas últimas 24 horas antes do Passe.",
      passCountdown: "{hours}h {minutes}min {seconds}s",
      account: "Conta conectada",
      successTitle: "Tudo certo"
    },
    en: {
      brand: "NEON VOID · VIRTUAL ACCOUNT",
      storeTitle: "Neon Store",
      bankTitle: "Neon Bank",
      introStore: "Buy diamonds and the Pass with your virtual balance. Purchases are delivered to the game's inbox.",
      introBank: "Check your Money-Void balance, work, and confirm virtual purchases. This bank uses your game Firebase account.",
      login: "Sign in to the game with your Firebase account in this browser to continue.",
      loginButton: "Open Neon Void",
      back: "Back to game sites",
      language: "Language",
      packages: "Diamond packages",
      monthlyGoal: "Monthly global goal",
      monthlyHint: "The goal counts base diamonds bought in the Neon Store; the 15% bonus does not count.",
      goalReached: "Goal reached! A Pass voucher was sent to the inbox of the account that reached the milestone.",
      passTitle: "Neon Gold Pass",
      passSale: "LAST 24 HOURS",
      passNormal: "Premium Pass",
      passDetails: "The purchased Pass voucher is delivered to the game's inbox.",
      buy: "Buy",
      base: "diamonds",
      bonus: "15% bonus",
      work: "Work",
      balance: "Balance",
      workDays: "Days worked",
      salary: "Estimated salary",
      salaryRule: "850.00 Money-Void after 25 workdays in the month; each mistake deducts 5.00.",
      dailyLimit: "Attempts today",
      dots: "Connect the dots",
      numbers: "Type the numbers",
      startDots: "Start connecting",
      startNumbers: "Start sequence",
      dotsHint: "Tap the dots in ascending order.",
      numbersHint: "Type the displayed sequence without mistakes.",
      submit: "Submit",
      success: "Task completed. This day counts toward your salary.",
      failed: "Incorrect answer. The mistake was recorded against your monthly salary.",
      purchase: "Confirm purchase",
      drag: "Drag to confirm",
      password: "Game account password",
      wait: "Wait {seconds}s",
      spend: "Amount",
      remaining: "Balance after purchase",
      insufficient: "Insufficient balance in Neon Bank.",
      purchased: "Purchase complete. The reward was sent to the game's inbox.",
      error: "Could not complete the request. Try again.",
      passStarts: "Pre-sale ends in",
      passOpensAt: "The pre-sale opens during the final 24 hours before the Pass.",
      passCountdown: "{hours}h {minutes}m {seconds}s",
      account: "Connected account",
      successTitle: "Done"
    }
  };
  const products = [
    { id: "diamonds-100", amount: 100, cents: 799 },
    { id: "diamonds-500", amount: 500, cents: 2199 },
    { id: "diamonds-1000", amount: 1000, cents: 4899 },
    { id: "diamonds-2500", amount: 2500, cents: 9599 },
    { id: "diamonds-4500", amount: 4500, cents: 25099 },
    { id: "diamonds-7800", amount: 7800, cents: 54099 }
  ];
  const root = document.querySelector("#neon-app");
  let language = localStorage.getItem("neonVoid.siteLanguage") ||
    (navigator.language.toLowerCase().startsWith("pt") ? "pt-BR" : "en");
  let session = null;
  let email = "";
  let bankState = null;
  let challenge = null;
  let dotSequence = [];
  let passTimer = null;
  let purchaseTimer = null;

  const t = (key) => translations[language][key];
  const formatCents = (cents) =>
    `${(cents / 100).toLocaleString(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Money-Void`;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  function renderShell() {
    document.documentElement.lang = language;
    root.innerHTML = `
      <header>
        <div><p class="eyebrow">${t("brand")}</p><h1>${isStore ? t("storeTitle") : t("bankTitle")}</h1></div>
        <div class="locale-picker" aria-label="${t("language")}">
          <button type="button" class="ghost" data-language="pt-BR">PT-BR</button>
          <button type="button" class="ghost" data-language="en">EN</button>
        </div>
      </header>
      <p>${isStore ? t("introStore") : t("introBank")}</p>
      <p id="neon-status" role="status" aria-live="polite"></p>
      <div id="page-content"></div>
      <div class="purchase-dock" id="purchase-dock" hidden></div>
      <p><a class="back-link" href="#" data-back>${t("back")}</a></p>`;
    root.onclick = onClick;
  }

  function setStatus(message, kind = "") {
    const status = document.querySelector("#neon-status");
    status.textContent = message;
    status.className = kind;
  }

  function notifyParent() {
    if (window.parent !== window) {
      window.parent.postMessage({ type: "neonVoidAccountUpdated" }, location.origin);
    }
  }

  function activeEmail() {
    try {
      const savedSession = JSON.parse(localStorage.getItem("neonVoid.cloudSession") || "null");
      const accounts = JSON.parse(localStorage.getItem("neonVoid.accounts") || "[]");
      session = savedSession;
      email = accounts.find((entry) => entry.cloudUid === savedSession?.uid)?.email || "";
    } catch (error) {
      session = null;
      email = "";
    }
    return Boolean(session?.uid && session?.idToken && email);
  }

  async function refreshSession() {
    const response = await fetch(`${window.NEON_VOID_CONFIG.apiBaseUrl}/api/auth/refresh`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ refreshToken: session?.refreshToken })
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || t("login"));
    session = {
      uid: payload.profile.uid,
      idToken: payload.idToken,
      refreshToken: payload.refreshToken,
      expiresAt: Date.now() + Number(payload.expiresIn) * 1000
    };
    localStorage.setItem("neonVoid.cloudSession", JSON.stringify(session));
  }

  async function api(path, options = {}) {
    if (!session?.idToken) throw new Error(t("login"));
    if (session.expiresAt <= Date.now() + 30000) await refreshSession();
    const response = await fetch(`${window.NEON_VOID_CONFIG.apiBaseUrl}${path}`, {
      method: options.method || "GET",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${session.idToken}`
      },
      ...(options.body === undefined ? {} : { body: JSON.stringify(options.body) })
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || t("error"));
    if (options.method && options.method !== "GET" || path === "/api/neon-bank") notifyParent();
    return payload;
  }

  function loginPrompt() {
    document.querySelector("#page-content").innerHTML = `
      <section class="task-card"><p>${t("login")}</p>
        <button type="button" class="primary" data-login>${t("loginButton")}</button></section>`;
  }

  function renderStore(progress = 0, balanceCents = 0) {
    const goalPercent = Math.min(100, progress / 80000 * 100);
    const startsAt = Date.parse("2027-01-01T00:00:00-03:00");
    const presaleStartsAt = startsAt - 24 * 60 * 60 * 1000;
    const presaleActive = Date.now() >= presaleStartsAt && Date.now() < startsAt;
    document.querySelector("#page-content").innerHTML = `
      <section>
        <h2>${t("packages")}</h2>
        <div class="card-grid">${products.map((product) => {
          const bonus = Math.floor(product.amount * 0.15);
          return `<article class="product-card">
            <div><strong>${product.amount.toLocaleString(language)} ${t("base")}</strong>
              <p class="bonus">+ ${bonus.toLocaleString(language)} ${t("bonus")}</p>
              <p class="product-price">${formatCents(product.cents)}</p></div>
            <div class="product-actions"><button class="primary" type="button" data-buy="${product.id}">${t("buy")}</button></div>
          </article>`;
        }).join("")}</div>
      </section>
      <section class="task-card ${presaleActive ? "sale-card" : ""}">
        <p class="eyebrow">${presaleActive ? t("passSale") : t("passTitle")}</p>
        <div class="section-heading"><div><h2>${t("passTitle")}</h2><p>${t("passDetails")}</p>
          ${presaleActive ? `<p>${t("passStarts")} <strong id="pass-countdown"></strong></p>` : ""}
          ${Date.now() < presaleStartsAt ? `<p class="muted">${t("passOpensAt")}</p>` : ""}
          <p class="product-price">${formatCents(6200)}</p></div>
          <button class="primary" type="button" data-buy="premium-pass"
            ${Date.now() < presaleStartsAt ? "disabled" : ""}>${t("buy")}</button></div>
      </section>
      <section>
        <div class="section-heading"><div><h2>${t("monthlyGoal")}</h2><p>${t("monthlyHint")}</p></div>
          <strong>${progress.toLocaleString(language)} / 80,000</strong></div>
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="80000"
          aria-valuenow="${progress}"><i style="width:${goalPercent}%"></i></div>
      </section>
      <section class="bank-summary"><div class="bank-metrics">
        <div><span>${t("balance")}</span><strong>${formatCents(balanceCents)}</strong></div>
        <div><span>${t("account")}</span><strong>${escapeHtml(email)}</strong></div>
      </div></section>`;
    if (presaleActive) updatePassCountdown(startsAt);
  }

  function updatePassCountdown(endsAt) {
    const countdown = document.querySelector("#pass-countdown");
    if (!countdown) return;
    const remaining = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
    countdown.textContent = t("passCountdown")
      .replace("{hours}", String(Math.floor(remaining / 3600)).padStart(2, "0"))
      .replace("{minutes}", String(Math.floor((remaining % 3600) / 60)).padStart(2, "0"))
      .replace("{seconds}", String(remaining % 60).padStart(2, "0"));
  }

  function renderBank(bank, balanceCents) {
    bankState = { bank, balanceCents };
    const daily = bank.attempts;
    document.querySelector("#page-content").innerHTML = `
      <section class="bank-summary">
        <div class="bank-metrics">
          <div><span>${t("balance")}</span><strong>${formatCents(balanceCents)}</strong></div>
          <div><span>${t("workDays")}</span><strong>${bank.workedDays} / ${bank.requiredWorkDays}</strong></div>
          <div><span>${t("salary")}</span><strong>${formatCents(bank.salaryCents)}</strong></div>
          <div><span>${t("dailyLimit")}</span><strong>${t("dots")}: ${daily.dots}/${daily.dailyLimit} · ${t("numbers")}: ${daily.numbers}/${daily.dailyLimit}</strong></div>
        </div>
        <p class="muted">${t("salaryRule")}</p>
      </section>
      <section class="work-controls">
        <article class="task-card"><h2>${t("dots")}</h2><p>${t("dotsHint")}</p>
          <button type="button" data-start-task="dots">${t("startDots")}</button></article>
        <article class="task-card"><h2>${t("numbers")}</h2><p>${t("numbersHint")}</p>
          <button type="button" data-start-task="numbers">${t("startNumbers")}</button></article>
      </section>
      <section id="challenge-area" class="task-card" hidden></section>`;
    document.querySelectorAll("[data-start-task]").forEach((button) => {
      const task = button.dataset.startTask;
      button.disabled = daily[task] >= daily.dailyLimit;
    });
  }

  async function loadBank() {
    const response = await api("/api/neon-bank");
    renderBank(response.bank, response.state.moneyVoid);
  }

  function openPurchase(productId) {
    const product = productId === "premium-pass"
      ? { id: productId, amount: 6200, diamonds: 0 }
      : products.find((entry) => entry.id === productId);
    if (!product || !bankState) return;
    const balance = bankState.balanceCents;
    const after = Math.max(0, balance - product.amount);
    const dock = document.querySelector("#purchase-dock");
    dock.hidden = false;
    dock.innerHTML = `
      <div class="purchase-card">
        <h2>${t("purchase")}</h2>
        <div class="purchase-lines">
          <p><span>${t("spend")}</span><strong>${formatCents(product.amount)}</strong></p>
          <p><span>${t("remaining")}</span><strong>${formatCents(after)}</strong></p>
        </div>
        <label>${t("drag")}<input type="range" min="0" max="100" value="0" data-purchase-slider></label>
        <label class="password-row" data-password-row hidden>${t("password")}
          <input type="password" autocomplete="current-password" maxlength="256" data-purchase-password></label>
        <button type="button" class="primary" data-confirm-purchase="${product.id}" disabled>${t("purchase")}</button>
        <button type="button" class="ghost" data-cancel-purchase>×</button>
      </div>`;
    const confirm = dock.querySelector("[data-confirm-purchase]");
    if (balance < product.amount) {
      setStatus(t("insufficient"), "error");
      confirm.disabled = true;
    } else {
      setStatus("");
      dock.querySelector("[data-purchase-slider]").addEventListener("input", (event) => {
        if (Number(event.target.value) < 100) return;
        dock.querySelector("[data-password-row]").hidden = false;
        let remaining = 3;
        confirm.disabled = true;
        confirm.textContent = t("wait").replace("{seconds}", String(remaining));
        clearInterval(purchaseTimer);
        purchaseTimer = setInterval(() => {
          remaining -= 1;
          if (!dock.isConnected || dock.hidden) {
            clearInterval(purchaseTimer);
            return;
          }
          confirm.textContent = remaining > 0
            ? t("wait").replace("{seconds}", String(remaining))
            : t("purchase");
          confirm.disabled = remaining > 0 || !dock.querySelector("[data-purchase-password]").value;
          if (remaining <= 0) clearInterval(purchaseTimer);
        }, 1000);
      });
      dock.querySelector("[data-purchase-password]").addEventListener("input", (event) => {
        if (confirm.textContent === t("purchase")) confirm.disabled = !event.target.value;
      });
    }
    dock.querySelector("[data-confirm-purchase]").dataset.productId = product.id;
  }

  async function startChallenge(task) {
    const response = await api("/api/neon-bank/challenge", {
      method: "POST",
      body: { task }
    });
    challenge = response.challenge;
    dotSequence = [];
    renderBank(response.bank, response.bank.balanceCents);
    const area = document.querySelector("#challenge-area");
    area.hidden = false;
    if (task === "dots") {
      area.innerHTML = `<h2>${t("dots")}</h2><div class="challenge-board">${challenge.points.map((point) =>
        `<button class="challenge-dot" style="left:${point.x}%;top:${point.y}%"
          type="button" data-dot="${point.order}" aria-label="${point.order}">${point.order}</button>`
      ).join("")}</div>`;
    } else {
      area.innerHTML = `<h2>${t("numbers")}</h2>
        <p class="eyebrow">${escapeHtml(challenge.digits)}</p>
        <form class="challenge-form"><input type="text" inputmode="numeric" pattern="[0-9]{5}"
          maxlength="5" autocomplete="off" required aria-label="${t("numbers")}">
          <button class="primary" type="submit">${t("submit")}</button></form>`;
      area.querySelector("form").addEventListener("submit", (event) => {
        event.preventDefault();
        void answerChallenge(area.querySelector("input").value);
      });
    }
  }

  async function answerChallenge(answer) {
    const response = await api("/api/neon-bank/answer", {
      method: "POST",
      body: { challengeId: challenge.id, answer }
    });
    challenge = null;
    renderBank(response.bank, response.bank.balanceCents);
    setStatus(response.correct ? t("success") : t("failed"), response.correct ? "success" : "error");
  }

  async function confirmPurchase(button) {
    const password = document.querySelector("[data-purchase-password]").value;
    button.disabled = true;
    try {
      const response = await api("/api/neon-store/checkout", {
        method: "POST",
        body: { productId: button.dataset.productId, email, password }
      });
      bankState.balanceCents = response.balanceCents;
      document.querySelector("#purchase-dock").hidden = true;
      renderStore(response.monthlyDiamonds, response.balanceCents);
      setStatus(response.milestoneReached ? t("goalReached") : t("purchased"), "success");
    } catch (error) {
      setStatus(error.message || t("error"), "error");
      button.disabled = false;
    }
  }

  async function onClick(event) {
    const button = event.target.closest("button, a");
    if (!button) return;
    if (button.dataset.language) {
      language = button.dataset.language;
      localStorage.setItem("neonVoid.siteLanguage", language);
      await initialize();
    } else if (button.hasAttribute("data-back")) {
      event.preventDefault();
      if (window.parent !== window) window.parent.postMessage({ type: "neonVoidBackToSites" }, location.origin);
      else location.href = "../index.html";
    } else if (button.hasAttribute("data-login")) {
      window.top.location.href = new URL("../index.html", location.href).href;
    } else if (button.dataset.buy) {
      openPurchase(button.dataset.buy);
    } else if (button.hasAttribute("data-cancel-purchase")) {
      clearInterval(purchaseTimer);
      document.querySelector("#purchase-dock").hidden = true;
    } else if (button.hasAttribute("data-confirm-purchase")) {
      await confirmPurchase(button);
    } else if (button.dataset.startTask) {
      try {
        await startChallenge(button.dataset.startTask);
      } catch (error) {
        setStatus(error.message || t("error"), "error");
      }
    } else if (button.dataset.dot) {
      const selected = Number(button.dataset.dot);
      dotSequence.push(selected);
      button.disabled = true;
      button.classList.add("is-next");
      if (selected !== dotSequence.length) {
        await answerChallenge(dotSequence.join(","));
      } else if (dotSequence.length === challenge.points.length) {
        await answerChallenge(dotSequence.join(","));
      }
    }
  }

  async function initialize() {
    renderShell();
    if (!activeEmail()) {
      loginPrompt();
      return;
    }
    try {
      if (isStore) {
        const response = await api("/api/neon-bank");
        bankState = { balanceCents: response.state.moneyVoid };
        renderStore(response.monthlyDiamonds, response.state.moneyVoid);
        if (!passTimer) passTimer = setInterval(() => {
          if (Date.now() >= Date.parse("2027-01-01T00:00:00-03:00")) {
            clearInterval(passTimer);
            passTimer = null;
            void initialize();
            return;
          }
          updatePassCountdown(Date.parse("2027-01-01T00:00:00-03:00"));
          if (!document.querySelector("#pass-countdown")) {
            clearInterval(passTimer);
            passTimer = null;
          }
        }, 1000);
      } else {
        await loadBank();
      }
    } catch (error) {
      setStatus(error.message || t("error"), "error");
    }
  }

  void initialize();
})();
