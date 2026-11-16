import "@hcaptcha/vanilla-hcaptcha";
import { Form } from "@forms.js/core";

let inputform;

const root = document.getElementById("request-form-root");

if (root) {
  window.rqid = false;

  const captcha = document.createElement("h-captcha");
  Object.entries({
    "auto-render": "true",
    id: "captcha",
    "site-key": "e2480948-c1cc-4f46-ac56-81ea236a50c8",
    size: "compact",
    tabindex: "0"
  }).forEach(([name, value]) => captcha.setAttribute(name, value));

  const requestForm = document.createElement("div");

  captcha.addEventListener("verified", function (e) {
    window.rqid = e.token;
    document.getElementById("requests-submit-button").disabled = false;
  });
  captcha.addEventListener("error", function (e) {
    window.rqid = false;
    console.log(e.error);
  });

  inputform = new Form(requestForm, {
    id: "request-form",
    method: "POST",
    action: "/go/request",
    schema: [
      {
        id: "artist",
        type: "text",
        name: "artist",
        label: "Artist?",
        placeholder: "Ex: EV WAVE",
        required: false
      },
      {
        id: "song",
        type: "text",
        name: "song",
        label: "Song?",
        placeholder: "Ex: Sunshine of My Life",
        required: false
      },
      {
        id: "url",
        type: "url",
        name: "url",
        label: "Link?",
        placeholder: "Ex: https://open.spotify.com/album/1dt05UBROzpddBt6cTfouB",
        required: false
      },
      {
        id: "requesttoken",
        name: "requesttoken",
        type: "hidden"
      },
      {
        id: "requests-submit-button",
        type: "button",
        buttonType: "submit",
        template: "Submit",
        className: "pure-button-primary pure-button"
      }
    ]
  });

  root.appendChild(requestForm);

  const submit = document.getElementById("requests-submit-button");
  const form = document.getElementById("request-form");

  submit.disabled = true;
  form.setAttribute("enctype", "multipart/form-data");
  form.classList.add("pure-form", "pure-form-stacked");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    inputform.validate();
    if (window.rqid && inputform.isValid()) {
      inputform.getField("requesttoken").setValue(window.rqid);
      e.currentTarget.submit();
    }
  });

  form.insertBefore(captcha, submit.parentNode);
}
