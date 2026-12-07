const apiBaseUrl = (window.NEON_VOID_CONFIG?.apiBaseUrl || "").replace(/\/+$/, "");
const sessionKey = "neonVoid.masterSession";
const codeKey = "neonVoid.masterCode";
const statusElement = document.querySelector("#status");
const loginForm = document.querySelector("#login-form");
const panel = document.querySelector("#panel");
const requestList = document.querySelector("#requests");
const giftForm = document.querySelector("#master-gift-form");
const giftType = document.querySelector("#master-gift-type");
const giftSkin = document.querySelector("#master-gift-skin");
const giftFrame = document.querySelector("#master-gift-frame");
const giftBadge = document.querySelector("#master-gift-badge");
const giftNameColor = document.querySelector("#master-gift-name-color");
const giftStatus = document.querySelector("#gift-status");
const giftSubmit = giftForm.querySelector('button[type="submit"]');
const storedCode = sessionStorage.getItem(codeKey);
if (storedCode) {
  document.querySelector("#special-code").value = storedCode;
  sessionStorage.removeItem(codeKey);
}

async function apiRequest(path, options = {}) {
  if (!apiBaseUrl) throw new Error("O serviço administrativo está indisponível. Tente novamente.");
  const token = sessionStorage.getItem(sessionKey);
  const response = await fetch(`${apiBaseUrl}${path}`, {
    method: options.method || "GET",
    headers: {
      "content-type": "application/json",
      ...(token ? { "x-admin-session": token } : {})
    },
    ...(options.body === undefined ? {} : { body: JSON.stringify(options.body) })
  });
  const payload = await response.json();
  if (!response.ok) {
    if (response.status === 401) sessionStorage.removeItem(sessionKey);
    throw new Error(payload.error || "A solicitação falhou.");
  }
  return payload;
}

function updateGiftFields() {
  const fields = {
    skin: ["#master-gift-skin-field", giftSkin],
    "profile-frame": ["#master-gift-frame-field", giftFrame],
    badge: ["#master-gift-badge-field", giftBadge],
    "name-color": ["#master-gift-name-color-field", giftNameColor]
  };
  for (const [type, [fieldSelector, input]] of Object.entries(fields)) {
    const active = giftType.value === type;
    document.querySelector(fieldSelector).hidden = !active;
    input.hidden = !active;
    input.required = active;
  }
  const requiresAmount = giftType.value === "coins" || giftType.value === "diamonds";
  const amountField = document.querySelector("#master-gift-amount-field");
  const amount = document.querySelector("#master-gift-amount");
  amountField.hidden = !requiresAmount;
  amount.hidden = !requiresAmount;
  amount.required = requiresAmount;
}

async function loadGiftCatalogs() {
  const paths = ["skins", "profile-frames", "badges"];
  const responses = await Promise.all(paths.map((file) => fetch(`../data/${file}.json`)));
  const failed = responses.find((response) => !response.ok);
  if (failed) throw new Error(`Não foi possível carregar os catálogos (HTTP ${failed.status}).`);
  const [skins, frames, badges] = await Promise.all(responses.map((response) => response.json()));
  const skinOptions = Object.values(skins.categories).flat().map((skin) => {
    const option = document.createElement("option");
    option.value = skin.id;
    option.textContent = skin.name["pt-BR"] || skin.id;
    return option;
  });
  const frameOptions = frames.frames.map((frame) => {
    const option = document.createElement("option");
    option.value = frame.id;
    option.textContent = frame.nome["pt-BR"] || frame.id;
    return option;
  });
  const badgeOptions = badges.badges.map((badge) => {
    const option = document.createElement("option");
    option.value = badge.id;
    option.textContent = badge.name["pt-BR"] || badge.id;
    return option;
  });
  const nameColors = [
    ["black", "Preto"], ["white", "Branco"], ["gray", "Cinza"], ["purple", "Roxo"],
    ["green", "Verde"], ["yellow", "Amarelo"], ["blue", "Azul"], ["gold", "Dourado"]
  ].map(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    return option;
  });
  if (!skinOptions.length || !frameOptions.length || !badgeOptions.length) {
    throw new Error("Um catálogo de itens está vazio.");
  }
  giftSkin.replaceChildren(...skinOptions);
  giftFrame.replaceChildren(...frameOptions);
  giftBadge.replaceChildren(...badgeOptions);
  giftNameColor.replaceChildren(...nameColors);
}

