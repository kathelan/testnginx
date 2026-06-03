const params = new URLSearchParams(window.location.search);

const context = {
  firstId: params.get("firstId") || "CLIENT-10001",
  secondId: params.get("secondId") || "CASE-20002",
  formName: params.get("formName") || "CLIENT_DETAILS",
  returnMode: params.get("returnMode") || "START_IN_FRONTEND_A",
};

const pageByFormName = {
  CLIENT_DETAILS: {
    title: "Widok szczegolow klienta",
    description: "Frontend A pokazuje ekran szczegolow klienta dla przekazanych identyfikatorow.",
  },
  CLIENT_HISTORY: {
    title: "Historia klienta",
    description: "Frontend A pokazuje historie klienta, bo formName ma wartosc CLIENT_HISTORY.",
  },
  CLIENT_DOCUMENTS: {
    title: "Dokumenty klienta",
    description: "Frontend A pokazuje dokumenty klienta, bo formName ma wartosc CLIENT_DOCUMENTS.",
  },
};

const selectedPage = pageByFormName[context.formName] || {
  title: `Widok dla ${context.formName}`,
  description: "Frontend A nie zna tej nazwy formularza, wiec pokazuje widok domyslny.",
};

setText("pageTitle", selectedPage.title);
setText("firstIdValue", context.firstId);
setText("secondIdValue", context.secondId);
setText("formNameValue", context.formName);
setText("returnModeValue", context.returnMode);

document.querySelector("#selectedView").innerHTML = `
  <h2>${escapeHtml(selectedPage.title)}</h2>
  <p>${escapeHtml(selectedPage.description)}</p>
`;

setInput("firstIdInput", context.firstId);
setInput("secondIdInput", context.secondId);
setInput("formNameInput", context.formName);
setInput("startedAtInput", new Date().toISOString());

const entries = [...params.entries()];
document.querySelector("#queryDetails").innerHTML =
  entries.length === 0
    ? "<div><dt>Status</dt><dd>Start bez parametrow w URL.</dd></div>"
    : entries
        .map(([key, value]) => `<div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`)
        .join("");

function setText(id, value) {
  document.querySelector(`#${id}`).textContent = value;
}

function setInput(id, value) {
  document.querySelector(`#${id}`).value = value;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const escapes = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return escapes[char];
  });
}
