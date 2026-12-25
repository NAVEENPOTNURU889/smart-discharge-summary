const form = document.getElementById("summary-form");
const result = document.getElementById("result");
const summaryText = document.getElementById("summary-text");
const errorBox = document.getElementById("error");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorBox.textContent = "";
  const data = Object.fromEntries(new FormData(form).entries());

  try {
    const response = await fetch("/api/summary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error((payload.errors || ["Something went wrong"]).join(", "));
    summaryText.textContent = payload.summaryText;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth" });
  } catch (error) {
    errorBox.textContent = error.message;
  }
});

document.getElementById("copy-btn").addEventListener("click", async () => {
  await navigator.clipboard.writeText(summaryText.textContent);
  alert("Summary copied.");
});

document.getElementById("print-btn").addEventListener("click", () => window.print());