function renderRequests(requests) {
  requestList.replaceChildren();
  if (!requests.length) {
    requestList.textContent = "Nenhuma solicitação pendente.";
    return;
  }
  for (const entry of requests) {
    const card = document.createElement("article");
    card.className = "request-card";
    const title = document.createElement("h2");
    title.textContent = entry.username;
    const uid = document.createElement("small");
    uid.textContent = `UID Firebase: ${entry.uid}`;
    const reason = document.createElement("p");
    reason.textContent = entry.reason;
    const created = document.createElement("small");
    created.textContent = `Solicitado em ${new Date(entry.createdAt).toLocaleString("pt-BR")}`;
    const actions = document.createElement("div");
    actions.className = "actions";
    for (const [action, label, className] of [
      ["approve", "Aprovar por 7 dias", ""],
      ["deny", "Recusar", "danger"]
    ]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.className = className;
      button.addEventListener("click", () => void review(entry.uid, action, button));
      actions.append(button);
    }
    card.append(title, uid, reason, created, actions);
    requestList.append(card);
  }
}

async function refreshRequests() {
  statusElement.textContent = "";
  try {
    const result = await apiRequest("/api/master/requests");
    renderRequests(result.requests);
  } catch (error) {
    statusElement.textContent = error.message;
    if (!sessionStorage.getItem(sessionKey)) {
      loginForm.hidden = false;
      panel.hidden = true;
    }
  }
}

async function review(uid, action, button) {
  button.disabled = true;
  try {
    await apiRequest(`/api/master/requests/${encodeURIComponent(uid)}`, {
      method: "PUT",
      body: { action }
    });
    await refreshRequests();
  } catch (error) {
    statusElement.textContent = error.message;
    button.disabled = false;
  }
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = loginForm.querySelector("button");
  button.disabled = true;
  statusElement.textContent = "";
  try {
    const credentials = Object.fromEntries(new FormData(loginForm));
    const result = await apiRequest("/api/master/login", { method: "POST", body: credentials });
    sessionStorage.setItem(sessionKey, result.token);
    loginForm.hidden = true;
    panel.hidden = false;
    await refreshRequests();
  } catch (error) {
    statusElement.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

document.querySelector("#refresh-requests").addEventListener("click", () => void refreshRequests());
giftType.addEventListener("change", updateGiftFields);
updateGiftFields();
giftSubmit.disabled = true;
void loadGiftCatalogs().then(
  () => { giftSubmit.disabled = false; },
  (error) => { giftStatus.textContent = error.message; }
);
giftForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  giftSubmit.disabled = true;
  giftStatus.textContent = "";
  const data = new FormData(giftForm);
  const type = String(data.get("type"));
  const itemFields = {
    skin: { skinId: String(data.get("skinId")) },
    "profile-frame": { frameId: String(data.get("frameId")) },
    badge: { badgeId: String(data.get("badgeId")) },
    "name-color": { color: String(data.get("color")) }
  };
  const body = Object.hasOwn(itemFields, type)
    ? { type, ...itemFields[type] }
    : { type, amount: Number(data.get("amount")) };
  try {
    await apiRequest(`/api/admin/players/${encodeURIComponent(String(data.get("uid")).trim())}/gift`, {
      method: "POST",
      body
    });
    giftStatus.textContent = "Presente enviado para a caixa de entrada do jogador.";
    giftForm.reset();
    updateGiftFields();
  } catch (error) {
    giftStatus.textContent = error.message;
  } finally {
    giftSubmit.disabled = false;
  }
});
document.querySelector("#logout").addEventListener("click", async () => {
  try {
    await apiRequest("/api/admin/logout", { method: "POST" });
  } catch (error) {
    statusElement.textContent = error.message;
  } finally {
    sessionStorage.removeItem(sessionKey);
    panel.hidden = true;
    loginForm.hidden = false;
    requestList.replaceChildren();
  }
});
