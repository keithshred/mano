interface Artwork {
  sentiment: string;
  mood: string;
  colors: string[];
  intensity: number;
}

interface HSLColor {
  h: number;
  s: number;
  l: number;
}

const NATURE_PALETTES: Record<string, HSLColor[]> = {
  hopeful: [
    { h: 45, s: 65, l: 70 },    // warm gold
    { h: 30, s: 55, l: 65 },    // soft peach
    { h: 200, s: 45, l: 65 },   // sky blue
    { h: 120, s: 35, l: 55 },   // soft green
    { h: 15, s: 60, l: 60 },    // coral
    { h: 55, s: 50, l: 75 },    // cream yellow
  ],
  grateful: [
    { h: 35, s: 70, l: 55 },    // harvest orange
    { h: 25, s: 50, l: 45 },    // warm brown
    { h: 80, s: 45, l: 50 },    // olive green
    { h: 200, s: 40, l: 60 },   // soft blue
    { h: 45, s: 55, l: 65 },    // golden wheat
    { h: 15, s: 45, l: 50 },    // terracotta
  ],
  peaceful: [
    { h: 200, s: 35, l: 70 },   // soft sky
    { h: 170, s: 30, l: 60 },   // sage mint
    { h: 45, s: 40, l: 75 },    // cream
    { h: 220, s: 25, l: 65 },   // lavender blue
    { h: 90, s: 35, l: 55 },    // meadow green
    { h: 30, s: 35, l: 70 },    // soft sand
  ],
  anxious: [
    { h: 220, s: 50, l: 45 },   // deep blue
    { h: 270, s: 35, l: 50 },   // muted purple
    { h: 180, s: 40, l: 40 },   // dark teal
    { h: 35, s: 45, l: 55 },    // muted amber
    { h: 200, s: 45, l: 55 },   // steel blue
    { h: 280, s: 30, l: 45 },   // dusty violet
  ],
  frustrated: [
    { h: 15, s: 65, l: 50 },    // burnt orange
    { h: 35, s: 55, l: 45 },    // rust
    { h: 280, s: 40, l: 40 },   // deep purple
    { h: 200, s: 50, l: 35 },   // navy blue
    { h: 45, s: 70, l: 55 },    // golden
    { h: 0, s: 50, l: 45 },     // deep red
  ],
  lonely: [
    { h: 220, s: 30, l: 55 },   // misty blue
    { h: 200, s: 25, l: 65 },   // pale blue
    { h: 270, s: 20, l: 60 },   // soft lavender
    { h: 45, s: 25, l: 70 },    // pale cream
    { h: 180, s: 25, l: 50 },   // muted teal
    { h: 30, s: 30, l: 60 },    // soft beige
  ],
  determined: [
    { h: 220, s: 55, l: 45 },   // bold blue
    { h: 35, s: 65, l: 50 },    // amber gold
    { h: 120, s: 45, l: 35 },   // forest green
    { h: 15, s: 55, l: 50 },    // burnt sienna
    { h: 45, s: 60, l: 55 },    // golden
    { h: 200, s: 50, l: 40 },   // deep sky
  ],
  contemplative: [
    { h: 220, s: 30, l: 55 },   // thoughtful blue
    { h: 180, s: 25, l: 50 },   // sage teal
    { h: 45, s: 35, l: 65 },    // soft gold
    { h: 270, s: 20, l: 60 },   // lavender
    { h: 90, s: 30, l: 50 },    // moss green
    { h: 30, s: 40, l: 60 },    // warm tan
  ],
};

type NatureScene = 'meadow' | 'mountains' | 'waves' | 'forest' | 'sky';

export async function generateArtwork(canvas: HTMLCanvasElement, artwork: Artwork): Promise<void> {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);
  
  const palette = NATURE_PALETTES[artwork.mood] || NATURE_PALETTES.contemplative;
  const colors = [...palette].sort(() => Math.random() - 0.5);
  
  const scenes: NatureScene[] = ['meadow', 'mountains', 'waves', 'forest', 'sky'];
  const scene = scenes[Math.floor(Math.random() * scenes.length)];
  
  drawSkyGradient(ctx, width, height, colors);
  
  switch (scene) {
    case 'meadow':
      drawMeadowScene(ctx, width, height, colors, artwork.intensity);
      break;
    case 'mountains':
      drawMountainScene(ctx, width, height, colors, artwork.intensity);
      break;
    case 'waves':
      drawWaveScene(ctx, width, height, colors, artwork.intensity);
      break;
    case 'forest':
      drawForestScene(ctx, width, height, colors, artwork.intensity);
      break;
    case 'sky':
      drawAbstractSkyScene(ctx, width, height, colors, artwork.intensity);
      break;
  }
  
  addImpressionistTexture(ctx, width, height, colors, artwork.intensity);
  addSoftVignette(ctx, width, height);
}

