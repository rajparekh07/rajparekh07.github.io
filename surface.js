(() => {
  const fig = document.querySelector('figure');
  const ctx = fig.querySelector('canvas').getContext('2d');
  if (!ctx) return;
  const shapes = ['Terrain', 'Ripple', 'Fold'];
  let mode = 0;
  ctx.scale(2, 2);
  function draw() {
    ctx.clearRect(0, 0, 560, 410);
    ctx.strokeStyle = '#2348eb';
    ctx.fillStyle = '#fafaf7';
    ctx.lineWidth = 0.95;
    const steps = 48;
    function project(i, j) {
      const x = i / steps * 2 - 1, y = j / steps * 2 - 1;
      const peak = (a,b,w) => Math.exp(-w*((x-a)**2+(y-b)**2));
      const r = Math.hypot(x,y);
      const z = [
        174*peak(-.32,-.32,4.6)+113*peak(.58,-.16,7)+68*peak(-.2,.69,9)-26*peak(.19,.25,8),
        112*Math.cos(8*r)*Math.exp(-1.6*r*r)+46,
        65+65*Math.sin(x*4+y*2)*Math.cos(y*3-x)
      ][mode];
      return [280+144*x-122*y,260+62*x+77*y-z];
    }
    // Draw the far edge first so nearer slopes hide the grid behind them.
    for(let j=0;j<steps;j++){
      for(let i=0;i<steps;i++){
        ctx.beginPath();
        ctx.moveTo(...project(i,j));
        ctx.lineTo(...project(i+1,j));
        ctx.lineTo(...project(i+1,j+1));
        ctx.lineTo(...project(i,j+1));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }
    fig.querySelector('span').textContent = '0'+(mode+1)+' / '+shapes[mode];
  }
  fig.querySelectorAll('button').forEach((button,index)=>{
    button.addEventListener('click',()=>{
      mode = (mode + (index ? 1 : -1) + shapes.length) % shapes.length;
      draw();
    });
  });
  draw();
  fig.hidden = false;
})();
