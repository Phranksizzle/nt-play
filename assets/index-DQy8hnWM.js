var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u={tickRate:30,snapshotRate:15,lobby:{squads:4,squadSize:3,squadColors:[`#e8b23a`,`#3aa6e8`,`#e8573a`,`#6fd36f`],callsigns:[`Kestrel`,`Heron`,`Magpie`,`Osprey`]},player:{radius:.4,health:100,speed:{crouch:1.5,walk:2.5,jog:4.5,sprint:6},stamina:{max:100,sprintDrainPerSec:12.5,regenPerSec:20,regenDelaySec:1.5},noiseRange:{crouch:2,walk:5,jog:8,sprint:12},meleeReach:2.2,downedCrawl:.8,downedSeconds:30,reviveSeconds:4,reviveHealth:30,interactReach:2.2,aimSpeedFactor:.5,heavyFactor:.85},weapons:{bat:{type:`melee`,damage:50,swingSec:.9,stamina:15,soundRange:6},pistol:{type:`gun`,damage:35,magazine:12,fireSec:.25,reloadSec:1.8,soundRange:80,range:60,ammo:`pistol`},rifle:{type:`gun`,damage:75,magazine:5,fireSec:.9,reloadSec:2.6,soundRange:150,range:120,ammo:`rifle`}},heal:{bandage:{health:25,seconds:3},medkit:{health:75,seconds:6}},dead:{walker:{health:100,speed:1.2,windupSec:1.2,damage:15,reach:2,radius:.4},runner:{health:60,speed:6.5,windupSec:.6,damage:10,reach:1.8,radius:.4,staggerSec:.5},headMultiplier:3,playerHeadMultiplier:2,sightLight:12,sightDark:4,moanRange:20,chainWakeRadius:8,chainWakeChance:.5,contactWakeRadius:.9,searchWaitSec:8,loseTargetSec:6,ebbDormantSec:10,attackCooldownSec:1},tide:{lowSec:100,highSec:40,warningSec:30,surgePerSquad:12,runnerShare:.15,runnerWindowSec:10,presenceMultiplier:1,dormantPerBlock:10,noisePerMetre:.025,noiseDecayPer10s:.05,pingThreshold:15},verbs:{door:{openRange:2,pickSec:12,pickRange:3,smashSec:2,smashRange:30,gap:1.4,health:100,weldedHealth:450,weldSec:6,weldRange:4,deadDps:5},shelf:{liftSec:1.5,liftRange:2,sweepSec:3,sweepRange:15},container:{jimmySec:8,jimmyRange:3,prySec:2,pryRange:30}},light:{streetRadius:14,beamRange:10,beamWakeSec:1.5,beamCos:.9},itemRounds:{pistol:6,ammo_pistol:12,ammo_box:16,rifle:10},city:{blocks:7,blockSize:60,street:10,nodes:[6,4,2],keysPerRing:[2,3,1],shelfItems:[1,3],dormant:{none:4,edge:10,inside:25,infestedExtra:10},streetLightShare:[1,.6,.25,.5],simRadius:130,viewRadius:140,fixtureRadius:70},night:{presets:{20:[[`board`,60,0],[`ring`,240,1],[`gate`,60,1],[`ring`,300,2],[`gate`,60,2],[`ring`,240,3],[`finale`,240,4]],40:[[`board`,90,0],[`ring`,390,1],[`gate`,120,1],[`ring`,600,2],[`gate`,120,2],[`ring`,480,3],[`finale`,480,4]],long:[[`board`,2,0],[`ring`,3e3,1],[`finale`,60,4]],test:[[`board`,3,0],[`ring`,12,1],[`gate`,5,1],[`ring`,12,2],[`gate`,5,2],[`ring`,12,3],[`finale`,40,4]]},tideByRing:{0:[100,40],1:[100,40],2:[90,45],3:[70,50],4:[40,60]},warningSec:30,surgeByRing:{1:12,2:18,3:24,4:24},runnerShareByRing:{1:.15,2:.2,3:.25,4:.3},presence:{none:.5,edge:1,inside:2},tideMoveSec:20,tideMoveMargin:8,pingThreshold:15,pingSec:90,drownedEverySec:3,drownedCount:2,exit:{keysNeeded:2,seats:6,holdoutSec:120,boardingSec:30,radius:7,noisePer10s:20,soundRange:400},finaleNoisePerDead:.01,finaleCap:30,score:{extracted:100,food:1,civilian:50,critical:300}},social:{voiceRange:25,voiceDeadRange:8,flares:3,flareSec:25,chairPings:3,chairPingSec:60,rescueSec:4,historySec:4,radio:{syncRange:3,syncSec:2,allianceSec:120},survivors:{critical:2,civilian:4,bittenMin:1,bittenMax:2,symptomSec:[180,360],turnSec:45,grabRange:3,grabSaveSec:2,screamRange:150,panicRange:30,panicSec:20,calmSec:2,panicRunnerRange:5,panicRunner:.6,panicDowned:.4,panicGunfire:.1,healthyTellChance:.4,exitSeats:4}},ops:{cutSec:4,restoreSec:6,restoreRange:30,generatorSec:120,generatorRange:180,boardSec:20,boardRange:15,boardHealth:200,rigSec:3,fuseSec:6,blastRange:400,blastRadius:7,blastDamage:80,strikeLockSec:30},specials:{firstSec:50,everySec:45,capRing1:2,cap:3,siren:{base:`runner`,health:90,noisePerSec:6,screamRange:60},jammer:{base:`walker`,health:200,range:30},courier:{base:`runner`,health:70,smellM:70},lurker:{base:`runner`,health:120,aloneM:15,dragM:20,dragSpeed:3,damagePerSec:6},bloat:{base:`walker`,health:150,splashM:6,markSec:45,markWakeM:12},warden:{base:`walker`,health:300},tide:{firstRespawnSec:5,respawnSec:20,attackSec:1,reach:2.2,damage:15,scorePerDown:50}}},d={size:80,spawns:[[-30,-30],[30,-30],[-30,30],[30,30]],boxes:[{x:-6,z:24,w:4.5,d:2,h:1.5,label:`car`},{x:8,z:-24,w:4.5,d:2,h:1.5,label:`car`}],tideEntries:[[-38,0],[38,0],[0,-38],[0,38]],items:[{kind:`bandage`,x:10,z:28}],rooms:[{name:`grocery`,x:0,z:0,w:24,d:16,doors:[{side:`s`,offset:6},{side:`n`,offset:-6,locked:!0}],shelves:[{x:-6,z:-2,loot:[`bandage`,`ammo_pistol`,`food`,`food`]},{x:2,z:-2,loot:[`food`,`food`,`food`,`bandage`]},{x:-6,z:4,loot:[`food`,`food`]},{x:8,z:-5,loot:[`food`,`bandage`,`food`]}]},{name:`pharmacy`,x:-22,z:14,w:10,d:10,doors:[{side:`e`,offset:0,locked:!0}],shelves:[{x:-24,z:12,loot:[`bandage`,`bandage`,`bandage`]},{x:-24,z:17,loot:[`bandage`,`bandage`],locked:!0}]},{name:`gun store`,x:22,z:-16,w:12,d:8,doors:[{side:`w`,offset:0,locked:!0}],shelves:[{x:25,z:-17,loot:[`pistol`,`ammo_pistol`,`ammo_pistol`],locked:!0},{x:21,z:-13.5,loot:[`ammo_pistol`]}]},{name:`house`,x:20,z:20,w:8,d:12,doors:[{side:`w`,offset:2}],shelves:[{x:22,z:17,loot:[`pistol`,`food`]}]},{name:`house`,x:-20,z:-18,w:14,d:8,doors:[{side:`s`,offset:-3}],shelves:[{x:-24,z:-20,loot:[`bandage`,`ammo_pistol`]}]}],lights:[[-34,-34],[34,-34],[-34,34],[34,34],[0,-34],[0,34]]},f={lot:30,fillers:{house_a:{districts:[`residential`,`hospital`,`police`,`docks`,`commercial`],weight:3,rooms:[{name:`house`,x:-2,z:-5,w:12,d:10,doors:[{side:`s`,offset:2}],shelves:[{x:-6,z:-8},{x:2,z:-8}]}],boxes:[{x:9,z:8,w:4.5,d:2,h:1.5,label:`car`}],dormant:[[6,2],[-8,9]]},house_b:{districts:[`residential`,`hospital`,`docks`],weight:3,rooms:[{name:`house`,x:-5,z:0,w:10,d:14,doors:[{side:`e`,offset:-3,locked:!0},{side:`n`,offset:0}],shelves:[{x:-8,z:4},{x:-8,z:-4}]}],boxes:[],dormant:[[8,-6],[8,6]]},house_pair:{districts:[`residential`],weight:2,rooms:[{name:`house`,x:-7,z:-7,w:9,d:9,doors:[{side:`e`,offset:0}],shelves:[{x:-9,z:-9}]},{name:`house`,x:7,z:7,w:9,d:9,doors:[{side:`w`,offset:0,locked:!0}],shelves:[{x:9,z:9}]}],boxes:[],dormant:[[6,-7],[-6,7]]},shop_row:{districts:[`commercial`,`downtown`,`police`],weight:3,rooms:[{name:`shops`,x:0,z:-6,w:22,d:9,doors:[{side:`s`,offset:-6},{side:`s`,offset:6,locked:!0}],shelves:[{x:-8,z:-8},{x:-3,z:-8},{x:3,z:-8},{x:8,z:-8}]}],boxes:[{x:-8,z:8,w:4.5,d:2,h:1.5,label:`car`}],dormant:[[0,4],[9,8],[-3,10]]},car_lot:{districts:[`commercial`,`docks`,`downtown`,`police`,`hospital`],weight:2,rooms:[],boxes:[{x:-8,z:-8,w:2,d:4.5,h:1.5,label:`car`},{x:-2,z:-8,w:2,d:4.5,h:1.5,label:`car`},{x:6,z:-8,w:2,d:4.5,h:1.5,label:`car`},{x:-8,z:7,w:2,d:4.5,h:1.5,label:`car`},{x:4,z:7,w:2,d:4.5,h:1.5,label:`car`}],dormant:[[0,0],[9,2],[-5,1],[2,10]]},yard:{districts:[`docks`,`residential`],weight:2,rooms:[{name:`shed`,x:8,z:-8,w:6,d:6,doors:[{side:`w`,offset:0,locked:!0}],shelves:[{x:9,z:-9,locked:!0}]}],boxes:[{x:-6,z:4,w:6,d:2.5,h:2.6,label:`container`},{x:-6,z:-6,w:6,d:2.5,h:2.6,label:`container`}],dormant:[[2,6],[-1,-1]]},office:{districts:[`downtown`],weight:4,rooms:[{name:`office`,x:0,z:0,w:20,d:18,doors:[{side:`s`,offset:0},{side:`e`,offset:4,locked:!0}],shelves:[{x:-7,z:-6},{x:7,z:-6},{x:0,z:5,locked:!0}]}],boxes:[],dormant:[[-12,12],[12,-12],[0,12]]}},landmarks:{grocery:{district:`commercial`,lots:2,rooms:[{name:`grocery store`,x:0,z:-2,w:40,d:20,doors:[{side:`s`,offset:10},{side:`n`,offset:-12,locked:!0}],shelves:[{x:-15,z:-8},{x:-8,z:-8},{x:-1,z:-8},{x:6,z:-8},{x:-15,z:0},{x:-8,z:0},{x:-1,z:0},{x:14,z:-6}]}],boxes:[{x:-18,z:12,w:4.5,d:2,h:1.5,label:`car`},{x:2,z:12,w:4.5,d:2,h:1.5,label:`car`}],dormant:[[-10,11],[10,12],[20,11],[-24,12]],inside:[[-4,-4],[8,2],[-12,4],[12,-4]]},pharmacy:{district:`hospital`,lots:1,rooms:[{name:`pharmacy`,x:0,z:-3,w:16,d:14,doors:[{side:`s`,offset:-3,locked:!0}],shelves:[{x:-5,z:-8},{x:0,z:-8},{x:5,z:-8},{x:5,z:-1,locked:!0}]}],boxes:[],dormant:[[-6,9],[6,10]],inside:[[-3,-3],[3,0]]},hospital_wing:{district:`hospital`,lots:2,rooms:[{name:`hospital wing`,x:0,z:-3,w:44,d:18,doors:[{side:`s`,offset:-12},{side:`s`,offset:14,locked:!0},{side:`e`,offset:0,locked:!0}],shelves:[{x:-18,z:-9},{x:-12,z:-9},{x:-6,z:-9},{x:0,z:-9},{x:6,z:-9},{x:12,z:-9},{x:18,z:-9,locked:!0},{x:18,z:2,locked:!0}]}],boxes:[{x:-20,z:11,w:5.5,d:2.2,h:2.2,label:`ambulance`}],dormant:[[-8,11],[4,12],[16,11],[26,0]],inside:[[-10,-2],[0,0],[10,-3],[-16,2],[15,1]]},police_checkpoint:{district:`police`,lots:2,rooms:[{name:`checkpoint booth`,x:-18,z:-6,w:8,d:8,doors:[{side:`e`,offset:0,locked:!0}],shelves:[{x:-20,z:-8,locked:!0},{x:-20,z:-4}]}],boxes:[{x:0,z:-4,w:14,d:1,h:1.2,label:`barrier`},{x:0,z:6,w:14,d:1,h:1.2,label:`barrier`},{x:14,z:0,w:4.8,d:2,h:1.5,label:`car`},{x:22,z:-8,w:6,d:2.5,h:2.6,label:`van`}],dormant:[[-4,1],[4,1],[10,9],[-10,10],[20,4],[24,-3]],inside:[[-17,-6]]},gun_store:{district:`police`,lots:1,rooms:[{name:`gun store`,x:0,z:-4,w:16,d:12,doors:[{side:`s`,offset:0,locked:!0}],shelves:[{x:-5,z:-8,locked:!0},{x:0,z:-8,locked:!0},{x:5,z:-8,locked:!0},{x:5,z:-2}]}],boxes:[],dormant:[[-5,8],[7,9]],inside:[[0,-3]]},fuel_depot:{district:`docks`,lots:2,rooms:[{name:`depot office`,x:18,z:-5,w:12,d:10,doors:[{side:`w`,offset:0}],shelves:[{x:21,z:-8},{x:21,z:-2,locked:!0}]}],boxes:[{x:-18,z:-4,w:8,d:8,h:5,label:`tank`},{x:-4,z:-4,w:8,d:8,h:5,label:`tank`},{x:-10,z:9,w:6,d:2.5,h:2.6,label:`container`}],dormant:[[-11,4],[4,6],[10,-8],[22,8],[-24,10]],inside:[[16,-5]]},hardware:{district:`docks`,lots:1,rooms:[{name:`hardware store`,x:0,z:-3,w:18,d:14,doors:[{side:`s`,offset:4}],shelves:[{x:-6,z:-8},{x:0,z:-8},{x:6,z:-8},{x:-6,z:-1}]}],boxes:[],dormant:[[-7,9],[8,10]],inside:[[2,-2]]},broadcast:{district:`downtown`,lots:1,rooms:[{name:`broadcast station`,x:-2,z:-2,w:14,d:14,doors:[{side:`s`,offset:0,locked:!0},{side:`e`,offset:-3}],shelves:[{x:-6,z:-7},{x:2,z:-7,locked:!0}]}],boxes:[{x:10,z:9,w:2,d:2,h:14,label:`tower`}],dormant:[[8,-4],[-4,10]],inside:[[-2,-1]]}},loot:{residential:{food:4,bandage:2,ammo_pistol:1,pistol:1},hospital:{bandage:6,food:1},police:{ammo_pistol:4,pistol:2,bandage:1},docks:{food:2,bandage:1,ammo_pistol:1},commercial:{food:6,bandage:2},downtown:{food:3,bandage:1,ammo_pistol:1,valuables:3}},budgets:{fuel:{count:3,districts:[`docks`]},battery:{count:3,districts:[`commercial`]},medkit:{count:8,districts:[`hospital`],inDistrict:6},ammo_box:{count:10,districts:[`police`],inDistrict:6}},states:[`stocked`,`stocked`,`looted`,`infested`,`dark`,`barricaded`]};function p(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var m=[`n`,`e`,`s`,`w`];function h(e,t,n){for(let r=0;r<n;r++)[e,t]=[-t,e];return[e,t]}function g(e,t){let n=e=>{let[n,r]=h(e.x,e.z,t);return{...e,x:n,z:r,...e.w===void 0?{}:t%2?{w:e.d,d:e.w}:{}}},r=e=>{let n=e.side,r=e.offset;for(let e=0;e<t;e++)(n===`e`||n===`w`)&&(r=-r),n=m[(m.indexOf(n)+1)%4];return{...e,side:n,offset:r}};return{rooms:(e.rooms||[]).map(e=>({...n(e),doors:e.doors.map(r),shelves:(e.shelves||[]).map(e=>{let[n,r]=h(e.x,e.z,t);return{...e,x:n,z:r,rot:t%2}})})),boxes:(e.boxes||[]).map(n),dormant:(e.dormant||[]).map(([e,n])=>h(e,n,t)),inside:(e.inside||[]).map(([e,n])=>h(e,n,t))}}var _=(e,t)=>t[Math.floor(e()*t.length)];function v(e,t){let n=t.slice();for(let t=n.length-1;t>0;t--){let r=Math.floor(e()*(t+1));[n[t],n[r]]=[n[r],n[t]]}return n}function y(e,t){let n=Object.values(t).reduce((e,t)=>e+t,0),r=e()*n;for(let[e,n]of Object.entries(t))if((r-=n)<=0)return e;return Object.keys(t)[0]}function b(e,t={}){let n=u.city,r=p(e),i=n.blocks,a=n.blockSize+n.street,o=(i-1)/2;f.lot;let s=i*a+n.street,c={seed:e,size:s,boxes:[],rooms:[],lights:[],items:[],dormant:[],tideEntries:[],spawns:[],meta:{blocks:[],keys:[]}},l=v(r,[`hospital`,`police`,`docks`,`commercial`]),d=[];for(let e=0;e<i;e++)for(let t=0;t<i;t++){let n=Math.max(Math.abs(t-o),Math.abs(e-o)),i=n===0?4:4-n,s=i>=3?`downtown`:l[+(t>o)+(e>o?2:0)];i<3&&(t===o||e===o)&&(s=`residential`),i<3&&s!==`residential`&&r()<.3&&(s=`residential`),d.push({i:t,j:e,ring:i,district:s,x:(t-o)*a,z:(e-o)*a,node:!1,landmark:null,state:null,corner:n===o&&Math.abs(t-o)===o&&Math.abs(e-o)===o})}let m=e=>Object.entries(f.landmarks).filter(([,t])=>t.district===e).map(([e])=>e);for(let e=1;e<=3;e++){let t=n.nodes[e-1],i=v(r,d.filter(t=>t.ring===e&&!t.corner&&m(t.district).length)),a=[];for(let n of i){if(a.length>=t)break;e===1&&a.some(e=>Math.abs(e.i-n.i)+Math.abs(e.j-n.j)<2)||a.push(n)}for(i=v(r,d.filter(t=>t.ring===e&&!t.corner&&!a.includes(t)));a.length<t&&i.length;){let t=i.pop();m(t.district).length||(t.district=e>=3?`downtown`:l[+(t.i>o)+(t.j>o?2:0)]),a.push(t)}for(let e of a)e.node=!0,e.landmark=_(r,m(e.district)),e.state=_(r,f.states)}let h=d.filter(e=>e.node),b=_(r,d.filter(e=>e.ring===1&&!e.corner&&Math.min(...[[0,0],[i-1,0],[0,i-1],[i-1,i-1]].map(([t,n])=>Math.abs(t-e.i)+Math.abs(n-e.j)))>=3));c.meta.tideStart=[b.i,b.j];let x=e=>{let t=Math.max(Math.abs(e.i-b.i),Math.abs(e.j-b.j));return t<=1?`inside`:t===2?`edge`:`none`},S=(e,t,n,r,i,a)=>{let o=g(t,i);for(let t of o.rooms)c.rooms.push({...t,x:t.x+n,z:t.z+r,block:d.indexOf(e),district:e.district,...a,shelves:t.shelves.map(e=>({...e,x:e.x+n,z:e.z+r,loot:[]}))});for(let e of o.boxes)c.boxes.push({...e,x:e.x+n,z:e.z+r});return{dormant:o.dormant.map(([e,t])=>[e+n,t+r]),inside:o.inside.map(([e,t])=>[e+n,t+r])}};for(let e of d){let t=[],i=[],a=[[-15,-15],[15,-15],[-15,15],[15,15]].map(([t,n])=>({x:e.x+t,z:e.z+n,used:!1}));if(e.ring===4){e.district=`evacuation`,c.meta.blocks.push({i:e.i,j:e.j,ring:e.ring,district:e.district,node:!1});continue}if(e.landmark){let n=f.landmarks[e.landmark],o={landmark:e.landmark,state:e.state,lit:e.state!==`dark`};if(n.lots===2){let s=Math.floor(r()*4),c=s%2==0,l=r()<.5?-1:1,u=e.x+(c?0:l*15),d=e.z+(c?l*15:0);for(let t of a)(c?Math.sign(t.z-e.z)===l:Math.sign(t.x-e.x)===l)&&(t.used=!0);let f=S(e,n,u,d,s,o);t.push(...f.dormant),i=f.inside}else{let s=_(r,a);s.used=!0;let c=S(e,n,s.x,s.z,Math.floor(r()*4),o);t.push(...c.dormant),i=c.inside}}let o=Object.fromEntries(Object.entries(f.fillers).filter(([,t])=>t.districts.includes(e.district)).map(([e,t])=>[e,t.weight]));for(let n of a)if(!n.used){let i=y(r,o),a=S(e,f.fillers[i],n.x,n.z,Math.floor(r()*4),{lit:r()<(e.ring===1?.7:e.ring===2?.45:.2)});t.push(...a.dormant)}let s=n.blockSize/2+n.street/2;for(let n=0;n<8;n++){let n=(r()*2-1)*s,i=Math.floor(r()*4);t.push(i===0?[e.x+n,e.z-s]:i===1?[e.x+s,e.z+n]:i===2?[e.x+n,e.z+s]:[e.x-s,e.z+n])}let l=x(e),u=e.corner?0:n.dormant[l],d=v(r,t);for(let e=0;e<u;e++){let[t,n]=d[e%d.length];c.dormant.push([t+(r()-.5)*3,n+(r()-.5)*3])}if(e.state===`infested`)for(let e=0;e<n.dormant.infestedExtra;e++){let[t,n]=i[e%i.length];c.dormant.push([t+(r()-.5)*4,n+(r()-.5)*4])}c.meta.blocks.push({i:e.i,j:e.j,ring:e.ring,district:e.district,node:e.node,landmark:e.landmark,state:e.state,tide:l})}for(let e of c.rooms){if(e.state===`barricaded`)for(let t of e.doors)t.welded=!0;for(let t of e.shelves){let i=n.shelfItems[0]+Math.floor(r()*(n.shelfItems[1]-n.shelfItems[0]+1));e.landmark&&i++,e.state===`looted`&&(i=r()<.75?0:1);for(let n=0;n<i;n++)t.loot.push(y(r,f.loot[e.district]||f.loot.residential))}}let C=e=>c.rooms.filter(e).flatMap(e=>e.shelves.map(t=>({s:t,r:e})));for(let[e,t]of Object.entries(f.budgets)){let n=v(r,C(e=>t.districts.includes(e.district))),i=v(r,C(e=>!t.districts.includes(e.district))),a=t.inDistrict??t.count;for(let r=0;r<t.count;r++)(r<a&&n.length?n:i.length?i:n).pop().s.loot.unshift(e)}let w=v(r,[`fuel`,`fuel`,`fuel`,`battery`,`battery`,`battery`]);for(let e of c.rooms)for(let t of e.shelves)t.loot=t.loot.filter(e=>e!==`fuel`&&e!==`battery`);let T=0;for(let e=1;e<=3;e++){let t=v(r,h.filter(t=>t.ring===e));for(let i=0;i<n.keysPerRing[e-1];i++){let n=t[i%t.length],a=w[T++];v(r,C(e=>e.block===d.indexOf(n)&&e.landmark))[0].s.loot.unshift(a),c.meta.keys.push({kind:a,ring:e,block:[n.i,n.j],landmark:n.landmark})}}for(let e=0;e<=i;e++)for(let t=0;t<=i;t++){let s=(t-o-.5)*a,l=(e-o-.5)*a;c.tideEntries.push([s,l]);let u=Math.max(Math.abs(t-i/2),Math.abs(e-i/2)),d=u>2.6?0:u>1.6?1:u>.6?2:3;r()<n.streetLightShare[d]&&c.lights.push([s+3,l+3])}let E=s/2-8;return c.spawns=[[-E,-E],[E,-E],[-E,E],[E,E]],c.dormant=c.dormant.filter(([e,t])=>!c.spawns.some(n=>Math.hypot(n[0]-e,n[1]-t)<25)),c.meta.pitch=a,c.meta.quadrants=l,c}function x(e){let t=[],n=u.city,r=e.rooms.flatMap(e=>e.shelves.flatMap(e=>e.loot)),i=e=>r.filter(t=>t===e).length;for(let[e,n]of Object.entries(f.budgets))i(e)!==n.count&&t.push(`${e}: ${i(e)} of ${n.count}`);for(let r=1;r<=3;r++){let i=e.meta.blocks.filter(e=>e.node&&e.ring===r).length;i!==n.nodes[r-1]&&t.push(`ring ${r} has ${i} nodes`)}e.meta.keys.length!==6&&t.push(`keys placed: `+e.meta.keys.length);let a=e.meta.keys.map(e=>e.block.join());new Set(a).size!==a.length&&t.push(`two keys share a node`);for(let n of e.rooms)n.doors.length||t.push(`room without a door: `+n.name),(Math.abs(n.x)+n.w/2>e.size/2||Math.abs(n.z)+n.d/2>e.size/2)&&t.push(`room outside the city: `+n.name);for(let n of e.spawns)e.dormant.some(([e,t])=>Math.hypot(n[0]-e,n[1]-t)<20)&&t.push(`dead too close to a spawn`);return t}function S(e){for(let t=0;t<20;t++){let n=b(e+t*7919);if(!x(n).length)return n}throw Error(`No valid city near seed `+e)}var C=.4,w=20,T=class{constructor(e){this.n=Math.ceil(e/w)+2,this.half=e/2+w,this.cells=new Map,this.stamp=0}key(e,t){return e*4096+t}c(e){return Math.floor((e+this.half)/w)}add(e,t=1){for(let n=this.c(e.x-e.w/2-t);n<=this.c(e.x+e.w/2+t);n++)for(let r=this.c(e.z-e.d/2-t);r<=this.c(e.z+e.d/2+t);r++){let t=this.key(n,r),i=this.cells.get(t);i||this.cells.set(t,i=[]),i.push(e)}}near(e,t){return this.cells.get(this.key(this.c(e),this.c(t)))||E}along(e,t,n,r){let i=this.c(Math.min(e,n)),a=this.c(Math.max(e,n)),o=this.c(Math.min(t,r)),s=this.c(Math.max(t,r));if(i===a&&o===s)return this.cells.get(this.key(i,o))||E;let c=[],l=++this.stamp;for(let e=i;e<=a;e++)for(let t=o;t<=s;t++){let n=this.cells.get(this.key(e,t));if(n)for(let e of n)e._st!==l&&(e._st=l,c.push(e))}return c}},E=[];function D(e,t=1.4){let n={seed:e.seed,size:e.size,spawns:e.spawns,tideEntries:e.tideEntries||[],items:e.items||[],dormant:e.dormant||null,lights:e.lights||[],boxes:[...e.boxes||[]],rooms:[],doors:[],shelves:[],meta:e.meta||null},r=1;for(let i of e.rooms||[]){let e={id:n.rooms.length,name:i.name,x:i.x,z:i.z,w:i.w,d:i.d,doors:[],lit:i.lit!==!1,landmark:i.landmark,state:i.state,district:i.district,block:i.block};n.rooms.push(e);for(let a of[`n`,`s`,`e`,`w`]){let o=a===`n`||a===`s`,s=o?i.w:i.d,c=a===`n`?i.z-i.d/2:a===`s`?i.z+i.d/2:a===`w`?i.x-i.w/2:i.x+i.w/2,l=o?i.x:i.z,u=(i.doors||[]).filter(e=>e.side===a).sort((e,t)=>e.offset-t.offset),d=-s/2,f=(e,t)=>{if(t-e<.05)return;let r=l+(e+t)/2;n.boxes.push(o?{x:r,z:c,w:t-e+C,d:C,h:3,wall:!0}:{x:c,z:r,w:C,d:t-e+C,h:3,wall:!0})};for(let e of u)f(d,e.offset-t/2),d=e.offset+t/2;f(d,s/2);for(let i of u){let s=l+i.offset,u=a===`e`?1:a===`w`?-1:0,d=a===`s`?1:a===`n`?-1:0,f={id:r++,door:!0,room:e.id,x:o?s:c,z:o?c:s,w:o?t:C,d:o?C:t,h:3,nx:u,nz:d,locked:!!i.locked,state:i.locked?`locked`:`closed`,welded:!!i.welded,hp:0};n.doors.push(f),e.doors.push(f)}}for(let t of i.shelves||[])n.shelves.push({id:r++,shelf:!0,room:e.id,x:t.x,z:t.z,w:t.rot?.7:1.6,d:t.rot?1.6:.7,h:1.2,loot:[...t.loot||[]],locked:!!t.locked})}n.grid=new T(n.size);for(let e of n.boxes)n.grid.add(e);for(let e of n.doors)n.grid.add(e);for(let e of n.shelves)n.grid.add(e);n.roomGrid=new T(n.size);for(let e of n.rooms)n.roomGrid.add(e,0);n.lightGrid=new T(n.size);for(let e of n.lights)n.lightGrid.add({x:e[0],z:e[1],w:28,d:28},0);return n.doorById=new Map(n.doors.map(e=>[e.id,e])),n.shelfById=new Map(n.shelves.map(e=>[e.id,e])),n}function O(e,t,n){for(let r of e.roomGrid.near(t,n))if(Math.abs(t-r.x)<r.w/2&&Math.abs(n-r.z)<r.d/2)return r;return null}var k=e=>e.state!==`open`&&e.state!==`broken`,A=e=>!e.door||k(e);function j(e){let t=Math.ceil(e.size),n=e.size/2,r=u.player.radius+.05,i=new Uint8Array(t*t),a=new Int32Array(t*t),o=e=>Math.max(0,Math.min(t-1,Math.floor(e+n))),s=(e,r)=>{for(let a=o(e.x-e.w/2-r);a<=o(e.x+e.w/2+r);a++)for(let s=o(e.z-e.d/2-r);s<=o(e.z+e.d/2+r);s++){let o=a-n+.5,c=s-n+.5;Math.abs(o-e.x)<e.w/2+r&&Math.abs(c-e.z)<e.d/2+r&&(i[s*t+a]=1)}};for(let t of e.boxes)s(t,r);for(let t of e.shelves)s(t,r);for(let n of e.doors)for(let e=-1;e<=1;e++){let r=o(n.z+n.nz*e*.9)*t+o(n.x+n.nx*e*.9);i[r]=0,a[r]=n.id}let c=new Float32Array(t*t),l=new Int32Array(t*t),d=new Uint32Array(t*t),f=0,p=[],m=(e,t,n)=>{p.push([t,e,n]);let r=p.length-1;for(;r>0;){let e=r-1>>1;if(p[e][0]<=p[r][0])break;[p[e],p[r]]=[p[r],p[e]],r=e}},h=()=>{let e=p[0],t=p.pop();if(p.length){p[0]=t;let e=0;for(;;){let t=e*2+1,n=e;if(t<p.length&&p[t][0]<p[n][0]&&(n=t),t+1<p.length&&p[t+1][0]<p[n][0]&&(n=t+1),n===e)break;[p[n],p[e]]=[p[e],p[n]],e=n}}return e},g=(e,r)=>{let a=o(e),s=o(r);if(!i[s*t+a])return s*t+a;let c=-1,l=1e9;for(let o=-4;o<=4;o++)for(let u=-4;u<=4;u++){let d=a+u,f=s+o;if(d<0||f<0||d>=t||f>=t||i[f*t+d])continue;let p=Math.hypot(d-n+.5-e,f-n+.5-r);p<l&&(l=p,c=f*t+d)}return c},_=[1,-1,0,0,1,1,-1,-1],v=[0,0,1,-1,1,-1,1,-1];function y(r,s,u,b,x=0,S=0,C=null){let w=g(r,s),T=S?o(b)*t+o(u):g(u,b);if(w<0||T<0)return null;let E=T%t,D=T/t|0;f++,p.length=0,c[w]=0,l[w]=-1,d[w]=f,m(w,0,0);let O=!1,k=0;for(;p.length&&k++<6e4;){let[,e,r]=h();if(r!==c[e])continue;let o=e%t,s=e/t|0;if(S?Math.hypot(o-n+.5-u,s-n+.5-b)<=S&&(!C||C(o-n+.5,s-n+.5)):e===T){O=!0,T=e;break}for(let r=0;r<8;r++){let u=o+_[r],p=s+v[r];if(u<0||p<0||u>=t||p>=t)continue;let h=p*t+u;if(i[h]||r>=4&&(i[s*t+u]||i[p*t+o])||x>0&&h!==T&&Math.max(Math.abs(u-n+.5),Math.abs(p-n+.5))<x+.6)continue;let g=c[e]+(r>=4?1.414:1)+ +!!a[h];if(d[h]===f&&c[h]<=g)continue;c[h]=g,l[h]=e,d[h]=f;let y=Math.abs(u-E),b=Math.abs(p-D);m(h,c[h]+1.3*(Math.max(y,b)+.414*Math.min(y,b)),c[h])}}if(y.steps=k,!O)return null;let A=[];for(let e=T;e!==-1;e=l[e])A.push(e);A.reverse();let j=[],M=0;for(let r=0;r<A.length;r++){let i=A[r],o=a[i],s=i%t-n+.5,c=(i/t|0)-n+.5;if(o){if(o===M)continue;M=o;let t=e.doorById.get(o),n=(s-t.x)*t.nx+(c-t.z)*t.nz>=0?1:-1;j.push({x:t.x+t.nx*n*1.3,z:t.z+t.nz*n*1.3,door:o}),j.push({x:t.x-t.nx*n*1.3,z:t.z-t.nz*n*1.3,door:o})}else M=0,(r%2==0||r===A.length-1)&&j.push({x:s,z:c})}return S||j.push({x:u,z:b}),j[j.length-1].last=!0,j}return{find:y,free:g,standNear:(e,r,a,s,c,l)=>{let u=null,d=1e9;for(let f=-3;f<=3;f++)for(let p=-3;p<=3;p++){let m=o(e)+p,h=o(r)+f;if(m<0||h<0||m>=t||h>=t||i[h*t+m])continue;let g=m-n+.5,_=h-n+.5;if(Math.hypot(g-e,_-r)>a||l&&!l(g,_))continue;let v=Math.hypot(g-s,_-c);v<d&&(d=v,u=[g,_])}return u},block:e=>s(e,r),n:t,isBlocked:(e,n)=>!!i[o(n)*t+o(e)]}}var M=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),N={critical:[`trauma surgeon`,`engineer`,`broadcaster`],civilian:[`bus driver`,`teacher`,`student`,`night clerk`,`nurse aide`,`courier`]},ee=[`sweating`,`holding one arm`,`will not meet your eyes`,`breathing hard`],te=class{constructor(e,t){this.w=e,this.h=t,this.S=u.social,this.survivors=[],this.flares=[],this.marks=[],this.moments=[],this.history=[],this.chat=[],this.transfers=[],this.allies=new Map,this.contact=new Set,this.together=new Map,this.done=new Set,this.tick1=0,this.histT=0,this.warnBlocks=null,this.nextId=9e5;let n=u.city.blocks;this.noiseBy=new Float32Array(n*n*u.lobby.squads),this.rescue=[],e.map.meta&&(this.nav=j(e.map),this.seedSurvivors(),this.rescue=[[2,105,0],[2,-105,0],[2,0,105],[2,0,-105],[3,35,0],[3,-35,0],[3,0,35],[3,0,-35]].map(([e,t,n])=>({ring:e,x:t,z:n})))}moment(e,t,n,r,i={}){let a={n:e,text:t,t:Math.round(this.w.night?this.w.night.total:this.w.time),x:Math.round(n),z:Math.round(r),...i};this.moments.push(a),this.w.log(`moment`,a)}once(e){return!this.done.has(e)&&(this.done.add(e),!0)}seedSurvivors(){let e=this.w,t=this.S.survivors,n=e.rand,r=e.map.rooms.filter(e=>{let t=Math.max(Math.abs(e.x),Math.abs(e.z));return t>40&&t<235}),i=e=>{let t=r.filter(t=>!t._sv&&Math.max(Math.abs(t.x),Math.abs(t.z))<170===e),i=(t.length?t:r)[Math.floor(n()*(t.length||r.length))];return i._sv=!0,i},a=t.bittenMin+Math.floor(n()*(t.bittenMax-t.bittenMin+1)),o=t.critical+t.civilian,s=new Set;for(;s.size<a;)s.add(Math.floor(n()*o));for(let r=0;r<o;r++){let a=r<t.critical?`critical`:`civilian`,o=i(a===`critical`||r%2==0),c=e.freeSpot(o.x+(n()-.5)*2,o.z+(n()-.5)*2),l=this.h.makePlayer(`sv`+r,0,[c.x,c.z]),u=s.has(r);this.survivors.push({id:this.nextId++,body:l,tier:a,role:N[a][Math.floor(n()*N[a].length)],state:`waiting`,leader:null,squad:-1,bitten:u,tell:u||n()<t.healthyTellChance?ee[Math.floor(n()*ee.length)]:``,symT:-1,turnT:-1,coughT:0,coughing:!1,panic:0,panicNoiseT:0,calm:0,path:null,pi:0,planT:0,seen:new Set})}}near(e,t){return this.survivors.find(n=>(n.state===`waiting`||n.state===`follow`||n.state===`stay`)&&M(n.body,e)<t)}use(e){let t=this.near(e,u.player.interactReach);if(!t||t.panic>0)return!1;if(t.state===`waiting`){if(t.state=`follow`,t.leader=e.id,t.squad=e.squad,t.bitten&&t.symT<0){let[e,n]=this.S.survivors.symptomSec;t.symT=(e+this.w.rand()*(n-e))*this.scale()}this.w.log(`survivor`,{id:e.id,role:t.role,tier:t.tier})}else t.squad===e.squad?(t.state=t.state===`follow`?`stay`:`follow`,t.leader=e.id):(t.leader=e.id,t.squad=e.squad,t.state=`follow`);return!0}scale(){let e=this.w.night;if(!e)return 1;let t=e.phases.reduce((e,t)=>e+t[1],0);return Math.min(1,t/1200)}panic(e,t){e.panic>0||e.state===`waiting`||(e.panic=this.S.survivors.panicSec,e.calm=0,this.w.log(`panic`,{x:e.body.x,z:e.body.z,why:t}))}stepSurvivor(e,t){let n=this.w,r=this.S.survivors,i=e.body;if(e.state===`waiting`||e.state===`gone`)return;let a=n.players.get(e.leader);if(e.bitten&&(e.symT>=0||e.coughing)&&(e.symT-=t,e.symT<=0&&!e.coughing&&(e.coughing=!0,e.turnT=r.turnSec*Math.max(.4,this.scale()),a&&a.state===`alive`&&M(a,i)<15&&this.moment(7,`The cough: the `+e.role+` started coughing while escorted`,i.x,i.z)),e.coughing&&(e.coughT-=t,e.coughT<=0&&(e.coughT=6+n.rand()*5,n.log(`cough`,{x:+i.x.toFixed(1),z:+i.z.toFixed(1)}),n.emitSound(i.x,i.z,8,`cough`,null)),e.turnT-=t,e.turnT<=0)))return this.turn(e);if(e.panic>0)e.panic-=t,e.panicNoiseT-=t,e.panicNoiseT<=0&&(e.panicNoiseT=1,n.emitSound(i.x,i.z,r.panicRange,`panic`,e.leader)),[...n.players.values()].find(e=>e.state===`alive`&&(n.inputs.get(e.id)||{}).use&&M(e,i)<u.player.interactReach)?(e.calm+=t,e.calm>=r.calmSec&&(e.panic=0,n.log(`calmed`,{x:i.x,z:i.z}))):e.calm=0;else if(e.state===`follow`)for(let t of n.dead)t.kind===`runner`&&t.state!==`dormant`&&!e.seen.has(t.id)&&M(t,i)<r.panicRunnerRange&&(e.seen.add(t.id),n.rand()<r.panicRunner&&this.panic(e,`runner`));let o=this.h.emptyInput();if(o.yaw=i.yaw,e.state===`follow`&&a&&(a.state===`alive`||a.state===`downed`)){let r=M(a,i);if(r>3){let s=a.x,c=a.z;if(this.h.blocked(n.map,i.x,i.z,a.x,a.z)||r>25){if(e.planT-=t,(e.planT<=0||!e.path)&&(e.planT=1.2,e.path=this.nav.find(i.x,i.z,a.x,a.z),e.pi=0),e.path){let t=e.path[e.pi];for(;t&&Math.hypot(t.x-i.x,t.z-i.z)<.9&&e.pi<e.path.length-1;)t=e.path[++e.pi];t&&(s=t.x,c=t.z)}}else e.path=null;o.yaw=Math.atan2(-(s-i.x),-(c-i.z)),o.f=1,o.crouch=a.mode===`crouch`&&r<10,o.walk=a.mode===`walk`&&r<10,o.sprint=r>14}}i.limit=0,i.stamina=100,this.h.stepPlayer(i,o,t,n.map)}turn(e){let t=this.w,n=this.S.survivors,r=e.body;e.state=`gone`;let i=t.spawnDead(`runner`,r.x,r.z,`hunting`);i.x=r.x,i.z=r.z,t.emitSound(r.x,r.z,n.screamRange,`scream`,null),t.log(`turned`,{x:+r.x.toFixed(1),z:+r.z.toFixed(1),role:e.role});let a=[...t.players.values()].filter(e=>e.state===`alive`&&M(e,r)<n.grabRange).sort((e,t)=>M(e,r)-M(t,r))[0];a&&(i.grab={id:a.id,t:n.grabSaveSec},i.target=a.id,t.log(`grabbed`,{id:a.id}),this.moment(7,`The `+e.role+` turned inside the formation and grabbed `+(a.name||`a player`),r.x,r.z,{turned:!0}));for(let t of this.survivors)t!==e&&t.state===`follow`&&M(t.body,r)<12&&this.panic(t,`turn`)}stepGrab(e,t){let n=this.w,r=n.players.get(e.grab.id);!r||r.state!==`alive`?e.grab=null:(e.x=r.x+.5,e.z=r.z,e.grab.t-=t,e.grab.t<=0&&(e.grab=null,n.damagePlayer(r,9999,`turned`)))}stepRadio(e){let t=this.w,n=this.S.radio,r=[...t.players.values()].filter(e=>e.state===`alive`);if(this.voiceT=(this.voiceT||0)-e,this.voiceT<=0){this.voiceT=.5;for(let e of t.players.values())(t.inputs.get(e.id)||{}).talk&&(e.state===`alive`?t.emitSound(e.x,e.z,this.S.voiceDeadRange,`voice`,e.id):e.state===`downed`&&[...t.players.values()].some(t=>t.squad!==e.squad&&t.freq===e.freq&&t.state===`alive`)&&this.once(`scream`+e.id)&&this.moment(9,`The scream through the handset: `+(e.name||`a player`)+` went down on a shared channel`,e.x,e.z))}for(let i of r){let a=t.inputs.get(i.id)||{};a.retune&&!i.prevRetune&&(i.freq=i.freq===i.squad?100+i.squad:i.squad,t.log(`retuned`,{id:i.id,only:i.id})),i.prevRetune=!!a.retune;let o=null;if(a.radio&&(o=r.find(e=>e!==i&&e.squad!==i.squad&&e.freq!==i.freq&&M(e,i)<n.syncRange&&((t.inputs.get(e.id)||{}).radio||e.bot))),i.syncT=o?(i.syncT||0)+e:0,o&&i.syncT>=n.syncSec){let e=o.freq,n=i.freq;for(let r of t.players.values())r.freq===e&&(r.freq=n);i.syncT=0,this.allies.set([i.squad,o.squad].sort().join(`-`),t.time),t.log(`synced`,{a:i.squad,b:o.squad,x:i.x,z:i.z})}}}say(e,t){if(t=String(t||``).slice(0,140),!t||!e)return;let n=this.w,r=[];for(let t of n.players.values()){let n=t.freq===e.freq&&!e.jam&&!t.jam,i=M(t,e)<this.S.voiceRange&&e.state===`alive`;(n||i)&&r.push(t.id)}n.log(`chat`,{from:e.id,name:e.name,squad:e.squad,text:t,to:r,radio:!0})}drop(e,t){let n=this.w,r=u.itemRounds,i=null;if(t===1&&e.keys.length?(i=e.keys.pop(),e.heavy=e.keys.length>0):t===2&&e.ammo.pistol>=r.ammo_pistol?(i=`ammo_pistol`,e.ammo.pistol-=r.ammo_pistol):t===3&&e.bandages>0?(i=`bandage`,e.bandages--):t===4&&e.medkits>0&&(i=`medkit`,e.medkits--),!i)return;let a=-Math.sin(e.yaw),o=-Math.cos(e.yaw);n.items.push({id:n.nextId++,kind:i,x:e.x+a*1.2,z:e.z+o*1.2,by:e.squad,at:n.time}),n.log(`drop`,{id:e.id,kind:i,x:e.x,z:e.z})}picked(e,t){if(t.by===void 0||t.by===e.squad)return;let n=this.w,r={from:t.by,to:e.squad,at:n.time,x:e.x,z:e.z},i=this.transfers.find(e=>e.from===r.to&&e.to===r.from&&r.at-e.at<60&&Math.hypot(e.x-r.x,e.z-r.z)<15);this.transfers.push(r),i&&this.moment(2,`A trade: `+u.lobby.callsigns[r.from]+` and `+u.lobby.callsigns[r.to]+` swapped items`,e.x,e.z)}flare(e){(e.flares??this.S.flares)<=0||(e.flares=(e.flares??this.S.flares)-1,this.flares.push({x:e.x,z:e.z,squad:e.squad,t:this.S.flareSec}),this.w.emitSound(e.x,e.z,20,`flare`,e.id),this.w.log(`flare`,{x:e.x,z:e.z,squad:e.squad}))}mark(e,t,n){!e||e.state!==`lost`||(e.marksLeft??this.S.chairPings)<=0||(e.marksLeft=(e.marksLeft??this.S.chairPings)-1,this.marks.push({x:t,z:n,squad:e.squad,t:this.S.chairPingSec,by:e.name}),this.w.log(`mark`,{x:t,z:n,squad:e.squad,by:e.name}))}stepRescue(e){let t=this.w,n=t.night;if(!n)return;let r=Math.min(3,n.ring);for(let i of this.rescue){if(i.on=i.ring===r&&n.ring>=2,!i.on)continue;let a=[...t.players.values()].find(e=>e.state===`alive`&&M(e,i)<3&&(t.inputs.get(e.id)||{}).use),o=a?[...t.players.values()].filter(e=>e.squad===a.squad&&e.state===`lost`&&(e.lostRing??0)<n.ring):[];!a||!o.length?i.t=0:(i.t=(i.t||0)+e,i.t>=this.S.rescueSec&&(i.t=0,o.forEach((e,n)=>{e.state=`alive`,e.health=50,e.x=i.x+n*1.2,e.z=i.z+1.2,e.downT=0,t.log(`rescued`,{id:e.id,by:a.id})})))}}noise(e,t,n,r){let i=this.w,a=r&&i.players.get(r);if(!a||!i.night)return;let[o,s]=i.blockOf(e,t);this.noiseBy[(s*u.city.blocks+o)*u.lobby.squads+a.squad]+=n}onEvent(e,t){let n=this.w,r=u.lobby.callsigns;if(e===`warning`){this.warnBlocks=new Map,this.welds=new Set;for(let e of n.players.values())e.state===`alive`&&!this.warnBlocks.has(e.squad)&&this.warnBlocks.set(e.squad,n.night?n.blockOf(e.x,e.z).join():``)}else if(e===`hightide`&&this.warnBlocks){for(let[e,t]of this.warnBlocks){let i=[...n.players.values()].find(t=>t.squad===e&&t.state===`alive`);i&&(n.night&&n.blockOf(i.x,i.z).join()!==t||this.welds.has(e))&&this.moment(5,r[e]+(this.welds.has(e)?` welded in`:` left their block`)+` before the surge`,i.x,i.z)}this.warnBlocks=null}else if(e===`welded`&&this.warnBlocks&&t.squad!==void 0)this.welds.add(t.squad);else if(e===`tidemove`&&n.night){let e=u.city.blocks,i=u.lobby.squads,a=(t.j*e+t.i)*i,o=-1,s=4;for(let e=0;e<i;e++)this.noiseBy[a+e]>s&&(s=this.noiseBy[a+e],o=e);if(o<0)return;let c=e=>{let[r,i]=n.blockOf(e.x,e.z);return Math.max(Math.abs(r-t.i),Math.abs(i-t.j))<=1},l=[...n.players.values()].filter(e=>e.state===`alive`);if(l.some(e=>e.squad===o&&c(e)))return;let d=l.find(e=>e.squad!==o&&c(e));d&&this.moment(6,r[o]+` pulled the Tide onto `+r[d.squad],d.x,d.z)}else if(e===`exitstart`&&t.squads&&t.squads.length>1)this.moment(8,`The two-key finale: `+t.squads.map(e=>r[e]).join(` and `)+` started the `+t.name+` together`,t.x,t.z);else if(e===`downed`&&t.by){let e=n.players.get(t.id),i=n.players.get(t.by);e&&i&&i.squad!==e.squad&&i.freq===e.freq&&this.moment(4,`Betrayal: `+(i.name||`a player`)+` of `+r[i.squad]+` downed `+(e.name||`an ally`)+` of `+r[e.squad],e.x,e.z)}}step(e){let t=this.w;for(let t of this.survivors)this.stepSurvivor(t,e);this.stepRadio(e),this.stepRescue(e);for(let t of this.flares)t.t-=e;this.flares=this.flares.filter(e=>e.t>0);for(let t of this.marks)t.t-=e;this.marks=this.marks.filter(e=>e.t>0);let n=(1-u.tide.noiseDecayPer10s)**(e/10);for(let e=0;e<this.noiseBy.length;e++)this.noiseBy[e]*=n;if(this.tick1-=e,this.tick1<=0){this.tick1=1;let e=u.lobby.callsigns,n=[...t.players.values()].filter(e=>e.state===`alive`),r=new Map;for(let e of n){let n=this.h.roomAt(t.map,e.x,e.z);n&&n.landmark&&(r.has(n.id)||r.set(n.id,new Set),r.get(n.id).add(e.squad))}for(let[n,i]of r){if(i.size<2){this.together.delete(n);continue}let r=(this.together.get(n)||0)+1;this.together.set(n,r);let a=t.map.rooms[n];r>=20&&this.once(`room`+n+[...i].sort().join())&&this.moment(1,[...i].map(t=>e[t]).join(` and `)+` shared the `+a.landmark.replace(`_`,` `)+` for 20 seconds`,a.x,a.z)}for(let e of[...this.together.keys()])r.has(e)||this.together.delete(e);for(let r=0;r<n.length;r++)for(let i=r+1;i<n.length;i++){let a=n[r],o=n[i];if(a.squad===o.squad)continue;let s=`c`+Math.min(a.squad,o.squad)+Math.max(a.squad,o.squad);!this.done.has(s)&&M(a,o)<25&&!this.h.blocked(t.map,a.x,a.z,o.x,o.z)&&(this.done.add(s),this.moment(0,`First contact: `+e[a.squad]+` and `+e[o.squad],a.x,a.z))}for(let[r,i]of this.allies){let[a,o]=r.split(`-`).map(Number);n.some(e=>e.squad===a&&n.some(t=>t.squad===o&&t.freq===e.freq))?t.time-i>=this.S.radio.allianceSec*this.scale()&&this.once(`ally`+r)&&this.moment(3,`Alliance by radio: `+e[a]+` and `+e[o]+` held a shared channel`,0,0):this.allies.delete(r)}}if(this.histT-=e,this.histT<=0&&t.night&&!t.night.over){this.histT=this.S.historySec;let e=u.lobby.squads,n=[];for(let r=0;r<e;r++){let e=[...t.players.values()].filter(e=>e.squad===r&&(e.state===`alive`||e.state===`downed`));n.push(e.length?[Math.round(e.reduce((e,t)=>e+t.x,0)/e.length),Math.round(e.reduce((e,t)=>e+t.z,0)/e.length)]:null)}this.history.push({t:Math.round(t.night.total),squads:n,tide:[...t.night.tideC],pings:t.night.pings.map(e=>[e[0],e[1]]),ring:t.night.ring})}}recap(){return{history:this.history,moments:this.moments,survivors:this.survivors.map(e=>({role:e.role,tier:e.tier,state:e.state,bitten:e.bitten,squad:e.squad}))}}snapshot(e){let t=e=>Math.round(e*10)/10;return{survivors:this.survivors.filter(t=>t.state!==`gone`&&t.state!==`extracted`&&(!e||Math.abs(t.body.x-e.x)<140&&Math.abs(t.body.z-e.z)<140)).map(e=>({id:e.id,x:t(e.body.x),z:t(e.body.z),yaw:+e.body.yaw.toFixed(2),state:e.state,tier:e.tier,role:e.role,tell:e.tell,squad:e.squad,panic:e.panic>0,cough:e.coughing,crouch:e.body.mode===`crouch`})),flares:this.flares.filter(t=>!e||Math.hypot(t.x-e.x,t.z-e.z)<200).map(e=>[Math.round(e.x),Math.round(e.z),e.squad]),marks:this.marks.filter(t=>!e||t.squad===e.squad).map(e=>[Math.round(e.x),Math.round(e.z),e.by]),rescue:this.rescue.filter(e=>e.on).map(e=>[e.x,e.z]),moments:this.moments.length}}},ne=[`scout`,`medic`,`mechanic`,`marksman`,`locksmith`,`smuggler`],re=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),ie=[`a torn sleeve`,`flinches when touched`,`keeps checking the time`,`a dark stain on one cuff`];function ae(e,t,n){if(!e.meta)return null;e.meta.byKey||(e.meta.byKey=new Map(e.meta.blocks.map(e=>[e.i*16+e.j,e])));let r=u.city.blocks,i=(r-1)/2,a=t=>Math.max(0,Math.min(r-1,Math.round(t/e.meta.pitch+i))),o=e.meta.byKey.get(a(t)*16+a(n));return o?o.district:null}var oe=class{constructor(e){this.w=e,this.O=u.ops,this.dark=new Set,this.roomDark=new Set,this.barriers=[],this.fuses=[],this.gens=[],this.boxes=[],this.forecast=[],this.strike=null,this.halfSurge=!1,this.loud=new Map,this.assigned=!1;let t=e.map.meta,n=e.night;if(!t||!n)return;let r=e.rand,i=new Set,a=(u.city.blocks-1)/2;for(let e of t.blocks)e.x=(e.i-a)*t.pitch,e.z=(e.j-a)*t.pitch;for(let e of t.blocks)e.ring===4||i.has(e.district)||(i.add(e.district),this.boxes.push({id:this.boxes.length,district:e.district,x:e.x+33,z:e.z+33}));let o=[`plane`,`blackout`,`airstrike`].sort(()=>r()-.5).slice(0,2),s=[1,2,3].sort(()=>r()-.5),c=0,l={},d={};for(let[e,t,r]of n.phases)e===`ring`&&(l[r]=[c,t]),e===`gate`&&(d[r]=c),c+=t;o.forEach((e,n)=>{let a=s.filter(e=>l[e])[n];if(!a)return;let[o,c]=l[a],u={kind:e,ring:a,at:Math.round(o+c*(.4+r()*.3)),state:`due`};if(e===`plane`){let e=t.blocks.filter(e=>e.node&&e.ring===a),n=e[Math.floor(r()*e.length)]||t.blocks.find(e=>e.ring===a);u.i=n.i,u.j=n.j,u.x=n.x,u.z=n.z-34}if(e===`blackout`){let e=[...i].filter(e=>e!==`downtown`);u.district=e[Math.floor(r()*e.length)],u.at=d[a]??u.at}this.forecast.push(u)});for(let t of e.social.survivors)t.tell2=e.rand()<(t.bitten?.7:.25)?ie[Math.floor(e.rand()*ie.length)]:``}pick(e,t){let n=ne[t-1];n&&e.cls!==n&&([...this.w.players.values()].some(t=>t!==e&&t.squad===e.squad&&t.cls===n)||(e.cls=n,this.w.log(`class`,{id:e.id,cls:n})))}assignRest(){for(let e of this.w.players.values())if(!e.cls){let t=new Set([...this.w.players.values()].filter(t=>t.squad===e.squad).map(e=>e.cls)),n=ne.filter(e=>!t.has(e));e.cls=n[(e.seat*7+this.w.seed)%n.length]}}verbs(e,t,n,r){let i=this.w,a=this.O,o=u.player.interactReach,s=e.cls===`mechanic`?.5:1,c=null,l=this.boxes.find(t=>re(t,e)<o),d=this.roomOf(e);if(r(`lights`)&&d)return this.roomDark.has(d.id)?this.roomDark.delete(d.id):this.roomDark.add(d.id),i.emitSound(e.x,e.z,2,`switch`,e.id),i.log(`roomlights`,{room:d.id,on:!this.roomDark.has(d.id)}),!0;if(l&&t.use)c=this.dark.has(l.district)?{kind:`restore power`,id:`b`+l.id,sec:a.restoreSec*s,range:a.restoreRange,box:l}:{kind:`cut power`,id:`b`+l.id,sec:a.cutSec*s,range:3,box:l};else if(t.weld){let t=i.map.grid.near(e.x,e.z).filter(t=>t.door&&(t.state===`open`||t.state===`broken`)&&re(t,e)<o)[0];t&&(c={kind:`board up`,id:`d`+t.id,sec:a.boardSec*s,range:a.boardRange,door:t})}else if(t.force){let t=i.map.grid.near(e.x,e.z);if(!t.some(t=>(t.door&&t.state!==`broken`||t.shelf&&t.loot.length)&&re(t,e)<o)){let n=t.find(t=>t.label===`car`&&!t.rigged&&Math.abs(t.x-e.x)<t.w/2+1.6&&Math.abs(t.z-e.z)<t.d/2+1.6);n&&(c={kind:`rig the car`,id:`c`+n.x+n.z,sec:a.rigSec*s,range:4,car:n})}}if(!c)return!1;if(e.moving)return e.act=null,!0;e.act&&e.act.id===c.id&&e.act.kind===c.kind||(e.act={...c,t:0,noiseT:0});let f=e.act;if(f.t+=n,f.noiseT-=n,f.noiseT<=0&&(f.noiseT=1,i.emitSound(e.x,e.z,f.range,f.kind,e.id)),f.t<f.sec)return!0;if(e.act=null,f.kind===`cut power`)this.dark.add(f.box.district),i.log(`power`,{district:f.box.district,on:!1,squad:e.squad});else if(f.kind===`restore power`)this.dark.delete(f.box.district),this.gens.push({x:f.box.x,z:f.box.z,t:a.generatorSec,n:0}),i.log(`power`,{district:f.box.district,on:!0,squad:e.squad});else if(f.kind===`board up`){let t=f.door;[...i.players.values()].some(e=>re(e,t)<.8)||(t.state=`closed`,t.welded=!0,t.hp=a.boardHealth,i.log(`welded`,{id:t.id,squad:e.squad,boards:!0}))}else f.kind===`rig the car`&&(f.car.rigged=!0,this.fuses.push({car:f.car,t:a.fuseSec,by:e.id}),i.log(`fuse`,{x:f.car.x,z:f.car.z,sec:a.fuseSec}));return!0}roomOf(e){for(let t of this.w.map.roomGrid.near(e.x,e.z))if(Math.abs(e.x-t.x)<t.w/2&&Math.abs(e.z-t.z)<t.d/2)return t;return null}explode(e){let t=this.w,n=this.O,r=e.car,i=t.map.meta?t.map.meta.pitch:70;t.emitSound(r.x,r.z,n.blastRange,`blast`,e.by),t.log(`blast`,{x:r.x,z:r.z});for(let i of t.players.values())i.state===`alive`&&re(i,r)<n.blastRadius&&t.damagePlayer(i,n.blastDamage,e.by);for(let e of t.dead)re(e,r)<n.blastRadius&&t.damageDead(e,999,null);let a=e=>Math.round((e-i/2)/i)*i+i/2,o=a(r.x),s=a(r.z);if(Math.min(Math.abs(r.x-o),Math.abs(r.z-s))>22)return;let c=Math.abs(r.x-o)<Math.abs(r.z-s)?{x:o,z:r.z,w:u.city.street+1,d:2.6}:{x:r.x,z:s,w:2.6,d:u.city.street+1};Object.assign(c,{h:2.6,label:`wreck`}),t.map.boxes.push(c),t.map.grid.add(c),this.barriers.push(c),t.social.nav&&t.social.nav.block(c);for(let e of t.players.values())Math.abs(e.x-c.x)<c.w/2+.5&&Math.abs(e.z-c.z)<c.d/2+.5&&(c.w>c.d?e.z=c.z+c.d/2+.6:e.x=c.x+c.w/2+.6)}heard(e,t,n,r){if(n<25||!this.w.night)return;let[i,a]=this.w.blockOf(e,t),o=i+`,`+a,s=this.loud.get(o);(!s||s[1]<=n||this.w.time-s[2]>30)&&this.loud.set(o,[r,n,this.w.time])}step(e){let t=this.w,n=t.night,r=this.O;if(n){!this.assigned&&t.phaseName()!==`board`&&(this.assigned=!0,this.assignRest());for(let t of this.fuses)t.t-=e,t.t<=0&&this.explode(t);this.fuses=this.fuses.filter(e=>e.t>0);for(let n of this.gens)n.t-=e,n.n-=e,n.n<=0&&(n.n=2,t.emitSound(n.x,n.z,r.generatorRange,`generator`,null));this.gens=this.gens.filter(e=>e.t>0);for(let e of this.forecast)if(e.state===`due`&&e.kind===`airstrike`&&n.total>=e.at-r.strikeLockSec&&(e.state=`locked`,e.i=n.tideC[0],e.j=n.tideC[1],t.log(`strikelock`,{i:e.i,j:e.j,sec:r.strikeLockSec})),!(e.state===`done`||n.total<e.at)){if(e.state=`done`,e.kind===`plane`)[`ammo_box`,`ammo_box`,`medkit`,`rifle`].forEach((n,r)=>t.items.push({id:t.nextId++,kind:n,x:e.x-1.5+r,z:e.z})),t.emitSound(e.x,e.z,120,`plane`,null),t.log(`plane`,{x:e.x,z:e.z});else if(e.kind===`blackout`)this.dark.add(e.district),t.log(`power`,{district:e.district,on:!1,forecast:!0});else if(e.kind===`airstrike`){let n=u.city.blocks,r=t.map.meta.pitch,i=(e.i-(n-1)/2)*r,a=(e.j-(n-1)/2)*r,o=e=>Math.abs(e.x-i)<r/2&&Math.abs(e.z-a)<r/2,s=0;for(let e of t.dead)o(e)&&(e.dead=!0,s++);for(let e of t.players.values())e.state===`alive`&&o(e)&&t.damagePlayer(e,9999,`airstrike`);this.halfSurge=!0,t.emitSound(i,a,400,`blast`,null),t.log(`airstrike`,{x:i,z:a,killed:s})}}}}snapshot(e){let t=this.w,n=t.night,r={forecast:this.forecast.map(e=>({kind:e.kind,ring:e.ring,at:e.at,state:e.state,i:e.i,j:e.j,district:e.district})),dark:[...this.dark],roomDark:[...this.roomDark],barriers:this.barriers.map(e=>[e.x,e.z,e.w,e.d]),boxes:this.boxes.map(e=>[e.x,e.z,e.district]),fuses:this.fuses.map(e=>[e.car.x,e.car.z,Math.ceil(e.t)]),edge:null};if(!e||!n)return r;let i=u.city.blocks;if(e.cls===`scout`){let[e,t]=n.tideC,a=null,o=n.noise[t*i+e]+u.night.tideMoveMargin;for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++){let c=e+s,l=t+r;if(!s&&!r||c<0||l<0||c>=i||l>=i)continue;let u=n.noise[l*i+c],d=c+s,f=l+r;d>=0&&f>=0&&d<i&&f<i&&(u=Math.max(u,n.noise[f*i+d]*.7)),u>=o&&(o=u,a=[c,l])}r.edge={tideNext:a}}else if(e.cls===`medic`)r.edge={tells:Object.fromEntries(t.social.survivors.filter(e=>e.tell2).map(e=>[e.id,e.tell2]))};else if(e.cls===`mechanic`)r.edge={welded:t.doors.filter(e=>e.welded).map(e=>[Math.round(e.x),Math.round(e.z)]),power:!0};else if(e.cls===`marksman`)r.edge={loud:n.pings.map(e=>[e[0],e[1],(this.loud.get(e[0]+`,`+e[1])||[`noise`])[0]])};else if(e.cls===`locksmith`){let e=new Set;for(let n of t.shelves)n.locked&&n.loot.length&&t.map.rooms[n.room].landmark&&e.add(t.blockOf(n.x,n.z).join());r.edge={caches:[...e].map(e=>e.split(`,`).map(Number))}}else if(e.cls===`smuggler`){let e={};for(let n of t.shelves)for(let r of n.loot)if(r===`fuel`||r===`battery`){let r=ae(t.map,n.x,n.z);e[r]=(e[r]||0)+1}r.edge={keys:e}}return r}},P=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),se={siren:2,jammer:3,courier:4,lurker:5,bloat:6,warden:7},ce=class{constructor(e){this.w=e,this.S=u.specials,this.spawnT=this.S.firstSec,this.jamT=0;let t=e.map.rooms.find(e=>e.landmark===`police_checkpoint`);if(t&&e.night){let n=this.make(`warden`,e.spawnDead(`walker`,t.x,t.z,`dormant`));n.post={x:t.x,z:t.z}}}make(e,t){let n=this.S[e];return t.special=e,t.hp=n.health,t.kind=n.base,t}alive(){return this.w.dead.filter(e=>e.special&&e.special!==`warden`&&!e.dead)}spawn(e,t){let n=this.w,r=this.make(e,n.spawnFromEntry(this.S[e].base,t));return r.state=`hunting`,r.target=t.id,n.log(`special`,{kind:e,x:r.x,z:r.z}),r}step(e){let t=this.w,n=t.night;if(!n||t.phaseName()===`board`)return;if(this.jamT-=e,this.jamT<=0){this.jamT=.5,this.checkWipes();let e=t.dead.filter(e=>e.special===`jammer`&&e.state!==`dormant`).concat([...t.players.values()].filter(e=>e.state===`tide`&&e.tideAlive&&e.tideKind===`jammer`));for(let n of t.players.values())n.jam=e.some(e=>e!==n&&P(e,n)<this.S.jammer.range)}for(let n of t.players.values())n.markedT>0&&(n.markedT-=e);if(this.spawnT-=e,this.spawnT>0)return;this.spawnT=this.S.everySec;let r=(n.ring<=1?this.S.capRing1:this.S.cap)+(this.wipedBots||0),i=this.alive();if(i.length>=r||t.teamTideOnly)return;let a=(n.ring<=1?[`siren`,`jammer`,`courier`]:[`siren`,`jammer`,`courier`,`lurker`,`bloat`]).filter(e=>!i.some(t=>t.special===e)),o=[...t.players.values()].filter(e=>e.state===`alive`);o.length&&a.length&&this.spawn(a[Math.floor(t.rand()*a.length)],o[Math.floor(t.rand()*o.length)])}joinTide(e){e.state=`tide`,e.tideAlive=!1,e.respawnT=this.S.tide.firstRespawnSec,e.tideScore=e.tideScore||0,this.offer(e),this.w.log(`teamtide`,{id:e.id,squad:e.squad})}offer(e){e.offer=Object.keys(se).sort(()=>this.w.rand()-.5).slice(0,3),e.tidePick=0}playerStep(e,t,n){let r=this.w,i=this.S.tide,a=e.prev||{};if(!e.tideAlive){if(t.cls>=1&&t.cls<=3&&(e.tidePick=t.cls-1),e.respawnT-=n,e.respawnT>0)return;let i=[...r.players.values()].filter(e=>e.state===`alive`);if(!i.length){e.respawnT=1;return}let a=i[Math.floor(r.rand()*i.length)],o=r.map.tideEntries.map(e=>[e,Math.hypot(e[0]-a.x,e[1]-a.z)]).filter(t=>t[1]>22&&Math.max(Math.abs(t[0][0]),Math.abs(t[0][1]))>=(e.limit||0)+1).sort((e,t)=>e[1]-t[1]),s=o.length?o[Math.floor(r.rand()*Math.min(3,o.length))][0]:[a.x+25,a.z];e.x=s[0],e.z=s[1],e.tideKind=e.offer[e.tidePick],e.health=this.S[e.tideKind].health,e.tideAlive=!0,e.cool=1,e.carry=null,e.stamina=u.player.stamina.max,r.log(`tidespawn`,{id:e.id,kind:e.tideKind,x:e.x,z:e.z});return}e.cool=Math.max(0,e.cool-n);let o=-Math.sin(e.yaw),s=-Math.cos(e.yaw);if(t.atk&&e.cool===0){e.cool=i.attackSec,r.log(`swing`,{id:e.id});let t=null,n=i.reach;for(let i of r.players.values()){if(i.state!==`alive`)continue;let r=i.x-e.x,a=i.z-e.z,c=Math.hypot(r,a);c<n&&c>.01&&(r*o+a*s)/c>.4&&(t=i,n=c)}if(t){let n=![...r.players.values()].some(e=>e!==t&&e.squad===t.squad&&e.state===`alive`&&P(e,t)<this.S.lurker.aloneM);r.damagePlayer(t,i.damage*(e.tideKind===`lurker`&&n?2:1),e.id),t.state===`downed`&&(e.tideScore+=i.scorePerDown)}}if(e.tideKind===`siren`&&t.aim&&r.night){let[t,i]=r.blockOf(e.x,e.z);r.night.noise[i*u.city.blocks+t]+=this.S.siren.noisePerSec*n,(e.cryT=(e.cryT||0)-n)<=0&&(e.cryT=1,r.emitSound(e.x,e.z,this.S.siren.screamRange,`siren`,null),r.log(`sirencry`,{x:+e.x.toFixed(1),z:+e.z.toFixed(1)}))}if(e.tideKind===`courier`&&t.use&&!a.use&&!e.carry){let t=r.items.find(t=>(t.kind===`fuel`||t.kind===`battery`)&&P(t,e)<u.player.interactReach);t&&(r.items=r.items.filter(e=>e!==t),e.carry=t.kind,r.log(`courier`,{kind:t.kind,x:e.x,z:e.z}))}}hitPlayer(e,t,n){let r=this.w;e.tideKind===`warden`&&!n?r.log(`clang`,{x:e.x,z:e.z}):(e.health-=t,r.log(`hit`,{x:+e.x.toFixed(1),z:+e.z.toFixed(1)}),e.health>0||(e.tideAlive=!1,e.respawnT=this.S.tide.respawnSec,this.died({special:e.tideKind,x:e.x,z:e.z,carry:e.carry}),e.carry=null,this.offer(e),r.log(`kill`,{x:+e.x.toFixed(1),z:+e.z.toFixed(1)})))}tuples(){return[...this.w.players.values()].filter(e=>e.state===`tide`&&e.tideAlive).map(e=>[8e5+e.seat,se[e.tideKind],+e.x.toFixed(1),+e.z.toFixed(1),+e.yaw.toFixed(2),e.cool>this.S.tide.attackSec-.3?2:1])}checkWipes(){let e=this.w,t=new Map;for(let n of e.players.values())t.has(n.squad)||t.set(n.squad,[]),t.get(n.squad).push(n);this.wipedBots=0;for(let[,e]of t)if(e.every(e=>e.state===`lost`||e.state===`tide`)){for(let t of e)t.state===`lost`&&!t.bot&&this.joinTide(t);e.every(e=>e.bot)&&this.wipedBots++}}release(e,t){if(!e.latch)return;let n=this.w.players.get(e.latch);n&&(n.pin=!1),e.latch=null,e.stagger=2.5,e.cool=3,this.w.log(`unlatched`,{kind:e.special,why:t})}stepOne(e,t){let n=this.w,r=this.S,i=e.special,a=n.players.get(e.target);if(e.latch){let a=n.players.get(e.latch);if(!a||a.state!==`alive`)return this.release(e,`gone`),!0;if(i===`siren`){if(e.x=a.x+Math.sin(a.yaw)*.6,e.z=a.z+Math.cos(a.yaw)*.6,e.yaw=a.yaw,n.night){let[e,i]=n.blockOf(a.x,a.z);n.night.noise[i*u.city.blocks+e]+=r.siren.noisePerSec*t}(e.cryT=(e.cryT||0)-t)<=0&&(e.cryT=1,n.emitSound(a.x,a.z,r.siren.screamRange,`siren`,null),n.log(`sirencry`,{x:+a.x.toFixed(1),z:+a.z.toFixed(1)}))}else if(i===`lurker`){let i=r.lurker.dragSpeed*t;if(e.dragged<r.lurker.dragM){let t={x:a.x+e.dx*i,z:a.z+e.dz*i,limit:a.limit};n.nudge(t),e.dragged+=Math.hypot(t.x-a.x,t.z-a.z)||i,a.x=t.x,a.z=t.z}e.x=a.x-e.dx*.7,e.z=a.z-e.dz*.7,(e.biteT=(e.biteT||0)-t)<=0&&(e.biteT=1,n.damagePlayer(a,r.lurker.damagePerSec,`lurker`),a.state!==`alive`&&this.release(e,`downed`))}return!0}if(e.stagger>0||e.state===`dormant`)return!1;if(i===`siren`&&a&&a.state===`alive`&&e.cool===0&&P(e,a)<1.7)return e.latch=a.id,n.log(`latched`,{kind:i,id:a.id}),!0;if(i===`lurker`&&e.cool===0){let t=e=>![...n.players.values()].some(t=>t!==e&&t.squad===e.squad&&t.state===`alive`&&P(t,e)<r.lurker.aloneM);if(a&&a.state===`alive`&&t(a)){if(P(e,a)<1.8){let t=[...n.players.values()].filter(e=>e!==a&&e.squad===a.squad&&e.state===`alive`).sort((e,t)=>P(e,a)-P(t,a))[0],r=t?a.x-t.x:Math.sin(e.yaw),o=t?a.z-t.z:Math.cos(e.yaw),s=Math.hypot(r,o)||1;return e.dx=r/s,e.dz=o/s,e.dragged=0,e.latch=a.id,a.pin=!0,n.log(`latched`,{kind:i,id:a.id}),!0}}else{let r=[...n.players.values()].filter(n=>n.state===`alive`&&t(n)&&P(n,e)<80).sort((t,n)=>P(t,e)-P(n,e))[0];if(r)e.target=r.id,e.state=`hunting`,e.tx=r.x,e.tz=r.z;else return e.blind=!0,e.state=`searching`,e.timer=0,!1}e.blind=!1}if(i===`courier`){if(e.blind=!0,!e.carry){let t=n.items.filter(t=>(t.kind===`fuel`||t.kind===`battery`)&&P(t,e)<r.courier.smellM).sort((t,n)=>P(t,e)-P(n,e))[0];if(!t)return e.blind=!1,!1;P(t,e)<1.4?(n.items=n.items.filter(e=>e!==t),e.carry=t.kind,n.log(`courier`,{kind:t.kind,x:e.x,z:e.z})):(e.state=`alerted`,e.tx=t.x,e.tz=t.z)}else if(n.night){let t=u.city.blocks,r=n.map.meta.pitch,i=n.night.tideC;e.state=`alerted`,e.tx=(i[0]-(t-1)/2)*r+32,e.tz=(i[1]-(t-1)/2)*r+32,e.timer=0}}return i===`warden`&&e.state!==`hunting`&&e.post&&P(e,e.post)>2&&(e.state=`alerted`,e.tx=e.post.x,e.tz=e.post.z),!1}hit(e,t,n,r){let i=this.w;return this.S,e.special===`warden`&&!r?(i.log(`clang`,{x:e.x,z:e.z}),0):(e.latch&&n&&(e.special!==`lurker`||n.id!==e.latch)&&this.release(e,`hit`),t)}died(e){let t=this.w,n=this.S;if(e.latch&&e.id&&this.release(e,`killed`),e.special===`bloat`){t.emitSound(e.x,e.z,40,`burst`,null),t.log(`burst`,{x:e.x,z:e.z});for(let r of t.players.values())r.state===`alive`&&P(r,e)<n.bloat.splashM&&(r.markedT=n.bloat.markSec,t.log(`splashed`,{id:r.id,sec:n.bloat.markSec}))}e.carry&&=(t.items.push({id:t.nextId++,kind:e.carry,x:e.x,z:e.z}),null)}},le=()=>({f:0,s:0,yaw:0,sprint:!1,crouch:!1,walk:!1,atk:!1,aim:!1,slot:0,reload:!1,use:!1,heal:!1,force:!1,weld:!1,light:!1,radio:!1,retune:!1,hands:!1,flare:!1,drop:0,talk:!1,cls:0,lights:!1,seq:0});function ue(e,t,n){return{id:e,seat:t,squad:Math.floor(t/u.lobby.squadSize),name:``,bot:!1,x:n[0],z:n[1],yaw:0,health:u.player.health,state:`alive`,downT:0,reviveT:0,stamina:u.player.stamina.max,staminaIdle:99,mode:`jog`,moving:!1,exhausted:!1,slot:0,gun:null,mag:0,ammo:{pistol:0},bandages:1,cool:0,reloadT:0,healT:0,stepT:0,lastNoise:0,prev:{},food:0,light:!1,act:null,medkits:0,keys:[],healKind:null,heavy:!1,limit:0,score:0,freq:Math.floor(t/u.lobby.squadSize),hands:!1,saved:0,cls:null}}function de(e,t,n){let r=t.w/2+n,i=t.d/2+n,a=e.x-t.x,o=e.z-t.z;if(Math.abs(a)>=r||Math.abs(o)>=i)return!1;let s=r-Math.abs(a),c=i-Math.abs(o);return s<c?e.x+=a>=0?s:-s:e.z+=o>=0?c:-c,!0}function fe(e,t,n,r,i,a=0){let o=i.x-i.w/2-a,s=i.x+i.w/2+a,c=i.z-i.d/2-a,l=i.z+i.d/2+a,u=0,d=1,f=n-e,p=r-t;for(let[n,r,i,a]of[[e,f,o,s],[t,p,c,l]]){if(Math.abs(r)<1e-9){if(n<i||n>a)return!1;continue}let e=(i-n)/r,t=(a-n)/r;if(e>t&&([e,t]=[t,e]),u=Math.max(u,e),d=Math.min(d,t),u>d)return!1}return!0}function pe(e,t,n,r,i){let a=0;for(let o of e.grid.along(t,n,r,i))o.h>2&&A(o)&&fe(t,n,r,i,o)&&a++;return a}function me(e,t,n,r,i){for(let a of e.grid.along(t,n,r,i))if(a.h>2&&A(a)&&fe(t,n,r,i,a))return!0;return!1}var F=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function he(e,t,n,r){let i=u.player,a=i.stamina,o=Math.max(-1,Math.min(1,t.f||0)),s=Math.max(-1,Math.min(1,t.s||0)),c=Math.hypot(o,s);if(c>1&&(o/=c,s/=c),e.yaw=t.yaw||0,e.hold){e.moving=!1;return}let l=e.state===`downed`;if(e.state===`lost`){e.moving=!1;return}e.moving=c>.05,e.exhausted&&e.stamina>=25&&(e.exhausted=!1);let d=`jog`;if(t.crouch||l?d=`crouch`:t.walk||t.aim?d=`walk`:t.sprint&&e.moving&&!e.exhausted&&e.stamina>0&&(d=`sprint`),e.mode=d,d===`sprint`?(e.stamina=Math.max(0,e.stamina-a.sprintDrainPerSec*n),e.staminaIdle=0,e.stamina===0&&(e.exhausted=!0)):(e.staminaIdle+=n,e.staminaIdle>=a.regenDelaySec&&(e.stamina=Math.min(a.max,e.stamina+a.regenPerSec*n))),e.moving){let t=(l?i.downedCrawl:i.speed[d])*(e.heavy&&e.cls!==`smuggler`?i.heavyFactor:1),r=Math.sin(e.yaw),a=Math.cos(e.yaw);e.x+=(-r*o+a*s)*t*n,e.z+=(-a*o-r*s)*t*n}let f=r.size/2-i.radius;e.x=Math.max(-f,Math.min(f,e.x)),e.z=Math.max(-f,Math.min(f,e.z)),e.limit>0&&Math.max(Math.abs(e.x),Math.abs(e.z))<e.limit&&(Math.abs(e.x)>=Math.abs(e.z)?e.x=(e.x>=0?1:-1)*e.limit:e.z=(e.z>=0?1:-1)*e.limit);for(let t of r.grid.near(e.x,e.z))A(t)&&de(e,t,i.radius)}var ge=class{constructor(e,t=1,n={}){e=e.doors?e:D(e,u.verbs.door.gap),this.map=e,this.rand=p(t),this.seed=t,this.doors=e.doors,this.shelves=e.shelves;for(let e of this.doors)e.hp=e.welded?u.verbs.door.weldedHealth:u.verbs.door.health;this.players=new Map,this.inputs=new Map,this.dead=[],this.items=[],this.nextId=1,this.time=0,this.tick=0,this.noise=0,this.nightNoise=0,this.tide={phase:`low`,left:u.tide.lowSec,cycle:0,queue:[],spawnT:0},this.night=null,e.meta&&this.startNight(n.preset||`20`),this.events=[],this.nextId=1e5;for(let t of e.items||[])this.items.push({id:this.nextId++,...t});if(e.dormant)for(let[t,n]of e.dormant)this.spawnDead(`walker`,t,n);else this.seedDormant(u.tide.dormantPerBlock);this.social=new te(this,{makePlayer:ue,stepPlayer:he,emptyInput:le,blocked:me,roomAt:O}),this.ops=new oe(this),this.specials=new ce(this)}refreshSolids(){}log(e,t){this.events.push({type:e,t:+this.time.toFixed(2),...t}),this.social&&this.social.onEvent(e,t)}freeSeat(e=!0){let t=new Set([...this.players.values()].filter(t=>e||!t.bot).map(e=>e.seat));for(let e=0;e<u.lobby.squadSize;e++)for(let n=0;n<u.lobby.squads;n++){let r=n*u.lobby.squadSize+e;if(!t.has(r))return r}return-1}addPlayer(e,t){let n=!String(e).startsWith(`bot`),r=this.freeSeat(!(n&&this.bots));if(r<0)return null;let i=n&&this.bots&&[...this.players.values()].find(e=>e.bot&&e.seat===r);if(i)return this.players.delete(i.id),this.inputs.delete(i.id),this.bots.drop(i.id),i.id=e,i.bot=!1,i.name=t||`Player `+(r+1),this.players.set(e,i),this.inputs.set(e,le()),i;let a=Math.floor(r/u.lobby.squadSize),o=this.map.spawns[a%this.map.spawns.length],s=ue(e,r,[o[0]+(r%u.lobby.squadSize-1)*1.2,o[1]]);return s.name=t||`Player `+(r+1),this.players.set(e,s),this.inputs.set(e,le()),this.dead=this.dead.filter(e=>!(e.state===`dormant`&&F(e,s)<10)),s}removePlayer(e){let t=this.players.get(e);this.players.delete(e),this.inputs.delete(e),t&&this.bots&&!t.bot&&(t.id=`bot`+t.seat,t.bot=!0,t.name=(t.name||`Player`)+` (bot)`,this.players.set(t.id,t),this.inputs.set(t.id,le()),this.bots.adopt(t))}setInput(e,t){this.players.has(e)&&this.inputs.set(e,t)}freeSpot(e,t){let n={x:e,z:t};for(let r of this.map.grid.near(e,t))A(r)&&de(n,r,.6);return n}spawnDead(e,t,n,r=`dormant`){let i=this.freeSpot(t,n),a={id:this.nextId++,kind:e,x:i.x,z:i.z,yaw:this.rand()*6.28,hp:u.dead[e].health,state:r,tx:i.x,tz:i.z,target:null,timer:0,atk:0,cool:0,stagger:0,via:null,stuck:0,idle:0};return this.dead.push(a),a}seedDormant(e){let t=this.map.size/2-3;for(let n=0;n<e;n++)this.spawnDead(`walker`,(this.rand()*2-1)*t,(this.rand()*2-1)*t)}wake(e,t,n,r=!0){let i=u.dead;if(e.state===`hunting`)return;let a=e.state;if(e.state=`alerted`,e.tx=t,e.tz=n,e.timer=0,e.via=null,a===`dormant`&&(this.log(`moan`,{x:+e.x.toFixed(1),z:+e.z.toFixed(1)}),r))for(let r of this.dead)r.state===`dormant`&&F(r,e)<i.chainWakeRadius&&this.rand()<i.chainWakeChance&&this.wake(r,t,n,!1)}emitSound(e,t,n,r,i){if(this.tide.phase!==`high`&&r!==`exit`){let a=n*u.tide.noisePerMetre;if(this.noise+=a,this.nightNoise+=a,this.night){let[o,s]=this.blockOf(e,t);this.night.noise[s*u.city.blocks+o]+=a,this.social.noise(e,t,a,i),this.ops.heard(e,t,n,r)}}for(let r of this.dead){if(r.state===`hunting`)continue;let i=Math.hypot(r.x-e,r.z-t);i>n||i<=n/2**pe(this.map,e,t,r.x,r.z)&&this.wake(r,e,t)}this.log(`sound`,{x:+e.toFixed(1),z:+t.toFixed(1),r:n,k:r,by:i})}nudge(e){for(let t of this.map.grid.near(e.x,e.z))A(t)&&de(e,t,u.player.radius);e.limit>0&&Math.max(Math.abs(e.x),Math.abs(e.z))<e.limit&&(Math.abs(e.x)>=Math.abs(e.z)?e.x=Math.sign(e.x||1)*e.limit:e.z=Math.sign(e.z||1)*e.limit)}damageDead(e,t,n,r=!1){e.special&&(t=this.specials.hit(e,t,n,r)),e.hp-=t,e.grab&&n&&n.id!==e.grab.id&&(e.grab=null,this.log(`saved`,{by:n.id})),e.kind===`runner`&&(e.stagger=u.dead.runner.staggerSec),e.state!==`hunting`&&n&&(e.state=`hunting`,e.target=n.id,e.tx=n.x,e.tz=n.z,e.timer=0),e.hp<=0&&(e.dead=!0,e.special&&this.specials.died(e),this.log(`kill`,{x:+e.x.toFixed(1),z:+e.z.toFixed(1),by:n&&n.id}))}damagePlayer(e,t,n,r=!1){e.state===`tide`?e.tideAlive&&n&&this.players.has(n)&&this.specials.hitPlayer(e,t,r):e.state===`alive`&&(e.health-=t,e.healT=0,this.log(`hurt`,{id:e.id,by:n}),e.health<=0&&(e.health=0,e.state=`downed`,e.downT=u.player.downedSeconds,this.dropKeys(e),this.log(`downed`,{id:e.id,by:n})))}stepDead(e,t){let n=u.dead,r=n[e.kind];if(e.cool=Math.max(0,e.cool-t),e.grab)return this.social.stepGrab(e,t);if(e.special&&this.specials.stepOne(e,t))return;if(e.stagger>0){e.stagger-=t;return}let i=[...this.players.values()].filter(e=>e.state===`alive`||e.state===`downed`);if(e.state!==`hunting`&&!e.blind)for(let t of i){let r=F(e,t),i=e.state!==`dormant`&&r<(this.isLit(t)?n.sightLight:n.sightDark)&&pe(this.map,e.x,e.z,t.x,t.z)===0;if(r<(t.markedT>0?u.specials.bloat.markWakeM:n.contactWakeRadius)||i){e.state===`dormant`&&this.wake(e,t.x,t.z),e.state=`hunting`,e.target=t.id;break}}if(e.state===`dormant`){let n=u.light,r=!1;for(let a of i)if(a.light){let i=e.x-a.x,o=e.z-a.z,s=Math.hypot(i,o);s<n.beamRange&&s>.1&&(i*-Math.sin(a.yaw)+o*-Math.cos(a.yaw))/s>n.beamCos&&pe(this.map,a.x,a.z,e.x,e.z)===0&&(r=!0,e.beamT=(e.beamT||0)+t,e.beamT>=n.beamWakeSec&&this.wake(e,a.x,a.z))}r||(e.beamT=0);return}let a=null;if(e.state===`hunting`){let i=this.players.get(e.target);if(!i||i.state===`lost`||i.state===`extracted`)e.state=`searching`,e.timer=0;else{let a=F(e,i);if(pe(this.map,e.x,e.z,i.x,i.z)===0?(e.tx=i.x,e.tz=i.z,e.timer=0):e.timer+=t,e.timer>n.loseTargetSec&&(e.state=`searching`,e.timer=0),e.atk>0){e.atk-=t,e.atk<=0&&(a<r.reach+.4&&this.damagePlayer(i,r.damage,e.kind),e.cool=n.attackCooldownSec);return}if(a<r.reach&&e.cool===0&&i.state===`alive`){e.atk=r.windupSec,this.log(`windup`,{id:e.id});return}if(a<r.reach*.7)return}}a={x:e.tx,z:e.tz};let o=F(e,a);if(e.state===`alerted`&&o<1.2&&(e.state=`searching`,e.timer=0),e.state===`searching`){e.timer+=t;let r=this.tide.phase===`high`?2:n.searchWaitSec;if(e.timer>r){if(this.tide.phase===`high`&&i.length){let t=i.reduce((t,n)=>F(e,t)<F(e,n)?t:n);e.state=`alerted`,e.tx=t.x,e.tz=t.z}else e.state=`dormant`,e.target=null}if(o<1.2)return}let s=u.verbs.door,c=O(this.map,e.x,e.z),l=O(this.map,a.x,a.z),d=a,f=null;if(c!==l){let n=c||l,r=null,i=1e9;for(let t of n.doors){let n=F(e,t)+F(t,a);n<i&&(i=n,r=t)}if(r){let n=c?-1:1,i={x:r.x+r.nx*1.1*n,z:r.z+r.nz*1.1*n},a={x:r.x-r.nx*1.1*n,z:r.z-r.nz*1.1*n};if(F(e,r)<1.5||F(e,i)<.5){if(k(r)){r.hp-=s.deadDps*t,e.timer=0,e.yaw=Math.atan2(-(r.x-e.x),-(r.z-e.z)),(e.bangT=(e.bangT||0)-t)<=0&&(e.bangT=.8,this.log(`bang`,{x:r.x,z:r.z})),r.hp<=0&&(r.state=`broken`,this.refreshSolids(),this.log(`doorbreak`,{x:r.x,z:r.z,id:r.id}));return}d=a}else d=i,c||(f=!0)}}else c||(f=!0);if(e.via&&F(e,e.via)<.8&&(e.via=null),f&&!e.via){let t=e.x+Math.max(-40,Math.min(40,d.x-e.x)),n=e.z+Math.max(-40,Math.min(40,d.z-e.z));f=this.map.roomGrid.along(e.x,e.z,t,n).concat(this.map.grid.along(e.x,e.z,t,n).filter(e=>!e.wall&&!e.door&&!e.shelf));let r=f.find(r=>fe(e.x,e.z,t,n,r,.3));if(r){let t=null,n=1e9,i=1.3;for(let a of[-1,1])for(let o of[-1,1]){let s={x:r.x+a*(r.w/2+i),z:r.z+o*(r.d/2+i)};if(f.some(t=>fe(e.x,e.z,s.x,s.z,t,.2)))continue;let c=F(e,s)+F(s,d);c<n&&(n=c,t=s)}t&&(e.via=t)}}f||(e.via=null),e.via&&(d=e.via);let p=d.x-e.x,m=d.z-e.z,h=Math.hypot(p,m)||1,g=r.speed*t;e.x+=p/h*Math.min(g,h),e.z+=m/h*Math.min(g,h),e.yaw=Math.atan2(-p,-m);for(let t of this.map.grid.near(e.x,e.z))A(t)&&!t.shelf&&de(e,t,r.radius)}isLit(e){if(e.light)return!0;let t=u.light.streetRadius,n=O(this.map,e.x,e.z);return n?n.lit&&!this.ops.roomDark.has(n.id):this.ops.dark.size&&this.ops.dark.has(ae(this.map,e.x,e.z))?!1:this.map.lightGrid.near(e.x,e.z).some(n=>Math.hypot(n.x-e.x,n.z-e.z)<t)}stepTide(e){let t=u.tide,n=u.night,r=this.tide,i=this.night,a=i?Math.max(1,i.ring):1,[o,s]=i?n.tideByRing[a]:[t.lowSec,t.highSec],c=i?n.warningSec:t.warningSec;if(i&&(this.phaseName()===`board`||i.over))return;let l=i&&i.exits.some(e=>e.state===`holdout`||e.state===`boarding`),d=r.left;if(!(l&&r.phase===`high`))r.left-=e;else if(r.keepT=(r.keepT||0)-e,r.keepT<=0){r.keepT=6;for(let e of this.players.values())e.state===`alive`&&this.rand()<.3&&this.spawnFromEntry(this.rand()<.3?`runner`:`walker`,e)}if(l&&r.phase===`low`&&(r.left=0),r.phase===`low`&&d>c&&r.left<=c&&r.left>0&&this.log(`warning`,{sec:c}),r.left<=0){if(r.phase===`low`){r.phase=`high`,r.left=s,r.cycle++,r.elapsed=0,r.queue=[],this.log(`hightide`,{});let e=[...this.players.values()].filter(e=>e.state===`alive`||e.state===`downed`);for(let t of this.dead)if(t.state===`dormant`){let n=e.filter(e=>F(e,t)<u.city.simRadius);if(n.length){let e=n[Math.floor(this.rand()*n.length)];this.wake(t,e.x,e.z,!1)}}let o=new Map;for(let t of e)o.has(t.squad)||o.set(t.squad,[]),o.get(t.squad).push(t);for(let[e,c]of o){let o=i?n.presence[this.presenceAt(c[0].x,c[0].z)]:t.presenceMultiplier,l=Math.round((i?n.surgeByRing[a]:t.surgePerSquad)*o*(this.ops.halfSurge?.5:1));i&&a===4&&(l=Math.min(n.finaleCap,l+Math.round(this.nightNoise*n.finaleNoisePerDead)));let u=i?n.runnerShareByRing[a]:t.runnerShare,d=Math.round(l*u);for(let n=0;n<l;n++){let i=n<d;r.queue.push({squad:e,kind:i?`runner`:`walker`,at:i?this.rand()*t.runnerWindowSec:t.runnerWindowSec*.5+this.rand()*Math.max(1,s-t.runnerWindowSec)})}}r.queue.sort((e,t)=>e.at-t.at),this.ops.halfSurge=!1}else r.phase=`low`,r.left=o,r.queue=[],this.log(`ebb`,{})}if(r.phase===`high`)for(r.elapsed+=e;r.queue.length&&r.queue[0].at<=r.elapsed;){let e=r.queue.shift(),t=[...this.players.values()].filter(t=>t.squad===e.squad&&(t.state===`alive`||t.state===`downed`));t.length&&this.spawnFromEntry(e.kind,t[Math.floor(this.rand()*t.length)])}this.noise*=(1-t.noiseDecayPer10s)**(e/10)}startNight(e){let t=u.night,n=u.city,r=this.map.meta,i=r.pitch,a=n.blockSize/2,o=n.blocks;(o-1)/2,this.night={phases:(t.presets[e]||t.presets[20]).map(e=>[...e]),idx:0,left:0,ring:0,over:!1,result:null,limits:{0:3*i-a-n.street,1:3*i-a-n.street,2:2*i-a-n.street,3:+i-a-n.street,4:0},noise:new Float32Array(o*o),pings:[],tideC:[...r.tideStart],moveT:t.tideMoveSec,drownT:0,keysFound:0,total:0,exits:[{kind:`fuel`,name:`boat`,x:-16,z:-16},{kind:`battery`,name:`helicopter`,x:16,z:16}].map(e=>({...e,have:0,state:`waiting`,left:0,aboard:0,noiseT:0}))};let s=this.night.phases[0];this.night.left=s[1],this.night.ring=s[2];let c=t.tideByRing[1];this.tide.left=c[0]}skipBoard(){let e=this.night;e&&this.phaseName()===`board`&&(e.left=Math.min(e.left,3))}blockOf(e,t){let n=u.city.blocks,r=this.map.meta.pitch,i=(n-1)/2;return[Math.max(0,Math.min(n-1,Math.round(e/r+i))),Math.max(0,Math.min(n-1,Math.round(t/r+i)))]}presenceAt(e,t){let[n,r]=this.blockOf(e,t),i=this.night.tideC,a=Math.max(Math.abs(n-i[0]),Math.abs(r-i[1]));return a<=1?`inside`:a===2?`edge`:`none`}phaseName(){return this.night?this.night.phases[this.night.idx][0]:`street`}limitNow(){let e=this.night;if(!e)return 0;let[t,,n]=e.phases[e.idx];return t===`gate`?e.limits[n+1]:e.limits[n]}stepNight(e){let t=this.night,n=u.night,r=u.city.blocks;if(!t||t.over)return;t.total+=e;let i=t.exits.some(e=>e.state===`holdout`||e.state===`boarding`);if(t.left-=e,t.left<=0){if(t.idx<t.phases.length-1){t.idx++;let e=t.phases[t.idx];t.left=e[1],t.ring=e[2],this.log(`phase`,{name:e[0],ring:e[2]})}else if(i)t.left=0;else return this.endNight(`The last exit window closed.`)}let a=(1-u.tide.noiseDecayPer10s)**(e/10);for(let e=0;e<t.noise.length;e++)if(t.noise[e]*=a,t.noise[e]>=n.pingThreshold){let i=e%r,a=Math.floor(e/r),o=t.pings.find(e=>e[0]===i&&e[1]===a);o?o[2]=n.pingSec:(t.pings.push([i,a,n.pingSec]),this.log(`ping`,{i,j:a}))}for(let n of t.pings)n[2]-=e;if(t.pings=t.pings.filter(e=>e[2]>0),t.moveT-=e,t.moveT<=0){t.moveT=n.tideMoveSec;let[e,i]=t.tideC,a=t.noise[i*r+e],o=null,s=a+n.tideMoveMargin;for(let n=-1;n<=1;n++)for(let a=-1;a<=1;a++){let c=e+a,l=i+n;if(!a&&!n||c<0||l<0||c>=r||l>=r)continue;let u=t.noise[l*r+c],d=c+a,f=l+n;d>=0&&f>=0&&d<r&&f<r&&(u=Math.max(u,t.noise[f*r+d]*.7)),u>=s&&(s=u,o=[c,l])}o&&(t.tideC=o,this.log(`tidemove`,{i:o[0],j:o[1]}))}let o=n.exit;for(let i of t.exits)if(i.state===`holdout`||i.state===`boarding`){if(i.noiseT-=e,i.noiseT<=0){i.noiseT=10,this.emitSound(i.x,i.z,o.soundRange,`exit`,null);let e=(r-1)/2;t.noise[e*r+e]+=o.noisePer10s}if(i.left-=e,i.left<=0){if(i.state===`holdout`)i.state=`boarding`,i.left=o.boardingSec,this.log(`boarding`,{name:i.name,x:i.x,z:i.z});else{for(let e of this.players.values())e.state===`alive`&&i.aboard<o.seats&&F(e,i)<o.radius&&(e.state=`extracted`,e.score+=n.score.extracted+e.food*n.score.food,i.aboard++,this.log(`extracted`,{id:e.id,name:i.name}));let e=u.social.survivors.exitSeats;for(let t of this.social.survivors)if(e>0&&(t.state===`follow`||t.state===`stay`)&&F(t.body,i)<o.radius+2){e--,t.state=`extracted`;let r=this.players.get(t.leader);r&&(r.score+=n.score[t.tier],r.saved++),this.log(`rescuedSurvivor`,{role:t.role,squad:t.squad})}i.state=`gone`,this.log(`departed`,{name:i.name,aboard:i.aboard})}}}if(t.drownT-=e,t.drownT<=0){t.drownT=n.drownedEverySec;let e=t.limits[Math.max(0,t.ring-1)];if(t.ring>=2&&this.phaseName()!==`gate`){for(let t of this.players.values())if(!(t.state!==`alive`&&t.state!==`downed`||Math.max(Math.abs(t.x),Math.abs(t.z))<e+u.city.street+2))for(let e=0;e<n.drownedCount;e++)this.spawnFromEntry(this.rand()<.3?`runner`:`walker`,t)}}let s=[...this.players.values()].filter(e=>e.state===`alive`||e.state===`downed`);if(this.players.size&&!s.length)return this.endNight(`Nobody is left standing.`);if(t.exits.every(e=>e.state===`gone`))return this.endNight(`Both exits have left.`)}endNight(e){let t=this.night;if(t.over)return;t.over=!0;let n={};for(let e of this.players.values()){let t=n[e.squad]=n[e.squad]||{squad:e.squad,extracted:0,score:0,players:[]};e.state===`extracted`&&t.extracted++,t.score+=e.score,t.saved=(t.saved||0)+e.saved,t.players.push({name:e.name,state:e.state,score:e.score,bot:e.bot,tide:e.tideScore||0})}t.result={why:e,seconds:Math.round(t.total),nightNoise:Math.round(this.nightNoise),squads:Object.values(n)},this.recap=this.social.recap(),this.log(`over`,{})}spawnFromEntry(e,t){let n=this.map.tideEntries.map(e=>[e,Math.hypot(e[0]-t.x,e[1]-t.z)]).filter(e=>e[1]>22).sort((e,t)=>e[1]-t[1]),r=n[Math.floor(this.rand()*Math.min(3,n.length))][0],i=this.spawnDead(e,r[0]+(this.rand()-.5)*6,r[1]+(this.rand()-.5)*6,`alerted`);return i.tx=t.x,i.tz=t.z,i}useExit(e){let t=this.night,n=u.night.exit;if(!t)return!1;let r=t.exits.find(t=>F(t,e)<n.radius);if(!r)return!1;if(r.state===`waiting`){let t=0;for(;r.have<n.keysNeeded&&e.keys.includes(r.kind);)e.keys.splice(e.keys.indexOf(r.kind),1),r.have++,t++;return e.heavy=e.keys.length>0,t&&(r.squads=r.squads||[],r.squads.includes(e.squad)||r.squads.push(e.squad),this.log(`deposit`,{id:e.id,name:r.name,have:r.have})),r.have>=n.keysNeeded&&(r.state=`holdout`,r.left=n.holdoutSec,this.log(`exitstart`,{name:r.name,x:r.x,z:r.z,squads:r.squads})),!0}return!0}dropKeys(e){for(let t of e.keys)this.items.push({id:this.nextId++,kind:t,x:e.x+(this.rand()-.5)*1.5,z:e.z+(this.rand()-.5)*1.5});e.keys=[],e.heavy=!1}stepActions(e,t,n){let r=u.player,i=u.weapons,a=e.prev,o=e=>t[e]&&!a[e];if(e.cool=Math.max(0,e.cool-n),e.state===`downed`){e.downT-=n,e.downT<=0&&(e.state=`lost`,e.lostRing=this.night?this.night.ring:0,this.log(`lost`,{id:e.id})),e.prev={...t};return}if(e.state!==`alive`){e.prev={...t};return}if(e.moving?(e.stepT-=n,e.stepT<=0&&(e.stepT=.5,e.lastNoise=r.noiseRange[e.mode]*(e.cls===`scout`&&e.mode===`sprint`?.5:1),this.emitSound(e.x,e.z,e.lastNoise,`step`,e.id))):e.lastNoise=0,t.slot===1&&e.gun?e.slot=1:t.slot===0&&(e.slot=0),o(`light`)&&(e.light=!e.light),e.hands=!!t.hands,o(`flare`)&&this.social.flare(e),t.drop&&t.drop!==a.drop&&this.social.drop(e,t.drop),e.reloadT>0){if(e.reloadT-=n,e.reloadT<=0){let t=i[e.gun],n=t.magazine-e.mag,r=Math.min(n,e.ammo[t.ammo]);e.mag+=r,e.ammo[t.ammo]-=r}}else o(`reload`)&&e.gun&&e.mag<i[e.gun].magazine&&e.ammo[i[e.gun].ammo]>0&&(e.reloadT=i[e.gun].reloadSec);e.healT>0?e.moving||t.atk?e.healT=0:(e.healT-=n,e.healT<=0&&(e.health=Math.min(r.health,e.health+u.heal[e.healKind].health),e.healKind===`medkit`?e.medkits--:e.bandages--)):o(`heal`)&&e.health<r.health&&(e.bandages>0||e.medkits>0)&&(e.healKind=e.medkits>0&&e.health<=50?`medkit`:e.bandages>0?`bandage`:`medkit`,e.healT=u.heal[e.healKind].seconds/(e.cls===`medic`?1.5:1));let s=Math.sin(e.yaw),c=Math.cos(e.yaw),l=-s,d=-c;if(t.atk&&!e.hands&&e.cool===0&&e.reloadT<=0&&e.healT<=0){if(e.slot===1&&e.gun){let n=i[e.gun];if(e.mag>0&&o(`atk`)){e.mag--,e.cool=n.fireSec,this.emitSound(e.x,e.z,n.soundRange*(e.cls===`marksman`?.5:1),`shot`,e.id);let r=null,i=n.range,a=(n,a)=>{let o=n.x-e.x,s=n.z-e.z,c=o*l+s*d;c<.3||c>i||Math.abs(o*d-s*l)>(e.cls===`marksman`&&t.aim?.85:.55)||(r={o:n,isPlayer:a},i=c)};for(let e of this.dead)e.dead||a(e,!1);for(let t of this.players.values())t!==e&&(t.state===`alive`||t.state===`downed`||t.state===`tide`&&t.tideAlive)&&a(t,!0);if(r&&pe(this.map,e.x,e.z,r.o.x,r.o.z)===0){let i=t.aim?r.isPlayer?u.dead.playerHeadMultiplier:u.dead.headMultiplier:1;r.isPlayer?this.damagePlayer(r.o,n.damage*i*(r.o.squad===e.squad?.5:1),e.id,i>1):this.damageDead(r.o,n.damage*i,e,i>1),this.log(`hit`,{x:+r.o.x.toFixed(1),z:+r.o.z.toFixed(1)})}this.log(`shot`,{id:e.id,x:+e.x.toFixed(1),z:+e.z.toFixed(1),yaw:+e.yaw.toFixed(2),len:+i.toFixed(1)})}else e.mag===0&&o(`atk`)&&this.log(`click`,{id:e.id})}else{let t=i.bat;if(e.stamina>=t.stamina){e.stamina-=t.stamina,e.staminaIdle=0,e.cool=t.swingSec,this.emitSound(e.x,e.z,t.soundRange,`melee`,e.id),this.log(`swing`,{id:e.id});let n=null,i=r.meleeReach,a=(t,r)=>{let a=t.x-e.x,o=t.z-e.z,s=Math.hypot(a,o);s>i||s<.01||(a*l+o*d)/s<.5||(n={o:t,isPlayer:r},i=s)};for(let e of this.dead)e.dead||a(e,!1);for(let t of this.players.values())t!==e&&(t.state===`alive`||t.state===`tide`&&t.tideAlive)&&a(t,!0);n&&(n.isPlayer?this.damagePlayer(n.o,t.damage*(n.o.squad===e.squad?.5:1),e.id):this.damageDead(n.o,t.damage,e),this.log(`hit`,{x:+n.o.x.toFixed(1),z:+n.o.z.toFixed(1)}))}}}let f=null;if(t.use){for(let t of this.players.values())if(t!==e&&t.state===`downed`&&F(t,e)<r.interactReach){f=t;break}}f?(f.reviveT+=n,f.reviveT>=(e.cls===`medic`?2:r.reviveSeconds)&&(f.state=`alive`,f.health=r.reviveHealth,f.reviveT=0,this.log(`revived`,{id:f.id,by:e.id}))):this.stepVerbs(e,t,n,o);for(let e of this.players.values())e.state===`downed`&&e!==f&&e.reviveT>0&&([...this.players.values()].some(t=>t!==e&&(this.inputs.get(t.id)||{}).use&&F(t,e)<r.interactReach)||(e.reviveT=0));e.prev={...t}}give(e,t,n=!1){let r=u.itemRounds;t===`rifle`?(e.gun===`pistol`&&(e.ammo.pistol+=e.mag),e.gun=`rifle`,e.mag=u.weapons.rifle.magazine,e.ammo.rifle=(e.ammo.rifle||0)+r.rifle,e.slot=1):t===`pistol`?e.gun?e.ammo.pistol+=r.pistol:(e.gun=`pistol`,e.mag=r.pistol,e.slot=1):t===`ammo_pistol`?e.ammo.pistol+=r.ammo_pistol:t===`bandage`?e.bandages++:t===`ammo_box`?e.ammo.pistol+=r.ammo_box:t===`medkit`?e.medkits++:t===`fuel`||t===`battery`?(e.keys.push(t),e.heavy=!0,this.night&&n&&this.night.keysFound++,this.log(`key`,{id:e.id,kind:t})):t===`valuables`?e.food+=3:t===`food`&&e.food++,this.log(`pickup`,{id:e.id,kind:t})}stepVerbs(e,t,n,r){let i=u.player,a=u.verbs,o=i.interactReach,s=this.map.grid.near(e.x,e.z),c=s.filter(t=>t.door&&t.state!==`broken`&&F(t,e)<o).sort((t,n)=>F(t,e)-F(n,e))[0],l=s.filter(t=>t.shelf&&F(t,e)<o&&t.loot.length).sort((t,n)=>F(t,e)-F(n,e))[0],d=this.items.find(t=>F(t,e)<o);if(r(`use`)&&!d&&this.social.use(e)){e.act=null;return}if(this.ops.verbs(e,t,n,r))return;let f=null;if(t.weld&&c&&(c.state===`closed`||c.state===`locked`)&&!c.welded?f={kind:`weld`,id:c.id,sec:a.door.weldSec*(e.cls===`mechanic`?.5:1),range:a.door.weldRange}:t.force&&c&&c.state!==`open`?f={kind:`smash`,id:c.id,sec:a.door.smashSec,range:a.door.smashRange}:t.force&&l?f=l.locked?{kind:`pry`,id:l.id,sec:a.container.prySec,range:a.container.pryRange}:{kind:`sweep`,id:l.id,sec:a.shelf.sweepSec,range:a.shelf.sweepRange}:t.use&&c&&c.state===`locked`&&!c.welded?f={kind:`pick`,id:c.id,sec:a.door.pickSec*(e.cls===`locksmith`?.5:1),range:a.door.pickRange}:t.use&&l&&!d&&(f=l.locked?{kind:`jimmy`,id:l.id,sec:a.container.jimmySec*(e.cls===`locksmith`?.5:1),range:e.cls===`locksmith`?0:a.container.jimmyRange}:{kind:`lift`,id:l.id,sec:a.shelf.liftSec,range:a.shelf.liftRange}),r(`use`)&&!f&&(!d&&this.useExit(e)||(d?(this.items=this.items.filter(e=>e!==d),this.give(e,d.kind),this.social.picked(e,d)):!c||c.welded||c.state!==`closed`&&c.state!==`open`||c.state===`open`&&([...this.players.values()].some(e=>F(e,c)<.8)||this.dead.some(e=>F(e,c)<.8))||(c.state=c.state===`open`?`closed`:`open`,this.refreshSolids(),this.emitSound(c.x,c.z,a.door.openRange,`door`,e.id)))),!f||e.moving){e.act=null;return}e.act&&e.act.kind===f.kind&&e.act.id===f.id||(e.act={...f,t:0,noiseT:0});let p=e.act;if(p.t+=n,p.noiseT-=n,p.noiseT<=0&&(p.noiseT=1,this.emitSound(e.x,e.z,p.range,p.kind,e.id)),!(p.t<p.sec)){if(e.act=null,p.kind===`weld`){let t=this.map.doorById.get(p.id);t.welded=!0,t.hp=a.door.weldedHealth,this.log(`welded`,{id:t.id,squad:e.squad})}else if(p.kind===`smash`){let e=this.map.doorById.get(p.id);e.state=`broken`,this.refreshSolids(),this.log(`doorbreak`,{x:e.x,z:e.z,id:e.id})}else if(p.kind===`pick`){let e=this.map.doorById.get(p.id);e.state=`open`,this.refreshSolids()}else{let t=this.map.shelfById.get(p.id);if(p.kind===`jimmy`||p.kind===`pry`)t.locked=!1;else if(p.kind===`lift`)this.give(e,t.loot.shift(),!0);else if(p.kind===`sweep`)for(;t.loot.length;)this.give(e,t.loot.shift(),!0)}}}step(e){let t=this.limitNow(),n=!!this.night&&this.phaseName()===`board`;this.bots&&this.bots.step(e);for(let[r,i]of this.players){let a=this.inputs.get(r)||le();i.limit=t,i.hold=n||!!i.pin,i.state!==`extracted`&&(i.state===`tide`?(i.hold=!1,this.specials.playerStep(i,a,e),i.tideAlive&&he(i,a,e,this.map),i.prev={...a}):i.hold?(n&&a.cls&&this.ops.pick(i,a.cls),i.prev={...a}):(he(i,a,e,this.map),this.stepActions(i,a,e)))}let r=u.city.simRadius,i=[...this.players.values()];for(let t of this.dead)t.dead||(t.state!==`dormant`||i.some(e=>Math.abs(e.x-t.x)<r&&Math.abs(e.z-t.z)<r))&&this.stepDead(t,e);this.dead=this.dead.filter(e=>!e.dead),this.stepTide(e),this.stepNight(e),this.night&&this.night.over||(this.social.step(e),this.ops.step(e),this.specials.step(e)),this.time+=e,this.tick++}snapshot(e){let t=e=>Math.round(e*10)/10,n=u.city,r=this.players.get(e),i=(e,t)=>!r||Math.abs(e.x-r.x)<t&&Math.abs(e.z-r.z)<t;return{t:+this.time.toFixed(2),tide:{phase:this.tide.phase,left:Math.ceil(this.tide.left),noise:t(this.night&&r?this.night.noise[this.blockOf(r.x,r.z)[1]*n.blocks+this.blockOf(r.x,r.z)[0]]:this.noise)},night:this.night?{phase:this.phaseName(),left:Math.ceil(this.night.left),ring:this.night.ring,limit:this.limitNow(),tideC:this.night.tideC,pings:this.night.pings.map(e=>[e[0],e[1]]),keysFound:this.night.keysFound,keysTotal:this.map.meta.keys.length,idx:this.night.idx,plan:this.night.phases.map(e=>[e[0],e[2]]),drown:this.night.ring>=2&&this.phaseName()!==`gate`?this.night.limits[this.night.ring-1]+u.city.street+2:0,exits:this.night.exits.map(e=>({name:e.name,kind:e.kind,x:e.x,z:e.z,have:e.have,state:e.state,left:Math.ceil(e.left),aboard:e.aboard})),over:this.night.over,result:this.night.result}:null,players:[...this.players.values()].map(e=>({id:e.id,seat:e.seat,squad:e.squad,name:e.name,x:+e.x.toFixed(3),z:+e.z.toFixed(3),yaw:+e.yaw.toFixed(3),hp:Math.round(e.health),st:Math.round(e.stamina),mode:e.mode,mv:e.moving,ex:e.exhausted,state:e.state,downT:Math.ceil(e.downT),rev:t(e.reviveT),slot:e.slot,gun:e.gun,mag:e.mag,ammo:e.ammo[e.gun||`pistol`]||0,cls:e.cls,band:e.bandages,med:e.medkits,keys:e.keys,lim:e.limit,heavy:e.heavy,bot:e.bot,freq:e.freq,hands:e.hands,jam:!!e.jam,pin:!!e.pin,ta:!!e.tideAlive,tk:e.tideKind,offer:e.state===`tide`?e.offer:void 0,pick:e.tidePick,resp:e.state===`tide`?Math.ceil(e.respawnT):0,ts:e.tideScore||0,marked:e.markedT>0?Math.ceil(e.markedT):0,flares:e.flares??u.social.flares,marks:e.marksLeft??u.social.chairPings,rl:e.reloadT>0,heal:e.healT>0,noise:e.lastNoise,food:e.food,light:e.light,act:e.act?[e.act.kind,t(e.act.t),e.act.sec]:null})),dead:this.dead.filter(e=>i(e,n.viewRadius)).map(e=>[e.id,e.special?se[e.special]:+(e.kind===`runner`),t(e.x),t(e.z),+e.yaw.toFixed(2),e.state===`dormant`?0:e.atk>0?2:1]).concat(this.specials.tuples().filter(e=>i({x:e[2],z:e[3]},n.viewRadius))),deadTotal:this.dead.length,items:this.items.filter(e=>i(e,n.viewRadius)).map(e=>[e.id,e.kind,e.x,e.z]),doors:this.doors.filter(e=>i(e,n.fixtureRadius)).map(e=>[e.id,e.state,+!!e.welded,Math.round(e.hp)]),shelves:this.shelves.filter(e=>i(e,n.fixtureRadius)).map(e=>[e.id,e.loot.length,+!!e.locked]),social:this.social.snapshot(r),ops:this.ops.snapshot(r),events:this.events.filter(t=>(!t.to||t.to.includes(e))&&(!t.only||t.only===e)).filter(e=>e.x===void 0||!r||(e.type===`sound`?Math.hypot(e.x-r.x,e.z-r.z)<Math.max(30,e.r*1.5):i(e,200)))}}endSnapshots(){this.events=[]}},_e=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return ve(e).buffer}};function ve(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e){let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);n.set(e,r),r+=t.byteLength}return n}function ye(e){return new xe(e).unpack()}function be(e){let t=new Se,n=t.pack(e);return n instanceof Promise?n.then(()=>t.getBuffer()):t.getBuffer()}var xe=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:case 213:case 214:case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,r=``,i,a;for(;n<e;)i=t[n],i<160?(a=i,n++):(i^192)<32?(a=(i&31)<<6|t[n+1]&63,n+=2):(i^224)<16?(a=(i&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(a=(i&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),r+=String.fromCodePoint(a);return this.index+=e,r}unpack_array(e){let t=Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let e=this.unpack();t[e]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,r=(e>>20&2047)-1023,i=(e&0xfffff|1048576)*2**(r-20)+t*2**(r-52);return(n===0?1:-1)*i}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw Error(`BinaryPackFailure: read index out of range`)}},Se=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e==`string`)this.pack_string(e);else if(typeof e==`number`)Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e==`boolean`)e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e==`object`){if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let t=this.pack_array(e);if(t instanceof Promise)return t.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if(`BYTES_PER_ELEMENT`in e){let t=e;this.pack_bin(new Uint8Array(t.buffer,t.byteOffset,t.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else if(e instanceof Blob)return e.arrayBuffer().then(e=>{this.pack_bin(new Uint8Array(e)),this._bufferBuilder.flush()});else if(t==Object||t.toString().startsWith(`class`)){let t=this.pack_object(e);if(t instanceof Promise)return t.then(()=>this._bufferBuilder.flush())}else throw Error(`Type "${t.toString()}" not yet supported`)}}else throw Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=0xffffffff)this._bufferBuilder.append(219),this.pack_uint32(t);else throw Error(`Invalid length`);this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=0xffffffff)this._bufferBuilder.append(217),this.pack_uint32(n);else throw Error(`Invalid length`);this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=0xffffffff)this._bufferBuilder.append(221),this.pack_uint32(t);else throw Error(`Invalid length`);let n=r=>{if(r<t){let t=this.pack(e[r]);return t instanceof Promise?t.then(()=>n(r+1)):n(r+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=0xffffffff)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-0x80000000&&e<=0x7fffffff)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-0x8000000000000000&&e<=0x8000000000000000)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=0x10000000000000000)this._bufferBuilder.append(207),this.pack_uint64(e);else throw Error(`Invalid integer`)}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),r=e/2**n-1,i=Math.floor(r*2**52),a=2**32,o=t<<31|n+1023<<20|i/a&0xfffff,s=i%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(s)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=0xffffffff)this._bufferBuilder.append(223),this.pack_uint32(n);else throw Error(`Invalid length`);let r=n=>{if(n<t.length){let i=t[n];if(e.hasOwnProperty(i)){this.pack(i);let t=this.pack(e[i]);if(t instanceof Promise)return t.then(()=>r(n+1))}return r(n+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e|0;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/2**32,n=e%2**32;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&0xff000000)>>>24),this._bufferBuilder.append((n&0xff0000)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&0xff0000)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/2**32),n=e%2**32;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&0xff000000)>>>24),this._bufferBuilder.append((n&0xff0000)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new _e,this._textEncoder=new TextEncoder}},I=!0,Ce=!0;function we(e,t,n){let r=e.match(t);return r&&r.length>=n&&parseFloat(r[n],10)}function Te(e,t,n){if(!e.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,`addEventListener`).writable){R(`Unable to polyfill events`);return}let r=e.RTCPeerConnection.prototype,i=r.addEventListener;r.addEventListener=function(e,r){if(e!==t)return i.apply(this,arguments);let a=e=>{let t=n(e);t&&(r.handleEvent?r.handleEvent(t):r(t))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(r,a),i.apply(this,[e,a])};let a=r.removeEventListener;r.removeEventListener=function(e,n){if(e!==t||!this._eventMap||!this._eventMap[t]||!this._eventMap[t].has(n))return a.apply(this,arguments);let r=this._eventMap[t].get(n);return this._eventMap[t].delete(n),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[e,r])},Object.defineProperty(r,`on`+t,{get(){return this[`_on`+t]},set(e){this[`_on`+t]&&(this.removeEventListener(t,this[`_on`+t]),delete this[`_on`+t]),e&&this.addEventListener(t,this[`_on`+t]=e)},enumerable:!0,configurable:!0})}function L(e){return typeof e==`boolean`?(I=e,e?`adapter.js logging disabled`:`adapter.js logging enabled`):Error(`Argument type: `+typeof e+`. Please use a boolean.`)}function Ee(e){return typeof e==`boolean`?(Ce=!e,`adapter.js deprecation warnings `+(e?`disabled`:`enabled`)):Error(`Argument type: `+typeof e+`. Please use a boolean.`)}function R(){if(typeof window==`object`){if(I)return;typeof console<`u`&&typeof console.log==`function`&&console.log.apply(console,arguments)}}function z(e,t){Ce&&console.warn(e+` is deprecated, please use `+t+` instead.`)}function De(e){let t={browser:null,version:null};if(e===void 0||!e.navigator||!e.navigator.userAgent)return t.browser=`Not a browser.`,t;let{navigator:n}=e;if(n.userAgentData&&n.userAgentData.brands){let e=n.userAgentData.brands.find(e=>e.brand===`Chromium`);if(e){let t=parseInt(e.version,10);if(t>=90)return{browser:`chrome`,version:t}}}if(n.mozGetUserMedia)t.browser=`firefox`,t.version=parseInt(we(n.userAgent,/Firefox\/(\d+)\./,1));else if(n.webkitGetUserMedia||e.isSecureContext===!1&&e.webkitRTCPeerConnection)t.browser=`chrome`,t.version=parseInt(we(n.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(e.RTCPeerConnection&&n.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser=`safari`,t.version=parseInt(we(n.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=e.RTCRtpTransceiver&&`currentDirection`in e.RTCRtpTransceiver.prototype,t._safariVersion=we(n.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser=`Not a supported browser.`,t;return t}function Oe(e){return Object.prototype.toString.call(e)===`[object Object]`}function ke(e){return Oe(e)?Object.keys(e).reduce(function(t,n){let r=Oe(e[n]),i=r?ke(e[n]):e[n],a=r&&!Object.keys(i).length;return i===void 0||a?t:Object.assign(t,{[n]:i})},{}):e}function Ae(e,t,n){t&&!n.has(t.id)&&(n.set(t.id,t),Object.keys(t).forEach(r=>{r.endsWith(`Id`)?Ae(e,e.get(t[r]),n):r.endsWith(`Ids`)&&t[r].forEach(t=>{Ae(e,e.get(t),n)})}))}function je(e,t,n){let r=n?`outbound-rtp`:`inbound-rtp`,i=new Map;if(t===null)return i;let a=[];return e.forEach(e=>{e.type===`track`&&e.trackIdentifier===t.id&&a.push(e)}),a.forEach(t=>{e.forEach(n=>{n.type===r&&n.trackId===t.id&&Ae(e,n,i)})}),i}var Me=R;function Ne(e,t){if(t.version>=64)return;let n=e&&e.navigator;if(!n.mediaDevices)return;let r=function(e){if(typeof e!=`object`||e.mandatory||e.optional)return e;let t={};return Object.keys(e).forEach(n=>{if(n===`require`||n===`advanced`||n===`mediaSource`)return;let r=typeof e[n]==`object`?e[n]:{ideal:e[n]};r.exact!==void 0&&typeof r.exact==`number`&&(r.min=r.max=r.exact);let i=function(e,t){return e?e+t.charAt(0).toUpperCase()+t.slice(1):t===`deviceId`?`sourceId`:t};if(r.ideal!==void 0){t.optional=t.optional||[];let e={};typeof r.ideal==`number`?(e[i(`min`,n)]=r.ideal,t.optional.push(e),e={},e[i(`max`,n)]=r.ideal,t.optional.push(e)):(e[i(``,n)]=r.ideal,t.optional.push(e))}r.exact!==void 0&&typeof r.exact!=`number`?(t.mandatory=t.mandatory||{},t.mandatory[i(``,n)]=r.exact):[`min`,`max`].forEach(e=>{r[e]!==void 0&&(t.mandatory=t.mandatory||{},t.mandatory[i(e,n)]=r[e])})}),e.advanced&&(t.optional=(t.optional||[]).concat(e.advanced)),t},i=function(e,i){if(t.version>=61)return i(e);if(e=JSON.parse(JSON.stringify(e)),e&&typeof e.audio==`object`){let t=function(e,t,n){t in e&&!(n in e)&&(e[n]=e[t],delete e[t])};e=JSON.parse(JSON.stringify(e)),t(e.audio,`autoGainControl`,`googAutoGainControl`),t(e.audio,`noiseSuppression`,`googNoiseSuppression`),e.audio=r(e.audio)}if(e&&typeof e.video==`object`){let a=e.video.facingMode;a&&=typeof a==`object`?a:{ideal:a};let o=t.version<66;if(a&&(a.exact===`user`||a.exact===`environment`||a.ideal===`user`||a.ideal===`environment`)&&!(n.mediaDevices.getSupportedConstraints&&n.mediaDevices.getSupportedConstraints().facingMode&&!o)){delete e.video.facingMode;let t;if(a.exact===`environment`||a.ideal===`environment`?t=[`back`,`rear`]:(a.exact===`user`||a.ideal===`user`)&&(t=[`front`]),t)return n.mediaDevices.enumerateDevices().then(n=>{n=n.filter(e=>e.kind===`videoinput`);let o=n.find(e=>t.some(t=>e.label.toLowerCase().includes(t)));return!o&&n.length&&t.includes(`back`)&&(o=n[n.length-1]),o&&(e.video.deviceId=a.exact?{exact:o.deviceId}:{ideal:o.deviceId}),e.video=r(e.video),Me(`chrome: `+JSON.stringify(e)),i(e)})}e.video=r(e.video)}return Me(`chrome: `+JSON.stringify(e)),i(e)},a=function(e){return t.version>=64?e:{name:{PermissionDeniedError:`NotAllowedError`,PermissionDismissedError:`NotAllowedError`,InvalidStateError:`NotAllowedError`,DevicesNotFoundError:`NotFoundError`,ConstraintNotSatisfiedError:`OverconstrainedError`,TrackStartError:`NotReadableError`,MediaDeviceFailedDueToShutdown:`NotAllowedError`,MediaDeviceKillSwitchOn:`NotAllowedError`,TabCaptureError:`AbortError`,ScreenCaptureError:`AbortError`,DeviceCaptureError:`AbortError`}[e.name]||e.name,message:e.message,constraint:e.constraint||e.constraintName,toString(){return this.name+(this.message&&`: `)+this.message}}};if(n.getUserMedia=function(e,t,r){i(e,e=>{n.webkitGetUserMedia(e,t,e=>{r&&r(a(e))})})}.bind(n),n.mediaDevices.getUserMedia){let e=n.mediaDevices.getUserMedia.bind(n.mediaDevices);n.mediaDevices.getUserMedia=function(t){return i(t,t=>e(t).then(e=>{if(t.audio&&!e.getAudioTracks().length||t.video&&!e.getVideoTracks().length)throw e.getTracks().forEach(e=>{e.stop()}),new DOMException(``,`NotFoundError`);return e},e=>Promise.reject(a(e))))}}}var Pe=s({fixNegotiationNeeded:()=>He,shimAddTrackRemoveTrack:()=>Be,shimAddTrackRemoveTrackWithNative:()=>ze,shimGetSendersWithDtmf:()=>Le,shimGetUserMedia:()=>Ne,shimMediaStream:()=>Fe,shimOnTrack:()=>Ie,shimPeerConnection:()=>Ve,shimSenderReceiverGetStats:()=>Re});function Fe(e){e.MediaStream=e.MediaStream||e.webkitMediaStream}function Ie(e,t){if(!(t.version>102)){if(typeof e==`object`&&e.RTCPeerConnection&&!(`ontrack`in e.RTCPeerConnection.prototype)){Object.defineProperty(e.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(e){this._ontrack&&this.removeEventListener(`track`,this._ontrack),this.addEventListener(`track`,this._ontrack=e)},enumerable:!0,configurable:!0});let t=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=t=>{t.stream.addEventListener(`addtrack`,n=>{let r;r=e.RTCPeerConnection.prototype.getReceivers?this.getReceivers().find(e=>e.track&&e.track.id===n.track.id):{track:n.track};let i=new Event(`track`);i.track=n.track,i.receiver=r,i.transceiver={receiver:r},i.streams=[t.stream],this.dispatchEvent(i)}),t.stream.getTracks().forEach(n=>{let r;r=e.RTCPeerConnection.prototype.getReceivers?this.getReceivers().find(e=>e.track&&e.track.id===n.id):{track:n};let i=new Event(`track`);i.track=n,i.receiver=r,i.transceiver={receiver:r},i.streams=[t.stream],this.dispatchEvent(i)})},this.addEventListener(`addstream`,this._ontrackpoly)),t.apply(this,arguments)}}else Te(e,`track`,e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}}function Le(e){if(typeof e==`object`&&e.RTCPeerConnection&&!(`getSenders`in e.RTCPeerConnection.prototype)&&`createDTMFSender`in e.RTCPeerConnection.prototype){let t=function(e,t){return{track:t,get dtmf(){return this._dtmf===void 0&&(this._dtmf=t.kind===`audio`?e.createDTMFSender(t):null),this._dtmf},_pc:e}};if(!e.RTCPeerConnection.prototype.getSenders){e.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let n=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addTrack=function(e,r){let i=n.apply(this,arguments);return i||(i=t(this,e),this._senders.push(i)),i};let r=e.RTCPeerConnection.prototype.removeTrack;e.RTCPeerConnection.prototype.removeTrack=function(e){r.apply(this,arguments);let t=this._senders.indexOf(e);t!==-1&&this._senders.splice(t,1)}}let n=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(e){this._senders=this._senders||[],n.apply(this,[e]),e.getTracks().forEach(e=>{this._senders.push(t(this,e))})};let r=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){this._senders=this._senders||[],r.apply(this,[e]),e.getTracks().forEach(e=>{let t=this._senders.find(t=>t.track===e);t&&this._senders.splice(this._senders.indexOf(t),1)})}}else if(typeof e==`object`&&e.RTCPeerConnection&&`getSenders`in e.RTCPeerConnection.prototype&&`createDTMFSender`in e.RTCPeerConnection.prototype&&e.RTCRtpSender&&!(`dtmf`in e.RTCRtpSender.prototype)){let t=e.RTCPeerConnection.prototype.getSenders;e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e},Object.defineProperty(e.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this._dtmf=this.track.kind===`audio`?this._pc.createDTMFSender(this.track):null),this._dtmf}})}}function Re(e,t){if(t.version>=67||!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender&&e.RTCRtpReceiver))return;if(!(`getStats`in e.RTCRtpSender.prototype)){let t=e.RTCPeerConnection.prototype.getSenders;t&&(e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e});let n=e.RTCPeerConnection.prototype.addTrack;n&&(e.RTCPeerConnection.prototype.addTrack=function(){let e=n.apply(this,arguments);return e._pc=this,e}),e.RTCRtpSender.prototype.getStats=function(){let e=this;return this._pc.getStats().then(t=>je(t,e.track,!0))}}if(!(`getStats`in e.RTCRtpReceiver.prototype)){let t=e.RTCPeerConnection.prototype.getReceivers;t&&(e.RTCPeerConnection.prototype.getReceivers=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e}),Te(e,`track`,e=>(e.receiver._pc=e.srcElement,e)),e.RTCRtpReceiver.prototype.getStats=function(){let e=this;return this._pc.getStats().then(t=>je(t,e.track,!1))}}if(!(`getStats`in e.RTCRtpSender.prototype&&`getStats`in e.RTCRtpReceiver.prototype))return;let n=e.RTCPeerConnection.prototype.getStats;e.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof e.MediaStreamTrack){let e=arguments[0],t,n,r;return this.getSenders().forEach(n=>{n.track===e&&(t?r=!0:t=n)}),this.getReceivers().forEach(t=>(t.track===e&&(n?r=!0:n=t),t.track===e)),r||t&&n?Promise.reject(new DOMException(`There are more than one sender or receiver for the track.`,`InvalidAccessError`)):t?t.getStats():n?n.getStats():Promise.reject(new DOMException(`There is no sender or receiver for the track.`,`InvalidAccessError`))}return n.apply(this,arguments)}}function ze(e){e.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(e=>this._shimmedLocalStreams[e][0])};let t=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addTrack=function(e,n){if(!n)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let r=t.apply(this,arguments);return this._shimmedLocalStreams[n.id]?this._shimmedLocalStreams[n.id].indexOf(r)===-1&&this._shimmedLocalStreams[n.id].push(r):this._shimmedLocalStreams[n.id]=[n,r],r};let n=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(e){this._shimmedLocalStreams=this._shimmedLocalStreams||{},e.getTracks().forEach(e=>{if(this.getSenders().find(t=>t.track===e))throw new DOMException(`Track already exists.`,`InvalidAccessError`)});let t=this.getSenders();n.apply(this,arguments);let r=this.getSenders().filter(e=>t.indexOf(e)===-1);this._shimmedLocalStreams[e.id]=[e].concat(r)};let r=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[e.id],r.apply(this,arguments)};let i=e.RTCPeerConnection.prototype.removeTrack;e.RTCPeerConnection.prototype.removeTrack=function(e){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},e&&Object.keys(this._shimmedLocalStreams).forEach(t=>{let n=this._shimmedLocalStreams[t].indexOf(e);n!==-1&&this._shimmedLocalStreams[t].splice(n,1),this._shimmedLocalStreams[t].length===1&&delete this._shimmedLocalStreams[t]}),i.apply(this,arguments)}}function Be(e,t){if(!e.RTCPeerConnection)return;if(e.RTCPeerConnection.prototype.addTrack&&t.version>=65)return ze(e);let n=e.RTCPeerConnection.prototype.getLocalStreams;e.RTCPeerConnection.prototype.getLocalStreams=function(){let e=n.apply(this);return this._reverseStreams=this._reverseStreams||{},e.map(e=>this._reverseStreams[e.id])};let r=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(t){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},t.getTracks().forEach(e=>{if(this.getSenders().find(t=>t.track===e))throw new DOMException(`Track already exists.`,`InvalidAccessError`)}),!this._reverseStreams[t.id]){let n=new e.MediaStream(t.getTracks());this._streams[t.id]=n,this._reverseStreams[n.id]=t,t=n}r.apply(this,[t])};let i=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},i.apply(this,[this._streams[e.id]||e]),delete this._reverseStreams[this._streams[e.id]?this._streams[e.id].id:e.id],delete this._streams[e.id]},e.RTCPeerConnection.prototype.addTrack=function(t,n){if(this.signalingState===`closed`)throw new DOMException(`The RTCPeerConnection's signalingState is 'closed'.`,`InvalidStateError`);let r=[].slice.call(arguments,1);if(r.length!==1||!r[0].getTracks().find(e=>e===t))throw new DOMException(`The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.`,`NotSupportedError`);if(this.getSenders().find(e=>e.track===t))throw new DOMException(`Track already exists.`,`InvalidAccessError`);this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let i=this._streams[n.id];if(i)i.addTrack(t),Promise.resolve().then(()=>{this.dispatchEvent(new Event(`negotiationneeded`))});else{let r=new e.MediaStream([t]);this._streams[n.id]=r,this._reverseStreams[r.id]=n,this.addStream(r)}return this.getSenders().find(e=>e.track===t)};function a(e,t){let n=t.sdp;return Object.keys(e._reverseStreams||[]).forEach(t=>{let r=e._reverseStreams[t],i=e._streams[r.id];n=n.replace(new RegExp(i.id,`g`),r.id)}),new RTCSessionDescription({type:t.type,sdp:n})}function o(e,t){let n=t.sdp;return Object.keys(e._reverseStreams||[]).forEach(t=>{let r=e._reverseStreams[t],i=e._streams[r.id];n=n.replace(new RegExp(r.id,`g`),i.id)}),new RTCSessionDescription({type:t.type,sdp:n})}[`createOffer`,`createAnswer`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){let e=arguments;return arguments.length&&typeof arguments[0]==`function`?n.apply(this,[t=>{let n=a(this,t);e[0].apply(null,[n])},t=>{e[1]&&e[1].apply(null,t)},arguments[2]]):n.apply(this,arguments).then(e=>a(this,e))}};e.RTCPeerConnection.prototype[t]=r[t]});let s=e.RTCPeerConnection.prototype.setLocalDescription;e.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type||(arguments[0]=o(this,arguments[0])),s.apply(this,arguments)};let c=Object.getOwnPropertyDescriptor(e.RTCPeerConnection.prototype,`localDescription`);Object.defineProperty(e.RTCPeerConnection.prototype,"localDescription",{get(){let e=c.get.apply(this);return e.type===``?e:a(this,e)}}),e.RTCPeerConnection.prototype.removeTrack=function(e){if(this.signalingState===`closed`)throw new DOMException(`The RTCPeerConnection's signalingState is 'closed'.`,`InvalidStateError`);if(!e._pc)throw new DOMException(`Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.`,`TypeError`);if(e._pc!==this)throw new DOMException(`Sender was not created by this connection.`,`InvalidAccessError`);this._streams=this._streams||{};let t;Object.keys(this._streams).forEach(n=>{this._streams[n].getTracks().find(t=>e.track===t)&&(t=this._streams[n])}),t&&(t.getTracks().length===1?this.removeStream(this._reverseStreams[t.id]):t.removeTrack(e.track),this.dispatchEvent(new Event(`negotiationneeded`)))}}function Ve(e,t){!e.RTCPeerConnection&&e.webkitRTCPeerConnection&&(e.RTCPeerConnection=e.webkitRTCPeerConnection),e.RTCPeerConnection&&t.version<53&&[`setLocalDescription`,`setRemoteDescription`,`addIceCandidate`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t===`addIceCandidate`?e.RTCIceCandidate:e.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};e.RTCPeerConnection.prototype[t]=r[t]})}function He(e,t){t.version>102||Te(e,`negotiationneeded`,e=>{let n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics===`plan-b`)&&n.signalingState!==`stable`))return e})}function Ue(e,t){let n=e&&e.navigator;if(!n.mediaDevices)return;let r=e&&e.MediaStreamTrack;if(n.getUserMedia=function(e,t,r){z(`navigator.getUserMedia`,`navigator.mediaDevices.getUserMedia`),n.mediaDevices.getUserMedia(e).then(t,r)},!(t.version>55&&`autoGainControl`in n.mediaDevices.getSupportedConstraints())){let e=function(e,t,n){t in e&&!(n in e)&&(e[n]=e[t],delete e[t])},t=n.mediaDevices.getUserMedia.bind(n.mediaDevices);if(n.mediaDevices.getUserMedia=function(n){return typeof n==`object`&&typeof n.audio==`object`&&(n=JSON.parse(JSON.stringify(n)),e(n.audio,`autoGainControl`,`mozAutoGainControl`),e(n.audio,`noiseSuppression`,`mozNoiseSuppression`)),t(n)},r&&r.prototype.getSettings){let t=r.prototype.getSettings;r.prototype.getSettings=function(){let n=t.apply(this,arguments);return e(n,`mozAutoGainControl`,`autoGainControl`),e(n,`mozNoiseSuppression`,`noiseSuppression`),n}}if(r&&r.prototype.applyConstraints){let t=r.prototype.applyConstraints;r.prototype.applyConstraints=function(n){return this.kind===`audio`&&typeof n==`object`&&(n=JSON.parse(JSON.stringify(n)),e(n,`autoGainControl`,`mozAutoGainControl`),e(n,`noiseSuppression`,`mozNoiseSuppression`)),t.apply(this,[n])}}}}function We(e,t){e.navigator.mediaDevices&&(e.navigator.mediaDevices&&`getDisplayMedia`in e.navigator.mediaDevices||(e.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let e=new DOMException(`getDisplayMedia without video constraints is undefined`);return e.name=`NotFoundError`,e.code=8,Promise.reject(e)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,e.navigator.mediaDevices.getUserMedia(n)}))}var Ge=s({shimAddTransceiver:()=>$e,shimCreateAnswer:()=>nt,shimCreateOffer:()=>tt,shimGetDisplayMedia:()=>We,shimGetParameters:()=>et,shimGetStats:()=>Je,shimGetUserMedia:()=>Ue,shimOnTrack:()=>Ke,shimPeerConnection:()=>qe,shimRTCDataChannel:()=>Qe,shimReceiverGetStats:()=>Xe,shimRemoveStream:()=>Ze,shimSenderGetStats:()=>Ye});function Ke(e){typeof e==`object`&&e.RTCTrackEvent&&`receiver`in e.RTCTrackEvent.prototype&&!(`transceiver`in e.RTCTrackEvent.prototype)&&Object.defineProperty(e.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function qe(e,t){typeof e==`object`&&(e.RTCPeerConnection||e.mozRTCPeerConnection)&&(!e.RTCPeerConnection&&e.mozRTCPeerConnection&&(e.RTCPeerConnection=e.mozRTCPeerConnection),t.version<53&&[`setLocalDescription`,`setRemoteDescription`,`addIceCandidate`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t===`addIceCandidate`?e.RTCIceCandidate:e.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};e.RTCPeerConnection.prototype[t]=r[t]}))}function Je(e,t){if(typeof e!=`object`||!(e.RTCPeerConnection||e.mozRTCPeerConnection)||t.version>=151)return;let n={inboundrtp:`inbound-rtp`,outboundrtp:`outbound-rtp`,candidatepair:`candidate-pair`,localcandidate:`local-candidate`,remotecandidate:`remote-candidate`},r=e.RTCPeerConnection.prototype.getStats;e.RTCPeerConnection.prototype.getStats=function(){let[e,i,a]=arguments;return this.signalingState===`closed`?Promise.resolve(new Map):r.apply(this,[e||null]).then(e=>{if(t.version<53&&!i)try{e.forEach(e=>{e.type=n[e.type]||e.type})}catch(t){if(t.name!==`TypeError`)throw t;e.forEach((t,r)=>{e.set(r,Object.assign({},t,{type:n[t.type]||t.type}))})}return e}).then(i,a)}}function Ye(e){if(!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender)||e.RTCRtpSender&&`getStats`in e.RTCRtpSender.prototype)return;let t=e.RTCPeerConnection.prototype.getSenders;t&&(e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e});let n=e.RTCPeerConnection.prototype.addTrack;n&&(e.RTCPeerConnection.prototype.addTrack=function(){let e=n.apply(this,arguments);return e._pc=this,e}),e.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Xe(e){if(!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender)||e.RTCRtpSender&&`getStats`in e.RTCRtpReceiver.prototype)return;let t=e.RTCPeerConnection.prototype.getReceivers;t&&(e.RTCPeerConnection.prototype.getReceivers=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e}),Te(e,`track`,e=>(e.receiver._pc=e.srcElement,e)),e.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Ze(e){!e.RTCPeerConnection||`removeStream`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.removeStream=function(e){z(`removeStream`,`removeTrack`),this.getSenders().forEach(t=>{t.track&&e.getTracks().includes(t.track)&&this.removeTrack(t)})})}function Qe(e){e.DataChannel&&!e.RTCDataChannel&&(e.RTCDataChannel=e.DataChannel)}function $e(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.addTransceiver;n&&(e.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let e=arguments[1]&&arguments[1].sendEncodings;e===void 0&&(e=[]),e=[...e];let t=e.length>0;t&&e.forEach(e=>{if(`rid`in e&&!/^[a-z0-9]{0,16}$/i.test(e.rid))throw TypeError(`Invalid RID value provided.`);if(`scaleResolutionDownBy`in e&&!(parseFloat(e.scaleResolutionDownBy)>=1))throw RangeError(`scale_resolution_down_by must be >= 1.0`);if(`maxFramerate`in e&&!(parseFloat(e.maxFramerate)>=0))throw RangeError(`max_framerate must be >= 0.0`)});let r=n.apply(this,arguments);if(t){let{sender:t}=r,n=t.getParameters();(!(`encodings`in n)||n.encodings.length===1&&Object.keys(n.encodings[0]).length===0)&&(n.encodings=e,t.sendEncodings=e,this.setParametersPromises.push(t.setParameters(n).then(()=>{delete t.sendEncodings}).catch(()=>{delete t.sendEncodings})))}return r})}function et(e,t){if(!(typeof e==`object`&&e.RTCRtpSender)||t.version>=110)return;let n=e.RTCRtpSender.prototype.getParameters;n&&(e.RTCRtpSender.prototype.getParameters=function(){let e=n.apply(this,arguments);return`encodings`in e||(e.encodings=[].concat(this.sendEncodings||[{}])),e})}function tt(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.createOffer;e.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>n.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):n.apply(this,arguments)}}function nt(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.createAnswer;e.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>n.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):n.apply(this,arguments)}}var rt=s({shimAudioContext:()=>ft,shimCallbacksAPI:()=>ot,shimConstraints:()=>ct,shimCreateOfferLegacy:()=>dt,shimGetUserMedia:()=>st,shimLocalStreamsAPI:()=>it,shimRTCIceServerUrls:()=>lt,shimRemoteStreamsAPI:()=>at,shimTrackEventTransceiver:()=>ut});function it(e){if(typeof e==`object`&&e.RTCPeerConnection){if(`getLocalStreams`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||=[],this._localStreams}),!(`addStream`in e.RTCPeerConnection.prototype)){let t=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addStream=function(e){this._localStreams||=[],this._localStreams.includes(e)||this._localStreams.push(e),e.getAudioTracks().forEach(n=>t.call(this,n,e)),e.getVideoTracks().forEach(n=>t.call(this,n,e))},e.RTCPeerConnection.prototype.addTrack=function(e,...n){return n&&n.forEach(e=>{this._localStreams?this._localStreams.includes(e)||this._localStreams.push(e):this._localStreams=[e]}),t.apply(this,arguments)}}`removeStream`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||=[];let t=this._localStreams.indexOf(e);if(t===-1)return;this._localStreams.splice(t,1);let n=e.getTracks();this.getSenders().forEach(e=>{n.includes(e.track)&&this.removeTrack(e)})})}}function at(e){if(typeof e==`object`&&e.RTCPeerConnection&&(`getRemoteStreams`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!(`onaddstream`in e.RTCPeerConnection.prototype))){Object.defineProperty(e.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener(`addstream`,this._onaddstream),this.removeEventListener(`track`,this._onaddstreampoly)),this.addEventListener(`addstream`,this._onaddstream=e),this.addEventListener(`track`,this._onaddstreampoly=e=>{e.streams.forEach(e=>{if(this._remoteStreams||=[],this._remoteStreams.includes(e))return;this._remoteStreams.push(e);let t=new Event(`addstream`);t.stream=e,this.dispatchEvent(t)})})}});let t=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){let e=this;return this._onaddstreampoly||this.addEventListener(`track`,this._onaddstreampoly=function(t){t.streams.forEach(t=>{if(e._remoteStreams||=[],e._remoteStreams.indexOf(t)>=0)return;e._remoteStreams.push(t);let n=new Event(`addstream`);n.stream=t,e.dispatchEvent(n)})}),t.apply(e,arguments)}}}function ot(e){if(typeof e!=`object`||!e.RTCPeerConnection)return;let t=e.RTCPeerConnection.prototype,n=t.createOffer,r=t.createAnswer,i=t.setLocalDescription,a=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(e,t){let r=arguments.length>=2?arguments[2]:arguments[0],i=n.apply(this,[r]);return t?(i.then(e,t),Promise.resolve()):i},t.createAnswer=function(e,t){let n=arguments.length>=2?arguments[2]:arguments[0],i=r.apply(this,[n]);return t?(i.then(e,t),Promise.resolve()):i};let s=function(e,t,n){let r=i.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r};t.setLocalDescription=s,s=function(e,t,n){let r=a.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r},t.setRemoteDescription=s,s=function(e,t,n){let r=o.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r},t.addIceCandidate=s}function st(e){let t=e&&e.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=e=>n(ct(e))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(e,n,r){t.mediaDevices.getUserMedia(e).then(n,r)}.bind(t))}function ct(e){return e&&e.video!==void 0?Object.assign({},e,{video:ke(e.video)}):e}function lt(e){if(!e.RTCPeerConnection)return;let t=e.RTCPeerConnection;e.RTCPeerConnection=function(e,n){if(e&&e.iceServers){let t=[];for(let n=0;n<e.iceServers.length;n++){let r=e.iceServers[n];r.urls===void 0&&r.url?(z(`RTCIceServer.url`,`RTCIceServer.urls`),r=JSON.parse(JSON.stringify(r)),r.urls=r.url,delete r.url,t.push(r)):t.push(e.iceServers[n])}e.iceServers=t}return new t(e,n)},e.RTCPeerConnection.prototype=t.prototype,`generateCertificate`in t&&Object.defineProperty(e.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function ut(e){typeof e==`object`&&e.RTCTrackEvent&&`receiver`in e.RTCTrackEvent.prototype&&!(`transceiver`in e.RTCTrackEvent.prototype)&&Object.defineProperty(e.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function dt(e){let t=e.RTCPeerConnection.prototype.createOffer;e.RTCPeerConnection.prototype.createOffer=function(e){if(e){e.offerToReceiveAudio!==void 0&&(e.offerToReceiveAudio=!!e.offerToReceiveAudio);let t=this.getTransceivers().find(e=>e.receiver.track.kind===`audio`);e.offerToReceiveAudio===!1&&t?t.direction===`sendrecv`?t.setDirection?t.setDirection(`sendonly`):t.direction=`sendonly`:t.direction===`recvonly`&&(t.setDirection?t.setDirection(`inactive`):t.direction=`inactive`):e.offerToReceiveAudio===!0&&!t&&this.addTransceiver(`audio`,{direction:`recvonly`}),e.offerToReceiveVideo!==void 0&&(e.offerToReceiveVideo=!!e.offerToReceiveVideo);let n=this.getTransceivers().find(e=>e.receiver.track.kind===`video`);e.offerToReceiveVideo===!1&&n?n.direction===`sendrecv`?n.setDirection?n.setDirection(`sendonly`):n.direction=`sendonly`:n.direction===`recvonly`&&(n.setDirection?n.setDirection(`inactive`):n.direction=`inactive`):e.offerToReceiveVideo===!0&&!n&&this.addTransceiver(`video`,{direction:`recvonly`})}return t.apply(this,arguments)}}function ft(e){typeof e!=`object`||e.AudioContext||(e.AudioContext=e.webkitAudioContext)}var pt=o(((e,t)=>{var n={};n.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},n.localCName=n.generateIdentifier(),n.splitLines=function(e){return e.trim().split(`
`).map(e=>e.trim())},n.splitSections=function(e){return e.split(`
m=`).map((e,t)=>(t>0?`m=`+e:e).trim()+`\r
`)},n.getDescription=function(e){let t=n.splitSections(e);return t&&t[0]},n.getMediaSections=function(e){let t=n.splitSections(e);return t.shift(),t},n.matchPrefix=function(e,t){return n.splitLines(e).filter(e=>e.indexOf(t)===0)},n.parseCandidate=function(e){let t;t=e.indexOf(`a=candidate:`)===0?e.substring(12).split(` `):e.substring(10).split(` `);let n={foundation:t[0],component:{1:`rtp`,2:`rtcp`}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let e=8;e<t.length;e+=2)switch(t[e]){case`raddr`:n.relatedAddress=t[e+1];break;case`rport`:n.relatedPort=parseInt(t[e+1],10);break;case`tcptype`:n.tcpType=t[e+1];break;case`ufrag`:n.ufrag=t[e+1],n.usernameFragment=t[e+1];break;default:n[t[e]]===void 0&&(n[t[e]]=t[e+1])}return n},n.writeCandidate=function(e){let t=[];t.push(e.foundation);let n=e.component;n===`rtp`?t.push(1):n===`rtcp`?t.push(2):t.push(n),t.push(e.protocol.toUpperCase()),t.push(e.priority),t.push(e.address||e.ip),t.push(e.port);let r=e.type;return t.push(`typ`),t.push(r),r!==`host`&&e.relatedAddress&&e.relatedPort!==void 0&&(t.push(`raddr`),t.push(e.relatedAddress),t.push(`rport`),t.push(e.relatedPort)),e.tcpType&&e.protocol.toLowerCase()===`tcp`&&(t.push(`tcptype`),t.push(e.tcpType)),(e.usernameFragment||e.ufrag)&&(t.push(`ufrag`),t.push(e.usernameFragment||e.ufrag)),`candidate:`+t.join(` `)},n.parseIceOptions=function(e){return e.substring(14).split(` `)},n.parseRtpMap=function(e){let t=e.substring(9).split(` `),n={payloadType:parseInt(t.shift(),10)};return t=t[0].split(`/`),n.name=t[0],n.clockRate=parseInt(t[1],10),n.channels=t.length===3?parseInt(t[2],10):1,n.numChannels=n.channels,n},n.writeRtpMap=function(e){let t=e.payloadType;e.preferredPayloadType!==void 0&&(t=e.preferredPayloadType);let n=e.channels||e.numChannels||1;return`a=rtpmap:`+t+` `+e.name+`/`+e.clockRate+(n===1?``:`/`+n)+`\r
`},n.parseExtmap=function(e){let t=e.substring(9).split(` `);return{id:parseInt(t[0],10),direction:t[0].indexOf(`/`)>0?t[0].split(`/`)[1]:`sendrecv`,uri:t[1],attributes:t.slice(2).join(` `)}},n.writeExtmap=function(e){return`a=extmap:`+(e.id||e.preferredId)+(e.direction&&e.direction!==`sendrecv`?`/`+e.direction:``)+` `+e.uri+(e.attributes?` `+e.attributes:``)+`\r
`},n.parseFmtp=function(e){let t={},n=e.substring(e.indexOf(` `)+1).split(`;`);for(let e=0;e<n.length;e++){let[r,...i]=n[e].trim().split(`=`);t[r.trim()]=i.length?i.join(`=`):void 0}return t},n.writeFmtp=function(e){let t=``,n=e.payloadType;if(e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType),e.parameters&&Object.keys(e.parameters).length){let r=[];Object.keys(e.parameters).forEach(t=>{e.parameters[t]===void 0?r.push(t):r.push(t+`=`+e.parameters[t])}),t+=`a=fmtp:`+n+` `+r.join(`;`)+`\r
`}return t},n.parseRtcpFb=function(e){let t=e.substring(e.indexOf(` `)+1).split(` `);return{type:t.shift(),parameter:t.join(` `)}},n.writeRtcpFb=function(e){let t=``,n=e.payloadType;return e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType),e.rtcpFeedback&&e.rtcpFeedback.length&&e.rtcpFeedback.forEach(e=>{t+=`a=rtcp-fb:`+n+` `+e.type+(e.parameter&&e.parameter.length?` `+e.parameter:``)+`\r
`}),t},n.parseSsrcMedia=function(e){let t=e.indexOf(` `),n={ssrc:parseInt(e.substring(7,t),10)},r=e.indexOf(`:`,t);return r>-1?(n.attribute=e.substring(t+1,r),n.value=e.substring(r+1)):n.attribute=e.substring(t+1),n},n.parseSsrcGroup=function(e){let t=e.substring(13).split(` `);return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}},n.getMid=function(e){let t=n.matchPrefix(e,`a=mid:`)[0];if(t)return t.substring(6)},n.parseFingerprint=function(e){let t=e.substring(14).split(` `);return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}},n.getDtlsParameters=function(e,t){return{role:`auto`,fingerprints:n.matchPrefix(e+t,`a=fingerprint:`).map(n.parseFingerprint)}},n.writeDtlsParameters=function(e,t){let n=`a=setup:`+t+`\r
`;return e.fingerprints.forEach(e=>{n+=`a=fingerprint:`+e.algorithm+` `+e.value+`\r
`}),n},n.parseCryptoLine=function(e){let t=e.substring(9).split(` `);return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}},n.writeCryptoLine=function(e){return`a=crypto:`+e.tag+` `+e.cryptoSuite+` `+(typeof e.keyParams==`object`?n.writeCryptoKeyParams(e.keyParams):e.keyParams)+(e.sessionParams?` `+e.sessionParams.join(` `):``)+`\r
`},n.parseCryptoKeyParams=function(e){if(e.indexOf(`inline:`)!==0)return null;let t=e.substring(7).split(`|`);return{keyMethod:`inline`,keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(`:`)[0]:void 0,mkiLength:t[2]?t[2].split(`:`)[1]:void 0}},n.writeCryptoKeyParams=function(e){return e.keyMethod+`:`+e.keySalt+(e.lifeTime?`|`+e.lifeTime:``)+(e.mkiValue&&e.mkiLength?`|`+e.mkiValue+`:`+e.mkiLength:``)},n.getCryptoParameters=function(e,t){return n.matchPrefix(e+t,`a=crypto:`).map(n.parseCryptoLine)},n.getIceParameters=function(e,t){let r=n.matchPrefix(e+t,`a=ice-ufrag:`)[0],i=n.matchPrefix(e+t,`a=ice-pwd:`)[0];return r&&i?{usernameFragment:r.substring(12),password:i.substring(10)}:null},n.writeIceParameters=function(e){let t=`a=ice-ufrag:`+e.usernameFragment+`\r
a=ice-pwd:`+e.password+`\r
`;return e.iceLite&&(t+=`a=ice-lite\r
`),t},n.parseRtpParameters=function(e){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=n.splitLines(e)[0].split(` `);t.profile=r[2];for(let i=3;i<r.length;i++){let a=r[i],o=n.matchPrefix(e,`a=rtpmap:`+a+` `)[0];if(o){let r=n.parseRtpMap(o),i=n.matchPrefix(e,`a=fmtp:`+a+` `);switch(r.parameters=i.length?n.parseFmtp(i[0]):{},r.rtcpFeedback=n.matchPrefix(e,`a=rtcp-fb:`+a+` `).map(n.parseRtcpFb),t.codecs.push(r),r.name.toUpperCase()){case`RED`:case`ULPFEC`:t.fecMechanisms.push(r.name.toUpperCase())}}}n.matchPrefix(e,`a=extmap:`).forEach(e=>{t.headerExtensions.push(n.parseExtmap(e))});let i=n.matchPrefix(e,`a=rtcp-fb:* `).map(n.parseRtcpFb);return t.codecs.forEach(e=>{i.forEach(t=>{e.rtcpFeedback.find(e=>e.type===t.type&&e.parameter===t.parameter)||e.rtcpFeedback.push(t)})}),t},n.writeRtpDescription=function(e,t){let r=``;r+=`m=`+e+` `,r+=t.codecs.length>0?`9`:`0`,r+=` `+(t.profile||`UDP/TLS/RTP/SAVPF`)+` `,r+=t.codecs.map(e=>e.preferredPayloadType===void 0?e.payloadType:e.preferredPayloadType).join(` `)+`\r
`,r+=`c=IN IP4 0.0.0.0\r
`,r+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(e=>{r+=n.writeRtpMap(e),r+=n.writeFmtp(e),r+=n.writeRtcpFb(e)});let i=0;return t.codecs.forEach(e=>{e.maxptime>i&&(i=e.maxptime)}),i>0&&(r+=`a=maxptime:`+i+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(e=>{r+=n.writeExtmap(e)}),r},n.parseRtpEncodingParameters=function(e){let t=[],r=n.parseRtpParameters(e),i=r.fecMechanisms.indexOf(`RED`)!==-1,a=r.fecMechanisms.indexOf(`ULPFEC`)!==-1,o=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`cname`),s=o.length>0&&o[0].ssrc,c,l=n.matchPrefix(e,`a=ssrc-group:FID`).map(e=>e.substring(17).split(` `).map(e=>parseInt(e,10)));l.length>0&&l[0].length>1&&l[0][0]===s&&(c=l[0][1]),r.codecs.forEach(e=>{if(e.name.toUpperCase()===`RTX`&&e.parameters.apt){let n={ssrc:s,codecPayloadType:parseInt(e.parameters.apt,10)};s&&c&&(n.rtx={ssrc:c}),t.push(n),i&&(n=JSON.parse(JSON.stringify(n)),n.fec={ssrc:s,mechanism:a?`red+ulpfec`:`red`},t.push(n))}}),t.length===0&&s&&t.push({ssrc:s});let u=n.matchPrefix(e,`b=`);return u.length&&(u=u[0].indexOf(`b=TIAS:`)===0?parseInt(u[0].substring(7),10):u[0].indexOf(`b=AS:`)===0?parseInt(u[0].substring(5),10)*1e3*.95-16e3:void 0,t.forEach(e=>{e.maxBitrate=u})),t},n.parseRtcpParameters=function(e){let t={},r=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`cname`)[0];r&&(t.cname=r.value,t.ssrc=r.ssrc);let i=n.matchPrefix(e,`a=rtcp-rsize`);return t.reducedSize=i.length>0,t.compound=i.length===0,t.mux=n.matchPrefix(e,`a=rtcp-mux`).length>0,t},n.writeRtcpParameters=function(e){let t=``;return e.reducedSize&&(t+=`a=rtcp-rsize\r
`),e.mux&&(t+=`a=rtcp-mux\r
`),e.ssrc!==void 0&&e.cname&&(t+=`a=ssrc:`+e.ssrc+` cname:`+e.cname+`\r
`),t},n.parseMsid=function(e){let t,r=n.matchPrefix(e,`a=msid:`);if(r.length===1)return t=r[0].substring(7).split(` `),{stream:t[0],track:t[1]};let i=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`msid`);if(i.length>0)return t=i[0].value.split(` `),{stream:t[0],track:t[1]}},n.parseSctpDescription=function(e){let t=n.parseMLine(e),r=n.matchPrefix(e,`a=max-message-size:`),i;r.length>0&&(i=parseInt(r[0].substring(19),10)),isNaN(i)&&(i=65536);let a=n.matchPrefix(e,`a=sctp-port:`);if(a.length>0)return{port:parseInt(a[0].substring(12),10),protocol:t.fmt,maxMessageSize:i};let o=n.matchPrefix(e,`a=sctpmap:`);if(o.length>0){let e=o[0].substring(10).split(` `);return{port:parseInt(e[0],10),protocol:e[1],maxMessageSize:i}}},n.writeSctpDescription=function(e,t){let n=[];return n=e.protocol===`DTLS/SCTP`?[`m=`+e.kind+` 9 `+e.protocol+` `+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,`a=sctpmap:`+t.port+` `+t.protocol+` 65535\r
`]:[`m=`+e.kind+` 9 `+e.protocol+` `+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,`a=sctp-port:`+t.port+`\r
`],t.maxMessageSize!==void 0&&n.push(`a=max-message-size:`+t.maxMessageSize+`\r
`),n.join(``)},n.generateSessionId=function(){return Math.random().toString().substr(2,22)},n.writeSessionBoilerplate=function(e,t,r){let i,a=t===void 0?2:t;return i=e||n.generateSessionId(),`v=0\r
o=`+(r||`thisisadapterortc`)+` `+i+` `+a+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},n.getDirection=function(e,t){let r=n.splitLines(e);for(let e=0;e<r.length;e++)switch(r[e]){case`a=sendrecv`:case`a=sendonly`:case`a=recvonly`:case`a=inactive`:return r[e].substring(2)}return t?n.getDirection(t):`sendrecv`},n.getKind=function(e){return n.splitLines(e)[0].split(` `)[0].substring(2)},n.isRejected=function(e){return e.split(` `,2)[1]===`0`},n.parseMLine=function(e){let t=n.splitLines(e)[0].substring(2).split(` `);return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(` `)}},n.parseOLine=function(e){let t=n.matchPrefix(e,`o=`)[0].substring(2).split(` `);return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}},n.isValidSDP=function(e){if(typeof e!=`string`||e.length===0)return!1;let t=n.splitLines(e);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!==`=`)return!1;return!0},typeof t==`object`&&(t.exports=n)})),mt=s({removeExtmapAllowMixed:()=>xt,shimAddIceCandidateNullOrEmpty:()=>St,shimConnectionState:()=>bt,shimMaxMessageSize:()=>vt,shimParameterlessSetLocalDescription:()=>Ct,shimRTCIceCandidate:()=>gt,shimRTCIceCandidateRelayProtocol:()=>_t,shimSendThrowTypeError:()=>yt}),ht=l(pt());function gt(e){if(!e.RTCIceCandidate||e.RTCIceCandidate&&`foundation`in e.RTCIceCandidate.prototype)return;let t=e.RTCIceCandidate;e.RTCIceCandidate=function(e){if(typeof e==`object`&&e.candidate&&e.candidate.indexOf(`a=`)===0&&(e=JSON.parse(JSON.stringify(e)),e.candidate=e.candidate.substring(2)),e.candidate&&e.candidate.length){let n=new t(e),r=ht.default.parseCandidate(e.candidate);for(let e in r)e in n||Object.defineProperty(n,e,{value:r[e]});return n.toJSON=function(){return{candidate:n.candidate,sdpMid:n.sdpMid,sdpMLineIndex:n.sdpMLineIndex,usernameFragment:n.usernameFragment}},n}return new t(e)},e.RTCIceCandidate.prototype=t.prototype,Te(e,`icecandidate`,t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new e.RTCIceCandidate(t.candidate),writable:`false`}),t))}function _t(e){!e.RTCIceCandidate||e.RTCIceCandidate&&`relayProtocol`in e.RTCIceCandidate.prototype||Te(e,`icecandidate`,e=>{if(e.candidate){let t=ht.default.parseCandidate(e.candidate.candidate);t.type===`relay`&&(e.candidate.relayProtocol={0:`tls`,1:`tcp`,2:`udp`}[t.priority>>24])}return e})}function vt(e,t){if(!e.RTCPeerConnection||t.browser===`chrome`&&t.version>102||t.browser===`firefox`&&t.version>=113)return;`sctp`in e.RTCPeerConnection.prototype||Object.defineProperty(e.RTCPeerConnection.prototype,"sctp",{get(){return this._sctp===void 0?null:this._sctp}});let n=function(e){if(!e||!e.sdp)return!1;let t=ht.default.splitSections(e.sdp);return t.shift(),t.some(e=>{let t=ht.default.parseMLine(e);return t&&t.kind===`application`&&t.protocol.indexOf(`SCTP`)!==-1})},r=function(e){let t=e.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(t===null||t.length<2)return-1;let n=parseInt(t[1],10);return n===n?n:-1},i=function(e){let n=65536;return t.browser===`firefox`&&(n=t.version<57?e===-1?16384:0x7ffffff5:t.version<60?t.version===57?65535:65536:0x7ffffff5),n},a=function(e,n){let r=65536;t.browser===`firefox`&&t.version===57&&(r=65535);let i=ht.default.matchPrefix(e.sdp,`a=max-message-size:`);return i.length>0?r=parseInt(i[0].substring(19),10):t.browser===`firefox`&&n!==-1&&(r=0x7ffffff5),r},o=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser===`chrome`&&t.version>=76){let{sdpSemantics:e}=this.getConfiguration();e===`plan-b`&&Object.defineProperty(this,"sctp",{get(){return this._sctp===void 0?null:this._sctp},enumerable:!0,configurable:!0})}if(n(arguments[0])){let e=r(arguments[0]),t=i(e),n=a(arguments[0],e),o;o=t===0&&n===0?1/0:t===0||n===0?Math.max(t,n):Math.min(t,n);let s={};Object.defineProperty(s,"maxMessageSize",{get(){return o}}),this._sctp=s}return o.apply(this,arguments)}}function yt(e,t){if(!(e.RTCPeerConnection&&`createDataChannel`in e.RTCPeerConnection.prototype)||t.browser===`chrome`&&t.version>=149||t.browser===`firefox`&&t.version>60)return;function n(e,t){let n=e.send;e.send=function(){let r=arguments[0],i=r.length||r.size||r.byteLength;if(e.readyState===`open`&&t.sctp&&i>t.sctp.maxMessageSize)throw TypeError(`Message too large (can send a maximum of `+t.sctp.maxMessageSize+` bytes)`);return n.apply(e,arguments)}}let r=e.RTCPeerConnection.prototype.createDataChannel;e.RTCPeerConnection.prototype.createDataChannel=function(){let e=r.apply(this,arguments);return n(e,this),e},Te(e,`datachannel`,e=>(n(e.channel,e.target),e))}function bt(e){if(!e.RTCPeerConnection||`connectionState`in e.RTCPeerConnection.prototype)return;let t=e.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:`connected`,checking:`connecting`}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener(`connectionstatechange`,this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener(`connectionstatechange`,this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),[`setLocalDescription`,`setRemoteDescription`].forEach(e=>{let n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=e=>{let t=e.target;if(t._lastConnectionState!==t.connectionState){t._lastConnectionState=t.connectionState;let n=new Event(`connectionstatechange`,e);t.dispatchEvent(n)}return e},this.addEventListener(`iceconnectionstatechange`,this._connectionstatechangepoly)),n.apply(this,arguments)}})}function xt(e,t){if(!e.RTCPeerConnection||t.browser===`chrome`&&t.version>=71||t.browser===`safari`&&t._safariVersion>=13.1)return;let n=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(t){if(t&&t.sdp&&t.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let n=t.sdp.split(`
`).filter(e=>e.trim()!==`a=extmap-allow-mixed`).join(`
`);e.RTCSessionDescription&&t instanceof e.RTCSessionDescription?arguments[0]=new e.RTCSessionDescription({type:t.type,sdp:n}):t.sdp=n}return n.apply(this,arguments)}}function St(e,t){if(!(e.RTCPeerConnection&&e.RTCPeerConnection.prototype))return;let n=e.RTCPeerConnection.prototype.addIceCandidate;n&&n.length!==0&&(e.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser===`chrome`&&t.version<78||t.browser===`firefox`&&t.version<68||t.browser===`safari`)&&arguments[0]&&arguments[0].candidate===``?Promise.resolve():n.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Ct(e,t){if(!(e.RTCPeerConnection&&e.RTCPeerConnection.prototype))return;let n=e.RTCPeerConnection.prototype.setLocalDescription;n&&n.length!==0&&(e.RTCPeerConnection.prototype.setLocalDescription=function(){let e=arguments[0]||{};if(typeof e!=`object`||e.type&&e.sdp)return n.apply(this,arguments);if(e={type:e.type,sdp:e.sdp},!e.type)switch(this.signalingState){case`stable`:case`have-local-offer`:case`have-remote-pranswer`:e.type=`offer`;break;default:e.type=`answer`}return e.sdp||e.type!==`offer`&&e.type!==`answer`?n.apply(this,[e]):(e.type===`offer`?this.createOffer:this.createAnswer).apply(this).then(e=>n.apply(this,[e]))})}function wt({window:e}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let n=R,r=De(e),i={browserDetails:r,commonShim:mt,extractVersion:we,disableLog:L,disableWarnings:Ee,sdp:ht};switch(r.browser){case`chrome`:if(!Pe||!Ve||!t.shimChrome)return n(`Chrome shim is not included in this adapter release.`),i;if(r.version===null)return n(`Chrome shim can not determine version, not shimming.`),i;n(`adapter.js shimming chrome.`),i.browserShim=Pe,St(e,r),Ct(e,r),Ne(e,r),Fe(e,r),Ve(e,r),Ie(e,r),Be(e,r),Le(e,r),Re(e,r),He(e,r),gt(e,r),_t(e,r),bt(e,r),vt(e,r),yt(e,r),xt(e,r);break;case`firefox`:if(!Ge||!qe||!t.shimFirefox)return n(`Firefox shim is not included in this adapter release.`),i;n(`adapter.js shimming firefox.`),i.browserShim=Ge,St(e,r),Ct(e,r),Ue(e,r),qe(e,r),Je(e,r),Ke(e,r),Ze(e,r),Ye(e,r),Xe(e,r),Qe(e,r),$e(e,r),et(e,r),tt(e,r),nt(e,r),gt(e,r),bt(e,r),vt(e,r),yt(e,r);break;case`safari`:if(!rt||!t.shimSafari)return n(`Safari shim is not included in this adapter release.`),i;n(`adapter.js shimming safari.`),i.browserShim=rt,St(e,r),Ct(e,r),lt(e,r),dt(e,r),ot(e,r),it(e,r),at(e,r),ut(e,r),st(e,r),ft(e,r),gt(e,r),_t(e,r),vt(e,r),yt(e,r),xt(e,r);break;default:n(`Unsupported browser!`)}return i}var Tt=wt({window:typeof window>`u`?void 0:window});function Et(e,t,n,r){Object.defineProperty(e,t,{get:n,set:r,enumerable:!0,configurable:!0})}var Dt=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,r=Math.ceil(n/this.chunkedMTU),i=0,a=0;for(;a<n;){let o=Math.min(n,a+this.chunkedMTU),s=e.slice(a,o),c={__peerData:this._dataCount,n:i,data:s,total:r};t.push(c),a=o,i++}return this._dataCount++,t}}};function Ot(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.byteLength;return n}var kt=Tt.default||Tt,At=new class{isWebRTCSupported(){return typeof RTCPeerConnection<`u`}isBrowserSupported(){let e=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(e)?e===`chrome`?t>=this.minChromeVersion:e===`firefox`?t>=this.minFirefoxVersion:e===`safari`&&!this.isIOS&&t>=this.minSafariVersion:!1}getBrowser(){return kt.browserDetails.browser}getVersion(){return kt.browserDetails.version||0}isUnifiedPlanSupported(){let e=this.getBrowser(),t=kt.browserDetails.version||0;if(e===`chrome`&&t<this.minChromeVersion)return!1;if(e===`firefox`&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!(`currentDirection`in RTCRtpTransceiver.prototype))return!1;let n,r=!1;try{n=new RTCPeerConnection,n.addTransceiver(`audio`),r=!0}catch{}finally{n&&n.close()}return r}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<`u`&&[`iPad`,`iPhone`,`iPod`].includes(navigator.platform),this.supportedBrowsers=[`firefox`,`chrome`,`safari`],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},jt=e=>!e||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(e),Mt=()=>Math.random().toString(36).slice(2),Nt={iceServers:[{urls:`stun:stun.l.google.com:19302`},{urls:[`turn:eu-0.turn.peerjs.com:3478`,`turn:us-0.turn.peerjs.com:3478`],username:`peerjs`,credential:`peerjsp`}],sdpSemantics:`unified-plan`},Pt=new class extends Dt{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(e){e.target&&t(e.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol===`https:`}constructor(...e){super(...e),this.CLOUD_HOST=`0.peerjs.com`,this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Nt,this.browser=At.getBrowser(),this.browserVersion=At.getVersion(),this.pack=be,this.unpack=ye,this.supports=function(){let e={browser:At.isBrowserSupported(),webRTC:At.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let t;try{t=new RTCPeerConnection(Nt),e.audioVideo=!0;let n;try{n=t.createDataChannel(`_PEERJSTEST`,{ordered:!0}),e.data=!0,e.reliable=!!n.ordered;try{n.binaryType=`blob`,e.binaryBlob=!At.isIOS}catch{}}catch{}finally{n&&n.close()}}catch{}finally{t&&t.close()}return e}(),this.validateId=jt,this.randomToken=Mt}},Ft=`PeerJS: `,B=new class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[Ft,...t];for(let e in n)n[e]instanceof Error&&(n[e]=`(`+n[e].name+`) `+n[e].message);e>=3?console.log(...n):e>=2?console.warn(`WARNING`,...n):e>=1&&console.error(`ERROR`,...n)}constructor(){this._logLevel=0}},It={},Lt=Object.prototype.hasOwnProperty,Rt=`~`;function zt(){}Object.create&&(zt.prototype=Object.create(null),new zt().__proto__||(Rt=!1));function Bt(e,t,n){this.fn=e,this.context=t,this.once=n||!1}function Vt(e,t,n,r,i){if(typeof n!=`function`)throw TypeError(`The listener must be a function`);var a=new Bt(n,r||e,i),o=Rt?Rt+t:t;return e._events[o]?e._events[o].fn?e._events[o]=[e._events[o],a]:e._events[o].push(a):(e._events[o]=a,e._eventsCount++),e}function Ht(e,t){--e._eventsCount===0?e._events=new zt:delete e._events[t]}function Ut(){this._events=new zt,this._eventsCount=0}Ut.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)Lt.call(t,n)&&e.push(Rt?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e},Ut.prototype.listeners=function(e){var t=Rt?Rt+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,i=n.length,a=Array(i);r<i;r++)a[r]=n[r].fn;return a},Ut.prototype.listenerCount=function(e){var t=Rt?Rt+e:e,n=this._events[t];return n?n.fn?1:n.length:0},Ut.prototype.emit=function(e,t,n,r,i,a){var o=Rt?Rt+e:e;if(!this._events[o])return!1;var s=this._events[o],c=arguments.length,l,u;if(s.fn){switch(s.once&&this.removeListener(e,s.fn,void 0,!0),c){case 1:return s.fn.call(s.context),!0;case 2:return s.fn.call(s.context,t),!0;case 3:return s.fn.call(s.context,t,n),!0;case 4:return s.fn.call(s.context,t,n,r),!0;case 5:return s.fn.call(s.context,t,n,r,i),!0;case 6:return s.fn.call(s.context,t,n,r,i,a),!0}for(u=1,l=Array(c-1);u<c;u++)l[u-1]=arguments[u];s.fn.apply(s.context,l)}else{var d=s.length,f;for(u=0;u<d;u++)switch(s[u].once&&this.removeListener(e,s[u].fn,void 0,!0),c){case 1:s[u].fn.call(s[u].context);break;case 2:s[u].fn.call(s[u].context,t);break;case 3:s[u].fn.call(s[u].context,t,n);break;case 4:s[u].fn.call(s[u].context,t,n,r);break;default:if(!l)for(f=1,l=Array(c-1);f<c;f++)l[f-1]=arguments[f];s[u].fn.apply(s[u].context,l)}}return!0},Ut.prototype.on=function(e,t,n){return Vt(this,e,t,n,!1)},Ut.prototype.once=function(e,t,n){return Vt(this,e,t,n,!0)},Ut.prototype.removeListener=function(e,t,n,r){var i=Rt?Rt+e:e;if(!this._events[i])return this;if(!t)return Ht(this,i),this;var a=this._events[i];if(a.fn)a.fn!==t||r&&!a.once||n&&a.context!==n||Ht(this,i);else{for(var o=0,s=[],c=a.length;o<c;o++)(a[o].fn!==t||r&&!a[o].once||n&&a[o].context!==n)&&s.push(a[o]);s.length?this._events[i]=s.length===1?s[0]:s:Ht(this,i)}return this},Ut.prototype.removeAllListeners=function(e){var t;return e?(t=Rt?Rt+e:e,this._events[t]&&Ht(this,t)):(this._events=new zt,this._eventsCount=0),this},Ut.prototype.off=Ut.prototype.removeListener,Ut.prototype.addListener=Ut.prototype.on,Ut.prefixed=Rt,Ut.EventEmitter=Ut,It=Ut;var Wt={};Et(Wt,`ConnectionType`,()=>Gt),Et(Wt,`PeerErrorType`,()=>Kt),Et(Wt,`BaseConnectionErrorType`,()=>qt),Et(Wt,`DataConnectionErrorType`,()=>Jt),Et(Wt,`SerializationType`,()=>Yt),Et(Wt,`SocketEventType`,()=>Xt),Et(Wt,`ServerMessageType`,()=>Zt);var Gt=function(e){return e.Data=`data`,e.Media=`media`,e}({}),Kt=function(e){return e.BrowserIncompatible=`browser-incompatible`,e.Disconnected=`disconnected`,e.InvalidID=`invalid-id`,e.InvalidKey=`invalid-key`,e.Network=`network`,e.PeerUnavailable=`peer-unavailable`,e.SslUnavailable=`ssl-unavailable`,e.ServerError=`server-error`,e.SocketError=`socket-error`,e.SocketClosed=`socket-closed`,e.UnavailableID=`unavailable-id`,e.WebRTC=`webrtc`,e}({}),qt=function(e){return e.NegotiationFailed=`negotiation-failed`,e.ConnectionClosed=`connection-closed`,e}({}),Jt=function(e){return e.NotOpenYet=`not-open-yet`,e.MessageToBig=`message-too-big`,e}({}),Yt=function(e){return e.Binary=`binary`,e.BinaryUTF8=`binary-utf8`,e.JSON=`json`,e.None=`raw`,e}({}),Xt=function(e){return e.Message=`message`,e.Disconnected=`disconnected`,e.Error=`error`,e.Close=`close`,e}({}),Zt=function(e){return e.Heartbeat=`HEARTBEAT`,e.Candidate=`CANDIDATE`,e.Offer=`OFFER`,e.Answer=`ANSWER`,e.Open=`OPEN`,e.Error=`ERROR`,e.IdTaken=`ID-TAKEN`,e.InvalidKey=`INVALID-KEY`,e.Leave=`LEAVE`,e.Expire=`EXPIRE`,e}({}),Qt=`1.5.5`,$t=class extends It.EventEmitter{constructor(e,t,n,r,i,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?`wss://`:`ws://`;this._baseUrl=o+t+`:`+n+r+`peerjs?key=`+i}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;!this._socket&&this._disconnected&&(this._socket=new WebSocket(n+`&version=1.5.5`),this._disconnected=!1,this._socket.onmessage=e=>{let t;try{t=JSON.parse(e.data),B.log(`Server message received:`,t)}catch{B.log(`Invalid server message`,e.data);return}this.emit(Xt.Message,t)},this._socket.onclose=e=>{this._disconnected||(B.log(`Socket closed.`,e),this._cleanup(),this._disconnected=!0,this.emit(Xt.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),B.log(`Socket open`),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){B.log(`Cannot send heartbeat, because socket closed`);return}let e=JSON.stringify({type:Zt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Xt.Error,`Invalid message`);return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||=(this._cleanup(),!0)}_cleanup(){this._socket&&=(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),void 0),clearTimeout(this._wsPingTimer)}},en=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Gt.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,r={ordered:!!e.reliable},i=t.createDataChannel(n.label,r);n._initializeDataChannel(i),this._makeOffer()}else this.handleSDP(`OFFER`,e.sdp)}_startPeerConnection(){B.log(`Creating RTCPeerConnection.`);let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,r=this.connection.type,i=this.connection.provider;B.log(`Listening for ICE candidates.`),e.onicecandidate=e=>{e.candidate&&e.candidate.candidate&&(B.log(`Received ICE candidates for ${t}:`,e.candidate),i.socket.send({type:Zt.Candidate,payload:{candidate:e.candidate,type:r,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case`failed`:B.log(`iceConnectionState is failed, closing connections to `+t),this.connection.emitError(qt.NegotiationFailed,`Negotiation of connection to `+t+` failed.`),this.connection.close();break;case`closed`:B.log(`iceConnectionState is closed, closing connections to `+t),this.connection.emitError(qt.ConnectionClosed,`Connection to `+t+` closed.`),this.connection.close();break;case`disconnected`:B.log(`iceConnectionState changed to disconnected on the connection with `+t);break;case`completed`:e.onicecandidate=()=>{}}this.connection.emit(`iceStateChanged`,e.iceConnectionState)},B.log(`Listening for data channel`),e.ondatachannel=e=>{B.log(`Received data channel`);let r=e.channel;i.getConnection(t,n)._initializeDataChannel(r)},B.log(`Listening for remote stream`),e.ontrack=e=>{B.log(`Received remote stream`);let r=e.streams[0],a=i.getConnection(t,n);if(a.type===Gt.Media){let e=a;this._addStreamToMediaConnection(r,e)}}}cleanup(){B.log(`Cleaning up PeerConnection to `+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!==`closed`,n=!1,r=this.connection.dataChannel;r&&(n=!!r.readyState&&r.readyState!==`closed`),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);B.log(`Created offer.`),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==`function`&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),B.log(`Set localDescription:`,n,`for:${this.connection.peer}`);let r={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Gt.Data){let e=this.connection;r={...r,label:e.label,reliable:e.reliable,serialization:e.serialization}}t.socket.send({type:Zt.Offer,payload:r,dst:this.connection.peer})}catch(e){e!=`OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer`&&(t.emitError(Kt.WebRTC,e),B.log(`Failed to setLocalDescription, `,e))}}catch(e){t.emitError(Kt.WebRTC,e),B.log(`Failed to createOffer, `,e)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();B.log(`Created answer.`),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==`function`&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),B.log(`Set localDescription:`,n,`for:${this.connection.peer}`),t.socket.send({type:Zt.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(e){t.emitError(Kt.WebRTC,e),B.log(`Failed to setLocalDescription, `,e)}}catch(e){t.emitError(Kt.WebRTC,e),B.log(`Failed to create answer, `,e)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,r=this.connection.provider;B.log(`Setting remote description`,t);let i=this;try{await n.setRemoteDescription(t),B.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e===`OFFER`&&await i._makeAnswer()}catch(e){r.emitError(Kt.WebRTC,e),B.log(`Failed to setRemoteDescription, `,e)}}async handleCandidate(e){B.log(`handleCandidate:`,e);try{await this.connection.peerConnection.addIceCandidate(e),B.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Kt.WebRTC,e),B.log(`Failed to handleCandidate, `,e)}}_addTracksToConnection(e,t){if(B.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return B.error(`Your browser does't support RTCPeerConnection#addTrack. Ignored.`);e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){B.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},tn=class extends It.EventEmitter{emitError(e,t){B.error(`Error:`,t),this.emit(`error`,new nn(`${e}`,t))}},nn=class extends Error{constructor(e,t){typeof t==`string`?super(t):(super(),Object.assign(this,t)),this.type=e}},rn=class extends tn{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},an=class e extends rn{static#e=this.ID_PREFIX=`mc_`;get type(){return Gt.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,n,r){super(t,n,r),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||e.ID_PREFIX+Pt.randomToken(),this._negotiator=new en(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{B.log(`DC#${this.connectionId} dc connection success`),this.emit(`willCloseOnRemote`)},this.dataChannel.onclose=()=>{B.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){B.log(`Receiving stream`,e),this._remoteStream=e,super.emit(`stream`,e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case Zt.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case Zt.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:B.warn(`Unrecognized message type:${t} from peer:${this.peer}`)}}answer(e,t={}){if(this._localStream){B.warn(`Local stream already exists on this MediaConnection. Are you answering a call twice?`);return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let e of n)this.handleMessage(e);this._open=!0}close(){this._negotiator&&=(this._negotiator.cleanup(),null),this._localStream=null,this._remoteStream=null,this.provider&&=(this.provider._removeConnection(this),null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit(`close`))}},on=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?`https`:`http`,{host:n,port:r,path:i,key:a}=this._options,o=new URL(`${t}://${n}:${r}${i}${a}/${e}`);return o.searchParams.set(`ts`,`${Date.now()}${Math.random()}`),o.searchParams.set(`version`,Qt),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest(`id`);if(e.status!==200)throw Error(`Error. Status:${e.status}`);return e.text()}catch(e){B.error(`Error retrieving ID`,e);let t=``;throw this._options.path===`/`&&this._options.host!==Pt.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),Error(`Could not get an ID from the server.`+t)}}async listAllPeers(){try{let e=await this._buildRequest(`peers`);if(e.status!==200){if(e.status===401){let e=``;throw e=this._options.host===Pt.CLOUD_HOST?`It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.`:"You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",Error(`It doesn't look like you have permission to list peers IDs. `+e)}throw Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw B.error(`Error retrieving list peers`,e),Error(`Could not get list peers from the server.`+e)}}},sn=class e extends rn{static#e=this.ID_PREFIX=`dc_`;static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Gt.Data}constructor(t,n,r){super(t,n,r),this.connectionId=this.options.connectionId||e.ID_PREFIX+Mt(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new en(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{B.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit(`open`)},this.dataChannel.onmessage=e=>{B.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{B.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){e?.flush?this.send({__peerData:{type:`close`}}):(this._negotiator&&=(this._negotiator.cleanup(),null),this.provider&&=(this.provider._removeConnection(this),null),this.dataChannel&&=(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,null),this.open&&(this._open=!1,super.emit(`close`)))}send(e,t=!1){if(!this.open)this.emitError(Jt.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");else return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Zt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Zt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:B.warn(`Unrecognized message type:`,e.type,`from peer:`,this.peer)}}},cn=class extends sn{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType=`arraybuffer`,this.dataChannel.addEventListener(`message`,e=>this._handleDataMessage(e))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>sn.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(e){return B.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){e?.flush?this.send({__peerData:{type:`close`}}):(this._buffer=[],this._bufferSize=0,super.close())}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},ln=class extends cn{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new Dt,this.serialization=Yt.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=ye(e),n=t.__peerData;if(n){if(n.type===`close`){this.close();return}this._handleChunk(t)}else this.emit(`data`,t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let e=Ot(n.data);this._handleDataMessage({data:e})}}_send(e,t){let n=be(e);if(n instanceof Promise)return this._send_blob(n);!t&&n.byteLength>this.chunker.chunkedMTU?this._sendChunks(n):this._bufferedSend(n)}async _send_blob(e){let t=await e;t.byteLength>this.chunker.chunkedMTU?this._sendChunks(t):this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);B.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let e of t)this.send(e,!0)}},un=class extends cn{_handleDataMessage({data:e}){super.emit(`data`,e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Yt.None}},dn=class extends cn{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;n&&n.type===`close`?this.close():this.emit(`data`,t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));n.byteLength>=Pt.chunkedMTU?this.emitError(Jt.MessageToBig,`Message too big for JSON channel`):this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Yt.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}},fn=class e extends tn{static#e=this.DEFAULT_KEY=`peerjs`;get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,n){super(),this._serializers={raw:un,json:dn,binary:ln,"binary-utf8":ln,default:ln},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let r;t&&t.constructor==Object?n=t:t&&(r=t.toString()),n={debug:0,host:Pt.CLOUD_HOST,port:Pt.CLOUD_PORT,path:`/`,key:e.DEFAULT_KEY,token:Pt.randomToken(),config:Pt.defaultConfig,referrerPolicy:`strict-origin-when-cross-origin`,serializers:{},...n},this._options=n,this._serializers={...this._serializers,...this.options.serializers},this._options.host===`/`&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!==`/`&&(this._options.path=`/`+this._options.path),this._options.path[this._options.path.length-1]!==`/`&&(this._options.path+=`/`)),this._options.secure===void 0&&this._options.host!==Pt.CLOUD_HOST?this._options.secure=Pt.isSecure():this._options.host==Pt.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&B.setLogFunction(this._options.logFunction),B.logLevel=this._options.debug||0,this._api=new on(n),this._socket=this._createServerConnection(),!Pt.supports.audioVideo&&!Pt.supports.data?this._delayedAbort(Kt.BrowserIncompatible,`The current browser does not support WebRTC`):r&&!Pt.validateId(r)?this._delayedAbort(Kt.InvalidID,`ID "${r}" is invalid`):r?this._initialize(r):this._api.retrieveId().then(e=>this._initialize(e)).catch(e=>this._abort(Kt.ServerError,e))}_createServerConnection(){let e=new $t(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Xt.Message,e=>{this._handleMessage(e)}),e.on(Xt.Error,e=>{this._abort(Kt.SocketError,e)}),e.on(Xt.Disconnected,()=>{this.disconnected||(this.emitError(Kt.Network,`Lost connection to server.`),this.disconnect())}),e.on(Xt.Close,()=>{this.disconnected||this._abort(Kt.SocketClosed,`Underlying socket is already closed.`)}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,r=e.src;switch(t){case Zt.Open:this._lastServerId=this.id,this._open=!0,this.emit(`open`,this.id);break;case Zt.Error:this._abort(Kt.ServerError,n.msg);break;case Zt.IdTaken:this._abort(Kt.UnavailableID,`ID "${this.id}" is taken`);break;case Zt.InvalidKey:this._abort(Kt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Zt.Leave:B.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case Zt.Expire:this.emitError(Kt.PeerUnavailable,`Could not connect to peer ${r}`);break;case Zt.Offer:{let e=n.connectionId,t=this.getConnection(r,e);if(t&&(t.close(),B.warn(`Offer received for existing Connection ID:${e}`)),n.type===Gt.Media){let i=new an(r,this,{connectionId:e,_payload:n,metadata:n.metadata});t=i,this._addConnection(r,t),this.emit(`call`,i)}else if(n.type===Gt.Data){let i=new this._serializers[n.serialization](r,this,{connectionId:e,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});t=i,this._addConnection(r,t),this.emit(`connection`,i)}else{B.warn(`Received malformed connection type:${n.type}`);return}let i=this._getMessages(e);for(let e of i)t.handleMessage(e);break}default:{if(!n){B.warn(`You received a malformed message from ${r} of type ${t}`);return}let i=n.connectionId,a=this.getConnection(r,i);a&&a.peerConnection?a.handleMessage(e):i?this._storeMessage(i,e):B.warn(`You received an unrecognized message:`,e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:`default`,...t},this.disconnected){B.warn(`You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available.`),this.emitError(Kt.Disconnected,`Cannot connect to new Peer after disconnecting from server.`);return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){B.warn(`You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect.`),this.emitError(Kt.Disconnected,`Cannot connect to new Peer after disconnecting from server.`);return}if(!t){B.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new an(e,this,{...n,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){B.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let e of n)if(e.connectionId===t)return e;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){B.error(`Aborting!`),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(B.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit(`close`))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let e of t)e.close()}disconnect(){if(this.disconnected)return;let e=this.id;B.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit(`disconnected`,e)}reconnect(){if(this.disconnected&&!this.destroyed)B.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else if(this.destroyed)throw Error(`This peer cannot reconnect to the server. It has already been destroyed.`);else if(!this.disconnected&&!this.open)B.error(`In a hurry? We're still trying to make the initial connection!`);else throw Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}listAllPeers(e=e=>{}){this._api.listAllPeers().then(t=>e(t)).catch(e=>this._abort(Kt.ServerError,e))}},pn=`nighttide-proto-`;function mn(){let e=``;for(let t=0;t<6;t++)e+=`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`[Math.floor(Math.random()*32)];return e}var hn=class{constructor(e,t,n){this.code=e,this.mode=t,this.h=n,this.clients=new Map}start(){return this.mode===`local`?this._startLocal():this._startPeer()}_accept(e,t,n){this.clients.set(e,{send:t,close:n})}_onMessage(e,t,n){if(t.type===`hello`){let r=this.h.onJoin(e,t);if(!r){n({type:`full`});return}n({type:`welcome`,you:e,...r})}else t.type===`input`?this.h.onInput(e,t.input):t.type===`bye`?this._drop(e):this.h.onMessage&&this.h.onMessage(e,t)}_drop(e){this.clients.has(e)&&(this.clients.delete(e),this.h.onLeave(e))}sendTo(e,t){let n=this.clients.get(e);if(n)try{n.send(t)}catch{}}broadcast(e){for(let t of this.clients.values())try{t.send(e)}catch{}}_startLocal(){return this.bc=new BroadcastChannel(pn+this.code),this.bc.onmessage=e=>{let{to:t,from:n,msg:r}=e.data;if(t!==`host`)return;let i=e=>this.bc.postMessage({to:n,from:`host`,msg:e});this.clients.has(n)||this._accept(n,i,()=>{}),this._onMessage(n,r,i)},Promise.resolve(this.code)}_startPeer(){return new Promise((e,t)=>{this.peer=new fn(pn+this.code),this.peer.on(`open`,()=>e(this.code)),this.peer.on(`error`,e=>t(e)),this.peer.on(`connection`,e=>{let t=e.peer,n=t=>e.open&&e.send(t);e.on(`open`,()=>this._accept(t,n,()=>e.close())),e.on(`data`,e=>this._onMessage(t,e,n)),e.on(`close`,()=>this._drop(t)),e.on(`error`,()=>this._drop(t))})})}},gn=class{constructor(e,t,n){this.code=e,this.mode=t,this.h=n}connect(e){return this.mode===`local`?this._connectLocal(e):this._connectPeer(e)}_handle(e){e.type===`welcome`?this.h.onWelcome(e):e.type===`snap`?this.h.onSnapshot(e.snap):e.type===`full`?this.h.onClosed(`The night is full.`):this.h.onMessage&&this.h.onMessage(e)}send(e){this._send&&this._send(e)}_connectLocal(e){return this.id=`c-`+Math.random().toString(36).slice(2,8),this.bc=new BroadcastChannel(pn+this.code),this.bc.onmessage=e=>{e.data.to===this.id&&this._handle(e.data.msg)},this._send=e=>this.bc.postMessage({to:`host`,from:this.id,msg:e}),this._send({type:`hello`,...e}),addEventListener(`pagehide`,()=>this._send({type:`bye`})),Promise.resolve()}_connectPeer(e){let t=e=>this.h.onStage&&this.h.onStage(e);return new Promise((n,r)=>{let i=!1,a=e=>{i||(i=!0,clearTimeout(o),r(Error(e)))},o=setTimeout(()=>a(`Timed out at: `+this._stage),2e4),s=e=>{this._stage=e,t(e)};s(`reaching the meeting point`),this.peer=new fn({debug:1}),this.peer.on(`error`,e=>a(e.type===`peer-unavailable`?`No night with that code is open.`:`Connection error: `+e.type)),this.peer.on(`open`,()=>{s(`finding the host`);let t=this.peer.connect(pn+this.code,{reliable:!0});this.conn=t,this._send=e=>t.open&&t.send(e),t.on(`open`,()=>{s(`saying hello`),this._send({type:`hello`,...e}),i=!0,clearTimeout(o),n()}),t.on(`data`,e=>this._handle(e)),t.on(`error`,e=>a(`Link error: `+(e.type||e.message))),t.on(`close`,()=>this.h.onClosed(`The host ended the night.`)),t.peerConnection&&t.peerConnection.addEventListener(`iceconnectionstatechange`,()=>{let e=t.peerConnection.iceConnectionState;i||s(`connecting to the host (`+e+`)`),e===`failed`&&a(`Your network blocked a direct connection to the host.`)})})})}},_n=1e3,vn=1001,yn=1002,bn=1003,xn=1004,Sn=1005,Cn=1006,wn=1007,Tn=1008,En=1009,Dn=1010,On=1011,kn=1012,An=1013,jn=1014,Mn=1015,Nn=1016,Pn=1017,Fn=1018,In=1020,Ln=35902,Rn=35899,zn=1021,Bn=1022,Vn=1023,Hn=1026,Un=1027,Wn=1028,Gn=1029,Kn=1030,qn=1031,Jn=1033,Yn=33776,Xn=33777,Zn=33778,Qn=33779,$n=35840,er=35841,tr=35842,nr=35843,rr=36196,ir=37492,ar=37496,or=37488,sr=37489,cr=37490,lr=37491,ur=37808,dr=37809,fr=37810,pr=37811,mr=37812,hr=37813,gr=37814,_r=37815,vr=37816,yr=37817,br=37818,xr=37819,Sr=37820,Cr=37821,wr=36492,Tr=36494,Er=36495,Dr=36283,Or=36284,kr=36285,Ar=36286,jr=2300,Mr=2301,Nr=2302,Pr=2303,Fr=2400,Ir=2401,Lr=2402,Rr=3200,zr=`srgb`,Br=`srgb-linear`,Vr=`linear`,Hr=`srgb`,Ur=7680,Wr=35044,Gr=2e3;function Kr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Jr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Yr(){let e=Jr(`canvas`);return e.style.display=`block`,e}var Xr={};function Zr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=Qr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=Qr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $r(...e){let t=e.join(` `);t in Xr||(Xr[t]=!0,V(...e))}function ei(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ti={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ri=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ii=Math.PI/180,ai=180/Math.PI;function oi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ri[e&255]+ri[e>>8&255]+ri[e>>16&255]+ri[e>>24&255]+`-`+ri[t&255]+ri[t>>8&255]+`-`+ri[t>>16&15|64]+ri[t>>24&255]+`-`+ri[n&63|128]+ri[n>>8&255]+`-`+ri[n>>16&255]+ri[n>>24&255]+ri[r&255]+ri[r>>8&255]+ri[r>>16&255]+ri[r>>24&255]).toLowerCase()}function si(e,t,n){return Math.max(t,Math.min(n,e))}function ci(e,t){return(e%t+t)%t}function li(e,t,n){return(1-n)*e+n*t}function ui(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function di(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fi(e,t){if(t.constructor===Float32Array)return e;let n=di(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pi(e,t){if(t.constructor===Float32Array)return e;let n=di(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=si(this.x,e.x,t.x),this.y=si(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=si(this.x,e,t),this.y=si(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(si(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(si(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(si(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=si(this.x,e.x,t.x),this.y=si(this.y,e.y,t.y),this.z=si(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=si(this.x,e,t),this.y=si(this.y,e,t),this.z=si(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(si(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hi.copy(this).projectOnVector(e),this.sub(hi)}reflect(e){return this.sub(hi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(si(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hi=new W,gi=new mi,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $r(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_i.makeScale(e,t)),this}rotate(e){return $r(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_i.makeRotation(-e)),this}translate(e,t){return $r(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_i.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_i=new G,vi=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yi=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bi(){let e={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Si(e.r),e.g=Si(e.g),e.b=Si(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ci(e.r),e.g=Ci(e.g),e.b=Ci(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Vr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Br]:{primaries:t,whitePoint:r,transfer:Vr,toXYZ:vi,fromXYZ:yi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:zr},outputColorSpaceConfig:{drawingBufferColorSpace:zr}},[zr]:{primaries:t,whitePoint:r,transfer:Hr,toXYZ:vi,fromXYZ:yi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:zr}}}),e}var xi=bi();function Si(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ci(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wi,Ti=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wi===void 0&&(wi=Jr(`canvas`)),wi.width=e.width,wi.height=e.height;let t=wi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Jr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Si(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Si(t[e]/255)*255):t[e]=Si(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ei=0,Di=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Oi(r[t].image)):e.push(Oi(r[t]))}else e=Oi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Oi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ti.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var ki=0,Ai=new W,ji=class e extends ni{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=vn,i=vn,a=Cn,o=Tn,s=Vn,c=En,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ki++}),this.uuid=oi(),this.name=``,this.source=new Di(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ai).x}get height(){return this.source.getSize(Ai).y}get depth(){return this.source.getSize(Ai).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x-=Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case yn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y-=Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case yn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ji.DEFAULT_IMAGE=null,ji.DEFAULT_MAPPING=300,ji.DEFAULT_ANISOTROPY=1;var Mi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=si(this.x,e.x,t.x),this.y=si(this.y,e.y,t.y),this.z=si(this.z,e.z,t.z),this.w=si(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=si(this.x,e,t),this.y=si(this.y,e,t),this.z=si(this.z,e,t),this.w=si(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(si(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ni=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mi(0,0,e,t),this.scissorTest=!1,this.viewport=new Mi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ji({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Di(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Pi=class extends Ni{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fi=class extends ji{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ii=class extends ji{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Li=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ri.setFromMatrixColumn(e,0).length(),i=1/Ri.setFromMatrixColumn(e,1).length(),a=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bi,e,Vi)}lookAt(e,t,n){let r=this.elements;return Wi.subVectors(e,t),Wi.lengthSq()===0&&(Wi.z=1),Wi.normalize(),Hi.crossVectors(n,Wi),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Wi.x+=1e-4:Wi.z+=1e-4,Wi.normalize(),Hi.crossVectors(n,Wi)),Hi.normalize(),Ui.crossVectors(Wi,Hi),r[0]=Hi.x,r[4]=Ui.x,r[8]=Wi.x,r[1]=Hi.y,r[5]=Ui.y,r[9]=Wi.y,r[2]=Hi.z,r[6]=Ui.z,r[10]=Wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ri.set(r[0],r[1],r[2]).length(),o=Ri.set(r[4],r[5],r[6]).length(),s=Ri.set(r[8],r[9],r[10]).length();i<0&&(a=-a),zi.copy(this);let c=1/a,l=1/o,u=1/s;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=l,zi.elements[5]*=l,zi.elements[6]*=l,zi.elements[8]*=u,zi.elements[9]*=u,zi.elements[10]*=u,t.setFromRotationMatrix(zi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Gr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Gr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ri=new W,zi=new Li,Bi=new W(0,0,0),Vi=new W(1,1,1),Hi=new W,Ui=new W,Wi=new W,Gi=new Li,Ki=new mi,qi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(si(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-si(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(si(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-si(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(si(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-si(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ki.setFromEuler(this),this.setFromQuaternion(Ki,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER=`XYZ`;var Ji=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Yi=0,Xi=new W,Zi=new mi,Qi=new Li,$i=new W,ea=new W,ta=new W,na=new mi,ra=new W(1,0,0),ia=new W(0,1,0),aa=new W(0,0,1),oa={type:`added`},sa={type:`removed`},ca={type:`childadded`,child:null},la={type:`childremoved`,child:null},ua=class e extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yi++}),this.uuid=oi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new qi,r=new mi,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Li},normalMatrix:{value:new G}}),this.matrix=new Li,this.matrixWorld=new Li,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(ra,e)}rotateY(e){return this.rotateOnAxis(ia,e)}rotateZ(e){return this.rotateOnAxis(aa,e)}translateOnAxis(e,t){return Xi.copy(e).applyQuaternion(this.quaternion),this.position.add(Xi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ra,e)}translateY(e){return this.translateOnAxis(ia,e)}translateZ(e){return this.translateOnAxis(aa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$i.copy(e):$i.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(ea,$i,this.up):Qi.lookAt($i,ea,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Zi.setFromRotationMatrix(Qi),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oa),ca.child=e,this.dispatchEvent(ca),ca.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sa),la.child=e,this.dispatchEvent(la),la.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oa),ca.child=e,this.dispatchEvent(ca),ca.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,ta),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,na,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ua.DEFAULT_UP=new W(0,1,0),ua.DEFAULT_MATRIX_AUTO_UPDATE=!0,ua.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var da=class extends ua{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fa={type:`move`},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new da,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new da,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new da,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fa)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new da;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ma={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ha={h:0,s:0,l:0},ga={h:0,s:0,l:0};function _a(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xi.workingColorSpace){return this.r=e,this.g=t,this.b=n,xi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xi.workingColorSpace){if(e=ci(e,1),t=si(t,0,1),n=si(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_a(i,r,e+1/3),this.g=_a(i,r,e),this.b=_a(i,r,e-1/3)}return xi.colorSpaceToWorking(this,r),this}setStyle(e,t=zr){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zr){let n=ma[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zr){return xi.workingToColorSpace(va.copy(this),e),Math.round(si(va.r*255,0,255))*65536+Math.round(si(va.g*255,0,255))*256+Math.round(si(va.b*255,0,255))}getHexString(e=zr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xi.workingColorSpace){xi.workingToColorSpace(va.copy(this),t);let n=va.r,r=va.g,i=va.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xi.workingColorSpace){return xi.workingToColorSpace(va.copy(this),t),e.r=va.r,e.g=va.g,e.b=va.b,e}getStyle(e=zr){xi.workingToColorSpace(va.copy(this),e);let t=va.r,n=va.g,r=va.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ha),this.setHSL(ha.h+e,ha.s+t,ha.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ha),e.getHSL(ga);let n=li(ha.h,ga.h,t),r=li(ha.s,ga.s,t),i=li(ha.l,ga.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},va=new K;K.NAMES=ma;var ya=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ba=class extends ua{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xa=new W,Sa=new W,Ca=new W,wa=new W,Ta=new W,Ea=new W,Da=new W,Oa=new W,ka=new W,Aa=new W,ja=new Mi,Ma=new Mi,Na=new Mi,Pa=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xa.subVectors(e,t),r.cross(xa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xa.subVectors(r,t),Sa.subVectors(n,t),Ca.subVectors(e,t);let a=xa.dot(xa),o=xa.dot(Sa),s=xa.dot(Ca),c=Sa.dot(Sa),l=Sa.dot(Ca),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wa)!==null&&wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wa.x),s.addScaledVector(a,wa.y),s.addScaledVector(o,wa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ja.setScalar(0),Ma.setScalar(0),Na.setScalar(0),ja.fromBufferAttribute(e,t),Ma.fromBufferAttribute(e,n),Na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ja,i.x),a.addScaledVector(Ma,i.y),a.addScaledVector(Na,i.z),a}static isFrontFacing(e,t,n,r){return xa.subVectors(n,t),Sa.subVectors(e,t),xa.cross(Sa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xa.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),xa.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ta.subVectors(r,n),Ea.subVectors(i,n),Oa.subVectors(e,n);let s=Ta.dot(Oa),c=Ea.dot(Oa);if(s<=0&&c<=0)return t.copy(n);ka.subVectors(e,r);let l=Ta.dot(ka),u=Ea.dot(ka);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ta,a);Aa.subVectors(e,i);let f=Ta.dot(Aa),p=Ea.dot(Aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Da.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Da,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ta,a).addScaledVector(Ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fa=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(La.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(La.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=La.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,La):La.fromBufferAttribute(r,t),La.applyMatrix4(e.matrixWorld),this.expandByPoint(La);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,La),La.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ga),Ka.subVectors(this.max,Ga),za.subVectors(e.a,Ga),Ba.subVectors(e.b,Ga),Va.subVectors(e.c,Ga),Ha.subVectors(Ba,za),Ua.subVectors(Va,Ba),Wa.subVectors(za,Va);let t=[0,-Ha.z,Ha.y,0,-Ua.z,Ua.y,0,-Wa.z,Wa.y,Ha.z,0,-Ha.x,Ua.z,0,-Ua.x,Wa.z,0,-Wa.x,-Ha.y,Ha.x,0,-Ua.y,Ua.x,0,-Wa.y,Wa.x,0];return!Ya(t,za,Ba,Va,Ka)||(t=[1,0,0,0,1,0,0,0,1],!Ya(t,za,Ba,Va,Ka))?!1:(qa.crossVectors(Ha,Ua),t=[qa.x,qa.y,qa.z],Ya(t,za,Ba,Va,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,La).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(La).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ia)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ia=[new W,new W,new W,new W,new W,new W,new W,new W],La=new W,Ra=new Fa,za=new W,Ba=new W,Va=new W,Ha=new W,Ua=new W,Wa=new W,Ga=new W,Ka=new W,qa=new W,Ja=new W;function Ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ja.fromArray(e,a);let o=i.x*Math.abs(Ja.x)+i.y*Math.abs(Ja.y)+i.z*Math.abs(Ja.z),s=t.dot(Ja),c=n.dot(Ja),l=r.dot(Ja);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Xa=new W,Za=new U,Qa=0,$a=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Wr,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e===void 0?void 0:di(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Za.fromBufferAttribute(this,t),Za.applyMatrix3(e),this.setXY(t,Za.x,Za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXYZ(t,Xa.x,Xa.y,Xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix4(e),this.setXYZ(t,Xa.x,Xa.y,Xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyNormalMatrix(e),this.setXYZ(t,Xa.x,Xa.y,Xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.transformDirection(e),this.setXYZ(t,Xa.x,Xa.y,Xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fi(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pi(e,this.array):Math.round(e*t)}},eo=class extends $a{constructor(e,t,n){super(new Uint16Array(e),t,n)}},to=class extends $a{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends $a{constructor(e,t,n){super(new Float32Array(e),t,n)}},no=new Fa,ro=new W,io=new W,ao=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?no.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(io)),this.expandByPoint(ro.copy(e.center).sub(io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oo=0,so=new Li,co=new ua,lo=new W,uo=new Fa,fo=new Fa,po=new W,mo=class e extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=oi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Kr(e)?to:eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,uo.min),this.boundingBox.expandByPoint(po),po.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(uo.min,fo.min),uo.expandByPoint(po),po.addVectors(uo.max,fo.max),uo.expandByPoint(po)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new $a(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new $a(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new $a(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Wr,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=go(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=go(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function go(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=oi()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var _o=new W,vo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:di(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix4(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyNormalMatrix(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.transformDirection(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Zr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new $a(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fi(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pi(e,this.data.array):Math.round(e*t)}},yo=new W,bo=new W,xo=new G,So=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yo.subVectors(n,t).cross(bo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xo.getNormalMatrix(e),r=this.coplanarPoint(yo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Co=0,wo=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=oi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new So().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},To=class extends wo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eo,Do=new W,Oo=new W,ko=new W,Ao=new U,jo=new U,Mo=new Li,No=new W,Po=new W,Fo=new W,Io=new U,Lo=new U,Ro=new U,zo=class extends ua{constructor(e=new To){if(super(),this.isSprite=!0,this.type=`Sprite`,Eo===void 0){Eo=new mo;let e=new ho(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Eo.setIndex([0,1,2,0,2,3]),Eo.setAttribute(`position`,new vo(e,3,0,!1)),Eo.setAttribute(`uv`,new vo(e,2,3,!1))}this.geometry=Eo,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&H(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Oo.setFromMatrixScale(this.matrixWorld),Mo.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ko.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oo.multiplyScalar(-ko.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Bo(No.set(-.5,-.5,0),ko,a,Oo,r,i),Bo(Po.set(.5,-.5,0),ko,a,Oo,r,i),Bo(Fo.set(.5,.5,0),ko,a,Oo,r,i),Io.set(0,0),Lo.set(1,0),Ro.set(1,1);let o=e.ray.intersectTriangle(No,Po,Fo,!1,Do);if(o===null&&(Bo(Po.set(-.5,.5,0),ko,a,Oo,r,i),Lo.set(0,1),o=e.ray.intersectTriangle(No,Fo,Po,!1,Do),o===null))return;let s=e.ray.origin.distanceTo(Do);s<e.near||s>e.far||t.push({distance:s,point:Do.clone(),uv:Pa.getInterpolation(Do,No,Po,Fo,Io,Lo,Ro,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Bo(e,t,n,r,i,a){Ao.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?jo.copy(Ao):(jo.x=a*Ao.x-i*Ao.y,jo.y=i*Ao.x+a*Ao.y),e.copy(t),e.x+=jo.x,e.y+=jo.y,e.applyMatrix4(Mo)}var Vo=new W,Ho=new W,Uo=new W,Wo=new W,Go=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vo.copy(this.origin).addScaledVector(this.direction,t),Vo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ho.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Wo.copy(this.origin).sub(Ho);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Uo),o=Wo.dot(this.direction),s=-Wo.dot(Uo),c=Wo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ho).addScaledVector(Uo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Vo.subVectors(e.center,this.origin);let n=Vo.dot(this.direction),r=Vo.dot(Vo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Vo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,P=j-ee*N,se=M-te*N,ce=P*oe-se*ae,le=re*se-ie*P,ue=ae*ie-oe*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=ne*(ce*D+le*A+ue*N);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ko=class extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qo=new Li,Jo=new Go,Yo=new ao,Xo=new W,Zo=new W,Qo=new W,$o=new W,es=new W,ts=new W,ns=new W,rs=new W,is=class extends ua{constructor(e=new mo,t=new Ko){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ts.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(es.fromBufferAttribute(s,e),a?ts.addScaledVector(es,r):ts.addScaledVector(es.sub(t),r))}t.add(ts)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(i),Jo.copy(e.ray).recast(e.near),Yo.containsPoint(Jo.origin)===!1&&(Jo.intersectSphere(Yo,Xo)===null||Jo.origin.distanceToSquared(Xo)>(e.far-e.near)**2)||(qo.copy(i).invert(),Jo.copy(e.ray).applyMatrix4(qo),(n.boundingBox===null||Jo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Jo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=os(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=os(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=os(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=os(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function as(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;rs.copy(s),rs.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(rs);return l<n.near||l>n.far?null:{distance:l,point:rs.clone(),object:e}}function os(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Zo),e.getVertexPosition(c,Qo),e.getVertexPosition(l,$o);let u=as(e,t,n,r,Zo,Qo,$o,ns);if(u){let e=new W;Pa.getBarycoord(ns,Zo,Qo,$o,e),i&&(u.uv=Pa.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=Pa.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=Pa.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};Pa.getNormal(Zo,Qo,$o,t.normal),u.face=t,u.barycoord=e}return u}var ss=class extends ji{constructor(e=null,t=1,n=1,r,i,a,o,s,c=bn,l=bn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cs=class extends $a{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ls=new Li,us=new Li,ds=[],fs=new Fa,ps=new Li,ms=new is,hs=new ao,gs=class extends is{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ps)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),fs.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(fs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ao),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),hs.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),e.ray.intersectsSphere(hs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ls),us.multiplyMatrices(n,ls),ms.matrixWorld=us,ms.raycast(e,ds);for(let e=0,n=ds.length;e<n;e++){let n=ds[e];n.instanceId=i,n.object=this,t.push(n)}ds.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(r*this.count),r,this.count,Wn,Mn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_s=new ao,vs=new U(.5,.5),ys=new W,bs=class{constructor(e=new So,t=new So,n=new So,r=new So,i=new So,a=new So){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){return _s.center.set(0,0,0),_s.radius=.7071067811865476+vs.distanceTo(e.center),_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ys.x=r.normal.x>0?e.max.x:e.min.x,ys.y=r.normal.y>0?e.max.y:e.min.y,ys.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ys)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xs=new Li,Ss=class e{constructor(){this.coordinateSystem=Gr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xs.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bs),n[e].setFromProjectionMatrix(xs,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cs=class extends wo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ws=new W,Ts=new W,Es=new Li,Ds=new Go,Os=new ao,ks=new W,As=new W,js=class extends ua{constructor(e=new mo,t=new Cs){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ws.fromBufferAttribute(t,e-1),Ts.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ws.distanceTo(Ts);e.setAttribute(`lineDistance`,new q(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),Os.radius+=i,e.ray.intersectsSphere(Os)===!1)return;Es.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(Es);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ms(this,e,Ds,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ms(this,e,Ds,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ms(this,e,Ds,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ms(this,e,Ds,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ms(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ws.fromBufferAttribute(s,i),Ts.fromBufferAttribute(s,a),n.distanceSqToSegment(ws,Ts,ks,As)>r)return;ks.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ks);if(!(c<t.near||c>t.far))return{distance:c,point:As.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ns=new W,Ps=new W,Fs=class extends js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ns.fromBufferAttribute(t,e),Ps.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ns.distanceTo(Ps);e.setAttribute(`lineDistance`,new q(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Is=class extends wo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ls=new Li,Rs=new Go,zs=new ao,Bs=new W,Vs=class extends ua{constructor(e=new mo,t=new Is){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(r),zs.radius+=i,e.ray.intersectsSphere(zs)===!1)return;Ls.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(Ls);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Bs.fromBufferAttribute(l,n),Hs(Bs,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Bs.fromBufferAttribute(l,a),Hs(Bs,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Hs(e,t,n,r,i,a,o){let s=Rs.distanceSqToPoint(e);if(s<n){let n=new W;Rs.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Us=class extends ji{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ws=class extends ji{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gs=class extends ji{constructor(e,t,n=jn,r,i,a,o=bn,s=bn,c,l=Hn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Di(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ks=class extends Gs{constructor(e,t=jn,n=301,r,i,a=bn,o=bn,s,c=Hn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qs=class extends ji{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Js=class e extends mo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ys=class e extends mo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new W,g=new W;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new q(o,3)),this.setAttribute(`normal`,new q(s,3)),this.setAttribute(`uv`,new q(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xs=class e extends mo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zs=class e extends mo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qs=class e extends Zs{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$s=class e extends mo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new q(i,3)),this.setAttribute(`normal`,new q(i.slice(),3)),this.setAttribute(`uv`,new q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ec=class e extends $s{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tc=class e extends mo{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=si(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`uv`,new q(o,2)),this.setAttribute(`normal`,new q(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},nc=class e extends mo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},rc=class e extends mo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ic=class e extends mo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ac(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sc(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function oc(e){let t={};for(let n=0;n<e.length;n++){let r=ac(e[n]);for(let e in r)t[e]=r[e]}return t}function sc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cc(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function lc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xi.workingColorSpace}var uc={clone:ac,merge:oc},dc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pc=class extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dc,this.fragmentShader=fc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ac(e.uniforms),this.uniformsGroups=cc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Mi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Li().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mc=class extends pc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},hc=class extends wo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gc=class extends wo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_c=class extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Rr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xc=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sc=class extends xc{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fr,endingEnd:Fr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ir:i=e,o=2*t-n;break;case Lr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ir:a=e,s=2*n-t;break;case Lr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cc=class extends xc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wc=class extends xc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tc=class extends xc{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Oc(n,t,g,y,r);i[p]=Ec(x,o,_,b,m)}return i}};function Ec(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Dc(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Oc(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ec(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Dc(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var kc=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yc(t,this.TimeBufferType),this.values=yc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yc(e.times,Array),values:yc(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bc(e.settings)&&(n.settings={inTangents:yc(e.settings.inTangents,Array),outTangents:yc(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Mr:t=this.InterpolantFactoryMethodLinear;break;case Nr:t=this.InterpolantFactoryMethodSmooth;break;case Pr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Mr;case this.InterpolantFactoryMethodSmooth:return Nr;case this.InterpolantFactoryMethodBezier:return Pr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bc(this.settings)&&(Ac(this.settings.inTangents,e),Ac(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bc(this.settings)&&(jc(this.settings.inTangents,e),jc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Nr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ac(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function jc(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}kc.prototype.ValueTypeName=``,kc.prototype.TimeBufferType=Float32Array,kc.prototype.ValueBufferType=Float32Array,kc.prototype.DefaultInterpolation=Mr;var Mc=class extends kc{constructor(e,t,n){super(e,t,n)}};Mc.prototype.ValueTypeName=`bool`,Mc.prototype.ValueBufferType=Array,Mc.prototype.DefaultInterpolation=jr,Mc.prototype.InterpolantFactoryMethodLinear=void 0,Mc.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends kc{constructor(e,t,n,r){super(e,t,n,r)}};Nc.prototype.ValueTypeName=`color`;var Pc=class extends kc{constructor(e,t,n,r){super(e,t,n,r)}};Pc.prototype.ValueTypeName=`number`;var Fc=class extends xc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mi.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ic=class extends kc{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}};Ic.prototype.ValueTypeName=`quaternion`,Ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends kc{constructor(e,t,n){super(e,t,n)}};Lc.prototype.ValueTypeName=`string`,Lc.prototype.ValueBufferType=Array,Lc.prototype.DefaultInterpolation=jr,Lc.prototype.InterpolantFactoryMethodLinear=void 0,Lc.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends kc{constructor(e,t,n,r){super(e,t,n,r)}};Rc.prototype.ValueTypeName=`vector`;var zc=class extends ua{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Bc=class extends zc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ua.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vc=new Li,Hc=new W,Uc=new W,Wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Li,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Mi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hc),Uc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gc=new W,Kc=new mi,qc=new W,Jc=class extends ua{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Li,this.projectionMatrix=new Li,this.projectionMatrixInverse=new Li,this.coordinateSystem=Gr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gc,Kc,qc),qc.x===1&&qc.y===1&&qc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Kc,qc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Gc,Kc,qc),qc.x===1&&qc.y===1&&qc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Kc,qc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yc=new W,Xc=new U,Zc=new U,Qc=class extends Jc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ai*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ii*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ai*2*Math.atan(Math.tan(ii*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yc.x,Yc.y).multiplyScalar(-e/Yc.z),Yc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yc.x,Yc.y).multiplyScalar(-e/Yc.z)}getViewSize(e,t){return this.getViewBounds(e,Xc,Zc),t.subVectors(Zc,Xc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ii*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$c=class extends Wc{constructor(){super(new Qc(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ai*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},el=class extends zc{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ua.DEFAULT_UP),this.updateMatrix(),this.target=new ua,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new $c}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tl=class extends Wc{constructor(){super(new Qc(90,1,.5,500)),this.isPointLightShadow=!0}},nl=class extends zc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new tl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rl=class extends Jc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},il=class extends Wc{constructor(){super(new rl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},al=class extends zc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ua.DEFAULT_UP),this.updateMatrix(),this.target=new ua,this.shadow=new il}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ol=class extends mo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},sl=-90,cl=1,ll=class extends ua{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qc(sl,cl,e,t);r.layers=this.layers,this.add(r);let i=new Qc(sl,cl,e,t);i.layers=this.layers,this.add(i);let a=new Qc(sl,cl,e,t);a.layers=this.layers,this.add(a);let o=new Qc(sl,cl,e,t);o.layers=this.layers,this.add(o);let s=new Qc(sl,cl,e,t);s.layers=this.layers,this.add(s);let c=new Qc(sl,cl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ul=class extends Qc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=fl.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function fl(){this._document.hidden===!1&&this.reset()}var pl=`\\[\\]\\.:\\/`,ml=RegExp(`[\\[\\]\\.:\\/]`,`g`),hl=`[^\\[\\]\\.:\\/]`,gl=`[^`+pl.replace(`\\.`,``)+`]`,_l=`((?:WC+[\\/:])*)`.replace(`WC`,hl),vl=`(WCOD+)?`.replace(`WCOD`,gl),yl=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,hl),bl=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,hl),xl=RegExp(`^`+_l+vl+yl+bl+`$`),Sl=[`material`,`materials`,`bones`,`map`],Cl=class{constructor(e,t,n){let r=n||wl.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wl=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ml,``)}static parseTrackName(e){let t=xl.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Sl.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wl.Composite=Cl,wl.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wl.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wl.prototype.GetterByBindingType=[wl.prototype._getValue_direct,wl.prototype._getValue_array,wl.prototype._getValue_arrayElement,wl.prototype._getValue_toArray],wl.prototype.SetterByBindingTypeAndVersioning=[[wl.prototype._setValue_direct,wl.prototype._setValue_direct_setNeedsUpdate,wl.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wl.prototype._setValue_array,wl.prototype._setValue_array_setNeedsUpdate,wl.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wl.prototype._setValue_arrayElement,wl.prototype._setValue_arrayElement_setNeedsUpdate,wl.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wl.prototype._setValue_fromArray,wl.prototype._setValue_fromArray_setNeedsUpdate,wl.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Tl(e,t,n,r){let i=El(r);switch(n){case zn:return e*t;case Wn:case Gn:return e*t/i.components*i.byteLength;case Kn:case qn:return e*t*2/i.components*i.byteLength;case Bn:return e*t*3/i.components*i.byteLength;case Vn:case Jn:return e*t*4/i.components*i.byteLength;case Yn:case Xn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Zn:case Qn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case er:case nr:return Math.max(e,16)*Math.max(t,8)/4;case $n:case tr:return Math.max(e,8)*Math.max(t,8)/2;case rr:case ir:case or:case sr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ar:case cr:case lr:case ur:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case mr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case hr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case gr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _r:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case vr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case yr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case br:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Sr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Cr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case wr:case Tr:case Er:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Dr:case Or:return Math.ceil(e/4)*Math.ceil(t/4)*8;case kr:case Ar:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function El(e){switch(e){case En:case Dn:return{byteLength:1,components:1};case kn:case On:case Nn:return{byteLength:2,components:1};case Pn:case Fn:return{byteLength:2,components:4};case jn:case An:case Mn:return{byteLength:4,components:1};case Ln:case Rn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Dl(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ol(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var kl={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},Al={basic:{uniforms:oc([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:kl.meshbasic_vert,fragmentShader:kl.meshbasic_frag},lambert:{uniforms:oc([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:kl.meshlambert_vert,fragmentShader:kl.meshlambert_frag},phong:{uniforms:oc([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kl.meshphong_vert,fragmentShader:kl.meshphong_frag},standard:{uniforms:oc([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kl.meshphysical_vert,fragmentShader:kl.meshphysical_frag},toon:{uniforms:oc([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:kl.meshtoon_vert,fragmentShader:kl.meshtoon_frag},matcap:{uniforms:oc([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:kl.meshmatcap_vert,fragmentShader:kl.meshmatcap_frag},points:{uniforms:oc([J.points,J.fog]),vertexShader:kl.points_vert,fragmentShader:kl.points_frag},dashed:{uniforms:oc([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kl.linedashed_vert,fragmentShader:kl.linedashed_frag},depth:{uniforms:oc([J.common,J.displacementmap]),vertexShader:kl.depth_vert,fragmentShader:kl.depth_frag},normal:{uniforms:oc([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:kl.meshnormal_vert,fragmentShader:kl.meshnormal_frag},sprite:{uniforms:oc([J.sprite,J.fog]),vertexShader:kl.sprite_vert,fragmentShader:kl.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kl.background_vert,fragmentShader:kl.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:kl.backgroundCube_vert,fragmentShader:kl.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kl.cube_vert,fragmentShader:kl.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kl.equirect_vert,fragmentShader:kl.equirect_frag},distance:{uniforms:oc([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kl.distance_vert,fragmentShader:kl.distance_frag},shadow:{uniforms:oc([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:kl.shadow_vert,fragmentShader:kl.shadow_frag}};Al.physical={uniforms:oc([Al.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:kl.meshphysical_vert,fragmentShader:kl.meshphysical_frag};var jl={r:0,b:0,g:0},Ml=new Li,Nl=new G;Nl.set(-1,0,0,0,1,0,0,0,1);function Pl(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new is(new Js(1,1,1),new pc({name:`BackgroundCubeMaterial`,uniforms:ac(Al.backgroundCube.uniforms),vertexShader:Al.backgroundCube.vertexShader,fragmentShader:Al.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ml.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nl),l.material.toneMapped=xi.getTransfer(i.colorSpace)!==Hr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new is(new nc(2,2),new pc({name:`BackgroundMaterial`,uniforms:ac(Al.background.uniforms),vertexShader:Al.background.vertexShader,fragmentShader:Al.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xi.getTransfer(i.colorSpace)!==Hr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(jl,lc(e)),n.buffers.color.setClear(jl.r,jl.g,jl.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Fl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Il(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ll(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Rl(e){let t=this,n=null,r=0,i=!1,a=!1,o=new So,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var zl=class extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Us(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Js(5,5,5),i=new pc({name:`CubemapFromEquirect`,uniforms:ac(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new is(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Cn),new ll(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Bl=256,Vl=3,Hl=20,Ul=256,Wl=16,Gl=3,Kl=new W,ql=new K,Jl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ll(1,10,null),this._boxMesh=new is(new Js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Kl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ql));let h=new ll(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bl,ui(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Bl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yl(e,!1,!1),n=Math.log2(e)-Vl;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zl(),this._integrationMaterial=Ql());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Wl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Gl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ul*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$l());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Yl(e,t,n){return new zl(e,{minFilter:Tn,generateMipmaps:t,type:Nn,colorSpace:Br,depthBuffer:n})}function Xl(e,t,n){return new pc({name:e,uniforms:t,vertexShader:kl.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Zl(){return Xl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ul}u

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
	`)}function Ql(){return Xl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wl}},`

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
	`)}function $l(){return Xl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hl}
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
	`)}function eu(){return Xl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function tu(){return Xl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nu(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new zl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Jl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Jl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ru(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$r(`WebGLRenderer: `+e+` extension not supported.`),t}}}function iu(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?to:eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function au(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ou(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function su(e,t,n){let r=new WeakMap,i=new Mi;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Fi(h,p,m,u);g.type=Mn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function cu(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var lu={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uu(e,t,n,r,i,a){let o=new Pi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mo;u.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new q([0,2,0,0,2,0],2));let d=new mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new is(u,d),p=new rl(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Pi(t,n,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),c=new Pi(t,n,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Gs(t,n),a===!0&&(l.format=Un,l.type=In)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lu[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var du=new ji,fu=new Gs(1,1),pu=new Ks(1),mu=new Fi,hu=new Ii,gu=new Us,_u=[],vu=[],yu=new Float32Array(16),bu=new Float32Array(9),xu=new Float32Array(4);function Su(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_u[i];if(a===void 0&&(a=new Float32Array(i),_u[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cu(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wu(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tu(e,t){let n=vu[t];n===void 0&&(n=new Int32Array(t),vu[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Eu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Du(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cu(n,t))return;e.uniform2fv(this.addr,t),wu(n,t)}}function Ou(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cu(n,t))return;e.uniform3fv(this.addr,t),wu(n,t)}}function ku(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cu(n,t))return;e.uniform4fv(this.addr,t),wu(n,t)}}function Au(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cu(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wu(n,t)}else{if(Cu(n,r))return;xu.set(r),e.uniformMatrix2fv(this.addr,!1,xu),wu(n,r)}}function ju(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cu(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wu(n,t)}else{if(Cu(n,r))return;bu.set(r),e.uniformMatrix3fv(this.addr,!1,bu),wu(n,r)}}function Mu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cu(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wu(n,t)}else{if(Cu(n,r))return;yu.set(r),e.uniformMatrix4fv(this.addr,!1,yu),wu(n,r)}}function Nu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Pu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cu(n,t))return;e.uniform2iv(this.addr,t),wu(n,t)}}function Fu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cu(n,t))return;e.uniform3iv(this.addr,t),wu(n,t)}}function Iu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cu(n,t))return;e.uniform4iv(this.addr,t),wu(n,t)}}function Lu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ru(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cu(n,t))return;e.uniform2uiv(this.addr,t),wu(n,t)}}function zu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cu(n,t))return;e.uniform3uiv(this.addr,t),wu(n,t)}}function Bu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cu(n,t))return;e.uniform4uiv(this.addr,t),wu(n,t)}}function Vu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Hu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Vu(fu):du,n.setTexture2D(t||a,i)}function Uu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hu,i)}function Wu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Vu(pu):gu,n.setTextureCube(t||a,i)}function Gu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mu,i)}function Ku(e){switch(e){case 5126:return Eu;case 35664:return Du;case 35665:return Ou;case 35666:return ku;case 35674:return Au;case 35675:return ju;case 35676:return Mu;case 5124:case 35670:return Nu;case 35667:case 35671:return Pu;case 35668:case 35672:return Fu;case 35669:case 35673:return Iu;case 5125:return Lu;case 36294:return Ru;case 36295:return zu;case 36296:return Bu;case 35678:case 36198:case 36298:case 36306:case 35682:return Hu;case 35679:case 36299:case 36307:return Uu;case 35680:case 36300:case 36308:case 36293:return Wu;case 36289:case 36303:case 36311:case 36292:return Gu}}function qu(e,t){e.uniform1fv(this.addr,t)}function Ju(e,t){let n=Su(t,this.size,2);e.uniform2fv(this.addr,n)}function Yu(e,t){let n=Su(t,this.size,3);e.uniform3fv(this.addr,n)}function Xu(e,t){let n=Su(t,this.size,4);e.uniform4fv(this.addr,n)}function Zu(e,t){let n=Su(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Qu(e,t){let n=Su(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function $u(e,t){let n=Su(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ed(e,t){e.uniform1iv(this.addr,t)}function td(e,t){e.uniform2iv(this.addr,t)}function nd(e,t){e.uniform3iv(this.addr,t)}function rd(e,t){e.uniform4iv(this.addr,t)}function id(e,t){e.uniform1uiv(this.addr,t)}function ad(e,t){e.uniform2uiv(this.addr,t)}function od(e,t){e.uniform3uiv(this.addr,t)}function sd(e,t){e.uniform4uiv(this.addr,t)}function cd(e,t,n){let r=this.cache,i=t.length,a=Tu(n,i);Cu(r,a)||(e.uniform1iv(this.addr,a),wu(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Vu(fu):du;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ld(e,t,n){let r=this.cache,i=t.length,a=Tu(n,i);Cu(r,a)||(e.uniform1iv(this.addr,a),wu(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hu,a[e])}function ud(e,t,n){let r=this.cache,i=t.length,a=Tu(n,i);Cu(r,a)||(e.uniform1iv(this.addr,a),wu(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Vu(pu):gu;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dd(e,t,n){let r=this.cache,i=t.length,a=Tu(n,i);Cu(r,a)||(e.uniform1iv(this.addr,a),wu(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mu,a[e])}function fd(e){switch(e){case 5126:return qu;case 35664:return Ju;case 35665:return Yu;case 35666:return Xu;case 35674:return Zu;case 35675:return Qu;case 35676:return $u;case 5124:case 35670:return ed;case 35667:case 35671:return td;case 35668:case 35672:return nd;case 35669:case 35673:return rd;case 5125:return id;case 36294:return ad;case 36295:return od;case 36296:return sd;case 35678:case 36198:case 36298:case 36306:case 35682:return cd;case 35679:case 36299:case 36307:return ld;case 35680:case 36300:case 36308:case 36293:return ud;case 36289:case 36303:case 36311:case 36292:return dd}}var pd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ku(t.type)}},md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fd(t.type)}},hd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gd=/(\w+)(\])?(\[|\.)?/g;function _d(e,t){e.seq.push(t),e.map[t.id]=t}function vd(e,t,n){let r=e.name,i=r.length;for(gd.lastIndex=0;;){let a=gd.exec(r),o=gd.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_d(n,l===void 0?new pd(s,e,t):new md(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hd(s),_d(n,e)),n=e}}}var yd=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);vd(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function bd(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var xd=37297,Sd=0;function Cd(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var wd=new G;function Td(e){xi._getMatrix(wd,xi.workingColorSpace,e);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(xi.getTransfer(e)){case Vr:return[t,`LinearTransferOETF`];case Hr:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ed(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Cd(e.getShaderSource(t),r)}return i}function Dd(e,t){let n=Td(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Od={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function kd(e,t){let n=Od[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ad=new W;function jd(){return xi.getLuminanceCoefficients(Ad),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ad.x.toFixed(4)}, ${Ad.y.toFixed(4)}, ${Ad.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Md(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Fd).join(`
`)}function Nd(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Pd(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Fd(e){return e!==``}function Id(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ld(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rd=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(e){return e.replace(Rd,Bd)}function Bd(e,t){let n=kl[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return zd(n)}var Vd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(e){return e.replace(Vd,Ud)}function Ud(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Wd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Gd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Kd(e){return Gd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var qd={302:`ENVMAP_MODE_REFRACTION`};function Jd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:qd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Yd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Xd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Yd[e.combine]||`ENVMAP_BLENDING_NONE`}function Zd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Kd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Jd(n),d=Xd(n),f=Md(n),p=Nd(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fd).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fd).join(`
`),g.length>0&&(g+=`
`)):(h=[Wd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Fd).join(`
`),g=[Wd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:kl.tonemapping_pars_fragment,n.toneMapping===0?``:kd(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,kl.colorspace_pars_fragment,Dd(`linearToOutputTexel`,n.outputColorSpace),jd(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Fd).join(`
`)),o=zd(o),o=Id(o,n),o=Ld(o,n),s=zd(s),s=Id(s,n),s=Ld(s,n),o=Hd(o),s=Hd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=bd(i,i.VERTEX_SHADER,v),x=bd(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ed(i,b,`vertex`),n=Ed(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new yd(i,m),w=Pd(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,xd)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sd++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Qd=0,$d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ef(e),t.set(e,n)),n}},ef=class{constructor(e){this.id=Qd++,this.code=e,this.usedTimes=0}};function tf(e){return e===1030||e===37490||e===36285}function nf(e,t,n,r,i,a){let o=new Ji,s=new $d,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Al[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,F=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=de&&!!i.anisotropyMap,ye=fe&&!!i.clearcoatMap,be=fe&&!!i.clearcoatNormalMap,xe=fe&&!!i.clearcoatRoughnessMap,Se=pe&&!!i.diffuseRoughnessMap,I=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,Te=ge&&!!i.sheenRoughnessMap,L=!!i.specularMap,Ee=!!i.specularColorMap,R=!!i.specularIntensityMap,z=_e&&!!i.transmissionMap,De=_e&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,Ae=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Pe.length-1:null,envMapSize:re?Pe[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:P,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&tf(i.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ve,clearcoat:fe,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:pe,diffuseRoughnessMap:Se,dispersion:me,retroreflection:F,iridescence:he,iridescenceMap:I,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:L,specularColorMap:Ee,specularIntensityMap:R,transmission:_e,transmissionMap:z,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:je,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:I&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:L&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:R&&p(i.specularIntensityMap.channel),transmissionMapUv:z&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(P||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ee||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&xi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&xi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Al[t];n=uc.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Zd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function rf(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function af(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function of(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sf(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||af),r.length>1&&r.sort(t||of),i.length>1&&i.sort(t||of)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function cf(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new sf,e.set(t,[i])):n>=r.length?(i=new sf,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function lf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new K};break;case`SpotLight`:n={position:new W,direction:new W,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function uf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var df=0;function ff(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pf(e){let t=new lf,n=uf(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new Li,o=new Li;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ff);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=df++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function mf(e){let t=new pf(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function hf(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mf(e),t.set(n,[a])):r>=i.length?(a=new mf(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var gf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_f=`uniform sampler2D shadow_pass;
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
}`,vf=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],yf=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],bf=new Li,xf=new W,Sf=new W;function Cf(e,t,n){let r=new bs,i=new U,a=new U,o=new Mi,s=new _c,c=new vc,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new pc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:gf,fragmentShader:_f}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new mo;m.setAttribute(`position`,new $a(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new is(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Pi(i.x,i.y,{format:Kn,type:Nn,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Gs(i.x,i.y,Mn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Hn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=bn,d.map.depthTexture.magFilter=bn}else l.isPointLight?(d.map=new zl(i.x),d.map.depthTexture=new Ks(i.x,jn)):(d.map=new Pi(i.x,i.y),d.map.depthTexture=new Gs(i.x,i.y,jn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Hn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Cn,d.map.depthTexture.magFilter=Cn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=bn,d.map.depthTexture.magFilter=bn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),xf.setFromMatrixPosition(l.matrixWorld),e.position.copy(xf),Sf.copy(e.position),Sf.add(vf[t]),e.up.copy(yf[t]),e.lookAt(Sf),e.updateMatrixWorld(),n.makeTranslation(-xf.x,-xf.y,-xf.z),bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(bf,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Pi(i.x,i.y,{format:Kn,type:Nn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function wf(e,t){function n(){let t=!1,n=new Mi,r=null,i=new Mi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ti[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),N=ee>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Mi().fromArray(ie),P=new Mi().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),le(e.CULL_FACE),he(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let F={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(F[r],F[i],F[o],F[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(N&&e.lineWidth(t),k=t)}function be(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function xe(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+M-1),ne!==t&&(e.activeTexture(t),ne=t)}function I(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+M-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Ce(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function L(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function R(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Pe(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:I,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:ke,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:De,texStorage3D:Oe,texSubImage2D:L,texSubImage3D:Ee,compressedTexSubImage2D:R,compressedTexSubImage3D:z,scissor:Ne,viewport:Pe,reset:Le}}function Tf(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Jr(`canvas`)}function v(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Vr:xi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&ve(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[_n]:e.REPEAT,[vn]:e.CLAMP_TO_EDGE,[yn]:e.MIRRORED_REPEAT},ae={[bn]:e.NEAREST,[xn]:e.NEAREST_MIPMAP_NEAREST,[Sn]:e.NEAREST_MIPMAP_LINEAR,[Cn]:e.LINEAR,[wn]:e.LINEAR_MIPMAP_NEAREST,[Tn]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function P(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=xi.getPrimaries(xi.workingColorSpace),r=o.colorSpace===``?null:xi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ye(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);P(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Un,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&le(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Tl(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Tl(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=be(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=be(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xi.getPrimaries(xi.workingColorSpace),r=o.colorSpace===``?null:xi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ye(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);P(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Un,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function F(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&F(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),P(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),P(c,a),fe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),P(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&F(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Ef(e,t){function n(n,r=``){let i,a=xi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Df=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Of=`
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

}`,kf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pc({vertexShader:Df,fragmentShader:Of,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new is(new nc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Af=class extends ni{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new kf,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new Qc;T.viewport=new Mi;let E=new Qc;E.viewport=new Mi;let D=[T,E],O=new ul,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new pa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new pa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new pa,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Un:Hn,a=_.stencil?In:jn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Pi(d.textureWidth,d.textureHeight,{format:Vn,type:En,depthTexture:new Gs(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Pi(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ai*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Qc,o.layers.enable(n),o.viewport=new Mi,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new qs,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new Dl;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},jf=new Li,Mf=new G;Mf.set(-1,0,0,0,1,0,0,0,1);function Nf(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,lc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(jf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Mf),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Pf(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ff=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),If=null;function Lf(){return If===null&&(If=new ss(Ff,16,16,Kn,Nn),If.name=`DFG_LUT`,If.minFilter=Cn,If.magFilter=Cn,If.wrapS=vn,If.wrapT=vn,If.generateMipmaps=!1,If.needsUpdate=!0),If}var Rf=class{constructor(e={}){let{canvas:t=Yr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=En}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Jn,qn,Gn]),g=new Set([En,jn,kn,In,Pn,Fn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=zr;let j=0,M=0,N=null,ee=-1,te=null,ne=new Mi,re=new Mi,ie=null,ae=new K(0),oe=0,P=t.width,se=t.height,ce=1,le=null,ue=null,de=new Mi(0,0,P,se),fe=new Mi(0,0,P,se),pe=!1,me=new bs,F=new Ss,he=!1,ge=!1,_e=new Li,ve=new W,ye=new Mi,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return N===null?ce:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,R,z,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ke,!1),t.addEventListener(`webglcontextrestored`,qe,!1),t.addEventListener(`webglcontextcreationerror`,Je,!1),I===null){let t=`webgl2`;if(I=Ce(t,e),I===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}We()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ke,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),H(`WebGLRenderer: `+e.message),e}function We(){we=new ru(I),we.init(),Ve=new Ef(I,we),Te=new Ll(I,we,e,Ve),L=new wf(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new ou(I),R=new rf,z=new Tf(I,we,L,R,Te,Ve,Ee),De=new nu(T),Oe=new Ol(I),He=new Fl(I,Oe),ke=new iu(I,Oe,Ee,He),Ae=new cu(I,ke,Oe,He,Ee),Re=new su(I,Te,z),Fe=new Rl(R),je=new nf(T,De,we,Te,He,Fe),Me=new Nf(T,R),Ne=new cf,Pe=new hf(we),Le=new Pl(T,De,L,Ae,p,s),Ie=new Cf(T,Ae,Te),Ue=new Pf(I,Ee,Te,L),ze=new Il(I,we,Ee),Be=new au(I,we,Ee),Ee.programs=je.programs,T.capabilities=Te,T.extensions=we,T.properties=R,T.renderLists=Ne,T.shadowMap=Ie,T.state=L,T.info=Ee}m!==1009&&(w=new uu(m,t.width,t.height,o,r,i));let Ge=new Af(T,I);this.xr=Ge,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(P,se,!1))},this.getSize=function(e){return e.set(P,se)},this.setSize=function(e,n,r=!0){Ge.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(P=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(P*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){P=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.viewport(ne.copy(de).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),L.scissor(re.copy(fe).multiplyScalar(Se()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){L.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Le.getClearColor(),r=Le.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ke,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),Le.dispose(),Ne.dispose(),Pe.dispose(),z.dispose(),R.dispose(),De.dispose(),Ae.dispose(),ke.dispose(),He.dispose(),Ue.dispose(),je.dispose(),Ge.dispose(),Ge.removeEventListener(`sessionstart`,tt),Ge.removeEventListener(`sessionend`,nt),rt.stop()};function Ke(e){e.preventDefault(),Zr(`WebGLRenderer: Context Lost.`),E=!0}function qe(){Zr(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=Ie.enabled,n=Ie.autoUpdate,r=Ie.needsUpdate,i=Ie.type;We(),Ee.autoReset=e,Ie.enabled=t,Ie.autoUpdate=n,Ie.needsUpdate=r,Ie.type=i}function Je(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ye(e){let t=e.target;t.removeEventListener(`dispose`,Ye),Xe(t)}function Xe(e){Ze(e),R.remove(e)}function Ze(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){je.releaseProgram(e)}),e.isShaderMaterial&&je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=mt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;He.setup(i,r,s,n,c);let h,g=ze;if(c!==null&&(h=Oe.get(c),g=Be,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Oe.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Qe(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&Fe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ut(e,t,r),e.side=0,e.needsUpdate=!0,ut(e,t,r),e.side=2):ut(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Pe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,he=Fe.init(this.clippingPlanes,ge),he===!0&&Fe.setGlobalState(this.clippingPlanes,t),D!==null&&Ie.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Qe(o,n,t,e),r.add(o)}else Qe(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let $e=null;function et(e){$e&&$e(e)}function tt(){rt.stop()}function nt(){rt.start()}let rt=new Dl;rt.setAnimationLoop(et),typeof self<`u`&&rt.setContext(self),this.setAnimationLoop=function(e){$e=e,Ge.setAnimationLoop(e),e===null?rt.stop():rt.start()},Ge.addEventListener(`sessionstart`,tt),Ge.addEventListener(`sessionend`,nt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ge.enabled===!0&&Ge.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(t),t=Ge.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Pe.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?F.setFromArrayCamera(t):me.setFromProjectionMatrix(_e,Gr,t.reversedDepth),ge=this.localClippingEnabled,he=Fe.init(this.clippingPlanes,ge),b=Ne.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Ge.enabled===!0&&Ge.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&it(e,t,-1/0,T.sortObjects)}it(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),xe=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,xe&&Le.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&Fe.beginShadows();let i=x.state.shadowsArray;if(Ie.render(i,e,t),he===!0&&Fe.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ot(n,r,e,i[t]);xe&&Le.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];at(b,e,n,n.viewport)}}else r.length>0&&ot(n,r,e,t),xe&&Le.render(e),at(b,e,t)}N!==null&&M===0&&(z.updateMultisampleRenderTarget(N),z.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),He.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),he===!0&&Fe.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function it(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?F:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=Ae.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?F:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ae.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)it(i[e],t,n,r)}function at(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&Fe.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ne.copy(r)),i.length>0&&st(i,t,n),a.length>0&&st(a,t,n),o.length>0&&st(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function ot(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Pi(1,1,{generateMipmaps:!0,type:e?Nn:En,minFilter:Tn,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&Le.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&Fe.setGlobalState(T.clippingPlanes,r),st(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function st(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ct(o,t,n,s,l,c)}}function ct(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function lt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ut(e,t,n){t.isScene!==!0&&(t=be);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=je.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=De.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ye),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pt(e,s),d}else s.uniforms=je.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Fe.uniform),pt(e,s),r.needsLights=gt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=lt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dt(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ut(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ft(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=yd.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pt(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mt(e,t,n,r,i){t.isScene!==!0&&(t=be),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:xi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=De.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==te)){let t=e===te&&r.id===ee;Fe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Fe.numPlanes||v.numIntersection!==Fe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===lt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?dt(r,t,i,s,h):ut(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Re.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Lf()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ht(j,k),a&&r.fog===!0&&Me.refreshFogUniforms(j,a),Me.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}yd.upload(I,ft(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(yd.upload(I,ft(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ue.update(n,w),Ue.bind(n,w)}}return w}function ht(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function gt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,L.viewport(ne),L.scissor(re),L.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(de).multiplyScalar(ce).floor(),re.copy(fe).multiplyScalar(ce).floor(),ie=pe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ne),L.scissor(re),L.setScissorTest(ie),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function _t(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=_t(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,Ve.convert(c),Ve.convert(l),a)}finally{let e=N===null?null:R.get(N).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=_t(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,Ve.convert(l),Ve.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=N===null?null:R.get(N).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ei(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ve.convert(t.format),_=Ve.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),He.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Gr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xi._getDrawingBufferColorSpace(e),t.unpackColorSpace=xi._getUnpackColorSpace()}},zf={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Bf=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Vf=new rl(-1,1,1,-1,0,1),Hf=new class extends mo{constructor(){super(),this.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new q([0,2,0,0,2,0],2))}},Uf=class{constructor(e){this._mesh=new is(Hf,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vf)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Wf=class extends Bf{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pc?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=uc.clone(e.uniforms),this.material=new pc({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Uf(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Gf=class extends Bf{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Kf=class extends Bf{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},qf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new U);this._width=n.width,this._height=n.height,t=new Pi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wf(zf),this.copyPass.material.blending=0,this.timer=new dl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Gf!==void 0&&(r instanceof Gf?n=!0:r instanceof Kf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Jf=class extends Bf{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new K}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Yf={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Xf=class e extends Bf{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new U(256,256):new U(e.x,e.y),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Pi(i,a,{type:Nn,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Pi(i,a,{type:Nn,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Pi(i,a,{type:Nn,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Yf;this.highPassUniforms=uc.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pc({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=uc.clone(zf.uniforms),this.blendMaterial=new pc({uniforms:this.copyUniforms,vertexShader:zf.vertexShader,fragmentShader:zf.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new Ko,this._fsQuad=new Uf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new pc({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new U(.5,.5)},direction:{value:new U(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new pc({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Xf.BlurDirectionX=new U(1,0),Xf.BlurDirectionY=new U(0,1);var Zf={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Qf=class extends Bf{constructor(){super(),this.isOutputPass=!0,this.uniforms=uc.clone(Zf.uniforms),this.material=new mc({name:Zf.name,uniforms:this.uniforms,vertexShader:Zf.vertexShader,fragmentShader:Zf.fragmentShader}),this._fsQuad=new Uf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xi.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function $f(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new mo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ep(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ep(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ep(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new $a(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function tp(e,t){let n=document.createElement(`canvas`);return n.width=n.height=e,t(n.getContext(`2d`),e),n}function np(e,t=!0,n=!0){let r=new Ws(e);return t&&(r.wrapS=r.wrapT=_n),r.anisotropy=8,n&&(r.colorSpace=zr),r}var rp=e=>{let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)};function ip(e,t,n,r,i,a,o){for(let s=0;s<r;s++){let r=i+n()*(a-i);e.fillStyle=`rgba(${r},${r},${r},${o})`,e.fillRect(n()*t,n()*t,1+n()*2,1+n()*2)}}function ap(e,t=3.2){let n=e.width,r=e.getContext(`2d`).getImageData(0,0,n,n).data,i=document.createElement(`canvas`);i.width=i.height=n;let a=i.getContext(`2d`),o=a.createImageData(n,n),s=o.data,c=new Float32Array(n*n);for(let e=0;e<n*n;e++)c[e]=(r[e*4]*.3+r[e*4+1]*.6+r[e*4+2]*.1)/255;for(let e=0;e<n;e++)for(let r=0;r<n;r++){let i=c[e*n+(r+n-1)%n],a=c[e*n+(r+1)%n],o=c[(e+n-1)%n*n+r],l=c[(e+1)%n*n+r],u=(i-a)*t,d=(l-o)*t,f=1/Math.hypot(u,d,1),p=(e*n+r)*4;s[p]=(u*f*.5+.5)*255,s[p+1]=(d*f*.5+.5)*255,s[p+2]=f*255,s[p+3]=255}return a.putImageData(o,0,0),np(i,!0,!1)}function op(){let e={},t=(t,n,r)=>(e[t]=np(n),e[t+`N`]=ap(n,r),e[t]);t(`asphalt`,tp(512,(e,t)=>{let n=rp(7);e.fillStyle=`#3a3d44`,e.fillRect(0,0,t,t),ip(e,t,n,9e3,30,110,.35),e.strokeStyle=`rgba(10,10,12,.5)`,e.lineWidth=1.2;for(let r=0;r<9;r++){e.beginPath();let r=n()*t,i=n()*t;e.moveTo(r,i);for(let t=0;t<7;t++)r+=(n()-.5)*90,i+=(n()-.5)*90,e.lineTo(r,i);e.stroke()}for(let r=0;r<14;r++){let r=n()*t,i=n()*t,a=30+n()*80,o=e.createRadialGradient(r,i,2,r,i,a);o.addColorStop(0,`rgba(8,9,12,.5)`),o.addColorStop(1,`rgba(8,9,12,0)`),e.fillStyle=o,e.fillRect(r-a,i-a,a*2,a*2)}})),e.asphaltRough=np(tp(512,(e,t)=>{let n=rp(11);e.fillStyle=`#9a9a9a`,e.fillRect(0,0,t,t);for(let r=0;r<26;r++){let r=n()*t,i=n()*t,a=25+n()*90,o=e.createRadialGradient(r,i,2,r,i,a);o.addColorStop(0,`rgba(20,20,20,.95)`),o.addColorStop(.7,`rgba(30,30,30,.6)`),o.addColorStop(1,`rgba(60,60,60,0)`),e.fillStyle=o,e.fillRect(r-a,i-a,a*2,a*2)}ip(e,t,n,3e3,60,200,.25)}),!0,!1),t(`concrete`,tp(256,(e,t)=>{let n=rp(3);e.fillStyle=`#6d6f73`,e.fillRect(0,0,t,t),ip(e,t,n,3500,70,150,.3),e.strokeStyle=`rgba(20,20,22,.7)`,e.lineWidth=2,e.strokeRect(1,1,t-2,t-2),e.beginPath(),e.moveTo(t/2,0),e.lineTo(t/2,t),e.stroke()})),t(`brick`,tp(256,(e,t)=>{let n=rp(5);e.fillStyle=`#2b2422`,e.fillRect(0,0,t,t);for(let r=0;r<t;r+=16)for(let i=-40;i<t;i+=40){let t=r/16%2?20:0,a=.8+n()*.4;e.fillStyle=`rgb(${110*a|0},${72*a|0},${58*a|0})`,e.fillRect(i+t+1.5,r+1.5,37,13)}ip(e,t,n,2500,20,90,.25);let r=e.createLinearGradient(0,0,0,t);r.addColorStop(0,`rgba(0,0,0,0)`),r.addColorStop(1,`rgba(0,0,0,.45)`),e.fillStyle=r,e.fillRect(0,0,t,t)})),t(`plaster`,tp(256,(e,t)=>{let n=rp(9);e.fillStyle=`#8b877f`,e.fillRect(0,0,t,t),ip(e,t,n,5e3,80,170,.25);for(let r=0;r<12;r++){e.fillStyle=`rgba(30,26,22,.18)`;let r=n()*t;e.fillRect(r,n()*t*.3,3+n()*8,t)}e.fillStyle=`rgba(15,12,10,.55)`,e.fillRect(0,t-26,t,26)})),t(`floor`,tp(256,(e,t)=>{let n=rp(13);e.fillStyle=`#5a4a3a`,e.fillRect(0,0,t,t);for(let r=0;r<t;r+=32){let i=.8+n()*.4;e.fillStyle=`rgb(${96*i|0},${76*i|0},${56*i|0})`,e.fillRect(0,r+1,t,30),e.fillStyle=`rgba(0,0,0,.35)`,e.fillRect(n()*t|0,r,2,32)}ip(e,t,n,2e3,20,80,.2)})),t(`tile`,tp(256,(e,t)=>{let n=rp(29);e.fillStyle=`#23262a`,e.fillRect(0,0,t,t);for(let t=0;t<4;t++)for(let r=0;r<4;r++){let i=((r+t)%2?150:205)*(.9+n()*.15);e.fillStyle=`rgb(${i|0},${i*1.02|0},${i*1.04|0})`,e.fillRect(r*64+1.5,t*64+1.5,61,61)}ip(e,t,n,1500,40,120,.15);for(let r=0;r<5;r++){let r=n()*t,i=n()*t,a=20+n()*50,o=e.createRadialGradient(r,i,2,r,i,a);o.addColorStop(0,`rgba(40,20,10,.35)`),o.addColorStop(1,`rgba(40,20,10,0)`),e.fillStyle=o,e.fillRect(r-a,i-a,a*2,a*2)}})),t(`roof`,tp(128,(e,t)=>{let n=rp(17);e.fillStyle=`#1d1f24`,e.fillRect(0,0,t,t),ip(e,t,n,2500,20,70,.4)})),t(`metal`,tp(128,(e,t)=>{e.fillStyle=`#9aa0a8`,e.fillRect(0,0,t,t);for(let n=0;n<t;n+=16)e.fillStyle=`rgba(0,0,0,.28)`,e.fillRect(n,0,6,t),e.fillStyle=`rgba(255,255,255,.12)`,e.fillRect(n+8,0,3,t)}));let n=(e,t,n)=>{let r=tp(512,(n,r)=>{let i=rp(e),a=r/4;n.fillStyle=t,n.fillRect(0,0,r,r),ip(n,r,i,5e3,20,90,.18);for(let e=0;e<4;e++)for(let t=0;t<4;t++)n.fillStyle=`#0a0d14`,n.fillRect(t*a+a*.2,e*a+a*.22,a*.6,a*.56),n.fillStyle=`rgba(120,150,200,.10)`,n.fillRect(t*a+a*.2,e*a+a*.22,a*.6,a*.12),n.fillStyle=`rgba(0,0,0,.4)`,n.fillRect(t*a+a*.16,e*a+a*.8,a*.68,a*.05)}),i=tp(512,(t,r)=>{let i=rp(e+1),a=r/4;t.fillStyle=`#000`,t.fillRect(0,0,r,r);for(let e=0;e<4;e++)for(let r=0;r<4;r++)i()<n&&(t.fillStyle=i()<.8?`rgb(${230+i()*25|0},${150+i()*50|0},${70+i()*40|0})`:`rgb(140,190,255)`,t.fillRect(r*a+a*.2,e*a+a*.22,a*.6,a*.56),t.fillStyle=`rgba(0,0,0,.55)`,t.fillRect(r*a+a*.2,e*a+a*.22+a*(.2+i()*.3),a*.6,a*.1),t.fillRect(r*a+a*.49,e*a+a*.22,a*.03,a*.56))});return{map:np(r),emissiveMap:np(i)}};return e.facades=[n(21,`#3a3431`,.22),n(37,`#2f3640`,.3),n(53,`#403a33`,0)],e.glow=np(tp(128,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(255,255,255,.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)}),!1),e.hazard=np(tp(128,(e,t)=>{e.clearRect(0,0,t,t),e.fillStyle=`rgba(255,60,40,.20)`,e.fillRect(0,0,t,t),e.strokeStyle=`rgba(255,70,50,.95)`,e.lineWidth=14;for(let n=-t;n<t*2;n+=44)e.beginPath(),e.moveTo(n,t),e.lineTo(n+t,0),e.stroke();e.fillStyle=`rgba(255,120,90,1)`,e.fillRect(0,0,t,5),e.fillRect(0,t-5,t,5)})),e.pad=np(tp(256,(e,t)=>{e.clearRect(0,0,t,t),e.strokeStyle=`#fff`,e.lineWidth=10,e.beginPath(),e.arc(t/2,t/2,t/2-10,0,7),e.stroke(),e.setLineDash([18,14]),e.lineWidth=5,e.beginPath(),e.arc(t/2,t/2,t/2-34,0,7),e.stroke()}),!1),e}var sp=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}box(e,t,n,r,i,a,o={}){let s=o.uv||3,c=o.color||[1,1,1],l=r/2,u=i/2,d=a/2,f=[];o.sides!==!1&&f.push([[1,0,0],[0,0,-1],[0,1,0],l,d,u],[[-1,0,0],[0,0,1],[0,1,0],l,d,u],[[0,0,1],[1,0,0],[0,1,0],d,l,u],[[0,0,-1],[-1,0,0],[0,1,0],d,l,u]),o.top!==!1&&f.push([[0,1,0],[1,0,0],[0,0,-1],u,l,d]),o.bottom&&f.push([[0,-1,0],[1,0,0],[0,0,1],u,l,d]);for(let[r,i,a,l,u,d]of f){let f=this.p.length/3,p=e+r[0]*l,m=t+r[1]*l,h=n+r[2]*l;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])this.p.push(p+i[0]*u*e+a[0]*d*t,m+i[1]*u*e+a[1]*d*t,h+i[2]*u*e+a[2]*d*t),this.n.push(r[0],r[1],r[2]),this.u.push((e+1)*u/s,(t+1)*d/s+(o.v0||0)),this.c.push(c[0],c[1],c[2]);this.i.push(f,f+1,f+2,f,f+2,f+3)}return this}geometry(){let e=new mo;return e.setAttribute(`position`,new q(this.p,3)),e.setAttribute(`normal`,new q(this.n,3)),e.setAttribute(`uv`,new q(this.u,2)),e.setAttribute(`color`,new q(this.c,3)),e.setIndex(this.i),e}mesh(e,t=!0){let n=new is(this.geometry(),e);return n.castShadow=t,n.receiveShadow=!0,n.frustumCulled=!1,n}get empty(){return this.i.length===0}},cp=new Ys(.5,1,5,12);cp.scale(1,.5,1),cp.translate(0,-.5,0);var lp=new tc([[0,0],[.4,0],[.42,.18],[.47,.5],[.5,.74],[.44,.9],[.22,.98],[.16,1.06]].map(e=>new U(e[0],e[1])),16),up=new rc(.5,18,14),Y={box:new Js(1,1,1),limb:cp,chest:lp,head:up,ball:new rc(.5,14,10),rod:new Zs(.5,.5,1,10),ring:new ic(.5,.035,6,32),cone:new Qs(.5,1,10),hair:new rc(.5,16,8,0,Math.PI*2,0,Math.PI*.55)},dp=new Map,X=(e,t={})=>{let n=`l`+e+JSON.stringify(t);if(dp.has(n))return dp.get(n);let r=new K(t.rim||(t.emissive&&t.emissive!==`#000000`?t.emissive:`#7fa2e8`)),i=t.rimK??.3,a={...t};delete a.rim,delete a.rimK;let o=new hc({color:e,roughness:.82,metalness:0,...a});return o.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight += vec3(${r.r.toFixed(3)}, ${r.g.toFixed(3)}, ${r.b.toFixed(3)}) * ${i.toFixed(3)} * pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 3.4);\n#include <opaque_fragment>`)},o.customProgramCacheKey=()=>`rim`+r.getHexString()+i,dp.set(n,o),o},fp=(e,t=2.2)=>{let n=`g`+e+t;return dp.has(n)||dp.set(n,new Ko({color:new K(e).multiplyScalar(t)})),dp.get(n)};function Z(e,t,n,r,i,a,o=0,s=0,c=0,l=!0){let u=new is(t,n);return u.scale.set(r,i,a),u.position.set(o,s,c),u.castShadow=l,e.add(u),u}function pp(e){let t=new da,n=new da,r=new da,i=new da,a=e.bulk||1,o=[],s=e.shoe||X(`#15161a`);t.add(n),n.position.y=.93,Z(n,Y.ball,e.bottom,.4*a,.3,.3*a,0,-.02,0),e.belt&&Z(n,Y.rod,e.belt,.39*a,.05,.29*a,0,.09,0),n.add(r),r.position.y=.06,Z(r,Y.chest,e.top,.46*a,.56,.31*a*(e.belly||1));for(let t of[-1,1])Z(r,Y.ball,e.sleeve||e.top,.19,.18,.19,t*.235*a,.47,0);if(r.add(i),i.position.y=.57,o.push(Z(i,Y.rod,e.skin,.1,.1,.1,0,.02,0)),o.push(Z(i,Y.head,e.skin,.215,.26*(e.long||1),.235,0,.19+((e.long||1)-1)*.1,0)),o.push(Z(i,Y.box,e.skin,.035,.05,.04,0,.17,-.118)),e.hair&&Z(i,Y.hair,e.hair,.235,.27,.255,0,.2,.012),e.eyes)for(let t of[-1,1])Z(i,Y.ball,e.eyes,.042,.03,.03,t*.05,.215,-.105,!1);for(let t of[-1,1])o.push(Z(i,Y.ball,e.skin,.03,.06,.045,t*.108,.19,.01,!1));if(e.face){let t=X(`#1a1412`),n=X(`#e8e4dc`);for(let r of[-1,1])Z(i,Y.ball,n,.045,.03,.02,r*.048,.215,-.104,!1),Z(i,Y.ball,t,.022,.024,.014,r*.048,.214,-.113,!1),Z(i,Y.box,e.hair||t,.05,.012,.02,r*.048,.243,-.108,!1).rotation.z=r*-.12;Z(i,Y.box,X(`#5a2a26`),.06,.012,.02,0,.125,-.107,!1)}e.maw&&(Z(i,Y.box,X(`#120606`),.075,.07,.03,0,.115,-.105,!1),Z(i,Y.ball,X(`#5a0c0a`),.11,.07,.05,.01,.09,-.09,!1));let c=t=>{let n=new da,i=new da;return n.position.set(t*.255*a,.47,0),r.add(n),Z(n,Y.limb,e.sleeve||e.top,.125,.31,.125),n.add(i),i.position.y=-.29,o.push(Z(i,Y.limb,e.fore||e.skin,.1,.27,.1),Z(i,Y.ball,e.hand||e.skin,.095,.12,.075,0,-.31,0)),e.cuff&&Z(i,Y.rod,e.cuff,.115,.05,.115,0,-.24,0),[n,i]},l=t=>{let r=new da,i=new da;return r.position.set(t*.105*a,-.05,0),n.add(r),Z(r,Y.limb,e.bottom,.17,.46,.18),r.add(i),i.position.y=-.43,Z(i,Y.limb,e.bottom,.125,.4,.13),Z(i,Y.ball,s,.135,.11,.3,0,-.415,-.055),Z(i,Y.rod,s,.15,.14,.15,0,-.33,0),Z(i,Y.box,X(`#0a0a0c`),.135,.025,.3,0,-.465,-.055),e.pads&&Z(i,Y.ball,e.pads,.15,.16,.12,0,-.02,-.05),[r,i]},[u,d]=c(-1),[f,p]=c(1),[m,h]=l(-1),[g,_]=l(1),v=new Xs(.55,16);v.rotateX(-Math.PI/2);let y=new is(v,hp());return y.position.y=.1,y.renderOrder=1,t.add(y),t.scale.setScalar(e.scale||1),{root:t,body:n,torso:r,head:i,armL:u,armR:f,foreL:d,foreR:p,legL:m,legR:g,shinL:h,shinR:_,skinned:o,blob:y,phase:0,px:null,pz:0,speed:0,spec:e,flash:!1}}var mp=null;function hp(){if(mp)return mp;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,2,32,32,32);return n.addColorStop(0,`rgba(0,0,0,.75)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),mp=new Ko({map:new Ws(e),transparent:!0,depthWrite:!1})}function gp(e,t,n,r,i=2.4){e.px===null&&(e.px=t,e.pz=n);let a=Math.hypot(t-e.px,n-e.pz);return e.px=t,e.pz=n,a<6&&(e.phase+=a*i/(e.spec.scale||1),e.speed+=((r>0?a/r:0)-e.speed)*Math.min(1,r*10)),e.speed}var _p=(e,t,n)=>Math.max(t,Math.min(n,e));function vp(e,t){let n=t.t||0,r=t.dt??.016,i=e.speed,a=_p(i/1.1,0,1),o=_p((i-2.5)/3,0,1),s=e.phase,c=Math.sin(s),l=Math.cos(s),u=t.seed||0,d=1-a,f=a*(.5+.45*o),p=e=>-(Math.max(0,Math.sin(e-1.1))*f*(1.5+o*.7)),m={hip:-.03*a*(.5+.5*Math.cos(s*2))+Math.sin(n*1.5+u)*.006,by:-c*f*.14,bz:l*.035*a+Math.sin(n*.45+u*1.7)*.02*d,tx:Math.sin(n*1.5+u)*.012,ty:c*f*.3,tz:-l*.03*a,hy:-c*f*.14+Math.sin(n*.31+u*2.3)*.22*d,lL:c*f,lR:-c*f,sL:p(s),sR:p(s+Math.PI),aL:-c*f*.85+Math.sin(n*.9+u)*.03*d,aR:c*f*.85-Math.sin(n*.8+u)*.03*d,fL:Math.max(0,-c)*f*.5,fR:Math.max(0,c)*f*.5},h={bx:0,by:0,bz:0,hip:.93-o*.03,tx:-.04-.24*o,ty:0,tz:0,hx:.04*o,hy:0,hz:0,lL:0,lR:0,sL:-.08,sR:-.08,aL:0,aR:0,aLz:.07,aRz:-.07,fL:.18+a*.3+o*.75,fR:.18+a*.3+o*.75},g=t.style||`human`,_=(e,t)=>{for(let n of e)m[n]*=t},v=13;if(g===`human`){if(t.downed){let e=Math.sin(n*2.2+u)*(.25+a*.5);_([`lL`,`lR`,`sL`,`sR`,`aL`,`aR`,`ty`,`by`,`hy`,`fL`,`fR`,`bz`,`hip`],0),Object.assign(h,{bx:-1.42,hip:.2,hx:.75,aL:2.7+e,aR:2.7-e,fL:.5+e*.6,fR:.5-e*.6,aLz:.35,aRz:-.35,lL:.08+e*.12,lR:.08-e*.12,sL:-.15,sR:-.25,tx:.12,bz:e*.08})}else{if(t.crouch&&(Object.assign(h,{hip:.6,lL:1.05,lR:.75,sL:-1.75,sR:-1.9,tx:-.5,hx:.35}),_([`lL`,`lR`],.6),_([`sL`,`sR`],.3)),t.carry?(Object.assign(h,{aL:.75,aR:.75,fL:.95,fR:.95,aLz:-.2,aRz:.2}),_([`aL`,`aR`,`fL`,`fR`],.1)):t.aim?(Object.assign(h,{aR:1.45-h.tx,fR:.08,aRz:.12,aL:1.2-h.tx,fL:.5,aLz:-.55,hx:-.05}),_([`aL`,`aR`,`fL`,`fR`,`ty`],.1)):t.gun&&(Object.assign(h,{aR:.55,fR:.95,aL:.65,fL:1.1,aLz:-.42,aRz:.05}),_([`aL`,`aR`],.3),_([`fL`,`fR`],0)),t.work){let e=Math.sin(n*9+u)*.12;Object.assign(h,{aL:1.25+e,aR:1.15-e,fL:.7-e,fR:.8+e,aLz:-.15,aRz:.15,tx:-.32,hx:.25,hip:.86,lL:.25,lR:-.1,sL:-.4,sR:-.25})}if(t.hands&&(Object.assign(h,{aL:2.9,aR:2.9,fL:.25,fR:.25,aLz:.45,aRz:-.45}),_([`aL`,`aR`,`fL`,`fR`],0)),t.swingQ>0){let e=t.swingQ;if(v=34,_([`aR`,`fR`,`ty`],0),e<.35){let t=e/.35;Object.assign(h,{aR:.4+2.5*t,aRz:-.55*t,fR:1,ty:-.6*t,tx:h.tx+.06*t})}else{let t=Math.min(1,(e-.35)/.22);Object.assign(h,{aR:2.9-2.7*t,aRz:-.55+1*t,fR:1-.8*t,ty:-.6+1.35*t,tx:h.tx-.3*t,lL:h.lL+.3*t,hip:h.hip-.05*t})}}t.recoil>0&&(h.aR+=.42*t.recoil,h.aL+=.3*t.recoil,h.tx+=.1*t.recoil,h.hx-=.08*t.recoil,v=40),t.cower&&Object.assign(h,{aL:2.5,aR:2.5,fL:1.9,fR:1.9,aLz:-.3,aRz:.3,hx:.5,tx:h.tx-.2}),t.panic&&Object.assign(h,{aL:2.4+Math.sin(n*17)*.5,aR:2.4+Math.cos(n*15)*.5,aLz:.5,aRz:-.5}),t.cough&&(Object.assign(h,{tx:-.5+Math.abs(Math.sin(n*9))*.25,aR:1.7,fR:2,aRz:.5,hx:.3}),v=30)}}else if(g===`dormant`)Object.assign(h,{tx:-.55,hx:.6,hz:.2,aL:.12,aR:.05,fL:.1,fR:.1,bz:Math.sin(n*1.1+u)*.07,tz:Math.sin(n*.7+u*2)*.05,lL:.05,lR:-.05,sL:-.1,sR:-.1,ty:Math.sin(n*.23+u)*.12}),_([`hy`],.2),Math.sin(n*.37+u*5)>.96&&(h.hz=-.35);else if(g===`walker`)Object.assign(h,{tx:-.36,tz:.1,hx:.2,hz:.3+Math.sin(n*.8+u)*.12,aL:1.3+Math.sin(n*1.7+u)*.12,aR:1+Math.sin(n*1.3+u*3)*.15,fL:.25,fR:.5,aLz:-.12,aRz:.1}),m.lR*=.45,m.sR*=.2,m.bz=c*.09,m.tz=Math.sin(s*.5)*.08,_([`aL`,`aR`,`fL`,`fR`],.25),m.hip-=Math.max(0,c)*.04*a;else if(g===`runner`||g===`courier`)f=Math.max(f,a*.95),m.lL=c*f,m.lR=-c*f,h.tx=g===`courier`?-.38:-.62,h.hx=.45,g===`runner`&&(Object.assign(h,{aL:-.7,aR:-.7,aLz:.45,aRz:-.45,fL:.3,fR:.3,hz:Math.sin(n*9+u)*.15}),m.aL=c*.5,m.aR=-c*.5,m.tz=c*.1);else if(g===`lurker`)Object.assign(h,{bx:-1.2,hip:.5,hx:1,aL:1.2,aR:1.2,fL:.15,fR:.15,aLz:.25,aRz:-.25,lL:1.5,lR:1.5,sL:-1.7,sR:-1.7,tx:.05}),m.aL=c*.6,m.aR=-c*.6,m.lL=-c*.5,m.lR=c*.5,m.sL=m.sR=0,m.bz=c*.05,m.ty=c*.2,m.by=0,m.fL=m.fR=0,h.hz=Math.sin(n*2+u)*.2;else if(g===`bloat`)Object.assign(h,{tx:.1,aLz:.75,aRz:-.75,aL:.1,aR:.1,fL:.3,fR:.3,hx:-.1}),m.bz=c*.13,_([`lL`,`lR`,`aL`,`aR`],.5),m.tx+=Math.sin(n*2.2+u)*.03;else if(g===`warden`)Object.assign(h,{tx:-.08,aL:1.25,fL:.5,aLz:-.3,aR:.5,fR:1.3,aRz:-.1}),_([`lL`,`lR`],.7),_([`aL`,`fL`,`fR`,`ty`],.1),m.aR=c*.15;else if(g===`siren`){let e=+!!t.awake;Object.assign(h,{tx:.12*e-.1*(1-e),hx:-.55*e+.4*(1-e),aL:-.25*e,aR:-.25*e,aLz:.5*e+.08,aRz:-.5*e-.08,fL:.1,fR:.1,bz:Math.sin(n*1.4+u)*.04}),_([`lL`,`lR`,`aL`,`aR`,`ty`],.4),e&&(m.hip+=Math.sin(n*31)*.004,h.hz=Math.sin(n*23)*.04)}else g===`jammer`&&(Object.assign(h,{tx:-.3,hx:.25,aL:.15,aR:.15,aLz:.25,aRz:-.25,fL:.2,fR:.2}),m.aL=c*.2,m.aR=-c*.2,m.bz=c*.07);if(t.windup&&(Object.assign(h,{aL:2.5,aR:2.5,fL:.5,fR:.5,aLz:.3,aRz:-.3}),g!==`lurker`&&(h.tx=.18),_([`aL`,`aR`,`fL`,`fR`],0),v=22),t.lunge>0){let e=t.lunge;h.aL=h.aR=.5+(1-e)*.3,h.fL=h.fR=.2,g!==`lurker`&&(h.tx=-.75*e+h.tx*(1-e)),_([`aL`,`aR`],0),v=40}if(t.flinch>0){let e=t.flinch;h.tx+=.55*e,h.hx-=.5*e,h.ty+=.4*e*(u%2?1:-1),h.aL-=.6*e,h.aR-=.4*e,v=40}let y=e.cur||={...h},b=t.snap?1:1-Math.exp(-r*v);for(let e in h)y[e]+=(h[e]-y[e])*b;e.body.position.y=y.hip+m.hip,e.body.rotation.set(y.bx,y.by+m.by,y.bz+m.bz),e.torso.rotation.set(y.tx+m.tx,y.ty+m.ty,y.tz+m.tz),e.head.rotation.set(y.hx,y.hy+m.hy,y.hz),e.legL.rotation.x=y.lL+m.lL,e.legR.rotation.x=y.lR+m.lR,e.shinL.rotation.x=Math.min(0,y.sL+m.sL),e.shinR.rotation.x=Math.min(0,y.sR+m.sR),e.armL.rotation.set(y.aL+m.aL,0,y.aLz),e.armR.rotation.set(y.aR+m.aR,0,y.aRz),e.foreL.rotation.x=Math.max(0,y.fL+m.fL),e.foreR.rotation.x=Math.max(0,y.fR+m.fR)}function yp(e,t){if(e.flash!==t){e.flash=t;for(let n of e.skinned)t?(n.userData.mat=n.material,n.material=X(`#ff3a24`,{emissive:`#c01808`})):n.material=n.userData.mat}}var bp=[`#3b4252`,`#4a3f35`,`#2f4a3f`,`#4a2f38`,`#35405a`,`#514a3a`],xp=[`#c99a7a`,`#8a5f45`,`#e0b89a`,`#6b4630`,`#d4a585`];function Sp(e,t=0){let n=fp(e,1.5),r=X(bp[t%bp.length]),i=pp({skin:X(xp[t%xp.length]),top:r,bottom:X(`#2b2f3a`),fore:r,shoe:X(`#16171c`),belt:X(`#101114`),face:!0,hand:X(`#1c1d22`),cuff:X(`#101114`),pads:X(`#17181c`),hair:X([`#2a1e16`,`#6b5a48`,`#101010`,`#8a5a2a`][t%4])}),a=X(`#3a3d33`),o=X(`#15161a`);Z(i.torso,Y.box,o,.018,.4,.02,0,.3,-.158);for(let e of[-1,1])Z(i.torso,Y.box,a,.11,.12,.06,e*.1,.16,-.165),Z(i.body,Y.box,a,.07,.13,.12,e*.2,.03,-.02);Z(i.legR,Y.box,o,.06,.2,.12,.1,-.2,0),Z(i.torso,Y.rod,X([`#5a5a3a`,`#3a4a5a`,`#5a3a3a`][t%3]),.13,.4,.13,0,.58,.2).rotation.z=Math.PI/2,Z(i.torso,Y.rod,X(bp[(t+2)%bp.length]),.2,.09,.2,0,.55,.01);for(let e of[-1,1])Z(i.torso,Y.box,X(`#101114`),.05,.46,.3,e*.12,.3,.02);Z(i.head,Y.hair,X(e,{emissive:e,emissiveIntensity:.12,rim:e}),.245,.27,.265,0,.225,.012),Z(i.head,Y.rod,X(e,{emissive:e,emissiveIntensity:.12}),.243,.05,.262,0,.262,.012),Z(i.torso,Y.limb,X(`#22252c`),.34,.5,.2,0,.55,.2),Z(i.torso,Y.box,X(`#2c3038`),.2,.14,.06,0,.2,.3),Z(i.torso,Y.box,n,.22,.035,.02,0,.44,.305,!1),Z(i.torso,Y.box,n,.035,.16,.02,0,.36,.305,!1);for(let e of[i.armL,i.armR])Z(e,Y.rod,n,.135,.05,.135,0,-.14,0,!1);let s=new da;s.position.y=-.34,i.foreR.add(s);let c=new da;Z(c,Y.rod,X(`#b08a5a`),.07,.8,.07,0,0,-.33).rotation.x=Math.PI/2,s.add(c);let l=new da;Z(l,Y.box,X(`#16181c`),.05,.07,.26,0,0,-.12),Z(l,Y.box,X(`#16181c`),.05,.14,.07,0,-.06,0),l.rotation.x=-1.45,s.add(l);let u=new da;Z(u,Y.box,X(`#16181c`),.06,.09,.85,0,0,-.3),Z(u,Y.box,X(`#3a2c1e`),.06,.13,.28,0,-.03,.2),u.rotation.x=-1.45,s.add(u);let d=new da;d.position.set(0,.2,-.36),i.torso.add(d);let f=Z(d,Y.box,X(`#b3261e`,{emissive:`#ff2a1a`,emissiveIntensity:.5}),.3,.38,.18),p=Z(d,Y.box,X(`#1e5fb3`,{emissive:`#2aa0ff`,emissiveIntensity:.6}),.34,.24,.2),m=Z(i.torso,Y.box,fp(`#fff1cf`,1.3),.06,.04,.04,.12,.42,-.17,!1);return Object.assign(i,{bat:c,pistol:l,rifle:u,fuel:f,battery:p,lamp:m}),i}function Cp(e,t){let n=t.slot===1&&t.gun,r=!!(t.heavy||t.keys&&t.keys.length),i=t.state===`downed`;e.bat.visible=!n&&!r&&!i,e.pistol.visible=n===`pistol`&&!r&&!i,e.rifle.visible=n===`rifle`&&!r&&!i;let a=r&&t.keys&&t.keys[0];return e.fuel.visible=r&&a!==`battery`,e.battery.visible=r&&a===`battery`,e.lamp.visible=!!t.light,{downed:i,crouch:t.mode===`crouch`,hands:!!t.hands,carry:r,gun:!!n,aim:!!n&&!!t.aiming,work:!!t.act&&!i}}function wp(e){let t=e.tier===`critical`,n=e.id||0,r=pp({skin:X(xp[(n+2)%xp.length]),top:X(t?`#d8c21e`:[`#b9b2a0`,`#7d8ea8`,`#a87d86`][n%3],t?{emissive:`#d8c21e`,emissiveIntensity:.25}:{}),bottom:X(t?`#2a3140`:`#4a4338`),hair:X([`#2a1e16`,`#6b5a48`,`#101010`][n%3]),scale:.96,face:!0,belt:X(`#1a1a1a`)});if(t)for(let e of[.16,.36])Z(r.torso,Y.rod,fp(`#f4f7ff`,1.6),.47,.035,.32,0,e,0,!1);return r}var Tp=[`walker`,`runner`,`siren`,`jammer`,`courier`,`lurker`,`bloat`,`warden`],Ep={2:`#ff5ad1`,3:`#4dd2ff`,4:`#ffe14a`,5:`#b48cff`,6:`#b6d94a`,7:`#c9d2e2`},Dp=[`#4d5a4a`,`#5a4d4a`,`#3f4856`,`#57503c`,`#4a3d4f`,`#3d4f4c`];function Op(e,t=0){let n=X(`#7f9482`,{emissive:`#263a2a`}),r=X(`#1a1c20`);if(e===0)return kp(pp({maw:!0,hand:X(`#4a1512`),skin:n,top:X(Dp[t%Dp.length]),bottom:X(Dp[(t*7+3)%Dp.length]),eyes:fp(`#cfe8c0`,.9),hair:t%3?X(`#22201c`):null,scale:.94+t%5*.03,bulk:.95+t%4*.05}),t);if(e===1)return kp(pp({maw:!0,hand:X(`#7a1410`),skin:X(`#d9c3b8`,{emissive:`#4a211c`}),top:X(`#6e2420`,{emissive:`#2a0806`}),bottom:X(`#2b2326`),fore:X(`#8a1f1a`),eyes:fp(`#ff3020`,3),scale:1,bulk:.88}),t+3);if(e===2){let e=pp({skin:X(`#e9dfe6`,{emissive:`#ff5ad1`,emissiveIntensity:.12}),top:X(`#b9a9b8`),bottom:X(`#8f8090`),eyes:fp(`#ff5ad1`,3),scale:1.22,bulk:.78,long:1.35});return Z(e.head,Y.ball,fp(`#ff5ad1`,3),.13,.16,.13,0,0,-.05,!1),Z(e.head,Y.box,fp(`#ff5ad1`,3.5),.1,.13,.04,0,.11,-.125,!1),e.rings=[0,1,2].map(()=>{let t=new is(Y.ring,new Ko({color:new K(`#ff5ad1`).multiplyScalar(2.5),transparent:!0,depthWrite:!1}));return t.position.y=1.72,e.root.add(t),t}),e}if(e===3){let e=pp({skin:X(`#7f9aa8`,{emissive:`#1d5a70`}),top:X(`#3a4f5c`,{emissive:`#4dd2ff`,emissiveIntensity:.16}),bottom:X(`#2a363e`),eyes:fp(`#4dd2ff`,2.5),scale:1.12,bulk:1.35});return Z(e.torso,Y.box,r,.52,.5,.26,0,.3,.26),e.tips=[[-.18,1],[.02,1.35],[.2,.85]].map(([t,n])=>(Z(e.torso,Y.rod,r,.025,n,.025,t,.5+n/2,.3),Z(e.torso,Y.ball,fp(`#4dd2ff`,3.5),.08,.08,.08,t,.52+n,.3,!1))),Z(e.torso,Y.box,fp(`#4dd2ff`,2),.4,.04,.02,0,.36,.395,!1),e}if(e===4){let e=pp({skin:X(`#d8cfae`,{emissive:`#5a4a10`}),top:X(`#3a3a34`,{emissive:`#ffe14a`,emissiveIntensity:.1}),bottom:X(`#2a2a26`),eyes:fp(`#ffe14a`,2.5),scale:1.04,bulk:.82});Z(e.torso,Y.box,X(`#e8c81e`,{emissive:`#ffe14a`,emissiveIntensity:.7}),.34,.3,.2,.2,.06,.16);let t=Z(e.torso,Y.box,fp(`#ffe14a`,2),.06,.66,.34,0,.3,0,!1);return t.rotation.z=.7,e}if(e===5)return pp({skin:X(`#6a5490`,{emissive:`#b48cff`,emissiveIntensity:.3}),top:X(`#3a2d52`,{emissive:`#b48cff`,emissiveIntensity:.2}),bottom:X(`#2c2340`),fore:X(`#7a5cb8`,{emissive:`#b48cff`,emissiveIntensity:.3}),eyes:fp(`#b48cff`,3.5),scale:1.08,bulk:.9,long:1.15});if(e===6){let e=pp({skin:X(`#8f9a55`),top:X(`#6f7a3a`),bottom:X(`#4a4f2c`),eyes:fp(`#d8ff5a`,1.5),scale:1.12,bulk:1.5,belly:1.5});Z(e.torso,Y.ball,X(`#8a9647`,{emissive:`#b6d94a`,emissiveIntensity:.25}),1.05,.95,1.05,0,.2,-.05);for(let[t,n,r,i]of[[.3,.42,-.4,.2],[-.34,.2,-.38,.24],[.05,.02,-.55,.18],[-.1,.52,-.42,.14],[.4,.1,.3,.2],[-.3,.5,.35,.17]])Z(e.torso,Y.ball,fp(`#c8f04a`,2.4),i,i,i,t,n,r,!1);return e}let i=pp({skin:X(`#8a99a2`),top:X(`#2b3548`,{emissive:`#9db8e8`,emissiveIntensity:.18}),bottom:X(`#232b3a`,{emissive:`#9db8e8`,emissiveIntensity:.1}),fore:X(`#2b3548`),scale:1.3,bulk:1.3});Z(i.head,Y.head,X(`#10141c`),.31,.3,.33,0,.21,0),Z(i.head,Y.box,fp(`#c9e2ff`,1.6),.22,.07,.03,0,.2,-.16,!1),Z(i.torso,Y.box,X(`#2a3344`),.6,.44,.36,0,.3,0),Z(i.torso,Y.box,fp(`#e8eefc`,1.3),.34,.07,.02,0,.4,-.185,!1);let a=new da;return a.position.set(0,-.3,-.12),i.foreL.add(a),Z(a,Y.box,X(`#3d4f6e`,{emissive:`#9db8e8`,emissiveIntensity:.2}),.62,1.15,.05).rotation.x=-.35,Z(a,Y.box,fp(`#c9e2ff`,1.2),.5,.12,.06,0,.2,-.07,!1).rotation.x=-.35,Z(i.foreR,Y.rod,X(`#0d0f13`),.05,.6,.05,0,-.5,-.1).rotation.x=.5,i}function kp(e,t){let n=X(`#4a0a08`,{roughness:.35}),r=e=>{let n=Math.sin(t*12.9898+e*78.233)*43758.5453;return n-Math.floor(n)};for(let t=0;t<3;t++){let i=r(t)*6.283,a=.1+r(t+5)*.36,o=.09+r(t+9)*.1;Z(e.torso,Y.ball,n,o,o*1.3,.05,Math.sin(i)*.2,a,Math.cos(i)*.13-.02,!1).rotation.y=i}for(let t=0;t<3;t++)Z(e.body,Y.box,e.spec.top,.07+r(t+20)*.06,.12+r(t+23)*.12,.02,(t-1)*.12,-.02,-.14-r(t)*.01,!1).rotation.z=(r(t+30)-.5)*.5;return t%6==0&&(e.foreL.visible=!1,Z(e.armL,Y.ball,n,.13,.08,.13,0,-.3,0,!1)),t%4==1&&(e.armR.position.y-=.03),e}function Ap(){return $f([[Y.box,.36,.5,.22,0,.5,0],[Y.box,.44,.56,.26,0,1.2,-.08],[Y.head,.25,.28,.26,0,1.62,-.2],[Y.box,.1,.1,.5,-.26,1.3,-.4],[Y.box,.1,.1,.45,.26,1.24,-.36]].map(([e,t,n,r,i,a,o])=>{let s=e.index?e.toNonIndexed():e.clone();return s.scale(t,n,r),s.translate(i,a,o),s.deleteAttribute(`uv`),s}))}var jp={pistol:`#ffd166`,rifle:`#ffd166`,ammo_pistol:`#f4a261`,ammo_box:`#f4a261`,bandage:`#e9ecef`,medkit:`#7dff9b`,fuel:`#ff4d4d`,battery:`#4dd2ff`};function Mp(e){let t=new da,n=X(`#22252b`);if(e===`pistol`)Z(t,Y.box,n,.06,.09,.32),Z(t,Y.box,n,.06,.18,.09,0,-.08,.1);else if(e===`rifle`)Z(t,Y.box,n,.07,.1,.95),Z(t,Y.box,X(`#4a3826`),.07,.15,.3,0,-.03,.42),Z(t,Y.box,n,.05,.2,.08,0,-.12,.05);else if(e===`fuel`)Z(t,Y.box,X(`#c22a20`,{emissive:`#ff2a1a`,emissiveIntensity:.6}),.42,.5,.2),Z(t,Y.box,X(`#1a1a1a`),.12,.08,.1,.1,.29,0),Z(t,Y.box,fp(`#ffd9d0`,1.4),.3,.05,.21,0,.05,0,!1);else if(e===`battery`){Z(t,Y.box,X(`#1c2b3a`),.46,.3,.26),Z(t,Y.box,fp(`#4dd2ff`,2.6),.4,.05,.27,0,.02,0,!1);for(let e of[-.13,.13])Z(t,Y.rod,X(`#c9ced6`),.06,.08,.06,e,.19,0)}else if(e===`medkit`)Z(t,Y.box,X(`#e9ecef`),.4,.26,.28),Z(t,Y.box,fp(`#3be07a`,1.8),.2,.06,.29,0,0,0,!1),Z(t,Y.box,fp(`#3be07a`,1.8),.06,.2,.29,0,0,0,!1);else if(e===`bandage`){let e=Z(t,Y.rod,X(`#f1f1ec`),.2,.16,.2);e.rotation.z=Math.PI/2,Z(t,Y.box,X(`#d43a2a`),.17,.05,.21)}else Z(t,Y.box,X(`#5c5a2e`),.34,.22,.22),Z(t,Y.box,fp(`#f4a261`,1.4),.35,.04,.23,0,.04,0,!1);return t}function Np(e=!1){let t=[],n=(e,n,r,i,a,o,s,c)=>{let l=e.index?e.toNonIndexed():e.clone();l.scale(n,r,i),l.translate(a,o,s),l.deleteAttribute(`uv`);let u=l.attributes.position.count,d=new Float32Array(u*3);for(let e=0;e<u;e++)d.set(c,e*3);l.setAttribute(`color`,new $a(d,3)),t.push(l)},r=[1,1,1],i=[.03,.035,.05],a=[.02,.02,.02],o=[.5,.03,.02],s=[1.2,1.1,.8];e?(n(Y.box,1,.74,1,0,.6,0,r),n(Y.box,.2,.3,.9,-.36,.72,0,i),n(Y.box,.56,.2,1.01,.1,.62,0,[.8,.12,.1])):(n(Y.box,1,.42,1,0,.42,0,r),n(Y.box,.5,.36,.86,.04,.8,0,r),n(Y.box,.52,.26,.88,.04,.79,0,i),n(Y.box,.44,.03,.8,.04,.985,0,r));for(let e of[-.31,.31])for(let t of[-.46,.46]){let r=Y.rod.clone();r.rotateX(Math.PI/2),n(r,.2,.4,.14,e,.2,t,a)}return n(Y.box,.02,.1,.9,.5,.48,0,o),n(Y.box,.02,.1,.9,-.5,.48,0,s),$f(t)}var Pp={waiting:`#6f8fd8`,holdout:`#ff9d3c`,boarding:`#6fd36f`},Fp=new K(`#0a1424`),Ip=new K(`#2a0c0e`),Lp=[`#7a2f2a`,`#2f4a6b`,`#8a8f98`,`#2b2d33`,`#b9b7ac`,`#3f5a48`,`#5a4a2a`],Rp={"hospital wing":[`HOSPITAL`,`#7dffb2`],pharmacy:[`+ PHARMACY`,`#58ff9a`],"gun store":[`GUNS · AMMO`,`#ff5a4a`],"checkpoint booth":[`POLICE`,`#6aa8ff`],"grocery store":[`GROCERY 24H`,`#ffd166`],"hardware store":[`HARDWARE`,`#ff9d3c`],"depot office":[`FUEL DEPOT`,`#ffb347`],"broadcast station":[`RADIO 97.3`,`#4dd2ff`],office:[`OFFICES`,`#c9d2e2`]},zp=[[`NOODLES`,`#ff5ad1`],[`LIQUOR`,`#ff5a4a`],[`PAWN`,`#ffe14a`],[`LAUNDRY`,`#4dd2ff`],[`VIDEO`,`#b48cff`]],Bp=e=>Math.round(e*7)+3,Vp=e=>{let t=Math.imul(e^0x9e3779b9,0x85ebca6b);return t^=t>>>13,t=Math.imul(t,0xc2b2ae35),t^=t>>>16,(t>>>0)/4294967296},Hp=(e,t,n)=>e+(t-e)*n,Up={uniforms:{tDiffuse:{value:null},time:{value:0},sat:{value:1},vig:{value:.55},grain:{value:.5},ca:{value:.012},tint:{value:new W(1,1,1)},lift:{value:new W(0,.003,.012)},gain:{value:1}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float time, sat, vig, grain, ca, gain; uniform vec3 tint, lift; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec2 d = vUv - 0.5; float r2 = dot(d, d);
      vec3 c = vec3(texture2D(tDiffuse, vUv - d * ca * r2).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + d * ca * r2).b);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, sat) * tint * gain + lift * (1.0 - smoothstep(0.0, 0.4, l));
      c *= 1.0 - vig * smoothstep(0.1, 0.72, r2 * 1.7);
      c += (h(vUv * vec2(1733.0, 977.0) + fract(time) * 71.0) - 0.5) * grain * (0.012 + l * 0.22);
      gl_FragColor = vec4(max(c, 0.0), 1.0); }`},Wp=class{constructor(e){let t=new URLSearchParams(location.search).get(`q`);this.lockQ=t===`high`||t===`low`,this.level=t===`low`?3:0;let n=this.renderer=new Rf({canvas:e,antialias:!1,powerPreference:`high-performance`});n.toneMapping=4,n.toneMappingExposure=1.25,n.shadowMap.enabled=!0,n.shadowMap.type=1,this.scene=new ba,this.scene.fog=new ya(Fp.clone(),.0125),this.camera=new Qc(62,1,.15,1400),this.T=op(),this.hemi=new Bc(`#5577b8`,`#191613`,.85),this.scene.add(this.hemi);let r=this.moon=new al(`#9db8ff`,1.7);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.bias=-6e-4,r.shadow.normalBias=.05,Object.assign(r.shadow.camera,{left:-55,right:55,top:55,bottom:-55,near:1,far:320}),r.shadow.camera.updateProjectionMatrix(),this.scene.add(r,r.target),this.moonDir=new W(-.55,.72,-.42).normalize(),this.lightPool=[];for(let e=0;e<7;e++){let e=new nl(`#ff9d3c`,0,40,1.7);this.scene.add(e),this.lightPool.push(e)}this.flashL=new nl(`#ffe2a0`,0,22,1.6),this.scene.add(this.flashL),this.heroL=new nl(`#b4c8ff`,16,11,1.4),this.scene.add(this.heroL),this.spots=[];for(let e=0;e<3;e++){let t=new el(`#fff1d2`,0,24,.5,.55,1.3);e===0&&(t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-.002,t.shadow.camera.near=.4),this.scene.add(t,t.target),this.spots.push(t)}this.dummy=new ua,this.dummy.rotation.order=`YXZ`,this.buildSky(),this.buildRain(),this.buildFx();{let e=new ba;e.add(new is(new rc(50,24,12),this.skyMat));for(let t=0;t<10;t++){let n=new is(new Js(5,3,5),new Ko({color:new K(t%3?`#ff9a45`:`#8fb0ff`).multiplyScalar(t%3?5:2.5)})),r=t*.63;n.position.set(Math.cos(r)*30,4+t%4*5,Math.sin(r)*30),e.add(n)}let t=new Jl(n);this.scene.environment=t.fromScene(e,.04).texture,this.scene.environmentIntensity=.55,t.dispose()}this.corpses=[],this.shake=0,this.flash=0,this.nextBolt=14;{let e=new Zs(.06,2.4,9,22,1,!0);e.translate(0,-4.5,0),e.rotateX(Math.PI/2);let t=new pc({transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying vec3 vN; varying vec3 vV; varying float vH; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz); vH = uv.y; gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`varying vec3 vN; varying vec3 vV; varying float vH; void main(){ float f = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vec3(1.0, 0.95, 0.82), 0.16 * pow(f, 2.0) * pow(vH, 1.8)); }`});this.beamsL=this.spots.map(()=>{let n=new is(e,t);return n.frustumCulled=!1,n.visible=!1,this.scene.add(n),n})}this.players=new Map,this.rigs=new Map,this.rigPool=new Map,this.itemMeshes=new Map,this.tracers=[],this.doorMeshes=new Map,this.shelfMeshes=new Map,this.doorState=new Map,this.svMeshes=new Map,this.far=new gs(Ap(),new gc({color:`#ffffff`,flatShading:!0}),500),this.far.frustumCulled=!1,this.far.castShadow=!0,this.far.count=0,this.scene.add(this.far),this.far.setColorAt(0,new K(`#fff`)),this.pitch=.25,this.mood=`ok`,this.high=!1,this.frame=0,this.last=performance.now(),this.boom=4.6,this.acc=0,this.accN=0,this.tideK=0,this.moodK={down:0,lost:0};let i=new Pi(4,4,{type:Nn,samples:4});this.composer=new qf(n,i),this.composer.addPass(new Jf(this.scene,this.camera)),this.bloom=new Xf(new U(256,256),.6,.65,.85),this.composer.addPass(this.bloom),this.grade=new Wf(Up),this.composer.addPass(this.grade),this.composer.addPass(new Qf),this.v=new W,this.col=new K,this.resize(),addEventListener(`resize`,()=>this.resize())}resize(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,[2,1.5,1.25,1][this.level]);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}adapt(e){if(!(this.lockQ||this.level>=3)){if(this.acc+=e,this.accN++,e>220&&this.frame>5)this.level=3;else if(this.accN>=80){let e=this.acc/this.accN;if(this.acc=this.accN=0,e>26&&this.frame>160)this.level++;else return}else return;this.acc=this.accN=0,this.level>=2&&(this.spots[0].castShadow=!1),this.resize()}}buildSky(){let e=this.skyMat=new pc({side:1,depthWrite:!1,fog:!1,uniforms:{tide:{value:0},flash:{value:0},time:{value:0},fogC:{value:new K(`#0a1424`)}},vertexShader:`varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vDir; uniform float tide, flash, time; uniform vec3 fogC;
        float h3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float h2(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
        float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
        void main(){ vec3 d = normalize(vDir); float h = max(d.y, 0.0);
          vec3 hor = mix(vec3(0.020, 0.040, 0.078), vec3(0.20, 0.035, 0.03), tide), top = mix(vec3(0.004, 0.008, 0.02), vec3(0.03, 0.004, 0.006), tide);
          vec3 c = mix(hor, top, pow(h, 0.42));
          c += mix(vec3(0.16, 0.085, 0.03), vec3(0.35, 0.05, 0.03), tide) * pow(1.0 - h, 9.0);
          vec2 cp = d.xz / (h + 0.18) * 1.3 + vec2(time * 0.012, 0.0); float cl = smoothstep(0.42, 0.8, fbm(cp)), cl2 = smoothstep(0.42, 0.8, fbm(cp + vec2(0.12, 0.05)));
          float mo = pow(max(dot(d, normalize(vec3(-0.55, 0.72, -0.42))), 0.0), 6.0);
          vec3 cloud = mix(vec3(0.03, 0.045, 0.08), vec3(0.22, 0.05, 0.04), tide) * (0.55 + (cl - cl2) * 2.2) + vec3(0.25, 0.3, 0.42) * mo * 0.7 + vec3(0.7, 0.75, 1.0) * flash * (0.3 + 0.7 * fbm(cp * 0.6 + 3.0));
          c = mix(c, cloud, cl * smoothstep(0.02, 0.3, h) * 0.9);
          vec3 g = floor(d * 190.0); float s = h3(g); c += (1.0 - cl) * step(0.9972, s) * smoothstep(0.1, 0.45, h) * vec3(0.8, 0.86, 1.0) * fract(s * 91.7) * 0.9 * (1.0 - tide * 0.7);
          c = mix(fogC * 1.15, c, smoothstep(0.0, 0.2, h));
          gl_FragColor = vec4(c, 1.0); }`});this.sky=new is(new rc(900,32,16),e),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.scene.add(this.sky),this.moonSprite=new zo(new To({map:this.T.glow,color:new K(`#cfe0ff`).multiplyScalar(2.2),fog:!1,depthWrite:!1,transparent:!0})),this.moonSprite.scale.setScalar(110),this.scene.add(this.moonSprite);let t=document.createElement(`canvas`);t.width=4,t.height=64;let n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,64);r.addColorStop(0,`#fff`),r.addColorStop(.5,`#555`),r.addColorStop(1,`#000`),n.fillStyle=r,n.fillRect(0,0,4,64),this.coneTex=new Ws(t),this.coneMat=new pc({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{color:{value:new K(`#ff9a48`)},opacity:{value:.5}},vertexShader:`varying vec3 vN; varying vec3 vV; varying float vH; varying float vD; void main(){ vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal); vec3 d = cameraPosition - wp.xyz; vD = length(d); vV = d / vD; vH = uv.y; gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform vec3 color; uniform float opacity; varying vec3 vN; varying vec3 vV; varying float vH; varying float vD; void main(){ float f = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(color, opacity * pow(f, 3.0) * pow(vH, 2.2) * exp(-vD * vD * 0.0002) * smoothstep(1.0, 6.0, vD)); }`})}buildRain(){let e=2600,t=new Float32Array(e*6),n=new Float32Array(e*2);for(let r=0;r<e;r++){let e=Math.random(),i=Math.random(),a=Math.random();t.set([e,i,a,e,i,a],r*6),n[r*2+1]=1}let r=new mo;r.setAttribute(`position`,new $a(t,3)),r.setAttribute(`end`,new $a(n,1)),this.rainMat=new pc({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},cam:{value:new W},alpha:{value:.3}},vertexShader:`attribute float end; uniform float time; uniform vec3 cam; varying float vA;
        void main(){ vec3 p = position; float sp = 19.0 + p.x * 9.0; vec3 w;
          w.xz = cam.xz + mod(p.xz * 46.0 - cam.xz, 46.0) - 23.0; w.y = mod(p.y * 24.0 - time * sp, 24.0) - 1.0;
          w += vec3(0.1, 0.85, 0.03) * end; vA = (1.0 - end * 0.85) * (1.0 - smoothstep(12.0, 23.0, distance(w.xz, cam.xz)));
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform float alpha; varying float vA; void main(){ gl_FragColor = vec4(0.62, 0.74, 0.95, alpha * vA); }`}),this.rain=new Fs(r,this.rainMat),this.rain.frustumCulled=!1,this.scene.add(this.rain)}std(e){return new hc({roughness:.92,metalness:0,vertexColors:!0,...e})}instancedUnit(e,t,n,r,i,a=!1){let o=new gs(t,n,Math.max(1,r.length)),s=this.dummy;return r.forEach((e,t)=>{let n=i(e,t);s.position.set(n.x,n.y,n.z),s.scale.set(n.sx??1,n.sy??1,n.sz??1),s.rotation.set(n.rx||0,n.ry||0,0),s.updateMatrix(),o.setMatrixAt(t,s.matrix),n.color&&o.setColorAt(t,this.col.set(n.color))}),o.count=r.length,o.frustumCulled=!1,o.castShadow=a,o.receiveShadow=!0,e.add(o),o}roomStyle(e){if(e._style)return e._style;let t=Vp(e.id*31+7),n=Vp(e.id*57+3),r=e.name||``,i=e.district,a=`brick`,o=1,s=`flat`,c=[.85+t*.3,.8+n*.25,.8+t*.2];r.includes(`house`)?(a=t<.5?`brick`:`plaster`,o=0,s=`gable`,a===`plaster`&&(c=[[.95,.9,.78],[.72,.8,.86],[.9,.78,.72],[.78,.86,.76]][Math.floor(n*4)])):r===`shed`||r===`checkpoint booth`?(a=`concrete`,o=0):r===`hospital wing`?(a=`plaster`,o=3,c=[1.05,1.08,1.1]):r===`pharmacy`?(a=`plaster`,c=[1,1.05,1.02]):r===`office`?(a=`concrete`,o=4+Math.floor(t*4),c=[.75+n*.2,.8+n*.2,.9+n*.15]):r===`broadcast station`?(a=`concrete`,o=2):r===`shops`&&(o=i===`downtown`?3:1+Math.floor(t*2));let l={hospital:[.28,.5,.5],police:[.2,.27,.45],docks:[.4,.33,.22],commercial:[.5,.38,.26],downtown:[.28,.3,.36]}[i]||[[.42,.3,.2],[.3,.36,.3],[.38,.3,.34]][Math.floor(t*3)];return e._style={mat:a,storeys:o,roof:s,tint:c,accent:l,facade:n<.55?0:1}}setMap(e){this.staticGroup&&(this.scene.remove(this.staticGroup),this.staticGroup.traverse(e=>{e.geometry&&!Object.values(Y).includes(e.geometry)&&e.geometry.dispose()}));for(let e of[...this.doorMeshes.values(),...this.shelfMeshes.values()])this.scene.remove(e);this.doorMeshes.clear(),this.shelfMeshes.clear(),this.doorState.clear(),this.cordon=null,this.extra=null,this.lightGroup=null,this.map=e;let t=this.staticGroup=new da;this.scene.add(t);let n=this.T,r=e.size,i=e.meta,a=new hc({map:n.asphalt,normalMap:n.asphaltN,roughnessMap:n.asphaltRough,roughness:.9,metalness:.06,color:`#aab2c0`});a.map.repeat.set((r+600)/9,(r+600)/9),n.asphaltN.repeat.copy(a.map.repeat),a.roughnessMap.repeat.set((r+600)/31,(r+600)/31);let o=new is(new nc(r+600,r+600),a);o.rotation.x=-Math.PI/2,o.receiveShadow=!0,t.add(o);let s={brick:new sp,plaster:new sp,concrete:new sp,floor:new sp,tile:new sp,trim:new sp,roof:new sp,metal:new sp,walk:new sp,ceil:new sp},c=new Map,l=[];if(i){let e=i.pitch,t=u.city.blocks,n=(t-1)/2,a=u.city.blockSize;for(let t of i.blocks){let r=(t.i-n)*e,i=(t.j-n)*e,o=.8+Vp(t.i*13+t.j*7)*.25;s.walk.box(r,.03,i,a,.06,a,{uv:3,color:t.ring===4?[.55,.6,.7]:[o,o,o*1.03]})}for(let i=0;i<=t;i++){let a=(i-n-.5)*e;for(let t=-r/2+3;t<r/2;t+=6){let r=((t+(n+.5)*e)%e+e)%e;r<9.5||r>e-9.5||l.push({x:a,z:t,sx:.16,sz:2.4},{x:t,z:a,sx:2.4,sz:.16})}for(let r=0;r<=t;r++){let t=(r-n-.5)*e;for(let e of[-7.2,7.2])for(let n=-3.6;n<=3.61;n+=1.8)l.push({x:a+e,z:t+n,sx:2.2,sz:.55},{x:a+n,z:t+e,sx:.55,sz:2.2})}}}this.instancedUnit(t,Y.box,new hc({color:`#56595c`,roughness:.7}),l,e=>({x:e.x,y:.012,z:e.z,sx:e.sx,sy:.02,sz:e.sz})),this.windowSlots=[],this.signs=[],this.tanks=[],this.awnings=[];for(let t of e.boxes){if(!t.wall)continue;let n=t.w<t.d,r=O(e,t.x+(n?.6:0),t.z+(n?0:.6))||O(e,t.x-(n?.6:0),t.z-(n?0:.6)),i=r?this.roomStyle(r):{mat:`concrete`,tint:[1,1,1]};if(s[i.mat].box(t.x,1.5,t.z,t.w,3,t.d,{uv:3,color:i.tint,top:!1}),r){let e=i.accent;s.trim.box(t.x,.5,t.z,t.w+.06,1,t.d+.06,{color:e}),s.trim.box(t.x,1.04,t.z,t.w+.1,.07,t.d+.1,{color:[e[0]*.55,e[1]*.55,e[2]*.55]})}let a=Math.max(t.w,t.d)-.4;if(r&&a>=2.6&&r.name!==`shed`){let e=Math.max(1,Math.floor(a/3.2)),i=Math.sign(n?t.x-r.x:t.z-r.z);for(let o=0;o<e;o++){let s=(o+.5)/e*a-a/2;this.windowSlots.push({x:n?t.x+i*.21:t.x+s,z:n?t.z+s:t.z+i*.21,thinX:n,room:r,k:Vp(this.windowSlots.length*17+r.id)})}}}for(let t of e.doors){let n=e.rooms[t.room],r=this.roomStyle(n);s[r.mat].box(t.x,2.7,t.z,t.w,.6,t.d,{uv:3,color:r.tint,top:!1,bottom:!0})}for(let t of e.rooms){let e=this.roomStyle(t),n=t.district||`none`,r={hospital:[.8,.95,.95],police:[.75,.8,1],docks:[.9,.85,.75],commercial:[1,.9,.78],downtown:[.8,.82,.9]}[n]||[1,.95,.85],i=n===`hospital`||n===`commercial`||n===`police`;(i?s.tile:s.floor).box(t.x,.045,t.z,t.w,.09,t.d,{uv:i?2.4:2,sides:!1,color:i?[r[0]*.8,r[1]*.8,r[2]*.8]:r});for(let e=t.x-t.w/2+2.5;e<t.x+t.w/2-1;e+=4.5)s.trim.box(e,2.86,t.z,.22,.26,t.d-.3,{color:[.16,.14,.13]});e.roof===`gable`&&s.trim.box(t.x+(Vp(t.id*3+1)-.5)*(t.w-5),.1,t.z+(Vp(t.id*5+2)-.5)*(t.d-5),3.2,.02,2.2,{color:[[.5,.16,.14],[.16,.26,.42],[.42,.34,.16]][t.id%3]});for(let e=0;e<Math.round(t.w*t.d/45);e++){let n=Vp(t.id*211+e*13),r=.3+n*.8;s.trim.box(t.x+(n-.5)*(t.w-2),.096,t.z+(Vp(t.id*37+e*7)-.5)*(t.d-2),r,.006,r*(.5+n),{color:e%3?[.07,.06,.06]:[.22,.03,.03]})}for(let e=0;e<4;e++){let n=e%2?t.d:t.w;for(let r=-n/2+1.6;r<n/2-1.2;r+=2.6){let n=Vp(t.id*53+e*11+Math.round(r*3));if(n>.4)continue;let i=(e%2?t.w:t.d)/2-.23,a=e<2?-1:1,o=e%2?t.x+a*i:t.x+r,c=e%2?t.z+r:t.z+a*i;if(t.doors.some(e=>Math.hypot(e.x-o,e.z-c)<1.6))continue;let l=.7+n*1.6,u=.6+Vp(t.id+Bp(r))*.7,d=[[.75,.7,.55],[.6,.2,.18],[.2,.4,.55],[.8,.75,.3],[.25,.25,.28]][Math.floor(n*12.4)];s.trim.box(o,1.75,c,e%2?.04:l,u,e%2?l:.04,{color:d}),s.trim.box(o,1.75,c,e%2?.03:l+.1,u+.1,e%2?l+.1:.03,{color:[.1,.09,.08]})}}s.ceil.box(t.x,3.02,t.z,t.w+.4,.06,t.d+.4,{uv:3,sides:!1,top:!1,bottom:!0,color:[.5,.5,.52]});let a=e.storeys*3.2,o=3+a,l=Vp(t.id*91+1);if(e.storeys){let r=n+`|`+(t.lit===!1?2:e.facade);c.has(r)||c.set(r,new sp),c.get(r).box(t.x,3+a/2,t.z,t.w+.4,a,t.d+.4,{uv:12,color:e.tint,top:!1})}if(e.roof===`gable`?this.gable(s.roof,t.x,t.z,t.w+1,t.d+1,3,Math.min(t.w,t.d)*.36,l<.5?[.75,.42,.36]:[.5,.52,.6]):(s.roof.box(t.x,o+.12,t.z,t.w+.9,.24,t.d+.9,{uv:4,bottom:!0}),s.roof.box(t.x,o+.45,t.z-t.d/2-.3,t.w+.9,.5,.3,{uv:4}),s.roof.box(t.x,o+.45,t.z+t.d/2+.3,t.w+.9,.5,.3,{uv:4}),s.roof.box(t.x-t.w/2-.3,o+.45,t.z,.3,.5,t.d+.9,{uv:4}),s.roof.box(t.x+t.w/2+.3,o+.45,t.z,.3,.5,t.d+.9,{uv:4}),t.w>7&&t.d>7&&(s.metal.box(t.x+(l-.5)*(t.w-4),o+.8,t.z+(Vp(t.id*5)-.5)*(t.d-4),1.8,1.1,1.4,{uv:1.5,color:[.55,.57,.6]}),e.storeys>=2&&s.concrete.box(t.x-(l-.5)*(t.w-5),o+1.4,t.z-(Vp(t.id*9)-.5)*(t.d-5),3,2.4,3,{uv:3,color:[.6,.6,.62]}))),e.storeys){s.concrete.box(t.x,3.08,t.z,t.w+.75,.2,t.d+.75,{uv:3,bottom:!0,color:[.7,.7,.74]}),s.concrete.box(t.x,o-.12,t.z,t.w+.7,.24,t.d+.7,{uv:3,bottom:!0,color:[.7,.7,.74]});for(let n=0;n<e.storeys;n++)for(let e=0;e<4;e++){let r=e%2?t.d:t.w,i=Math.floor(r/3);for(let a=0;a<i;a++){if(Vp(t.id*131+n*17+e*5+a)>.16)continue;let o=(a+.5)*3-r/2+(r-i*3)/2,c=3+n*3.2+.75,l=(e%2?t.w:t.d)/2+.42,u=e<2?-1:1;s.metal.box(e%2?t.x+u*l:t.x+o,c,e%2?t.z+o:t.z+u*l,e%2?.5:.9,.5,e%2?.9:.5,{uv:1.5,color:[.5,.52,.55],bottom:!0})}}if(e.storeys>=2&&l>.35&&(this.tanks=this.tanks||[]).push({x:t.x+(Vp(t.id*3)-.5)*(t.w-4),y:o+1.9,z:t.z+(Vp(t.id*7)-.5)*(t.d-4),sx:2.3,sy:2.4,sz:2.3}),Vp(t.id*77+5)<.6&&t.name!==`hospital wing`&&t.doors[0]){let n=t.doors[0],r=-n.nz,i=n.nx,a=[`HOTEL`,`BAR`,`24H`,`CAFE`,`PAWN`,`FOOD`,`CLUB`,`TATTOO`][Math.floor(Vp(t.id*19+2)*8)],o=[`#ff5ad1`,`#4dd2ff`,`#ffe14a`,`#ff5a4a`,`#7dffb2`,`#b48cff`][Math.floor(Vp(t.id*23+9)*6)];this.signs.push({text:a,color:o,vertical:!0,x:n.x+r*2.4+n.nx*.95,z:n.z+i*2.4+n.nz*.95,ry:Math.atan2(n.nx,n.nz)+Math.PI/2,y:4.3+Math.min(e.storeys-1,1)*1.2,room:t,w:.75})}}if(e.roof!==`gable`&&t.doors[0]&&t.name!==`shed`){let e=t.doors[0];(this.awnings=this.awnings||[]).push({x:e.x+e.nx*.95,y:2.72,z:e.z+e.nz*.95,sx:2.8,sy:.07,sz:1.5,ry:Math.atan2(e.nx,e.nz),rx:.3,color:[`#7a2a26`,`#2a5a46`,`#26365e`,`#8a6a22`,`#3a3a40`][Math.floor(Vp(t.id*41)*5)]})}for(let e of t.doors)s.concrete.box(e.x+e.nx*.55,.07,e.z+e.nz*.55,e.nx?.7:1.9,.14,e.nx?1.9:.7,{uv:2,color:[.75,.75,.78]});let u=Rp[t.name]||(t.name===`shops`?zp[Math.floor(l*zp.length)]:null),d=t.doors[0];u&&d&&this.signs.push({text:u[0],color:u[1],x:d.x+d.nx*.5,z:d.z+d.nz*.5,ry:Math.atan2(d.nx,d.nz),y:3.75,room:t,w:Math.min(Math.max(t.w,t.d)-1,u[0].length*.62+1)})}let d=[],f=[],p=[];this.beacons=[];for(let r of e.boxes){if(r.wall||r.label===`wreck`)continue;let e=r.w>=r.d,i=Vp(Math.round(r.x*3)*131+Math.round(r.z*3));if(r.label===`car`)d.push({x:r.x,y:0,z:r.z,sx:e?r.w:r.d,sy:r.h,sz:e?r.d:r.w,ry:(e?0:Math.PI/2)+(i<.5?Math.PI:0),color:Lp[Math.floor(i*Lp.length)]});else if(r.label===`van`||r.label===`ambulance`)f.push({x:r.x,y:0,z:r.z,sx:e?r.w:r.d,sy:r.h,sz:e?r.d:r.w,ry:e?0:Math.PI/2,color:r.label===`van`?`#2f3b52`:`#dfe3e8`});else if(r.label===`tank`){let e=new is(new Zs(r.w/2,r.w/2,r.h,20),new hc({map:n.metal,color:`#7d8894`,roughness:.55,metalness:.5}));e.position.set(r.x,r.h/2,r.z),e.castShadow=e.receiveShadow=!0,t.add(e)}else if(r.label===`tower`){s.metal.box(r.x,r.h/2,r.z,.5,r.h,.5,{uv:1.5,color:[.5,.2,.18]});for(let e=2;e<r.h;e+=3)s.metal.box(r.x,e,r.z,r.w,.12,r.d,{uv:1.5,color:[.5,.2,.18]});this.beacons.push([r.x,r.h+.4,r.z])}else r.label===`container`?s.metal.box(r.x,r.h/2,r.z,r.w,r.h,r.d,{uv:1.3,color:[[.75,.3,.22],[.25,.42,.62],[.3,.52,.38],[.75,.6,.25]][Math.floor(i*4)]}):s.concrete.box(r.x,r.h/2,r.z,r.w,r.h,r.d,{uv:2,color:[.9,.86,.6]})}for(let t of e.lights)p.push({x:t[0]+2.7,z:t[1]+2.7,hx:t[0],hz:t[1]});for(let e of p)s.metal.box(e.x,3.6,e.z,.16,7.2,.16,{uv:1.5,color:[.16,.17,.19]}),s.metal.box(e.x,.25,e.z,.34,.5,.34,{uv:1.5,color:[.16,.17,.19]});this.dressB=s;let m=this.instancedUnit(t,Y.box,X(`#25272b`),p,e=>({x:(e.x+e.hx)/2,y:7.15,z:(e.z+e.hz)/2,sx:3.9,sy:.1,sz:.1,ry:-Math.PI/4}));m.castShadow=!1,this.dress(t,e);let h=new hc({vertexColors:!0,roughness:.35,metalness:.55});this.instancedUnit(t,Np(!1),h,d,e=>e,!0),this.instancedUnit(t,Np(!0),h,f,e=>e,!0);let g=(e,n)=>{e.empty||t.add(e.mesh(n))},_=new U(1.4,1.4);g(s.brick,this.std({map:n.brick,normalMap:n.brickN,normalScale:_})),g(s.plaster,this.std({map:n.plaster,normalMap:n.plasterN})),g(s.concrete,this.std({map:n.concrete,normalMap:n.concreteN})),g(s.floor,this.std({map:n.floor,normalMap:n.floorN,roughness:.55})),g(s.tile,this.std({map:n.tile,normalMap:n.tileN,roughness:.55})),g(s.trim,this.std({roughness:.7})),g(s.roof,this.std({map:n.roof,normalMap:n.roofN})),g(s.metal,this.std({map:n.metal,normalMap:n.metalN,roughness:.5,metalness:.45})),g(s.walk,this.std({map:n.concrete,normalMap:n.concreteN,roughness:.6})),g(s.ceil,this.std({map:n.plaster})),this.facadeMats=[];for(let[e,r]of c){let[i,a]=e.split(`|`),o=n.facades[+a],s=this.std({map:o.map,emissiveMap:o.emissiveMap,emissive:`#ffffff`,emissiveIntensity:1.7});s.userData={district:i},this.facadeMats.push(s),t.add(r.mesh(s))}let v=new sp;for(let e=0;e<64;e++){let t=e%4,n=(Vp(e*7+1)-.5)*(r+160),i=r/2+26+Vp(e*3+2)*70,a=18+Vp(e*11)*26,o=22+Vp(e*5+9)*62;v.box(t===0?n:t===1?i:t===2?n:-i,o/2,t===0?-i:t===1?n:t===2?i:n,a,o,a,{uv:12,color:[.6,.62,.7]})}let y=v.mesh(this.std({map:n.facades[1].map,emissiveMap:n.facades[1].emissiveMap,emissive:`#ffffff`,emissiveIntensity:1.2}),!1);t.add(y),this.darkKey=null,this.extraKey=``,this.buildLights(new Set,new Set)}gable(e,t,n,r,i,a,o,s){let c=r>=i,l=(c?r:i)/2,u=(c?i:r)/2,d=(e,r,i)=>c?[t+e,a+r,n+i]:[t+i,a+r,n+e],f=(e,t,n)=>{let r=Math.hypot(e,t,n);return c?[e/r,t/r,n/r]:[n/r,t/r,e/r]},p=(t,n,r)=>{let i=e.p.length/3;t.forEach((t,i)=>{e.p.push(...t),e.n.push(...n),e.u.push(r[i][0],r[i][1]),e.c.push(...s)});for(let n=1;n<t.length-1;n++)c?e.i.push(i,i+n,i+n+1):e.i.push(i,i+n+1,i+n)},m=d(-l,0,-u),h=d(l,0,-u),g=d(l,0,u),_=d(-l,0,u),v=d(-l,o,0),y=d(l,o,0),b=Math.hypot(o,u)/2.5,x=l*2/2.5;p([m,v,y,h],f(0,u,-o),[[0,0],[0,b],[x,b],[x,0]]),p([g,y,v,_],f(0,u,o),[[0,0],[0,b],[x,b],[x,0]]),p([_,v,m],f(-1,0,0),[[0,0],[.5,.5],[1,0]]),p([h,y,g],f(1,0,0),[[0,0],[.5,.5],[1,0]])}signTexture(e,t,n){this.signTex=this.signTex||new Map;let r=e+t+(n?`v`:``);if(this.signTex.has(r))return this.signTex.get(r);if(n){let n=document.createElement(`canvas`);n.width=128,n.height=512;let i=n.getContext(`2d`);i.fillStyle=`rgba(6,8,12,.94)`,i.fillRect(0,0,128,512),i.strokeStyle=t,i.lineWidth=6,i.strokeRect(6,6,116,500);let a=e.length;i.font=`700 `+Math.min(92,440/a)+`px "Avenir Next Condensed", "Arial Narrow", Impact, sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`;for(let n=0;n<2;n++)i.shadowColor=t,i.shadowBlur=n?0:22,i.fillStyle=n?`rgba(255,255,255,.75)`:t,[...e].forEach((e,t)=>i.fillText(e,64,256+(t-(a-1)/2)*(460/a)));let o=new Ws(n);return o.colorSpace=zr,o.anisotropy=8,this.signTex.set(r,o),o}let i=document.createElement(`canvas`);i.width=1024,i.height=192;let a=i.getContext(`2d`);a.fillStyle=`rgba(6,8,12,.92)`,a.fillRect(0,0,1024,192),a.strokeStyle=t,a.lineWidth=8,a.strokeRect(10,10,1004,172),a.font=`700 112px "Avenir Next Condensed", "Arial Narrow", Impact, sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.shadowColor=t,a.shadowBlur=28,a.fillStyle=t,a.fillText(e,512,102,960),a.shadowBlur=0,a.fillStyle=`rgba(255,255,255,.75)`,a.fillText(e,512,102,960);let o=new Ws(i);return o.colorSpace=zr,o.anisotropy=8,this.signTex.set(r,o),o}buildLights(e,t){this.lightGroup&&this.staticGroup.remove(this.lightGroup);let n=this.lightGroup=new da;this.staticGroup.add(n);let r=this.map,i=this.T,a=r.lights.filter(t=>!e.has(ae(r,t[0],t[1]))),o=n=>n.lit&&!t.has(n.id)&&!e.has(n.district);this.instancedUnit(n,Y.box,fp(`#ffb057`,3.2),a,e=>({x:e[0],y:7.02,z:e[1],sx:.75,sy:.14,sz:.36,ry:-Math.PI/4}));let s=new Xs(1,24);s.rotateX(-Math.PI/2),this.instancedUnit(n,s,new Ko({map:i.glow,color:`#ff9440`,transparent:!0,opacity:.12,depthWrite:!1,blending:2}),a,e=>({x:e[0],y:.11,z:e[1],sx:13,sz:13})).receiveShadow=!1,this.instancedUnit(n,new Zs(.3,5.2,7,24,1,!0),this.coneMat,a,e=>({x:e[0],y:3.5,z:e[1]})).receiveShadow=!1;let c=[];for(let e of r.rooms)if(o(e)){let t=Math.max(1,Math.round(e.w/7)),n=Math.max(1,Math.round(e.d/7));for(let r=0;r<t;r++)for(let i=0;i<n;i++)c.push({x:e.x+((r+.5)/t-.5)*e.w,y:2.93,z:e.z+((i+.5)/n-.5)*e.d,sx:1.3,sy:.06,sz:.3})}this.instancedUnit(n,Y.box,fp(`#ffe6c0`,2.4),c,e=>e).receiveShadow=!1;let l=new Float32Array(a.length*3);a.forEach((e,t)=>l.set([e[0],6.9,e[1]],t*3));let u=new mo;u.setAttribute(`position`,new $a(l,3));let d=new Vs(u,new Is({map:i.glow,color:`#ff9d3c`,size:5.5,transparent:!0,opacity:.8,depthWrite:!1,blending:2}));d.frustumCulled=!1,n.add(d);let f=[`#ffb765`,`#ffc98a`,`#ffa64d`,`#ffd9a0`,`#9cc8ff`],p=this.instancedUnit(n,Y.box,new Ko({color:`#ffffff`}),this.windowSlots,e=>({x:e.x,y:1.65,z:e.z,sx:e.thinX?.06:1.25,sy:1.15,sz:e.thinX?1.25:.06,color:o(e.room)&&e.k<.8?this.col.set(f[Math.floor(e.k*6.2)%5]).multiplyScalar(1.5).clone():`#080c14`}));p.receiveShadow=!1,this.instancedUnit(n,Y.box,X(`#1a1c20`),this.windowSlots,e=>({x:e.x,y:1.65,z:e.z,sx:e.thinX?.09:.07,sy:1.2,sz:e.thinX?.07:.09}));for(let t of this.signs){if(e.has(t.room.district))continue;let r=new is(t.vertical?new nc(t.w,t.w*4):new nc(t.w,t.w*.1875),new Ko({map:this.signTexture(t.text,t.color,t.vertical),color:new K(1.9,1.9,1.9),side:2}));r.position.set(t.x,t.y,t.z),r.rotation.y=t.ry,n.add(r)}for(let t of this.facadeMats)t.emissiveIntensity=e.has(t.userData.district)?0:1.7;let m=[],h=e=>(this.col.set(e),[this.col.r,this.col.g,this.col.b]);for(let e of a)m.push([e[0],7,e[1],...h(`#ff9a45`),1.5]);for(let t of this.signs)e.has(t.room.district)||m.push([t.x+Math.sin(t.ry)*.4,t.y,t.z+Math.cos(t.ry)*.4,...h(t.color),t.vertical?.85:1.1]);this.windowSlots.forEach((e,t)=>{t%2==0&&o(e.room)&&e.k<.8&&m.push([e.x,1.65,e.z,...h(f[Math.floor(e.k*6.2)%5]),.55])}),this.buildStreaks(n,m),this.beaconPts=this.beacons.map(e=>{let t=new zo(new To({map:i.glow,color:new K(`#ff2a1a`).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:2}));return t.position.set(...e),t.scale.setScalar(3),n.add(t),t}),this.lightSources=a.map(e=>({x:e[0],y:6.6,z:e[1],color:`#ff9a45`,power:85,reach:34})).concat(r.rooms.filter(o).map(e=>({x:e.x,y:2,z:e.z,color:`#ffd9a8`,power:7+Math.max(e.w,e.d)*.45,reach:Math.max(e.w,e.d)*1.3,room:e}))).concat(this.signs.filter(t=>!e.has(t.room.district)).map(e=>({x:e.x+Math.sin(e.ry)*1.5,y:3.2,z:e.z+Math.cos(e.ry)*1.5,color:e.color,power:16,reach:12,sign:!0}))),this.needLights=!0}buildStreaks(e,t){let n=new ol;n.setAttribute(`position`,new q([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(t.length*3),i=new Float32Array(t.length*3),a=new Float32Array(t.length);t.forEach((e,t)=>{r.set(e.slice(0,3),t*3),i.set(e.slice(3,6),t*3),a[t]=e[6]}),n.setAttribute(`aPos`,new cs(r,3)),n.setAttribute(`aCol`,new cs(i,3)),n.setAttribute(`aS`,new cs(a,1)),n.instanceCount=t.length,this.streakMat=this.streakMat||new pc({transparent:!0,depthWrite:!1,blending:2,uniforms:{k:{value:.5}},vertexShader:`attribute vec3 aPos, aCol; attribute float aS; varying vec2 vUv; varying vec3 vC; varying float vA; varying vec2 vW;
        void main(){ vec2 c = cameraPosition.xz, d = aPos.xz - c; float dist = length(d); vec2 dir = d / max(dist, 0.001), side = vec2(-dir.y, dir.x);
          vec2 P = c + d * (cameraPosition.y / (cameraPosition.y + aPos.y)); float hl = (0.9 + dist * 0.17) * aS, hw = (0.3 + dist * 0.014) * aS;
          vec2 w = P + dir * position.y * 2.0 * hl + side * position.x * 2.0 * hw; vUv = position.xy * 2.0; vC = aCol; vW = w;
          vA = (1.0 - smoothstep(40.0, 85.0, dist)) * smoothstep(1.0, 4.0, dist); gl_Position = projectionMatrix * viewMatrix * vec4(w.x, 0.075, w.y, 1.0); }`,fragmentShader:`uniform float k; varying vec2 vUv; varying vec3 vC; varying float vA; varying vec2 vW;
        float h2(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
        void main(){ float n = vn(vW * 0.45) * 0.7 + vn(vW * 2.3) * 0.3; float a = exp(-vUv.x * vUv.x * 3.2) * exp(-vUv.y * vUv.y * 2.4) * vA * smoothstep(0.25, 0.75, n);
          gl_FragColor = vec4(vC * a * k, 1.0); }`});let o=new is(n,this.streakMat);o.frustumCulled=!1,o.renderOrder=2,e.add(o)}dress(e,t){let n=this.dressB,r=t.meta,i=this.T;this.instancedUnit(e,Y.box,this.std({vertexColors:!1,color:`#ffffff`,roughness:.8}),this.awnings,e=>e,!0),this.instancedUnit(e,Y.rod,this.std({vertexColors:!1,map:i.metal,normalMap:i.metalN,color:`#6a4a3a`,roughness:.6,metalness:.3}),this.tanks,e=>e,!0);for(let e of this.tanks)for(let[t,r]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])n.metal.box(e.x+t,e.y-1.5,e.z+r,.12,1,.12,{uv:1.5,color:[.2,.2,.22]});if(this.amber=fp(`#ffb020`,3.2),this.amberOff=fp(`#3a2a08`,1),!r)return;let a=r.pitch,o=u.city.blocks,s=(o-1)/2,c=u.city.blockSize/2,l=t.size,d=(e,n,r)=>{if(O(t,e,n))return!1;for(let i of t.grid.near(e,n))if(Math.abs(e-i.x)<i.w/2+r&&Math.abs(n-i.z)<i.d/2+r)return!1;return!0},f=[],p=[];for(let e of r.blocks){if(e.ring===4)continue;let t=(e.i-s)*a,n=(e.j-s)*a;for(let r=0;r<4;r++)for(let i=-c+6;i<c-5;i+=9){let a=Vp(e.i*977+e.j*131+r*17+Math.round(i)),o=c-1.5,s=t+(r===0?i:r===1?o:r===2?i:-o),l=n+(r===0?-o:r===1?i:r===2?o:i);a<.42&&d(s,l,1.3)?f.push({x:s,y:0,z:l,sx:.8+a*1.1,sy:.85+Vp(Math.round(s*7+l))*.6,sz:.8+a*1.1,ry:a*20}):a>.86&&d(s,l,.8)&&p.push([s+(r===0||r===2?0:r===1?.8:-.8),l+(r===0?-.8:r===2?.8:0),a])}}let m=[],h=(e,t,n,r,i,a,o,s)=>{let c=e.index?e.toNonIndexed():e.clone();c.scale(t,n,r),c.translate(i,a,o),c.deleteAttribute(`uv`);let l=c.attributes.position.count,u=new Float32Array(l*3);for(let e=0;e<l;e++)u.set(s,e*3);c.setAttribute(`color`,new $a(u,3)),c.computeVertexNormals(),m.push(c)},g=new ec(.5,1);h(new Zs(.11,.2,3,7),1,1,1,0,1.5,0,[.16,.12,.09]);for(let[e,t,n,r,i]of[[0,3.6,0,3,[.1,.2,.12]],[.9,3.1,.3,2.1,[.08,.17,.1]],[-.8,3.3,-.4,2.3,[.12,.23,.13]],[.1,4.5,-.2,2,[.14,.26,.15]],[-.2,3,.9,1.9,[.07,.15,.1]]])h(g,r,r*.8,r,e,t,n,i);this.instancedUnit(e,$f(m),new hc({vertexColors:!0,flatShading:!0,roughness:.95}),f,e=>e,!0);for(let[e,t,r]of p)r<.91?(n.metal.box(e,.42,t,.5,.84,.5,{uv:1,color:[.12,.22,.16]}),n.metal.box(e,.87,t,.56,.06,.56,{uv:1,color:[.08,.1,.1]})):r<.95?(n.metal.box(e,.35,t,.26,.7,.26,{uv:1,color:[.75,.16,.12]}),n.metal.box(e,.5,t,.44,.14,.14,{uv:1,color:[.75,.16,.12]})):n.metal.box(e,.55,t,.55,1.1,.5,{uv:1,color:r<.975?[.2,.35,.7]:[.8,.65,.15]});let _=[],v=[];for(let e=0;e<=o;e++){let t=(e-s-.5)*a;for(let r of[!1,!0]){let i=null;for(let o=-l/2+a/2-12;o<l/2;o+=a/2){let c=o+(Vp(e*31+Math.round(o))-.5)*3,l=r?c:t-5.9,u=r?t-5.9:c,d=((c+(s+.5)*a)%a+a)%a;if(!(d<8||d>a-8)){if(n.metal.box(l,4.6,u,.2,9.2,.2,{uv:1.5,color:[.13,.1,.08]}),n.metal.box(l,8.6,u,r?.12:2.2,.12,r?2.2:.12,{uv:1.5,color:[.13,.1,.08]}),i)for(let e of[-1,0,1])for(let t=0;t<8;t++){let n=t/8,a=(t+1)/8,o=e=>8.6-Math.sin(e*Math.PI)*1.1,s=r?0:e,c=r?e:0;_.push(i[0]+(l-i[0])*n+s,o(n),i[1]+(u-i[1])*n+c,i[0]+(l-i[0])*a+s,o(a),i[1]+(u-i[1])*a+c)}i=[l,u]}}}for(let e=0;e<=o;e++){let r=(e-s-.5)*a,i=t-5.7,o=r+5.7;n.metal.box(i,2.9,o,.18,5.8,.18,{uv:1.5,color:[.1,.11,.12]}),n.metal.box(i+1.8,5.7,o,3.6,.12,.12,{uv:1.5,color:[.1,.11,.12]}),n.metal.box(i+3.5,5.25,o,.34,1,.34,{uv:1.5,color:[.06,.06,.07]}),v.push({x:i+3.5,y:5.25,z:o,sx:.22,sy:.22,sz:.4})}}let y=new mo;y.setAttribute(`position`,new q(_,3));let b=new Fs(y,new Cs({color:`#020305`}));b.frustumCulled=!1,e.add(b),this.amberMesh=this.instancedUnit(e,Y.ball,this.amber,v,e=>e);let x=new Float32Array(v.length*3);v.forEach((e,t)=>x.set([e.x,e.y,e.z],t*3));let S=new mo;S.setAttribute(`position`,new $a(x,3)),this.amberHalo=new Vs(S,new Is({map:i.glow,color:`#ffa020`,size:2.6,transparent:!0,depthWrite:!1,blending:2})),this.amberHalo.frustumCulled=!1,e.add(this.amberHalo)}buildFx(){let e=e=>{let t=new mo,n={N:600,n:0,pos:new Float32Array(1800),col:new Float32Array(2400),size:new Float32Array(600),vel:new Float32Array(1800),life:new Float32Array(600),max:new Float32Array(600),grav:new Float32Array(600)};return t.setAttribute(`position`,new $a(n.pos,3)),t.setAttribute(`aCol`,new $a(n.col,4)),t.setAttribute(`aSize`,new $a(n.size,1)),n.pts=new Vs(t,new pc({transparent:!0,depthWrite:!1,blending:e?2:1,uniforms:{scale:{value:600}},vertexShader:`attribute vec4 aCol; attribute float aSize; uniform float scale; varying vec4 vC; void main(){ vC = aCol; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * scale / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec4 vC; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(0.5, 0.15, d)); }`})),n.pts.frustumCulled=!1,this.scene.add(n.pts),n};this.pA=e(!0),this.pN=e(!1)}emit(e,t,n,r,i,a,o,s,c,l,u=9,d=1){this.col.set(l);for(let l=0;l<t;l++){let t=e.n=(e.n+1)%e.N,l=Math.random()*6.283,f=a*(.3+Math.random()*.7);e.pos.set([n+(Math.random()-.5)*.3*d,r+(Math.random()-.5)*.3*d,i+(Math.random()-.5)*.3*d],t*3),e.vel.set([Math.cos(l)*f,o*(.4+Math.random()*.8),Math.sin(l)*f],t*3),e.life[t]=e.max[t]=s*(.6+Math.random()*.6),e.size[t]=c*(.6+Math.random()*.8),e.grav[t]=u,e.col.set([this.col.r,this.col.g,this.col.b,1],t*4)}}stepFx(e,t,n){if(!n)for(let e=0;e<5;e++){let e=Math.random()*6.283,n=2+Math.random()*16;this.emit(this.pA,1,t.x+Math.cos(e)*n,.1,t.z+Math.sin(e)*n,.5,.9,.22,.09,`#5d6f8f`,6,0)}for(let t of[this.pA,this.pN]){for(let n=0;n<t.N;n++){if(t.life[n]<=0){t.col[n*4+3]=0;continue}t.life[n]-=e;let r=n*3;t.vel[r+1]-=t.grav[n]*e,t.pos[r]+=t.vel[r]*e,t.pos[r+1]+=t.vel[r+1]*e,t.pos[r+2]+=t.vel[r+2]*e,t.pos[r+1]<.06&&(t.pos[r+1]=.06,t.vel[r]*=.5,t.vel[r+1]=0,t.vel[r+2]*=.5),t.col[n*4+3]=Math.max(0,Math.min(1,t.life[n]/t.max[n]*2))}for(let e of[`position`,`aCol`,`aSize`])t.pts.geometry.attributes[e].needsUpdate=!0;t.pts.material.uniforms.scale.value=this.renderer.domElement.height*.5/Math.tan(this.camera.fov*Math.PI/360)}this.corpses=this.corpses.filter(t=>{t.t+=e;let n=t.r,r=Math.min(1,t.t/.45),i=1-(1-r)*(1-r);if(n.body.rotation.x=t.from+(1.45*t.dir-t.from)*i,n.body.position.y=t.hip+(.2-t.hip)*i,n.blob.scale.setScalar(1+i*.8),t.t>14&&(n.root.position.y=-(t.t-14)*.25),t.t>17){this.scene.remove(n.root),n.root.position.y=0;let e=this.rigPool.get(n.code)||[];return this.rigPool.set(n.code,e),e.push(n),!1}return!0})}fx(e,t){if(e.type===`hit`){let t=null,n=1.8;for(let r of this.rigs.values()){let i=Math.hypot(r.root.position.x-e.x,r.root.position.z-e.z);i<n&&(n=i,t=r)}t&&(t.flinch=1),this.emit(this.pN,12,e.x,1.25,e.z,2.6,2.2,.6,.11,`#5a0c0a`),this.emit(this.pA,5,e.x,1.25,e.z,3.5,2.5,.18,.1,`#ffd9a0`)}else if(e.type===`kill`){this.emit(this.pN,26,e.x,1.2,e.z,3.2,3,.8,.13,`#4a0806`);let t=null,n=2.2;for(let[r,i]of this.rigs){let a=Math.hypot(i.root.position.x-e.x,i.root.position.z-e.z);a<n&&(n=a,t=r)}if(t!==null){let e=this.rigs.get(t);this.rigs.delete(t),yp(e,!1),e.rings&&e.rings.forEach(e=>e.visible=!1),this.corpses.push({r:e,t:0,from:e.body.rotation.x,hip:e.body.position.y,dir:Math.random()<.5?1:-1})}}else if(e.type===`burst`)this.emit(this.pA,70,e.x,1.2,e.z,6,5,.9,.22,`#b6ff3a`,7),this.flashL.color.set(`#b6ff3a`),this.flashL.position.set(e.x,1.5,e.z),this.flashL.intensity=200;else if(e.type===`doorbreak`)this.emit(this.pN,24,e.x,1.3,e.z,3.5,3,.9,.16,`#6a4a2a`);else if(e.type===`blast`)this.emit(this.pA,120,e.x,1,e.z,11,9,1.2,.3,`#ff8a2a`,8,3),this.emit(this.pN,60,e.x,1.5,e.z,5,6,2.2,.9,`#1a1614`,1.5,3),this.flashL.color.set(`#ffb060`),this.flashL.position.set(e.x,2.5,e.z),this.flashL.intensity=900,this.shake=Math.max(this.shake,.5);else if(e.type===`swing`){let t=this.players.get(e.id);t&&(t.swingT=.42)}else e.type===`hurt`&&e.id===t?this.shake=Math.max(this.shake,.22):e.type===`hightide`&&(this.flash=1)}drawOps(e,t){if(!e)return;let n=e.dark.join()+`|`+e.roomDark.join();n!==this.darkKey&&(this.darkKey=n,this.buildLights(new Set(e.dark),new Set(e.roomDark)));let r=e.barriers.length+`:`+e.boxes.length+`:`+e.dark.join();if(r!==this.extraKey||!this.extra){this.extraKey=r,this.extra&&this.staticGroup.remove(this.extra),this.extra=new da,this.staticGroup.add(this.extra);for(let[t,n,r,i]of e.barriers){let e=new is(Np(!1),new hc({color:`#16110e`,roughness:1}));e.position.set(t,0,n),e.scale.set(Math.max(r,i),2.2,Math.min(r,i)),e.rotation.set(.05,r>=i?0:Math.PI/2,.12),e.castShadow=!0,this.extra.add(e);let a=new zo(new To({map:this.T.glow,color:new K(`#ff5a1a`).multiplyScalar(2),transparent:!0,depthWrite:!1,blending:2}));a.position.set(t,1,n),a.scale.setScalar(4.5),this.extra.add(a)}for(let[t,n,r]of e.boxes){let i=new da;i.position.set(t,0,n),Z(i,Y.box,X(`#b8941f`),.7,1.4,.5,0,.7,0),Z(i,Y.box,X(`#15161a`),.5,.3,.52,0,1,0),Z(i,Y.ball,fp(e.dark.includes(r)?`#ff3b2f`:`#58ff9a`,3),.12,.12,.12,0,1.52,0,!1),this.extra.add(i)}}for(this.fuseMeshes=this.fuseMeshes||[];this.fuseMeshes.length<e.fuses.length;){let e=new zo(new To({map:this.T.glow,color:new K(`#ff3b2f`).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:2}));e.scale.setScalar(2.2),this.scene.add(e),this.fuseMeshes.push(e)}this.fuseMeshes.forEach((n,r)=>{let i=e.fuses[r];n.visible=!!i&&Math.sin(t*14)>0,i&&n.position.set(i[0],1.9,i[1])})}buildExit(e){let t=new da;t.position.set(e.x,0,e.z);let n=new Xs(u.night.exit.radius,48);n.rotateX(-Math.PI/2);let r=new is(n,new Ko({map:this.T.pad,color:`#6f8fd8`,transparent:!0,opacity:.85,depthWrite:!1}));r.position.y=.09,t.add(r);let i=new is(new Zs(.5,.5,90,10,1,!0),new Ko({color:`#6f8fd8`,transparent:!0,opacity:.3,depthWrite:!1,fog:!1,blending:2,side:2}));i.position.set(0,45,-4),t.add(i);let a=new da;a.position.set(0,0,-4),t.add(a);let o=null;if(e.name===`boat`){let e=X(`#d8dde6`),t=X(`#1f4f78`);Z(a,Y.box,e,5.2,.9,2.2,-.4,1.25,0),Z(a,Y.cone,e,.9,2.2,2.2,3.3,1.25,0).rotation.z=-Math.PI/2,Z(a,Y.box,t,5.3,.22,2.3,-.4,1.62,0),Z(a,Y.box,e,1.8,1,1.6,-.6,2.2,0),Z(a,Y.box,X(`#0b1018`),1.85,.4,1.65,-.6,2.35,0),Z(a,Y.box,X(`#15161a`),.5,.9,.6,-3.2,1.3,0),Z(a,Y.box,X(`#2a2c31`),6.4,.16,1.6,0,.62,0);for(let e of[-.95,.95])for(let t of[-1.4,-.4]){let n=Z(a,Y.rod,X(`#0c0c0e`),.7,.3,.7,t,.35,e);n.rotation.x=Math.PI/2}Z(a,Y.ball,fp(`#ffd9a0`,3),.18,.18,.18,-.6,2.85,0,!1)}else{let e=X(`#3c4a34`),t=X(`#15171a`);Z(a,Y.ball,e,3.6,2,2,0,1.75,0),Z(a,Y.ball,X(`#0b1018`),1.9,1.5,1.8,1.05,1.9,0);let n=Z(a,Y.rod,e,.4,4.2,.4,-3.3,2,0);n.rotation.z=Math.PI/2-.08,Z(a,Y.box,e,.9,1.2,.1,-5.2,2.6,0).rotation.z=-.5;for(let e of[-.9,.9]){Z(a,Y.box,t,3.4,.08,.1,.1,.35,e);for(let n of[-.8,1])Z(a,Y.box,t,.07,.6,.07,n,.65,e)}Z(a,Y.rod,t,.16,.6,.16,0,2.95,0),o=new da,o.position.y=3.25,a.add(o),Z(o,Y.box,t,8.8,.05,.28),Z(o,Y.box,t,.28,.05,8.8),Z(a,Y.ball,fp(`#ff3b2f`,3),.16,.16,.16,-5.3,3.2,0,!1)}return t.userData={pad:r,beam:i,rotor:o,spin:0},this.staticGroup.add(t),t}setNight(e){if(e){if(!this.cordon||this.cordon.parent!==this.staticGroup){this.cordon=new da,this.staticGroup.add(this.cordon),this.cordonAt=-1,this.cordonTex=this.T.hazard.clone(),this.cordonTex.needsUpdate=!0;let t=new Ko({map:this.cordonTex,color:new K(1.5,1.5,1.5),transparent:!0,opacity:.75,side:2,depthWrite:!1});for(let e=0;e<4;e++){let e=new is(new nc(1,1),t);e.frustumCulled=!1,this.cordon.add(e)}this.exitMeshes=e.exits.map(e=>this.buildExit(e))}if(e.limit!==this.cordonAt){this.cordonAt=e.limit;let t=e.limit;this.cordon.visible=t>0,this.cordonTex.repeat.set(t*2/5,2),this.cordon.children.forEach((e,n)=>{e.scale.set(t*2,10,1),e.position.set(n===0?t:n===1?-t:0,5,n===2?t:n===3?-t:0),e.rotation.y=n<2?Math.PI/2:0})}this.cordonTex.offset.x=performance.now()/4e3,e.exits.forEach((e,t)=>{let n=this.exitMeshes[t],r=n.userData;n.visible=e.state!==`gone`;let i=Pp[e.state]||`#6f8fd8`;r.pad.material.color.set(i),r.beam.material.color.set(i),r.beam.material.opacity=e.state===`waiting`?.22:.4+Math.sin(performance.now()/180)*.12,r.rotor&&(r.spin=Hp(r.spin,e.state===`waiting`?0:1,.01),r.rotor.rotation.y+=r.spin*.55)})}}assignLights(e,t){let n=O(this.map,e,t),r=this.lightSources.map(r=>[r,(r.x-e)**2+(r.z-t)**2-(r.room&&r.room===n?1e5:0)+(r.sign?150:0)]).sort((e,t)=>e[1]-t[1]).slice(0,this.lightPool.length);this.lightPool.forEach((e,t)=>{let n=r[t]&&r[t][0];n?(e.position.set(n.x,n.y,n.z),e.color.set(n.color),e.intensity=n.power,e.distance=n.reach):e.intensity=0})}drawDead(e,t,n=!1){let r=this.focus||{x:0,z:0},i=this.dt||.016,a=this.level>=3?14:34,o=e.map(e=>[e,(e[2]-r.x)**2+(e[3]-r.z)**2-(e[1]>=2?1e6:0)]).sort((e,t)=>e[1]-t[1]),s=new Set,c=0;o.forEach(([e,r],o)=>{let[l,u,d,f,p,m]=e;if(o>=a){if(c>=500)return;let e=this.dummy;e.position.set(d,0,f),e.rotation.set(0,p,m===0?Math.sin(t*1.1+l)*.07:0),e.scale.setScalar(u===1?1:.96),e.updateMatrix(),this.far.setMatrixAt(c,e.matrix),this.far.setColorAt(c++,this.col.set(m===2?`#ff3a24`:u===1?`#c9a59a`:Ep[u]||`#6f8372`));return}s.add(l);let h=this.rigs.get(l);if(!h){let e=this.rigPool.get(u);h=e&&e.length?e.pop():this.newDead(u,l),h.px=null,h.speed=0,h.fresh=!0,h.cur=null,h.lunge=h.flinch=0,h.prevSt=0,h.blob.scale.setScalar(1),this.scene.add(h.root),this.rigs.set(l,h)}if(gp(h,d,f,i,u===1||u===4?1.9:2.6),h.root.position.set(d,0,f),h.yawS===void 0||h.fresh)h.yawS=p,h.fresh=!1;else{let e=p-h.yawS;e=Math.atan2(Math.sin(e),Math.cos(e)),h.yawS+=e*Math.min(1,i*9)}h.root.rotation.y=h.yawS,h.prevSt===2&&m!==2&&(h.lunge=1),h.prevSt=m,h.lunge=Math.max(0,(h.lunge||0)-i*3.5),h.flinch=Math.max(0,(h.flinch||0)-i*3),vp(h,{t,dt:i,seed:l,style:m===0&&u<2?`dormant`:Tp[u],windup:m===2,awake:m>0,lunge:h.lunge,flinch:h.flinch}),yp(h,m===2),h.rings&&h.rings.forEach((e,n)=>{let r=(t*.8+n/3)%1;e.visible=m>0,e.scale.setScalar(.35+r*2.4),e.position.z=-.25-r*2.6,e.material.opacity=(1-r)*.75}),h.tips&&h.tips.forEach((e,n)=>{e.visible=Math.sin(t*9+n*2.1)>-.3}),h.disc&&(h.disc.material.opacity=.32+Math.sin(t*3+l)*.1),h.mark&&(h.mark.visible=n&&m===0)}),this.far.count=c,this.far.instanceMatrix.needsUpdate=!0,this.far.instanceColor&&(this.far.instanceColor.needsUpdate=!0);for(let[e,t]of this.rigs)if(!s.has(e)){this.scene.remove(t.root),this.rigs.delete(e),yp(t,!1);let n=t.code;this.rigPool.has(n)||this.rigPool.set(n,[]),this.rigPool.get(n).push(t)}}newDead(e,t){let n=Op(e,t);if(n.code=e,e>=2){let t=new Xs(1,24);t.rotateX(-Math.PI/2),n.disc=new is(t,new Ko({map:this.T.glow,color:Ep[e],transparent:!0,opacity:.35,depthWrite:!1,blending:2})),n.disc.position.y=.12,n.disc.scale.setScalar(2.4),n.root.add(n.disc)}else n.mark=Z(n.root,Y.cone,fp(`#58ff9a`,1.2),.1,.16,.1,0,2.12,0,!1),n.mark.rotation.x=Math.PI,n.mark.visible=!1;return n}drawFixtures(e,t){let n=new Set,r=new Set;for(let[t,r,i]of e){n.add(t),this.doorState.set(t,r);let e=this.doorMeshes.get(t);if(!e){let n=this.map.doorById.get(t);if(!n)continue;let i=n.w>n.d,a=i?n.w:n.d;e=new da,e.position.set(i?n.x-a/2:n.x,0,i?n.z:n.z-a/2);let o=e.userData={base:i?0:-Math.PI/2,swing:i?1.75*n.nz:-1.75*n.nx,open:+(r===`open`)};o.panel=Z(e,Y.box,X([`#5b3a22`,`#3d4652`,`#59302a`,`#4a4a3a`][t%4]),a-.04,2.36,.09,a/2,1.2,0),Z(o.panel,Y.box,X(`#c9a85a`),.05,.03,1.6,.36,-.04,0),Z(o.panel,Y.box,X(`#0c0f15`),.46,.2,1.2,0,.26,0),o.planks=new da,e.add(o.planks);for(let[e,t]of[[.8,.12],[1.5,-.1],[2,.07]]){let n=Z(o.planks,Y.box,X(`#8a6a42`),a+.5,.22,.2,a/2,e,0);n.rotation.z=t}for(let e of[.02,a-.02])Z(o.planks,Y.box,fp(`#ff8a2a`,2.6),.05,2.3,.14,e,1.2,0,!1);o.lock=Z(e,Y.box,fp(`#ff3b2f`,3),.1,.1,.5,a/2,2.52,0,!1),o.debris=new da,e.add(o.debris);let s=Z(o.debris,Y.box,o.panel.material,a*.7,.07,.6,a/2,.14,Math.sign(o.swing)*-.9);s.rotation.y=.5,Z(o.debris,Y.box,o.panel.material,a*.4,.07,.35,a*.3,.14,Math.sign(o.swing)*-1.7).rotation.y=-.8,this.scene.add(e),this.doorMeshes.set(t,e)}let a=e.userData;a.open=Hp(a.open,+(r===`open`),.16),e.rotation.y=a.base+a.swing*a.open,a.panel.visible=r!==`broken`,a.debris.visible=r===`broken`,a.planks.visible=!!i&&r!==`broken`&&r!==`open`,a.lock.visible=r===`locked`&&!i}for(let[e,n,i]of t){r.add(e);let t=this.shelfMeshes.get(e);if(!t){let n=this.map.shelfById.get(e);if(!n)continue;let r=n.w>=n.d,i=Math.max(n.w,n.d),a=Math.min(n.w,n.d);t=new da,t.position.set(n.x,0,n.z),t.rotation.y=r?0:Math.PI/2;let o=X(`#2a2d33`);for(let e of[-i/2+.04,i/2-.04])Z(t,Y.box,o,.07,n.h+.25,a,e,(n.h+.25)/2,0);for(let e of[.12,.58,1.04])Z(t,Y.box,X(`#4a4438`),i,.05,a,0,e,0);Z(t,Y.box,o,i,n.h+.2,.04,0,(n.h+.2)/2,0);let s=[`#b5462e`,`#d9b36c`,`#3f7fb5`,`#7fae5a`,`#d8d8d2`,`#a8936a`],c=[.15,.61,1.07];t.userData.stock=c.map((n,r)=>{let a=new da;for(let t=0;t<4;t++){let o=Vp(e*17+r*5+t),c=.22+o*.14,l=.2+Vp(e+t*3+r)*.18;Z(a,Y.box,X(s[Math.floor(o*6)]),c,l,.24,-i/2+.3+t*(i-.5)/3.2,n+l/2,t%2?.16:-.16)}return t.add(a),a}),t.userData.lock=Z(t,Y.box,fp(`#b48cff`,2.6),i+.06,.06,a+.06,0,n.h+.28,0,!1),this.scene.add(t),this.shelfMeshes.set(e,t)}t.userData.stock.forEach((e,t)=>{e.visible=n>t||t===2&&n>=3}),t.userData.lock.visible=!!i}for(let[e,t]of this.doorMeshes)n.has(e)||(this.scene.remove(t),this.doorMeshes.delete(e));for(let[e,t]of this.shelfMeshes)r.has(e)||(this.scene.remove(t),this.shelfMeshes.delete(e))}drawSocial(e,t){if(!e)return;let n=new Set,r=this.dt||.016;for(let i of e.survivors){n.add(i.id);let e=this.svMeshes.get(i.id);e||(e=wp(i),this.scene.add(e.root),this.svMeshes.set(i.id,e)),gp(e,i.x,i.z,r),e.root.position.set(i.x,0,i.z),e.root.rotation.y=i.yaw,vp(e,{t,dt:r,seed:i.id,crouch:i.crouch||i.state===`waiting`,cower:i.state===`waiting`,panic:i.panic,cough:i.cough})}for(let[e,t]of this.svMeshes)n.has(e)||(this.scene.remove(t.root),this.svMeshes.delete(e));let i=[...e.flares.map(e=>[e[0],e[1],`#6fff8a`,.5]),...e.rescue.map(e=>[e[0],e[1],`#4d9dff`,.32]),...e.marks.map(e=>[e[0],e[1],`#ffffff`,.3])];for(this.beams=this.beams||[];this.beams.length<i.length;){let e=new is(new Zs(.35,.6,80,10,1,!0),new Ko({transparent:!0,depthWrite:!1,fog:!1,blending:2,side:2})),t=new Xs(3,28);t.rotateX(-Math.PI/2);let n=new is(t,new Ko({map:this.T.glow,transparent:!0,depthWrite:!1,blending:2}));n.position.y=-39.88,e.add(n),this.scene.add(e),this.beams.push(e)}this.beams.forEach((e,n)=>{let r=i[n];e.visible=!!r,r&&(e.position.set(r[0],40,r[1]),e.material.color.set(r[2]),e.children[0].material.color.set(r[2]),e.material.opacity=r[3]+Math.sin(t*4)*.08)})}drawItems(e,t){let n=new Set;for(let[r,i,a,o]of e){n.add(r);let e=this.itemMeshes.get(r);if(!e){e=new da;let t=Mp(i),n=i===`fuel`||i===`battery`,a=jp[i]||`#e9ecef`;e.add(t),e.userData.model=t;let o=new Xs(n?1.5:.8,24);o.rotateX(-Math.PI/2);let s=new is(o,new Ko({map:this.T.glow,color:a,transparent:!0,opacity:.55,depthWrite:!1,blending:2}));if(s.position.y=.12,e.add(s),n){let t=new is(new Zs(.035,.035,2.6,6,1,!0),new Ko({color:a,transparent:!0,opacity:.4,depthWrite:!1,blending:2}));t.position.y=1.5,e.add(t)}this.scene.add(e),this.itemMeshes.set(r,e)}e.position.set(a,0,o);let s=e.userData.model;s.position.y=.55+Math.sin(t*2+r)*.06,s.rotation.y=t*.9+r,s.rotation.z=.25}for(let[e,t]of this.itemMeshes)n.has(e)||(this.scene.remove(t),this.itemMeshes.delete(e))}tracer(e,t,n,r){let i=new is(Y.box,fp(`#fff0b8`,4));i.scale.set(.035,.035,r),i.position.set(e-Math.sin(n)*r/2,1.32,t-Math.cos(n)*r/2),i.rotation.y=n,i.userData.until=performance.now()+75,this.scene.add(i),this.tracers.push(i),this.flashL.position.set(e-Math.sin(n)*.8,1.4,t-Math.cos(n)*.8),this.flashL.intensity=120,this.emit(this.pA,7,e-Math.sin(n)*.7,1.33,t-Math.cos(n)*.7,1.2,.4,.07,.42,`#ffd27a`,0,.4);for(let n of this.players.values())Math.hypot(n.root.position.x-e,n.root.position.z-t)<1.2&&(n.recoil=1)}setTide(e){this.high=e}project(e,t,n){let r=this.v.set(e,t,n).applyMatrix4(this.camera.matrixWorldInverse);return r.z>-.4?null:(r.applyMatrix4(this.camera.projectionMatrix),[(r.x*.5+.5)*innerWidth,(-r.y*.5+.5)*innerHeight])}solidAt(e,t){for(let n of this.map.grid.near(e,t))if(!n.shelf&&(n.wall||n.door||n.h>=2.5)){if(n.door){let e=this.doorState.get(n.id)??n.state;if(e===`open`||e===`broken`)continue}if(Math.abs(e-n.x)<n.w/2+.3&&Math.abs(t-n.z)<n.d/2+.3)return!0}return!1}draw(e,t,n){let r=performance.now(),i=r-this.last,a=this.dt=Math.min(.1,i/1e3),o=r/1e3;this.last=r,this.frame++,this.adapt(i);let s=new Set,c=null,l=[];for(let n of e){s.add(n.id);let e=this.players.get(n.id);e||(e=Sp(u.lobby.squadColors[n.squad%4],n.seat??0),this.scene.add(e.root),this.players.set(n.id,e)),e.root.visible=n.state!==`lost`&&n.state!==`extracted`&&n.state!==`tide`,gp(e,n.x,n.z,a),e.root.position.set(n.x,0,n.z),e.root.rotation.y=n.yaw,e.swingT=Math.max(0,(e.swingT||0)-a),e.recoil=Math.max(0,(e.recoil||0)-a*7);let r=Math.floor(e.phase/Math.PI);r!==e.step&&(e.step=r,e.speed>1.2&&e.root.visible&&!O(this.map,n.x,n.z)&&this.emit(this.pA,3,n.x,.1,n.z,1.3,1.3,.28,.08,`#8094b8`,7,.6)),vp(e,{t:o,dt:a,seed:n.seat||0,...Cp(e,n),swingQ:e.swingT>0?1-e.swingT/.42:0,recoil:e.recoil}),n.id===t&&(c=n),n.light&&e.root.visible&&l.push(n)}for(let[e,t]of this.players)s.has(e)||(this.scene.remove(t.root),this.players.delete(e));let d=this.camera;if(c){this.focus=c;let e=this.mood===`down`,r=e?3.3:4.6,i=Math.sin(n),o=Math.cos(n),s=e?Math.max(this.pitch,.45):this.pitch,l=Math.cos(s),u=o*.6,f=-i*.6,p=c.x+u,m=c.z+f,h=e?.7:c.mode===`crouch`?1.15:1.55,g=r;for(let e=1;e<=14;e++){let t=r*e/14;if(this.solidAt(p+i*t*l,m+o*t*l)){g=Math.max(.5,r*(e-1)/14-.15);break}}this.boom=g<this.boom?g:Hp(this.boom,g,Math.min(1,a*4));let _=p+i*this.boom*l,v=m+o*this.boom*l,y=h+Math.sin(s)*this.boom+Math.max(0,2.4-this.boom)*.45,b=O(this.map,_,v);b&&(y=Math.min(y,2.78)),d.position.set(_,Math.max(.35,y),v),this.heroL.position.set(_-o*1.2,Math.min(b?2.6:9,y+.9),v+i*1.2),d.lookAt(c.x+u-i*4,h-.1-Math.sin(s)*.6,c.z+f-o*4),e&&d.rotateZ(.14);{let e=this.players.get(t),n=62+(e?Math.max(0,Math.min(1,(e.speed-4.2)/2))*7:0);Math.abs(d.fov-n)>.05&&(d.fov+=(n-d.fov)*Math.min(1,a*5),d.updateProjectionMatrix())}this.shake>.005&&(d.position.x+=(Math.random()-.5)*this.shake,d.position.y+=(Math.random()-.5)*this.shake*.6,d.rotateZ((Math.random()-.5)*this.shake*.12),this.shake*=.002**a),this.stepFx(a,d.position,!!b);let x=this.players.get(t);x&&(x.root.visible=x.root.visible&&this.boom>1.25),(this.frame%12==1||this.needLights)&&this.lightSources&&(this.needLights=!1,this.assignLights(c.x,c.z));let S=Math.round(c.x/2)*2,C=Math.round(c.z/2)*2;this.moon.target.position.set(S,0,C),this.moon.position.set(S+this.moonDir.x*150,this.moonDir.y*150,C+this.moonDir.z*150),this.rain.visible=!b,this.rainMat.uniforms.cam.value.copy(d.position)}l.sort((e,n)=>(e.id===t?-1:+(n.id===t))||(c?Math.hypot(e.x-c.x,e.z-c.z)-Math.hypot(n.x-c.x,n.z-c.z):0));let f=l[0]&&l[0].id===t;this.spots.forEach((e,t)=>{let n=t===0?f?l[0]:null:l[f?t:t-1],r=this.beamsL[t];if(r.visible=!!n,!n){e.intensity=0;return}r.position.set(n.x-Math.sin(n.yaw)*.3,n.state===`downed`?.4:1.33,n.z-Math.cos(n.yaw)*.3),r.rotation.set(-.07,n.yaw,0,`YXZ`);let i=n.state===`downed`?.4:1.35;e.intensity=130,e.position.set(n.x-Math.sin(n.yaw)*.25,i,n.z-Math.cos(n.yaw)*.25),e.target.position.set(n.x-Math.sin(n.yaw)*10,.7,n.z-Math.cos(n.yaw)*10)});let p=Math.min(1,a*2.5),m=this.moodK;m.down=Hp(m.down,+(this.mood===`down`),p),m.lost=Hp(m.lost,+(this.mood===`lost`),p),this.tideK=Hp(this.tideK,+!!this.high,Math.min(1,a*.8));let h=this.grade.uniforms,g=this.tideK;if(h.time.value=o,h.sat.value=(1.06-.12*g)*(1-.6*m.down)*(1-.95*m.lost),h.vig.value=.55+.3*m.down+.15*g,h.gain.value=1-.35*m.lost,h.tint.value.set(1+.25*g+.3*m.down,1-.14*g-.25*m.down,1-.2*g-.25*m.down),this.scene.fog.color.copy(Fp).lerp(Ip,g),this.scene.fog.density=.0125+.004*g,this.skyMat.uniforms.tide.value=g,this.skyMat.uniforms.fogC.value.copy(this.scene.fog.color),this.hemi.color.set(`#4a6ba8`).lerp(this.col.set(`#a8504a`),g*.8),this.sky.position.copy(d.position),this.moonSprite.position.copy(d.position).addScaledVector(this.moonDir,800),this.rainMat.uniforms.time.value=o,this.beaconPts)for(let e of this.beaconPts)e.material.opacity=Math.sin(o*2.2)>.3?1:.08;this.flashL.intensity*=.6,this.flashL.intensity<1&&this.flashL.color.set(`#ffe2a0`),this.nextBolt-=a,this.nextBolt<0&&(this.nextBolt=18+Math.random()*30,this.flash=.8+Math.random()*.4),this.flash*=.02**a;let _=this.flash*(.6+.4*Math.sin(o*60));if(this.skyMat.uniforms.flash.value=_,this.skyMat.uniforms.time.value=o,this.hemi.intensity=.85+_*5,this.moon.intensity=1.7+_*6,this.amberMesh){let e=Math.sin(o*4.2)>0;this.amberMesh.material=e?this.amber:this.amberOff,this.amberHalo.material.opacity=e?.9:.05}this.tracers=this.tracers.filter(e=>e.userData.until<r?(this.scene.remove(e),!1):!0),this.level>=3?(this.moon.castShadow=!1,this.renderer.render(this.scene,this.camera)):this.composer.render(a)}};function Gp(e,t){let n=`let t=setInterval(()=>postMessage(0), ${1e3/e});`,r=new Worker(URL.createObjectURL(new Blob([n],{type:`text/javascript`})));return r.onmessage=t,()=>r.terminate()}var Kp=null,qp=null;function Jp(){Kp||(Kp=new(window.AudioContext||window.webkitAudioContext),qp=Kp.createGain(),qp.gain.value=.5,qp.connect(Kp.destination))}function Yp(e,t,n,r){let i=Math.max(0,1-Math.hypot(e,t)/r),a=Math.cos(n)*e-Math.sin(n)*t;return{vol:i*i,pan:Math.max(-1,Math.min(1,a/10))}}function Xp({freq:e=200,to:t=e,dur:n=.2,type:r=`sine`,vol:i=1,pan:a=0,noise:o=!1}){if(!Kp||i<=.002)return;let s=Kp.currentTime,c=Kp.createGain(),l=Kp.createStereoPanner();l.pan.value=a,c.gain.setValueAtTime(i,s),c.gain.exponentialRampToValueAtTime(.001,s+n);let u;if(o){let t=Kp.createBuffer(1,Kp.sampleRate*n,Kp.sampleRate),r=t.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;u=Kp.createBufferSource(),u.buffer=t;let i=Kp.createBiquadFilter();i.type=`lowpass`,i.frequency.value=e,u.connect(i),i.connect(c)}else u=Kp.createOscillator(),u.type=r,u.frequency.setValueAtTime(e,s),u.frequency.exponentialRampToValueAtTime(Math.max(20,t),s+n),u.connect(c);c.connect(l),l.connect(qp),u.start(s),u.stop(s+n+.02)}function Zp(e,t,n){if(!Kp)return;let r=r=>Yp((e.x??t.x)-t.x,(e.z??t.z)-t.z,n,r);if(e.type===`sound`&&e.k===`shot`){let t=r(e.r);Xp({noise:!0,freq:2400,dur:.22,vol:t.vol*1.2,pan:t.pan})}else if(e.type===`sound`&&e.k===`melee`){let e=r(20);Xp({noise:!0,freq:500,dur:.1,vol:e.vol*.6,pan:e.pan})}else if(e.type===`sound`&&(e.k===`smash`||e.k===`pry`)){let t=r(e.r*2);Xp({noise:!0,freq:900,dur:.3,vol:t.vol,pan:t.pan})}else if(e.type===`sound`&&(e.k===`pick`||e.k===`jimmy`||e.k===`lift`)){let e=r(8);Xp({freq:1800,dur:.03,type:`square`,vol:e.vol*.15,pan:e.pan})}else if(e.type===`sound`&&e.k===`weld`){let e=r(15);Xp({noise:!0,freq:5e3,dur:.5,vol:e.vol*.25,pan:e.pan})}else if(e.type===`bang`){let e=r(45);Xp({freq:90,to:50,dur:.18,type:`square`,vol:e.vol*.8,pan:e.pan})}else if(e.type===`doorbreak`){let e=r(60);Xp({noise:!0,freq:700,dur:.6,vol:e.vol*1.2,pan:e.pan})}else if(e.type===`moan`){let e=r(40);Xp({freq:95,to:70,dur:.9,type:`sawtooth`,vol:e.vol*.5,pan:e.pan})}else if(e.type===`hit`){let e=r(25);Xp({freq:160,to:60,dur:.12,type:`square`,vol:e.vol*.4,pan:e.pan})}else if(e.type===`warning`)for(let e=0;e<3;e++)setTimeout(()=>Xp({freq:55,to:45,dur:1.2,type:`sawtooth`,vol:.6}),e*1300);else e.type===`hightide`?Xp({noise:!0,freq:300,dur:3,vol:.8}):e.type===`ebb`?Xp({freq:220,to:110,dur:1.5,vol:.3}):e.type===`hurt`&&e.id===t.id?Xp({freq:300,to:80,dur:.25,type:`square`,vol:.5}):e.type===`click`&&e.id===t.id&&Xp({freq:1200,dur:.04,type:`square`,vol:.2})}var Qp=[`Ada`,`Bishop`,`Cruz`,`Dutch`,`Echo`,`Finn`,`Gale`,`Hex`,`Iris`,`Jax`,`Kit`,`Lark`],$p=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),em=e=>Math.max(Math.abs(e.x),Math.abs(e.z)),tm=(e,t,n)=>Math.atan2(-(t-e.x),-(n-e.z)),nm=class{constructor(e){this.w=e,this.nav=e.social.nav||j(e.map),this.brains=new Map,this.claims=new Map,this.planBudget=0}fill(){let e=this.w,t=u.lobby.squads*u.lobby.squadSize;for(;e.players.size<t;){let t=e.freeSeat();if(t<0)break;let n=e.addPlayer(`bot`+t,Qp[t%Qp.length]);if(!n)break;n.bot=!0,this.adopt(n)}}adopt(e){this.brains.set(e.id,{style:e.seat%2?`loud`:`quiet`,path:null,pi:0,goal:null,think:Math.random(),stuck:0,lx:e.x,lz:e.z,pulse:0,doorT:0,seq:0,wait:0})}drop(e){this.brains.delete(e);for(let[t,n]of this.claims)n===e&&this.claims.delete(t)}route(e,t,n){let r=e.limit||0,i=this.nav.find(e.x,e.z,t,n,r);return i||(i=this.nav.find(t,n,e.x,e.z,r),i&&(i.reverse(),i.forEach(e=>{e.last=!1}),i.push({x:t,z:n,last:!0}))),i}setGoal(e,t,n){t.goal=n,t.path=null,t.pi=0,n&&(t.path=this.route(e,n.x,n.z),t.path||(t.goal=null,t.wait=1.5,n.shelf&&this.claims.set(n.shelf,`nobody`)))}step(e){let t=this.w;this.planBudget=2;for(let[n,r]of this.brains){let i=t.players.get(n);if(!i){this.drop(n);continue}let a=le();a.seq=++r.seq,a.yaw=i.yaw,a.slot=i.slot,i.state===`alive`&&this.think(i,r,a,e),t.setInput(n,a)}}think(e,t,n,r){let i=this.w,a=u.player,o=i.night;t.pulse+=r,t.wait=Math.max(0,t.wait-r);let s=t.pulse%.4<.2,c=[...i.players.values()].filter(t=>t.squad===e.squad&&t!==e),l=c.filter(e=>!e.bot&&e.state===`alive`).sort((t,n)=>$p(t,e)-$p(n,e))[0],d=null,f=11;for(let t of i.dead){if(t.state===`dormant`||t.dead)continue;let n=$p(t,e);n<f&&!me(i.map,e.x,e.z,t.x,t.z)&&(f=n,d=t)}for(let t of i.players.values()){if(t.state!==`tide`||!t.tideAlive)continue;let n=$p(t,e);n<f&&!me(i.map,e.x,e.z,t.x,t.z)&&(f=n,d=t)}if(d){if(n.yaw=tm(e,d.x,d.z),e.gun&&e.mag>0&&f>2.6)n.slot=1,n.aim=!0,n.atk=s,f<4&&(n.f=-1);else if(e.gun&&e.mag===0&&e.ammo.pistol>0&&f>5)n.slot=1,n.reload=s,n.f=-1;else if(n.slot=0,f<a.meleeReach-.2)n.atk=e.stamina>=u.weapons.bat.stamina,n.atk||(n.f=-1);else if(f<6)n.f=1;else return this.follow(e,t,n,r);t.lx=e.x,t.lz=e.z,t.stuck=0;return}e.gun&&e.mag<4&&e.ammo.pistol>0&&e.reloadT<=0&&(n.reload=s);let p=c.filter(t=>t.state===`downed`&&$p(t,e)<40).sort((t,n)=>$p(t,e)-$p(n,e))[0];if(p){if($p(p,e)<a.interactReach-.4){n.use=!0,t.goal=null,t.path=null;return}return(!t.goal||t.goal.type!==`revive`||$p(t.goal,p)>2)&&this.plan(e,t,{type:`revive`,x:p.x,z:p.z}),this.follow(e,t,n,r)}if(e.healT>0)return;if(e.health<55&&(e.bandages>0||e.medkits>0)){n.heal=s;return}let m=i.items.find(t=>(t.kind===`fuel`||t.kind===`battery`||t.kind===`pistol`&&!e.gun)&&$p(t,e)<14&&em(t)>=(e.limit||0)+.5);if(m){if($p(m,e)<a.interactReach-.5){n.use=s;return}return t.goal&&t.goal.type===`item`&&t.goal.id===m.id||this.plan(e,t,{type:`item`,id:m.id,x:m.x,z:m.z}),this.follow(e,t,n,r)}let h=!l&&i.social.survivors.find(t=>t.state===`waiting`&&$p(t.body,e)<16&&em(t.body)>=(e.limit||0)+1);if(h){if($p(h.body,e)<a.interactReach-.4){n.use=s;return}return t.goal&&t.goal.type===`sv`&&t.goal.id===h.id||this.plan(e,t,{type:`sv`,id:h.id,x:h.body.x,z:h.body.z}),this.follow(e,t,n,r)}if(i.social.survivors.find(t=>t.panic>0&&t.squad===e.squad&&$p(t.body,e)<u.player.interactReach)){n.use=!0;return}if(o&&i.limitNow()===0&&(!l||$p(l,e)<30||e.keys.length)){let i=u.night.exit,a=o.exits.filter(e=>e.state!==`gone`),c=e.keys.length?a.find(t=>t.state===`waiting`&&e.keys.includes(t.kind)):null;if(c||=a.find(e=>e.state===`boarding`)||a.find(e=>e.state===`holdout`)||(l?null:a.slice().sort((e,t)=>t.have-e.have)[0]),c){if($p(c,e)<i.radius-2.5){c.state===`waiting`&&e.keys.includes(c.kind)&&(n.use=s),t.goal=null,t.path=null;return}return t.goal&&t.goal.type===`exit`&&t.goal.name===c.name||this.plan(e,t,{type:`exit`,name:c.name,x:c.x+(e.seat%3-1)*2,z:c.z+(e.seat%4-1.5)*1.5}),this.follow(e,t,n,r)}}if(l){let i=$p(l,e);if(i>5)return(!t.goal||t.goal.type!==`leader`||Math.hypot(t.goal.x-l.x,t.goal.z-l.z)>3)&&this.plan(e,t,{type:`leader`,x:l.x,z:l.z}),n.sprint=i>18,n.crouch=i<12&&l.mode===`crouch`,n.walk=i<12&&l.mode===`walk`,this.follow(e,t,n,r,2.5);t.goal&&t.goal.type===`leader`&&(t.goal=null,t.path=null)}if(t.goal&&t.goal.type===`shelf`){let o=i.map.shelfById.get(t.goal.shelf);if(!o.loot.length||l&&$p(o,l)>14)this.claims.delete(o.id),t.goal=null,t.path=null;else if($p(o,e)<a.interactReach-.3&&(!t.path||t.pi>=t.path.length-1)){t.style===`loud`&&!l?n.force=!0:n.use=!0;return}else return this.follow(e,t,n,r)}if(t.wait>0)return;let g=i.limitNow()+1,_=o?o.ring:1,v=o&&i.phaseName()===`gate`,y=!o||_<=1&&!v?1e9:v?o.limits[_]:o.limits[_-1],b=null,x=1e9;for(let t of l?i.map.grid.near(e.x,e.z):i.shelves){if(!t.shelf||!t.loot.length||this.claims.has(t.id))continue;let n=em(t);if(n<g||n>=y||l&&$p(t,l)>10)continue;let r=i.map.rooms[t.room],a=$p(t,e)-(r.landmark?70:0)-(t.loot.includes(`fuel`)||t.loot.includes(`battery`)?40:0)+(t.id*37+e.seat*101)%30;a<x&&(x=a,b=t)}if(b){let a=i.map.rooms[b.room],o=this.nav.standNear(b.x,b.z,1.7,a.x,a.z,(e,t)=>!me(i.map,e,t,b.x,b.z));if(!o){this.claims.set(b.id,`nobody`);return}return this.claims.set(b.id,e.id),this.plan(e,t,{type:`shelf`,shelf:b.id,x:o[0],z:o[1]}),this.follow(e,t,n,r)}if(!l){if(!t.goal||t.goal.type!==`edge`){let n=Math.max(g+4,8),r=e.x>=0?1:-1,i=e.z>=0?1:-1;this.plan(e,t,{type:`edge`,x:r*(n+e.seat%3*2),z:i*(n+e.seat%2*3)})}if(t.goal&&$p(t.goal,e)<4)t.wait=3,t.goal=null,t.path=null;else return this.follow(e,t,n,r)}}plan(e,t,n){this.planBudget<=0||(this.planBudget--,this.setGoal(e,t,n))}follow(e,t,n,r,i=0){let a=this.w,o=u.verbs;if(!t.path||!t.goal||i&&$p(t.goal,e)<i)return;let s=t.path[t.pi];for(;s&&Math.hypot(s.x-e.x,s.z-e.z)<(s.last?.5:.9)&&t.pi<t.path.length-1;)s=t.path[++t.pi];if(!s)return;let c=s.door&&a.map.doorById.get(s.door);if(c&&(c.state===`closed`||c.state===`locked`)&&$p(c,e)<u.player.interactReach-.2){t.doorT+=r;let e=a.tide.phase===`high`;if(c.state===`closed`&&!c.welded&&t.doorT<2.5){n.use=t.pulse%.4<.2;return}if(c.state===`locked`&&!c.welded&&t.style===`quiet`&&!e&&t.doorT<o.door.pickSec+4){n.use=!0;return}n.force=!0}else if(t.doorT=0,n.yaw=tm(e,s.x,s.z),n.f=1,t.stuck+=r,t.stuck>1.2){if(Math.hypot(e.x-t.lx,e.z-t.lz)<.5){let r=t.goal;t.path=null,this.planBudget>0&&(this.planBudget--,this.setGoal(e,t,r)),n.s=e.seat%2?1:-1}t.lx=e.x,t.lz=e.z,t.stuck=0}}},rm=class{constructor(e){this.peer=e,this.calls=new Map,this.gains=new Map,this.playerOf=new Map,this.level=0,this.on=!1,this.muted=!1,this.status=`off`,e.on(`call`,e=>{e.answer(this.stream),this._wire(e)})}async start(){this.ctx=new(window.AudioContext||window.webkitAudioContext);try{let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});this.stream=e,this.status=`mic on`;let t=this.ctx.createMediaStreamSource(e);this.an=this.ctx.createAnalyser(),this.an.fftSize=256,t.connect(this.an),this.buf=new Uint8Array(this.an.fftSize)}catch{this.stream=this.ctx.createMediaStreamDestination().stream,this.status=`listening only (no microphone)`}this.on=!0,this.roster&&this.setRoster(this.roster)}setRoster(e){if(this.roster=e,!this.on)return;let t=new Set;for(let[n,r]of e)n!==this.peer.id&&(t.add(n),this.playerOf.set(n,r),!this.calls.has(n)&&this.peer.id<n&&this._wire(this.peer.call(n,this.stream)));for(let[e,n]of this.calls)t.has(e)||(n.close(),this.calls.delete(e),this.gains.delete(e))}_wire(e){e&&(this.calls.set(e.peer,e),e.on(`stream`,t=>{let n=new Audio;n.srcObject=t,n.muted=!0,n.play().catch(()=>{});let r=this.ctx.createGain();r.gain.value=0,this.ctx.createMediaStreamSource(t).connect(r),r.connect(this.ctx.destination),this.gains.set(e.peer,r)}),e.on(`close`,()=>{this.calls.delete(e.peer),this.gains.delete(e.peer)}),e.on(`error`,()=>{this.calls.delete(e.peer),this.gains.delete(e.peer)}))}setMuted(e){if(this.muted=e,this.stream)for(let t of this.stream.getAudioTracks())t.enabled=!e}talking(){if(!this.an||this.muted)return!1;this.an.getByteTimeDomainData(this.buf);let e=0;for(let t of this.buf)e+=(t-128)*(t-128);return this.level=Math.sqrt(e/this.buf.length)/128,this.level>.06}update(e){for(let[t,n]of this.gains)n.gain.setTargetAtTime(e(this.playerOf.get(t)),this.ctx.currentTime,.08)}},im={hospital:`#2f5a5a`,police:`#3a4580`,docks:`#6b5530`,commercial:`#7a5a2a`,residential:`#4a4034`,downtown:`#4a4a5a`,evacuation:`#1f5a3a`},am={board:`Read the board`,ring:`Ring`,gate:`Gate open`,finale:`Finale`},om=[`scout`,`medic`,`mechanic`,`marksman`,`locksmith`,`smuggler`],sm={scout:`Quiet sprint, dormant dead glow, and the board shows where the Tide goes next.`,medic:`Revive in 2 s, heal faster, and one extra tell on survivors.`,mechanic:`Welds, boards and sabotage in half the time. The board shows power and welded doors.`,marksman:`Steadier aim and half the gun noise. Noise pings show what made them.`,locksmith:`Picks in half the time, opens containers silently. The board shows locked caches.`,smuggler:`Keys do not slow you down. The board shows which districts still hold keys.`},cm=e=>Math.floor(Math.max(0,e)/60)+`:`+String(Math.max(0,e)%60).padStart(2,`0`);function lm(e){if(!e)return``;let t=cm(e.left);return e.over?`the night is over`:e.phase===`board`?`read the board · the night starts in `+t:e.phase===`ring`?`ring `+e.ring+` · next gate opens in `+t:e.phase===`gate`?`gate open · ring `+e.ring+` drowns in `+t:`finale · last exit window `+t}var um=(e,t)=>e.find(e=>e.id===t);function dm(e,t,n,r,i,a,o){let s=e.getContext(`2d`),c=e.width,l=c/n.size,d=u.city,f=d.blocks,p=n.meta.pitch,m=r.night,h=e=>(e+n.size/2)*l;s.fillStyle=`#0b1220`,s.fillRect(0,0,c,c),s.textAlign=`center`,s.textBaseline=`middle`;for(let e of n.meta.blocks){let t=(e.i-(f-1)/2)*p,n=(e.j-(f-1)/2)*p,r=h(t-d.blockSize/2),i=h(n-d.blockSize/2),a=d.blockSize*l;s.fillStyle=im[e.district]||`#3a3a44`,s.globalAlpha=e.node||e.ring===4?1:.55,s.fillRect(r,i,a,a),s.globalAlpha=1;let o=Math.max(Math.abs(e.i-m.tideC[0]),Math.abs(e.j-m.tideC[1]));if(o<=2&&(s.fillStyle=o<=1?`rgba(255,50,40,.42)`:`rgba(255,50,40,.16)`,s.fillRect(r,i,a,a)),e.landmark){s.fillStyle=`#fff`,s.font=`600 11px system-ui`;let t=e.landmark.replace(`_`,` `).split(` `);t.forEach((e,n)=>s.fillText(e,r+a/2,i+a/2-6*(t.length-1)+n*12-5)),s.fillStyle=`#c9ced6`,s.font=`10px system-ui`,s.fillText(e.state||``,r+a/2,i+a-10)}e.ring===4&&(s.fillStyle=`#fff`,s.font=`700 11px system-ui`,s.fillText(`EVAC`,r+a/2,i+10))}if(m.drown&&(s.fillStyle=`rgba(20,50,120,.6)`,s.beginPath(),s.rect(0,0,c,c),s.rect(h(-m.drown),h(-m.drown),m.drown*2*l,m.drown*2*l),s.fill(`evenodd`),s.fillStyle=`#9db8ff`,s.font=`700 12px system-ui`,s.fillText(`DROWNED`,c/2,12)),m.limit>0){let e=m.limit;s.fillStyle=`rgba(0,0,0,.5)`,s.fillRect(h(-e),h(-e),e*2*l,e*2*l),s.strokeStyle=`#ff5a4a`,s.lineWidth=2,s.setLineDash([8,6]),s.strokeRect(h(-e),h(-e),e*2*l,e*2*l),s.setLineDash([]),s.fillStyle=`#ff8a7a`,s.font=`700 12px system-ui`,s.fillText(`LOCKED UNTIL THE GATE OPENS`,c/2,h(-e)+14)}for(let[e,t]of m.pings){let n=h((e-(f-1)/2)*p),r=h((t-(f-1)/2)*p),i=(26+8*Math.sin(o*5))*l*1.2;s.strokeStyle=`#ffd84a`,s.lineWidth=3,s.beginPath(),s.arc(n,r,i,0,7),s.stroke(),s.fillStyle=`#ffd84a`,s.font=`700 10px system-ui`,s.fillText(`NOISE`,n,r-i-7)}for(let e of m.exits){if(e.state===`gone`)continue;let t=h(e.x),n=h(e.z);s.fillStyle=e.state===`holdout`?`#ff9d3c`:e.state===`boarding`?`#6fd36f`:`#dfe6f5`,s.beginPath(),s.arc(t,n,9,0,7),s.fill(),s.fillStyle=`#111`,s.font=`700 11px system-ui`,s.fillText(e.name===`boat`?`B`:`H`,t,n+1),s.fillStyle=`#fff`,s.font=`10px system-ui`,s.fillText(e.state===`waiting`?e.have+`/`+u.night.exit.keysNeeded+` `+e.kind:e.state+` `+cm(e.left),t,n+(e.z<0?-16:17))}let g=r.social;if(g){for(let[e,t]of g.rescue)s.fillStyle=`#4d9dff`,s.beginPath(),s.arc(h(e),h(t),7,0,7),s.fill(),s.fillStyle=`#fff`,s.font=`700 10px system-ui`,s.fillText(`R`,h(e),h(t)+1);for(let[e,t]of g.flares)s.strokeStyle=`#6fff8a`,s.lineWidth=3,s.beginPath(),s.arc(h(e),h(t),8+3*Math.sin(o*6),0,7),s.stroke(),s.fillStyle=`#6fff8a`,s.font=`700 10px system-ui`,s.fillText(`PARLEY`,h(e),h(t)-16);for(let[e,t,n]of g.marks)s.fillStyle=`#fff`,s.save(),s.translate(h(e),h(t)),s.rotate(Math.PI/4),s.fillRect(-5,-5,10,10),s.restore(),s.font=`10px system-ui`,s.fillText(n||``,h(e),h(t)-13);for(let e of g.survivors)um(i,a)&&e.squad===um(i,a).squad&&(s.fillStyle=e.tier===`critical`?`#ffd24a`:`#e8e2d0`,s.fillRect(h(e.x)-3,h(e.z)-3,6,6))}let _=r.ops,v=(e,t)=>[h((e-(f-1)/2)*p),h((t-(f-1)/2)*p)],y=d.blockSize*l;if(_){for(let e of n.meta.blocks)if(_.dark.includes(e.district)){let[t,n]=v(e.i,e.j);s.fillStyle=`rgba(0,0,0,.45)`,s.fillRect(t-y/2,n-y/2,y,y)}for(let e of _.forecast){if(e.state===`done`||e.i===void 0)continue;let[t,n]=v(e.i,e.j);s.strokeStyle=e.kind===`plane`?`#7dff9b`:`#ff3b2f`,s.lineWidth=3,s.setLineDash([4,4]),s.strokeRect(t-y/2+3,n-y/2+3,y-6,y-6),s.setLineDash([]),s.fillStyle=s.strokeStyle,s.font=`700 10px system-ui`,s.fillText(e.kind===`plane`?`SUPPLY `+cm(e.at):`AIRSTRIKE`,t,n-y/2+12)}for(let[e,t,n]of _.boxes)s.fillStyle=_.edge&&_.edge.power?_.dark.includes(n)?`#ff5a4a`:`#7dff9b`:`#c9a227`,s.fillRect(h(e)-3,h(t)-3,6,6);for(let[e,t,n,r]of _.barriers)s.fillStyle=`#ff8a3c`,s.fillRect(h(e-n/2),h(t-r/2),Math.max(3,n*l),Math.max(3,r*l));let e=_.edge;if(e&&e.tideNext){let[t,n]=v(e.tideNext[0],e.tideNext[1]);s.strokeStyle=`#ff5a4a`,s.lineWidth=2,s.strokeRect(t-y/2,n-y/2,y,y),s.fillStyle=`#ff8a7a`,s.font=`700 10px system-ui`,s.fillText(`TIDE NEXT`,t,n+y/2-22)}if(e&&e.welded)for(let[t,n]of e.welded)s.fillStyle=`#ff7b1c`,s.fillRect(h(t)-2,h(n)-2,5,5);if(e&&e.loud)for(let[t,n,r]of e.loud){let[e,i]=v(t,n);s.fillStyle=`#ffd84a`,s.font=`700 10px system-ui`,s.fillText(String(r).toUpperCase(),e,i+4)}if(e&&e.caches)for(let[t,n]of e.caches){let[e,r]=v(t,n);s.fillStyle=`#b79cff`,s.font=`700 10px system-ui`,s.fillText(`LOCKED CACHE`,e,r+y/2-22)}}let b=i.find(e=>e.id===a),x=u.lobby.squadColors;for(let e of i){if(!b||e.squad!==b.squad||e.state===`extracted`)continue;let t=h(e.x),n=h(e.z);if(s.fillStyle=e.state===`lost`?`#666`:x[e.squad],s.strokeStyle=`#000`,s.lineWidth=1.5,s.beginPath(),e.id===a){let r=e.yaw;s.moveTo(t-Math.sin(r)*10,n-Math.cos(r)*10),s.lineTo(t-Math.sin(r+2.5)*7,n-Math.cos(r+2.5)*7),s.lineTo(t-Math.sin(r-2.5)*7,n-Math.cos(r-2.5)*7),s.closePath()}else s.arc(t,n,4.5,0,7);s.fill(),s.stroke(),s.fillStyle=`#fff`,s.font=`10px system-ui`,s.fillText(e.id===a?`YOU`:e.name||``,t,n-13)}let S=m.plan,C=b?i.filter(e=>e.squad===b.squad).flatMap(e=>e.keys.map(t=>t+` (`+(e.id===a?`you`:e.name)+`)`)):[];t.innerHTML=`<h2>THE BOARD</h2><div style="color:#ffb347;font-weight:700">`+lm(m)+`</div><p>`+(S||[]).map((e,t)=>`<span class="ph`+(t===m.idx?` now`:``)+`">`+am[e[0]]+(e[0]===`ring`?` `+e[1]:``)+`</span>`).join(` <span class="ph">›</span> `)+`</p><p><b>Get out.</b> Each exit needs `+u.night.exit.keysNeeded+` keys: fuel for the boat, batteries for the helicopter. Keys sit on shelves inside landmark buildings and they are heavy. Starting an exit is loud and holds the tide high until it leaves.</p>`+(_?`<p><b>Forecast.</b> `+(_.forecast.map(e=>(e.kind===`plane`?`Supply plane drops a crate in ring `+e.ring+` at `+cm(e.at):e.kind===`blackout`?`Blackout: `+e.district+` loses its street lights when the ring `+e.ring+` gate opens`:`Airstrike on the Tide's centre in ring `+e.ring+` at `+cm(e.at))+(e.state===`done`?` (done)`:``)).join(`. `)||`Nothing scheduled`)+`.</p>`:``)+(b?`<p><b>Class: `+(b.cls||`not picked`)+`.</b> `+(m.phase===`board`?`Press 1 to 6: `+om.map((e,t)=>`<span style="`+(i.some(t=>t.squad===b.squad&&t.id!==a&&t.cls===e)?`text-decoration:line-through;color:#6b7587`:b.cls===e?`color:#ffb347`:``)+`">`+(t+1)+` `+e+`</span>`).join(` · `):sm[b.cls]||``)+`</p>`:``)+(_&&_.edge&&_.edge.keys?`<p>Unclaimed keys by district: `+(Object.entries(_.edge.keys).map(([e,t])=>e+` `+t).join(`, `)||`none left on shelves`)+`</p>`:``)+`<p>Keys found so far: <b>`+m.keysFound+` of `+m.keysTotal+`</b><br>Your squad carries: <b>`+(C.join(`, `)||`none`)+`</b></p>`+(b&&b.state===`lost`?`<p style="color:#ffd84a"><b>You are lost, so you are the man in the chair.</b> Click the board to ping it for your squad: `+b.marks+` left. Your squad can bring you back at a blue R point in the next ring.</p>`:``)+`<p><span class="k" style="background:rgba(255,50,40,.6)"></span>the Tide: bigger surges here<br><span class="k" style="background:#ffd84a"></span>noise ping: everyone sees it<br><span class="k" style="background:#000;border:1px dashed #ff5a4a"></span>locked until its gate<br><span class="k" style="background:rgba(20,50,120,.9)"></span>drowned: endless dead</p><p class="ph">`+(m.phase===`board`?`Nobody can move until the night starts. `+(t.dataset.host?`Press Space to start now.`:``):`Tab or M closes the board.`)+`</p>`}function fm(e,t,n,r,i){let a=e.getContext(`2d`),o=e.width,s=o/n.size,c=u.city,l=c.blocks,d=n.meta.pitch,f=e=>(e+n.size/2)*s,p=u.lobby.squadColors;a.fillStyle=`#0b1220`,a.fillRect(0,0,o,o),a.textAlign=`center`,a.textBaseline=`middle`;let m=r.history,h=Math.max(1,Math.floor(i*m.length)),g=m[Math.min(m.length-1,h-1)];for(let e of n.meta.blocks){let t=f((e.i-(l-1)/2)*d-c.blockSize/2),n=f((e.j-(l-1)/2)*d-c.blockSize/2),r=c.blockSize*s;a.fillStyle=e.landmark?`#3a4460`:`#1c2436`,a.fillRect(t,n,r,r),g&&(Math.max(Math.abs(e.i-g.tide[0]),Math.abs(e.j-g.tide[1]))<=1&&(a.fillStyle=`rgba(255,50,40,.4)`,a.fillRect(t,n,r,r)),g.pings.some(t=>t[0]===e.i&&t[1]===e.j)&&(a.strokeStyle=`#ffd84a`,a.lineWidth=3,a.strokeRect(t+2,n+2,r-4,r-4)))}for(let e=0;e<p.length;e++){a.strokeStyle=p[e],a.lineWidth=3,a.beginPath();let t=!1,n=null;for(let r=0;r<h&&r<m.length;r++){let i=m[r].squads[e];i?(t?a.lineTo(f(i[0]),f(i[1])):a.moveTo(f(i[0]),f(i[1])),t=!0,n=i):t=!1}a.stroke(),n&&(a.fillStyle=p[e],a.beginPath(),a.arc(f(n[0]),f(n[1]),7,0,7),a.fill())}let _=g?g.t:0;for(let e of r.moments)e.t<=_&&e.n!==3&&(a.fillStyle=`#fff`,a.beginPath(),a.arc(f(e.x),f(e.z),9,0,7),a.fill(),a.fillStyle=`#111`,a.font=`700 12px system-ui`,a.fillText(e.n||`•`,f(e.x),f(e.z)+1));a.fillStyle=`#fff`,a.font=`700 16px system-ui`,a.textAlign=`left`,a.fillText(cm(_)+(g?` · ring `+g.ring:``),10,16);let v=r.moments.length+`:`+r.moments.filter(e=>e.t<=_).length;if(t.dataset.key!==v){t.dataset.key=v;let e=e=>String(e).replace(/[<>&]/g,``);t.innerHTML=`<b>What happened</b>`+(r.moments.length?r.moments.map(t=>`<div style="opacity:`+(t.t<=_?1:.35)+`">`+cm(t.t)+` · `+(t.n?`<b>Moment `+t.n+`</b> · `:``)+e(t.text)+`</div>`).join(``):`<div>No squads met tonight.</div>`)+`<div style="margin-top:8px;color:#8b95a7">Survivors: `+r.survivors.map(t=>e(t.role)+(t.bitten?` (bitten)`:``)+` `+(t.state===`extracted`?`saved`:t.state===`gone`?`turned`:t.state===`waiting`?`never found`:`left behind`)).join(`, `)+`</div>`}}var Q=e=>document.getElementById(e),pm=e=>String(e??``).replace(/[<>&]/g,``),mm={2:`Siren`,3:`Jammer`,4:`Courier`,5:`Lurker`,6:`Bloat`,7:`Warden`},hm={2:`#ff5ad1`,3:`#4dd2ff`,4:`#ffe14a`,5:`#b48cff`,6:`#b6d94a`,7:`#c9d2e2`},gm={pistol:`Pistol`,rifle:`Rifle`,ammo_pistol:`Pistol ammo`,ammo_box:`Ammo box`,bandage:`Bandage`,medkit:`Medkit`,fuel:`Fuel can · boat key`,battery:`Battery · helicopter key`,food:`Food`,valuables:`Valuables`},_m={board:`Board`,ring:`Ring`,gate:`Gate`,finale:`Finale`},vm={move:[`How this works`,`You are in a dead city at night. <b>Search buildings</b>, find the exit keys, and get out from the centre. <b>Noise is the enemy</b>: crouch (C) is quiet, sprint (Shift) is loud.`,`#ff9a3c`,14],dormant:[`The dormant`,`Standing still, swaying. They are <b>asleep</b>. Crouch past them. Touching one, a flashlight on its face, or noise wakes it and its neighbours.`,`#8fd3a0`],walker:[`Walker`,`Awake and coming for you. Slow, hits hard. <b>Bat it</b> (left click) or walk away. It loses you if it cannot see you.`,`#9ad08c`],runner:[`Runner`,`Fast and fragile. It will reach you. <b>Stand and hit it</b>; a hit staggers it.`,`#ffb9a8`],2:[`Siren`,`The pink one. It <b>latches onto you and screams</b>, flooding your block with noise so the Tide comes. <b>Hit it to knock it off</b>.`,`#ff5ad1`],3:[`Jammer`,`Antenna on its back. <b>Radios are dead within 30 m</b> of it. Kill it to get your channel back.`,`#4dd2ff`],4:[`Courier`,`Yellow satchel. It <b>steals exit keys off the ground</b> and runs for the Tide. Kill it and it drops the key.`,`#ffe14a`],5:[`Lurker`,`Low and purple. It <b>pins anyone who is alone</b> and drags them off. Stay within 15 m of your squad; a squadmate must hit it off you.`,`#b48cff`],6:[`Bloat`,`Swollen and glowing. It <b>bursts when it dies</b>. Get splashed and the dormant can smell you for 45 s. Kill it from range.`,`#b6d94a`],7:[`Warden`,`Armoured. <b>Only aimed head shots hurt it</b> (hold right click, then fire). It guards the police checkpoint.`,`#c9d2e2`],warning:[`The Tide is rising`,`In 30 seconds the dormant wake and a <b>surge</b> runs at every squad. Get inside, shut the door behind you (G welds it), or get somewhere you can fight.`,`#ffb347`],hightide:[`High tide`,`Everything near you is awake and more are coming, <b>runners first</b>. Hold a doorway. It ebbs when the clock runs out.`,`#ff3b2f`],key:[`You found an exit key`,`Keys are <b>heavy</b> and you drop them if you go down. Each exit needs 2. Carry it to the centre when the last gate opens.`,`#4dd2ff`],shelf:[`Loot`,`<b>Hold E</b> lifts one item quietly. <b>Hold F</b> sweeps the whole shelf, loudly. Landmark buildings hold the exit keys.`,`#ffd9a0`],door:[`Locked door`,`<b>Hold E</b> to pick it: slow and quiet. <b>Hold F</b> to smash it: fast, and everything within 30 m hears.`,`#ffd9a0`],survivor:[`Survivor`,`Bring them to an exit for points. <b>One or two each night are bitten and hiding it.</b> If one starts coughing, you have 45 seconds.`,`#ffd24a`],cordon:[`The cordon`,`The red wall is the gate. The city opens inward <b>one ring at a time</b>; the clock under the tide shows when.`,`#ff5a4a`],gate:[`The gate is open`,`Move inward now. When this timer ends the ring you are standing in <b>drowns</b>: endless dead.`,`#ffb347`],exit:[`An exit`,`Load 2 keys to start it. Then <b>hold out 2 minutes</b>, then 30 seconds to board. 6 seats.`,`#6fd36f`],ping:[`Noise ping`,`A block got so loud that <b>every squad saw it on the board</b>. The Tide drifts toward noise.`,`#ffd84a`],mate:[`Squadmate down`,`Stand on them and <b>hold E for 4 seconds</b>. They bleed out in 30.`,`#ff5a4a`]},ym=new Set,bm=[],xm=[];function Sm(e){if(ym.has(e)||!vm[e])return;ym.add(e);let[t,n,r,i]=vm[e],a=document.createElement(`div`);a.className=`intel panel`,a.style.borderLeftColor=r,a.innerHTML=`<div class="eyebrow">New</div><h4 style="color:`+r+`">`+t+`</h4><p>`+n+`</p>`,bm.push({el:a,sec:i||9}),bm.length>4&&bm.splice(0,bm.length-4)}function Cm(e,t,n){let r=e.night,i=u.night.exit.keysNeeded;if(!r)return[`Survive`,`Test block: no night clock here.`];let a=r.exits.map(e=>(e.name===`boat`?`Boat`:`Helicopter`)+` `+(e.state===`waiting`?e.have+`/`+i+` `+(e.kind===`fuel`?`fuel`:`batteries`):e.state===`gone`?`gone`:e.state+` `+cm(e.left))).join(`  ·  `),o=r.exits.find(e=>e.state===`boarding`)||r.exits.find(e=>e.state===`holdout`),s=Math.max(Math.abs(n.x),Math.abs(n.z));return r.phase===`board`?[`Read the board, pick a class`,`Press 1 to 6 for a class. The host presses Space to start the night.`]:t.state===`extracted`?[`You made it out`,`Tab shows the board while the night plays out.`]:t.state===`tide`?[`Hunt the living`,`Your squad was wiped. You are Team Tide now.`]:t.state===`lost`?[`Guide your squad from the board`,`Click the board to ping it. They can bring you back at a blue R point.`]:t.state===`downed`?[`Crawl to a squadmate`,`They revive you by holding E for 4 seconds.`]:o?[(o.state===`boarding`?`Get on the `:`Hold out at the `)+o.name+` · `+cm(o.left),o.state===`boarding`?`Stand on the pad when the timer ends. 6 seats.`:`Stay near the pad at the centre. The tide stays high until it leaves.`]:r.drown&&s>=r.drown?[`Move inward now`,`You are in a drowned ring. The dead will not stop coming out here.`]:t.keys.length?r.limit===0?[`Load your `+t.keys[0]+` at the centre`,a]:[`Hold on to that `+t.keys[0],`The centre opens after ring 3. Keep moving inward with the gates.  `+a]:r.phase===`finale`?[`Get to an exit`,a]:r.phase===`gate`?[`The gate is open: move inward`,`This ring drowns in `+cm(r.left)+`.  `+a]:[`Find exit keys in landmark buildings`,a+`  ·  `+r.keysFound+` of `+r.keysTotal+` keys found`]}function wm(e,t,n,r,i){if(!t.meta||!n.night){e.hidden=!0,Q(`minihint`).hidden=!0;return}let a=e.getContext(`2d`),o=e.width,s=o/t.size,c=u.city,l=c.blocks,d=t.meta.pitch,f=n.night,p=e=>(e+t.size/2)*s;a.clearRect(0,0,o,o),a.fillStyle=`rgba(8,12,20,.82)`,a.fillRect(0,0,o,o);for(let e of t.meta.blocks){let t=p((e.i-(l-1)/2)*d-c.blockSize/2),n=p((e.j-(l-1)/2)*d-c.blockSize/2),r=c.blockSize*s;a.fillStyle=e.ring===4?`#2f7a55`:e.landmark?`#5d6b8c`:`#273149`,a.fillRect(t,n,r,r),Math.max(Math.abs(e.i-f.tideC[0]),Math.abs(e.j-f.tideC[1]))<=1&&(a.fillStyle=`rgba(255,50,40,.45)`,a.fillRect(t,n,r,r)),f.pings.some(t=>t[0]===e.i&&t[1]===e.j)&&(a.strokeStyle=`#ffd84a`,a.lineWidth=4,a.strokeRect(t+2,n+2,r-4,r-4))}if(f.drown&&(a.fillStyle=`rgba(20,50,130,.6)`,a.beginPath(),a.rect(0,0,o,o),a.rect(p(-f.drown),p(-f.drown),f.drown*2*s,f.drown*2*s),a.fill(`evenodd`)),f.limit>0){let e=f.limit;a.fillStyle=`rgba(0,0,0,.5)`,a.fillRect(p(-e),p(-e),e*2*s,e*2*s),a.strokeStyle=`#ff5a4a`,a.lineWidth=3,a.strokeRect(p(-e),p(-e),e*2*s,e*2*s)}for(let e of f.exits)e.state!==`gone`&&(a.fillStyle=e.state===`waiting`?`#fff`:e.state===`holdout`?`#ff9d3c`:`#6fd36f`,a.beginPath(),a.arc(p(e.x),p(e.z),8,0,7),a.fill());let m=r.find(e=>e.id===i),h=u.lobby.squadColors;for(let e of r)m&&e.squad===m.squad&&e.id!==i&&e.state!==`lost`&&e.state!==`extracted`&&(a.fillStyle=h[e.squad],a.beginPath(),a.arc(p(e.x),p(e.z),6,0,7),a.fill());if(m){let e=p(m.x),t=p(m.z),n=m.yaw;a.fillStyle=`#fff`,a.strokeStyle=`#000`,a.lineWidth=2,a.beginPath(),a.moveTo(e-Math.sin(n)*15,t-Math.cos(n)*15),a.lineTo(e-Math.sin(n+2.5)*10,t-Math.cos(n+2.5)*10),a.lineTo(e-Math.sin(n-2.5)*10,t-Math.cos(n-2.5)*10),a.closePath(),a.fill(),a.stroke()}}var Tm=[],Em=0;function Dm(e){let t=Q(`labels`);for(;Tm.length<e.length;){let e=document.createElement(`div`);t.appendChild(e),Tm.push(e)}Tm.forEach((t,n)=>{let r=e[n];r?(t.style.display=``,t.style.left=r.x+`px`,t.style.top=r.y+`px`,t.style.color=r.color||`#fff`,t.style.borderColor=r.color||``,t.style.opacity=r.a??1,t._t!==r.html&&(t._t=r.html,t.innerHTML=r.html)):t.style.display=`none`})}function Om(e){let{snap:t,mine:n,me:r,players:i,dead:a,items:o,map:s,prompt:c,role:l,now:d,view:f,meId:p}=e,m=u.tide,h=t.tide,g=t.night,_=u.lobby.squadColors,v=u.lobby.callsigns,y=g?u.night.warningSec:m.warningSec,b=h.phase===`low`&&h.left<=y;Q(`clock`).className=h.phase===`high`?`high`:b?`warn`:``,Q(`tide-p`).textContent=h.phase===`high`?`High tide · hold on`:b?`Tide rising`:`Low tide · next surge in`,Q(`tide-t`).textContent=cm(h.left);let x=g?Math.max(1,g.ring):1,S=g?u.night.tideByRing[x][+(h.phase===`high`)]:h.phase===`high`?m.highSec:m.lowSec;if(Q(`tidebar`).firstElementChild.style.width=Math.max(0,Math.min(100,h.left/S*100))+`%`,Q(`phase`).textContent=g?lm(g):``,g){let e=g.idx+`:`+g.plan.length;Q(`timeline`).dataset.k!==e&&(Q(`timeline`).dataset.k=e,Q(`timeline`).innerHTML=g.plan.map((e,t)=>`<i class="`+(t===g.idx?`now`:t<g.idx?`past`:``)+`">`+_m[e[0]]+(e[0]===`ring`?` `+e[1]:``)+`</i>`).join(``))}let[C,w]=Cm(t,n,r);Q(`obj-main`).textContent!==C&&(Q(`obj-main`).textContent=C),Q(`obj-sub`).textContent!==w&&(Q(`obj-sub`).textContent=w),Q(`where`).textContent=e.where||``;let T=i.filter(e=>e.squad===n.squad).sort((e,t)=>e.seat-t.seat);Q(`sqname`).innerHTML=`Squad <span style="color:`+_[n.squad]+`">`+v[n.squad]+`</span>`,Q(`mates`).innerHTML=T.map(e=>{let r=t.players.find(t=>t.id===e.id)||e,i=Math.max(0,Math.min(100,r.hp??100)),a=r.state===`downed`?`DOWN `+r.downT+` s`:r.state===`lost`?`LOST`:r.state===`extracted`?`OUT`:r.state===`tide`?`TEAM TIDE`:r.cls||``;return`<div class="mate"><span class="n" style="color:`+(r.state===`alive`?`#fff`:`#ff8a7a`)+`">`+pm(e.name)+(e.id===p?` (you)`:``)+(r.keys&&r.keys.length?` <span style="color:#4dd2ff">◆`.repeat(1)+r.keys.length+`</span>`:``)+`</span><span class="c">`+a+`</span><div class="b"><div style="width:`+(r.state===`alive`||r.state===`downed`?i:0)+`%;background:`+(r.state===`downed`?`#ff5347`:_[n.squad])+`"></div></div></div>`}).join(``),Q(`rivals`).innerHTML=[0,1,2,3].filter(e=>e!==n.squad).map(e=>{let r=t.players.filter(t=>t.squad===e);if(!r.length)return``;let i=r.some(e=>e.freq===n.freq);return`<div class="rival" style="color:`+_[e]+`"><span>`+v[e]+(i?` · on your radio`:``)+`</span><span class="dots">`+r.map(e=>e.state===`alive`||e.state===`downed`?`●`:e.state===`extracted`?`✓`:e.state===`tide`?`☠`:`○`).join(``)+`</span></div>`}).join(``),Q(`status`).textContent=i.filter(e=>!e.bot).length+` people · `+(l===`host`?`hosting`:`joined`);let E=n.state===`alive`;Q(`hp`).firstElementChild.style.width=Math.max(0,Math.min(100,n.hp))+`%`,Q(`hp-n`).textContent=Math.max(0,Math.round(n.hp)),Q(`stam`).firstElementChild.style.width=r.stamina/u.player.stamina.max*100+`%`,Q(`mode`).textContent=r.exhausted?`winded`:(r.mode||`jog`)+(n.heavy&&n.cls!==`smuggler`?` · heavy`:``);let D=n.noise||0;Q(`noisebar`).firstElementChild.style.width=Math.min(100,D/30*100)+`%`,Q(`noise-n`).textContent=D===0?`silent`:D<=2?`whisper · `+D+` m`:D<=8?`heard at `+D+` m`:`LOUD · `+D+` m`;let O=n.slot===1&&n.gun;Q(`wname`).textContent=n.state===`tide`?`Team Tide · `+(n.tk||`waiting`):(n.cls?n.cls+` · `:``)+(O?n.gun:`bat`)+(n.rl?` · reloading`:``),Q(`wammo`).innerHTML=O?n.mag+` <small>/ `+n.ammo+`</small>`:`<small>`+(n.gun?`2 · `+n.gun+` holstered`:`melee`)+`</small>`;let k=[];for(let e of n.keys||[])k.push(`<span class="chip key">`+(e===`fuel`?`Fuel can`:`Battery`)+`</span>`);k.push(`<span class="chip">Bandage `+n.band+`</span>`),n.med&&k.push(`<span class="chip">Medkit `+n.med+`</span>`),k.push(`<span class="chip">Flare `+n.flares+`</span>`),n.food&&k.push(`<span class="chip">Loot `+n.food+`</span>`);let A=[...new Set(t.players.filter(e=>e.freq===n.freq&&e.squad!==n.squad).map(e=>v[e.squad]))];k.push(`<span class="chip`+(n.jam?` warn`:``)+`">Radio `+(n.jam?`jammed`:A.length?`+ `+A.join(`, `):n.freq===n.squad?`squad`:`retuned`)+`</span>`),n.light&&k.push(`<span class="chip">Light on</span>`),n.hands&&k.push(`<span class="chip">Hands up</span>`),n.marked&&k.push(`<span class="chip warn">Splashed `+n.marked+` s</span>`),e.voice&&k.push(`<span class="chip">`+pm(e.voice)+`</span>`);let j=k.join(``);Q(`chips`).dataset.k!==j&&(Q(`chips`).dataset.k=j,Q(`chips`).innerHTML=j);let M=``;if(n.act&&E)M=`<div class="t">`+pm(n.act[0])+`</div><div class="pbar"><div style="width:`+Math.min(100,n.act[1]/n.act[2]*100)+`%"></div></div><div class="o">Stay still · `+(n.act[2]-n.act[1]).toFixed(1)+` s</div>`;else if(c){let e=c.split(` · `);M=e.length===1?`<div class="o">`+km(e[0])+`</div>`:`<div class="t">`+pm(e[0])+`</div>`+e.slice(1).map(e=>`<div class="o">`+km(e)+`</div>`).join(``)}Q(`prompt`).dataset.k!==M&&(Q(`prompt`).dataset.k=M,Q(`prompt`).innerHTML=M);let N=n.state===`downed`;if(Q(`downed`).hidden=!N,N){Q(`down-t`).textContent=n.downT,Q(`downbar`).firstElementChild.style.width=n.downT/u.player.downedSeconds*100+`%`;let e=T.filter(e=>e.id!==p&&(t.players.find(t=>t.id===e.id)||{}).state===`alive`).map(e=>[e,Math.hypot(e.x-r.x,e.z-r.z)]).sort((e,t)=>e[1]-t[1])[0];Q(`down-p`).innerHTML=n.rev>0?`<b>Being revived…</b> `+n.rev.toFixed(1)+` / `+u.player.reviveSeconds+` s`:e?`You can still crawl (W A S D). <b>`+pm(e[0].name)+`</b> is `+Math.round(e[1])+` m away and can revive you by holding E.`:`Nobody in your squad is standing. When the timer ends you are lost.`}let ee=n.state===`lost`,te=n.state===`tide`;if(Q(`lostscr`).hidden=!(ee||te&&!n.ta),Q(`lostscr`).className=te?`tide`:``,ee&&(Q(`lost-h`).textContent=`YOU ARE LOST`,Q(`lost-p`).innerHTML=`You bled out. You are the <b>man in the chair</b> now: the board is yours. Click it to ping for your squad (`+n.marks+` left). They can bring you back at a blue <b>R</b> point in the next ring.`),te&&!n.ta&&(Q(`lost-h`).textContent=`TEAM TIDE`,Q(`lost-p`).innerHTML=`Your whole squad is gone, so you come back as one of them. <b>Press 1, 2 or 3</b> to choose. Back in `+Math.max(0,n.resp)+` s.`),Q(`vitals`).style.opacity=ee?.3:1,Q(`gearcard`).style.opacity=ee?.3:1,xm=xm.filter(e=>e.until<d?(e.el.remove(),!1):!0),!xm.length&&bm.length){let e=bm.shift();Q(`cards`).appendChild(e.el),xm.push({el:e.el,until:d+e.sec*1e3})}d-Em>250&&(Em=d,wm(Q(`mini`),s,t,i,p));let ne=[],re=(e,t)=>Math.hypot(e-r.x,t-r.z),ie=(e,t,n,r,i,a)=>{let o=f.project(e,t,n);o&&ne.push({x:o[0],y:o[1],html:r,color:i,a})};if(n.state!==`lost`){for(let e of a){if(e[1]<2)continue;let t=re(e[2],e[3]);t<45&&ie(e[2],2.5,e[3],mm[e[1]],hm[e[1]],t<30?1:.6)}for(let e of o){let t=re(e[2],e[3]),n=e[1]===`fuel`||e[1]===`battery`;t<(n?30:7)&&ie(e[2],1.1,e[3],gm[e[1]]||e[1],n?`#4dd2ff`:`#ffd9a0`)}if(t.social)for(let e of t.social.survivors)re(e.x,e.z)<16&&ie(e.x,2.2,e.z,pm(e.role)+(e.panic?`<small>panicking</small>`:e.cough?`<small>coughing</small>`:e.state===`waiting`?`<small>survivor</small>`:``),e.tier===`critical`?`#ffd24a`:`#e8e2d0`);for(let r of i){if(r.id===p||r.state===`lost`||r.state===`extracted`||r.state===`tide`)continue;let i=re(r.x,r.z),a=t.players.find(e=>e.id===r.id)||r;r.squad===n.squad?(i>5&&i<120||a.state===`downed`)&&ie(r.x,2.3,r.z,pm(r.name)+(a.state===`downed`?`<small>DOWN · `+a.downT+` s · hold E</small>`:`<small>`+Math.round(i)+` m</small>`),a.state===`downed`?`#ff5347`:_[r.squad]):i<30&&!e.blocked(r.x,r.z)&&ie(r.x,2.3,r.z,v[r.squad]+(a.hands?`<small>hands up</small>`:``),_[r.squad])}if(g)for(let e of g.exits)e.state!==`gone`&&re(e.x,e.z)<90&&ie(e.x,5,e.z,(e.name===`boat`?`Boat`:`Helicopter`)+`<small>`+(e.state===`waiting`?e.have+` / `+u.night.exit.keysNeeded+` `+e.kind:e.state+` `+cm(e.left))+`</small>`,e.state===`waiting`?`#dfe6f5`:e.state===`holdout`?`#ff9d3c`:`#6fd36f`);if(t.social)for(let e of t.social.rescue)re(e[0],e[1])<80&&ie(e[0],3,e[1],`Rescue point`,`#4d9dff`);if(t.ops){for(let e of t.ops.boxes)re(e[0],e[1])<12&&ie(e[0],1.9,e[1],`Junction box<small>`+pm(e[2])+` lights</small>`,`#c9a227`);for(let e of t.ops.fuses)ie(e[0],2.6,e[1],`Car bomb<small>`+e[2]+` s</small>`,`#ff3b2f`)}}Dm(ne.slice(0,28))}function km(e){return pm(e).replace(/^(hold )?([A-Z])\b(?= )/,(e,t,n)=>(t?`Hold `:``)+`<kbd>`+n+`</kbd>`).replace(/\bhold ([A-Z])\b/g,`hold <kbd>$1</kbd>`).replace(/^([A-Z])$/,`<kbd>$1</kbd>`)}var Am=null,jm=e=>D(Mm.get(`map`)===`block`?d:S(e),u.verbs.door.gap),$=e=>document.getElementById(e),Mm=new URLSearchParams(location.search),Nm=Mm.get(`link`)===`local`?`local`:`peer`,Pm=1/u.tickRate,Fm=new Wp($(`c`)),Im=le(),Lm=new Set,Rm=0,zm=null,Bm=null,Vm=null,Hm=null,Um=null,Wm=null,Gm=null,Km=0,qm=0,Jm=null,Ym=[],Xm=new Map,Zm=!1,Qm=!0,$m=!1,eh=null,th=!1,nh=null;function rh(){Vm&&Vm.peer&&!nh&&(nh=new rm(Vm.peer),nh.start())}function ih(){if(!Vm||!Vm.peer)return;let e=[[Vm.peer.id,`host`],...[...Vm.clients.keys()].map(e=>[e,e])];Vm.broadcast({type:`voice`,roster:e}),nh&&nh.setRoster(e)}var ah=[];function oh(e,t=12e3){for(ah.push({html:e,until:performance.now()+t});ah.length>7;)ah.shift()}var sh=e=>String(e||``).replace(/[<>&]/g,``);addEventListener(`keydown`,e=>{e.target&&e.target.tagName===`INPUT`||(Lm.add(e.code),(e.code===`AltLeft`||e.code===`Tab`||e.code===`F1`)&&e.preventDefault(),e.code===`F1`&&($(`help`).hidden=!$(`help`).hidden),(e.code===`Tab`||e.code===`KeyM`)&&zm&&!e.repeat&&(Zm=!Zm,Qm=!1),e.code===`Space`&&zm===`host`&&Bm&&Bm.skipBoard(),e.code===`KeyK`&&nh&&!e.repeat&&(nh.setMuted(!nh.muted),oh(`<i>Microphone `+(nh.muted?`muted`:`live`)+`.</i>`,4e3)),e.code===`Enter`&&zm&&$(`results`).hidden&&(e.preventDefault(),Lm.clear(),$(`chat-in`).hidden=!1,$(`chat-in`).focus()),e.code===`KeyN`&&zm===`host`&&Bm&&Bm.night&&Bm.night.over&&ph(Math.random()*1e9|0))}),addEventListener(`keyup`,e=>Lm.delete(e.code)),$(`chat-in`).addEventListener(`keydown`,e=>{if(e.code!==`Enter`&&e.code!==`Escape`)return;let t=$(`chat-in`).value.trim();$(`chat-in`).value=``,$(`chat-in`).hidden=!0,$(`chat-in`).blur(),e.code===`Enter`&&t&&(zm===`host`?Bm.social.say(Bm.players.get(Hm),t):Vm.send({type:`chat`,text:t}))}),$(`boardc`).addEventListener(`click`,e=>{if(!Am||!zm)return;let t=$(`boardc`).getBoundingClientRect(),n=((e.clientX-t.left)/t.width-.5)*Am.size,r=((e.clientY-t.top)/t.height-.5)*Am.size;zm===`host`?Bm.social.mark(Bm.players.get(Hm),n,r):Vm.send({type:`mark`,x:n,z:r})}),addEventListener(`blur`,()=>Lm.clear()),$(`c`).addEventListener(`click`,()=>{zm&&(Jp(),nh&&nh.ctx&&nh.ctx.resume(),$(`c`).requestPointerLock?.())});var ch=()=>document.pointerLockElement===$(`c`);addEventListener(`mousedown`,e=>{ch()&&(e.button===0&&Lm.add(`Mouse0`),e.button===2&&Lm.add(`Mouse2`))}),addEventListener(`mouseup`,e=>{e.button===0&&Lm.delete(`Mouse0`),e.button===2&&Lm.delete(`Mouse2`)}),addEventListener(`contextmenu`,e=>e.preventDefault());var lh=0;addEventListener(`mousemove`,e=>{document.pointerLockElement===$(`c`)&&(Rm-=e.movementX*.0025,Fm.pitch=Math.max(-.2,Math.min(1,Fm.pitch+e.movementY*.002)))});function uh(){Im.f=+!!Lm.has(`KeyW`)-!!Lm.has(`KeyS`),Im.s=+!!Lm.has(`KeyD`)-!!Lm.has(`KeyA`),Im.sprint=Lm.has(`ShiftLeft`)||Lm.has(`ShiftRight`),Im.crouch=Lm.has(`KeyC`)||Lm.has(`ControlLeft`),Im.walk=Lm.has(`AltLeft`),Im.yaw=Rm,Lm.has(`Digit1`)&&(lh=0),Lm.has(`Digit2`)&&(lh=1),Im.slot=lh,Im.atk=Lm.has(`Mouse0`),Im.aim=Lm.has(`Mouse2`),Im.reload=Lm.has(`KeyR`),Im.use=Lm.has(`KeyE`),Im.heal=Lm.has(`KeyQ`),Im.force=Lm.has(`KeyF`),Im.weld=Lm.has(`KeyG`),Im.light=Lm.has(`KeyL`),Im.radio=Lm.has(`KeyY`),Im.retune=Lm.has(`KeyU`),Im.hands=Lm.has(`KeyH`),Im.flare=Lm.has(`KeyT`),Im.talk=!!(nh&&nh.talking()),Im.lights=Lm.has(`KeyJ`),Im.cls=0;for(let e=1;e<=6;e++)Lm.has(`Digit`+e)&&(Im.cls=e);Im.drop=Lm.has(`KeyX`)?1:Lm.has(`KeyV`)?2:Lm.has(`KeyB`)?3:0,Im.seq++}var dh=e=>{$(`err`).textContent=e};$(`name`).value=localStorage.getItem(`nt-name`)||``;function fh(e){localStorage.setItem(`nt-name`,$(`name`).value),$(`menu`).hidden=!0,$(`menu`).style.display=`none`;for(let e of[`hud`,`cross`])$(e).hidden=!1;setTimeout(()=>{$(`keys`).style.transition=`opacity 2s`,$(`keys`).style.opacity=0},9e4),$(`code`).textContent=e}$(`host`).onclick=async()=>{let e=Mm.get(`code`)||mn(),t=+Mm.get(`seed`)||Math.random()*1e9|0;Vm=new hn(e,Nm,{onJoin:(e,t)=>{let n=Bm.addPlayer(e,t.name);return n&&(Xm.set(e,t.name),setTimeout(ih,500)),n?{seat:n.seat,seed:Bm.seed}:null},onInput:(e,t)=>Bm.setInput(e,t),onLeave:e=>{Xm.delete(e),Bm.removePlayer(e),ih()},onMessage:(e,t)=>{let n=Bm.players.get(e);t.type===`chat`?Bm.social.say(n,t.text):t.type===`mark`&&Bm.social.mark(n,+t.x||0,+t.z||0)}});try{await Vm.start()}catch(e){return dh(`Could not open a night: `+(e.type||e.message))}Hm=`host`,rh(),ph(t),zm=`host`,fh(e);let n=performance.now(),r=0,i=0;Gp(u.tickRate*2,()=>{let e=performance.now(),t=Math.min(.25,(e-n)/1e3);for(n=e,r+=t,i+=t;r>=Pm;)uh(),Bm.setInput(Hm,{...Im}),Bm.step(Pm),r-=Pm;if(i>=1/u.snapshotRate){i=0;for(let e of Vm.clients.keys())Vm.sendTo(e,{type:`snap`,snap:Bm.snapshot(e)});Jm=Bm.snapshot(Hm),Ym.push(...Jm.events),Bm.endSnapshots(),Bm.recap&&!th&&(th=!0,eh=Bm.recap,Vm.broadcast({type:`recap`,recap:Bm.recap}))}})};function ph(e){Am=jm(e),Fm.setMap(Am),Bm=new ge(Am,e,{preset:Mm.get(`preset`)||`20`}),Am.meta&&Mm.get(`bots`)!==`0`&&(Bm.bots=new nm(Bm));let t=Bm.addPlayer(Hm,$(`name`).value);for(let[t,n]of Xm){let r=Bm.addPlayer(t,n);r&&Vm.sendTo(t,{type:`welcome`,you:t,seat:r.seat,seed:e})}Bm.bots&&Bm.bots.fill(),Rm=Math.atan2(t.x,t.z),Jm=null,Ym.length=0,mh()}function mh(){Zm=!1,Qm=!0,$m=!1,eh=null,th=!1,$(`results`).hidden=!0,$(`moments`).dataset.key=``}$(`again`).onclick=()=>{zm===`host`&&ph(Math.random()*1e9|0)},$(`join`).onclick=async()=>{let e=($(`join-code`).value||Mm.get(`code`)||``).toUpperCase().trim();if(e.length<4)return dh(`Enter the night code from your host.`);Vm=new gn(e,Nm,{onWelcome:t=>{Am=jm(t.seed),Fm.setMap(Am),Hm=t.you,zm=`client`,Um=null,Wm=Gm=null,mh(),fh(e)},onSnapshot:e=>{Wm=Gm,qm=Km,Gm=e,Km=performance.now(),Ym.push(...e.events);for(let[t,n,r,i]of e.doors){let e=Am.doorById.get(t);e&&(e.state=n,e.welded=!!r,e.hp=i)}for(let[t,n,r]of e.shelves){let e=Am.shelfById.get(t);e&&(e.loot.length=n,e.locked=!!r)}let t=e.players.find(e=>e.id===Hm);if(!t)return;if(Um||(Um=ue(Hm,t.seat,[t.x,t.z]),Rm=Math.atan2(t.x,t.z)),Um.stamina=t.st,Um.exhausted=t.ex,Um.squad=t.squad,Um.state=t.state,Um.limit=t.lim,Um.heavy=t.heavy,Um.cls=t.cls,e.ops){for(let[t,n,r,i]of e.ops.barriers)if(!Am.boxes.some(e=>e.label===`wreck`&&e.x===t&&e.z===n)){let e={x:t,z:n,w:r,d:i,h:2.6,label:`wreck`};Am.boxes.push(e),Am.grid.add(e)}}Um.hold=!!(e.night&&e.night.phase===`board`)||t.pin||t.state===`tide`&&!t.ta;let n=Math.hypot(Um.x-t.x,Um.z-t.z);n>2?(Um.x=t.x,Um.z=t.z):n>.05&&(Um.x+=(t.x-Um.x)*.15,Um.z+=(t.z-Um.z)*.15)},onMessage:e=>{e.type===`recap`?eh=e.recap:e.type===`voice`&&(rh(),nh&&nh.setRoster(e.roster))},onStage:e=>dh(`Joining: `+e+`…`),onClosed:e=>{dh(e),zm&&location.reload()}}),dh(`Joining…`);try{await Vm.connect({name:$(`name`).value})}catch(e){dh(e.message||`Could not join: `+e.type)}};var hh=0,gh=performance.now(),_h=0;function vh(e,t,n){let r=t-e;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;return e+r*n}var yh=0,bh=0,xh=0;function Sh(e,t,n=3500){let r=$(`banner`);r.textContent=e,r.style.color=t,r.classList.add(`on`),yh=performance.now()+n}function Ch(e){if(!e||!Am.meta)return``;let t=Am.meta.pitch,n=u.city.blocks,r=Math.round(e.x/t+(n-1)/2),i=Math.round(e.z/t+(n-1)/2),a=Am.meta.blocks.find(e=>e.i===r&&e.j===i);return a?(a.ring===4?`evacuation zone`:`ring `+a.ring+` · `+a.district)+(a.landmark?` · `+a.landmark.replace(`_`,` `)+` (`+a.state+`)`:``):`outskirts`}function wh(e){let t=Math.min(.1,(e-gh)/1e3);gh=e;let n=[],r=[],i=[],a=null,o=null;if(zm===`host`){a=Jm,n=[...Bm.players.values()];let e=Bm.players.get(Hm),t=u.city.viewRadius;r=Bm.dead.filter(n=>Math.abs(n.x-e.x)<t&&Math.abs(n.z-e.z)<t).map(e=>[e.id,e.special?se[e.special]:+(e.kind===`runner`),e.x,e.z,e.yaw,e.state===`dormant`?0:e.atk>0?2:1]).concat(Bm.specials.tuples()),i=Jm?Jm.items:[]}else if(zm===`client`){for(hh+=t;hh>=Pm;)uh(),Um&&he(Um,Im,Pm,Am),hh-=Pm;if(_h+=t,_h>=1/30&&(_h=0,Vm.send({type:`input`,input:{...Im}})),a=Gm,Gm){let t=Math.max(1,Km-qm),a=Wm?Math.min(1,(e-Km)/t):1;for(let e of Gm.players){if(e.id===Hm&&Um){n.push({...e,x:Um.x,z:Um.z,yaw:Um.yaw,mode:Um.mode});continue}let t=Wm&&Wm.players.find(t=>t.id===e.id);n.push(t?{...e,x:t.x+(e.x-t.x)*a,z:t.z+(e.z-t.z)*a,yaw:vh(t.yaw,e.yaw,a)}:e)}let o=new Map((Wm?Wm.dead:[]).map(e=>[e[0],e]));r=Gm.dead.map(e=>{let t=o.get(e[0]);return t?[e[0],e[1],t[2]+(e[2]-t[2])*a,t[3]+(e[3]-t[3])*a,e[4],e[5]]:e}),i=Gm.items}}if(zm){o=a&&a.players.find(e=>e.id===Hm);let t=n.find(e=>e.id===Hm);for(let r of Ym.splice(0)){t&&Zp(r,{id:Hm,x:t.x,z:t.z},Rm),r.type===`shot`&&Fm.tracer(r.x,r.z,r.yaw,r.len),Fm.fx(r,Hm),r.type===`warning`&&Sm(`warning`),r.type===`hightide`&&Sm(`hightide`),r.type===`ping`&&Sm(`ping`),r.type===`key`&&r.id===Hm&&Sm(`key`),r.type===`phase`&&r.name===`gate`&&Sm(`gate`),r.type===`warning`&&Sh(r.sec+` SECONDS TO HIGH TIDE`,`#ffb347`,5e3),r.type===`hightide`&&Sh(`HIGH TIDE`,`#ff5a4a`),r.type===`ebb`&&Sh(`THE TIDE EBBS`,`#8fb3ff`),r.type===`hurt`&&r.id===Hm&&(bh=e+300),r.type===`lost`&&r.id===Hm&&(Zm=!0,Qm=!1,document.exitPointerLock?.());let i=t?t.squad:-1,a=u.lobby.callsigns,o=u.lobby.squadColors,s=e=>t&&r.x!==void 0&&Math.hypot(r.x-t.x,r.z-t.z)<e;if(r.type===`teamtide`&&r.id===Hm&&(Sh(`YOUR SQUAD IS WIPED · YOU ARE TEAM TIDE NOW`,`#ff5ad1`,6e3),Zm=!1),r.type===`teamtide`&&r.id!==Hm&&oh(`<i>`+u.lobby.callsigns[r.squad]+` was wiped. They hunt with the Tide now.</i>`),r.type===`latched`&&r.id===Hm&&Sh(r.kind===`siren`?`A SIREN IS ON YOU · HIT IT OFF`:`A LURKER HAS YOU · YOUR SQUAD MUST HIT IT`,`#ff5a4a`,4e3),r.type===`special`&&oh(`<i>Something new is in the city: a `+r.kind+`.</i>`,7e3),r.type===`splashed`&&r.id===Hm&&Sh(`BLOAT BURST ON YOU · THE DORMANT CAN SMELL YOU FOR `+r.sec+` S`,`#b6d94a`,5e3),r.type===`courier`&&oh(`<i>A courier grabbed the `+sh(r.kind)+` and is running for the Tide.</i>`,9e3),r.type===`clang`&&s(40)&&oh(`<i>The Warden is armoured. Only aimed head shots hurt it.</i>`,5e3),r.type===`plane`&&(Sh(`SUPPLY CRATE ON THE GROUND`,`#7dff9b`,4e3),oh(`<i>The supply plane dropped its crate. It is marked on the board.</i>`)),r.type===`strikelock`&&Sh(`AIRSTRIKE LOCKED · `+r.sec+` SECONDS · CHECK THE BOARD`,`#ff3b2f`,6e3),r.type===`airstrike`&&Sh(`AIRSTRIKE · `+r.killed+` DEAD GONE · NEXT SURGE HALVED`,`#ff9d3c`,5e3),r.type===`power`&&oh(`<i>Street lights `+(r.on?`are back on`:`just died`)+` in the `+sh(r.district)+` district.</i>`),r.type===`fuse`&&s(30)&&Sh(`CAR RIGGED · `+r.sec+` SECONDS · GET CLEAR`,`#ff3b2f`,3e3),r.type===`blast`&&oh(`<i>An explosion. A street is blocked for the night.</i>`),r.type===`class`&&r.id===Hm&&oh(`<i>You are the `+r.cls+`. `+sm[r.cls]+`</i>`,9e3),r.type===`chat`&&oh(`<span style="color:${o[r.squad]}">${sh(r.name)}</span>: ${sh(r.text)}`,15e3),r.type===`cough`&&s(14)&&oh(`<i>Someone close by is coughing.</i>`,6e3),r.type===`turned`&&s(40)&&Sh(`THE `+r.role.toUpperCase()+` HAS TURNED`,`#ff5a4a`,4e3),r.type===`grabbed`&&r.id===Hm&&Sh(`IT HAS YOU · A SQUADMATE MUST HIT IT`,`#ff5a4a`,2500),r.type===`panic`&&s(25)&&oh(`<i>A survivor is panicking. Hold E next to them to calm them.</i>`,8e3),r.type===`survivor`&&r.id===Hm&&oh(`<i>The `+sh(r.role)+` is with you. E tells them to stay or follow.</i>`,8e3),r.type===`synced`&&(r.a===i||r.b===i)&&Sh(`RADIO SHARED WITH `+a[r.a===i?r.b:r.a].toUpperCase(),`#8fb3ff`,4e3),r.type===`retuned`&&oh(`<i>You retuned your radio. Nobody was told.</i>`,6e3),r.type===`flare`&&(Sh(`PARLEY FLARE`,`#6fff8a`,2500),oh(`<i><span style="color:${o[r.squad]}">${a[r.squad]}</span> fired a parley flare: they want to talk.</i>`)),r.type===`mark`&&r.squad===i&&oh(`<i>`+sh(r.by)+` pinged the board from the chair.</i>`,8e3),r.type===`rescued`&&r.id===Hm&&(Sh(`YOU ARE BACK IN THE NIGHT`,`#6fd36f`,4e3),Zm=!1),r.type===`drop`&&s(10)&&r.id!==Hm&&oh(`<i>Someone dropped `+sh(r.kind.replace(`_`,` `))+` on the ground.</i>`,5e3),r.type===`phase`&&Sh(r.name===`ring`?`RING `+r.ring+(r.ring>1?` · THE RING BEHIND YOU IS DROWNING`:` · THE NIGHT BEGINS`):r.name===`gate`?`THE GATE IS OPEN · MOVE INWARD`:`FINALE · GET TO AN EXIT`,`#ffb347`,5e3),r.type===`ping`&&Sh(`NOISE PING ON THE BOARD`,`#ffd84a`,2500),r.type===`key`){let e=n.find(e=>e.id===r.id);e&&t&&e.squad===t.squad&&Sh((r.id===Hm?`YOU HAVE`:(e.name||`A squadmate`)+` has`)+` A KEY: `+r.kind.toUpperCase(),`#4dd2ff`,3500)}r.type===`exitstart`&&Sh(`THE `+r.name.toUpperCase()+` IS STARTING · HOLD OUT`,`#ff9d3c`,6e3),r.type===`boarding`&&Sh(`THE `+r.name.toUpperCase()+` IS BOARDING · GET ON IT`,`#6fd36f`,6e3),r.type===`departed`&&Sh(`THE `+r.name.toUpperCase()+` HAS LEFT WITH `+r.aboard,`#8fb3ff`,5e3),r.type===`extracted`&&r.id===Hm&&Sh(`YOU MADE IT OUT`,`#6fd36f`,8e3)}if(e>yh&&$(`banner`).classList.remove(`on`),$(`hurt`).style.boxShadow=`inset 0 0 140px 40px rgba(220,20,20,`+(e<bh?.6:0)+`)`,Fm.mood=o?o.state===`downed`?`down`:o.state===`lost`?`lost`:`ok`:`ok`,Fm.drawDead(r,e/1e3,!!(o&&o.cls===`scout`)),a&&Fm.drawOps(a.ops,e/1e3),Fm.drawItems(i,e/1e3),a&&Fm.drawSocial(a.social,e/1e3),nh&&a&&t&&nh.update(e=>{let r=n.find(t=>t.id===e),i=a.players.find(e=>e.id===Hm),o=a.players.find(t=>t.id===e);if(!r||!i||!o||o.state===`lost`&&o.freq!==i.freq)return 0;let s=Math.hypot(r.x-t.x,r.z-t.z),c=u.social.voiceRange,l=o.state===`lost`||o.state===`extracted`||s>c?0:(1-s/c)*.5**pe(Am,t.x,t.z,r.x,r.z);return Math.max(l,o.freq===i.freq&&!o.jam&&!i.jam?.8:0)}),$(`chat`).innerHTML=ah.filter(t=>t.until>e).map(e=>`<div>`+e.html+`</div>`).join(``),a&&Fm.drawFixtures(a.doors,a.shelves),a){let t=a.tide;Fm.setTide(t.phase===`high`);let r=a.night;if(Fm.setNight(r),r){let t=r.over?!1:Qm?r.phase===`board`:Zm;if(Qm&&r.phase!==`board`&&(Qm=!1,Zm=!1),$(`board`).hidden=!t,t&&($(`board-side`).dataset.host=zm===`host`?`1`:``,dm($(`boardc`),$(`board-side`),Am,a,n,Hm,e/1e3)),r.over&&!$m){$m=!0,document.exitPointerLock?.();let e=u.lobby.squadColors,t=u.lobby.callsigns,n=e=>String(e||``).replace(/[<>&]/g,``),i=r.result.squads.slice().sort((e,t)=>t.extracted-e.extracted||t.score-e.score);$(`results-body`).innerHTML=`<div class="sub">`+n(r.result.why)+` The night lasted `+cm(r.result.seconds)+`.</div><table>`+i.map((r,i)=>`<tr><td style="color:${e[r.squad]};font-weight:700">${i+1}. ${t[r.squad]}</td><td>${r.extracted} out</td><td>${r.score} points</td><td>${r.players.map(e=>n(e.name)+(e.state===`extracted`?` ✓`:e.state===`tide`?` (Team Tide, `+e.tide+`)`:` ✗`)).join(`, `)}</td></tr>`).join(``)+`</table>`,$(`again`).hidden=zm!==`host`,$(`results-wait`).textContent=zm===`host`?`or press N`:`Waiting for the host to start a new night.`,$(`results`).hidden=!1}r.over&&eh&&Am.meta&&fm($(`recapc`),$(`moments`),Am,eh,e/1e3%45/40)}}Fm.draw(n,Hm,Rm);let s=zm===`host`?Bm.players.get(Hm):Um;if(s&&o){let c=``,l=u.verbs,d=u.player.interactReach,f=e=>e.filter(e=>Math.hypot(e.x-s.x,e.z-s.z)<d).sort((e,t)=>Math.hypot(e.x-s.x,e.z-s.z)-Math.hypot(t.x-s.x,t.z-s.z))[0],p=i.find(e=>Math.hypot(e[2]-s.x,e[3]-s.z)<d),m=a.players.find(e=>e.id!==Hm&&e.state===`downed`&&Math.hypot(e.x-s.x,e.z-s.z)<d),h=Am.grid.near(s.x,s.z),g=a.night&&a.night.exits.find(e=>e.state!==`gone`&&Math.hypot(e.x-s.x,e.z-s.z)<u.night.exit.radius),_=f(h.filter(e=>e.door&&e.state!==`broken`)),v=f(h.filter(e=>e.shelf&&e.loot.length).map(e=>({...e,count:e.loot.length}))),y=a.social,b=y&&y.survivors.filter(e=>Math.hypot(e.x-s.x,e.z-s.z)<d)[0],x=a.players.find(e=>e.squad!==o.squad&&e.state===`alive`&&e.freq!==o.freq&&Math.hypot(e.x-s.x,e.z-s.z)<u.social.radio.syncRange),S=a.players.some(e=>e.squad===o.squad&&e.state===`lost`),C=y&&S&&y.rescue.find(e=>Math.hypot(e[0]-s.x,e[1]-s.z)<3),w=u.ops,T=a.ops&&a.ops.boxes.find(e=>Math.hypot(e[0]-s.x,e[1]-s.z)<d),E=f(h.filter(e=>e.door&&(e.state===`open`||e.state===`broken`))),D=h.find(e=>e.label===`car`&&Math.abs(e.x-s.x)<e.w/2+1.6&&Math.abs(e.z-s.z)<e.d/2+1.6),O=e=>`(`+e+` s`,k=e=>({ammo_pistol:`Pistol ammo`,ammo_box:`Ammo box`,fuel:`Fuel can, a boat key`,battery:`Battery, a helicopter key`})[e]||e[0].toUpperCase()+e.slice(1);if(T)c=`Junction box · `+(a.ops.dark.includes(T[2])?`hold E restore the `+T[2]+` street lights `+O(w.restoreSec)+`, LOUD)`:`hold E cut the `+T[2]+` street lights `+O(w.cutSec)+`, quiet)`);else if(C)c=`Rescue point · hold E bring your lost squadmates back `+O(u.social.rescueSec)+`)`;else if(b&&!p){Sm(`survivor`);let e=[b.tell,a.ops&&a.ops.edge&&a.ops.edge.tells&&a.ops.edge.tells[b.id]].filter(Boolean).join(`, `);c=b.panic?`The `+b.role+` is panicking · hold E calm them down`:b.state===`waiting`?`Survivor: `+b.role+(e?`, `+e:``)+` · E bring them along (`+(b.tier===`critical`?u.night.score.critical:u.night.score.civilian)+` points at an exit)`:b.squad===o.squad?`The `+b.role+(e?`, `+e:``)+` · E tell them to `+(b.state===`follow`?`stay here`:`follow you`):`The `+b.role+` is with another squad · E take them`}else m?(Sm(`mate`),c=(m.name||`A player`)+` is down · hold E revive`+(m.rev?` · `+m.rev.toFixed(1)+` / `+u.player.reviveSeconds+` s`:``)):x&&!p&&!_?c=(x.name||`A stranger`)+` is in reach · hold Y share a radio channel (both of you, `+u.social.radio.syncSec+` s)`:g&&!p?(Sm(`exit`),c=g.state===`waiting`?`The `+g.name+` needs `+(u.night.exit.keysNeeded-g.have)+` more `+(g.kind===`fuel`?`fuel`:`batteries`)+(o.keys.includes(g.kind)?` · E load yours`:``):g.state===`holdout`?`The `+g.name+` is starting · hold out `+cm(g.left):`Boarding the `+g.name+` · stay on the pad `+cm(g.left)):p?c=k(p[1])+` · E pick up`:_?_.welded?c=`Welded door · hold F smash it `+O(l.door.smashSec)+`, loud)`:_.state===`locked`?(Sm(`door`),c=`Locked door · hold E pick it `+O(l.door.pickSec)+`, quiet) · hold F smash it `+O(l.door.smashSec)+`, LOUD) · hold G weld it shut`):c=_.state===`closed`?`Door · E open · hold G weld it shut `+O(l.door.weldSec)+`)`:`Open door · E close · hold G board it up `+O(w.boardSec)+`)`:v&&(Sm(`shelf`),c=v.locked?`Locked container · hold E jimmy it `+O(l.container.jimmySec)+`, quiet) · hold F pry it `+O(l.container.prySec)+`, LOUD)`:`Shelf: `+v.count+(v.count===1?` item`:` items`)+` · hold E take one `+O(l.shelf.liftSec)+`, quiet) · hold F sweep it all `+O(l.shelf.sweepSec)+`, loud)`);if(!c&&E&&(c=`Broken doorway · hold G board it up `+O(w.boardSec)+`)`),!c&&D&&(c=`Parked car · hold F rig it to blow `+O(w.rigSec)+`). It blocks the nearest street`),o.state===`tide`?c=o.ta?`Team Tide: `+o.tk+` · left click attacks · `+{siren:`hold right click to scream and flood the block with noise`,jammer:`radios die within 30 m of you`,courier:`E takes a key off the ground`,lurker:`double damage on anyone alone`,bloat:`when you die, everyone close is marked`,warden:`only aimed head shots hurt you`}[o.tk]:`Choose · `+(o.offer||[]).map((e,t)=>t+1+` `+e+(t===o.pick?` (picked)`:``)).join(` · `):o.state!==`alive`&&(c=``),a.night&&a.night.phase!==`board`&&Sm(`move`),e-xh>400){xh=e;for(let e of r){let t=Math.hypot(e[2]-s.x,e[3]-s.z);t>34||(e[1]>=2?Sm(e[1]):t<18&&Sm(e[5]===0?`dormant`:e[1]===1?`runner`:`walker`))}o.lim>0&&Math.max(Math.abs(s.x),Math.abs(s.z))-o.lim<8&&Sm(`cordon`)}Om({snap:a,mine:o,me:s,players:n,dead:r,items:i,map:Am,prompt:c,role:zm,now:e,view:Fm,meId:Hm,where:Am.meta?Ch(t):``,voice:nh?nh.muted?`mic muted`:nh.status:``,blocked:(e,t)=>me(Am,s.x,s.z,e,t)})}}requestAnimationFrame(wh)}requestAnimationFrame(wh),window.__nt={get role(){return zm},get me(){return zm===`host`?Bm?.players.get(Hm):Um},get players(){return zm===`host`?[...Bm.players.values()]:Gm?Gm.players:[]},keys:Lm,get world(){return Bm},get map(){return Am},get snap(){return zm===`host`?Jm:Gm},setYaw:e=>{Rm=e},get view(){return Fm}};