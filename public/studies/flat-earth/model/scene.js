// The 3D worlds. Units: a disc has radius 10. East is +x, north is -z, up is +y.
import * as T from 'three';
import {OrbitControls} from './vendor/OrbitControls.js';
const {PI,sin,cos,abs,max,min,sqrt,random,floor}=Math, D=PI/180;
export const clamp=(x,a=0,b=1)=>max(a,min(b,x));
const C={sea:0x1f7f9c,deep:0x0d4f78,stone:0xb59a74,rock:0x6d5545,gold:0xffc65a,ice:0xf2fbff,vapor:0x7cc8ff,fire:0xff5a1f};
let rs=7;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;
const mat=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.85,...o});
const glow=(color,o={})=>new T.MeshBasicMaterial({color,...o});
const mesh=(g,m,x=0,y=0,z=0)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);return k};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const tube=(pts,r,m,seg=48)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),seg,r,10),m);
const ringPts=(r,y=0,n=128)=>Array.from({length:n+1},(_,i)=>V(r*cos(i/n*2*PI),y,r*sin(i/n*2*PI)));
const line=(pts,color,opacity=1)=>new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color,transparent:true,opacity}));
// cutaway: leave out the wedge that faces the viewer (south)
const CUT=1.9, cyl=(r1,r2,h,cut,open=false)=>cut?new T.CylinderGeometry(r1,r2,h,96,1,open,CUT/2,2*PI-CUT):new T.CylinderGeometry(r1,r2,h,96,1,open);
const shell=(r,hy,cut)=>{const g=new T.SphereGeometry(r,72,32,cut?PI/2+CUT/2:0,cut?2*PI-CUT:2*PI,0,PI/2);g.scale(1,hy/r,1);return g};
const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};

/* maps, drawn from Natural Earth coastlines in the azimuthal equidistant projection */
let LAND=[];
export const loadLand=async()=>{LAND=await (await fetch('./land.json')).json()};
function project(lon,lat,lon0,lat0){
 const p=lat*D,p0=lat0*D,l=(lon-lon0)*D,c=Math.acos(clamp(sin(p0)*sin(p)+cos(p0)*cos(p)*cos(l),-1,1));
 const y=cos(p0)*sin(p)-sin(p0)*cos(p)*cos(l),x=cos(p)*sin(l),k=Math.hypot(x,y)||1;
 return [c/D*x/k,-c/D*y/k]}
const polar=(lon,lat)=>[(90-lat)*sin(lon*D),(90-lat)*cos(lon*D)];
function coast(g,S,scale,proj,skip){
 g.beginPath();
 for(const r of LAND){if(r===skip)continue;for(let i=0;i<r.length;i+=2){const [x,y]=proj(r[i],r[i+1]);g[i?'lineTo':'moveTo'](S/2+x*scale,S/2+y*scale)}g.closePath()}}
function speckle(g,w,h,n,a){for(let i=0;i<n;i++){g.fillStyle=rnd()<.5?`rgba(0,0,0,${a})`:`rgba(255,255,255,${a})`;const s=1+rnd()*4;g.fillRect(rnd()*w,rnd()*h,s,s)}}
const small=()=>innerWidth<700?1024:2048;
const jerusalemMap=()=>canvas(small(),small(),(g,S)=>{
 const k=S/2/43;g.fillStyle='#1d7c98';g.fillRect(0,0,S,S);
 g.save();g.beginPath();for(let i=0;i<=360;i++){const r=(36+1.1*sin(i*D*7)+.7*sin(i*D*17+1)+.4*sin(i*D*31))*k;g.lineTo(S/2+r*cos(i*D),S/2+r*sin(i*D))}g.clip();
 coast(g,S,k,(a,b)=>project(a,b,35.2,31.8));
 const gr=g.createLinearGradient(0,0,0,S);gr.addColorStop(0,'#6f9a4a');gr.addColorStop(.42,'#8fae55');gr.addColorStop(.56,'#d9b66b');gr.addColorStop(.75,'#c79a55');gr.addColorStop(1,'#7f9b4c');
 g.fillStyle=gr;g.fill();g.lineWidth=S/500;g.strokeStyle='#f3e3b4';g.stroke();g.clip();speckle(g,S,S,9000,.05);g.restore();
 g.fillStyle='#fff';g.strokeStyle='#c22f12';g.lineWidth=S/300;g.beginPath();g.arc(S/2,S/2,S/130,0,7);g.fill();g.stroke()});
const polarMap=()=>canvas(small(),small(),(g,S)=>{
 const k=S/360;g.fillStyle='#2b86a5';g.fillRect(0,0,S,S);
 const ring=LAND.filter(r=>{for(let i=1;i<r.length;i+=2)if(r[i]>-60)return false;return true}).sort((a,b)=>b.length-a.length)[0];coast(g,S,k,polar,ring);
 g.fillStyle='#8fae62';g.fill();g.strokeStyle='#f6edc6';g.lineWidth=S/900;g.stroke();
 g.save();g.beginPath();g.arc(S/2,S/2,S/2,0,7);g.arc(S/2,S/2,150*k,0,7);g.clip('evenodd');
 g.beginPath();g.arc(S/2,S/2,S/2,0,7);if(ring)for(let i=0;i<ring.length;i+=2){const [x,y]=polar(ring[i],ring[i+1]);g[i?'lineTo':'moveTo'](S/2+x*k,S/2+y*k)}g.closePath();g.fillStyle='#f4fbff';g.fill('evenodd');g.restore();
 g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=S/1400;
 for(let i=0;i<24;i++){g.beginPath();g.moveTo(S/2,S/2);g.lineTo(S/2+S/2*sin(i*15*D),S/2+S/2*cos(i*15*D));g.stroke()}
 for(const r of [30,60,90,120,150]){g.beginPath();g.arc(S/2,S/2,r*k,0,7);g.stroke()}});
const clayMap=()=>canvas(1024,1024,(g,S)=>{
 g.fillStyle='#b98d5e';g.fillRect(0,0,S,S);speckle(g,S,S,16000,.05);
 const ink='#4a2c17',m=S/2;g.strokeStyle=ink;g.fillStyle=ink;g.lineWidth=7;g.lineCap='round';g.textAlign='center';g.font='30px Manrope,sans-serif';
 g.beginPath();g.moveTo(m-50,60);g.bezierCurveTo(m-50,300,m-34,600,m-46,850);g.moveTo(m+24,60);g.bezierCurveTo(m+24,300,m+40,600,m+28,850);g.stroke();
 g.strokeRect(m-190,360,380,84);g.fillText('Babylon',m+116,412);
 g.strokeRect(m-240,840,480,46);g.fillText('marsh',m-160,873);
 g.beginPath();g.moveTo(m-230,120);g.quadraticCurveTo(m,10,m+230,120);g.stroke();g.fillText('mountain',m+130,120);
 for(const [x,y,n] of [[790,330,'Assyria'],[800,500,'Der'],[720,215,'Urartu'],[240,560,'Habban'],[300,740,'Bit-Yakin'],[690,720,'Susa']]){g.beginPath();g.arc(x,y,20,0,7);g.stroke();g.beginPath();g.arc(x,y,4,0,7);g.fill();g.fillText(n,x,y+52)}});
