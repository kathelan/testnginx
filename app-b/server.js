import express from "express";

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: false }));

app.get("/app-b/", (_req, res) => {
  res.redirect(302, "/app-a/");
});

app.post("/app-b/entry", (req, res) => {
  const firstId = req.body.firstId || "missing-first-id";
  const secondId = req.body.secondId || "missing-second-id";
  const formName = req.body.formName || "UNKNOWN_FORM";
  const sourceApp = req.body.sourceApp || "unknown";
  const startedAt = req.body.startedAt || "";

  res.type("html").send(renderPage({ firstId, secondId, formName, sourceApp, startedAt }));
});

function renderPage({ firstId, secondId, formName, sourceApp, startedAt }) {
  const getParams = new URLSearchParams({
    returnMode: "GET_DIRECT_TO_FRONTEND_A",
    firstId,
    secondId,
    formName,
    result: "ok-from-b",
  });

  return `<!doctype html>
<html lang="pl">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Aplikacja B</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        color: #17202b;
        background: #f3f0ea;
      }
      main {
        width: min(980px, calc(100% - 32px));
        margin: 0 auto;
        padding: 48px 0;
        display: grid;
        gap: 18px;
      }
      section {
        background: #ffffff;
        border: 1px solid #ded7cc;
        border-radius: 8px;
        padding: 28px;
        box-shadow: 0 16px 32px rgba(23, 32, 43, 0.08);
      }
      h1, h2, p { margin-top: 0; }
      h1 { margin-bottom: 10px; font-size: clamp(32px, 7vw, 54px); line-height: 1; }
      p { color: #4f5d6c; line-height: 1.6; }
      dl {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        margin: 24px 0;
      }
      div.field {
        border: 1px solid #ded7cc;
        border-radius: 8px;
        padding: 14px;
        background: #fbfaf7;
      }
      dt {
        margin-bottom: 6px;
        color: #68717d;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0;
      }
      dd { margin: 0; overflow-wrap: anywhere; font-weight: 700; }
      .actions { display: flex; flex-wrap: wrap; gap: 12px; }
      button, a.button {
        min-height: 44px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border: 0;
        border-radius: 8px;
        padding: 0 18px;
        background: #6b563b;
        color: #ffffff;
        font: inherit;
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
      }
      a.button { background: #1f6d55; }
      button:hover { background: #55452f; }
      a.button:hover { background: #195844; }
      @media (max-width: 720px) { dl { grid-template-columns: 1fr; } }
    </style>
  </head>
  <body>
    <main>
      <section>
        <p>Frontend / aplikacja B</p>
        <h1>Aplikacja B</h1>
        <p>B odebrala POST z aplikacji A. Teraz mozesz wrocic do A wariantem A albo B.</p>

        <dl>
          <div class="field"><dt>firstId</dt><dd>${escapeHtml(firstId)}</dd></div>
          <div class="field"><dt>secondId</dt><dd>${escapeHtml(secondId)}</dd></div>
          <div class="field"><dt>formName</dt><dd>${escapeHtml(formName)}</dd></div>
          <div class="field"><dt>sourceApp</dt><dd>${escapeHtml(sourceApp)}</dd></div>
          <div class="field"><dt>startedAt</dt><dd>${escapeHtml(startedAt)}</dd></div>
        </dl>

        <div class="actions">
          <form method="POST" action="/app-a/return">
            <input type="hidden" name="firstId" value="${escapeHtml(firstId)}" />
            <input type="hidden" name="secondId" value="${escapeHtml(secondId)}" />
            <input type="hidden" name="formName" value="${escapeHtml(formName)}" />
            <input type="hidden" name="result" value="ok-from-b" />
            <button type="submit">Wariant A: POST do backendu A</button>
          </form>

          <a class="button" href="/app-a/client-context?${getParams.toString()}">Wariant B: GET do frontendu A</a>
        </div>
      </section>
    </main>
  </body>
</html>`;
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

app.listen(port, () => {
  console.log(`app-b listening on ${port}`);
});
