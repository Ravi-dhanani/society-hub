const fs = require("fs");
const path = require("path");
const { v4: uuid } = require("uuid");

const saveBase64Image = async (base64) => {
  const uploadDir = path.join(__dirname, "../uploads");

  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const matches = base64.match(/^data:(.+);base64,(.+)$/);

  const ext = matches[1].split("/")[1];

  const buffer = Buffer.from(matches[2], "base64");

  const fileName = `${uuid()}.${ext}`;

  fs.writeFileSync(path.join(uploadDir, fileName), buffer);

  return `/uploads/${fileName}`;
};

module.exports = saveBase64Image;
