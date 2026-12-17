import "./bipVisibility.ts";
const root = document.documentElement;
function finishTravel() {
  delete root.dataset.travelling;
}

// No click interception. Downloads, local anchors and filter updates stay instant.
if ("navigation" in window) {
  const navigation = window.navigation;
  navigation.addEventListener("navigate", trip => {
    finishTravel();
    if (trip.destination.sameDocument || trip.downloadRequest !== null || trip.signal.aborted) return;
    root.dataset.travelling = "";
    trip.signal.addEventListener("abort", finishTravel, { once: true });
  });
  navigation.addEventListener("navigateerror", finishTravel);
  navigation.addEventListener("navigatesuccess", finishTravel);
  window.addEventListener("pagehide", finishTravel);
  window.addEventListener("pageshow", finishTravel);
}
export {};