const cosmasMap=()=>canvas(2048,1024,(g,W,H)=>{
 g.fillStyle='#9fb861';g.fillRect(0,0,W,H);speckle(g,W,H,9000,.05);
 g.fillStyle='#1d7c98';g.fillRect(150,120,W-300,H-240);
 g.fillStyle='#d6b26a';g.fillRect(290,240,W-580,H-480);g.save();g.beginPath();g.rect(290,240,W-580,H-480);g.clip();speckle(g,W,H,9000,.05);g.restore();
 g.fillStyle='#1d7c98';const b=(...p)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=6)g.bezierCurveTo(...p.slice(i,i+6));g.closePath();g.fill()};
 b(286,470,500,430,760,440,1010,480,1060,520,1010,560,960,560,740,560,520,540,286,520);
 b(1130,790,1130,700,1080,640,1060,590,1110,590,1180,680,1200,790);
 b(1330,790,1320,720,1270,680,1240,650,1300,640,1390,700,1410,790);
 b(1470,236,1460,330,1430,400,1480,430,1540,430,1550,330,1550,236);
 g.fillStyle='#1b2130';g.font='600 34px Manrope,sans-serif';g.textAlign='center';
 g.fillText('Asia',1620,560);g.fillText('Europe',640,360);g.fillText('Libya',700,690);
 g.fillStyle='#fff';g.fillText('Roman gulf',640,512);g.fillText('Ocean',1024,195);g.fillText('Ocean',1024,870);
 g.fillStyle='#1b2130';g.fillText('Earth beyond the ocean',1024,82)});
const desert=()=>canvas(1024,1024,(g,S)=>{
 g.fillStyle='#dcb870';g.fillRect(0,0,S,S);speckle(g,S,S,14000,.05);
 const nile=(w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(560,1024);g.bezierCurveTo(480,800,620,640,520,430);g.moveTo(520,430);for(const x of [-150,-60,40,130]){g.moveTo(520,430);g.lineTo(520+x,0)}g.stroke()};
 nile(86,'#5d8f3e');nile(20,'#2b86a5')});
