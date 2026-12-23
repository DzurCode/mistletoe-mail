"use client";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

async function svgElementToImage(
  svg: SVGSVGElement,
  width: number,
  height: number,
  stripDynamicEffects = false,
): Promise<HTMLImageElement> {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(width));
  clone.setAttribute("height", String(height));

  if (stripDynamicEffects) {
    clone
      .querySelectorAll(".tree-star-burst, .tree-snowflake")
      .forEach((el) => el.remove());
    clone.querySelectorAll(".tree-light").forEach((el) => {
      (el as SVGElement).style.opacity = "1";
    });
  }

  const serialized = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  try {
    return await loadImage(url);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function renderTreeToPngBlob(
  treeContainer: HTMLElement,
): Promise<Blob> {
  const treeSvg = treeContainer.querySelector<SVGSVGElement>(
    "svg[data-tree-canvas='true']",
  );
  if (!treeSvg) {
    throw new Error("Tree SVG not found");
  }

  const scale = 2;
  const headerHeight = 84;
  const treeWidth = 360 * scale;
  const treeHeight = 440 * scale;
  const width = treeWidth;
  const height = treeHeight + headerHeight;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }

  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }

  // Night-sky background gradient matching the app
  const bg = ctx.createRadialGradient(
    width * 0.5,
    0,
    20,
    width * 0.5,
    height * 0.45,
    height * 0.95,
  );
  bg.addColorStop(0, "#173049");
  bg.addColorStop(1, "#0b1622");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative stars
  const stars = [
    [60, 64, 2.5],
    [130, 38, 1.8],
    [290, 52, 2.4],
    [610, 74, 2.2],
    [664, 150, 1.8],
    [48, 220, 2.0],
    [540, 34, 2.6],
  ] as const;
  ctx.fillStyle = "rgba(253, 230, 138, 0.7)";
  for (const [sx, sy, sr] of stars) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Title above the tree
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 40px Fredoka, Nunito, system-ui, sans-serif";
  ctx.fillText("Mi árbol de Navidad", width / 2, 46);

  // Draw the 2.5D tree SVG
  const treeImage = await svgElementToImage(
    treeSvg,
    treeWidth,
    treeHeight,
    true,
  );
  ctx.drawImage(treeImage, 0, headerHeight, treeWidth, treeHeight);

  // Draw each of the 12 ornaments at their anchor positions
  const ornamentNodes = treeContainer.querySelectorAll<HTMLElement>(
    "[data-ornament-anchor='true']",
  );
  const ornamentSize = 56 * scale;

  for (const node of ornamentNodes) {
    const leftPct = Number(node.dataset.leftPct ?? "0");
    const topPct = Number(node.dataset.topPct ?? "0");
    const cx = (leftPct / 100) * treeWidth;
    const cy = headerHeight + (topPct / 100) * treeHeight;
    const drawX = cx - ornamentSize / 2;
    const drawY = cy - ornamentSize / 2;

    const imgEl = node.querySelector<HTMLImageElement>("img");
    if (imgEl) {
      const loaded = await loadImage(imgEl.src);
      ctx.drawImage(loaded, drawX, drawY, ornamentSize, ornamentSize);
      continue;
    }

    const inlineSvg = node.querySelector<SVGSVGElement>("svg");
    if (inlineSvg) {
      const loaded = await svgElementToImage(
        inlineSvg,
        ornamentSize,
        ornamentSize,
      );
      ctx.drawImage(loaded, drawX, drawY, ornamentSize, ornamentSize);
    }
  }

  // Very small handwritten white pen signature ("Daniel") in the bottom-right corner
  ctx.save();
  ctx.translate(width - 74, height - 48);
  ctx.scale(0.17, 0.17);

  const penStroke = new Path2D(
    "M64 54 L36 144 M47 77 C21 67 21 30 62 30 C106 30 124 62 114 97 C103 136 62 162 18 158 M142 122 C134 114 118 122 114 137 C110 151 122 157 132 148 C139 142 143 130 144 122 C141 138 142 152 148 153 C154 154 162 142 166 124 L160 152 M163 136 C170 122 184 120 185 133 C186 144 182 154 190 154 C198 154 206 142 212 124 C209 139 208 153 218 154 C228 155 240 144 246 130 C254 120 242 115 236 125 C230 135 234 154 248 154 C264 154 282 132 292 104 C301 79 302 52 290 50 C276 48 262 84 260 118 C258 142 272 155 296 164 C312 170 314 174 302 175 C236 162 120 166 8 190 M212 97 C210 90 220 88 222 94 C223 99 216 103 212 99",
  );
  ctx.strokeStyle = "rgba(248, 250, 252, 0.88)";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke(penStroke);
  ctx.restore();

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Could not export PNG blob"));
      }
    }, "image/png");
  });
}
