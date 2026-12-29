var kf=0,Jh=1,Hf=2;var Ha=1,Vf=2,Er=3,wi=0,on=1,Pt=2,Os=0,Ar=1,Va=2,Qh=3,jh=4,Ga=5;var Bs=100,Gf=101,Wf=102,Xf=103,qf=104,Yf=200,Wa=201,Kf=202,$f=203,eu=204,Rr=205,Zf=206,Jf=207,Qf=208,jf=209,ep=210,tp=211,np=212,ip=213,sp=214,sl=0,rl=1,al=2,ar=3,ol=4,ll=5,cl=6,hl=7,Ul=0,rp=1,ap=2,Ti=0,tu=1,nu=2,iu=3,su=4,ru=5,au=6,ou=7,Uh="attached",op="detached",lu=300,Ki=301,ls=302,Xa=303,qa=304,_i=1e3,Yn=1001,or=1002,zt=1003,Cr=1004;var Ya=1005;var rn=1006,Fl=1007;var Ei=1008;var On=1009,cu=1010,hu=1011,Ir=1012,Ol=1013,ci=1014,Nn=1015,hi=1016,Bl=1017,zl=1018,zs=1020,uu=35902,du=35899,fu=1021,pu=1022,Jn=1023,vi=1026,Ai=1027,kl=1028,Hl=1029,cs=1030,Vl=1031;var Gl=1033,Ka=33776,$a=33777,Za=33778,Ja=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Kl=36196,$l=37492,Zl=37496,Jl=37488,Ql=37489,Qa=37490,jl=37491,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,ac=37814,oc=37815,lc=37816,cc=37817,hc=37818,uc=37819,dc=37820,fc=37821,pc=36492,mc=36494,gc=36495,xc=36283,_c=36284,ja=36285,vc=36286;var Ss=2300,bs=2301,nl=2302,Fh=2303,Oh=2400,Bh=2401,zh=2402,lp=2500;var mu=0,eo=1,Pr=2,cp=3200;var to=0,hp=1,$i="",Ct="srgb",Rn="srgb-linear",la="linear",Et="srgb";var il=7680,gu=7681;var Lr=514;var up=519,dp=512,fp=513,pp=514,xu=515,mp=516,gp=517,_u=518,vu=519,yu=35044,Mu=35048;var Su="300 es",Kn=2e3,lr=2001;function Xm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var qm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qm.Float16Array=Float16Array);function Ym(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xp(){let s=cr("canvas");return s.style.display="block",s}var Wd={},hr=null;function ca(...s){let e="THREE."+s.shift();hr?hr("log",e,...s):console.log(e,...s)}function _p(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ke(...s){s=_p(s);let e="THREE."+s.shift();if(hr)hr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ke(...s){s=_p(s);let e="THREE."+s.shift();if(hr)hr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function $n(...s){let e=s.join(" ");e in Wd||(Wd[e]=!0,ke(...s))}function vp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yp={[sl]:sl,[al]:cl,[ol]:ol,[ar]:ll,[rl]:rl,[cl]:al,[hl]:hl,[ll]:ar},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,sa=Math.PI/180,ws=180/Math.PI;function ui(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[s&255]+Sn[s>>8&255]+Sn[s>>16&255]+Sn[s>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ot(s,e,t){return Math.max(e,Math.min(t,s))}function bu(s,e){return(s%e+e)%e}function Km(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function $m(s,e,t){return s!==e?(t-s)/(e-s):0}function ra(s,e,t){return(1-t)*s+t*e}function Zm(s,e,t,n){return ra(s,e,1-Math.exp(-t*n))}function Jm(s,e=1){return e-Math.abs(bu(s,e*2)-e)}function Qm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function jm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function eg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function tg(s,e){return s+Math.random()*(e-s)}function ng(s){return s*(.5-Math.random())}function ig(s){s!==void 0&&(Xd=s);let e=Xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sg(s){return s*sa}function rg(s){return s*ws}function ag(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function og(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function no(s){return Math.pow(2,Math.floor(Math.log2(s)))}function lg(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Tu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Mc={DEG2RAD:sa,RAD2DEG:ws,generateUUID:ui,clamp:ot,euclideanModulo:bu,mapLinear:Km,inverseLerp:$m,lerp:ra,damp:Zm,pingpong:Jm,smoothstep:Qm,smootherstep:jm,randInt:eg,randFloat:tg,randFloatSpread:ng,seededRandom:ig,degToRad:sg,radToDeg:rg,isPowerOfTwo:ag,ceilPowerOfTwo:og,floorPowerOfTwo:no,setQuaternionFromProperEuler:lg,normalize:Tu,denormalize:wu},ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new U,qd=new Cn,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],y=i[1],M=i[4],v=i[7],S=i[2],b=i[5],_=i[8];return r[0]=a*x+o*y+l*S,r[3]=a*g+o*M+l*b,r[6]=a*m+o*v+l*_,r[1]=c*x+h*y+d*S,r[4]=c*g+h*M+d*b,r[7]=c*m+h*v+d*_,r[2]=u*x+f*y+p*S,r[5]=u*g+f*M+p*b,r[8]=u*m+f*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(e,t)),this}rotate(e){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-e)),this}translate(e,t){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oh=new tt,Yd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){let s={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$i?la:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Rn]:{primaries:e,whitePoint:n,transfer:la,toXYZ:Yd,fromXYZ:Kd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Yd,fromXYZ:Kd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),s}var ut=cg();function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xs,ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=cr("canvas")),Xs.width=e.width,Xs.height=e.height;let i=Xs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hg=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(lh(i[a].image)):r.push(lh(i[a]))}else r=lh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function lh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ul.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var ug=0,ch=new U,an=class s extends yi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Yn,i=Yn,r=rn,a=Ei,o=Jn,l=On,c=s.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=ui(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=lu;an.DEFAULT_ANISOTROPY=1;var je=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(f+1)/2,S=(m+1)/2,b=(h+u)/4,_=(d+x)/4,w=(p+g)/4;return M>v&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=_/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=_/r,i=w/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ve=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,g)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),a=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dg,e,fg)}lookAt(e,t,n){let i=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),es.crossVectors(n,Bn),es.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),es.crossVectors(n,Bn)),es.normalize(),wo.crossVectors(Bn,es),i[0]=es.x,i[4]=wo.x,i[8]=Bn.x,i[1]=es.y,i[5]=wo.y,i[9]=Bn.y,i[2]=es.z,i[6]=wo.z,i[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],M=n[7],v=n[11],S=n[15],b=i[0],_=i[4],w=i[8],R=i[12],E=i[1],I=i[5],F=i[9],L=i[13],N=i[2],k=i[6],G=i[10],z=i[14],D=i[3],H=i[7],K=i[11],se=i[15];return r[0]=a*b+o*E+l*N+c*D,r[4]=a*_+o*I+l*k+c*H,r[8]=a*w+o*F+l*G+c*K,r[12]=a*R+o*L+l*z+c*se,r[1]=h*b+d*E+u*N+f*D,r[5]=h*_+d*I+u*k+f*H,r[9]=h*w+d*F+u*G+f*K,r[13]=h*R+d*L+u*z+f*se,r[2]=p*b+x*E+g*N+m*D,r[6]=p*_+x*I+g*k+m*H,r[10]=p*w+x*F+g*G+m*K,r[14]=p*R+x*L+g*z+m*se,r[3]=y*b+M*E+v*N+S*D,r[7]=y*_+M*I+v*k+S*H,r[11]=y*w+M*F+v*G+S*K,r[15]=y*R+M*L+v*z+S*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],y=l*f-c*u,M=o*f-c*d,v=o*u-l*d,S=a*f-c*h,b=a*u-l*h,_=a*d-o*h;return t*(x*y-g*M+m*v)-n*(p*y-g*S+m*b)+i*(p*M-x*S+m*_)-r*(p*v-x*b+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=t*o-n*a,M=t*l-i*a,v=t*c-r*a,S=n*l-i*o,b=n*c-r*o,_=i*c-r*l,w=h*x-d*p,R=h*g-u*p,E=h*m-f*p,I=d*g-u*x,F=d*m-f*x,L=u*m-f*g,N=y*L-M*F+v*I+S*E-b*R+_*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/N;return e[0]=(o*L-l*F+c*I)*k,e[1]=(i*F-n*L-r*I)*k,e[2]=(x*_-g*b+m*S)*k,e[3]=(u*b-d*_-f*S)*k,e[4]=(l*E-a*L-c*R)*k,e[5]=(t*L-i*E+r*R)*k,e[6]=(g*v-p*_-m*M)*k,e[7]=(h*_-u*v+f*M)*k,e[8]=(a*F-o*E+c*w)*k,e[9]=(n*E-t*F-r*w)*k,e[10]=(p*b-x*v+m*y)*k,e[11]=(d*v-h*b-f*y)*k,e[12]=(o*R-a*I-l*w)*k,e[13]=(t*I-n*R+i*w)*k,e[14]=(x*M-p*S-g*y)*k,e[15]=(h*S-d*M+u*y)*k,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,g=a*d,m=o*d,y=l*c,M=l*h,v=l*d,S=n.x,b=n.y,_=n.z;return i[0]=(1-(x+m))*S,i[1]=(f+v)*S,i[2]=(p-M)*S,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(u+m))*b,i[6]=(g+y)*b,i[7]=0,i[8]=(p+M)*_,i[9]=(g-y)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=qs.set(i[0],i[1],i[2]).length(),o=qs.set(i[4],i[5],i[6]).length(),l=qs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),si.copy(this);let c=1/a,h=1/o,d=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Kn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Kn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===lr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Kn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Kn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===lr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qs=new U,si=new Ve,dg=new U(0,0,0),fg=new U(1,1,1),es=new U,wo=new U,Bn=new U,$d=new Ve,Zd=new Cn,Hn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $d.makeRotationFromQuaternion(e),this.setFromRotationMatrix($d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pg=0,Jd=new U,Ys=new Cn,Di=new Ve,To=new U,Yr=new U,mg=new U,gg=new Cn,Qd=new U(1,0,0),jd=new U(0,1,0),ef=new U(0,0,1),tf={type:"added"},xg={type:"removed"},Ks={type:"childadded",child:null},hh={type:"childremoved",child:null},uh=!0,dh=!0,Jt=class s extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Hn,n=new Cn,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new tt}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=uh,this.matrixWorldAutoUpdate=dh,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(Qd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Yr,To,this.up):Di.lookAt(To,Yr,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(Di),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xg),hh.child=e,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh=e}};Jt.DEFAULT_UP=new U(0,1,0);var Bt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},gs={h:0,s:0,l:0};function fh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=bu(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fh(a,r,e+1/3),this.g=fh(a,r,e),this.b=fh(a,r,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Mp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ut.workingToColorSpace(bn.copy(this),e),Math.round(ot(bn.r*255,0,255))*65536+Math.round(ot(bn.g*255,0,255))*256+Math.round(ot(bn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(bn.copy(this),t);let n=bn.r,i=bn.g,r=bn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Ct){ut.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,i=bn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(gs),ri.s===0&&(ri.h=gs.h),gs.s===0&&(gs.h=ri.h);let n=ra(ri.h,gs.h,t),i=ra(ri.s,gs.s,t),r=ra(ri.l,gs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new pe;pe.NAMES=Mp;var da=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new U,Ui=new U,ph=new U,Fi=new U,$s=new U,Zs=new U,nf=new U,mh=new U,gh=new U,xh=new U,_h=new je,vh=new je,yh=new je,fa=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ai.subVectors(e,t),i.cross(ai);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ai.subVectors(i,t),Ui.subVectors(n,t),ph.subVectors(e,t);let a=ai.dot(ai),o=ai.dot(Ui),l=ai.dot(ph),c=Ui.dot(Ui),h=Ui.dot(ph),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return _h.setScalar(0),vh.setScalar(0),yh.setScalar(0),_h.fromBufferAttribute(e,t),vh.fromBufferAttribute(e,n),yh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(_h,r.x),a.addScaledVector(vh,r.y),a.addScaledVector(yh,r.z),a}static isFrontFacing(e,t,n,i){return ai.subVectors(n,t),Ui.subVectors(e,t),ai.cross(Ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ai.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;$s.subVectors(i,n),Zs.subVectors(r,n),mh.subVectors(e,n);let l=$s.dot(mh),c=Zs.dot(mh);if(l<=0&&c<=0)return t.copy(n);gh.subVectors(e,i);let h=$s.dot(gh),d=Zs.dot(gh);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector($s,a);xh.subVectors(e,r);let f=$s.dot(xh),p=Zs.dot(xh);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Zs,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return nf.subVectors(r,i),o=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(nf,o);let m=1/(g+x+u);return a=x*m,o=u*m,t.copy(n).addScaledVector($s,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Kr),Ao.subVectors(this.max,Kr),Js.subVectors(e.a,Kr),Qs.subVectors(e.b,Kr),js.subVectors(e.c,Kr),!Mh(vg,Js,Qs,js,Ao)))return!1;ts.subVectors(Qs,Js),ns.subVectors(js,Qs),xs.subVectors(Js,js);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-xs.z,xs.y,ts.z,0,-ts.x,ns.z,0,-ns.x,xs.z,0,-xs.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-xs.y,xs.x,0];return Mh(t,Js,Qs,js,Ao)?(Ro.crossVectors(ts,ns),t=[Ro.x,Ro.y,Ro.z],Mh(t,Js,Qs,js,Ao)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new U,new U,new U,new U,new U,new U,new U,new U],oi=new U,Eo=new Vn,Js=new U,Qs=new U,js=new U,ts=new U,ns=new U,xs=new U,Kr=new U,Ao=new U,Ro=new U,_s=new U,vg=[1,0,0,0,1,0,0,0,1];function Mh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){_s.fromArray(s,r);let o=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tn=new U,Co=new ce,yg=0,It=class extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.array)}};var rs=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fr=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mg=new Vn,$r=new U,Sh=new U,Un=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector($r,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(Sh)),this.expandByPoint($r.copy(e.center).sub(Sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sg=0,qn=new Ve,bh=new Jt,er=new U,zn=new Vn,Zr=new Vn,mi=new U,Io=new U,Po=new U,At=class s extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xm(e)?fr:rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return bh.lookAt(e),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,zn.min),Po.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Po)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(Io.addVectors(zn.min,Zr.min),Po.addVectors(zn.max,Zr.max),zn.expandByPoint(Io),zn.expandByPoint(Po)):(zn.expandByPoint(Zr.min),zn.expandByPoint(Zr.max))}zn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)mi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(mi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mi.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(e,c),mi.add(er)),i=Math.max(i,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;let h=new U,d=new U,u=new U,f=new ce,p=new ce,x=new ce,g=new U,m=new U;function y(R,E,I){c[R]=c[E]=c[I]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(F),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(F),o[R].add(g),o[E].add(g),o[I].add(g),l[R].add(m),l[E].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,E=M.length;R<E;++R){let I=M[R],F=I.start,L=I.count;for(let N=F,k=Math.min(e.count,F+L);N<k;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new U,S=new U,b=new U,_=new U;function w(R){b.fromBufferAttribute(i,R),_.copy(b);let E=o[R];v.copy(E),v.sub(b.multiplyScalar(b.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),S.crossVectors(_,E);let F=S.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,F)}for(let R=0,E=n.count;R<E;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new It(u,h,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ui()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var An=new U,mr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?yc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.data.array)}},wh=new U,bg=new U,wg=new tt,li=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wh.subVectors(n,t).cross(bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(wh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wg.getNormalMatrix(e),i=this.coplanarPoint(wh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tg=0,In=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Ar,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=Rr,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bi=new U,Th=new U,Lo=new U,No=new U,Ts=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Th.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),No.copy(this.origin).sub(Th);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Lo),o=No.dot(this.direction),l=-No.dot(Lo),c=No.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Th).addScaledVector(Lo,u),f}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,y=n.y-a.y,M=n.z-a.z,v=Math.abs(l),S=Math.abs(c),b=Math.abs(h),_,w,R,E,I,F,L,N,k,G,z,D;if(v>=S&&v>=b?(R=l,F=d,k=p,D=m,l>=0?(_=c,w=h,E=u,I=f,L=x,N=g,G=y,z=M):(_=h,w=c,E=f,I=u,L=g,N=x,G=M,z=y)):S>=b?(R=c,F=u,k=x,D=y,c>=0?(_=h,w=l,E=f,I=d,L=g,N=p,G=M,z=m):(_=l,w=h,E=d,I=f,L=p,N=g,G=m,z=M)):(R=h,F=f,k=g,D=M,h>=0?(_=l,w=c,E=d,I=u,L=p,N=x,G=m,z=y):(_=c,w=l,E=u,I=d,L=x,N=p,G=y,z=m)),R===0)return null;let H=_/R,K=w/R,se=1/R,he=E-H*F,ze=I-K*F,Y=L-H*k,le=N-K*k,xe=G-H*D,Ie=z-K*D,ie=xe*le-Ie*Y,Ne=he*Ie-ze*xe,rt=Y*ze-le*he;if(i){if(ie<0||Ne<0||rt<0)return null}else if((ie<0||Ne<0||rt<0)&&(ie>0||Ne>0||rt>0))return null;let Re=ie+Ne+rt;if(Re===0)return null;let nt=se*(ie*F+Ne*k+rt*D);return(Re>0?nt<0:nt>0)?null:this.at(nt/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rf=new Ve,vs=new Ts,Do=new Un,af=new U,Uo=new U,Fo=new U,Oo=new U,of=new U,lf=new U,cf=new U,Bo=new ce,zo=new ce,ko=new ce,Eh=new je,Ho=new je,hf=new U,Vo=new U,Xe=class extends Jt{constructor(e=new At,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ho.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Eh.fromBufferAttribute(a[c],t),o?Ho.addScaledVector(Eh,d):Ho.addScaledVector(Eh.sub(n),d))}n.add(Ho)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Do.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Do,af)===null||vs.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(rf.copy(r).invert(),vs.copy(e.ray).applyMatrix4(rf),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=M;v<S;v+=3){let b=o.getX(v),_=o.getX(v+1),w=o.getX(v+2);i=Go(this,m,e,n,c,h,d,b,_,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);i=Go(this,a,e,n,c,h,d,y,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=M;v<S;v+=3){let b=v,_=v+1,w=v+2;i=Go(this,m,e,n,c,h,d,b,_,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,M=g+1,v=g+2;i=Go(this,a,e,n,c,h,d,y,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Eg(s,e,t,n,i,r,a,o){let l;if(e.side===on?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===wi,o),l===null)return null;Vo.copy(o),Vo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:s}}function Go(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Uo),s.getVertexAttribute("position",l,Fo),s.getVertexAttribute("position",c,Oo);let h=Eg(s,e,t,n,Uo,Fo,Oo,hf);if(h){let d=new U;fa.getBarycoord(hf,Uo,Fo,Oo,d),i&&(s.getVertexAttribute("uv",o,Bo),s.getVertexAttribute("uv",l,zo),s.getVertexAttribute("uv",c,ko),h.uv=new ce().addScaledVector(Bo,d.x).addScaledVector(zo,d.y).addScaledVector(ko,d.z)),r&&(s.getVertexAttribute("uv1",o,Bo),s.getVertexAttribute("uv1",l,zo),s.getVertexAttribute("uv1",c,ko),h.uv1=new ce().addScaledVector(Bo,d.x).addScaledVector(zo,d.y).addScaledVector(ko,d.z)),a&&(s.getVertexAttribute("normal",o,of),s.getVertexAttribute("normal",l,lf),s.getVertexAttribute("normal",c,cf),h.normal=new U().addScaledVector(of,d.x).addScaledVector(lf,d.y).addScaledVector(cf,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};fa.getNormal(Uo,Fo,Oo,u.normal),h.face=u,h.barycoord=d}return h}var Jr=new je,uf=new je,df=new je,ff=new je,Qr=new je,Wo=new U,Ah=new Un,pf=new Ve,Rh=new Ts,Hi=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uh,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wo),this.boundingBox.expandByPoint(Wo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wo),this.boundingSphere.expandByPoint(Wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ah.copy(this.boundingSphere),Ah.applyMatrix4(i),e.ray.intersectsSphere(Ah)!==!1&&(pf.copy(i).invert(),Rh.copy(e.ray).applyMatrix4(pf),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Qr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Qr),n.x=Qr.x,n.y=Qr.y,n.z=Qr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===op?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;uf.fromBufferAttribute(i.attributes.skinIndex,e),df.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Jr.copy(t),t.set(0,0,0,0)):(Jr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=df.getComponent(r);if(a!==0){let o=uf.getComponent(r);ff.copy(Jr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(ff,a)}}return t.isVector4&&(t.w=Jr.w),t.applyMatrix4(this.bindMatrixInverse)}},gr=class extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},xr=class extends an{constructor(e=null,t=1,n=1,i,r,a,o,l,c=zt,h=zt,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mf=new Ve,Ag=new Ve,pa=class s{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ag;mf.multiplyMatrices(o,t[r]),mf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xr(t,e,e,Jn,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new gr),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Gn=class extends It{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new Ve,gf=new Ve,Xo=[],xf=new Vn,Rg=new Ve,jr=new Xe,ea=new Un,Es=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),xf.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),ea.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,tr),gf.multiplyMatrices(n,tr),jr.matrixWorld=gf,jr.raycast(e,Xo);for(let a=0,o=Xo.length;a<o;a++){let l=Xo[a];l.instanceId=r,l.object=this,t.push(l)}Xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(i*this.count),i,this.count,kl,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new Un,Cg=new ce(.5,.5),qo=new U,as=class{constructor(e=new li,t=new li,n=new li,i=new li,r=new li,a=new li){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],M=r[13],v=r[14],S=r[15];if(i[0].setComponents(c-a,f-h,m-p,S-y).normalize(),i[1].setComponents(c+a,f+h,m+p,S+y).normalize(),i[2].setComponents(c+o,f+d,m+x,S+M).normalize(),i[3].setComponents(c-o,f-d,m-x,S-M).normalize(),n)i[4].setComponents(l,u,g,v).normalize(),i[5].setComponents(c-l,f-u,m-g,S-v).normalize();else if(i[4].setComponents(c-l,f-u,m-g,S-v).normalize(),t===Kn)i[5].setComponents(c+l,f+u,m+g,S+v).normalize();else if(t===lr)i[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=Cg.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(qo.x=i.normal.x>0?e.max.x:e.min.x,qo.y=i.normal.y>0?e.max.y:e.min.y,qo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_f=new Ve,pl=class s{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];_f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new as),n[i].setFromProjectionMatrix(_f,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new as),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var _r=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ml=new U,gl=new U,vf=new Ve,ta=new Ts,Yo=new Un,Ch=new U,yf=new U,As=class extends Jt{constructor(e=new At,t=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ml.fromBufferAttribute(t,i-1),gl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ml.distanceTo(gl);e.setAttribute("lineDistance",new st(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(i),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;vf.copy(i).invert(),ta.copy(e.ray).applyMatrix4(vf);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),y=h.getX(x+1),M=Ko(this,e,ta,l,m,y,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Ko(this,e,ta,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=Ko(this,e,ta,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ko(this,e,ta,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ko(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(ml.fromBufferAttribute(o,i),gl.fromBufferAttribute(o,r),t.distanceSqToSegment(ml,gl,Ch,yf)>n)return;Ch.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ch);if(!(c<e.near||c>e.far))return{distance:c,point:yf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Mf=new U,Sf=new U,ma=class extends As{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Mf.fromBufferAttribute(t,i),Sf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mf.distanceTo(Sf);e.setAttribute("lineDistance",new st(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ga=class extends As{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vr=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bf=new Ve,kh=new Ts,$o=new Un,Zo=new U,xa=class extends Jt{constructor(e=new At,t=new vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(i),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;bf.copy(i).invert(),kh.copy(e.ray).applyMatrix4(bf);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let g=c.getX(p);Zo.fromBufferAttribute(d,g),wf(Zo,g,l,i,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)Zo.fromBufferAttribute(d,p),wf(Zo,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wf(s,e,t,n,i,r,a){let o=kh.distanceSqToPoint(s);if(o<t){let l=new U;kh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var _a=class extends an{constructor(e=[],t=Ki,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mi=class extends an{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends an{constructor(e,t,n=ci,i,r,a,o=zt,l=zt,c,h=vi,d=1){if(h!==vi&&h!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},va=class extends Vi{constructor(e,t=ci,n=Ki,i,r,a=zt,o=zt,l,c=vi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ya=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mn=class s extends At{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function p(x,g,m,y,M,v,S,b,_,w,R){let E=v/_,I=S/w,F=v/2,L=S/2,N=b/2,k=_+1,G=w+1,z=0,D=0,H=new U;for(let K=0;K<G;K++){let se=K*I-L;for(let he=0;he<k;he++){let ze=he*E-F;H[x]=ze*y,H[g]=se*M,H[m]=N,c.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[m]=b>0?1:-1,h.push(H.x,H.y,H.z),d.push(he/_),d.push(1-K/w),z+=1}}for(let K=0;K<w;K++)for(let se=0;se<_;se++){let he=u+se+k*K,ze=u+se+k*(K+1),Y=u+(se+1)+k*(K+1),le=u+(se+1)+k*K;l.push(he,ze,le),l.push(ze,Y,le),D+=6}o.addGroup(f,D,R),f+=D,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ma=class s extends At{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var xl=class s extends At{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new U,v=new U,S=new U;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],v),f(t[b+2],S),l(M,v,S,y)}function l(y,M,v,S){let b=S+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let R=y.clone().lerp(v,w/b),E=M.clone().lerp(v,w/b),I=b-w;for(let F=0;F<=I;F++)F===0&&w===b?_[w][F]=R:_[w][F]=R.clone().lerp(E,F/I)}for(let w=0;w<b;w++)for(let R=0;R<2*(b-w)-1;R++){let E=Math.floor(R/2);R%2===0?(u(_[w][E+1]),u(_[w+1][E]),u(_[w][E])):(u(_[w][E+1]),u(_[w+1][E+1]),u(_[w+1][E]))}}function c(y){let M=new U;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new U;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(v,1-S)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],S=a[y+4],b=Math.max(M,v,S),_=Math.min(M,v,S);b>.9&&_<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function p(){let y=new U,M=new U,v=new U,S=new U,b=new ce,_=new ce,w=new ce;for(let R=0,E=0;R<r.length;R+=9,E+=6){y.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),b.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),S.copy(y).add(M).add(v).divideScalar(3);let I=g(S);x(b,E+0,y,I),x(_,E+2,M,I),x(w,E+4,v,I)}}function x(y,M,v,S){S<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ce:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new Ve;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ot(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(ot(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends Wn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_l=class extends yr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eu(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Tf=new U,Ef=new U,Ih=new Eu,Ph=new Eu,Lh=new Eu,vl=class extends Wn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ef.subVectors(i[0],i[1]).add(i[0]),c=Ef);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Tf.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Tf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ih.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),Ph.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),Lh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ph.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Lh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ih.calc(l),Ph.calc(l),Lh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Af(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function Ig(s,e){let t=1-s;return t*t*e}function Pg(s,e){return 2*(1-s)*s*e}function Lg(s,e){return s*s*e}function aa(s,e,t,n){return Ig(s,e)+Pg(s,t)+Lg(s,n)}function Ng(s,e){let t=1-s;return t*t*t*e}function Dg(s,e){let t=1-s;return 3*t*t*s*e}function Ug(s,e){return 3*(1-s)*s*s*e}function Fg(s,e){return s*s*s*e}function oa(s,e,t,n,i){return Ng(s,e)+Dg(s,t)+Ug(s,n)+Fg(s,i)}var Sa=class extends Wn{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,i.x,r.x,a.x,o.x),oa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends Wn{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,i.x,r.x,a.x,o.x),oa(e,i.y,r.y,a.y,o.y),oa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Wn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Wn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Wn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(aa(e,i.x,r.x,a.x),aa(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends Wn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(aa(e,i.x,r.x,a.x),aa(e,i.y,r.y,a.y),aa(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Af(o,l.x,c.x,h.x,d.x),Af(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},Hh=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:vl,CubicBezierCurve:Sa,CubicBezierCurve3:yl,EllipseCurve:yr,LineCurve:ba,LineCurve3:Ml,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Sl,SplineCurve:Ta}),bl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Hh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ea=class extends bl{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ba(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new wa(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Sa(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ta(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new yr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mr=class extends Ea{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ea().fromJSON(i))}return this}};function Og(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Sp(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Vg(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,d=l;for(let u=t;u<i;u+=t){let f=s[u],p=s[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Aa(r,a,t,o,l,c,0),a}function Sp(s,e,t,n,i){let r;if(i===jg(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Rf(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Rf(a/n|0,s[a],s[a+1],r);return r&&Sr(r,r.next)&&(Ca(r),r=r.next),r}function Rs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Sr(t,t.next)||qt(t.prev,t,t.next)===0)){if(Ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Aa(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Yg(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?zg(s,n,i,r):Bg(s)){e.push(l.i,s.i,c.i),Ca(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=kg(Rs(s),e),Aa(s,e,t,n,i,r,2)):a===2&&Hg(s,e,t,n,i,r):Aa(Rs(s),e,t,n,i,r,1);break}}}function Bg(s){let e=s.prev,t=s,n=s.next;if(qt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),u=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&na(i,o,r,l,a,c,p.x,p.y)&&qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function zg(s,e,t,n){let i=s.prev,r=s,a=s.next;if(qt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),g=Math.max(h,d,u),m=Vh(f,p,e,t,n),y=Vh(x,g,e,t,n),M=s.prevZ,v=s.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&na(o,h,l,d,c,u,M.x,M.y)&&qt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&na(o,h,l,d,c,u,v.x,v.y)&&qt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&na(o,h,l,d,c,u,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&na(o,h,l,d,c,u,v.x,v.y)&&qt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function kg(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Sr(n,i)&&wp(n,t,t.next,i)&&Ra(n,i)&&Ra(i,n)&&(e.push(n.i,t.i,i.i),Ca(t),Ca(t.next),t=s=i),t=t.next}while(t!==s);return Rs(t)}function Hg(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zg(a,o)){let l=Tp(a,o);a=Rs(a,a.next),l=Rs(l,l.next),Aa(a,e,t,n,i,r,0),Aa(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Vg(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Sp(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push($g(c))}i.sort(Gg);for(let r=0;r<i.length;r++)t=Wg(i[r],t);return t}function Gg(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Wg(s,e){let t=Xg(s,e);if(!t)return e;let n=Tp(t,s);return Rs(n,n.next),Rs(t,t.next)}function Xg(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Sr(s,t))return t;do{if(Sr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&bp(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);Ra(t,s)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&qg(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function qg(s,e){return qt(s.prev,s,e.prev)<0&&qt(e.next,s,s.next)<0}function Yg(s,e,t,n){let i=s;do i.z===0&&(i.z=Vh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Kg(i)}function Kg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Vh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function $g(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function bp(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function na(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&bp(s,e,t,n,i,r,a,o)}function Zg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Jg(s,e)&&(Ra(s,e)&&Ra(e,s)&&Qg(s,e)&&(qt(s.prev,s,e.prev)||qt(s,e.prev,e))||Sr(s,e)&&qt(s.prev,s,s.next)>0&&qt(e.prev,e,e.next)>0)}function qt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Sr(s,e){return s.x===e.x&&s.y===e.y}function wp(s,e,t,n){let i=Qo(qt(s,e,t)),r=Qo(qt(s,e,n)),a=Qo(qt(t,n,s)),o=Qo(qt(t,n,e));return!!(i!==r&&a!==o||i===0&&Jo(s,t,e)||r===0&&Jo(s,n,e)||a===0&&Jo(t,s,n)||o===0&&Jo(t,e,n))}function Jo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Qo(s){return s>0?1:s<0?-1:0}function Jg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&wp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ra(s,e){return qt(s.prev,s,s.next)<0?qt(s,e,s.next)>=0&&qt(s,s.prev,e)>=0:qt(s,e,s.prev)<0||qt(s,s.next,e)<0}function Qg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Tp(s,e){let t=Gh(s.i,s.x,s.y),n=Gh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Rf(s,e,t,n){let i=Gh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ca(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Gh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jg(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Wh=class{static triangulate(e,t,n=2){return Og(e,t,n)}},Ms=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Cf(e),If(n,e);let a=e.length;t.forEach(Cf);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,If(n,t[l]);let o=Wh.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function If(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ia=class s extends At{constructor(e=new Mr([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new st(i,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:e0,M,v=!1,S,b,_,w;if(m){M=m.getSpacedPoints(h),v=!0,u=!1;let te=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,te),b=new U,_=new U,w=new U}u||(g=0,f=0,p=0,x=0);let R=o.extractPoints(c),E=R.shape,I=R.holes;!Ms.isClockWise(E)&&(E=E.reverse());for(let te=0,de=I.length;te<de;te++){let ue=I[te];Ms.isClockWise(ue)&&(I[te]=ue.reverse())}function L(te){let ue=10000000000000001e-36,Le=te[0];for(let _e=1;_e<=te.length;_e++){let it=_e%te.length,He=te[it],ft=He.x-Le.x,xt=He.y-Le.y,St=ft*ft+xt*xt,B=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Le.x),Math.abs(Le.y)),jt=ue*B*B;if(St<=jt){te.splice(it,1),_e--;continue}Le=He}}L(E),I.forEach(L);let N=I.length,k=E;for(let te=0;te<N;te++){let de=I[te];E=E.concat(de)}function G(te,de,ue){return de||Ke("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(de,ue)}let z=E.length;function D(te,de,ue){let Le,_e,it,He=te.x-de.x,ft=te.y-de.y,xt=ue.x-te.x,St=ue.y-te.y,B=He*He+ft*ft,jt=He*St-ft*xt;if(Math.abs(jt)>Number.EPSILON){let pt=Math.sqrt(B),Dt=Math.sqrt(xt*xt+St*St),me=de.x-ft/pt,$t=de.y+He/pt,Ye=ue.x-St/Dt,Qe=ue.y+xt/Dt,C=((Ye-me)*St-(Qe-$t)*xt)/(He*St-ft*xt);Le=me+He*C-te.x,_e=$t+ft*C-te.y;let T=Le*Le+_e*_e;if(T<=2)return new ce(Le,_e);it=Math.sqrt(T/2)}else{let pt=!1;He>Number.EPSILON?xt>Number.EPSILON&&(pt=!0):He<-Number.EPSILON?xt<-Number.EPSILON&&(pt=!0):Math.sign(ft)===Math.sign(St)&&(pt=!0),pt?(Le=-ft,_e=He,it=Math.sqrt(B)):(Le=He,_e=ft,it=Math.sqrt(B/2))}return new ce(Le/it,_e/it)}let H=[];for(let te=0,de=k.length,ue=de-1,Le=te+1;te<de;te++,ue++,Le++)ue===de&&(ue=0),Le===de&&(Le=0),H[te]=D(k[te],k[ue],k[Le]);let K=[],se,he=H.concat();for(let te=0,de=N;te<de;te++){let ue=I[te];se=[];for(let Le=0,_e=ue.length,it=_e-1,He=Le+1;Le<_e;Le++,it++,He++)it===_e&&(it=0),He===_e&&(He=0),se[Le]=D(ue[Le],ue[it],ue[He]);K.push(se),he=he.concat(se)}let ze;if(g===0)ze=Ms.triangulateShape(k,I);else{let te=[],de=[];for(let ue=0;ue<g;ue++){let Le=ue/g,_e=f*Math.cos(Le*Math.PI/2),it=p*Math.sin(Le*Math.PI/2)+x;for(let He=0,ft=k.length;He<ft;He++){let xt=G(k[He],H[He],it);Ne(xt.x,xt.y,-_e),Le===0&&te.push(xt)}for(let He=0,ft=N;He<ft;He++){let xt=I[He];se=K[He];let St=[];for(let B=0,jt=xt.length;B<jt;B++){let pt=G(xt[B],se[B],it);Ne(pt.x,pt.y,-_e),Le===0&&St.push(pt)}Le===0&&de.push(St)}}ze=Ms.triangulateShape(te,de)}let Y=ze.length,le=p+x;for(let te=0;te<z;te++){let de=u?G(E[te],he[te],le):E[te];v?(_.copy(S.normals[0]).multiplyScalar(de.x),b.copy(S.binormals[0]).multiplyScalar(de.y),w.copy(M[0]).add(_).add(b),Ne(w.x,w.y,w.z)):Ne(de.x,de.y,0)}for(let te=1;te<=h;te++)for(let de=0;de<z;de++){let ue=u?G(E[de],he[de],le):E[de];v?(_.copy(S.normals[te]).multiplyScalar(ue.x),b.copy(S.binormals[te]).multiplyScalar(ue.y),w.copy(M[te]).add(_).add(b),Ne(w.x,w.y,w.z)):Ne(ue.x,ue.y,d/h*te)}for(let te=g-1;te>=0;te--){let de=te/g,ue=f*Math.cos(de*Math.PI/2),Le=p*Math.sin(de*Math.PI/2)+x;for(let _e=0,it=k.length;_e<it;_e++){let He=G(k[_e],H[_e],Le);Ne(He.x,He.y,d+ue)}for(let _e=0,it=I.length;_e<it;_e++){let He=I[_e];se=K[_e];for(let ft=0,xt=He.length;ft<xt;ft++){let St=G(He[ft],se[ft],Le);v?Ne(St.x,St.y+M[h-1].y,M[h-1].x+ue):Ne(St.x,St.y,d+ue)}}}xe(),Ie();function xe(){let te=i.length/3;if(u){let de=0,ue=z*de;for(let Le=0;Le<Y;Le++){let _e=ze[Le];rt(_e[2]+ue,_e[1]+ue,_e[0]+ue)}de=h+g*2,ue=z*de;for(let Le=0;Le<Y;Le++){let _e=ze[Le];rt(_e[0]+ue,_e[1]+ue,_e[2]+ue)}}else{for(let de=0;de<Y;de++){let ue=ze[de];rt(ue[2],ue[1],ue[0])}for(let de=0;de<Y;de++){let ue=ze[de];rt(ue[0]+z*h,ue[1]+z*h,ue[2]+z*h)}}n.addGroup(te,i.length/3-te,0)}function Ie(){let te=i.length/3,de=0;ie(k,de),de+=k.length;for(let ue=0,Le=I.length;ue<Le;ue++){let _e=I[ue];ie(_e,de),de+=_e.length}n.addGroup(te,i.length/3-te,1)}function ie(te,de){let ue=te.length;for(;--ue>=0;){let Le=ue,_e=ue-1;_e<0&&(_e=te.length-1);for(let it=0,He=h+g*2;it<He;it++){let ft=z*it,xt=z*(it+1),St=de+Le+ft,B=de+_e+ft,jt=de+_e+xt,pt=de+Le+xt;Re(St,B,jt,pt)}}}function Ne(te,de,ue){l.push(te),l.push(de),l.push(ue)}function rt(te,de,ue){nt(te),nt(de),nt(ue);let Le=i.length/3,_e=y.generateTopUV(n,i,Le-3,Le-2,Le-1);lt(_e[0]),lt(_e[1]),lt(_e[2])}function Re(te,de,ue,Le){nt(te),nt(de),nt(Le),nt(de),nt(ue),nt(Le);let _e=i.length/3,it=y.generateSideWallUV(n,i,_e-6,_e-3,_e-2,_e-1);lt(it[0]),lt(it[1]),lt(it[3]),lt(it[1]),lt(it[2]),lt(it[3])}function nt(te){i.push(l[te*3+0]),i.push(l[te*3+1]),i.push(l[te*3+2])}function lt(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return t0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Hh[i.type]().fromJSON(i)),new s(n,e.options)}},e0={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-d),new ce(u,1-p),new ce(x,1-m)]:[new ce(o,1-l),new ce(h,1-d),new ce(f,1-p),new ce(g,1-m)]}};function t0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Pa=class s extends xl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},La=class s extends At{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ot(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new U,u=new ce,f=new U,p=new U,x=new U,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=t;y++){let M=n+y*h*i,v=Math.sin(M),S=Math.cos(M);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*v,d.y=e[b].y,d.z=e[b].x*S,a.push(d.x,d.y,d.z),u.x=y/t,u.y=b/(e.length-1),o.push(u.x,u.y);let _=l[3*b+0]*v,w=l[3*b+1],R=l[3*b+0]*S;c.push(_,w,R)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let v=M+y*e.length,S=v,b=v+e.length,_=v+e.length+1,w=v+1;r.push(S,b,w),r.push(_,w,b)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Pn=class s extends At{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*u-a;for(let M=0;M<c;M++){let v=M*d-r;p.push(v,-y,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+c*m,v=y+c*(m+1),S=y+1+c*(m+1),b=y+1+c*m;f.push(M,v,b),f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Na=class s extends At{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/i,f=new U,p=new ce;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,M=y,v=y+n+1,S=y+n+2,b=y+1;o.push(M,v,b),o.push(v,S,b)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Zn=class s extends At{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,u=new U,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],M=m/n,v=a+M*o,S=e*Math.cos(v),b=Math.sqrt(e*e-S*S),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let R=w/t,E=i+R*r;d.x=-b*Math.cos(E),d.y=S,d.z=b*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(R+_,1-M),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let M=h[m][y+1],v=h[m][y],S=h[m+1][y],b=h[m+1][y+1];(m!==0||a>0)&&f.push(M,v,b),(m!==n-1||l<Math.PI)&&f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class s extends At{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new U,f=new U,p=new U;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=i;m++){let y=m/i*r;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,y=(i+1)*(x-1)+g-1,M=(i+1)*(x-1)+g,v=(i+1)*x+g;l.push(m,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ks(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Pf(i))i.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Pf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function wn(s){let e={};for(let t=0;t<s.length;t++){let n=ks(s[t]);for(let i in n)e[i]=n[i]}return e}function Pf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function n0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Au(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Ep={clone:ks,merge:wn},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=n0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(i.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new je().fromArray(i.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wl=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Is=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends Is{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ps=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tl=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},El=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ss(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ia(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function r0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Lf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function a0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Si=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends Si{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,o=2*t-n;break;case zh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:a=e,l=2*n-t;break;case zh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,y=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+y*a[c+S]+M*a[l+S]+v*a[d+S];return r}},Rl=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Cl=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Il=class extends Si{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(i-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*u+p*2,y=d[m],M=d[m+1],v=e*u+p*2,S=h[v],b=h[v+1],_=l0(n,t,y,S,i);r[p]=Ap(_,x,M,b,g)}return r}};function Ap(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function o0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function l0(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Ap(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=o0(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ss(t,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ss(e.times,Array),values:ss(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ia(e.settings)&&(n.settings={inTangents:ss(e.settings.inTangents,Array),outTangents:ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case bs:t=this.InterpolantFactoryMethodLinear;break;case nl:t=this.InterpolantFactoryMethodSmooth;break;case Fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return bs;case this.InterpolantFactoryMethodSmooth:return nl;case this.InterpolantFactoryMethodBezier:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ia(this.settings)&&(Nf(this.settings.inTangents,e),Nf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ia(this.settings)&&(Df(this.settings.inTangents,e),Df(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Ym(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ia(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Nf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Df(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=bs;var Gi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ss;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};Da.prototype.ValueTypeName="color";var Wi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};Wi.prototype.ValueTypeName="number";var Pl=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Fn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Ss;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};os.prototype.ValueTypeName="vector";var Ua=class{constructor(e="",t=-1,n=[],i=lp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(h0(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=r0(l);l=Lf(l,1,h),c=Lf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Wi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function c0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return os;case"color":return Da;case"quaternion":return Xi;case"bool":case"boolean":return Gi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function h0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=c0(s.type);if(s.times===void 0){let n=[],i=[];a0(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ia(s.settings)&&(t.settings={inTangents:ss(s.settings.inTangents,Float32Array),outTangents:ss(s.settings.outTangents,Float32Array)}),t}var xi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Uf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Uf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Uf(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ll=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rp=new Ll,bi=class{constructor(e){this.manager=e!==void 0?e:Rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},Xh=class extends Error{constructor(e,t){super(e),this.response=t}},br=class extends bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=xi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:i});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=zi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,g=new ReadableStream({start(m){y();function y(){d.read().then(({done:M,value:v})=>{if(M)m.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,_=h.length;b<_;b++){let w=h[b];w.onProgress&&w.onProgress(S)}m.enqueue(v),y()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Xh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{xi.add(`file:${e}`,c);let h=zi[e];delete zi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=zi[e];if(h===void 0)throw this.manager.itemError(e),c;delete zi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nr=new WeakMap,Nl=class extends bi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=xi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=nr.get(a);d===void 0&&(d=[],nr.set(a,d)),d.push({onLoad:t,onError:i})}return a}let o=cr("img");function l(){h(),t&&t(this);let d=nr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}nr.delete(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),xi.remove(`image:${e}`);let u=nr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ls=class extends bi{constructor(e){super(e)}load(e,t,n,i){let r=new an,a=new Nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ns=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fa=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nh=new Ve,Ff=new U,Of=new U,wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ff),Of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Of),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jo=new U,el=new Cn,gi=new U,Oa=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,el,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,el,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(jo,el,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,el,gi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},is=new U,Bf=new ce,zf=new ce,sn=class extends Oa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Bf,zf),t.subVectors(zf,Bf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qh=class extends wr{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ws*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ba=class extends Ns{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new qh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Yh=class extends wr{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},za=class extends Ns{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ds=class extends Oa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kh=class extends wr{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Kh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Yi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Fs=class extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Dh=new WeakMap,ka=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=xi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Dh.has(a)===!0?(i&&i(Dh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return xi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Dh.set(l,c),xi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ir=-90,sr=1,Tr=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(ir,sr,e,t);i.layers=this.layers,this.add(i);let r=new sn(ir,sr,e,t);r.layers=this.layers,this.add(r);let a=new sn(ir,sr,e,t);a.layers=this.layers,this.add(a);let o=new sn(ir,sr,e,t);o.layers=this.layers,this.add(o);let l=new sn(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new sn(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Dl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ru="\\[\\]\\.:\\/",u0=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",d0="[^"+Ru.replace("\\.","")+"]",f0=/((?:WC+[\/:])*)/.source.replace("WC",Cu),p0=/(WCOD+)?/.source.replace("WCOD",d0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),x0=new RegExp("^"+f0+p0+m0+g0+"$"),_0=["material","materials","bones","map"],tl=["__proto__","constructor","prototype"],$h=class{constructor(e,t,n){let i=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(e){let t=x0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);_0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(tl.includes(n)||tl.includes(t.objectIndex)||tl.includes(i)||tl.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=$h;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e1=new Float32Array(1);var Zh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Iu(s,e,t,n){let i=v0(n);switch(t){case fu:return s*e;case kl:return s*e/i.components*i.byteLength;case Hl:return s*e/i.components*i.byteLength;case cs:return s*e*2/i.components*i.byteLength;case Vl:return s*e*2/i.components*i.byteLength;case pu:return s*e*3/i.components*i.byteLength;case Jn:return s*e*4/i.components*i.byteLength;case Gl:return s*e*4/i.components*i.byteLength;case Ka:case $a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Za:case Ja:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xl:case Yl:return Math.max(s,16)*Math.max(e,8)/4;case Wl:case ql:return Math.max(s,8)*Math.max(e,8)/2;case Kl:case $l:case Jl:case Ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Zl:case Qa:case jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case pc:case mc:case gc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xc:case _c:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ja:case vc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v0(s){switch(s){case On:case cu:return{byteLength:1,components:1};case Ir:case hu:case hi:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case ci:case Ol:case Nn:return{byteLength:4,components:1};case uu:case du:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zp(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function M0(s){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let x=u[f],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];s.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,fx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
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
#endif`,vx=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,yx=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Px=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a_=`float getShadowMask() {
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
}`,o_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,c_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,u_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m_=`#ifdef USE_TRANSMISSION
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
#endif`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S_=`uniform sampler2D t2D;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`#include <common>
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
}`,R_=`#if DEPTH_PACKING == 3200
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
}`,C_=`#define DISTANCE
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
}`,I_=`#define DISTANCE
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`uniform float scale;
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
}`,D_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#define LAMBERT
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
}`,B_=`#define LAMBERT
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
}`,z_=`#define MATCAP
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
}`,k_=`#define MATCAP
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
}`,H_=`#define NORMAL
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
}`,V_=`#define NORMAL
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
}`,G_=`#define PHONG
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
}`,W_=`#define PHONG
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
}`,X_=`#define STANDARD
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
}`,q_=`#define STANDARD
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
}`,Y_=`#define TOON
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
}`,K_=`#define TOON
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
}`,$_=`uniform float size;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,Q_=`uniform vec3 color;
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
}`,j_=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:S0,alphahash_pars_fragment:b0,alphamap_fragment:w0,alphamap_pars_fragment:T0,alphatest_fragment:E0,alphatest_pars_fragment:A0,aomap_fragment:R0,aomap_pars_fragment:C0,batching_pars_vertex:I0,batching_vertex:P0,begin_vertex:L0,beginnormal_vertex:N0,bsdfs:D0,iridescence_fragment:U0,bumpmap_pars_fragment:F0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:k0,color_fragment:H0,color_pars_fragment:V0,color_pars_vertex:G0,color_vertex:W0,common:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:Y0,displacementmap_vertex:K0,emissivemap_fragment:$0,emissivemap_pars_fragment:Z0,colorspace_fragment:J0,colorspace_pars_fragment:Q0,envmap_fragment:j0,envmap_common_pars_fragment:ex,envmap_pars_fragment:tx,envmap_pars_vertex:nx,envmap_physical_pars_fragment:fx,envmap_vertex:ix,fog_vertex:sx,fog_pars_vertex:rx,fog_fragment:ax,fog_pars_fragment:ox,gradientmap_pars_fragment:lx,lightmap_pars_fragment:cx,lights_lambert_fragment:hx,lights_lambert_pars_fragment:ux,lights_pars_begin:dx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:xx,lights_physical_fragment:_x,lights_physical_pars_fragment:vx,lights_fragment_begin:yx,lights_fragment_maps:Mx,lights_fragment_end:Sx,lightprobes_pars_fragment:bx,logdepthbuf_fragment:wx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:Ax,map_fragment:Rx,map_pars_fragment:Cx,map_particle_fragment:Ix,map_particle_pars_fragment:Px,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Nx,morphinstance_vertex:Dx,morphcolor_vertex:Ux,morphnormal_vertex:Fx,morphtarget_pars_vertex:Ox,morphtarget_vertex:Bx,normal_fragment_begin:zx,normal_fragment_maps:kx,normal_pars_fragment:Hx,normal_pars_vertex:Vx,normal_vertex:Gx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:Kx,opaque_fragment:$x,packing:Zx,premultiplied_alpha_fragment:Jx,project_vertex:Qx,dithering_fragment:jx,dithering_pars_fragment:e_,roughnessmap_fragment:t_,roughnessmap_pars_fragment:n_,shadowmap_pars_fragment:i_,shadowmap_pars_vertex:s_,shadowmap_vertex:r_,shadowmask_pars_fragment:a_,skinbase_vertex:o_,skinning_pars_vertex:l_,skinning_vertex:c_,skinnormal_vertex:h_,specularmap_fragment:u_,specularmap_pars_fragment:d_,tonemapping_fragment:f_,tonemapping_pars_fragment:p_,transmission_fragment:m_,transmission_pars_fragment:g_,uv_pars_fragment:x_,uv_pars_vertex:__,uv_vertex:v_,worldpos_vertex:y_,background_vert:M_,background_frag:S_,backgroundCube_vert:b_,backgroundCube_frag:w_,cube_vert:T_,cube_frag:E_,depth_vert:A_,depth_frag:R_,distance_vert:C_,distance_frag:I_,equirect_vert:P_,equirect_frag:L_,linedashed_vert:N_,linedashed_frag:D_,meshbasic_vert:U_,meshbasic_frag:F_,meshlambert_vert:O_,meshlambert_frag:B_,meshmatcap_vert:z_,meshmatcap_frag:k_,meshnormal_vert:H_,meshnormal_frag:V_,meshphong_vert:G_,meshphong_frag:W_,meshphysical_vert:X_,meshphysical_frag:q_,meshtoon_vert:Y_,meshtoon_frag:K_,points_vert:$_,points_frag:Z_,shadow_vert:J_,shadow_frag:Q_,sprite_vert:j_,sprite_frag:ev},ro=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _a(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mn(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Os});r.uniforms.tEquirect.value=t;let a=new Xe(i,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=rn),new Tr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},wc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new Xe(new mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ki||e.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tc(s,e,t){return new ro(s,{minFilter:Ei,generateMipmaps:e,type:hi,colorSpace:Rn,depthBuffer:t})}function Dr(s,e,t){return new bt({name:s,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:on,blending:Os,depthTest:!1,depthWrite:!1})}function Cp(s){return Dr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ip(s){return Dr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tv=256,Pp=256,nv=512,Nu=class{constructor(e){this._cubeMapGenerator=new wc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(no(6/r),16),tv),o=Math.min(2*a,Pp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Tc(a,!1,!1),n.texture.minFilter=rn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=iv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ki||e.mapping===ls?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(no(i),Pp),nv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function iv(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ce={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ci={basic:{uniforms:wn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:wn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:wn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:wn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:wn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new pe(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:wn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:wn([Ce.points,Ce.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:wn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:wn([Ce.common,Ce.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:wn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:wn([Ce.sprite,Ce.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:wn([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:wn([Ce.lights,Ce.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ci.physical={uniforms:wn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Sc={r:0,b:0,g:0},sv=new Ve,Jp=new tt;Jp.set(-1,0,0,0,1,0,0,0,1);function rv(s,e,t,n,i,r){let a=new pe(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Ki||_===ls||_===Xa||_===qa)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(S):b=e.get(b)}return b}function g(S){let b=S.background,_=f.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(S,_));let w=S.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==w){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Nu(s)),_.renderTarget=p.fromTexture(b,w,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function m(S){let b=!1,_=x(S);_===null?M(a,o):_&&_.isColor&&(M(_,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(S,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new Xe(new mn(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:ks(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jp),c.material.toneMapped=ut.getTransfer(_.colorSpace)!==Et,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Xe(new Pn(2,2),new bt({name:"BackgroundMaterial",uniforms:ks(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==Et,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(Sc,Au(s)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:m,addToRenderList:y,dispose:v}}function av(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(I,F,L,N,k){let G=!1,z=d(I,N,L,F);r!==z&&(r=z,c(r.object)),G=f(I,N,L,k),G&&p(I,N,L,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(I,F,L,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,F,L,N){let k=N.wireframe===!0,G=n[F.id];G===void 0&&(G={},n[F.id]=G);let z=I.isInstancedMesh===!0?I.id:0,D=G[z];D===void 0&&(D={},G[z]=D);let H=D[L.id];H===void 0&&(H={},D[L.id]=H);let K=H[k];return K===void 0&&(K=u(l()),H[k]=K),K}function u(I){let F=[],L=[],N=[];for(let k=0;k<t;k++)F[k]=0,L[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,F,L,N){let k=r.attributes,G=F.attributes,z=0,D=L.getAttributes();for(let H in D)if(D[H].location>=0){let se=k[H],he=G[H];if(he===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(he=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(he=I.instanceColor)),se===void 0||se.attribute!==he||he&&se.data!==he.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function p(I,F,L,N){let k={},G=F.attributes,z=0,D=L.getAttributes();for(let H in D)if(D[H].location>=0){let se=G[H];se===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(se=I.instanceColor));let he={};he.attribute=se,se&&se.data&&(he.data=se.data),k[H]=he,z++}r.attributes=k,r.attributesNum=z,r.index=N}function x(){let I=r.newAttributes;for(let F=0,L=I.length;F<L;F++)I[F]=0}function g(I){m(I,0)}function m(I,F){let L=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;L[I]=1,N[I]===0&&(s.enableVertexAttribArray(I),N[I]=1),k[I]!==F&&(s.vertexAttribDivisor(I,F),k[I]=F)}function y(){let I=r.newAttributes,F=r.enabledAttributes;for(let L=0,N=F.length;L<N;L++)F[L]!==I[L]&&(s.disableVertexAttribArray(L),F[L]=0)}function M(I,F,L,N,k,G,z){z===!0?s.vertexAttribIPointer(I,F,L,k,G):s.vertexAttribPointer(I,F,L,N,k,G)}function v(I,F,L,N){x();let k=N.attributes,G=L.getAttributes(),z=F.defaultAttributeValues;for(let D in G){let H=G[D];if(H.location>=0){let K=k[D];if(K===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let se=K.normalized,he=K.itemSize,ze=e.get(K);if(ze===void 0)continue;let Y=ze.buffer,le=ze.type,xe=ze.bytesPerElement,Ie=le===s.INT||le===s.UNSIGNED_INT||K.gpuType===Ol;if(K.isInterleavedBufferAttribute){let ie=K.data,Ne=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,rt=K.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Re=0;Re<H.locationSize;Re++)m(H.location+Re,ie.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<H.locationSize;Re++)g(H.location+Re);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Re=0;Re<H.locationSize;Re++)M(H.location+Re,he/H.locationSize,le,se,Ne*xe,(rt+he/H.locationSize*Re)*xe,Ie)}else{if(K.isInstancedBufferAttribute){for(let ie=0;ie<H.locationSize;ie++)m(H.location+ie,K.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ie=0;ie<H.locationSize;ie++)g(H.location+ie);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ie=0;ie<H.locationSize;ie++)M(H.location+ie,he/H.locationSize,le,se,he*xe,he/H.locationSize*ie*xe,Ie)}}else if(z!==void 0){let se=z[D];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(H.location,se);break;case 3:s.vertexAttrib3fv(H.location,se);break;case 4:s.vertexAttrib4fv(H.location,se);break;default:s.vertexAttrib1fv(H.location,se)}}}}y()}function S(){R();for(let I in n){let F=n[I];for(let L in F){let N=F[L];for(let k in N){let G=N[k];for(let z in G)h(G[z].object),delete G[z];delete N[k]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let L in F){let N=F[L];for(let k in N){let G=N[k];for(let z in G)h(G[z].object),delete G[z];delete N[k]}}delete n[I.id]}function _(I){for(let F in n){let L=n[F];for(let N in L){let k=L[N];if(k[I.id]===void 0)continue;let G=k[I.id];for(let z in G)h(G[z].object),delete G[z];delete k[I.id]}}}function w(I){for(let F in n){let L=n[F],N=I.isInstancedMesh===!0?I.id:0,k=L[N];if(k!==void 0){for(let G in k){let z=k[G];for(let D in z)h(z[D].object),delete z[D];delete k[G]}delete L[N],Object.keys(L).length===0&&delete n[F]}}}function R(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function ov(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function lv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Jn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==On&&_!==Nn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:S,samples:b}}function cv(s){let e=this,t=null,n=0,i=!1,r=!1,a=new li,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,M=y*4,v=m.clippingState||null;l.value=v,v=h(p,u,M,f);for(let S=0;S!==M;++S)v[S]=t[S];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=f;M!==x;++M,v+=4)a.copy(d[M]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Lp=256,hv=3,uv=20,Qp=256,jp=16,dv=3,fv=new U,pv=new pe,Ec=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=fv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(pv));let g=new Tr(n,i,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lp,no(e))}_fromTexture(e,t){e.mapping===Ki||e.mapping===ls?this._setSize(e.image.length===0?Lp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tc(e,!1,!1),n=Math.log2(e)-hv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mv(),this._integrationMaterial=gv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-dv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Qp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function mv(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qp}u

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
	`)}function gv(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jp}},`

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
	`)}function xv(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uv}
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
	`)}function _v(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Xa||f===qa)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ro(p.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Xa||f===qa,x=f===Ki||f===ls;if(p||x){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ec(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Ec(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Xa?u.mapping=Ki:f===qa&&(u.mapping=ls),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function vv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&$n("WebGLRenderer: "+n+" extension not supported."),i}}}function yv(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],s.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.count:g.count-1,M=g.count>=65535?fr:rs,v=new M(Math.ceil(y/3)*6,1),S=v.array;if(x!==null){let _=x.array;m=x.version;for(let w=0,R=0;w<y;w+=3){let E=_[w+0],I=_[w+1],F=_[w+2];S[R++]=E,S[R++]=I,S[R++]=I,S[R++]=F,S[R++]=F,S[R++]=E}}else{m=g.version;for(let _=0,w=0;_<y;_+=3){let R=_+0,E=_+1,I=_+2;S[w++]=R,S[w++]=E,S[w++]=E,S[w++]=I,S[w++]=I,S[w++]=R}}v.version=m;let b=r.get(p);b&&e.remove(b),r.set(p,v)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Mv(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function bv(s,e,t){let n=new WeakMap,i=new je;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*S*4*d),_=new ha(b,v,S,d);_.type=Nn,_.needsUpdate=!0;let w=M*4;for(let E=0;E<d;E++){let I=g[E],F=m[E],L=y[E],N=v*S*4*E;for(let k=0;k<I.count;k++){let G=k*w;f===!0&&(i.fromBufferAttribute(I,k),b[N+G+0]=i.x,b[N+G+1]=i.y,b[N+G+2]=i.z,b[N+G+3]=0),p===!0&&(i.fromBufferAttribute(F,k),b[N+G+4]=i.x,b[N+G+5]=i.y,b[N+G+6]=i.z,b[N+G+7]=0),x===!0&&(i.fromBufferAttribute(L,k),b[N+G+8]=i.x,b[N+G+9]=i.y,b[N+G+10]=i.z,b[N+G+11]=L.itemSize===4?i.w:1)}}u={count:d,texture:_,size:new ce(v,S)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function wv(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Tv={[tu]:"LINEAR_TONE_MAPPING",[nu]:"REINHARD_TONE_MAPPING",[iu]:"CINEON_TONE_MAPPING",[su]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[ou]:"NEUTRAL_TONE_MAPPING",[ru]:"CUSTOM_TONE_MAPPING"};function Ev(s,e,t,n,i,r){let a=new kn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new At;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let d=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xe(h,d),f=new Ds(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,M=[],v=!1,S=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let w=0;w<M.length;w++){let R=M[w];R.setSize&&R.setSize(b,_)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let _=a.width,w=a.height;M.length>0&&o===null&&(o=new kn(_,w,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new kn(_,w,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&M.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Vi(_,w),r===!0&&(c.format=Ai,c.type=zs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<M.length;E++){let I=M[E];I.setSize&&I.setSize(_,w),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,_){if(g||b.toneMapping===Ti&&M.length===0)return!1;if(y=_,_!==null){let w=_.width,R=_.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return v===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Ti,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=m,g=!0;let _=performance.now(),w=(_-S)/1e3;S=_;let R=a,E=o;for(let I=0;I<M.length;I++){let F=M[I];F.enabled!==!1&&(F.render(b,E,R,w),F.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,d.defines={},ut.getTransfer(p)===Et&&(d.defines.SRGB_TRANSFER="");let I=Tv[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(y),b.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var em=new an,tm=new Vi(1,1),nm=new va(1),im=new ha,sm=new fl,rm=new _a,Np=[],Dp=[],Up=new Float32Array(16),Fp=new Float32Array(9),Op=new Float32Array(4);function Ur(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Np[i];if(r===void 0&&(r=new Float32Array(i),Np[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function ln(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function cn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Rc(s,e){let t=Dp[e];t===void 0&&(t=new Int32Array(e),Dp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Av(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2fv(this.addr,e),cn(t,e)}}function Cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;s.uniform3fv(this.addr,e),cn(t,e)}}function Iv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4fv(this.addr,e),cn(t,e)}}function Pv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Op.set(n),s.uniformMatrix2fv(this.addr,!1,Op),cn(t,n)}}function Lv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Fp.set(n),s.uniformMatrix3fv(this.addr,!1,Fp),cn(t,n)}}function Nv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Up.set(n),s.uniformMatrix4fv(this.addr,!1,Up),cn(t,n)}}function Dv(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2iv(this.addr,e),cn(t,e)}}function Fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3iv(this.addr,e),cn(t,e)}}function Ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4iv(this.addr,e),cn(t,e)}}function Bv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2uiv(this.addr,e),cn(t,e)}}function kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3uiv(this.addr,e),cn(t,e)}}function Hv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4uiv(this.addr,e),cn(t,e)}}function Cc(s){return s.version===0&&(s.compareFunction=vu,s.needsUpdate=!0),s}function Vv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Cc(tm):r=em,t.setTexture2D(e||r,i)}function Gv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||sm,i)}function Wv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Cc(nm):r=rm,t.setTextureCube(e||r,i)}function Xv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||im,i)}function qv(s){switch(s){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Iv;case 35674:return Pv;case 35675:return Lv;case 35676:return Nv;case 5124:case 35670:return Dv;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return zv;case 36295:return kv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}function Yv(s,e){s.uniform1fv(this.addr,e)}function Kv(s,e){let t=Ur(e,this.size,2);s.uniform2fv(this.addr,t)}function $v(s,e){let t=Ur(e,this.size,3);s.uniform3fv(this.addr,t)}function Zv(s,e){let t=Ur(e,this.size,4);s.uniform4fv(this.addr,t)}function Jv(s,e){let t=Ur(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Qv(s,e){let t=Ur(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function jv(s,e){let t=Ur(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ey(s,e){s.uniform1iv(this.addr,e)}function ty(s,e){s.uniform2iv(this.addr,e)}function ny(s,e){s.uniform3iv(this.addr,e)}function iy(s,e){s.uniform4iv(this.addr,e)}function sy(s,e){s.uniform1uiv(this.addr,e)}function ry(s,e){s.uniform2uiv(this.addr,e)}function ay(s,e){s.uniform3uiv(this.addr,e)}function oy(s,e){s.uniform4uiv(this.addr,e)}function ly(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Cc(tm):a=em;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function cy(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||sm,r[a])}function hy(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Cc(nm):a=rm;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function uy(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||im,r[a])}function dy(s){switch(s){case 5126:return Yv;case 35664:return Kv;case 35665:return $v;case 35666:return Zv;case 35674:return Jv;case 35675:return Qv;case 35676:return jv;case 5124:case 35670:return ey;case 35667:case 35671:return ty;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return ay;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}var Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qv(t.type)}},Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function Bp(s,e){s.seq.push(e),s.map[e.id]=e}function fy(s,e,t){let n=s.name,i=n.length;for(Pu.lastIndex=0;;){let r=Pu.exec(n),a=Pu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Bp(t,c===void 0?new Du(o,s,e):new Uu(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Fu(o),Bp(t,d)),t=d}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);fy(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function zp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var py=37297,my=0;function gy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kp=new tt;function xy(s){ut._getMatrix(kp,ut.workingColorSpace,s);let e=`mat3( ${kp.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case la:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Hp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gy(s.getShaderSource(e),o)}else return r}function _y(s,e){let t=xy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vy={[tu]:"Linear",[nu]:"Reinhard",[iu]:"Cineon",[su]:"ACESFilmic",[au]:"AgX",[ou]:"Neutral",[ru]:"Custom"};function yy(s,e){let t=vy[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bc=new U;function My(){ut.getLuminanceCoefficients(bc);let s=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function by(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function so(s){return s!==""}function Vp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(s){return s.replace(Ty,Ey)}function Ey(s,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ou(t)}var Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(s){return s.replace(Ay,Ry)}function Ry(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Cy={[Ha]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function Iy(s){return Cy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Py={[ls]:"ENVMAP_MODE_REFRACTION"};function Ly(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Py[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ny={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function Dy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ny[s.combine]||"ENVMAP_BLENDING_NONE"}function Uy(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Iy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ly(t),d=Dy(t),u=Sy(t),f=by(r),p=i.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),g.length>0&&(g+=`
`)):(x=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),g=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?ht.tonemapping_pars_fragment:"",t.toneMapping!==Ti?yy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,_y("linearToOutputTexel",t.outputColorSpace),My(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),a=Ou(a),a=Vp(a,t),a=Gp(a,t),o=Ou(o),o=Vp(o,t),o=Gp(o,t),a=Wp(a),o=Wp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+a,M=m+g+o,v=zp(i,i.VERTEX_SHADER,y),S=zp(i,i.FRAGMENT_SHADER,M);i.attachShader(p,v),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(E){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(v)||"",L=i.getShaderInfoLog(S)||"",N=I.trim(),k=F.trim(),G=L.trim(),z=!0,D=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,S);else{let H=Hp(i,v,"vertex"),K=Hp(i,S,"fragment");Ke("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+H+`
`+K)}else N!==""?ke("WebGLProgram: Program Info Log:",N):(k===""||G==="")&&(D=!1);D&&(E.diagnostics={runnable:z,programLog:N,vertexShader:{log:k,prefix:x},fragmentShader:{log:G,prefix:g}})}i.deleteShader(v),i.deleteShader(S),_=new Nr(i,p),w=wy(i,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,py)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=my++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var Fy=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zu(e),t.set(e,n)),n}},zu=class{constructor(e){this.id=Fy++,this.code=e,this.usedTimes=0}};function Oy(s){return s===cs||s===Qa||s===ja}function By(s,e,t,n,i,r){let a=new ua,o=new Bu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,R,E,I,F){let L=E.fog,N=I.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||k,G),D=u[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,se=K!==void 0?K.length:0,he=0;N.morphAttributes.position!==void 0&&(he=1),N.morphAttributes.normal!==void 0&&(he=2),N.morphAttributes.color!==void 0&&(he=3);let ze,Y,le,xe;if(D){let Ee=Ci[D];ze=Ee.vertexShader,Y=Ee.fragmentShader}else{ze=_.vertexShader,Y=_.fragmentShader;let Ee=o.getVertexShaderStage(_),ct=o.getFragmentShaderStage(_);o.update(_,Ee,ct),le=Ee.id,xe=ct.id}let Ie=s.getRenderTarget(),ie=s.state.buffers.depth.getReversed(),Ne=I.isInstancedMesh===!0,rt=I.isBatchedMesh===!0,Re=!!_.map,nt=!!_.matcap,lt=!!z,te=lt&&z.isPMREMTexture===!0,de=!!_.aoMap,ue=!!_.lightMap,Le=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,it=!!_.displacementMap,He=!!_.emissiveMap,ft=!!_.metalnessMap,xt=!!_.roughnessMap,St=_.anisotropy>0,B=_.clearcoat>0,jt=_.diffuseRoughness>0,pt=_.dispersion>0,Dt=_.retroreflectivity>0,me=_.iridescence>0,$t=_.sheen>0,Ye=_.transmission>0,Qe=St&&!!_.anisotropyMap,C=B&&!!_.clearcoatMap,T=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,re=jt&&!!_.diffuseRoughnessMap,ne=me&&!!_.iridescenceMap,ge=me&&!!_.iridescenceThicknessMap,Me=$t&&!!_.sheenColorMap,j=$t&&!!_.sheenRoughnessMap,ee=!!_.specularMap,ve=!!_.specularColorMap,De=!!_.specularIntensityMap,P=Ye&&!!_.transmissionMap,J=Ye&&!!_.thicknessMap,ae=!!_.gradientMap,fe=!!_.alphaMap,we=_.alphaTest>0,Te=!!_.alphaHash,$e=!!_.extensions,oe=Ti;_.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(oe=s.toneMapping);let at=te?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Be={shaderID:D,shaderType:_.type,shaderName:_.name,vertexShader:ze,fragmentShader:Y,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:rt,batchingColor:rt&&I._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&I.instanceColor!==null,instancingMorph:Ne&&I.morphTexture!==null,outputColorSpace:Ie===null?s.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Re,matcap:nt,envMap:lt,envMapMode:lt&&z.mapping,envMapPMREM:te,envMapMaxLod:te?at.length-1:null,envMapSize:te?at[0].width:null,aoMap:de,lightMap:ue,bumpMap:Le,normalMap:_e,displacementMap:it,emissiveMap:He,normalMapObjectSpace:_e&&_.normalMapType===hp,normalMapTangentSpace:_e&&_.normalMapType===to,packedNormalMap:_e&&_.normalMapType===to&&Oy(_.normalMap.format),metalnessMap:ft,roughnessMap:xt,anisotropy:St,anisotropyMap:Qe,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:jt,diffuseRoughnessMap:re,dispersion:pt,retroreflection:Dt,iridescence:me,iridescenceMap:ne,iridescenceThicknessMap:ge,sheen:$t,sheenColorMap:Me,sheenRoughnessMap:j,specularMap:ee,specularColorMap:ve,specularIntensityMap:De,transmission:Ye,transmissionMap:P,thicknessMap:J,gradientMap:ae,opaque:_.transparent===!1&&_.blending===Ar&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:we,alphaHash:Te,combine:_.combine,mapUv:Re&&f(_.map.channel),aoMapUv:de&&f(_.aoMap.channel),lightMapUv:ue&&f(_.lightMap.channel),bumpMapUv:Le&&f(_.bumpMap.channel),normalMapUv:_e&&f(_.normalMap.channel),displacementMapUv:it&&f(_.displacementMap.channel),emissiveMapUv:He&&f(_.emissiveMap.channel),metalnessMapUv:ft&&f(_.metalnessMap.channel),roughnessMapUv:xt&&f(_.roughnessMap.channel),anisotropyMapUv:Qe&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:ee&&f(_.specularMap.channel),specularColorMapUv:ve&&f(_.specularColorMap.channel),specularIntensityMapUv:De&&f(_.specularIntensityMap.channel),transmissionMapUv:P&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:fe&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_e||St),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Re||fe),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:he,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:oe,decodeVideoTexture:Re&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===Et,decodeVideoTextureEmissive:He&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===Et,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pt,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)w.push(R),w.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let w=u[_.type],R;if(w){let E=Ci[w];R=Ep.clone(E.uniforms)}else R=_.uniforms;return R}function M(_,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Uy(s,w,_,i),c.push(R),h.set(w,R)),R}function v(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:b}}function zy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ky(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function qp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,g,m){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=g,y.group=m),e++,y}function l(u,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let M=o(u,f,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(u,f,p,x,g,m){let y=o(u,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||ky),n.length>1&&n.sort(f||qp),i.length>1&&i.sort(f||qp)}function d(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function Hy(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Yp,s.set(n,[a])):i>=r.length?(a=new Yp,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Vy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new pe};break;case"SpotLight":t={position:new U,direction:new U,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function Gy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Wy=0;function Xy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function qy(s){let e=new Vy,t=Gy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,r=new Ve,a=new Ve;function o(c){let h=0,d=0,u=0,f=0,p=0,x=0,g=0,m=0,y=0,M=0,v=0,S=0,b=0,_=0,w=0,R=0;c.sort(Xy);for(let I=0,F=c.length;I<F;I++){let L=c[I],N=L.color,k=L.intensity,G=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===cs?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=N.r*k,d+=N.g*k,u+=N.b*k;else if(L.isSunLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,K=t.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=z;let se=H.getViewportCount();for(let he=0;he<se;he++)n.sunShadowMatrix[x+he]=H.getMatrix(he),n.sunShadowCascade[x+he]=H._cascadeData[he];x+=se,p++}n.sun[f]=D,f++}else if(L.isDirectionalLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,K=t.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=L.shadow.matrix,S++}n.directional[g]=D,g++}else if(L.isSpotLight){let D=e.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(N).multiplyScalar(k),D.distance=G,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,n.spot[y]=D;let H=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,H.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[y]=H.matrix,L.castShadow){let K=t.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=z,_++}y++}else if(L.isRectAreaLight){let D=e.get(L);D.color.copy(N).multiplyScalar(k),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=D,M++}else if(L.isPointLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){let H=L.shadow,K=t.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=L.shadow.matrix,b++}n.point[m]=D,m++}else if(L.isHemisphereLight){let D=e.get(L);D.skyColor.copy(L.color).multiplyScalar(k),D.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[v]=D,v++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==y||E.rectAreaLength!==M||E.hemiLength!==v||E.numSunShadows!==p||E.numDirectionalShadows!==S||E.numPointShadows!==b||E.numSpotShadows!==_||E.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=y,E.rectAreaLength=M,E.hemiLength=v,E.numSunShadows=p,E.numDirectionalShadows=S,E.numPointShadows=b,E.numSpotShadows=_,E.numSpotMaps=w,n.version=Wy++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),u++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Kp(s){let e=new qy(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Yy(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Kp(s),e.set(i,[o])):r>=a.length?(o=new Kp(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Zy=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Jy=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],$p=new Ve,io=new U,Lu=new U;function Qy(s,e,t){let n=new as,i=new ce,r=new ce,a=new je,o=new Tl,l=new El,c={},h=t.maxTextureSize,d={[wi]:on,[on]:wi,[Pt]:Pt},u=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Ky,fragmentShader:$y}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new At;p.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let m=this.type;this.render=function(b,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Vf&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let R=s.getRenderTarget(),E=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Os),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=m!==this.type;L&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=b.length;N<k;N++){let G=b[N],z=G.shadow;if(z===void 0){ke("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let D=z.getFrameExtents();i.multiply(D),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/D.x),i.x=r.x*D.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/D.y),i.y=r.y*D.y,z.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Er){if(G.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new kn(i.x,i.y,{format:cs,type:hi,minFilter:rn,magFilter:rn,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new Vi(i.x,i.y,Nn),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=vi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=zt,z.map.depthTexture.magFilter=zt}else G.isPointLight?(z.map=new ro(i.x),z.map.depthTexture=new va(i.x,ci)):(z.map=new kn(i.x,i.y),z.map.depthTexture=new Vi(i.x,i.y,ci)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=vi,this.type===Ha?(z.map.depthTexture.compareFunction=H?_u:xu,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=zt,z.map.depthTexture.magFilter=zt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,w);let se=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let he=0;he<K;he++){let ze=z.getCamera(he);if(G.isPointLight){let Y=z.camera,le=z.matrix,xe=G.distance||Y.far;xe!==Y.far&&(Y.far=xe,Y.updateProjectionMatrix()),io.setFromMatrixPosition(G.matrixWorld),Y.position.copy(io),Lu.copy(Y.position),Lu.add(Zy[he]),Y.up.copy(Jy[he]),Y.lookAt(Lu),Y.updateMatrixWorld(),le.makeTranslation(-io.x,-io.y,-io.z),$p.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix($p,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,he),s.clear();else{he===0&&(s.setRenderTarget(z.map),s.clear());let Y=z.getViewport(he);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}n=z.getFrustum(he),v(_,w,ze,G,se,this.type)}z.isPointLightShadow!==!0&&this.type===Er&&y(z,w),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,E,I)};function y(b,_){let w=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new kn(i.x,i.y,{format:cs,type:hi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,w,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,w,f,x,null)}function M(b,_,w,R){let E=null,I=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=E.uuid,L=_.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let k=N[L];k===void 0&&(k=E.clone(),N[L]=k,_.addEventListener("dispose",S)),E=k}if(E.visible=_.visible,E.wireframe=_.wireframe,R===Er?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=s.properties.get(E);F.light=w}return E}function v(b,_,w,R,E,I){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Er)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let N=e.update(b),k=b.material;if(Array.isArray(k)){let G=N.groups;for(let z=0,D=G.length;z<D;z++){let H=G[z],K=k[H.materialIndex];if(K&&K.visible){let se=M(b,K,R,I);b.onBeforeShadow(s,b,_,w,N,se,H),s.renderBufferDirect(w,null,N,se,b,H),b.onAfterShadow(s,b,_,w,N,se,H)}}}else if(k.visible){let G=M(b,k,R,I);b.onBeforeShadow(s,b,_,w,N,G,null),s.renderBufferDirect(w,null,N,G,b,null),b.onAfterShadow(s,b,_,w,N,G,null)}}let L=b.children;for(let N=0,k=L.length;N<k;N++)v(L[N],_,w,R,E,I)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let R=c[w],E=b.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function jy(s,e){function t(){let P=!1,J=new je,ae=null,fe=new je(0,0,0,0);return{setMask:function(we){ae!==we&&!P&&(s.colorMask(we,we,we,we),ae=we)},setLocked:function(we){P=we},setClear:function(we,Te,$e,oe,at){at===!0&&(we*=oe,Te*=oe,$e*=oe),J.set(we,Te,$e,oe),fe.equals(J)===!1&&(s.clearColor(we,Te,$e,oe),fe.copy(J))},reset:function(){P=!1,ae=null,fe.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,ae=null,fe=null,we=null;return{setReversed:function(Te){if(J!==Te){let $e=e.get("EXT_clip_control");Te?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),J=Te;let oe=we;we=null,this.setClear(oe)}},getReversed:function(){return J},setTest:function(Te){Te?ie(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(Te){ae!==Te&&!P&&(s.depthMask(Te),ae=Te)},setFunc:function(Te){if(J&&(Te=yp[Te]),fe!==Te){switch(Te){case sl:s.depthFunc(s.NEVER);break;case rl:s.depthFunc(s.ALWAYS);break;case al:s.depthFunc(s.LESS);break;case ar:s.depthFunc(s.LEQUAL);break;case ol:s.depthFunc(s.EQUAL);break;case ll:s.depthFunc(s.GEQUAL);break;case cl:s.depthFunc(s.GREATER);break;case hl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=Te}},setLocked:function(Te){P=Te},setClear:function(Te){we!==Te&&(we=Te,J&&(Te=1-Te),s.clearDepth(Te))},reset:function(){P=!1,ae=null,fe=null,we=null,J=!1}}}function i(){let P=!1,J=null,ae=null,fe=null,we=null,Te=null,$e=null,oe=null,at=null;return{setTest:function(Be){P||(Be?ie(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(Be){J!==Be&&!P&&(s.stencilMask(Be),J=Be)},setFunc:function(Be,Ee,ct){(ae!==Be||fe!==Ee||we!==ct)&&(s.stencilFunc(Be,Ee,ct),ae=Be,fe=Ee,we=ct)},setOp:function(Be,Ee,ct){(Te!==Be||$e!==Ee||oe!==ct)&&(s.stencilOp(Be,Ee,ct),Te=Be,$e=Ee,oe=ct)},setLocked:function(Be){P=Be},setClear:function(Be){at!==Be&&(s.clearStencil(Be),at=Be)},reset:function(){P=!1,J=null,ae=null,fe=null,we=null,Te=null,$e=null,oe=null,at=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,v=null,S=null,b=null,_=null,w=new pe(0,0,0),R=0,E=!1,I=null,F=null,L=null,N=null,k=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,D=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=D>=1):H.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=D>=2);let K=null,se={},he=s.getParameter(s.SCISSOR_BOX),ze=s.getParameter(s.VIEWPORT),Y=new je().fromArray(he),le=new je().fromArray(ze);function xe(P,J,ae,fe){let we=new Uint8Array(4),Te=s.createTexture();s.bindTexture(P,Te),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $e=0;$e<ae;$e++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,we):s.texImage2D(J+$e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,we);return Te}let Ie={};Ie[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ie[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ie[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(s.DEPTH_TEST),a.setFunc(ar),_e(!1),it(Jh),ie(s.CULL_FACE),ue(Os);function ie(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ne(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function rt(P,J){return P===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===J&&u[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),u[s.DRAW_FRAMEBUFFER]=J,u[s.READ_FRAMEBUFFER]=J,!0):u[P]===J?!1:(s.bindFramebuffer(P,J),u[P]=J,!0)}function Re(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),u[P]||null}function nt(P,J){let ae=p,fe=!1;if(P){ae=f.get(J),ae===void 0&&(ae=[],f.set(J,ae));let we=P.textures;if(ae.length!==we.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,$e=we.length;Te<$e;Te++)ae[Te]=s.COLOR_ATTACHMENT0+Te;ae.length=we.length,fe=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,fe=!0);fe&&s.drawBuffers(ae)}function lt(P){return x!==P?(s.useProgram(P),x=P,!0):!1}let te={[Bs]:s.FUNC_ADD,[Gf]:s.FUNC_SUBTRACT,[Wf]:s.FUNC_REVERSE_SUBTRACT};te[Xf]=s.MIN,te[qf]=s.MAX;let de={[Yf]:s.ZERO,[Wa]:s.ONE,[Kf]:s.SRC_COLOR,[eu]:s.SRC_ALPHA,[ep]:s.SRC_ALPHA_SATURATE,[Qf]:s.DST_COLOR,[Zf]:s.DST_ALPHA,[$f]:s.ONE_MINUS_SRC_COLOR,[Rr]:s.ONE_MINUS_SRC_ALPHA,[jf]:s.ONE_MINUS_DST_COLOR,[Jf]:s.ONE_MINUS_DST_ALPHA,[tp]:s.CONSTANT_COLOR,[np]:s.ONE_MINUS_CONSTANT_COLOR,[ip]:s.CONSTANT_ALPHA,[sp]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(P,J,ae,fe,we,Te,$e,oe,at,Be){if(P===Os){g===!0&&(Ne(s.BLEND),g=!1);return}if(g===!1&&(ie(s.BLEND),g=!0),P!==Ga){if(P!==m||Be!==E){if((y!==Bs||S!==Bs)&&(s.blendEquation(s.FUNC_ADD),y=Bs,S=Bs),Be)switch(P){case Ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Va:s.blendFunc(s.ONE,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ke("WebGLState: Invalid blending: ",P);break}else switch(P){case Ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Va:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Qh:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",P);break}M=null,v=null,b=null,_=null,w.set(0,0,0),R=0,m=P,E=Be}return}we=we||J,Te=Te||ae,$e=$e||fe,(J!==y||we!==S)&&(s.blendEquationSeparate(te[J],te[we]),y=J,S=we),(ae!==M||fe!==v||Te!==b||$e!==_)&&(s.blendFuncSeparate(de[ae],de[fe],de[Te],de[$e]),M=ae,v=fe,b=Te,_=$e),(oe.equals(w)===!1||at!==R)&&(s.blendColor(oe.r,oe.g,oe.b,at),w.copy(oe),R=at),m=P,E=!1}function Le(P,J){P.side===Pt?Ne(s.CULL_FACE):ie(s.CULL_FACE);let ae=P.side===on;J&&(ae=!ae),_e(ae),P.blending===Ar&&P.transparent===!1?ue(Os):ue(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let fe=P.stencilWrite;o.setTest(fe),fe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ft(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function _e(P){I!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),I=P)}function it(P){P!==kf?(ie(s.CULL_FACE),P!==F&&(P===Jh?s.cullFace(s.BACK):P===Hf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),F=P}function He(P){P!==L&&(z&&s.lineWidth(P),L=P)}function ft(P,J,ae){P?(ie(s.POLYGON_OFFSET_FILL),(N!==J||k!==ae)&&(N=J,k=ae,a.getReversed()&&(J=-J,ae=-ae),s.polygonOffset(J,ae))):Ne(s.POLYGON_OFFSET_FILL)}function xt(P){P?ie(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function St(P){P===void 0&&(P=s.TEXTURE0+G-1),K!==P&&(s.activeTexture(P),K=P)}function B(P,J,ae){ae===void 0&&(K===null?ae=s.TEXTURE0+G-1:ae=K);let fe=se[ae];fe===void 0&&(fe={type:void 0,texture:void 0},se[ae]=fe),(fe.type!==P||fe.texture!==J)&&(K!==ae&&(s.activeTexture(ae),K=ae),s.bindTexture(P,J||Ie[P]),fe.type=P,fe.texture=J)}function jt(){let P=se[K];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function pt(){try{s.compressedTexImage2D(...arguments)}catch(P){Ke("WebGLState:",P)}}function Dt(){try{s.compressedTexImage3D(...arguments)}catch(P){Ke("WebGLState:",P)}}function me(){try{s.texSubImage2D(...arguments)}catch(P){Ke("WebGLState:",P)}}function $t(){try{s.texSubImage3D(...arguments)}catch(P){Ke("WebGLState:",P)}}function Ye(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Ke("WebGLState:",P)}}function Qe(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Ke("WebGLState:",P)}}function C(){try{s.texStorage2D(...arguments)}catch(P){Ke("WebGLState:",P)}}function T(){try{s.texStorage3D(...arguments)}catch(P){Ke("WebGLState:",P)}}function W(){try{s.texImage2D(...arguments)}catch(P){Ke("WebGLState:",P)}}function re(){try{s.texImage3D(...arguments)}catch(P){Ke("WebGLState:",P)}}function ne(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function ge(P,J){d[P]!==J&&(s.pixelStorei(P,J),d[P]=J)}function Me(P){Y.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function j(P){le.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),le.copy(P))}function ee(P,J){let ae=c.get(J);ae===void 0&&(ae=new WeakMap,c.set(J,ae));let fe=ae.get(P);fe===void 0&&(fe=s.getUniformBlockIndex(J,P.name),s.uniformBlockBinding(J,fe,fe),ae.set(P,fe))}function ve(P,J,ae){let we=c.get(J).get(P);l[we]!==ae&&(s.bindBufferBase(s.UNIFORM_BUFFER,we,ae),l[we]=ae)}function De(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,se={},u={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,v=null,S=null,b=null,_=null,w=new pe(0,0,0),R=0,E=!1,I=null,F=null,L=null,N=null,k=null,Y.set(0,0,s.canvas.width,s.canvas.height),le.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Ne,bindFramebuffer:rt,getBoundFramebuffer:Re,drawBuffers:nt,useProgram:lt,setBlending:ue,setMaterial:Le,setFlipSided:_e,setCullFace:it,setLineWidth:He,setPolygonOffset:ft,setScissorTest:xt,activeTexture:St,bindTexture:B,unbindTexture:jt,compressedTexImage2D:pt,compressedTexImage3D:Dt,texImage2D:W,texImage3D:re,pixelStorei:ge,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:ve,texStorage2D:C,texStorage3D:T,texSubImage2D:me,texSubImage3D:$t,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Qe,scissor:Me,viewport:j,reset:De}}function eM(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return g?new OffscreenCanvas(C,T):cr("canvas")}function y(C,T,W){let re=1,ne=Qe(C);if((ne.width>W||ne.height>W)&&(re=W/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(re*ne.width),Me=Math.floor(re*ne.height);u===void 0&&(u=m(ge,Me));let j=T?m(ge,Me):u;return j.width=ge,j.height=Me,j.getContext("2d").drawImage(C,0,0,ge,Me),ke("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ge+"x"+Me+")."),j}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function M(C){return C.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){s.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(C,T,W,re,ne,ge=!1){if(C!==null){if(s[C]!==void 0)return s[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;re&&(Me=e.get("EXT_texture_norm16"),Me||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===s.RED&&(W===s.FLOAT&&(j=s.R32F),W===s.HALF_FLOAT&&(j=s.R16F),W===s.UNSIGNED_BYTE&&(j=s.R8),W===s.UNSIGNED_SHORT&&Me&&(j=Me.R16_EXT),W===s.SHORT&&Me&&(j=Me.R16_SNORM_EXT)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.R8UI),W===s.UNSIGNED_SHORT&&(j=s.R16UI),W===s.UNSIGNED_INT&&(j=s.R32UI),W===s.BYTE&&(j=s.R8I),W===s.SHORT&&(j=s.R16I),W===s.INT&&(j=s.R32I)),T===s.RG&&(W===s.FLOAT&&(j=s.RG32F),W===s.HALF_FLOAT&&(j=s.RG16F),W===s.UNSIGNED_BYTE&&(j=s.RG8),W===s.UNSIGNED_SHORT&&Me&&(j=Me.RG16_EXT),W===s.SHORT&&Me&&(j=Me.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RG8UI),W===s.UNSIGNED_SHORT&&(j=s.RG16UI),W===s.UNSIGNED_INT&&(j=s.RG32UI),W===s.BYTE&&(j=s.RG8I),W===s.SHORT&&(j=s.RG16I),W===s.INT&&(j=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGB8UI),W===s.UNSIGNED_SHORT&&(j=s.RGB16UI),W===s.UNSIGNED_INT&&(j=s.RGB32UI),W===s.BYTE&&(j=s.RGB8I),W===s.SHORT&&(j=s.RGB16I),W===s.INT&&(j=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),W===s.UNSIGNED_INT&&(j=s.RGBA32UI),W===s.BYTE&&(j=s.RGBA8I),W===s.SHORT&&(j=s.RGBA16I),W===s.INT&&(j=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_SHORT&&Me&&(j=Me.RGB16_EXT),W===s.SHORT&&Me&&(j=Me.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),T===s.RGBA){let ee=ge?la:ut.getTransfer(ne);W===s.FLOAT&&(j=s.RGBA32F),W===s.HALF_FLOAT&&(j=s.RGBA16F),W===s.UNSIGNED_BYTE&&(j=ee===Et?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&Me&&(j=Me.RGBA16_EXT),W===s.SHORT&&Me&&(j=Me.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(C,T){let W;return C?T===null||T===ci||T===zs?W=s.DEPTH24_STENCIL8:T===Nn?W=s.DEPTH32F_STENCIL8:T===Ir&&(W=s.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ci||T===zs?W=s.DEPTH_COMPONENT24:T===Nn?W=s.DEPTH_COMPONENT32F:T===Ir&&(W=s.DEPTH_COMPONENT16),W}function w(C,T){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==zt&&C.minFilter!==rn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),x.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function I(C){L(C.target)}function F(C){N(C.target)}function L(C){C.removeEventListener("dispose",I),E(C),G(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function N(C){C.removeEventListener("dispose",F),E(C),D(C)}function k(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):L(T))}p.clear(),d.clear()}function G(C){let T=n.get(C);if(T.__webglInit===void 0)return;let W=C.source,re=f.get(W);if(re){let ne=re[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(C),Object.keys(re).length===0&&f.delete(W)}n.remove(C)}function z(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let W=C.source,re=f.get(W);delete re[T.__cacheKey],a.memory.textures--}function D(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&L(W),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let ge=0;ge<T.__webglFramebuffer[ne].length;ge++)s.deleteFramebuffer(T.__webglFramebuffer[ne][ge]);else s.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)s.deleteFramebuffer(T.__webglFramebuffer[ne]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let re=C.textures;for(let ne=0,ge=re.length;ne<ge;ne++){let Me=n.get(re[ne]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(re[ne])}n.remove(C)}let H=0;function K(){H=0}function se(){return H}function he(C){H=C}function ze(){let C=H;return C>=i.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,C}function Y(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function le(C,T){let W=n.get(C);if(C.isVideoTexture&&$t(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let re=C.image;if(re===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(W,C,T);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function xe(C,T){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ue(W,C,T);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function Ie(C,T){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ue(W,C,T);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function ie(C,T){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Le(W,C,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}let Ne={[_i]:s.REPEAT,[Yn]:s.CLAMP_TO_EDGE,[or]:s.MIRRORED_REPEAT},rt={[zt]:s.NEAREST,[Cr]:s.NEAREST_MIPMAP_NEAREST,[Ya]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[Fl]:s.LINEAR_MIPMAP_NEAREST,[Ei]:s.LINEAR_MIPMAP_LINEAR},Re={[dp]:s.NEVER,[vu]:s.ALWAYS,[fp]:s.LESS,[xu]:s.LEQUAL,[pp]:s.EQUAL,[_u]:s.GEQUAL,[mp]:s.GREATER,[gp]:s.NOTEQUAL};function nt(C,T){let W=T.magFilter,re=T.minFilter;if(T.type===Nn&&T.format!==vi&&T.format!==Ai&&e.has("OES_texture_float_linear")===!1&&((W!==zt||re!==zt&&re!==Cr)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=zt,re=re!==zt&&re!==rn&&T.mipmaps.length>0?Cr:zt),s.texParameteri(C,s.TEXTURE_WRAP_S,Ne[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Ne[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Ne[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,rt[W]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,rt[re]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zt||T.minFilter!==Ya&&T.minFilter!==Ei||T.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function lt(C,T){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));let re=T.source,ne=f.get(re);ne===void 0&&(ne={},f.set(re,ne));let ge=Y(T);if(ge!==C.__cacheKey){ne[ge]===void 0&&(ne[ge]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[ge].usedTimes++;let Me=ne[C.__cacheKey];Me!==void 0&&(ne[C.__cacheKey].usedTimes--,Me.usedTimes===0&&z(T)),C.__cacheKey=ge,C.__webglTexture=ne[ge].texture}return W}function te(C,T,W){return Math.floor(Math.floor(C/W)/T)}function de(C,T,W,re){let ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,re,T.data);else{ge.sort((De,P)=>De.start-P.start);let Me=0;for(let De=1;De<ge.length;De++){let P=ge[Me],J=ge[De],ae=P.start+P.count,fe=te(J.start,T.width,4),we=te(P.start,T.width,4);J.start<=ae+1&&fe===we&&te(J.start+J.count-1,T.width,4)===fe?P.count=Math.max(P.count,J.start+J.count-P.start):(++Me,ge[Me]=J)}ge.length=Me+1;let j=t.getParameter(s.UNPACK_ROW_LENGTH),ee=t.getParameter(s.UNPACK_SKIP_PIXELS),ve=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let De=0,P=ge.length;De<P;De++){let J=ge[De],ae=Math.floor(J.start/4),fe=Math.ceil(J.count/4),we=ae%T.width,Te=Math.floor(ae/T.width),$e=fe,oe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,we),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(s.TEXTURE_2D,0,we,Te,$e,oe,W,re,T.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,j),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,ve)}}function ue(C,T,W){let re=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=s.TEXTURE_3D);let ne=lt(C,T),ge=T.source;t.bindTexture(re,C.__webglTexture,s.TEXTURE0+W);let Me=n.get(ge);if(ge.version!==Me.__version||ne===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let oe=ut.getPrimaries(ut.workingColorSpace),at=T.colorSpace===$i?null:ut.getPrimaries(T.colorSpace),Be=T.colorSpace===$i||oe===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=y(T.image,!1,i.maxTextureSize);ee=Ye(T,ee);let ve=r.convert(T.format,T.colorSpace),De=r.convert(T.type),P=b(T.internalFormat,ve,De,T.normalized,T.colorSpace,T.isVideoTexture);nt(re,T);let J,ae=T.mipmaps,fe=T.isVideoTexture!==!0,we=Me.__version===void 0||ne===!0,Te=ge.dataReady,$e=w(T,ee);if(T.isDepthTexture)P=_(T.format===Ai,T.type),we&&(fe?t.texStorage2D(s.TEXTURE_2D,1,P,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,P,ee.width,ee.height,0,ve,De,null));else if(T.isDataTexture)if(ae.length>0){fe&&we&&t.texStorage2D(s.TEXTURE_2D,$e,P,ae[0].width,ae[0].height);for(let oe=0,at=ae.length;oe<at;oe++)J=ae[oe],fe?Te&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,J.width,J.height,ve,De,J.data):t.texImage2D(s.TEXTURE_2D,oe,P,J.width,J.height,0,ve,De,J.data);T.generateMipmaps=!1}else fe?(we&&t.texStorage2D(s.TEXTURE_2D,$e,P,ee.width,ee.height),Te&&de(T,ee,ve,De)):t.texImage2D(s.TEXTURE_2D,0,P,ee.width,ee.height,0,ve,De,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,P,ae[0].width,ae[0].height,ee.depth);for(let oe=0,at=ae.length;oe<at;oe++)if(J=ae[oe],T.format!==Jn)if(ve!==null)if(fe){if(Te)if(T.layerUpdates.size>0){let Be=Iu(J.width,J.height,T.format,T.type);for(let Ee of T.layerUpdates){let ct=J.data.subarray(Ee*Be/J.data.BYTES_PER_ELEMENT,(Ee+1)*Be/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,Ee,J.width,J.height,1,ve,ct)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ve,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,P,J.width,J.height,ee.depth,0,J.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Te&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ve,De,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,oe,P,J.width,J.height,ee.depth,0,ve,De,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{fe&&we&&t.texStorage2D(s.TEXTURE_2D,$e,P,ae[0].width,ae[0].height);for(let oe=0,at=ae.length;oe<at;oe++)J=ae[oe],T.format!==Jn?ve!==null?fe?Te&&t.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,J.width,J.height,ve,J.data):t.compressedTexImage2D(s.TEXTURE_2D,oe,P,J.width,J.height,0,J.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Te&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,J.width,J.height,ve,De,J.data):t.texImage2D(s.TEXTURE_2D,oe,P,J.width,J.height,0,ve,De,J.data)}else if(T.isDataArrayTexture)if(fe){if(we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,P,ee.width,ee.height,ee.depth),Te)if(T.layerUpdates.size>0){let oe=Iu(ee.width,ee.height,T.format,T.type);for(let at of T.layerUpdates){let Be=ee.data.subarray(at*oe/ee.data.BYTES_PER_ELEMENT,(at+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,ee.width,ee.height,1,ve,De,Be)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ve,De,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,P,ee.width,ee.height,ee.depth,0,ve,De,ee.data);else if(T.isData3DTexture)fe?(we&&t.texStorage3D(s.TEXTURE_3D,$e,P,ee.width,ee.height,ee.depth),Te&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ve,De,ee.data)):t.texImage3D(s.TEXTURE_3D,0,P,ee.width,ee.height,ee.depth,0,ve,De,ee.data);else if(T.isFramebufferTexture){if(we)if(fe)t.texStorage2D(s.TEXTURE_2D,$e,P,ee.width,ee.height);else{let oe=ee.width,at=ee.height;for(let Be=0;Be<$e;Be++)t.texImage2D(s.TEXTURE_2D,Be,P,oe,at,0,ve,De,null),oe>>=1,at>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let oe=s.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==oe){oe.appendChild(ee),d.add(T),oe.onpaint=ct=>{let en=ct.changedElements;for(let ni of d)en.includes(ni.image)&&(ni.needsUpdate=!0)},oe.requestPaint();return}let at;try{at=oe.getElementImageDefaultSize(ee)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;oe.requestPaint();return}let Be=Math.ceil(at.width),Ee=Math.ceil(at.height);if(Be===0||Ee===0)return;(we||C.__width!==Be||C.__height!==Ee)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Be,Ee,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Be,C.__height=Ee),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ee,{width:Be,height:Ee}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ae.length>0){if(fe&&we){let oe=Qe(ae[0]);t.texStorage2D(s.TEXTURE_2D,$e,P,oe.width,oe.height)}for(let oe=0,at=ae.length;oe<at;oe++)J=ae[oe],fe?Te&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,ve,De,J):t.texImage2D(s.TEXTURE_2D,oe,P,ve,De,J);T.generateMipmaps=!1}else if(fe){if(we){let oe=Qe(ee);t.texStorage2D(s.TEXTURE_2D,$e,P,oe.width,oe.height)}Te&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,De,ee)}else t.texImage2D(s.TEXTURE_2D,0,P,ve,De,ee);M(T)&&T.mipmapsAutoUpdate===!0&&v(re),Me.__version=ge.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Le(C,T,W){if(T.image.length!==6)return;let re=lt(C,T),ne=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+W);let ge=n.get(ne);if(ne.version!==ge.__version||re===!0){t.activeTexture(s.TEXTURE0+W);let Me=ut.getPrimaries(ut.workingColorSpace),j=T.colorSpace===$i?null:ut.getPrimaries(T.colorSpace),ee=T.colorSpace===$i||Me===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ve=T.isCompressedTexture||T.image[0].isCompressedTexture,De=T.image[0]&&T.image[0].isDataTexture,P=[];for(let Ee=0;Ee<6;Ee++)!ve&&!De?P[Ee]=y(T.image[Ee],!0,i.maxCubemapSize):P[Ee]=De?T.image[Ee].image:T.image[Ee],P[Ee]=Ye(T,P[Ee]);let J=P[0],ae=r.convert(T.format,T.colorSpace),fe=r.convert(T.type),we=b(T.internalFormat,ae,fe,T.normalized,T.colorSpace),Te=T.isVideoTexture!==!0,$e=ge.__version===void 0||re===!0,oe=ne.dataReady,at=w(T,J);nt(s.TEXTURE_CUBE_MAP,T);let Be;if(T.isDepthTexture){if(we=_(T.format===Ai,T.type),$e)if(Te)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,we,J.width,J.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,J.width,J.height,0,ae,fe,null)}else if(ve){Te&&$e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,at,we,J.width,J.height);for(let Ee=0;Ee<6;Ee++){Be=P[Ee].mipmaps;for(let ct=0;ct<Be.length;ct++){let en=Be[ct];T.format!==Jn?ae!==null?Te?oe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,0,0,en.width,en.height,ae,en.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,we,en.width,en.height,0,en.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,0,0,en.width,en.height,ae,fe,en.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,we,en.width,en.height,0,ae,fe,en.data)}}}else{if(Be=T.mipmaps,Te&&$e){Be.length>0&&at++;let Ee=Qe(P[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,at,we,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(De){Te?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,P[Ee].width,P[Ee].height,ae,fe,P[Ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,P[Ee].width,P[Ee].height,0,ae,fe,P[Ee].data);for(let ct=0;ct<Be.length;ct++){let ni=Be[ct].image[Ee].image;Te?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,0,0,ni.width,ni.height,ae,fe,ni.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,we,ni.width,ni.height,0,ae,fe,ni.data)}}else{Te?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ae,fe,P[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,ae,fe,P[Ee]);for(let ct=0;ct<Be.length;ct++){let en=Be[ct];Te?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,0,0,ae,fe,en.image[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,we,ae,fe,en.image[Ee])}}}M(T)&&T.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ge.__version=ne.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function _e(C,T,W,re,ne,ge){let Me=r.convert(W.format,W.colorSpace),j=r.convert(W.type),ee=b(W.internalFormat,Me,j,W.normalized,W.colorSpace),ve=n.get(T),De=n.get(W);if(De.__renderTarget=T,!ve.__hasExternalTextures){let P=Math.max(1,T.width>>ge),J=Math.max(1,T.height>>ge);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,ge,ee,P,J,T.depth,0,Me,j,null):t.texImage2D(ne,ge,ee,P,J,0,Me,j,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),me(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,ne,De.__webglTexture,0,Dt(T)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,ne,De.__webglTexture,ge),t.bindFramebuffer(s.FRAMEBUFFER,null)}function it(C,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let re=T.depthTexture,ne=re&&re.isDepthTexture?re.type:null,ge=_(T.stencilBuffer,ne),Me=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;me(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(T),ge,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(T),ge,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ge,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,C)}else{let re=T.textures;for(let ne=0;ne<re.length;ne++){let ge=re[ne],Me=r.convert(ge.format,ge.colorSpace),j=r.convert(ge.type),ee=b(ge.internalFormat,Me,j,ge.normalized,ge.colorSpace);me(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(T),ee,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(T),ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ee,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function He(C,T,W){let re=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(T.depthTexture);ne.__renderTarget=T;let ge=re?T.depthTexture.image[0]:T.depthTexture.image;(!ne.__webglTexture||ge.width!==T.width||ge.height!==T.height)&&(ge.width=T.width,ge.height=T.height,T.depthTexture.needsUpdate=!0),re?ie(T.depthTexture,0):le(T.depthTexture,0);let Me=ne.__webglTexture,j=Dt(T),ee=re?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,ve=T.depthTexture.format===Ai?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===vi)me(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,ee,Me,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,ve,ee,Me,0);else if(T.depthTexture.format===Ai)me(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,ee,Me,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,ve,ee,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(C){let T=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){let ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=re}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)He(T.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?He(T.__webglFramebuffer[0],C,0):He(T.__webglFramebuffer,C,0);else if(W){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=s.createRenderbuffer(),it(T.__webglDepthbuffer[re],C,!1);else{let ne=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),it(T.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,ge)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function xt(C,T,W){let re=n.get(C);T!==void 0&&_e(re.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ft(C)}function St(C){let T=C.texture,W=n.get(C),re=n.get(T);C.addEventListener("dispose",F),R(C);let ne=C.textures,ge=C.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=T.version,a.memory.textures++),ge){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let ee=0;ee<T.mipmaps.length;ee++)W.__webglFramebuffer[j][ee]=s.createFramebuffer()}else W.__webglFramebuffer[j]=s.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)W.__webglFramebuffer[j]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Me)for(let j=0,ee=ne.length;j<ee;j++){let ve=n.get(ne[j]);ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&me(C)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){let ee=ne[j];W.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let ve=r.convert(ee.format,ee.colorSpace),De=r.convert(ee.type),P=b(ee.internalFormat,ve,De,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),J=Dt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,P,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,W.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),it(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ge){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),nt(s.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)_e(W.__webglFramebuffer[j][ee],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else _e(W.__webglFramebuffer[j],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(T)?v(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let j=0,ee=ne.length;j<ee;j++){let ve=ne[j],De=n.get(ve),P=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(P,De.__webglTexture),nt(P,ve),_e(W.__webglFramebuffer,C,ve,s.COLOR_ATTACHMENT0+j,P,0),M(ve)&&v(P)}t.unbindTexture()}else{let j=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(j,re.__webglTexture),nt(j,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)_e(W.__webglFramebuffer[ee],C,T,s.COLOR_ATTACHMENT0,j,ee);else _e(W.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,j,0);M(T)?v(j):T.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ft(C)}function B(C){let T=C.textures;for(let W=0,re=T.length;W<re;W++){let ne=T[W];if(M(ne)&&ne.mipmapsAutoUpdate===!0){let ge=S(C),Me=n.get(ne).__webglTexture;t.bindTexture(ge,Me),v(ge),t.unbindTexture()}}}let jt=[];function pt(C){if(C.samples>0){if(me(C)===!1){let T=C.textures,W=C.width,re=C.height,ne=s.COLOR_BUFFER_BIT,ge=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(C),j=T.length>1;if(j)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let De=n.get(T[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,De,0)}s.blitFramebuffer(0,0,W,re,0,0,W,re,ne,s.NEAREST),l===!0&&(jt.length=0,jt.push(s.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&jt.push(ge),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let De=n.get(T[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,De,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Dt(C){return Math.min(i.maxSamples,C.samples)}function me(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $t(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ye(C,T){let W=C.colorSpace,re=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Rn&&W!==$i&&(ut.getTransfer(W)===Et?(re!==Jn||ne!==On)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",W)),T}function Qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=K,this.getTextureUnits=se,this.setTextureUnits=he,this.setTexture2D=le,this.setTexture2DArray=xe,this.setTexture3D=Ie,this.setTextureCube=ie,this.rebindTextures=xt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=me,this.dispose=k}function tM(s,e){function t(n,i=$i){let r,a=ut.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===Bl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===du)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===cu)return s.BYTE;if(n===hu)return s.SHORT;if(n===Ir)return s.UNSIGNED_SHORT;if(n===Ol)return s.INT;if(n===ci)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===hi)return s.HALF_FLOAT;if(n===fu)return s.ALPHA;if(n===pu)return s.RGB;if(n===Jn)return s.RGBA;if(n===vi)return s.DEPTH_COMPONENT;if(n===Ai)return s.DEPTH_STENCIL;if(n===kl)return s.RED;if(n===Hl)return s.RED_INTEGER;if(n===cs)return s.RG;if(n===Vl)return s.RG_INTEGER;if(n===Gl)return s.RGBA_INTEGER;if(n===Ka||n===$a||n===Za||n===Ja)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===Yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===$l||n===Zl||n===Jl||n===Ql||n===Qa||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===$l)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qa)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===_c||n===ja||n===vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var nM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iM=`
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

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:nM,fragmentShader:iM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends yi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new ku,m={},y=t.getContextAttributes(),M=null,v=null,S=[],b=[],_=new ce,w=null,R=null,E=new sn;E.viewport=new je;let I=new sn;I.viewport=new je;let F=[E,I],L=new Dl,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let le=S[Y];return le===void 0&&(le=new dr,S[Y]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Y){let le=S[Y];return le===void 0&&(le=new dr,S[Y]=le),le.getGripSpace()},this.getHand=function(Y){let le=S[Y];return le===void 0&&(le=new dr,S[Y]=le),le.getHandSpace()};function G(Y){let le=b.indexOf(Y.inputSource);if(le===-1)return;let xe=S[le];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,c||a),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",D);for(let Y=0;Y<S.length;Y++){let le=b[Y];le!==null&&(b[Y]=null,S[Y].disconnect(le))}N=null,k=null,g.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(M),f=null,u=null,d=null,i=null,v=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",z),i.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ie=null,ie=null;y.depth&&(ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=y.stencil?Ai:vi,Ie=y.stencil?zs:ci);let Ne={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ne),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new kn(u.textureWidth,u.textureHeight,{format:Jn,type:On,depthTexture:new Vi(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new kn(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ze.setContext(i),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(Y){for(let le=0;le<Y.removed.length;le++){let xe=Y.removed[le],Ie=b.indexOf(xe);Ie>=0&&(b[Ie]=null,S[Ie].disconnect(xe))}for(let le=0;le<Y.added.length;le++){let xe=Y.added[le],Ie=b.indexOf(xe);if(Ie===-1){for(let Ne=0;Ne<S.length;Ne++)if(Ne>=b.length){b.push(xe),Ie=Ne;break}else if(b[Ne]===null){b[Ne]=xe,Ie=Ne;break}if(Ie===-1)break}let ie=S[Ie];ie&&ie.connect(xe)}}function H(Y,le){le===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(le.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let le=Y.near,xe=Y.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),L.near=I.near=E.near=le,L.far=I.far=E.far=xe,(N!==L.near||k!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,k=L.far),L.layers.mask=Y.layers.mask|6,E.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Ie=Y.parent,ie=L.cameras;H(L,Ie);for(let Ne=0;Ne<ie.length;Ne++)H(ie[Ne],Ie);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,L,Ie)};function K(Y,le,xe){xe===null?Y.matrix.copy(le.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(le.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ws*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return m[Y]};let se=null;function he(Y,le){if(h=le.getViewerPose(c||a),p=le,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ie=!1;xe.length!==L.cameras.length&&(L.cameras.length=0,Ie=!0);for(let Re=0;Re<xe.length;Re++){let nt=xe[Re],lt=null;if(f!==null)lt=f.getViewport(nt);else{let de=d.getViewSubImage(u,nt);lt=de.viewport,Re===0&&(e.setRenderTargetTextures(v,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(v))}let te=F[Re];te===void 0&&(te=new sn,te.layers.enable(Re),te.viewport=new je,F[Re]=te),te.matrix.fromArray(nt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(nt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(lt.x,lt.y,lt.width,lt.height),Re===0&&(L.matrix.copy(te.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ie===!0&&L.cameras.push(te)}let ie=i.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Re=d.getDepthInformation(xe[0]);Re&&Re.isValid&&Re.texture&&g.init(Re,i.renderState)}if(ie&&ie.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Re=0;Re<xe.length;Re++){let nt=xe[Re].camera;if(nt){let lt=m[nt];lt||(lt=new ya,m[nt]=lt);let te=d.getCameraImage(nt);lt.sourceTexture=te}}}}for(let xe=0;xe<S.length;xe++){let Ie=b[xe],ie=S[xe];Ie!==null&&ie!==void 0&&ie.update(Ie,le,c||a)}se&&se(Y,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}let ze=new Zp;ze.setAnimationLoop(he),this.setAnimationLoop=function(Y){se=Y},this.dispose=function(){}}},sM=new Ve,am=new tt;am.set(-1,0,0,0,1,0,0,0,1);function rM(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Au(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(sM.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(am),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function aM(s,e,t,n){let i={},r={};function a(y,M){let v=M.program;n.uniformBlockBinding(y,v,i[y.id])}function o(y,M){let v=i[y.id];v===void 0&&(p(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",g));let S=M.program;n.updateUBOMapping(y,S);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=s.createBuffer(),v=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,v,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=i[y.id],v=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,_=v.length;b<_;b++){let w=v[b];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)h(w[R],b,R,S);else h(w,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,v,S){if(u(y,M,v,S)===!0){let b=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let R=0;R<_.length;R++){let E=_[R],I=x(E,!0);d(E,y.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function d(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function u(y,M,v,S){let b=y.value,_=M+"_"+v;if(Array.isArray(b)){S[_]===void 0&&(S[_]=[]);let w=S[_],R=!1;for(let E=0;E<b.length;E++)f(b[E],w,E)===!0&&(R=!0);return R}return f(b,S,_)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let S=M[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,S=16;for(let _=0,w=M.length;_<w;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,I=R.length;E<I;E++){let F=R[E],L=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(M[_])||Array.isArray(F.value),k=v;for(let z=0,D=L.length;z<D;z++){let H=L[z],K=x(H,N),se=v%S,he=se%K.boundary,ze=se+he;v+=he,ze!==0&&S-ze<K.storage&&(v+=S-ze),z===0&&(k=v),v+=K.storage}let G=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new G((v-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}let b=v%S;return b>0&&(v+=S-b),y.__size=v,y.__cache={},this}function x(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let M=y.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:m}}var oM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function lM(){return Ri===null&&(Ri=new xr(oM,16,16,cs,hi),Ri.name="DFG_LUT",Ri.minFilter=rn,Ri.magFilter=rn,Ri.wrapS=Yn,Ri.wrapT=Yn,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Ac=class{constructor(e={}){let{canvas:t=xp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Gl,Vl,Hl]),m=new Set([On,ci,Ir,zs,Bl,zl]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,_=[],w=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,F=null,L=null,N=null,k=null;this._outputColorSpace=Ct;let G=0,z=0,D=null,H=-1,K=null,se=new je,he=new je,ze=null,Y=new pe(0),le=0,xe=t.width,Ie=t.height,ie=1,Ne=null,rt=null,Re=new je(0,0,xe,Ie),nt=new je(0,0,xe,Ie),lt=!1,te=new as,de=new pl,ue=!1,Le=!1,_e=new Ve,it=new U,He=new je,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function St(){return D===null?ie:1}let B=n;function jt(A,O){return t.getContext(A,O)}let pt,Dt,me,$t,Ye,Qe,C,T,W,re,ne,ge,Me,j,ee,ve,De,P,J,ae,fe,we,Te;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),B===null){let O="webgl2";if(B=jt(O,A),B===null)throw jt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(A){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ke("WebGLRenderer: "+A.message),A}function $e(){pt=new vv(B),pt.init(),fe=new tM(B,pt),Dt=new lv(B,pt,e,fe),me=new jy(B,pt),Dt.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),L=B.createFramebuffer(),N=B.createFramebuffer(),k=B.createFramebuffer(),$t=new Sv(B),Ye=new zy,Qe=new eM(B,pt,me,Ye,Dt,fe,$t),C=new _v(E),T=new M0(B),we=new av(B,T),W=new yv(B,T,$t,we),re=new wv(B,W,T,we,$t),P=new bv(B,Dt,Qe),ee=new cv(Ye),ne=new By(E,C,pt,Dt,we,ee),ge=new rM(E,Ye),Me=new Hy,j=new Yy(pt),De=new rv(E,C,me,re,p,l),ve=new Qy(E,re,Dt),Te=new aM(B,$t,Dt,me),J=new ov(B,pt,$t),ae=new Mv(B,pt,$t),$t.programs=ne.programs,E.capabilities=Dt,E.extensions=pt,E.properties=Ye,E.renderLists=Me,E.shadowMap=ve,E.state=me,E.info=$t}x!==On&&(R=new Ev(x,t.width,t.height,o,i,r));let oe=new Hu(E,B);this.xr=oe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A===void 0||A===ie||(ie=A,this.setSize(xe,Ie,!1))},this.getSize=function(A){return A.set(xe,Ie)},this.setSize=function(A,O,$=!0){if(oe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,Ie=O,t.width=Math.floor(A*ie),t.height=Math.floor(O*ie),$===!0&&(t.style.width=A+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(xe*ie,Ie*ie).floor()},this.setDrawingBufferSize=function(A,O,$){xe=A,Ie=O,ie=$,t.width=Math.floor(A*$),t.height=Math.floor(O*$),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(x===On){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(se)},this.getViewport=function(A){return A.copy(Re)},this.setViewport=function(A,O,$,X){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,O,$,X),me.viewport(se.copy(Re).multiplyScalar(St()).round())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,O,$,X){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,O,$,X),me.scissor(he.copy(nt).multiplyScalar(St()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(A){me.setScissorTest(lt=A)},this.setOpaqueSort=function(A){Ne=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,$=!0){let X=0;if(A){let q=!1;if(D!==null){let Se=D.texture.format;q=g.has(Se)}if(q){let Se=D.texture.type,Ue=m.has(Se),be=De.getClearColor(),Pe=De.getClearAlpha(),We=be.r,Je=be.g,_t=be.b;Ue?(y[0]=We,y[1]=Je,y[2]=_t,y[3]=Pe,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=We,M[1]=Je,M[2]=_t,M[3]=Pe,B.clearBufferiv(B.COLOR,0,M))}else X|=B.COLOR_BUFFER_BIT}O&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),R!==null&&R.dispose(),De.dispose(),Me.dispose(),j.dispose(),Qe.dispose(),Ye.dispose(),C.dispose(),re.dispose(),W.dispose(),we.dispose(),Te.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Dd),oe.removeEventListener("sessionend",Ud),fs.stop()};function at(A){A.preventDefault(),ca("WebGLRenderer: Context Lost."),I=!0}function Be(){ca("WebGLRenderer: Context Restored."),I=!1;let A=$t.autoReset,O=ve.enabled,$=ve.autoUpdate,X=ve.needsUpdate,q=ve.type;$e(),$t.autoReset=A,ve.enabled=O,ve.autoUpdate=$,ve.needsUpdate=X,ve.type=q}function Ee(A){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ct(A){let O=A.target;O.removeEventListener("dispose",ct),en(O)}function en(A){ni(A),Ye.remove(A)}function ni(A){let O=Ye.get(A).programs;O!==void 0&&(O.forEach(function($){ne.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,$,X,q,Se){O===null&&(O=ft);let Ue=q.isMesh&&q.matrixWorld.determinantAffine()<0,be=Vm(A,O,$,X,q);me.setMaterial(X,Ue);let Pe=$.index,We=1;if(X.wireframe===!0){if(Pe=W.getWireframeAttribute($),Pe===void 0)return;We=2}let Je=$.drawRange,_t=$.attributes.position,Oe=Je.start*We,mt=(Je.start+Je.count)*We;Se!==null&&(Oe=Math.max(Oe,Se.start*We),mt=Math.min(mt,(Se.start+Se.count)*We)),Pe!==null?(Oe=Math.max(Oe,0),mt=Math.min(mt,Pe.count)):_t!=null&&(Oe=Math.max(Oe,0),mt=Math.min(mt,_t.count));let Zt=mt-Oe;if(Zt<0||Zt===1/0)return;we.setup(q,X,be,$,Pe);let Ot,Ut=J;if(Pe!==null&&(Ot=T.get(Pe),Ut=ae,Ut.setIndex(Ot)),q.isMesh)X.wireframe===!0?(me.setLineWidth(X.wireframeLinewidth*St()),Ut.setMode(B.LINES)):Ut.setMode(B.TRIANGLES);else if(q.isLine){let yn=X.linewidth;yn===void 0&&(yn=1),me.setLineWidth(yn*St()),q.isLineSegments?Ut.setMode(B.LINES):q.isLineLoop?Ut.setMode(B.LINE_LOOP):Ut.setMode(B.LINE_STRIP)}else q.isPoints?Ut.setMode(B.POINTS):q.isSprite&&Ut.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let yn=q._multiDrawStarts,Fe=q._multiDrawCounts,En=q._multiDrawCount,wt=Pe?T.get(Pe).bytesPerElement:1,ps=Ye.get(X).currentProgram.getUniforms();for(let Mn=0;Mn<En;Mn++)ps.setValue(B,"_gl_DrawID",Mn),Ut.render(yn[Mn]/wt,Fe[Mn])}else if(q.isInstancedMesh)Ut.renderInstances(Oe,Zt,q.count);else if($.isInstancedBufferGeometry){let yn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fe=Math.min($.instanceCount,yn);Ut.renderInstances(Oe,Zt,Fe)}else Ut.render(Oe,Zt)};function Nd(A,O,$,X){F!==null&&A.isNodeMaterial&&F.setObject(X,A),ue===!0&&ee.setState(A,$,!1),A.transparent===!0&&A.side===Pt&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,qr(A,O,X),A.side=wi,A.needsUpdate=!0,qr(A,O,X),A.side=Pt):qr(A,O,X)}this.compile=function(A,O,$=null){$===null&&($=A),F!==null&&F.renderStart(A,O,$),b=j.get($),b.init(O),w.push(b),$.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),A!==$&&A.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Le=this.localClippingEnabled,ue=ee.init(this.clippingPlanes,Le),ue===!0&&ee.setGlobalState(this.clippingPlanes,O),F!==null&&ve.render(b.state.shadowsArray,$,O);let X=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Se=q.material;if(Se)if(Array.isArray(Se))for(let Ue=0;Ue<Se.length;Ue++){let be=Se[Ue];Nd(be,$,O,q),X.add(be)}else Nd(Se,$,O,q),X.add(Se)}),b=w.pop(),F!==null&&F.renderEnd(),X},this.compileAsync=function(A,O,$=null){let X=this.compile(A,O,$);return new Promise(q=>{function Se(){if(X.forEach(function(Ue){let Pe=Ye.get(Ue).currentProgram;(Pe===void 0||Pe.isReady())&&X.delete(Ue)}),X.size===0){q(A);return}setTimeout(Se,10)}pt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let sh=null;function km(A){sh&&sh(A)}function Dd(){fs.stop()}function Ud(){fs.start()}let fs=new Zp;fs.setAnimationLoop(km),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(A){sh=A,oe.setAnimationLoop(A),A===null?fs.stop():fs.start()},oe.addEventListener("sessionstart",Dd),oe.addEventListener("sessionend",Ud),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(A,O);let $=oe.enabled===!0&&oe.isPresenting===!0,X=R!==null&&(D===null||$)&&R.begin(E,D);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,O,D),b=j.get(A,w.length),b.init(O),b.state.textureUnits=Qe.getTextureUnits(),w.push(b),_e.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):te.setFromProjectionMatrix(_e,Kn,O.reversedDepth),Le=this.localClippingEnabled,ue=ee.init(this.clippingPlanes,Le),S=Me.get(A,_.length),S.init(),_.push(S),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ue=E.xr.getDepthSensingMesh();Ue!==null&&rh(Ue,O,-1/0,E.sortObjects)}rh(A,O,0,E.sortObjects),S.finish(),F!==null&&F.updateLights(b.state.lightsArray),E.sortObjects===!0&&S.sort(Ne,rt),xt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,xt&&De.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ee.beginShadows();let q=b.state.shadowsArray;if(ve.render(q,A,O),ue===!0&&ee.endShadows(),(X&&R.hasRenderPass())===!1){let Ue=S.opaque,be=S.transmissive;if(b.setupLights(),O.isArrayCamera){let Pe=O.cameras;if(be.length>0)for(let We=0,Je=Pe.length;We<Je;We++){let _t=Pe[We];Od(Ue,be,A,_t)}xt&&De.render(A);for(let We=0,Je=Pe.length;We<Je;We++){let _t=Pe[We];Fd(S,A,_t,_t.viewport)}}else be.length>0&&Od(Ue,be,A,O),xt&&De.render(A),Fd(S,A,O)}D!==null&&z===0&&(Qe.updateMultisampleRenderTarget(D),Qe.updateRenderTargetMipmap(D)),X&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,O),we.resetDefaultState(),H=-1,K=null,w.pop(),w.length>0?(b=w[w.length-1],Qe.setTextureUnits(b.state.textureUnits),ue===!0&&ee.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,F!==null&&F.renderEnd()};function rh(A,O,$,X){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Ue=O.isArrayCamera?de:te;if(!A.frustumCulled||A.intersectsFrustum(Ue)){X&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_e);let be=re.update(A),Pe=A.material;Pe.visible&&S.push(A,be,Pe,$,He.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Ue=O.isArrayCamera?de:te;if(!A.frustumCulled||A.intersectsFrustum(Ue)){let be=re.update(A),Pe=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),He.copy(be.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(_e)),Array.isArray(Pe)){let We=be.groups;for(let Je=0,_t=We.length;Je<_t;Je++){let Oe=We[Je],mt=Pe[Oe.materialIndex];mt&&mt.visible&&S.push(A,be,mt,$,He.z,Oe,O)}}else Pe.visible&&S.push(A,be,Pe,$,He.z,null,O)}}}let Se=A.children;for(let Ue=0,be=Se.length;Ue<be;Ue++)rh(Se[Ue],O,$,X)}function Fd(A,O,$,X){let{opaque:q,transmissive:Se,transparent:Ue}=A;b.setupLightsView($),ue===!0&&ee.setGlobalState(E.clippingPlanes,$),X&&me.viewport(se.copy(X)),q.length>0&&So(q,O,$),Se.length>0&&So(Se,O,$),Ue.length>0&&So(Ue,O,$),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Od(A,O,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let Oe=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new kn(1,1,{generateMipmaps:!0,type:Oe?hi:On,minFilter:Ei,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Se=b.state.transmissionRenderTarget[X.id],Ue=X.viewport||se;Se.setSize(Ue.z*E.transmissionResolutionScale,Ue.w*E.transmissionResolutionScale);let be=E.getRenderTarget(),Pe=E.getActiveCubeFace(),We=E.getActiveMipmapLevel();E.setRenderTarget(Se),E.getClearColor(Y),le=E.getClearAlpha(),le<1&&E.setClearColor(16777215,.5),E.clear(),xt&&De.render($);let Je=E.toneMapping;E.toneMapping=Ti;let _t=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),ue===!0&&ee.setGlobalState(E.clippingPlanes,X),So(A,$,X),Qe.updateMultisampleRenderTarget(Se),Qe.updateRenderTargetMipmap(Se),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let mt=0,Zt=O.length;mt<Zt;mt++){let Ot=O[mt],{object:Ut,geometry:yn,material:Fe,group:En}=Ot;if(Fe.side===Pt&&Ut.layers.test(X.layers)){let wt=Fe.side;Fe.side=on,Fe.needsUpdate=!0,Bd(Ut,$,X,yn,Fe,En),Fe.side=wt,Fe.needsUpdate=!0,Oe=!0}}Oe===!0&&(Qe.updateMultisampleRenderTarget(Se),Qe.updateRenderTargetMipmap(Se))}E.setRenderTarget(be,Pe,We),E.setClearColor(Y,le),_t!==void 0&&(X.viewport=_t),E.toneMapping=Je}function So(A,O,$){let X=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Se=A.length;q<Se;q++){let Ue=A[q],{object:be,geometry:Pe,group:We}=Ue,Je=Ue.material;Je.allowOverride===!0&&X!==null&&(Je=X),be.layers.test($.layers)&&Bd(be,O,$,Pe,Je,We)}}function Bd(A,O,$,X,q,Se){F!==null&&q.isNodeMaterial&&F.setObject(A,q),A.onBeforeRender(E,O,$,X,q,Se),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,O,$,X,A,Se),q.transparent===!0&&q.side===Pt&&q.forceSinglePass===!1?(q.side=on,q.needsUpdate=!0,E.renderBufferDirect($,O,X,q,A,Se),q.side=wi,q.needsUpdate=!0,E.renderBufferDirect($,O,X,q,A,Se),q.side=Pt):E.renderBufferDirect($,O,X,q,A,Se),A.onAfterRender(E,O,$,X,q,Se)}function zd(A){let O=0;for(let $ of A)$.texture!==null&&O++;return O}function qr(A,O,$){O.isScene!==!0&&(O=ft);let X=Ye.get(A),q=b.state.lights,Se=b.state.shadowsArray,Ue=q.state.version,be=ne.getParameters(A,q.state,Se,O,$,b.state.lightProbeGridArray),Pe=ne.getProgramCacheKey(be),We=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let Je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=C.get(A.envMap||X.environment,Je),X.envMapRotation=X.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",ct),We=new Map,X.programs=We,X.programVariants=new Map);let _t=We.get(Pe);if(_t!==void 0){if(X.currentProgram===_t&&X.lightsStateVersion===Ue)return Hd(A,be),_t}else be.uniforms=ne.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,$,be),A.onBeforeCompile(be,E),_t=ne.acquireProgram(be,Pe),We.set(Pe,_t),X.uniforms=be.uniforms;let Oe=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Oe.clippingPlanes=ee.uniform),Hd(A,be),X.needsLights=Wm(A),X.lightsStateVersion=Ue,X.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.sunLights.value=q.state.sun,Oe.sunLightShadows.value=q.state.sunShadow,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.sunShadowMatrix.value=q.state.sunShadowMatrix,Oe.sunShadowCascade.value=q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=zd(b.state.lightProbeGridArray),X.currentProgram=_t,X.uniformsList=null,_t}function Hm(A,O,$,X,q){let Se=Ye.get(A),Ue=Se.currentProgram.id+","+X+","+q,be=Se.programVariants.get(Ue);return be===void 0?(be=qr(A,O,$),Se.programVariants.set(Ue,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=X,Se.toneMapping=q),be}function kd(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Nr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Hd(A,O){let $=Ye.get(A);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Vm(A,O,$,X,q){O.isScene!==!0&&(O=ft),Qe.resetTextureUnits();let Se=O.fog,Ue=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,be=D===null?E.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ut.workingColorSpace,Pe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,We=C.get(X.envMap||Ue,Pe),Je=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,_t=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!$.morphAttributes.position,mt=!!$.morphAttributes.normal,Zt=!!$.morphAttributes.color,Ot=Ti;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ot=E.toneMapping);let Ut=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yn=Ut!==void 0?Ut.length:0,Fe=Ye.get(X),En=b.state.lights;if(ue===!0&&(Le===!0||A!==K)){let Ht=A===K&&X.id===H;ee.setState(X,A,Ht)}let wt=!1,ps=!1;X.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==En.state.version||q.isBatchedMesh&&Fe.batching===!1||!q.isBatchedMesh&&Fe.batching===!0||q.isBatchedMesh&&Fe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Fe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Fe.instancing===!1||!q.isInstancedMesh&&Fe.instancing===!0||q.isSkinnedMesh&&Fe.skinning===!1||!q.isSkinnedMesh&&Fe.skinning===!0||q.isInstancedMesh&&Fe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Fe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Fe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Fe.instancingMorph===!1&&q.morphTexture!==null||Fe.envMap!==We||X.fog===!0&&Fe.fog!==Se||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ee.numPlanes||Fe.numIntersection!==ee.numIntersection)||Fe.vertexAlphas!==Je||Fe.vertexTangents!==_t||Fe.morphTargets!==Oe||Fe.morphNormals!==mt||Fe.morphColors!==Zt||Fe.morphTargetsCount!==yn||Fe.numLightProbeGrids!==zd(b.state.lightProbeGridArray)?wt=!0:(Fe.outputColorSpace!==be||Fe.toneMapping!==Ot)&&(ps=!0):(wt=!0,Fe.__version=X.version);let Mn=Fe.currentProgram;(wt===!0||ps===!0)&&(Mn=ps===!0?Hm(X,O,q,be,Ot):qr(X,O,q),F&&X.isNodeMaterial&&F.onUpdateProgram(X,Mn,Fe));let bo=!1,ji=!1,ms=!1,Mt=Mn.getUniforms(),un=Fe.uniforms;if(me.useProgram(Mn.program)&&(bo=!0,ji=!0,ms=!0),X.id!==H&&(H=X.id,ji=!0),bo||K!==A){me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Mt.setValue(B,"projectionMatrix",A.projectionMatrix),Mt.setValue(B,"viewMatrix",A.matrixWorldInverse);let nn=Mt.map.cameraPosition;nn!==void 0&&nn.setValue(B,it.setFromMatrixPosition(A.matrixWorld)),Dt.logarithmicDepthBuffer&&Mt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Mt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,ji=!0,ms=!0)}if(Fe.needsLights&&(En.state.sunShadowMap.length>0&&Mt.setValue(B,"sunShadowMap",En.state.sunShadowMap,Qe),En.state.directionalShadowMap.length>0&&Mt.setValue(B,"directionalShadowMap",En.state.directionalShadowMap,Qe),En.state.spotShadowMap.length>0&&Mt.setValue(B,"spotShadowMap",En.state.spotShadowMap,Qe),En.state.pointShadowMap.length>0&&Mt.setValue(B,"pointShadowMap",En.state.pointShadowMap,Qe)),q.isSkinnedMesh){Mt.setOptional(B,q,"bindMatrix"),Mt.setOptional(B,q,"bindMatrixInverse");let Ht=q.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Mt.setValue(B,"boneTexture",Ht.boneTexture,Qe))}q.isBatchedMesh&&(Mt.setOptional(B,q,"batchingTexture"),Mt.setValue(B,"batchingTexture",q._matricesTexture,Qe),Mt.setOptional(B,q,"batchingIdTexture"),Mt.setValue(B,"batchingIdTexture",q._indirectTexture,Qe),Mt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&Mt.setValue(B,"batchingColorTexture",q._colorsTexture,Qe));let ii=$.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&P.update(q,$,Mn),(ji||Fe.receiveShadow!==q.receiveShadow)&&(Fe.receiveShadow=q.receiveShadow,Mt.setValue(B,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(un.envMapIntensity.value=O.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=lM()),ji){if(Mt.setValue(B,"toneMappingExposure",E.toneMappingExposure),Fe.needsLights&&Gm(un,ms),Se&&X.fog===!0&&ge.refreshFogUniforms(un,Se),ge.refreshMaterialUniforms(un,X,ie,Ie,b.state.transmissionRenderTarget[A.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Ht=v,nn=0;for(let pi of b.state.lightProbeGridArray)pi.texture!==null&&(Ht.textures[nn]=pi.texture,Ht.min[nn]=pi.boundingBox.min,Ht.max[nn]=pi.boundingBox.max,Ht.resolution[nn]=pi.resolution,Ht.intensity[nn]=pi.intensity,nn++);for(let pi in Ht)Ht[pi].length=nn;un.probesSH.value=Ht.textures,un.probesMin.value=Ht.min,un.probesMax.value=Ht.max,un.probesResolution.value=Ht.resolution,un.probesIntensity.value=Ht.intensity}Nr.upload(B,kd(Fe),un,Qe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Nr.upload(B,kd(Fe),un,Qe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Mt.setValue(B,"center",q.center),Mt.setValue(B,"modelViewMatrix",q.modelViewMatrix),Mt.setValue(B,"normalMatrix",q.normalMatrix),Mt.setValue(B,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Ht=X.uniformsGroups;for(let nn=0,pi=Ht.length;nn<pi;nn++){let Gd=Ht[nn];Te.update(Gd,Mn),Te.bind(Gd,Mn)}}return Mn}function Gm(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Wm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,O,$){let X=Ye.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ye.get(A.texture).__webglTexture=O,Ye.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let $=Ye.get(A);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,$=0){D=A,G=O,z=$;let X=null,q=!1,Se=!1;if(A){let be=Ye.get(A);if(be.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(B.FRAMEBUFFER,be.__webglFramebuffer),se.copy(A.viewport),he.copy(A.scissor),ze=A.scissorTest,me.viewport(se),me.scissor(he),me.setScissorTest(ze),H=-1;return}else if(be.__webglFramebuffer===void 0)Qe.setupRenderTarget(A);else if(be.__hasExternalTextures)Qe.rebindTextures(A,Ye.get(A.texture).__webglTexture,Ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Je=A.depthTexture;if(be.__boundDepthTexture!==Je){if(Je!==null&&Ye.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(A)}}let Pe=A.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Se=!0);let We=Ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[O])?X=We[O][$]:X=We[O],q=!0):A.samples>0&&Qe.useMultisampledRTT(A)===!1?X=Ye.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[$]:X=We,se.copy(A.viewport),he.copy(A.scissor),ze=A.scissorTest}else se.copy(Re).multiplyScalar(ie).round(),he.copy(nt).multiplyScalar(ie).round(),ze=lt;if($!==0&&(X=L),me.bindFramebuffer(B.FRAMEBUFFER,X)&&me.drawBuffers(A,X),me.viewport(se),me.scissor(he),me.setScissorTest(ze),q){let be=Ye.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,$)}else if(Se){let be=O;for(let Pe=0;Pe<A.textures.length;Pe++){let We=Ye.get(A.textures[Pe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pe,We.__webglTexture,$,be)}}else if(A!==null&&$!==0){let be=Ye.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,be.__webglTexture,$)}H=-1};function Vd(A){let O=Ye.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Dt.textureFormatReadable(A.format),O.__typeReadable=Dt.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,$,X,q,Se,Ue,be=0){if(!(A&&A.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let We=me.getBoundFramebuffer(B.READ_FRAMEBUFFER);me.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);try{let Je=A.textures[be],_t=Je.format,Oe=Je.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let mt=Vd(Je);if(mt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-X&&$>=0&&$<=A.height-q&&B.readPixels(O,$,X,q,fe.convert(_t),fe.convert(Oe),Se)}finally{me.bindFramebuffer(B.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,O,$,X,q,Se,Ue,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(O>=0&&O<=A.width-X&&$>=0&&$<=A.height-q){let We=me.getBoundFramebuffer(B.READ_FRAMEBUFFER);me.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);let Je=A.textures[be],_t=Je.format,Oe=Je.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let mt=Vd(Je);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Zt),B.bufferData(B.PIXEL_PACK_BUFFER,Se.byteLength,B.STREAM_READ),B.readPixels(O,$,X,q,fe.convert(_t),fe.convert(Oe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(B.READ_FRAMEBUFFER,We);let Ot=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await vp(B,Ot,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Zt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Se),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Zt),B.deleteSync(Ot),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,$=0){let X=Math.pow(2,-$),q=Math.floor(A.image.width*X),Se=Math.floor(A.image.height*X),Ue=O!==null?O.x:0,be=O!==null?O.y:0;Qe.setTexture2D(A,0),me.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Ue,be,q,Se),me.unbindTexture()},this.copyTextureToTexture=function(A,O,$=null,X=null,q=0,Se=0){let Ue,be,Pe,We,Je,_t,Oe,mt,Zt,Ot=A.isCompressedTexture?A.mipmaps[Se]:A.image;if($!==null)Ue=$.max.x-$.min.x,be=$.max.y-$.min.y,Pe=$.isBox3?$.max.z-$.min.z:1,We=$.min.x,Je=$.min.y,_t=$.isBox3?$.min.z:0;else{let Mt=Math.pow(2,-q);Ue=Math.floor(A.width*Mt),be=Math.floor(A.height*Mt),A.isDataArrayTexture?Pe=Ot.depth:A.isData3DTexture?Pe=Math.floor(Ot.depth*Mt):Pe=1,We=0,Je=0,_t=0}X!==null?(Oe=X.x,mt=X.y,Zt=X.z):(Oe=0,mt=0,Zt=0);let Ut=fe.convert(O.format),yn=fe.convert(O.type),Fe;O.isData3DTexture?(Qe.setTexture3D(O,0),Fe=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Qe.setTexture2DArray(O,0),Fe=B.TEXTURE_2D_ARRAY):(Qe.setTexture2D(O,0),Fe=B.TEXTURE_2D),me.activeTexture(B.TEXTURE0),me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),me.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let En=me.getParameter(B.UNPACK_ROW_LENGTH),wt=me.getParameter(B.UNPACK_IMAGE_HEIGHT),ps=me.getParameter(B.UNPACK_SKIP_PIXELS),Mn=me.getParameter(B.UNPACK_SKIP_ROWS),bo=me.getParameter(B.UNPACK_SKIP_IMAGES);me.pixelStorei(B.UNPACK_ROW_LENGTH,Ot.width),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ot.height),me.pixelStorei(B.UNPACK_SKIP_PIXELS,We),me.pixelStorei(B.UNPACK_SKIP_ROWS,Je),me.pixelStorei(B.UNPACK_SKIP_IMAGES,_t);let ji=A.isDataArrayTexture||A.isData3DTexture,ms=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Mt=Ye.get(A),un=Ye.get(O),ii=Ye.get(Mt.__renderTarget),Ht=Ye.get(un.__renderTarget);me.bindFramebuffer(B.READ_FRAMEBUFFER,ii.__webglFramebuffer),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let nn=0;nn<Pe;nn++)ji&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(A).__webglTexture,q,_t+nn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(O).__webglTexture,Se,Zt+nn)),B.blitFramebuffer(We,Je,We+Ue,Je+be,Oe,mt,Oe+Ue,mt+be,B.DEPTH_BUFFER_BIT,B.NEAREST);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Ye.has(A)){let Mt=Ye.get(A),un=Ye.get(O);me.bindFramebuffer(B.READ_FRAMEBUFFER,N),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let ii=0;ii<Pe;ii++)ji?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.__webglTexture,q,_t+ii):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mt.__webglTexture,q),ms?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,un.__webglTexture,Se,Zt+ii):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,un.__webglTexture,Se),q!==0?B.blitFramebuffer(We,Je,We+Ue,Je+be,Oe,mt,Oe+Ue,mt+be,B.COLOR_BUFFER_BIT,B.NEAREST):ms?B.copyTexSubImage3D(Fe,Se,Oe,mt,Zt+ii,We,Je,Ue,be):B.copyTexSubImage2D(Fe,Se,Oe,mt,We,Je,Ue,be);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ms?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Fe,Se,Oe,mt,Zt,Ue,be,Pe,Ut,yn,Ot.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Fe,Se,Oe,mt,Zt,Ot.width,Ot.height,Pe,Ut,Ot.data):B.texSubImage3D(Fe,Se,Oe,mt,Zt,Ue,be,Pe,Ut,yn,Ot):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Se,Oe,mt,Ue,be,Ut,yn,Ot.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Se,Oe,mt,Ot.width,Ot.height,Ut,Ot.data):B.texSubImage2D(B.TEXTURE_2D,Se,Oe,mt,Ue,be,Ut,yn,Ot);me.pixelStorei(B.UNPACK_ROW_LENGTH,En),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt),me.pixelStorei(B.UNPACK_SKIP_PIXELS,ps),me.pixelStorei(B.UNPACK_SKIP_ROWS,Mn),me.pixelStorei(B.UNPACK_SKIP_IMAGES,bo),Se===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Fe),me.unbindTexture()},this.initRenderTarget=function(A){Ye.get(A).__webglFramebuffer===void 0&&Qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qe.setTextureCube(A,0):A.isData3DTexture?Qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qe.setTexture2DArray(A,0):Qe.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){G=0,z=0,D=null,me.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var V=U,Vt=Cn,Ae=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),kt=(s,e,t)=>s+(e-s)*t,gt=(s,e,t)=>{let n=Ae((t-s)/(e-s));return n*n*(3-2*n)},yt=(s,e)=>1-Math.exp(-s*e),Z=(s=1,e)=>e===void 0?Math.random()*s:s+Math.random()*(e-s),Ze=(s=new V)=>{let e=Z(-1,1),t=Z(Math.PI*2),n=Math.sqrt(1-e*e);return s.set(n*Math.cos(t),e,n*Math.sin(t))},Lt=15,om=s=>Array.from({length:s},()=>new je(0,-100,0,0)),vt={uTime:{value:0},uLP:{value:om(4)},uLC:{value:Array.from({length:4},()=>new V)},uF:{value:om(4)},uS:{value:new je(0,-100,0,0)},uVoid:{value:new je(0,0,0,0)},uSA:{value:0}},Fr=0;function lm(){Fr=0;for(let s=0;s<4;s++)vt.uLC.value[s].set(0,0,0),vt.uF.value[s].set(0,-100,0,0)}function dn(s,e,t,n,i){Fr>3||(vt.uLP.value[Fr].set(s.x,s.y,s.z,n),vt.uLC.value[Fr].set(e.r**2*t,e.g**2*t,e.b**2*t),vt.uF.value[Fr].set(s.x,s.y,s.z,i),Fr++)}var Ii=`
uniform vec4 uLP[4]; uniform vec3 uLC[4];
vec3 energyLight(vec3 wp, vec3 n){
  vec3 c = vec3(0.);
  for(int i=0;i<4;i++){
    vec3 d = uLP[i].xyz - wp; float l = length(d);
    float a = clamp(1. - l / max(uLP[i].w,.001), 0., 1.);
    c += uLC[i] * a * a * (.35 + .65 * max(dot(n, d/max(l,.001)), 0.));
  }
  return c;
}`,Dn=`
float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`,Zi=new V(.45,.8,.4).normalize();function cm(s){let e=new Xe(new Zn(400,32,20),new bt({side:on,depthWrite:!1,uniforms:{uTime:vt.uTime,uSun:{value:Zi}},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; uniform float uTime; uniform vec3 uSun; ${Dn}
    void main(){ vec3 d=normalize(vD); float h=d.y;
      vec3 c=mix(vec3(.62,.82,.95),vec3(.09,.30,.68),smoothstep(-.02,.65,h));
      c=mix(c,vec3(.40,.60,.80),smoothstep(0.,-.5,h));
      float s=max(dot(d,uSun),0.); c+=vec3(1.,.85,.6)*(pow(s,350.)*2.+pow(s,10.)*.16);
      vec3 p=vec3(d.xz/(max(h,0.)+.22)*1.5,uTime*.012)+vec3(37.3,51.7,9.);
      float n=n3(p*1.2+vec3(uTime*.01,0.,0.))*.6+n3(p*3.)*.28+n3(p*7.)*.12;
      float m=smoothstep(.52,.62,n)*smoothstep(.02,.16,h);
      c=mix(c,mix(vec3(.75,.84,.94),vec3(1.),smoothstep(.55,.72,n)),m*.85);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));e.renderOrder=-10;let t=new Bt;s.add(t),e.frustumCulled=!1,t.add(e);let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d");i.fillStyle="#4b9a35",i.fillRect(0,0,512,512);for(let m=0;m<9e3;m++){i.fillStyle=`hsla(${Z(88,122)},${Z(42,62)}%,${Z(24,46)}%,.35)`;let y=Z(1,7),M=Z(512),v=Z(512);for(let S of[-512,0,512])for(let b of[-512,0,512])M+S<-8||M+S>520||v+b<-8||v+b>520||(i.beginPath(),i.ellipse(M+S,v+b,y,y*.5,m,0,7),i.fill())}let r=new Mi(n);r.colorSpace=Ct,r.wrapS=r.wrapT=_i,r.anisotropy=8;let a={value:[new je,new je]},o="uniform vec4 uCut[2]; float trench(vec2 p){ vec2 a=uCut[0].xy,b=uCut[0].zw-a; float t=clamp(dot(p-a,b)/max(dot(b,b),.001),0.,1.); return uCut[1].y*(1.-smoothstep(uCut[1].x*.86,uCut[1].x,length(p-a-b*t))); }",l={value:[0,1,2].map(()=>new je(0,0,0,0))},c=new Xe(new Pn(Lt*2,Lt*2).rotateX(-Math.PI/2),new bt({uniforms:{...vt,map:{value:r},uB:l,uCut:a},vertexShader:"varying vec3 vW; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:`varying vec3 vW; uniform sampler2D map; uniform vec4 uB[3]; uniform vec4 uS; uniform float uSA; ${Ii} ${o}
    void main(){ vec3 c=texture2D(map,vW.xz*.22).rgb*.8+texture2D(map,vW.zx*.037).rgb*.3;
      for(int i=0;i<3;i++) c*=1.-uB[i].w*(1.-smoothstep(.15,1.,length(vW.xz-uB[i].xy)/max(uB[i].z,.01)));
      float cu=trench(vW.xz); c=mix(c,vec3(.13,.075,.04)*(.75+.5*c.g*2.),cu); c*=1.-.6*(smoothstep(.0,.5,cu)-smoothstep(.5,1.,cu));
      c+=(c*2.+.05)*energyLight(vW,vec3(0.,1.,0.));
      c*=1.+uSA*.7*exp(-pow((length(vW-uS.xyz)-uS.w)*2.2,2.));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));t.add(c);let h=new Xe(new mn(Lt*2,1.6,Lt*2),new Qt({color:7031343}));h.position.y=-.81,t.add(h);let d=[],u=[];for(let m=0;m<4;m++){let y=m*1.7+.3,M=Math.cos(m*2.4)*.07,v=Math.sin(m*2.4)*.07,S=d.length/3,b=Math.cos(y)*.013,_=Math.sin(y)*.013;d.push(M-b,0,v-_,M+b,0,v+_,M-b*.75,.55,v-_*.75,M+b*.75,.55,v+_*.75,M,1,v),u.push(S,S+1,S+2,S+1,S+3,S+2,S+2,S+3,S+4)}let f=1e4,p=new Fs,x=new Float32Array(f*4);p.setAttribute("position",new st(d,3)),p.setIndex(u);for(let m=0;m<f;m++)x.set([Z(-Lt+.1,Lt-.1),Z(-Lt+.1,Lt-.1),Z(6.28),Z(.07,.17)],m*4);p.setAttribute("inst",new Gn(x,4)),p.instanceCount=f;let g=new Xe(p,new bt({side:Pt,uniforms:{...vt,uB:l,uCut:a},vertexShader:`attribute vec4 inst; uniform float uTime,uSA; uniform vec4 uF[4],uS,uVoid; uniform vec4 uB[3];
    varying vec3 vC; ${Ii} ${o}
    void main(){ float s=sin(inst.z),c=cos(inst.z); float k=position.y;
      vec3 p=vec3(position.x*c-position.z*s,k*inst.w,position.x*s+position.z*c); vec3 root=vec3(inst.x,0.,inst.y);
      vec2 wind=vec2(sin(uTime*1.6+root.x*.5+root.z*.35),cos(uTime*1.3+root.z*.6))*.22+sin(uTime*4.+inst.z*5.)*.06+.12;
      vec2 bend=wind;
      for(int i=0;i<4;i++){ vec3 d=uF[i].xyz-root; float l=length(d);
        float fl=uF[i].w*exp(-l*.55); bend+=normalize(d.xz+.0001)*fl*(1.+.35*sin(uTime*26.+l*7.+inst.z)); }
      vec3 ds=root-uS.xyz; float ls=length(ds); bend+=normalize(ds.xz+.0001)*uSA*3.*exp(-pow((ls-uS.w)*1.3,2.));
      float m=length(bend); bend*=min(1.,1.5/max(m,.001)); m=min(m,1.5);
      p.xz+=bend*k*k*inst.w; p.y*=1.-.28*m*k;
      vec3 w=root+p*(1.-min(1.,trench(root.xz)*1.4))*(1.-uVoid.w*step(length(root.xz-uVoid.xy),uVoid.z));
      vec3 col=mix(vec3(.035,.17,.025),vec3(.30,.60,.10),k)*(.8+.4*fract(inst.z*7.3));
      for(int i=0;i<3;i++) col*=1.-uB[i].w*.8*(1.-smoothstep(.15,1.,length(root.xz-uB[i].xy)/max(uB[i].z,.01)));
      vC=col+(col*2.5+.04)*energyLight(w,vec3(0.,1.,0.))*(.4+k);
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.);
      #include <colorspace_fragment>
    }`}));return g.frustumCulled=!1,t.add(g),{blobs:l.value,cut:a.value,out:t}}function hm(s){let n=document.createElement("canvas");n.width=1024,n.height=1710;let i=n.getContext("2d");i.fillStyle="#17202b",i.fillRect(0,0,1024,1710),i.strokeStyle="#d8b46a",i.lineWidth=10,i.strokeRect(14,14,996,1682);let r=22,a=(x,g)=>{r+=60,i.fillStyle=g,i.font="bold 46px sans-serif",i.fillText(x,56,r)},o=x=>{r+=44,i.fillStyle="#eef3f7",i.font="34px sans-serif",i.fillText(x,56,r)};a("Hands","#d8b46a"),o("Grip: point.  Trigger: two fingers.  Both: fist.  None: palm."),a("Cursed Energy","#9fd0ff"),o("Press X and A together. Techniques need it."),a("Lapis Blue","#58b4ff"),o("Circle both hands. Grab it with grip, throw, let go."),a("Maximum Blue","#58b4ff"),o("Keep circling until it rings, push it out with both palms,"),o("circle 5 more seconds, then swipe a hand to send it."),a("Reversal Red","#ff6a5c"),o("Hold two fingers up until it bursts."),a("Maximum Red","#ff6a5c"),o("Right after Red, hold your open palm out in front."),a("Hollow Purple","#c58bff"),o("Hold both triggers with your hands pressed together."),o("When it forms, let go, aim, and pull a trigger to flick it."),o("Or finish the dummy with Maximum Blue, then hit the"),o("floating Blue with Maximum Red."),a("Infinite Void","#b9c8ff"),o("Press B by itself. Press B again to end it early."),a("Saw","#ff6a5c"),o("Lower an arm onto the blade. To grow it back, turn on"),o("Cursed Energy, then press B and Y together."),a("Close up","#d8b46a"),o("Hold the dummy with grip, hit it 3 times with a palm."),o("With Cursed Energy, a fist that connects has a 1 in 3"),o("chance of a Black Flash.");let l=new Mi(n);l.colorSpace=Ct,l.anisotropy=8;let c=new Bt,h=1.6,d=h*1710/1024,u=new Xe(new Pn(h,d),new Qt({map:l})),f=new Qt({color:5913893}),p=new Xe(new mn(h+.06,d+.06,.04),f);p.position.z=-.025,u.position.y=p.position.y=.45+d/2,c.add(u,p);for(let x of[-.65,.65]){let g=new Xe(new mn(.07,.6,.07),f);g.position.set(x,.25,-.03),c.add(g)}return c.position.set(3.9,0,.9),c.scale.setScalar(1.25),c.rotation.y=-.85,s.add(c),c}var cM=new Float64Array(1),Bb=new Int32Array(cM.buffer);function Vu(s,e){if(e===mu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Pr||e===eo){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Pr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function um(s){let e=new Map,t=new Map,n=s.clone();return dm(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function dm(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)dm(s.children[n],e.children[n],t)}var Ic=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $u(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Pc(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pc(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new cd(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Yi.extractUrlBase(e);a=Yi.resolveURL(c,this.path)}else a=Yi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new br(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===xm){try{a[dt.KHR_BINARY_GLTF]=new hd(e)}catch(d){i&&i(d);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new xd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case dt.KHR_MATERIALS_UNLIT:a[d]=new Yu;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[d]=new ud(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[d]=new dd;break;case dt.KHR_MESH_QUANTIZATION:a[d]=new fd;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function hM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Yt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qu=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Rn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Us(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new za(h),c.distance=d;break;case"spot":c=new Ba(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Yu=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qt}extendParams(e,t,n){let i=[];e.color=new pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(i)}},Ku=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},$u=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(r,r)}return Promise.all(i)}},Zu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Ju=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},ju=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Rn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},ed=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},td=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(r[0],r[1],r[2],Rn),Promise.all(i)}},nd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},id=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(r[0],r[1],r[2],Rn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ct)),Promise.all(i)}},sd=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},rd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},ad=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},od=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ld=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Pc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}},cd=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(let p of d){let x=new Ve,g=new U,m=new Cn,y=new U(1,1,1),M=new Es(p.geometry,p.material,u);for(let S=0;S<u;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&y.fromBufferAttribute(l.SCALE,S),M.setMatrixAt(S,x.compose(g,m,y));let v=null;for(let S in l)if(S==="_COLOR_0"){let b=l[S];M.instanceColor=new Gn(b.array,b.itemSize,b.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let _=M.geometry;v=new At,v.name=_.name;for(let w in _.attributes)v.setAttribute(w,_.attributes[w]);for(let w in _.morphAttributes)v.morphAttributes[w]=_.morphAttributes[w];_.index!==null&&v.setIndex(_.index),v.morphTargetsRelative=_.morphTargetsRelative;for(let w of _.groups)v.addGroup(w.start,w.count,w.materialIndex);_.boundingBox!==null&&(v.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(v.boundingSphere=_.boundingSphere.clone()),v.drawRange.start=_.drawRange.start,v.drawRange.count=_.drawRange.count,v.userData=Object.assign({},_.userData),M.geometry=v}let b=l[S];v.setAttribute(S,new Gn(b.array,b.itemSize,b.normalized))}Jt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},xm="glTF",ao=12,fm={JSON:1313821514,BIN:5130562},hd=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ao),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ao,r=new DataView(e,ao),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===fm.JSON){let c=new Uint8Array(e,ao+a,o);this.content=n.decode(c)}else if(l===fm.BIN){let c=ao+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ud=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=md[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=md[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],f=Or[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}d(f)},o,c,Rn,u)})})}},dd=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},fd=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Lc=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,p=e*c,x=p-c,g=-2*f+3*u,m=f-u,y=1-g,M=m-u+d;for(let v=0;v!==o;v++){let S=a[x+v+o],b=a[x+v+l]*h,_=a[p+v+o],w=a[p+v]*h;r[v]=y*S+M*b+g*_+m*w}return r}},uM=new Cn,pd=class extends Lc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return uM.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pm={9728:zt,9729:rn,9984:Cr,9985:Fl,9986:Ya,9987:Ei},mm={33071:Yn,33648:or,10497:_i},Gu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dM={CUBICSPLINE:void 0,LINEAR:bs,STEP:Ss},Wu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function fM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Is({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wi})),s.DefaultMaterial}function Hs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function pM(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;a.push(u)}if(i){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function mM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gM(s){let e,t=s.extensions&&s.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xu(t.attributes):e=s.indices+":"+Xu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Xu(s.targets[n]);return e}function Xu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function gd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var _M=new Ve,xd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Ls(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new br(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Hs(r,o,i),Pi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Yi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Gu[i.type],o=Or[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new It(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Gu[i.type],c=Or[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(f&&f!==d){let m=Math.floor(u/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,M=t.cache.get(y);M||(x=new c(o,m*f,i.count*f/h),M=new pr(x,f/h),t.cache.add(y,M)),g=new mr(M,l,u%f/h,p)}else o===null?x=new c(i.count*l):x=new c(o,u,i.count*l),g=new It(x,l,p);if(i.sparse!==void 0){let m=Gu.SCALAR,y=Or[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,S=new y(a[1],M,i.sparse.count*m),b=new c(a[2],v,i.sparse.count*l);o!==null&&(g=new It(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,w=S.length;_<w;_++){let R=S[_];if(g.setX(R,b[_*l]),l>=2&&g.setY(R,b[_*l+1]),l>=3&&g.setZ(R,b[_*l+2]),l>=4&&g.setW(R,b[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=pm[u.magFilter]||rn,h.minFilter=pm[u.minFilter]||Ei,h.wrapS=mm[u.wrapS]||_i,h.wrapT=mm[u.wrapT]||_i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==zt&&h.minFilter!==rn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(f,p){t.parse(u,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new an(g);m.needsUpdate=!0,f(m)}),t.load(Yi.resolveURL(u,r.path),x,void 0,p)})})}let d=h.then(function(u){return c===!0&&o.revokeObjectURL(l),Pi(u,a),u.userData.mimeType=a.mimeType||xM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new vr,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new _r,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Is}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let d=i[dt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new pe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Rn),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Ct)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Pt);let h=r.alphaMode||Wu.OPAQUE;if(h===Wu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Wu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Qt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ce(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Qt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Qt){let d=r.emissiveFactor;o.emissive=new pe().setRGB(d[0],d[1],d[2],Rn)}return r.emissiveTexture!==void 0&&a!==Qt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Pi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Hs(i,d,r),d})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return gm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=gM(c),d=i[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=gm(new At,c,t),c.mode===Qn.TRIANGLE_STRIP?u=u.then(f=>Vu(f,eo)):c.mode===Qn.TRIANGLE_FAN&&(u=u.then(f=>Vu(f,Pr))),i[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?fM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,y=c[f];if(g.mode===Qn.TRIANGLES||g.mode===Qn.TRIANGLE_STRIP||g.mode===Qn.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&v?new Hi(x,y):new Xe(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Qn.LINES)m=new ma(x,y);else if(g.mode===Qn.LINE_STRIP)m=new As(x,y);else if(g.mode===Qn.LINE_LOOP)m=new ga(x,y);else if(g.mode===Qn.POINTS)m=new xa(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&mM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Pi(m,r),g.extensions&&Hs(i,m,g),t.assignFinalMaterial(m),d.push(m)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Hs(i,d[0],r),d[0];let u=new Bt;r.extensions&&Hs(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(Mc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let u=new Ve;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new pa(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let f=i.channels[d],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],p=d[2],x=d[3],g=d[4],m=[];for(let M=0,v=u.length;M<v;M++){let S=u[M],b=f[M],_=p[M],w=x[M],R=g[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let E=n._createAnimationTracks(S,b,_,w,R);if(E)for(let I=0;I<E.length;I++)m.push(E[I])}let y=new Ua(r,void 0,m);return Pi(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,_M)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,p=d[0];h.pivot=new U().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new gr:c.length>1?h=new Bt:c.length===1?h=c[0]:h=new Jt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Pi(h,r),r.extensions&&Hs(n,h,r),r.matrix!==void 0){let d=new Ve;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Bt;n.name&&(r.name=i.createUniqueName(n.name)),Pi(r,n),n.extensions&&Hs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){let u=l[h];u.parent!==null?r.add(um(u)):r.add(u)}let c=h=>{let d=new Map;for(let[u,f]of i.associations)(u instanceof In||u instanceof an)&&d.set(u,f);return h.traverse(u=>{let f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}hs[r.path]===hs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(hs[r.path]){case hs.weights:h=Wi;break;case hs.rotation:h=Xi;break;case hs.translation:case hs.scale:h=os;break;default:n.itemSize===1?h=Wi:h=os;break}let d=i.interpolation!==void 0?dM[i.interpolation]:bs,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+hs[r.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gd(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Xi?pd:Lc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vM(s,e,t){let n=e.attributes,i=new Vn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let h=gd(Or[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){let x=gd(Or[u.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Un;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function gm(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=md[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ut.workingColorSpace!==Rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Pi(s,e),vM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?pM(s,e.targets,t):s})}var _m=new V(0,1.735,-.125),yM=.085,Nc=-4.5,MM=`
#include <common>
#include <skinning_pars_vertex>
uniform float uTime,uMirrorX,uFlutter,uLift; uniform vec3 uSwing; uniform vec4 uF[4];
attribute float cloth,arm,skinp; attribute vec3 soft; varying vec2 vUv; varying vec3 vN,vW,vP; varying vec2 vA;
void main(){ vA=vec2(arm,skinp); vP=position;
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  vec3 n=normalize(objectNormal);
  mat4 sm=boneMatX*skinWeight.x+boneMatY*skinWeight.y+boneMatZ*skinWeight.z+boneMatW*skinWeight.w;
  vec3 sn=(sm*bindMatrix*vec4(soft,0.)).xyz; // shared across seams so cloth never tears
  vec4 sv=bindMatrix*vec4(position,1.);
  vec3 w=(boneMatX*sv*skinWeight.x+boneMatY*sv*skinWeight.y+boneMatZ*sv*skinWeight.z+boneMatW*sv*skinWeight.w).xyz;
  // Cloth: folds ripple, the hem lags behind the body, energy blows it about.
  float k=cloth;
  float r=sin(position.y*24.+position.x*17.+uTime*3.1)*.5+sin(position.z*31.-position.y*13.-uTime*(4.3+uFlutter*16.))*.5;
  w+=sn*r*k*(.007+uFlutter*.022)+uSwing*k;
  w.y+=uLift*k*(.05+.035*sin(uTime*21.+position.x*25.+position.z*19.));
  w+=sn*k*uLift*.05;
  for(int i=0;i<4;i++){ vec3 d=uF[i].xyz-w; float l=length(d);
    w+=d/max(l,.05)*clamp(uF[i].w*exp(-l*.9)*.09,-.09,.09)*k*(.75+.25*sin(uTime*24.+l*20.)); }
  vW=w; vN=n; vUv=uv;
  if(uMirrorX>-90.){ w.x=2.*uMirrorX-w.x; }
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,SM="uniform float uMirrorX; attribute float arm,skinp; varying vec2 vUv; varying vec3 vN,vW,vP; varying vec2 vA; void main(){ vA=vec2(arm,skinp); vP=position; vUv=uv; vN=mat3(modelMatrix)*normal; vec3 w=(modelMatrix*vec4(position,1.)).xyz; vW=w; if(uMirrorX>-90.) w.x=2.*uMirrorX-w.x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",bM=`
uniform sampler2D map,shade; uniform vec3 uSun,uCam,uAura; uniform float uMirrorX,uKeep; uniform vec4 uArm[2],uVoid; varying vec2 vUv; varying vec3 vN,vW,vP; varying vec2 vA; ${Ii} ${Dn}
void main(){
  // arms can be missing past a point: uArm = skin edge, cloth edge, glow of regrowth, on + bloodstain
  float ta=abs(vA.x),grow=0.,wet=0.;
  if(uKeep>0.){ if(ta<uKeep) discard; wet=exp(-(ta-uKeep)*30.); }
  else if(ta>.001){ vec4 A=vA.x>0.?uArm[1]:uArm[0]; if(A.w>.5){ float e=(vA.y>.5?A.x:A.y)+(n3(vP*150.)-.5)*(.003+A.z*.02)-ta; if(e<0.) discard; grow=exp(-e*42.)*A.z; wet=exp(-e*26.)*(A.w-1.); } }
  vec3 n=normalize(vN); vec3 cam=uCam; if(uMirrorX>-90.) cam.x=2.*uMirrorX-cam.x;
  vec3 v=normalize(cam-vW); if(dot(n,v)<0.) n=-n;
  float l=smoothstep(.02,.12,dot(n,uSun));
  vec3 c=mix(texture2D(shade,vUv).rgb*vec3(.86,.9,1.05),texture2D(map,vUv).rgb,l);
  if(wet>.01) c=mix(c,vec3(.30,.004,.012)*(.6+.4*l),smoothstep(.3,.5,wet+(n3(vP*70.)-.5)*.5));
  float rim=pow(1.-max(dot(n,v),0.),3.); float vd=uVoid.w*step(length(vW.xz-uVoid.xy),uVoid.z); c*=mix(vec3(1.),vec3(.62,.66,1.),vd); c+=vec3(.45,.6,1.)*rim*vd*.55;
  c+=vec3(.55,.7,.9)*rim*.16*(.4+l);
  vec3 e=energyLight(vW,n); c+=(c*1.6+.09)*e+e*rim*.5+uAura*rim+(vec3(.12,.5,1.)*1.5+vec3(.7)*grow)*grow;
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;function wM(s,e,t,n){let i=Math.abs(e);if(/Top/.test(s)){let r=i<.3?gt(1.16,.92,t)*.95:0,a=i>.2&&i<.55?Math.sin(Ae((i-.2)/.32)*Math.PI)*.4:0,o=i<.25&&t>1.1&&t<1.42?.2:0;return Math.max(r,a,o)}return/Bottom/.test(s)?.75*gt(.95,.5,t)*gt(.03,.2,t):/Hair/.test(s)?.55*gt(.09,.2,Math.hypot(e,t-1.72,n)):0}function TM(s){let e=s.attributes.position,t=s.attributes.normal,n=new Map,i=new Float32Array(e.count*3),r=a=>`${Math.round(e.getX(a)*2e3)},${Math.round(e.getY(a)*2e3)},${Math.round(e.getZ(a)*2e3)}`;for(let a=0;a<e.count;a++){let o=r(a),l=n.get(o)||new V;l.x+=t.getX(a),l.y+=t.getY(a),l.z+=t.getZ(a),n.set(o,l)}for(let a=0;a<e.count;a++){let o=n.get(r(a)),l=o.length()||1;i.set(l<.05?[0,0,0]:[o.x/l,o.y/l,o.z/l],a*3)}return new It(i,3)}var vm={open:{t:[.05,.1],f:[[.22,.3,.05],[.28,.34,0],[.34,.4,-.04],[.38,.46,-.1]]},point:{t:[.28,.95],f:[[-.13,-.12,0],[1.42,1.65,0],[1.46,1.65,0],[1.46,1.6,0]]},cross:{t:[.42,1],f:[[.06,.1,-.2],[-.16,-.02,.2],[1.46,1.65,0],[1.46,1.6,0]]},two:{t:[.28,1],f:[[-.13,-.13,-.03],[-.14,-.13,.03],[1.46,1.65,0],[1.46,1.6,0]]},fist:{t:[.3,.9],f:[[1.36,1.7,0],[1.42,1.7,0],[1.46,1.65,0],[1.46,1.6,0]]},grab:{t:[-.1,.25],f:[[.42,.55,.12],[.46,.6,.02],[.5,.62,-.08],[.55,.66,-.18]]},palm:{t:[-.35,-.1],f:[[-.16,-.12,.16],[-.16,-.12,.04],[-.14,-.1,-.08],[-.12,-.08,-.2]]},pray:{t:[.05,.05],f:[[-.14,-.12,0],[-.15,-.12,0],[-.14,-.1,0],[-.12,-.08,0]]},flick:{t:[.42,.55],f:[[.3,.45,.06],[1.02,1.42,0],[.5,.6,-.05],[.36,.45,-.14]]},flicked:{t:[-.05,.1],f:[[.12,.2,.1],[-.24,-.16,0],[.3,.4,-.06],[.24,.3,-.16]]},cup:{t:[-.05,.2],f:[[.18,.3,.12],[.22,.34,.03],[.28,.38,-.07],[.34,.42,-.18]]}},Yb=new Ve,EM=new Ve,Dc=new V,ym=new V,Fc=new V,Vs=new V,_d=new V,oo=new Vt,Mm=new Vt;function Uc(s,e,t){return Dc.copy(s).normalize(),Fc.crossVectors(Dc,e).normalize(),ym.crossVectors(Fc,Dc),t.setFromRotationMatrix(EM.makeBasis(Dc,ym,Fc))}var Oc=class s{static async load(e){let t=new Ls,n=c=>t.loadAsync(`assets/shade_${c}.png`).then(h=>(h.flipY=!1,h.colorSpace=Ct,h)),[i,r,a,o,l]=await Promise.all([new Ic().loadAsync("assets/gojo.glb"),...["Accessory","Bottom","Hair","Top"].map(n)]);return new s(e,i.scene,{Accessory:r,Bottom:a,Hair:o,Top:l})}constructor(e,t,n){this.root=t,e.add(t),t.updateMatrixWorld(!0),this.bones={},this.rest={},this.head=[],this.mirror=[],this.uni={uSwing:{value:new V},uFlutter:{value:0},uLift:{value:0},uCam:{value:new V},uAura:{value:new V},uSun:{value:Zi},uArm:{value:[new je(9,9,0,0),new je(9,9,0,0)]},uKeep:{value:0}},this.mirrorX=Nc;let i=[];t.traverse(r=>{r.isBone&&(this.bones[r.name]=r,this.rest[r.name]={p:r.getWorldPosition(new V),q:r.getWorldQuaternion(new Vt),l:r.quaternion.clone()}),r.isSkinnedMesh&&i.push(r)});for(let r of i){let a=r.material,o=Object.keys(n).find(u=>a.name.includes(u)),l=r.geometry.attributes.position,c=new Float32Array(l.count);for(let u=0;u<l.count;u++)c[u]=/Shoe/.test(r.name+r.parent.name)?0:wM(a.name,l.getX(u),l.getY(u),l.getZ(u));r.geometry.setAttribute("cloth",new It(c,1)),r.geometry.setAttribute("soft",TM(r.geometry)),/Top/.test(a.name)&&this._arms(r,a);let h=(u,f)=>new bt({vertexShader:MM,fragmentShader:bM,side:Pt,...f,uniforms:{...vt,...this.uni,map:{value:a.map},shade:{value:n[o]},uMirrorX:{value:u}}});r===this.top&&(this.loose=(u,f)=>{let p=h(f?Nc:-100,f?{stencilWrite:!0,stencilRef:1,stencilFunc:Lr}:{});return p.vertexShader=SM,p.uniforms.uKeep={value:u},p}),r.material=h(-100),r.frustumCulled=!1,/Accessory|Hair/.test(a.name)&&this.head.push(r);let d=new Hi(r.geometry,h(Nc,{stencilWrite:!0,stencilRef:1,stencilFunc:Lr}));d.bind(r.skeleton,r.bindMatrix),d.frustumCulled=!1,d.renderOrder=6,d.matrixAutoUpdate=!1,e.add(d),this.mirror.push(d)}this._buildMirror(e),this.scale=1,this.yaw=0,this.hips=new V,this.lastHips=null,this.vel=new V,this.swing=new V,this.swingV=new V,this.time=0,this.feet=["Left","Right"].map(r=>({pos:this.rest[`bone_${r}Ankle`].p.clone(),yaw:0,t:1,from:new V,fromYaw:0,dur:.22})),this.fingers=[0,1].map(()=>Array.from({length:14},()=>({x:0,v:0}))),this.palm=[new V,new V],this.tip=[new V,new V],this.fdir=[new V,new V],this._handBasis()}_arms(e,t){this.top=e;let n=e.geometry,i=n.attributes.position,r=i.count,a=new Float32Array(r),o=new Float32Array(r),l=e.skeleton.bones.map(E=>E.name),c=n.attributes.skinIndex,h=n.attributes.skinWeight;["Left","Right"].forEach((E,I)=>{let F=this.rest[`bone_${E}Arm`].p,L=this.rest[`bone_${E}Hand`].p.clone().sub(F).normalize(),N=l.map(G=>new RegExp(`^bone_${E}(Arm|ForeArm|Hand|_Finger|_Weapon)`).test(G)),k=l.map(G=>new RegExp(`^bone_${E}(Hand|_Finger|_Weapon)`).test(G));for(let G=0;G<r;G++){let z=0;for(let D=0;D<4;D++)N[c.getComponent(G,D)]&&(z+=h.getComponent(G,D));z>.3&&(a[G]=(I?1:-1)*Math.max(.0011,Vs.fromBufferAttribute(i,G).sub(F).dot(L))*gt(.3,.6,z))}});let d=Int32Array.from({length:r},(E,I)=>I),u=E=>{for(;d[E]!==E;)E=d[E]=d[d[E]];return E},f=new Map,p=n.index;for(let E=0;E<r;E++){let I=[i.getX(E),i.getY(E),i.getZ(E)].map(F=>Math.round(F*5e3)).join();f.has(I)?d[u(E)]=u(f.get(I)):f.set(I,E)}for(let E=0;E<p.count;E+=3){let I=u(p.getX(E));d[u(p.getX(E+1))]=I,d[u(p.getX(E+2))]=I}let x=0,g=0;for(let E=0;E<r;E++)a[E]<a[x]&&(x=E),a[E]>a[g]&&(g=E);let m=u(x),y=u(g),M=[0,0,0],v=0,S=t.map.image,b=document.createElement("canvas");b.width=b.height=128;let _=b.getContext("2d",{willReadFrequently:!0});_.drawImage(S,0,0,128,128);let w=_.getImageData(0,0,128,128).data,R=n.attributes.uv;for(let E=0;E<r;E++)if(u(E)===m||u(E)===y){o[E]=1;let I=(Ae(Math.floor(R.getY(E)*128),0,127)*128+Ae(Math.floor(R.getX(E)*128),0,127))*4;for(let F=0;F<3;F++)M[F]+=w[I+F];v++}this.skinTone=new pe().setRGB(...M.map(E=>E/v/255),Ct),n.setAttribute("arm",new It(a,1)),n.setAttribute("skinp",new It(o,1))}_buildMirror(e){let i=new Bt;i.position.set(Nc,2.5/2+.05,2.2),i.rotation.y=Math.PI/2;let r=new Xe(new Pn(2.4,2.5),new Qt({colorWrite:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilZPass:gu}));r.renderOrder=5;let a=new Xe(new Pn(2.4,2.5),new Qt({color:12575999,transparent:!0,opacity:.1,depthWrite:!1}));a.renderOrder=8,a.position.z=.005,i.add(r,a);let o=new Qt({color:13214298});for(let[l,c,h,d]of[[2.4+.2,.1,0,2.5/2+.05],[2.4+.2,.1,0,-2.5/2-.05],[.1,2.5,-2.4/2-.05,0],[.1,2.5,2.4/2+.05,0]]){let u=new Xe(new mn(l,c,.08),o);u.position.set(h,d,0),i.add(u)}e.add(i),this.mirrorG=i}_handBasis(){this.hand=["Left","Right"].map((e,t)=>{let n=p=>this.rest[`bone_${e}${p}`].p,i=p=>this.rest[`bone_${e}_Finger${p}`],r=i("21").p.clone().sub(n("Hand")).normalize(),a=i("11").p.clone().sub(i("41").p).normalize();a.addScaledVector(r,-a.dot(r)).normalize();let o=t===0?new V().crossVectors(r,a):new V().crossVectors(a,r),l=Uc(r,a,new Vt).invert(),c=new V().crossVectors(r,o).normalize(),h=(p,x)=>x.clone().applyQuaternion(i(p).q.clone().invert()).normalize(),d=i("02").p.clone().sub(i("01").p).normalize(),u=new V().crossVectors(d,o.clone().addScaledVector(a,-.75).addScaledVector(r,.35).normalize()).normalize(),f=[1,2,3,4].map(p=>({a:`bone_${e}_Finger${p}1`,b:`bone_${e}_Finger${p}2`,ca:h(p+"1",c),cb:h(p+"2",c),sp:h(p+"1",o.clone().multiplyScalar(t===0?1:-1))}));return{s:e,f:r,t:a,palm:o,inv:l,fr:f,th:{a:`bone_${e}_Finger01`,b:`bone_${e}_Finger02`,ca:h("01",u),cb:h("02",new V().crossVectors(o,a.clone().negate()).addScaledVector(u,.45).normalize())}}})}fit(e){this.scale=Ae(e/_m.y,.62,1.2),this.root.scale.setScalar(this.scale)}setWorld(e,t,n){let i=this.bones[e];n&&i.position.copy(i.parent.worldToLocal(_d.copy(n))),i.quaternion.copy(i.parent.getWorldQuaternion(Mm).invert().multiply(t)),i.updateMatrixWorld(!0)}limb(e,t,n,i,r,a,o,l){let c=this.rest,h=this.scale,d=c[e].p,u=c[t].p,f=c[n].p,p=this.bones[e].getWorldPosition(new V),x=d.distanceTo(u)*h,g=u.distanceTo(f)*h,m=i.clone().sub(p),y=m.length()||.001;m.divideScalar(y);let M=Ae(y,Math.abs(x-g)+.01,(x+g)*.999),v=Ae((x*x+M*M-g*g)/(2*x*M),-1,1),S=r.clone().addScaledVector(m,-r.dot(m)).normalize(),b=p.clone().addScaledVector(m,v*x).addScaledVector(S,Math.sqrt(1-v*v)*x),_=p.clone().addScaledVector(m,M),w=b.clone().sub(p),R=_.sub(b),E=new V().crossVectors(m,S),I=f.clone().sub(d).normalize(),F=new V().crossVectors(I,a).normalize(),L=(z,D)=>Uc(D,new V().crossVectors(E,D),new Vt).multiply(Uc(z,new V().crossVectors(F,z),new Vt).invert()),N=L(u.clone().sub(d),w),k=f.clone().sub(u),G=L(k,R);if(this.setWorld(e,N.clone().multiply(c[e].q)),l){let z=l.clone().multiply(G.clone().invert());z.w<0&&z.set(-z.x,-z.y,-z.z,-z.w);let D=R.clone().normalize(),H=2*Math.atan2(z.x*D.x+z.y*D.y+z.z*D.z,z.w);G.premultiply(oo.setFromAxisAngle(D,Ae(H,-2.4,2.4)*.5))}this.setWorld(t,G.clone().multiply(c[t].q))}poseFingers(e,t,n){let i=vm[t.pose]||vm.open,r=this.hand[e],a=this.fingers[e],o=t.charge||0,l=[...i.t,...i.f.flat()];for(let h=0;h<14;h++){let d=a[h],u=h<2?0:1+Math.floor((h-2)/3),f=l[h];f+=Math.sin(this.time*1.3+h*1.9+e*2)*.022,o>0&&(f+=Math.sin(this.time*47+h*2.3)*.035*o*o),t.pose==="cup"&&(f+=Math.sin(this.time*7-u*.9)*.1*(h%3===2?1:.4));let p=26-u*3.2,x=Math.min(n,1/45);d.v+=((f-d.x)*p*p-d.v*1.5*p)*x,d.x+=d.v*x}let c=(h,d)=>this.bones[h].quaternion.copy(this.rest[h].l).multiply(d);c(r.th.a,oo.setFromAxisAngle(r.th.ca,a[0].x)),c(r.th.b,oo.setFromAxisAngle(r.th.cb,a[1].x)),r.fr.forEach((h,d)=>{let u=2+d*3;c(h.a,oo.setFromAxisAngle(h.sp,a[u+2].x).multiply(Mm.setFromAxisAngle(h.ca,a[u].x))),c(h.b,oo.setFromAxisAngle(h.cb,a[u+1].x))}),this.bones[`bone_${r.s}Hand`].updateMatrixWorld(!0)}update(e,t,n,i){this.time+=e;let r=this.scale,{head:a}=t,o=new V(0,0,-1).applyQuaternion(a.q),l=Math.asin(Ae(o.y,-1,1));Math.abs(o.y)>.9&&o.set(0,Math.sign(o.y)*-1,0).applyQuaternion(a.q).setY(0);let c=Math.atan2(-o.x,-o.z),h=R=>Math.atan2(Math.sin(R),Math.cos(R)),d=h(c-this.yaw);Math.abs(d)>1.6&&(this.yaw+=d-Math.sign(d)*1.6),this.yaw+=h(c-this.yaw)*yt(3+Math.abs(d)*5,e);let u=new Vt().setFromAxisAngle(new V(0,1,0),this.yaw),f=this.rest.bone_Neck.p,p=this.rest.bone_Hips.p,x=a.q.clone(),g=f.clone().sub(_m).multiplyScalar(r).applyQuaternion(x).add(a.p),m=Ae(1-g.y/(f.y*r),0,.8),y=Ae(m*1.5+Math.max(0,-l-.5)*.25,0,1.1)+Math.sin(this.time*1.7)*.006,M=u.clone().multiply(new Vt().setFromAxisAngle(new V(1,0,0),-y)),v=M.clone().multiply(new Vt().setFromAxisAngle(new V(0,1,0),Ae(h(c-this.yaw),-.6,.6)*.4));this.hips.copy(g).sub(f.clone().sub(p).multiplyScalar(r).applyQuaternion(M)),this.lastHips?this.vel.lerp(Vs.copy(this.hips).sub(this.lastHips).divideScalar(Math.max(e,.001)).clampLength(0,8),yt(12,e)):this.lastHips=new V,this.lastHips.distanceTo(this.hips)>1.2&&(this.feet.forEach(R=>{R.t=1,R.pos.copy(this.hips)}),this.vel.set(0,0,0)),this.lastHips.copy(this.hips),this.setWorld("bone_Hips",u.clone().multiply(new Vt().setFromAxisAngle(new V(1,0,0),-y*.5)).multiply(this.rest.bone_Hips.q),this.hips);let S=this.rest.bone_Spine.p.clone().sub(p).multiplyScalar(r).applyQuaternion(M).add(this.hips);this.setWorld("bone_Spine",M.clone().multiply(this.rest.bone_Spine.q),S),this.setWorld("bone_Spine1",v.clone().multiply(this.rest.bone_Spine1.q)),this.setWorld("bone_Neck",v.clone().slerp(x,.5).multiply(this.rest.bone_Neck.q),g),this.setWorld("bone_Head",x.clone().multiply(this.rest.bone_Head.q)),t.hands.forEach((R,E)=>{let I=this.hand[E],F=E===0?-1:1,L=new V(0,-1,0).applyQuaternion(R.q),N=new V(0,0,-1).applyQuaternion(R.q),k=(R.charge||0)**2*.0035,z=R.p.clone().add(Vs.set(Math.sin(this.time*71),Math.sin(this.time*83),Math.sin(this.time*67)).multiplyScalar(k)).addScaledVector(L,-yM*r),D=Uc(L,N,new Vt).multiply(I.inv),H=this.rest[`bone_${I.s}Arm`].p.clone().sub(f).multiplyScalar(r).applyQuaternion(v).add(g),K=Ae((z.y-H.y)/(.5*r)+.2,0,1),se=new Vt().setFromAxisAngle(new V(0,0,1),F*K*.32);this.setWorld(`bone_${I.s}Clav`,v.clone().multiply(se).multiply(this.rest[`bone_${I.s}Clav`].q));let he=new V(F*.45,-.75,.55).applyQuaternion(v);this.limb(`bone_${I.s}Arm`,`bone_${I.s}ForeArm`,`bone_${I.s}Hand`,z,he,new V(0,0,1),v,D),this.setWorld(`bone_${I.s}Hand`,D.clone().multiply(this.rest[`bone_${I.s}Hand`].q),z),this.poseFingers(E,R,e);let ze=E===0?1:-1;this.palm[E].set(ze*.075,-.02,0).multiplyScalar(r).applyQuaternion(R.q).add(R.p),this.fdir[E].copy(L);let Y=xe=>this.bones[`bone_${I.s}_Finger${xe}`],le=Y("11").getWorldPosition(Vs).add(Y("21").getWorldPosition(_d)).multiplyScalar(.5).clone();this.tip[E].copy(Y("12").getWorldPosition(Vs)).add(Y("22").getWorldPosition(_d)).multiplyScalar(.5),this.tip[E].addScaledVector(le.sub(this.tip[E]),-1.15)});let b=Math.hypot(this.vel.x,this.vel.z);this.feet.forEach((R,E)=>{let I=E===0?"Left":"Right",F=E===0?-1:1,L=this.rest[`bone_${I}Ankle`].p,N=new V(L.x*.92,0,L.z*.5).multiplyScalar(r).applyQuaternion(u).add(Vs.set(this.hips.x,0,this.hips.z));N.x+=this.vel.x*.13,N.z+=this.vel.z*.13;let k=this.feet[1-E],G=Math.hypot(N.x-R.pos.x,N.z-R.pos.z),z=Math.abs(h(this.yaw-R.yaw));R.t>=1&&k.t>=.5&&(G>kt(.16,.3,Ae(b/3))||z>.6)&&(R.t=0,R.from.copy(R.pos),R.fromYaw=R.yaw,R.dur=kt(.3,.17,Ae(b/3)));let D=0;if(R.t<1){R.t=Math.min(1,R.t+e/R.dur);let he=gt(0,1,R.t);R.pos.lerpVectors(R.from,N,he),R.yaw=R.fromYaw+h(this.yaw-R.fromYaw)*he,D=Math.sin(R.t*Math.PI)}let K=new Vt().setFromAxisAngle(new V(0,1,0),R.yaw-F*.12).clone().multiply(new Vt().setFromAxisAngle(new V(1,0,0),-D*.35)),se=new V(R.pos.x,(L.y+D*.11)*r,R.pos.z);this.limb(`bone_${I}LegUpper`,`bone_${I}Leg`,`bone_${I}Ankle`,se,new V(F*.18,0,-1).applyQuaternion(u),new V(0,0,-1),u),this.setWorld(`bone_${I}Ankle`,K.multiply(this.rest[`bone_${I}Ankle`].q),se)});let _=Vs.copy(this.vel).multiplyScalar(-.035).clampLength(0,.1);_.y*=.5;let w=Math.min(e,1/45);this.swingV.addScaledVector(Fc.copy(_).sub(this.swing),130*w).multiplyScalar(Math.exp(-7*w)),this.swing.addScaledVector(this.swingV,w),this.uni.uSwing.value.copy(this.swing),this.uni.uFlutter.value=kt(this.uni.uFlutter.value,Ae(n.flutter+b*.18),yt(6,e)),this.uni.uLift.value=kt(this.uni.uLift.value,n.lift,yt(5,e)),this.uni.uAura.value.lerp(n.aura,yt(8,e)),this.uni.uCam.value.copy(i),this.root.updateMatrixWorld(!0)}showHead(e){for(let t of this.head)t.visible=e}};var Br={head:[0,1.66,0],neck:[0,1.43,0],pel:[0,.93,0],shL:[-.21,1.38,0],shR:[.21,1.38,0],elL:[-.46,1.3,.02],elR:[.46,1.3,.02],haL:[-.7,1.24,.05],haR:[.7,1.24,.05],hiL:[-.12,.9,0],hiR:[.12,.9,0],knL:[-.15,.5,.03],knR:[.15,.5,.03],ftL:[-.17,.08,0],ftR:[.17,.08,0],bk:[0,1.15,-.13]},AM={head:.15,neck:.1,pel:.14,bk:.06,shL:.1,shR:.1,hiL:.1,hiR:.1},RM=`head-neck head-shL head-shR neck-shL neck-shR shL-shR neck-pel shL-hiL shR-hiR shL-hiR shR-hiL shL-pel shR-pel hiL-hiR hiL-pel hiR-pel
 bk-neck bk-pel bk-shL bk-shR bk-hiL bk-hiR head-bk shL-elL elL-haL shR-elR elR-haR hiL-knL knL-ftL hiR-knR knR-ftR`.split(/\s+/),CM=[["head","pel",.55],["hiL","ftL",.45],["hiR","ftR",.45],["shL","haL",.25],["shR","haR",.25],["knL","knR",.16],["ftL","ftR",.18]],Ws=Object.keys(Br),gn=Object.fromEntries(Ws.map((s,e)=>[s,e]));function vd(s){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t.fillStyle="#c9a66b",t.fillRect(0,0,256,256);for(let i=0;i<256;i+=4)t.fillStyle=`rgba(90,60,25,${Z(.05,.22)})`,t.fillRect(0,i,256,1.5),t.fillStyle=`rgba(255,235,180,${Z(.03,.16)})`,t.fillRect(i,0,1.5,256);if(s)for(let[i,r]of[[60,"#b8322a"],[43,"#efe3c8"],[27,"#b8322a"],[11,"#efe3c8"]]){t.fillStyle=r;for(let a of[0,256])t.beginPath(),t.ellipse(a,112,i*.6,i*.42,0,0,7),t.fill()}let n=new Mi(e);return n.colorSpace=Ct,n}var Bc=class{constructor(e,t){this.home=t.clone(),this.face=0,this.hit={value:0},this.hitC={value:new V(1,1,1)},this.p=Ws.map(f=>new V(...Br[f]).add(t)),this.o=this.p.map(f=>f.clone()),this.f=this.p.map(()=>new V),this.r=Ws.map(f=>AM[f]||.065),this.s=RM.filter(Boolean).map(f=>{let[p,x]=f.split("-").map(g=>gn[g]);return[p,x,this.p[p].distanceTo(this.p[x])]}),this.max=1e3,this.hp=1e3,this.dead=!1,this.gone=!1,this.deadT=0,this.wait=!1,this.state="stand",this.stiff=1,this.rest=0,this.acc=0,this.base=t.clone(),this.center=new V,this.onLand=null;let n=(f,p=16777215)=>new bt({uniforms:{...vt,map:{value:f},uCol:{value:new pe(p)},uHit:this.hit,uHitC:this.hitC,uSun:{value:Zi}},vertexShader:"varying vec2 vUv; varying vec3 vN,vW; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:`varying vec2 vUv; varying vec3 vN,vW; uniform sampler2D map; uniform vec3 uCol,uSun,uHitC; uniform float uHit; uniform vec4 uVoid; ${Ii}
      void main(){ vec3 n=normalize(vN); float l=smoothstep(-.02,.1,dot(n,uSun)); vec3 c=texture2D(map,vUv).rgb*uCol*mix(vec3(.45,.48,.62),vec3(1.05),l);
        float rim=pow(1.-max(dot(n,normalize(cameraPosition-vW)),0.),2.5);
        float vd=uVoid.w*step(length(vW.xz-uVoid.xy),uVoid.z); c*=mix(vec3(1.),vec3(.6,.64,.95),vd); c+=vec3(.45,.6,1.)*rim*vd*.6;
        c+=(c*1.8+.08)*energyLight(vW,n); c=mix(c,uHitC*1.3,clamp(uHit*(.25+rim),0.,1.)); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),i=n(vd(!1)),r=n(vd(!0)),a=n(vd(!1),7227944);this.parts=[];let o=(f,p,x,g,m=i,y=1)=>{let M=this.p[gn[f]].distanceTo(this.p[gn[p]]),v=[new ce(0,-M/2-x)];for(let b=1;b<=5;b++){let _=b/5*Math.PI/2;v.push(new ce(Math.sin(_)*x,-M/2-Math.cos(_)*x))}for(let b=0;b<=5;b++){let _=b/5*Math.PI/2;v.push(new ce(Math.cos(_)*g,M/2+Math.sin(_)*g))}let S=new Xe(new La(v,16),m);S.scale.z=y,S.frustumCulled=!1,e.add(S),this.parts.push([S,gn[f],gn[p]]);for(let b of[-.5,.5])if(x<.1){let _=new Xe(new Cs((b<0?x:g)*1.02,.012,5,14).rotateX(Math.PI/2),a);_.position.y=b*M*.82,S.add(_)}return S},l=o("pel","neck",.16,.19,r,.72);for(let f of[-.2,-.05]){let p=new Xe(new Cs(.178,.014,6,24).rotateX(Math.PI/2),a);p.position.y=f,l.add(p)}o("shL","elL",.075,.065),o("elL","haL",.065,.075),o("shR","elR",.075,.065),o("elR","haR",.065,.075),o("hiL","knL",.095,.075),o("knL","ftL",.075,.085),o("hiR","knR",.095,.075),o("knR","ftR",.075,.085);let c=new Xe(new Zn(.15,20,16),i);c.scale.y=1.12,c.frustumCulled=!1,e.add(c),this.head=c;let h=new Qt({color:2824976});for(let f of[-.055,.055])for(let p of[-.78,.78]){let x=new Xe(new mn(.058,.012,.012),h);x.position.set(f,.02,.137),x.rotation.z=p,c.add(x)}let d=new Xe(new mn(.075,.01,.012),h);d.position.set(0,-.055,.14),c.add(d);let u=new Xe(new Cs(.105,.016,6,20).rotateX(Math.PI/2),a);u.position.y=-.125,c.add(u)}attract(e,t,n,i=.5){if(this.gone)return 0;let r=new V,a=0;return this.p.forEach((o,l)=>{r.copy(e).sub(o);let c=r.length();if(c>n)return;let h=t*(1-c/n)**.6;if(a=Math.max(a,Math.abs(h)),r.divideScalar(Math.max(c,.05)),t>0&&c<i){let d=Gs.copy(o).sub(this.o[l]).multiplyScalar(120);this.f[l].addScaledVector(r,h*c/i).addScaledVector(d,-5).add(xn.set(-r.z,.15,r.x).multiplyScalar(h*.5))}else this.f[l].addScaledVector(r,h);t>0&&(this.f[l].y+=6*(1-c/n))}),a>7&&this.knock(),a}blast(e,t,n,i){if(this.gone)return 0;let r=new V().copy(this.center).sub(e),a=r.length();if(a>n)return 0;r.normalize();let o=i?.65+.75*Math.max(0,r.dot(i)):1,l=t*o*(1-a/n)**.7;return l<1.2?0:(this.knock(),this.p.forEach((c,h)=>{let d=Gs.copy(c).sub(e).normalize().lerp(r,.6).multiplyScalar(l*Z(.82,1.18));d.y+=l*.38,this.o[h].addScaledVector(d,-1/120)}),l)}flash(e,t=1){this.hitC.value.set(e.r**2,e.g**2,e.b**2),this.hit.value=Math.max(this.hit.value,t)}knock(){this.state="down",this.stiff=0,this.rest=0,this.pin=null}near(e){if(this.gone)return{d:9,k:0};let t=9,n=0;for(let[i,r]of this.s){let a=this.p[i];xn.copy(this.p[r]).sub(a);let o=Ae(Gs.copy(e).sub(a).dot(xn)/(xn.lengthSq()||1)),l=Gs.copy(a).addScaledVector(xn,o).distanceTo(e)-Math.max(this.r[i],this.r[r])*.6;l<t&&(t=l,n=o<.5?i:r)}return{d:Math.max(0,t),k:n}}grab(e,t){this.state="held",this.stiff=.3,this.pin={k:e,p:t.clone()}}release(){this.pin&&this.knock()}hurt(e){return this.dead||(this.hp=Math.max(0,this.hp-e),this.hp>0)?!1:(this.dead=!0,this.deadT=0,this.knock(),!0)}show(e){this.gone=!e;for(let[t]of this.parts)t.visible=e;this.head.visible=e}shove(e,t,n){this.p.forEach((i,r)=>{this.o[r].addScaledVector(t,-n*Ae(1.2-i.distanceTo(e))/120)})}launch(e,t){this.knock(),this.p.forEach((n,i)=>{this.o[i].copy(n).addScaledVector(e,-t*Z(.88,1.12)/120)})}carry(e,t,n,i){if(this.center.distanceTo(e)>n)return;this.knock();let r=1-Math.exp(-14*i);this.p.forEach((a,o)=>{Gs.copy(a).sub(this.o[o]).multiplyScalar(120).lerp(xn.copy(e).sub(a).multiplyScalar(5).add(t),r),this.o[o].copy(a).addScaledVector(Gs,-1/120)})}step(e){let{p:t,o:n,f:i}=this,r=this.state==="down",a=0;for(let l=0;l<t.length;l++){let c=Gs.copy(t[l]).sub(n[l]).multiplyScalar(.9985);c.length()>.5&&c.setLength(.5),n[l].copy(t[l]),t[l].add(c).addScaledVector(i[l],e*e),this.stiff<.5&&(t[l].y-=9.8*e*e);for(let h of["x","z"]){let d=Lt-.25;if(Math.abs(t[l][h])>d){let u=(t[l][h]-n[l][h])*120;t[l][h]=Math.sign(t[l][h])*d,n[l][h]=t[l][h]+u*.3/120,Math.abs(u)>7&&this.onWall&&this.onWall(t[l],h,Math.abs(u))}}a+=c.length()}if(this.stiff>0){let l=Math.cos(this.face),c=Math.sin(this.face),h=this.state==="stand"?.09:this.stiff*.06;Ws.forEach((d,u)=>{let[f,p,x]=Br[d];xn.set(f*l+x*c,p,-f*c+x*l).add(this.base).sub(t[u]),t[u].addScaledVector(xn,h),n[u].addScaledVector(xn,h*.82)})}let o=this.pin;o&&n[o.k].copy(t[o.k]);for(let l=0;l<7;l++){o&&t[o.k].lerp(o.p,l?.5:Ae(18*e*2));for(let[c,h,d]of this.s){xn.copy(t[h]).sub(t[c]);let u=xn.length()||.001,f=(u-d)/u*.5;t[c].addScaledVector(xn,f),t[h].addScaledVector(xn,-f)}for(let[c,h,d]of CM){let u=t[gn[c]],f=t[gn[h]];xn.copy(f).sub(u);let p=xn.length()||.001;if(p<d){let x=(p-d)/p*.5;u.addScaledVector(xn,x),f.addScaledVector(xn,-x)}}for(let c=0;c<t.length;c++){let h=this.r[c];if(t[c].y<h&&t[c].y>-.5&&Math.abs(t[c].x)<Lt&&Math.abs(t[c].z)<Lt){let d=n[c].y-t[c].y;l===0&&d>.03&&this.onLand&&this.onLand(t[c],d*120),t[c].y=h,l===0&&(n[c].y=h-Math.min(0,-d)*-.25,n[c].x+=(t[c].x-n[c].x)*.22,n[c].z+=(t[c].z-n[c].z)*.22)}}}return a/t.length/e}update(e,t){this.acc=this.frozen?0:Math.min(this.acc+e,.05);let n=0;for(;this.acc>=1/120;)n=this.step(1/120),this.acc-=1/120,this._sp=n;if(this.f.forEach(c=>c.set(0,0,0)),this.pin){let[c,h,d]=Br[Ws[this.pin.k]],u=Math.atan2(t.x-this.p[gn.pel].x,t.z-this.p[gn.pel].z);this.face+=Math.atan2(Math.sin(u-this.face),Math.cos(u-this.face))*Math.min(1,e*6);let f=Math.cos(this.face),p=Math.sin(this.face);this.base.set(this.pin.p.x-c*f-d*p,Math.max(0,this.pin.p.y-h),this.pin.p.z+c*p-d*f)}if(this.center.set(0,0,0),this.p.forEach(c=>this.center.add(c)),this.center.divideScalar(this.p.length),this.hit.value*=Math.exp(-4.5*e),this.dead)this.deadT+=e,this.wait&&(this.deadT=Math.min(this.deadT,2)),!this.gone&&this.deadT>2.8&&(this.show(!1),this.onGone&&this.onGone()),this.deadT>5.5&&(this.dead=!1,this.hp=this.max,this.show(!0),this.onReturn&&this.onReturn());else if(this.frozen)this.rest=0;else if(this.state==="down"){if(this.rest=(this._sp||0)<.5?this.rest+e:0,this.rest>1.1&&!this.dead&&Math.hypot(this.center.x-t.x,this.center.z-t.z)>9&&this.onReturn)this.onReturn();else if(this.rest>1.3){let c=this.p[gn.pel];this.state="rise",this.stiff=.01,this.base.set(Ae(c.x,-Lt+1,Lt-1),0,Ae(c.z,-Lt+1,Lt-1)),this.face=Math.atan2(t.x-this.base.x,t.z-this.base.z)}}else this.state==="rise"&&(this.stiff=Math.min(1,this.stiff+e*.75),this.stiff>=1&&(this.state="stand"));(this.center.y<-9||!isFinite(this.center.y))&&this.reset();let i=new V,r=new V,a=new V,o=new Ve,l=i.copy(this.p[gn.shR]).sub(this.p[gn.shL]).normalize().clone();for(let[c,h,d]of this.parts)r.copy(this.p[d]).sub(this.p[h]).normalize(),a.crossVectors(l,r),a.lengthSq()<.01&&a.copy(this.p[gn.neck]).sub(this.p[gn.bk]),a.addScaledVector(r,-a.dot(r)).normalize(),i.crossVectors(r,a),c.quaternion.setFromRotationMatrix(o.makeBasis(i,r,a)),c.position.copy(this.p[h]).add(this.p[d]).multiplyScalar(.5);r.copy(this.p[gn.head]).sub(this.p[gn.neck]).normalize(),a.crossVectors(l,r).normalize(),i.crossVectors(r,a),this.head.quaternion.setFromRotationMatrix(o.makeBasis(i,r,a)),this.head.position.copy(this.p[gn.head])}place(e,t,n){let i=this.hp;this.reset(),this.hp=i,this.base.set(e,0,t),this.face=n;let r=Math.cos(n),a=Math.sin(n);Ws.forEach((o,l)=>{let[c,h,d]=Br[o];this.p[l].set(c*r+d*a+e,h,-c*a+d*r+t),this.o[l].copy(this.p[l])})}reset(){this.dead=!1,this.hp=this.max,this.show(!0),this.base.copy(this.home),this.face=0,Ws.forEach((e,t)=>{this.p[t].set(...Br[e]).add(this.home),this.o[t].copy(this.p[t])}),this.state="stand",this.stiff=1,this.pin=null}},Gs=new V,xn=new V;var ye=new pe(.1,.42,1),qe=new pe(1,.07,.05),Nt=new pe(1,1,1),co={transparent:!0,depthWrite:!1,blending:Ga,blendSrc:Wa,blendDst:Rr},Tm=s=>{let e=s.lastIndexOf("}");return s.slice(0,e)+" vec3 g_=min(gl_FragColor.rgb,vec3(1.)); gl_FragColor=vec4(g_,clamp(max(g_.r,max(g_.g,g_.b))*.88,0.,1.)); }"},Sm=1900,kc=class{constructor(e){let t=new Fs;t.setAttribute("position",new st([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let n=(r,a)=>{let o=new Gn(new Float32Array(Sm*a),a);return o.setUsage(Mu),t.setAttribute(r,o),o};this.aP=n("iP",4),this.aV=n("iV",4),this.aC=n("iC",4),this.aS=n("iS",2),this.g=t,this.list=[];let i=new Xe(t,new bt({transparent:!0,depthWrite:!1,blending:Ga,blendSrc:Wa,blendDst:Rr,vertexShader:`attribute vec4 iP,iV,iC; attribute vec2 iS; varying vec2 vQ,vS; varying vec4 vC; varying float vK;
      void main(){ vQ=position.xy; vS=iS; vC=iC; vK=iV.w; vec4 c=viewMatrix*vec4(iP.xyz,1.); if(vK>2.5&&vK<3.5&&iP.w>.05) vC.a*=smoothstep(.25,1.3,-c.z); /* big flames thin out up close */ vec3 v=(viewMatrix*vec4(iV.xyz,0.)).xyz;
        float l=length(v.xy); vec2 ax=l>.0001?v.xy/l:vec2(1.,0.); float st=min(length(v),1.2);
        c.xy+=ax*position.x*(iP.w+st)+vec2(-ax.y,ax.x)*position.y*iP.w; gl_Position=projectionMatrix*c; }`,fragmentShader:`varying vec2 vQ,vS; varying vec4 vC; varying float vK; ${Dn}
      void main(){ float r=length(vQ); float a;
        if(vK<.5){ a=pow(max(0.,1.-r),1.6); vec3 c=min(vC.rgb*a*1.3+vec3(1.)*pow(a,5.)*.7,vec3(1.)); gl_FragColor=vec4(c*vC.a,a*vC.a*.9); }
        else if(vK<1.5){ a=smoothstep(1.,0.,r)*vC.a; gl_FragColor=vec4(vC.rgb*a,a); }
        else if(vK>3.5){ float e=1.-r; if(e<=0.) discard; float ink=smoothstep(.3,.42,e); vec3 c=vec3(1.,.04,.05)*smoothstep(0.,.3,e)*(1.-ink); gl_FragColor=vec4(c,max(c.r,ink))*vC.a; } // black spark, red edge
        else if(vK>2.5){ // drawn flame: dark outline, flat blue, pale heart, eaten away from the tip as it dies
          float x=vQ.x*.5+.5, w=pow(1.-x,.75)*smoothstep(0.,.22,x)*1.15; float wob=(n3(vec3(vQ.x*2.2-vS.y*3.,vS.x*40.,vS.y*2.))-.5)*.9*x;
          float d=w-abs(vQ.y+wob)-(1.-vC.a)*.55-(n3(vec3(vQ.x*2.6-vS.y*5.,vQ.y*4.5,vS.x*70.))-.5)*.75; if(d<.02) discard;
          float b=smoothstep(.15,.2,d), h=smoothstep(.5,.72,d); vec3 c=mix(mix(vC.rgb*.16,vC.rgb*1.05,b),vec3(.45,.8,1.),h); a=mix(.5,.74,b); gl_FragColor=vec4(min(c,vec3(1.))*a,a); }
        else { if(abs(vQ.x)+abs(vQ.y)>1.||vC.a<.05) discard; gl_FragColor=vec4(pow(vC.rgb,vec3(.4545)),1.); }
      }`}));i.frustumCulled=!1,i.renderOrder=20,e.add(i)}add(e){this.list.length>=Sm||this.list.push({p:e.p.clone(),v:e.v?e.v.clone():new V,c:e.c||Nt,s:e.s||.02,s1:e.s1??0,life:e.life||1,t:0,a:e.a??1,kind:e.kind||0,g:e.g||0,drag:e.drag||0,to:e.to||null,pull:e.pull||0,swirl:e.swirl||0,st:e.st??.03,seed:Math.random()})}update(e){let t=this.list,n=qc,i=0;for(let r=0;r<t.length;r++){let a=t[r];if(a.t+=e,a.t>=a.life)continue;if(a.to){n.copy(a.to).sub(a.p);let c=n.length();if(c<.06)continue;n.divideScalar(c),a.v.addScaledVector(n,a.pull*e*(1+1.2/(c+.25))),a.v.x+=-n.z*a.swirl*e,a.v.z+=n.x*a.swirl*e,c<.8&&a.v.lerp(Md.copy(n).multiplyScalar(a.v.length()),Ae(e*9))}a.v.y-=a.g*e,a.v.multiplyScalar(Math.exp(-a.drag*e)),a.p.addScaledVector(a.v,e),a.kind===2&&a.p.y<.02&&(a.p.y=.02,a.v.set(0,0,0));let o=a.t/a.life,l=a.kind===2?o>.85?0:1:a.kind===3?Math.min(1,o*10)*(1-o*o):a.kind===4?1-o**4:Math.min(1,o*8)*(1-o);this.aP.setXYZW(i,a.p.x,a.p.y,a.p.z,a.s+(a.s1-a.s)*o*(a.s1>a.s?1:.7)),this.aV.setXYZW(i,a.v.x*a.st,a.v.y*a.st,a.v.z*a.st,a.kind),this.aC.setXYZW(i,a.c.r,a.c.g,a.c.b,a.a*l),this.aS.setXY(i,a.seed,a.t),t[i++]=a}t.length=i,this.g.instanceCount=i;for(let r of[this.aP,this.aV,this.aC])r.clearUpdateRanges(),r.addUpdateRange(0,i*4),r.needsUpdate=!0;this.aS.clearUpdateRanges(),this.aS.addUpdateRange(0,i*2),this.aS.needsUpdate=!0}inflow(e,t,n,i,r,a=14,o=.014){for(let l=0;l<r;l++){let c=Ze(),h=c.clone().multiplyScalar(Z(t,n)).add(e);h.y<.05&&(h.y=Z(.05,.4)),this.add({p:h,v:new V(-c.z,Z(-.2,.4),c.x).multiplyScalar(Z(.6,2)*t),c:Math.random()<.25?Nt:i,s:o*Z(.6,1.5),life:Z(.5,1.1),to:e,pull:a,swirl:a*.45,drag:.8,st:.045})}}outflow(e,t,n,i,r,a=.012,o=.5){for(let l=0;l<i;l++){let c=Ze();this.add({p:c.clone().multiplyScalar(t).add(e),v:c.multiplyScalar(r*Z(.5,1.4)),c:Math.random()<.2?Nt:n,s:a*Z(.5,1.5),life:o*Z(.6,1.3),drag:2.2,st:.05})}}chips(e,t,n,i,r,a=null){for(let o=0;o<n;o++){let l=Z(6.28),c=Math.sqrt(Math.random())*t,h=new V(e.x+Math.cos(l)*c,.06,e.z+Math.sin(l)*c),d=Math.random()<.72;this.add({p:h,v:new V(Math.cos(l)*r*Z(.4,1.2),i*Z(.4,1.3),Math.sin(l)*r*Z(.4,1.2)),c:d?IM[Math.random()*3|0]:bm,s:d?Z(.007,.013):Z(.01,.024),s1:.006,kind:2,g:a?0:7,life:a?Z(.8,1.5):Z(1.2,2.4),to:a,pull:11,swirl:6,drag:.7,st:d?.02:.004})}}flame(e,t,n,i=.32,r=ye,a=1){this.add({p:e,v:t,c:r,s:n*Z(.75,1.25),s1:n*.5,life:i*Z(.7,1.3),a,kind:3,drag:.8,st:n*1.3/Math.max(.3,t.length())})}sparks(e,t,n,i,r,a){for(let o=0;o<t;o++)this.add({p:e,v:Ze().multiplyScalar(Z(n,i)),s:r*Z(.5,1.4),life:a*Z(.5,1.3),kind:4,drag:2.4,g:1.5,st:.035})}rocks(e,t,n,i,r=null){for(let a=0;a<n;a++){let o=Z(6.28),l=Math.sqrt(Math.random())*t;this.add({p:new V(e.x+Math.cos(o)*l,.08,e.z+Math.sin(o)*l),v:new V(Z(-1,1),i*Z(.5,1.3),Z(-1,1)),c:Math.random()<.5?bm:PM,s:Z(.035,.1),s1:.03,kind:2,g:r?0:7,life:Z(1,2),to:r,pull:8,swirl:9,drag:.8,st:.003})}}smoke(e,t,n,i,r,a=.4){for(let o=0;o<n;o++){let l=Ze();l.y=Math.abs(l.y)*.5,this.add({p:l.clone().multiplyScalar(t).add(e),v:l.multiplyScalar(r*Z(.4,1)),c:i,s:a*.4,s1:a*Z(.8,1.6),life:Z(.7,1.7),kind:1,a:.3,drag:2.4,st:0})}}},IM=[new pe(.12,.38,.05),new pe(.2,.5,.08),new pe(.07,.26,.04)],bm=new pe(.16,.085,.04),PM=new pe(.2,.17,.15),qc=new V,Md=new V,us=new V,wm=new V,zc=54,Ji=9,Hc=class{constructor(e){this.b=Array.from({length:zc},()=>({t:1,life:1})),this.i=0;let t=zc*(Ji+1)*2;this.pos=new It(new Float32Array(t*3),3),this.col=new It(new Float32Array(t*4),4);let n=new At,i=[],r=new Float32Array(t);for(let o=0;o<t;o++)r[o]=o%2?1:-1;for(let o=0;o<zc;o++)for(let l=0;l<Ji;l++){let c=(o*(Ji+1)+l)*2;i.push(c,c+1,c+2,c+1,c+3,c+2)}n.setIndex(i),n.setAttribute("position",this.pos),n.setAttribute("col",this.col),n.setAttribute("side",new It(r,1));let a=new Xe(n,new bt({...co,side:Pt,vertexShader:"attribute vec4 col; attribute float side; varying vec4 vC; varying float vS; void main(){ vC=col; vS=side; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying vec4 vC; varying float vS; void main(){ float a=1.-abs(vS); vec3 c; float al; if(vC.a<0.){ float ink=smoothstep(.34,.42,a); c=vec3(1.,.03,.06)*smoothstep(0.,.3,a)*(1.-ink); al=max(c.r,ink)*min(1.,-vC.a*2.5); c*=min(1.,-vC.a*2.5); } else { c=min((vC.rgb*smoothstep(0.,.5,a)+vec3(1.)*smoothstep(.55,.7,a))*vC.a,vec3(1.)); al=max(c.r,max(c.g,c.b))*.9; } gl_FragColor=vec4(c,al); }"}));a.frustumCulled=!1,a.renderOrder=22,e.add(a)}add(e,t,n,i=.008,r=.12,a=.22,o=!1){let l=this.b[this.i=(this.i+1)%zc],c=e.distanceTo(t);l.t=0,l.life=r*Z(.7,1.3),l.c=n,l.w=i,l.black=o,l.pts=[];for(let h=0;h<=Ji;h++){let d=h/Ji;l.pts.push(e.clone().lerp(t,d).addScaledVector(Ze(qc),c*a*Math.sin(d*Math.PI)*Z(.3,1)))}}black(e,t,n,i,r){let a=e.clone().addScaledVector(t,n);this.add(e,a,Nt,i,r,.3,!0);let o=this.b[this.i].pts;for(let l=0;l<2;l++){let c=3+(Math.random()*4|0);this.add(o[c].clone(),o[c].clone().addScaledVector(Ze().multiplyScalar(.7).add(t).normalize(),n*Z(.25,.5)),Nt,i*.55,r*.8,.32,!0)}}update(e,t){this.b.forEach((n,i)=>{n.t+=e;let r=n.pts&&n.t<n.life,a=(r?1-n.t/n.life:0)*(n.black?-1:1);for(let o=0;o<=Ji;o++){let l=(i*(Ji+1)+o)*2;if(!r){this.pos.setXYZ(l,0,-99,0),this.pos.setXYZ(l+1,0,-99,0);continue}let c=n.pts[o];Math.random()<.3&&c.addScaledVector(Ze(Md),n.w*.8),us.copy(n.pts[Math.min(o+1,Ji)]).sub(n.pts[Math.max(o-1,0)]),wm.copy(t).sub(c),us.cross(wm).setLength(n.w*(1-Math.abs(o/Ji*2-1)*.6)),this.pos.setXYZ(l,c.x-us.x,c.y-us.y,c.z-us.z),this.pos.setXYZ(l+1,c.x+us.x,c.y+us.y,c.z+us.z),this.col.setXYZW(l,n.c.r,n.c.g,n.c.b,a),this.col.setXYZW(l+1,n.c.r,n.c.g,n.c.b,a)}}),this.pos.needsUpdate=this.col.needsUpdate=!0}},yd=new Zn(1,40,28),lo=new Pn(2,2),LM=new Na(.02,1,72,1),Vc="varying vec2 vQ; varying float vG; void main(){ vQ=position.xy; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); float s=length(modelMatrix[0].xyz); c.xy+=position.xy*s; vG=((transpose(mat3(viewMatrix))*(c.xyz-viewMatrix[3].xyz)).y-.05)/(.25+s*.3); gl_Position=projectionMatrix*c; }",jn=class{constructor(e,t,n,i=n>0?0:1){this.g=new Bt,this.g.visible=!1,e.add(this.g);let r=this.u={uTime:vt.uTime,uC:{value:t},uDir:{value:n},uPow:{value:1},uKind:{value:i}},a=(c,h,d,{ink:u,...f})=>{u?Object.assign(f,co):f.blending&&(f.fragmentShader=Tm(f.fragmentShader));let p=new Xe(c,new bt({transparent:!0,depthWrite:!1,...f,uniforms:r}));return p.scale.setScalar(h),p.renderOrder=d,p.frustumCulled=!1,this.g.add(p),p},o="varying vec3 vO,vN,vV; void main(){ vO=position; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-v.xyz); gl_Position=projectionMatrix*v; }",l=`uniform float uTime,uPow,uDir,uKind; uniform vec3 uC; ${Dn} float cut(float e,float x){ return smoothstep(e-.025,e+.025,x); }`;a(lo,3.9,9,{ink:1,vertexShader:Vc,fragmentShader:`varying vec2 vQ; varying float vG; ${l} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x)+log(r+.05)*1.6*uDir+uTime*1.5*uDir; float n=n3(vec3(cos(t)*2.6,sin(t)*2.6,r*5.+uTime*uDir*2.));
      float k=uKind<.5?.88:uKind<1.5?.5:.8; float a=(smoothstep(.95,.3,r+n*.35)*.55+cut(.5,1.-r-n*.45)*.45)*k*min(uPow,1.)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*uC*.05*a,a); }`}),a(lo,6.5,12,{...co,vertexShader:Vc,fragmentShader:`varying vec2 vQ; varying float vG; ${l} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x),k=floor(uTime*18.);
      float g=exp(-r*6.5)*1.5+exp(-r*2.6)*.26; float blue=uKind<.5?1.:uKind>1.5?.6:0., red=uKind<.5?0.:uKind<1.5?1.:.55;
      float gap=n3(vec3(cos(t)*2.2,sin(t)*2.2,floor((log(r+.02)*8.+uTime*11.)/6.283)*3.7)); g+=blue*cut(.82,.5+.5*sin(log(r+.02)*8.+uTime*11.))*cut(.52,gap)*.6*smoothstep(1.,.35,r);
      float q=t*3.5, id=floor(q), nd=h3(vec3(id,k,3.)), w=abs(fract(q)-.5); g+=red*cut(0.,.16*(1.-r/(.35+nd*.6))-w)*.75*step(.35,nd);
      g*=smoothstep(1.,.55,r)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*g*uPow+vec3(1.)*exp(-r*15.)*uPow*.8,1.); }`}),this.disks=[0,1,2].map(c=>{let h=a(lo,2.05-c*.25,13,{ink:1,side:Pt,vertexShader:"varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vQ; ${l} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float ph=t*3.+log(r+.02)*11.*uDir+uTime*10.;
        float x=(sin(ph)*.5+.5)*(.45+.75*n3(vec3(cos(t-uTime*3.)*2.,sin(t-uTime*3.)*2.,r*9.+${c}.)))*smoothstep(1.,.7,r)*smoothstep(.36,.5,r);
        x-=uKind>1.5?.16:.06; float ink=cut(.5,x),lit=cut(.55,x),hot=cut(.86,x); vec3 c=mix(uC*uC*.06,uC*1.05,lit); c=mix(c,vec3(1.),hot*.85); float a=ink*min(1.,uPow)*mix(.65,.95,lit); gl_FragColor=vec4(min(c,vec3(1.))*a,a); }`});return h.rotation.set(1.2+c*.9,c*1.1,0),h}),this.shell=a(yd,1.1,14,{ink:1,vertexShader:o,fragmentShader:`varying vec3 vO,vN,vV; ${l} void main(){ float f=1.-max(dot(vN,vV),0.);
      float a=uTime*2.6*uDir+vO.y*3.5; mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a)); vec3 q=vO; q.xz=m*q.xz; float n=n3(q*vec3(2.6,5.,2.6)+uTime*.7)*.65+n3(q*8.-uTime)*.35;
      float rim=cut(.72,f+n*.18),line=cut(.63,n),dark=cut(.55,n)*(1.-line); vec3 c=uC*1.1*max(rim,line)+vec3(1.)*(cut(.7,n)+cut(.93,f)*.55); float al=max(max(rim,line),dark*(uKind<.5?.62:.4)); c=min(c,vec3(1.)); gl_FragColor=vec4(c*max(rim,line),1.)*vec4(vec3(1.),al)*min(1.,uPow); }`}),this.core=a(yd,.84,11,{vertexShader:o,fragmentShader:`varying vec3 vO,vN,vV; ${l} void main(){ float d=max(dot(vN,vV),0.)+(n3(vO*4.+vec3(0.,uTime*2.5,uTime))-.5)*.3;
      float w=uKind<.5?.84:uKind<1.5?.66:.7; vec3 c=mix(uC*uC*.22,uC*.75,cut(.32,d)); c=mix(c,min(uC*1.3+.12,vec3(1.)),cut((w+.32)*.5,d)); c=mix(c,vec3(1.),cut(w,d)); gl_FragColor=vec4(c,min(1.,uPow));
      #include <colorspace_fragment>
    }`})}set(e,t,n,i){if(this.g.visible=t>.001,!this.g.visible)return;this.g.position.copy(e);let r=vt.uTime.value;this.g.scale.setScalar(t*(1+Math.sin(r*23)*.025+Math.sin(r*37)*.02)),this.u.uPow.value=n,this.disks.forEach((a,o)=>{a.rotation.x+=i*(.7+o*.5),a.rotation.y+=i*(1.1-o*.7)})}},Gc=class{constructor(e){this.pool=Array.from({length:34},()=>{let t={uC:{value:new pe},uK:{value:0},uS:{value:0},uTime:vt.uTime},n=(i,r,a,o={})=>{let l=new Xe(i,new bt({...co,side:Pt,uniforms:t,vertexShader:r,fragmentShader:Tm(a),...o}));return l.visible=!1,l.frustumCulled=!1,l.renderOrder=18,e.add(l),l};return{t:9,life:1,u:t,shell:n(yd,"varying vec3 vN,vV,vO; void main(){ vO=position; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-v.xyz); gl_Position=projectionMatrix*v; }",`varying vec3 vN,vV,vO; uniform vec3 uC; uniform float uK,uTime; ${Dn} void main(){ float f=1.-abs(dot(vN,vV)); float n=n3(vO*6.+uTime*3.); float a=(pow(f,3.5)*1.3+pow(f,1.5)*.25*smoothstep(.4,.7,n))*(1.-uK)*(1.-uK); gl_FragColor=vec4(uC*a+vec3(1.)*pow(f,14.)*(1.-uK)*.6,1.); }`),disc:n(LM,"varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",`varying vec2 vQ; uniform vec3 uC; uniform float uK,uTime; ${Dn} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float n=n3(vec3(cos(t)*5.,sin(t)*5.,r*4.-uTime*3.)); float a=smoothstep(.45,.92,r+n*.12)*smoothstep(1.,.93,r)*(1.-uK)*(.15+n*.75); gl_FragColor=vec4(uC*a+vec3(1.)*pow(a,5.)*.3,1.); }`),flash:n(lo,Vc,"varying vec2 vQ; varying float vG; uniform vec3 uC; uniform float uK; void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float s=pow(abs(sin(t*5.+1.)),14.)*.5+pow(abs(sin(t*3.)),22.)*.6; float g=exp(-r*6.)*2.+s*exp(-r*3.2)*.9; g*=smoothstep(1.,.5,r)*(1.-uK)*(1.-uK)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*g+vec3(1.)*g*g*.16,1.); }",{depthTest:!0}),ink:n(lo,Vc,"",{fragmentShader:`varying vec2 vQ; uniform float uK; ${Dn} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float q=t*3.183,id=floor(q),w=1.-abs(fract(q)-.5)*2.,h=h3(vec3(id,uS,1.)); float e=mix(.12,.3+h*.68,w*w)*(1.-uK*uK)-r;
          float ink=smoothstep(.02,.03,e),red=smoothstep(-.035,.0,e)*(1.-ink); float a=max(ink,red)*(1.-smoothstep(.7,1.,uK)); gl_FragColor=vec4(vec3(1.,.04,.07)*red*a,a); }`.replace("uniform float uK;","uniform float uK,uS;")})}}),this.i=0}add(e,t,n,i,r,a,o){let l=this.pool[this.i=(this.i+1)%this.pool.length];for(let c of["shell","disc","flash","ink"])l[c].visible=!1;return l.m=l[e==="ring"?"disc":e],l.m.visible=!0,l.m.position.copy(t),l.t=0,l.life=a,l.r0=i,l.r1=r,l.u.uC.value.copy(n),l.u.uS.value=Math.random()*90,e==="disc"?(l.m.position.y=.13,l.m.rotation.set(-Math.PI/2,0,0)):e==="ring"&&l.m.quaternion.setFromUnitVectors(qc.set(0,0,1),o),l}update(e){for(let t of this.pool){if(!t.m||!t.m.visible)continue;t.t+=e;let n=t.t/t.life;if(n>=1){t.m.visible=!1;continue}t.u.uK.value=n,t.m.scale.setScalar(t.r0+(t.r1-t.r0)*(t.r1>t.r0?1-(1-n)**2.6:n*n))}}},Wc=class{constructor(e){this.k=0,this.u={uK:{value:0},uP:{value:new V}},this.m=new Xe(new Zn(5,24,16),new bt({...co,side:on,depthTest:!1,uniforms:this.u,vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vW; uniform float uK; uniform vec3 uP; void main(){ float d=max(dot(normalize(vW-cameraPosition),normalize(uP-cameraPosition)),0.); float a=uK*.86; gl_FragColor=vec4(vec3(.5,.0,.015)*pow(d,14.)*a,a); }"})),this.m.renderOrder=8,this.m.visible=!1,this.m.frustumCulled=!1,e.add(this.m)}hit(e){this.k=1,this.u.uP.value.copy(e)}update(e,t){this.k=Math.max(0,this.k-e/.55);let n=this.k;this.m.visible=n>0,this.u.uK.value=n*n*(3-2*n),this.m.position.copy(t)}},NM=["blue_form","blue_grab","blue_throw","blue_end","red_charge","red_burst","red_fizzle","clash","dummy_hit","dummy_land","punch_wind","dummy_grab","palm_hit","palm_launch","max_ready","max_push","max_sweep","max_end","maxred_charge","maxred_burst","ce_on","ce_off","purple_charge","flick","purple_shot","purple_nuke","ko","black_flash","saw_cut","heal_bone","heal_flesh","heal_cloth","void_cast","void_break"],DM=["blue_gather","blue_pull","max_blue","ce_loop","purple_loop","saw_loop","void_loop"],Xc=class{constructor(){this.buf={},this.loops={},this.last={},this.log=[],this.raw=[...NM.map(e=>[e,`assets/sfx/${e}.mp3`]),...DM.map(e=>[e,`assets/sfx/${e}.wav`])].map(([e,t])=>[e,fetch(t).then(n=>{if(!n.ok)throw new Error(t);return n.arrayBuffer()}).catch(n=>(console.error("sound",n),null))])}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.002,n.release.value=.18,this.vol=t.createGain(),this.vol.gain.value=.9,this.vol.connect(n),n.connect(t.destination);for(let[i,r]of this.raw)r.then(a=>a&&t.decodeAudioData(a)).then(a=>{a&&(this.buf[i]=a)}).catch(a=>console.error("sound",i,a))}_at(e){let t=this.ctx.createPanner();return t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.4,t.rolloffFactor=.75,this._move(t,e),t.connect(this.vol),t}_move(e,t){e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z):e.setPosition(t.x,t.y,t.z)}listen(e,t){if(!this.ctx)return;let n=this.ctx.listener,i=qc.set(0,0,-1).applyQuaternion(t),r=Md.set(0,1,0).applyQuaternion(t);n.positionX?(n.positionX.value=e.x,n.positionY.value=e.y,n.positionZ.value=e.z,n.forwardX.value=i.x,n.forwardY.value=i.y,n.forwardZ.value=i.z,n.upX.value=r.x,n.upY.value=r.y,n.upZ.value=r.z):(n.setPosition(e.x,e.y,e.z),n.setOrientation(i.x,i.y,i.z,r.x,r.y,r.z))}play(e,{p:t=null,vol:n=1,rate:i=1,from:r=0,gap:a=0}={}){let o=this.ctx,l=this.buf[e];if(!o||!l||o.currentTime-(this.last[e]??-9)<a)return null;this.last[e]=o.currentTime;let c=o.createBufferSource(),h=o.createGain();c.buffer=l,c.playbackRate.value=i,h.gain.value=n,c.connect(h);let d=t&&this._at(t);return h.connect(d||this.vol),c.start(0,r),c.onended=()=>{h.disconnect(),d&&d.disconnect()},this.log.push(e),this.log.length>60&&this.log.shift(),{move:u=>d&&this._move(d,u),stop:(u=.06)=>{h.gain.setTargetAtTime(0,o.currentTime,u/3),c.stop(o.currentTime+u*2)}}}loop(e,t,n,i=1){let r=this.ctx,a=this.buf[e];if(!r||!a)return;let o=this.loops[e];if(!o){if(t<=0)return;let l=r.createBufferSource(),c=r.createGain(),h=this._at(n);l.buffer=a,l.loop=!0,c.gain.value=0,l.connect(c),c.connect(h),l.start(),o=this.loops[e]={s:l,g:c,pan:h,v:0}}t>0&&this._move(o.pan,n),t!==o.v&&(o.g.gain.setTargetAtTime(t,r.currentTime,t>o.v?.05:.09),o.v=t),t>0&&o.s.playbackRate.setTargetAtTime(i,r.currentTime,.08)}};var Tt=new pe(.56,.1,1),ho=new pe(.85,.7,1),Em=new pe(.5,.42,.5),_n={settle:.3,redAt:0,blueAt:1.1,mergeAt:2.2,done:4.8,together:.2,shotSpeed:27,hold:25},Yc=class{constructor(e,t,n){this.P=t,this.land=n,this.r=new jn(e,qe,-1),this.b=new jn(e,ye,1),this.o=new jn(e,Tt,1,2),this.boom=new jn(e,Tt,-1,2),this.bolt=new jn(e,qe,-1),this.boom.disks.forEach(i=>{i.visible=!1}),this.state=null,this.t=0,this.wait=0,this.pos=new V,this.rp=new V,this.bp=new V,this.flick=[0,0],this.fresh=[!1,!1],this.shots=[],this.nukes=[],this.ending=null,this.scorch=0,this.scar=0,this.join=0}get busy(){return this.state==="make"||this.state==="ready"}cancel(e){let{parts:t,sound:n}=this.P.fx;this.busy&&(this.snd&&(this.snd.stop(.15),this.snd=null),e||n.play("red_fizzle",{p:this.pos}),t.outflow(this.pos,.1,Tt,60,3,.01,.5),this.state=null,this.P.say("purple-cancelled"))}update(e,t,n){let i=this.P,{parts:r,arcs:a,shocks:o,sound:l}=i.fx,c=i.kin,h=c[0].palm.clone().add(c[1].palm).multiplyScalar(.5),d=i.flat,u=UM.set(-d.z,0,d.x),f=i.beat,p=t.every(m=>m.trigger>.5&&m.grip<.5),x=c[0].palm.distanceTo(c[1].palm)<_n.together*(this.state==="make"?1.8:1),g=0;if(this.near=p&&x,this.flick=this.flick.map(m=>Math.max(0,m-e)),this.state||(this.wait=this.near&&i.ce&&!i.hold&&!i.blues.some(m=>m.on&&m.state==="held")?this.wait+e:0,this.near&&!i.ce&&i.needCE(),this.wait>_n.settle&&(this.state="make",this.t=0,this.lost=0,this.wait=0,this.said=0,this.snd=l.play("purple_charge",{rate:4.8/_n.done,vol:1.1}),i.say("purple-start"))),this.join=kt(this.join,this.state==="make"?1:0,yt(10,e)),this.join>.02&&t.forEach((m,y)=>{m.p.addScaledVector(zr.copy(h).addScaledVector(c[y].out,-.036).sub(m.p),this.join*.9)}),this.state==="make"){if(this.lost=this.near?0:this.lost+e,this.lost>.5)return this.cancel();this.t+=e;let m=this.t,y=Sd.copy(h).addScaledVector(d,.42);y.y+=.12;let M=gt(_n.redAt,_n.blueAt*.9,m),v=gt(_n.blueAt,_n.mergeAt*.97,m),S=gt(_n.mergeAt,_n.done-.5,m),b=gt(_n.done-.75,_n.done,m),_=S*S*9,w=kt(.52,0,S),R=Math.cos(_)*w,E=Math.sin(_)*w*.55,I=S*.012;this.pos.copy(y),this.rp.copy(y).addScaledVector(u,R+Z(-I,I)),this.rp.y+=E,this.bp.copy(y).addScaledVector(u,-R+Z(-I,I)),this.bp.y-=E,this.said<1&&(this.said=1,o.add("flash",this.rp,qe,.2,1.1,.4),i.say("purple-red")),this.said<2&&m>_n.blueAt&&(this.said=2,o.add("flash",this.bp,ye,.2,1.1,.4),i.say("purple-blue")),this.said<3&&m>_n.mergeAt&&(this.said=3,i.say("purple-merging"));let F=M*(.1+S*.03)*(1-b),L=v*(.1+S*.03)*(1-b);if(this.r.set(this.rp,F,1+S*.5,e),this.b.set(this.bp,L,1+S*.5,e),this.o.set(y,S>.55?gt(.55,1,S)*.1+b*.2:0,.6+S*.8,e),S<.98&&dn(this.rp,qe,1.8*M*(1-b),4,-1.6*M),v&&dn(this.bp,ye,1.8*v*(1-b),4,1.6*v),S>.3&&dn(y,Tt,3.5*S,4+S*7,-2*S),i.out.lift=Math.max(i.out.lift,.3+S),i.out.flutter=1,i.out.aura.set(.14*M,.02,.3*v).multiplyScalar(.5+S),f&&(M&&r.outflow(this.rp,.05,qe,2,1.6,.006,.4),v&&r.inflow(this.bp,.15,.6,ye,3,10,.007),S>.05)){for(let N=0;N<1+S*3;N++)Math.random()<.3+S*.6&&a.add(this.rp,this.bp,Math.random()<.5?qe:ye,.006+S*.008,.1,.3);r.inflow(y,.4,2.2,Tt,Math.floor(2+S*7),14,.008),r.chips(n.p,2.2,Math.floor(S*3),1.6,.6)}(this.pulse=(this.pulse||0)-e)<0&&S>.05&&(this.pulse=kt(.4,.1,S),o.add("shell",y,Tt,1.6+S,.1,.35)),i.both(.1+M*.1+v*.15+S*.55,20),m>=_n.done&&(this.state="ready",this.t=0,this.snd=null,this.fresh=[!1,!1],this.size=.3,o.add("flash",y,Tt,1,5,.55),o.add("flash",y,Nt,.4,2.2,.3),o.add("shell",y,Tt,.2,6,.8),o.add("disc",y,Tt,.3,9,.9),r.outflow(y,.3,Tt,140,8,.015,.8),i.boomRing(y,Tt,.8,14),i.both(1,400),i.say("purple-ready"))}else if(this.state==="ready"){this.t+=e;let m=t[1].gone?0:1;if(t[0].gone&&t[1].gone)return this.cancel();t.forEach((S,b)=>{S.trigger<.3&&(this.fresh[b]=!0)}),this.size=kt(this.size,.62,yt(2.5,e));let y=this.aim(m),M=Sd.copy(c[m].palm).addScaledVector(y,.5+this.size*1.25);M.y=Math.max(M.y,this.size+.1),this.pos.lerp(M,yt(11,e)),this.r.set(this.rp,0,0,e),this.b.set(this.bp,0,0,e),this.o.set(this.pos,this.size,1.25,e),this.halo(this.pos,this.size,e,1),i.out.lift=1,i.out.flutter=1,i.out.aura.set(.2,.04,.42),i.both(.3,20),g=.8;let v=t.findIndex((S,b)=>this.fresh[b]&&S.trigger>.5);v>=0?this.shoot(v):this.t>_n.hold&&this.cancel()}else this.r.set(this.rp,0,0,e),this.b.set(this.bp,0,0,e),this.shots.length||this.o.set(this.pos,0,0,e);this.fly(e),this.blow(e),this.shots.some(m=>m.purple)&&(g=1),l.loop("purple_loop",g,this.shots.find(m=>m.purple)?.p||this.pos,this.state==="ready"?1:1.3),this.scorch=Math.max(0,this.scorch-e/25),this.scar=Math.max(0,this.scar-e/25),this.land.cut[1].y=Ae(this.scar*4),this.land.blobs[2].w=Ae(this.scorch*3)*.78}pose(e){this.state==="ready"?e.forEach((t,n)=>{t.raw!=="fist"&&n===(e[1].gone?0:1)&&(t.pose="flick")}):this.state==="make"&&e.forEach(t=>{t.pose="pray",t.charge=Ae(this.t/_n.done)*.6}),this.flick.forEach((t,n)=>{t>0&&(e[n].pose="flicked")})}aim(e){return this.P.avatar.fdir[e].clone().lerp(this.P.fwd,.35).normalize()}halo(e,t,n,i){let{parts:r,arcs:a,shocks:o}=this.P.fx;if(dn(e,Tt,3*i,6+t*8,-2.6),this.P.beat){r.inflow(e,t*2,t*5.5,Tt,5,16,.012),r.outflow(e,t,ho,2,3,.007,.4);for(let l of[qe,ye,ho])Math.random()<.4&&a.add(e.clone().addScaledVector(Ze(),t*.9),e.clone().addScaledVector(Ze(),t*Z(1.5,2.6)),l,.008+t*.012,.12,.4);e.y<3&&(r.chips(e,2+t,2,1.6,1),r.rocks(e,2+t,1,2,e))}(this.pulse=(this.pulse||0)-n)<0&&(this.pulse=.3,o.add("shell",e,Tt,t,t*3.4,.5))}shoot(e){let t=this.P,{parts:n,shocks:i,sound:r}=t.fx,a=this.aim(e);this.flick[e]=.7,this.state=null,t.reds[e].spent=!0,this.shots.push({purple:!0,p:this.pos.clone(),dir:a,r:this.size,t:0,ring:0}),r.play("flick",{p:t.kin[e].palm,vol:1.2}),r.play("purple_shot",{vol:1.7}),t.both(1,500),t.say("purple-shot"),i.add("flash",this.pos,Tt,1,4.5,.3);for(let o=0;o<4;o++)t.later(o*.05,()=>i.add("ring",this.pos.clone().addScaledVector(a,o*.8),Tt,.4,2.4+o*.5,.5,a));t.streaks(this.pos,a,Tt,90,14,40,.3),n.chips(t.kin[e].palm,2.5,80,5,6),t.boomRing(this.pos,Tt,1,20)}redBolt(e,t){let n=null,i=.82;for(let r of this.P.blues)if(r.on&&(r.state==="hang"||r.state==="max")){let a=r.p.clone().sub(e).normalize().dot(t);a>i&&(i=a,n=r)}this.shots.push({p:e.clone(),dir:t.clone(),r:.24,t:0,ring:0,to:n})}fly(e){let t=this.P,{parts:n,shocks:i}=t.fx,r=t.dummy,a=!1;this.shots=this.shots.filter(o=>{o.t+=e,o.to&&o.to.on&&o.dir.lerp(zr.copy(o.to.p).sub(o.p).normalize(),yt(14,e)).normalize(),o.p.addScaledVector(o.dir,(o.purple?_n.shotSpeed*gt(-.1,.25,o.t):26)*e);let l=Math.max(Math.abs(o.p.x),Math.abs(o.p.z))>Lt-.5;if(o.purple){if(o.r=kt(o.r,1.25,yt(4,e)),o.p.y<o.r*.75&&(o.p.y=o.r*.75,o.dir.y=Math.max(0,o.dir.y),o.dir.normalize()),this.pos.copy(o.p),this.o.set(o.p,o.r,1.4,e),this.halo(o.p,o.r,e,1.2),t.out.flutter=1,o.p.y<3.2){let c=this.land.cut;o.cut||(o.cut=!0,this.scar=0,c[0].set(o.p.x,o.p.z,o.p.x,o.p.z)),this.scar=1,c[0].z=o.p.x,c[0].w=o.p.z,c[1].x=o.r*1.15}return t.beat&&(t.streaks(o.p,o.dir.clone().negate(),Tt,12,5,18,.6),o.p.y<3.5&&(n.chips(o.p,1.6,14,7,4),n.smoke(zr.set(o.p.x,.3,o.p.z),.6,2,Em,3,.9))),(o.ring-=e)<0&&(o.ring=.06,i.add("ring",o.p,Tt,o.r,o.r*3,.4,o.dir)),!r.dead&&r.center.distanceTo(o.p)<o.r+1.1&&(r.launch(o.dir,30),t.hit(9999,"#d9a8ff"),o.end=o.t+.4),l||o.t>(o.end??1.5)||o.t>1.5?(this.o.set(o.p,0,0,e),this.nuke(o.p,.85),!1):!0}a=!0,this.bolt.set(o.p,o.r,1.3,e),dn(o.p,qe,3,6,-2.5),t.beat&&(t.streaks(o.p,o.dir.clone().negate(),qe,8,3,12,.5),n.outflow(o.p,.1,qe,4,3,.01,.35),o.p.y<2.5&&n.chips(o.p,.8,4,4,2));for(let c of t.blues)if(c.on&&(c.state==="hang"||c.state==="max")&&c.p.distanceTo(o.p)<c.r+.75)return c.on=!1,c.vis.set(c.p,0,0,e),this.bolt.set(o.p,0,0,e),t.say("red-meets-blue"),this.nuke(c.p,1.25,!0),!1;return l||o.t>.95&&!o.to||o.t>2||o.p.y<.1?(i.add("flash",o.p,qe,.5,3,.3),i.add("shell",o.p,qe,.2,3,.5),n.outflow(o.p,.2,qe,60,8,.015,.5),!1):!0}),a||this.bolt.set(this.pos,0,0,e)}nuke(e,t,n){let i=this.P,{parts:r,arcs:a,shocks:o,sound:l}=i.fx,c=e.clone(),h=.5;c.y=Math.max(c.y,1.2),i.say("hollow-purple-nuke"),l.play("purple_nuke",{vol:2}),i.both(.4,450);for(let d=0;d<4;d++)i.later(d*.1,()=>{o.add("shell",c,d%2?qe:ye,6*t,.1,.3),r.inflow(c,2,9,d%2?qe:ye,26,34,.025);for(let u=0;u<4;u++)a.add(c,c.clone().addScaledVector(Ze(),2.5),u%2?qe:ye,.04,.16,.35)});n&&o.add("flash",c,Nt,.5,4,.3),i.later(h,()=>{let d=Math.max(2,i.headP.distanceTo(c)-2);this.nukes.push({p:c,t:0,m:t,r:Math.min(7.5*t,d)}),i.both(1,1200),o.add("flash",c,Tt,4,17*t,.7),o.add("flash",c,Nt,2,8*t,.35),o.add("shell",c,Nt,.5,8*t,.45),o.add("shell",c,Tt,.5,17*t,1.3),o.add("disc",c,Tt,1,24*t,1.5);for(let g=1;g<4;g++)i.later(g*.17,()=>{o.add("shell",c,g%2?ho:Tt,1,(9+g*4)*t,1.1),o.add("disc",c,Tt,1,(12+g*6)*t,1.2)});r.outflow(c,.5,Tt,330,24*t,.04,1.1),r.outflow(c,.5,ho,90,13,.025,1),r.chips(c,6*t,170,13,9);for(let g=0;g<14;g++)a.add(c,c.clone().addScaledVector(Ze(),Z(3,8)*t),[Tt,qe,ye][g%3],.06,.35,.28);i.boomRing(c,Tt,2.2,20);let u=this.land.blobs[2];u.x=c.x,u.y=c.z,u.z=7*t,this.scorch=1;let f=i.dummy,p=f.center.clone().sub(c),x=p.length();!f.gone&&x<17*t&&(f.launch(p.setY(Math.abs(p.y)+2.5).normalize(),34),f.dead||i.hit(9999,"#d9a8ff"))})}blow(e){let t=this.P,{parts:n,arcs:i}=t.fx;this.nukes=this.nukes.filter(r=>{r.t+=e;let a=1-(1-Ae(r.t/.9))**3,o=1-gt(1,1.9,r.t);if(r.t<1.9?(this.boom.set(r.p,r.r*(.15+.85*a)*(.6+.4*o),1.5*o,e),dn(r.p,Tt,7*o,24*r.m,-3*o),t.out.flutter=1):this.boom.set(r.p,0,0,e),t.beat&&r.t<1.5){let l=1+r.t*5.5;n.smoke(zr.set(r.p.x,l,r.p.z),1.2,2,new pe(.34,.2,.42),3,2.2*r.m),n.smoke(zr.set(r.p.x,.5,r.p.z),3+r.t*5,2,Em,6,1.6),r.t<1.2&&i.add(r.p,r.p.clone().addScaledVector(Ze(),r.r*1.3),[Tt,qe,ye][Math.random()*3|0],.05,.2,.3)}if(t.beat&&r.t<4)for(let l=0;l<3;l++)n.add({p:zr.set(r.p.x+Z(-9,9)*r.m,Z(.5,9),r.p.z+Z(-9,9)*r.m),v:Sd.set(Z(-.3,.3),Z(-.5,.3),Z(-.3,.3)),c:Math.random()<.3?ho:Tt,s:Z(.01,.026),life:Z(1.4,3),drag:.2,st:.02});return r.t<4})}},zr=new V,Sd=new V,UM=new V;var et={circleTurns:1.5,handsApart:1,redWait:.4,redCharge:2.4,redReach:15,redPower:25,bluePull:52,blueReach:14,blueLife:5.5,maxBlueCharge:2.2,maxBlueFeed:5,maxBluePull:105,maxBlueReach:22,maxBlueSpeed:24,maxRedWindow:2.5,maxRedCharge:2,maxRedTimes:2,hangTime:40,blackFlash:1/3,hurt:{fist:20,ceFist:90,black:2.5,wind:70,palm:[40,50,130],bluePerSec:45,maxBluePerSec:95,maxBlueEnd:700,red:300},punchSpeed:2,punchPower:13,palmSpeed:1.1,palmHits:3,palmLaunch:27},fn=new pe(.72,.86,1),Kc=new pe(1,.45,.35),Qi=new pe(.62,.55,.42),bd=class{constructor(){this.h=[0,1].map(()=>({last:null,dir:null,w:new V,idle:0})),this.progress=0}update(e,t,n,i){let r=t.distanceTo(n)<et.handsApart,a=et.circleTurns*Math.PI*2;return[t,n].forEach((o,l)=>{let c=this.h[l];if(c.idle+=e,!c.last){c.last=o.clone();return}let h=o.clone().sub(c.last),d=h.length();if(d>.5){c.last.copy(o),c.dir=null;return}if(d>=.025){if(h.divideScalar(d),c.dir&&r&&i&&c.idle<.3){let p=Ae(c.dir.dot(h),-1,1);if(p<-.3)c.w.multiplyScalar(.4);else{let x=new V().crossVectors(c.dir,h),g=x.length();g>1e-4&&c.w.addScaledVector(x,Math.acos(p)/g)}}c.dir=h,c.last.copy(o),c.idle=0}let u=!i||!r?8:c.idle>.25?4:.5,f=c.w.length();f>0&&c.w.setLength(Ae(f-u*e,0,a*1.15))}),this.progress=Ae(Math.min(this.h[0].w.length(),this.h[1].w.length())/a),this.progress}clear(){this.h.forEach(e=>e.w.set(0,0,0)),this.progress=0}},$c=class{constructor(e,t,n,i,r,a){Object.assign(this,{fx:t,dummy:n,avatar:i,hud:a}),this.ce=!1,this.ceT=0,this.ceK=0,this.pressed=!1,this.headP=new V,this.dot=0,this.dotT=0,this.purple=new Yc(e,this,r),this.circle=new bd,this.blues=[0,1].map(()=>({on:!1,vis:new jn(e,ye,1),p:new V,v:new V})),this.seed=new jn(e,ye,1),this.reds=[0,1].map(()=>({t:0,mt:0,win:0,spent:!1,vis:new jn(e,qe,-1),p:new V})),this.kin=[0,1].map(()=>({trail:[],v:new V,sp:0,palm:new V,out:new V})),this.prevGrip=[!1,!1],this.shock={t:9},this.clock=0,this.tick=0,this.timers=[],this.gusts=[],this.punch=[0,1].map(()=>({ready:!0,cool:0})),this.hold=null,this.ext=0,this.fwd=new V(0,0,-1),this.flat=new V(0,0,-1),this.out={lift:0,flutter:0,aura:new V},this.log=[],this.haptic=()=>{}}say(e){this.log.push({e,t:+this.clock.toFixed(2)}),this.log.length>60&&this.log.shift()}later(e,t){this.timers.push({t:this.clock+e,fn:t})}setCE(e){let{parts:t,arcs:n,shocks:i,sound:r}=this.fx,a=this.headP.clone().setY(this.headP.y*.55);if(e!==this.ce)if(this.ce=e,this.ceT=0,this.say(e?"ce-on":"ce-off"),r.play(e?"ce_on":"ce_off",{vol:e?1.4:.9}),this.both(e?1:.4,e?350:120),e){i.add("disc",a,ye,.3,6,.8),i.add("disc",a,Nt,.2,3,.5),i.add("shell",a,ye,.3,4,.7),t.chips(a,1.6,60,5,3),t.smoke(new V(a.x,.2,a.z),.5,8,Qi,4,.7),this.boomRing(a,ye,.8,13);for(let o=0;o<70;o++){let l=Z(6.28),c=Z(.3,.8);t.add({p:new V(a.x+Math.cos(l)*c,Z(.1,1.2),a.z+Math.sin(l)*c),v:new V(Math.cos(l)*.5,Z(2,7),Math.sin(l)*.5),c:Math.random()<.2?Nt:ye,s:Z(.01,.028),life:Z(.4,1),drag:1.4,st:.06})}for(let o=0;o<6;o++)n.add(a,a.clone().addScaledVector(Ze(),Z(.7,1.5)),ye,.012,.25,.35)}else{this.purple.busy&&this.purple.cancel();for(let o of this.blues)o.on&&(o.state==="hover"||o.state==="held")&&this.implode(o);this.circle.clear(),t.outflow(a,.4,ye,40,1.5,.01,.8)}}needCE(){this.hud.hint("Press X + A for Cursed Energy")}aura(e){let{parts:t,arcs:n}=this.fx,i=this.avatar.bones;if(this.ceT+=e,this.ceK=kt(this.ceK,this.ce?1:0,yt(5,e)),this.fx.sound.loop("ce_loop",this.ce?.32:0,this.headP),!this.ce)return;this.out.aura.set(.015,.07,.2),this.out.flutter=.35,this.out.lift=.28;let r=this.zone>0;if(this.zone=Math.max(0,(this.zone||0)-e),this.beat){for(let a=0;a<6;a++){let o=i[Am[Math.random()*Am.length|0]].getWorldPosition(new V);if(o.distanceTo(this.headP)<.34)continue;let l=Ze().setY(0).multiplyScalar(Z(.05,.12));t.flame(o.add(l),new V(l.x*1.5,Z(.6,1.3),l.z*1.5),Z(.06,.12),.36,ye,.8)}this.kin.forEach((a,o)=>{if(this.lost[o])return;let l=this.enchant[o],c=this.hq[o];for(let h=0;h<(l?3:1);h++){let d=Ze().multiplyScalar(.045).add(a.palm);l&&d.addScaledVector(this.fingers(c),.03),t.flame(d,Ze().multiplyScalar(.18).addScaledVector(a.v,-.22).add(Rm.set(0,l?.75:.5,0)),l?Z(.05,.085):Z(.022,.036),l?.26:.22)}Math.random()<(l?.12:.03)&&n.add(a.palm,a.palm.clone().addScaledVector(Ze(),Z(.1,.2)),ye,.004,.1,.35),r&&Math.random()<.22&&(n.add(a.palm,a.palm.clone().addScaledVector(Ze(),Z(.12,.3)),Nt,.008,.13,.35,!0),t.sparks(a.palm,1,.5,1.6,.008,.3))})}this.kin.forEach((a,o)=>{this.enchant[o]&&dn(a.palm,ye,.8,.9,0)})}fingers(e){return FM.set(0,-1,0).applyQuaternion(e)}hit(e,t="#fff",n){let i=this.dummy;if(i.dead||(this.hud.damage(e,i.center,t),n&&this.hud.damage(n,i.center,t),!i.hurt(e)))return;this.say("dummy-killed");let{parts:r,shocks:a,sound:o}=this.fx;o.play("ko",{p:i.center,vol:1.4}),a.add("flash",i.center,Nt,.5,2.6,.35),a.add("shell",i.center,Kc,.2,2.6,.5),r.outflow(i.center,.2,Kc,70,6,.014,.7),this.both(.8,200)}bleed(e,t,n){this.dot+=e*t,this.dotT+=t,this.dotT>.4&&this.dot>=1&&(this.hit(this.dot,n),this.dot=0,this.dotT=0)}both(e,t){this.haptic(0,e,t),this.haptic(1,e,t)}track(e,t){let n=t.getWorldQuaternion(new Vt);e.forEach((i,r)=>{let a=this.kin[r],o=this.avatar.scale;a.out.set(r?-1:1,0,0).applyQuaternion(i.q),a.palm.set((r?-1:1)*.075,-.02,0).multiplyScalar(o).applyQuaternion(i.q).add(i.p);let l=a.trail,c=t.worldToLocal(a.palm.clone());for(l.push({p:c,t:this.clock});l.length>2&&this.clock-l[0].t>.3;)l.shift();let h=l[0];for(let u of l)this.clock-u.t>=.065&&(h=u);let d=this.clock-h.t;d>.01?a.v.copy(c).sub(h.p).divideScalar(d).applyQuaternion(n):a.v.set(0,0,0),a.sp=a.v.length()}),this.rq=n}swipe(){for(let[e,t]of this.kin.entries()){if(this.lost?.[e])continue;let n=t.trail;if(n.length<3)continue;let i=0;for(let o=1;o<n.length;o++)i+=n[o].p.distanceTo(n[o-1].p);let r=n[n.length-1].p.clone().sub(n[0].p),a=r.length();if(a>.4&&a/i>.93&&t.sp>1.3)return{i:e,dir:r.divideScalar(a).applyQuaternion(this.rq)}}return null}update(e,t,n,i){this.clock+=e,this.dtNow=e;let{sound:r}=this.fx,a=n.p;this.beat=(this.tick+=e)>1/60,this.beat&&(this.tick=0);for(let d=this.timers.length;d--;)this.timers[d].t<=this.clock&&this.timers.splice(d,1)[0].fn();this.out.lift=0,this.out.flutter=0,this.out.aura.set(0,0,0),this.fwd.set(0,0,-1).applyQuaternion(n.q),Math.abs(this.fwd.y)<.95&&this.flat.set(this.fwd.x,0,this.fwd.z).normalize(),this.snd={gather:0,gp:null,gr:1,pull:0,pp:null,max:0,mp:null,mr:1},this.track(t,i),this.lost=t.map(d=>d.gone),this.enchant=t.map(d=>this.ce&&d.grip>.5&&d.trigger>.5),this.hq=t.map(d=>d.q),this.headP.copy(n.p);let o=t[0].face>.5&&t[1].face>.5;o&&!this.pressed&&this.setCE(!this.ce),this.pressed=o,this.aura(e),this.domain?.input(e,t),this.purple.update(e,t,n),this.domain?.update(e),this.dummy.wait=this.blues.some(d=>d.on&&(d.state==="max"||d.state==="sweep"));let l=this.gather(e,t,a);this.poses(e,t,l),this.purple.pose(t),this.domain?.pose(t),this.melee(e,t,a);for(let d of this.blues)this.blue(e,d,t,a,l);t.forEach((d,u)=>this.red(e,d,u,l,a)),this.windUpdate(e);let c=this.shock;c.t+=e,vt.uS.value.w=c.t*(c.v||15),vt.uSA.value=c.t<1.1?(c.power||0)*(1-c.t/1.1):0,c.t<.35&&(dn(c.p,c.c,5*(1-c.t/.35)*c.power,9*Math.max(1,c.power),0),this.out.flutter=1);let h=this.snd;r.loop("blue_gather",h.gather,h.gp,h.gr),r.loop("blue_pull",h.pull,h.pp),r.loop("max_blue",h.max,h.mp,h.mr)}gather(e,t,n){let{parts:i,arcs:r,shocks:a,sound:o}=this.fx,l=this.reds.some(m=>m.t>et.redWait||m.max),c=this.blues.some(m=>m.on&&m.state==="held"),h=t.some(m=>m.grip>.5&&m.trigger>.5)||t.some(m=>m.gone)||this.purple.busy||this.purple.near,d=this.mid=this.kin[0].palm.clone().add(this.kin[1].palm).multiplyScalar(.5),u=this.blues.find(m=>m.on&&(m.state==="max"||m.state==="sweep")),f=this.blues.find(m=>m.on&&m.state==="hover"&&m.p.distanceTo(d)<.7),p=this.circle.update(e,t[0].local,t[1].local,!l&&!c&&!h&&!this.hold&&(u||f||this.blues.some(m=>!m.on)));if(!this.ce&&p>.3)return this.needCE(),this.circle.clear(),0;let x=this.kin.map(m=>m.palm.clone().sub(n).dot(this.flat)),g=(x[0]+x[1])/2;if(this.pushed=g-this.ext,this.ext=kt(this.ext,g,yt(3,e)),!u&&!f&&p>.12){let m=gt(.12,1,p);if(this.seed.set(d,.012+m*.055,.35+m*.8,e),Object.assign(this.snd,{gather:.15+m*.75,gp:d,gr:.85+m*.5}),dn(d,ye,m*1.1,2.4,m*.5),this.out.lift=Math.max(this.out.lift,m*.5),this.out.flutter=Math.max(this.out.flutter,m*.5),this.out.aura.set(.02,.1,.3).multiplyScalar(m),this.beat){i.inflow(d,.15,.55,ye,1+Math.floor(m*4),9,.006);for(let y of this.kin)Math.random()<m*.25&&r.add(y.palm,d,ye,.004,.09,.3)}this.both(.1+m*.4,20)}else this.seed.set(d,0,0,e);if(!u&&!f&&p>=1){let m=this.blues.find(y=>!y.on);this.circle.clear(),m&&(Object.assign(m,{on:!0,state:"hover",age:0,hand:-1,r:.067,kick:0,q:0,ready:!1,armed:!1,fed:0,idle:0,caught:!1,ending:!1}),m.p.copy(d),m.v.set(0,0,0),a.add("shell",d,ye,.6,.06,.3),a.add("flash",d,ye,.5,1.1,.35),o.play("blue_form",{p:d,from:.3}),this.both(.9,120),this.say("blue-made"))}return p}poses(e,t,n){let{sound:i}=this.fx;t.forEach((r,a)=>{let o=r.grip>.5,l=r.trigger>.5,c=this.kin[a],h=this.reds[a];if(r.raw=r.gone?"none":o&&l?"fist":o?"point":l?"two":"open",r.pose=r.raw==="open"?h.max||c.sp>1&&this.hold?"palm":n>.08?"cup":"open":r.raw,r.charge=0,o&&!this.prevGrip[a]){let d=this.blues.find(u=>u.on&&u.state==="hover"&&u.age>.15&&u.p.distanceTo(c.palm)<.24+u.r);if(d)d.state="held",d.hand=a,d.ready=!1,d.q=0,i.play("blue_grab",{p:d.p,vol:.8}),this.haptic(a,.7,60),this.say("blue-grabbed");else if(!this.hold){let u=this.dummy.near(c.palm);u.d<.24&&(this.hold={i:a,k:u.k,hits:0,cool:0,since:0,clear:!0},this.dummy.grab(u.k,c.palm),i.play("dummy_grab",{p:c.palm}),this.haptic(a,.6,70),this.say("dummy-grabbed"))}}this.prevGrip[a]=o})}melee(e,t,n){let{parts:i,arcs:r,shocks:a,sound:o}=this.fx,l=this.dummy,c=this.hold;if(c){let h=t[c.i],d=1-c.i,u=t[d],f=this.kin[d];if(h.pose="grab",c.cool-=e,c.since+=e,c.since>4&&(c.hits=0),h.grip<.35||!l.pin)l.release(),this.hold=null,this.say("dummy-released");else{l.pin.p.copy(this.kin[c.i].palm);let p=l.near(f.palm);if((p.d>.3||f.sp<.5)&&(c.clear=!0),u.raw==="open"&&c.clear&&c.cool<=0&&f.sp>et.palmSpeed&&p.d<.25){c.hits++,c.cool=.2,c.since=0,c.clear=!1;let x=f.palm.clone(),g=f.v.clone().normalize(),m=c.hits/et.palmHits;if(this.say("palm-"+c.hits),a.add("flash",x,fn,.25,.6+m*.9,.22),a.add("ring",x,fn,.06,.5+m*1.1,.32,g),a.add("shell",x,fn,.05,.35+m*.5,.28),i.outflow(x,.04,fn,18+c.hits*14,3+c.hits*1.6,.008,.35),i.smoke(x,.08,4,Qi,1.6,.22),l.flash(Nt,.8),l.shove(x,g,2.5+c.hits),this.haptic(d,.6+m*.4,90),this.haptic(c.i,.4+m*.4,90),c.hits>=et.palmHits){let y=this.flat.clone().lerp(g,.15).setY(.24).normalize();this.hold=null,l.release(),l.launch(y,et.palmLaunch),this.hit(et.hurt.palm[2]),this.say("palm-launch"),o.play("palm_launch",{p:x,vol:1.4}),this.both(1,240);for(let M=0;M<4;M++)this.later(M*.05,()=>a.add("ring",x.clone().addScaledVector(y,.3+M*.8),fn,.1,1+M*.5,.5,y));a.add("disc",x,fn,.2,5,.6),i.chips(x,1.2,50,4,4.5),i.smoke(x,.2,12,Qi,5,.6),this.streaks(x,y,fn,50,12,26,.3);for(let M=0;M<6;M++)r.add(x,x.clone().addScaledVector(Ze(),Z(.5,1.4)),fn,.012,.18,.25);this.boomRing(x,fn,.3,18),this.trail=.55}else this.hit(et.hurt.palm[c.hits-1]),o.play("palm_hit",{p:x,rate:.9+c.hits*.14,vol:1.2})}}}this.trail>0&&(this.trail-=e,this.beat&&(i.smoke(l.center,.15,1,Qi,.4,.35),this.streaks(l.center,this.flat.clone().negate(),fn,2,1,4,.4))),t.forEach((h,d)=>{let u=this.kin[d],f=this.punch[d];if(f.cool-=e,u.sp<.9&&(f.ready=!0),f.pow){f.swing-=e;let m=()=>{let y=f.pow;return f.pow=0,f.swing=0,y};if(h.raw==="fist"&&l.near(u.palm).d<.17)this.strike(d,f.dir,m());else if(f.swing<=0){let y=m();this.gust(u.palm.clone().addScaledVector(f.dir,.12),f.dir,y)}}else(f.swing=(f.swing||0)-e)>0&&l.near(u.palm).d<.14&&(f.swing=0,this.hit(et.hurt.fist),l.launch(f.dir.clone().setY(.15).normalize(),3.5),l.flash(Nt,.5),o.play("palm_hit",{p:u.palm,rate:1.15}),this.haptic(d,.8,80),a.add("flash",u.palm,fn,.1,.5,.15),this.say("fist-hit"));if(h.raw!=="fist"||h.pose!=="fist"||!f.ready||f.cool>0||u.sp<et.punchSpeed)return;let p=u.v.clone().normalize();if(p.dot(this.fwd)<.4)return;if(p.lerp(this.fwd,.4).normalize(),f.ready=!1,f.cool=.22,!this.ce){f.swing=.22,f.dir=p;return}let x=Ae(u.sp/3,.8,1.6),g=l.near(u.palm).d;if(this.haptic(d,.9,110),!l.dead&&g<.8&&l.center.clone().sub(u.palm).setY(0).normalize().dot(p)>.5){f.swing=.2,f.dir=p,f.pow=x;return}this.gust(u.palm.clone().addScaledVector(p,.12),p,x)})}strike(e,t,n){let{parts:i,shocks:r,sound:a}=this.fx,o=this.dummy,l=this.kin[e].palm.clone().addScaledVector(t,.08);if(this.say("ce-punch"),this.sure||Math.random()<et.blackFlash)return this.blackFlash(e,l,t,n);o.launch(t.clone().setY(t.y*.5+.22).normalize(),11*n),this.hit(et.hurt.ceFist*n),o.flash(ye,.9),this.both(.4,60),this.haptic(e,1,140),a.play("palm_hit",{p:l,rate:.85,vol:1.3}),a.play("punch_wind",{p:l,vol:.7}),r.add("flash",l,ye,.2,1.3,.2),r.add("ring",l,fn,.06,1.1,.3,t),r.add("shell",l,ye,.05,.8,.3);for(let c=0;c<16;c++)i.flame(l.clone(),Ze().multiplyScalar(.6).add(t).multiplyScalar(Z(1.5,5)),Z(.05,.1),.3);this.streaks(l,t,ye,26,6,18,.5)}blackFlash(e,t,n,i){let{parts:r,arcs:a,shocks:o,sound:l,shade:c}=this.fx,h=this.dummy;this.say("black-flash"),l.play("black_flash",{vol:1.9}),this.both(1,420),this.zone=6,this.fx.freeze=.15,c.hit(t);let d=Ze().cross(n).normalize(),u=(f,p,x,g)=>{for(let m=0;m<f;m++){let y=d.applyAxisAngle(n,6.283/f+Z(-.4,.4)).clone().addScaledVector(n,Z(-.25,1)).normalize();a.black(t,y,p*Z(.6,1.3),x,g)}};o.add("ink",t,qe,.9,1.5,.3),o.add("flash",t,qe,.8,3,.45),u(8,1.7,.034,.32),r.sparks(t,70,2,11,.016,.7),r.outflow(t,.05,qe,60,9,.012,.5),this.later(.13,()=>{let f=h.center.clone();u(5,2.4,.04,.34),o.add("ring",t,qe,.1,3.2,.4,n),o.add("shell",t,qe,.1,2.8,.45),o.add("disc",t,qe,.3,7,.7),r.chips(t,1.6,90,6,5),r.rocks(t,1.2,14,5),r.smoke(new V(f.x,.3,f.z),.4,9,Qi,5,.8),this.streaks(t,n,qe,60,12,32,.3),this.boomRing(t,qe,1.2,20)});for(let f=0;f<9;f++)this.later(.2+f*.055,()=>{let p=h.center;for(let x=0;x<2;x++)a.black(p,Ze(),Z(.4,.9),.017,.14);r.sparks(p,5,1,4,.011,.4)});h.launch(n.clone().setY(n.y*.5+.2).normalize(),26+4*i),h.flash(qe,1),this.hit(et.hurt.ceFist*et.hurt.black*i,"#ff3344","BLACK FLASH")}gust(e,t,n){let{parts:i,shocks:r,sound:a}=this.fx;this.say("punch-wind"),a.play("punch_wind",{p:e.clone().addScaledVector(t,.6),vol:.9+n*.3,rate:Z(.92,1.08)}),this.gusts.push({p:e,dir:t,pow:n,t:0,ring:0,hit:!1}),r.add("flash",e,fn,.15,.7*n,.16),r.add("ring",e,fn,.06,.6*n,.25,t),this.streaks(e,t,fn,34,9,24,.22);for(let o=0;o<9;o++)i.flame(e.clone(),Ze().multiplyScalar(.35).add(t).multiplyScalar(Z(2,6)),Z(.04,.08),.26);e.y<1.9&&i.smoke(new V(e.x,.2,e.z).addScaledVector(t,.8),.3,5,Qi,2,.4)}streaks(e,t,n,i,r,a,o){for(let l=0;l<i;l++)this.fx.parts.add({p:e.clone().addScaledVector(Ze(),.07),v:Ze().multiplyScalar(o).add(t).normalize().multiplyScalar(Z(r,a)),c:Math.random()<.3?Nt:n,s:Z(.006,.015),life:Z(.18,.5),a:.75,drag:2,st:.05})}windUpdate(e){let{parts:t,shocks:n}=this.fx,i=this.dummy;this.gusts=this.gusts.filter(r=>{r.t+=e,r.p.addScaledVector(r.dir,19*e);let a=.4+r.t*2.2,o=1-r.t/.55;if(o<=0)return!1;if(dn(new V(r.p.x,Math.max(.2,r.p.y*.35),r.p.z),Nt,0,1,-3.2*r.pow*o),(r.ring-=e)<0&&(r.ring=.055,n.add("ring",r.p,fn,a*.35,a*1.15*r.pow,.3,r.dir)),this.beat){let l=new V(0,1,0).cross(r.dir).normalize(),c=new V().crossVectors(r.dir,l);for(let h=0;h<5;h++){let d=r.t*38+h*1.257,u=l.clone().multiplyScalar(Math.cos(d)).addScaledVector(c,Math.sin(d));t.add({p:r.p.clone().addScaledVector(u,a*.6),v:r.dir.clone().multiplyScalar(9).addScaledVector(u,2.5),c:fn,s:.011,life:.32,a:.7*o,drag:3,st:.06})}r.p.y<2.4&&t.chips(r.p,.7*a,3,2.6,1.5)}if(!r.hit&&i.center.distanceTo(r.p)<.75+a*.5){r.hit=!0;let l=et.punchPower*r.pow*(.5+.5*o);i.launch(r.dir.clone().add(new V(0,.28,0)).normalize(),l),this.hit(et.hurt.wind*r.pow),i.flash(Nt,.7),this.fx.sound.play("dummy_hit",{p:i.center}),this.say("punch-hit"),n.add("flash",i.center,fn,.3,1.3,.22)}return!0})}blue(e,t,n,i,r){let{parts:a,arcs:o,shocks:l,sound:c}=this.fx,h=this.dummy,d=this.beat;if(!t.on){t.vis.set(t.p,0,0,e);return}t.age+=e;let u=0,f=0,p=r>.1;if(t.state==="hover"){if(t.v.multiplyScalar(Math.exp(-4*e)),t.p.addScaledVector(t.v,e),t.p.y+=Math.sin(this.clock*2.4)*6e-4,p&&t.p.distanceTo(this.mid)<.7&&(t.p.lerp(this.mid,yt(9,e)),t.age=.3,t.q=Math.min(1,t.q+e/et.maxBlueCharge),t.q>=1&&!t.ready&&(t.ready=!0,c.play("max_ready",{p:t.p}),l.add("shell",t.p,ye,1.6,.12,.35),l.add("flash",t.p,ye,.6,1.6,.35),l.add("disc",t.p,ye,3.5,.2,.5),this.both(1,200),this.say("max-blue-ready"))),t.ready){t.p.lerp(this.mid,yt(this.mid.distanceTo(t.p)<.6?10:0,e)),this.both(.35,20),d&&Math.random()<.5&&o.add(t.p,t.p.clone().addScaledVector(Ze(),Z(.15,.4)),ye,.007,.1,.35);let x=this.kin.map(g=>g.v.dot(this.flat));if(!this.lost.some(Boolean)&&Math.min(x[0],x[1])>.55&&this.pushed>.1)return this.pushOut(t,i)}if(t.r=kt(t.r,.085+t.q*.055+(t.ready?.02:0),yt(5,e)),Object.assign(this.snd,{gather:.3+t.q*.6,gp:t.p,gr:1.15-t.q*.35}),this.out.lift=Math.max(this.out.lift,t.q*.8),t.q>.02&&(this.out.aura.set(.02,.1,.3).multiplyScalar(t.q),this.out.flutter=Math.max(this.out.flutter,t.q)),d&&a.inflow(t.p,.2,.5+t.q*1.2,ye,2+Math.floor(t.q*5),8+t.q*6,.005+t.q*.004),t.age>15)return this.implode(t)}else if(t.state==="held"){let x=n[t.hand],g=this.kin[t.hand];x.pose="grab",t.p.lerp(g.palm,yt(34,e)),t.r=kt(t.r,.062,yt(8,e)),this.haptic(t.hand,.12,20),Object.assign(this.snd,{gather:.3,gp:t.p,gr:1.2}),d&&a.inflow(t.p,.2,.5,ye,2,8,.005),x.grip<.35&&(t.hand=-1,t.v.copy(g.v).multiplyScalar(1.8).clampLength(0,19),g.sp>.7?(t.state="fly",t.age=0,t.ending=!1,c.play("blue_throw",{p:t.p.clone().addScaledVector(t.v,.06)}),l.add("shell",t.p,ye,.08,.7,.35),this.say("blue-thrown")):(t.state="hover",t.age=.2))}else if(t.state==="fly"){let x=t.age<.45?.5:2.6;t.v.multiplyScalar(Math.exp(-x*e)),t.p.addScaledVector(t.v,e),t.p.y<.55&&(t.p.y=.55,t.v.y=Math.abs(t.v.y)*.4),u=gt(0,.3,t.age),t.r=kt(t.r,.27,yt(3,e));let g=et.blueLife;if(t.age>g-.5&&(t.r=kt(t.r,.42,yt(6,e))),t.age>g-.33&&!t.ending&&(t.ending=!0,c.play("blue_end",{p:t.p,vol:1.2})),h.center.distanceTo(t.p)<1.1&&t.v.multiplyScalar(Math.exp(-9*e)),this.drag(t,et.bluePull*u,et.blueReach),d&&(a.inflow(t.p,1.4,5.5,ye,7,19,.019),t.p.y<3&&a.chips(t.p,3.2,3,1,0,t.p),Math.random()<.4&&o.add(t.p,t.p.clone().addScaledVector(Ze(),Z(.5,1.2)),ye,.016,.12,.35)),(t.kick-=e)<0&&(t.kick=.42,l.add("shell",t.p,ye,3,.25,.42),t.p.y<2.2&&l.add("disc",t.p,ye,4.6,.4,.5)),u>=this.snd.pull&&(this.snd.pull=u,this.snd.pp=t.p),t.age>g||Math.abs(t.p.x)>Lt+12||Math.abs(t.p.z)>Lt+12)return this.implode(t)}else if(t.state==="max"){t.p.lerp(t.to,yt(3.4,e));let x=t.fed/et.maxBlueFeed;if(f=.35+x*.65,u=gt(0,.5,t.age),p?(t.fed=Math.min(et.maxBlueFeed,t.fed+e),t.idle=0,this.both(.2+x*.5,20)):t.idle+=e,t.r=kt(t.r,.3+x*.62,yt(3,e)),this.drag(t,et.maxBluePull*(.45+.55*x)*u,et.maxBlueReach),Object.assign(this.snd,{max:.55+x*.45,mp:t.p,mr:.85+x*.3}),this.out.lift=.4+x*.6,this.out.flutter=1,this.out.aura.set(.03,.14,.45).multiplyScalar(.4+x*.6),this.storm(t,x,e),d&&p&&Math.random()<.5&&o.add(this.kin[Math.random()<.5?0:1].palm,t.p,ye,.008+x*.008,.1,.12),t.fed>=et.maxBlueFeed&&!t.armed&&(t.armed=!0,t.wait=0,c.play("max_ready",{p:t.p,vol:1.3,rate:.8}),l.add("shell",t.p,Nt,5,.9,.4),l.add("flash",t.p,ye,2,5,.5),this.both(1,300),this.say("max-blue-armed")),t.armed){t.wait+=e;let g=t.wait>.45&&this.swipe();g&&(t.state="sweep",t.age=0,t.dir=g.dir,t.kick=0,c.play("max_sweep",{vol:1.5}),this.haptic(g.i,1,400),l.add("flash",t.p,ye,2,6,.35),l.add("ring",t.p,Nt,.5,5,.45,t.dir),this.say("max-blue-swiped"))}if(t.idle>(t.armed?9:3.5))return h.dead?this.hang(t):this.implode(t,1)}else if(t.state==="hang"){if(f=.7,t.p.lerp(t.to,yt(2,e)),t.p.y+=Math.sin(this.clock*1.3)*.002,t.r=kt(t.r,.85,yt(2,e)),Object.assign(this.snd,{max:.5,mp:t.p,mr:.8}),this.storm(t,.25,e),t.age>et.hangTime)return this.implode(t,1)}else{f=1,u=1;let x=Rm.copy(t.dir).multiplyScalar(et.maxBlueSpeed*gt(0,.22,t.age));if(t.p.addScaledVector(x,e),t.p.y<t.r*.8&&(t.p.y=t.r*.8),h.carry(t.p,x,3.2,e),this.drag(t,et.maxBluePull,et.maxBlueReach),this.storm(t,1,e),Object.assign(this.snd,{max:1,mp:t.p,mr:1.35}),this.out.flutter=1,d&&(this.streaks(t.p,t.dir.clone().negate(),ye,9,6,20,.5),t.p.y<3&&(a.chips(t.p,1.8,9,5,3),a.smoke(new V(t.p.x,.2,t.p.z),.5,1,Qi,2,.7))),(t.kick2=(t.kick2||0)-e)<0&&(t.kick2=.09,l.add("ring",t.p,ye,.8,3,.4,t.dir)),t.age>.3&&!t.cut&&h.center.distanceTo(t.p)<4&&(t.cut=!0),t.age>1.15||Math.max(Math.abs(t.p.x),Math.abs(t.p.z))>Lt)return(t.cut||h.center.distanceTo(t.p)<6)&&this.hit(et.hurt.maxBlueEnd,"#8cc8ff"),h.dead?this.hang(t):this.finishMax(t)}t.vis.set(t.p,t.r,1+f*.25,e),dn(t.p,ye,1.6+u*2.2+f*2.5,2.5+u*6+f*6,.4+t.q*.8+u*3+f*2.5),this.out.flutter=Math.max(this.out.flutter,Ae(1-t.p.distanceTo(i)/8)*(.35+u*.7))}hang(e){let t=Lt-4.5,n=this.headP,{shocks:i,sound:r}=this.fx;e.state="hang",e.age=0,e.to=new V(Ae(e.p.x,-t,t),3.6,Ae(e.p.z,-t,t));let a=e.to.clone().sub(n).setY(0);a.length()<7&&(a.lengthSq()<.01&&a.copy(this.flat),e.to.copy(n).add(a.setLength(7)),e.to.x=Ae(e.to.x,-t,t),e.to.z=Ae(e.to.z,-t,t),e.to.clone().sub(n).setY(0).length()<5&&e.to.sub(n).multiplyScalar(-1).setLength(7).add(n),e.to.y=3.6),i.add("shell",e.p,ye,5,1,.5),i.add("flash",e.p,ye,1,5,.5),r.play("max_ready",{p:e.p,rate:.65,vol:1.3}),this.both(.8,250),this.say("blue-hangs")}drag(e,t,n){let i=this.dummy;i.attract(e.p,t,n,Math.max(.5,e.r*1.7))<=7||(i.flash(ye,.18),i.center.distanceTo(e.p)<2.6&&this.bleed(e.state==="fly"?et.hurt.bluePerSec:et.hurt.maxBluePerSec,this.dtNow,"#8cc8ff"),e.caught||(e.caught=!0,this.fx.sound.play("dummy_hit",{p:i.center,vol:.6,rate:.85}),this.say("dummy-pulled")),this.beat&&Math.random()<.35&&this.fx.arcs.add(i.p[Math.random()*15|0],e.p,ye,.012,.1,.2))}storm(e,t,n){let{parts:i,arcs:r,shocks:a}=this.fx;if(this.beat){i.inflow(e.p,2.5,9,ye,8+Math.floor(t*7),26,.024+t*.012),i.chips(e.p,4+t*3,4+Math.floor(t*4),1.6,0,e.p),e.p.y<4.5&&Math.random()<.5+t*.5&&i.rocks(e.p,3+t*3,1+(t>.6?1:0),2,e.p);for(let o=0;o<2;o++)Math.random()<.3+t*.5&&r.add(e.p,e.p.clone().addScaledVector(Ze(),e.r+Z(.6,1.8+t)),ye,.022+t*.016,.13,.3)}(e.kick-=n)<0&&(e.kick=kt(.42,.24,t),a.add("shell",e.p,ye,4+t*3,e.r,.45),a.add("disc",e.p,ye,6+t*4,.6,.55))}pushOut(e,t){let{parts:n,shocks:i,sound:r}=this.fx,a=Lt-1;e.state="max",e.age=0,e.fed=0,e.idle=0,e.kick=.1,e.caught=!1,e.cut=!1,this.circle.clear(),this.say("max-blue-pushed"),e.to=t.clone().addScaledVector(this.flat,6.5),e.to.set(Ae(e.to.x,-a,a),1.9,Ae(e.to.z,-a,a)),r.play("max_push",{p:e.p,vol:1.3}),this.both(1,260),i.add("flash",e.p,ye,.5,2.2,.3);for(let o=0;o<3;o++)this.later(o*.07,()=>i.add("ring",e.p,ye,.15,1.6+o*.5,.45,this.flat));this.streaks(e.p,this.flat,ye,60,6,20,.35),n.chips(t,1.8,40,3,4),this.boomRing(t,ye,.6,13)}finishMax(e){let{parts:t,arcs:n,shocks:i,sound:r}=this.fx,a=e.p.clone(),o=e.dir;e.on=!1,e.vis.set(a,0,0,0),this.say("max-blue-gone"),i.add("shell",a,ye,7,.1,.28),r.play("max_end",{vol:1.6}),this.both(1,350),this.later(.2,()=>{i.add("flash",a,ye,2,8,.45),i.add("shell",a,ye,.3,9,.8),i.add("shell",a,Nt,.2,4,.4),i.add("disc",a,ye,.5,13,1),t.outflow(a,.3,ye,260,17,.03,.9),t.chips(a,3.5,110,8,6),t.smoke(a,.8,14,Qi,7,1.2);for(let l=0;l<12;l++)n.add(a,a.clone().addScaledVector(Ze(),Z(1.5,4)),ye,.035,.28,.28);this.boomRing(a,ye,1.5,19),this.dummy.center.distanceTo(a)<6&&(this.dummy.launch(o.clone().add(new V(0,.3,0)).normalize(),32),this.dummy.flash(ye,1))})}implode(e,t=0){let{parts:n,shocks:i,sound:r}=this.fx;e.on=!1,e.caught=!1,this.say("blue-ended");let a=1+t;i.add("shell",e.p,ye,1.6*a,.05,.25),i.add("flash",e.p,ye,.6,2.6*a,.4),i.add("shell",e.p,ye,.1,3.4*a,.6),n.outflow(e.p,.1,ye,110,6*a,.015,.7),e.ending||r.play("blue_end",{p:e.p,from:.3,vol:1.2}),e.ending=!1,e.vis.set(e.p,0,0,0),this.shock.t>1.1&&this.boomRing(e.p,ye,.5,15)}boomRing(e,t,n,i){this.shock={t:0,p:e.clone(),c:t,power:n,v:i},vt.uS.value.set(e.x,0,e.z,0)}red(e,t,n,i,r){let{parts:a,arcs:o,shocks:l,sound:c}=this.fx,h=this.reds[n],d=this.avatar,u=this.kin[n],f=()=>{h.snd&&(h.snd.stop(),h.snd=null,c.play("red_fizzle",{p:h.p,vol:.7})),h.said=!1};h.win=Math.max(0,h.win-e);let p=u.out.dot(this.fwd);!h.max&&h.win>0&&this.ce&&t.raw==="open"&&p>.4&&(h.max=!0,h.mt=0,h.lost=0,h.win=0,h.t=0,h.spent=!1,h.snd=c.play("maxred_charge",{p:u.palm,vol:1.2,rate:2/et.maxRedCharge}),l.add("shell",u.palm,qe,1.2,.05,.3),this.say("max-red-charging"));let x,g=!1,m;if(h.max){if(t.raw!=="open"||p<.1||!this.ce?h.lost+=e:h.lost=0,h.lost>.3){h.max=!1,f(),a.outflow(h.p,.05,qe,50,2,.01,.5),this.say("max-red-cancelled"),h.vis.set(h.p,0,0,e);return}g=!0,h.mt+=e,x=Ae(h.mt/et.maxRedCharge),m=u.out.clone().lerp(this.fwd,.3).normalize(),h.p.copy(d.palm[n]).addScaledVector(u.out,.07+x*.07)}else{let v=t.pose==="two"&&i<.3&&!this.purple.near&&!this.purple.busy,S=v&&this.ce;if(v&&!this.ce&&(h.dry=(h.dry||0)+e)>.5&&this.needCE(),v||(h.dry=0),!S){f(),h.t>et.redWait+.2&&!h.spent&&(a.outflow(h.p,.02,qe,24,1.2,.007,.4),this.say("red-cancelled")),h.t=0,h.spent=t.raw==="two"&&h.spent,h.vis.set(h.p,0,0,e);return}if(h.spent){h.vis.set(h.p,0,0,e);return}if(h.t+=e,m=d.fdir[n].clone(),h.p.copy(d.tip[n]).addScaledVector(m,.03),x=Ae((h.t-et.redWait)/et.redCharge),x<=0){h.vis.set(h.p,0,0,e);return}h.said||(h.said=!0,h.snd=c.play("red_charge",{p:h.p,vol:.95,rate:2.4/et.redCharge}),this.say("red-glowing"))}let y=g?2:1;t.charge=Math.min(1,x*(g?1.2:1)),h.snd&&h.snd.move(h.p);let M=x>.85?(x-.85)/.15:0;h.vis.set(h.p,(g?.022+x*.085:.008+x*.05)-M*.022*y,.5+x*.8+M*.6,e),dn(h.p,qe,(.5+x*2.4)*y,(1.6+x*3.5)*(g?1.5:1),-x*2.4*y),this.out.lift=Math.max(this.out.lift,x*(g?1.3:1)),this.out.flutter=Math.max(this.out.flutter,x),this.out.aura.x+=.4*x*y,this.out.aura.y+=.03*x,this.beat&&(a.outflow(h.p,.015*y,qe,(1+Math.floor(x*5))*y,(1+x*3)*y,.004+x*.005*y,.45),Math.random()<x*.5*y&&o.add(h.p,h.p.clone().addScaledVector(Ze(),(.08+x*.22)*y),qe,.004*y,.08,.35),x>.35&&Math.random()<.5*y&&a.chips(r,1.8*y,y,1.4*x*y+.4,.8*y),g&&a.inflow(h.p,.3,1.4,qe,3,12,.006)),h.pulse=(h.pulse||0)-e,h.pulse<0&&(h.pulse=kt(.42,.13,x),l.add("shell",h.p,qe,.03,(.18+x*.6)*(g?1.6:1),.4),g&&l.add("disc",r,qe,.3,2+x*3,.45)),this.haptic(n,.15+x*.7,20),g&&this.haptic(1-n,x*.4,20),this.hold||this.dummy.attract(h.p,-x*5*y,2.6*y);for(let v of this.blues)if(v.on&&v.state!=="held"&&v.state!=="hang"){let S=v.p.clone().sub(h.p),b=S.length();b<2.5&&v.v.addScaledVector(S.divideScalar(b+.01),x*9*y*e*(1-b/2.5))}x<1||(h.snd&&(h.snd.stop(.03),h.snd=null),h.vis.set(h.p,0,0,e),h.t=0,h.said=!1,h.spent=!g,h.max=!1,h.win=g?0:et.maxRedWindow,this.explode(h.p.clone().addScaledVector(m,.5*y),m,g?et.maxRedTimes:1),this.both(1,260*y))}explode(e,t,n=1){let{parts:i,arcs:r,shocks:a,sound:o}=this.fx,l=n>1,c=l?1.7:1.15;this.say(l?"max-red-burst":"red-burst"),a.add("flash",e,qe,1,3.4*c,.3),a.add("shell",e,qe,.1,3.4*c,.55),a.add("shell",e,Kc,.1,1.7*c,.28),a.add("shell",e,qe,.2,7.5*c,.95),a.add("disc",e,qe,.3,10*c,.9),i.outflow(e,.1,qe,170*c,14*c,.022*c,.75),i.outflow(e,.05,Nt,40,7,.012,.5);for(let u=0;u<70*n;u++)i.add({p:e,v:Ze().lerp(t,l?.7:.45).multiplyScalar(Z(9,24)*c),c:qe,s:Z(.012,.03)*c,life:Z(.35,.9),drag:1.8,st:.06});for(let u=0;u<40;u++)i.add({p:e.clone().addScaledVector(Ze(),Z(.3,2)*c),v:Ze().multiplyScalar(.5).add(OM),c:qe,s:Z(.006,.013),life:Z(1.2,2.8),drag:.6,g:-.35,st:.02});i.smoke(e,.3,14,new pe(.55,.06,.07),5*c,.8*c),i.chips(e,2.4*c,90,5.5*c,5*c);for(let u=0;u<12;u++)r.add(e,e.clone().addScaledVector(Ze(),Z(.8,2.6)*c),qe,.022*c,.22,.28);if(l)for(let u=1;u<=5;u++)this.later(u*.055,()=>{let f=e.clone().addScaledVector(t,u*2.3);a.add("ring",f,qe,.4,2.4+u*.5,.5,t),this.streaks(f,t,qe,26,12,34,.35),f.y<3.5&&(i.chips(f,1.6,26,7,4),i.smoke(new V(f.x,.3,f.z),.5,3,Qi,4,.9)),r.add(e,f,Kc,.05,.22,.12)});o.play(l?"maxred_burst":"red_burst",{vol:l?1.9:1.5}),this.boomRing(e,qe,l?1.8:1.1,l?21:16),l&&this.purple.redBolt(e,t);let h=et.redReach*(l?1.4:1),d=this.dummy.blast(e,et.redPower*n,h,t);d>0&&(this.hit(et.hurt.red*n*Ae(d/(et.redPower*n),.35,1.15),"#ff9a8c"),this.dummy.flash(qe,1),o.play("dummy_hit",{p:this.dummy.center}),this.say("dummy-blasted"));for(let u of this.blues)if(u.on&&u.state!=="held"&&u.state!=="hang"&&!(l&&u.state==="max")){let f=u.p.clone().sub(e),p=f.length();p<h&&(u.v.addScaledVector(f.divideScalar(p+.01).lerp(t,.3),24*n*(1-p/h)),r.add(e,u.p,Nt,.02,.25,.15),a.add("shell",u.p,ye,.1,1,.4),o.play("clash",{p:u.p,vol:.9,gap:.2}),u.state!=="fly"&&(u.state="fly",u.age=0,u.ready=!1,u.ending=!1),this.say("blue-repelled"))}}},Am=["bone_Hips","bone_Spine","bone_Spine1","bone_LeftArm","bone_RightArm","bone_LeftForeArm","bone_RightForeArm","bone_LeftHand","bone_RightHand","bone_LeftLeg","bone_RightLeg","bone_LeftAnkle","bone_RightAnkle","bone_LeftLegUpper","bone_RightLegUpper"],FM=new V,OM=new V(0,.5,0),Rm=new V;var uo=class{constructor(e,t,n,i){this.c=document.createElement("canvas"),this.c.width=i,this.c.height=Math.round(i*n/t),this.g=this.c.getContext("2d"),this.t=new Mi(this.c),this.t.colorSpace=Ct,this.m=new Xe(new Pn(t,n),new Qt({map:this.t,transparent:!0,depthWrite:!1,side:Pt})),this.m.renderOrder=25,this.m.visible=!1,this.m.frustumCulled=!1,e.add(this.m)}face(e){let t=this.m.position;this.m.rotation.set(0,Math.atan2(e.x-t.x,e.z-t.z),0)}},Zc=class{constructor(e,t){this.dummy=t,this.bar=new uo(e,1.15,.3,512),this.shown=-1,this.slow=1,this.nums=Array.from({length:10},()=>({l:new uo(e,.9,.34,256),t:9,v:new V})),this.i=0,this.tip=new uo(e,1,.2,768),this.tipT=0,this.tipText=""}damage(e,t,n="#fff"){let i=this.nums[this.i=(this.i+1)%this.nums.length],{g:r,c:a,t:o}=i.l;r.clearRect(0,0,a.width,a.height),r.textAlign="center",r.textBaseline="middle";let l=typeof e=="string",c=l?e:e>=9999?"MAX":String(Math.round(e));r.font=`italic 900 ${l?33:e>=300?84:64}px sans-serif`,r.lineJoin="round",r.lineWidth=12,r.strokeStyle="#101820",r.strokeText(c,a.width/2,a.height/2),r.fillStyle=n,r.fillText(c,a.width/2,a.height/2),o.needsUpdate=!0,i.t=0,i.l.m.visible=!0,i.l.m.position.copy(t),i.l.m.position.x+=Math.random()*.5-.25,i.l.m.position.y+=.45,i.big=l?1.7:e>=300?1.5:1,i.l.m.position.y+=l?.4:0,i.slow=l?.6:1}hint(e){if(this.tipT=1.6,this.tipText===e)return;this.tipText=e;let{g:t,c:n,t:i}=this.tip;t.clearRect(0,0,n.width,n.height),t.fillStyle="#17202be6",t.beginPath(),t.roundRect(4,4,n.width-8,n.height-8,30),t.fill(),t.textAlign="center",t.textBaseline="middle",t.font="bold 54px sans-serif",t.fillStyle="#9fd0ff",t.fillText(e,n.width/2,n.height/2+3),i.needsUpdate=!0}update(e,t,n){let i=this.dummy,r=Ae(i.hp/i.max),a=this.bar;this.slow+=Math.max(r-this.slow,Math.min(0,(r-this.slow)*Math.min(1,e*3)));let o=Math.round(r*400)+"|"+Math.round(this.slow*400)+i.dead;if(o!==this.shown){this.shown=o;let{g:h,c:d,t:u}=a,f=d.width,p=d.height;h.clearRect(0,0,f,p),h.textBaseline="middle",h.font="bold 40px sans-serif",h.lineWidth=9,h.strokeStyle="#101820",h.fillStyle="#fff",h.textAlign="left";let x=i.dead?"Defeated":"Practice Dummy";h.strokeText(x,14,32),h.fillText(x,14,32),h.textAlign="right";let g=String(Math.ceil(Math.max(0,i.hp)));h.strokeText(g,f-14,32),h.fillText(g,f-14,32),h.fillStyle="#101820",h.beginPath(),h.roundRect(6,64,f-12,56,14),h.fill();let m=(y,M)=>{y>.002&&(h.fillStyle=M,h.beginPath(),h.roundRect(14,72,(f-28)*y,40,8),h.fill())};m(this.slow,"#f4ead0"),m(r,r>.5?"#4fc44a":r>.22?"#f0ad2c":"#e2382f"),u.needsUpdate=!0}a.m.visible=!i.gone;let l=i.state==="down"?i.center.y+.75:i.p[0].y+.42;a.m.position.lerp(BM.set(i.center.x,Math.max(.8,l),i.center.z),Math.min(1,e*14)),a.face(t),a.m.scale.setScalar(Ae(a.m.position.distanceTo(t)/5,1,2.6));for(let h of this.nums){if(h.t>1){h.l.m.visible=!1;continue}h.t+=e*h.slow,h.l.m.position.y+=e*(1.1-h.t*.8),h.l.face(t),h.l.m.scale.setScalar(h.big*(1+.6*Math.max(0,1-h.t*9))*Ae(h.l.m.position.distanceTo(t)/5,1,2.6)),h.l.m.material.opacity=Ae((1-h.t)*3)}this.tipT-=e;let c=this.tip;c.m.visible=this.tipT>0,c.m.visible&&(c.m.position.copy(t).addScaledVector(n,1.5),c.m.position.y=t.y-.28,c.face(t),c.m.material.opacity=Ae(this.tipT*2.5))}},BM=new V;var Cm=.76,zM=[{n:"shoulder",at:0,cut:.075,bone:"Arm"},{n:"elbow",at:.258,cut:.235,bone:"Arm"},{n:"wrist",at:.518,cut:.5,bone:"ForeArm"}],fo=[["bone",0,1.6],["nerves",1.45,2.8],["arteries",2.65,4],["skin",3.85,5.3],["clothes",5.2,6.3]],fi=(s,e,t)=>new pe(s,e,t),po=fi(.95,.89,.74),Im=fi(.42,.05,.05),wd=fi(.62,.05,.06),Pm=fi(.42,.015,.03),kM=fi(.95,.72,.42),kr=fi(1,.8,.22),Hr=fi(.85,.02,.04),Jc=fi(.16,.22,.62),ds=fi(.31,.003,.008),gw=fi(.62,.67,.72),HM=s=>`${s?`#include <common>
#include <skinning_pars_vertex>
`:""}uniform float uMirrorX; attribute vec3 tint; attribute vec3 info; varying vec3 vN,vW,vC,vP; varying vec3 vI;
void main(){ vC=tint; vI=info; vP=position; ${s?`
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  vN=normalize(objectNormal); vec4 sv=bindMatrix*vec4(position,1.); vec3 w=(boneMatX*sv*skinWeight.x+boneMatY*sv*skinWeight.y+boneMatZ*sv*skinWeight.z+boneMatW*sv*skinWeight.w).xyz;`:`
  vec4 q=vec4(position,1.); mat3 m3=mat3(modelMatrix);
  #ifdef USE_INSTANCING
  q=instanceMatrix*q; m3=m3*mat3(instanceMatrix);
  #endif
  vN=normalize(m3*normal); vec3 w=(modelMatrix*q).xyz;`}
  vW=w; if(uMirrorX>-90.) w.x=2.*uMirrorX-w.x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,VM=`varying vec3 vN,vW,vC,vP; varying vec3 vI; uniform vec3 uSun,uCam; uniform float uMirrorX,uBase,uGlow,uTime; uniform vec4 uFront; ${Ii} ${Dn}
void main(){ vec3 cam=uCam; if(uMirrorX>-90.) cam.x=2.*uMirrorX-cam.x; vec3 n=normalize(vN),v=normalize(cam-vW); if(dot(n,v)<0.) n=-n; vec3 c=vC; float hot=0.;
  if(uBase>=0.){ if(vI.x<uBase-.004) discard; float f=vI.y<.5?uFront.x:vI.y<1.5?uFront.y:vI.y<2.5?uFront.z:uFront.w; float e=f+(n3(vP*160.)-.5)*.02-vI.x; if(e<0.) discard; hot=exp(-e*42.)*uGlow; }
  float l=smoothstep(.0,.1,dot(n,uSun)); c*=mix(vec3(.55,.5,.66),vec3(1.),l);
  float s=pow(max(dot(n,normalize(uSun+v)),0.),60.); c+=vec3(1.,.93,.9)*smoothstep(.25,.4,s)*vI.z*.85; c+=vec3(.5,.3,.35)*pow(1.-max(dot(n,v),0.),3.)*vI.z*.35;
  c+=(c*1.4+.05)*energyLight(vW,n); c+=(vec3(.12,.5,1.)*1.5+vec3(.7)*hot)*hot; gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`,mo=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.x=[],this.si=[],this.sw=[]}vert(e,t,n,i,r){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.c.push(n.r,n.g,n.b),this.i.push(...i),r&&(this.si.push(...r[0]),this.sw.push(...r[1])),this.p.length/3-1}tube(e,t,n,i,r=!0){let a=new V,o=new V(1,.3,.2),l=new V,c=new V,h=new V,d;e.forEach((u,f)=>{a.copy(e[Math.min(f+1,e.length-1)].p).sub(e[Math.max(f-1,0)].p).normalize(),o.addScaledVector(a,-o.dot(a)).normalize(),l.crossVectors(a,o);let p=[];for(let x=0;x<t;x++){let g=x/t*6.28318;c.copy(o).multiplyScalar(Math.cos(g)).addScaledVector(l,Math.sin(g)),p.push(this.vert(h.copy(u.p).addScaledVector(c,u.r),c,u.c,[u.T,n,i],u.sk))}if(d)for(let x=0;x<t;x++){let g=(x+1)%t;this.x.push(d[x],p[x],d[g],d[g],p[x],p[g])}if(r&&(f===0||f===e.length-1)){let x=this.vert(h.copy(u.p).addScaledVector(a,f?u.r*.6:-u.r*.6),c.copy(a).multiplyScalar(f?1:-1),u.c,[u.T,n,i],u.sk);for(let g=0;g<t;g++)this.x.push(x,p[g],p[(g+1)%t])}d=p})}geo(){let e=new At,t=(n,i,r)=>e.setAttribute(n,new st(i,r));return t("position",this.p,3),t("normal",this.n,3),t("tint",this.c,3),t("info",this.i,3),this.si.length&&(e.setAttribute("skinIndex",new rs(this.si,4)),t("skinWeight",this.sw,4)),e.setIndex(this.x),e}},jc=class{constructor(e,t,n,i,r){Object.assign(this,{scene:e,avatar:t,fx:n,haptic:i,hint:r}),this.time=0,this.log=[],this.pieces=[],this.drops=[],this.pressed=!1,this.stain=0,this.common={...vt,uSun:{value:Zi},uCam:t.uni.uCam},this.top=t.top,this.sk=this.top.skeleton,this.index=Object.fromEntries(this.sk.bones.map((a,o)=>[a.name,o])),this.arms=[0,1].map(a=>this.arm(a)),this.saw(),this.blood()}say(e){this.log.push({e,t:+this.time.toFixed(2)}),this.log.length>80&&this.log.shift()}mat(e,t,n){return new bt({vertexShader:HM(e),fragmentShader:VM,side:Pt,uniforms:{...this.common,uBase:{value:-1},uGlow:{value:0},uFront:{value:new je},...t,uMirrorX:{value:n?this.avatar.mirrorX:-100}},...n?{stencilWrite:!0,stencilRef:1,stencilFunc:Lr}:{}})}pair(e,t={},n=this.scene){let i=new Xe(e,this.mat(!1,t)),r=new Xe(e,this.mat(!1,t,!0));r.renderOrder=6,r.frustumCulled=i.frustumCulled=!1;let a=new Bt;return a.add(i,r),n.add(a),a}arm(e){let t=e?"Right":"Left",n=this.avatar.rest,i=D=>n[`bone_${t}${D}`].p,r=i("Arm"),a=i("ForeArm"),o=i("Hand"),l=o.clone().sub(r).normalize(),c=new V().crossVectors(l,new V(0,0,1)).normalize(),h=new V().crossVectors(l,c),d=D=>this.index[`bone_${t}${D}`],u=D=>D.clone().sub(r).dot(l),f=new mo,p=D=>{let H=gt(.225,.29,D),K=gt(.5,.535,D);return K>0?[[d("ForeArm"),d("Hand"),0,0],[1-K,K,0,0]]:[[d("Arm"),d("ForeArm"),0,0],[1-H,H,0,0]]},x=D=>D<.258?r.clone().lerp(a,D/.258):a.clone().lerp(o,(D-.258)/.26),g=(D,H,K)=>x(D).addScaledVector(c,H).addScaledVector(h,K),m=[0,1,2,3,4].map(D=>{let H=n[`bone_${t}_Finger${D}1`].p,K=n[`bone_${t}_Finger${D}2`].p,se=K.clone().sub(H).normalize();return{k:D,A:H,B:K,end:K.clone().addScaledVector(se,D?.036:.026),a:d(`_Finger${D}1`),b:d(`_Finger${D}2`)}}),y=D=>[[D,0,0,0],[1,0,0,0]],M=y(d("Hand")),v=(D,H,K,se,he,ze=9)=>{let Y=[];for(let le=0;le<=ze;le++){let xe=le/ze,Ie=Math.abs(xe*2-1),ie=D.clone().lerp(H,xe);Y.push({p:ie,r:K+(se-K)*gt(.62,.93,Ie)*(1-.35*gt(.95,1,Ie)),T:u(ie),c:po,sk:typeof he=="function"?he(u(ie)):he})}f.tube(Y,9,0,.12)},S=y(d("Arm")),b=y(d("ForeArm")),_=D=>D>.4?p(D):b;v(x(0),x(.247),.0125,.023,S,14),v(g(.264,.004,.012),g(.526,.002,.01),.0075,.0125,_,16),v(g(.258,-.004,-.011),g(.524,-.002,-.009),.0068,.0115,_,16);for(let[D,H,K]of[[.522,.012,.004],[.524,-.004,-.004],[.523,-.018,.003],[.534,.006,0],[.535,-.012,-.002]]){let se=g(.51,0,0).addScaledVector(l,D-.51).addScaledVector(h,H).addScaledVector(c,K);v(se.clone().addScaledVector(l,-.005),se.clone().addScaledVector(l,.006),.0075,.006,M,3)}for(let D of m){let H=o.clone().lerp(D.A,D.k?.26:.2);v(H,D.A.clone().lerp(o,.06),.0036,.0062,M,7),v(D.A,D.B.clone().lerp(D.A,.05),.0036,.0056,y(D.a),6),v(D.B,D.end,.003,.0048,y(D.b),6)}let w=(D,H,K,se,he,ze,Y,le,xe,Ie)=>{let ie=[],Ne=Math.ceil((he-se)/.013);for(let rt=0;rt<=Ne;rt++){let Re=se+(he-se)*rt/Ne,nt=ze+Y*Re*6+Math.sin(Re*38+xe)*.32,lt=le*(1-.32*gt(.3,.52,Re))*(1+.16*Math.sin(Re*61+xe*2)),te=g(Re,Math.cos(nt)*lt,Math.sin(nt)*lt);ie.push({p:te,r:K*(1-.35*(Re-se)),T:Re,c:H,sk:p(Re)})}f.tube(ie,6,D,Ie);for(let rt=3;rt<ie.length-3;rt+=3+((xe*7+rt)%3|0)){let Re=ie[rt],nt=Ze().addScaledVector(l,1.1).normalize(),lt=[],te=Z(.02,.045);for(let de=0;de<=4;de++){let ue=Re.p.clone().addScaledVector(nt,te*de/4);ue.x+=Math.sin(de*2+rt)*.0025,ue.z+=Math.cos(de*1.7+rt)*.0025;let Le=x(Re.T),_e=ue.distanceTo(Le);_e>.034&&ue.sub(Le).multiplyScalar(.034/_e).add(Le),lt.push({p:ue,r:K*(.5-de*.09),T:Re.T+te*de/4,c:H,sk:Re.sk})}f.tube(lt,4,D,Ie)}return ie[ie.length-1]},R=(D,H,K,se,he,ze,Y)=>{let le=new V().copy(h).multiplyScalar(ze*.0045).addScaledVector(c,ze*.004),xe=[{...se,r:K}],Ie=(ie,Ne)=>xe.push({p:ie.clone().add(le),r:K*(1-xe.length*.05),T:u(ie),c:H,sk:Ne});for(let ie=1;ie<5;ie++)Ie(se.p.clone().sub(le).lerp(he.A,ie/5).addScaledVector(c,Math.sin(ie*1.9+he.k)*.003),M);Ie(he.A,y(he.a)),Ie(he.A.clone().lerp(he.B,.5),y(he.a)),Ie(he.B,y(he.b)),Ie(he.B.clone().lerp(he.end,.85),y(he.b)),f.tube(xe,5,D,Y)},E=[w(1,kr,.0024,.02,.52,.4,.5,.021,1,.3),w(1,kr,.0021,.02,.52,2.6,-.4,.023,2.4,.3),w(1,kr,.0019,.05,.52,4.6,.7,.022,4.1,.3)];m.forEach(D=>R(1,kr,.0014,E[D.k%3],D,1,.3));let I=[w(2,Hr,.0042,0,.52,1.4,.3,.017,.6,1),w(2,Hr,.0031,.24,.52,3.6,-.5,.018,3.3,1),w(2,Jc,.0031,0,.52,5.5,.3,.028,5.2,.8),w(2,Jc,.0026,.03,.52,3.1,.6,.029,1.9,.8)];m.forEach(D=>{R(2,Hr,.0019,I[D.k%2],D,-1,1),R(2,Jc,.0015,I[2+D.k%2],D,1.7,.8)});let F=D=>kt(.05,.041,gt(0,.2,D))-.004*gt(.2,.26,D)+.003*Math.sin(Ae((D-.26)/.15)*Math.PI)-.009*gt(.36,.51,D),L=this.avatar.skinTone,N=[];for(let D=0;D<=30;D++){let H=.01+.515*D/30;N.push({p:x(H),r:F(H),T:H,c:L,sk:p(H)})}f.tube(N,14,3,.08);let k={uBase:{value:9},uGlow:{value:0},uFront:{value:new je}},G=f.geo(),z=D=>{let H=new Hi(G,this.mat(!0,k,D));return H.bind(this.sk,this.top.bindMatrix),H.frustumCulled=!1,H.matrixAutoUpdate=!1,H.visible=!1,D&&(H.renderOrder=6),this.scene.add(H),H};return{i:e,s:t,S:r,u:l,v:c,w:h,line:x,own:k,inner:[z(!1),z(!0)],uni:this.avatar.uni.uArm.value[e],cut:null,heal:-1,stage:-1,bleed:0,clear:!0,prev:null,stump:null}}face(e,t,n,i){let r=new mo,a=e.S.clone().addScaledVector(e.u,t.cut),o=e.u.clone().multiplyScalar(n),l=40,c=9,h=new V,d=[];a.add(e.line(t.cut).sub(a).addScaledVector(e.u,-e.line(t.cut).sub(a).dot(e.u)));let u=(M,v,S)=>a.clone().addScaledVector(e.v,M).addScaledVector(e.w,v).addScaledVector(o,S),f=[t.cut,0,1],p=Z(50),x=(M,v)=>Math.sin(M*v+p)*.5+Math.sin(M*v*1.7+p*2.3)*.5;for(let M=0;M<=c;M++){let v=[],S=M/c;for(let b=0;b<l;b++){let _=b/l*6.28318,w=i[b]*.985,R=Math.cos(_)*w*S,E=Math.sin(_)*w*S,I=(Math.sin(R*260+p)*Math.sin(E*300+p)*.0032+x(_,9)*.0022)*(S>.9?.4:1),F=.004+I+(1-S*S)*.009+(M===c?x(_,13)*.005:0),L=Math.sin(_*34+S*9)*.5+.5,N=S>.93?this.avatar.skinTone.clone().lerp(Hr,.35):S>.82?kM.clone().lerp(wd,.3+.5*L*L):wd.clone().lerp(Pm,.75*L+(Math.sin(_*5+p)>.75?.4:0));v.push(r.vert(u(R,E,F),h.copy(o).addScaledVector(e.v,Math.cos(_)*S*.5+I*70).addScaledVector(e.w,Math.sin(_)*S*.5-I*60).normalize(),N,f))}d.push(v)}for(let M=0;M<c;M++)for(let v=0;v<l;v++){let S=(v+1)%l;r.x.push(d[M][v],d[M+1][v],d[M][S],d[M][S],d[M+1][v],d[M+1][S])}let g=t.n==="wrist"?[[.002,.012,.0098],[-.002,-.0105,.0088]]:[[0,0,(t.n==="elbow",.0165)]];for(let[M,v,S]of g){let _=(E,I,F,L,N)=>Array.from({length:16},(k,G)=>{let z=G/16*6.28318,D=L*(.5+.5*Math.sin(G*2.7+p))*(G%2?1:.35);return r.vert(u(M+Math.cos(z)*E,v+Math.sin(z)*E,I+D),h.copy(e.v).multiplyScalar(Math.cos(z)).addScaledVector(e.w,Math.sin(z)).addScaledVector(o,.35).normalize(),F,[t.cut,0,N])}),w=n>0?.026:.012,R=[_(S*1.12,.002,po.clone().lerp(ds,.75),0,1),_(S,.012,po.clone().lerp(ds,.22),0,.5),_(S*.97,w,po,.012,.15),_(S*.58,w-.001,po.clone().multiplyScalar(.86),.008,.15),_(S*.5,w-.008,Im,0,1),_(8e-4,w-.006,Im.clone().multiplyScalar(1.4),0,1)];for(let E=0;E<R.length-1;E++)for(let I=0;I<16;I++){let F=(I+1)%16;r.x.push(R[E][I],R[E+1][I],R[E][F],R[E][F],R[E+1][I],R[E+1][F])}}let m=i.reduce((M,v)=>M+v,0)/l,y=(M,v,S,b,_,w)=>{let R=[],E=Math.cos(M)*m*v,I=Math.sin(M)*m*v;for(let F=0;F<6;F++){let L=F/5;R.push({p:u(E*(1+L*.25),I*(1+L*.25),.002+b*L).add(hn.set(Math.sin(L*4+M)*b*.18,-b*L*L*.55,Math.cos(L*3+M)*b*.18)),r:S*(1-L*.35),T:t.cut,c:_})}r.tube(R,7,0,w)};y(1.4,.55,.0045,.016,Hr,1),y(3.7,.6,.0036,.014,Hr,1),y(5.3,.62,.0038,.013,Jc,1),y(.5,.5,.002,.034,kr,.5),y(2.7,.58,.0018,.028,kr,.5);for(let M=0;M<7;M++)y(Z(6.28),Z(.7,.92),Z(.0025,.005),Z(.012,.032),wd.clone().lerp(Pm,Z(1)),1);return r.geo()}rim(e,t){let n=this.top.geometry.attributes.position,i=this.top.geometry.attributes.arm,r=40,a=new Array(r).fill(0),o=e.line(t.cut),l=e.i?1:-1;for(let u of[.03,.06])for(let f=0;f<n.count;f++){let p=i.getX(f)*l;if(p<=.001||Math.abs(p-t.cut)>u)continue;hn.fromBufferAttribute(n,f).sub(o);let x=hn.dot(e.v),g=hn.dot(e.w),m=Math.round((Math.atan2(g,x)/6.28318+1)*r)%r;(u<.05||!a[m])&&(a[m]=Math.max(a[m],Math.hypot(x,g)))}let c=a.filter(u=>u),h=c.reduce((u,f)=>u+f,0)/(c.length||1)||.045,d=a.map(u=>u?Ae(u,h*.7,h*1.2):h);for(let u=0;u<3;u++)d=d.map((f,p)=>(d[(p+r-1)%r]+2*f+d[(p+1)%r])/4);return d}boneM(e,t,n){let i=this.index[`bone_${e.s}${t.bone}`];return n.multiplyMatrices(this.sk.bones[i].matrixWorld,this.sk.boneInverses[i])}saw(){let e=this.at=new V(-1.9,1,2.75),t=this.R=.3,n=this.sawG=new Bt;this.scene.add(n);let i=new Ps({color:10119997}),r=new Ps({color:3752524}),a=new Ps({color:12071978});n.add(new Fa(16777215,8952234,2.2));let o=new Us(16777215,1.6);o.position.copy(Zi),n.add(o,o.target);let l=(u,f,p,x,g,m,y)=>{let M=new Xe(new mn(u,f,p),y);return M.position.set(e.x+x,g,e.z+m),n.add(M),M};l(.95,.06,.34,0,.86,0,i);for(let u of[-.4,.4])for(let f of[-.12,.12])l(.07,.84,.07,u,.42,f,i);l(.86,.06,.05,0,.3,.12,i),l(.86,.06,.05,0,.3,-.12,i),l(.68,.1,.1,0,.93,.075,r),l(.68,.1,.1,0,.93,-.075,r),l(.2,.16,.12,0,.97,-.11,a),this.top0={x:.475,z:.17,y:.89};let c=26,h=new Mr;for(let u=0;u<c;u++){let f=-u/c*6.28318,p=-(u+.72)/c*6.28318;h[u?"lineTo":"moveTo"](Math.cos(f)*t,Math.sin(f)*t),h.lineTo(Math.cos(p)*t*.86,Math.sin(p)*t*.86)}h.closePath();let d=new Ia(h,{depth:.006,bevelEnabled:!1});d.translate(0,0,-.003),this.bladeU={...this.common,uBlood:{value:0}},this.blade=new Xe(d,new bt({side:Pt,uniforms:this.bladeU,vertexShader:"varying vec3 vO,vN,vW; void main(){ vO=position; vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vO,vN,vW; uniform float uBlood; uniform vec3 uSun,uCam; ${Ii} ${Dn} void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.) n=-n; float r=length(vO.xy)/${t.toFixed(2)}; vec3 c=vec3(.52,.57,.62)*(.8+.12*sin(r*90.)); if(abs(r-.62)<.012||r<.2) c=vec3(.2,.23,.27); if(r<.09) c=vec3(.75,.6,.25);
        vec2 q=normalize(vW.xy-vec2(${e.x.toFixed(2)},${e.y.toFixed(2)})); c+=vec3(.5)*pow(abs(dot(q,normalize(vec2(.7,.5)))),18.)*step(.2,r); float b=smoothstep(.12,-.05,1.05-r+(n3(vO*26.)-.5)*1.1-uBlood*.85); c=mix(c,vec3(.36,.004,.012)+.25*pow(abs(dot(q,vec2(.8,.6))),30.),b*step(.001,uBlood)); c+=c*2.*energyLight(vW,n); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`})),this.blade.position.copy(e),n.add(this.blade)}blood(){let e=(i,r=1)=>{let a=i.attributes.position.count,o=new Float32Array(a*3),l=new Float32Array(a*3);for(let c=0;c<a;c++)o.set([ds.r,ds.g,ds.b],c*3),l.set([0,0,r],c*3);return i.setAttribute("tint",new It(o,3)),i.setAttribute("info",new It(l,3)),i},t=(i,r)=>{let a=new Es(i,this.mat(!1,{}),r);a.count=r,a.frustumCulled=!1;for(let o=0;o<r;o++)a.setMatrixAt(o,Lm);return this.scene.add(a),a};this.dropM=t(e(new Pa(1,1)),260);let n=i=>{let r=new mo,a=(o,l,c,h,d)=>{let u=h?44:10,f=[],p=r.vert(hn.set(o,d,l),ei.set(0,1,0),ds,[0,0,1]),x=null;for(let g of[.45,.8,1]){let m=[];for(let y=0;y<u;y++){let M=y/u*6.28318,v=h?.74+.12*Math.sin(M*3+i)+.09*Math.sin(M*8+i*3)+.42*Math.max(0,Math.sin(M*h+i*1.7))**7:1,S=c*g*(1+(v-1)*g);m.push(r.vert(hn.set(o+Math.cos(M)*S,d*(1-g**3),l+Math.sin(M)*S),ei.set(Math.cos(M)*g,1.1-g*.7,Math.sin(M)*g).normalize(),g>.9?ds.clone().multiplyScalar(.7):ds,[0,0,1]))}if(x)for(let y=0;y<u;y++){let M=(y+1)%u;r.x.push(x[y],x[M],m[y],x[M],m[M],m[y])}else for(let y=0;y<u;y++)r.x.push(p,m[(y+1)%u],m[y]);x=m}};a(0,0,1,7+i%5,.13);for(let o=0;o<9;o++){let l=o*2.4+i,c=1.1+(o*37+i*11)%10/12;a(Math.cos(l)*c,Math.sin(l)*c,.05+(o*13+i)%7/60,0,.05)}return r.geo()};this.splats=[1,4,8].map(i=>({m:t(n(i),70),i:0,list:Array.from({length:70},()=>({t:1e3}))}))}drop(e,t,n){this.drops.length<260&&this.drops.push({p:e.clone(),v:t.clone(),r:n,t:0})}spray(e,t,n,i,r,a,o=.009){for(let l=0;l<n;l++)this.drop(ei.copy(e).addScaledVector(Ze(),.02),Ze().multiplyScalar(a).add(t).normalize().multiplyScalar(Z(i,r)),o*Z(.3,1)*Z(.6,1.5))}splat(e,t,n,i){let r=this.splats[Math.random()*3|0];r.i=(r.i+1)%70,r.list[r.i]={x:e,y:t,z:n,r:i,a:Z(6.28),t:0}}flow(e){let t=0,n=this.top0,i=this.at;for(let r of this.drops){r.t+=e,r.v.y-=9.8*e,r.p.addScaledVector(r.v,e);let a=Math.abs(r.p.x-i.x)<n.x&&Math.abs(r.p.z-i.z)<n.z&&r.p.y<n.y&&r.p.y-r.v.y*e>=n.y-.02;if(a||r.p.y<.035){r.r>.0045&&this.splat(r.p.x,a?n.y+.004:.034,r.p.z,r.r*Z(5,9)*(a?.6:1.25));continue}if(r.t>3)continue;let o=r.v.length();Qc.setFromUnitVectors(Nm,hn.copy(r.v).normalize()),this.dropM.setMatrixAt(t,Li.compose(r.p,Qc,hn.set(r.r*.8,r.r*(1+o*.22),r.r*.8))),this.drops[t++]=r}this.drops.length=t,this.dropM.count=t,this.dropM.instanceMatrix.needsUpdate=!0;for(let r of this.splats)r.list.forEach((a,o)=>{if(a.t>60){a.x!==void 0&&(r.m.setMatrixAt(o,Lm),a.x=void 0);return}a.t+=e;let l=a.r*(1-(1-Ae(a.t/.14))**3)*(1-gt(50,60,a.t));r.m.setMatrixAt(o,Li.compose(hn.set(a.x,a.y,a.z),Qc.setFromAxisAngle(Nm,a.a),ei.set(l,Math.max(l,.02)*.6,l)))}),r.m.instanceMatrix.needsUpdate=!0}chop(e,t){let n=this.arms[e],{sound:i,parts:r}=this.fx,a=!n.cut||n.heal>fo[3][2];this.say(`cut-${e?"right":"left"}-${t.n}`),this.boneM(n,t,Li);let o=n.line(t.cut).applyMatrix4(Li),l=n.u.clone().transformDirection(Li),c=this.rim(n,t);a&&this.sever(n,t,Li.clone(),c,l),n.stump&&this.drop1(n),n.cut=t,n.heal=-1,n.stage=-1,n.bleed=0,n.clear=!1,n.stump=this.pair(this.face(n,t,1,c)),n.stump.children.forEach(h=>{h.matrixAutoUpdate=!1}),n.stump.matrixAutoUpdate=!1,i.play("saw_cut",{p:this.at,vol:1.6}),this.haptic(e,1,600),this.haptic(1-e,.4,200),this.stain=Math.min(1,this.stain+.55),this.spray(o,new V(0,1,.3),60,1.5,5.5,.55),this.spray(o,l,40,.8,3.5,.8,.012),this.spray(this.at.clone().setY(this.at.y+this.R),new V(-1,.8,0),34,2,6,.25,.007),r.smoke(o,.04,5,fi(.35,.01,.02),.9,.16)}drop1(e){e.stump&&(this.scene.remove(e.stump),e.stump.children[0].geometry.dispose(),e.stump=null)}sever(e,t,n,i,r){let a=this.top,o=a.geometry,l=o.attributes.arm,c=o.attributes.uv,h=o.attributes.normal,d=o.attributes.position,u=o.attributes.skinp,f=e.i?1:-1,p=new Map,x=[],g=[],m=[],y=[],M=[],v=[],S=new V,b=0,_=N=>{let k=p.get(N);return k!==void 0||(k=x.length/3,p.set(N,k),hn.fromBufferAttribute(d,N),ei.fromBufferAttribute(h,N).multiplyScalar(.01).add(hn),a.applyBoneTransform(N,hn),a.applyBoneTransform(N,ei),hn.applyMatrix4(a.matrixWorld),ei.applyMatrix4(a.matrixWorld).sub(hn).normalize(),x.push(hn.x,hn.y,hn.z),g.push(ei.x,ei.y,ei.z),m.push(c.getX(N),c.getY(N)),y.push(l.getX(N)),M.push(u.getX(N))),k};for(let N=0;N<o.index.count;N+=3){let k=[0,1,2].map(G=>o.index.getX(N+G));k.some(G=>l.getX(G)*f>t.cut)&&v.push(...k.map(_))}for(let N=0;N<y.length;N++)y[N]*f>t.cut&&(S.x+=x[N*3],S.y+=x[N*3+1],S.z+=x[N*3+2],b++);if(!b)return;S.divideScalar(b);for(let N=0;N<x.length;N+=3)x[N]-=S.x,x[N+1]-=S.y,x[N+2]-=S.z;let w=new At,R=(N,k,G)=>w.setAttribute(N,new st(k,G));R("position",x,3),R("normal",g,3),R("uv",m,2),R("arm",y,1),R("skinp",M,1),w.setIndex(v);let E=new Bt,I=N=>{let k=new Xe(w,this.avatar.loose(t.cut,N));k.frustumCulled=!1,N&&(k.renderOrder=6),E.add(k)};I(!1),I(!0);let F=this.pair(this.face(e,t,-1,i),{},E);F.matrixAutoUpdate=!1,F.matrix.copy(n).premultiply(new Ve().makeTranslation(-S.x,-S.y,-S.z)),F.children.forEach(N=>{N.matrixAutoUpdate=!1}),E.position.copy(S),this.scene.add(E);let L=[];for(let N=0;N<x.length;N+=3*Math.max(1,Math.floor(x.length/3/36)))y[N/3]*f>t.cut&&L.push(new V(x[N],x[N+1],x[N+2]));this.pieces.push({g:E,feel:L,at:e.line(t.cut).applyMatrix4(n).sub(S),v:r.clone().multiplyScalar(.7).add(new V(Z(-.5,.5),1.3,.3)),w:Ze().multiplyScalar(4),t:0,drip:0}),this.pieces.length>6&&this.bin(this.pieces.shift())}bin(e){this.scene.remove(e.g),e.g.traverse(t=>{t.geometry&&t.geometry.dispose()})}fall(e){this.pieces=this.pieces.filter(t=>{if(t.t+=e,t.t>45&&(t.g.scale.setScalar(Math.max(.001,1-(t.t-45)/.6)),t.t>45.6))return this.bin(t),!1;if(t.still)return!0;let n=Math.min(e,1/60),i=t.g;t.v.y-=9.8*n,i.position.addScaledVector(t.v,n);let r=t.w.length();r>.01&&i.quaternion.premultiply(Qc.setFromAxisAngle(hn.copy(t.w).divideScalar(r),r*n)).normalize();let a=0,o=0;for(let l of t.feel){let c=ei.copy(l).applyQuaternion(i.quaternion),h=i.position.y+c.y-.028;if(h>=0)continue;o++,a=Math.min(a,h);let d=Td.crossVectors(t.w,c).add(t.v);if(d.y<0){let u=-d.y*1.15/(1+(c.x*c.x+c.z*c.z)/.006);t.v.y+=u,t.w.add(Td.set(-c.z*u/.006,0,c.x*u/.006).multiplyScalar(.9))}}if(o){if(i.position.y-=a,!t.thud||t.v.y>1.2){if(!t.thud){this.fx.sound.play("dummy_land",{p:i.position,vol:.7,rate:1.3});for(let l=0;l<5;l++)this.splat(i.position.x+t.at.x+Z(-.15,.15),.034,i.position.z+t.at.z+Z(-.15,.15),Z(.05,.13))}t.thud=!0}t.v.x*=Math.exp(-9*n),t.v.z*=Math.exp(-9*n),t.w.multiplyScalar(Math.exp(-7*n)),t.w.clampLength(0,14),t.t>1.2&&t.v.length()<.35&&t.w.length()<.5&&(t.rest=(t.rest||0)+n),t.rest>.4&&(t.still=!0)}return t.t>6&&(t.still=!0),(t.drip-=e)<0&&(t.drip=.07,this.drop(ei.copy(t.at).applyQuaternion(i.quaternion).add(i.position),Td.set(Z(-.3,.3),Z(0,.5),Z(-.3,.3)),.007)),!0})}input(e,t){let n=e[0].face2>.5&&e[1].face2>.5,i=this.arms.filter(r=>r.cut&&r.heal<0);if(this.ce=t,n&&!this.pressed&&i.length)if(!t)this.hint("Cursed Energy first: X + A");else for(let r of i)this.regrow(r);this.pressed=n,e.forEach((r,a)=>{r.gone=!!this.arms[a].cut,r.gone&&(r.grip=r.trigger=0)})}regrow(e){!e.cut||e.heal>=0||(e.heal=0,e.stage=-1,this.say(`heal-${e.i?"right":"left"}`))}whole(){for(let e of this.arms)e.cut=null,e.heal=-1,this.drop1(e),e.inner.forEach(t=>{t.visible=!1}),e.uni.set(9,9,0,0);for(let e of this.pieces)this.bin(e);this.pieces=[]}update(e){this.time+=e;let{sound:t,parts:n,arcs:i}=this.fx,r=this.avatar.bones,a=this.avatar.scale;this.blade.rotation.z-=e*26,this.stain=Math.max(0,this.stain-e/45),this.bladeU.uBlood.value=this.stain,t.loop("saw_loop",this.sawG.visible?.3:0,this.at);let o=0;for(let l of this.arms){let c=w=>r[`bone_${l.s}${w}`].getWorldPosition(new V),h=[c("Arm"),c("ForeArm"),c("Hand"),this.avatar.tip[l.i]],d=l.cut?l.heal>=0?l.own.uFront.value.w:l.cut.cut:Cm,u=null,f=!1,p=[];for(let w=0;w<24;w++){let R=w/23*.7,E=hn;R<.258?E.lerpVectors(h[0],h[1],R/.258):R<.518?E.lerpVectors(h[1],h[2],(R-.258)/.26):E.lerpVectors(h[2],h[3],(R-.518)/.182);let I=E.x-this.at.x,F=E.y-this.at.y,L=E.z-this.at.z,N=l.prev&&l.prev[w];p.push(L),!(Math.hypot(I,F)>this.R+.022*a||Math.abs(L)>.02&&!(N!=null&&Math.abs(N-L)<.5&&N*L<0))&&(f=!0,R<d-.02&&(!u||Math.abs(L)+.06*Math.hypot(I,F)<u.z)&&(u={t:R,z:Math.abs(L)+.06*Math.hypot(I,F)}))}if(l.prev=p,f||(l.clear=!0),u&&l.clear&&this.sawG.visible){let w=zM.reduce((R,E)=>Math.abs(E.at-u.t)<Math.abs(R.at-u.t)?E:R);(!l.cut||l.heal>=0||w.cut<l.cut.cut-.05)&&(this.chop(l.i,w),this.hint(this.ce?"Press B + Y to heal":"Heal: X + A, then B + Y"))}if(!l.cut)continue;let x=l.cut,g=l.heal;this.boneM(l,x,Li);let m=l.line(x.cut).applyMatrix4(Li),y=l.u.clone().transformDirection(Li);if(l.bleed+=e,l.stump)for(let w of[l.stump,...l.stump.children])w.matrix.copy(w===l.stump?GM:Li),w.matrixWorldNeedsUpdate=!0;if(g<0){let w=Math.max(0,Math.sin(l.bleed*9))**3*Math.exp(-l.bleed*.45);Math.random()<w*e*110&&this.spray(m,y,3,1,3.4*w+.8,.22,.008),(l.dr=(l.dr||0)-e)<0&&(l.dr=.11+Math.min(.25,l.bleed*.02),this.drop(m.clone().addScaledVector(y,.02),y.clone().multiplyScalar(.3),Z(.006,.011))),l.uni.set(x.cut,x.cut,0,2),l.inner.forEach(R=>{R.visible=!1});continue}if(!this.ce){this.hint("Cursed Energy: X + A"),l.own.uGlow.value=.15;continue}l.heal+=e;let M=fo.map(([,w,R])=>x.cut-.012+(Cm-x.cut+.03)*gt(w,R,l.heal));l.own.uFront.value.set(M[0],M[1],M[2],M[3]),l.own.uBase.value=x.cut,l.own.uGlow.value=1,l.inner.forEach(w=>{w.visible=!0}),l.uni.set(M[3],M[4],1,1);let S=fo.reduce((w,[,R],E)=>l.heal>=R?E:w,-1);S!==l.stage&&(l.stage=S,this.say(fo[S][0]),t.play(S===0?"heal_bone":S<4?"heal_flesh":"heal_cloth",{p:m,vol:1.1,rate:S===1?1.35:S===3?.85:1,gap:.1}),this.haptic(l.i,.6,160)),l.stump&&M[3]>x.cut+.02&&this.drop1(l);let b=Math.min(M[S],.7),_=new V;b<.258?_.lerpVectors(h[0],h[1],b/.258):b<.518?_.lerpVectors(h[1],h[2],(b-.258)/.26):_.lerpVectors(h[2],h[3],(b-.518)/.182),o=1,dn(_,ye,.45,.7,0),this.haptic(l.i,.2,20),Math.random()<e*20&&n.flame(_.clone().addScaledVector(Ze(),.035),new V(Z(-.15,.15),Z(.4,.9),Z(-.15,.15)),Z(.018,.034),.28),Math.random()<e*14&&i.add(_,_.clone().addScaledVector(Ze(),Z(.06,.16)),ye,.003,.1,.35),S===0&&Math.random()<e*14&&this.drop(_,Ze().multiplyScalar(.7),.005),l.heal>fo[4][2]&&(l.cut=null,l.heal=-1,l.clear=!1,l.inner.forEach(w=>{w.visible=!1}),l.uni.set(9,9,0,0),this.say(`healed-${l.i?"right":"left"}`),n.outflow(_,.06,ye,30,1.6,.008,.5),this.fx.shocks.add("flash",_,ye,.1,.5,.3),this.haptic(l.i,1,200))}this.flow(e),this.fall(e)}},Lm=new Ve().makeScale(0,0,0),GM=new Ve,Li=new Ve,hn=new V,ei=new V,Td=new V,Qc=new Vt,Nm=new V(0,1,0);var Ni={wait:.25,sign:1,grow:1.5,hold:20,shatter:1.9,rest:1.5,size:70},Vr=new pe(.72,.84,1),WM=new pe(.5,.3,1),Dm=`
uniform float uTime,uR,uOpen,uBreak; uniform vec3 uC,uH,uX,uY; varying vec3 vW; ${Dn}
// Near-black space, one band of dark smoke, and a black hole seen face on inside its rings.
vec3 space(vec3 d){
  float c=dot(d,uH), a=acos(clamp(c,-1.,1.)); vec2 p=vec2(dot(d,uX),dot(d,uY)); float t=atan(p.y,p.x); const float R=.185;
  float fog=n3(d*2.1+vec3(uTime*.01,0.,3.)), wisp=n3(d*vec3(5.,8.,5.)+fog*2.+vec3(uTime*.02,0.,0.))*.6+n3(d*17.+fog*3.)*.4;
  float belt=exp(-pow(p.y*4.6+(fog-.5)*.7,2.)); vec3 col=vec3(.0008,.002,.006)+vec3(.002,.006,.014)*fog+vec3(.035,.085,.14)*belt*smoothstep(.3,.8,wisp)*(.35+.9*wisp);
  vec3 g=d*40., id=floor(g), f=fract(g)-.5; float h=h3(id); vec3 o=vec3(h3(id+3.1),h3(id+5.7),h3(id+9.2))*.6-.3; col+=vec3(.7,.85,1.)*smoothstep(.09,.0,length(f-o))*step(.9,h)*(.4+.3*sin(uTime+h*60.));
  if(c>0.&&a<R*4.6){ float r=a/R, w=t+1.9*log(r+.2)-uTime*.16; // r = 1 at the edge of the hole
    vec2 q=vec2(cos(w),sin(w)); float n=n3(vec3(q*2.1,r*1.5))*.55+n3(vec3(q*5.5,r*5.+3.))*.45, hair=n3(vec3(q*3.,r*15.));
    float disc=smoothstep(1.02,1.22,r)*smoothstep(2.12,1.98,r); vec3 dc=mix(vec3(.018,.06,.115),vec3(.20,.42,.60),smoothstep(.22,.55,n)); dc=mix(dc,vec3(.86,.95,1.),smoothstep(.5,.78,n*.86+hair*.2)*(.55+.45*smoothstep(1.,1.6,r))); dc*=.8+.35*sin(t*1.+2.2);
    col=mix(col,dc,disc); col+=vec3(.42,.70,.92)*(exp(-abs(r-1.05)*13.)*.75+exp(-abs(r-2.04)*24.)*.55);
    float gap=smoothstep(2.05,2.14,r)*smoothstep(2.62,2.5,r); col=mix(col,vec3(.006,.020,.045)+vec3(.05,.12,.19)*smoothstep(.45,.8,hair),gap*.85);
    col+=vec3(.30,.60,.88)*(exp(-abs(r-2.56)*22.)*.95+exp(-max(r-2.56,0.)*3.2)*step(2.56,r)*.26)*(.65+.35*sin(t*2.-uTime*.2)); col*=smoothstep(.93,1.03,r); }
  // as it opens, everything rushes outward
  if(uOpen>.03){ float s=t*32., si=floor(s), sh=h3(vec3(mod(si,201.),4.,1.)), z=fract(sh*7.+uTime*(.16+sh*.35)), rr=.55+z*z*2.6, L=.05+z*.9; col+=vec3(.85,.93,1.)*step(.5,sh)*smoothstep(.5,.1,abs(fract(s)-.5))*smoothstep(rr-L,rr,a)*step(a,rr)*uOpen*.8*sin(z*3.14159); }
  return col;
}
// Shards for when the barrier breaks: x = this piece's turn to fall, y = distance to its edge.
vec2 shard(vec3 d){ vec3 q=vec3(dot(d,vec3(.8,.36,.48)),dot(d,vec3(-.42,.9,.1)),dot(d,vec3(.3,-.24,.92)))*5.5+d.zxy*.9; vec3 f=abs(fract(q)-.5); return vec2(h3(floor(q)+2.),.5-max(f.x,max(f.y,f.z))); }`,eh=class{constructor(e,t,n){Object.assign(this,{scene:e,P:t,hide:n}),this.state=null,this.t=0,this.wait=0,this.cool=0,this.pressed=[!1,!1],this.nope=!1,this.center=new V,this.R=0;let i=this.u={uTime:vt.uTime,uR:{value:0},uOpen:{value:0},uBreak:{value:0},uC:{value:this.center},uH:{value:new V(0,.3,-1)},uX:{value:new V(1,0,0)},uY:{value:new V(0,1,0)},uP:{value:new V},uQ:{value:new V}},r="varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",a="if(uBreak>0.){ vec2 s=shard(d); float k=uBreak*1.35-s.x; if(k>.12) discard; col+=vec3(.75,.88,1.)*(smoothstep(.045,.0,s.y)*smoothstep(0.,.12,uBreak)*1.3+smoothstep(-.08,.12,k)*.8); }";this.dome=new Xe(new Zn(1,64,40),new bt({side:Pt,uniforms:i,vertexShader:r,fragmentShader:`${Dm} void main(){ vec3 d=normalize(vW-cameraPosition), col;
      if(gl_FrontFacing){ vec3 n=normalize(vW-uC); float r=1.-abs(dot(n,d)); col=space(d)*.25+vec3(.6,.8,1.)*(pow(r,5.)*1.6+smoothstep(.72,.8,n3(n*7.+vec3(0.,uTime*2.,0.)))*.25); } // from outside: a black ball with a bright rim
      else { col=space(d); col+=vec3(.7,.85,1.)*exp(-uR*.35)*.22; } ${a}
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`})),this.floor=new Xe(new Ma(1,96).rotateX(-Math.PI/2),new bt({uniforms:{...i,uLP:vt.uLP,uLC:vt.uLC},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,vertexShader:r,fragmentShader:`uniform vec3 uP,uQ; uniform vec4 uLP[4]; uniform vec3 uLC[4]; ${Dm}
      float rip(vec3 c,float s){ float r=length(vW.xz-c.xz); return sin(r*9.-uTime*3.2+s)*exp(-r*.55)*smoothstep(.0,.35,r); }
      void main(){ vec3 v=normalize(vW-cameraPosition); float a=rip(uP,0.),b=rip(uQ,2.); // no ground to see, only faint ripples where someone stands
        vec3 col=space(v); col+=vec3(.25,.5,.75)*(smoothstep(.6,1.,a*2.4)+smoothstep(.6,1.,b*2.4))*.16;
        for(int i=0;i<4;i++){ float q=clamp(1.-length(uLP[i].xyz-vW)/max(uLP[i].w,.001),0.,1.); col+=uLC[i]*q*q*.35; }
        float edge=uR-length(vW-uC); if(edge<0.) discard; col+=vec3(.7,.88,1.)*exp(-edge*5.)*smoothstep(66.,50.,uR); vec3 d=normalize(vec3(v.x,-abs(v.y)-.02,v.z)); ${a}
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`})),this.ink(),this.floor.position.y=.008,this.dome.renderOrder=-9,this.floor.renderOrder=-8;for(let o of[this.dome,this.floor])o.visible=!1,o.frustumCulled=!1,e.add(o)}ink(){let e=11,t=(v=1,S)=>{e=e*16807%2147483647;let b=e/2147483647;return S===void 0?b*v:v+b*(S-v)},n=[],i=[],r=[],a=[],o=[],l=[],c=[],h=[],d=(v,S,b,_,w,R,E,I)=>{let F=R>.3?30:13,L=n.length/3,N=t(6.28),k=t(6.28),G=R>.3?.035:0,z=(D,H)=>{let K=v.p.clone().addScaledVector(S,D).addScaledVector(b,H);n.push(K.x,K.y,K.z),i.push(v.p.x,v.p.y,v.p.z,I),r.push(E)};z(_,w);for(let D=0;D<F;D++){let H=D/F*6.28318,K=R*(1+G*Math.sin(H*5+N)+G*.8*Math.sin(H*9+k));z(_+Math.cos(H)*K,w+Math.sin(H)*K)}for(let D=0;D<F;D++)a.push(L,L+1+D,L+1+(D+1)%F)},u=(v,S,b,_,w,R,E,I)=>{let F=_,L=new V(0,0,1),N=new V(Math.sin(S)*Math.cos(v),Math.sin(S)*Math.sin(v),Math.cos(S)),k=new V(Math.cos(S)*Math.cos(v),Math.cos(S)*Math.sin(v),-Math.sin(S)),G=new V().crossVectors(N,k),z={p:N.clone().multiplyScalar(b)},D=t(-.5,.5),H=Math.cos(D),K=Math.sin(D),se=k.clone().multiplyScalar(H).addScaledVector(G,K),he=G.clone().multiplyScalar(H).addScaledVector(k,-K);k.copy(se),G.copy(he);let ze=13+Math.round(w*9);for(let Y=0;Y<ze;Y++){let le=Y/(ze-1)-.5;d(z,k,G,le*w*F*2.4+t(-.25,.25)*F,t(-.62,.62)*F*(1.15-Math.abs(le)),F*(Y%3?t(.13,.34):t(.36,.56))*(1.15-Math.abs(le)*.7),R,E)}for(let Y=0;Y<6;Y++)d(z,k,G,t(-.6,.6)*(w+.6)*F*2,t(-.95,.95)*F,F*t(.09,.2),R,E);for(let Y=0;Y<30;Y++){let le=t(6.28),xe=F*(w+.5)*t(.9,2.1),Ie=Math.cos(le)*xe,ie=Math.sin(le)*xe*.75,Ne=F*t(.015,.055);if(d(z,k,G,Ie,ie,Ne,R,E),t()<.55){let rt=Math.hypot(Ie,ie);for(let Re=1;Re<5;Re++)d(z,k,G,Ie+Ie/rt*Ne*Re*.9,ie+ie/rt*Ne*Re*.9,Ne*(1-Re*.17),R,E)}}for(let Y=0;Y<I;Y++){let le=t(-.5,.5)*w*F*2.2,xe=t(-.3,.3)*F,Ie=F*t(1.2,1.9),ie=o.length/3;for(let[Ne,rt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Re=z.p.clone().multiplyScalar(.985).addScaledVector(k,le+Ne*Ie).addScaledVector(G,xe+rt*Ie);o.push(Re.x,Re.y,Re.z),l.push(z.p.x,z.p.y,z.p.z,E),c.push(Ne,rt)}h.push(ie,ie+1,ie+2,ie,ie+2,ie+3)}};u(2.75,.98,24,3.6,.7,0,.05,1),u(3.35,.93,23,3.4,.75,0,.16,2),u(3.95,1,22,2.2,.7,0,.3,0),u(.42,.92,24,3.1,1.7,0,0,2),u(.3,1.22,25,3.6,.8,0,.1,1),u(5.55,.8,21,2.5,1.4,0,.22,2),u(2.35,1.12,24,1.5,.4,0,.34,0),u(4.9,.95,22,2.2,1,0,.4,1);for(let v=0;v<17;v++)u(t(6.28),t(1.35,2.95),t(20,30),t(1.4,3.6),t(.3,1.5),0,t(.6),t()<.5?1:0);u(2.7,.31,30,1.5,.55,1,.35,0),u(5.7,.335,30,1.6,.6,1,.45,0),u(3.35,.33,30,.7,.3,1,.5,0),u(5.2,.44,30,.65,.3,1,.55,0);let f=v=>`attribute vec4 at; uniform float uInk,uTime; varying float vK; ${v} float g_=clamp((uInk-at.w)/.16,0.,1.); g_=g_*(2.-g_)*(1.+.12*sin(min(1.,(uInk-at.w)/.4)*3.14159)*step(at.w,uInk)); vec3 p=at.xyz+(position-at.xyz)*g_; p*=1.+.012*sin(uTime*.35+at.x*3.); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,p=(v,S,b)=>new st(S,b),x={uInk:{value:0},uTime:vt.uTime};this.uInk=x.uInk,this.inkG=new Bt,this.inkG.visible=!1,this.scene.add(this.inkG);let g=new At;g.setAttribute("position",p(0,n,3)),g.setAttribute("at",p(0,i,4)),g.setAttribute("kind",p(0,r,1)),g.setIndex(a);let m=new Xe(g,new bt({side:Pt,uniforms:x,vertexShader:f("attribute float kind; void main(){ vK=kind;"),fragmentShader:"varying float vK; void main(){ gl_FragColor=vec4(vK>.5?vec3(.003,.005,.01):vec3(.90,.905,.915),1.); }"}));m.renderOrder=-7;let y=new At;y.setAttribute("position",p(0,o,3)),y.setAttribute("at",p(0,l,4)),y.setAttribute("q",p(0,c,2)),y.setIndex(h);let M=new Xe(y,new bt({side:Pt,transparent:!0,depthWrite:!1,blending:Va,uniforms:x,vertexShader:f("attribute vec2 q; varying vec2 vQ; void main(){ vK=0.; vQ=q;"),fragmentShader:"varying vec2 vQ; void main(){ float r=length(vQ); gl_FragColor=vec4(vec3(.82,.93,1.),pow(max(0.,1.-r),2.2)*.9); }"}));M.renderOrder=-6;for(let v of[m,M])v.frustumCulled=!1,this.inkG.add(v)}get on(){return this.state!==null}get inside(){return this.state==="open"}input(e,t){let n=t[0].face2>.5,i=t[1].face2>.5,r=i&&!this.pressed[1];this.cool-=e,this.pressed=[n,i],!i&&!n&&(this.nope=!1),n&&(this.nope=!0,this.wait=0),r&&!this.nope&&(this.wait=Ni.wait),this.wait>0&&(this.wait-=e)<=0&&(this.wait=0,this.press(t))}press(e){let t=this.P;if(this.state==="open"&&this.t>.6){this.close();return}if(this.on||this.cool>0)return;if(!t.ce){t.needCE();return}if(e[1].gone){t.hud.hint("Heal your hand first: B + Y");return}if(t.purple.busy)return;let{sound:n}=t.fx;this.state="sign",this.t=0,this.snd=n.play("void_cast",{vol:1.7}),t.say("domain-sign"),t.hud.hint("Domain Expansion")}pose(e){(this.state==="sign"||this.state==="grow"&&this.t<.8)&&(e[1].gone||(e[1].pose="cross",e[1].charge=this.state==="sign"?Ae(this.t/Ni.sign)*.5:0))}get casting(){return this.state==="sign"||this.state==="grow"}close(){let e=this.P;this.state!=="open"&&this.state!=="grow"||(this.state="break",this.t=0,this.show(!0),e.fx.sound.play("void_break",{vol:1.7}),e.both(.8,400),e.say("domain-breaks"))}stop(){this.on&&(this.state=null,this.R=0,this.dome.visible=this.floor.visible=this.inkG.visible=!1,this.floor.material.depthWrite=!0,this.P.dummy.frozen=!1,vt.uVoid.value.set(0,0,0,0),this.show(!0))}show(e){if(this.shown!==e){this.shown=e;for(let t of this.hide)t.visible=e}}update(e){let t=this.P,{parts:n,arcs:i,shocks:r,sound:a}=t.fx,o=t.dummy,l=this.u,c=0;if(!this.on){a.loop("void_loop",0,t.headP);return}this.t+=e;let h=this.t,d=t.avatar.tip[1];if(!t.ce){if(this.state==="sign"){this.state=null,this.snd&&this.snd.stop(.2),t.say("domain-cancelled");return}if(this.state!=="break"){this.close();return}}if(this.state==="sign"){let f=Ae(h/Ni.sign);if(dn(d,Vr,.12+f*.3,1.5+f*3,f*2.4),t.out.lift=Math.max(t.out.lift,f),t.out.flutter=1,t.both(.1+f*.5,20),t.beat&&(n.inflow(d,.3,1+f*2.5,Math.random()<.5?Vr:WM,2+Math.floor(f*6),14,.006),Math.random()<f*.5&&i.add(d,d.clone().addScaledVector(Ze(),Z(.1,.35)),Vr,.004,.1,.3)),f>=1){this.state="grow",this.t=0,this.R=.05,this.center.copy(t.headP).setY(t.headP.y*.75);let p=t.flat;l.uH.value.set(p.x,.3,p.z).normalize(),l.uX.value.set(-p.z,0,p.x),l.uY.value.crossVectors(l.uX.value,l.uH.value).normalize(),l.uBreak.value=0,this.caught=!1,this.dome.visible=this.floor.visible=!0,r.add("flash",d,Nt,.1,.7,.3),t.both(1,500),t.say("domain-grows"),t.hud.hint("Infinite Void")}}if(this.state==="grow"){let f=Ae(h/Ni.grow);this.R=.15+Ni.size*f**3.4,l.uOpen.value=1,t.out.flutter=1,f>=1&&(this.state="open",this.t=0,this.show(!1),this.floor.material.depthWrite=!1,this.inkG.visible=!0,this.inkG.matrixAutoUpdate=!1,this.inkG.matrix.makeBasis(l.uX.value,l.uY.value,l.uH.value).setPosition(this.center),t.say("domain-open"))}if(this.state==="open"&&(c=.75,this.R=Ni.size,this.uInk.value=h*.85,l.uOpen.value=Math.exp(-h*.9),h>Ni.hold)){this.close();return}if(this.state==="break"){let f=Ae(h/Ni.shatter);if(l.uBreak.value=Math.max(.001,f),this.floor.material.depthWrite=!0,this.uInk.value=Math.min(this.uInk.value,Math.max(0,.75*(1-f*3.5))),this.inkG.visible=this.uInk.value>0,c=.5*(1-f),o.frozen&&f>.45&&this.free(),f>=1){this.stop(),this.cool=Ni.rest,t.say("domain-over");return}}l.uR.value=this.R,this.dome.position.copy(this.center),this.dome.scale.setScalar(Math.max(.001,this.R)),this.floor.position.x=this.center.x,this.floor.position.z=this.center.z,this.floor.scale.set(Math.max(.001,this.R),1,Math.max(.001,this.R)),l.uP.value.copy(t.avatar.hips),l.uQ.value.copy(o.center);let u=this.state==="break"?gt(.35,1,h/Ni.shatter):0;if((this.state==="grow"||this.state==="open"||this.state==="break")&&vt.uVoid.value.set(this.center.x,this.center.z,this.R,1-u),!this.caught&&this.R>0&&this.state!=="sign"&&o.center.distanceTo(this.center)<this.R&&(this.caught=!0,o.frozen=!0,o.flash(Nt,1),t.say("dummy-frozen")),o.frozen&&!o.gone&&t.beat){let f=o.p[0];if(Math.random()<.55){let p=Ze().multiplyScalar(Z(1.2,3.2)).add(f);p.y<.1&&(p.y=.1),n.add({p,v:f.clone().sub(p).multiplyScalar(1.7),c:Math.random()<.6?Nt:Vr,s:Z(.004,.009),life:.55,st:.13,a:.8})}Math.random()<.05&&i.add(f,f.clone().addScaledVector(Ze(),Z(.2,.4)),Vr,.004,.12,.35),o.flash(Vr,.22+.12*Math.sin(vt.uTime.value*5))}a.loop("void_loop",c,t.headP)}free(){let e=this.P.dummy;e.frozen=!1,!e.gone&&!e.dead&&e.knock(),this.P.say("dummy-free")}};var Wr=s=>document.getElementById(s),pn=new Ac({antialias:!0,stencil:!0,powerPreference:"high-performance"});pn.setPixelRatio(Math.min(devicePixelRatio,2));pn.setSize(innerWidth,innerHeight);pn.xr.enabled=!0;pn.xr.setReferenceSpaceType("local-floor");pn.xr.setFoveation(.6);Wr("stage").appendChild(pn.domElement);var vn=new da,Kt=new sn(55,innerWidth/innerHeight,.04,900),Ge=new Bt;vn.add(Ge);Ge.position.set(0,0,4.2);addEventListener("resize",()=>{pn.xr.isPresenting||(Kt.aspect=innerWidth/innerHeight,Kt.updateProjectionMatrix(),pn.setSize(innerWidth,innerHeight))});var yo=cm(vn);yo.blobs[2].set(0,0,1,0);var XM=hm(vn),Xt={parts:new kc(vn),arcs:new Hc(vn),shocks:new Gc(vn),sound:new Xc,shade:new Wc(vn),freeze:0},Wt=new Bc(vn,new V(0,0,-.8));Wt.onLand=(s,e)=>{e>4&&(Xt.parts.smoke(s,.1,2,new pe(.6,.53,.4),1.2,.3),Xt.parts.chips(s,.3,4,2,1.2),Xt.sound.play("dummy_land",{p:s,vol:Ae(e/12,.2,.9),rate:.85+Math.random()*.35,gap:.09}))};var Um=0;Wt.onWall=(s,e,t)=>{if(vt.uTime.value-Um<.25)return;Um=vt.uTime.value;let n=new V(e==="x"?1:0,0,e==="z"?1:0),i=new pe(.6,.85,1);Xt.shocks.add("ring",s,i,.2,1+t*.13,.6,n),Xt.shocks.add("ring",s,i,.1,.6+t*.07,.4,n),Xt.sound.play("dummy_hit",{p:s,vol:Ae(t/18,.4,1.3),rate:.75})};Wt.onGone=()=>{Xt.parts.smoke(Wt.center,.3,14,new pe(.8,.84,.9),2.5,.6),Xt.parts.outflow(Wt.center,.3,new pe(.4,.7,1),50,2.5,.01,1)};Wt.onReturn=()=>{let s=a=>{Xt.parts.smoke(a,.3,10,new pe(.85,.87,.9),2.2,.55),Xt.shocks.add("disc",a,new pe(.7,.85,1),.2,1.8,.4)};s(Wt.center);let e=Rt.flat,t=Gt.head.p,n=Lt-2,i=Ae(t.x+e.x*4.8,-n,n),r=Ae(t.z+e.z*4.8,-n,n);Wt.place(i,r,Math.atan2(t.x-i,t.z-r)),s(new V(i,.9,r)),Xt.sound.play("dummy_grab",{p:new V(i,1,r),rate:.7})};var Xr=[null,null],xo=[null,null];for(let s=0;s<2;s++){let e=pn.xr.getControllerGrip(s);Ge.add(e),e.addEventListener("connected",t=>{let n=t.data.handedness==="left"?0:1;t.data.gripSpace&&(Xr[n]=t.data,xo[n]=e)}),e.addEventListener("disconnected",()=>{let t=xo.indexOf(e);t>=0&&(Xr[t]=null,xo[t]=null)})}var Fm=()=>({p:new V,q:new Vt,local:new V,grip:0,trigger:0,face:0,face2:0,pose:"open",charge:0}),Gt={head:{p:new V,q:new Vt},hands:[Fm(),Fm()]},Ed=!1,th=-1,Ad=0;function qM(s){let e=pn.xr.getCamera();Ge.updateMatrixWorld(!0),Kt.getWorldPosition(Gt.head.p),Kt.getWorldQuaternion(Gt.head.q),Gt.hands.forEach((c,h)=>{let d=Xr[h],u=xo[h];if(d&&u&&u.visible){u.matrixWorld.decompose(c.p,c.q,$M),c.q.multiply(KM),c.local.copy(Ge.worldToLocal(Tn.copy(c.p)));let f=d.gamepad?d.gamepad.buttons:[];c.trigger=f[0]?f[0].value:0,c.grip=f[1]?f[1].value:0,c.face=f[4]?f[4].value:0,c.face2=f[5]?f[5].value:0}else c.trigger=c.grip=c.face=c.face2=0,YM(c,h,s)});let t=c=>{let h=Xr[c]?.gamepad?.axes;return h?h.length>3?[h[2],h[3]]:[h[0]||0,h[1]||0]:[0,0]},[n,i]=t(0),[r]=t(1),a=Math.hypot(n,i);if(a>.15){Tn.set(0,0,-1).applyQuaternion(Gt.head.q);let c=Math.atan2(-Tn.x,-Tn.z),h=3.4*gt(.15,1,a)/a*s;Ge.position.x+=(n*Math.cos(c)+i*Math.sin(c))*h,Ge.position.z+=(-n*Math.sin(c)+i*Math.cos(c))*h}if(Math.abs(r)>.65&&!Ed){Ed=!0;let c=-Math.sign(r)*Math.PI/6;Ge.position.sub(Gt.head.p).applyAxisAngle(Pd,c).add(Gt.head.p),Ge.position.y=0,Ge.rotation.y+=c}else Math.abs(r)<.35&&(Ed=!1);let o=Lt-.4,l=Gt.head.p;if(Ge.position.x+=Ae(l.x,-o,o)-l.x,Ge.position.z+=Ae(l.z,-o,o)-l.z,th>=0&&th<2.5){th+=s;let c=Gt.head.p.y;c>.6&&c<2.4&&c>Ad&&(Ad=c,ti.fit(c))}}function YM(s,e,t){Tn.set(0,0,-1).applyQuaternion(Gt.head.q);let n=Math.atan2(-Tn.x,-Tn.z),i=e?1:-1;s.p.lerp(nh.set(i*.27,-.82*ti.scale,-.05).applyAxisAngle(Pd,n).add(Gt.head.p),yt(10,t)),s.q.slerp(ih.setFromEuler(new Hn(-.1,n,i*.12,"YXZ")),yt(10,t)),s.local.copy(Ge.worldToLocal(Rd.copy(s.p)))}var KM=new Vt().setFromAxisAngle(new V(1,0,0),.75),Tn=new V,nh=new V,Rd=new V,$M=new V,ih=new Vt,Pd=new V(0,1,0),Q={act:null,t:0,keep:"open",yaw:0,orbit:{a:.62,e:.16,d:4.1},keys:{},look:new V(0,1.3,2.6)},ZM=(s,e)=>{let t=s.clone().normalize().negate(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize().negate(),i=new V().crossVectors(t,n);return new Vt().setFromRotationMatrix(new Ve().makeBasis(i,t,n))},JM={sign:s=>[[s*.1,1.38,-.36],[0,1,-.12],[s*-.25,.1,1]],over:s=>[[s*(Q.job[2]||0),1.62-(Q.lower||0)*.5,-.62],[0,-.1,-1],[s*-1,.3,0]],pray:s=>[[s*.045,1.3,-.34],[0,1,-.25],[0,.25,1]],swipeF:s=>[[s*.12,1.55,-.74],[s*.1,.3,-1],[s*-1,.1,0]],palmUp:s=>[[s*.15,1.52,-.6],[0,1,.12],[s*-1,0,0]],palmOut:s=>[[s*.15,1.4,-.64],[0,1,-.15],[s*-1,0,0]],pushIn:s=>[[s*.14,1.28,-.26],[0,1,-.2],[s*-1,0,0]],palmBack:s=>[[s*.24,1.3,-.1],[0,1,-.15],[s*-1,0,0]],gripAt:s=>[[s*.16,1.44,-.46],[0,.3,-1],[s*-.6,.8,0]],guard:s=>[[s*.17,1.36,-.2],[0,.1,-1],[s*-.3,1,0]],jab:s=>[[s*.05,1.42,-.7],[0,0,-1],[s*-.9,.4,0]],swipeA:s=>[[s*-.24,1.45,-.46],[0,.5,-1],[s*-1,.1,0]],swipeB:s=>[[s*.62,1.5,-.36],[s*.5,.4,-1],[s*-1,.1,0]],rest:s=>[[s*.3,.86,-.1],[s*.05,-1,-.12],[s*-.1,0,-1]],show:s=>[[s*.24,1.38,-.42],[0,.92,-.4],[s*-1,.1,0]],aim:s=>[[s*.16,1.42,-.52],[s*-.05,.22,-1],[0,1,.2]],cupL:s=>[[s*.17,1.25,-.4],[s*-.25,.1,-1],[0,1,0]],wind:s=>[[s*.34,1.52,.02],[s*.1,.9,-.2],[s*-1,.2,0]],thrown:s=>[[s*.12,1.42,-.68],[0,.05,-1],[s*-.6,.8,0]]};function QM(s){let e=Q.t+=s,t=Q.keys,n=new V((t.d?1:0)-(t.a?1:0),0,(t.s?1:0)-(t.w?1:0));if(n.lengthSq()){n.normalize().applyAxisAngle(Pd,Q.orbit.a),Ge.position.addScaledVector(n,2.6*s);let v=Lt-.5;Ge.position.x=Ae(Ge.position.x,-v,v),Ge.position.z=Ae(Ge.position.z,-v,v)}let i=Rt.blues.find(v=>v.on&&v.state==="hang"),r=Q.act==="saw"?nh.set(Ge.position.x,0,Ge.position.z-1):i&&Q.act==="nuke"?i.p:Wt.state==="down"&&Q.act!=="blue"?nh.set(Ge.position.x-Math.sin(Q.yaw),0,Ge.position.z-Math.cos(Q.yaw)):Wt.center,a=Math.atan2(-(r.x-Ge.position.x),-(r.z-Ge.position.z));Q.yaw+=Math.atan2(Math.sin(a-Q.yaw),Math.cos(a-Q.yaw))*yt(5,s),Ge.rotation.y=Q.yaw,Ge.updateMatrixWorld(!0),Gt.head.p.set(Math.sin(e*.8)*.008,1.735+Math.sin(e*1.6)*.005,0).applyMatrix4(Ge.matrixWorld),Gt.head.q.setFromEuler(new Hn(-.03+Math.sin(e*.6)*.02,Q.yaw,0,"YXZ"));let o=["rest","rest"],l=[[0,0],[0,0]],c=[null,null],h=9,d=0,u=e-Q.mark,f=Rt.blues.find(v=>v.on),p=v=>Rt.log.some(S=>S.e===v&&S.t>=Q.from),x=v=>{Q.phase!==v&&(Q.phase=v,Q.mark=e)};if(Q.act==="blue")p("blue-made")?(o[0]=u<.5?"cupL":"rest",o[1]=u<.75?"cupL":u<1.25?"wind":u<1.75?"thrown":"rest",l[1]=u>.45&&u<1.36?[1,0]:[0,0],h=u>.3&&u<.6?20:u>1.25&&u<1.7?17:9,u>.3&&u<.75&&f&&f.state!=="fly"&&(c[1]=f.p),u>2.4&&(Q.act=null)):(o[0]=o[1]="cupL",d=gt(.3,.6,e),Q.mark=e,e>5&&(Q.act=null));else if(Q.act==="maxblue")if(!p("max-blue-ready"))o[0]=o[1]="cupL",d=gt(.3,.6,e),Q.mark=e,e>9&&(Q.act=null);else if(!p("max-blue-pushed"))o[0]=o[1]=u<.3?"pushIn":"palmOut",h=u<.3?14:13,u>2&&(Q.act=null);else if(!p("max-blue-armed"))o[0]=o[1]="cupL",d=1,x("feed"),Q.mark=e,e>22&&(Q.act=null);else{let v=u;o[1]=v<.9?"swipeA":v<1.6?"swipeB":"rest",h=v<.9?3.5:10,v>3&&(Q.act=null)}else if(Q.act==="red"||Q.act==="maxred")p("red-burst")?Q.act==="red"?(o[1]="aim",l[1]=[0,1],u>.8&&(Q.act=null)):(o[1]="palmOut",l[1]=u<.25?[0,1]:[0,0],(p("max-red-burst")?(Q.end??=e,e-Q.end>.9):u>5)&&(Q.act=null)):(o[1]="aim",l[1]=[0,1],Q.mark=e,e>6&&(Q.act=null));else if(Q.act==="purple")p("purple-ready")?(o[1]="aim",l[1]=p("purple-shot")?[0,1]:[0,u>1.8?1:0],p("purple-shot")&&(Q.end??=e,e-Q.end>1.2)&&(Q.act=null)):(o[0]=o[1]="pray",l[0]=l[1]=[0,1],Q.mark=e,e>8&&(Q.act=null));else if(Q.act==="nuke")if(p("max-blue-pushed"))p("max-blue-armed")?p("blue-hangs")?e-Q.m2<1.2?o[1]="rest":p("red-burst")?(o[1]="palmUp",l[1]=e-Q.m3<.2?[0,1]:[0,0],(p("hollow-purple-nuke")?(Q.end??=e,e-Q.end>2.5):e-Q.m3>6)&&(Q.act=null)):(o[1]="aim",l[1]=[0,1],Q.m3=e):(o[1]=u<.9?"swipeA":u<1.6?"swipeF":"rest",h=u<.9?3.5:10,Q.m2=e,u>6&&(Q.act=null)):(o[0]=o[1]="cupL",d=1,Q.mark=e,e>22&&(Q.act=null));else{let v=p("max-blue-ready");o[0]=o[1]=v?u<.3?"pushIn":"palmOut":"cupL",d=v?0:gt(.3,.6,e),h=13,v||(Q.mark=e),e>9&&(Q.act=null)}else if(Q.act==="punch"){let v=e%.8,S=Math.floor(e/.8)%2?0:1;o[0]=o[1]="guard",v>.35&&v<.62&&(o[S]="jab",h=19),l[0]=l[1]=[1,1],e>2.4&&(Q.act=null)}else if(Q.act==="black"){let v=Wt.center,S=Math.hypot(v.x-Ge.position.x,v.z-Ge.position.z);o[0]=o[1]="guard",l[0]=l[1]=[1,1],Q.phase!=="hit"&&S>.74?(Ge.position.x+=(v.x-Ge.position.x)/S*3*s,Ge.position.z+=(v.z-Ge.position.z)/S*3*s,Q.mark=e,e>9&&(Q.act=null)):(Q.phase!=="hit"&&(Q.phase="hit"),Rt.sure=!0,u>.3&&u<.85&&(o[1]="jab",h=19,u<.5&&!p("ce-punch")&&(c[1]=v)),u>1.7&&(Q.act=null,Rt.sure=!1))}else if(Q.act==="saw"){let[v,S,b]=Q.job,_=Xn.at,w=v?1:-1,R=_.x-w*b-Ge.position.x,E=_.z+(e<1?1.25:S)-Ge.position.z,I=Math.hypot(R,E),F=Math.min(I,2.6*s);I>.001&&(Ge.position.x+=R/I*F,Ge.position.z+=E/I*F),(I>.03||e<1.05)&&!Q.phase?(Q.mark=e,Xn.arms[v].cut||(o[v]="over"),e>9&&(Q.act=null)):(Q.phase="in",!Xn.arms[v].cut&&u<2.2?(h=6,o[v]="over",Q.lower=Ae((u-.5)/.8)):(Q.end??=e,e-Q.end>.5&&(Q.act=null)))}else if(Q.act==="palm"){let v=Wt.center,S=Math.hypot(v.x-Ge.position.x,v.z-Ge.position.z);Q.phase!=="hit"&&S>.62?(Ge.position.x+=(v.x-Ge.position.x)/S*2.6*s,Ge.position.z+=(v.z-Ge.position.z)/S*2.6*s,Q.mark=e,(Wt.state!=="stand"||e>9)&&(Q.act=null)):p("palm-launch")?(o[1]="palmOut",Q.end??=e,e-Q.end>.8&&(Q.act=null)):(Q.phase="hit",o[0]="palmOut",c[0]=Wt.p[3],Wt.pin&&(c[0]=null),Wt.pin&&(o[0]="gripAt"),l[0]=u>.45?[1,0]:[0,0],o[1]="palmBack",u>.8&&(u-.8)%.75>.4&&(c[1]=Wt.p[15],o[1]="palmOut",h=16),u>6&&(Q.act=null))}else Q.keep!=="open"&&(o[0]=o[1]="show",l[0]=l[1]={point:[1,0],two:[0,1],fist:[1,1]}[Q.keep]);!Q.act&&Rt.domain.casting&&(o[1]="sign"),Gt.hands.forEach((v,S)=>{let b=S?1:-1,[_,w,R]=JM[o[S]](b);if(Tn.set(..._),d){let E=e*9.5+(S?0:Math.PI);Tn.set(Math.cos(E)*.13*d+b*.13*(1-d),1.25+Math.sin(E)*.13*d,-.42+b*.02)}c[S]&&(Ge.worldToLocal(Tn.copy(c[S])),Q.act==="blue"&&(Tn.x+=.05),Tn.z+=.03),v.local.lerp(Tn,d?yt(30,s):yt(h,s)),v.p.copy(v.local).applyMatrix4(Ge.matrixWorld),ih.copy(Ge.quaternion).multiply(ZM(new V(...w),new V(...R))),v.q.slerp(ih,yt(h*1.2,s)),[v.grip,v.trigger]=l[S]});let g=Q.orbit;Q.look.lerp(Tn.set(Ge.position.x,1.25,Ge.position.z).add(nh.copy(Wt.center).setY(1.1).sub(Tn).multiplyScalar(.4).clampLength(0,2)),yt(4,s));let m=Rt.purple.nukes[0]?.p||Q.act==="nuke"&&Rt.blues.find(v=>v.on&&v.state==="hang")?.p;Q.wide=kt(Q.wide||0,m?1:0,yt(3,s));let y=g.a;if(m&&(Q.far=m.clone()),Q.wide>.01&&Q.far){let v=Math.atan2(Ge.position.x-Q.far.x,Ge.position.z-Q.far.z)+.42;y=g.a+Math.atan2(Math.sin(v-g.a),Math.cos(v-g.a))*Q.wide}let M=Math.max(1,1.25/Kt.aspect)*(1+Q.wide*.75);Kt.position.set(Math.sin(y)*Math.cos(g.e),Math.sin(g.e),Math.cos(y)*Math.cos(g.e)).multiplyScalar(g.d*M).add(Q.look),Kt.position.y=Math.max(.25,Kt.position.y),Kt.lookAt(Q.look)}var Cd=new Zc(vn,Wt),ti,Rt,Xn,Id=0,go=new V;function Om(s){let e=Ae((s-Id)/1e3,.001,.05);Id=s,vt.uTime.value+=e,lm();let t=pn.xr.isPresenting;t?qM(e):QM(e),Kt.getWorldPosition(go),t&&go.copy(Gt.head.p),t?Xt.sound.listen(Gt.head.p,Gt.head.q):Xt.sound.listen(Kt.getWorldPosition(Rd),Kt.getWorldQuaternion(ih)),Xn.input(Gt.hands,Rt.ce),Rt.update(e,Gt.hands,Gt.head,Ge),ti.update(e,Gt,Rt.out,go),Xn.update(e);let n=e*(Xt.freeze>0?.06:1);Xt.freeze-=e,Wt.update(n,Gt.head.p),Cd.update(e,go,Rt.flat),Xt.parts.update(n),Xt.arcs.update(e,go),Xt.shocks.update(e),Xt.shade.update(e,Kt.getWorldPosition(Rd)),yo.blobs[0].set(ti.hips.x,ti.hips.z,.55,.5);let i=Wt.center;yo.blobs[1].set(i.x,i.z,.5+i.y*.22,Ae(.62-i.y*.16,0,.6)),window.game?.blind||pn.render(vn,Kt)}function Bm(s){ti.showHead(!s),document.body.classList.toggle("xr",s),s?(Ge.add(Kt),Ge.rotation.set(0,0,0),Ge.position.set(0,0,4.2),Kt.position.set(0,0,0),Kt.quaternion.identity(),th=0,Ad=0):(vn.add(Kt),ti.fit(1.735),Kt.fov=55,Kt.aspect=innerWidth/innerHeight,Kt.updateProjectionMatrix(),pn.setSize(innerWidth,innerHeight)),Wt.reset(),Xn.whole(),Rt.domain.stop(),Rt.ce&&Rt.setCE(!1)}var Gr=null;async function zm(){if(Xt.sound.start(),Gr){Gr.end();return}try{let s=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"],optionalFeatures:["bounded-floor"]});Gr=s,s.addEventListener("end",()=>{Gr=null,Xr.fill(null),xo.fill(null),Bm(!1)}),await pn.xr.setSession(s),Bm(!0)}catch(s){console.error(s),Gr&&Gr.end(),Wr("note").textContent="VR did not start. Check that the headset is awake and VR is allowed for this site, then press Enter VR again."}}async function jM(){let s=Wr("vr");navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)?(s.disabled=!1,s.onclick=zm):(s.textContent="No headset here",Wr("note").textContent="Open this page in your headset\u2019s browser to play in VR. You can try the powers here first.")}function Ld(s){if(Xt.sound.start(),s==="energy"){Rt.setCE(!Rt.ce);return}if(s==="void"){if(Q.act)return;Rt.setCE(!0),Rt.domain.press(Gt.hands);return}if(s==="heal"){Rt.ce||Rt.setCE(!0),Xn.arms.forEach(e=>Xn.regrow(e));return}if(s==="saw"&&!Q.act){let e=(Q.nth=(Q.nth||0)+1)%3;Q.job=[[1,.55,.17],[0,.14,.19],[1,-.04,.2]][(e+2)%3],Xn.arms[Q.job[0]].cut&&(Q.job[0]=1-Q.job[0]),Q.lower=0}if(["point","two","fist"].includes(s))Q.keep=Q.keep===s?"open":s;else{if(Q.act)return;Q.keep="open",Q.act=s,Q.t=0,Q.mark=0,Q.phase=null,Q.end=void 0,Q.from=Rt.clock+.001,s!=="palm"&&s!=="saw"&&Rt.setCE(!0)}document.querySelectorAll("[data-act]").forEach(e=>e.blur())}document.querySelectorAll("[data-act]").forEach(s=>s.addEventListener("click",()=>Ld(s.dataset.act)));addEventListener("keydown",s=>{let e=s.key.toLowerCase();Q.keys[e]=!0,!s.repeat&&{q:1,e:1}[e]&&Ld(e==="q"?"blue":"red")});addEventListener("keyup",s=>{Q.keys[s.key.toLowerCase()]=!1});var Mo=pn.domElement,_o=new Map,vo=0;Mo.addEventListener("pointerdown",s=>{_o.set(s.pointerId,[s.clientX,s.clientY]),Mo.setPointerCapture(s.pointerId),vo=0});Mo.addEventListener("pointermove",s=>{let e=_o.get(s.pointerId);if(!e)return;let t=s.clientX-e[0],n=s.clientY-e[1];e[0]=s.clientX,e[1]=s.clientY;let i=Q.orbit;if(_o.size===1)i.a-=t*.006,i.e=Ae(i.e+n*.005,-.1,1.2);else{let[r,a]=[..._o.values()],o=Math.hypot(r[0]-a[0],r[1]-a[1]);vo&&(i.d=Ae(i.d*vo/o,1.2,9)),vo=o}});for(let s of["pointerup","pointercancel"])Mo.addEventListener(s,e=>{_o.delete(e.pointerId),vo=0});Mo.addEventListener("wheel",s=>{s.preventDefault(),Q.orbit.d=Ae(Q.orbit.d*Math.exp(s.deltaY*.001),1.2,9)},{passive:!1});Oc.load(vn).then(s=>{ti=s,Rt=new $c(vn,Xt,Wt,ti,yo,Cd),Rt.haptic=(t,n,i)=>{let r=Xr[t]?.gamepad,a=r?.hapticActuators?.[0];try{a?.pulse&&a.pulse(Ae(n),i)}catch{}},Xn=new jc(vn,ti,Xt,Rt.haptic,t=>Cd.hint(t)),Rt.domain=new eh(vn,Rt,[yo.out,XM,ti.mirrorG,Xn.sawG,...Xn.splats.map(t=>t.m)]),vn.add(Kt),Gt.hands.forEach((t,n)=>t.local.set(n?.3:-.3,.9,-.1)),Wr("load").remove(),pn.setAnimationLoop(Om),jM();let e=0;window.game={step:(t=1,n=1/60)=>{for(pn.setAnimationLoop(null);t--;)e||=Id,e+=n*1e3,Om(e)},avatar:ti,powers:Rt,gore:Xn,dummy:Wt,pose:Gt,rig:Ge,sim:Q,camera:Kt,renderer:pn,scene:vn,fx:Xt,act:Ld,enterVR:zm,TUNE:et,RED:qe}}).catch(s=>{console.error(s),Wr("load").textContent="The game files did not load. Refresh the page to try again."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
