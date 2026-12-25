import sharp from "sharp";

const background = [243, 244, 244];

/** Makes pixels that match the page transparent, so no edge shows around a picture. */
export async function withoutBackground(photo, width, height) {
  const data = await sharp(photo)
    .resize(width, height, { fit: "fill" })
    .ensureAlpha()
    .raw()
    .toBuffer();
  for (let i = 0; i < data.length; i += 4) {
    const difference = Math.max(...background.map((value, c) => Math.abs(data[i + c] - value)));
    data[i + 3] = Math.min(255, difference * 40);
  }
  return sharp(data, { raw: { width, height, channels: 4 } });
}
