interface Artwork {
  sentiment: string;
  mood: string;
  colors: string[];
  intensity: number;
}

export async function generateArtwork(canvas: HTMLCanvasElement, artwork: Artwork): Promise<void> {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { width, height } = canvas;
  
  // Clear canvas
  ctx.clearRect(0, 0, width, height);
  
  // Parse HSL colors for manipulation
  const colors = artwork.colors.map(parseHSL);
  
  // Generate artwork based on sentiment and mood
  switch (artwork.sentiment) {
    case 'positive':
      await generatePositiveArtwork(ctx, width, height, colors, artwork);
      break;
    case 'negative':
      await generateNegativeArtwork(ctx, width, height, colors, artwork);
      break;
    case 'contemplative':
      await generateContemplativeArtwork(ctx, width, height, colors, artwork);
      break;
    case 'determined':
      await generateDeterminedArtwork(ctx, width, height, colors, artwork);
      break;
    default:
      await generateDefaultArtwork(ctx, width, height, colors, artwork);
  }
}

function parseHSL(hslString: string): { h: number; s: number; l: number } {
  const match = hslString.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
  if (!match) return { h: 200, s: 25, l: 65 };
  
  return {
    h: parseInt(match[1]),
    s: parseInt(match[2]),
    l: parseInt(match[3])
  };
}

function hslToString(h: number, s: number, l: number, a = 1): string {
  return `hsla(${h}, ${s}%, ${l}%, ${a})`;
}

