const STORAGE_KEY = "jules95.hideWelcome";

export const isWelcomeHidden = () => localStorage.getItem(STORAGE_KEY) === "1";

export const setWelcomeHidden = (hidden: boolean) =>
  localStorage.setItem(STORAGE_KEY, hidden ? "1" : "0");
