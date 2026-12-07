"use strict";

const content = document.querySelector("#content");
const scale = document.querySelector("#scale");
const canvas = document.querySelector("#qr");
const button = document.querySelector("#download");
const status = document.querySelector("#status");

function render() {
  button.disabled = true;
  canvas.hidden = true;
  if (!content.value.trim()) {
    status.textContent = "Enter text or a URL to generate a code.";
    return;
  }
  const bytes = new TextEncoder().encode(content.value);
  if (bytes.length > 500) {
    status.textContent = "Shorten the content to 500 bytes or fewer.";
    return;
  }
  try {
    const qr = new window.QREncoder(-1, 0); // Automatic version, medium error correction.
    qr.addData(String.fromCharCode(...bytes));
    qr.make();
    const modules = qr.getModuleCount();
    const margin = 4;
    const pixels = Number(scale.value);
    canvas.width = canvas.height = (modules + margin * 2) * pixels;
    const context = canvas.getContext("2d");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#000";
    for (let row = 0; row < modules; row++) {
      for (let column = 0; column < modules; column++) {
        if (qr.isDark(row, column)) {
          context.fillRect((column + margin) * pixels, (row + margin) * pixels, pixels, pixels);
        }
      }
    }
    status.textContent = canvas.width + " × " + canvas.height + " px";
    canvas.hidden = false;
    button.disabled = false;
  } catch {
    status.textContent = "The QR code could not be generated. Try shorter text.";
  }
}

content.addEventListener("input", render);
scale.addEventListener("change", render);
button.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "qr-code.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
render();
