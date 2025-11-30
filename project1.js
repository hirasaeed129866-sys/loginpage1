const canvas = document.getElementById('lineCanvas');
const ctx = canvas.getContext('2d');
const box = document.getElementById('loginBox');

canvas.width = box.offsetWidth;
canvas.height = box.offsetHeight;

class Line {
  constructor(color, startFromLeft){
    this.color = color;
    this.size = 4;
    this.speed = 2 + Math.random(); 
    this.startFromLeft = startFromLeft;

    // Initialize position and direction
    if(this.startFromLeft){
      this.x = 0;
      this.y = canvas.height;
      this.dir = 'up';
    }else{
      this.x = canvas.width - this.size;
      this.y = 0;
      this.dir = 'down';
    }
  }

  update(){
    switch(this.dir){
      case 'up':
        this.y -= this.speed;
        if(this.y <= 0) this.dir = 'left';
        break;
      case 'left':
        this.x -= this.speed;
        if(this.x <= 0) this.dir = 'down';
        break;
      case 'down':
        this.y += this.speed;
        if(this.y >= canvas.height) this.dir = 'right';
        break;
      case 'right':
        this.x += this.speed;
        if(this.x >= canvas.width) this.dir = 'up';
        break;
    }
  }

  draw(){
    const grad = ctx.createLinearGradient(this.x,this.y,this.x+50,this.y+50);
    grad.addColorStop(0,'rgba(0,0,0,0.2)');
    grad.addColorStop(1,this.color);
    ctx.fillStyle = grad;
    ctx.fillRect(this.x,this.y,this.size,this.size);
  }
}

// Generate lines equal to box height
const lines = [];
for(let i=0; i<canvas.height/5; i++){ // 5px spacing
  lines.push(new Line('#14dbba', true));  // left side
  lines.push(new Line('#db1467', false)); // right side
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  lines.forEach(line => {
    line.update();
    line.draw();
  });
  requestAnimationFrame(animate);
}

animate();

// Form submit
document.querySelector('.login-form').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Login submitted!');
});