const skin=(base,star)=>{const t=canvas(512,256,(g,W,H)=>{g.fillStyle=base;g.fillRect(0,0,W,H);g.fillStyle=star;for(let i=0;i<46;i++){const x=rnd()*W,y=rnd()*H,r=5+rnd()*4;g.beginPath();for(let k=0;k<10;k++){const a=k*PI/5,q=k%2?r*.42:r;g.lineTo(x+q*sin(a),y-q*cos(a))}g.fill()}});t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const strata=()=>{const t=canvas(512,256,(g,W,H)=>{for(let y=0;y<H;y+=32)for(let x=-64;x<W;x+=128){const o=(y/32%2)*64,l=52+rnd()*10;g.fillStyle=`hsl(34,28%,${l}%)`;g.fillRect(x+o,y,125,29);}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(6,1);return t};

/* figures */
function angel(s=1){const g=new T.Group(),w=mat(0xffffff,{side:T.DoubleSide,emissive:0x555560}),a=new T.Shape();
 a.moveTo(0,0);a.bezierCurveTo(.5,.7,1.1,.8,1.2,.4);a.bezierCurveTo(1.1,-.1,.7,-.6,.25,-.9);a.lineTo(0,-.2);
 for(const k of [1,-1]){const q=new T.Mesh(new T.ShapeGeometry(a),w);q.scale.x=k;q.position.set(.08*k,1.05,-.1);q.rotation.y=-.35*k;g.add(q)}
 g.add(mesh(new T.ConeGeometry(.38,1.35,20),mat(0xf6f1ff,{emissive:0x33333a}),0,.68,0),mesh(new T.SphereGeometry(.2,20,14),mat(0xc98f63),0,1.5,0));
 const h=mesh(new T.TorusGeometry(.26,.03,8,28),glow(C.gold),0,1.5,-.12);g.add(h);g.scale.setScalar(s);return g}
function sunBall(r=.55){const g=new T.Group();g.add(new T.Mesh(new T.SphereGeometry(r,32,20),glow(0xffe08a)));
 const s=new T.Sprite(new T.SpriteMaterial({map:canvas(128,128,(c)=>{const q=c.createRadialGradient(64,64,6,64,64,64);q.addColorStop(0,'rgba(255,236,170,1)');q.addColorStop(.3,'rgba(255,180,70,.55)');q.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=q;c.fillRect(0,0,128,128)}),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 s.scale.setScalar(r*6.5);g.add(s);return g}
const moonBall=(r=.4)=>{const g=new T.Group();g.add(new T.Mesh(new T.SphereGeometry(r,28,18),mat(0xe9edf5,{emissive:0x9aa3b8})));return g};
function stars(n,rad,hy,y0=.08){const p=[];for(let i=0;i<n;i++){const u=y0+(1-y0)*rnd(),a=rnd()*2*PI,q=sqrt(1-u*u);p.push(rad*q*cos(a),hy*u,rad*q*sin(a))}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 return new T.Points(g,new T.PointsMaterial({color:0xffffff,size:.13,transparent:true,depthWrite:false}))}
function arch(w=.8,h=1.3,color=C.gold){const g=new T.Group(),m=mat(color,{metalness:.35,roughness:.4,emissive:color,emissiveIntensity:.18}),p=new T.BoxGeometry(.16,h,.16);
 g.add(mesh(p,m,-w/2,h/2,0),mesh(p,m,w/2,h/2,0));const a=mesh(new T.TorusGeometry(w/2,.08,10,24,PI),m,0,h,0);g.add(a);
 const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.absarc(0,h,w/2,0,PI);s.lineTo(-w/2,0);g.add(new T.Mesh(new T.ShapeGeometry(s),glow(0xfff0c0,{transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false})));return g}
const peak=(x,z,h,r,c=0x8d7a62)=>{const g=new T.Group(),k=new T.ConeGeometry(r,h,9,4),p=k.attributes.position;
 for(let i=0;i<p.count;i++)if(abs(p.getY(i))<h/2-.01){p.setX(i,p.getX(i)*(1+.25*(rnd()-.5)));p.setZ(i,p.getZ(i)*(1+.25*(rnd()-.5)))}k.computeVertexNormals();
 g.add(mesh(k,mat(c,{flatShading:true}),x,h/2,z));if(h>1.7)g.add(mesh(new T.ConeGeometry(r*.3,h*.3,9),mat(0xffffff,{flatShading:true}),x,h*.855,z));return g};
function iceWall(r,n,h){const g=new T.Group(),m=mat(C.ice,{flatShading:true,roughness:.35,emissive:0x5a87a0,emissiveIntensity:.25});
 const k=new T.InstancedMesh(new T.CylinderGeometry(.25,.42,1,6),m,n),o=new T.Object3D();
 for(let i=0;i<n;i++){const a=i/n*2*PI,q=r+(rnd()-.5)*.55,y=h*(.55+rnd()*.75);o.position.set(q*cos(a),y/2,q*sin(a));o.scale.set(1+rnd(),y,1+rnd());o.rotation.y=rnd()*3;o.updateMatrix();k.setMatrixAt(i,o.matrix)}
 g.add(k);return g}
const disc=(r,h,map,side,y=0)=>{const g=new T.Group(),top=new T.Mesh(new T.CircleGeometry(r,128),mat(0xffffff,{map}));top.rotation.x=-PI/2;top.position.y=y+.002;
 g.add(top,mesh(new T.CylinderGeometry(r,r*.985,h,128,1),mat(side),0,y-h/2-.004,0));return g};
const water=(r,h,y,cut,op=.5,color=C.deep)=>{const m=mesh(cyl(r,r,h,cut),mat(color,{transparent:true,opacity:op,roughness:.25,side:T.DoubleSide,depthWrite:false}),0,y,0);m.userData.shell=1;return m};
function domeOf(r,h,cut,color=0xbfe4ff,op=.16){const m=new T.Mesh(shell(r,h,cut),mat(color,{transparent:true,opacity:op,side:T.DoubleSide,depthWrite:false,roughness:.15,metalness:.2}));m.userData.shell=1;m.renderOrder=2;
 const g=new T.Group();g.add(m);
 const n=cut?2:0;for(let i=0;i<n;i++){const a=PI/2+(i?-1:1)*CUT/2,p=[];for(let k=0;k<=40;k++){const t=k/40*PI/2;p.push(V(r*cos(t)*cos(a),h*sin(t),r*cos(t)*sin(a)))}g.add(line(p,0xffffff,.7))}
 g.add(line(ringPts(r,.02),0xffffff,.5));return g}

/* The worlds. Each returns {tick(state)} and registers parts with add(id,object,anchor). */
const arcPath=(f,rx,ry,z,o)=>{ // f 0..1: first half above from east to west, second half below and back
 const a=f*2*PI,s=sin(a),u=max(0,-s);o.position.set((rx+3.4*u)*cos(a),s>0?ry*s:-(ry+4.6)*u,z*(1-u));return s};
const hurry=f=>f<.62?f/.62*.5:.5+(f-.62)/.38*.5; // the night leg is quicker: it "hastens"
const W={
bible(add,cut,x){
 const earth=disc(10,.5,jerusalemMap(),0x8a6b4a);add('earth',earth,V(.2,.2,.2));
 const cor=new T.Group();[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,b])=>{const k=angel(.95);k.position.set(a*6.35,.02,b*6.35);k.rotation.y=Math.atan2(a,b);cor.add(k)});add('corners',cor,V(6.35,1.7,-6.35));
 const sea=new T.Mesh(new T.RingGeometry(8.5,10,128),mat(C.sea,{transparent:true,opacity:.55,roughness:.2}));sea.rotation.x=-PI/2;sea.position.y=.03;const sg=new T.Group();sg.add(sea,line(ringPts(10.02,.06),0xffffff,.9));add('sea',sg,V(3.2,.1,8.8));
 const mo=new T.Group();for(let i=0;i<26;i++){const a=PI/2+.95+i/25*(2*PI-1.9);mo.add(peak(9.25*cos(a),9.25*sin(a),1.2+rnd()*1.5,.55+rnd()*.35))}add('mountains',mo,V(-6.6,2.1,-6.5));
 add('firmament',domeOf(10.5,7.2,cut),V(-7.7,4.9,0));
 const ab=domeOf(11.5,8.3,cut,C.vapor,.3);add('above',ab,V(6.4,6.8,-1));
 const win=new T.Group();x.win=[];for(let i=0;i<8;i++){const a=PI/2+CUT/2+.25+i/7*(2*PI-CUT-.5),t=.88,p=V(10.5*cos(t)*cos(a),7.2*sin(t),10.5*cos(t)*sin(a)),k=arch(.7,.7);k.position.copy(p);k.lookAt(0,p.y,0);win.add(k);x.win.push(p)}add('windows',win,x.win[1].clone().add(V(0,.7,0)));
 const hv=new T.Group();for(let i=0;i<3;i++){const l=line(ringPts(4.4-i*1.1,9.5+i*.9),C.gold,.85);hv.add(l)}
 const ray=sunBall(.01);ray.children[1].scale.setScalar(6.5);ray.position.y=11.8;hv.add(ray);add('heavens',hv,V(0,12.3,0));
 const st=stars(420,10.3,7);add('stars',st,V(2.6,6.5,-3));
 const sn=new T.Group();for(const [a,b] of [[-2.5,-6.6],[-4,-5.6]]){sn.add(mesh(new T.BoxGeometry(1.1,.8,.8),mat(0xdff1ff,{emissive:0x557799,emissiveIntensity:.4}),a,4.6,b),mesh(new T.ConeGeometry(.85,.5,4),mat(0xffffff),a,5.25,b))}add('snow',sn,V(-3.2,5.5,-6));
 const fo=mesh(cyl(9.4,9.2,.7,false),mat(0xffffff,{map:strata()}),0,-.86,0),cs=mesh(new T.BoxGeometry(1.5,.95,1.5),mat(C.gold,{metalness:.3,roughness:.5}),6.2,-.86,6.6);const fg=new T.Group();fg.add(fo,cs);add('foundations',fg,V(6.6,-.8,7.2));
 const pi=new T.Group();for(let i=0;i<7;i++){const a=i/7*2*PI+.22,q=i?6.9:6.9;const c=new T.Group();c.add(mesh(new T.CylinderGeometry(.55,.62,3,24),mat(0xd9c39b)),mesh(new T.BoxGeometry(1.6,.3,1.6),mat(0xc7ad80),0,1.5,0),mesh(new T.BoxGeometry(1.6,.3,1.6),mat(0xc7ad80),0,-1.5,0));c.position.set(q*cos(a),-2.85,q*sin(a));pi.add(c)}add('pillars',pi,V(-1.7,-2.6,6.9));
 add('deep',water(10.4,3.9,-3.2,cut,.42),V(8.7,-2.9,4.4));
 const sh=new T.Group(),rk=mat(0x3a2a33,{side:T.DoubleSide,flatShading:true});sh.add(mesh(cyl(10.4,8.6,3.2,cut,true),rk,0,-6.8,0),mesh(cyl(8.6,8.6,.3,false),rk,0,-8.4,0),mesh(cyl(10.4,10.4,.25,cut),rk,0,-5.25,0));
 const gt=arch(2.2,1.2,0x9c3b1f);gt.position.set(0,-8.2,3.6);sh.add(gt);for(let i=0;i<5;i++)sh.add(mesh(new T.CylinderGeometry(.05,.05,2,8),mat(0x1c1418),-.8+i*.4,-7.2,3.6));
 for(let i=0;i<34;i++){const a=rnd()*2*PI,q=1+rnd()*6;sh.add(mesh(new T.CapsuleGeometry(.14,.5,4,8),mat(0xb9b6c9,{transparent:true,opacity:.55,emissive:0x444a66}),q*cos(a),-7.75,q*sin(a)-1))}
 const gl=new T.PointLight(0xff5a2a,40,16);gl.position.set(0,-6.7,1);sh.add(gl);add('sheol',sh,V(0,-6.7,5));
 const sun=sunBall(),tent=new T.Group();tent.add(mesh(new T.ConeGeometry(1.05,1.5,6,1,true),mat(0xd2401c,{side:T.DoubleSide}),0,.75,0),mesh(new T.ConeGeometry(.4,.55,6),mat(C.gold),0,1.55,0));tent.position.set(10.1,.05,0);const so=new T.Group();so.add(sun,tent);add('sun',so,sun);
 const moon=moonBall();add('moon',moon,moon);
 // Flood
 const rain=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:0xcfeaff,size:.12,transparent:true,opacity:.9}));rain.visible=false;x.g.add(rain);const N=1300,P=new Float32Array(N*3),R=[];for(let i=0;i<N;i++){const w=x.win[i%8];R.push([w.x*(.5+.45*rnd()),w.z*(.5+.45*rnd()),rnd(),w.y])}rain.geometry.setAttribute('position',new T.BufferAttribute(P,3));
 const fl=new T.Mesh(new T.CircleGeometry(9.98,96),mat(0x2c8fb0,{transparent:true,opacity:.78,roughness:.15}));fl.rotation.x=-PI/2;fl.visible=false;x.g.add(fl);
 const ft=new T.Group();for(const [a,b] of [[3,3],[-4,2],[1,-5],[-2,5.5],[6,-1]]){ft.add(mesh(new T.CylinderGeometry(.35,.12,1.8,16,1,true),mat(0xd8f2ff,{transparent:true,opacity:.7,side:T.DoubleSide}),a,.9,b))}ft.visible=false;x.g.add(ft);
 return s=>{const f=hurry(s.t%1),h=arcPath(f,9.6,6.1,2.4,sun);const mf=(f+.5+floor(s.t)*.034)%1;arcPath(mf,9.1,5.6,1.2,moon);st.rotation.y=-s.t*2*PI;st.material.opacity=clamp(.35-h*.5+.3,.1,1);
  const k=s.flood;rain.visible=fl.visible=ft.visible=k>0;if(k>0){const up=clamp(k<.75?k/.6:(1-k)/.25);fl.position.y=.04+up*2.2;ft.scale.y=clamp(k*8)*(k<.7?1:.01);rain.material.opacity=k<.7?.9:0;for(let i=0;i<N;i++){const r=R[i],q=(r[2]+s.clock*.9)%1;P[i*3]=r[0];P[i*3+2]=r[1];P[i*3+1]=r[3]*(1-q)}rain.geometry.attributes.position.needsUpdate=true}
  return {sun,h}}},
enoch(add,cut,x){
 add('earth',disc(10,.5,jerusalemMap(),0x8a6b4a),V(.2,.2,.2));
 const cs=new T.Group();cs.add(mesh(new T.BoxGeometry(2.2,2,2.2),mat(C.gold,{metalness:.25,roughness:.5}),0,-1.6,0));for(let i=0;i<4;i++){const a=i*PI/2+PI/4,p=[];for(let k=0;k<60;k++){const u=k/59,q=1.2+6.6*u,b=a+.35*sin(u*9);p.push([q*cos(b),-2.7+1.7*u+.25*sin(u*20),q*sin(b)])}for(const o of [0,.35,-.35])cs.add(tube(p.map(([a,b,c])=>[a,b+o,c]),.055,glow(0xcfe9ff),90))}x.g.add(cs);cs.traverse(o=>o.userData.part='earth');
 const gz=i=>-(i-2.5)*2.1,gx=i=>sqrt(10.1**2-gz(i)**2),gE=new T.Group(),gW=new T.Group();x.gate=[];
 for(let i=0;i<6;i++)for(const k of [1,-1]){const a=arch(1.25,1.5);a.position.set(k*gx(i),0,gz(i));a.rotation.y=PI/2;(k>0?gE:gW).add(a);if(k>0)x.gate.push(a);for(const o of [-.85,.85]){const w=arch(.3,.35,0xffe9b8);w.position.set(k*gx(i),2.35,gz(i)+o*.8);w.rotation.y=PI/2;(k>0?gE:gW).add(w)}}
 add('gatesE',gE,V(10.1,2.7,-1));add('gatesW',gW,V(-10.1,2.7,-1));
 const wi=new T.Group();for(let q=0;q<4;q++)for(let i=-1;i<2;i++){const a=q*PI/2+i*.2,r=q%2?9.95:9.1,k=arch(.85,1,0xa9d8ff);k.position.set(r*cos(a),q%2?.3:4.1,r*sin(a));k.lookAt(0,k.position.y,0);wi.add(k)}add('winds',wi,V(0,1.9,-9.9));
 add('firmament',domeOf(10.6,7.2,cut),V(-6.6,5.6,-1));
 const sv=new T.Group(),hue=[0x9fdcff,0x8a93b8,0x9be08d,0xffd873,0xd99a6a,0xe6c8ff,0xffffff];hue.forEach((c,i)=>{const r=11.2+i*.62,h=8+i*.75,m=new T.Mesh(shell(r,h,true),mat(c,{transparent:true,opacity:.09,side:T.DoubleSide,depthWrite:false}));m.userData.shell=1;sv.add(m);const p=[];for(let k=0;k<=60;k++){const t=k/60*PI;p.push(V(r*cos(t),h*sin(t),0))}sv.add(line(p,c,.95))});add('sevens',sv,V(0,12.6,0));
 const fr=tube([[-10.9,.25,-3.6],[-9.6,.2,-2.2],[-8.9,.15,.2],[-9.5,.15,2.6],[-9.2,.12,4]],.26,glow(C.fire));add('fire',fr,V(-9,.4,1.2));
 const sea=new T.Mesh(new T.RingGeometry(8.5,10,128),mat(C.sea,{transparent:true,opacity:.6,roughness:.2}));sea.rotation.x=-PI/2;sea.position.y=.03;add('sea',sea,V(3,.1,8.9));
 const ho=peak(-6.7,-1.4,2.6,1.7,0x7d6a5a);for(let i=0;i<4;i++){const a=.6+i*.42,q=1.15;ho.add(mesh(new T.SphereGeometry(.3,14,10),glow(i==1?0xfff2c0:0x150f14),-6.7+q*cos(a),.75,-1.4+q*sin(a)))}add('hollows',ho,V(-6.7,2.8,-1.4));
 const pr=new T.Group();pr.add(mesh(new T.CylinderGeometry(1.9,1.1,.3,28,1,true),mat(0x24161c,{side:T.DoubleSide}),0,0,0));for(let i=0;i<7;i++){const a=i/7*2*PI;pr.add(mesh(new T.IcosahedronGeometry(.27),glow(0xffa04d),1.05*cos(a),.1,1.05*sin(a)));pr.add(mesh(new T.CylinderGeometry(.05,.05,3.4,6),glow(C.fire,{transparent:true,opacity:.6}),1.6*cos(a),0,1.6*sin(a)))}pr.position.set(-10,-2.4,8.6);add('prison',pr,V(-10,-.5,8.6));
 const sun=sunBall(.5),ch=new T.Group();ch.add(mesh(new T.BoxGeometry(1,.35,.6),mat(C.gold,{metalness:.5,roughness:.35}),0,-.65,0));for(const k of [-.36,.36])ch.add(mesh(new T.TorusGeometry(.32,.06,8,20),mat(0xd2401c),0,-.85,k));sun.add(ch);add('sun',sun,sun);const moon=moonBall();add('moon',moon,moon);
 const st=stars(300,10.3,6.9);x.g.add(st);
 const parts=[10,11,12,11,10,9,8,7,6,7,8,9],gate=[4,5,6,6,5,4,3,2,1,1,2,3];
 const run=(f,i,dl,o,ry)=>{const X=gx(i),Z=gz(i);if(f<dl){const a=f/dl*PI;o.position.set(X*cos(a),.75+ry*sin(a),Z*(1-.4*sin(a))+1.2*sin(a));return sin(a)}const u=(f-dl)/(1-dl),a0=Math.atan2(Z,-X),a1=Math.atan2(Z,X),a=(a0>0?a0-2*PI:a0)+((a1>0?a1-2*PI:a1)-(a0>0?a0-2*PI:a0))*u;const r=10.1+2.3*sin(u*PI);o.position.set(r*cos(a),.75-1.1*sin(u*PI),r*sin(a));return -sin(u*PI)};
 return s=>{const m=floor(s.season*12)%12,i=gate[m]-1,dl=parts[m]/18,f=s.t%1,h=run(f,i,dl,sun,5.6);run((f+.5+floor(s.t)*.034)%1,5-i,1-dl,moon,5);st.rotation.y=-s.t*2*PI;st.material.opacity=clamp(.5-h*.5,.08,1);x.gate.forEach((g,k)=>g.scale.setScalar(k===i?1.18:1));
  return {sun,h,say:`Month ${m+1}: gate ${gate[m]}. Day ${parts[m]} parts, night ${18-parts[m]} parts.`}}},
babylon(add,cut,x){
 add('earth',disc(6.6,.6,clayMap(),0x9a7148),V(3,.2,3));
 const ci=new T.Group();ci.add(mesh(new T.BoxGeometry(2.5,.35,.6),mat(0xc99b63),0,.18,-1.4));for(let i=0;i<4;i++)ci.add(mesh(new T.BoxGeometry(1-.22*i,.28,.5-.09*i),mat(0x2a6fb0),.6,.48+i*.28,-1.4));add('city',ci,V(.6,1.7,-1.4));
 const ri=tube([[-.1,.03,-5.7],[-.12,.03,-3],[.02,.03,0],[-.1,.03,4.6]],.13,mat(0x2b86a5,{roughness:.2}));add('river',ri,V(-.05,.2,1.6));
 const se=new T.Mesh(new T.RingGeometry(6.6,8.4,128),mat(0x1a6f8c,{roughness:.2}));se.rotation.x=-PI/2;se.position.y=-.12;add('sea',se,V(5.3,0,5.3));
 const tri=(a,c)=>{const s=new T.Shape();s.moveTo(-1.25,0);s.lineTo(1.25,0);s.lineTo(0,2.2);s.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.45,bevelEnabled:false}),mat(c));m.rotation.set(-PI/2,0,0);const g=new T.Group();g.add(m);g.position.set(8.35*cos(a),-.35,8.35*sin(a));g.rotation.y=-a-PI/2;return g};
 const na=new T.Group();for(let i=0;i<8;i++){const a=i*PI/4+PI/8;if(i===6)continue;na.add(tri(a,0xb98d5e))}add('nagu',na,V(-7.9,.3,3.6));const dk=tri(6*PI/4+PI/8,0x17141c);add('dark',dk,V(3.6,.5,-8.6));
 add('firmament',domeOf(10.9,7.4,cut,0x5fb8c9,.24),V(-7.7,5.2,0));
 const ga=new T.Group();for(const k of [1,-1]){const a=arch(1.7,2.1);a.position.set(k*10.7,-.3,0);a.rotation.y=PI/2;ga.add(a);ga.add(mesh(new T.BoxGeometry(.2,.2,2.4),mat(0x7a4a22),k*10.95,1,0))}add('gates',ga,V(10.7,3,0));
 const sun=sunBall(.5),moon=moonBall(.42);add('sun',sun,sun);add('moon',moon,moon);const st=stars(320,10.6,7.1);add('stars',st,V(2,6.8,-2.8));
 add('deep',water(10.4,3,-2.4,cut,.5,0x0f6f86),V(7.4,-2.3,6));
 return s=>{const f=hurry(s.t%1),h=arcPath(f,10,6.2,1.6,sun);arcPath((f+.5+floor(s.t)*.034)%1,9.4,5.7,.6,moon);st.rotation.y=-s.t*2*PI;st.material.opacity=clamp(.6-h*.5,.1,1);return {sun,h}}},
