const {
  BrowserMultiFormatReader,
  BarcodeFormat,
  DecodeHintType
} = require("@zxing/library");

const video = document.getElementById("camera");
const output = document.getElementById("output");

// 🔧 Restrict to ISBN barcodes only
const hints = new Map();
hints.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.EAN_13]);

const reader = new BrowserMultiFormatReader(hints);

// Start camera normally (preview only)
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
    video.play();
  })
  .catch(err => console.error("Camera error:", err));

document.getElementById("scan").onclick = async () => {
  output.textContent = "📸 Hold ISBN steady...\n";

  try {
    const devices = await reader.listVideoInputDevices();
    const deviceId = devices[0].deviceId;

    reader.decodeFromVideoDevice(deviceId, video, (result, err) => {
      if (result) {
        output.textContent = `✅ ISBN Found: ${result.text}\n`;
        reader.reset(); // 🔴 IMPORTANT
      }
    });
  } catch (e) {
    output.textContent = "❌ Scanner error\n";
    console.error(e);
  }
};
