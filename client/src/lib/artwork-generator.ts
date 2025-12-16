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

const VIBRANT_PALETTES: Record<string, HSLColor[]> = {
  hopeful: [
    { h: 35, s: 95, l: 55 },   // bright orange
    { h: 210, s: 85, l: 55 },  // vibrant blue
    { h: 280, s: 70, l: 60 },  // purple
    { h: 170, s: 75, l: 45 },  // teal
    { h: 45, s: 90, l: 60 },   // golden yellow
    { h: 320, s: 75, l: 55 },  // magenta
  ],
  grateful: [
    { h: 25, s: 90, l: 50 },   // warm orange
    { h: 200, s: 80, l: 50 },  // ocean blue
    { h: 140, s: 65, l: 45 },  // forest green
    { h: 300, s: 60, l: 55 },  // soft purple
    { h: 50, s: 85, l: 55 },   // sunshine yellow
    { h: 180, s: 70, l: 50 },  // cyan
  ],
  peaceful: [
    { h: 220, s: 75, l: 60 },  // serene blue
    { h: 280, s: 55, l: 65 },  // lavender
    { h: 170, s: 60, l: 55 },  // mint
    { h: 320, s: 50, l: 70 },  // soft pink
    { h: 45, s: 70, l: 65 },   // soft gold
    { h: 200, s: 65, l: 55 },  // sky blue
  ],
  anxious: [
    { h: 260, s: 70, l: 50 },  // deep purple
    { h: 200, s: 80, l: 45 },  // intense blue
    { h: 35, s: 85, l: 50 },   // amber
    { h: 340, s: 65, l: 55 },  // rose
    { h: 180, s: 60, l: 45 },  // dark teal
    { h: 290, s: 55, l: 60 },  // orchid
  ],
  frustrated: [
    { h: 15, s: 90, l: 50 },   // fiery red-orange
    { h: 280, s: 75, l: 45 },  // deep violet
    { h: 200, s: 85, l: 40 },  // cobalt blue
    { h: 45, s: 95, l: 50 },   // intense yellow
    { h: 320, s: 80, l: 50 },  // hot pink
    { h: 160, s: 70, l: 40 },  // dark green
  ],
  lonely: [
    { h: 220, s: 60, l: 50 },  // melancholy blue
    { h: 280, s: 50, l: 55 },  // muted purple
    { h: 200, s: 55, l: 60 },  // soft blue
    { h: 340, s: 45, l: 60 },  // dusty rose
    { h: 30, s: 60, l: 55 },   // warm peach
    { h: 170, s: 50, l: 50 },  // sage
  ],
  determined: [
    { h: 220, s: 90, l: 50 },  // bold blue
    { h: 30, s: 95, l: 55 },   // power orange
    { h: 120, s: 70, l: 40 },  // strong green
    { h: 0, s: 80, l: 50 },    // determined red
    { h: 280, s: 70, l: 50 },  // purple
    { h: 50, s: 90, l: 50 },   // golden
  ],
  contemplative: [
    { h: 240, s: 50, l: 55 },  // thoughtful blue
    { h: 290, s: 45, l: 60 },  // soft violet
    { h: 180, s: 55, l: 50 },  // calm teal
    { h: 30, s: 55, l: 60 },   // warm tan
    { h: 200, s: 60, l: 55 },  // sky blue
    { h: 320, s: 40, l: 65 },  // light pink
  ],
};

export async function generateArtwork(canvas: HTMLCanvasElement, artwork: Artwork): Promise<void> {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);
  
  const palette = VIBRANT_PALETTES[artwork.mood] || VIBRANT_PALETTES.contemplative;
  const colors = [...palette].sort(() => Math.random() - 0.5);
  
  drawBaseLayer(ctx, width, height, colors);
  drawGeometricShapes(ctx, width, height, colors, artwork.intensity);
  drawOrganicForms(ctx, width, height, colors, artwork.intensity);
  drawDynamicStrokes(ctx, width, height, colors, artwork.intensity);
  drawAccentDetails(ctx, width, height, colors, artwork);
  drawTextureOverlay(ctx, width, height, colors);
}

function hslToString(color: HSLColor, alpha = 1): string {
  return `hsla(${color.h}, ${color.s}%, ${color.l}%, ${alpha})`;
}