egypt(add,cut,x){
 const nu=new T.Group();nu.add(mesh(new T.CylinderGeometry(13.5,13.5,.2,96),mat(0x145080,{roughness:.9}),0,-1.1,0),mesh(new T.CylinderGeometry(13.5,11,2.6,96,1,true),mat(0x0a2c4a,{transparent:true,opacity:.8}),0,-2.5,0));add('nun',nu,V(8,-.8,9));
 const land=disc(8.6,.9,desert(),0xa9834f);add('nile',land,V(.3,.2,5.4));
 const green=mat(0x5f9a45,{flatShading:true}),ge=new T.Group(),el=(x,y,z,a,b,c,r=0)=>{const m=mesh(new T.IcosahedronGeometry(1,3),green,x,y,z);m.scale.set(a,b,c);m.rotation.z=r;ge.add(m)};
 el(-.6,.45,-2.2,2.7,.75,.85,.06);el(-4,1.35,-2.2,.62,.72,.6);el(-3.1,.75,-2.2,.8,.42,.5,-.5);el(2.6,1,-2.2,1.45,.42,.45,.75);el(4.2,.95,-2.2,1.35,.38,.4,-.8);el(3.6,.35,-1.5,2.4,.38,.42);el(-3,.3,-1.2,1.5,.28,.3,.1);add('geb',ge,V(2.9,2.2,-2.2));
 const tx=skin('#1b3f9c','#ffd66b');tx.repeat.set(3,1);const nm=mat(0xffffff,{map:tx,emissive:0x16307a,emissiveIntensity:.7,transparent:true,opacity:.88}),nt=new T.Group();
 const body=[[-6.6,6.4,-2.2],[-4,7.7,-2.2],[0,8.3,-2.2],[4,7.7,-2.2],[6.5,6.6,-2.2]];nt.add(tube(body,1,nm,64));
 for(const k of [-.45,.45]){nt.add(tube([[-6.6,6.3,-2.2+k],[-7.8,4.4,-2.2+k],[-8.7,1.8,-2.2+k],[-9,-.4,-2.2+k]],.33,nm),tube([[6.5,6.5,-2.2+k],[7.7,4.6,-2.2+k],[8.4,2,-2.2+k],[8.8,-.4,-2.2+k]],.5,nm));nt.add(mesh(new T.SphereGeometry(.4,16,12),nm,-9.15,-.45,-2.2+k));const ft=mesh(new T.SphereGeometry(.5,16,12),nm,9.05,-.5,-2.2+k);ft.scale.set(1.5,.55,.7);nt.add(ft)}
 for(const p of [body[0],body[4]])nt.add(mesh(new T.SphereGeometry(1.02,24,16),nm,...p));
 const hd=mesh(new T.SphereGeometry(.78,24,18),mat(0xb5793f),-6.5,4.9,-2.2);hd.scale.y=1.15;nt.add(hd,mesh(new T.SphereGeometry(.9,24,18,0,2*PI,0,PI*.6),mat(0x14131c),-6.35,5.1,-2.2));add('nut',nt,V(-7.6,6.6,-2.2));
 const sk=mat(0xb5743a),wh=mat(0xf6f2ea),sh=new T.Group();for(const k of [-.32,.32])sh.add(mesh(new T.CapsuleGeometry(.24,1.7,6,12),sk,k,1.9,-2.2));sh.add(mesh(new T.CylinderGeometry(.5,.8,1.2,20),wh,0,3.1,-2.2),mesh(new T.CapsuleGeometry(.52,.9,6,16),sk,0,4.3,-2.2),mesh(new T.SphereGeometry(.42,20,14),sk,0,5.65,-2.2),mesh(new T.SphereGeometry(.5,20,14,0,2*PI,0,PI*.55),mat(0x1d4fa5),0,5.72,-2.25),mesh(new T.ConeGeometry(.12,1,8),wh,0,6.6,-2.2));for(const k of [-1,1])sh.add(tube([[.45*k,4.85,-2.2],[1.5*k,5.2,-2.2],[2*k,6.8,-2.2]],.19,sk));add('shu',sh,V(.9,4,-1.7));
 const du=new T.Group(),gl=tube(body.map(([a,b,c])=>[a,b,c]),.28,glow(0xff8a3a,{transparent:true,opacity:.55}));du.add(gl);add('duat',du,V(3.6,7.9,-1.6));
 const sun=new T.Group(),ball=sunBall(.5);sun.add(ball);const boat=tube([[-1.3,.35,0],[-.8,-.45,0],[0,-.65,0],[.8,-.45,0],[1.3,.35,0]],.13,mat(0xe0a83a,{metalness:.3,roughness:.4}));sun.add(boat);add('sun',sun,sun);
 const cv=new T.CatmullRomCurve3(body.map(p=>V(...p)));
 return s=>{const f=s.t%1,day=f<.5,u=day?f*2:(f-.5)*2;if(day){const a=u*PI;sun.position.set(6.6*cos(a),2.2+3.7*sin(a),-.3)}else sun.position.copy(cv.getPoint(clamp(u)));boat.visible=day;ball.scale.setScalar(day?1:.85);gl.material.opacity=day?.12:.75;return {sun,h:day?sin(u*PI):-.4,say:day?'Day: the boat sails under Nut’s body.':'Night: the sun travels inside Nut.'}}},
