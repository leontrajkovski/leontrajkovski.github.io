// Keep the mailto link working with or without JavaScript.
const contact = document.querySelector(".header-contact");
const email = contact.querySelector("a").href.slice("mailto:".length);
const copy = document.createElement("button");
copy.type = "button";
copy.textContent = "Copy email";
copy.setAttribute("aria-live", "polite");
contact.append(copy);

copy.addEventListener("click", async () => {
  // Lock immediately, including while the browser is writing the address.
  copy.disabled = true;
  try {
    await navigator.clipboard.writeText(email);
    copy.textContent = "Copied!";
    setTimeout(() => {
      copy.textContent = "Copy email";
      copy.disabled = false;
    }, 2500);
  } catch {
    // If the browser blocks clipboard access, make the address selectable.
    const address = document.createElement("span");
    address.className = "email-address";
    address.textContent = email;
    address.tabIndex = -1;
    copy.replaceWith(address);
    address.focus();
    window.getSelection().selectAllChildren(address);
  }
});