function drawBaseLayer(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[]): void {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, hslToString(colors[0], 0.9));
  gradient.addColorStop(0.5, hslToString(colors[1], 0.85));
  gradient.addColorStop(1, hslToString(colors[2], 0.9));
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  for (let i = 0; i < 8; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const radius = 80 + Math.random() * 150;
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    const radGrad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    radGrad.addColorStop(0, hslToString(color, 0.6));
    radGrad.addColorStop(1, hslToString(color, 0));
    
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, 0, width, height);
  }
}

function drawGeometricShapes(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[], intensity: number): void {
  const numShapes = 12 + Math.floor(intensity / 8);
  
  for (let i = 0; i < numShapes; i++) {
    const color = colors[i % colors.length];
    const alpha = 0.4 + Math.random() * 0.4;
    const shapeType = Math.floor(Math.random() * 5);
    
    ctx.fillStyle = hslToString(color, alpha);
    ctx.strokeStyle = hslToString({ ...color, l: color.l - 15 }, alpha + 0.2);
    ctx.lineWidth = 2 + Math.random() * 4;
    
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = 40 + Math.random() * 120;
    
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.random() * Math.PI * 2);
    
    ctx.beginPath();
    
    switch (shapeType) {
      case 0: // Rectangle
        ctx.rect(-size/2, -size/3, size, size * 0.6);
        break;
      case 1: // Triangle
        ctx.moveTo(0, -size/2);
        ctx.lineTo(size/2, size/2);
        ctx.lineTo(-size/2, size/2);
        ctx.closePath();
        break;
      case 2: // Parallelogram
        ctx.moveTo(-size/2 + size*0.2, -size/3);
        ctx.lineTo(size/2 + size*0.2, -size/3);
        ctx.lineTo(size/2 - size*0.2, size/3);
        ctx.lineTo(-size/2 - size*0.2, size/3);
        ctx.closePath();
        break;
      case 3: // Pentagon
        for (let j = 0; j < 5; j++) {
          const angle = (j / 5) * Math.PI * 2 - Math.PI / 2;
          const px = Math.cos(angle) * size/2;
          const py = Math.sin(angle) * size/2;
          if (j === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        break;
      case 4: // Diamond
        ctx.moveTo(0, -size/2);
        ctx.lineTo(size/3, 0);
        ctx.lineTo(0, size/2);
        ctx.lineTo(-size/3, 0);
        ctx.closePath();
        break;
    }
    
    ctx.fill();
    if (Math.random() > 0.5) ctx.stroke();
    ctx.restore();
  }
}

function drawOrganicForms(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[], intensity: number): void {
  const numForms = 6 + Math.floor(intensity / 12);
  
  for (let i = 0; i < numForms; i++) {
    const color = colors[i % colors.length];
    const alpha = 0.3 + Math.random() * 0.5;
    
    ctx.fillStyle = hslToString(color, alpha);
    ctx.beginPath();
    
    const startX = Math.random() * width;
    const startY = Math.random() * height;
    const points = 5 + Math.floor(Math.random() * 5);
    
    ctx.moveTo(startX, startY);
    
    for (let j = 0; j < points; j++) {
      const cp1x = startX + (Math.random() - 0.5) * 200;
      const cp1y = startY + (Math.random() - 0.5) * 200;
      const cp2x = startX + (Math.random() - 0.5) * 200;
      const cp2y = startY + (Math.random() - 0.5) * 200;
      const endX = startX + (Math.random() - 0.5) * 150;
      const endY = startY + (Math.random() - 0.5) * 150;
      
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
    }
    
    ctx.closePath();
    ctx.fill();
  }
}

function drawDynamicStrokes(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[], intensity: number): void {
  const numStrokes = 8 + Math.floor(intensity / 10);
  
  for (let i = 0; i < numStrokes; i++) {
    const color = colors[i % colors.length];
    const darkerColor = { ...color, l: Math.max(color.l - 30, 15) };
    
    ctx.strokeStyle = hslToString(darkerColor, 0.7 + Math.random() * 0.3);
    ctx.lineWidth = 4 + Math.random() * 12;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    ctx.beginPath();
    
    const startX = Math.random() * width;
    const startY = Math.random() * height;
    
    ctx.moveTo(startX, startY);
    
    const segments = 3 + Math.floor(Math.random() * 4);
    for (let j = 0; j < segments; j++) {
      const cpx = startX + (Math.random() - 0.5) * 300;
      const cpy = startY + (Math.random() - 0.5) * 300;
      const endx = startX + (Math.random() - 0.5) * 250;
      const endy = startY + (Math.random() - 0.5) * 250;
      
      ctx.quadraticCurveTo(cpx, cpy, endx, endy);
    }
    
    ctx.stroke();
  }
  
  // Add crossing lines like harness straps
  const numCrossings = 3 + Math.floor(Math.random() * 3);
  for (let i = 0; i < numCrossings; i++) {
    ctx.strokeStyle = `rgba(20, 20, 25, ${0.6 + Math.random() * 0.3})`;
    ctx.lineWidth = 8 + Math.random() * 10;
    
    ctx.beginPath();
    const startX = Math.random() * width * 0.3;
    const startY = Math.random() * height;
    const endX = width * 0.7 + Math.random() * width * 0.3;
    const endY = Math.random() * height;
    
    const midX = (startX + endX) / 2 + (Math.random() - 0.5) * 100;
    const midY = (startY + endY) / 2 + (Math.random() - 0.5) * 100;
    
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(midX, midY, endX, endY);
    ctx.stroke();
  }
}

function drawAccentDetails(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[], artwork: Artwork): void {
  // Small bright accents
  const numAccents = 15 + Math.floor(artwork.intensity / 5);
  
  for (let i = 0; i < numAccents; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    const brightColor = { ...color, s: Math.min(color.s + 20, 100), l: Math.min(color.l + 15, 80) };
    
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = 3 + Math.random() * 12;
    
    ctx.fillStyle = hslToString(brightColor, 0.8);
    ctx.beginPath();
    
    if (Math.random() > 0.5) {
      ctx.arc(x, y, size, 0, Math.PI * 2);
    } else {
      ctx.rect(x - size/2, y - size/2, size, size);
    }
    ctx.fill();
  }
  
  // Striped patterns
  if (Math.random() > 0.4) {
    const stripeX = Math.random() * width * 0.6 + width * 0.2;
    const stripeWidth = 20 + Math.random() * 40;
    const numStripes = 5 + Math.floor(Math.random() * 5);
    
    for (let i = 0; i < numStripes; i++) {
      const color = colors[i % 2 === 0 ? 0 : 3];
      ctx.fillStyle = hslToString(color, 0.6);
      ctx.fillRect(stripeX + i * stripeWidth * 0.3, 0, stripeWidth * 0.25, height);
    }
  }
  
  // Mood-specific embellishments
  if (artwork.mood === 'hopeful' || artwork.mood === 'grateful') {
    for (let i = 0; i < 8; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const size = 15 + Math.random() * 25;
      
      ctx.strokeStyle = hslToString({ h: 45, s: 90, l: 70 }, 0.6);
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      for (let j = 0; j < 4; j++) {
        const angle = (j / 4) * Math.PI * 2;
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(angle) * size, y + Math.sin(angle) * size);
      }
      ctx.stroke();
    }
  }
  
  if (artwork.mood === 'frustrated' || artwork.mood === 'anxious') {
    for (let i = 0; i < 5; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      
      ctx.strokeStyle = hslToString(colors[4], 0.5);
      ctx.lineWidth = 3;
      ctx.beginPath();
      
      for (let j = 0; j < 8; j++) {
        const angle = (j / 8) * Math.PI * 2;
        const innerRadius = 10;
        const outerRadius = 25 + Math.random() * 15;
        
        if (j % 2 === 0) {
          ctx.lineTo(x + Math.cos(angle) * outerRadius, y + Math.sin(angle) * outerRadius);
        } else {
          ctx.lineTo(x + Math.cos(angle) * innerRadius, y + Math.sin(angle) * innerRadius);
        }
      }
      ctx.closePath();
      ctx.stroke();
    }
  }
}

function drawTextureOverlay(ctx: CanvasRenderingContext2D, width: number, height: number, colors: HSLColor[]): void {
  // Add subtle noise/texture
  for (let i = 0; i < 200; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = 1 + Math.random() * 3;
    
    ctx.fillStyle = `rgba(255, 255, 255, ${0.05 + Math.random() * 0.1})`;
    ctx.fillRect(x, y, size, size);
  }
  
  // Vignette effect
  const vignette = ctx.createRadialGradient(
    width / 2, height / 2, 0,
    width / 2, height / 2, Math.max(width, height) * 0.7
  );
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(0, 0, 0, 0.15)');
  
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}