async function generatePositiveArtwork(
  ctx: CanvasRenderingContext2D, 
  width: number, 
  height: number, 
  colors: any[], 
  artwork: Artwork
): Promise<void> {
  // Flowing, upward patterns for positive emotions
  const centerX = width / 2;
  const centerY = height / 2;
  
  // Background gradient
  const bgGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(width, height) / 2);
  bgGradient.addColorStop(0, hslToString(colors[0].h, colors[0].s, colors[0].l + 10, 0.3));
  bgGradient.addColorStop(1, hslToString(colors[1].h, colors[1].s, colors[1].l, 0.1));
  
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, width, height);
  
  // Flowing shapes
  const numShapes = Math.floor(artwork.intensity / 10) + 3;
  
  for (let i = 0; i < numShapes; i++) {
    const color = colors[i % colors.length];
    const alpha = 0.6 - (i * 0.1);
    
    ctx.fillStyle = hslToString(color.h, color.s, color.l, alpha);
    ctx.beginPath();
    
    const startX = (width / numShapes) * i + Math.random() * 100;
    const startY = height * 0.8 + Math.random() * 100;
    
    // Create flowing, organic shapes
    ctx.moveTo(startX, startY);
    for (let j = 0; j < 6; j++) {
      const controlX = startX + Math.sin(j) * 150 + Math.random() * 100;
      const controlY = startY - j * 80 + Math.random() * 50;
      const endX = startX + Math.sin(j + 1) * 150 + Math.random() * 100;
      const endY = startY - (j + 1) * 80 + Math.random() * 50;
      
      ctx.quadraticCurveTo(controlX, controlY, endX, endY);
    }
    
    ctx.fill();
  }
  
  // Add sparkle effects for joyful moods
  if (artwork.mood === 'joyful' || artwork.mood === 'excited') {
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const size = Math.random() * 4 + 1;
      
      ctx.fillStyle = hslToString(colors[0].h, colors[0].s, 90, 0.8);
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

async function generateNegativeArtwork(
  ctx: CanvasRenderingContext2D, 
  width: number, 
  height: number, 
  colors: any[], 
  artwork: Artwork
): Promise<void> {
  // Gentle, supportive patterns for difficult emotions
  const centerX = width / 2;
  const centerY = height / 2;
  
  // Soft background
  const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
  bgGradient.addColorStop(0, hslToString(colors[0].h, Math.max(colors[0].s - 10, 10), colors[0].l + 15, 0.2));
  bgGradient.addColorStop(1, hslToString(colors[1].h, Math.max(colors[1].s - 10, 10), colors[1].l + 5, 0.3));
  
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, width, height);
  
  // Gentle, embracing circles
  const numCircles = Math.floor(artwork.intensity / 15) + 2;
  
  for (let i = 0; i < numCircles; i++) {
    const color = colors[i % colors.length];
    const radius = 50 + Math.random() * 100;
    const x = Math.random() * width;
    const y = Math.random() * height;
    
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, hslToString(color.h, color.s, color.l + 10, 0.4));
    gradient.addColorStop(1, hslToString(color.h, color.s, color.l, 0.1));
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // Add gentle waves for comfort
  ctx.strokeStyle = hslToString(colors[0].h, colors[0].s, colors[0].l, 0.3);
  ctx.lineWidth = 2;
  
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    const yOffset = height * 0.3 + i * 100;
    
    ctx.moveTo(0, yOffset);
    for (let x = 0; x < width; x += 20) {
      const y = yOffset + Math.sin(x * 0.01 + i) * 30;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

async function generateContemplativeArtwork(
  ctx: CanvasRenderingContext2D, 
  width: number, 
  height: number, 
  colors: any[], 
  artwork: Artwork
): Promise<void> {
  // Spiral and geometric patterns for contemplation
  const centerX = width / 2;
  const centerY = height / 2;
  
  // Subtle background
  ctx.fillStyle = hslToString(colors[0].h, colors[0].s - 5, colors[0].l + 5, 0.1);
  ctx.fillRect(0, 0, width, height);
  
  // Contemplative spiral
  ctx.strokeStyle = hslToString(colors[1].h, colors[1].s, colors[1].l, 0.6);
  ctx.lineWidth = 3;
  ctx.beginPath();
  
  const maxRadius = Math.min(width, height) * 0.3;
  const spiralTurns = 5;
  
  for (let angle = 0; angle < spiralTurns * Math.PI * 2; angle += 0.1) {
    const radius = (angle / (spiralTurns * Math.PI * 2)) * maxRadius;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    
    if (angle === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();
  
  // Geometric meditation patterns
  const numPatterns = Math.floor(artwork.intensity / 20) + 2;
  
  for (let i = 0; i < numPatterns; i++) {
    const color = colors[i % colors.length];
    const size = 30 + Math.random() * 40;
    const x = Math.random() * width;
    const y = Math.random() * height;
    
    ctx.strokeStyle = hslToString(color.h, color.s, color.l, 0.4);
    ctx.lineWidth = 1;
    
    // Draw geometric shapes
    ctx.beginPath();
    for (let j = 0; j < 6; j++) {
      const angle = (j / 6) * Math.PI * 2;
      const pointX = x + Math.cos(angle) * size;
      const pointY = y + Math.sin(angle) * size;
      
      if (j === 0) {
        ctx.moveTo(pointX, pointY);
      } else {
        ctx.lineTo(pointX, pointY);
      }
    }
    ctx.closePath();
    ctx.stroke();
  }
}

async function generateDeterminedArtwork(
  ctx: CanvasRenderingContext2D, 
  width: number, 
  height: number, 
  colors: any[], 
  artwork: Artwork
): Promise<void> {
  // Strong, directional patterns for determination
  const centerX = width / 2;
  const centerY = height / 2;
  
  // Dynamic background
  const bgGradient = ctx.createLinearGradient(0, height, width, 0);
  bgGradient.addColorStop(0, hslToString(colors[0].h, colors[0].s, colors[0].l - 5, 0.2));
  bgGradient.addColorStop(1, hslToString(colors[1].h, colors[1].s + 10, colors[1].l, 0.3));
  
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, width, height);
  
  // Strong directional lines
  const numLines = Math.floor(artwork.intensity / 8) + 5;
  
  for (let i = 0; i < numLines; i++) {
    const color = colors[i % colors.length];
    const startX = Math.random() * width * 0.3;
    const startY = height * 0.7 + Math.random() * height * 0.3;
    const endX = width * 0.7 + Math.random() * width * 0.3;
    const endY = Math.random() * height * 0.3;
    
    const gradient = ctx.createLinearGradient(startX, startY, endX, endY);
    gradient.addColorStop(0, hslToString(color.h, color.s, color.l, 0.3));
    gradient.addColorStop(1, hslToString(color.h, color.s + 10, color.l + 10, 0.7));
    
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 5 + Math.random() * 3;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  }
  
  // Add power symbols for strong determination
  if (artwork.mood === 'strong' || artwork.mood === 'motivated') {
    const symbolSize = 40;
    
    for (let i = 0; i < 3; i++) {
      const x = Math.random() * (width - symbolSize) + symbolSize / 2;
      const y = Math.random() * (height - symbolSize) + symbolSize / 2;
      
      ctx.fillStyle = hslToString(colors[0].h, colors[0].s + 15, colors[0].l - 10, 0.6);
      ctx.beginPath();
      
      // Draw upward arrow
      ctx.moveTo(x, y + symbolSize / 2);
      ctx.lineTo(x - symbolSize / 3, y);
      ctx.lineTo(x - symbolSize / 6, y);
      ctx.lineTo(x - symbolSize / 6, y - symbolSize / 2);
      ctx.lineTo(x + symbolSize / 6, y - symbolSize / 2);
      ctx.lineTo(x + symbolSize / 6, y);
      ctx.lineTo(x + symbolSize / 3, y);
      ctx.closePath();
      ctx.fill();
    }
  }
}

async function generateDefaultArtwork(
  ctx: CanvasRenderingContext2D, 
  width: number, 
  height: number, 
  colors: any[], 
  artwork: Artwork
): Promise<void> {
  // Default gentle pattern
  const centerX = width / 2;
  const centerY = height / 2;
  
  // Simple gradient background
  const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(width, height) / 2);
  gradient.addColorStop(0, hslToString(colors[0].h, colors[0].s, colors[0].l, 0.3));
  gradient.addColorStop(1, hslToString(colors[1].h, colors[1].s, colors[1].l, 0.1));
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  // Simple flowing shapes
  for (let i = 0; i < 5; i++) {
    const color = colors[i % colors.length];
    const radius = 30 + Math.random() * 50;
    const x = Math.random() * width;
    const y = Math.random() * height;
    
    ctx.fillStyle = hslToString(color.h, color.s, color.l, 0.4);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
