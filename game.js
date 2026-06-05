// Simple 2‑player chase game
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const size = 20;
const player = {x: canvas.width/2-size/2, y: canvas.height/2-size/2, speed:5, color:'#0f0'};
let enemy = {x:0, y:0, speed:3, color:'#f00'};
// Position enemy initially at random location
function spawnEnemy(){ enemy.x = Math.random()*(canvas.width-size); enemy.y = Math.random()*(canvas.height-size);} 
spawnEnemy();
let moving = {left:false,right:false,up:false,down:false};
let alive = true;
let score=0;

function update(){
  if(!alive) return;
  if(moving.left) player.x-=player.speed;
  if(moving.right) player.x+=player.speed;
  if(moving.up) player.y-=player.speed;
  if(moving.down) player.y+=player.speed;
  player.x = Math.max(0, Math.min(canvas.width-size, player.x));
  player.y = Math.max(0, Math.min(canvas.height-size, player.y));

  const dx = player.x - enemy.x;
  const dy = player.y - enemy.y;
  const dist = Math.hypot(dx,dy)||1;
  enemy.x += (dx/dist)*enemy.speed;
  enemy.y += (dy/dist)*enemy.speed;
  enemy.x = Math.max(0, Math.min(canvas.width-size, enemy.x));
  enemy.y = Math.max(0, Math.min(canvas.height-size, enemy.y));

  if(Math.abs(player.x - enemy.x)<size && Math.abs(player.y - enemy.y)<size){
    alive=false;
  }
  score++;
}

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle=player.color; ctx.fillRect(player.x,player.y,size,size);
  ctx.fillStyle=enemy.color; ctx.fillRect(enemy.x,enemy.y,size,size);
ctx.fillText('Score:'+score,20,20);

  if(!alive){
    ctx.fillStyle='rgba(0,0,0,0.7)'; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#fff'; ctx.font='48px Arial'; ctx.textAlign='center';
    ctx.fillText('You Died',canvas.width/2,canvas.height/2-20);
    ctx.font='24px Arial'; ctx.fillText('Press R to Restart',canvas.width/2,canvas.height/2+20);
ctx.fillText('Score:'+score,20,20);
  }
}

function loop(){update();draw();requestAnimationFrame(loop);} loop();

window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowleft','a'].includes(k)) moving.left=true;if(['arrowright','d'].includes(k)) moving.right=true;if(['arrowup','w'].includes(k)) moving.up=true;if(['arrowdown','s'].includes(k)) moving.down=true;if(k==='r'&&!alive){alive=true;player.x=canvas.width/2-size/2;player.y=canvas.height/2-size/2;score=0;spawnEnemy();}}
);
window.addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(['arrowleft','a'].includes(k)) moving.left=false;if(['arrowright','d'].includes(k)) moving.right=false;if(['arrowup','w'].includes(k)) moving.up=false;if(['arrowdown','s'].includes(k)) moving.down=false;});
