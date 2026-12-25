const btn = document.getElementById("btn");
const status = document.getElementById("status");
let count = 0;

btn.addEventListener("click", () => {
  count += 1;
  status.textContent = `تم الضغط ${count} مرة`;
});
