function signal() {
  let inpSignal = document.getElementById("inpSignal").value.toLowerCase();
  let massage = document.getElementById("massage");
  if (inpSignal === "") {
    massage.innerHTML = "";
    return;
  }

  if (inpSignal === "red") {
    massage.innerHTML = "Must Stop";
  } else if (inpSignal === "yellow") {
    massage.innerHTML = "Ready to move";
  } else if (inpSignal === "green") {
    massage.innerHTML = "Move now";
  } else {
    massage.innerHTML = "Enter a valid Signal Color";
  }
}