cosmas(add,cut,x){
 const top=new T.Mesh(new T.PlaneGeometry(20,10),mat(0xffffff,{map:cosmasMap()}));top.rotation.x=-PI/2;top.position.y=.01;const ea=new T.Group();ea.add(top,mesh(new T.BoxGeometry(20,1.4,10),mat(0xffffff,{map:strata()}),0,-.71,0));add('earth',ea,V(4.8,.2,1.2));
 const hit=(w,d,x,z)=>{const m=mesh(new T.BoxGeometry(w,.12,d),glow(0xffffff,{transparent:true,opacity:0,depthWrite:false}),x,.06,z);return m};
 const gu=new T.Group();gu.add(hit(7.4,1.2,-3.4,.1),hit(1.3,2,1.3,1.8),hit(1.5,1.4,3.2,1.9),hit(1,1.8,4.8,-1.8));add('gulfs',gu,V(-3.4,.2,.2));const se=new T.Group();se.add(hit(17,1,0,3.4),hit(17,1,0,-3.4),hit(1.2,6,-7.9,0),hit(1.2,6,7.9,0));add('sea',se,V(-1,.2,3.4));
 const be=new T.Group();be.add(hit(20,1,0,4.5),hit(20,1,0,-4.5),hit(1.2,8,-9.4,0),hit(1.2,8,9.4,0));add('beyond',be,V(-5,.2,4.6));
 const pa=new T.Group();for(let i=0;i<9;i++){const z=-2.6+i*.62,x0=9.35+.25*sin(i*3);pa.add(mesh(new T.CylinderGeometry(.06,.09,.6,8),mat(0x7a4f2a),x0,.3,z),mesh(new T.IcosahedronGeometry(.42,1),mat(i%3?0x3f8f3f:0xe06a5a,{flatShading:true}),x0,.85,z))}add('paradise',pa,V(9.4,1.4,0));
 const mo=peak(0,-1.9,3.9,1.7,0x8a7763);add('mountain',mo,V(0,4,-1.9));
 const wall=mat(0x7fb0e0,{transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false}),va=new T.Group(),S=o=>{o.userData.shell=1;return o};
 va.add(S(mesh(new T.PlaneGeometry(20,5.4),wall,0,2.7,-5)));for(const k of [-1,1]){const w=S(mesh(new T.PlaneGeometry(10,5.4),wall,k*10,2.7,0));w.rotation.y=PI/2;va.add(w);const e=S(mesh(new T.CircleGeometry(5,40,0,PI),wall,k*10,5.4,0));e.rotation.y=PI/2;va.add(e)}if(!cut)va.add(S(mesh(new T.PlaneGeometry(20,5.4),wall,0,2.7,5)));
 const vg=new T.Group();const P=[],I=[];const a0=cut?PI*.42:0,n=40;for(let i=0;i<=n;i++){const a=a0+(PI-a0)*i/n;for(const X of [-10,10])P.push(X,5.4+5*sin(a),5*cos(a));if(i<n){const b=i*2;I.push(b,b+1,b+2,b+1,b+3,b+2)}}const vgeo=new T.BufferGeometry();vgeo.setAttribute('position',new T.Float32BufferAttribute(P,3));vgeo.setIndex(I);vgeo.computeVertexNormals();vg.add(S(new T.Mesh(vgeo,wall)));va.add(vg);
 for(const X of [-10,10]){const p=[V(X,0,5),V(X,5.4,5)];for(let i=0;i<=40;i++)p.push(V(X,5.4+5*sin(i/40*PI),5*cos(i/40*PI)));p.push(V(X,0,-5));va.add(line(p,0xffffff,.85))}add('vault',va,V(-6,9.6,-1.5));
 const fi=mesh(new T.BoxGeometry(20,.08,10),mat(0x9fd3ff,{transparent:true,opacity:.35,depthWrite:false}),0,5.4,0);fi.userData.shell=1;add('firmament',fi,V(6.5,5.5,3.6));
 const up=new T.Group(),lt=sunBall(.01);lt.children[1].scale.setScalar(5);lt.position.set(0,7.6,0);up.add(lt,mesh(new T.TorusGeometry(1.15,.05,8,48),glow(C.gold),0,7.6,0),mesh(new T.BoxGeometry(.16,1.5,.1),glow(0xffffff),0,7.55,0),mesh(new T.BoxGeometry(.95,.16,.1),glow(0xffffff),0,7.8,0));add('upper',up,V(0,9,0));
 const sun=sunBall(.42);add('sun',sun,sun);const p=[];for(let i=0;i<240;i++)p.push((rnd()-.5)*19.5,5.2-rnd()*.25,(rnd()-.5)*9.6);const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(p,3));const st=new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:.13,transparent:true}));add('stars',st,V(-7.4,5,2.4));
 return s=>{const f=s.t%1,sm=.5+.5*cos((s.season-.22)*2*PI),a=f*2*PI,y=1.5+2.1*sm;sun.position.set(6.8*cos(a),y+.6*max(0,sin(a)),-1.9+(sin(a)>0?4.7:1.9)*sin(a));const h=sin(a)>0?sin(a):-1.2*sin(-a)*(1.25-.75*sm);st.material.opacity=clamp(.5-h*.6,.1,1);return {sun,h,say:sm>.5?'Sun high on the mountain: short nights.':'Sun low behind the mountain: long nights.'}}},
