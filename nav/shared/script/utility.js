let oldGross,
intentSecret,
intentInterval;

export function capCase (string) {
  const letter = string.charCodeAt(0);
  if (letter < 91 && letter > 64) return string;
  const capletter = String.fromCharCode(letter - 32),
  nth = string.length;
  let novastr = capletter,
  itR8 = nth,
  cur;
  for (;itR8;--itR8) {
    cur = nth - itR8;
    if (!cur) continue;
    novastr = novastr + string[nth - itR8];
  }
  return novastr;
}

export function Dbounce(func, delay) {
  let timeout;
  return function() {
    const context = this,
    args = arguments;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), delay);
  };
}

export function throttle(functN, Dlay) {
  let pre = 0;
  return function() {
    if (Date.now() - pre > Dlay) {
      pre = Date.now();
      return functN.apply(this, arguments);
    }
  }
}

export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function refreshStatus(stripe) {
  const {paymentIntent: {status}} = await stripe.retrievePaymentIntent(intentSecret);
  console.log(status);
  return status;
}

export async function handleServerResponse (response,stripe) {
  const statumMsg = document.getElementById("payment-message");
  if (intentSecret) response.status = await refreshStatus(stripe);

  console.log(response.status);
  if (response.error) {
    statumMsg.textContent = `Something is amiss: ${JSON.stringify(response.error)}!`;
  } else if (response.status === "requires_action") {
    const {
      error,
      paymentIntent: {client_secret, status, id}
    } = await stripe.handleNextAction({
      clientSecret: response.client_secret
    });

    if (error) {
      statumMsg.textContent = `Something is amiss: ${error.message}!`;
    } else {
      intentSecret = client_secret;

      if (status === "requires_action") {
        statumMsg.textContent = "Payment cancelled prematurely!";
        return handleServerResponse(response,stripe);
      }
      statumMsg.textContent = `Payment successful!!`;
      window.location.href = `/go/message?id=${id}`;
    }
  } else if (response.status === "succeeded") {
    statumMsg.textContent = `Payment successful!`;
    window.location.href = `/go/message?id=${id}`;
  }
}

function formatNumber(n) {
  return n.replace(/\D/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function calculateGrossAmount(netAmount) {
  if (!netAmount) netAmount = .5;
  const percent = 2.9,
  fixed = .30,
  grossAmount = (netAmount + fixed) / (1 - percent / 100);
  return Math.round(grossAmount * 100) / 100;
}

export function formatCurrency(input, blur) {
    if (input.value === "") return;

    var input_val = input.value;

    if (input_val.startsWith("US$ ")) {
        input_val = input_val.substring(4);
    }

    var parsed_val = input_val.replace(/,/g, "");
    var newVal = parseFloat(parsed_val);

    if (blur === "blur") {
        var grossNew = calculateGrossAmount(newVal);
        if (!oldGross || oldGross !== newVal) {
            input_val = grossNew.toString();
            oldGross = grossNew;
        }
        else return;
    } else {
        input_val = parsed_val;
    }

    var original_len = input.value.length;
    var caret_pos = input.selectionStart;

    if (input_val.indexOf(".") >= 0) {
        var decimal_pos = input_val.indexOf(".");
        var left_side = input_val.substring(0, decimal_pos);
        var right_side = input_val.substring(decimal_pos + 1);

        left_side = formatNumber(left_side);
        right_side = right_side.replace(/\D/g, "");

        if (blur === "blur") {
            right_side += "00";
            right_side = right_side.substring(0, 2);
        }

        right_side = right_side.substring(0, 2);
        input_val = "US$ " + left_side + "." + right_side;

    } else {
        input_val = formatNumber(input_val);
        input_val = "US$ " + input_val;

        if (blur === "blur" && input_val === "US$ ") input_val += "0.50";
        else if (blur === "blur") input_val += ".00";
    }

    input.value = input_val;

    var updated_len = input_val.length;
    caret_pos = updated_len - original_len + caret_pos;
    input.setSelectionRange(caret_pos, caret_pos);
}
