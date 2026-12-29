export const COMPOSER_ID = "composer-text";

// Takes you to the box for writing a post. False when this page has none
export const focusComposer = () => {
  const textBox = document.getElementById(COMPOSER_ID);
  if (!textBox) return false;
  window.scrollTo(0, 0);
  textBox.focus();
  return true;
};
