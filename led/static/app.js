const log = document.getElementById("log");
 
const btnLed1On = document.getElementById("btnLed1On");
const btnLed1Off = document.getElementById("btnLed1Off");
 
const btnLed2On = document.getElementById("btnLed2On");
const btnLed2Off = document.getElementById("btnLed2Off");
 
 
function writeLog(msg) {
  log.textContent = msg + "\n" + log.textContent;
}
 
 
async function setLed(led, state) {
 
  try {
 
    const r = await fetch("/set_led", {
      method: "POST",
 
      headers: {
        "Content-Type": "application/json"
      },
 
      body: JSON.stringify({
        led: led,
        state: state
      })
    });
 
 
    const j = await r.json();
 
 
    if (j.ok) {
 
      writeLog(
        `${j.cmd} -> ${j.resp}`
      );
 
    } else {
 
      writeLog(
        `ERROR -> ${j.error || j.resp}`
      );
 
    }
 
  } catch (error) {
 
    writeLog(
      `ERROR DE CONEXIÓN -> ${error}`
    );
 
  }
}
 
 
// LED 1
 
btnLed1On.addEventListener(
  "click",
  () => setLed(1, 1)
);
 
btnLed1Off.addEventListener(
  "click",
  () => setLed(1, 0)
);
 
 
// LED 2
 
btnLed2On.addEventListener(
  "click",
  () => setLed(2, 1)
);
 
btnLed2Off.addEventListener(
  "click",
  () => setLed(2, 0)
);
tiene menú contextual
