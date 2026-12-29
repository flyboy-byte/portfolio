// Pixel-class phone GPUs can drop the whole WebGL context inside gl.generateMipmap
// (Chromium issue 40279678). This builds the smaller texture levels on a 2D canvas
// and hands them to three.js, so the GPU is never asked to make them.
const level = (source, width, height) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d").drawImage(source, 0, 0, width, height);
  return canvas;
};

// Call before the texture is first uploaded.
export const softMips = (texture) => {
  const image = texture?.image;
  if (!image?.width || texture.userData.softMips) return texture;
  texture.userData.softMips = true;
  let { width, height } = image;
  const mips = [image];
  while (width > 1 || height > 1) {
    width = Math.max(1, width >> 1);
    height = Math.max(1, height >> 1);
    mips.push(level(mips[mips.length - 1], width, height));
  }
  texture.mipmaps = mips;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  return texture;
};

export const softMipScene = (scene) =>
  scene.traverse((object) => {
    [].concat(object.material || []).forEach((material) => {
      Object.values(material).forEach((value) => value?.isTexture && softMips(value));
    });
  });
