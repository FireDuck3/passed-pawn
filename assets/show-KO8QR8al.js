var e=[293.66,349.23,440,392,349.23,329.63,261.63,293.66],t=1.15,n=22050,r,i=[],a=()=>i[Math.floor(Math.random()*i.length)]??0;function o(e,t,r,i,a){let o=e.length,s=Math.floor(i*5*n),c=Math.random()*6.28,l=6.2832*r/n,u=Math.exp(-1/(i*n)),d=Math.cos(l)*u,f=Math.sin(l)*u,p=Math.cos(c),m=Math.sin(c);for(let n=0;n<s;n++){e[(t+n)%o]+=m*a*Math.min(1,n/24);let r=p*d-m*f;m=p*f+m*d,p=r}}function s(e,t,r,i,a){let o=e.length,s=0,c=0,l=0,u=0,d=0;for(let f=-2e3;f<o;f++){if(f%64==0){let e=6.2832*(r[0]*(r[1]/r[0])**(Math.max(0,f)/o))/n,t=Math.exp(-e/(2*i));s=2*t*Math.cos(e),c=-t*t,l=(1-t)*Math.sqrt(1+t*t-2*t*Math.cos(2*e))}let p=l*e[(f+o)%o]+s*u+c*d;d=u,u=p,f>=0&&(t[f]+=p*a)}}function c(e,t=1){let n=0;for(let t=0;t<e.length;t++)n=Math.max(n,Math.abs(e[t]));for(let r=0;r<e.length;r++)e[r]*=t/n;return e}function l(){let e=new Float32Array(Math.floor(5*n)),t=0;for(;t<5;){let r=.5+.5*Math.sin(t*5.1)*Math.sin(t*2.3+1),i=Math.floor(t*n),a=(.25+Math.random()**2)*(.45+.55*r);for(let[t,n,r,s]of[[46,88,.055,1],[150,330,.026,.55],[520,1150,.011,.5],[1700,2900,.004,.36]])o(e,i,t+Math.random()*(n-t),r,a*s);t+=.011+Math.random()*.032*(1.3-r)}return c(e)}function u(){let e=4*n,t=new Float32Array(e),r=new Float32Array(e),i=.5,a=.5;for(let n=0;n<e;n++)n%420==0&&(a=.18+.82*Math.random()**1.6),i+=(a-i)*.006,t[n]=((Math.random()<.055?(Math.random()*2-1)*(.4+3*Math.random()**5):0)+(Math.random()-.5)*.12)*i,r[n]=t[n]*.12;for(let[e,n,i]of[[2150,2.2,1],[3700,3.5,.8],[6400,4,.5]])s(t,r,[e,e],n,i);return c(r)}function d(){let e=new Float32Array(Math.floor(5*n)),t=(t,r,i,a,s)=>o(e,Math.floor(t*n),r+Math.random()*(i-r),a,s);for(let e=0;e<5;){let n=.35+.65*Math.random(),r=.15+.2*Math.random();e<4&&n>.6&&i.push(e),t(e,32,50,.11,2.1*n),t(e+.01,68,108,.06,.7*n);for(let i=0;i<r;i+=.006+Math.random()*.02){let r=n*(.1+1.1*Math.exp(-i/.05))*(.4+.6*Math.random());t(e+i,150,290,.03,.5*r),Math.random()<.3&&t(e+i,320,520,.014,.35*r),Math.random()<.3&&t(e+i,28,60,.08,.6*r)}e+=r}for(let t=0;t<e.length;t++)e[t]=Math.tanh(e[t]*.7);return c(e)}function f(){let e=Math.floor(1.5*n),t=new Float32Array(e),r=new Float32Array(e);for(let r=.01;r<1.49;){let i=r/1.5,a=.45+.55*Math.random(),o=Math.floor(r*n);for(let n=0;n<90&&o+n<e;n++)t[o+n]+=a*Math.exp(-n/22)*(.55+.9*(Math.random()-.5));r+=1/(15+38*i)*(.72+.56*Math.random())}for(let[e,n,i]of[[118,5,1],[205,9,1.1],[342,11,.8],[560,12,.45],[905,12,.22]])s(t,r,[e,e*2.2],n,i);return c(r)}function p(){return(r??={queen:l(),bishop:u(),rook:d(),groan:f()}).queen}function m(e){let t=e.createGain(),n=e.createWaveShaper(),r=new Float32Array(2049);for(let e=0;e<r.length;e++)r[e]=.96*Math.tanh(1.9*(e/1024-1)/.96);return t.gain.value=.4,n.curve=r,n.oversample=`2x`,t.connect(n).connect(e.destination),t}function h(e,t){let n=e.sampleRate,r=Math.floor(t*n),i=e.createBuffer(2,r,n);for(let e=0;e<2;e++){let t=i.getChannelData(e),a=0;for(let e=0;e<r;e++){let r=e/n,i=.62*Math.exp(-r*1.1)+.035;a+=(Math.random()*2-1-a)*i,t[e]=a*Math.exp(-r*2.1)*Math.min(1,r/.012)}for(let[r,i]of[[.031,.5],[.057,.42],[.094,.34],[.143,.26]])t[Math.floor((r+e*.0047)*n)]+=i}return i}var g=class{volume;close;open;ctx;constructor(e,t,n){this.ctx=e,this.volume=e.createGain(),this.volume.gain.value=0,this.open=e.createBiquadFilter(),this.open.type=`lowpass`,this.open.frequency.value=130,this.open.Q.value=.6,this.close=e.createGain(),this.close.gain.value=0;let r=(t,n,r,i)=>{let a=e.createOscillator(),o=e.createGain();a.type=t,a.frequency.value=n,o.gain.value=r,a.connect(o).connect(i),a.start()};r(`sine`,41.2,.42,this.open),r(`sine`,41.7,.3,this.open),r(`triangle`,82.9,.16,this.open),r(`sawtooth`,61.6,.05,this.open),r(`sawtooth`,43.7,.2,this.close),r(`sawtooth`,87.9,.1,this.close),r(`triangle`,116.8,.17,this.close),r(`triangle`,123.6,.15,this.close),r(`sine`,174.9,.06,this.close),this.close.connect(this.open);let i=e.createBufferSource(),a=e.createBiquadFilter(),o=e.createGain();i.buffer=n,i.loop=!0,a.type=`bandpass`,a.frequency.value=190,a.Q.value=.8,o.gain.value=.1,i.connect(a).connect(o).connect(this.open),i.start(),this.open.connect(this.volume).connect(t)}set(e,t,n=.5){let r=this.ctx.currentTime;this.volume.gain.setTargetAtTime(t*(.17+.19*e),r,n),this.close.gain.setTargetAtTime(e*e,r,n),this.open.frequency.setTargetAtTime(120+420*e*e,r,n)}},_=class{out;hum;ctx;hall;hiss;stone;edge;boulders;groan;ear={x:0,z:0};voice=`queen`;constructor(e){this.ctx=e,this.out=e.createGain(),this.out.gain.value=t;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,i.attack.value=.002,i.release.value=.2,this.out.connect(i).connect(m(e)),this.hiss=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let a=this.hiss.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1;let o=t=>{let r=e.createBuffer(1,t.length,n);return r.copyToChannel(t,0),r};this.stone=o(p()),this.edge=o(r.bishop),this.boulders=o(r.rook),this.groan=o(r.groan);let s=e.createConvolver();s.buffer=h(e,3.4),this.hall=e.createGain(),this.hall.connect(s).connect(this.out),this.hum=new g(e,this.out,this.hiss);let{listener:c}=e;c.forwardX?(c.forwardX.value=0,c.forwardY.value=0,c.forwardZ.value=-1,c.upX.value=0,c.upY.value=1,c.upZ.value=0):c.setOrientation(0,0,-1,0,1,0)}listen(e,t,n=.12){let{listener:r,currentTime:i}=this.ctx;this.ear.x=e,this.ear.z=t,r.positionX?(r.positionX.setTargetAtTime(e,i,n),r.positionY.setTargetAtTime(1,i,n),r.positionZ.setTargetAtTime(t,i,n)):r.setPosition(e,1,t)}lean(e,t,n=.42){let r=e-this.ear.x;return n*(r/Math.hypot(r,t-this.ear.z,1.2))}near(e,t){return Math.max(0,1-Math.hypot(e-this.ear.x,t-this.ear.z)/9)}softly=!1;leaveQuietly(e,t,n){let r=this.voice;this.voice=e,this.softly=!0,this.scrape(t,n,.05,e===`rook`?[.27,.6]:[]),this.softly=!1,this.voice=r}place(e,t,n,r=.2){let i=this.ctx.createPanner();i.panningModel=`HRTF`,i.distanceModel=`inverse`,i.refDistance=this.softly?.5:1.7,i.rolloffFactor=.95,i.positionX.value=e,i.positionY.value=r,i.positionZ.value=t;let a=this.ctx.createStereoPanner(),o=this.ctx.createGain();return a.pan.value=this.lean(e,t),i.connect(a).connect(this.out),o.gain.value=n,a.connect(o).connect(this.hall),{in:i,side:a}}swell(e,t,n,r,i){let a=this.ctx.createGain(),o=this.ctx.currentTime+n;return a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(t,o+r),a.gain.exponentialRampToValueAtTime(1e-4,o+i),a.connect(e),a}tone(e,t,n,r,i,a=0,o=`sine`,s=.002){let c=this.ctx.currentTime+a,l=this.ctx.createOscillator();l.type=o,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(n,c+r),l.connect(this.swell(e,i,a,s,r)),l.start(c),l.stop(c+r+.02)}rush(e,t,n,r,i,a,o,s=0,c=.002){let l=this.ctx.currentTime+s,u=this.ctx.createBufferSource(),d=this.ctx.createBiquadFilter();u.buffer=this.hiss,u.loop=!0,d.type=t,d.Q.value=i,d.frequency.setValueAtTime(n,l),d.frequency.exponentialRampToValueAtTime(r,l+a),u.connect(d).connect(this.swell(e,o,s,c,a)),u.start(l,Math.random()),u.stop(l+a+.02)}tock(e,t,n=0,r=1){let i=r*(.94+Math.random()*.12);this.rush(e,`bandpass`,2300*i,1900*i,7,.05,t*1.9,n),this.tone(e,1240*i,1130*i,.055,t*.42,n),this.tone(e,640*i,560*i,.075,t*.5,n,`triangle`),this.tone(e,210*i,130*i,.09,t*.55,n)}struck(e,t,n,r=0,i=1){let a=.95+Math.random()*.1;for(let[i,o,s]of t)this.tone(e,i*a*(.985+Math.random()*.03),i*a*.985,o,n*s*(.35+.8*Math.random()),r,`sine`,.0012);let o=t.at(-1)[0]*a;this.rush(e,`bandpass`,o,o*.7,.8,.02+t[0][1]*.12,n*i,r,.001)}band(e,t,n,r,i,a,o,s=0,c=[1,1],l=Math.random()*t.duration){let{ctx:u}=this,d=u.currentTime+s,f=u.createBufferSource(),p=u.createBiquadFilter(),m=u.createGain();f.buffer=t,f.loop=!0,p.type=n,p.Q.value=r;for(let[e,t]of[[f.playbackRate,c],[p.frequency,i],[m.gain,a]])e.setValueCurveAtTime(Float32Array.from(t),d,o);f.connect(p).connect(m).connect(e),f.start(d,l),f.stop(d+o+.02)}along(e,t,n,r){let i=e[0],{in:a,side:o}=this.place(i.x,i.z,n),s=this.ctx.currentTime;for(let{k:n,x:i,z:c}of e)o.pan.linearRampToValueAtTime(this.lean(i,c,r),s+n*t),a.positionX.linearRampToValueAtTime(i,s+n*t),a.positionZ.linearRampToValueAtTime(c,s+n*t);return a}pace(e,t,n,r){let i=e.slice(1).map((n,r)=>{let i=e[r];return Math.hypot(n.x-i.x,n.z-i.z)/(Math.max(.01,n.k-i.k)*t)}),a=Math.max(...i)<.1;return Array.from({length:r},(e,t)=>{let o=t/(r-1),s=Math.min(i.length-1,Math.max(0,o*i.length-.5)),c=Math.floor(s),l=a?(1.5+4*n)*(.5+Math.sin(o*Math.PI)):i[c]+(i[Math.min(i.length-1,c+1)]-i[c])*(s-c);return l/(l+4)})}joints(e,t){let n=[];return e.slice(1).forEach((r,i)=>{let a=e[i];for(let[e,i]of[[a.x,r.x],[a.z,r.z]])for(let o=Math.ceil(Math.min(e,i));o<Math.max(e,i);o++)n.push((a.k+(r.k-a.k)*(o-e)/(i-e))*t)}),n.sort((e,t)=>e-t).filter((e,t,n)=>t===0||e-n[t-1]>.03)}quiet(e,t){let n=this.place(e,t,.22).in;this.rush(n,`bandpass`,1500,2600,1.6,.26,.1,0,.12),this.tock(n,.34,.27),this.tock(n,.12,.33,1.15)}loud(e,t){let n=this.place(e,t,1.25).in;this.tone(n,128,36,.62,1.15),this.tone(n,71,31,.95,.75,.01),this.rush(n,`lowpass`,1800,90,.7,.32,1.15),this.tock(n,.7,0,.72);for(let[e,t,n,r]of[[.17,-8,1,.42],[.26,8,-1,.36],[.41,0,9,.26],[.6,-7,-6,.17]]){let i=this.place(t,n,.7).in;this.tone(i,98,38,.42,r*1.7,e),this.rush(i,`lowpass`,700,90,.7,.28,r*1.7,e,.01)}}hop(e,t,n){let r=this.place(e,t,.5).in;if(this.tock(r,.5*n,0,.78),this.tone(r,142,58,.17,.62*n),this.rush(r,`lowpass`,1500,160,.7,.12,.5*n),!(n<.6)){for(let e=0,t=.012;e<4;e++)this.rush(r,`highpass`,2600+Math.random()*1800,2200,1.2,.022,.2*n*.75**e,t),t+=.018+Math.random()*.03;this.rush(r,`bandpass`,3400,1500,.6,.3,.05*n,.03,.02)}}flinch(e,t,n){let r=this.place(e,t,.25).in;for(let e=0,t=n;e<5;e++)this.tock(r,.15*.78**e,t,1.12+e%2*.12),t+=.042+e*.009}touch(e,t){let n=this.place(e,t,.5).in;this.tock(n,.17,.05,1.3);for(let[e,t,r]of[[.08,1180,.05],[.16,1570,.045],[.25,2090,.035]])this.tone(n,t,t*.995,.5,r,e,`sine`,.012)}bow(e,t){let n=this.place(e,t,.4,.6).in;for(let e=0,t=.25;e<6;e++)this.rush(n,`bandpass`,760-e*55,640-e*55,8,.05,.34*(1-e*.1),t),t+=.06+e*.022;this.tone(n,176,118,.7,.08,.25,`triangle`,.2)}nod(e,t){let n=this.place(e,t,.7,.6).in;this.tock(n,.16,.06,1.18),this.tock(n,.13,.24,1.1)}stir(e,t){let n=this.place(e,t,.2,.5).in;this.rush(n,`bandpass`,1300,1900,2,.22,.045,0,.09),this.tock(n,.05,.2,1.25)}leave(e,t){let n=this.place(e,t,.9,1).in;this.rush(n,`bandpass`,420,1500,.9,1.5,.34,0,.7),this.rush(n,`highpass`,3200,5200,.5,1.2,.035,.2,.6)}light(e,t){let n=this.place(e,t,.2,1).in;this.rush(n,`highpass`,2400,5200,.7,.16,.09,0,.012),this.rush(n,`bandpass`,380,700,.8,.36,.13,.03,.05)}note(t,n,r,i=.2,a=0,o=.6){let s=this.place(n,r,.7,.8).in,c=e[t];this.tone(s,c,c,o,i,a,`sine`,.05),this.tone(s,c*2,c*2,o*.7,i*.22,a,`sine`,.04),this.tone(s,c*3.01,c*3,o*.35,i*.07,a,`sine`,.02)}song=!1;stairs(){let e=0;for(let t=0;t<7;t++){let n=this.place(3+t*.7,5+t*.3,1,3+t*.5).in,r=2.6-t*.2;if(this.tone(n,118+t%2*14,52,.16,.5*r,e),this.rush(n,`lowpass`,520,130,.7,.1,.55*r,e),t%3==1)for(let t=0;t<5;t++)this.tone(n,410+t*34,380+t*34,.05,.05*r,e+.08+t*.045,`triangle`);e+=.42+t%2*.05}let t=this.place(8,7,1.2,6).in;return this.tone(t,128,44,.32,1.8,e+.35),this.rush(t,`lowpass`,900,120,.7,.2,1.8,e+.35),this.rush(t,`bandpass`,1700,1500,5,.04,.3,e+.43),e+.8}chink(e,t,n){let r=this.place(e,t,.6).in;this.struck(r,[[1720,.09,1],[2870,.06,.8],[4650,.035,.6]],.34*n)}flare(e,t){let n=this.place(e,t,.8,1).in;this.rush(n,`bandpass`,500,3400,.6,.22,1.1,0,.01),this.rush(n,`highpass`,3e3,6500,.7,.5,.35,.02,.02),this.tone(n,120,48,.4,.6)}puff(e,t){let n=this.place(e,t,.5,1).in;this.rush(n,`bandpass`,900,240,.8,.34,.75,0,.03),this.rush(n,`highpass`,2600,5200,.6,.6,.05,.12,.05)}fall(e,t){let n=this.place(e,t,.75).in;this.tone(n,150,58,.2,.55),this.tock(n,.95,0,.7),this.tock(n,.5,.24,.8),this.tock(n,.27,.39,.86);for(let e=0,t=.5;e<7;e++)this.tock(n,.13*.8**e,t,.92+e%2*.09),t+=.062+e*.013}knock(e,t){let n=this.place(e,t,1.15).in;for(let[e,t]of[[0,1],[.24,.85],[.48,1.1]])this.tock(n,.85*t,e,.62),this.tone(n,104,62,.3,.9*t,e),this.rush(n,`lowpass`,900,120,.8,.16,.5*t,e)}door(e,t=0){let n=this.place(t*3,-6.2,.9).in;this.band(n,this.boulders,`lowpass`,.8,[520,400,300],[0,.8,.6,.85,.5,0].map(t=>t*(1.4+.8*e)),.62,0,[.62,.5]),this.tone(n,74,44,.3,.7+.6*e,.56),this.rush(n,`bandpass`,1500,900,1.4,.05,.8+.3*e,.56)}shut(){let e=this.place(0,-6.2,1.1).in;this.tone(e,78,24,1.1,3.2),this.tone(e,168,46,.5,2.2),this.rush(e,`lowpass`,2600,90,.7,.6,4.5,0,.001),this.struck(e,[[196,.5,1],[318,.36,.9],[540,.22,.6]],1.8);for(let[e,t,n,r]of[[.18,-8,0,.6],[.29,8,0,.5],[.46,0,9,.4]])this.rush(this.place(t,n,.9).in,`lowpass`,520,70,.7,.34,r,e,.008)}hush(e){let t=this.place(this.ear.x,this.ear.z-.5,.2).in;for(let[e,n]of[[0,1],[.17,.7]])this.tone(t,62,40,.2,.75*n,e,`sine`,.012);this.band(t,this.hiss,`bandpass`,.8,[900,340,260,700],[0,.1,.08,0],e)}beat(e){let t=this.place(0,-6.2,1).in,n=(this.voice===`bishop`?.8:this.voice===`queen`?.95:1.15)*(.55+.45*e);this.tone(t,92,27,.62,2.3*n),this.tone(t,205,58,.22,+n),this.rush(t,`lowpass`,700,80,.7,.34,2.4*n,0,.002),this.struck(t,[[164,.42,1],[271,.3,.8],[433,.17,.5]],.75*n,0,.3),this.rush(t,`bandpass`,2600,1500,.6,.5,.07*e,.1,.05)}scrape(e,t,n,r=[]){if(this.voice===`bishop`)return this.whistle(e,t,n);if(this.voice===`rook`)return this.rumble(e,t,n,r);let i=this.pace(e,t,n,24),a=i.map((e,t)=>t/23),o=this.along(e,t,.45),s=a.map(e=>Math.min(1,e*t/.05,(1-e)*t/.05)),c=a.map(t=>{let n=e[Math.round(t*(e.length-1))];return .3+.7*this.near(n.x,n.z)}),l=i.map(e=>Math.min(1,e*2.2));this.band(o,this.stone,`lowpass`,.7,c.map((e,t)=>(1500+(2300+2200*n)*i[t])*e),l.map((e,t)=>(1.5+1.1*n)*e*s[t]),t,0,i.map(e=>.6+.5*e)),this.band(o,this.hiss,`bandpass`,1.1,c.map((e,t)=>(500+2600*i[t])*e),i.map((e,t)=>Math.max(0,e-.55)*1.5*s[t]),t);let u=e.at(-1),d=Math.min(1,(e.find(e=>Math.hypot(e.x-u.x,e.z-u.z)<.02)??u).k||1)*t,f=this.place(u.x,u.z,.7).in;this.tone(f,74,34,.42,.62+.4*n,d),this.rush(f,`lowpass`,420,80,.7,.2,.5,d)}creak(e,t,n){if(this.voice===`bishop`)return this.clicks(e,t,n);if(this.voice===`rook`)return this.millstone(e,t,n);let r=this.place(e,t,.55,2.4).in,i=7+Math.round(n*7);for(let e=0,t=.02;e<i;e++){let a=330+e/i*260+Math.random()*90,o=(.2+.35*n)*(.5+Math.random()*.6);this.rush(r,`bandpass`,a*2.1,a*1.7,9,.045,o*2.6,t),this.tone(r,a,a*.8,.05,o*.55,t,`triangle`),t+=.085*(1-e/i)+.014+Math.random()*.02}this.tone(r,92,63,.5,.22*n,.05,`sawtooth`,.12)}lower(e,t,n){if(this.voice===`bishop`)return this.draught(e,t,n);if(this.voice===`rook`)return this.tip(e,t,n);let r=this.place(e,t,.5,1.6).in;this.rush(r,`bandpass`,150,620,3.2,n,1,0,n*.85),this.tone(r,47,71,n,.4,0,`sawtooth`,n*.8)}come(e,t){let n=this.place(e,t,1,2.6).in;this.voice===`bishop`?(this.band(n,this.edge,`bandpass`,9,[5200,3900,2600,1700],[0,.35,.8,1,.6,0].map(e=>e*2.6),.85,0,[1.1,.7,.5]),this.band(n,this.hiss,`bandpass`,6,[2600,1500,800],[0,.4,1,.5,0].map(e=>e*.45),.85),this.tone(n,61,46,1.3,.5,.1,`sine`,.6)):(this.tone(n,58,38,1.6,.9,0,`sine`,.5),this.band(n,this.voice===`rook`?this.boulders:this.stone,`lowpass`,.7,[260,700,300],[0,.6,1,.5,0].map(e=>e*1.1),1.1,0,[.5,.7]))}breath(t,n,r){let i=this.place(t,n,.6,1.8).in,a=this.voice===`bishop`?1:.45;if(this.band(i,this.hiss,`bandpass`,2.6,[420,700,1300,2500].map(e=>e*a),[0,.25,.6,1,.9,0].map(e=>e*.95),r),this.band(i,this.hiss,`bandpass`,14,[880,1180,1750].map(e=>e*a),[0,.3,1,0].map(e=>e*1.1),r),this.song)for(let[t,n]of[[0,.2],[1,.55]])this.tone(i,e[t]*1.002,e[t]*.994,r*.42,.075,r*n,`sine`,.18)}sniff(e,t){let n=this.place(e,t,.3,1.2).in,r=this.voice===`bishop`?1:this.voice===`queen`?.6:.4;this.band(n,this.hiss,`bandpass`,2.2,[1500,2300,3400].map(e=>e*r),[0,.7,1,.3,0].map(e=>e*(this.voice===`bishop`?.3:this.voice===`rook`?.54:.44)),.17),this.band(n,this.hiss,`bandpass`,1.2,[3e3,1700].map(e=>e*r),[0,.5,0].map(e=>e*.12),.14,.19)}glint(e,t,n){let r=this.place(e,t,1.1,3).in,i=1180*[1,1.06,1.19,1.26,1.41,1.5,1.68,1.78][n%8];this.tone(r,i,i*.996,.8,.11,0,`sine`,.004),this.tone(r,i*2.76,i*2.74,.34,.05,0,`sine`,.002),this.rush(r,`highpass`,5200,6400,.7,.03,.05)}tower(e,t){let n=this.place(e,t,1.1,2.2).in;this.tone(n,41,66,.9,1.3,0,`sine`,.35),this.tone(n,62,99,.8,.28,0,`sawtooth`,.4),this.band(n,this.groan,`lowpass`,.8,[300,620,1100],[0,.6,1,.5,0].map(e=>e*1.2),.8,0,[.55,.9]);for(let e=0,t=.02;e<9;e++){let r=240+60*e;this.rush(n,`bandpass`,r*2,r*1.6,8,.05,1.5,t),this.tone(n,r,r*.8,.06,.24,t,`triangle`),t+=.075-e*.004}}cage(e,t){let n=this.place(e,t,.6,.9).in;this.tone(n,130,52,.22,.8);for(let e=0,t=0;e<8;e++)this.struck(n,[[720+40*e,.09,1],[1630,.05,.8],[3100,.03,.5]],.26,t,.5),t+=.007+Math.random()*.012}twist(e,t,n){let r=this.place(e,t,.5,.4).in;this.band(r,this.edge,`bandpass`,5,[640,980,760],[0,.8,1,.7,0].map(e=>e*2.1),n,0,[.35,.55,.4]),this.band(r,this.stone,`lowpass`,.8,[700,1100,700],[0,.8,1,.6,0].map(e=>e*.8),n,0,[.4,.6]);for(let e=0,t=.03;t<n-.04;e++)this.tock(r,.14,t,.6+.05*e),t+=.05+Math.random()*.04}blow(e,t){let n=this.place(e,t,.7,1.1).in;this.band(n,this.hiss,`bandpass`,1.4,[700,1900,1200],[0,1,.8,0].map(e=>e*.42),.24),this.band(n,this.hiss,`highpass`,.6,[3e3,5200],[0,.6,0].map(e=>e*.08),.2)}pound(e,t){let n=this.place(e,t,.9).in,r=this.voice===`bishop`?.74:this.voice===`queen`?.9:1.1;this.tone(n,118,34,.5,1.5*r),this.rush(n,`lowpass`,2600,110,.7,.3,1.9*r,0,.001),this.struck(n,this.voice===`bishop`?[[690,.2,1],[1480,.13,1],[2750,.08,.8],[4300,.05,.5]]:[[236,.26,1],[410,.2,.9],[890,.1,.8],[1900,.05,.6]],.85);for(let e=0,t=.05;e<7;e++)this.rush(n,`highpass`,2400+Math.random()*2200,2e3,1.2,.02,.36*.8**e,t),t+=.022+Math.random()*.045;this.rush(n,`bandpass`,3200,1300,.6,.55,.09,.08,.03)}rise(e,t,n){let r=this.place(e,t,.5,1.6).in;this.tock(r,.3,0,.8),this.band(r,this.edge,`bandpass`,7,[900,1500,2700],[0,.6,.8,.7,0].map(e=>e*1.7),n,.02,[.4,.75]);for(let e=0,t=.08;t<n;e++)this.rush(r,`bandpass`,620+e*80,560+e*80,9,.04,.55,t),t+=.085-e*.004;this.band(r,this.hiss,`bandpass`,4,[500,1600],[0,.4,1,0].map(e=>e*.6),n)}drop(e,t,n){let r=this.place(e,t,.4,2.4).in;this.band(r,this.hiss,`bandpass`,5,[2100,1300,620],[0,.3,.7,1,0].map(e=>+e),n)}crash(e,t){if(this.voice===`bishop`)return this.rattle(e,t);if(this.voice===`rook`)return this.collapse(e,t);let n=this.place(e,t,1.4).in;for(let[e,t]of[[0,1],[.34,.55],[.56,.3]])this.tone(n,104-e*30,29,.9,1.25*t,e),this.rush(n,`lowpass`,2400,80,.7,.5,1.2*t,e),this.tock(n,.6*t,e,.5)}whisper(e,t){let{in:n}=this.place(e,t,.7,1.6);for(let[e,t,r,i]of[[0,2300,.2,.5],[.24,3400,.16,.62],[.44,1700,.42,.5]])this.rush(n,`bandpass`,t,t*.72,2.4,r,i,e)}wheels(e=1){let{ctx:t}=this,n=t.createGain();n.gain.value=.5*e,n.connect(this.out);for(let[e,t]of[[0,1],[.17,.72]])this.tone(n,74,46,.12,.34*t,e),this.rush(n,`lowpass`,340,120,.7,.09,.4*t,e);this.band(n,this.hiss,`lowpass`,.6,[150,190,160,150],[.04,.14,.09,.05],1.15)}wind(e,t,n){let r=this.place(e,t,1.6,1).in,i=1/n;this.band(r,this.hiss,`bandpass`,14,[900,1250,1500,1350,1650,1200,800],[0,.5,.75,.6,.7,.4,0],n),this.band(r,this.hiss,`lowpass`,.6,[300,380,900,760,950,500,260],[0,.03,i<.5?.42:.3,.5,.42,.25,0],n)}whistle(e,t,n){let{ctx:r}=this,i=r.currentTime,a=this.along(e,t,.45),o=this.pace(e,t,n,28),s=r.createBufferSource(),c=r.createBiquadFilter(),l=r.createGain(),u=(e,n)=>{e.setValueCurveAtTime(Float32Array.from({length:28},(e,t)=>n(t,t/27)),i,t)};s.buffer=this.edge,s.loop=!0,u(s.playbackRate,e=>.72+.62*o[e]);for(let[e,t,n]of[[1,24,2.4],[1.52,20,1.5],[2.31,13,1.1],[1.9,.7,.5]]){let i=r.createBiquadFilter(),a=r.createGain(),l=0;i.type=`bandpass`,i.Q.value=t,a.gain.value=n,u(i.frequency,t=>(l=l*.72+(Math.random()-.5)*.13,(1250+2500*o[t])*e*(1+l))),s.connect(i).connect(a).connect(c)}c.type=`lowpass`,u(c.frequency,(t,n)=>{let r=e[Math.round(n*(e.length-1))];return 2200+9e3*this.near(r.x,r.z)}),u(l.gain,(e,r)=>(2.6+1.6*n)*(.5+.8*o[e])*Math.min(1,r*t/.05,(1-r)*t/.045)),c.connect(l).connect(a),s.start(i,Math.random()*3),s.stop(i+t+.05);for(let n of this.joints(e,t))this.rush(c,`bandpass`,4300,3300,2.5,.022,.25,n,.001);let d=e.at(-1),f=this.place(d.x,d.z,.6).in;this.rush(f,`bandpass`,1900,1500,3,.045,.45+.45*n,t-.012,.001),this.rush(f,`bandpass`,5200,4200,2,.02,.3+.3*n,t-.012,.001)}clicks(e,t,n){let r=this.place(e,t,.5,2.6).in,i=2+Math.round(n*4),a=.01;for(let e=0;e<i;e++){let t=1+.1*e+Math.random()*.14;this.struck(r,[[830*t,.045,1],[2290*t,.026,.8],[4480*t,.014,.5]],(.12+.2*n)*(.6+Math.random()*.5),a,1.4),a+=.034+Math.random()*.03+(e===1?.05:0)}n>.2&&this.band(r,this.hiss,`bandpass`,3.4,[1900,2700,4300],[0,.35,.8,1,0].map(e=>e*.22*n),.26,a+.02)}draught(e,t,n){let r=this.place(e,t,.55,2).in,i=(e,t,i,a)=>{let o=0,s=0,c=Array.from({length:24},(e,t)=>t/23);this.band(r,this.hiss,`bandpass`,i,c.map(n=>(o=o*.7+(Math.random()-.5)*.11,e*(t/e)**n**1.3*(1+o))),c.map(e=>(s=s*.6+(Math.random()-.5)*.3,a*(.3+.7*e**1.5)*(1+s)*Math.min(1,e*8,(1-e)*14))),n)};i(760,2500,11,.8),i(1290,4100,8,.42),i(3e3,6800,1.2,.07)}slit(e,t,n){if(!n){let n=this.place(e,t,.42,1.4).in;for(let[e,t,r,i]of[[1350,3,.15,1.5],[2500,3.5,.12,1.7],[4500,2.5,.07,1.3],[7600,1.5,.03,1]])this.rush(n,`bandpass`,e,e*.92,t,r,i,0,8e-4);this.struck(n,[[690,.12,.7],[1610,.1,.7],[2480,.08,.6],[3770,.06,.5],[5900,.04,.4]],.4);return}let r=this.place(e,t,.3,1.4).in;this.struck(r,[[1900,.02,1],[3300,.014,.8]],.12),this.band(r,this.edge,`bandpass`,1.6,[1300,1700,2600,3300],[0,.5,.75,1,.8,.35,0].map(e=>e*1.5),.6,.01,[.5,.62,.8]),this.band(r,this.hiss,`bandpass`,5,[330,420,700,1500],[0,.1,.3,.7,1,0].map(e=>e*.95),.52,.06),this.rush(r,`bandpass`,520,900,4,.05,.6,.56,.008)}rattle(e,t){let n=[this.place(e-.9,t,.9).in,this.place(e+.9,t+.3,.9).in],r=(e,t,r)=>{let i=n[r%2],a=r%2?1.07:1;this.struck(i,[[292*a,.24,.8],[805*a,.17,1],[1575*a,.11,.8],[2600*a,.07,.55],[3890*a,.04,.4]],t,e)};r(0,.42,0),r(.07,.34,1);for(let e=2,t=.34,n=.19;e<17;e++)r(t,.3*.88**(e-2),e),t+=n*(.92+Math.random()*.16),n=Math.max(.028,n*.8)}rumble(e,t,n,r){let i=this.along(e,t,.6,.55),o=this.pace(e,t,n,20),s=o.map((e,t)=>t/19),c=s.map(e=>Math.min(1,.25+e*t/.08,(1-e)*t/.06)),l=s.map(t=>{let n=e[Math.round(t*(e.length-1))];return .35+.65*this.near(n.x,n.z)}),u=e=>o.map((t,r)=>e*(1+.5*n)*(.6+.7*t)*c[r]),d=o.map(e=>.7+.6*e),f=a();this.band(i,this.boulders,`lowpass`,.6,l.map((e,t)=>(420+900*o[t])*e),u(1.55),t,0,d,f),this.band(i,this.boulders,`bandpass`,.9,l.map(e=>200+90*e),u(.95),t,0,d,f);for(let n of this.joints(e,t))this.tone(i,72,40,.16,.5,n),this.struck(i,[[196,.09,1],[310,.06,.7]],.3,n);for(let e of r)this.tone(i,80,31,.26,.85+.4*n,e*t),this.struck(i,[[188,.11,1],[292,.08,.8],[470,.05,.5]],.45,e*t);let p=e.at(-1),m=this.place(p.x,p.z,.9).in;this.tone(m,68,27,.6,.9+.4*n,t-.02),this.rush(m,`lowpass`,700,90,.7,.22,.9,t-.02),this.struck(m,[[172,.14,1],[268,.1,.8],[415,.07,.5]],.4,t-.02)}millstone(e,t,n){let r=this.place(e,t,.6,1).in,i=.28+.34*n,o=.11+.52*n;this.band(r,this.boulders,`bandpass`,.8,[210,330,260,380,240],[0,1,.45,.9,.35,1,0].map(e=>e*o*2),i,0,[.7,1.05,.8,1.15,.6],a()),this.band(r,this.edge,`bandpass`,1.2,[620,900,700],[0,1,.4,.9,.3,.8,0].map(e=>e*o*.5),i,0,[.3,.42,.28]),this.tone(r,96,48,.2,o*.6,i-.02),this.struck(r,[[233,.1,1],[395,.07,.7],[640,.04,.4]],o*.3,i-.02)}thud(e,t){let n=this.place(e,t,.7).in;this.tone(n,84,30,.36,1.1),this.rush(n,`lowpass`,900,100,.7,.14,.9,0,.001),this.struck(n,[[182,.13,1],[286,.09,.8],[450,.06,.5]],.5),this.tone(n,88,34,.24,.5,.19)}quake(e,t,n){let r=this.place(e,t,.9,1).in;this.band(r,this.boulders,`lowpass`,.7,[90,170,260,420],[0,.35,.7,1,.8,0].map(e=>e*1.7),n,0,[.42,.6],a()),this.tone(r,37,52,n,.8,0,`sine`,n*.6),this.band(this.place(e,t,.5,3).in,this.hiss,`highpass`,.8,[4200,3e3,3800],[0,.4,1,.7,0].map(e=>e*.1),n+.4,.05);for(let e=.1;e<n;e+=.05+Math.random()*.12)this.rush(r,`bandpass`,2200+Math.random()*2600,1900,6,.02,.22*(.4+e/n),e)}break(e,t){let n=this.place(e,t,1,.8).in,r=[this.place(e-.9,t,.9).in,this.place(e+.9,t,.9).in];this.struck(n,[[330,.12,1],[620,.08,1],[1450,.04,.9],[2900,.02,.7]],1.1),this.rush(n,`highpass`,2600,1500,.8,.07,.9,0,8e-4);for(let e=0,t=.08;e<13;e++){let n=.9+Math.random()*.7,i=.62*(e<8?1:.8**(e-7))*(.6+.5*Math.random());this.tone(r[e%2],120*n,42*n,.24,.8*i,t),this.struck(r[e%2],[[265*n,.09,1],[480*n,.06,.9],[980*n,.03,.7]],.55*i,t),t+=.045+Math.random()*.06}this.band(n,this.boulders,`lowpass`,.6,[1300,900,400],[0,1,.8,.45,.15,0].map(e=>e*1.1),1,.03,[1.25,.8]),this.band(n,this.hiss,`bandpass`,.6,[2600,1200],[0,1,.5,.2,0].map(e=>e*.12),1.3,.15)}roll(e,t){let n=this.place(e,t,.6,.6).in;this.band(n,this.boulders,`bandpass`,.7,[170,230,330],[0,1,.55,.9,.5,.7,.35,0].map(e=>e*1.5),1.1,0,[.6,.8,1.15],a());for(let e=0,t=.16,r=.25;t<1.08&&(this.tone(n,86,40,.13,.5,t),this.struck(n,[[205,.07,1],[330,.05,.7]],.26,t),t+=r,!((r*=.72)<.04));e++);this.tone(n,74,29,.4,.95,1.12),this.struck(n,[[172,.12,1],[268,.09,.8]],.4,1.12)}tip(e,t,n){let r=this.place(e,t,.35,.8).in,i=e=>Array.from({length:24},(t,n)=>{let r=n/23;return e*Math.min(1,r*9)*(1-r)**1.8}),o=1.5/n;this.band(r,this.groan,`lowpass`,.6,[340,700,1500,2800],i(2.6),n,0,[o*.84,o*1.16],0),this.band(r,this.boulders,`lowpass`,.7,[240,160],i(.8),n*.6,0,[.62,.45],a())}slam(e,t){let n=this.place(e,t,.24).in;this.tone(n,92,27,.5,3),this.tone(n,205,52,.3,2.6),this.rush(n,`lowpass`,4500,130,.7,.34,6,0,.001),this.rush(n,`bandpass`,1500,500,.8,.16,4,0,.001),this.struck(n,[[238,.3,1],[387,.24,1],[655,.16,.9],[1130,.09,.8],[1980,.05,.6]],2.4),this.band(n,this.boulders,`lowpass`,.7,[1600,500],[0,1,.5,.15,0],.34,.015,[1.3,.8],a());for(let[e,t,n,r]of[[.15,-8,1,.5],[.23,8,-1,.42],[.37,0,9,.28]])this.rush(this.place(t,n,.8).in,`lowpass`,620,80,.7,.24,r*.8,e,.008)}collapse(e,t){let n=this.place(e,t,1.2).in,r=[this.place(e-1.1,t+.4,1).in,this.place(e+1.2,t,1).in];for(let e=0,t=0;e<9;e++){let i=e?r[e%2]:n,a=e?.7*.8**e*(.7+.5*Math.random()):1,o=.85+Math.random()*.5+e*.05;this.tone(i,104*o,30*o,.55,1.2*a,t),this.rush(i,`lowpass`,1900,100,.7,.24,1.25*a,t,.001),this.struck(i,[[212*o,.15,1],[356*o,.1,.9],[690*o,.06,.7],[1240*o,.03,.5]],.8*a,t),t+=.09+Math.random()*.14}this.band(n,this.boulders,`lowpass`,.6,[1500,900,500],[0,1,.9,.6,.35,.15,0].map(e=>e*1.6),1.7,.02,[1.2,1,.8]),this.band(n,this.edge,`bandpass`,.8,[1500,1100,800],[0,.2,.5,.6,.4,.15,0].map(e=>e*.5),1.9,.15,[.4,.3])}},v=class{ctx=null;sound=null;broken=!1;ready;alone;constructor(e,t){this.ready=e,this.alone=t;for(let e of[`pointerdown`,`pointerup`,`touchend`,`keydown`])addEventListener(e,()=>this.wake(),!0);document.addEventListener(`visibilitychange`,()=>{document.hidden?this.ctx?.suspend():this.wake()})}wake(){if(!(this.broken||document.hidden||this.ctx?.state===`running`))try{let e=navigator.audioSession;if(this.alone&&e&&(e.type=`playback`),this.ctx??=new AudioContext({latencyHint:`interactive`}),this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{}),this.sound)return;this.sound=new _(this.ctx),this.ready(this.sound)}catch(e){this.broken=!0,console.warn(`no sound`,e)}}},y={title:`Passed Pawn`,headphones:`Краще в навушниках`,people:[{name:`Ярина`,he:!1,gift:`Перший біг тихий.`,line:[`До дверей чотири кроки. Я {рахував|рахувала}.`,`До дверей п’ять кроків. Я {рахував|рахувала}.`,`До дверей шість кроків. Я {рахував|рахувала}.`]},{name:`Остап`,he:!0,gift:`Береже і тих, хто поруч.`,line:`Я прикрию. Тільки не поспішай.`},{name:`Леся`,he:!1,gift:`{Його|Її} кроку не чути.`,line:`Не дихай так голосно.`},{name:`Гнат`,he:!0,gift:`Біжить на три клітинки.`,line:`Назад? Назад ми не ходимо.`},{name:`Соломія`,he:!1,gift:`Коли лишається {сам|сама}, {його|її} не чути.`,line:`А хто піде останнім?`},{name:`Марко`,he:!0,gift:`Вийде, і воно завмре на хід.`,line:`Кажуть, за дверима з пішаків роблять королев.`},{name:`Дзвінка`,he:!1,gift:`Чує його за три клітинки.`,line:`Воно не бачить. Воно слухає.`},{name:`Тиміш`,he:!0,gift:`Раз за зал може постояти.`,line:`Можна, я просто постою?`}],owner:{name:`Віра`,he:!1},hints:{first:`Торкнись пішака, тоді кола перед ним.`,stain:`Воно десь там. Його тільки чути.`,loud:`Це почув увесь зал.`,shadow:`Тінь показує, куди воно піде.`,red:`Червоне коло: після цього кроку воно когось візьме. Шукай світле.`,thread:`Нитка береже того, хто попереду.`,door:`Двері зачиняються.`,knock:`Полеглий може постукати один раз. Воно піде на стук.`,last:`Останнього не прикриє ніхто. Біжи.`,beaten:`Воно теж мусило піти.`,unheard:`Воно бере лише того, кого почуло або торкнулося.`,two:`Пішли разом. Це почув увесь зал.`,none:`Ніхто не пішов. Хтось спіткнувся.`,crew:`Торкнись свого пішака й кола перед ним. Піти має рівно один.`},card:{open:`Правила`,shut:`Закрити`,lines:[`Крок чути за дві клітинки. Біг чує весь зал.`,`Тінь показує, куди воно піде.`,`Червоне коло: після цього кроку воно когось візьме.`,`Нитка береже того, хто попереду.`,`Полеглий може постукати один раз. Воно піде на стук.`,`Щоходу двері зачиняються. Хто не встиг, лишається.`]},lost:[`{n} {рахував|рахувала} кроки. Тепер рахую я.`,`{n} {казав|казала}, що прикриє.`,`{n} {просив|просила} дихати тихіше. Тепер надто тихо.`,`{n} так і не {озирнувся|озирнулася}.`,`{n} все {питав|питала}, хто буде останнім.`,`{n} {хотів|хотіла} побачити, що за дверима.`,`{n} {чув|чула} їх раніше за всіх.`,`{n} {просив|просила} просто постояти.`],allHere:`Усі тут.`,allThisTime:`Цього разу всі.`,saved:`Дійшли`,left:`Лишилися`,halls:[`у залі Слона`,`у залі Тури`,`у залі Королеви`],end:`Вона теж колись дійшла.`,again:`Ще раз`,share:`Поділитися`,copied:`Посилання скопійовано`,about:`Вісім пішаків ідуть темним залом. Воно не бачить. Воно слухає.`,no3d:`Відкрий гру в Chrome або Safari.`,score:(e,t)=>`Спроба ${e} · ${t} хв`,story:{whose:`Ця гра належить:`,yes:`Так`,he:`він`,she:`вона`,keep:`Лишити ці імена`,taken:`Таке ім’я вже є.`,goOn:`Продовжити`,fresh:`Спочатку`,skip:`Пропустити`,who:{grandpa:`Дід`,stairs:`Голос зі сходів`,bishop:`Слон`,rook:`Тура`,knight:`Кінь`,queen:`Королева`,child:`Мала`,voice:`Голос`,it:`Воно`},old:`Старші вже стоять. Тепер малі.`,why:`Навіщо ти їх називаєш? Пішаків не шкода, вони безіменні.`,isNew:`Цей новий.`,pity:`Тепер шкода.`,think:`Гм. Дай подумаю.`,leave:`Лиши. Потім дограєш.`,elders:[[`bishop`,`Я навскіс, так коротше.`],[`rook`,`Я прямо. Тримайтеся стіни.`],[`knight`,`Я швидко. Туди й назад.`],[`queen`,`Свічку лишаємо малим. Я по вас вернуся. По кожного.`]],alone:[[0,`Десять тисяч. Я {рахував|рахувала}. Не вернувся ніхто.`],[7,`Може, ще трохи постоїмо?`],[3,`Рука пішла в ті двері. Хтось мусить піти за нею.`]],first:`Вогнику, хто піде першим?`,camps:[[[3,`Ще одні двері, і доженемо.`],[0,`Щонайбільше двоє.`],[1,`Це чорні. Тепер їхній хід.`]],[[2,`Тихше. Воно дихає в такт нашій пісні.`]]],behind:[[5,`Там світліше. Може, за цими й роблять королев.`],[6,`Воно знову позаду.`]],near:[4,`Світло щоразу за наступними дверима.`],run:[3,`Біжіть.`],feared:[[1,`Воно боїться світла.`],[2,`То чого вертається?`]],shard:[[1,`Вони ж чорні.`],[6,`Чорне відпадає.`]],choose:e=>`Вогнику, кому йти? Обери ${[``,`одного`,`двох`,`трьох`,`чотирьох`,`п’ятьох`,`шістьох`,`сімох`,`вісьмох`][e]}.`,alone1:`Вогнику, хто піде через темряву?`,freeze:`Тримай, щоб іти. Вдихає: завмри.`,last:`Вогнику, хто побіжить останнім?`,chase:`Ухиляйся. Не озирайся.`,look:`Дивись на стіну.`,seen:`Бачиш? У кожному пішакові сидить королева.`,echo:`Повтори за ними.`,carry:`Веди вогонь. Від вітру за колону.`,go:`Рушаймо`,flare:`Торкнись вогню! Раз на зал він може спалахнути.`,halls:[`за першими дверима`,`у другому залі`],scenes:{freeze:`у довгій темряві`,carry:`на вітрі`,chase:`перед дверима`},again:`Темно. Ще раз від цих дверей.`,next:`Кімната 3. Кухня`,more:`Далі буде`,tell:{begin:[[`child`,`Розкажи ще раз. З самого початку.`],[`voice`,`Тоді спершу скажи, чия це гра.`]],big:[[`child`,`А чому все таке велике?`],[`owner`,`Бо вони малі. Ніжка стола для них колона.`]],house:[[`child`,`Куди вони йдуть?`],[`owner`,`За мною. Вісім кімнат, і в останній поріг.`]],hall0:[[`child`,`Чому йдуть не всі?`],[`owner`,`Двері важкі. Троє притримають, решта перебіжить.`]],freeze:[[`owner`,`Далі вузько. Пройде один і відчинить решті.`]],afraid:[[`child`,`{Він же|Вона ж} боїться.`],[`owner`,`Боїться. І все одно йде.`]],hall1:[[`child`,`Тепер п’ятеро?`],[`owner`,`Другі двері важчі.`]],sings:[[`child`,`Воно теж співає?`],[`owner`,`Тобі здалося.`]],carry:[[`child`,`Звідки там вітер?`],[`owner`,`Вікно лишили відчинене. Поспішали.`]],chase:[[`child`,`Чому {він|вона}?`],[`owner`,`{Він|Вона} ніколи не озирається.`]],shard:[[`child`,`Біле?`],[`owner`,`Біле. Спи. Ще далеко їхати.`]],lost:[[`child`,`А {n}?`],[`owner`,`{Лишився|Лишилася} там.`],[`child`,`Ти ж по {нього|неї} вернешся?`]],all:[[`child`,`Ні, не так. Розкажи ще раз.`]]},heroes:{freeze:`Я піду. Стояти я вмію.`,freezeEnd:`Я не {стояв|стояла}. Я {йшов|йшла}.`,sing:`Співай зі мною. Тільки тихо.`,carry:`Вогнику, я рахую до вітру.`,carryEnd:`Я рахую, щоб не боятися.`,chase:`Біжіть. Я {останній|остання}.`,chaseEnd:`Я не {озирнувся|озирнулася}. А воно кликало.`},others:{freezeEnd:`Відчинено. Біжіть.`,chaseEnd:`Воно кликало. Чули?`,carryEnd:`Світло є. Ходімо.`},count:[`Три.`,`Два.`,`Один.`],whisper:[`…коротше…`,`…навскіс…`],map:`Мапа`,mapShut:`Закрити`,rooms:[`Де ми грали`,`Під столом`,`Кухня`,`Дитяча`,`Довгий коридор`,`Сходи вниз`,`Кімната з годинником`,`Поріг`],places:[`Перші двері`,`Вузький прохід`,`Другі двері`,`Привал`,`Відчинене вікно`,`Поріг кімнати`],goals:[`Доведи трьох до дверей`,`Пройди один і відчини решті`,`Доведи п’ятьох до дверей`,`Повтори пісню`,`Збери розкиданих і дійди до дверей`,`Добіжи зі свічкою`]},together:{title:`Разом`,name:`Твоє ім’я`,enter:`Увійти`,link:`Посилання для друзів`,copy:`Скопіювати`,copied:`Скопійовано`,voice:`Воно чує голос`,rules:[`Доведіть усіх до дверей.`,`Щоходу йде рівно один.`,`Пішли двоє або ніхто: чує весь зал.`,`Прикрити може тільки друг.`,`Полеглі стукають і рятують живих.`],ringer:`Вимкни беззвучний режим.`,you:`ти`,youGo:`ти йдеш`,goesNow:e=>`${e} йде`,many:[`Не йде ніхто.`,``,`Йдуть двоє. Хтось має відступити.`,`Йдуть троє. Хтось має відступити.`,`Йдуть четверо. Хтось має відступити.`],saves:e=>`Стукає ${e}. Воно відвертається.`,start:`Почати`,alone:`Потрібно щонайменше двоє.`,starts:e=>`Починає ${e}.`,looking:`Шукаю кімнату…`,silent:`Кімната мовчить. Хай той, хто надіслав посилання, відкриє свою гру.`,offline:`Шукаю зв’язок…`,closed:`Кімнату закрито.`,fresh:`Нова кімната`,busy:`Гра вже йде. Зачекай на наступну.`,full:`У кімнаті вже четверо.`,insecure:`Відкрий посилання, яке починається з https.`,stand:`Стою`,speakAsk:`Поговори три секунди звичайним голосом.`,privacy:`Гра міряє лише гучність. Нічого не записує й не надсилає, крім події «голосно».`,speak:`Говорити`,speaking:`Говори…`,softly:`Не чую. Спробуй ще раз.`,others:`Чекаємо на інших.`,noMic:`Без мікрофона`,goes:e=>`${e} виходить. Пішаки переходять іншим.`,back:e=>`${e} знову тут.`,savedOf:(e,t)=>`Врятовано ${e} з ${t}`,prizes:{went:`Найхоробріший`,stood:`Мовчун`,noisy:`Найгучніший`,knocked:`Стукач`},again:e=>`Ще раз починає ${e}.`}},b={title:`Passed Pawn`,headphones:`Better with headphones`,people:[{name:`Yaryna`,he:!1,gift:`{His|Her} first run is quiet.`,line:[`Four steps to the door. I counted.`,`Five steps to the door. I counted.`,`Six steps to the door. I counted.`]},{name:`Ostap`,he:!0,gift:`Covers those beside {him|her}, too.`,line:`I’ll cover you. Just don’t rush.`},{name:`Lesia`,he:!1,gift:`Nobody hears {his|her} step.`,line:`Don’t breathe so loud.`},{name:`Hnat`,he:!0,gift:`Runs three cells.`,line:`Back? We don’t go back.`},{name:`Solomiia`,he:!1,gift:`When {he|she} is left alone, nobody hears {him|her}.`,line:`And who goes last?`},{name:`Marko`,he:!0,gift:`When {he|she} gets out, it freezes for a turn.`,line:`They say pawns are made into queens behind that door.`},{name:`Dzvinka`,he:!1,gift:`Hears it three cells away.`,line:`It doesn’t see. It listens.`},{name:`Tymish`,he:!0,gift:`Can stand still once in a hall.`,line:`Can I just stand here?`}],owner:{name:`Vira`,he:!1},hints:{first:`Touch a pawn, then a ring in front of it.`,stain:`It is somewhere in there. You can only hear it.`,loud:`The whole hall heard that.`,shadow:`The shadow shows where it will go.`,red:`A red ring: after this step it will take someone. Look for a pale one.`,thread:`A thread keeps the one in front safe.`,door:`The door is closing.`,knock:`A fallen one can knock once. It will go to the knock.`,last:`No one covers the last one. Run.`,beaten:`It had to move, too.`,unheard:`It only takes the ones it hears or touches.`,two:`You went together. The whole hall heard that.`,none:`Nobody went. Somebody stumbled.`,crew:`Touch your own pawn and a ring in front of it. Exactly one of you has to go.`},card:{open:`Rules`,shut:`Close`,lines:[`A step is heard two cells away. A run is heard by the whole hall.`,`The shadow shows where it will go.`,`A red ring: after this step it will take someone.`,`A thread keeps the one in front safe.`,`A fallen one can knock once. It will go to the knock.`,`Every turn the door closes a little. Whoever is late stays.`]},lost:[`{n} counted the steps. Now I count.`,`{n} said {he|she} would cover us.`,`{n} asked us to breathe softer. Now it is too quiet.`,`{n} never did look back.`,`{n} kept asking who would be last.`,`{n} wanted to see what is behind the door.`,`{n} heard them before any of us.`,`{n} only asked to stand here for a while.`],allHere:`Everyone is here.`,allThisTime:`Everyone, this time.`,saved:`Made it`,left:`Left behind`,halls:[`in the Bishop’s hall`,`in the Rook’s hall`,`in the Queen’s hall`],end:`She made it once, too.`,again:`Again`,share:`Share`,copied:`Link copied`,about:`Eight pawns walk through a dark hall. It cannot see. It listens.`,no3d:`Open the game in Chrome or Safari.`,score:(e,t)=>`Attempt ${e} · ${t} min`,story:{whose:`This game belongs to:`,yes:`Yes`,he:`he`,she:`she`,keep:`Keep these names`,taken:`That name is taken.`,goOn:`Continue`,fresh:`Start over`,skip:`Skip`,who:{grandpa:`Grandpa`,stairs:`A voice from the stairs`,bishop:`Bishop`,rook:`Rook`,knight:`Knight`,queen:`Queen`,child:`The little one`,voice:`A voice`,it:`It`},old:`The old ones are standing. Now the little ones.`,why:`Why name them? Nobody pities a pawn. They have no names.`,isNew:`This one is new.`,pity:`Now I do.`,think:`Hm. Let me think.`,leave:`Leave it. You’ll finish later.`,elders:[[`bishop`,`I go slantwise. It’s shorter.`],[`rook`,`I go straight. Keep to the wall.`],[`knight`,`I’ll be quick. There and back.`],[`queen`,`The candle stays with the little ones. I’ll come back for you. For each of you.`]],alone:[[0,`Ten thousand. I counted. Nobody came back.`],[7,`Maybe we stand here a little longer?`],[3,`The hand went through that door. Somebody has to go after it.`]],first:`Little flame, who goes first?`,camps:[[[3,`One more door and we’ll catch up.`],[0,`Two at the most.`],[1,`That was Black. Now it’s their move.`]],[[2,`Hush. It breathes in time with our song.`]]],behind:[[5,`It is lighter there. Maybe behind this one they make queens.`],[6,`It is behind us again.`]],near:[4,`The light is always behind the next door.`],run:[3,`Run.`],feared:[[1,`It is afraid of light.`],[2,`Then why does it come back?`]],shard:[[1,`But they are black.`],[6,`The black comes off.`]],choose:e=>`Little flame, who goes? Choose ${[``,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`][e]}.`,alone1:`Little flame, who goes through the dark?`,freeze:`Hold to walk. It breathes in: freeze.`,last:`Little flame, who runs last?`,chase:`Dodge. Don’t look back.`,look:`Look at the wall.`,seen:`See? In every pawn there sits a queen.`,echo:`Repeat after them.`,carry:`Lead the flame. Hide from the wind behind a column.`,go:`Let’s go`,flare:`Touch the flame! Once in a hall it can flare up.`,halls:[`behind the first door`,`in the second hall`],scenes:{freeze:`in the long dark`,carry:`in the wind`,chase:`before the door`},again:`Dark. Once more from this door.`,next:`Room 3. Kitchen`,more:`To be continued`,tell:{begin:[[`child`,`Tell it again. From the very beginning.`],[`voice`,`Then say first whose game this is.`]],big:[[`child`,`Why is everything so big?`],[`owner`,`Because they are small. A table leg is a column to them.`]],house:[[`child`,`Where are they going?`],[`owner`,`After me. Eight rooms, and in the last one a doorstep.`]],hall0:[[`child`,`Why don’t they all go?`],[`owner`,`The door is heavy. Three will hold it, the rest will run through.`]],freeze:[[`owner`,`It gets narrow here. One will pass and open for the rest.`]],afraid:[[`child`,`But {he|she} is scared.`],[`owner`,`Scared. And goes anyway.`]],hall1:[[`child`,`Now it’s five?`],[`owner`,`The second door is heavier.`]],sings:[[`child`,`Does it sing, too?`],[`owner`,`You imagined that.`]],carry:[[`child`,`Where does the wind come from?`],[`owner`,`We left a window open. We were in a hurry.`]],chase:[[`child`,`Why {him|her}?`],[`owner`,`{He|She} never looks back.`]],shard:[[`child`,`White?`],[`owner`,`White. Sleep. It’s a long way yet.`]],lost:[[`child`,`And {n}?`],[`owner`,`{He|She} stayed there.`],[`child`,`But you’ll go back for {him|her}?`]],all:[[`child`,`No, that’s not how it goes. Tell it again.`]]},heroes:{freeze:`I’ll go. I know how to stand still.`,freezeEnd:`I didn’t stand. I walked.`,sing:`Sing with me. Only softly.`,carry:`Little flame, I’ll count to the wind.`,carryEnd:`I count so that I’m not afraid.`,chase:`Run. I’ll be last.`,chaseEnd:`I didn’t look back. And it was calling.`},others:{freezeEnd:`It’s open. Run.`,chaseEnd:`It was calling. Did you hear?`,carryEnd:`We have light. Let’s go.`},count:[`Three.`,`Two.`,`One.`],whisper:[`…shorter…`,`…slantwise…`],map:`Map`,mapShut:`Close`,rooms:[`Where we played`,`Under the table`,`Kitchen`,`Nursery`,`Long corridor`,`Stairs down`,`Room with the clock`,`Doorstep`],places:[`First door`,`Narrow passage`,`Second door`,`Rest`,`Open window`,`Edge of the room`],goals:[`Bring three to the door`,`Go alone and open for the rest`,`Bring five to the door`,`Repeat the song`,`Gather the scattered and reach the door`,`Run there with the candle`]},together:{title:`Together`,name:`Your name`,enter:`Come in`,link:`Link for your friends`,copy:`Copy`,copied:`Copied`,voice:`It hears a voice`,rules:[`Bring everyone to the door.`,`Exactly one goes each turn.`,`Two go or nobody does: the whole hall hears it.`,`Only a friend can cover you.`,`The fallen knock and save the living.`],ringer:`Turn silent mode off.`,you:`you`,youGo:`you go`,goesNow:e=>`${e} goes`,many:[`Nobody goes.`,``,`Two are going. Someone has to step back.`,`Three are going. Someone has to step back.`,`Four are going. Someone has to step back.`],saves:e=>`${e} knocks. It turns away.`,start:`Begin`,alone:`It takes at least two.`,starts:e=>`${e} will begin.`,looking:`Looking for the room…`,silent:`The room is silent. Ask the one who sent you the link to open the game.`,offline:`Looking for a connection…`,closed:`The room is closed.`,fresh:`New room`,busy:`The game has begun. Wait for the next one.`,full:`There are four in the room already.`,insecure:`Open the link that begins with https.`,stand:`I stand`,speakAsk:`Speak for three seconds in your ordinary voice.`,privacy:`The game only measures loudness. It records nothing and sends nothing but the word “loud”.`,speak:`Speak`,speaking:`Speak…`,softly:`I can’t hear you. Try again.`,others:`Waiting for the others.`,noMic:`No microphone`,goes:e=>`${e} is leaving. The others get the pawns.`,back:e=>`${e} is here again.`,savedOf:(e,t)=>`Saved ${e} of ${t}`,prizes:{went:`The bravest`,stood:`The silent one`,noisy:`The loudest`,knocked:`The knocker`},again:e=>`${e} can begin again.`}},x=({line:e},t)=>typeof e==`string`?e:e[t],S={uk:y,en:b},C=e=>e in S,w=typeof location>`u`?`uk`:function(e,t){return[e??``,...t].map(e=>e.slice(0,2).toLowerCase()).find(C)??`en`}(new URLSearchParams(location.search).get(`lang`),navigator.languages),T=S[w];function E(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/2**32}}var D=(e,t)=>e[Math.floor(t()*e.length)],O=[{beast:`bishop`,rows:6,starts:2},{beast:`rook`,rows:7,starts:3},{beast:`queen`,rows:8,starts:3}],k=(e,t)=>e+8*t,A=e=>e%8,j=e=>e/8|0,ee=(e,t,n)=>e>=0&&e<8&&t>=0&&t<n,M=(e,t)=>Math.max(Math.abs(A(e)-A(t)),Math.abs(j(e)-j(t))),te=Array.from({length:8},(e,t)=>t),ne=(e,t,n,r,i=null,a=re(n.filter(e=>e>=0).length,t))=>({beast:e,rows:t,pawns:n,queen:r,noise:i,turns:a,lure:!1,still:!1,fell:n.map(()=>null),knocked:[],stood:!1}),re=(e,t)=>Math.max(t,Math.ceil(e*t/2));function ie(e,t=O[2],n=te){let r=Math.floor(e()*8*t.starts),i=ne(t.beast,t.rows,te.map(e=>n.includes(e)?k(e,1):-3),k(r%8,t.rows-t.starts+(r/8|0)));return t.slack&&(i.turns=Math.ceil(i.turns*t.slack)),t.waits&&(i.waits=!0),t.lunge&&(i.lunge=t.lunge),t.woken&&(i.noise=i.pawns[se(i)[se(i).length>>1]]),i}var ae=e=>({...e,pawns:[...e.pawns],fell:[...e.fell],knocked:[...e.knocked]}),oe=(e,t)=>e.pawns.indexOf(t),se=e=>e.pawns.flatMap((e,t)=>e>=0?[t]:[]),ce=e=>e.pawns.reduce((e,t)=>e+ +(t===-1),0),N=e=>e.pawns.every(e=>e<0);function le(e,t){let n=e.pawns[t],r=[];if(n<0)return r;let i=A(n),a=j(n),o=t===3?3:2;for(let n=1;n<=o&&a+n<e.rows;n++){let o=k(i,a+n);if(o===e.queen||oe(e,o)>=0)break;r.push({pawn:t,to:o,kind:n===1?`quiet`:`loud`})}for(let n of[-1,1])ee(i+n,a+1,e.rows)&&k(i+n,a+1)===e.queen&&r.push({pawn:t,to:e.queen,kind:`take`});return r}var ue=e=>e.pawns.flatMap((t,n)=>le(e,n)),de=e=>e.stood||e.pawns[7]<0?null:{pawn:7,to:e.pawns[7],kind:`stand`};function fe(e,t){return t.kind===`take`||t.kind===`stand`||t.pawn===4&&se(e).length===1?`none`:t.kind===`quiet`?t.pawn===2?`none`:`near`:t.pawn===0&&j(e.pawns[0])===1?`near`:`all`}function pe(e,t,n=e.queen){if(e.dazed)return!1;let r=fe(e,t);return r===`all`||r===`near`&&!e.lure&&M(n,t.to)<=2}function me(e,t){if(t.kind===`stand`)return e.stood=!0,!1;let n=pe(e,t);if(e.pawns[t.pawn]=t.to,t.kind===`take`){e.queen=-1,e.noise=null;for(let t of se(e))e.pawns[t]=-1;return!1}return n&&(e.noise=t.to,e.lure=!1),j(t.to)===e.rows-1&&(e.pawns[t.pawn]=-1,t.pawn===5&&(e.still=!0)),n}function he(e){e.turns--;let t=e.turns>0?[]:se(e);for(let n of t)e.pawns[n]=-2;return t}var ge=e=>e.lure||e.dazed?[]:e.fell.flatMap((t,n)=>t!==null&&t!==e.queen&&!e.knocked.includes(n)?[n]:[]);function _e(e,t){e.noise=e.fell[t],e.lure=!0,e.knocked.push(t)}function ve(e,t){let n=e.pawns[t],r=A(n),i=j(n),a=[];for(let t of[-1,1]){let n=ee(r+t,i-1,e.rows)?oe(e,k(r+t,i-1)):-1;n>=0&&a.push(n),ee(r+t,i,e.rows)&&e.pawns[1]===k(r+t,i)&&a.push(1)}return a}var ye=(e,t)=>ve(e,t).length>0,be=e=>se(e).flatMap(t=>ve(e,t).map(e=>({by:e,who:t}))),xe=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]],Se={bishop:xe.filter(([e,t])=>e!==0&&t!==0),rook:xe.filter(([e,t])=>e===0||t===0),queen:xe};function Ce(e,t){let n=[],r=[];for(let[i,a]of Se[e.beast]){let o=A(t)+i,s=j(t)+a;for(;ee(o,s,e.rows);o+=i,s+=a){let t=k(o,s),i=oe(e,t);if(i>=0){r.push(i);break}n.push(t)}}return{free:n,pawns:r}}function we(e,t=Ce(e,e.queen).pawns){if(e.lure||e.still||e.dazed)return[];let n=t.filter(t=>!ye(e,t)).map(t=>e.pawns[t]);return e.noise!==null&&n.includes(e.noise)?[e.noise]:n.filter(t=>M(t,e.queen)===1)}function P(e,t=Ce(e,e.queen).free){let n=t.filter(t=>!function(e,t){let n=A(t),r=j(t);return[-1,1].some(t=>ee(n+t,r-1,e.rows)&&oe(e,k(n+t,r-1))>=0)}(e,t));return n.length?n:t}function Te(e){if(e.lure||e.still||e.dazed)return[];let{pawns:t}=Ce(e,e.queen);return we(e,t).length?[]:t.filter(t=>!ye(e,t))}var Ee=e=>{if(e.lunge!==1||e.lure||e.still||e.dazed)return[];let t=Te(e),n=(t.length?t:Ce(e,e.queen).pawns).map(t=>e.pawns[t]),r=Math.min(...n.map(t=>M(t,e.queen)));return n.filter(t=>M(t,e.queen)===r)},et=(e,t=Ce(e,e.queen).pawns)=>{let n=we(e,t);return n.length?n:Ee(e)};function F(e){if(e.dazed)return{kind:`dazed`,cells:[]};if(e.still)return{kind:`still`,cells:[]};let{free:t,pawns:n}=Ce(e,e.queen),{noise:r}=e,i=et(e,n);if(i.length)return{kind:`take`,cells:i};if(e.waits&&r===null)return{kind:`listen`,cells:[]};if(!t.length)return{kind:`stuck`,cells:[]};let a=P(e,t),o=(e,t)=>{let n=Math.min(...t.map(e));return t.filter(t=>e(t)===n)};if(r!==null){if(a.includes(r))return{kind:`noise`,cells:[r]};let t=a.filter(t=>{let n=Ce(e,t);return n.free.includes(r)||n.pawns.some(t=>e.pawns[t]===r)});if(t.length)return{kind:`near`,cells:o(e=>M(e,r),t)}}let s=se(e).map(t=>e.pawns[t]);return{kind:`breath`,cells:o(e=>Math.min(...s.map(t=>M(t,e))),a)}}function tt(e){e.lure=!1,e.still=!1,e.dazed&&e.dazed--,e.lunge&&e.lunge>1&&e.lunge--}function I(e,t){let n=oe(e,t);return n>=0&&e.lunge===1&&!we(e).includes(t)&&(e.lunge=0),n>=0&&(e.pawns[n]=-2,e.fell[n]=t),(n>=0||t===e.noise)&&(e.noise=null),e.queen=t,tt(e),n}function L(e,t){let n=e.queen,r=F(e);if(!r.cells.length)return tt(e),{from:n,to:n,taken:-1,plan:r};let i=D(r.cells,t);return{from:n,to:i,taken:I(e,i),plan:r}}function nt(e,t,n,r){let i=e.fell[t];e.pawns[t]=i,e.fell[t]=null,e.queen=n,e.noise=null;let a=P(e),o=Math.max(...a.map(e=>M(e,i)));a.length&&(e.queen=D(a.filter(e=>M(e,i)===o),r)),e.dazed=2}var rt=e=>e===6?3:2,it=(e,t=[...e.pawns.keys()])=>e.queen>=0&&t.some(t=>e.pawns[t]>=0&&M(e.pawns[t],e.queen)<=rt(t));function at(e,t,n=8){let r=(e,n)=>{let r=Math.max(1,e-1),i=Math.min(n-2,e+1);return r+Math.floor(t()*(i-r+1))};return k(r(A(e),8),r(j(e),n))}var ot=(e,t)=>M(e,t)<=1,st=(e,t,n=[...e.pawns.keys()])=>Array.from({length:8*e.rows},(e,t)=>t).filter(r=>ot(t,r)&&r!==e.noise&&oe(e,r)<0&&!n.some(t=>e.pawns[t]>=0&&M(e.pawns[t],r)<=rt(t))),ct=(e,t,n)=>t.queen===null?t.stain===null?[]:st(e,t.stain,n):[t.queen],lt=(e,t,n)=>t.length?t.every(t=>pe(e,n,t))?`hears`:t.some(t=>pe(e,n,t))?`maybe`:`deaf`:`maybe`;function ut(e,t,n=e.queen){let r={...ae(e),queen:n};return t&&me(r,t),r.lunge=0,r.queen<0||N(r)?null:F(r)}function dt(e,t){let n=ae(e);return t?.kind===`knock`?_e(n,t.pawn):t&&(me(n,t),N(n)||he(n)),n.lunge=0,n.queen<0||N(n)?null:{plan:F(n),after:n}}var ft={queen:null,stain:null},pt=class{seed;which;beast;rows;state;sight;saved=[];taken=[];shut=[];steps=0;flares;last=null;turn=1;place;rng;constructor(e,t=2,n,r=typeof t==`number`?t:0){let i=typeof t==`number`?O[t]:t;if(!i)throw Error(`no such hall: ${r}`);this.place=i,this.flares=i.flares??0,this.seed=e,this.which=r,this.beast=i.beast,this.rows=i.rows,this.rng=E(e),this.state=ie(this.rng,i,n),this.sight=this.look()}get over(){return N(this.state)}get moves(){return ue(this.state)}get knocks(){return this.over?[]:ge(this.state)}get stand(){return de(this.state)}get alive(){return se(this.state)}get won(){return this.state.queen<0}movesOf(e){let{stand:t}=this;return[...le(this.state,e),...t?.pawn===e?[t]:[]]}get dark(){return!!this.place.dark&&!this.over&&this.turn%this.place.dark===0}ear(e){return lt(this.state,ct(this.state,this.sight),e)}knock(e){if(!this.knocks.includes(e))throw Error(`${e} may not knock now`);_e(this.state,e)}go(e){if(!this.movesOf(e.pawn).some(t=>t.to===e.to&&t.kind===e.kind))throw Error(`no such move: ${JSON.stringify(e)}`);let t=me(this.state,e);this.steps++;for(let t of[e.pawn,...this.state.pawns.keys()])this.state.pawns[t]===-1&&!this.saved.includes(t)&&this.saved.push(t);return this.pass(),t}pass(){let{dark:e}=this;this.turn++,this.last=null,this.over||this.shut.push(...he(this.state)),this.taken.push(...this.shut),this.won?this.sight={queen:null,stain:null}:it(this.state)?this.sight={queen:this.state.queen,stain:null}:(this.sight.queen!==null||e)&&(this.sight=this.look())}answer(){let e=it(this.state),t=this.state.lunge===1,{from:n,to:r,taken:i,plan:a}=L(this.state,this.rng);return i>=0&&this.taken.push(i),this.sight=this.dark?ft:this.look(),this.last={from:n,to:r,taken:i,why:a.kind,seenBefore:e,seenAfter:this.sight.queen!==null,...t&&this.state.lunge===0?{lunge:!0}:{}},this.last}get flammable(){return!!this.last&&this.last.taken>=0&&!!this.place.flares&&(this.last.lunge||this.flares>0)}flare(){let{last:e}=this;if(!e||!this.flammable)throw Error(`nothing to flare up for`);e.lunge||this.flares--,this.last=null,this.taken.pop(),nt(this.state,e.taken,e.from,this.rng),this.sight=this.dark?ft:this.look()}look(){return this.won?{queen:null,stain:null}:it(this.state)?{queen:this.state.queen,stain:null}:{queen:null,stain:at(this.state.queen,this.rng,this.rows)}}},mt=e=>({choose:({moves:t})=>{let n=Math.max(...t.map(e=>j(e.to)));return D(t.filter(e=>j(e.to)===n),e)}}),ht=e=>se(e).reduce((t,n)=>t+e.rows-1-j(e.pawns[n]),0),gt=(e,t,n)=>t.every(t=>ut(e,n,t)?.kind!==`take`),_t=class{rng;constructor(e){this.rng=e}knocks({state:e,sight:t,moves:n,knocks:r,eyes:i}){let a=ct(e,t,i);if(!r.length||n.some(t=>gt(e,a,t)))return-1;let o=r.filter(t=>{let r=ae(e);return _e(r,t),n.some(e=>gt(r,a,e))});return o.length?D(o,this.rng):-1}choose({state:e,sight:t,moves:n,stand:r,eyes:i}){let a=n.filter(e=>e.kind===`take`);if(a.length)return D(a,this.rng);let o=ct(e,t,i),s=n.filter(t=>gt(e,o,t)),c=ht(e)>e.turns||this.rng()<.25;if(!s.length)return r??D(n,this.rng);let l=s.filter(e=>e.kind===`loud`===c);return D(l.length?l:s,this.rng)}},vt=()=>({pawns:T.people.map(({name:e,he:t})=>({name:e,he:t})),owner:{...T.owner}}),yt=vt(),bt=()=>yt;function xt(e){yt=e}var St=(e,{name:t,he:n})=>e.replace(/\{([^{}|]*)\|([^{}|]*)\}/g,n?`$1`:`$2`).replaceAll(`{n}`,()=>t),Ct=e=>[...e.replace(/[\p{C}\s]+/gu,` `).trim()].slice(0,12).join(``).trim(),wt=(e,t)=>e.toLocaleLowerCase()===t.toLocaleLowerCase(),Tt=e=>!/[аяa]$/iu.test(e);function Et(e){let t=yt.pawns[e],{gift:n,line:r}=T.people[e],i=e=>St(e,t);return{...t,gift:i(n),line:typeof r==`string`?i(r):[i(r[0]),i(r[1]),i(r[2])],lost:i(T.lost[e])}}var en=1e3,tn=1001,nn=1002,rn=1003,an=1004,on=1005,sn=1006,cn=1007,ln=1008,un=1009,dn=1010,fn=1011,pn=1012,mn=1013,hn=1014,gn=1015,_n=1016,vn=1017,yn=1018,bn=1020,xn=35902,Sn=35899,Cn=1021,wn=1022,Tn=1023,En=1026,er=1027,tr=1028,nr=1029,rr=1030,ir=1031,ar=1033,or=33776,sr=33777,cr=33778,lr=33779,ur=35840,dr=35841,fr=35842,pr=35843,mr=36196,hr=37492,gr=37496,_r=37488,vr=37489,yr=37490,br=37491,xr=37808,Sr=37809,Cr=37810,wr=37811,Tr=37812,Er=37813,ei=37814,ti=37815,ni=37816,ri=37817,ii=37818,ai=37819,oi=37820,si=37821,ci=36492,li=36494,ui=36495,di=36283,fi=36284,pi=36285,mi=36286,hi=2300,gi=2301,_i=2302,vi=2303,yi=2400,bi=2401,xi=2402,Si=3200,Ci=`srgb`,wi=`srgb-linear`,Ti=`linear`,Ei=`srgb`,ea=7680,ta=35044,na=35048,ra=2e3;function ia(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function aa(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function oa(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function sa(){let e=oa(`canvas`);return e.style.display=`block`,e}var ca={};function la(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ua(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=ua(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=ua(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function da(...e){let t=e.join(` `);t in ca||(ca[t]=!0,R(...e))}function fa(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pa={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ma=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ha=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ga=1234567,_a=Math.PI/180,va=180/Math.PI;function ya(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ha[e&255]+ha[e>>8&255]+ha[e>>16&255]+ha[e>>24&255]+`-`+ha[t&255]+ha[t>>8&255]+`-`+ha[t>>16&15|64]+ha[t>>24&255]+`-`+ha[n&63|128]+ha[n>>8&255]+`-`+ha[n>>16&255]+ha[n>>24&255]+ha[r&255]+ha[r>>8&255]+ha[r>>16&255]+ha[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function ba(e,t){return(e%t+t)%t}function xa(e,t,n){return(1-n)*e+n*t}function Sa(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ca(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function wa(e,t){if(t.constructor===Float32Array)return e;let n=Ca(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ta(e,t){if(t.constructor===Float32Array)return e;let n=Ca(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ea={DEG2RAD:_a,RAD2DEG:va,generateUUID:ya,clamp:B,euclideanModulo:ba,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:xa,damp:function(e,t,n,r){return xa(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ba(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ga=e);let t=ga+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*_a},radToDeg:function(e){return e*va},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:Sa,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Ta,denormalize:wa},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},eo=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(no.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(no.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},to=new H,no=new eo,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return da(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ro.makeScale(e,t)),this}rotate(e){return da(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ro.makeRotation(-e)),this}translate(e,t){return da(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ro=new U,io=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ao=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),oo=function(){let e={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=so(e.r),e.g=so(e.g),e.b=so(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=co(e.r),e.g=co(e.g),e.b=co(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ti:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wi]:{primaries:t,whitePoint:r,transfer:Ti,toXYZ:io,fromXYZ:ao,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:t,whitePoint:r,transfer:Ei,toXYZ:io,fromXYZ:ao,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),e}();function so(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function co(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lo,uo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lo===void 0&&(lo=oa(`canvas`)),lo.width=e.width,lo.height=e.height;let t=lo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=oa(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=so(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(so(t[e]/255)*255):t[e]=so(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},fo=0,po=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=ya(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(mo(r[t].image)):e.push(mo(r[t]))}else e=mo(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function mo(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?uo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var ho=0,go=new H,_o=class e extends ma{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=tn,i=tn,a=sn,o=ln,s=Tn,c=un,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=ya(),this.name=``,this.source=new po(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(go).x}get height(){return this.source.getSize(go).y}get depth(){return this.source.getSize(go).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case en:e.x-=Math.floor(e.x);break;case tn:e.x=e.x<0?0:1;break;case nn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case en:e.y-=Math.floor(e.y);break;case tn:e.y=e.y<0?0:1;break;case nn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_o.DEFAULT_IMAGE=null,_o.DEFAULT_MAPPING=300,_o.DEFAULT_ANISOTROPY=1;var vo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends ma{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vo(0,0,e,t),this.scissorTest=!1,this.viewport=new vo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new _o({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new po(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=class extends yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends _o{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},So=class extends _o{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Co=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/wo.setFromMatrixColumn(e,0).length(),i=1/wo.setFromMatrixColumn(e,1).length(),a=1/wo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eo,e,es)}lookAt(e,t,n){let r=this.elements;return rs.subVectors(e,t),rs.lengthSq()===0&&(rs.z=1),rs.normalize(),ts.crossVectors(n,rs),ts.lengthSq()===0&&(Math.abs(n.z)===1?rs.x+=1e-4:rs.z+=1e-4,rs.normalize(),ts.crossVectors(n,rs)),ts.normalize(),ns.crossVectors(rs,ts),r[0]=ts.x,r[4]=ns.x,r[8]=rs.x,r[1]=ts.y,r[5]=ns.y,r[9]=rs.y,r[2]=ts.z,r[6]=ns.z,r[10]=rs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=wo.set(r[0],r[1],r[2]).length(),o=wo.set(r[4],r[5],r[6]).length(),s=wo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),To.copy(this);let c=1/a,l=1/o,u=1/s;return To.elements[0]*=c,To.elements[1]*=c,To.elements[2]*=c,To.elements[4]*=l,To.elements[5]*=l,To.elements[6]*=l,To.elements[8]*=u,To.elements[9]*=u,To.elements[10]*=u,t.setFromRotationMatrix(To),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ra,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ra,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wo=new H,To=new Co,Eo=new H(0,0,0),es=new H(1,1,1),ts=new H,ns=new H,rs=new H,is=new Co,as=new eo,os=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return is.makeRotationFromQuaternion(e),this.setFromRotationMatrix(is,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return as.setFromEuler(this),this.setFromQuaternion(as,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER=`XYZ`;var ss=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},cs=0,ls=new H,us=new eo,ds=new Co,fs=new H,ps=new H,ms=new H,hs=new eo,gs=new H(1,0,0),_s=new H(0,1,0),vs=new H(0,0,1),ys={type:`added`},bs={type:`removed`},xs={type:`childadded`,child:null},Ss={type:`childremoved`,child:null},Cs=class e extends ma{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cs++}),this.uuid=ya(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new os,r=new eo,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Co},normalMatrix:{value:new U}}),this.matrix=new Co,this.matrixWorld=new Co,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(gs,e)}rotateY(e){return this.rotateOnAxis(_s,e)}rotateZ(e){return this.rotateOnAxis(vs,e)}translateOnAxis(e,t){return ls.copy(e).applyQuaternion(this.quaternion),this.position.add(ls.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gs,e)}translateY(e){return this.translateOnAxis(_s,e)}translateZ(e){return this.translateOnAxis(vs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fs.copy(e):fs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(ps,fs,this.up):ds.lookAt(fs,ps,this.up),this.quaternion.setFromRotationMatrix(ds),r&&(ds.extractRotation(r.matrixWorld),us.setFromRotationMatrix(ds),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ys),xs.child=e,this.dispatchEvent(xs),xs.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bs),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ys),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,ms),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,hs,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Cs.DEFAULT_UP=new H(0,1,0),Cs.DEFAULT_MATRIX_AUTO_UPDATE=!0,Cs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ws=class extends Cs{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ts={type:`move`},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ts)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ws;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ec={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},tc={h:0,s:0,l:0},nc={h:0,s:0,l:0};function rc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,oo.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=oo.workingColorSpace){return this.r=e,this.g=t,this.b=n,oo.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=oo.workingColorSpace){if(e=ba(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=rc(i,r,e+1/3),this.g=rc(i,r,e),this.b=rc(i,r,e-1/3)}return oo.colorSpaceToWorking(this,r),this}setStyle(e,t=Ci){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ci){let n=ec[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ci){return oo.workingToColorSpace(ic.copy(this),e),Math.round(B(ic.r*255,0,255))*65536+Math.round(B(ic.g*255,0,255))*256+Math.round(B(ic.b*255,0,255))}getHexString(e=Ci){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=oo.workingColorSpace){oo.workingToColorSpace(ic.copy(this),t);let n=ic.r,r=ic.g,i=ic.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=oo.workingColorSpace){return oo.workingToColorSpace(ic.copy(this),t),e.r=ic.r,e.g=ic.g,e.b=ic.b,e}getStyle(e=Ci){oo.workingToColorSpace(ic.copy(this),e);let t=ic.r,n=ic.g,r=ic.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(tc),this.setHSL(tc.h+e,tc.s+t,tc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(tc),e.getHSL(nc);let n=xa(tc.h,nc.h,t),r=xa(tc.s,nc.s,t),i=xa(tc.l,nc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ic=new W;W.NAMES=ec;var ac=class extends Cs{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oc=new H,sc=new H,cc=new H,lc=new H,uc=new H,dc=new H,fc=new H,pc=new H,mc=new H,hc=new H,gc=new vo,_c=new vo,vc=new vo,yc=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),oc.subVectors(e,t),r.cross(oc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){oc.subVectors(r,t),sc.subVectors(n,t),cc.subVectors(e,t);let a=oc.dot(oc),o=oc.dot(sc),s=oc.dot(cc),c=sc.dot(sc),l=sc.dot(cc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,lc)!==null&&lc.x>=0&&lc.y>=0&&lc.x+lc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,lc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,lc.x),s.addScaledVector(a,lc.y),s.addScaledVector(o,lc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return gc.setScalar(0),_c.setScalar(0),vc.setScalar(0),gc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),vc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gc,i.x),a.addScaledVector(_c,i.y),a.addScaledVector(vc,i.z),a}static isFrontFacing(e,t,n,r){return oc.subVectors(n,t),sc.subVectors(e,t),oc.cross(sc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oc.subVectors(this.c,this.b),sc.subVectors(this.a,this.b),oc.cross(sc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;uc.subVectors(r,n),dc.subVectors(i,n),pc.subVectors(e,n);let s=uc.dot(pc),c=dc.dot(pc);if(s<=0&&c<=0)return t.copy(n);mc.subVectors(e,r);let l=uc.dot(mc),u=dc.dot(mc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(uc,a);hc.subVectors(e,i);let f=uc.dot(hc),p=dc.dot(hc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(dc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(uc,a).addScaledVector(dc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bc=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Sc):Sc.fromBufferAttribute(r,t),Sc.applyMatrix4(e.matrixWorld),this.expandByPoint(Sc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Cc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Cc.copy(e.boundingBox)),Cc.applyMatrix4(e.matrixWorld),this.union(Cc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sc),Sc.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rl),il.subVectors(this.max,rl),wc.subVectors(e.a,rl),Tc.subVectors(e.b,rl),Ec.subVectors(e.c,rl),el.subVectors(Tc,wc),tl.subVectors(Ec,Tc),nl.subVectors(wc,Ec);let t=[0,-el.z,el.y,0,-tl.z,tl.y,0,-nl.z,nl.y,el.z,0,-el.x,tl.z,0,-tl.x,nl.z,0,-nl.x,-el.y,el.x,0,-tl.y,tl.x,0,-nl.y,nl.x,0];return!sl(t,wc,Tc,Ec,il)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,wc,Tc,Ec,il))?!1:(al.crossVectors(el,tl),t=[al.x,al.y,al.z],sl(t,wc,Tc,Ec,il))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xc=[new H,new H,new H,new H,new H,new H,new H,new H],Sc=new H,Cc=new bc,wc=new H,Tc=new H,Ec=new H,el=new H,tl=new H,nl=new H,rl=new H,il=new H,al=new H,ol=new H;function sl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ol.fromArray(e,a);let o=i.x*Math.abs(ol.x)+i.y*Math.abs(ol.y)+i.z*Math.abs(ol.z),s=t.dot(ol),c=n.dot(ol),l=r.dot(ol);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var cl=new H,ll=new V,ul=0,dl=class extends ma{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ul++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ta,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e===void 0?void 0:Ca(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ll.fromBufferAttribute(this,t),ll.applyMatrix3(e),this.setXY(t,ll.x,ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXYZ(t,cl.x,cl.y,cl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix4(e),this.setXYZ(t,cl.x,cl.y,cl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyNormalMatrix(e),this.setXYZ(t,cl.x,cl.y,cl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.transformDirection(e),this.setXYZ(t,cl.x,cl.y,cl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?wa(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ta(e,this.array):Math.round(e*t)}},fl=class extends dl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},pl=class extends dl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends dl{constructor(e,t,n){super(new Float32Array(e),t,n)}},ml=new bc,hl=new H,gl=new H,_l=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ml.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);let t=hl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(hl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(gl)),this.expandByPoint(hl.copy(e.center).sub(gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vl=0,yl=new Co,bl=new Cs,xl=new H,Sl=new bc,Cl=new bc,wl=new H,Tl=class e extends ma{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vl++}),this.uuid=ya(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ia(e)?pl:fl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yl.makeRotationFromQuaternion(e),this.applyMatrix4(yl),this}rotateX(e){return yl.makeRotationX(e),this.applyMatrix4(yl),this}rotateY(e){return yl.makeRotationY(e),this.applyMatrix4(yl),this}rotateZ(e){return yl.makeRotationZ(e),this.applyMatrix4(yl),this}translate(e,t,n){return yl.makeTranslation(e,t,n),this.applyMatrix4(yl),this}scale(e,t,n){return yl.makeScale(e,t,n),this.applyMatrix4(yl),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xl).negate(),this.translate(xl.x,xl.y,xl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Sl.setFromBufferAttribute(n),this.morphTargetsRelative?(wl.addVectors(this.boundingBox.min,Sl.min),this.boundingBox.expandByPoint(wl),wl.addVectors(this.boundingBox.max,Sl.max),this.boundingBox.expandByPoint(wl)):(this.boundingBox.expandByPoint(Sl.min),this.boundingBox.expandByPoint(Sl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _l);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(Sl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Cl.setFromBufferAttribute(n),this.morphTargetsRelative?(wl.addVectors(Sl.min,Cl.min),Sl.expandByPoint(wl),wl.addVectors(Sl.max,Cl.max),Sl.expandByPoint(wl)):(Sl.expandByPoint(Cl.min),Sl.expandByPoint(Cl.max))}Sl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wl.fromBufferAttribute(a,t),o&&(xl.fromBufferAttribute(e,t),wl.add(xl)),r=Math.max(r,n.distanceToSquared(wl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new dl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new dl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wl.fromBufferAttribute(e,t),wl.normalize(),e.setXYZ(t,wl.x,wl.y,wl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new dl(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},El=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ta,this.updateRanges=[],this.version=0,this.uuid=ya()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=eu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=eu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function eu(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ya()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var tu=new H,nu=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Ca(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tu.fromBufferAttribute(this,t),tu.applyMatrix4(e),this.setXYZ(t,tu.x,tu.y,tu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tu.fromBufferAttribute(this,t),tu.applyNormalMatrix(e),this.setXYZ(t,tu.x,tu.y,tu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tu.fromBufferAttribute(this,t),tu.transformDirection(e),this.setXYZ(t,tu.x,tu.y,tu.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){la(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new dl(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){la(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?wa(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ta(e,this.data.array):Math.round(e*t)}},ru=new H,iu=new H,au=new U,ou=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ru.subVectors(n,t).cross(iu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ru),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||au.getNormalMatrix(e),r=this.coplanarPoint(ru).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},su=0,cu=class extends ma{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=ya(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ea,this.stencilZFail=ea,this.stencilZPass=ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ou().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},lu=class extends cu{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uu,du=new H,fu=new H,pu=new H,mu=new V,hu=new V,gu=new Co,_u=new H,vu=new H,yu=new H,bu=new V,xu=new V,Su=new V,Cu=class extends Cs{constructor(e=new lu){if(super(),this.isSprite=!0,this.type=`Sprite`,uu===void 0){uu=new Tl;let e=new El(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);uu.setIndex([0,1,2,0,2,3]),uu.setAttribute(`position`,new nu(e,3,0,!1)),uu.setAttribute(`uv`,new nu(e,2,3,!1))}this.geometry=uu,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),fu.setFromMatrixScale(this.matrixWorld),gu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pu.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fu.multiplyScalar(-pu.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;wu(_u.set(-.5,-.5,0),pu,a,fu,r,i),wu(vu.set(.5,-.5,0),pu,a,fu,r,i),wu(yu.set(.5,.5,0),pu,a,fu,r,i),bu.set(0,0),xu.set(1,0),Su.set(1,1);let o=e.ray.intersectTriangle(_u,vu,yu,!1,du);if(o===null&&(wu(vu.set(-.5,.5,0),pu,a,fu,r,i),xu.set(0,1),(o=e.ray.intersectTriangle(_u,yu,vu,!1,du))===null))return;let s=e.ray.origin.distanceTo(du);s<e.near||s>e.far||t.push({distance:s,point:du.clone(),uv:yc.getInterpolation(du,_u,vu,yu,bu,xu,Su,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function wu(e,t,n,r,i,a){mu.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?hu.copy(mu):(hu.x=a*mu.x-i*mu.y,hu.y=i*mu.x+a*mu.y),e.copy(t),e.x+=hu.x,e.y+=hu.y,e.applyMatrix4(gu)}var Tu=new H,Eu=new H,ed=new H,td=new H,nd=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tu.copy(this.origin).addScaledVector(this.direction,t),Tu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Eu.copy(e).add(t).multiplyScalar(.5),ed.copy(t).sub(e).normalize(),td.copy(this.origin).sub(Eu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ed),o=td.dot(this.direction),s=-td.dot(ed),c=td.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Eu).addScaledVector(ed,d),f}intersectSphere(e,t){if(e.radius<0)return null;Tu.subVectors(e.center,this.origin);let n=Tu.dot(this.direction),r=Tu.dot(Tu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Tu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,N=ee-ne*M,le=ce*se-N*oe,ue=ie*N-ae*ce,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rd=class extends cu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},id=new Co,ad=new nd,od=new _l,sd=new H,cd=new H,ld=new H,ud=new H,dd=new H,fd=new H,pd=new H,md=new H,K=class extends Cs{constructor(e=new Tl,t=new rd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fd.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(dd.fromBufferAttribute(s,e),a?fd.addScaledVector(dd,r):fd.addScaledVector(dd.sub(t),r))}t.add(fd)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),od.copy(n.boundingSphere),od.applyMatrix4(i),ad.copy(e.ray).recast(e.near),od.containsPoint(ad.origin)===!1&&(ad.intersectSphere(od,sd)===null||ad.origin.distanceToSquared(sd)>(e.far-e.near)**2)||(id.copy(i).invert(),ad.copy(e.ray).applyMatrix4(id),(n.boundingBox===null||ad.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ad)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=gd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=gd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=gd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=gd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hd(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;md.copy(s),md.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(md);return c<n.near||c>n.far?null:{distance:c,point:md.clone(),object:e}}function gd(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,cd),e.getVertexPosition(c,ld),e.getVertexPosition(l,ud);let u=hd(e,t,n,r,cd,ld,ud,pd);if(u){let e=new H;yc.getBarycoord(pd,cd,ld,ud,e),i&&(u.uv=yc.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=yc.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=yc.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};yc.getNormal(cd,ld,ud,t.normal),u.face=t,u.barycoord=e}return u}var _d=class extends _o{constructor(e=null,t=1,n=1,r,i,a,o,s,c=rn,l=rn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vd=new _l,yd=new V(.5,.5),bd=new H,xd=class{constructor(e=new ou,t=new ou,n=new ou,r=new ou,i=new ou,a=new ou){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ra,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vd)}intersectsSprite(e){return vd.center.set(0,0,0),vd.radius=.7071067811865476+yd.distanceTo(e.center),vd.applyMatrix4(e.matrixWorld),this.intersectsSphere(vd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bd.x=r.normal.x>0?e.max.x:e.min.x,bd.y=r.normal.y>0?e.max.y:e.min.y,bd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new Co,Cd=class e{constructor(){this.coordinateSystem=ra,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new xd),n[e].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},wd=class extends cu{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Td=new Co,Ed=new nd,ef=new _l,tf=new H,nf=class extends Cs{constructor(e=new Tl,t=new wd){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ef.copy(n.boundingSphere),ef.applyMatrix4(r),ef.radius+=i,e.ray.intersectsSphere(ef)===!1)return;Td.copy(r).invert(),Ed.copy(e.ray).applyMatrix4(Td);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);tf.fromBufferAttribute(l,n),rf(tf,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)tf.fromBufferAttribute(l,a),rf(tf,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function rf(e,t,n,r,i,a,o){let s=Ed.distanceSqToPoint(e);if(s<n){let n=new H;Ed.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var af=class extends _o{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},of=class extends _o{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sf=class extends _o{constructor(e,t,n=hn,r,i,a,o=rn,s=rn,c,l=En,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cf=class extends sf{constructor(e,t=hn,n=301,r,i,a=rn,o=rn,s,c=En){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lf=class extends _o{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},uf=class e extends Tl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},df=class e extends Tl{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ff=class e extends Tl{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pf=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new Co;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mf=class extends pf{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hf=class extends mf{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function gf(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _f=new H,vf=new H,yf=new gf,bf=new gf,xf=new gf,Sf=class extends pf{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(vf.subVectors(r[0],r[1]).add(r[0]),c=vf);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(_f.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=_f),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yf.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),bf.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),xf.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(yf.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),bf.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),xf.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(yf.calc(s),bf.calc(s),xf.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cf(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wf(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Tf(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Ef=class extends pf{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tf(e,r.x,i.x,a.x,o.x),Tf(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ep=class extends pf{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tf(e,r.x,i.x,a.x,o.x),Tf(e,r.y,i.y,a.y,o.y),Tf(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tp=class extends pf{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},np=class extends pf{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rp=class extends pf{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wf(e,r.x,i.x,a.x),wf(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ip=class extends pf{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wf(e,r.x,i.x,a.x),wf(e,r.y,i.y,a.y),wf(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ap=class extends pf{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Cf(o,s.x,c.x,l.x,u.x),Cf(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},op=Object.freeze({__proto__:null,ArcCurve:hf,CatmullRomCurve3:Sf,CubicBezierCurve:Ef,CubicBezierCurve3:ep,EllipseCurve:mf,LineCurve:tp,LineCurve3:np,QuadraticBezierCurve:rp,QuadraticBezierCurve3:ip,SplineCurve:ap}),sp=class extends pf{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new op[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new op[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},cp=class extends sp{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tp(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new rp(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ef(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ap([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new mf(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lp=class extends cp{constructor(e){super(e),this.uuid=ya(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new cp().fromJSON(n))}return this}};function up(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=dp(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=vp(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pp(a,o,n,s,c,l,0),o}function dp(e,t,n,r,i){let a;if(i===hm(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=fm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=fm(i/r|0,e[i],e[i+1],a);return a&&im(a,a.next)&&(pm(a),a=a.next),a}function fp(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(im(n,n.next)||rm(n.prev,n,n.next)===0)){if(pm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pp(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Cp(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hp(e,r,i,a):mp(e))t.push(c.i,e.i,l.i),pm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gp(fp(e),t),pp(e,t,n,r,i,a,2)):o===2&&_p(e,t,n,r,i,a):pp(fp(e),t,n,r,i,a,1);break}}}function mp(e){let t=e.prev,n=e,r=e.next;if(rm(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&tm(i,s,a,c,o,l,m.x,m.y)&&rm(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hp(e,t,n,r){let i=e.prev,a=e,o=e.next;if(rm(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Tp(p,m,t,n,r),v=Tp(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tm(s,u,c,d,l,f,y.x,y.y)&&rm(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tm(s,u,c,d,l,f,b.x,b.y)&&rm(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tm(s,u,c,d,l,f,y.x,y.y)&&rm(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tm(s,u,c,d,l,f,b.x,b.y)&&rm(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gp(e,t){let n=e;do{let r=n.prev,i=n.next.next;!im(r,i)&&am(r,n,n.next,i)&&lm(r,i)&&lm(i,r)&&(t.push(r.i,n.i,i.i),pm(n),pm(n.next),n=e=i),n=n.next}while(n!==e);return fp(n)}function _p(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&nm(o,e)){let s=dm(o,e);o=fp(o,o.next),s=fp(s,s.next),pp(o,t,n,r,i,a,0),pp(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vp(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=dp(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ep(o))}i.sort(yp);for(let e=0;e<i.length;e++)n=bp(i[e],n);return n}function yp(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function bp(e,t){let n=xp(e,t);if(!n)return t;let r=dm(n,e);return fp(r,r.next),fp(n,n.next)}function xp(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(im(e,n))return n;do{if(im(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&em(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Sp(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Sp(e,t){return rm(e.prev,e,t.prev)<0&&rm(t.next,e,e.next)<0}function Cp(e,t,n,r){let i=e;do i.z===0&&(i.z=Tp(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,wp(i)}function wp(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Tp(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ep(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function em(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function tm(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&em(e,t,n,r,i,a,o,s)}function nm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!cm(e,t)&&(lm(e,t)&&lm(t,e)&&um(e,t)&&(rm(e.prev,e,t.prev)||rm(e,t.prev,t))||im(e,t)&&rm(e.prev,e,e.next)>0&&rm(t.prev,t,t.next)>0)}function rm(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function im(e,t){return e.x===t.x&&e.y===t.y}function am(e,t,n,r){let i=sm(rm(e,t,n)),a=sm(rm(e,t,r)),o=sm(rm(n,r,e)),s=sm(rm(n,r,t));return!!(i!==a&&o!==s||i===0&&om(e,n,t)||a===0&&om(e,r,t)||o===0&&om(n,e,r)||s===0&&om(n,t,r))}function om(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function sm(e){return e>0?1:e<0?-1:0}function cm(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&am(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function lm(e,t){return rm(e.prev,e,e.next)<0?rm(e,t,e.next)>=0&&rm(e,e.prev,t)>=0:rm(e,t,e.prev)<0||rm(e,e.next,t)<0}function um(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function dm(e,t){let n=mm(e.i,e.x,e.y),r=mm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function fm(e,t,n,r){let i=mm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function pm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function mm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hm(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var gm=class{static triangulate(e,t,n=2){return up(e,t,n)}},_m=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];vm(e),ym(n,e);let a=e.length;t.forEach(vm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ym(n,t[e]);let o=gm.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function vm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ym(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var bm=class e extends Tl{constructor(e=new lp([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?xm:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!_m.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];_m.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=_m.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=_m.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){N(e),N(t),N(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){N(e),N(t),N(a),N(t),N(i),N(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function N(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Sm(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new op[i.type]().fromJSON(i)),new e(r,t.options)}},xm={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function Sm(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Cm=class e extends ff{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wm=class e extends Tl{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=B(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Tm=class e extends Tl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Em=class e extends Tl{constructor(e=new lp([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new G(r,3)),this.setAttribute(`normal`,new G(i,3)),this.setAttribute(`uv`,new G(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;_m.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];_m.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=_m.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return eh(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function eh(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var th=class e extends Tl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},nh=class e extends Tl{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},rh=class e extends Tl{constructor(e=new ip(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new op[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ih(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(oh(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(oh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ah(e){let t={};for(let n=0;n<e.length;n++){let r=ih(e[n]);for(let e in r)t[e]=r[e]}return t}function oh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sh(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ch(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oo.workingColorSpace}var lh={clone:ih,merge:ah},uh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fh=class extends cu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uh,this.fragmentShader=dh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ih(e.uniforms),this.uniformsGroups=sh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new vo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Co().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ph=class extends fh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},mh=class extends cu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hh=class extends cu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Si,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gh=class extends cu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _h(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bh=class extends yh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yi,endingEnd:yi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case bi:i=e,o=2*t-n;break;case xi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case bi:a=e,s=2*n-t;break;case xi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xh=class extends yh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sh=class extends yh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ch=class extends yh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Eh(n,t,g,y,r);i[p]=wh(x,o,_,b,m)}return i}};function wh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Th(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Eh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Th(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var eg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_h(t,this.TimeBufferType),this.values=_h(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_h(e.times,Array),values:_h(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vh(e.settings)&&(n.settings={inTangents:_h(e.settings.inTangents,Array),outTangents:_h(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ch(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hi:t=this.InterpolantFactoryMethodDiscrete;break;case gi:t=this.InterpolantFactoryMethodLinear;break;case _i:t=this.InterpolantFactoryMethodSmooth;break;case vi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hi;case this.InterpolantFactoryMethodLinear:return gi;case this.InterpolantFactoryMethodSmooth:return _i;case this.InterpolantFactoryMethodBezier:return vi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vh(this.settings)&&(tg(this.settings.inTangents,e),tg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vh(this.settings)&&(ng(this.settings.inTangents,e),ng(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&aa(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_i,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ng(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}eg.prototype.ValueTypeName=``,eg.prototype.TimeBufferType=Float32Array,eg.prototype.ValueBufferType=Float32Array,eg.prototype.DefaultInterpolation=gi;var rg=class extends eg{constructor(e,t,n){super(e,t,n)}};rg.prototype.ValueTypeName=`bool`,rg.prototype.ValueBufferType=Array,rg.prototype.DefaultInterpolation=hi,rg.prototype.InterpolantFactoryMethodLinear=void 0,rg.prototype.InterpolantFactoryMethodSmooth=void 0;var ig=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}};ig.prototype.ValueTypeName=`color`;var ag=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}};ag.prototype.ValueTypeName=`number`;var og=class extends yh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)eo.slerpFlat(i,0,a,c-o,a,c,s);return i}},sg=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new og(this.times,this.values,this.getValueSize(),e)}};sg.prototype.ValueTypeName=`quaternion`,sg.prototype.InterpolantFactoryMethodSmooth=void 0;var cg=class extends eg{constructor(e,t,n){super(e,t,n)}};cg.prototype.ValueTypeName=`string`,cg.prototype.ValueBufferType=Array,cg.prototype.DefaultInterpolation=hi,cg.prototype.InterpolantFactoryMethodLinear=void 0,cg.prototype.InterpolantFactoryMethodSmooth=void 0;var lg=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}};lg.prototype.ValueTypeName=`vector`;var ug=class extends Cs{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},dg=new Co,fg=new H,pg=new H,mg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new Co,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xd,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new vo(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fg.setFromMatrixPosition(e.matrixWorld),t.position.copy(fg),pg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){dg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hg=new H,gg=new eo,_g=new H,vg=class extends Cs{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Co,this.projectionMatrix=new Co,this.projectionMatrixInverse=new Co,this.coordinateSystem=ra,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hg,gg,_g),_g.x===1&&_g.y===1&&_g.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hg,gg,_g.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(hg,gg,_g),_g.x===1&&_g.y===1&&_g.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hg,gg,_g.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yg=new H,bg=new V,xg=new V,Sg=class extends vg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return va*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yg.x,yg.y).multiplyScalar(-e/yg.z),yg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yg.x,yg.y).multiplyScalar(-e/yg.z)}getViewSize(e,t){return this.getViewBounds(e,bg,xg),t.subVectors(xg,bg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cg=class extends mg{constructor(){super(new Sg(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=va*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wg=class extends ug{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Cs.DEFAULT_UP),this.updateMatrix(),this.target=new Cs,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Cg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Tg=class extends mg{constructor(){super(new Sg(90,1,.5,500)),this.isPointLightShadow=!0}},Eg=class extends ug{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Tg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},e_=class extends vg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},t_=-90,n_=1,r_=class extends Cs{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sg(t_,n_,e,t);r.layers=this.layers,this.add(r);let i=new Sg(t_,n_,e,t);i.layers=this.layers,this.add(i);let a=new Sg(t_,n_,e,t);a.layers=this.layers,this.add(a);let o=new Sg(t_,n_,e,t);o.layers=this.layers,this.add(o);let s=new Sg(t_,n_,e,t);s.layers=this.layers,this.add(s);let c=new Sg(t_,n_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},i_=class extends Sg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},a_=RegExp(`[\\[\\]\\.:\\/]`,`g`),o_=`[^\\[\\]\\.:\\/]`,s_=`((?:WC+[\\/:])*)`.replace(`WC`,o_),c_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,o_),l_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,o_),u_=RegExp(`^`+s_+`([^\\[\\]:\\/]+)?`+c_+l_+`$`),d_=[`material`,`materials`,`bones`,`map`],f_=class{constructor(e,t,n){let r=n||p_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},p_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(a_,``)}static parseTrackName(e){let t=u_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);d_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};p_.Composite=f_,p_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},p_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},p_.prototype.GetterByBindingType=[p_.prototype._getValue_direct,p_.prototype._getValue_array,p_.prototype._getValue_arrayElement,p_.prototype._getValue_toArray],p_.prototype.SetterByBindingTypeAndVersioning=[[p_.prototype._setValue_direct,p_.prototype._setValue_direct_setNeedsUpdate,p_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[p_.prototype._setValue_array,p_.prototype._setValue_array_setNeedsUpdate,p_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[p_.prototype._setValue_arrayElement,p_.prototype._setValue_arrayElement_setNeedsUpdate,p_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[p_.prototype._setValue_fromArray,p_.prototype._setValue_fromArray_setNeedsUpdate,p_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function m_(e,t,n,r){let i=h_(r);switch(n){case Cn:return e*t;case tr:case nr:return e*t/i.components*i.byteLength;case rr:case ir:return e*t*2/i.components*i.byteLength;case wn:return e*t*3/i.components*i.byteLength;case Tn:case ar:return e*t*4/i.components*i.byteLength;case or:case sr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cr:case lr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dr:case pr:return Math.max(e,16)*Math.max(t,8)/4;case ur:case fr:return Math.max(e,8)*Math.max(t,8)/2;case mr:case hr:case _r:case vr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gr:case yr:case br:case xr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Cr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case wr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Tr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Er:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ei:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ti:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ni:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ri:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ii:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ai:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case oi:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case si:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ci:case li:case ui:return Math.ceil(e/4)*Math.ceil(t/4)*16;case di:case fi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case pi:case mi:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function h_(e){switch(e){case un:case dn:return{byteLength:1,components:1};case pn:case fn:case _n:return{byteLength:2,components:1};case vn:case yn:return{byteLength:2,components:4};case hn:case mn:case gn:return{byteLength:4,components:1};case xn:case Sn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function g_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function __(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},v_={basic:{uniforms:ah([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:ah([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:ah([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:ah([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:ah([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new W(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:ah([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:ah([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:ah([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:ah([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:ah([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:ah([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:ah([J.common,J.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:ah([J.lights,J.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};v_.physical={uniforms:ah([v_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var y_={r:0,b:0,g:0},b_=new Co,x_=new U;x_.set(-1,0,0,0,1,0,0,0,1);function S_(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(y_,ch(e)),n.buffers.color.setClear(y_.r,y_.g,y_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new uf(1,1,1),new fh({name:`BackgroundCubeMaterial`,uniforms:ih(v_.backgroundCube.uniforms),vertexShader:v_.backgroundCube.vertexShader,fragmentShader:v_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(b_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(x_),l.material.toneMapped=oo.getTransfer(i.colorSpace)!==Ei,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new Tm(2,2),new fh({name:`BackgroundMaterial`,uniforms:ih(v_.background.uniforms),vertexShader:v_.background.vertexShader,fragmentShader:v_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=oo.getTransfer(i.colorSpace)!==Ei,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function C_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function w_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function T_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function E_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ou,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var e1=class extends bo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new af(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new uf(5,5,5),i=new fh({name:`CubemapFromEquirect`,uniforms:ih(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=sn),new r_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},t1=256,n1=3,r1=20,i1=256,a1=16,o1=3,s1=new H,c1=new W,l1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new r_(1,10,null),this._boxMesh=new K(new uf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=s1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(c1));let h=new r_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(t1,Sa(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?t1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=u1(e,!1,!1),n=Math.log2(e)-n1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=u1(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=g1()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=h1()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f1(),this._integrationMaterial=p1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/a1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-o1)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(i1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function u1(e,t,n){return new e1(e,{minFilter:ln,generateMipmaps:t,type:_n,colorSpace:wi,depthBuffer:n})}function d1(e,t,n){return new fh({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function f1(){return d1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function p1(){return d1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function m1(){return d1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function h1(){return d1(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function g1(){return d1(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new e1(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new l1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new l1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function v1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&da(`WebGLRenderer: `+e+` extension not supported.`),t}}}function y1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?pl:fl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function b1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function x1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function S1(e,t,n){let r=new WeakMap,i=new vo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new xo(h,p,m,u);g.type=gn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function C1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var w1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function T1(e,t,n,r,i,a){let o=new bo(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Tl;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new ph({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new e_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new bo(t,n,{type:_n,depthBuffer:!1,stencilBuffer:!1}),c=new bo(t,n,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sf(t,n),a===!0&&(l.format=er,l.type=bn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},oo.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=w1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var E1=new _o,e0=new sf(1,1),t0=new cf(1),n0=new xo,r0=new So,i0=new af,a0=[],o0=[],s0=new Float32Array(16),c0=new Float32Array(9),l0=new Float32Array(4);function u0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=a0[i];if(a===void 0&&(a=new Float32Array(i),a0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function d0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function f0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function p0(e,t){let n=o0[t];n===void 0&&(n=new Int32Array(t),o0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function m0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function h0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d0(n,t))return;e.uniform2fv(this.addr,t),f0(n,t)}}function g0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(d0(n,t))return;e.uniform3fv(this.addr,t),f0(n,t)}}function _0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d0(n,t))return;e.uniform4fv(this.addr,t),f0(n,t)}}function v0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),f0(n,t)}else{if(d0(n,r))return;l0.set(r),e.uniformMatrix2fv(this.addr,!1,l0),f0(n,r)}}function y0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),f0(n,t)}else{if(d0(n,r))return;c0.set(r),e.uniformMatrix3fv(this.addr,!1,c0),f0(n,r)}}function b0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),f0(n,t)}else{if(d0(n,r))return;s0.set(r),e.uniformMatrix4fv(this.addr,!1,s0),f0(n,r)}}function x0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function S0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d0(n,t))return;e.uniform2iv(this.addr,t),f0(n,t)}}function C0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d0(n,t))return;e.uniform3iv(this.addr,t),f0(n,t)}}function w0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d0(n,t))return;e.uniform4iv(this.addr,t),f0(n,t)}}function T0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function E0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d0(n,t))return;e.uniform2uiv(this.addr,t),f0(n,t)}}function ev(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d0(n,t))return;e.uniform3uiv(this.addr,t),f0(n,t)}}function tv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d0(n,t))return;e.uniform4uiv(this.addr,t),f0(n,t)}}function nv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function rv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?nv(e0):E1,n.setTexture2D(t||a,i)}function iv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||r0,i)}function av(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?nv(t0):i0,n.setTextureCube(t||a,i)}function ov(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||n0,i)}function sv(e){switch(e){case 5126:return m0;case 35664:return h0;case 35665:return g0;case 35666:return _0;case 35674:return v0;case 35675:return y0;case 35676:return b0;case 5124:case 35670:return x0;case 35667:case 35671:return S0;case 35668:case 35672:return C0;case 35669:case 35673:return w0;case 5125:return T0;case 36294:return E0;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return ov}}function cv(e,t){e.uniform1fv(this.addr,t)}function lv(e,t){let n=u0(t,this.size,2);e.uniform2fv(this.addr,n)}function uv(e,t){let n=u0(t,this.size,3);e.uniform3fv(this.addr,n)}function dv(e,t){let n=u0(t,this.size,4);e.uniform4fv(this.addr,n)}function fv(e,t){let n=u0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function pv(e,t){let n=u0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function mv(e,t){let n=u0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function hv(e,t){e.uniform1iv(this.addr,t)}function gv(e,t){e.uniform2iv(this.addr,t)}function _v(e,t){e.uniform3iv(this.addr,t)}function vv(e,t){e.uniform4iv(this.addr,t)}function yv(e,t){e.uniform1uiv(this.addr,t)}function bv(e,t){e.uniform2uiv(this.addr,t)}function xv(e,t){e.uniform3uiv(this.addr,t)}function Sv(e,t){e.uniform4uiv(this.addr,t)}function Cv(e,t,n){let r=this.cache,i=t.length,a=p0(n,i),o;d0(r,a)||(e.uniform1iv(this.addr,a),f0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?nv(e0):E1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function wv(e,t,n){let r=this.cache,i=t.length,a=p0(n,i);d0(r,a)||(e.uniform1iv(this.addr,a),f0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||r0,a[e])}function Tv(e,t,n){let r=this.cache,i=t.length,a=p0(n,i),o;d0(r,a)||(e.uniform1iv(this.addr,a),f0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?nv(t0):i0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ev(e,t,n){let r=this.cache,i=t.length,a=p0(n,i);d0(r,a)||(e.uniform1iv(this.addr,a),f0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||n0,a[e])}function ey(e){switch(e){case 5126:return cv;case 35664:return lv;case 35665:return uv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return hv;case 35667:case 35671:return gv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return yv;case 36294:return bv;case 36295:return xv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Ev}}var ty=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}},ny=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ey(t.type)}},ry=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},iy=/(\w+)(\])?(\[|\.)?/g;function ay(e,t){e.seq.push(t),e.map[t.id]=t}function oy(e,t,n){let r=e.name,i=r.length;for(iy.lastIndex=0;;){let a=iy.exec(r),o=iy.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ay(n,l===void 0?new ty(s,e,t):new ny(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ry(s),ay(n,e)),n=e}}}var sy=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);oy(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function cy(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ly=37297,uy=0;function dy(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var fy=new U;function py(e){oo._getMatrix(fy,oo.workingColorSpace,e);let t=`mat3( ${fy.elements.map(e=>e.toFixed(4))} )`;switch(oo.getTransfer(e)){case Ti:return[t,`LinearTransferOETF`];case Ei:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function my(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+dy(e.getShaderSource(t),r)}return i}var hy={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},gy=new H;function _y(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function vy(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yy(e){return e!==``}function by(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cy(e){return e.replace(Sy,wy)}function wy(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cy(n)}var Ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ey(e){return e.replace(Ty,e2)}function e2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function t2(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var n2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},r2={302:`ENVMAP_MODE_REFRACTION`},i2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function a2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return n2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:r2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:i2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yy).join(`
`),p=_y(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yy).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yy).join(`
`)).length>0&&(g+=`
`)):(h=[t2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yy).join(`
`),g=[t2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=hy[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=py(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(oo.getLuminanceCoefficients(gy),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${gy.x.toFixed(4)}, ${gy.y.toFixed(4)}, ${gy.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yy).join(`
`)),o=Cy(o),o=by(o,n),o=xy(o,n),s=Cy(s),s=by(s,n),s=xy(s,n),o=Ey(o),s=Ey(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=cy(i,i.VERTEX_SHADER,v),x=cy(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=my(i,b,`vertex`),n=my(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new sy(i,m),w=vy(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ly)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=uy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var o2=0,s2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new c2(e),t.set(e,n)),n}},c2=class{constructor(e){this.id=o2++,this.code=e,this.usedTimes=0}};function l2(e,t,n,r,i,a){let o=new ss,s=new s2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=v_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,P=he&&!!i.diffuseRoughnessMap,Te=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,et=ye&&!!i.sheenColorMap,F=ye&&!!i.sheenRoughnessMap,tt=!!i.specularMap,I=!!i.specularColorMap,L=!!i.specularIntensityMap,nt=be&&!!i.transmissionMap,rt=be&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:oo.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:N,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:P,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:et,sheenRoughnessMap:F,specularMap:tt,specularColorMap:I,specularIntensityMap:L,transmission:be,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(N||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&oo.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&oo.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=v_[t];n=lh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new a2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function u2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function d2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function p2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||d2),r.length>1&&r.sort(t||f2),i.length>1&&i.sort(t||f2)}}}function m2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new p2,e.set(t,[i])):n>=r.length?(i=new p2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function h2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function g2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var _2=0;function v2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function y2(e){let t=new h2,n=g2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new Co,o=new Co;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(v2);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=_2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function b2(e){let t=new y2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function x2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new b2(e),t.set(n,[a])):r>=i.length?(a=new b2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var S2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,w2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],T2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],E2=new Co,e4=new H,t4=new H;function n4(e,t,n){let r=new xd,i=new V,a=new V,o=new vo,s=new hh,c=new gh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new fh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:S2,fragmentShader:C2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Tl;m.setAttribute(`position`,new dl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new bo(i.x,i.y,{format:rr,type:_n,minFilter:sn,magFilter:sn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new sf(i.x,i.y,gn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=En,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=rn,d.map.depthTexture.magFilter=rn}else l.isPointLight?(d.map=new e1(i.x),d.map.depthTexture=new cf(i.x,hn)):(d.map=new bo(i.x,i.y),d.map.depthTexture=new sf(i.x,i.y,hn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=En,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=sn,d.map.depthTexture.magFilter=sn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=rn,d.map.depthTexture.magFilter=rn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),e4.setFromMatrixPosition(l.matrixWorld),e.position.copy(e4),t4.copy(e.position),t4.add(w2[t]),e.up.copy(T2[t]),e.lookAt(t4),e.updateMatrixWorld(),n.makeTranslation(-e4.x,-e4.y,-e4.z),E2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(E2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new bo(i.x,i.y,{format:rr,type:_n}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function r4(e,t){let n=new function(){let t=!1,n=new vo,r=null,i=new vo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pa[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new vo().fromArray(ne),ae=new vo().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(N(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?N(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:N,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function i4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):oa(`canvas`)}function v(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ti:oo.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[en]:e.REPEAT,[tn]:e.CLAMP_TO_EDGE,[nn]:e.MIRRORED_REPEAT},oe={[rn]:e.NEAREST,[an]:e.NEAREST_MIPMAP_NEAREST,[on]:e.NEAREST_MIPMAP_LINEAR,[sn]:e.LINEAR,[cn]:e.LINEAR_MIPMAP_NEAREST,[ln]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function N(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=N(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=oo.getPrimaries(oo.workingColorSpace),r=o.colorSpace===``?null:oo.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=be(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===er,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=m_(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=m_(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=xe(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=N(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=oo.getPrimaries(oo.workingColorSpace),r=o.colorSpace===``?null:oo.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===er,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(oo.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function a4(e,t){return{convert:function(n,r=``){let i,a=oo.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var o4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,c4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fh({vertexShader:o4,fragmentShader:s4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new Tm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},l4=class extends ma{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new c4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new Sg;T.viewport=new vo;let E=new Sg;E.viewport=new vo;let D=[T,E],O=new i_,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Es,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Es,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Es,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?er:En,a=_.stencil?bn:hn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new bo(d.textureWidth,d.textureHeight,{format:Tn,type:un,depthTexture:new sf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new bo(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=va*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new g_;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Sg,o.layers.enable(n),o.viewport=new vo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new lf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},u4=new Co,d4=new U;d4.set(-1,0,0,0,1,0,0,0,1);function f4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(u4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(d4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ch(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function p4(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var m4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),h4=null;function g4(){return h4===null&&(h4=new _d(m4,16,16,rr,_n),h4.name=`DFG_LUT`,h4.minFilter=sn,h4.magFilter=sn,h4.wrapS=tn,h4.wrapT=tn,h4.generateMipmaps=!1,h4.needsUpdate=!0),h4}var _4=class{constructor(e={}){let{canvas:t=sa(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=un}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ar,ir,nr]),g=new Set([un,hn,pn,bn,vn,yn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Ci;let j=0,ee=0,M=null,te=-1,ne=null,re=new vo,ie=new vo,ae=null,oe=new W(0),se=0,ce=t.width,N=t.height,le=1,ue=null,de=null,fe=new vo(0,0,ce,N),pe=new vo(0,0,ce,N),me=!1,he=new xd,ge=new Cd,_e=!1,ve=!1,ye=new Co,be=new H,xe=new vo,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,et,F,tt,I,L,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,St,!1),t.addEventListener(`webglcontextcreationerror`,Ct,!1),P===null){let t=`webgl2`;if((P=Te(t,e))===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),z(`WebGLRenderer: `+e.message),e}function yt(){Ee=new v1(P),Ee.init(),gt=new a4(P,Ee),et=new T_(P,Ee,e,gt),F=new r4(P,Ee),et.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),tt=new x1(P),I=new u2,L=new i4(P,Ee,F,I,et,gt,tt),nt=new _1(T),rt=new __(P),_t=new C_(P,rt),it=new y1(P,rt,tt,_t),at=new C1(P,it,rt,_t,tt),pt=new S1(P,et,L),ut=new E_(I),ot=new l2(T,nt,Ee,et,_t,ut),st=new f4(T,I),ct=new m2,lt=new x2(Ee),ft=new S_(T,nt,F,at,p,s),dt=new n4(T,at,et),vt=new p4(P,tt,et,F),mt=new w_(P,Ee,tt),ht=new b1(P,Ee,tt),tt.programs=ot.programs,T.capabilities=et,T.extensions=Ee,T.properties=I,T.renderLists=ct,T.shadowMap=dt,T.state=F,T.info=tt}m!==1009&&(w=new T1(m,t.width,t.height,o,r,i));let bt=new l4(T,P);this.xr=bt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(ce,N,!1))},this.getSize=function(e){return e.set(ce,N)},this.setSize=function(e,n,r=!0){bt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,N=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*le,N*le).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,N=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(re.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(ie.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),ft.dispose(),ct.dispose(),lt.dispose(),L.dispose(),I.dispose(),nt.dispose(),at.dispose(),it.dispose(),_t.dispose(),vt.dispose(),ot.dispose(),bt.dispose(),bt.removeEventListener(`sessionstart`,en),bt.removeEventListener(`sessionend`,tn),nn.stop()};function xt(e){e.preventDefault(),la(`WebGLRenderer: Context Lost.`),E=!0}function St(){la(`WebGLRenderer: Context Restored.`),E=!1;let e=tt.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;yt(),tt.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function Ct(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wt(e){let t=e.target;t.removeEventListener(`dispose`,wt),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial&&ot.releaseShaderCache(e))})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Sn(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=rt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,fn(e,t,r),e.side=0,e.needsUpdate=!0,fn(e,t,r),e.side=2):fn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=ut.init(this.clippingPlanes,ve))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Et=null;function en(){nn.stop()}function tn(){nn.start()}let nn=new g_;nn.setAnimationLoop(function(e){Et&&Et(e)}),typeof self<`u`&&nn.setContext(self),this.setAnimationLoop=function(e){Et=e,bt.setAnimationLoop(e),e===null?nn.stop():nn.start()},bt.addEventListener(`sessionstart`,en),bt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=bt.enabled===!0&&bt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(t),t=bt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,ra,t.reversedDepth),ve=this.localClippingEnabled,_e=ut.init(this.clippingPlanes,ve),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rn(e,t,-1/0,T.sortObjects)}rn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Ce=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),_e===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)on(n,r,e,i[t]);Ce&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];an(b,e,n,n.viewport)}}else r.length>0&&on(n,r,e,t),Ce&&ft.render(e),an(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function rn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rn(i[e],t,n,r)}function an(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&F.viewport(re.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function on(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new bo(1,1,{generateMipmaps:!0,type:e?_n:un,minFilter:ln,samples:Math.max(4,et.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oo.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&ut.setGlobalState(T.clippingPlanes,r),sn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function dn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function fn(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=dn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function mn(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=fn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function gn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=sy.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:oo.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===dn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?mn(r,t,i,s,h):fn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),et.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=g4()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Cn(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,le,N,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}sy.upload(P,gn(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(sy.upload(P,gn(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}function Cn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,F.viewport(re),F.scissor(ie),F.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(fe).multiplyScalar(le).floor(),ie.copy(pe).multiplyScalar(le).floor(),ae=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(re),F.scissor(ie),F.setScissorTest(ae),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1};function wn(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=et.textureFormatReadable(e.format),t.__typeReadable=et.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{let e=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=wn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,gt.convert(l),gt.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await fa(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=oo._getDrawingBufferColorSpace(e),t.unpackColorSpace=oo._getUnpackColorSpace()}},v4={z:-6.4,width:1.9,height:5.4,deep:.7},y4={uCandle:{value:new H(0,1.2,2.5)},uCandleGlow:{value:0},uDoorGlow:{value:1},uTime:{value:0},uFilm:{value:0},uWicks:{value:Array.from({length:5},()=>new H)}};function b4(e,t,n){let r=Float32Array.from({length:t*t},n),i=new Float32Array(e*e),a=t/e;for(let n=0;n<e;n++){let o=n*a,s=Math.floor(o),c=o-s,l=c*c*(3-2*c),u=s%t*t,d=(s+1)%t*t;for(let o=0;o<e;o++){let s=o*a,c=Math.floor(s),f=s-c,p=f*f*(3-2*f),m=c%t,h=(c+1)%t,g=r[u+m]+(r[u+h]-r[u+m])*p,_=r[d+m]+(r[d+h]-r[d+m])*p;i[n*e+o]=g+(_-g)*l}}return i}function x4(e,t,n,r){let i=new Float32Array(e*e),a=.5,o=0;for(let s=0;s<n;s++,a/=2){let n=b4(e,t<<s,r);for(let e=0;e<i.length;e++)i[e]+=n[e]*a;o+=a}for(let e=0;e<i.length;e++)i[e]/=o;return i}function S4(e,t,n,r){let i=Float32Array.from({length:t*t},r),a=Float32Array.from({length:t*t},r),o=new Float32Array(e*e);for(let r=0;r<e;r++)for(let s=0;s<e;s++){let c=n[r*e+s],l=s/e*t+(c-.5)*1.1,u=r/e*t+(n[r*e+(s+e/2)%e]-.5)*1.1,d=Math.floor(l),f=Math.floor(u),p=9,m=9;for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let r=(f+e+t)%t*t+(d+n+t)%t,o=Math.hypot(d+n+i[r]-l,f+e+a[r]-u);o<p?(m=p,p=o):o<m&&(m=o)}o[r*e+s]=Math.min(1,(m-p)*3)}return o}var C4={value:function(e){let t=E(11),n=x4(e,4,6,t),r=x4(e,6,5,t),i=x4(e,48,3,t),a=S4(e,7,r,t),o=new Uint8Array(e*e*4),s=e=>Math.max(0,Math.min(255,(e-.5)*420+128));for(let t=0;t<e*e;t++)o[t*4]=s(n[t]),o[t*4+1]=a[t]*255,o[t*4+2]=s(i[t]),o[t*4+3]=s(r[t]);let c=new _d(o,e,e);return c.wrapS=c.wrapT=en,c.magFilter=sn,c.minFilter=ln,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}(512)},w4=`
${typeof location<`u`&&new URLSearchParams(location.search).has(`story`)?`#define STORY`:``}
uniform vec3 uCandle;
uniform float uCandleGlow, uDoorGlow, uTime;
#ifdef STORY
uniform float uFilm;
uniform vec3 uWicks[5];
#endif
float hang(vec3 eye, vec3 ray, float far, vec3 lamp, float core) {
  vec3 q = lamp - eye;
  float b = dot(q, ray), h = sqrt(max(dot(q, q) - b * b, 0.0) + core);
  return (atan((far - b) / h) + atan(b / h)) / h;
}
vec3 air(vec3 c, vec3 at) {
  vec3 way = at - cameraPosition;
  float far = length(way);
  vec3 ray = way / far;
  float depth = max(0.0, -at.z + 3.0) * 0.052 + max(0.0, abs(at.x) - 4.0) * 0.07 + max(0.0, at.y - 2.0) * 0.02;
  c = mix(vec3(0.0070, 0.0092, 0.0145) * (0.35 + 0.65 * uDoorGlow), c, exp(-depth));
  float d = hang(cameraPosition, ray, far, vec3(0.0, 1.3, ${(v4.z+.5).toFixed(2)}), 0.5) + hang(cameraPosition, ray, far, vec3(0.0, 3.4, ${(v4.z+.5).toFixed(2)}), 0.6);
  c += vec3(0.32, 0.45, 0.72) * d * 0.030 * uDoorGlow;
  float warm = hang(cameraPosition, ray, far, uCandle, 0.012);
  c += vec3(1.0, 0.50, 0.19) * (warm * 0.0125 + min(warm * warm * 0.0010, 0.5)) * uCandleGlow;
  return c;
}
`,T4=`outgoingLight += vec3(0.30, 0.44, 0.72) * (mix(0.09, 0.26, smoothstep(5.0, 10.0, length(vViewPosition))) * uDoorGlow) * pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.6);`;function E4(e,t){return e.dithering=!0,e.onBeforeCompile=e=>{Object.assign(e.uniforms,y4,{uNoise:C4},t.uniforms),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;
varying vec3 vOwn;
varying vec2 vWrap;
${t.vertexHead??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
vAt = (modelMatrix * vec4(transformed, 1.0)).xyz;
vOwn = position;
vWrap = uv;
${t.vertex??``}`),t.form&&(e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
vec3 formed = position;
${t.form}`).replace(`#include <begin_vertex>`,`vec3 transformed = formed;`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;
varying vec3 vOwn;
varying vec2 vWrap;
uniform sampler2D uNoise;
${w4}
${t.head??``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
${t.color??``}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
${t.rough??``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${t.normal??``}`).replace(`#include <opaque_fragment>`,`${t.light??``}
${t.clear?``:`outgoingLight = air(outgoingLight, vAt);`}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>t.name,e}function e3(e,t,n,r){return new fh({name:e,uniforms:{...y4,uNoise:C4,...t},transparent:!0,depthWrite:!1,blending:2,vertexShader:n,fragmentShader:`uniform sampler2D uNoise;
uniform float uTime;
${r.replace(/}\s*$/,`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`)}`})}function*t3(e){for(let t=0;t<e;)t+=yield}function*Y(e,t){for(let n=0;n<e;)t(n/e),n+=yield;t(1)}function*n3(...e){for(let t=e.filter(e=>!e.next(0).done);t.length;){let e=yield;t=t.filter(t=>!t.next(e).done)}}function*r3(e,t){if(!e.next(0).done)for(;;){let n=yield;if(e.next(n*t()).done)return}}var i3=class{acts=[];start(e){e.next(0).done||this.acts.push(e)}frame(e){let t=this.acts;this.acts=[];let n=t.filter(t=>!t.next(e).done);this.acts=[...n,...this.acts]}clear(){this.acts=[]}get busy(){return this.acts.length>2}},X=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Z=(e,t,n)=>e+(t-e)*n,Q=(e,t=0,n=1)=>{let r=X((e-t)/(n-t));return r*r*(3-2*r)},a3=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),o3=Ea.degToRad,s3=e=>X((1.25-e)/.75),c3=(e,t)=>Math.atan(Math.tan(o3(e)/2)*t),l3=[{x:-6.1,z:-4.4},{x:6.1,z:-4.4}],u3={high:1.1,away:4,aim:1};function d3(e,t){let n=Z(44,72,s3(e));return{place:new H(.25,.95,t+Math.max(3.6,4.05/(.94*Math.tan(c3(n,e))))),goal:new H(.1,Z(1.25,5.2,s3(e)),v4.z),fov:n}}function f3(e,t,n,r){let i=s3(e),a=X(Ea.radToDeg(2*Math.atan(.68/e)),44,62),o=c3(a,e),s={x:(t.x+n.x)/2,z:(t.z+n.z)/2},c={x:0,z:0},l=1/0;for(let e=Z(u3.away,5.4,i);e<Z(u3.away,5.4,i)+.9;e+=.4)for(let a=-48;a<=48;a++){let u=a/48*Math.PI*.75,d=t.x+Math.sin(u)*e,f=t.z+Math.cos(u)*e,p=e=>{let t=Math.atan2(e.x-d,f-e.z)-Math.atan2(s.x-d,f-s.z);return Math.atan2(Math.sin(t),Math.cos(t))},m=e=>Math.hypot(e.x-d,e.z-f),h=p(t),g=Math.abs(p(n)-h),_=(e-Z(u3.away,5.4,i))*1.5,v=(t,n)=>{let r=m(t);if(r>e+.1)return 0;let i=Math.abs(p(t)-h)-Math.atan(n/Math.max(.05,r))-Math.atan(.27/e);return Math.max(0,.03-i)};for(let e of r){let t=m(e),r=v(e,.27);r>0&&!(e.lies&&t<1.7)&&(_+=40+r*40),(!e.lies||t<.6)&&(_+=30*Math.max(0,1.05-t)),t<m(n)&&(_+=1.2*Math.max(0,.12-Math.abs(p(e)-p(n)))*8)}let y=v(n,n.wide??.42);y>0&&(_+=40+y*40),_+=3.2*Math.max(0,Math.atan(.95/e)-g)*e;let b=Math.abs(p({x:0,z:v4.z})),x=o*.8;_+=b>x?(b-x)*Z(26,9,i)+.5:b/o*.35,_+=Math.max(0,Math.abs(u)-1)*1.2;for(let e of l3)Math.hypot(e.x-d,e.z-f)<1.5&&(_+=50);(Math.abs(d)>8.6||f<v4.z+1.2)&&(_+=50),_<l&&(l=_,c={x:d,z:f})}return{place:new H(c.x,u3.high,c.z),goal:new H(s.x,u3.aim,s.z),fov:a,hidden:l>=40}}function p3(e,t,n,r=!1){let i=s3(e),a=Z(40,46,i),o=Math.abs(t.x-n.x)/2+1.1,s=Math.max(t.z,n.z),c=Z(n.x,t.x,.42),l=s+Math.max(Z(6.1,6.4,i),o/Math.tan(c3(a,e)))*.9,u=r?(n.x+t.x>0?-1:1)*2.1*X(1.6-Math.abs(t.x-n.x)*.6):0;return{place:new H(c*.8+u,Z(2.2,2.3,i)+(r?.5:0),l),goal:new H(c,Z(1.45,1.6,i)-(r?.1:0),n.z+(t.z-n.z)*.35),fov:a}}function m3(e,t,n,r){let i=s3(e),a=Z(55,58,i),o=c3(a,e),s=n.x,c=n.z-v4.z,l=Math.hypot(s,c)||1,u={x:n.x,z:n.z+5},d=1/0;for(let e=4.2;e<6.4;e+=.3)for(let a=-.3;a<=.31;a+=.05){let f=Math.cos(a),p=Math.sin(a),m=(s*f-c*p)/l,h=(s*p+c*f)/l,g=n.x+m*e,_=n.z+h*e,v=e=>{let t=Math.atan2(e.x-g,_-e.z)-Math.atan2(n.x-g,_-n.z);return Math.abs(Math.atan2(Math.sin(t),Math.cos(t)))},y=Math.abs(n.x+(n.x-g)*c/Math.max(.1,_-n.z)),b=Math.abs(e-Z(4.5,4.2,i))*.5+Math.abs(a)*2+Math.max(0,y-.45)*40,x=Math.hypot(t.x-g,t.z-_);b+=x<1.5?6*(1.5-x)+(x<1?15:0):0,b+=Math.max(0,v(t)-o*.8)*5,v(t)<.16&&(b+=(.16-v(t))*12);for(let e of r){let t=Math.hypot(e.x-g,e.z-_);t<1.3&&(b+=3*(1.3-t)+(t<.8?15:0))}for(let e of l3)Math.hypot(e.x-g,e.z-_)<1.5&&(b+=50);b<d&&(d=b,u={x:g,z:_})}return{place:new H(u.x,.95,u.z),goal:new H(n.x,Z(2.05,1.85,i),n.z),fov:a}}function h3(e,t,n,r,i){let a=s3(e),o=Z(46,60,a),s=t.x,c=t.z-v4.z,l=Math.hypot(s,c)||1,u=Z(2.3,2.7,a),d=i??{place:new H,goal:new H,fov:o};if(!i){let e=1/0;for(let r=-1.1;r<=1.11;r+=.1){let i=Math.cos(r),a=Math.sin(r),o=s+(s*i-c*a)/l*u,f=t.z+(s*a+c*i)/l*u,p=Math.abs(Math.abs(r)-.25)*2+(Math.abs(o)>Math.abs(s)?.3:0);for(let e of n)p+=(e.lies?4:9)*Math.max(0,(e.wide??0)+1.1-Math.hypot(e.x-o,e.z-f))+5*Math.max(0,.55-Math.hypot(e.x-(o+s)/2,e.z-(f+t.z)/2));for(let e=0;e<1.01;e+=.125){v3(d.place,o,f,e);for(let e of n)e.lies||(p+=60*Math.max(0,.5-Math.hypot(e.x-d.place.x,e.z-d.place.z)))}for(let e of l3)Math.hypot(e.x-o,e.z-f)<1.4&&(p+=50);p<e&&(e=p,g3.set(o,0,f))}}v3(d.place,g3.x,g3.z,r);let{x:f,z:p}=d.place,m=_3(t,r),h=Math.atan2(m.x-f,p-m.z),g=Math.atan2(-f,p-v4.z),_=c3(o,e)*.55,v=h+X(g-h,-_,_),y=Math.hypot(f,p-v4.z);return d.goal.set(f+Math.sin(v)*y,Z(.85,Z(.95,1.2,a),r),p-Math.cos(v)*y),d}var g3=new H;function _3(e,t){let n=t*(.35+.65*t);return{x:Z(e.x,0,Q(n,0,.85)),z:Z(e.z,v4.z+.42,n)}}var v3=(e,t,n,r)=>{e.set(Z(t,Z(t,.5*Math.sign(t||1),.8),r),Z(.72,.62,r),Z(n,Math.min(n,v4.z+3.1),r))};function y3(e){let t=s3(e);return{place:new H(.35,Z(.95,1.25,t),v4.z+Z(5.4,6.4,t)),goal:new H(0,Z(1.35,1.6,t),v4.z),fov:Z(44,58,t)}}function b3(e,t,n=1.35){let r=Math.tan(o3(17)),i=8.6,a=Math.atan(n/i)-Math.atan(-.54*r);return{place:new H(e,n,t+i),goal:new H(e,n-Math.tan(a)*i,t),fov:34}}function x3(e,t,n){let r=s3(e);return{place:new H(t+.35,Z(.75,.95,r),n+Z(1.05,1.35,r)),goal:new H(t-.06,Z(.12,.05,r),n),fov:Z(36,44,r)}}function S3(e,t,n){let r=s3(e),i=Z(Z(4.1,7,r),Z(3.4,6.2,r),n);return{place:new H(Z(-.9,-.5,n),Z(1.6,3,r),t+i),goal:new H(0,Z(.62,.3,r),t-.3),fov:Z(44,50,r)}}function C3(e,t){let n=s3(e);return{place:new H(-.25,Z(3.5,5.6,n),t+Z(3.6,5,n)),goal:new H(0,0,t+Z(.62,.7,n)),fov:Z(44,50,n)}}var w3=class{camera=new Sg(36,1,.12,60);aim=new H;near=4;home={place:new H,goal:new H,fov:44};from=this.home;to=this.home;way=1;seconds=1;shake=0;time=0;get aspect(){return this.camera.aspect}get away(){return this.to!==this.home||this.way<1}get moving(){return this.way<1}fit(e,t=this.camera.aspect){this.near=e-4;let{camera:n,home:r,near:i}=this,a=s3(t);n.aspect=t,n.fov=r.fov=Z(44,38,a);let o=o3(Z(38,54,a)),s=Z(-.8,-.6,a),c=Z(.96,.975,a);n.updateProjectionMatrix();let l=new H,u=(e,t,r)=>l.set(e,t,r).project(n);for(let e=8;e<60;e+=.1){let t=-14,a=14;for(let c=0;c<24;c++){let c=(t+a)/2;r.goal.set(0,0,c),r.place.set(0,Math.sin(o)*e,c+Math.cos(o)*e),n.position.copy(r.place),n.lookAt(r.goal),n.updateMatrixWorld(),u(0,0,i+.05).y>s?a=c:t=c}if(u(4.1,0,i+.1).x<=c&&u(4.1,0,-4.1).x<=c&&u(0,3.3,-4).y<=.99&&u(0,2.9,v4.z).y<=.97)break}}go(e,t){t<=0&&(this.at.place.copy(e.place),this.at.goal.copy(e.goal),this.at.fov=e.fov),this.from={place:this.at.place.clone(),goal:this.at.goal.clone(),fov:this.at.fov},this.to=e,this.way=t>0?0:1,this.seconds=t}goHome(e){this.go(this.home,e)}bump(e){this.shake=Math.max(this.shake,e)}at={place:new H,goal:new H,fov:44};frame(e){let{at:t,from:n,to:r,camera:i}=this;this.time+=e,this.shake*=Math.exp(-6*e),this.way<1&&(this.way=Math.min(1,this.way+e/this.seconds));let a=Q(this.way),o=Math.min(1,i.position.y/8);t.place.lerpVectors(n.place,r.place,a),t.goal.lerpVectors(n.goal,r.goal,a),t.fov=Z(n.fov,r.fov,a),Math.abs(i.fov-t.fov)>1e-4&&(i.fov=t.fov,i.updateProjectionMatrix());let s=this.shake*.06*Z(.35,1,o),c=this.time,l=Z(.35,1,o);this.aim.set(t.goal.x+Math.sin(c*.23)*.03*l+Math.sin(c*61)*s,t.goal.y+Math.sin(c*.31)*.02*l+Math.sin(c*73+1)*s,t.goal.z),i.position.set(t.place.x+Math.sin(c*.19+2)*.06*l,t.place.y+Math.sin(c*.27)*.04*l,t.place.z),i.lookAt(this.aim),i.updateMatrixWorld()}},T3=new URLSearchParams(location.search),E3={hall:(T3.has(`story`)?[`1`,`2`]:[`1`,`2`,`3`]).includes(T3.get(`hall`)??``)?Number(T3.get(`hall`))-1:null,step:T3.has(`story`)&&Number(T3.get(`step`))>=1?Math.floor(Number(T3.get(`step`)))-1:null,together:T3.has(`together`),story:T3.has(`story`),lag:Number(T3.get(`lag`)??0)||0,seed:T3.has(`seed`)?Number(T3.get(`seed`)):null,demo:T3.has(`demo`),hasty:T3.get(`demo`)===`hasty`,speed:Math.max(1,Number(T3.get(`speed`)??1)||1),test:T3.has(`test`)||T3.has(`capture`),capture:T3.has(`capture`),plain:T3.has(`plain`),blind:T3.has(`blind`)},e6={rows:8},t6=e=>e%8-3.5,n6=e=>e6.rows-4.5-Math.floor(e/8),r6=1.05,i6=.25,a6=`
uniform sampler2D uMirror, uShade;
uniform mat4 uMirrorView;
uniform vec4 uStainA, uStainB; // x, z, how strong, a number of its own
uniform float uMirrorOn, uReach, uRows, uRun;
uniform vec3 uLurch;
uniform vec2 uGap; // how far the two slabs have left the middle
float fRough; vec3 fFill; vec3 fNormal; float fDark, fStain;
// a small picture made big without its squares: four soft samples instead of one hard one
vec3 look(vec2 uv, float lod) {
  vec2 size = max(vec2(4.0), vec2(textureSize(uMirror, 0)) * exp2(-lod)), at = uv * size - 0.5, f = fract(at), i = at - f;
  vec2 f2 = f * f, f3 = f2 * f, a = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, b = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0, d = f3 / 6.0, c = 1.0 - a - b - d;
  vec2 g0 = a + b, g1 = c + d, h0 = (i - 0.5 + b / g0) / size, h1 = (i + 1.5 + d / g1) / size;
  return g0.y * (g0.x * textureLod(uMirror, vec2(h0.x, h0.y), lod).rgb + g1.x * textureLod(uMirror, vec2(h1.x, h0.y), lod).rgb)
    + g1.y * (g0.x * textureLod(uMirror, vec2(h0.x, h1.y), lod).rgb + g1.x * textureLod(uMirror, vec2(h1.x, h1.y), lod).rgb);
}
float dice(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// the stain: she is somewhere in it. The dust on the stone trembles
float stain(vec4 s, vec2 p, float n) {
  if (s.z < 0.004) return 0.0;
  vec2 d = p - s.xy - uLurch.xy;
  float pull = length(uLurch.xy);
  if (pull > 0.001) { vec2 to = uLurch.xy / pull; float a = dot(d, to); d -= to * max(0.0, a) * min(0.5, pull * 0.45); } // drawn out towards the step
  vec2 q = abs(d) - vec2(1.12);
  float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.34 + (n - 0.5) * 0.5;
  float body = 1.0 - smoothstep(-0.14, 0.12, edge), t = uTime + s.w;
  // slow rings run from the middle to the edge, like in a glass on a table when something heavy walks near by
  float r = length(d + (n - 0.5) * 0.25), ring = pow(0.5 + 0.5 * sin(r * 11.0 - t * 3.4), 5.0) * smoothstep(2.3, 0.4, r) * (0.55 + 0.45 * sin(t * 0.9));
  float rim = smoothstep(-0.30, -0.04, edge) * (1.0 - smoothstep(-0.02, 0.13, edge));
  return s.z * body * (0.40 + 1.15 * ring + 0.55 * rim) * (0.6 + 0.8 * n) * (1.0 + 1.5 * uLurch.z);
}
`,o6=`
{
  vec2 p = vAt.xz - vec2(0.0, uRun);
  float near = uRows - 4.0; // where the board begins
  bool board = abs(p.x) < 4.0 && p.y > -4.0 && p.y < near;
  float size = board ? 1.0 : 2.0;
  vec2 lay = board ? p : p - vec2(0.0, p.y > -4.0 ? near : -4.0); // the big slabs around it are laid from its edges
  vec2 cell = floor(lay / size), f = lay - cell * size;
  vec2 away = min(f, size - f);
  float e = min(away.x, away.y), lot = dice(cell + size * 17.0);
  vec4 n1 = texture2D(uNoise, p * 0.093 + 0.2), n2 = texture2D(uNoise, p * 0.31 + lot * 5.0), n3 = texture2D(uNoise, p * 0.9 + lot * 3.0);
  // the cut between two slabs is a little uneven, but its edge is clean from any distance
  float cut = 0.017 + (n2.a - 0.5) * 0.007, soft = max(0.006, fwidth(e) * 0.8), gap = smoothstep(cut - soft, cut + soft, e);
  float dark = board ? mod(cell.x + cell.y + 8.0 - uRows, 2.0) : 1.0; // the corner on the left next to the player is dark, as on every chessboard
  vec3 pale = vec3(0.33, 0.275, 0.20) * (0.75 + 0.5 * lot), deep = vec3(0.052, 0.048, 0.050) * (0.7 + 0.6 * lot);
  vec3 stone = mix(pale, deep, dark);
  stone *= mix(0.45, 1.15, smoothstep(0.1, 0.85, n1.r)) * mix(0.62, 1.1, smoothstep(0.1, 0.85, n2.r));
  float soot = smoothstep(0.42, 0.95, n2.a * 0.75 + n3.b * 0.25);
  stone = mix(stone, deep, soot * 0.7 * (1.0 - dark));
  float split = 1.0 - smoothstep(0.02, 0.075, n2.g + (lot < 0.55 ? 0.4 : 0.0) + (1.0 - n1.a) * 0.25);
  stone *= 1.0 - split * 0.65;
  if (!board) stone *= 0.3;
  fRough = mix(mix(0.42, 0.27, dark), 0.66, smoothstep(0.25, 0.95, n2.r * 0.55 + n3.a * 0.45)) + (n3.b - 0.5) * 0.04;
  fRough = mix(0.95, fRough, gap);
  stone *= mix(0.12, 1.0, gap);
  vec2 lean = (vec2(dice(cell + 3.1), dice(cell + 7.7)) - 0.5) * 0.02 + (vec2(n2.r, n2.a) - 0.5) * 0.020 + (n3.ra - 0.5) * 0.008;
  vec2 bevel = vec2(f.x < size * 0.5 ? -1.0 : 1.0, f.y < size * 0.5 ? -1.0 : 1.0) * vec2(1.0 - smoothstep(0.0, 0.055, away.x), 1.0 - smoothstep(0.0, 0.055, away.y)) * (1.0 - smoothstep(0.012, 0.05, fwidth(e))); // far away the edges would only flicker
  fNormal = normalize(vec3(lean.x + bevel.x * 0.35, 1.0, lean.y + bevel.y * 0.35));
  // the cells she reaches
  fDark = board ? texture2D(uShade, vec2((p.x + 4.0) / 8.0, (near - p.y) / 8.0)).r : 0.0;
  // while she is seen, the cells she does not reach come up a little: on black stone darkness alone would not show
  stone *= (1.0 - 0.93 * fDark) * (1.0 + (board ? 0.75 * uReach * (1.0 - fDark) : 0.0));
  fFill = board ? stone * vec3(0.055, 0.075, 0.12) + vec3(0.0011, 0.0016, 0.0027) * (1.0 + 2.2 * uReach) * (1.0 - fDark) * gap : vec3(0.0);
  fStain = stain(uStainA, p, n2.r) + stain(uStainB, p, n2.r);
  stone = mix(stone, stone * vec3(0.22, 0.42, 0.66), clamp(fStain * 1.3, 0.0, 1.0)); // the warm light must not wash it out
  diffuseColor.rgb = stone;
}
`,s6=`
{
  // what comes through the gap lies on the floor as a strip with an edge, and the edge comes nearer with the slabs. The blue in the
  // light is the door's: its lamp and the candle have been added up already
  {
    vec3 own = max(diffuseColor.rgb, vec3(0.002)), lit = reflectedLight.directDiffuse / own;
    float lamp = clamp((lit.b - 0.195 * lit.r) / 0.8, 0.0, 4.0), d = max(0.0, vAt.z - (DOORZ)), side = vAt.x < 0.0 ? uGap.x : uGap.y;
    float w = side * (0.95 + d * 0.13), soft = 0.03 + d * 0.022, strip = (1.0 - smoothstep(w - soft, w + soft, abs(vAt.x))) * smoothstep(0.0, 0.08, uGap.x + uGap.y);
    outgoingLight += own * vec3(0.366, 0.509, 0.871) * lamp * mix(-0.5, 1.7, strip);
  }
  // the lamp of the door is a point for the shader, the door itself is tall: its true reflection comes from the mirror below
  outgoingLight -= reflectedLight.directSpecular * 0.72;
  vec3 eye = normalize(cameraPosition - vAt);
  float flat_ = 1.0 - max(dot(fNormal, eye), 0.0), shine = (0.115 + 0.885 * pow(flat_, 4.0)) * pow(1.0 - fRough, 1.35);
  if (uMirrorOn > 0.5) {
    vec4 m = uMirrorView * vec4(vAt, 1.0);
    vec2 uv = m.xy / m.w + fNormal.xz * vec2(0.55, 0.9);
    float lod = 0.6 + fRough * 4.0, tall = 0.010 + fRough * 0.062;
    vec3 seen = look(uv + vec2(0.0, tall * 0.55), lod + 0.2) * 0.5 + look(uv - vec2(0.0, tall * 0.55), lod + 0.2) * 0.5;
    outgoingLight += min(seen, vec3(6.0)) * shine * (1.0 - 0.8 * fDark);
  }
  outgoingLight += fFill * uDoorGlow;
#ifdef STORY
  if (uFilm > 0.5) for (int i = 0; i < 5; i++) { vec2 w = vAt.xz - uWicks[i].xy; float r = dot(w, w); outgoingLight += (diffuseColor.rgb * 2.6 + 0.012) * vec3(1.0, 0.55, 0.23) * uWicks[i].z * (0.9 / (0.16 + r)) * smoothstep(9.0, 1.0, r); }
#endif
  outgoingLight += vec3(0.30, 0.52, 0.72) * fStain * 0.23;
}
`.replace(`DOORZ`,v4.z.toFixed(2)),c6=class{group=new ws;door=new wg(`#a3bdf0`,0,0,1.1,.75,1.35);shade;stainA={value:new vo};stainB={value:new vo};uLurch={value:new H};mirror;floor;passage=new ws;leaves=[];uGap={value:new V(1,1)};next=0;time=0;seam=0;uChink={value:0};story=!1;uRows={value:8};uRun={value:0};uReach={value:0};gate;want=new Float32Array(64);now=new Float32Array(64);constructor(){this.shade=new _d(new Uint8Array(64),8,8,tr),this.shade.magFilter=this.shade.minFilter=rn,this.shade.needsUpdate=!0,this.mirror=new l6;let e=E4(new mh({envMapIntensity:0}),{name:`floor`,uniforms:{uMirror:this.mirror.picture,uMirrorView:this.mirror.view,uMirrorOn:this.mirror.on,uReach:this.uReach,uRows:this.uRows,uRun:this.uRun,uShade:{value:this.shade},uStainA:this.stainA,uStainB:this.stainB,uLurch:this.uLurch,uGap:this.uGap},head:a6,color:o6,rough:`roughnessFactor = fRough;`,normal:`normal = normalize((viewMatrix * vec4(fNormal, 0.0)).xyz);`,light:s6});this.floor=new K(new Tm(26,26).rotateX(-Math.PI/2).translate(0,0,3),e),this.floor.receiveShadow=!0,this.group.add(this.floor);let{z:t,width:n,height:r,deep:i}=v4,a=n/2,o=new cp;o.moveTo(-a,-.5).lineTo(-a,r-a).absarc(0,r-a,a,Math.PI,0,!0).lineTo(a,-.5).lineTo(-a,-.5);let s=new lp([new V(-13,-.5),new V(13,-.5),new V(13,30),new V(-13,30)]);s.holes.push(o);let c=this.stone(`wall`,`#3b3f4b`),l=E4(new rd({color:`#ffffff`}),{name:`jamb`,color:`float in_ = clamp((${t.toFixed(2)} - vAt.z) / ${i.toFixed(2)}, 0.0, 1.0); float nj = texture2D(uNoise, vec2(vAt.z * 0.9, vAt.y * 0.3)).r;
        diffuseColor.rgb = mix(vec3(0.09, 0.13, 0.21), vec3(0.55, 0.80, 1.25), in_ * in_) * (0.55 + 0.7 * nj) * uDoorGlow;
#ifdef STORY
      diffuseColor.rgb *= 1.0 - uChink * (1.0 - 0.30 * smoothstep(1.6, 0.1, vAt.y) * texture2D(uNoise, vAt.yz * 0.3).r);
#endif
`,uniforms:{uChink:this.uChink},head:`uniform float uChink;`}),u=new K(new bm(s,{depth:i,bevelEnabled:!1,curveSegments:24}).translate(0,0,t-i),[c,l]);this.group.add(u),this.gate=E4(new rd({color:`#ffffff`}),{name:`gate`,clear:!0,color:`float up = vAt.y / ${r.toFixed(1)}; diffuseColor.rgb = mix(vec3(0.95, 1.45, 2.35), vec3(1.35, 1.85, 2.75), smoothstep(0.0, 0.45, up)) * (0.94 + 0.12 * texture2D(uNoise, vAt.xy * 0.07 + uTime * 0.006).r) * uDoorGlow;

#ifdef STORY
if (uChink > 0.0) { // hardly a gap is left: an uneven line of light that dies away above and below
          float n = texture2D(uNoise, vec2(0.31, vAt.y * 0.21)).r, m = texture2D(uNoise, vec2(0.77, vAt.y * 0.9)).a, w = 0.055 * clamp((n - 0.28) * 1.8 + (m - 0.5) * 0.7, 0.0, 1.0);
          diffuseColor.rgb *= mix(1.0, smoothstep(w + 0.02, w * 0.4, abs(vAt.x)) * smoothstep(0.0, 0.10, up) * smoothstep(0.62, 0.18, up) * (0.35 + 0.65 * n), uChink);
        }
#endif
`,uniforms:{uChink:this.uChink},head:`uniform float uChink;`}),this.group.add(new K(new Tm(n+1,r+1).translate(0,r/2,t-i),this.gate));let d=new uf(r6,r+.6,.24),f=this.stone(`leaf`,`#4b505e`);for(let e of[-1,1]){let n=new K(d,f);n.position.set(e*(a+r6/2),r/2,t-.4),this.leaves.push({mesh:n,side:e,now:1,want:1,shake:0,blow:0}),this.group.add(n)}let p=new Tm(24,30);for(let e of[-1,1]){let t=new K(p,c);t.rotation.y=-e*Math.PI/2,t.position.set(e*9.2,14.5,4),this.group.add(t)}let m=new wm([[0,0],[.86,0],[.86,.22],[.74,.3],[.78,.42],[.66,.62],[.58,.8],[.54,3],[.5,9],[.5,30]].map(([e,t])=>new V(e,t)),28);for(let[e,t]of[[-6.1,-4.4],[6.1,-4.4]]){let n=new K(m,c);n.position.set(e,0,t),n.castShadow=!1,n.receiveShadow=!0,this.group.add(n)}let h=new Tm(13,9),g=new lp([new V(-4,-.5),new V(4,-.5),new V(4,8.5),new V(-4,8.5)]),_=new cp;_.moveTo(-1,-.4).lineTo(-1,2.1).absarc(0,2.1,1,Math.PI,0,!0).lineTo(1,-.4).lineTo(-1,-.4),g.holes.push(_);for(let e of[-1,1]){let t=new K(h,c);t.rotation.y=-e*Math.PI/2,t.position.set(e*2.9,4,11),this.passage.add(t)}this.passage.add(new K(new bm(g,{depth:.6,bevelEnabled:!1,curveSegments:20}).translate(0,0,5),c));for(let e of this.passage.children)e.receiveShadow=!0;this.passage.add(new K(new Tm(9,9).translate(0,4,2.5),E4(new rd({color:`#000000`}),{name:`dark`}))),this.passage.visible=!1,this.group.add(this.passage),this.door.position.set(0,3.1,t+.35),this.door.target.position.set(0,0,1.2),this.door.castShadow=!0,this.door.shadow.mapSize.set(1024,1024),this.door.shadow.camera.near=.6,this.door.shadow.camera.far=16,this.door.shadow.bias=-6e-4,this.door.shadow.normalBias=.02,this.door.shadow.radius=3,this.group.add(this.door,this.door.target)}stone(e,t){return E4(new mh({color:t,roughness:.86,envMapIntensity:.35}),{name:e,color:`{ vec2 q = vec2(vAt.x + vAt.z, vAt.y); float n = texture2D(uNoise, q * 0.11).r, m = texture2D(uNoise, q * 0.42).a, c = texture2D(uNoise, q * 0.16).g;
        diffuseColor.rgb *= (0.35 + 0.9 * n) * (0.6 + 0.6 * m) * (0.6 + 0.4 * smoothstep(0.0, 0.07, c)); }`})}lay(e){e6.rows=this.uRows.value=e,this.seam=this.uRun.value=0,this.want.fill(0),this.now.fill(0),this.shade.image.data.fill(0),this.shade.needsUpdate=!0,this.uReach.value=0,this.next=0,this.stay(1)}bare(e){this.reach([]),this.uRows.value=0,this.uRun.value=0,this.seam=0,this.stay(e),this.stainA.value.z=this.stainB.value.z=0,this.passage.visible=!1}outside(){this.reach([]),this.uRows.value=0,this.stay(0),this.seam=.011,this.stainA.value.z=this.stainB.value.z=0}get open(){return(this.leaves[0].now+this.leaves[1].now)/2}stay(e){for(let t of this.leaves)t.now=t.want=e,t.shake=t.blow=0}shove(e){let t=this.leaves[this.next];return e>=t.want?0:(this.next=1-this.next,t.want=Math.max(.001,e),t.shake=1,t.side)}shut(){for(let e of this.leaves)e.want=0}strike(e){this.leaves.forEach((t,n)=>{t.blow=e*(n?1:.8)})}reach(e){this.want.fill(0);for(let t of e)this.want[t]=1}frame(e){this.time+=e;for(let t of this.leaves){t.now=t.want>0?Math.max(t.want,t.now-e*(.03+(t.now-t.want)*(5+4*Math.sin(this.time*34)))):Math.max(0,t.now-e*5),t.shake*=Math.exp(-5*e),t.blow*=Math.exp(-6.5*e);let n=t.now>0?Z(i6,v4.width/2,t.now):this.seam,r=this.time+t.side,i=t.blow*(.6+.4*Math.cos(t.blow*9));this.uGap.value.setComponent(t.side<0?0:1,Math.max(0,n-.05*t.shake*(.5+.5*Math.sin(r*47)))),t.mesh.position.set(t.side*(n+r6/2+.075*i),t.mesh.position.y,v4.z-.4+.13*i),t.mesh.rotation.set(.006*t.shake*Math.sin(r*53),-t.side*.13*i,.007*t.shake*Math.sin(r*41))}this.uChink.value=this.story?Math.max(0,1-this.open/.02):0;let t=this.shade.image.data,n=!1;this.uReach.value+=(+!!this.want.some(e=>e>0)-this.uReach.value)*(1-Math.exp(-5*e));for(let r=0;r<t.length;r++){let i=this.want[r],a=this.now[r];if(i===a)continue;let o=Math.abs(i-a)<.01?i:i+(a-i)*Math.exp(-7*e);this.now[r]=o,t[r]=o*255,n=!0}n&&(this.shade.needsUpdate=!0)}},l6=class{picture;view={value:new Co};on={value:1};target;eye=new Sg;constructor(){this.target=new bo(512,512,{type:_n,generateMipmaps:!0,minFilter:ln,magFilter:sn}),this.picture={value:this.target.texture}}into(e,t){e.setRenderTarget(this.target),t(),e.setRenderTarget(null)}resize(e,t){let n=Math.min(1,512/Math.max(e,t));this.target.setSize(Math.max(64,Math.round(e*n)),Math.max(64,Math.round(t*n)))}take(e,t,n,r,i){if(this.on.value<.5)return;let{eye:a}=this;a.position.set(n.position.x,-n.position.y,n.position.z),a.up.set(0,-1,0),a.lookAt(r.x,-r.y,r.z),a.updateMatrixWorld(),a.projectionMatrix.copy(n.projectionMatrix),a.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.view.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);let o=i.map(e=>e.visible);for(let e of i)e.visible=!1;e.setRenderTarget(this.target),e.render(t,a),e.setRenderTarget(null),i.forEach((e,t)=>{e.visible=o[t]})}};function u6(){let e=new Float32Array(600),t=new Float32Array(200);for(let n=0;n<200;n++)e[n*3]=(Math.random()-.5)*11,e[n*3+1]=.2+Math.random()*3.6,e[n*3+2]=-6+Math.random()*11,t[n]=Math.random();let n=new Tl;n.setAttribute(`position`,new dl(e,3)),n.setAttribute(`own`,new dl(t,1));let r={value:1},i=new nf(n,e3(`dust`,{uSize:r},`
    attribute float own; uniform float uTime, uSize, uCandleGlow, uDoorGlow; uniform vec3 uCandle; varying vec3 vC;
    void main() {
      vec3 p = position; float t = uTime * (0.05 + own * 0.06) + own * 40.0;
      p += vec3(sin(t * 1.3), sin(t * 0.9 + own * 9.0) * 0.6, cos(t * 1.1)) * 0.5;
      float c = 0.10 / (0.25 + dot(p - uCandle, p - uCandle)), d = 0.5 / (1.0 + dot(p - vec3(0.0, 2.0, ${v4.z.toFixed(1)}), p - vec3(0.0, 2.0, ${v4.z.toFixed(1)})) * 0.35);
      vC = vec3(1.0, 0.6, 0.28) * c * uCandleGlow * 1.5 + vec3(0.5, 0.7, 1.0) * d * uDoorGlow * 0.42;
      vec4 v = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * v; gl_PointSize = uSize * (0.6 + own) / -v.z;
    }`,`varying vec3 vC; void main() { float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC * smoothstep(0.5, 0.05, r), 1.0); }`));return i.frustumCulled=!1,i.userData.size=r,i}var d6={appear:(e,t,n)=>e.appear?.(t,n)??(function*(){e.wantShown=1,e.cue?.(`come`),yield*t3(n*.3),e.hear(t.x,t.z),t.pull(-.6),yield*t3(n*.45),e.forget(),t.pull(0),yield*t3(n*.25)})(),past:(e,t,n)=>e.past?.(t,n)??r3((function*(){yield*e.hover(t),e.cue?.(`sniff`),yield*t3(.4),yield*e.rise(t,.6)})(),()=>2/n),pound:(e,t,n)=>e.pound?.(t,n)??r3((function*(){yield*e.loom(t,.8),yield*e.strike(t),yield*t3(.15),yield*e.rise(t,.7)})(),()=>1.9/n),seek:e=>{e.seek?e.seek():e.fidget()},take:(e,t,n)=>e.take?.(t,n)??(function*(){let r=e.loom(t,n*.76),i=0;for(let e=r.next(0).done;!e;){let a=yield;i+=a,t.fear(Math.min(1,i/(n*.6))),e=r.next(a).done}t.fear(1),yield*t3(n*.13),yield*e.strike(t)})()},f6=[`wx`,`wz`,`nx`,`nz`,`q`,`y`,`sx`,`sz`],p6=()=>({wx:0,wz:0,nx:0,nz:0,q:0,y:0,sx:0,sz:0});function m6(e,t,n=1){for(let r of f6)e[r]+=(t[r]??0)*n}var h6={waist:[.19,.45],neck:[.462,.545]},g6=`
uniform vec4 uBend, uJoint; // the waist x z, the neck x z; from where to where each of them bends
uniform float uPress;
void arc(inout vec3 p, inout vec3 n, float h, vec2 v, float a, float b) {
  float A = length(v);
  if (A < 0.0005 || h <= a) return;
  float c = min(h, b), t = A * (c - a) / (b - a), R = (b - a) / A, s = sin(t), o = cos(t);
  vec2 k = v / A;
  vec3 q = p - vec3(0.0, c, 0.0);
  float d = dot(q.xz, k), m = dot(n.xz, k), dd = d * o + q.y * s + R * (1.0 - o) - d, mm = m * o + n.y * s - m;
  p = vec3(q.x + k.x * dd, a + R * s + q.y * o - d * s, q.z + k.y * dd);
  n = vec3(n.x + k.x * mm, n.y * o - m * s, n.z + k.y * mm);
}
void pose(inout vec3 p, inout vec3 n) {
  float low = uJoint.x, high = uJoint.w, t = clamp((p.y - low) / (high - low), 0.0, 1.0);
  p.xz *= 1.0 + (1.0 / sqrt(max(0.3, 1.0 - uPress)) - 1.0) * 4.0 * t * (1.0 - t);
  p.y -= uPress * t * (high - low);
  float f = 1.0 - uPress, h = p.y;
  vec4 j = low + (uJoint - low) * f;
  arc(p, n, h, uBend.zw, j.z, j.w);
  arc(p, n, h, uBend.xy, j.x, j.y);
}
`,_6=new H,v6=new eo;function y6(e,t,n,r,i,a,o){let s=Math.hypot(r,i);if(s<5e-4||n<=a)return;let c=Math.min(n,o),l=s*(c-a)/(o-a),u=(o-a)/s,d=Math.sin(l),f=Math.cos(l),p=r/s,m=i/s,h=e.y-c,g=e.x*p+e.z*m,_=g*f+h*d+u*(1-f)-g;e.set(e.x+p*_,a+u*d+h*f-g*d,e.z+m*_),t.premultiply(v6.setFromAxisAngle(_6.set(m,0,-p),l))}var b6=class{uBend={value:new vo};uPress={value:0};uJoint;constructor(e){this.uJoint={value:new vo(...h6.waist,...h6.neck).multiplyScalar(e)}}set({wx:e,wz:t,nx:n,nz:r,q:i}){this.uBend.value.set(e,t,n,r),this.uPress.value=X(i,-.35,.6)}at(e,t,n){let{value:r}=this.uBend,{value:i}=this.uJoint,a=i.x,o=1-this.uPress.value,s=e=>a+(e-a)*o,c=e<=a?e:e>=i.w?e-this.uPress.value*(i.w-a):s(e);t.set(0,c,0),n.identity(),y6(t,n,c,r.z,r.w,s(i.z),s(i.w)),y6(t,n,c,r.x,r.y,s(i.x),s(i.y))}};function x6(e,{uBend:t,uPress:n,uJoint:r}){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uBend:t,uPress:n,uJoint:r}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${g6}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec3 noNormal = vec3(0.0, 1.0, 0.0);
pose(transformed, noNormal);`)},e.customProgramCacheKey=()=>`bent shadow`,e}var S6=[[0,0],[.262,0],[.276,.018],[.278,.062],[.262,.09],[.238,.1],[.246,.118],[.248,.146],[.228,.17]],C6=[[.205,.182],[.172,.225],[.14,.3],[.118,.39],[.108,.48],[.112,.535]],w6=[[.17,.553],[.183,.567],[.172,.582],[.114,.598],[.104,.612]],T6={y:.735,r:.153},E6=T6.y+T6.r,eb=.87,tb=.4,nb=.2,rb=135,ib=15,ab=1/120,ob=new eo,sb=new eo,cb=p6(),lb=(e,t)=>{for(let n of f6)cb[n]=e[n]+t[n];return cb},ub=.17;function db(e=1){let t=[],n=(n,r)=>{let i=new ap(n.map(([e,t])=>new V(e,t)));r=Math.max(2,Math.round(r*e));for(let e=0;e<=r;e++)t.push(i.getPoint(e/r))};n(S6.slice(0,2),2),n(S6.slice(1),13),n(C6,9),n(w6,9);let r=-Math.acos(.104/T6.r),i=Math.round(14*e);for(let e=1;e<=i;e++){let n=r+(Math.PI/2-r)*e/i;t.push(new V(Math.max(0,Math.cos(n)*T6.r),T6.y+Math.sin(n)*T6.r))}return t}function fb(e,t){let n=e.getAttribute(`position`),r=new H,i=new H,a=(e,a,o,s)=>{let c=t()*Math.PI*2;i.set(Math.cos(c)*Math.cos(o),Math.sin(o),Math.sin(c)*Math.cos(o));let l=Math.cos(c)*a,u=Math.sin(c)*a,d=i.dot(r.set(l,e,u))-s;for(let t=0;t<n.count;t++){r.fromBufferAttribute(n,t);let a=r.dot(i)-d;a>0&&r.y>.001&&Math.hypot(r.x-l,r.y-e,r.z-u)<.13&&n.setXYZ(t,r.x-i.x*a,Math.max(.001,r.y-i.y*a),r.z-i.z*a)}};a(.06,.278,.3+t()*.3,.03+t()*.03),t()<.7&&a(.06,.278,.2+t()*.4,.02+t()*.03),t()<.8&&a(.567,.183,t()-.5,.02+t()*.025),t()<.7&&a(T6.y+.06,.14,t()*.7,.008+t()*.014)}var pb,mb=null,hb=new rd({colorWrite:!1,depthWrite:!1}),gb=class{group=new ws;body=new ws;blob;shade;fine(){this.shade.geometry=mb??=new wm(db(.4),48).scale(eb,eb,eb)}tall;mesh;afraid=!1;leans=!1;bow=0;lean=0;tilt=new ws;shiver=0;beat;bend;want=p6();act=p6();now=p6();speed=p6();uMelt={value:0};constructor(e){this.beat=e*1.7;let t=E(e*31+5),n=new wm(db(),40),r=.9+t()*.2,i=.96+t()*.08;this.tall=(E6+.612*(r-1))*eb,this.bend=new b6(eb*r),fb(n,t),n.computeVertexNormals();let a=n.getAttribute(`position`);for(let e=0;e<a.count;e++){let t=a.getY(e),n=t<.6?i:1;a.setXYZ(e,a.getX(e)*n*eb,(t<.612?t*r:t+.612*(r-1))*eb,a.getZ(e)*n*eb)}let o=new W().setHSL(.093+t()*.018,.5+t()*.12,.42+t()*.08),s={value:new H(t()*9,t()*9,.35+t()*.65)};this.mesh=new K(n,E4(new mh({color:o,envMapIntensity:.7}),{name:`bone`,uniforms:{uOwn:s,uMelt:this.uMelt,uBend:this.bend.uBend,uPress:this.bend.uPress,uJoint:this.bend.uJoint},vertexHead:g6,form:`pose(formed, objectNormal);`,head:`uniform vec3 uOwn; uniform float uMelt; float bRough;`,color:`{
        vec2 w = vec2(vWrap.x * 2.0, vOwn.y * 1.15) + uOwn.xy;
        vec4 a = texture2D(uNoise, w * 0.5), b = texture2D(uNoise, w * vec2(1.5, 1.1));
        float split = 1.0 - smoothstep(0.012, 0.085, a.g + (1.0 - uOwn.z) * 0.06 + smoothstep(0.55, 0.3, b.a) * 0.16);
        float dirt = smoothstep(0.09, 0.0, vOwn.y) * 0.5 + smoothstep(0.05, 0.0, abs(vOwn.y - 0.19)) * 0.55 + smoothstep(0.035, 0.0, abs(vOwn.y - 0.55)) * 0.45 + smoothstep(0.05, 0.0, abs(vOwn.y - 0.61)) * 0.6;
        diffuseColor.rgb *= mix(0.62, 1.12, smoothstep(0.2, 0.8, a.r)) * mix(vec3(0.72, 0.56, 0.40), vec3(1.0), smoothstep(0.15, 0.6, b.a));
        diffuseColor.rgb *= (1.0 - 0.75 * split) * (1.0 - clamp(dirt, 0.0, 0.8));
        bRough = 0.40 + 0.28 * b.r + split * 0.3;
      }`,rough:`roughnessFactor = bRough;`,light:`outgoingLight += diffuseColor.rgb * vec3(1.0, 0.45, 0.16) * uCandleGlow * 0.05 / (0.06 + dot(vAt - uCandle, vAt - uCandle));
#ifdef STORY
outgoingLight /= 1.0 + uFilm * 1.5 * max(0.0, max(outgoingLight.r, outgoingLight.b) - 0.22);
#endif
 outgoingLight = mix(outgoingLight, vec3(1.0, 1.5, 2.4) * uDoorGlow, uMelt);`})),this.mesh.receiveShadow=!0,pb??=new wm(db(.4),14).scale(eb,eb,eb);let c=new K(pb,hb);this.shade=c,c.scale.y=this.tall/(E6*eb),c.castShadow=!0;let l={...this.bend,uJoint:new b6(eb).uJoint};c.customDepthMaterial=x6(new hh,l),c.customDistanceMaterial=x6(new gh,l),this.body.add(c),n.rotateY(t()*6.28),this.body.add(this.mesh),this.blob=yb(.4),this.tilt.add(this.body),this.group.add(this.tilt,this.blob)}lie(e,t,n){this.group.position.set(e,0,t),this.group.rotation.y=n,this.unbend(),this.body.rotation.set(0,0,-Math.PI/2-ub),this.body.position.set(-.42*this.tall,.278*eb*Math.cos(ub),0),this.blob.scale.set(1.15,1,.75)}stand(e,t){this.group.visible=!0,this.unbend(),this.group.position.set(e,0,t),this.group.rotation.set(0,0,0),this.body.rotation.set(0,0,0),this.body.position.set(0,0,0),this.body.scale.setScalar(1),this.blob.scale.setScalar(y4.uFilm.value?1.28:1)}unbend(){this.afraid=!1,this.uMelt.value=0,this.bow=this.lean=this.shiver=0;for(let e of[this.want,this.act,this.now,this.speed])Object.assign(e,p6());this.mesh.position.set(0,0,0),this.mesh.rotation.set(0,0,0),this.place()}jolt(e){m6(this.speed,e)}top(e,t=ob){return this.bend.at(this.tall,e,t),t.premultiply(this.mesh.getWorldQuaternion(sb)),this.mesh.localToWorld(e)}wear(e,t){this.bend.at(t,e.position,e.quaternion)}get form(){let{uBend:{value:e},uPress:t}=this.bend,{position:n}=this.tilt;return[e.x,e.y,e.z,e.w,t.value,n.x,n.y,n.z].map(e=>e.toFixed(2)).join()}place(){let{now:e,act:t}=this,n=.24*eb,r=this.bow,i=e.sx+t.sx,a=e.sz+t.sz;this.bend.set(lb(e,t)),this.tilt.rotation.x=-r,this.tilt.position.set(i,Math.max(0,e.y+t.y)+n*Math.sin(r),a+n*Math.cos(r)-n-r/tb*nb),this.blob.position.set(i,this.blob.position.y,a-r/tb*.26)}frame(e,t){for(let t=e;t>0;t-=ab){let e=Math.min(t,ab);for(let t of f6)this.speed[t]+=((this.want[t]-this.now[t])*rb-this.speed[t]*ib)*e,this.now[t]+=this.speed[t]*e}if(this.lean=a3(this.lean,+!!this.leans,9,e),!this.leans&&this.lean<.003&&(this.lean=0),this.bow=this.lean*(tb+.012*Math.sin(t*2.6+this.beat)),this.place(),this.shiver+=(+!!this.afraid-this.shiver)*(1-Math.exp(-9*e)),!this.afraid&&this.shiver<.004){this.shiver&&(this.shiver=0,this.mesh.position.set(0,0,0),this.mesh.rotation.x=this.mesh.rotation.z=0);return}let n=this.beat,r=this.shiver*.013*(.55+.45*Math.sin(t*3.1+n)*Math.sin(t*1.3+n*2));this.mesh.position.set((Math.sin(t*71+n)+.6*Math.sin(t*113+n*3))*r,0,(Math.sin(t*83+n*2)+.5*Math.sin(t*131))*r),this.mesh.rotation.x=Math.sin(t*67+n)*r*2.4,this.mesh.rotation.z=Math.sin(t*89+n*2)*r*2.4}},_b=class{group=new ws;material;pawn;high;constructor(e){this.pawn=e,this.material=E4(new mh({roughness:.85,envMapIntensity:0}),{name:`thread`,light:`outgoingLight += diffuseColor.rgb * (0.16 * uDoorGlow + 0.10 * uCandleGlow);`}),this.high=e.tall-(E6-.522)*eb;let t=.119*eb,n=[0,1,2].map(e=>new nh(t+(e===1?.004:0),.0135,8,36).rotateX(Math.PI/2+(e-1)*.07).translate(0,0+(e-1)*.019,0)),r=(e,n)=>{let r=(r,i)=>new H(Math.sin(e+r*.25)*(t+i),0-n*r,Math.cos(e+r*.25)*(t+i));return new rh(new Sf([r(-.05,.004),r(.15,.03),r(.55,.042),r(1,.07)]),14,.0105,6)};for(let e of[...n,r(.35,.2),r(.75,.15)])this.group.add(new K(e,this.material));e.body.add(this.group)}frame(){this.pawn.wear(this.group,this.high)}set color(e){this.group.visible=e!==null,e!==null&&this.material.color.set(e)}},vb;function yb(e){if(!vb){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.hypot(n-31.5,t-31.5)/31.5;e[(t*64+n)*4+3]=204*Math.max(0,1-r*r)**2.2}let t=new _d(e,64,64);t.magFilter=sn,t.needsUpdate=!0,vb=new rd({map:t,transparent:!0,depthWrite:!1,color:`#000`})}let t=new K(new Tm(e*2,e*2).rotateX(-Math.PI/2),vb);return t.position.y=.004,t.renderOrder=1,t}var bb=e=>e.reduce((e,t)=>Math.abs(t-3.2)<Math.abs(e-3.2)?t:e,e[0]??3),xb=class{group=new ws;light=new Eg(`#ffb27a`,0,0,1.75);level=0;fear=0;lean=new V;draught=new V;still=!1;swell=0;boost=1;fine(e){let{shadow:t}=this.light,n=e?1024:384;t.mapSize.x!==n&&(t.mapSize.set(n,n),t.map?.dispose(),t.map=null,t.radius=e?8:2.5,t.bias=e?-.012:-.004,t.normalBias=e?.03:.02)}set bare(e){for(let t of this.group.children)t.visible=!e||t===this.flame;this.group.scale.setScalar(e?eb*1.7:eb)}burn=1;stub;wick;flame;uLevel={value:0};uLean={value:new H};flicker=0;constructor(){let e=E4(new mh({color:`#dcc08a`,roughness:.42,envMapIntensity:.6}),{name:`wax`,light:`outgoingLight += vec3(1.0, 0.52, 0.17) * uCandleGlow * (0.9 * smoothstep(0.30, 0.04, distance(vAt, uCandle)) + 0.12);`});this.stub=new K(new wm([[0,-.02],[.062,-.02],[.057,.02],[.052,.09],[.053,.15],[.05,.168],[.04,.16],[0,.148]].map(([e,t])=>new V(e,t)),20),e);let t=new th(T6.r+.012,40,16,0,Math.PI*2,0,1.25),n=t.getAttribute(`position`);for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),i=n.getZ(e),a=Math.atan2(i,t),o=Math.acos(Ea.clamp(r/(T6.r+.012),-1,1)),s=.5+.28*Math.sin(a*3+1)+.22*Math.sin(a*5+2.4)+.14*Math.sin(a*9),c=Math.min(1,o/1.25),l=c*Math.max(.32,s),u=T6.r+.012*(1-c**6)+.006*Math.sin(c*3.1);n.setXYZ(e,Math.cos(a)*Math.sin(l)*u,Math.cos(l)*u,Math.sin(a)*Math.sin(l)*u)}t.computeVertexNormals();let r=new K(t,e);r.position.y=-T6.r,this.wick=new K(new df(.004,.005,.05,6).translate(0,.17,0),new rd({color:`#140b06`})),this.flame=new K(new Tm(1,1),e3(`flame`,{uLevel:this.uLevel,uLean:this.uLean},`
      varying vec2 vUv; uniform vec3 uLean; uniform float uLevel;
      void main() {
        vUv = uv;
        vec3 side = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), c = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float up = uv.y * 0.36 * (0.55 + 0.45 * uLevel) * uLean.z, wide = 0.24 * max(1.0, uLean.z * 0.6);
        vec3 p = c + side * (uv.x - 0.5) * wide + vec3(uLean.x, 0.0, uLean.y) * up * uv.y + vec3(0.0, up - 0.03, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,`
      varying vec2 vUv; uniform float uLevel;
      void main() {
        float y = vUv.y, x = (vUv.x - 0.5) * 2.0, n = texture2D(uNoise, vec2(vUv.x * 0.12 + 0.3, y * 0.16 - uTime * 0.55)).r - 0.5;
        x += n * 0.5 * y * y;
        float w = 0.40 * pow(max(0.0, sin(3.14159 * pow(clamp(y * 1.06, 0.0, 1.0), 0.62))), 1.25) * (1.0 - 0.45 * y) + 0.0001;
        float d = abs(x) / w, body = smoothstep(1.0, 0.45, d) * smoothstep(0.0, 0.06, y), core = smoothstep(0.75, 0.1, d) * smoothstep(0.03, 0.2, y);
        vec3 c = mix(vec3(1.6, 0.42, 0.06), vec3(5.0, 3.1, 1.15), core) * body;
        c += vec3(0.08, 0.16, 0.5) * smoothstep(0.16, 0.02, y) * smoothstep(1.0, 0.2, d);
        gl_FragColor = vec4(c * uLevel, 1.0);
      }`)),this.flame.position.y=.185,this.flame.frustumCulled=!1,this.flame.renderOrder=5,this.light.castShadow=!0,this.light.shadow.mapSize.set(384,384),this.light.shadow.camera.near=.05,this.light.shadow.camera.far=7,this.light.shadow.bias=-.004,this.light.shadow.normalBias=.02,this.light.shadow.radius=2.5,this.group.add(this.stub,r,this.wick,this.flame),this.group.scale.setScalar(eb)}close(e){this.light.shadow.bias=e?-.03:-.004,this.light.shadow.normalBias=e?.07:.02}frame(e,t,n){let r=this.fear*.5,i=Math.sin(t*11.3)*.5+Math.sin(t*17.9+1)*.3+Math.sin(t*29.1+2)*.2;this.flicker+=((this.still?0:i*(.045+r*.3))-this.flicker)*Math.min(1,e*22);let a=this.level*(1+this.flicker)*(1-this.fear*.18);this.uLevel.value=this.level;let o=.72*(1-this.burn),s=.168*o;this.stub.scale.y=1-o,this.wick.position.y=-s,this.flame.position.y=.185-s;let c=1/(1+this.swell*5);this.uLean.value.set((this.lean.x+this.draught.x+this.flicker*.7)*c,(this.lean.y+this.draught.y)*c,1+this.flicker*.9-this.fear*.15+this.draught.length()*.3+this.swell*1.5),this.light.intensity=13*a*n*(1+this.swell)*this.boost,this.light.position.copy(this.group.position).add({x:0,y:.62,z:0}),y4.uCandle.value.copy(this.group.position).add({x:0,y:.29,z:0}),y4.uCandleGlow.value=a*n,this.flame.visible=this.level>.01}},Sb=class{now=new V;want=new V;speed=new V;stiff=40;calm=9;frame(e){for(let t of[`x`,`y`])this.speed[t]+=((this.want[t]-this.now[t])*this.stiff-this.speed[t]*this.calm)*e,this.now[t]+=this.speed[t]*e}jump(){this.now.copy(this.want),this.speed.set(0,0)}},Cb=`
#ifdef STORY
if (uFilm > 0.5) {
  vec3 wn = inverseTransformDirection(normal, viewMatrix), c = uCandle - vAt; float r = dot(c, c), w = max(0.0, 0.40 + 0.60 * dot(wn, c / sqrt(r))), turn = abs(dot(normal, normalize(vViewPosition)));
  // the thin edge that keeps a black body from being lost makes glass of it here: a round thing gets darker towards its edge
  vec3 seen = reflectedLight.directSpecular + reflectedLight.indirectSpecular; float l = max(seen.r, seen.b);
  outgoingLight = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + seen / (1.0 + 7.0 * l)) * (0.25 + 0.75 * turn);
  outgoingLight += vec3(0.150, 0.074, 0.034) * w * w * smoothstep(0.05, 0.95, turn) * uCandleGlow / (1.0 + 0.30 * r) * (0.75 + 0.5 * texture2D(uNoise, vWrap * vec2(2.0, 5.0)).r);
}
#endif
`,wb=class{group=new ws;back=new Sb;neck=new Sb;stretch=1;turn=0;gap=1.02;wide=.42;shown=0;wantShown=0;cue=null;blob;material;shape;rest;restNormal;mesh;shade;spine=Array.from({length:61},()=>({x:0,y:0,z:0,m:new Float32Array(9)}));uShown={value:0};uVeil={value:0};raised=0;search=-1;ahead=new V(0,1);poses=null;constructor(e){this.shape=e;let{rows:t,around:n,coarse:r,fine:i}=e,a=new Sf(e.profile.map(([e,t,n])=>new H(e,t,n)),!1,`centripetal`),o=a.getLength(),s=1200,c=[0];for(let e=1;e<=s;e++)c.push(c[e-1]+i(a.getPointAt((e-.5)/s).y)*o/s);let l=[],u=[],d=[],f=[],p=new H;for(let i=0,o=0;i<=t;i++){for(;o<s&&c[o]<c[s]*i/t;)o++;let m=a.getPointAt(o/s);m.x=Math.max(0,m.x),m.y=Math.max(0,m.y);for(let a=0;a<=n;a++){if(e.carve(a/n*Math.PI*2,m,p),l.push(p.x,p.y,p.z),u.push(a/n,i/t),i<t&&a<n){let e=i*(n+1)+a,t=e+n+1;d.push(e,t,e+1,e+1,t,t+1)}if(i+2<=t&&i%2==0&&a<n&&a%r===0){let e=i*(n+1)+a,t=e+2*(n+1);f.push(e,t,e+r,e+r,t,t+r)}}}let m=new Tl;m.setAttribute(`position`,new G(l,3).setUsage(na)),m.setAttribute(`uv`,new G(u,2)),m.setIndex(d),this.rest=Float32Array.from(l),this.restNormal=new Float32Array(l.length),this.smoothNormals(m),m.getAttribute(`normal`).setUsage(na),this.material=E4(new mh({color:`#17120f`,roughness:.2,metalness:.42,envMapIntensity:1.25,alphaHash:!0,transparent:!1}),{name:e.name,uniforms:{uShown:this.uShown,uVeil:this.uVeil,...e.skin?.uniforms},vertexHead:e.skin?.vertexHead??``,vertex:e.skin?.vertex??``,light:T4+Cb+(e.skin?.light??``),head:`uniform float uShown, uVeil;${e.skin?.head??``}`,color:`diffuseColor.a = uShown * smoothstep(uVeil - 0.12, uVeil, vWrap.y);`,rough:`roughnessFactor = 0.17 + 0.2 * smoothstep(0.35, 0.9, texture2D(uNoise, vWrap * vec2(2.0, 5.0)).r);`}),this.mesh=new K(m,this.material),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1;let h=new Tl;h.setAttribute(`position`,m.getAttribute(`position`)),h.setIndex(f),this.shade=new K(h,hb),this.shade.castShadow=!0,this.shade.frustumCulled=!1,this.blob=yb(e.blob),this.blob.material=this.blob.material.clone(),this.group.add(this.mesh,this.shade,this.blob),this.group.visible=!1}smoothNormals(e){let{rows:t,around:n}=this.shape,r=new H,i=new H;e.computeVertexNormals();let a=e.getAttribute(`normal`);for(let e=0;e<=t;e++){let t=e*(n+1),o=t+n;r.fromBufferAttribute(a,t).add(i.fromBufferAttribute(a,o)).normalize(),a.setXYZ(t,r.x,r.y,r.z),a.setXYZ(o,r.x,r.y,r.z)}this.restNormal.set(a.array)}bend(e,t,n,r,i){let{high:a}=this.shape,o=a/60,s=0,c=0,l=0;for(let a=0;a<=60;a++){let u=a*o,d=Q(u,...this.shape.low),f=Q(u,...this.shape.upper),p=e*d+n*f,m=t*d+r*f,h=Math.hypot(p,m),g=this.spine[a];g.x=s,g.y=c,g.z=l;let _=Math.sin(h),v=Math.cos(h),y=h>1e-5?p/h:1,b=h>1e-5?m/h:0,x=g.m;x[0]=y*y*v+b*b,x[1]=y*_,x[2]=y*b*(v-1),x[3]=-y*_,x[4]=v,x[5]=-b*_,x[6]=y*b*(v-1),x[7]=b*_,x[8]=b*b*v+y*y;let S=o*(u>this.shape.low[0]+.18&&u<this.shape.upper[1]-.06?i:1);s+=y*_*S,c+=v*S,l+=b*_*S}let u=this.shape.mouth/a*60,d=Math.floor(u),f=this.spine[d],p=this.spine[Math.min(60,d+1)],m=u-d;return Tb.set(f.x+(p.x-f.x)*m,f.y+(p.y-f.y)*m,f.z+(p.z-f.z)*m)}reach(e,t){let n={back:0,neck:0,stretch:1},r=1/0;for(let i of this.poses??=this.everyPose()){let a=Math.hypot(i.x-e,i.y-t)+(i.stretch-1)*.25+Math.abs(i.back)*.03;a<r&&(r=a,n=i)}return n}everyPose(){let e=[];for(let t=1;t<=1.31;t+=.1)for(let n=-.7;n<=1.1;n+=.06)for(let r=.6;r<=2.9;r+=.06){let{x:i,y:a}=this.bend(n,0,r,0,t);e.push({back:n,neck:r,stretch:t,x:i,y:a})}return e}arch(e,t,n,r=1.35){let{low:i,upper:a,high:o,mouth:s}=this.shape,c=s/o*60,l={back:0,neck:2.2,stretch:1},u=1/0,d=(r,s,d)=>{let f=0,p=0;for(let e=0;e<c;e++){let t=e*o/60,n=r*Q(t,i[0],i[1])+s*Q(t,a[0],a[1]),l=o/60*Math.min(1,c-e)*(t>i[0]+.18&&t<a[1]-.06?d:1);f+=Math.sin(n)*l,p+=Math.cos(n)*l}let m=Math.hypot(f-e,p-t)+(d-1)*.25+Math.abs(r)*.03+Math.abs(r+s-n)*.3;m<u&&(u=m,l.back=r,l.neck=s,l.stretch=d)};for(let e=1;e<r;e+=.15)for(let t=-.7;t<=.75;t+=.2)for(let n=1.6;n<3;n+=.2)d(t,n,e);for(let e=.1;e>.01;e/=2){let{back:t,neck:n,stretch:i}=l;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++)d(t+a*e,n+o*e,X(i+s*e*.7,1,r))}return l}look(e,t,n,r=.12){let i=e-this.group.position.x,a=t-this.group.position.z,o=Math.hypot(i,a)||1;this.neck.want.set(i/o*n,a/o*n),this.back.want.set(i/o*r,a/o*r)}set(e,t){this.search=-1,[this.neck.stiff,this.neck.calm]=e,t&&([this.back.stiff,this.back.calm]=t)}reset(){this.group.rotation.set(0,0,0),this.shown=this.wantShown=0,this.stretch=1,this.uVeil.value=this.raised=0,this.search=-1,this.back.want.set(0,0),this.back.jump(),this.neck.want.set(0,.15),this.neck.jump()}hear(e,t){this.set([150,15]),this.look(e,t,1.25,.2)}listen(e,t){this.set([46,8]),this.look(e,t,1.3,.22)}forget(){this.set([46,8])}sniff(e,t){this.set([46,8]),this.look(e,t,1.75,.1)}fidget(){let e=Math.random()*6.28,t=.25+Math.random()*.6;return this.set([90,14]),this.neck.want.set(Math.cos(e)*t,Math.sin(e)*t),Math.random()<.6}seek(){this.set([22,7],[20,7]),this.search=0;let{x:e,y:t}=this.neck.now,n=Math.hypot(e,t);n>.1&&this.ahead.set(e/n,t/n)}searching(e){let t=this.search+=e,n=1.5*Math.sin(t*2.1)*(1-Q(t,2.4,3)),{x:r,y:i}=this.ahead,a=Math.cos(n),o=Math.sin(n),s=.95*(1-Q(t,2.6,3.2))+.12;this.neck.want.set((r*a-i*o)*s,(r*o+i*a)*s),this.back.want.set(0,0),t>3.2&&(this.search=-1)}haul(e,t,n,r){this.back.stiff=60,this.back.calm=10;let i=r?.42*Q(n,0,.7):-.16*Math.sin(n*Math.PI);this.back.want.set(e*i,t*i),r||this.neck.want.set(e*.5,t*.5)}halt(e,t,n){this.back.want.set(0,0),this.back.speed.x+=e*(n?5.4:2.8),this.back.speed.y+=t*(n?5.4:2.8)}pose({ux:e,uz:t},n){this.neck.want.set(e*n.neck,t*n.neck),this.back.want.set(e*n.back,t*n.back)}*hover(e){let t=this.reach(e.away*.97,e.tall+.5),n=this.stretch;this.set([24,9],[22,9]),this.pose(e,t),yield*Y(1,e=>{this.stretch=Z(n,t.stretch,Q(e))})}*rise({ux:e,uz:t},n){let r=this.stretch;this.set([46,8]),this.neck.want.set(e*1.5,t*1.5),this.back.want.set(e*.05,t*.05),yield*Y(n,e=>{this.stretch=Z(r,1,Q(e))})}*past(e,t){let{ux:n,uz:r}=e,i=X(1.1/t,1,2),a=this.stretch,o={...e,away:Math.min(e.away,1.55)},s=this.reach(o.away,e.tall+1.4),c=this.reach(o.away,e.tall+.6),l=[!1,!1];this.set([150*i*i,21*i],[130*i*i,20*i]),this.pose(o,s),yield*Y(t*.72,e=>{let t=Q(e,.3,.44)*(1-.75*Q(e,.62,.7))+.75*Q(e,.72,.8);this.stretch=Z(Z(a,s.stretch,Q(e,0,.3)),c.stretch,t),this.pose(o,{back:Z(s.back,c.back,t),neck:Z(s.neck,c.neck,t)}),[.46,.82].forEach((t,n)=>{e>=t&&!l[n]&&(l[n]=!0,this.smells(),this.cue?.(`sniff`))})});let u=this.stretch;this.neck.want.set(n*.35,r*.35),this.back.want.set(0,0),yield*Y(t*.28,e=>{this.stretch=Z(u,1,Q(e))})}smells(){}*pound(e,t){let{ux:n,uz:r}=e,i=this.reach(X(e.away,.7,1.5),.16),a=this.stretch;this.set([90,14],[80,14]),this.neck.want.set(-n*.5,-r*.5),this.back.want.set(-n*.42,-r*.42),yield*Y(t*.26,e=>{this.stretch=Z(a,1.12,Q(e))}),this.set([520,34],[520,34]),this.pose(e,i),yield*Y(.12,e=>{this.stretch=Z(1.12,i.stretch,e)}),this.cue?.(`pound`),yield*t3(t*.3),this.set([40,10],[36,10]),this.neck.want.set(n*1.1,r*1.1),this.back.want.set(0,0),yield*Y(Math.max(.05,t*.44-.12),e=>{this.stretch=Z(i.stretch,1,Q(e))})}*loom(e,t){let n=this.reach(e.away*.97,e.tall+.62),r=this.stretch,i=X(1.5/t,1,3);this.set([30*i*i,9.5*i],[26*i*i,9*i]),this.pose(e,n),yield*Y(t,e=>{this.stretch=Z(r,n.stretch,Q(e))})}*strike(e){let t=this.reach(e.away,e.tall+.1),n=this.stretch;this.set([420,30]),this.pose(e,t),yield*Y(.1,e=>{this.stretch=Z(n,t.stretch,e)})}stand(e,t){this.stretch=1,this.uVeil.value=this.raised=0,this.search=-1,this.neck.want.set(e*.9,t*.9),this.back.want.set(0,0),this.neck.jump(),this.back.jump()}calm(){this.set([12,5]),this.neck.want.set(0,.12)}limp(e){this.neck.want.set(0,0),this.back.want.set(0,0),this.neck.speed.set(e*5,0)}frame(e){this.shown=a3(this.shown,this.wantShown,5.5,e),Math.abs(this.shown-this.wantShown)<.01&&(this.shown=this.wantShown),this.uShown.value=this.shown,this.group.visible=this.shown>.02;let{value:t}=this.uVeil,n=this.shown<1||t>0;this.shade.visible=this.shown>.4&&t<.1,this.blob.material.opacity=this.shown*X(1-t*3),this.mesh.position.y=this.raised,this.material.alphaHash!==n&&(this.material.alphaHash=n,this.material.needsUpdate=!0),this.search>=0&&this.searching(e);for(let t=e;t>0;t-=1/120){let e=Math.min(t,1/120);this.back.frame(e),this.neck.frame(e)}if(!this.group.visible)return;this.bend(this.back.now.x,this.back.now.y,this.neck.now.x,this.neck.now.y,this.stretch);let r=this.mesh.geometry,i=r.getAttribute(`position`),a=r.getAttribute(`normal`),{high:o}=this.shape,s=i.array,c=a.array,{rest:l,restNormal:u,spine:d}=this,f=Eb,p=Math.cos(this.turn),m=Math.sin(this.turn);for(let e=0;e<s.length;e+=3){let t=l[e+1],n=Math.min(t/o*60,60),r=Math.min(59,n|0),i=n-r,a=d[r],h=d[r+1];for(let e=0;e<9;e++)f[e]=a.m[e]+(h.m[e]-a.m[e])*i;let g=l[e]*p+l[e+2]*m,_=l[e+2]*p-l[e]*m,v=Math.max(0,t-o);s[e]=a.x+(h.x-a.x)*i+f[0]*g+f[6]*_+f[1]*v,s[e+1]=a.y+(h.y-a.y)*i+f[3]*g+f[5]*_+f[4]*v,s[e+2]=a.z+(h.z-a.z)*i+f[2]*g+f[8]*_+f[7]*v;let y=u[e]*p+u[e+2]*m,b=u[e+1],x=u[e+2]*p-u[e]*m;c[e]=f[0]*y+f[1]*b+f[6]*x,c[e+1]=f[3]*y+f[4]*b+f[5]*x,c[e+2]=f[2]*y+f[7]*b+f[8]*x}i.needsUpdate=a.needsUpdate=!0}mouth(e){return e.copy(this.bend(this.back.now.x,this.back.now.y,this.neck.now.x,this.neck.now.y,this.stretch)).add(this.group.position).add({x:0,y:this.raised,z:0})}},Tb=new H,Eb=new Float32Array(9),e8=184,t8=72,n8=2.54,r8=3.29,i8=2.96,a8=.026,o8=.01,s8=.1,c8=2.42,l8=.29,u8=.7,d8=.19,f8=.55,p8=e=>{let t=X((e-n8)/.75);return Z(.066,.016,t)+.275*t**.55*(1-t)},m8=.85,h8=new H(1,0,0).applyAxisAngle(new H(0,0,1),m8),g8=new H(0,1,0).applyAxisAngle(new H(0,0,1),m8).applyAxisAngle(h8,.14),_8=new H().crossVectors(h8,g8),v8=.023/g8.y,y8=i8-v8,b8=i8+v8;function x8(e,t,n,r){let i=Math.cos(e),a=Math.sin(e),o=n*(g8.x*i+g8.z*a)/g8.y,s=n8,c=r8;for(let e=0;e<26;e++){let e=(s+c)/2;e+o*p8(e)<t?s=e:c=e}let l=(s+c)/2,u=p8(l);return r.set(i*u,l,a*u)}var S8=e=>e.x*h8.x+(e.y-i8)*h8.y+e.z*h8.z+s8,C8=e=>e.x*_8.x+(e.y-i8)*_8.y+e.z*_8.z,[w8,T8]=[-.005,.005].map(e=>{let t=new H,n=0;for(;S8(x8(n,i8,1,t))>0;)n+=e;return C8(t)*.97}),E8=e=>a8/2*Q(e,-.01,.09);function ex(e,t,n,r){let i=t<.5?-1:1,a=1-Math.abs(2*t-1),o=X(a/.4)*(Math.PI/2),s=X((a-.4)/.4),c=X((a-.8)/.2)*(Math.PI/2),l=E8(S8(x8(e,i8,1,n)));x8(e,i8+i*(l*Math.cos(c)+o8*(1-Math.sin(o)))/g8.y,1,n);let u=S8(n),d=Q(u,0,.05);if(r.set(Q(a,.22,.46)*d,Math.sin(X(a/.44)*Math.PI)**2*d),u<=0)return;let f=C8(n);n.addScaledVector(h8,s>0?-Z(Math.min(o8,u),u,s)-l*Math.sin(c):-Math.min(o8*(1-Math.cos(o)),u)).addScaledVector(_8,(X(f,w8,T8)-f)*s)}function tx(e,t){let n=S8(e),r=e.x*g8.x+(e.y-i8)*g8.y+e.z*g8.z,i=Math.sin(X(r/(1e-4+E8(n)+2.2*Math.max(0,-n)),-1,1)*(Math.PI/2));return t*i*(i>0?.6:.4*Q(e.y,2.56,2.9))}function nx(e,t){let n=e.dot(h8),r=e.dot(g8),i=e.dot(_8),a=Math.cos(t),o=Math.sin(t);return e.set(0,0,0).addScaledVector(h8,n*a-r*o).addScaledVector(g8,n*o+r*a).addScaledVector(_8,i)}var rx=[[0,0,0],[.375,0,0],[.396,.025,0],[.399,.085,0],[.372,.135,0],[.335,.15,0],[.349,.176,0],[.347,.216,0],[.296,.256,0],[.262,.276,0],[.274,.3,0],[.26,.338,0],[.19,.46,0],[.146,.64,0],[.117,.9,0],[.1,1.25,0],[.088,1.65,0],[.081,2,0],[.08,2.24,0],[.094,2.3,0],[.166,2.328,0],[.183,2.355,0],[.167,2.384,0],[.108,2.405,0],[.112,2.428,0],[.138,2.446,0],[.138,2.468,0],[.098,2.488,0],[.072,2.514,0],...[.02,.06,.14,.25,.36,.46].map(e=>{let t=Z(n8,r8,e);return[p8(t),t,0]}),[p8(y8),y8,0],[p8(i8),i8,.05],[p8(i8),i8,f8/2],[p8(i8),i8,.5],[p8(b8),b8,f8],...[.68,.76,.85,.93,.98].map(e=>{let t=Z(n8,r8,e);return[p8(t),t,f8]}),[.0165,3.294,f8],[.024,3.303,f8],[.028,3.317,f8],[.0245,3.332,f8],[.014,3.342,f8],[0,3.3455,f8]];function ix(e,t,n){let r=e.map((e,r)=>2*(e+n[r]-2*t[r]));return[e,e.map((e,t)=>n[t]-e-r[t]),r]}var ax=class extends wb{gap=1.06;wide=.38;slit=0;want=0;quick=6;hold=0;breath=0;drawn=-1;wantTurn=0;spin=0;tremble=0;time=0;drops=!0;uEdge;head;foot=new vo;from;places;normals;constructor(){let e=[],t=new V,n={value:0};super({name:`bishop`,profile:rx,rows:e8,around:t8,coarse:3,fine:e=>e>2.27&&e<2.53?4.2:e>r8?8:e>i8&&e<3.12?4.4:e>n8?2.6:e>1.25?2.4:e<.4?2.5:.8,high:3,low:[.3,1.3],upper:[1.3,2.32],mouth:2.97,blob:.62,carve:(n,r,i)=>{let a=n-Math.PI,o=r.z/f8;t.set(0,0),o>.002&&o<.998?ex(a,o,i,t):r.y>n8&&r.y<r8?x8(a,o>.5?Math.max(b8,r.y):Math.min(y8,r.y),X(o>.5?(3.27-r.y)/(3.27-b8):(r.y-n8-.02)/(y8-n8-.02)),i):i.set(Math.cos(a)*r.x,r.y,Math.sin(a)*r.x),e.push(t.x,t.y),i.set(-i.x,i.y,-i.z)},skin:{uniforms:{uEdge:n},vertexHead:`attribute vec2 cut; varying vec2 vCut;`,vertex:`vCut = cut;`,head:`varying vec2 vCut; uniform float uEdge;`,light:`
          vec3 bWay = uCandle + vec3(0.0, 0.1, 0.0) - vAt;
          float bTo = 0.35 + 0.65 * max(0.0, dot(normal, normalize((viewMatrix * vec4(bWay, 0.0)).xyz)));
          outgoingLight *= (1.0 - vCut.x) * (1.0 - vCut.x);
          outgoingLight += vec3(1.0, 0.47, 0.16) * uCandleGlow * vCut.y * bTo * 0.12 / (0.08 + dot(bWay, bWay));
          outgoingLight += vec3(1.0, 0.50, 0.19) * uEdge * vCut.y * 1.1;
          if (vCut.x > 0.0) outgoingLight -= 0.9 * vCut.x * air(vec3(0.0), vAt);`}}),this.uEdge=n;let{rest:r}=this,i=0;for(;r[i+1]<n8;)i+=219;this.from=i,this.head=this.mesh.geometry.getAttribute(`uv`).getY(i/3);let a=new H,o=new H,s=this.mesh.geometry,c=s.getAttribute(`position`).array,l=[],u=[];for(let t of[l8,l8/2,0]){for(let e=i;e<c.length;e+=3){let n=tx(a.set(-r[e],r[e+1],-r[e+2]),t);a.y-=i8,nx(a.addScaledVector(h8,s8),n).addScaledVector(h8,-.1),c[e]=-a.x,c[e+1]=a.y+i8,c[e+2]=-a.z}this.smoothNormals(s),this.weld(i);for(let n=i,s=this.restNormal;n<c.length;n+=3){a.set(-r[n],r[n+1],-r[n+2]);let i=(1-Q(Math.abs(S8(a)),.03,.08))*(1-X(e[n/3*2]+e[n/3*2+1])),c=Math.hypot(a.x,a.z);i<=0||a.y>r8||(nx(o.set(a.x/c,(p8(a.y-1e-4)-p8(a.y+1e-4))/2e-4,a.z/c).normalize(),tx(a,t)),o.set(Z(s[n],-o.x,i),Z(s[n+1],o.y,i),Z(s[n+2],-o.z,i)).normalize().toArray(s,n))}l.unshift(c.slice(i)),u.unshift(this.restNormal.slice(i))}s.setAttribute(`cut`,new G(e,2));let d=s.getAttribute(`uv`),f=i/3;for(let e=f,t=d.getY(f);e<d.count;e++)d.setY(e,t+(r[e*3+1]-n8)*.3);this.places=ix(l[0],l[1],l[2]),this.normals=ix(u[0],u[1],u[2])}weld(e){let{rest:t,restNormal:n}=this,r=t.length-219,i=new H;for(let a=0;a<219;a+=3)for(let o=e+a,s=o;o<=r+a;o=s){for(i.set(0,0,0),s=o;s<=r+a&&Math.hypot(t[s]-t[o],t[s+1]-t[o+1],t[s+2]-t[o+2])<1e-5;s+=219)i.add(ox.set(n[s],n[s+1],n[s+2]));i.normalize();for(let e=o;e<s;e+=219)n[e]=i.x,n[e+1]=i.y,n[e+2]=i.z}i.set(0,0,0);for(let e=r;e<t.length;e+=3)i.add(ox.set(n[e],n[e+1],n[e+2]));i.normalize();for(let e=r;e<t.length;e+=3)n[e]=i.x,n[e+1]=i.y,n[e+2]=i.z}part(e,t,n=0){this.want=e,this.quick=t,this.hold=n,this.breath=0}lower(e){this.raised=2.2*(1-e),this.uVeil.value=this.head*(1-Q(e,.55,1))}shut(){this.part(0,30),this.slit=0}face(e,t){(e||t)&&(this.wantTurn=Math.atan2(t,-e))}show(){this.face(-.94,.34)}look(e,t,n,r){super.look(e,t,n,r),this.face(this.neck.want.x,this.neck.want.y),this.wantTurn+=u8}reset(){super.reset(),this.shut(),this.tremble=this.spin=this.uEdge.value=0,this.show(),this.turn=this.wantTurn}hear(e,t){super.hear(e,t),this.set([190,13]),this.tremble=1,this.part(.4,14,.5)}listen(e,t){super.listen(e,t),this.set([60,8])}forget(){super.forget(),this.show()}sniff(e,t){super.sniff(e,t),this.set([60,8.5]),this.part(.55,3.5,1.3)}fidget(){let e=(Math.random()*1.3-.15)*Math.PI,t=.3+Math.random()*.55;return this.set([130,12]),this.neck.want.set(Math.cos(e)*t,Math.sin(e)*t),this.face(this.neck.want.x,this.neck.want.y),this.wantTurn+=u8,this.part(.4+Math.random()*.2,6,.5),this.tremble=.7,Math.random()<.6}gait(e,t){return t?Q(e)*.6+.4*e**1.6:Q(e)}haul(e,t,n,r){this.set([30,4],[27,2.7]),this.back.want.set(0,0);let i=(r?.75:.4)*Q(n,0,.5);this.neck.want.set(e*i,t*i),this.face(e,t)}halt(e,t,n){this.tremble=n?.9:.4}smells(){this.part(.75,14,.2)}reach(e,t,n=c8){return this.arch(e,t,n)}hang({ux:e,uz:t,away:n},r,i=c8){let a=this.reach(n,r,i);return this.neck.want.set(e*a.neck,t*a.neck),this.back.want.set(e*a.back,t*a.back),this.face(e,t),a}*hover(e){let t=this.stretch,n=this.hang(e,e.tall+.74);this.set([40,10.5],[32,10]),this.tremble=.8;let r=!1;yield*Y(1,e=>{this.stretch=Z(t,n.stretch,Q(e,0,.8)),e>.4&&!r&&(r=!0,this.part(.5,3.2),this.cue?.(`open`))}),this.breath=.07}*rise(e,t){this.part(0,30),this.cue?.(`shut`),this.tremble=.9,yield*super.rise(e,t),this.show()}*loom(e,t){let n=this.stretch,r=this.hang(e,e.tall+.76);this.set([44,11],[34,10]),this.tremble=1;let i=!1;yield*Y(t,e=>{this.stretch=Z(n,r.stretch,Q(e,0,.7)),e>.27&&!i&&(i=!0,this.cue?.(`open`)),this.part(Q(e,.25,.88),16)})}*appear(e,t){let{group:n,uVeil:r,uEdge:i}=this,a=e.x-n.position.x,o=e.z-n.position.z,s=Math.hypot(a,o)||1,c=a/s,l=o/s,u=new Set,d=(e,t,n,r=()=>{})=>{e>=t&&!u.has(n)&&(u.add(n),r(),this.cue?.(n))};this.neck.want.set(0,0),this.back.want.set(0,0),this.neck.jump(),this.back.jump(),this.show(),this.turn=this.wantTurn,this.set([60,12],[46,11]),this.shut(),this.wantShown=1,yield*Y(t,t=>{d(t,0,`come`),d(t,.36,`open`,()=>{this.part(1.15,9),this.tremble=.5}),d(t,.46,`breath`),d(t,.76,`shut`,()=>{this.part(0,26),this.tremble=1});let n=Q(t,0,.36),a=Q(t,.46,.6)*(1-Q(t,.73,.78)),o=Q(t,.6,.9);this.raised=2.4*(1-n),r.value=this.head*(1-o),i.value=Q(t,.02,.2)*(1-Q(t,.8,1))*(1.3+1.2*a),e.pull(a),a>0&&(this.breath=.12*a);let s=.62*Q(t,.3,.6);this.neck.want.set(c*s,l*s)}),this.raised=r.value=i.value=0,e.pull(0)}*take(e,t){let{act:n}=e.pawn,r=this.stretch,i=this.hang(e,e.tall+.76),a=X(1.05/(t*.5),1,2),o=new H,s=new H;this.set([52*a*a,12*a],[42*a*a,11*a]),this.tremble=1;let c=!1;yield*Y(t*.5,t=>{this.stretch=Z(r,i.stretch,Q(t,0,.7)),t>.2&&!c&&(c=!0,this.cue?.(`open`)),this.part(Q(t,.2,.8),18),e.fear(Q(t,.1,.85))}),e.fear(1),yield*t3(t*.08),yield*this.strike(e),e.out(),yield*t3(t*.05),this.cue?.(`rise`),this.mouth(o);let l={back:this.back.want.clone(),neck:this.neck.want.clone(),stretch:this.stretch},u=this.hang({...e,away:e.away*.72},e.tall+1.75,2.05),d=this.back.want.clone(),f=this.neck.want.clone();this.set([90*a,15*a],[90*a,15*a]),yield*Y(t*.31,t=>{let r=Q(t,0,.92),i=.05*Math.sin(t*34)*(1-t);this.neck.want.lerpVectors(l.neck,f,r),this.back.want.lerpVectors(l.back,d,r),this.stretch=Z(l.stretch,u.stretch,r),this.mouth(s).sub(o),n.sx=s.x,n.sz=s.z,n.y=Math.max(0,s.y),n.q=-.1*r,n.wx=e.uz*.34*Math.sin(t*11)*r+i,n.wz=-e.ux*.34*Math.sin(t*11)*r,e.dim(1-.94*Q(t,.62,1))})}*strike(e){let t=this.stretch,n=this.slit,r=this.hang(e,e.tall+.32);this.set([460,32],[460,32]);let i=!1;yield*Y(.13,e=>{this.stretch=Z(t,r.stretch,e),this.part(0,30),this.slit=n*(1-Q(e,.1,.8)),e>.6&&!i&&(i=!0,this.cue?.(`shut`))})}stand(e,t){super.stand(e,t),this.shut(),this.tremble=this.spin=0,this.face(e,t),this.turn=this.wantTurn}calm(){super.calm(),this.part(0,30),this.show()}limp(e){super.limp(e),this.part(.55,5)}frame(e){this.time+=e,this.hold>0&&(this.hold-=e)<=0&&this.part(0,30);let t=this.want+this.breath*Math.sin(this.time*2.6);for(this.slit=t+(this.slit-t)*Math.exp(-this.quick*e),Math.abs(this.slit-t)<.002&&(this.slit=t);this.wantTurn-this.turn>Math.PI;)this.turn+=Math.PI*2;for(;this.wantTurn-this.turn<-Math.PI;)this.turn-=Math.PI*2;for(let t=e;t>0;t-=1/120){let e=Math.min(t,1/120);this.spin+=((this.wantTurn-this.turn)*110-this.spin*19)*e,this.turn+=this.spin*e}if(this.tremble*=Math.exp(-3*e),e>0){let{x:t,z:n}=this.group.position,r=(t-this.foot.x)/e,i=(n-this.foot.y)/e;Math.hypot(t-this.foot.x,n-this.foot.y)>.9?this.foot.set(t,n,0,0):(this.back.speed.x-=(r-this.foot.z)*d8,this.back.speed.y-=(i-this.foot.w)*d8,this.neck.speed.x-=(r-this.foot.z)*d8*.7,this.neck.speed.y-=(i-this.foot.w)*d8*.7,this.foot.set(t,n,r,i))}this.neck.speed.x+=Math.sin(this.time*57)*this.tremble*42*e,this.neck.speed.y+=Math.cos(this.time*49)*this.tremble*42*e,this.slit!==this.drawn&&this.draw(),super.frame(e)}draw(){let e=X(this.slit),{rest:t,restNormal:n,from:r}=this,[i,a,o]=this.places,[s,c,l]=this.normals;this.drawn=this.slit;for(let u=0;u<i.length;u++)t[r+u]=i[u]+e*(a[u]+e*o[u]),n[r+u]=s[u]+e*(c[u]+e*l[u])}},ox=new H,sx=4,cx=5,lx=(e,t=.2,n=.8)=>Q(e,0,t)*(1-Q(e,n,1)),ux=e=>e.mate&&Math.abs(e.mate.ux)>.2?Math.sign(e.mate.ux):e.door.ux<0?-1:1,dx={0:{seconds:2.6,pose:e=>{let t=Math.min(3,Math.floor(e*4)),n=Math.sin(Math.PI*X((e*4-t)*1.25))**2,r=-1.15+t*.77,i=lx(e,.08,.92);return{nx:Math.sin(r)*(.3+.55*n)*i,nz:-Math.cos(r)*(.1+.6*n)*i,wx:Math.sin(r)*.12*i,q:(.34*n-.08)*i}}},1:{seconds:2.4,pose:(e,t)=>{let n=lx(e,.22,.75),r=t.mate??t.door;return{wx:r.ux*.46*n,wz:r.uz*.46*n,nx:r.ux*.3*n,nz:r.uz*.3*n,sx:r.ux*.14*n,sz:r.uz*.14*n}}},2:{seconds:2.4,pose:e=>{let t=lx(e,.12,.7),n=Math.sin(e*95)*.05*t;return{q:.42*t,nz:.35*t,nx:n,wx:-n}}},3:{seconds:2.8,pose:(e,t)=>{let n=lx(e,.25,.8);return{q:-.2*n,nx:t.door.ux*.55*n,nz:t.door.uz*.4*n,wx:t.door.ux*.16*n,wz:t.door.uz*.2*n}}},4:{seconds:3,pose:(e,{others:t})=>{if(!t.length)return{nz:.6*lx(e)};let n=t.length,r=t[Math.min(n-1,Math.floor(e*n))],i=lx(e,.1,.9);return{nx:r.ux*.72*i,nz:r.uz*.6*i,wx:r.ux*.22*i,wz:r.uz*.2*i,q:-.05*i}}},5:{seconds:2.8,pose:(e,t)=>{let n=lx(e,.18,.82),r=Math.sin(e*Math.PI*4);return{q:-.3*n,y:.09*n,wx:(.24*r+t.door.ux*.1)*n,wz:t.door.uz*.14*n,nx:-.2*r*n,nz:t.door.uz*.3*n}}},6:{seconds:2.8,pose:(e,t)=>{let n=lx(e,.14,.84),r=ux(t);return{nx:r*1.05*n,wx:-r*.32*n,q:.05*n}}},7:{seconds:3.2,pose:(e,t)=>{let n=lx(e,.2,.82),r=Q(e,.45,.52)*(1-Q(e,.66,.73)),i=t.mate&&t.mate.d<1.6?t.mate:null,a=i?.ux??0,o=i?.uz??0;return{sx:a*.58*n,sz:(o*.2+.42)*n,q:(.36-.3*r)*n,wx:-a*.4*r,nx:-a*.3*r,nz:.2*(n-r)}}}},fx=class{hall;looks=Array.from({length:8},()=>null);who=-1;since=0;last=-1;next=sx;time=0;flinches=[];breathless=-1;draught=new V;constructor(e){this.hall=e}reset(){this.looks.fill(null),this.breathless=-1,this.flinches=[],this.who=this.last=-1,this.next=this.time+sx,this.draught.set(0,0)}place(e){return this.hall.pawns[e].group.position}way(e,t,n){let r=this.place(e),i=t-r.x,a=n-r.z,o=Math.hypot(i,a);return{ux:i/(o||1),uz:a/(o||1),d:o}}hear(e,t,n,r=-1){let{alive:i,sound:a}=this.hall,o=0;for(let s of[...i].sort((n,r)=>this.way(n,e,t).d-this.way(r,e,t).d)){let i=this.way(s,e,t);if(s===r||i.d<.3||!n&&i.d>2.6)continue;let c=.03+i.d*.07+s%3*.025;this.turn(s,e,t,n?1:.6,c,n?1.05:.6),n&&i.d<2.3&&(this.flinches.push({i:s,at:this.time+c,dx:-i.ux,dz:-i.uz,hard:1-i.d*.25}),o++<2&&a?.flinch(this.place(s).x,this.place(s).z,c))}}turn(e,t,n,r,i,a,o=!1){this.looks[e]={x:t,z:n,k:r,from:this.time+i,to:this.time+i+a,bow:o}}glance(e,t,n){this.hall.alive.filter(e=>!this.looks[e]&&e!==this.who).sort(()=>Math.random()-.5).slice(0,n).forEach((n,r)=>{this.turn(n,e,t,.95,.05+r*.16,.85+.2*Math.random())})}mourn(e,t){let{alive:n,sound:r}=this.hall,i=n.reduce((n,r)=>n<0||this.way(r,e,t).d<this.way(n,e,t).d?r:n,-1);for(let r of n)this.turn(r,e,t,r===i?1:.85,.15+this.way(r,e,t).d*.06,r===i?2.1:1.5,r===i);i>=0&&r?.bow(this.place(i).x,this.place(i).z)}touch(e,t){let n=this.place(e),r=this.place(t);this.turn(e,r.x,r.z,1.5,0,.7),this.turn(t,n.x,n.z,.5,.3,.45),this.hall.pawns[e].jolt({sx:(r.x-n.x)*2.6,sz:(r.z-n.z)*2.6})}gesture(e){this.who=this.last=e,this.since=this.time;let{x:t,z:n}=this.place(e);this.hall.sound?.stir(t,n)}scene(e){let t=this.hall.alive.filter(t=>t!==e).map(t=>{let n=this.place(t);return this.way(e,n.x,n.z)}).sort((e,t)=>e.d-t.d),n=t[0]&&t[0].d<1.6?t[0]:null,r=t.filter(e=>e.ux<-.1),i=t.filter(e=>e.ux>.1);return{door:this.way(e,0,v4.z),mate:n,others:[r[0],i[0],r.at(-1),i.at(-1)].filter((e,t,n)=>!!e&&n.indexOf(e)===t)}}idle(){let{hall:e}=this;if(this.who>=0&&(!e.calm||this.who===e.selected||!e.alive.includes(this.who)||this.time-this.since>dx[this.who].seconds)&&(this.who=-1,this.next=this.time+sx+Math.random()*cx),this.who>=0||!e.calm||this.time<this.next)return;let t=e.alive.filter(t=>t!==e.selected&&t!==this.last&&!e.pawns[t].afraid&&!e.pawns[t].leans&&this.near(t)>3.5);t.length?this.gesture(t[Math.floor(Math.random()*t.length)]):this.next=this.time+1}near(e){let{x:t,z:n,shown:r}=this.hall.beast,i=this.place(e);return r>.4?Math.max(Math.abs(i.x-t),Math.abs(i.z-n)):99}frame(e,t){let{hall:n}=this,{beast:r}=n;this.time+=e,this.idle();for(let e of this.flinches)e.at<=this.time&&n.alive.includes(e.i)&&n.pawns[e.i].jolt({q:4.2*e.hard,wx:e.dx*3.4*e.hard,wz:e.dz*3.4*e.hard,y:.9*e.hard});this.flinches=this.flinches.filter(e=>e.at>this.time);let i=0,a=0;n.pawns.forEach((e,o)=>{let{want:s}=e;if(o===this.breathless){Object.assign(s,px,{q:.16});return}if(Object.assign(s,px),!n.alive.includes(o))return;let c=this.near(o),l=c<9?r.shown:0;if(l){let n=this.way(o,r.x,r.z),u=Q(3.7-c)*l,d=Q(2.7-c)*l,f=+!!e.afraid,p=-(.3*u+.06*d+.08*f),m=-.22*u+.1*d;if(m6(s,{wx:n.ux*p,wz:n.uz*p,nx:n.ux*m,nz:n.uz*m,q:.2*d+.22*f}),o===t){let e=X(1.25-c*.22)*l*(1+.5*f);i=-n.ux*e,a=-n.uz*e*(n.uz<0?.55:1)}}let u=this.looks[o];if(u&&this.time>u.to)this.looks[o]=null;else if(u&&this.time>=u.from){let e=this.way(o,u.x,u.z);m6(s,u.bow?{nx:e.ux*1.05,nz:e.uz*1.05,wx:e.ux*.42,wz:e.uz*.42,q:.1}:{nx:e.ux*.6,nz:e.uz*.6,wx:e.ux*.24,wz:e.uz*.24},u.k)}else o===this.who&&m6(s,dx[o].pose(X((this.time-this.since)/dx[o].seconds),this.scene(o)))}),this.draught.set(a3(this.draught.x,i,7,e),a3(this.draught.y,a,7,e))}},px=p6(),mx=new Tm(1,1).rotateX(-Math.PI/2),hx=`varying vec2 vP; uniform float uSize; void main() { vP = position.xz * uSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,gx=[`M36 47C36 27 49 14 66 14C83 14 96 28 96 46C96 65 79 70 75 84C71 98 64 105 54 103C46 101 42 95 41 89`,`M52 47C52 36 58 30 66 30C75 30 80 37 80 46C80 56 68 59 64 68`];function _x(e){let t=Object.assign(document.createElement(`canvas`),{width:128,height:128}),n=t.getContext(`2d`),[r,i]=[new Path2D(gx[0]),new Path2D(gx[1])];n.lineCap=n.lineJoin=`round`;let a=(e,t,r)=>{n.strokeStyle=t,n.lineWidth=r,n.stroke(e)},o=new Path2D(`M22 106L106 22`);for(let t of e?[r,i,o]:[r,i])a(t,`#05070ccc`,21);for(let t of[r,i])a(t,e?`#a9bbd6`:`#ffd08a`,9);e&&(a(o,`#05070c`,21),a(o,`#a9bbd6`,9));let s=new of(t);return s.colorSpace=Ci,s.anisotropy=4,s}var vx=.36,yx=23,bx=.5,xx=.55,Sx=class{group=new ws;threads=[];rings=[];ears=[];memory=[];doom=[];own=[];uOwn={value:new W};calls=[];foot;waves=[];constructor(){for(let e=0;e<16;e++){let e={value:0},t={value:1},n={value:9},r=new K(mx,e3(`thread`,{uLevel:e,uLong:t,uSpark:n},`
        varying vec2 vP; uniform float uLong; void main() { vP = vec2((position.x + 0.5) * uLong, position.z * 0.22); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,`
        varying vec2 vP; uniform float uLevel, uLong, uSpark;
        void main() {
          float w = max(fwidth(vP.y) * 0.7, 0.006), line = 1.0 - smoothstep(w * 0.55, w * 1.5, abs(vP.y)), halo = exp(-abs(vP.y) * 42.0);
          float ends = smoothstep(0.16, 0.34, vP.x) * smoothstep(0.16, 0.34, uLong - vP.x), run = 0.78 + 0.22 * sin(vP.x * 7.0 - uTime * 2.2);
          gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * (line * 0.11 + halo * 0.018) * ends * run * uLevel, 1.0);
          float x = vP.x - uSpark * uLong, tail = exp(-abs(x) * (x > 0.0 ? 26.0 : 5.5)), body = exp(-abs(vP.y) * 46.0) * tail + exp(-dot(vec2(x, vP.y), vec2(x, vP.y)) * 420.0) * 1.3;
          gl_FragColor.rgb += vec3(1.0, 0.78, 0.42) * body * 1.5 * step(uSpark, 1.0);
        }`));r.renderOrder=2,r.visible=!1,this.group.add(r),this.threads.push({mesh:r,level:e,spark:n,long:t,want:0,key:``})}let e=`
      varying vec2 vP; uniform float uLevel, uR, uLoud, uHot, uRed;
      float line(float r, float at, float w) { float a = max(fwidth(r), 0.001); return 1.0 - smoothstep(w, w + a * 1.4, abs(r - at)); }
      void main() {
        float r = length(vP), w = 0.006 + 0.008 * uHot, c = line(r, uR, w) + exp(-abs(r - uR) * 22.0) * (0.10 + 0.22 * uHot);
        float t = fract(uTime * 0.42);
        c += uLoud * line(r, uR + t * 0.85, w * 0.6) * 0.8 * (1.0 - t);
        c += (1.0 - smoothstep(0.0, uR, r)) * (0.035 + 0.12 * uHot);
        gl_FragColor = vec4(mix(mix(vec3(1.0, 0.88, 0.66), vec3(1.0, 0.74, 0.42), uHot), vec3(1.0, 0.07, 0.02), uRed) * c * uLevel * (0.12 + 0.26 * uHot) * (1.0 + 1.6 * uRed), 1.0);
      }`;for(let t=0;t<4;t++){let t={uLevel:{value:0},uR:{value:.24},uLoud:{value:0},uHot:{value:0},uRed:{value:0}},n=new K(mx,e3(`ring`,{...t,uSize:{value:2.8}},hx,e)),r=e3(`ring`,{...t,uLevel:{value:0},uSize:{value:2.8}},hx,e),i=new K(mx,r);r.depthFunc=6;for(let e of[n,i])e.scale.setScalar(2.8),e.renderOrder=3,e.visible=!1,this.group.add(e);this.rings.push({mesh:n,ghost:i,u:t,want:0,hot:0,red:0,move:null})}let t={hears:_x(!1),deaf:_x(!0)};for(let e=0;e<4;e++){let e=new Cu(new lu({map:t.hears,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}));e.renderOrder=6,e.visible=!1,this.group.add(e),this.ears.push({sprite:e,pictures:t,want:0})}let n=(e,t,n,r,i={})=>{let a={value:0},o=new K(mx,e3(e,{...i,uLevel:a,uSize:{value:1.3}},hx,r));return o.scale.setScalar(1.3),o.position.y=t,o.renderOrder=n,o.visible=!1,this.group.add(o),{mesh:o,level:a,want:0}};for(let e=0;e<2;e++)this.memory.push(n(`memory`,.0085,2,`
      varying vec2 vP; uniform float uLevel;
      void main() {
        float t = fract(uTime * 0.72), beat = exp(-pow((t - 0.14) * 11.0, 2.0)) + 0.62 * exp(-pow((t - 0.38) * 11.0, 2.0));
        vec2 q = abs(vP) - vec2(0.33 + 0.035 * beat);
        float e = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.10, a = max(fwidth(e), 0.001);
        float line = 1.0 - smoothstep(0.010, 0.010 + a * 1.5, abs(e)), halo = exp(-abs(e) * 15.0), body = 1.0 - smoothstep(-0.30, 0.02, e);
        gl_FragColor = vec4(vec3(0.34, 0.68, 1.0) * (line * (0.16 + 0.42 * beat) + halo * (0.035 + 0.17 * beat) + body * (0.012 + 0.05 * beat)) * uLevel, 1.0);
      }`));let r=`
      varying vec2 vP; uniform float uLevel;
      void main() {
        float r = length(vP), n = texture2D(uNoise, vP * 0.35 + uTime * 0.02).r, live = 0.72 + 0.20 * sin(uTime * 2.3) + 0.5 * (n - 0.5), a = max(fwidth(r), 0.001);
        float line = 1.0 - smoothstep(0.012, 0.012 + a * 1.5, abs(r - 0.37)), halo = exp(-abs(r - 0.37) * 13.0), body = 1.0 - smoothstep(0.1, 0.40, r);
        gl_FragColor = vec4(vec3(1.0, 0.075, 0.018) * (line * 0.62 + halo * 0.42 + body * 0.25) * live * uLevel, 1.0);
      }`;for(let e=0;e<8;e++){let e=n(`doom`,.0105,3,r),t=e3(`doom`,{uLevel:e.level,uSize:{value:1.3}},hx,r),i=new K(mx,t);t.depthFunc=6,i.renderOrder=3,e.mesh.add(i),this.doom.push(e)}for(let e=0;e<7;e++){let e={value:0};this.calls.push({...n(`call`,.012,3,`
      varying vec2 vP; uniform float uLevel, uHot;
      void main() {
        float r = length(vP), a = max(fwidth(r), 0.001), t = fract(uTime * 0.45), c = (1.0 - smoothstep(0.008, 0.008 + a * 1.5, abs(r - 0.40))) * (0.55 + 0.6 * uHot);
        for (int i = 0; i < 2; i++) { float k = clamp((t - float(i) * 0.16) * 2.4, 0.0, 1.0); c += (1.0 - smoothstep(0.006, 0.006 + a * 1.5, abs(r - 0.40 - k * 0.2))) * (1.0 - k) * step(0.001, k); }
        c += exp(-abs(r - 0.40) * 18.0) * (0.10 + 0.3 * uHot) + (1.0 - smoothstep(0.0, 0.42, r)) * (0.05 + 0.14 * uHot);
        gl_FragColor = vec4(vec3(1.0, 0.84, 0.58) * c * uLevel * (0.24 + 0.2 * uHot), 1.0);
      }`,{uHot:e}),uHot:e,hot:0})}for(let e=0;e<8;e++)this.own.push(n(`own`,.0105,3,`
      varying vec2 vP; uniform float uLevel; uniform vec3 uOwn;
      void main() { float r = length(vP), a = max(fwidth(r), 0.001); gl_FragColor = vec4(uOwn * ((1.0 - smoothstep(0.014, 0.014 + a * 1.5, abs(r - 0.335))) * 0.26 + exp(-abs(r - 0.335) * 20.0) * 0.04) * uLevel, 1.0); }`,{uOwn:this.uOwn}));let i={uLevel:{value:0}};this.foot={u:i,want:0,mesh:new K(mx,e3(`foot`,{...i,uSize:{value:1}},hx,`
      varying vec2 vP; uniform float uLevel;
      void main() { float r = length(vP), a = max(fwidth(r), 0.001), c = 1.0 - smoothstep(0.005, 0.005 + a * 1.4, abs(r - 0.34)); gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * (c * 0.10 + exp(-abs(r - 0.34) * 26.0) * 0.03) * uLevel, 1.0); }`))},this.foot.mesh.position.y=.011,this.foot.mesh.renderOrder=3,this.group.add(this.foot.mesh);for(let e=0;e<4;e++){let e={value:1},t={value:0},n=new K(mx,e3(`wave`,{uAge:e,uLoud:t,uSize:{value:26}},hx,`
        varying vec2 vP; uniform float uAge, uLoud;
        void main() {
          float r = length(vP), far = mix(2.6, 12.0, uLoud), front = far * (1.0 - pow(1.0 - uAge, 1.8)), c = 0.0, w = mix(0.012, 0.03, uLoud);
          for (int i = 0; i < 3; i++) { float at = front - float(i) * mix(0.16, 0.55, uLoud); if (at > 0.0) c += (1.0 - smoothstep(w, w + max(fwidth(r), 0.02) * 1.5, abs(r - at))) * (1.0 - float(i) * 0.3); }
          gl_FragColor = vec4(vec3(1.0, 0.85, 0.62) * c * pow(1.0 - uAge, 1.5) * mix(0.35, 0.8, uLoud), 1.0);
        }`));n.scale.setScalar(26),n.position.y=.007,n.renderOrder=2,n.visible=!1,this.group.add(n),this.waves.push({mesh:n,uAge:e,uLoud:t,age:1,long:1})}}setThreads(e){for(let t of this.threads)e.some(e=>e.key===t.key)||(t.want=0);for(let t of e){let e=this.threads.find(e=>e.key===t.key);if(!e){if(!(e=this.threads.find(e=>e.level.value===0&&e.want===0)??this.threads.find(e=>e.want===0)))continue;e.key=t.key,e.level.value=0,e.spark.value=9;let n=t.x1-t.x0,r=t.z1-t.z0,i=Math.hypot(n,r);e.long.value=i,e.mesh.scale.set(i,1,.22),e.mesh.position.set((t.x0+t.x1)/2,.009,(t.z0+t.z1)/2),e.mesh.rotation.y=-Math.atan2(r,n)}e.want=t.dim?.14:1}}spark(e,t){let n=this.threads.find(n=>n.want&&n.key.startsWith(`${e} ${t} `));n&&(n.spark.value=-.14/xx)}setRings(e,t,n,r){this.rings.forEach((i,a)=>{let o=e[a]??null;if(o){(i.move?.to!==o.to||i.move.pawn!==o.pawn)&&(i.u.uLevel.value=0,i.u.uHot.value=0),i.move=o,i.u.uR.value=o.kind===`quiet`?.2:o.kind===`loud`?.35:o.kind===`stand`?.3:.47,i.want===0&&(i.u.uRed.value=+!!r[a]),i.red=+!!r[a],i.u.uLoud.value=+(o.kind===`loud`);for(let e of[i.mesh,i.ghost])e.position.set(t6(o.to),.012,n6(o.to))}let{sprite:s,pictures:c}=this.ears[a],l=o&&(o.kind===`quiet`||o.kind===`loud`)?n[a]:null;if(o&&l){let e=c[l===`deaf`?`deaf`:`hears`],t=t6(o.to)+(o.kind===`loud`?.46:.37),n=n6(o.to)+.13;(s.material.map!==e||s.position.x!==t||s.position.z!==n)&&(s.material.opacity=0),s.material.map=e,s.position.set(t,.12,n)}this.ears[a].want=l===null?0:l===`maybe`?bx:1,i.want=+!!o,i.hot=o&&t&&t.to===o.to&&t.pawn===o.pawn?1:0})}setFoot(e,t,n){n&&this.foot.mesh.position.set(e,.011,t),this.foot.want=+!!n}setMemory(e){let t=t=>!!e&&t.mesh.position.x===e.x&&t.mesh.position.z===e.z;if(e&&!this.memory.some(e=>e.want&&t(e))){let n=this.memory.find(t)??this.memory.reduce((e,t)=>e.want>t.want||e.want===t.want&&e.level.value>t.level.value?t:e);t(n)||(n.level.value=0),n.mesh.position.set(e.x,n.mesh.position.y,e.z)}for(let e of this.memory)e.want=+!!t(e)}setOwn(e,t){this.uOwn.value.set(t),this.own.forEach((t,n)=>{let r=e[n];r&&t.mesh.position.set(r.x,t.mesh.position.y,r.z),t.want=+!!r})}setCalls(e){this.calls.forEach((t,n)=>{let r=e[n];r&&((t.mesh.position.x!==r.x||t.mesh.position.z!==r.z)&&(t.level.value=0),t.mesh.position.set(r.x,t.mesh.position.y,r.z)),t.want=+!!r,t.hot=+!!r?.hot})}setDoom(e){let t=(e,t)=>e.mesh.position.x===t.x&&e.mesh.position.z===t.z;for(let n of this.doom)e.some(e=>t(n,e))||(n.want=0);for(let n of e){let e=this.doom.find(e=>t(e,n))??this.doom.find(e=>!e.want&&!e.level.value)??this.doom.find(e=>!e.want);e&&(t(e,n)||(e.level.value=0,e.mesh.position.set(n.x,e.mesh.position.y,n.z)),e.want=1)}}size(e,t){let n=t/2/Math.tan(e.fov*Math.PI/360);for(let{sprite:t}of this.ears)t.visible&&t.scale.setScalar(Math.max(vx,yx*t.position.distanceTo(e.position)/n))}wave(e,t,n){let r=this.waves.reduce((e,t)=>e.age/e.long>t.age/t.long?e:t);r.age=0,r.long=n?2.4:1.1,r.uLoud.value=+!!n,r.mesh.position.set(e,.007,t)}frame(e){let t=(t,n,r)=>{let i=a3(t,n,r,e);return Math.abs(i-n)<.004?n:i};for(let n of this.threads)n.spark.value<=1&&(n.spark.value+=e/xx),n.level.value=t(n.level.value,n.want,6),n.mesh.visible=n.level.value>0,!n.mesh.visible&&!n.want&&(n.key=``);for(let e of this.rings)e.u.uLevel.value=t(e.u.uLevel.value,e.want,e.want?10:16),e.u.uHot.value=t(e.u.uHot.value,e.hot,14),e.u.uRed.value=t(e.u.uRed.value,e.red,14),e.ghost.material.uniforms.uLevel.value=e.u.uLevel.value*.42,e.mesh.visible=e.ghost.visible=e.u.uLevel.value>0,e.mesh.visible||(e.move=null);for(let{sprite:e,want:n}of this.ears)e.material.opacity=t(e.material.opacity,n,n?10:16),e.visible=e.material.opacity>0;for(let e of this.calls)e.uHot.value=t(e.uHot.value,e.hot,14);for(let e of[...this.memory,...this.doom,...this.calls,...this.own])e.level.value=t(e.level.value,e.want,e.want?7:5),e.mesh.visible=e.level.value>0;this.foot.u.uLevel.value=t(this.foot.u.uLevel.value,this.foot.want,12),this.foot.mesh.visible=this.foot.u.uLevel.value>0;for(let t of this.waves)t.age+=e,t.uAge.value=Math.min(1,t.age/t.long),t.mesh.visible=t.age<t.long}},Cx=e=>document.getElementById(e),wx=20,Tx=7,Ex=([e,t])=>[(e+.5)*wx,(t+.5)*wx],e5=(e=()=>!1)=>Array.from({length:35},(t,n)=>{let r=n%Tx,i=n/Tx|0;return`<rect x="${r*wx}" y="${i*wx}" width="${wx}" height="${wx}" fill="${e(r,i)?(r+i)%2?`#5d4a33`:`#8d7453`:(r+i)%2?`#17171c`:`#2b2a2d`}"/>`}).join(``),t5=(e,t=1)=>{let[n,r]=Ex(e);return`<path transform="translate(${n} ${r+1})" opacity="${t}" d="M-5.6 7.4c0-2.6 1.6-3.1 2.4-5.2.5-1.4.7-2.6.7-3.6h-1.4v-1.3h1.6a3.5 3.5 0 1 1 4.6 0h1.6v1.3H2.5c0 1 .2 2.2.7 3.6.8 2.1 2.4 2.6 2.4 5.2z" fill="#e3cd9f" stroke="#1a130b" stroke-width=".7"/>`},n5=(e,t)=>{let[n,r]=Ex(e);return`<g transform="translate(${n} ${r}) scale(${t} 1)"><path d="M-6 8.4c0-3 2.2-3.6 3-6.8 1-4.4-.6-9.6 2.6-13.4 1.6-1.9 4-2.4 5.6-1.4l-1 2.4C2 -10.600 2.400 -4.400 2.800 1.600 3.200 4.800 6 5.400 6 8.400z" fill="#050508" stroke="#9db4d8" stroke-width=".8"/><circle cx="6.600" cy="-11.400" r="3.300" fill="#050508" stroke="#9db4d8" stroke-width=".8"/></g>`},r5=(e,t,n,r=1,i=1)=>{let[a,o]=Ex(e);return`<circle cx="${a}" cy="${o}" r="${t}" fill="none" stroke="${n}" stroke-width="${r}" opacity="${i}"/>`},i5=(e,t,n=``)=>{let[r,i]=Ex(e),[a,o]=Ex(t);return`<path d="M${r} ${i}L${a} ${o}" fill="none" stroke="#ffdca0" stroke-width="1" ${n&&`stroke-dasharray="${n}"`}/>`},a5=e=>{let[t,n]=Ex(e);return`<circle cx="${t}" cy="${n+4}" r="8.500" fill="#e0301c" opacity=".35"/>${r5(e,8.5,`#ff4a30`,1.5).replace(`cy="${n}"`,`cy="${n+4}"`)}`},o5=(e,t)=>{let[n,r]=Ex(e),[i,a]=Ex(t),o=Math.hypot(i-n,a-r);return`<path transform="translate(${n} ${r}) rotate(${Math.atan2(a-r,i-n)*180/Math.PI})" d="M0 -5.500L${o-6} -2A6 6 0 1 1 ${o-6} 2L0 5.500z" fill="#030407" stroke="#7fb6ff" stroke-width=".9"/>`},s5=([e,t])=>t5([0,0]).replace(/translate\([^)]*\)/,`translate(${(e+.5)*wx} ${(t+.5)*wx+3}) rotate(78)`),c5=e=>`<path d="M${70-e*2.2} 34L${70-e} 0H${70+e}L${70+e*2.2} 34z" fill="#8fb4ea" opacity=".28"/><rect x="${70-e}" y="0" width="${2*e}" height="19" fill="#e9f0ff"/><rect x="52" y="0" width="${18-e}" height="20" fill="#4a5060" stroke="#0b0d12" stroke-width=".8"/><rect x="${70+e}" y="0" width="${18-e}" height="20" fill="#4a5060" stroke="#0b0d12" stroke-width=".8"/>`,l5=[[e5(e=>e<=2),`<rect x="${3.45*wx}" y="0" width="2" height="100" fill="#05070c"/>`,r5([1,2],9.5,`#ffdca0`,1.1),i5([1,3],[1,2],`1.5 2`),t5([1,3],.3),t5([1,2]),`<svg x="${3.55*wx}" y="0" width="${3.45*wx}" height="100" viewBox="0 0 ${3.45*wx} 100">${e5(()=>!0)}${[11,24,37,50].map((e,t)=>r5([1,1],e,`#ffdca0`,1.4,.95-t*.18)).join(``)}${i5([1,3],[1,1],`1.5 2`)}${t5([1,3],.3)}${t5([1,1])}</svg>`],[e5(),o5([5,1],[2,3]),n5([5,1],-1)],[e5(),o5([5,1],[2,2]),a5([2,2]),t5([2,2]),t5([4,4]),r5([4,3],7,`#ff4a30`,1.6),n5([5,1],-1)],[e5(),i5([2,3],[3,2]).replace(`#ffdca0`,`#fff0cc`).replace(`stroke-width="1"`,`stroke-width="1.8"`),t5([2,3]),t5([3,2]),n5([4,1],-1)],[e5(),...[9,15,21].map((e,t)=>r5([1,3],e,`#ffdca0`,1.3,.95-t*.28)),s5([1,3]),o5([4,1],[2,2]),t5([5,3]),n5([4,1],-1)],[e5(),c5(7),`<path d="M36 9H46m-4 -4l4 4 -4 4M104 9H94m4 -4l-4 4 4 4" fill="none" stroke="#ffdca0" stroke-width="1.300"/>`,t5([3,2]),t5([2,4]),t5([5,3])]].map(e=>`<svg viewBox="0 0 140 100" aria-hidden="true">${e.join(``)}</svg>`),u5=class{ask=Cx(`ask`);box=Cx(`card`);constructor(){let e=Cx(`card-shut`);this.ask.setAttribute(`aria-label`,T.card.open),this.box.setAttribute(`aria-label`,T.card.open),e.setAttribute(`aria-label`,T.card.shut),Cx(`card-list`).replaceChildren(...T.card.lines.map((e,t)=>{let n=document.createElement(`li`),r=document.createElement(`p`);return n.innerHTML=l5[t],r.textContent=e,n.append(r),n})),this.ask.addEventListener(`click`,()=>this.show(!0)),e.addEventListener(`click`,()=>this.show(!1)),this.box.addEventListener(`click`,e=>{e.target===this.box&&this.show(!1)}),addEventListener(`keydown`,e=>{e.key===`Escape`&&this.open&&this.show(!1)})}get open(){return this.box.classList.contains(`on`)}show(e){this.box.classList.toggle(`on`,e),this.box.inert=!e,e?Cx(`card-shut`).focus():this.ask.focus({preventScroll:!0}),e||this.ask.blur()}},d5=.6,f5=1.8,p5=1.3,m5=class{line={text:``,who:``,seconds:0,hint:null};on=!1;needed=()=>!0;left=0;seen=0;silent=!1;pawn=null;owed=[];kept=null;known=new Set;reset(){this.hush(),this.owed=[],this.known.clear()}hush(){this.on=this.silent=!1,this.left=0,this.pawn=this.kept=null}keep(e){this.kept=e,this.hint(e,!0)}letGo(){this.kept&&(this.kept=null,this.on&&this.hurry())}say(e,t=``,n=2.2+e.length*.065){this.pawn={text:e,who:t,seconds:n,hint:null},this.silent||this.on||this.left>d5/2?this.hurry():this.next()}call(e){this.show({text:e,who:``,seconds:1e6,hint:null})}hint(e,t=!1,n=0){this.known.has(e)||this.on&&this.line.hint===e||(this.owed=this.owed.filter(t=>t!==e),t?(this.owed.unshift(e),this.pawn=null):this.owed.push(e),this.silent||(!this.on||t&&(e===`loud`||e===`beaten`||e===`two`||e===`none`||!this.unread)?this.next(!0):this.hurry(),this.on&&this.line.hint===e&&(this.left=Math.max(this.left,n+d5))))}quiet(){let{hint:e}=this.line;this.unread&&(this.owed=[e,...this.owed.filter(t=>t!==e)]),this.silent=!0,this.pawn=null,this.on=!1,this.left=Math.min(this.left,d5)}wake(){this.silent=!1,this.next()}frame(e){if(this.on){let{hint:t}=this.line;this.seen+=e,t&&this.seen>=f5&&!this.known.has(t)&&(this.known.add(t),this.owed=this.owed.filter(e=>e!==t))}this.on&&this.kept&&this.kept===this.line.hint||(this.left>0&&(this.left-=e),this.left<=d5&&(this.on=!1),this.left<=0&&!this.silent&&this.next())}get unread(){return this.on&&this.line.hint!==null&&!this.known.has(this.line.hint)}hurry(){this.on&&this.kept&&this.kept===this.line.hint||(this.left=Math.min(this.left,Math.max(d5,(this.line.hint?f5:p5)+d5-this.seen)))}next(e=!1){let t=this.owed.find(e=>this.needed(e)),{pawn:n}=this;if(t&&(e||!n||!this.line.hint)){let e=T.hints[t];this.show({text:e,who:``,seconds:2.2+e.length*.065,hint:t})}else n&&(this.pawn=null,this.show(n))}show(e){this.line=e,this.on=!0,this.seen=0,this.left=e.seconds}},h5=e=>document.getElementById(e),g5=class{title=h5(`title`);hintBox=h5(`hint`);tag=h5(`tag`);end=h5(`end`);card=new u5;words=new m5;tall=0;written=null;again=h5(`again`);share=h5(`share`);link=location.origin+location.pathname;constructor(){document.documentElement.lang=w,document.title=T.title,this.title.textContent=T.title,this.again.textContent=T.again,this.share.textContent=T.share,this.share.addEventListener(`click`,()=>{this.send()}),h5(`saved-title`).textContent=T.saved,h5(`left-title`).textContent=T.left}open(){this.end.classList.remove(`on`),this.end.inert=!0,this.title.classList.add(`on`),this.uncall(),this.words.reset()}async send(){let{link:e}=this;try{if(navigator.share){await navigator.share({title:T.title,text:T.about,url:e});return}await navigator.clipboard.writeText(e)}catch(t){t.name!==`AbortError`&&prompt(T.share,e);return}this.share.textContent=T.copied,setTimeout(()=>{this.share.textContent=T.share},2500)}started(){this.title.classList.remove(`on`)}named(e){this.title.classList.toggle(`mid`,e),this.title.classList.toggle(`on`,e)}say(e,t,n){this.words.say(e,t,n)}hint(e,t,n){this.words.hint(e,t,n)}quiet(){this.words.quiet()}wake(){this.words.wake()}call(e,t,n){let r=Et(e);this.tag.replaceChildren(r.name,Object.assign(document.createElement(`i`),{textContent:r.gift})),this.tag.classList.remove(`short`),this.tall=this.tag.offsetHeight,this.tag.classList.add(`on`),t&&this.say(x(r,n),r.name)}uncall(){this.tag.classList.remove(`on`)}hush(){this.uncall(),this.words.hush()}place(e,t){let n=this.tag.offsetWidth/2+12,r=innerWidth,i=this.words.on?this.hintBox.getBoundingClientRect():null;this.tag.classList.toggle(`short`,!!i&&t+this.tall>i.top&&Math.abs(e-(i.left+i.right)/2)<n+i.width/2),this.tag.style.transform=`translate(${Math.round(Math.min(Math.max(e,n),r-n))}px, ${Math.round(Math.min(t,innerHeight-this.tag.offsetHeight-8))}px) translate(-50%, 0)`}frame(e){let{words:t,hintBox:n}=this;t.frame(e),t.on&&t.line!==this.written&&(this.written=t.line,n.textContent=t.line.text,t.line.who&&n.prepend(Object.assign(document.createElement(`b`),{textContent:t.line.who}))),n.classList.toggle(`on`,t.on)}finish(e,t,n,r,i){let a=(e,t=``)=>Object.assign(document.createElement(`li`),{textContent:e,className:t}),o=e=>Et(e).name;h5(`saved`).replaceChildren(...e.length?e.map(e=>a(o(e))):[a(`—`,`nobody`)]),h5(`left`).replaceChildren(...t.length?n.flatMap((e,n)=>{let r=t.filter(e=>e.hall===n);return r.length?[a(e,`where`),...r.map(e=>a(o(e.pawn)))]:[]}):[a(`—`,`nobody`)]),h5(`end-line`).textContent=r,h5(`score`).textContent=i,this.hush(),this.end.inert=!1,this.end.classList.add(`on`)}},_5=[[0,0,0],[.4,0,0],[.425,.025,0],[.428,.09,0],[.4,.145,0],[.365,.162,0],[.385,.19,0],[.383,.235,0],[.33,.28,0],[.3,.3,0],[.318,.325,0],[.305,.365,0],[.24,.48,0],[.198,.66,0],[.17,.9,0],[.15,1.2,0],[.134,1.55,0],[.122,1.9,0],[.118,2.12,0],[.135,2.18,0],[.205,2.21,0],[.222,2.24,0],[.205,2.275,0],[.145,2.3,0],[.152,2.325,0],[.19,2.35,0],[.19,2.375,0],[.142,2.4,0],[.13,2.46,0],[.142,2.58,0],[.178,2.72,0],[.222,2.84,.25],[.246,2.9,1],[.222,2.885,.8],[.185,2.82,.1],[.14,2.75,0],[.09,2.715,0],[.05,2.712,0],[.074,2.745,0],[.066,2.79,0],[0,2.812,0]],v5=8,y5=72,b5=[0,3,6,1,4,7,2,5],x5=.42,S5=.74,C5=2.42,w5=.22,T5=.03,E5=1.35,e7=class extends wb{scores=!0;sparks;uTip={value:Array.from({length:v5},()=>new H)};uOn={value:Array(v5).fill(0)};points=[];start=new V;constructor(){super({name:`queen`,profile:_5,rows:184,around:y5,coarse:3,fine:e=>e>2.12&&e<2.45?4:e>2.45?2.2:e<.42?2.6:1.2,high:2.95,low:[.32,1.15],upper:[.78,2.16],mouth:2.86,blob:.66,carve:(e,t,n)=>{let r=X(t.z)*Math.abs(Math.cos(e*v5/2))**1.5,i=t.x+r*.055;n.set(Math.cos(e)*i,t.y+r*.17,Math.sin(e)*i)}}),this.reach(1,1);for(let e=0;e<v5;e++){let t=0;for(let n=e*y5/v5;n*3<this.rest.length;n+=73)(this.rest[n*3+1]>this.rest[t*3+1]||!t)&&(t=n);this.points.push(t)}let e=new Tl,t=[],n=[];for(let e=0;e<v5;e++){for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(n,r,e);n.push(...[0,1,2,0,2,3].map(t=>t+e*4))}e.setAttribute(`position`,new G(t,3)),e.setIndex(n),this.sparks=new K(e,e3(`spark`,{uTip:this.uTip,uOn:this.uOn},`
      varying vec2 vP; varying float vOn; uniform vec3 uTip[8]; uniform float uOn[8];
      void main() {
        int k = int(position.z + 0.5);
        vP = position.xy; vOn = uOn[k];
        vec4 at = modelViewMatrix * vec4(uTip[k], 1.0);
        at.xyz *= 1.0 - 0.07 / length(at.xyz); // a little before the point itself
        gl_Position = projectionMatrix * (at + vec4(position.xy * (0.08 + 0.11 * vOn), 0.0, 0.0));
      }`,`
      varying vec2 vP; varying float vOn;
      void main() {
        float r = length(vP), core = exp(-r * r * 70.0), halo = exp(-r * 5.0) * 0.30 * smoothstep(1.0, 0.6, r), ray = exp(-abs(vP.x * vP.y) * 260.0) * exp(-r * 4.2) * 0.8 * smoothstep(1.0, 0.7, r);
        gl_FragColor = vec4((vec3(1.0, 0.93, 0.80) * core * 5.0 + vec3(0.95, 0.75, 0.50) * (halo + ray)) * vOn, 1.0);
      }`)),this.sparks.frustumCulled=this.sparks.visible=!1,this.sparks.renderOrder=6,this.group.add(this.sparks)}reset(){super.reset(),this.uOn.value.fill(0),this.turn=0,this.group.scale.setScalar(1)}hear(e,t){this.set([430,36],[150,22]),this.look(e,t,1.35,.1)}fidget(){let e=super.fidget();return this.set([260,27]),e}gait(e){return Q(e,x5,S5)}haul(e,t,n,r){let{x:i,z:a}=this.group.position,o=r?1.3:1.05;if(n<x5)this.start.set(i,a),this.set([330,32],[160,24]),this.neck.want.set(e*o,t*o),this.back.want.set(e*.16,t*.16);else if(n<S5){let n=Math.min(.95,Math.hypot(i-this.start.x,a-this.start.y)*.75);this.back.now.set(-e*n,-t*n),this.neck.now.set(e*(o+n),t*(o+n)),this.back.speed.set(0,0),this.neck.speed.set(0,0)}else this.set([260,24],[230,17]),this.back.want.set(0,0),this.neck.want.set(e*o,t*o)}halt(e,t,n){this.back.want.set(0,0),n||this.neck.want.set(e*.8,t*.8)}*appear(e,t){let{group:{position:n},uVeil:r,uOn:i}=this,a=Math.hypot(n.x,n.z-v4.z)||1,o=n.x/a,s=(n.z-v4.z)/a,c=Math.hypot(e.x-n.x,e.z-n.z)||1,l=(e.x-n.x)/c,u=(e.z-n.z)/c,d=0,f=!1;this.set([90,17],[70,15]),this.neck.want.set(o*1.62,s*1.62),this.back.want.set(-o*.12,-s*.12),this.neck.jump(),this.back.jump(),this.shown=this.wantShown=1,r.value=1.13,yield*Y(t,t=>{for(;d<v5&&t>=w5+T5*d;)d++,this.cue?.(`glint`);let n=Q(t,.52,.7),a=Q(t,.84,1);b5.forEach((e,r)=>{let o=w5+T5*r;i.value[e]=Q(t,o,o+.03)*(1+.7*(1-Q(t,o+.03,o+.14)))*(1-.45*n)*(1-a)}),t>=.52&&!f&&(f=!0,this.cue?.(`tower`)),this.raised=.62*(1-Q(t,.5,.64)),r.value=1.13*(1-Q(t,.5,.68));let c=1+.6*n*(1-a);this.group.scale.set(c,1,c),this.stretch=1+.26*n-.26*a,e.shade(.7*n*(1-a)),e.pull(-.55*n*(1-a));let p=Z(1.62,-.12,n);this.neck.want.set(o*p+l*.75*a,s*p+u*.75*a),this.back.want.set(-o*.12*(1-n),-s*.12*(1-n))}),this.raised=r.value=0,this.stretch=1,this.group.scale.setScalar(1),i.value.fill(0),e.shade(0),e.pull(0)}hang({ux:e,uz:t},n,r,i,a=0){let o=this.arch(n,r,i,1.45),s=Math.cos(a),c=Math.sin(a),l=e*s-t*c,u=e*c+t*s;return this.neck.want.set(l*o.neck,u*o.neck),this.back.want.set(l*o.back,u*o.back),o}*take(e,t){let{act:n}=e.pawn,{ux:r,uz:i,away:a,tall:o}=e,s=X(1.9/t,1,2),c=.66,l=.21,u=(e,t)=>{let a=Math.cos(t),o=Math.sin(t),s=-(r*a-i*o),l=-(r*o+i*a);n.wx=s*c*.62*e,n.wz=l*c*.62*e,n.nx=s*c*.38*e,n.nz=l*c*.38*e},d=this.stretch,f=this.hang(e,a,o+.62,2.2);this.set([70*s*s,14*s],[60*s*s,13*s]),yield*Y(t*.32,t=>{this.stretch=Z(d,f.stretch,Q(t,0,.8)),e.fear(Q(t,.1,.95)),n.q=.12*Q(t,.3,1)}),e.fear(1),d=this.stretch,f=this.hang(e,a-l*.2,o+.02,C5,-.16),this.set([520*s,40*s],[520*s,40*s]),yield*Y(t*.07,t=>{this.stretch=Z(d,f.stretch,t),n.q=.12*(1-t),u(Q(t,.3,1),E5),e.lean(0,0)}),this.cue?.(`cage`),yield*t3(t*.05),this.cue?.(`twist`),d=this.stretch;let p=this.back.want.clone(),m=this.neck.want.clone(),h=this.hang(e,a-l,o-.02,C5),g=this.back.want.clone(),_=this.neck.want.clone();yield*Y(t*.2,t=>{let n=Q(t);this.back.want.lerpVectors(p,g,n),this.neck.want.lerpVectors(m,_,n),this.stretch=Z(d,h.stretch,n),this.turn=E5*n,u(1,E5*(1-n));let a=Math.sin(t*Math.PI)*.8;e.lean(-i*a,r*a)}),d=this.stretch,f=this.hang(e,a-l*1.9,o+.56,2),this.set([170*s,24*s],[170*s,24*s]),yield*Y(t*.24,t=>{this.stretch=Z(d,f.stretch,Q(t,0,.6)),u(1,0),e.lean(0,0)}),this.cue?.(`blow`),d=this.stretch,f=this.hang(e,a-l*1.5,o+.44,2.05),this.set([400*s,34*s],[400*s,34*s]),yield*Y(t*.12,t=>{this.stretch=Z(d,f.stretch,t),u(1-.5*Q(t,.2,1),0);let n=1.9*Q(t,0,.7);e.lean(r*n,i*n)}),e.out()}stand(e,t){super.stand(e,t),this.turn=0}frame(e){super.frame(e);let{uOn:{value:t},uTip:{value:n},points:r,raised:i}=this,a=t.some(e=>e>.002);if(this.sparks.visible=a,!a||!this.group.visible)return;let o=this.mesh.geometry.getAttribute(`position`);r.forEach((e,t)=>{n[t].fromBufferAttribute(o,e).y+=i})}},t7=11,n7=.6,r7=5,i7=4,a7=.4,o7=e=>e===0?.7:.57-e*.003;function s7(){let e=[],t=[],n=[],r=[],i=new H,a=new H,o=new H,s=.37,c=()=>s=(s*97.13+.271)%1;for(let s=0;s<t7;s++)for(let l=0;l<r7;l++){let u=(l+s%2*.5)/r7*Math.PI*2,d=Math.PI*2/r7/i7,f=u+d*i7*.5,p=o7(s)-c()*.012,m=s*n7,h=m+n7,g=(p+a7)/2,_=[Math.cos(f)*g,(m+h)/2,Math.sin(f)*g,c()],v=(e,t,n)=>new H(Math.cos(u+d*e)*t,n,Math.sin(u+d*e)*t),y=(...s)=>{let c=e.length/3;o.crossVectors(i.subVectors(s[1],s[0]),a.subVectors(s[2],s[0])).normalize();for(let r of s)e.push(r.x,r.y,r.z),t.push(o.x,o.y,o.z),n.push(..._);r.push(c,c+1,c+2,c,c+2,c+3)};for(let e=0;e<i7;e++)y(v(e+1,p,m),v(e,p,m),v(e,p,h),v(e+1,p,h)),y(v(e,a7,m),v(e+1,a7,m),v(e+1,a7,h),v(e,a7,h)),y(v(e+1,p,h),v(e,p,h),v(e,a7,h),v(e+1,a7,h)),y(v(e,p,m),v(e+1,p,m),v(e+1,a7,m),v(e,a7,m));y(v(0,p,m),v(0,a7,m),v(0,a7,h),v(0,p,h)),y(v(i7,a7,m),v(i7,p,m),v(i7,p,h),v(i7,a7,h))}let l=new Tl;return l.setAttribute(`position`,new G(e,3)),l.setAttribute(`normal`,new G(t,3)),l.setAttribute(`uv`,new G(new Float32Array(e.length/3*2),2)),l.setAttribute(`about`,new G(n,4)),l.setIndex(r),l}var c7=class{mesh;uThere={value:0};uFall={value:0};constructor(){this.mesh=new K(s7(),E4(new mh({color:`#565b69`,roughness:.86,envMapIntensity:0}),{name:`pillar`,uniforms:{uThere:this.uThere,uFall:this.uFall},vertexHead:`attribute vec4 about; uniform float uFall;`,form:`{
        float s = about.w, t = max(0.0, uFall - about.y * 0.035 - s * 0.06), land = sqrt(max(0.0, about.y - 0.12) / 17.0), fly = min(t, land), after = max(0.0, t - land);
        vec2 out_ = normalize(about.xz);
        float a = fly * (3.0 + 6.0 * fract(s * 7.7)) * (fract(s * 3.3) < 0.75 ? 1.0 : -0.6), c = cos(a), d = sin(a);
        vec3 axis = vec3(out_.y, 0.0, -out_.x), p = (formed - about.xyz) * (1.0 - smoothstep(0.0, 0.26, after)) * (1.0 - 0.18 * smoothstep(0.0, 0.1, t));
        p = p * c + cross(axis, p) * d + axis * dot(axis, p) * (1.0 - c);
        objectNormal = objectNormal * c + cross(axis, objectNormal) * d + axis * dot(axis, objectNormal) * (1.0 - c);
        formed = about.xyz + p + vec3(out_.x, 0.0, out_.y) * fly * (1.1 + 1.9 * fract(s * 5.1)) - vec3(0.0, 17.0 * fly * fly, 0.0);
      }`,head:`uniform float uThere;`,color:`{
        if (uThere < 1.0 && fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) >= uThere) discard;
        vec2 q = vec2(atan(vOwn.z, vOwn.x) * 0.55, vOwn.y); float n = texture2D(uNoise, q * 0.21).r, m = texture2D(uNoise, q * 0.62 + 0.3).a, c = texture2D(uNoise, q * 0.3).g;
        diffuseColor.rgb *= (0.40 + 0.9 * n) * (0.6 + 0.6 * m) * (0.5 + 0.5 * smoothstep(0.0, 0.07, c)) * (0.55 + 0.45 * smoothstep(0.0, 0.03, abs(fract(vOwn.y / ${n7.toFixed(2)} + 0.5) - 0.5) * ${n7.toFixed(2)}));
      }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}show(e){this.uThere.value=e,this.uFall.value=0,this.mesh.visible=e>0}fall(e){this.uFall.value=e}},l7={r:.455,high:.15,round:.02},$={r:.45,inner:.31,low:1.02,notch:1.205,top:1.4,floor:1.12,round:.018},u7=6,d7=.066,f7=.022,p7=96,m7=Math.PI*2/u7,h7=[[0,0,0],[l7.r,0,l7.round],[l7.r,l7.high,l7.round],[.428,l7.high,.007],[.428,.222,.018],[.402,.222,.008],[.402,.262,.01],[.382,.285,.03],[.366,.865,.01],[.412,.865,.016],[.412,.92,.016],[.38,.924,.01],[.38,.946,.03],[$.r,$.low,.02],[$.r,$.notch,$.round],[$.inner,$.notch,$.round],[$.inner,$.floor,.02],[0,$.floor,0]],g7=[0,1,2,5,7,8,12,13,14,15,16,17];function _7(e){let t=[],n=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1]);return[(t[0]-e[0])/n,(t[1]-e[1])/n]};return e.forEach((r,i)=>{let a=e[i-1],o=e[i+1];if(!a||!o){let[e,i]=a?n(a,r):n(r,o);t.push({r:r[0],y:r[1],nr:i,ny:-e,edge:0});return}let[s,c]=n(a,r),[l,u]=n(r,o),d=Math.atan2(s*u-c*l,s*l+c*u),f=Math.sign(d),p=r[2]*Math.tan(Math.abs(d)/2),m=r[0]-s*p-c*f*r[2],h=r[1]-c*p+s*f*r[2],g=Math.max(3,Math.ceil(Math.abs(d)/Math.PI*(r[2]>.03?16:8)));for(let e=0;e<=g;e++){let n=d*e/g,i=c*Math.cos(n)+s*Math.sin(n),a=-s*Math.cos(n)+c*Math.sin(n),o=e/g;t.push({r:m+i*f*r[2],y:h+a*f*r[2],nr:i,ny:a,edge:f>0?4*o*(1-o):0})}}),t}function v7(e){let t=[],n=e-m7/2,r=e+m7/2,i=Math.PI/2,a=$.r-f7,o=$.inner+f7,s=Math.asin(.088/a),c=Math.asin(.088/o),l=(e,n,r,i,a,o,s)=>{for(let c=0;c<=o;c++){let l=c/o,u=Z(i,a,l);t.push({x:e+Math.cos(u)*r,z:n+Math.sin(u)*r,nx:Math.cos(u),nz:Math.sin(u),edge:s?4*l*(1-l):0})}},u=(e,t,n,r)=>l(Math.cos(t)*e,Math.sin(t)*e,f7,n,r,5,!0);u(a,n+s,n-i,n+s),l(0,0,$.r,n+s,r-s,12,!1),u(a,r-s,r-s,r+i),u(o,r-c,r+i,r-c+Math.PI);for(let e=0;e<=8;e++){let i=Z(r-c,n+c,e/8);t.push({x:Math.cos(i)*$.inner,z:Math.sin(i)*$.inner,nx:-Math.cos(i),nz:-Math.sin(i),edge:0})}return u(o,n+c,n+c+Math.PI,n+3*i),t}function y7(){let e=[],t=[],n=[],r=[],i=[],a=(i,a,o,s,c,l,u,d,f)=>(e.push(i,a,o),t.push(s,c,l),n.push(u,d),r.push(f),e.length/3-1),o=(t,n)=>{for(let i=t;i<t+n;i++)a(e[i*3],e[i*3+1],e[i*3+2],0,1,0,e[i*3]*.5,e[i*3+2]*.5,r[i])},s=_7(h7).slice(0,-1),c=0;s.forEach((e,t)=>{let n=s[t-1];n&&(c+=Math.hypot(e.r-n.r,e.y-n.y));for(let n=0;n<=p7;n++){let r=n/p7*Math.PI*2,o=a(Math.cos(r)*e.r,e.y,Math.sin(r)*e.r,Math.cos(r)*e.nr,e.ny,Math.sin(r)*e.nr,n/p7,c/2,e.edge),l=o+p7+1;t+1<s.length&&n<p7&&i.push(o,l,o+1,o+1,l,l+1)}});let l=e.length/3-p7-1;o(l,97);let u=a(0,$.floor,0,0,1,0,0,0,0);for(let e=0;e<p7;e++)i.push(l+p7+1+e,u,l+p7+2+e);let{top:d,notch:f,round:p}=$,m=[[0,f-p,0],...Array.from({length:6},(e,t)=>{let n=t/5*(Math.PI/2);return[p*(1-Math.cos(n)),d-p+p*Math.sin(n),n]})];for(let t=0;t<u7;t++){let n=(t+.5)*m7,r=v7(n),s=r.length;m.forEach(([e,t,o],c)=>r.forEach((r,l)=>{let u=r.x-r.nx*e,d=r.z-r.nz*e,f=c?(c-1)/5:0,p=a(u,t,d,r.nx*Math.cos(o),Math.sin(o),r.nz*Math.cos(o),(n+Math.atan2(d*Math.cos(n)-u*Math.sin(n),u*Math.cos(n)+d*Math.sin(n)))/(Math.PI*2),1.3+t/2+e,Math.max(r.edge*(1-f),4*f*(1-f))),h=p-l+(l+1)%s;c+1<m.length&&i.push(p,p+s,h,h,p+s,h+s)}));let c=e.length/3,l=($.r+$.inner)/2,u=Math.cos(n)*l,f=Math.sin(n)*l;o(c-s,s);let p=a(u,d,f,0,1,0,u*.5,f*.5,0);for(let e=0;e<s;e++)i.push(c+e,p,c+(e+1)%s)}let h=new Tl;return h.setAttribute(`position`,new G(e,3)),h.setAttribute(`normal`,new G(t,3)),h.setAttribute(`uv`,new G(n,2)),h.setAttribute(`edge`,new G(r,1)),h.setIndex(i),h}function b7(){let e=[],t=[],n=.985,r=g7.map(e=>[h7[e][0],Math.max(.004,h7[e][1])]);r.forEach(([i,a],o)=>{for(let s=0;s<18;s++){let c=s/18*Math.PI*2,l=o*18+s,u=o*18+(s+1)%18;e.push(Math.cos(c)*i*n,a,Math.sin(c)*i*n),o+1<r.length&&t.push(l,l+18,u,u,l+18,u+18)}});for(let r=0;r<u7;r++){let i=e.length/3,a=e=>m7/2-Math.asin(d7/e);for(let t of[$.notch-.02,$.top-.004])for(let[i,o]of[[$.r,-1],[$.r,0],[$.r,1],[$.inner,1],[$.inner,-1]]){let s=(r+.5)*m7+o*a(i);e.push(Math.cos(s)*i*n,t,Math.sin(s)*i*n)}for(let e=0;e<5;e++){let n=i+e,r=i+(e+1)%5;t.push(n,n+5,r,r,n+5,r+5)}t.push(i+5,i+9,i+6,i+6,i+9,i+8,i+6,i+8,i+7)}let i=new Tl;return i.setAttribute(`position`,new G(e,3)),i.setIndex(t),i}var x7=[[l7.r-l7.round,l7.round,l7.round],[l7.r-l7.round,l7.high-l7.round,l7.round],[$.r-$.round,$.top-$.round,$.round]],S7=Math.PI/2+Math.atan((l7.r-$.r)/($.top-l7.high)),C7=Math.PI/2-.05,w7=Math.atan((l7.r-l7.round)/($.top/2)),T7=1.25,E7=2.8,e9=1,t9=7,n9=(e,t,n)=>{let r=l7.r-l7.round;return Math.atan2(r-t,n)+Math.asin(X((e-r)/Math.hypot(n,r-t)))},r9=new H(0,1,0),i9=new H,a9=new eo,o9=new eo,s9=new eo,c9=class{group=new ws;gap=.76;wide=.46;shoves=3;pillar=new c7;shown=0;wantShown=0;cue=null;blob;material;body=new ws;tilt={x:0,z:0,vx:0,vz:0,wantX:0,wantZ:0,stiff:40,calm:12};turn={now:0,speed:0,want:0,stiff:60,calm:14};shade;uShown={value:0};loose=!1;rocks=0;next={x:0,z:0,stiff:10,calm:7,hold:0,after:0};hold=0;after=0;quake=0;poise=0;slip={x:0,z:0};lift=0;shove=3;seeking=0;whirl=0;from={x:0,z:1};walk=0;beaten=0;roll=0;rolling=0;time=0;constructor(){this.material=E4(new mh({color:`#17120f`,roughness:.2,metalness:.42,envMapIntensity:1.25,alphaHash:!0,transparent:!1}),{name:`rook`,uniforms:{uShown:this.uShown},light:T4,vertexHead:`attribute float edge; varying float vEdge;`,vertex:`vEdge = edge;`,head:`uniform float uShown; varying float vEdge; float rWorn, rScratch;`,color:`diffuseColor.a = uShown;
      {
        vec4 a = texture2D(uNoise, vWrap * vec2(2.0, 1.3)), b = texture2D(uNoise, vWrap * vec2(5.0, 3.1) + 0.37);
        // it has been pushed over stone for a very long time: the lacquer is rubbed on the edges and scratched everywhere
        rWorn = vEdge * smoothstep(0.30, 0.75, a.r * 0.6 + b.a * 0.4);
        float s1 = texture2D(uNoise, vec2(vWrap.x + vWrap.y * 0.22, vWrap.y * 2.6)).g, s2 = texture2D(uNoise, vec2(vWrap.x * 3.0, vWrap.y * 0.5 - vWrap.x) + 0.5).g;
        rScratch = max((1.0 - smoothstep(0.010, 0.045, s1)) * smoothstep(0.45, 0.7, a.a), (1.0 - smoothstep(0.008, 0.035, s2)) * smoothstep(0.5, 0.75, b.r));
        float dust = smoothstep(0.10, 0.0, vOwn.y) * 0.5;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.060, 0.046, 0.036), clamp(rWorn * 0.8 + rScratch * 0.5 + dust * b.r, 0.0, 1.0));
      }`,rough:`roughnessFactor = clamp(0.20 + 0.20 * smoothstep(0.35, 0.9, texture2D(uNoise, vWrap * vec2(2.0, 2.2)).r) + 0.16 * rWorn + 0.25 * rScratch, 0.0, 1.0);`});let e=new K(y7(),this.material);e.receiveShadow=!0,this.shade=new K(b7(),hb),this.shade.castShadow=!0,this.body.add(e,this.shade),this.blob=yb(.74),this.blob.material=this.blob.material.clone(),this.group.add(this.body,this.blob,this.pillar.mesh),this.group.visible=!1}lean(e,t,n,r,i=0,a=0){let{next:o}=this;o.x=e,o.z=t,o.stiff=n,o.calm=r,o.hold=i,o.after=a,this.loose||this.begin()}begin(){let{tilt:e,next:t}=this;e.wantX=t.x,e.wantZ=t.z,e.stiff=t.stiff,e.calm=t.calm,this.hold=t.hold,this.after=t.after}cease(){this.loose=!1,this.hold=this.poise=this.walk=this.seeking=this.whirl=0}pin(e,t){let{tilt:n}=this;n.x=n.wantX=e,n.z=n.wantZ=t,n.vx=n.vz=0}drop(e,t){let{tilt:n,next:r}=this;this.cease(),this.loose=!0,this.rocks=0,r.x=r.z=r.hold=0,r.stiff=10,r.calm=7,n.vx+=e,n.vz+=t}face(e,t,n){let{turn:r}=this,i=e-r.now,a=i-Math.round(i/m7)*m7;return r.want=r.now+a,r.stiff=t,r.calm=n,a}to(e,t,n){let r=e-this.group.position.x,i=t-this.group.position.z,a=Math.hypot(r,i)||1;n(r/a,i/a)}reset(){this.group.rotation.set(0,0,0),this.shown=this.wantShown=0,this.beaten=this.roll=this.rolling=0,this.blob.quaternion.identity(),this.blob.scale.set(1,1,1),this.pillar.show(0),this.stand(0,1)}hear(e,t){this.to(e,t,(e,t)=>{this.cease();let n=this.face(Math.atan2(t,e),190,19);this.turn.want+=n<0?-m7:m7,this.quake=.9,this.lean(e*.3,t*.3,210,21,.4,.3)})}listen(e,t){this.to(e,t,(e,t)=>{this.face(Math.atan2(t,e),26,9),this.lean(e*.035,t*.035,30,10)})}forget(){this.lean(0,0,14,7.5)}sniff(e,t){this.to(e,t,(e,t)=>{this.face(Math.atan2(t,e),26,9),this.lean(e*.17,t*.17,26,9.5,1.5,0)})}fidget(){let{turn:e}=this,t=(.3+Math.random()*.55)*(Math.random()<.5?-1:1);return e.want=e.now+t,e.stiff=34,e.calm=9,this.quake=Math.max(this.quake,.25),Math.abs(t)>.45}haul(e,t,n,r){let{tilt:i}=this;this.cease();let a=Math.min(.9999,n)*this.shove,o=Math.floor(a),s=a-o,c=o%2?1:-1,l=(r?1:.75)*(.21*Q(s,0,.3)*(1-Q(s,.45,.7))-.12*Q(s,.55,.78)*(1-Q(s,.85,1))),u=c*.07*Math.sin(s*Math.PI);i.stiff=520,i.calm=34,i.wantX=-e*l-t*u,i.wantZ=-t*l+e*u,this.quake=Math.max(this.quake,s>.78?.9:.3),this.walk=c*.16*Math.sin(s*Math.PI)}halt(e,t,n){let r=n?1.75:.7;this.drop(e*r,t*r)}gait(e,t,n){this.shove=n;let r=Math.min(1,e)*n,i=Math.min(n-1,Math.floor(r));return(i+Q(r-i,.08,t?.74:.8))/n}*hover(e){let{tilt:t,slip:n}=this,{ux:r,uz:i,away:a}=e,o=X(a-.98,0,.4),s=Math.min(w7*.94,n9(a-o-.02,$.r,$.top));this.cease(),t.stiff=150,t.calm=23,this.face(Math.atan2(i,r),26,9),yield*Y(1,e=>{let a=o*Q(e,0,.45),c=s*(.12*Q(e,0,.2)+.88*Q(e,.12,.92));n.x=r*a,n.z=i*a,t.wantX=r*c,t.wantZ=i*c,e<.45&&(this.quake=Math.max(this.quake,.3*X(o*9))),this.poise=.7*Q(e,.5,1)})}*rise({ux:e,uz:t},n){let{tilt:r,slip:i}=this,a=r.x*e+r.z*t,o=r.z*e-r.x*t,s=i.x,c=i.z,l=Math.min(.4,n*.6);this.cease(),yield*Y(l,n=>{let r=1-n*n;this.pin((e*a-t*o)*r,(t*a+e*o)*r)}),this.quake=1,this.drop(-e*.75,-t*.75),yield*Y(n-l,e=>{i.x=s*(1-Q(e)),i.z=c*(1-Q(e))})}*loom({ux:e,uz:t},n){let{tilt:r}=this;this.face(Math.atan2(t,e),26,9);let i=0;for(;i<n*.24;i+=yield);let a=r.x,o=r.z,s=i/n;this.cease(),r.stiff=130,r.calm=21,yield*Y(n-i,n=>{let i=Z(s,1,n),c=w7*(.86*Q(i,.2,.86)+.14*Q(i,.7,1))+Math.sin(i*21)*.012*Q(i,.3,.5)*(1-i),l=1-Q(n,0,.3);r.wantX=a*l-e*c,r.wantZ=o*l-t*c,this.poise=Q(i,.35,1)})}*strike({ux:e,uz:t,away:n}){let{tilt:r}=this,i=n9(n,0,($.low+$.top)/2),a=r.x*e+r.z*t,o=r.z*e-r.x*t;this.cease(),yield*Y(.29,n=>{let r=Z(a,i,n**2.2),s=o*(1-n);this.pin(e*r-t*s,t*r+e*s)}),this.cue?.(`slam`)}stand(e,t){this.cease(),this.pin(0,0),this.quake=this.slip.x=this.slip.z=this.lift=0,this.from.x=e,this.from.z=t,this.face(Math.atan2(t,e),26,9),this.turn.now=this.turn.want,this.turn.speed=0}calm(){this.lean(0,0,9,6),this.wantShown>0&&(this.whirl=1,this.cue?.(`roll`))}limp(e){this.beaten?(this.rolling+=2.6,this.quake=1):(this.beaten=e,this.lean(0,0,30,10))}*appear(e,t){let{group:n,pillar:r,tilt:i}=this,a=e.x-n.position.x,o=e.z-n.position.z,s=Math.hypot(a,o)||1,c=a/s,l=o/s,u=0,d=(e,t,n,r)=>{e>=t&&u===n&&(u++,r())};this.cease(),this.pin(0,0),yield*Y(t,n=>{u<3&&r.show(X(n/.1)),d(n,.15,0,()=>{this.shown=this.wantShown=1,this.cue?.(`quake`)}),d(n,.27,1,()=>{this.cue?.(`turn`)}),d(n,.37,2,()=>{this.quake=1,this.cue?.(`break`)}),d(n,.6,3,()=>{this.face(Math.atan2(l,c),120,15),this.turn.want+=m7,this.lean(c*.36,l*.36,120,17),this.cue?.(`turn`),e.pull(-.3)}),d(n,.8,4,()=>{this.drop(0,0),this.cue?.(`thud`),e.pull(0)});let i=Q(n,.15,.36)*.022;r.mesh.position.set(Math.sin(n*t*83)*i,0,Math.sin(n*t*97)*i),r.mesh.rotation.y=.34*Q(n,.27,.33),u>=3&&r.fall((n-.37)*t)}),r.show(0),Math.hypot(i.x,i.z)>.2&&this.drop(0,0),e.pull(0)}*past({ux:e,uz:t,away:n},r){let{slip:i}=this,a=X(n-1,0,.55),o=Math.min(w7*.86,n9(n-a-.04,$.r,$.top)),s=0;this.cease(),this.face(Math.atan2(t,e),90,14),yield*Y(r,n=>{let r=Q(n,.04,.32),c=Math.sin(Math.PI*X((n-.36)/.13))+Math.sin(Math.PI*X((n-.52)/.13)),l=X((n-.7)/.14),u=o*(r-.28*c)*(1-l*l),d=a*Q(n,0,.2)*(1-Q(n,.84,1));i.x=e*d,i.z=t*d,this.pin(e*u,t*u),this.poise=.5*r*(1-l),s===0&&n>=.34&&(s=1,this.cue?.(`sniff`)),s===1&&n>=.84&&(s=2,this.quake=1,this.cue?.(`thud`))}),i.x=i.z=this.poise=0,this.drop(-e*.6,-t*.6)}*pound({ux:e,uz:t,away:n,onto:r},i){let{slip:a,group:o}=this,s=!r&&n>.6,c=r?n:s?n-1.15:n,l=w7*(s?.6:.92),u=!1;this.cease(),this.face(Math.atan2(t,e),90,14),yield*Y(i,n=>{let r=Q(n,.04,s?.3:.4),i=X((n-(s?.34:.48))/.15),o=s?Q(n,.62,.94):0,d=s?Z(-l*r,S7*(1-o),i**2):-l*r*(1-i**1.6),f=c*i*(1-o);this.pin(e*d,t*d),this.poise=r*(1-i),a.x=e*f,a.z=t*f,this.lift=s||i>=1?0:2.48*i*(1-i),!u&&i>=1&&(u=!0,this.quake=1,this.cue?.(`pound`),this.cue?.(`thud`))}),this.lift=this.poise=0,r&&(o.position.x+=a.x,o.position.z+=a.z),a.x=a.z=0,s&&this.cue?.(`thud`),this.drop(0,0)}seek(){this.lean(0,0,14,7.5),this.seeking=E7}*take(e,t){let{ux:n,uz:r,pawn:i}=e,a=this.loom(e,t*.55),o=0;for(let n=a.next(0).done;!n;){let r=yield;o+=r,e.fear(Math.min(1,o/(t*.45))),n=a.next(r).done}e.fear(1),yield*t3(t*.08),yield*r3(this.strike(e),()=>.29/(t*.12)),e.out();let{tilt:s}=this,c=s.x*n+s.z*r;i.jolt({q:6}),yield*Y(t*.25,t=>{let a=Z(c,T7,Q(t,.02,.3)**1.5);this.pin(n*a,r*a),this.quake=Math.max(this.quake,1-t),t>.2&&(i.group.visible=!1),e.dim(1-Q(t,.6,1))}),i.group.visible=!0}weigh(e){let{tilt:t,turn:n,slip:r}=this,i=t.x,a=t.z;if(this.seeking>0){let t=this.seeking;this.seeking-=e,t===E7?(n.want=n.now+.9,n.stiff=9,n.calm=6):t>E7*.55&&this.seeking<=E7*.55&&(n.want-=1.9,this.quake=Math.max(this.quake,.3))}if(this.whirl>0){this.whirl=Math.max(0,this.whirl-e/e9);let t=this.whirl,i=.62*t**1.35,a=9.5*(1-t**.62),o=Math.cos(a),s=Math.sin(a),{x:c,z:l}=this.from;this.pin((c*o-l*s)*i,(l*o+c*s)*i),r.x=-c*.3*t,r.z=-l*.3*t,n.now+=e*2.2*t,n.want=n.now,t||(this.quake=.6)}else if(this.loose){let n=Math.hypot(i,a),r=n>1e-5?t9*(1-.5*X(n/w7))/n:0,o=n>1e-5?(t.vz*i-t.vx*a)/(n*n)*16:0;if(t.vx-=(i*r+t.vx*1.2-a*o)*e,t.vz-=(a*r+t.vz*1.2+i*o)*e,t.x+=t.vx*e,t.z+=t.vz*e,n>1e-5&&i*t.x+a*t.z<=0){let e=Math.hypot(t.vx,t.vz);this.quake=Math.max(this.quake,X(e*.45)),t.vx*=.5,t.vz*=.5,(e<.3||(this.rocks+=1)>4)&&(t.x=t.z=t.vx=t.vz=0,this.loose=!1,this.begin())}}else t.vx+=((t.wantX-i)*t.stiff-t.vx*t.calm)*e,t.vz+=((t.wantZ-a)*t.stiff-t.vz*t.calm)*e,t.x+=t.vx*e,t.z+=t.vz*e,this.hold>0&&(this.hold-=e)<=0&&(this.after?(t.wantX*=this.after,t.wantZ*=this.after,t.stiff=60,t.calm=13):this.drop(0,0));n.speed+=((n.want-n.now)*n.stiff-n.speed*n.calm*(1+.8*Math.sin(this.time*58)))*e,n.now+=n.speed*e,this.rolling+=(-this.roll*13-this.rolling*2.4)*e,this.roll+=this.rolling*e,this.time+=e}frame(e){this.shown=a3(this.shown,this.wantShown,5.5,e),Math.abs(this.shown-this.wantShown)<.01&&(this.shown=this.wantShown),this.uShown.value=this.shown,this.group.visible=this.shown>.02,this.shade.visible=this.shown>.4,this.material.alphaHash!==this.shown<1&&(this.material.alphaHash=this.shown<1,this.material.needsUpdate=!0);for(let t=e;t>0;t-=1/120)this.weigh(Math.min(t,1/120));this.quake*=Math.exp(-7*e),this.quake<.01&&(this.quake=0),this.group.visible&&this.place()}place(){let{tilt:e,slip:t,body:n,blob:r,group:i,quake:a,poise:o,time:s,beaten:c}=this,l=a*.006+o*.0045,u=o*.009,d=e.x+(Math.sin(s*71)+Math.sin(s*113+1))*l*.5+Math.sin(s*9.1)*u,f=e.z+(Math.sin(s*83+2)+Math.sin(s*101))*l*.5+Math.sin(s*7.7+1)*u;c&&(d+=c*Math.min(S7,Math.abs(i.rotation.z)*S7/C7));let p=Math.hypot(d,f),m=p>1e-5?d/p:1,h=p>1e-5?f/p:0,g=Math.sin(p),_=Math.cos(p),v=l7.r-l7.round,y=l7.round,b=0;for(let e=0;e<x7.length;e++){let t=x7[e];b=Math.max(b,t[0]*g-t[1]*_+t[2])}let x=v*(1-_)+y*p-y*g;a9.setFromAxisAngle(i9.set(h,0,-m),p),o9.setFromAxisAngle(r9,-this.turn.now-this.walk+this.roll),n.quaternion.copy(a9).multiply(o9),n.position.set(m*x+t.x,b+this.lift+a*.009*Math.abs(Math.sin(s*97)),h*x+t.z+c*this.roll*l7.r);let S=X(p/w7);if(r.position.set(m*S*.2+t.x,.004,h*S*.2+t.z),r.material.opacity=this.shown*(1-.3*S),!c)return;let C=X(p/S7);r.position.x=c*C*.95,r.scale.set(1+C*.75,1,1),s9.copy(i.quaternion).invert(),n.position.y-=i.position.y,n.position.applyQuaternion(s9),n.quaternion.premultiply(s9),r.position.y-=i.position.y,r.position.applyQuaternion(s9),r.quaternion.copy(s9)}},l9=.5,u9=.8,d9=1.5,f9=.42,p9=class{group=new ws;all=[];constructor(){for(let e=0;e<6;e++){let e={uLevel:{value:0},uTip:{value:0},uLong:{value:1},uKind:{value:0},uRed:{value:0}},t=e3(`shade`,e,`varying vec2 vP; uniform float uLong;
        void main() { vP = vec2((position.x + 0.5) * (uLong + ${1.3.toFixed(2)}) - ${l9.toFixed(2)}, position.z * ${d9.toFixed(2)}); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,`
        varying vec2 vP; uniform float uLevel, uTip, uKind, uRed;
        float box(vec2 p, vec2 b) { vec2 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }
        void main() {
          float n = texture2D(uNoise, vP * vec2(0.16, 0.3) - vec2(uTime * 0.05, 0.0)).r - 0.5;
          vec2 q = vP - vec2(uTip, 0.0);
          float k = clamp(vP.x / max(uTip, 0.1), 0.0, 1.0), w = mix(0.30, 0.085, smoothstep(0.0, 0.75, k)) + n * 0.07;
          float d = max(abs(vP.y) - w, max(-vP.x - 0.3, q.x + 0.1)), head;
          if (uKind < 0.5) { // the Bishop: a drop with a cut in it
            head = length(q * vec2(0.78, 1.2)) - 0.25;
            vec2 c = mat2(0.80, -0.60, 0.60, 0.80) * (q - vec2(0.10, 0.07));
            head = max(head, -box(c, vec2(0.17, 0.028)));
            head = min(head, length(q - vec2(0.36, 0.0)) - 0.06);
          } else if (uKind < 1.5) { // the Rook: a block with teeth
            head = box(q, vec2(0.28, 0.30));
            head = max(head, -box(vec2(q.x - 0.27, abs(q.y) - 0.115), vec2(0.10, 0.045)));
          } else { // the Queen: a crown that opens
            head = length(q + vec2(0.06, 0.0)) - 0.17;
            float open = 0.13 + 0.42 * clamp(q.x + 0.02, 0.0, 0.3), tooth = 0.30 - 0.13 * abs(fract(q.y * 6.2) - 0.5) * 2.0;
            head = min(head, max(abs(q.y) - open, max(-q.x, q.x - tooth)));
          }
          d = min(d, head) + n * 0.03;
          float from = smoothstep(-0.25, 0.55, vP.x), a = max(fwidth(d), 0.004), body = (1.0 - smoothstep(-a, a, d)) * from, rim = (exp(-abs(d) * 17.0) * 0.20 + (1.0 - smoothstep(0.004, 0.004 + a * 1.5, abs(d))) * 0.26) * from;
          vec3 c = mix(vec3(0.34, 0.66, 1.0), vec3(1.0, 0.16, 0.05), uRed) * rim;
          gl_FragColor = vec4(c * uLevel, body * 0.9 * uLevel);
        }`);t.blending=5,t.blendSrc=201,t.blendDst=205;let n=new K(new Tm(1,1).rotateX(-Math.PI/2),t);n.renderOrder=2,n.visible=!1,this.group.add(n),this.all.push({mesh:n,u:e,key:``,want:0,age:0})}}set(e,t,n,r){let i=n.map(n=>`${e} ${t} ${n} ${r}`),a=[0,1,.6,.45][n.length]??0;for(let e of this.all)i.includes(e.key)||(e.want=0);a&&n.forEach((n,o)=>{let s=this.all.find(e=>e.key===i[o]);if(!s){s=this.all.reduce((e,t)=>e.want<t.want||e.want===t.want&&e.u.uLevel.value<=t.u.uLevel.value?e:t);let a=t6(t),c=n6(t),l=t6(n),u=n6(n),d=Math.hypot(l-a,u-c)||.01,f=(l-a)/d,p=(u-c)/d,m=(d+u9-l9)/2;s.key=i[o],s.age=0,s.u.uLevel.value=0,s.u.uLong.value=d,s.u.uKind.value=e===`bishop`?0:e===`rook`?1:2,s.u.uRed.value=+!!r,s.mesh.scale.set(d+l9+u9,1,d9),s.mesh.position.set(a+f*m,.0095+o*3e-4,c+p*m),s.mesh.rotation.y=-Math.atan2(p,f)}s.want=a})}frame(e){for(let t of this.all){t.age+=e;let n=Math.min(1,t.age/f9),r=a3(t.u.uLevel.value,t.want,t.want?12:14,e);t.u.uTip.value=t.u.uLong.value*(.12+.88*(1-(1-n)**2.4)),t.u.uLevel.value=Math.abs(r-t.want)<.004?t.want:r,t.mesh.visible=t.u.uLevel.value>0,t.mesh.visible||(t.key=``)}}},m9=new Tm(1,1).rotateX(-Math.PI/2),h9=class{group=new ws;cracks;puffs;shadows;clouds;sifts;grains;story=!1;scratches;constructor(){let e=(e,t,n,r,i,a)=>Array.from({length:e},()=>{let e={value:1},o={value:0},s={value:1},c=e3(t,{uAge:e,uOwn:o,uHard:s},r,i),l=new K(m9,c);return a&&(c.blending=5,c.blendSrc=201,c.blendDst=205),l.renderOrder=n,l.visible=l.frustumCulled=!1,this.group.add(l),{mesh:l,uAge:e,uOwn:o,uHard:s,age:1,long:1}}),t=`varying vec2 vP; varying vec3 vIn; void main() { vP = position.xz; vIn = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;this.cracks=e(10,`crack`,1,t,`
      varying vec2 vP; varying vec3 vIn; uniform float uAge, uOwn, uHard, uCandleGlow; uniform vec3 uCandle;
      float split(vec2 p) {
        float r = length(p), a = atan(p.y, p.x), c = 0.0;
        for (int i = 0; i < 7; i++) { // from the foot outwards, every one of them crooked in its own way
          float f = float(i), n = fract(sin(f * 12.9 + uOwn) * 437.5), to = (f + n * 0.7) * 0.8976, bend = (texture2D(uNoise, vec2(r * 0.7 + n, f * 0.13 + uOwn * 0.1)).r - 0.5) * 2.2 + (texture2D(uNoise, vec2(r * 2.6 + n, f * 0.31)).a - 0.5) * 0.7;
          float d = abs(mod(a - to - bend * r * 1.6 + 3.14159, 6.28318) - 3.14159) * r, reach = (0.10 + 0.40 * pow(fract(n * 7.3), 1.6)) * smoothstep(0.0, 0.05, uAge);
          c = max(c, (1.0 - smoothstep(0.002, 0.008, d - 0.0055 * (1.0 - r / reach))) * (1.0 - smoothstep(reach * 0.75, reach, r)));
        }
        return c * smoothstep(0.02, 0.06, r);
      }
      void main() {
        float live = 1.0 - smoothstep(0.45, 1.0, uAge), c = split(vP), edge = max(0.0, split(vP + vec2(0.008, 0.010)) - c);
        float warm = uCandleGlow * 0.5 / (0.5 + dot(vIn - uCandle, vIn - uCandle));
        gl_FragColor = vec4(vec3(0.9, 0.55, 0.28) * edge * live * (0.03 + warm) * uHard, c * live * 0.92 * uHard);
      }`,!0),this.puffs=e(12,`puff`,5,`
      varying vec2 vP; varying float vWarm; uniform float uAge, uHard, uCandleGlow, uDoorGlow; uniform vec3 uCandle;
      void main() {
        vP = position.xz * 2.0;
        vec3 c = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz, side = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        float grow = 1.0 - pow(1.0 - uAge, 2.6), wide = mix(0.35, 1.35, grow) * mix(0.8, 1.2, uHard);
        vWarm = uCandleGlow * 0.55 / (0.9 + dot(c - uCandle, c - uCandle));
        vec3 p = c + side * vP.x * 0.5 * wide + vec3(0.0, (0.5 - vP.y * 0.5) * wide * 0.55 + grow * 0.05, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,`
      varying vec2 vP; varying float vWarm; uniform float uAge, uOwn, uHard, uDoorGlow;
      void main() {
        float n = texture2D(uNoise, vP * vec2(0.16, 0.10) + vec2(uOwn, uOwn * 1.7 - uAge * 0.05)).r, m = texture2D(uNoise, vP * 0.33 + uOwn * 2.3).a;
        float r = length(vP * vec2(1.0, 0.9)), body = smoothstep(1.0, 0.15, r + (n - 0.5) * 0.8 + (m - 0.5) * 0.35);
        float k = body * pow(1.0 - uAge, 1.5) * smoothstep(0.0, 0.06, uAge) * uHard;
        gl_FragColor = vec4((vec3(1.0, 0.66, 0.38) * vWarm + vec3(0.30, 0.40, 0.55) * 0.10 * uDoorGlow) * k * 0.8, 1.0);
      }`,!1);let n=(e,t)=>`
      varying vec2 vP; uniform float uAge, uHard;
      void main() {
        vP = position.xz * 2.0;
        vec3 c = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz, side = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        gl_Position = projectionMatrix * viewMatrix * vec4(c + side * vP.x * ${e} + vec3(0.0, (0.5 - vP.y * 0.5) * ${t} - 0.25, 0.0), 1.0);
      }`;this.clouds=e(2,`cloud`,6,n(`mix(0.7, 2.5, 1.0 - pow(1.0 - uAge, 4.0))`,`mix(0.9, 3.1, 1.0 - pow(1.0 - uAge, 3.0))`),`
      varying vec2 vP; uniform float uAge, uOwn, uHard, uDoorGlow, uCandleGlow;
      void main() {
        vec2 q = vec2(vP.x, vP.y * 0.6) / (0.55 + uAge);
        float n = texture2D(uNoise, q * 0.16 + vec2(uOwn, uOwn * 1.7 + uAge * 0.10)).r, m = texture2D(uNoise, q * 0.37 - uOwn).a;
        float r = length(vec2(vP.x, max(0.0, -vP.y) + 0.95 * max(0.0, vP.y - 0.35) / 0.65)), body = smoothstep(1.0, 0.42, r + (n - 0.5) * 0.75 + (m - 0.5) * 0.3);
        float k = body * smoothstep(0.0, 0.2, uAge) * (1.0 - smoothstep(0.42, 1.0, uAge)) * uHard;
        vec3 c = mix(vec3(0.035, 0.042, 0.058), vec3(0.17, 0.20, 0.26), smoothstep(0.25, 0.8, n * 0.6 + m * 0.4)) * uDoorGlow + vec3(0.13, 0.075, 0.035) * uCandleGlow * m;
        gl_FragColor = vec4(c * k, k);
      }`,!0);for(let{mesh:e}of this.clouds)e.material.depthTest=!1;this.sifts=e(3,`sift`,5,n(`1.25`,`5.2`),`
      varying vec2 vP; uniform float uAge, uOwn, uHard, uDoorGlow, uCandleGlow;
      void main() {
        float up = 0.5 - vP.y * 0.5, line = texture2D(uNoise, vec2(vP.x * 0.55 + uOwn, up * 0.045 + uAge * 0.12)).b, grain = texture2D(uNoise, vec2(vP.x * 1.3 - uOwn, up * 2.6 + uAge * 2.2)).b;
        float front = smoothstep(0.0, 0.12, up - 1.0 + uAge * 3.2), k = smoothstep(0.42, 1.0, line) * (0.04 + 0.96 * smoothstep(0.35, 0.8, grain)) * front * smoothstep(1.0, 0.6, abs(vP.x)) * (1.0 - smoothstep(0.7, 1.0, uAge));
        gl_FragColor = vec4((vec3(0.30, 0.37, 0.50) * uDoorGlow + vec3(0.35, 0.2, 0.1) * uCandleGlow * (1.0 - up)) * k * 0.34 * uHard, 1.0);
      }`,!1),this.grains=e(3,`grains`,5,n(`1.3`,`5.2`),`
      varying vec2 vP; uniform float uAge, uOwn, uHard, uDoorGlow, uCandleGlow;
      float dice(float n) { return fract(sin(n * 91.7 + 3.1) * 43758.5); }
      void main() {
        float up = 0.5 - vP.y * 0.5, k = 0.0, edge = smoothstep(1.0, 0.45, abs(vP.x)), end = 1.0 - smoothstep(0.75, 1.0, uAge);
        for (int l = 0; l < 4; l++) {
          float f = float(l), n = 13.0 + 7.0 * f, x = (vP.x * 0.5 + 0.5) * n, id = floor(x);
          for (int j = 0; j < 3; j++) {
            float s = id + f * 41.0 + float(j) * 97.0 + floor(uOwn * 50.0), a = dice(s), b = dice(s + 0.5), c = dice(s + 0.7), t = uAge * (1.3 + 1.5 * a) - b * 0.85;
            if (t < 0.0) continue;
            float y = 1.0 - t * (0.45 + 0.55 * t); // it falls faster and faster
            vec2 d = vec2((x - id - 0.2 - 0.6 * c - 0.12 * sin(t * 9.0 + a * 6.0)) / n * 2.6, (up - y) * 5.2 / (1.0 + 1.6 * t));
            float r = 0.007 + 0.013 * a * a;
            k += smoothstep(r, r * 0.2, length(d)) * (0.35 + 0.65 * c) * step(0.0, y);
          }
        }
        float m = texture2D(uNoise, vec2(vP.x * 0.33 + uOwn, up * 1.6 - uAge * 0.12)).r, low = smoothstep(0.30 * smoothstep(0.1, 0.9, uAge), 0.0, up - 0.05) * smoothstep(0.03, 0.09, up) * smoothstep(0.12, 0.45, uAge) * smoothstep(1.0, 0.1, abs(vP.x)) * (0.25 + m);
        vec3 c = vec3(0.30, 0.37, 0.50) * uDoorGlow + vec3(0.62, 0.37, 0.19) * uCandleGlow * (1.0 - 0.75 * up);
        gl_FragColor = vec4(c * (k * edge * 0.75 + low * 0.16) * end * min(uHard, 1.0), 1.0);
      }`,!1),this.scratches=e(2,`scratch`,1,t,`
      varying vec2 vP; varying vec3 vIn; uniform float uAge, uOwn, uHard, uCandleGlow, uDoorGlow; uniform vec3 uCandle;
      void main() {
        float u = vP.x + 0.5, w = vP.y * 2.0, n = texture2D(uNoise, vec2(u * uHard * 0.35 + uOwn, w * 0.21)).b, m = texture2D(uNoise, vec2(u * uHard * 0.06 + uOwn, 0.3)).r - 0.5;
        float a = w + m * 0.16, line = 0.0;
        for (int i = 0; i < 3; i++) { float f = float(i), at = -0.52 + 0.5 * f + 0.05 * sin(u * uHard * 1.7 + f * 2.0 + uOwn), thin = 0.05 + 0.05 * fract(f * 0.61 + uOwn); line = max(line, (1.0 - smoothstep(thin * 0.4, thin, abs(a - at))) * smoothstep(0.18, 0.55, n + 0.12)); }
        float there = smoothstep(uAge * 14.0, uAge * 14.0 - 0.12, u) * smoothstep(0.0, 0.1, u), live = 1.0 - smoothstep(0.35, 1.0, uAge), dust = (1.0 - smoothstep(0.15, 1.0, abs(w))) * n * 0.35;
        float warm = uCandleGlow * 0.6 / (0.6 + dot(vIn - uCandle, vIn - uCandle));
        vec3 c = vec3(0.42, 0.52, 0.68) * 0.28 * uDoorGlow + vec3(1.0, 0.62, 0.34) * warm;
        gl_FragColor = vec4(c * (line * 0.85 + dust) * there * live, line * there * live * 0.5);
      }`,!0),this.shadows=e(3,`long shadow`,1,t,`
      varying vec2 vP; varying vec3 vIn; uniform float uAge, uOwn;
      void main() {
        float v = vP.y + 0.5, reach = smoothstep(0.0, 0.42, uAge), h = v / max(0.02, reach);
        float w = max(mix(0.27, 0.115, smoothstep(0.02, 0.42, h)) * (1.0 - smoothstep(0.62, 0.68, h)), max(0.19 * (1.0 - smoothstep(0.02, 0.06, abs(h - 0.60))), 0.165 * sqrt(max(0.0, 1.0 - pow((h - 0.80) / 0.19, 2.0)))));
        w *= 1.25 + 2.0 * v;
        float soft = 0.02 + 0.16 * v, x = abs(vP.x) * 2.4, body = (1.0 - smoothstep(w - soft, w + soft * 0.6, x)) * (1.0 - smoothstep(0.97, 1.01, h));
        gl_FragColor = vec4(vec3(0.0), body * 0.86 * (1.0 - 0.45 * v) * smoothstep(0.0, 0.05, v) * smoothstep(0.0, 0.08, uAge) * (1.0 - smoothstep(0.55, 1.0, uAge)));
      }`,!0)}get all(){return[...this.cracks,...this.puffs,...this.shadows,...this.clouds,...this.sifts,...this.grains,...this.scratches]}take(e,t,n,r,i,a){let o=e.reduce((e,t)=>e.age/e.long>t.age/t.long?e:t);return Object.assign(o,{age:0,long:i}),o.uAge.value=0,o.uOwn.value=Math.random()*10,o.uHard.value=a,o.mesh.position.set(t,n,r),o}crack(e,t,n=1,r=1.25,i=2.6){this.take(this.cracks,e,.0065,t,i,n).mesh.scale.setScalar(r)}puff(e,t,n=1,r=.8){this.take(this.puffs,e,0,t,r,n)}cloud(e,t,n,r,i){let a=Math.hypot(n.x-e,n.z-t)||1;this.take(this.clouds,e+(n.x-e)/a*.85,0,t+(n.z-t)/a*.85,r,i)}sift(e,t,n,r=1){this.take(this.story?this.grains:this.sifts,e,0,t+.3,n,r)}scratch(e,t,n,r,i){let a=Math.hypot(n-e,r-t)+.3,{mesh:o}=this.take(this.scratches,(e+n)/2,.006,(t+r)/2,i,a);o.scale.set(a,1,.8),o.rotation.y=Math.atan2(t-r,n-e)}shadow(e,t,n,r){let{mesh:i}=this.take(this.shadows,e,.0055,t+n/2,r,1);i.scale.set(2.4,1,n)}clear(){for(let e of this.all)e.age=e.long,e.mesh.visible=!1}frame(e){for(let t of this.all)t.age+=e,t.uAge.value=Math.min(1,t.age/t.long),t.mesh.visible=t.age<t.long}},g9=24,_9=1.12,v9=2.3,y9=1.8,b9=1.9,x9=1.56,S9=1.25,C9=2.5,w9=2.2,T9=2.4,E9=14,eS=.25,tS=.46,nS=.14,rS=.17,iS=.44,aS=(e,t)=>!!e&&!!t&&e.pawn===t.pawn&&e.to===t.to&&e.kind===t.kind,oS=class{renderer;scene=new ac;eye=new w3;room=new c6;pawns=Array.from({length:8},(e,t)=>new gb(t));beasts={bishop:new ax,rook:new c9,queen:new e7};beast=this.beasts.queen;candle=new xb;marks=new Sx;shades=new p9;traces=new h9;life;page=new g5;speaker;dust=u6();stage=new i3;shiny=[];phase=`open`;selected=-1;hot=null;aim=null;leanTo=new H;lurching=!1;known=new Set;had=new Set;doorway=!1;loose=null;carrier=3;greeted=!1;told=new Set;enough=!1;dull=0;lastScene=0;held=0;pull=new V;hovered=!1;onFloor=!1;outer=!1;time=0;light=1;wantLight=1;doorLight=1;near=0;quietEnd=!1;down=null;queenBusy=!1;pausing=!1;hurry=!1;fallen=[];constructor(e){this.renderer=new _4({canvas:e,antialias:!0,powerPreference:`high-performance`,preserveDrawingBuffer:E3.capture});let{renderer:t,scene:n}=this;t.toneMapping=4,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,t.setClearColor(`#010205`),n.add(this.room.group,...Object.values(this.beasts).map(e=>e.group),this.candle.group,this.candle.light,this.marks.group,this.shades.group,this.traces.group,this.dust,...this.pawns.map(e=>e.group));let r=this.surroundings();n.traverse(e=>{for(let t of[e.material??[]].flat())t instanceof mh&&t.envMapIntensity>0&&!t.envMap&&(t.envMap=r,this.shiny.push({m:t,full:t.envMapIntensity}))}),this.speaker=new v(e=>this.hear(e),!E3.together);let i=this;this.life=new fx({pawns:this.pawns,get alive(){return i.hall.alive},get calm(){return i.phase===`choose`},get selected(){return i.selected},get sound(){return i.sound},get beast(){let{group:e,shown:t}=i.beast;return{x:e.position.x,z:e.position.z,shown:i.hall.over?0:t}}}),this.listen(e)}get sound(){return this.speaker.sound}surroundings(){let e=new ac,t=new l1(this.renderer),n=(t,n,r,i,a,o)=>{let s=new K(new Tm(n,r),new rd({color:t,side:2}));s.position.set(i,a,o),s.lookAt(0,0,0),e.add(s)};e.background=new W(.01,.013,.021),n(new W(5.2,6.6,9),2.4,6.5,0,1.6,-5),n(new W(.1,.14,.22),14,3,0,4,-7),n(new W(.55,.27,.1),5,1.4,-1.5,-1.6,5),n(new W(.05,.065,.1),5,6,-7,1,1),n(new W(.05,.065,.1),5,6,7,1,1);let r=t.fromScene(e,.015).texture;return t.dispose(),r}enter(){let{hall:e}=this;this.fallen.length=0,this.hovered=this.greeted=!1,this.told.clear(),this.dull=0,this.lastScene=this.time,this.held=0,this.candle.still=this.pausing=!1,this.pull.set(0,0),this.selected=-1,this.hot=this.aim=null,this.had=new Set(be(e.state).map(e=>`${e.by} ${e.who}`)),this.known=new Set(this.had),this.doorway=!1,this.life.reset(),this.movers=[],this.traces.clear(),this.carrier=bb(e.alive),this.onFloor=this.outer=!1,this.candle.close(!1),this.room.lay(e.rows),this.room.passage.visible=!1,this.eye.fit(e.rows),this.light=0,this.wantLight=1,this.doorLight=1,this.quietEnd=!1,this.queenBusy=!1,this.candle.level=0,this.candle.fear=0,this.pawns.forEach((t,n)=>{let r=e.state.pawns[n];r>=0?t.stand(t6(r),n6(r)):t.group.visible=!1});for(let e of Object.values(this.beasts))e.reset(),e.group.visible=!1;this.beast=this.beasts[e.beast];let{queen:t}=e.state,n=t>=0?t:e.sight.stain??0;this.beast.group.position.set(t6(n),0,n6(n)),this.sound&&(this.sound.voice=e.beast),this.room.stainA.value.w=1,this.room.stainA.value.z=this.room.stainB.value.z=0,this.moveStain(this.hall.sight.stain),this.remember(),this.phase=`open`,this.lookAlong(),this.room.stay(this.opening),this.show()}get opening(){let{state:e,rows:t}=this.hall;return X(e.turns/Math.ceil(re(e.pawns.filter(e=>e!==-3).length,t)*this.slack))}get slack(){return 1}closeDoor(){let{opening:e}=this,t=this.room.shove(e),n=this.hall.state.turns<=5;t&&(this.sound?.door(1-e,t),this.traces.sift(t*.7,v4.z,1.2,.8),(n||Math.random()<.5)&&this.life.glance(0,v4.z,n?3:2),e<=.75&&this.page.hint(`door`))}*slam(){let{candle:e,room:t}=this,n=e.level,r=this.pawns.filter((e,t)=>e.group.visible&&!this.fallen.some(e=>e.i===t));this.phase=`taking`,this.page.quiet(),this.select(-1),this.moveStain(null),t.shut(),yield*t3(.2),this.sound?.shut(),this.eye.bump(4),this.traces.sift(0,v4.z,1.4,1.4),this.doorLight=0;for(let e of r)e.jolt({q:4,wz:2.4,y:.8});r.length&&(yield*t3(.35),yield*Y(.4,t=>{e.level=n*(1-t)}),this.sound?.puff(e.group.position.x,e.group.position.z)),this.wantLight=this.light=0,yield*t3(.3),yield*this.blows()}get outThere(){return this.pawns.map((e,t)=>t).filter(e=>this.hall.state.pawns[e]===-1)}outside(){let{eye:e,room:t,candle:n,pawns:r,traces:i}=this,a=this.outThere,o=a.includes(this.carrier)?this.carrier:a[0]??-1;t.outside(),this.outer=!0,this.onFloor=t.passage.visible=!1,n.close(!1),i.clear(),this.beast.wantShown=this.beast.shown=0,this.beast.group.visible=!1,this.marks.setThreads([]),r.forEach(e=>{e.group.visible=!1});let s=X((1.25-e.aspect)/.75);[o,...a.filter(e=>e!==o)].forEach((e,t)=>{if(e<0)return;let n=t%2?1:-1,i=Math.ceil(t/2);r[e].stand(t?n*Z(.75+i*.42,.98-i*.09,s):-.62,v4.z+(t?Z(1.75+i*.38,1.6+i*.6,s)+e%3*.12:1.55))}),o>=0&&(this.carrier=o),n.lean.set(0,0),n.fear=0,n.level=+(o>=0),this.doorLight=.3,e.go(y3(e.aspect),0)}*blows(){let{candle:e}=this;this.outside(),yield*this.story(`blows`,T9,t=>{let n=[[.2,.7],[.33,.85],[.52,1.25]],r=0;return Y(t,t=>{for(this.light=this.wantLight=Math.max(.001,Q(t,0,.08));r<n.length&&t>=n[r][0];r++)this.blow(n[r][1],r-1);e.lean.multiplyScalar(.94)})})}blow(e,t){let{eye:n,room:r,candle:i,traces:a,sound:o}=this;r.strike(e),o?.beat(e),n.bump(e*2.2),a.sift(t*.5,v4.z,1.1,e*.65),a.puff(t*.6,v4.z+.25,.8*e);for(let t of this.outThere)this.pawns[t].jolt({q:2.6*e,wz:(1.6+t%3*.5)*e,y:.5*e});i.lean.set(0,.7*e)}get late(){return this.hall.over||this.hall.state.turns<=3}*flee(e){let t=this.pawns[e],{group:n,act:r,blob:i}=t,{x:a,z:o}=n.position,{eye:s,sound:c,traces:l,candle:u}=this,d=this.others(e),f=this.hall.over,p=this.heir(a,o);this.doorway=!0,yield*this.story(`flee`,w9,f=>{let p=h3(s.aspect,{x:a,z:o},d,0),m=.6,h=0,g=!1;return s.go(p,f*.2),Y(f,_=>{let v=X(_/m),y=X((_-m)/.26),b=X((_-.86)/.14),x=v*4,S=Math.min(3,Math.floor(x)),C=x-S;if(h3(s.aspect,{x:a,z:o},d,Q(v),p),S>h||v>=1&&!g){h=S;let e=n.position;c?.hop(e.x,e.z,.8),l.puff(e.x,e.z,.7)}v>=1&&!g&&(g=!0,c?.hush(f*.26),c?.leave(0,v4.z));let w=_3({x:a,z:o},v);n.position.set(w.x,0,Z(w.z,v4.z-.45,y*.45+b*.55)),r.y=v<1?1.04*C*(1-C):.42*Math.sin(Math.PI*(y*.62+b*.38)),r.q=v<1?.2*(1-4*C*(1-C))**3:-.16*Math.sin(Math.PI*y),r.wz=v<1?-.3:Z(-.3,.12,Q(y)),r.wx=v<1?.1*Math.sin(x*Math.PI):.18*Math.sin(Math.PI*y),t.uMelt.value=Q(b,0,.9),i.scale.setScalar(1-.7*r.y-.3*b),b>0&&this.carrier===e&&(u.level=Math.min(u.level,1-Q(b,0,.5)))})}),this.doorway=!1,n.visible=!1,f||(s.goHome(this.hurry?.35:.5),p>=0&&this.carrier===e&&this.stage.start(this.pass(p)))}lookAlong(){this.eye.go(d3(this.eye.aspect,n6(8)),0)}*watch(e){this.pausing=!0,this.hurry=!1;for(let t=0;t<e&&!this.hurry;)t+=yield;this.pausing=!1}*story(e,t,n){let r=this.told.has(e)?t/2:t;this.told.add(e),this.enough=!0,this.dull=0,this.pausing=!0,this.hurry=!1,yield*r3(n(r),()=>this.hurry?E9:1),this.pausing=!1,this.lastScene=this.time}spared(){let{state:e,sight:t}=this.hall;return t.queen===null?[]:Ce(e,t.queen).pawns.filter(t=>M(e.pawns[t],e.queen)===1&&ve(e,t).length)}get deaf(){return this.handsOff||this.phase===`open`||this.phase===`passage`||this.phase===`end`}get mine(){return this.hall.alive}get ways(){return this.selected>=0&&this.phase===`choose`&&!this.hall.over?this.hall.movesOf(this.selected):[]}get calls(){let{hall:e}=this;return this.phase===`choose`&&!e.over&&!this.handsOff?e.knocks.map(t=>({pawn:t,to:e.state.fell[t],kind:`knock`})):[]}get aimed(){return this.phase===`choose`?this.hot??this.aim:null}twice(e){return!0}placeOf(e){return{x:t6(e),z:n6(e)}}ray=new H;toWindow(e,t,n){let r=this.ray.set(e,t,n).project(this.eye.camera),{clientWidth:i,clientHeight:a}=this.renderer.domElement;return{x:(r.x+1)/2*i,y:(1-r.y)/2*a}}under(e,t){let n=null,r=.72;for(let i of this.mine){let a=this.hall.state.pawns[i];if(a<0)continue;let o=this.aside(i,t6(a),n6(a),e,t);if(o<r){r=o;let e=i===this.selected?this.ways.find(e=>e.kind===`stand`):void 0;n=e?{move:e}:{pawn:i}}}for(let i of this.calls){let a=this.fallen.find(e=>e.i===i.pawn),o=a&&this.toWindow(a.x,.1,a.z),s=o?Math.hypot(e-o.x,t-o.y)/this.cell(a.x,a.z):9;s<r&&(r=s,n={move:i})}for(let i of this.ways){if(i.kind===`stand`)continue;let a=t6(i.to),o=n6(i.to),s=this.toWindow(a,0,o),c=Math.hypot(e-s.x,(t-s.y)*1.15)/this.cell(a,o)-.1;c<r&&(r=c,n={move:i})}return n}press(e,t){return!1}release(){}moved(e,t){}aside(e,t,n,r,i){let a=this.toWindow(t,.05,n),o=this.toWindow(t,this.pawns[e].tall*.85,n),s=X(((r-a.x)*(o.x-a.x)+(i-a.y)*(o.y-a.y))/((o.x-a.x)**2+(o.y-a.y)**2||1));return Math.hypot(r-Z(a.x,o.x,s),i-Z(a.y,o.y,s))/this.cell(t,n)}cell(e,t){let n=this.toWindow(e-.5,0,t),r=this.toWindow(e+.5,0,t);return Math.max(28,r.x-n.x)}listen(e){let t=t=>{let n=e.getBoundingClientRect();return this.under(t.clientX-n.left,t.clientY-n.top)},n=t=>{let n=t&&`move`in t?t.move:null;e.style.cursor=t&&this.phase!==`end`?`pointer`:`default`,n===this.hot||aS(n,this.hot)||(this.hot=n,this.show())};e.addEventListener(`pointerdown`,r=>{let i=e.getBoundingClientRect();if(this.press(r.clientX-i.left,r.clientY-i.top))return;if(this.pausing){this.hurry=!0;return}if(this.deaf||r.button!==0&&r.pointerType===`mouse`)return;let a=t(r);this.down={target:a,id:r.pointerId},a&&`pawn`in a&&(this.aim=null,this.select(a.pawn)),r.pointerType===`mouse`&&n(a)}),e.addEventListener(`pointermove`,r=>{let i=e.getBoundingClientRect();this.moved(r.clientX-i.left,r.clientY-i.top),this.handsOff||this.down&&this.down.id!==r.pointerId||r.pointerType===`mouse`&&n(t(r))}),e.addEventListener(`pointerup`,e=>{this.release();let{down:n}=this;if(this.down=null,this.handsOff||!n||n.id!==e.pointerId)return;let r=t(e);r&&`move`in r&&n.target&&`move`in n.target&&aS(r.move,n.target.move)&&(e.pointerType===`mouse`||!this.twice(r.move)||aS(r.move,this.aim)?this.choose(r.move):(this.aim=r.move,this.show()))});for(let t of[`pointercancel`,`pointerleave`])e.addEventListener(t,()=>{this.release(),this.down=null,this.handsOff||n(null)});e.addEventListener(`contextmenu`,e=>e.preventDefault())}get lit(){return this.aimed}get blind(){return!1}ear(e){return e.kind===`knock`?`hears`:this.hall.ear(e)}movers=[];show(){let{hall:e,marks:t}=this,{state:n,sight:r}=e,i=this.phase===`choose`&&this.selected>=0&&!e.over;t.setThreads(be(n).filter(({by:e,who:t})=>!this.movers.includes(e)&&!this.movers.includes(t)).map(({by:e,who:t})=>{let r=n.pawns[e],a=n.pawns[t];return{key:`${e} ${t} ${r} ${a}`,x0:t6(r),z0:n6(r),x1:t6(a),z1:n6(a),dim:i&&(e===this.selected||t===this.selected)}}));let{ways:a,aimed:o,blind:s}=this,c=r.queen!==null&&!this.queenBusy&&!e.over,l=a.map(e=>c&&dt(n,e)?.plan.kind===`take`);t.setRings(a,this.lit,a.map(e=>s?null:this.ear(e)),l),t.setCalls(this.calls.flatMap(e=>{let t=this.fallen.find(t=>t.i===e.pawn);return t?[{x:t.x,z:t.z,hot:aS(e,o)}]:[]}));let u=o&&c?dt(n,o):null,d=u?.plan.kind===`take`;if(this.shades.set(e.beast,r.queen??0,u?.plan.cells??[],d),o&&r.queen===null&&r.stain!==null){let e=this.ear(o);this.leanTo.set(t6(o.to),n6(o.to),e===`hears`?1:e===`maybe`?.5:0)}else this.leanTo.z=0;u?.plan.cells.length&&u.plan.cells.length<=3&&this.page.hint(`shadow`),l.some(Boolean)&&this.page.hint(`red`);let f=this.selected>=0?n.pawns[this.selected]:-1;t.setFoot(t6(Math.max(0,f)),n6(Math.max(0,f)),i&&f>=0);let p=u?d?u.plan.cells:[]:c&&(!o||u)?we(n):[],m=p.map(e=>oe(u?.after??n,e));this.room.reach(c?P(n):[]),t.setDoom(p.map(e=>({x:t6(e),z:n6(e)}))),this.pawns.forEach((e,t)=>{e.afraid=m.includes(t)})}newThread(){let e=be(this.hall.state),t=e.map(e=>`${e.by} ${e.who}`),n=t.some(e=>!this.known.has(e));e.forEach(({by:e,who:n},r)=>{if(this.had.has(t[r]))return;this.life.touch(e,n),this.marks.spark(e,n);let{x:i,z:a}=this.pawns[n].group.position;this.sound?.touch(i,a)}),this.had=new Set(t);for(let e of t)this.known.add(e);n&&this.page.hint(`thread`)}*knocking(e,t){let{sound:n}=this,r=t6(t),i=n6(t),{body:a}=this.pawns[e],o=a.position.y;n?.knock(r,i),this.marks.wave(r,i,!0),this.eye.bump(.7),this.life.hear(r,i,!1),this.remember(),this.hall.sight.stain!==null&&this.stage.start(this.lurch(r,i)),this.stage.start(this.alert(r,i,1)),yield*Y(.7,e=>{a.position.y=o+.05*Math.abs(Math.sin(e*Math.PI*3))*(1-e*.5)}),a.position.y=o}remember(){let{noise:e,queen:t}=this.hall.state;this.marks.setMemory(e!==null&&t>=0?{x:t6(e),z:n6(e)}:null)}*lurch(e,t){this.lurching=!0;let{stainA:n,uLurch:r}=this.room,i=e-n.value.x,a=t-n.value.y,o=Math.hypot(i,a)||1;yield*Y(.85,e=>{let t=Math.min(1.15,o*.5)*Q(e,0,.16)*Math.exp(-3.2*e)*(1+.35*Math.cos(e*26))*(1-Q(e,.7,1));r.value.set(i/o*t,a/o*t,Q(e,0,.1)*(1-Q(e,.3,1)))}),r.value.set(0,0,0),this.lurching=!1}*walk(e,t=!1){this.enough=!1;let{candle:n,traces:r}=this,i=e.map(e=>{let{m:n,x0:i,z0:a,x1:o,z1:s,far:c}=e,{group:l,act:u}=this.pawns[n.pawn],d=Math.hypot(o-i,s-a)||1,f=(o-i)/d,p=(s-a)/d,m=Math.max(1,Math.round(d)),h=n.kind===`loud`?nS+rS*m:n.kind===`quiet`?tS:iS,g=0,_=!1,v=e=>{if(n.kind===`stand`){u.q=.36*Math.sin(e*Math.PI);return}let r,c;if(t)r=Q(e,0,.8),c=+Math.sin(e*Math.PI),u.y=.1*Math.sin(e*Math.PI),u.q=.12*Math.sin(e*Math.PI);else if(n.kind===`quiet`){let t=Q(e,.16,.4)*(1-Q(e,.74,1)),n=Math.sin(Math.PI*X(e/.28));!_&&e>.3&&(_=!0,this.sound?.quiet(o,s)),r=Q(e,.2,.94),u.y=.1*t,u.q=.2*n-.26*t,c=-.16*n+.24*Math.sin(Math.PI*Q(e,.15,1))}else if(n.kind===`loud`){let t=nS/h,n=X((e-t)/(1-t))*m,l=Math.min(m-1,Math.floor(n)),d=n-l,f=4*d*(1-d),p=Q(e,0,t*.8)*(1-Q(e,t,t+.08));r=(l+d)/m,u.y=f*(l?.3:.38),u.q=.42*p+(e>t?.24*(1-f)**3-.14*f:0),c=-.3*p+(e>t?.42*Math.cos(d*Math.PI)*Math.min(1,f*2)+.12:0)*(1-Q(e,.93,1)),l>g&&(g=l,y(Z(i,o,l/m),Z(a,s,l/m),.8))}else r=Q(e),u.y=4*e*(1-e)*.62,c=.3*Math.sin(e*Math.PI);l.position.set(Z(i,o,r),0,Z(a,s,r)),u.wx=f*c,u.wz=p*c,u.nx=-f*c*.4,u.nz=-p*c*.4},y=(e,t,n)=>{r.puff(e,t,c?n:.3),c&&r.crack(e,t,1,.8+n*.5),this.sound?.hop(e,t,c?n:.22)};return{at:v,end:()=>{Object.assign(u,{wx:0,wz:0,nx:0,nz:0,q:0,y:0}),(n.kind===`loud`||t)&&(r.puff(o,s,c?1.1:.3),c&&r.crack(o,s,1,1.5)),n.kind!==`stand`&&this.pawns[n.pawn].jolt(n.kind===`quiet`?{q:1.3}:{q:3.6,wx:f*1.6,wz:p*1.6})},seconds:h,done:!1}}),a=Math.max(...i.map(e=>e.seconds));yield*Y(a,e=>{for(let t of i){if(t.done)continue;let n=Math.min(1,e*a/t.seconds);t.at(n),n>=1&&(t.end(),t.done=!0)}n.lean.set(0,Math.sin(e*Math.PI)*.75)}),n.lean.set(0,0),this.movers=[],this.show()}*pass(e){let{candle:t}=this,n=this.carrier;this.carrier=e,n!==e&&(yield*Y(.1,e=>{t.level=Math.min(t.level,1-e)}),yield*this.kindle(e,.3))}*kindle(e,t){let n=this.pawns[e].group.position,r=this.candle.level;this.sound?.light(n.x,n.z),yield*Y(t,t=>{this.carrier===e&&(this.candle.level=Z(r,1,Q(t)))})}heir(e,t){let n=n=>{let r=this.hall.state.pawns[n];return Math.hypot(t6(r)-e,n6(r)-t)};return this.hall.alive.reduce((e,t)=>e<0||n(t)<n(e)?t:e,-1)}*leave(e){let t=this.pawns[e],{group:n,act:r,blob:i}=t,{x:a,z:o}=n.position,s=X(Math.abs(a)/3.5),c=v4.z+.42,l=a>.2?1:a<-.2?-1:e%2?1:-1;yield*t3(.1),this.sound?.leave(a*.5,v4.z);let u=this.heir(a,o);if(u>=0&&this.carrier===e&&this.stage.start(this.pass(u)),yield*Y(.62+s*.4,e=>{let t=Q(e);n.position.set(Z(a,0,Q(e,0,.8)),0,Z(o,c,t*Z(1,t,s*.75))),r.y=.05*Math.abs(Math.sin(e*Math.PI*3)),r.wx=.12*Math.sin(e*Math.PI*3)*(1-e),r.wz=-.2*Math.sin(e*Math.PI)}),!this.doorway){this.doorway=!0,this.sound?.nod(0,c);for(let e of this.hall.alive)this.life.turn(e,0,v4.z,.8,.05+e%4*.05,.9);yield*Y(.5,e=>{let t=Q(e,0,.22)*(1-Q(e,.86,1)),n=Math.sin(Math.PI*X((e-.24)/.27))+Math.sin(Math.PI*X((e-.53)/.27));r.y=0,r.wx=l*.3*t,r.wz=.34*t,r.nx=l*.25*t,r.nz=(.25+.5*n)*t,r.q=.08*n*t}),this.doorway=!1}this.traces.shadow(0,c,this.hall.rows+2,1.5),yield*Y(.36,e=>{n.position.z=Z(c,v4.z-.45,e),r.wz=-.15*Math.sin(e*Math.PI),t.uMelt.value=Q(e,.15,.9),i.scale.setScalar(1-e)}),n.visible=!1}*beat(e,t){let{beast:n,candle:r}=this,i=t6(t),a=n6(t),o=Math.sign(i-t6(e.to)||i||1);this.phase=`taking`,this.sound?.creak(i,a,1),n.limp(o),yield*Y(.8,e=>{n.group.rotation.z=-o*(Math.PI/2-.05)*e**3,n.group.position.y=.4*e**3}),this.sound?.crash(i+o*1.4,a),this.eye.bump(2.4),this.marks.wave(i+o,a,!0),n.limp(o);let s=this.pawns.map((e,t)=>t).filter(e=>this.pawns[e].group.visible&&this.hall.state.pawns[e]===-1&&this.pawns[e].group.position.z>v4.z+.5),c=1.6,l=.32;this.page.hint(`beaten`,!0,c+s.length*l+2),yield*Y(c,e=>{this.doorLight=1+.5*Q(e),r.fear=0});for(let e of s)this.stage.start(this.leave(e)),this.sound?.quiet(this.pawns[e].group.position.x,this.pawns[e].group.position.z),yield*t3(l);yield*Y(.6,e=>{r.level=1-e}),yield*t3(1.4)}*alert(e,t,n){let{beast:r}=this;this.held=eS,yield*t3(eS),this.sound?.creak(r.group.position.x,r.group.position.z,n),r.hear(e,t)}*meet(){let{beast:e,eye:t,pull:n}=this;if(this.moveStain(null),this.greeted){e.wantShown=1;return}this.greeted=!0;let{x:r,z:i}=this.pawns[this.carrier].group.position,{x:a,z:o}=e.group.position,s=Math.hypot(a-r,o-i)||1,c={x:r,z:i,pull:e=>{n.set((a-r)/s*e*1.5,(o-i)/s*e*1.5)},shade:e=>{this.doorLight=1-e}};this.cueAt(a,o,.7),yield*this.story(`appear`,v9,n=>(t.go(this.hall.beast===`queen`?m3(t.aspect,{x:r,z:i},{x:a,z:o},this.others(this.carrier)):p3(t.aspect,{x:r,z:i},{x:a,z:o},this.hall.beast===`rook`),n*.32),n3(d6.appear(e,c,n),function*(){yield*t3(n*.8),t.goHome(n*.2+.3)}()))),this.hurry&&t.goHome(.35),n.set(0,0),this.doorLight=1,e.wantShown=1}onTheWay(e,t,n,r,i){let a=r-t,o=i-n,s=a*a+o*o,c=null,l=2.3;for(let r of e){let{x:e,z:i}=this.pawns[r].group.position,u=X(((e-t)*a+(i-n)*o)/(s||1)),d=Math.hypot(t+a*u-e,n+o*u-i);u>.2&&d>.8&&d<l&&(l=d,c={i:r,k:u})}return c}*past(e){let{life:t,candle:n,eye:r,beast:i}=this,{x:a,z:o}=this.pawns[e].group.position,{x:s,z:c}=i.group.position,l=!this.told.has(`past`);t.breathless=e,n.still=e===this.carrier,this.cueAt(a,o),yield*this.story(`past`,x9,t=>{let n=d6.past(i,this.prey(e,a,o),t);return l?(r.go(f3(r.aspect,{x:a,z:o},{x:s,z:c,wide:i.wide},this.others(e)),t*.36),n3(n,(function*(){yield*t3(t*.76),r.goHome(t*.24+.2)})())):n}),l&&this.hurry&&r.goHome(.35),t.breathless=-1,n.still=!1}*fooled(e,t,n){let{beast:r,eye:i}=this,{x:a,z:o}=r.group.position,s={...this.prey(0,e,t),tall:0,onto:n},c=!!r.shoves&&!this.told.has(`pound`);this.cueAt(e,t),yield*this.story(`pound`,S9,n=>{let l=d6.pound(r,s,n);return c?(i.go(p3(i.aspect,{x:e,z:t},{x:a,z:o},!0),n*.4),n3(l,(function*(){yield*t3(n*.8),i.goHome(n*.2+.3)})())):l}),c&&this.hurry&&i.goHome(.35)}answered(e){}*queenTurn(){let{hall:e,beast:t}=this,n={...e.sight},{lure:r,noise:i}=e.state,a=n.queen===null?[]:Te(e.state),o=e.answer();e.over||this.answered(o),this.queenBusy=!0,this.room.reach([]),this.marks.setDoom([]),this.pawns.forEach((e,t)=>{e.afraid=t===o.taken});let{x:s,z:c}=t.group.position,l=t6(o.to),u=n6(o.to),d=M(o.from,o.to),f=o.why===`noise`||o.why===`near`,p=t.wantShown>0||o.seenAfter,m=!this.greeted&&o.seenAfter,h=this.spared();if(o.taken>=0){yield*this.take(o,s,c,l,u);return}if(d){let e=r&&f&&i!==null,n=e?.3+d*.05:f?.42+d*.07:.55+d*.09,g=e=>{o.seenAfter&&!m&&e>.25&&(t.wantShown=1)};p||this.moveStain(null);let _=this.enough||h.length&&!this.hovered?null:this.onTheWay(a,s,c,l,u);if(e){let e=Math.hypot(l-s,u-c),r=i===o.to?Math.max(0,1-t.gap/e):1,a=Z(s,l,r),d=Z(c,u,r),f=t6(i),h=n6(i),_=Math.max(1,Math.hypot(f-a,h-d));r>.02&&(yield*this.drag(s,c,a,d,n,!0,g)),this.moveStain(null),m&&(yield*this.meet());let v=t.shoves&&_>1.5?.35/_:1/_;p?yield*this.fooled(a+(f-a)*v,d+(h-d)*v,i===o.to):(this.sound?.pound(t6(i),n6(i)),this.eye.bump(1.2),yield*t3(.3));let{x:y,z:b}=t.group.position;Math.hypot(l-y,u-b)>.02&&(yield*this.drag(y,b,l,u,.34,!1,()=>{},1))}else if(_){let{i:e,k:t}=_,r=Z(s,l,t),i=Z(c,u,t),a=t<.5?1:2;yield*this.drag(s,c,r,i,Math.max(.22,n*t),f,()=>{},a),yield*this.past(e),t<.98&&(yield*this.drag(r,i,l,u,Math.max(.22,n*(1-t)),f,()=>{},3-a))}else yield*this.drag(s,c,l,u,n,f,g)}m&&(yield*this.meet()),o.why===`still`&&(this.sound?.creak(l,u,.2),yield*t3(.6)),(o.why===`listen`||o.why===`dazed`)&&(yield*t3(.25)),t.wantShown=+!!o.seenAfter,this.queenBusy=!1,n.queen!==null||!o.seenAfter?this.moveStain(e.sight.stain):this.moveStain(null),this.remember(),this.show(),a.length&&this.page.hint(`unheard`,!0),f&&e.sight.stain!==null&&this.life.hear(t6(e.sight.stain),n6(e.sight.stain),!0);let{noise:g}=e.state;if(g===null?r&&f&&d?d6.seek(t):t.forget():t.listen(t6(g),n6(g)),h.length){let n=h.find(t=>e.state.pawns[t]===g)??h[0],r=e.state.pawns[n];if(this.page.hint(`thread`,!0),!this.hovered&&!this.enough){yield*this.hover(n);return}t.sniff(t6(r),n6(r)),this.sound?.creak(l,u,.35)}!this.enough&&++this.dull>=3&&this.time-this.lastScene>10&&e.alive.length>1?yield*this.hush(l,u):yield*t3(.12)}*hush(e,t){let{hall:n,beast:r,pull:i,life:a}=this,o=n.sight.queen===null&&n.sight.stain!==null?{x:t6(n.sight.stain),z:n6(n.sight.stain)}:{x:e,z:t},s=this.pawns[this.carrier].group.position,c=Math.hypot(o.x-s.x,o.z-s.z)||1;yield*this.story(`hush`,y9,e=>(this.sound?.breath(o.x,o.z,e*.8),a.hear(o.x,o.z,!0),n.sight.queen!==null&&r.hear(s.x,s.z),Y(e,e=>{let t=Q(e,0,.45)*(1-Q(e,.72,1));this.doorLight=1-.85*t,i.set((o.x-s.x)/c*t*1.5,(o.z-s.z)/c*t*1.5)}))),i.set(0,0),this.doorLight=1;let{noise:l}=n.state;l===null?r.forget():r.listen(t6(l),n6(l))}others(e){return[...this.hall.alive.filter(t=>t!==e).map(e=>{let t=this.hall.state.pawns[e];return{x:t6(t),z:n6(t)}}),...this.fallen.map(e=>({...e,lies:!0}))]}*hover(e){let{beast:t,eye:n}=this,r=this.hall.state.pawns[e],i=t6(r),a=n6(r),{x:o,z:s}=t.group.position,c=this.prey(e,i,a),l=this.others(e);this.hovered=!0,this.cueAt(i,a);let{sound:u}=this;yield*this.story(`covered`,C9,function*(e){n.go(f3(n.aspect,{x:i,z:a},{x:o,z:s,wide:t.wide},l),e*.32),u?.lower(i,a,e*.42),yield*r3(t.hover(c),()=>1/(e*.34)),u?.creak(o,s,.35),yield*t3(e*.38),n.goHome(e*.28),yield*t.rise(c,e*.28)}),this.hurry&&n.goHome(.35)}cueAt(e,t,n=.6){let r=0;this.beast.cue=i=>{let{sound:a}=this;if(i===`open`||i===`shut`)a?.slit(e,t,i===`open`);else if(i===`come`)a?.come(e,t);else if(i===`breath`)a?.breath(e,t,n);else if(i===`sniff`)a?.sniff(e,t);else if(i===`rise`)a?.rise(e,t,n);else if(i===`turn`)a?.creak(e,t,1);else if(i===`glint`)a?.glint(e,t,r++);else if(i===`tower`)a?.tower(e,t),this.eye.bump(.8),this.life.hear(e,t,!0);else if(i===`cage`)a?.cage(e,t),this.eye.bump(1);else if(i===`twist`)a?.twist(e,t,n);else if(i===`blow`)a?.blow(e,t);else if(i===`thud`)a?.thud(e,t),this.eye.bump(1.2);else if(i===`roll`)a?.roll(e,t),this.traces.puff(e,t,1.2,1);else if(i===`quake`)a?.quake(e,t,n),this.traces.sift(e,t,n+.5),this.stage.start(Y(n,()=>{this.eye.bump(.55)}));else if(i===`break`){a?.break(e,t),this.eye.bump(2.6),this.traces.cloud(e,t,this.eye.camera.position,.85,.8);for(let n of[-.6,.6])this.traces.puff(e+n,t+.4,1.3,1.1);this.life.hear(e,t,!0)}else i===`slam`?a?.slam(e,t):a?.pound(e,t),this.eye.bump(i===`slam`?4:2.4),i===`slam`&&(this.traces.cloud(e,t,this.eye.camera.position,.95,1.05),this.traces.crack(e,t,1,2.4,6)),this.phase!==`taking`&&(this.traces.crack(e,t,1,2.6,7),this.traces.puff(e,t,1.3,1),this.life.hear(e,t,!0))}}prey(e,t,n){let{x:r,z:i}=this.beast.group.position,a=Math.hypot(t-r,n-i)||1;return{ux:(t-r)/a,uz:(n-i)/a,away:a,tall:this.pawns[e].tall}}*drag(e,t,n,r,i,a,o=()=>{},s=3){let{beast:c,hall:l}=this,u=c.shoves?s:0,d=n-e,f=r-t,p=Math.hypot(d,f)||1,m=a?.9:.2,h=e=>c.gait?c.gait(e,a,s):X((a?e**1.7:Q(e))+Math.sin(e*Math.PI*(4+p))*.018*(1-e)),g=u?u*4+1:c.scores?15:6;this.sound?.scrape(Array.from({length:g},(i,a,o=a/(g-1))=>({k:o,x:Z(e,n,h(o)),z:Z(t,r,h(o))})),i,m,Array.from({length:Math.max(0,u-1)},(e,t)=>(t+.8)/u));let _=0,v=!1,y=l.beast===`rook`?(.25+.75*this.near)*(a?1:.6):0;yield*Y(i,i=>{let s=h(i);c.group.position.set(Z(e,n,s),0,Z(t,r,s)),_<u-1&&i>=(_+.8)/u&&(_++,this.eye.bump(.5+y*1.5),c.shown>.3&&this.traces.puff(c.group.position.x+d/p*.4,c.group.position.z+f/p*.4,.8,.7)),c.scores&&!v&&s>0&&(v=!0,c.shown>.3&&p>.6&&(this.traces.scratch(e,t,n,r,1.5),this.traces.puff(e,t,1,.7))),c.haul(d/p,f/p,i,a),o(i)}),c.halt(d/p,f/p,a),(c.shown>.3||y)&&this.eye.bump(.25+m*.4+y),(u||c.scores&&p>.6)&&c.shown>.3&&this.traces.puff(n+d/p*.4,r+f/p*.4,1.1,.8)}*take(e,t,n,r,i){let{beast:a,candle:o,hall:s}=this,{taken:c}=e,l=r-t,u=i-n,d=Math.hypot(l,u),f=l/d,p=u/d;this.phase=`taking`,this.page.quiet(),this.moveStain(null),a.wantShown=1,this.greeted=!0;let{gap:m}=a,h=r-f*m,g=i-p*m;d>1.5?yield*this.drag(t,n,h,g,.3+d*.05,!0):yield*Y(.3,e=>{a.group.position.set(Z(t,h,Q(e)),0,Z(n,g,Q(e)))}),this.carrier!==c&&this.stage.start(this.pass(c));let _=f3(this.eye.aspect,{x:r,z:i},{x:h,z:g,wide:a.wide},this.others(c)),v=this.victim(c,r,i,f,p);if(yield*this.seize(e,1.9,e=>(this.cueAt(r,i,e*.31),this.eye.go(_,Math.min(1,e*.45)),this.sound?.lower(r,i,e*.6),d6.take(a,v,e))))return;v.out(),this.sound?.hum.set(0,0,.03),this.wantLight=this.light=0,this.eye.goHome(0),this.page.uncall(),this.selected=-1,yield*t3(a.drops?.95:.55),a.drops||this.sound?.fall(r,i),this.layDown(c,r,i),a.group.position.set(r,0,i),a.stand(f,p);let y=s.over||s.sight.queen!==null,b=!y&&!!a.shoves;a.shown=a.wantShown=y||b?1:0,this.queenBusy=!1,this.remember(),o.fear=0,o.lean.set(0,0),a.drops||(yield*t3(.6)),this.wantLight=1,a.drops&&(yield*this.plunge(c)),this.page.wake();let x=this.heir(r,i);x>=0&&(this.carrier=x,this.stage.start(this.kindle(x,.9))),b||this.moveStain(s.sight.stain),a.calm(),this.show();let{x:S,z:C}=this.pawns[c].group.position;this.life.mourn(S,C),s.knocks.length&&this.page.hint(`knock`),yield*t3(.75),b&&(a.wantShown=0,this.moveStain(s.sight.stain),yield*t3(.3))}victim(e,t,n,r,i){let{candle:a}=this,o=!0;return{...this.prey(e,t,n),pawn:this.pawns[e],fear:e=>{a.fear=e,a.lean.set(r*.35*e,i*.35*e)},lean:(e,t)=>{a.lean.set(e,t)},out:()=>{o&&(o=!1,a.level=0,this.sound?.puff(t,n))},dim:e=>{this.light=this.wantLight=Math.max(.001,e)}}}*seize(e,t,n){return yield*this.story(`take`,t,n),!1}*plunge(e){let{group:t,blob:n}=this.pawns[e],{x:r,z:i}=t.position,a=t.rotation.y,o=.34;this.sound?.drop(r,i,o),yield*Y(o,e=>{t.position.y=4.2*(1-e*e),t.rotation.set(1.5*(1-e),a,.9*(1-e)),n.visible=e>=1}),this.sound?.fall(r,i),this.traces.puff(r,i,1.2,.9),this.traces.crack(r,i,.8,1.3,4),this.eye.bump(1.4),yield*Y(.16,e=>{t.position.y=.64*e*(1-e)})}layDown(e,t,n){let r=(e,t)=>{let r=Math.abs(e)>=4?.4:0;for(let n of this.fallen)Math.hypot(n.x-e,n.z-t)<.2&&(r-=5);for(let n of this.hall.alive){let i=this.hall.state.pawns[n];Math.hypot(t6(i)-e,n6(i)-t)<.8&&(r-=.5)}return r+(t>n?.2:0)},i=[[-.5,.5],[.5,.5],[-.5,-.5],[.5,-.5]].map(([e,r])=>({x:t+e,z:n+r})).reduce((e,t)=>r(t.x,t.z)>r(e.x,e.z)?t:e);this.fallen.push({...i,i:e});let a=(i.x-t)*(i.z-n)>0?Math.PI/4:-Math.PI/4;this.pawns[e].lie(i.x,i.z,a+(Math.random()<.5?Math.PI:0)+(Math.random()-.5)*.2)}moveStain(e){let{stainA:t,stainB:n}=this.room;if(this.stainOn=e!==null,e===null)return;let r=t6(e),i=n6(e);t.value.x===r&&t.value.y===i&&t.value.z>.01||(n.value.copy(t.value),t.value.set(r,i,0,Math.random()*50))}stainOn=!0;*idle(){let e=1.5,t=0;for(;;){let n=yield;t+=n;let{beast:r}=this;this.phase===`choose`?t<e||(t=0,e=1.6+Math.random()*3.4,this.hall.state.noise!==null||r.shown<.5||r.fidget()&&this.sound?.creak(r.group.position.x,r.group.position.z,.12)):(e=1.4+Math.random()*2,t=0)}}hear(e){let{x:t,z:n}=this.candle.group.position;e.voice=this.hall.beast,e.listen(t,n,.001),this.quietEnd||e.light(t,n)}resize(e,t,n){this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.eye.fit(this.hall.rows,e/t),this.phase===`open`&&this.pausing&&this.lookAlong(),this.room.mirror.resize(e,t),this.dust.userData.size.value=t*n*.055}get worry(){return 0}nearness(){let{hall:e,beast:t}=this,n=0;if(!e.over)for(let r of e.alive){let e=this.pawns[r].group.position,i=t.group.position;n=Math.max(n,X(1-(Math.max(Math.abs(e.x-i.x),Math.abs(e.z-i.z))-1)/4))}return n}frame(e){let{hall:t,beast:n,candle:r,room:i}=this;this.time+=e,y4.uTime.value=this.time,this.stage.frame(e),this.life.frame(e,this.carrier);for(let t of this.pawns)t.frame(e,this.time);r.draught.copy(this.life.draught).multiplyScalar(1-Math.min(1,this.pull.length())).add(this.pull),this.light=this.wantLight===0?0:a3(this.light,this.wantLight,2.2,e),this.near=a3(this.near,this.nearness(),2.5,e),r.fear=this.phase===`taking`?r.fear:Math.max(this.worry,this.near*.35*n.shown);let a=this.pawns[this.carrier];this.loose?(r.group.position.copy(this.loose),r.group.quaternion.identity(),r.group.visible=r.level>.001):this.onFloor?(r.group.position.set(0,0,9),r.group.quaternion.identity(),r.group.visible=r.level>.001):(a.top(r.group.position,r.group.quaternion),r.group.visible=a.group.visible&&(r.level>.001||this.light>.02&&t.state.pawns[this.carrier]>=0)),r.frame(e,this.time,1),this.held>0&&(this.held-=e),n.frame(this.held>0&&n.shown>=n.wantShown?0:e),i.frame(e),this.traces.frame(e),this.marks.frame(e),this.shades.frame(e),this.traces.group.visible=this.light>.02,this.shades.group.visible=this.marks.group.visible=this.traces.group.visible&&!this.outer;let{stainA:o,stainB:s,uLurch:c}=i,{leanTo:l}=this;if(!this.lurching){let t=l.x-o.value.x,n=l.y-o.value.y,r=Math.hypot(t,n)||1,i=this.phase===`choose`?Math.min(.95,r*.4)*l.z:0;c.value.set(a3(c.value.x,t/r*i,9,e),a3(c.value.y,n/r*i,9,e),a3(c.value.z,i*.35,9,e))}o.value.z=a3(o.value.z,+!!this.stainOn,this.stainOn?2.6:5,e),s.value.z=a3(s.value.z,0,5,e),this.eye.frame(e),this.marks.size(this.eye.camera,this.renderer.domElement.clientHeight),this.page.frame(e),this.names();let{sound:u}=this;u&&(u.listen(r.group.position.x,r.group.position.z+.3),!this.quietEnd&&this.wantLight>0&&u.hum.set(this.near,1));let d=this.doorLight*this.light*this.tremble;y4.uDoorGlow.value=d*(.72+.28*i.open),i.door.intensity=g9*d*(.5+.5*i.open);for(let{m:e,full:t}of this.shiny)e.envMapIntensity=t*this.light;this.renderer.toneMappingExposure=_9}get tremble(){let{state:e,over:t}=this.hall,n=this.time,r=t?0:X((6-e.turns)/5);return r?1-(.14+.26*r)*X(.5+.5*Math.sin(n*9.1)*Math.sin(n*23.7)+.45*Math.sin(n*41)*Math.sin(n*3.3)):1}still=``;odd=!1;draw(e=!1){if(E3.blind)return;let{renderer:t,scene:n,eye:r,room:i,candle:a,beast:o}=this,s=[a.group.position,...this.pawns.flatMap(e=>[e.group.position,e.body.rotation,e.body.position])].map(e=>`${e.x.toFixed(3)} ${e.y.toFixed(3)} ${e.z.toFixed(3)}`).join()+this.pawns.map(e=>e.form).join();(s!==this.still||o.group.visible)&&(t.shadowMap.needsUpdate=!0),this.still=o.group.visible?``:s,this.odd=!this.odd,(this.odd||e)&&i.mirror.take(t,n,r.camera,r.aim,[i.floor,this.marks.group,this.shades.group,this.traces.group,this.dust,...Object.values(this.beasts).map(e=>e.blob),...this.pawns.map(e=>e.blob)]),t.render(n,r.camera)}warm(){let{scene:e,renderer:t}=this,n=Object.values(this.beasts).map(e=>e.material),r=[],i=t.getContext();e.traverse(e=>{let{visible:t,frustumCulled:n}=e;r.push(()=>{e.visible=t,e.frustumCulled=n}),e.visible=!0,e.frustumCulled=!1});for(let r of[!1,!0]){for(let e of n)e.alphaHash=r,e.needsUpdate=!0;t.compile(e,this.eye.camera),this.room.mirror.into(t,()=>{t.compile(e,this.eye.camera)})}for(let e of[!1,!0]){for(let t of n)t.alphaHash=e,t.needsUpdate=!0;this.draw(!0)}for(let e of r)e();this.still=``,this.draw(),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,new Uint8Array(4))}advance(e){for(let t=Math.round(e*60);t>0;t--)this.frame(1/60);this.draw(!0)}};export{bt as $,uf as A,de as At,Ea as B,Q as C,le as Ct,C4 as D,ce as Dt,v4 as E,j as Et,G as F,E as Ft,fh as G,rd as H,ws as I,D as It,th as J,lp as K,Cm as L,T as Lt,Tl as M,we as Mt,df as N,be as Nt,e3 as O,it as Ot,_d as P,he as Pt,vo as Q,wm as R,p as Rt,Y as S,ue as St,y4 as T,L as Tt,mh as U,K as V,Tm as W,V as X,wg as Y,H as Z,n3 as _,A as _t,yb as a,vt as at,r3 as b,ge as bt,n6 as c,mt as ct,b3 as d,ct as dt,St as et,y3 as f,O as ft,s3 as g,ie as gt,x3 as h,k as ht,_b as i,Tt as it,dl as j,me as jt,E4 as k,at as kt,E3 as l,pt as lt,d3 as m,M as mt,b9 as n,wt as nt,d6 as o,Ct as ot,S3 as p,se as pt,Em as q,_5 as r,xt as rt,t6 as s,_t as st,oS as t,Et as tt,C3 as u,lt as ut,X as v,ae as vt,t3 as w,N as wt,Z as x,ne as xt,a3 as y,_e as yt,sn as z};