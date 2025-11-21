export function setupCatFactButton() {
  const btn = document.getElementById("cat-image-button");
  const img = document.getElementById("cat-image");
  if (!btn || !img) return;

  btn.addEventListener("click", async () => {
    try {
      const res = await fetch("https://api.thecatapi.com/v1/images/search");
      const data = await res.json();
      img.src = data?.[0]?.url ?? "";
    } catch (e) {
      console.error("Error cargando imagen de gato:", e);
    }
  });
}