gleason(add,cut,x){
 add('earth',disc(10,.4,polarMap(),0x6d5545),V(-1.6,.2,2.4));add('ice',iceWall(9.75,230,.75),V(6.6,1,7.2));
 const pt=(lon,lat,y=.05)=>{const [a,b]=polar(lon,lat);return V(a/18,y,b/18)};
 const tr=new T.Group();for(const l of [23.4,-23.4])tr.add(line(ringPts((90-l)/18,.06),0xff6a3d));add('tropics',tr,V((90+23.4)/18*-.7,.1,(90+23.4)/18*.7));
 const A=pt(151.2,-33.9),B=pt(-70.8,-33.4),fl=new T.Group(),p=[];for(let i=0;i<=40;i++){const u=i/40;p.push([A.x+(B.x-A.x)*u,.1+1.3*sin(u*PI),A.z+(B.z-A.z)*u])}fl.add(tube(p,.06,glow(0xff3d12),60));for(const q of [A,B])fl.add(mesh(new T.SphereGeometry(.17,16,12),glow(0xffffff),q.x,.15,q.z));add('flight',fl,V((A.x+B.x)/2,1.5,(A.z+B.z)/2));
 const st=stars(420,10.5,5.2,.3);st.geometry.attributes.position.setXYZ(0,0,5.3,0);const sg=new T.Group();sg.add(st,mesh(new T.IcosahedronGeometry(.14),glow(0xffffff),0,5.3,0));add('stars',sg,V(0,5.5,0));
 add('deep',water(10.6,2.6,-1.75,cut,.55),V(7,-1.7,7.6));
 const sun=sunBall(.38),moon=moonBall(.32);add('sun',sun,sun);add('moon',moon,moon);
 const sp=new T.SpotLight(0xffe6b0,5.5,0,1.03,.75,0);sp.target.position.set(0,0,0);x.g.add(sp,sp.target);x.dark=.42;
 const mn=['January','February','March','April','May','June','July','August','September','October','November','December'];
 return s=>{const d=23.4*cos((s.season-.471)*2*PI),r=(90-d)/18,lon=180-((s.t%1)*360),a=lon*D;sun.position.set(r*sin(a),3,r*cos(a));sp.position.set(sun.position.x,3.4,sun.position.z);sp.target.position.set(sun.position.x,0,sun.position.z);const b=a+PI+floor(s.t)*.213+(s.t%1)*.213,q=(90+d*.8)/18;moon.position.set(q*sin(b),2.6,q*cos(b));sg.rotation.y=-s.t*2*PI;
  const H=floor((s.t%1)*24),hh=String(H).padStart(2,'0');return {sun,h:.2,spot:1,say:`${mn[floor(s.season*12)%12]}, about ${hh}:00 in London. Sun overhead at ${abs(d).toFixed(0)}° ${d>=0?'north':'south'}.`}}},
