const status = document.querySelector("#assistant-status");
const siteBase = new URL("./", import.meta.url).href;
try {
  const {boot} = await import("./runtime/index.js");
  await boot("#agent-app", {
    originUrl: siteBase,
    sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href
  });
  if (status) status.textContent = "The agent interface is ready and the free demo above works without a key";
} catch (error) {
  console.error(error);
  if (status) status.textContent = "The agent interface could not load here and the free demo above still works without a key";
}
