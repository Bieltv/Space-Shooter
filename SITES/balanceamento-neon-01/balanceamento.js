document.getElementById("back-to-game-sites")?.addEventListener("click", () => {
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "neonVoidBackToSites" }, "*");
  } else {
    window.location.href = "../../";
  }
});