ferguson(add,cut,x){
 const R=7.6,Y=r=>-1.75*Math.pow(max(0,sin(PI*clamp(r/R))),1.15),g=new T.RingGeometry(.001,R,128,48),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i);uv.setXY(i,.5+a/R/2,.5+b/R/2);p.setXYZ(i,a,Y(Math.hypot(a,b)),-b)}g.computeVertexNormals();
 add('earth',new T.Mesh(g,mat(0xffffff,{map:polarMap(),side:T.DoubleSide})),V(-2.2,-1.2,4));
 const s=new T.Shape();s.moveTo(-8.6,-8.6);s.lineTo(8.6,-8.6);s.lineTo(8.6,8.6);s.lineTo(-8.6,8.6);s.closePath();const h=new T.Path();h.absarc(0,0,R,0,2*PI);s.holes.push(h);const e=new T.Mesh(new T.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:false,curveSegments:64}),mat(0xcaa26a));e.rotation.x=PI/2;e.position.y=.02;const sl=new T.Group();sl.add(e,mesh(new T.BoxGeometry(17.2,.2,17.2),mat(0x9a7a4e),0,-2.45,0));add('slab',sl,V(-4.8,-1.2,8.6));
 const an=new T.Group();[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,b])=>{const k=angel(1.15);k.position.set(a*7.5,.03,b*7.5);k.rotation.y=Math.atan2(a,b);an.add(k)});add('angels',an,V(7.5,2.1,7.5));
 add('ice',iceWall(7.5,170,.6),V(-7.3,.8,-1.4));
 const pole=mesh(new T.CylinderGeometry(.09,.09,2.6,12),mat(0x5c4a3c),0,1.3,0);x.g.add(pole);
 const arm=()=>{const o=new T.Group();o.add(tube([[0,2.5,0],[1,3.4,0],[2.6,3.5,0],[3.9,2.4,0]],.07,mat(0x5c4a3c)));return o},sa=arm(),ma=arm();const sun=sunBall(.42),moon=moonBall(.38);sun.position.set(3.9,2.1,0);moon.position.set(3.9,2.1,0);const f=mat(0x59607a);moon.add(mesh(new T.SphereGeometry(.05,8,8),f,.33,.1,.12),mesh(new T.SphereGeometry(.05,8,8),f,.33,.1,-.12));const mm=mesh(new T.TorusGeometry(.13,.025,6,12,PI),f,.35,-.05,0);mm.rotation.set(0,PI/2,PI);moon.add(mm);sa.add(sun);ma.add(moon);add('sun',sa,sun);add('moon',ma,moon);
 const gb=new T.Group(),ball=new T.Mesh(new T.SphereGeometry(1.05,32,20),mat(0x3f8fae)),mg=new T.Group();ball.add(...[[.5,.6,.6],[-.7,.2,.5],[.2,-.5,-.8],[-.3,.7,-.6]].map(q=>{const m=mesh(new T.IcosahedronGeometry(.42,1),mat(0x8fae62),...q);m.position.setLength(.78);return m}));mg.add(ball);for(const k of [-1,1]){const m=mesh(new T.CapsuleGeometry(.09,.4,4,8),mat(0xd2401c),1.2*k,.15,0);m.rotation.z=-1.2*k;mg.add(m)}gb.add(mg);gb.position.set(11.6,2.6,-3.4);add('globe',gb,V(11.6,4,-3.4));
 const st=stars(200,12,8,.2);x.g.add(st);
 return q=>{const a=-(q.t%1)*2*PI;sa.rotation.y=a;ma.rotation.y=a+PI+floor(q.t)*.213;mg.rotation.y=q.clock*3;return {sun,h:.35}}}};