function hslToString(color: HSLColor, alpha = 1): string {
  return `hsla(${color.h}, ${color.s}%, ${color.l}%, ${alpha})`;
}

function drawSkyGradient(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[]): void {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  const skyColor = { ...colors[0], l: Math.min(colors[0].l + 15, 85) };
  const horizonColor = { ...colors[1], l: Math.min(colors[1].l + 20, 90) };
  
  gradient.addColorStop(0, hslToString(skyColor, 1));
  gradient.addColorStop(0.4, hslToString(horizonColor, 0.9));
  gradient.addColorStop(1, hslToString({ ...colors[2], l: colors[2].l + 10 }, 0.8));
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  for (let i = 0; i < 5; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height * 0.4;
    const radius = 60 + Math.random() * 100;
    
    const cloudGrad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    cloudGrad.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
    cloudGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    ctx.fillStyle = cloudGrad;
    ctx.fillRect(0, 0, width, height);
  }
}

function drawMeadowScene(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[], intensity: number): void {
  const groundY = height * 0.55;
  
  const groundGrad = ctx.createLinearGradient(0, groundY, 0, height);
  const grassColor = { h: 85, s: 45, l: 45 };
  groundGrad.addColorStop(0, hslToString({ ...grassColor, l: 55 }, 0.9));
  groundGrad.addColorStop(1, hslToString({ ...grassColor, l: 35 }, 1));
  
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, groundY, width, height - groundY);
  
  const grassBladeCount = 150 + Math.floor(intensity * 3);
  for (let i = 0; i < grassBladeCount; i++) {
    const x = Math.random() * width;
    const baseY = groundY + Math.random() * (height - groundY) * 0.3;
    const bladeHeight = 20 + Math.random() * 60;
    const sway = (Math.random() - 0.5) * 15;
    
    const grassShade = { h: 80 + Math.random() * 30, s: 40 + Math.random() * 20, l: 35 + Math.random() * 25 };
    ctx.strokeStyle = hslToString(grassShade, 0.7);
    ctx.lineWidth = 1 + Math.random() * 2;
    
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + sway, baseY - bladeHeight * 0.6, x + sway * 1.5, baseY - bladeHeight);
    ctx.stroke();
  }
  
  const flowerCount = 80 + Math.floor(intensity * 2);
  for (let i = 0; i < flowerCount; i++) {
    const x = Math.random() * width;
    const y = groundY + 10 + Math.random() * (height - groundY - 30);
    const size = 2 + Math.random() * 6;
    
    const flowerColor = colors[Math.floor(Math.random() * colors.length)];
    const brightFlower = { ...flowerColor, s: Math.min(flowerColor.s + 20, 80), l: Math.min(flowerColor.l + 15, 75) };
    
    ctx.fillStyle = hslToString(brightFlower, 0.9);
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    
    if (size > 4 && Math.random() > 0.5) {
      ctx.fillStyle = hslToString({ h: 45, s: 80, l: 65 }, 0.9);
      ctx.beginPath();
      ctx.arc(x, y, size * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  const tallFlowerCount = 25 + Math.floor(intensity / 3);
  for (let i = 0; i < tallFlowerCount; i++) {
    const x = Math.random() * width;
    const baseY = groundY + Math.random() * 30;
    const stemHeight = 40 + Math.random() * 80;
    
    ctx.strokeStyle = hslToString({ h: 100, s: 35, l: 40 }, 0.8);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(x + (Math.random() - 0.5) * 10, baseY - stemHeight);
    ctx.stroke();
    
    const petalColor = colors[Math.floor(Math.random() * 3)];
    const numPetals = 5 + Math.floor(Math.random() * 3);
    const petalSize = 4 + Math.random() * 8;
    
    for (let p = 0; p < numPetals; p++) {
      const angle = (p / numPetals) * Math.PI * 2;
      const px = x + Math.cos(angle) * petalSize;
      const py = (baseY - stemHeight) + Math.sin(angle) * petalSize;
      
      ctx.fillStyle = hslToString(petalColor, 0.85);
      ctx.beginPath();
      ctx.arc(px, py, petalSize * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawMountainScene(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[], intensity: number): void {
  const numLayers = 4 + Math.floor(Math.random() * 2);
  
  for (let layer = 0; layer < numLayers; layer++) {
    const layerProgress = layer / (numLayers - 1);
    const baseY = height * (0.3 + layerProgress * 0.4);
    
    const mountainColor = {
      h: 200 + (1 - layerProgress) * 30,
      s: 25 + layerProgress * 20,
      l: 70 - layerProgress * 35
    };
    
    if (layer === 0) {
      mountainColor.l = 85;
      mountainColor.s = 10;
    }
    
    ctx.fillStyle = hslToString(mountainColor, 0.9 - layerProgress * 0.1);
    ctx.beginPath();
    ctx.moveTo(0, height);
    
    const peaks = 3 + Math.floor(Math.random() * 3);
    const segmentWidth = width / peaks;
    
    for (let p = 0; p <= peaks; p++) {
      const x = p * segmentWidth;
      const peakHeight = baseY - (30 + Math.random() * 80 * (1 - layerProgress * 0.5));
      
      if (p === 0) {
        ctx.lineTo(0, peakHeight + 20);
      }
      
      const prevX = (p - 0.5) * segmentWidth;
      const nextX = (p + 0.5) * segmentWidth;
      
      if (p < peaks) {
        ctx.lineTo(prevX + segmentWidth * 0.3, peakHeight + Math.random() * 20);
        ctx.lineTo(x + segmentWidth * 0.5, peakHeight);
        ctx.lineTo(nextX - segmentWidth * 0.2, peakHeight + Math.random() * 30);
      }
    }
    
    ctx.lineTo(width, baseY + 50);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();
    
    if (layer === 0) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.beginPath();
      const snowLineY = baseY - 40;
      ctx.moveTo(0, snowLineY);
      
      for (let x = 0; x < width; x += 20) {
        const snowY = snowLineY - 10 + Math.sin(x * 0.05) * 15 + Math.random() * 10;
        ctx.lineTo(x, snowY);
      }
      ctx.lineTo(width, snowLineY);
      ctx.lineTo(width, snowLineY - 60);
      ctx.lineTo(0, snowLineY - 60);
      ctx.closePath();
      ctx.fill();
    }
  }
  
  const waterY = height * 0.75;
  const waterGrad = ctx.createLinearGradient(0, waterY, 0, height);
  waterGrad.addColorStop(0, hslToString({ h: 200, s: 35, l: 55 }, 0.6));
  waterGrad.addColorStop(1, hslToString({ h: 210, s: 40, l: 45 }, 0.7));
  
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, waterY, width, height - waterY);
  
  for (let i = 0; i < 8; i++) {
    const y = waterY + Math.random() * (height - waterY);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x < width; x += 10) {
      ctx.lineTo(x, y + Math.sin(x * 0.02 + i) * 3);
    }
    ctx.stroke();
  }
}

function drawWaveScene(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[], intensity: number): void {
  const numWaves = 8 + Math.floor(intensity / 10);
  
  for (let wave = 0; wave < numWaves; wave++) {
    const waveProgress = wave / numWaves;
    const baseY = height * 0.2 + waveProgress * height * 0.7;
    
    const waveColor = colors[wave % colors.length];
    const adjustedColor = {
      ...waveColor,
      l: waveColor.l - waveProgress * 15,
      s: waveColor.s + (1 - waveProgress) * 10
    };
    
    ctx.fillStyle = hslToString(adjustedColor, 0.7);
    ctx.beginPath();
    ctx.moveTo(0, height);
    
    const amplitude = 20 + Math.random() * 40;
    const frequency = 0.008 + Math.random() * 0.012;
    const phase = Math.random() * Math.PI * 2;
    
    for (let x = 0; x <= width; x += 5) {
      const y = baseY + Math.sin(x * frequency + phase) * amplitude;
      
      const ruffleY = y + Math.sin(x * 0.05 + wave) * 8;
      
      if (x === 0) {
        ctx.moveTo(x, ruffleY);
      } else {
        ctx.lineTo(x, ruffleY);
      }
    }
    
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();
    
    ctx.strokeStyle = hslToString({ ...adjustedColor, l: adjustedColor.l + 15 }, 0.4);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 3) {
      const y = baseY + Math.sin(x * frequency + phase) * amplitude;
      const detailY = y + Math.sin(x * 0.05 + wave) * 8;
      
      if (x === 0) {
        ctx.moveTo(x, detailY - 5);
      } else {
        ctx.lineTo(x, detailY - 5);
      }
    }
    ctx.stroke();
  }
}

function drawForestScene(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[], intensity: number): void {
  const groundY = height * 0.6;
  
  const groundGrad = ctx.createLinearGradient(0, groundY, 0, height);
  groundGrad.addColorStop(0, hslToString({ h: 90, s: 35, l: 45 }, 0.9));
  groundGrad.addColorStop(1, hslToString({ h: 80, s: 30, l: 30 }, 1));
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, groundY, width, height - groundY);
  
  const numTrees = 12 + Math.floor(intensity / 8);
  
  interface TreeData {
    x: number;
    y: number;
    height: number;
    width: number;
    layer: number;
  }
  
  const trees: TreeData[] = [];
  for (let i = 0; i < numTrees; i++) {
    trees.push({
      x: Math.random() * width,
      y: groundY - 10 + Math.random() * 30,
      height: 80 + Math.random() * 120,
      width: 30 + Math.random() * 50,
      layer: Math.floor(Math.random() * 3)
    });
  }
  
  trees.sort((a, b) => a.layer - b.layer);
  
  for (const tree of trees) {
    const layerDarkness = tree.layer * 10;
    const trunkColor = { h: 30, s: 35, l: 30 - layerDarkness };
    const foliageColor = { h: 110 + Math.random() * 30, s: 40, l: 40 - layerDarkness };
    
    ctx.fillStyle = hslToString(trunkColor, 0.9);
    ctx.fillRect(tree.x - 5, tree.y, 10, tree.height * 0.3);
    
    const layers = 4;
    for (let l = 0; l < layers; l++) {
      const layerY = tree.y - l * (tree.height / layers);
      const layerWidth = tree.width * (1 - l * 0.15);
      
      ctx.fillStyle = hslToString({ ...foliageColor, l: foliageColor.l + l * 5 }, 0.85);
      ctx.beginPath();
      ctx.moveTo(tree.x, layerY - tree.height / layers);
      ctx.lineTo(tree.x - layerWidth / 2, layerY);
      ctx.lineTo(tree.x + layerWidth / 2, layerY);
      ctx.closePath();
      ctx.fill();
    }
  }
  
  const shrubCount = 30 + Math.floor(intensity);
  for (let i = 0; i < shrubCount; i++) {
    const x = Math.random() * width;
    const y = groundY + Math.random() * (height - groundY) * 0.5;
    const size = 8 + Math.random() * 20;
    
    const shrubColor = { h: 100 + Math.random() * 40, s: 45, l: 35 + Math.random() * 15 };
    ctx.fillStyle = hslToString(shrubColor, 0.8);
    
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(x - size * 0.5, y + size * 0.2, size * 0.7, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(x + size * 0.5, y + size * 0.2, size * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawAbstractSkyScene(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[], intensity: number): void {
  const numStrokes = 60 + Math.floor(intensity * 2);
  
  for (let i = 0; i < numStrokes; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const strokeWidth = 20 + Math.random() * 60;
    const strokeHeight = 5 + Math.random() * 15;
    
    const color = colors[Math.floor(Math.random() * colors.length)];
    const variation = {
      ...color,
      h: color.h + (Math.random() - 0.5) * 20,
      l: color.l + (Math.random() - 0.5) * 20
    };
    
    ctx.fillStyle = hslToString(variation, 0.6 + Math.random() * 0.3);
    
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((Math.random() - 0.5) * 0.5);
    
    ctx.beginPath();
    ctx.ellipse(0, 0, strokeWidth, strokeHeight, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
  }
  
  const cloudLayers = 5;
  for (let layer = 0; layer < cloudLayers; layer++) {
    const layerY = height * 0.2 + layer * height * 0.15;
    const puffCount = 8 + Math.floor(Math.random() * 5);
    
    for (let p = 0; p < puffCount; p++) {
      const x = (p / puffCount) * width + (Math.random() - 0.5) * 100;
      const y = layerY + (Math.random() - 0.5) * 40;
      const size = 30 + Math.random() * 50;
      
      const cloudColor = { h: 0, s: 0, l: 90 + Math.random() * 10 };
      ctx.fillStyle = hslToString(cloudColor, 0.4);
      
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function addImpressionistTexture(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[], intensity: number): void {
  const dotCount = 200 + Math.floor(intensity * 5);
  
  for (let i = 0; i < dotCount; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = 1 + Math.random() * 4;
    
    const color = colors[Math.floor(Math.random() * colors.length)];
    const dotColor = {
      ...color,
      l: color.l + (Math.random() - 0.5) * 30,
      s: color.s + (Math.random() - 0.5) * 20
    };
    
    ctx.fillStyle = hslToString(dotColor, 0.3 + Math.random() * 0.4);
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  
  const strokeCount = 50 + Math.floor(intensity);
  for (let i = 0; i < strokeCount; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const length = 10 + Math.random() * 30;
    const angle = Math.random() * Math.PI * 2;
    
    const color = colors[Math.floor(Math.random() * colors.length)];
    ctx.strokeStyle = hslToString(color, 0.2 + Math.random() * 0.3);
    ctx.lineWidth = 1 + Math.random() * 3;
    ctx.lineCap = 'round';
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    ctx.stroke();
  }
}

function addSoftVignette(ctx: CanvasRenderingContext2D, width: number, height: number): void {
  const vignette = ctx.createRadialGradient(
    width / 2, height / 2, 0,
    width / 2, height / 2, Math.max(width, height) * 0.7
  );
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(0.7, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(0, 0, 0, 0.12)');
  
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
  
  ctx.fillStyle = 'rgba(255, 248, 240, 0.05)';
  ctx.fillRect(0, 0, width, height);
}
