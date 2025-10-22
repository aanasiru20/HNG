function update(){
  const now = new Date();
  const hoursNum = now.getHours();
  // convert to 12-hour format
  const hours12 = (hoursNum % 12) || 12;
  const hours = hours12.toString().padStart(2,'0');
  const meridian = hoursNum >= 12 ? "pm" : "am";
  const minutes = now.getMinutes().toString().padStart(2,'0');
  const seconds = now.getSeconds().toString().padStart(2,'0');
  // show milliseconds as two-digit centiseconds (00-99)
  const centiseconds = String(Math.floor(now.getMilliseconds() / 10)).padStart(2,'0');
  const digit = `${hours}:${minutes}:${seconds}:${centiseconds} ${meridian}`;
  const el = document.getElementById("test-user-time");
  if (el) el.textContent = digit;
}
update();
// update more frequently so milliseconds appear to run faster/smoother
setInterval(update,50);