// 替換原 draw() 函式中迴圈內部的 ellipse(r.x, r.y, r.radius * 2);
beginShape();
// 360度繞一圈繪製有機變形圓圈
for (let angle = 0; angle < 360; angle += 5) {
  let radian = radians(angle);
  
  // 利用 Perlin Noise (雜訊) 根據角度與聲音頻率產生有機波動
  // r.density (高音能量) 越高，雜訊波動越劇烈
  let noiseFactor = noise(cos(radian) * 1.5 + 1, sin(radian) * 1.5 + 1, frameCount * 0.02);
  let offset = map(noiseFactor, 0, 1, -r.density * 8, r.density * 8);
  
  // 計算受聲音影響後的動態半徑
  let dynamicRadius = r.radius + offset;
  
  let x = r.x + dynamicRadius * cos(radian);
  let y = r.y + dynamicRadius * sin(radian);
  
  vertex(x, y);
}
endShape(CLOSE);