export function start(el,onPick,onTick){
 const ren=new T.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(min(devicePixelRatio,2));el.append(ren.domElement);ren.domElement.setAttribute('aria-hidden','true');
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,200),ctl=new OrbitControls(cam,ren.domElement);
 Object.assign(ctl,{enableDamping:true,dampingFactor:.08,minDistance:6,maxDistance:70,enablePan:false,zoomSpeed:.8});ren.domElement.style.touchAction='none';
 const hemi=new T.HemisphereLight(0xdfeaff,0x6a5a55,1.1),key=new T.DirectionalLight(0xffffff,.55),pl=new T.PointLight(0xffe2ac,3,0,0);key.position.set(6,8,16);sc.add(hemi,key,pl);
 const bk=stars(900,80,80,-1);bk.material.size=.32;bk.material.opacity=.55;sc.add(bk);
 let world=null,anchors={},x,goal=null,cur=null;const wp=V(0,0,0);
 const S={t:.18,season:.47,speed:1,play:!matchMedia('(prefers-reduced-motion:reduce)').matches,flood:0,clock:0,stop:0,back:0};
 const narrow=()=>el.clientWidth/el.clientHeight<1;
 const home={bible:[1,1.16],enoch:[1.4,1.08],babylon:[1,.9],egypt:[2.2,.92],cosmas:[3,.9],gleason:[0,.82],ferguson:[0,.9]};
 const view=(k='whole',jump)=>{const [y,s]=home[cur],d=(narrow()?52:35)*s;const flat=cur==='gleason'||cur==='ferguson';const P={whole:flat?[d*.18,d*.62,d*.76]:[d*.24,d*.3,d*.92],top:[0,d*.95,.4],under:[d*.2,-d*.42,d*.8],ground:[1,1.1,7.6]}[k];goal={p:V(P[0],P[1]+(k==='whole'?y:0),P[2]),q:k==='ground'?V(-.6,2.6,-3):V(0,k==='top'?0:y,0)};ctl.minDistance=k==='ground'?2:6;if(jump){cam.position.copy(goal.p);ctl.target.copy(goal.q);goal=null}};
 const dispose=o=>o.traverse(k=>{k.geometry?.dispose();for(const m of [].concat(k.material||[])){m.map?.dispose();m.dispose()}});
 function show(id,cut,keep){if(world){sc.remove(world.g);dispose(world.g)}rs=7;const g=new T.Group();anchors={};x={g,dark:1};
  const add=(k,o,a)=>{o.traverse(c=>{c.userData.part=k});g.add(o);anchors[k]=a};
  const tick=W[id](add,cut,x);world={g,tick};sc.add(g);const same=cur===id;cur=id;S.flood=S.stop=S.back=0;if(!(keep&&same))view('whole',true)}
 function hi(id){world?.g.traverse(o=>{if(!o.isMesh||!o.material.emissive||o.userData.shell)return;const m=o.material;m.userData.e??=[m.emissive.getHex(),m.emissiveIntensity];if(o.userData.part===id){m.emissive.set(0xff6a3d);m.emissiveIntensity=id==='sheol'?.1:.3}else{m.emissive.setHex(m.userData.e[0]);m.emissiveIntensity=m.userData.e[1]}})}
 const ray=new T.Raycaster();ray.params.Points.threshold=.12;ray.params.Line.threshold=.15;let dn=null;
 ren.domElement.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY];goal=null});
 ren.domElement.addEventListener('wheel',()=>{goal=null},{passive:true});
 ren.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>7)return;const b=ren.domElement.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);
  const h=ray.intersectObject(world.g,true).filter(k=>k.object.userData.part),k=h.find(k=>!k.object.userData.shell&&!k.object.isPoints&&!k.object.isLine)||h[0];onPick(k?.object.userData.part||null)});
 const size=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()};const ro=new ResizeObserver(size);ro.observe(el);size();
 let vis=true;const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(el);let last=performance.now();
 ren.setAnimationLoop(now=>{const dt=min(.05,(now-last)/1000);last=now;if(!vis||!world)return;
  if(S.play){S.clock+=dt;const v=dt/18*S.speed;if(S.stop>0)S.stop-=dt;else if(S.back>0){S.back-=dt;S.t-=dt/3*.11}else S.t+=v;if(S.flood>0){S.flood+=dt/14;if(S.flood>=1)S.flood=0}}
  const r=world.tick(S);r.sun.getWorldPosition(wp);pl.position.copy(wp);const L=clamp(r.h*1.6+.35);pl.intensity=r.spot?0:.4+2.9*L;hemi.intensity=r.spot?.75:.62+.75*L;key.intensity=(r.spot?.25:.5)*(.5+.5*L);
  if(goal){const k=1-Math.pow(.02,dt);cam.position.lerp(goal.p,k);ctl.target.lerp(goal.q,k);if(cam.position.distanceTo(goal.p)<.05)goal=null}
  ctl.update();ren.render(sc,cam);onTick(r,S)});
 const spot=(id,out)=>{const a=anchors[id];if(!a)return null;a.isVector3?wp.copy(a):a.getWorldPosition(wp);wp.project(cam);out.x=(wp.x+1)/2*el.clientWidth;out.y=(1-wp.y)/2*el.clientHeight;out.in=wp.z<1&&abs(wp.x)<.98&&abs(wp.y)<.97;return out};
 const focus=id=>{const a=anchors[id];if(!a)return;const q=a.isVector3?a.clone():a.getWorldPosition(V(0,0,0)),d=narrow()?24:17,dir=cam.position.clone().sub(ctl.target).normalize();if(q.y<-1)dir.set(.18,.16,1);else if(dir.y<.1)dir.y=.35;dir.normalize();goal={p:q.clone().add(dir.multiplyScalar(d)),q}};
 return {S,show,view,hi,spot,focus,zoom:k=>{goal=null;const v=cam.position.clone().sub(ctl.target).multiplyScalar(k);v.clampLength(6,70);cam.position.copy(ctl.target).add(v)}}}
