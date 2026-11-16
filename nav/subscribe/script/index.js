import "@hcaptcha/vanilla-hcaptcha";
import { Form } from "@forms.js/core";

let subscribeform;

const root = document.getElementById("subscribe-form-root");

if (root) {
  window.rqid = false;

  const captcha = document.createElement("h-captcha");
  Object.entries({
    "auto-render": "true",
    id: "captcha",
    "site-key": "e2480948-c1cc-4f46-ac56-81ea236a50c8",
    size: "compact",
    tabindex: "0",
    theme: "dark"
  }).forEach(([name, value]) => captcha.setAttribute(name, value));

  const form = document.createElement("div");

  captcha.addEventListener("verified", function (e) {
    window.rqid = e.token;
    document.getElementById("subscribe-submit-button").disabled = false;
  });
  captcha.addEventListener("error", function (e) {
    window.rqid = false;
    console.log(e.error);
  });

  subscribeform = new Form(form, {
    id: "subscribe-form",
    method: "POST",
    action: "/go/subscribe",
    schema: [
      {
        id: "mailbox",
        type: "email",
        name: "email",
        label: "Email",
        placeholder: "Ex: User@Website.Ext",
        required: true
      },
      {
        id: "token",
        name: "token",
        type: "hidden"
      },
      {
        id: "subscribe-submit-button",
        type: "button",
        buttonType: "submit",
        template: "Subscribe",
        className: "pure-button-primary pure-button"
      }
    ]
  });

  root.appendChild(form);

  const submit = document.getElementById("subscribe-submit-button");
  const subscribeForm = document.getElementById("subscribe-form");

  submit.disabled = true;
  subscribeForm.setAttribute("enctype", "multipart/form-data");
  subscribeForm.classList.add("pure-form", "pure-form-stacked");
  subscribeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    subscribeform.validate();
    if (window.rqid && subscribeform.isValid()) {
      subscribeform.getField("token").setValue(window.rqid);
      e.currentTarget.submit();
    }
  });

  subscribeForm.insertBefore(captcha, submit.parentNode);
}
