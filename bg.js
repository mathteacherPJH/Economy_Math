/* 배경: 떠다니는 점·연결선·유성 (MATH-Program index.html 배경과 같은 방식) */
(function(){
  var canvas=document.getElementById('bg-canvas');if(!canvas)return;
  var ctx=canvas.getContext('2d'),particles=[],shootingStars=[],mouse={x:null,y:null,radius:150},LINK=110;

  function Particle(){this.x=Math.random()*canvas.width;this.y=Math.random()*canvas.height;
    this.vx=(Math.random()-.5)*.35;this.vy=(Math.random()-.5)*.35;this.radius=Math.random()*2+1}
  Particle.prototype.update=function(){this.x+=this.vx;this.y+=this.vy;
    if(this.x<0||this.x>canvas.width)this.vx*=-1;if(this.y<0||this.y>canvas.height)this.vy*=-1;
    if(mouse.x===null)return;var dx=mouse.x-this.x,dy=mouse.y-this.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<mouse.radius){var f=(mouse.radius-d)/mouse.radius;this.x-=dx*f*.03;this.y-=dy*f*.03}};
  Particle.prototype.draw=function(){ctx.moveTo(this.x+this.radius,this.y);ctx.arc(this.x,this.y,this.radius,0,Math.PI*2)};

  function ShootingStar(){if(Math.random()>.4){this.x=Math.random()*canvas.width*.7;this.y=-30}else{this.x=-30;this.y=Math.random()*canvas.height*.6}
    this.speed=Math.random()*4+5;this.length=Math.random()*100+60;this.opacity=Math.random()*.35+.25}
  ShootingStar.prototype.update=function(){this.x+=this.speed;this.y+=this.speed*.75;return !(this.x>canvas.width+120||this.y>canvas.height+120)};
  ShootingStar.prototype.draw=function(){var g=ctx.createLinearGradient(this.x,this.y,this.x-this.length,this.y-this.length*.75);
    g.addColorStop(0,'rgba(27,67,50,'+this.opacity+')');g.addColorStop(.3,'rgba(27,67,50,'+(this.opacity*.4)+')');g.addColorStop(1,'rgba(27,67,50,0)');
    ctx.beginPath();ctx.moveTo(this.x,this.y);ctx.lineTo(this.x-this.length,this.y-this.length*.75);ctx.strokeStyle=g;ctx.lineWidth=2.2;ctx.stroke()};

  function resize(){canvas.width=innerWidth;canvas.height=innerHeight;particles=[];
    var n=Math.min(90,Math.floor(canvas.width*canvas.height/12000));for(var i=0;i<n;i++)particles.push(new Particle())}

  // 연결선을 3단계 농도로 묶어 그리기 횟수를 줄임
  var buckets=[[],[],[]],alpha=[.045,.028,.012];
  function animate(){requestAnimationFrame(animate);if(document.hidden)return;
    ctx.clearRect(0,0,canvas.width,canvas.height);buckets[0].length=buckets[1].length=buckets[2].length=0;
    ctx.beginPath();for(var i=0;i<particles.length;i++){particles[i].update();particles[i].draw()}
    ctx.fillStyle='rgba(27,67,50,.10)';ctx.fill();
    for(var a=0;a<particles.length;a++){var p=particles[a];
      for(var b=a+1;b<particles.length;b++){var q=particles[b],dx=p.x-q.x;if(dx>LINK||dx<-LINK)continue;var dy=p.y-q.y;if(dy>LINK||dy<-LINK)continue;
        var d2=dx*dx+dy*dy;if(d2>=LINK*LINK)continue;var r=Math.sqrt(d2)/LINK;buckets[r<.35?0:r<.7?1:2].push(p.x,p.y,q.x,q.y)}}
    ctx.lineWidth=.8;
    for(var k=0;k<3;k++){var arr=buckets[k];if(!arr.length)continue;ctx.beginPath();
      for(var m=0;m<arr.length;m+=4){ctx.moveTo(arr[m],arr[m+1]);ctx.lineTo(arr[m+2],arr[m+3])}
      ctx.strokeStyle='rgba(27,67,50,'+alpha[k]+')';ctx.stroke()}
    // 평균 5초에 1번 꼴로 유성 생성
    if(Math.random()<.0035&&shootingStars.length<2)shootingStars.push(new ShootingStar());
    shootingStars=shootingStars.filter(function(s){var alive=s.update();if(alive)s.draw();return alive})}

  addEventListener('resize',resize);
  addEventListener('mousemove',function(e){mouse.x=e.clientX;mouse.y=e.clientY},{passive:true});
  addEventListener('mouseout',function(){mouse.x=mouse.y=null});
  resize();animate();
})();
