var pp=0,_u=1,mp=2;var ao=1,gp=2,Vr=3,Pi=0,fn=1,Tt=2,Zs=0,Gr=1,oo=2,yu=3,Mu=4,xs=5;var Js=100,xp=101,vp=102,_p=103,yp=104,Mp=200,vs=201,Sp=202,bp=203,Su=204,es=205,wp=206,Tp=207,Ep=208,Ap=209,Rp=210,Cp=211,Pp=212,Ip=213,Lp=214,Sl=0,bl=1,wl=2,Mr=3,Tl=4,El=5,Al=6,Rl=7,Ql=0,Np=1,Dp=2,Ii=0,bu=1,wu=2,Tu=3,Eu=4,Au=5,Ru=6,Cu=7,iu="attached",Up="detached",Pu=300,ts=301,_s=302,lo=303,co=304,Ti=1e3,ei=1001,Sr=1002,Wt=1003,Wr=1004;var ho=1005;var un=1006,jl=1007;var Li=1008;var Vn=1009,Iu=1010,Lu=1011,Xr=1012,ec=1013,xi=1014,kn=1015,vi=1016,tc=1017,nc=1018,Qs=1020,Nu=35902,Du=35899,Uu=1021,Fu=1022,ri=1023,Ei=1026,Ni=1027,ic=1028,sc=1029,ys=1030,rc=1031;var ac=1033,uo=33776,fo=33777,po=33778,mo=33779,oc=35840,lc=35841,cc=35842,hc=35843,uc=36196,dc=37492,fc=37496,pc=37488,mc=37489,go=37490,gc=37491,xc=37808,vc=37809,_c=37810,yc=37811,Mc=37812,Sc=37813,bc=37814,wc=37815,Tc=37816,Ec=37817,Ac=37818,Rc=37819,Cc=37820,Pc=37821,Ic=36492,Lc=36494,Nc=36495,Dc=36283,Uc=36284,xo=36285,Fc=36286;var Us=2300,Fs=2301,yl=2302,su=2303,ru=2400,au=2401,ou=2402,Fp=2500;var Ou=0,vo=1,qr=2,Op=3200;var _o=0,Bp=1,ns="",Lt="srgb",Dn="srgb-linear",Ra="linear",Ut="srgb";var Ml=7680,Bu=7681;var Yr=514;var kp=519,zp=512,Hp=513,Vp=514,ku=515,Gp=516,Wp=517,zu=518,Hu=519,Vu=35044,yo=35048;var Gu="300 es",ti=2e3,br=2001;function Cg(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var Pg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pg.Float16Array=Float16Array);function Ig(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function wr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xp(){let r=wr("canvas");return r.style.display="block",r}var _f={},Tr=null;function Ca(...r){let e="THREE."+r.shift();Tr?Tr("log",e,...r):console.log(e,...r)}function qp(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function qe(...r){r=qp(r);let e="THREE."+r.shift();if(Tr)Tr("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Qe(...r){r=qp(r);let e="THREE."+r.shift();if(Tr)Tr("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function ni(...r){let e=r.join(" ");e in _f||(_f[e]=!0,qe(...r))}function Yp(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Kp={[Sl]:Sl,[wl]:Al,[Tl]:Tl,[Mr]:El,[bl]:bl,[Al]:wl,[Rl]:Rl,[El]:Mr},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=1234567,wa=Math.PI/180,Os=180/Math.PI;function _i(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function ht(r,e,t){return Math.max(e,Math.min(t,r))}function Wu(r,e){return(r%e+e)%e}function Lg(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Ng(r,e,t){return r!==e?(t-r)/(e-r):0}function Ta(r,e,t){return(1-t)*r+t*e}function Dg(r,e,t,n){return Ta(r,e,1-Math.exp(-t*n))}function Ug(r,e=1){return e-Math.abs(Wu(r,e*2)-e)}function Fg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Og(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Bg(r,e){return r+Math.floor(Math.random()*(e-r+1))}function kg(r,e){return r+Math.random()*(e-r)}function zg(r){return r*(.5-Math.random())}function Hg(r){r!==void 0&&(yf=r);let e=yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vg(r){return r*wa}function Gg(r){return r*Os}function Wg(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Xg(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Mo(r){return Math.pow(2,Math.floor(Math.log2(r)))}function qg(r,e,t,n,i){let s=Math.cos,a=Math.sin,l=s(t/2),o=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":r.set(l*h,o*u,o*d,l*c);break;case"YZY":r.set(o*d,l*h,o*u,l*c);break;case"ZXZ":r.set(o*u,o*d,l*h,l*c);break;case"XZX":r.set(l*h,o*p,o*f,l*c);break;case"YXY":r.set(o*f,l*h,o*p,l*c);break;case"ZYZ":r.set(o*p,o*f,l*h,l*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Oc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xu(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function qu(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Bc={DEG2RAD:wa,RAD2DEG:Os,generateUUID:_i,clamp:ht,euclideanModulo:Wu,mapLinear:Lg,inverseLerp:Ng,lerp:Ta,damp:Dg,pingpong:Ug,smoothstep:Fg,smootherstep:Og,randInt:Bg,randFloat:kg,randFloatSpread:zg,seededRandom:Hg,degToRad:Vg,radToDeg:Gg,isPowerOfTwo:Wg,ceilPowerOfTwo:Xg,floorPowerOfTwo:Mo,setQuaternionFromProperEuler:qg,normalize:qu,denormalize:Xu},ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,l){let o=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(u!==x||o!==d||c!==f||h!==p){let g=o*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-l;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);m=Math.sin(m*_)/S,l=Math.sin(l*_)/S,o=o*m+d*l,c=c*m+f*l,h=h*m+p*l,u=u*m+x*l}else{o=o*m+d*l,c=c*m+f*l,h=h*m+p*l,u=u*m+x*l;let _=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=_,c*=_,h*=_,u*=_}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let l=n[i],o=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=l*p+h*u+o*f-c*d,e[t+1]=o*p+h*d+c*u-l*f,e[t+2]=c*p+h*f+l*d-o*u,e[t+3]=h*p-l*u-o*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(i/2),u=l(s/2),d=o(n/2),f=o(i/2),p=o(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-o)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+i*c-s*o,this._y=i*h+a*o+s*l-n*c,this._z=s*h+a*c+n*o-i*l,this._w=a*h-n*l-i*o-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,s=-s,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*i-l*n),h=2*(l*t-s*i),u=2*(s*n-a*t);return this.x=t+o*c+a*u-l*h,this.y=n+o*h+l*c-s*u,this.z=i+o*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,l=t.y,o=t.z;return this.x=i*o-s*l,this.y=s*a-n*o,this.z=n*l-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rh.copy(this).projectOnVector(e),this.sub(Rh)}reflect(e){return this.sub(Rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new U,Mf=new Un,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,o,c)}set(e,t,n,i,s,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=s,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],_=i[1],S=i[4],y=i[7],M=i[2],b=i[5],v=i[8];return s[0]=a*x+l*_+o*M,s[3]=a*g+l*S+o*b,s[6]=a*m+l*y+o*v,s[1]=c*x+h*_+u*M,s[4]=c*g+h*S+u*b,s[7]=c*m+h*y+u*v,s[2]=d*x+f*_+p*M,s[5]=d*g+f*S+p*b,s[8]=d*m+f*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*s*h+n*l*o+i*s*c-i*a*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=h*a-l*c,d=l*o-h*s,f=c*s-a*o,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(l*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*o)*x,e[5]=(i*s-l*t)*x,e[6]=f*x,e[7]=(n*o-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,l){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-i*c,i*o,-i*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ch=new at,Sf=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yg(){let r={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ut&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(i.r=yr(i.r),i.g=yr(i.g),i.b=yr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ns?Ra:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Dn]:{primaries:e,whitePoint:n,transfer:Ra,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),r}var pt=Yg();function Xi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function yr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ar,Cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=wr("canvas")),ar.width=e.width,ar.height=e.height;let i=ar.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Xi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kg=0,Er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?s.push(Ph(i[a].image)):s.push(Ph(i[a]))}else s=Ph(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ph(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Cl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var $g=0,Ih=new U,dn=class r extends Ai{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=ei,i=ei,s=un,a=Li,l=ri,o=Vn,c=r.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=_i(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Pu;dn.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,o=e.elements,c=o[0],h=o[4],u=o[8],d=o[1],f=o[5],p=o[9],x=o[2],g=o[6],m=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(f+1)/2,M=(m+1)/2,b=(h+d)/4,v=(u+x)/4,w=(p+g)/4;return S>y&&S>M?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=b/n,s=v/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=b/i,s=w/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=v/s,i=w/s),this.set(n,i,s,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends Ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new dn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let l=this.textures[s],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Pl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pa=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,a,l,o,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,o,c,h,u,d,f,p,x,g)}set(e,t,n,i,s,a,l,o,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/or.setFromMatrixColumn(e,0).length(),s=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=l*h,x=l*u;t[0]=o*h,t[4]=-o*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-l*o,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*h,f=o*u,p=c*h,x=c*u;t[0]=d+x*l,t[4]=p*l-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=f*l-p,t[6]=x+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*h,f=o*u,p=c*h,x=c*u;t[0]=d-x*l,t[4]=-a*u,t[8]=p+f*l,t[1]=f+p*l,t[5]=a*h,t[9]=x-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=l*h,x=l*u;t[0]=o*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=o*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,f=a*c,p=l*o,x=l*c;t[0]=o*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*o,f=a*c,p=l*o,x=l*c;t[0]=o*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=l*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zg,e,Jg)}lookAt(e,t,n){let i=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),cs.crossVectors(n,Xn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),cs.crossVectors(n,Xn)),cs.normalize(),Vo.crossVectors(Xn,cs),i[0]=cs.x,i[4]=Vo.x,i[8]=Xn.x,i[1]=cs.y,i[5]=Vo.y,i[9]=Xn.y,i[2]=cs.z,i[6]=Vo.z,i[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],S=n[7],y=n[11],M=n[15],b=i[0],v=i[4],w=i[8],R=i[12],T=i[1],P=i[5],D=i[9],I=i[13],H=i[2],V=i[6],K=i[10],F=i[14],Z=i[3],q=i[7],z=i[11],te=i[15];return s[0]=a*b+l*T+o*H+c*Z,s[4]=a*v+l*P+o*V+c*q,s[8]=a*w+l*D+o*K+c*z,s[12]=a*R+l*I+o*F+c*te,s[1]=h*b+u*T+d*H+f*Z,s[5]=h*v+u*P+d*V+f*q,s[9]=h*w+u*D+d*K+f*z,s[13]=h*R+u*I+d*F+f*te,s[2]=p*b+x*T+g*H+m*Z,s[6]=p*v+x*P+g*V+m*q,s[10]=p*w+x*D+g*K+m*z,s[14]=p*R+x*I+g*F+m*te,s[3]=_*b+S*T+y*H+M*Z,s[7]=_*v+S*P+y*V+M*q,s[11]=_*w+S*D+y*K+M*z,s[15]=_*R+S*I+y*F+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=o*f-c*d,S=l*f-c*u,y=l*d-o*u,M=a*f-c*h,b=a*d-o*h,v=a*u-l*h;return t*(x*_-g*S+m*y)-n*(p*_-g*M+m*b)+i*(p*S-x*M+m*v)-s*(p*y-x*b+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-n*(s*h-l*o)+i*(s*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*l-n*a,S=t*o-i*a,y=t*c-s*a,M=n*o-i*l,b=n*c-s*l,v=i*c-s*o,w=h*x-u*p,R=h*g-d*p,T=h*m-f*p,P=u*g-d*x,D=u*m-f*x,I=d*m-f*g,H=_*I-S*D+y*P+M*T-b*R+v*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/H;return e[0]=(l*I-o*D+c*P)*V,e[1]=(i*D-n*I-s*P)*V,e[2]=(x*v-g*b+m*M)*V,e[3]=(d*b-u*v-f*M)*V,e[4]=(o*T-a*I-c*R)*V,e[5]=(t*I-i*T+s*R)*V,e[6]=(g*y-p*v-m*S)*V,e[7]=(h*v-d*y+f*S)*V,e[8]=(a*D-l*T+c*w)*V,e[9]=(n*T-t*D-s*w)*V,e[10]=(p*b-x*y+m*_)*V,e[11]=(u*y-h*b-f*_)*V,e[12]=(l*R-a*P-o*w)*V,e[13]=(t*P-n*R+i*w)*V,e[14]=(x*S-p*M-g*_)*V,e[15]=(h*M-u*S+d*_)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,l=e.y,o=e.z,c=s*a,h=s*l;return this.set(c*a+n,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+n,h*o-i*a,0,c*o-i*l,h*o+i*a,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,l=t._z,o=t._w,c=s+s,h=a+a,u=l+l,d=s*c,f=s*h,p=s*u,x=a*h,g=a*u,m=l*u,_=o*c,S=o*h,y=o*u,M=n.x,b=n.y,v=n.z;return i[0]=(1-(x+m))*M,i[1]=(f+y)*M,i[2]=(p-S)*M,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+m))*b,i[6]=(g+_)*b,i[7]=0,i[8]=(p+S)*v,i[9]=(g-_)*v,i[10]=(1-(d+x))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=or.set(i[0],i[1],i[2]).length(),l=or.set(i[4],i[5],i[6]).length(),o=or.set(i[8],i[9],i[10]).length();s<0&&(a=-a),di.copy(this);let c=1/a,h=1/l,u=1/o;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,i,s,a,l=ti,o=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(o)p=s/(a-s),x=a*s/(a-s);else if(l===ti)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(l===br)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,l=ti,o=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(o)p=1/(a-s),x=a/(a-s);else if(l===ti)p=-2/(a-s),x=-(a+s)/(a-s);else if(l===br)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new U,di=new Xe,Zg=new U(0,0,0),Jg=new U(1,1,1),cs=new U,Vo=new U,Xn=new U,wf=new Xe,Tf=new Un,Kn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],l=i[8],o=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qg=0,Ef=new U,lr=new Un,ki=new Xe,Go=new U,fa=new U,jg=new U,e0=new Un,Af=new U(1,0,0),Rf=new U(0,1,0),Cf=new U(0,0,1),Pf={type:"added"},t0={type:"removed"},cr={type:"childadded",child:null},Lh={type:"childremoved",child:null},Nh=!0,Dh=!0,en=class r extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new U,t=new Kn,n=new Un,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new at}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Nh,this.matrixWorldAutoUpdate=Dh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Af,e)}rotateY(e){return this.rotateOnAxis(Rf,e)}rotateZ(e){return this.rotateOnAxis(Cf,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Af,e)}translateY(e){return this.translateOnAxis(Rf,e)}translateZ(e){return this.translateOnAxis(Cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Go.copy(e):Go.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(fa,Go,this.up):ki.lookAt(Go,fa,this.up),this.quaternion.setFromRotationMatrix(ki),i&&(ki.extractRotation(i.matrixWorld),lr.setFromRotationMatrix(ki),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pf),cr.child=e,this.dispatchEvent(cr),cr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t0),Lh.child=e,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pf),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,jg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(s(e.materials,this.material[o]));i.material=l}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(s(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dh=e}};en.DEFAULT_UP=new U(0,1,0);var Dt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},n0={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(n0)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function Uh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=Wu(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Uh(a,s,e+1/3),this.g=Uh(a,s,e),this.b=Uh(a,s,e-1/3)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,t=Lt){function n(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=$p[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return pt.workingToColorSpace(Cn.copy(this),e),Math.round(ht(Cn.r*255,0,255))*65536+Math.round(ht(Cn.g*255,0,255))*256+Math.round(ht(Cn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,i=Cn.g,s=Cn.b,a=Math.max(n,i,s),l=Math.min(n,i,s),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Lt){pt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,i=Cn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Cs),fi.s===0&&(fi.h=Cs.h),Cs.s===0&&(Cs.h=fi.h);let n=Ta(fi.h,Cs.h,t),i=Ta(fi.s,Cs.s,t),s=Ta(fi.l,Cs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new ue;ue.NAMES=$p;var La=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new U,zi=new U,Fh=new U,Hi=new U,hr=new U,ur=new U,If=new U,Oh=new U,Bh=new U,kh=new U,zh=new $e,Hh=new $e,Vh=new $e,Na=class r{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pi.subVectors(e,t),i.cross(pi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){pi.subVectors(i,t),zi.subVectors(n,t),Fh.subVectors(e,t);let a=pi.dot(pi),l=pi.dot(zi),o=pi.dot(Fh),c=zi.dot(zi),h=zi.dot(Fh),u=a*c-l*l;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*o-l*h)*d,p=(a*h-l*o)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,i,s,a,l,o){return this.getBarycoord(e,t,n,i,Hi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,Hi.x),o.addScaledVector(a,Hi.y),o.addScaledVector(l,Hi.z),o)}static getInterpolatedAttribute(e,t,n,i,s,a){return zh.setScalar(0),Hh.setScalar(0),Vh.setScalar(0),zh.fromBufferAttribute(e,t),Hh.fromBufferAttribute(e,n),Vh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(zh,s.x),a.addScaledVector(Hh,s.y),a.addScaledVector(Vh,s.z),a}static isFrontFacing(e,t,n,i){return pi.subVectors(n,t),zi.subVectors(e,t),pi.cross(zi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),pi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,l;hr.subVectors(i,n),ur.subVectors(s,n),Oh.subVectors(e,n);let o=hr.dot(Oh),c=ur.dot(Oh);if(o<=0&&c<=0)return t.copy(n);Bh.subVectors(e,i);let h=hr.dot(Bh),u=ur.dot(Bh);if(h>=0&&u<=h)return t.copy(i);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(hr,a);kh.subVectors(e,s);let f=hr.dot(kh),p=ur.dot(kh);if(p>=0&&f<=p)return t.copy(s);let x=f*c-o*p;if(x<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(ur,l);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return If.subVectors(s,i),l=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(If,l);let m=1/(g+x+d);return a=x*m,l=d*m,t.copy(n).addScaledVector(hr,a).addScaledVector(ur,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(s,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pa),Xo.subVectors(this.max,pa),dr.subVectors(e.a,pa),fr.subVectors(e.b,pa),pr.subVectors(e.c,pa),!Gh(i0,dr,fr,pr,Xo)))return!1;hs.subVectors(fr,dr),us.subVectors(pr,fr),Ps.subVectors(dr,pr);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ps.z,Ps.y,hs.z,0,-hs.x,us.z,0,-us.x,Ps.z,0,-Ps.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ps.y,Ps.x,0];return Gh(t,dr,fr,pr,Xo)?(qo.crossVectors(hs,us),t=[qo.x,qo.y,qo.z],Gh(t,dr,fr,pr,Xo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new U,new U,new U,new U,new U,new U,new U,new U],mi=new U,Wo=new $n,dr=new U,fr=new U,pr=new U,hs=new U,us=new U,Ps=new U,pa=new U,Xo=new U,qo=new U,Is=new U,i0=[1,0,0,0,1,0,0,0,1];function Gh(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Is.fromArray(r,s);let l=i.x*Math.abs(Is.x)+i.y*Math.abs(Is.y)+i.z*Math.abs(Is.z),o=e.dot(Is),c=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var an=new U,Yo=new ce,s0=0,Ft=class extends Ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vu,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?Oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qu(e,this.array)}};var ps=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rr=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},r0=new $n,ma=new U,Wh=new U,zn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):r0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ma,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(Wh)),this.expandByPoint(ma.copy(e.center).sub(Wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},a0=0,jn=new Xe,Xh=new en,mr=new U,qn=new $n,ga=new $n,Si=new U,Ko=new U,$o=new U,Ct=class r extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cg(e)?Rr:ps)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return Xh.lookAt(e),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ko.addVectors(this.boundingBox.min,qn.min),$o.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Ko),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let l=t[s];ga.setFromBufferAttribute(l),this.morphTargetsRelative?(Ko.addVectors(qn.min,ga.min),$o.addVectors(qn.max,ga.max),qn.expandByPoint(Ko),qn.expandByPoint($o)):(qn.expandByPoint(ga.min),qn.expandByPoint(ga.max))}qn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Si.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Si));if(t)for(let s=0,a=t.length;s<a;s++){let l=t[s],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Si.fromBufferAttribute(l,c),o&&(mr.fromBufferAttribute(e,c),Si.add(mr)),i=Math.max(i,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)l[R]=new U,o[R]=new U;let h=new U,u=new U,d=new U,f=new ce,p=new ce,x=new ce,g=new U,m=new U;function _(R,T,P){c[R]=c[T]=c[P]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,P),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,T),x.fromBufferAttribute(s,P),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),l[R].add(g),l[T].add(g),l[P].add(g),o[R].add(m),o[T].add(m),o[P].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,T=S.length;R<T;++R){let P=S[R],D=P.start,I=P.count;for(let H=D,V=Math.min(e.count,D+I);H<V;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let y=new U,M=new U,b=new U,v=new U;function w(R){b.fromBufferAttribute(i,R),v.copy(b);let T=l[R];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),M.crossVectors(v,T);let D=M.dot(o[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,D)}for(let R=0,T=n.count;R<T;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,a=new U,l=new U,o=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),f=0,p=0;for(let x=0,g=o.length;x<g;x++){l.isInterleavedBufferAttribute?f=o[x]*l.data.stride+l.offset:f=o[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ft(d,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=e(o,n);t.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let o=[],c=s[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[o]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vu,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lf(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=_i()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Nn=new U,Pr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qu(e,this.data.array)}},qh=new U,o0=new U,l0=new at,gi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=qh.subVectors(n,t).cross(o0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(qh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||l0.getNormalMatrix(e),i=this.coplanarPoint(qh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},c0=0,Fn=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Gr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Su,this.blendDst=es,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let l in s){let o=s[l];delete o.metadata,a.push(o)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gi=new U,Yh=new U,Zo=new U,Jo=new U,Bs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yh.copy(e).add(t).multiplyScalar(.5),Zo.copy(t).sub(e).normalize(),Jo.copy(this.origin).sub(Yh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Zo),l=Jo.dot(this.direction),o=-Jo.dot(Zo),c=Jo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*o-l,d=a*l-o,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*l)+d*(a*u+d+2*o)+c}else d=s,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d=-s,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d<=-p?(u=Math.max(0,-(-a*s+l)),d=u>0?-s:Math.min(Math.max(-s,-o),s),f=-u*u+d*(d+2*o)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-o),s),f=d*(d+2*o)+c):(u=Math.max(0,-(a*s+l)),d=u>0?s:Math.min(Math.max(-s,-o),s),f=-u*u+d*(d+2*o)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yh).addScaledVector(Zo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),i=Gi.dot(Gi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(l=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,S=n.z-a.z,y=Math.abs(o),M=Math.abs(c),b=Math.abs(h),v,w,R,T,P,D,I,H,V,K,F,Z;if(y>=M&&y>=b?(R=o,D=u,V=p,Z=m,o>=0?(v=c,w=h,T=d,P=f,I=x,H=g,K=_,F=S):(v=h,w=c,T=f,P=d,I=g,H=x,K=S,F=_)):M>=b?(R=c,D=d,V=x,Z=_,c>=0?(v=h,w=o,T=f,P=u,I=g,H=p,K=S,F=m):(v=o,w=h,T=u,P=f,I=p,H=g,K=m,F=S)):(R=h,D=f,V=g,Z=S,h>=0?(v=o,w=c,T=u,P=d,I=p,H=x,K=m,F=_):(v=c,w=o,T=d,P=u,I=x,H=p,K=_,F=m)),R===0)return null;let q=v/R,z=w/R,te=1/R,le=T-q*D,Ue=P-z*D,G=I-q*V,he=H-z*V,be=K-q*Z,Le=F-z*Z,oe=be*he-Le*G,Ce=le*Le-Ue*be,Ze=G*Ue-he*le;if(i){if(oe<0||Ce<0||Ze<0)return null}else if((oe<0||Ce<0||Ze<0)&&(oe>0||Ce>0||Ze>0))return null;let De=oe+Ce+Ze;if(De===0)return null;let Je=te*(oe*D+Ce*V+Ze*Z);return(De>0?Je<0:Je>0)?null:this.at(Je/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nf=new Xe,Ls=new Bs,Qo=new zn,Df=new U,jo=new U,el=new U,tl=new U,Uf=new U,Ff=new U,Of=new U,nl=new ce,il=new ce,sl=new ce,Kh=new $e,rl=new $e,Bf=new U,al=new U,Ge=class extends en{constructor(e=new Ct,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],a=i.morphAttributes[e],l=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){rl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=o[c];u!==0&&(Kh.fromBufferAttribute(a[c],t),l?rl.addScaledVector(Kh,u):rl.addScaledVector(Kh.sub(n),u))}n.add(rl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Ls.copy(e.ray).recast(e.near),!(Qo.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Qo,Df)===null||Ls.origin.distanceToSquared(Df)>(e.far-e.near)**2))&&(Nf.copy(s).invert(),Ls.copy(e.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,l=s.index,o=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,M=S;y<M;y+=3){let b=l.getX(y),v=l.getX(y+1),w=l.getX(y+2);i=ol(this,m,e,n,c,h,u,b,v,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=l.getX(g),S=l.getX(g+1),y=l.getX(g+2);i=ol(this,a,e,n,c,h,u,_,S,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,M=S;y<M;y+=3){let b=y,v=y+1,w=y+2;i=ol(this,m,e,n,c,h,u,b,v,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,S=g+1,y=g+2;i=ol(this,a,e,n,c,h,u,_,S,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function h0(r,e,t,n,i,s,a,l){let o;if(e.side===fn?o=n.intersectTriangle(a,s,i,!0,l):o=n.intersectTriangle(i,s,a,e.side===Pi,l),o===null)return null;al.copy(l),al.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(al);return c<t.near||c>t.far?null:{distance:c,point:al.clone(),object:r}}function ol(r,e,t,n,i,s,a,l,o,c){r.getVertexAttribute("position",l,jo),r.getVertexAttribute("position",o,el),r.getVertexAttribute("position",c,tl);let h=h0(r,e,t,n,jo,el,tl,Bf);if(h){let u=new U;Na.getBarycoord(Bf,jo,el,tl,u),i&&(r.getVertexAttribute("uv",l,nl),r.getVertexAttribute("uv",o,il),r.getVertexAttribute("uv",c,sl),h.uv=new ce().addScaledVector(nl,u.x).addScaledVector(il,u.y).addScaledVector(sl,u.z)),s&&(r.getVertexAttribute("uv1",l,nl),r.getVertexAttribute("uv1",o,il),r.getVertexAttribute("uv1",c,sl),h.uv1=new ce().addScaledVector(nl,u.x).addScaledVector(il,u.y).addScaledVector(sl,u.z)),a&&(r.getVertexAttribute("normal",l,Uf),r.getVertexAttribute("normal",o,Ff),r.getVertexAttribute("normal",c,Of),h.normal=new U().addScaledVector(Uf,u.x).addScaledVector(Ff,u.y).addScaledVector(Of,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new U,materialIndex:0};Na.getNormal(jo,el,tl,d.normal),h.face=d,h.barycoord=u}return h}var xa=new $e,kf=new $e,zf=new $e,Hf=new $e,va=new $e,ll=new U,$h=new zn,Vf=new Xe,Zh=new Bs,qi=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=iu,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ll),this.boundingBox.expandByPoint(ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ll),this.boundingSphere.expandByPoint(ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$h.copy(this.boundingSphere),$h.applyMatrix4(i),e.ray.intersectsSphere($h)!==!1&&(Vf.copy(i).invert(),Zh.copy(e.ray).applyMatrix4(Vf),!(this.boundingBox!==null&&Zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(va.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,va),n.x=va.x,n.y=va.y,n.z=va.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $e,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Up?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;kf.fromBufferAttribute(i.attributes.skinIndex,e),zf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(xa.copy(t),t.set(0,0,0,0)):(xa.set(t.x,t.y,t.z,1),t.set(0,0,0)),xa.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=zf.getComponent(s);if(a!==0){let l=kf.getComponent(s);Hf.copy(xa).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(Hf,a)}}return t.isVector4&&(t.w=xa.w),t.applyMatrix4(this.bindMatrixInverse)}},Ir=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},Lr=class extends dn{constructor(e=null,t=1,n=1,i,s,a,l,o,c=Wt,h=Wt,u,d){super(null,a,l,o,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gf=new Xe,u0=new Xe,Da=class r{constructor(e=[],t=[]){this.uuid=_i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let l=e[s]?e[s].matrixWorld:u0;Gf.multiplyMatrices(l,t[s]),Gf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Lr(t,e,e,ri,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(qe("Skeleton: No bone found with UUID:",s),a=new Ir),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let l=n[i];e.boneInverses.push(l.toArray())}return e}},On=class extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new Xe,Wf=new Xe,cl=[],Xf=new $n,d0=new Xe,_a=new Ge,ya=new zn,ks=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,d0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),Xf.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(Xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),ya.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let l=0;l<n.length;l++)n[l]=i[a+l]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,gr),Wf.multiplyMatrices(n,gr),_a.matrixWorld=Wf,_a.raycast(e,cl);for(let a=0,l=cl.length;a<l;a++){let o=cl[a];o.instanceId=s,o.object=this,t.push(o)}cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(i*this.count),i,this.count,ic,kn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=i*e;return s[o]=l,s.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ns=new zn,f0=new ce(.5,.5),hl=new U,ms=class{constructor(e=new gi,t=new gi,n=new gi,i=new gi,s=new gi,a=new gi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(s),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let i=this.planes,s=e.elements,a=s[0],l=s[1],o=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],_=s[12],S=s[13],y=s[14],M=s[15];if(i[0].setComponents(c-a,f-h,m-p,M-_).normalize(),i[1].setComponents(c+a,f+h,m+p,M+_).normalize(),i[2].setComponents(c+l,f+u,m+x,M+S).normalize(),i[3].setComponents(c-l,f-u,m-x,M-S).normalize(),n)i[4].setComponents(o,d,g,y).normalize(),i[5].setComponents(c-o,f-d,m-g,M-y).normalize();else if(i[4].setComponents(c-o,f-d,m-g,M-y).normalize(),t===ti)i[5].setComponents(c+o,f+d,m+g,M+y).normalize();else if(t===br)i[5].setComponents(o,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=f0.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(hl.x=i.normal.x>0?e.max.x:e.min.x,hl.y=i.normal.y>0?e.max.y:e.min.y,hl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qf=new Xe,Ll=class r{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];qf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new ms),n[i].setFromProjectionMatrix(qf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ms),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Nr=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nl=new U,Dl=new U,Yf=new Xe,Ma=new Bs,ul=new zn,Jh=new U,Kf=new U,zs=class extends en{constructor(e=new Ct,t=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Nl.fromBufferAttribute(t,i-1),Dl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Nl.distanceTo(Dl);e.setAttribute("lineDistance",new et(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(i),ul.radius+=s,e.ray.intersectsSphere(ul)===!1)return;Yf.copy(i).invert(),Ma.copy(e.ray).applyMatrix4(Yf);let l=s/i.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),_=h.getX(x+1),S=dl(this,e,Ma,o,m,_,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=dl(this,e,Ma,o,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=dl(this,e,Ma,o,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=dl(this,e,Ma,o,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function dl(r,e,t,n,i,s,a){let l=r.geometry.attributes.position;if(Nl.fromBufferAttribute(l,i),Dl.fromBufferAttribute(l,s),t.distanceSqToSegment(Nl,Dl,Jh,Kf)>n)return;Jh.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Jh);if(!(c<e.near||c>e.far))return{distance:c,point:Kf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var $f=new U,Zf=new U,Ua=class extends zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)$f.fromBufferAttribute(t,i),Zf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$f.distanceTo(Zf);e.setAttribute("lineDistance",new et(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fa=class extends zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Dr=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jf=new Xe,lu=new Bs,fl=new zn,pl=new U,Oa=class extends en{constructor(e=new Ct,t=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(i),fl.radius+=s,e.ray.intersectsSphere(fl)===!1)return;Jf.copy(i).invert(),lu.copy(e.ray).applyMatrix4(Jf);let l=s/i.getMaxScaleOnAxis(),o=l*l,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);pl.fromBufferAttribute(u,g),Qf(pl,g,o,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)pl.fromBufferAttribute(u,p),Qf(pl,p,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Qf(r,e,t,n,i,s,a){let l=lu.distanceSqToPoint(r);if(l<t){let o=new U;lu.closestPointToPoint(r,o),o.applyMatrix4(n);let c=i.ray.origin.distanceTo(o);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ba=class extends dn{constructor(e=[],t=ts,n,i,s,a,l,o,c,h){super(e,t,n,i,s,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ii=class extends dn{constructor(e,t,n,i,s,a,l,o,c){super(e,t,n,i,s,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends dn{constructor(e,t,n=xi,i,s,a,l=Wt,o=Wt,c,h=Ei,u=1){if(h!==Ei&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ka=class extends Yi{constructor(e,t=xi,n=ts,i,s,a=Wt,l=Wt,o,c=Ei){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},za=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mn=class r extends Ct{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let l=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let o=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function p(x,g,m,_,S,y,M,b,v,w,R){let T=y/v,P=M/w,D=y/2,I=M/2,H=b/2,V=v+1,K=w+1,F=0,Z=0,q=new U;for(let z=0;z<K;z++){let te=z*P-I;for(let le=0;le<V;le++){let Ue=le*T-D;q[x]=Ue*_,q[g]=te*S,q[m]=H,c.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=b>0?1:-1,h.push(q.x,q.y,q.z),u.push(le/v),u.push(1-z/w),F+=1}}for(let z=0;z<w;z++)for(let te=0;te<v;te++){let le=d+te+V*z,Ue=d+te+V*(z+1),G=d+(te+1)+V*(z+1),he=d+(te+1)+V*z;o.push(le,Ue,he),o.push(Ue,G,he),Z+=6}l.addGroup(f,Z,R),f+=Z,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Hs=class r extends Ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],l=[],o=[],c=new U,h=new ce;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,o.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Ul=class r extends Ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];l(i),c(n),h(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let S=new U,y=new U,M=new U;for(let b=0;b<t.length;b+=3)f(t[b+0],S),f(t[b+1],y),f(t[b+2],M),o(S,y,M,_)}function o(_,S,y,M){let b=M+1,v=[];for(let w=0;w<=b;w++){v[w]=[];let R=_.clone().lerp(y,w/b),T=S.clone().lerp(y,w/b),P=b-w;for(let D=0;D<=P;D++)D===0&&w===b?v[w][D]=R:v[w][D]=R.clone().lerp(T,D/P)}for(let w=0;w<b;w++)for(let R=0;R<2*(b-w)-1;R++){let T=Math.floor(R/2);R%2===0?(d(v[w][T+1]),d(v[w+1][T]),d(v[w][T])):(d(v[w][T+1]),d(v[w+1][T+1]),d(v[w+1][T]))}}function c(_){let S=new U;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(_),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function h(){let _=new U;for(let S=0;S<s.length;S+=3){_.x=s[S+0],_.y=s[S+1],_.z=s[S+2];let y=g(_)/2/Math.PI+.5,M=m(_)/Math.PI+.5;a.push(y,1-M)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let S=a[_+0],y=a[_+2],M=a[_+4],b=Math.max(S,y,M),v=Math.min(S,y,M);b>.9&&v<.1&&(S<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),M<.2&&(a[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,S){let y=_*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){let _=new U,S=new U,y=new U,M=new U,b=new ce,v=new ce,w=new ce;for(let R=0,T=0;R<s.length;R+=9,T+=6){_.set(s[R+0],s[R+1],s[R+2]),S.set(s[R+3],s[R+4],s[R+5]),y.set(s[R+6],s[R+7],s[R+8]),b.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),M.copy(_).add(S).add(y).divideScalar(3);let P=g(M);x(b,T+0,_,P),x(v,T+2,S,P),x(w,T+4,y,P)}}function x(_,S,y,M){M<0&&_.x===1&&(a[S]=_.x-1),y.x===0&&y.z===0&&(a[S]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let l=0,o=s-1,c;for(;l<=o;)if(i=Math.floor(l+(o-l)/2),c=n[i]-a,c<0)l=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===a)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),l=this.getPoint(s),o=t||(a.isVector2?new ce:new U);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],s=[],a=[],l=new U,o=new Xe;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],l),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(i[f-1],i[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(ht(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(o.makeRotationAxis(l,p))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(ht(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(l.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(o.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ur=class extends Zn{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new ce){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let l=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,f=c-this.aY;o=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fl=class extends Ur{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yu(){let r=0,e=0,t=0,n=0;function i(s,a,l,o){r=s,e=l,t=-3*s+3*a-2*l-o,n=2*s-2*a+l+o}return{initCatmullRom:function(s,a,l,o,c){i(a,l,c*(l-s),c*(o-a))},initNonuniformCatmullRom:function(s,a,l,o,c,h,u){let d=(a-s)/c-(l-s)/(c+h)+(l-a)/h,f=(l-a)/h-(o-a)/(h+u)+(o-l)/u;d*=h,f*=h,i(a,l,d,f)},calc:function(s){let a=s*s,l=a*s;return r+e*s+t*a+n*l}}}var jf=new U,ep=new U,Qh=new Yu,jh=new Yu,eu=new Yu,Fr=class extends Zn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:o===0&&l===s-1&&(l=s-2,o=1);let c,h;this.closed||l>0?c=i[(l-1)%s]:(ep.subVectors(i[0],i[1]).add(i[0]),c=ep);let u=i[l%s],d=i[(l+1)%s];if(this.closed||l+2<s?h=i[(l+2)%s]:(jf.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=jf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Qh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),jh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),eu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Qh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),jh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),eu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Qh.calc(o),jh.calc(o),eu.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tp(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,l=r*r,o=r*l;return(2*t-2*n+s+a)*o+(-3*t+3*n-2*s-a)*l+s*r+t}function p0(r,e){let t=1-r;return t*t*e}function m0(r,e){return 2*(1-r)*r*e}function g0(r,e){return r*r*e}function Ea(r,e,t,n){return p0(r,e)+m0(r,t)+g0(r,n)}function x0(r,e){let t=1-r;return t*t*t*e}function v0(r,e){let t=1-r;return 3*t*t*r*e}function _0(r,e){return 3*(1-r)*r*r*e}function y0(r,e){return r*r*r*e}function Aa(r,e,t,n,i){return x0(r,e)+v0(r,t)+_0(r,n)+y0(r,i)}var Ha=class extends Zn{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(Aa(e,i.x,s.x,a.x,l.x),Aa(e,i.y,s.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ol=class extends Zn{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(Aa(e,i.x,s.x,a.x,l.x),Aa(e,i.y,s.y,a.y,l.y),Aa(e,i.z,s.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends Zn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Zn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends Zn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ea(e,i.x,s.x,a.x),Ea(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends Zn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ea(e,i.x,s.x,a.x),Ea(e,i.y,s.y,a.y),Ea(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),l=s-a,o=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(tp(l,o.x,c.x,h.x,u.x),tp(l,o.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},cu=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Fr,CubicBezierCurve:Ha,CubicBezierCurve3:Ol,EllipseCurve:Ur,LineCurve:Va,LineCurve3:Bl,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:kl,SplineCurve:Wa}),zl=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,l=this.curves[s],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new cu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Xa=class extends zl{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Va(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ga(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let l=new Ha(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(s,a));return this.curves.push(l),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,l,o),this}absellipse(e,t,n,i,s,a,l,o){let c=new Ur(e,t,n,i,s,a,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Or=class extends Xa{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Xa().fromJSON(i))}return this}};function M0(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Zp(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let l,o,c;if(n&&(s=E0(r,e,s,t)),r.length>80*t){l=r[0],o=r[1];let h=l,u=o;for(let d=t;d<i;d+=t){let f=r[d],p=r[d+1];f<l&&(l=f),p<o&&(o=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-l,u-o),c=c!==0?32767/c:0}return qa(s,a,t,l,o,c,0),a}function Zp(r,e,t,n,i){let s;if(i===O0(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=np(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=np(a/n|0,r[a],r[a+1],s);return s&&Br(s,s.next)&&(Ka(s),s=s.next),s}function Vs(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Br(t,t.next)||$t(t.prev,t,t.next)===0)){if(Ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qa(r,e,t,n,i,s,a){if(!r)return;!a&&s&&I0(r,n,i,s);let l=r;for(;r.prev!==r.next;){let o=r.prev,c=r.next;if(s?b0(r,n,i,s):S0(r)){e.push(o.i,r.i,c.i),Ka(r),r=c.next,l=c.next;continue}if(r=c,r===l){a?a===1?(r=w0(Vs(r),e),qa(r,e,t,n,i,s,2)):a===2&&T0(r,e,t,n,i,s):qa(Vs(r),e,t,n,i,s,1);break}}}function S0(r){let e=r.prev,t=r,n=r.next;if($t(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,l=e.y,o=t.y,c=n.y,h=Math.min(i,s,a),u=Math.min(l,o,c),d=Math.max(i,s,a),f=Math.max(l,o,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Sa(i,l,s,o,a,c,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function b0(r,e,t,n){let i=r.prev,s=r,a=r.next;if($t(i,s,a)>=0)return!1;let l=i.x,o=s.x,c=a.x,h=i.y,u=s.y,d=a.y,f=Math.min(l,o,c),p=Math.min(h,u,d),x=Math.max(l,o,c),g=Math.max(h,u,d),m=hu(f,p,e,t,n),_=hu(x,g,e,t,n),S=r.prevZ,y=r.nextZ;for(;S&&S.z>=m&&y&&y.z<=_;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=g&&S!==i&&S!==a&&Sa(l,h,o,u,c,d,S.x,S.y)&&$t(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Sa(l,h,o,u,c,d,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=g&&S!==i&&S!==a&&Sa(l,h,o,u,c,d,S.x,S.y)&&$t(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Sa(l,h,o,u,c,d,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function w0(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Br(n,i)&&Qp(n,t,t.next,i)&&Ya(n,i)&&Ya(i,n)&&(e.push(n.i,t.i,i.i),Ka(t),Ka(t.next),t=r=i),t=t.next}while(t!==r);return Vs(t)}function T0(r,e,t,n,i,s){let a=r;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&D0(a,l)){let o=jp(a,l);a=Vs(a,a.next),o=Vs(o,o.next),qa(a,e,t,n,i,s,0),qa(o,e,t,n,i,s,0);return}l=l.next}a=a.next}while(a!==r)}function E0(r,e,t,n){let i=[];for(let s=0,a=e.length;s<a;s++){let l=e[s]*n,o=s<a-1?e[s+1]*n:r.length,c=Zp(r,l,o,n,!1);c===c.next&&(c.steiner=!0),i.push(N0(c))}i.sort(A0);for(let s=0;s<i.length;s++)t=R0(i[s],t);return t}function A0(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function R0(r,e){let t=C0(r,e);if(!t)return e;let n=jp(t,r);return Vs(n,n.next),Vs(t,t.next)}function C0(r,e){let t=e,n=r.x,i=r.y,s=-1/0,a;if(Br(r,t))return t;do{if(Br(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&Jp(i<c?n:s,i,o,c,i<c?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ya(t,r)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&P0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==l);return a}function P0(r,e){return $t(r.prev,r,e.prev)<0&&$t(e.next,r,r.next)<0}function I0(r,e,t,n){let i=r;do i.z===0&&(i.z=hu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,L0(i)}function L0(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,l--):(i=a,a=a.nextZ,o--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function hu(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function N0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Jp(r,e,t,n,i,s,a,l){return(i-a)*(e-l)>=(r-a)*(s-l)&&(r-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(s-l)>=(i-a)*(n-l)}function Sa(r,e,t,n,i,s,a,l){return!(r===a&&e===l)&&Jp(r,e,t,n,i,s,a,l)}function D0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!U0(r,e)&&(Ya(r,e)&&Ya(e,r)&&F0(r,e)&&($t(r.prev,r,e.prev)||$t(r,e.prev,e))||Br(r,e)&&$t(r.prev,r,r.next)>0&&$t(e.prev,e,e.next)>0)}function $t(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Br(r,e){return r.x===e.x&&r.y===e.y}function Qp(r,e,t,n){let i=gl($t(r,e,t)),s=gl($t(r,e,n)),a=gl($t(t,n,r)),l=gl($t(t,n,e));return!!(i!==s&&a!==l||i===0&&ml(r,t,e)||s===0&&ml(r,n,e)||a===0&&ml(t,r,n)||l===0&&ml(t,e,n))}function ml(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function gl(r){return r>0?1:r<0?-1:0}function U0(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Qp(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ya(r,e){return $t(r.prev,r,r.next)<0?$t(r,e,r.next)>=0&&$t(r,r.prev,e)>=0:$t(r,e,r.prev)<0||$t(r,r.next,e)<0}function F0(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function jp(r,e){let t=uu(r.i,r.x,r.y),n=uu(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function np(r,e,t,n){let i=uu(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ka(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function uu(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O0(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var du=class{static triangulate(e,t,n=2){return M0(e,t,n)}},Ds=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];ip(e),sp(n,e);let a=e.length;t.forEach(ip);for(let o=0;o<t.length;o++)i.push(a),a+=t[o].length,sp(n,t[o]);let l=du.triangulate(n,i);for(let o=0;o<l.length;o+=3)s.push(l.slice(o,o+3));return s}};function ip(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function sp(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var $a=class r extends Ct{constructor(e=new Or([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new et(i,3)),this.setAttribute("uv",new et(s,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:B0,S,y=!1,M,b,v,w;if(m){S=m.getSpacedPoints(h),y=!0,d=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(h,ne),b=new U,v=new U,w=new U}d||(g=0,f=0,p=0,x=0);let R=l.extractPoints(c),T=R.shape,P=R.holes;!Ds.isClockWise(T)&&(T=T.reverse());for(let ne=0,fe=P.length;ne<fe;ne++){let de=P[ne];Ds.isClockWise(de)&&(P[ne]=de.reverse())}function I(ne){let de=10000000000000001e-36,Re=ne[0];for(let me=1;me<=ne.length;me++){let nt=me%ne.length,He=ne[nt],xt=He.x-Re.x,Mt=He.y-Re.y,Rt=xt*xt+Mt*Mt,B=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Re.x),Math.abs(Re.y)),sn=de*B*B;if(Rt<=sn){ne.splice(nt,1),me--;continue}Re=He}}I(T),P.forEach(I);let H=P.length,V=T;for(let ne=0;ne<H;ne++){let fe=P[ne];T=T.concat(fe)}function K(ne,fe,de){return fe||Qe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(fe,de)}let F=T.length;function Z(ne,fe,de){let Re,me,nt,He=ne.x-fe.x,xt=ne.y-fe.y,Mt=de.x-ne.x,Rt=de.y-ne.y,B=He*He+xt*xt,sn=He*Rt-xt*Mt;if(Math.abs(sn)>Number.EPSILON){let vt=Math.sqrt(B),zt=Math.sqrt(Mt*Mt+Rt*Rt),xe=fe.x-xt/vt,Qt=fe.y+He/vt,Ke=de.x-Rt/zt,rt=de.y+Mt/zt,C=((Ke-xe)*Rt-(rt-Qt)*Mt)/(He*Rt-xt*Mt);Re=xe+He*C-ne.x,me=Qt+xt*C-ne.y;let E=Re*Re+me*me;if(E<=2)return new ce(Re,me);nt=Math.sqrt(E/2)}else{let vt=!1;He>Number.EPSILON?Mt>Number.EPSILON&&(vt=!0):He<-Number.EPSILON?Mt<-Number.EPSILON&&(vt=!0):Math.sign(xt)===Math.sign(Rt)&&(vt=!0),vt?(Re=-xt,me=He,nt=Math.sqrt(B)):(Re=He,me=xt,nt=Math.sqrt(B/2))}return new ce(Re/nt,me/nt)}let q=[];for(let ne=0,fe=V.length,de=fe-1,Re=ne+1;ne<fe;ne++,de++,Re++)de===fe&&(de=0),Re===fe&&(Re=0),q[ne]=Z(V[ne],V[de],V[Re]);let z=[],te,le=q.concat();for(let ne=0,fe=H;ne<fe;ne++){let de=P[ne];te=[];for(let Re=0,me=de.length,nt=me-1,He=Re+1;Re<me;Re++,nt++,He++)nt===me&&(nt=0),He===me&&(He=0),te[Re]=Z(de[Re],de[nt],de[He]);z.push(te),le=le.concat(te)}let Ue;if(g===0)Ue=Ds.triangulateShape(V,P);else{let ne=[],fe=[];for(let de=0;de<g;de++){let Re=de/g,me=f*Math.cos(Re*Math.PI/2),nt=p*Math.sin(Re*Math.PI/2)+x;for(let He=0,xt=V.length;He<xt;He++){let Mt=K(V[He],q[He],nt);Ce(Mt.x,Mt.y,-me),Re===0&&ne.push(Mt)}for(let He=0,xt=H;He<xt;He++){let Mt=P[He];te=z[He];let Rt=[];for(let B=0,sn=Mt.length;B<sn;B++){let vt=K(Mt[B],te[B],nt);Ce(vt.x,vt.y,-me),Re===0&&Rt.push(vt)}Re===0&&fe.push(Rt)}}Ue=Ds.triangulateShape(ne,fe)}let G=Ue.length,he=p+x;for(let ne=0;ne<F;ne++){let fe=d?K(T[ne],le[ne],he):T[ne];y?(v.copy(M.normals[0]).multiplyScalar(fe.x),b.copy(M.binormals[0]).multiplyScalar(fe.y),w.copy(S[0]).add(v).add(b),Ce(w.x,w.y,w.z)):Ce(fe.x,fe.y,0)}for(let ne=1;ne<=h;ne++)for(let fe=0;fe<F;fe++){let de=d?K(T[fe],le[fe],he):T[fe];y?(v.copy(M.normals[ne]).multiplyScalar(de.x),b.copy(M.binormals[ne]).multiplyScalar(de.y),w.copy(S[ne]).add(v).add(b),Ce(w.x,w.y,w.z)):Ce(de.x,de.y,u/h*ne)}for(let ne=g-1;ne>=0;ne--){let fe=ne/g,de=f*Math.cos(fe*Math.PI/2),Re=p*Math.sin(fe*Math.PI/2)+x;for(let me=0,nt=V.length;me<nt;me++){let He=K(V[me],q[me],Re);Ce(He.x,He.y,u+de)}for(let me=0,nt=P.length;me<nt;me++){let He=P[me];te=z[me];for(let xt=0,Mt=He.length;xt<Mt;xt++){let Rt=K(He[xt],te[xt],Re);y?Ce(Rt.x,Rt.y+S[h-1].y,S[h-1].x+de):Ce(Rt.x,Rt.y,u+de)}}}be(),Le();function be(){let ne=i.length/3;if(d){let fe=0,de=F*fe;for(let Re=0;Re<G;Re++){let me=Ue[Re];Ze(me[2]+de,me[1]+de,me[0]+de)}fe=h+g*2,de=F*fe;for(let Re=0;Re<G;Re++){let me=Ue[Re];Ze(me[0]+de,me[1]+de,me[2]+de)}}else{for(let fe=0;fe<G;fe++){let de=Ue[fe];Ze(de[2],de[1],de[0])}for(let fe=0;fe<G;fe++){let de=Ue[fe];Ze(de[0]+F*h,de[1]+F*h,de[2]+F*h)}}n.addGroup(ne,i.length/3-ne,0)}function Le(){let ne=i.length/3,fe=0;oe(V,fe),fe+=V.length;for(let de=0,Re=P.length;de<Re;de++){let me=P[de];oe(me,fe),fe+=me.length}n.addGroup(ne,i.length/3-ne,1)}function oe(ne,fe){let de=ne.length;for(;--de>=0;){let Re=de,me=de-1;me<0&&(me=ne.length-1);for(let nt=0,He=h+g*2;nt<He;nt++){let xt=F*nt,Mt=F*(nt+1),Rt=fe+Re+xt,B=fe+me+xt,sn=fe+me+Mt,vt=fe+Re+Mt;De(Rt,B,sn,vt)}}}function Ce(ne,fe,de){o.push(ne),o.push(fe),o.push(de)}function Ze(ne,fe,de){Je(ne),Je(fe),Je(de);let Re=i.length/3,me=_.generateTopUV(n,i,Re-3,Re-2,Re-1);tt(me[0]),tt(me[1]),tt(me[2])}function De(ne,fe,de,Re){Je(ne),Je(fe),Je(Re),Je(fe),Je(de),Je(Re);let me=i.length/3,nt=_.generateSideWallUV(n,i,me-6,me-3,me-2,me-1);tt(nt[0]),tt(nt[1]),tt(nt[3]),tt(nt[1]),tt(nt[2]),tt(nt[3])}function Je(ne){i.push(o[ne*3+0]),i.push(o[ne*3+1]),i.push(o[ne*3+2])}function tt(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return k0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let l=t[e.shapes[s]];n.push(l)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new cu[i.type]().fromJSON(i)),new r(n,e.options)}},B0={generateTopUV:function(r,e,t,n,i){let s=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ce(s,a),new ce(l,o),new ce(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new ce(a,1-o),new ce(c,1-u),new ce(d,1-p),new ce(x,1-m)]:[new ce(l,1-o),new ce(h,1-u),new ce(f,1-p),new ce(g,1-m)]}};function k0(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Za=class r extends Ul{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ja=class r extends Ct{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ht(i,0,Math.PI*2);let s=[],a=[],l=[],o=[],c=[],h=1/t,u=new U,d=new ce,f=new U,p=new U,x=new U,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),o.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),o.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),o.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=t;_++){let S=n+_*h*i,y=Math.sin(S),M=Math.cos(S);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*M,a.push(u.x,u.y,u.z),d.x=_/t,d.y=b/(e.length-1),l.push(d.x,d.y);let v=o[3*b+0]*y,w=o[3*b+1],R=o[3*b+0]*M;c.push(v,w,R)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let y=S+_*e.length,M=y,b=y+e.length,v=y+e.length+1,w=y+1;s.push(M,b,w),s.push(v,w,b)}this.setIndex(s),this.setAttribute("position",new et(a,3)),this.setAttribute("uv",new et(l,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var Sn=class r extends Ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,l=Math.floor(n),o=Math.floor(i),c=l+1,h=o+1,u=e/l,d=t/o,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*d-a;for(let S=0;S<c;S++){let y=S*u-s;p.push(y,-_,0),x.push(0,0,1),g.push(S/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let _=0;_<l;_++){let S=_+c*m,y=_+c*(m+1),M=_+1+c*(m+1),b=_+1+c*m;f.push(S,y,b),f.push(y,M,b)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Qa=class r extends Ct{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let l=[],o=[],c=[],h=[],u=e,d=(t-e)/i,f=new U,p=new ce;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=s+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),o.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,S=_,y=_+n+1,M=_+n+2,b=_+1;l.push(S,y,b),l.push(y,M,b)}}this.setIndex(l),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var si=class r extends Ct{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],S=m/n,y=a+S*l,M=e*Math.cos(y),b=Math.sqrt(e*e-M*M),v=0;m===0&&a===0?v=.5/t:m===n&&o===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let R=w/t,T=i+R*s;u.x=-b*Math.cos(T),u.y=M,u.z=b*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(R+v,1-S),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let S=h[m][_+1],y=h[m][_],M=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&f.push(S,y,b),(m!==n-1||o<Math.PI)&&f.push(y,M,b)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gs=class r extends Ct{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let x=0;x<=n;x++){let g=a+x/n*l;for(let m=0;m<=i;m++){let _=m/i*s;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,_=(i+1)*(x-1)+g-1,S=(i+1)*(x-1)+g,y=(i+1)*x+g;o.push(m,_,y),o.push(_,S,y)}this.setIndex(o),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function js(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(rp(i))i.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(rp(i[0])){let s=[];for(let a=0,l=i.length;a<l;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Pn(r){let e={};for(let t=0;t<r.length;t++){let n=js(r[t]);for(let i in n)e[i]=n[i]}return e}function rp(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function z0(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ku(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var em={clone:js,merge:Pn},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=V0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(i.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m3":this.uniforms[n].value=new at().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hl=class extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ws=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends Ws{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xs=class extends Fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ql,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vl=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gl=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ba(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function G0(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ap(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let l=t[s]*e;for(let o=0;o!==e;++o)i[a++]=r[l+o]}return i}function W0(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var Ri=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let l=t[1];e<l&&(n=2,s=l);for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends Ri{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ru,endingEnd:ru}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,l=i[s],o=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case au:s=e,l=2*t-n;break;case ou:s=i.length-2,l=t+i[s]-i[s+1];break;default:s=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case au:a=e,o=2*n-t;break;case ou:a=1,o=n+i[1]-i[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let M=0;M!==l;++M)s[M]=m*a[h+M]+_*a[c+M]+S*a[o+M]+y*a[u+M];return s}},Xl=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==l;++d)s[d]=a[c+d]*u+a[o+d]*h;return s}},ql=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Yl=class extends Ri{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),x=1-p;for(let g=0;g!==l;++g)s[g]=a[c+g]*x+a[o+g]*p;return s}let d=l*2,f=e-1;for(let p=0;p!==l;++p){let x=a[c+p],g=a[o+p],m=f*d+p*2,_=u[m],S=u[m+1],y=e*d+p*2,M=h[y],b=h[y+1],v=q0(n,t,_,M,i);s[p]=tm(v,x,S,b,g)}return s}};function tm(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function X0(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function q0(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let l=tm(s,e,t,n,i)-r;if(Math.abs(l)<1e-10)break;let o=X0(s,e,t,n,i);if(Math.abs(o)<1e-10)break;s=Math.max(0,Math.min(1,s-l/o))}return s}var Hn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ba(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case yl:t=this.InterpolantFactoryMethodSmooth;break;case su:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ba(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ba(this.settings)&&(lp(this.settings.inTangents,e),lp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Qe("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Qe("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(i!==void 0&&Ig(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yl,s=e.length-1,a=1;for(let l=1;l<s;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(i)o=!0;else{let u=l*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let u=l*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let l=s*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ba(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function op(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function lp(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Fs;var Ki=class extends Hn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Us;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}};ja.prototype.ValueTypeName="color";var $i=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}};$i.prototype.ValueTypeName="number";var Kl=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(i-t),c=e*l;for(let h=c+l;c!==h;c+=4)Un.slerpFlat(s,0,a,c-l,a,c,o);return s}},Zi=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};Zi.prototype.ValueTypeName="quaternion";Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Hn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Us;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}};gs.prototype.ValueTypeName="vector";var eo=class{constructor(e="",t=-1,n=[],i=Fp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=_i(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(K0(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Hn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let l=0;l<s;l++){let o=[],c=[];o.push((l+s-1)%s,l,(l+1)%s),c.push(0,1,0);let h=G0(o);o=ap(o,1,h),c=ap(c,1,h),!i&&o[0]===0&&(o.push(s),c.push(c[0])),a.push(new $i(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let l in i)a.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Y0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $i;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return ja;case"quaternion":return Zi;case"bool":case"boolean":return Ki;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function K0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Y0(r.type);if(r.times===void 0){let n=[],i=[];W0(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),ba(r.settings)&&(t.settings={inTangents:fs(r.settings.inTangents,Float32Array),outTangents:fs(r.settings.outTangents,Float32Array)}),t}var wi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(cp(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!cp(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function cp(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $l=class{constructor(e,t,n){let i=this,s=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,l),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nm=new $l,Ci=class{constructor(e){this.manager=e!==void 0?e:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},fu=class extends Error{constructor(e,t){super(e),this.response=t}},kr=class extends Ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=wi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:n,onError:i});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Wi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:S,value:y})=>{if(S)m.close();else{x+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,v=h.length;b<v;b++){let w=h[b];w.onProgress&&w.onProgress(M)}m.enqueue(y),_()}},S=>{m.error(S)})}}});return new Response(g)}else throw new fu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{wi.add(`file:${e}`,c);let h=Wi[e];delete Wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Wi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=new WeakMap,Zl=class extends Ci{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=wi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=xr.get(a);u===void 0&&(u=[],xr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let l=wr("img");function o(){h(),t&&t(this);let u=xr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}xr.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),wi.remove(`image:${e}`);let d=xr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}xr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),wi.add(`image:${e}`,l),s.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var qs=class extends Ci{constructor(e){super(e)}load(e,t,n,i){let s=new dn,a=new Zl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Ys=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},to=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tu=new Xe,hp=new U,up=new U,zr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(hp),up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(up),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,l=i?i.w/s.y:1,o=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===br||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xl=new U,vl=new Un,bi=new U,no=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xl,vl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,vl,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xl,vl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,vl,bi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ds=new U,dp=new ce,fp=new ce,hn=class extends no{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,dp,fp),t.subVectors(fp,dp)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/o,t-=a.offsetY*n/c,i*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pu=class extends zr{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Os*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},io=class extends Ys{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new pu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},mu=class extends zr{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},so=class extends Ys{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ks=class extends no{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,l=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gu=class extends zr{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new gu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ji=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var nu=new WeakMap,ro=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=wi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{nu.has(a)===!0?(i&&i(nu.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),nu.set(o,c),wi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});wi.add(`image-bitmap:${e}`,o),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=-90,_r=1,Hr=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hn(vr,_r,e,t);i.layers=this.layers,this.add(i);let s=new hn(vr,_r,e,t);s.layers=this.layers,this.add(s);let a=new hn(vr,_r,e,t);a.layers=this.layers,this.add(a);let l=new hn(vr,_r,e,t);l.layers=this.layers,this.add(l);let o=new hn(vr,_r,e,t);o.layers=this.layers,this.add(o);let c=new hn(vr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,l,o]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,o,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Jl=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $u="\\[\\]\\.:\\/",$0=new RegExp("["+$u+"]","g"),Zu="[^"+$u+"]",Z0="[^"+$u.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",Zu),Q0=/(WCOD+)?/.source.replace("WCOD",Z0),j0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),tx=new RegExp("^"+J0+Q0+j0+ex+"$"),nx=["material","materials","bones","map"],_l=["__proto__","constructor","prototype"],xu=class{constructor(e,t,n){let i=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($0,"")}static parseTrackName(e){let t=tx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);nx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(_l.includes(n)||_l.includes(t.objectIndex)||_l.includes(i)||_l.includes(s)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=xu;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KM=new Float32Array(1);var vu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};function Ju(r,e,t,n){let i=ix(n);switch(t){case Uu:return r*e;case ic:return r*e/i.components*i.byteLength;case sc:return r*e/i.components*i.byteLength;case ys:return r*e*2/i.components*i.byteLength;case rc:return r*e*2/i.components*i.byteLength;case Fu:return r*e*3/i.components*i.byteLength;case ri:return r*e*4/i.components*i.byteLength;case ac:return r*e*4/i.components*i.byteLength;case uo:case fo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case lc:case hc:return Math.max(r,16)*Math.max(e,8)/4;case oc:case cc:return Math.max(r,8)*Math.max(e,8)/2;case uc:case dc:case pc:case mc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case fc:case go:case gc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case wc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ic:case Lc:case Nc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Dc:case Uc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case xo:case Fc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ix(r){switch(r){case Vn:case Iu:return{byteLength:1,components:1};case Xr:case Lu:case vi:return{byteLength:2,components:1};case tc:case nc:return{byteLength:2,components:4};case xi:case ec:case kn:return{byteLength:4,components:1};case Nu:case Du:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wm(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function rx(r){let e=new WeakMap;function t(o,c){let h=o.array,u=o.usage,d=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,u),o.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,h){let u=c.array,d=c.updateRanges;if(r.bindBuffer(h,o),d.length===0)r.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];r.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o,c){return o.start-c.start}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:a,update:l}}var ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,yx=`#ifdef USE_BUMPMAP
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Px=`vec3 transformedNormal = objectNormal;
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
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jx=`#ifdef USE_ANISOTROPY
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nv=`PhysicalMaterial material;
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
#endif`,iv=`uniform sampler2D dfgLUT;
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
}`,sv=`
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
#endif`,rv=`#if defined( RE_IndirectDiffuse )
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ov=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mv=`#if defined( USE_POINTS_UV )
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
#endif`,gv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_v=`#if defined( USE_MORPHCOLORS )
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
#endif`,yv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rv=`#ifdef USE_NORMALMAP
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
#endif`,Cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wv=`float getShadowMask() {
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
}`,Xv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,$v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jv=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform float backgroundBlurriness;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,d_=`#if DEPTH_PACKING == 3200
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
}`,f_=`#define DISTANCE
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
}`,p_=`#define DISTANCE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`uniform float scale;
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
}`,v_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,S_=`#define LAMBERT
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
}`,b_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,T_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,A_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,I_=`#define TOON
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
}`,L_=`#define TOON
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
}`,N_=`uniform float size;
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
}`,D_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,F_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:ax,alphahash_pars_fragment:ox,alphamap_fragment:lx,alphamap_pars_fragment:cx,alphatest_fragment:hx,alphatest_pars_fragment:ux,aomap_fragment:dx,aomap_pars_fragment:fx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:xx,bsdfs:vx,iridescence_fragment:_x,bumpmap_pars_fragment:yx,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:Sx,clipping_planes_pars_vertex:bx,clipping_planes_vertex:wx,color_fragment:Tx,color_pars_fragment:Ex,color_pars_vertex:Ax,color_vertex:Rx,common:Cx,defaultnormal_vertex:Px,displacementmap_pars_vertex:Ix,displacementmap_vertex:Lx,emissivemap_fragment:Nx,emissivemap_pars_fragment:Dx,colorspace_fragment:Ux,colorspace_pars_fragment:Fx,envmap_fragment:Ox,envmap_common_pars_fragment:Bx,envmap_pars_fragment:kx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:Jx,envmap_vertex:Hx,fog_vertex:Vx,fog_pars_vertex:Gx,fog_fragment:Wx,fog_pars_fragment:Xx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Yx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:$x,lights_pars_begin:Zx,lights_toon_fragment:Qx,lights_toon_pars_fragment:jx,lights_phong_fragment:ev,lights_phong_pars_fragment:tv,lights_physical_fragment:nv,lights_physical_pars_fragment:iv,lights_fragment_begin:sv,lights_fragment_maps:rv,lights_fragment_end:av,lightprobes_pars_fragment:ov,logdepthbuf_fragment:lv,logdepthbuf_pars_fragment:cv,logdepthbuf_pars_vertex:hv,logdepthbuf_vertex:uv,map_fragment:dv,map_pars_fragment:fv,map_particle_fragment:pv,map_particle_pars_fragment:mv,metalnessmap_fragment:gv,metalnessmap_pars_fragment:xv,morphinstance_vertex:vv,morphcolor_vertex:_v,morphnormal_vertex:yv,morphtarget_pars_vertex:Mv,morphtarget_vertex:Sv,normal_fragment_begin:bv,normal_fragment_maps:wv,normal_pars_fragment:Tv,normal_pars_vertex:Ev,normal_vertex:Av,normalmap_pars_fragment:Rv,clearcoat_normal_fragment_begin:Cv,clearcoat_normal_fragment_maps:Pv,clearcoat_pars_fragment:Iv,iridescence_pars_fragment:Lv,opaque_fragment:Nv,packing:Dv,premultiplied_alpha_fragment:Uv,project_vertex:Fv,dithering_fragment:Ov,dithering_pars_fragment:Bv,roughnessmap_fragment:kv,roughnessmap_pars_fragment:zv,shadowmap_pars_fragment:Hv,shadowmap_pars_vertex:Vv,shadowmap_vertex:Gv,shadowmask_pars_fragment:Wv,skinbase_vertex:Xv,skinning_pars_vertex:qv,skinning_vertex:Yv,skinnormal_vertex:Kv,specularmap_fragment:$v,specularmap_pars_fragment:Zv,tonemapping_fragment:Jv,tonemapping_pars_fragment:Qv,transmission_fragment:jv,transmission_pars_fragment:e_,uv_pars_fragment:t_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:a_,backgroundCube_vert:o_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:h_,depth_vert:u_,depth_frag:d_,distance_vert:f_,distance_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:x_,linedashed_frag:v_,meshbasic_vert:__,meshbasic_frag:y_,meshlambert_vert:M_,meshlambert_frag:S_,meshmatcap_vert:b_,meshmatcap_frag:w_,meshnormal_vert:T_,meshnormal_frag:E_,meshphong_vert:A_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:I_,meshtoon_frag:L_,points_vert:N_,points_frag:D_,shadow_vert:U_,shadow_frag:F_,sprite_vert:O_,sprite_frag:B_},wo=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ba(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mn(5,5,5),s=new wt({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Zs});s.uniforms.tEquirect.value=t;let a=new Ge(i,s),l=t.minFilter;return t.minFilter===Li&&(t.minFilter=un),new Hr(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Hc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new Ge(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ts||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=im(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vc(r,e,t){return new wo(r,{minFilter:Li,generateMipmaps:e,type:vi,colorSpace:Dn,depthBuffer:t})}function $r(r,e,t){return new wt({name:r,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:fn,blending:Zs,depthTest:!1,depthWrite:!1})}function im(r){return $r(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sm(r){return $r(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var k_=256,rm=256,z_=512,ed=class{constructor(e){this._cubeMapGenerator=new Hc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Mo(6/s),16),k_),l=Math.min(2*a,rm),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vc(a,!1,!1),n.texture.minFilter=un);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=H_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ts||e.mapping===_s?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Mo(i),rm),z_);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function H_(){return $r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Ui={basic:{uniforms:Pn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Pn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Pn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Pn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Pn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ue(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Pn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Pn([Ae.points,Ae.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Pn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Pn([Ae.common,Ae.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Pn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Pn([Ae.sprite,Ae.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Pn([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Pn([Ae.lights,Ae.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ui.physical={uniforms:Pn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var kc={r:0,b:0,g:0},V_=new Xe,Tm=new at;Tm.set(-1,0,0,0,1,0,0,0,1);function G_(r,e,t,n,i,s){let a=new ue(0),l=i===!0?0:1,o,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let v=b.mapping;(v===ts||v===_s||v===lo||v===co)&&M.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(M):b=e.get(b)}return b}function g(M){let b=M.background,v=f.get(M);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(M,v));let w=M.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==w){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new ed(r)),v.renderTarget=p.fromTexture(b,w,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function m(M){let b=!1,v=x(M);v===null?S(a,l):v&&v.isColor&&(S(v,1),b=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(M,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new Ge(new Mn(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:js(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tm),c.material.toneMapped=pt.getTransfer(v.colorSpace)!==Ut,(h!==v||u!==v.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new Ge(new Sn(2,2),new wt({name:"BackgroundMaterial",uniforms:js(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=pt.getTransfer(v.colorSpace)!==Ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==r.toneMapping)&&(o.material.needsUpdate=!0,h=v,u=v.version,d=r.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null))}function S(M,b){M.getRGB(kc,Ku(r)),t.buffers.color.setClear(kc.r,kc.g,kc.b,b,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,S(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,S(a,l)},render:m,addToRenderList:_,dispose:y}}function W_(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,a=!1;function l(P,D,I,H,V){let K=!1,F=u(P,H,I,D);s!==F&&(s=F,c(s.object)),K=f(P,H,I,V),K&&p(P,H,I,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(P,D,I,H),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function o(){return r.createVertexArray()}function c(P){return r.bindVertexArray(P)}function h(P){return r.deleteVertexArray(P)}function u(P,D,I,H){let V=H.wireframe===!0,K=n[D.id];K===void 0&&(K={},n[D.id]=K);let F=P.isInstancedMesh===!0?P.id:0,Z=K[F];Z===void 0&&(Z={},K[F]=Z);let q=Z[I.id];q===void 0&&(q={},Z[I.id]=q);let z=q[V];return z===void 0&&(z=d(o()),q[V]=z),z}function d(P){let D=[],I=[],H=[];for(let V=0;V<t;V++)D[V]=0,I[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:H,object:P,attributes:{},index:null}}function f(P,D,I,H){let V=s.attributes,K=D.attributes,F=0,Z=I.getAttributes();for(let q in Z)if(Z[q].location>=0){let te=V[q],le=K[q];if(le===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(le=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(le=P.instanceColor)),te===void 0||te.attribute!==le||le&&te.data!==le.data)return!0;F++}return s.attributesNum!==F||s.index!==H}function p(P,D,I,H){let V={},K=D.attributes,F=0,Z=I.getAttributes();for(let q in Z)if(Z[q].location>=0){let te=K[q];te===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(te=P.instanceColor));let le={};le.attribute=te,te&&te.data&&(le.data=te.data),V[q]=le,F++}s.attributes=V,s.attributesNum=F,s.index=H}function x(){let P=s.newAttributes;for(let D=0,I=P.length;D<I;D++)P[D]=0}function g(P){m(P,0)}function m(P,D){let I=s.newAttributes,H=s.enabledAttributes,V=s.attributeDivisors;I[P]=1,H[P]===0&&(r.enableVertexAttribArray(P),H[P]=1),V[P]!==D&&(r.vertexAttribDivisor(P,D),V[P]=D)}function _(){let P=s.newAttributes,D=s.enabledAttributes;for(let I=0,H=D.length;I<H;I++)D[I]!==P[I]&&(r.disableVertexAttribArray(I),D[I]=0)}function S(P,D,I,H,V,K,F){F===!0?r.vertexAttribIPointer(P,D,I,V,K):r.vertexAttribPointer(P,D,I,H,V,K)}function y(P,D,I,H){x();let V=H.attributes,K=I.getAttributes(),F=D.defaultAttributeValues;for(let Z in K){let q=K[Z];if(q.location>=0){let z=V[Z];if(z===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(z=P.instanceColor)),z!==void 0){let te=z.normalized,le=z.itemSize,Ue=e.get(z);if(Ue===void 0)continue;let G=Ue.buffer,he=Ue.type,be=Ue.bytesPerElement,Le=he===r.INT||he===r.UNSIGNED_INT||z.gpuType===ec;if(z.isInterleavedBufferAttribute){let oe=z.data,Ce=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Ze=z.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let De=0;De<q.locationSize;De++)m(q.location+De,oe.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let De=0;De<q.locationSize;De++)g(q.location+De);r.bindBuffer(r.ARRAY_BUFFER,G);for(let De=0;De<q.locationSize;De++)S(q.location+De,le/q.locationSize,he,te,Ce*be,(Ze+le/q.locationSize*De)*be,Le)}else{if(z.isInstancedBufferAttribute){for(let oe=0;oe<q.locationSize;oe++)m(q.location+oe,z.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let oe=0;oe<q.locationSize;oe++)g(q.location+oe);r.bindBuffer(r.ARRAY_BUFFER,G);for(let oe=0;oe<q.locationSize;oe++)S(q.location+oe,le/q.locationSize,he,te,le*be,le/q.locationSize*oe*be,Le)}}else if(F!==void 0){let te=F[Z];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(q.location,te);break;case 3:r.vertexAttrib3fv(q.location,te);break;case 4:r.vertexAttrib4fv(q.location,te);break;default:r.vertexAttrib1fv(q.location,te)}}}}_()}function M(){R();for(let P in n){let D=n[P];for(let I in D){let H=D[I];for(let V in H){let K=H[V];for(let F in K)h(K[F].object),delete K[F];delete H[V]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let D=n[P.id];for(let I in D){let H=D[I];for(let V in H){let K=H[V];for(let F in K)h(K[F].object),delete K[F];delete H[V]}}delete n[P.id]}function v(P){for(let D in n){let I=n[D];for(let H in I){let V=I[H];if(V[P.id]===void 0)continue;let K=V[P.id];for(let F in K)h(K[F].object),delete K[F];delete V[P.id]}}}function w(P){for(let D in n){let I=n[D],H=P.isInstancedMesh===!0?P.id:0,V=I[H];if(V!==void 0){for(let K in V){let F=V[K];for(let Z in F)h(F[Z].object),delete F[Z];delete V[K]}delete I[H],Object.keys(I).length===0&&delete n[D]}}}function R(){T(),a=!0,s!==i&&(s=i,c(s.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:R,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function X_(r,e,t){let n;function i(o){n=o}function s(o,c){r.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,h){h!==0&&(r.drawArraysInstanced(n,o,c,h),t.update(c,n,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function q_(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==ri&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let w=v===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Vn&&v!==kn&&!w&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:M,samples:b}}function Y_(r){let e=this,t=null,n=0,i=!1,s=!1,a=new gi,l=new at,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let _=s?0:n,S=_*4,y=m.clippingState||null;o.value=y,y=h(p,d,S,f);for(let M=0;M!==S;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=o.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;l.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=f;S!==x;++S,y+=4)a.copy(u[S]).applyMatrix4(_,l),a.normal.toArray(g,y),g[y+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var am=256,K_=3,$_=20,Em=256,Am=16,Z_=3,J_=new U,Q_=new ue,Gc=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:l=J_}=s,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,p=o.autoClearStencil,x=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(e.background=o.getClearColor(Q_));let g=new Hr(n,i,h);return g.position.copy(l),g.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(am,Mo(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===_s?this._setSize(e.image.length===0?am:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vc(e,!1,!1),n=Math.log2(e)-K_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=j_(),this._integrationMaterial=ey());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Am);for(let a=0;a<=n;a++){let l=r.lodToRoughness(a,n);if(a>n-Z_)s.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Em*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ty());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function j_(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Em}u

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
	`)}function ey(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Am}},`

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
	`)}function ty(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$_}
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
	`)}function ny(r){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===lo||f===co)if(e.has(d)){let p=e.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new wo(p.height);return x.fromEquirectangularTexture(r,d),e.set(d,x),d.addEventListener("dispose",c),l(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===lo||f===co,x=f===ts||f===_s;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Gc(r)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&o(_)?(n===null&&(n=new Gc(r)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function l(d,f){return f===lo?d.mapping=ts:f===co&&(d.mapping=_s),d}function o(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function iy(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ni("WebGLRenderer: "+n+" extension not supported."),i}}}function sy(r,e,t,n){let i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete i[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",l),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],r.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,S=g.count>=65535?Rr:ps,y=new S(Math.ceil(_/3)*6,1),M=y.array;if(x!==null){let v=x.array;m=x.version;for(let w=0,R=0;w<_;w+=3){let T=v[w+0],P=v[w+1],D=v[w+2];M[R++]=T,M[R++]=P,M[R++]=P,M[R++]=D,M[R++]=D,M[R++]=T}}else{m=g.version;for(let v=0,w=0;v<_;v+=3){let R=v+0,T=v+1,P=v+2;M[w++]=R,M[w++]=T,M[w++]=T,M[w++]=P,M[w++]=P,M[w++]=R}}y.version=m;let b=s.get(p);b&&e.remove(b),s.set(p,y)}function d(p){let x=s.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function ry(r,e,t){let n;function i(u){n=u}let s,a;function l(u){s=u.type,a=u.bytesPerElement}function o(u,d){r.drawElements(n,d,s,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function ay(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=l*(s/3);break;case r.LINES:t.lines+=l*(s/2);break;case r.LINE_STRIP:t.lines+=l*(s-1);break;case r.LINE_LOOP:t.lines+=l*s;break;case r.POINTS:t.points+=l*s;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function oy(r,e,t){let n=new WeakMap,i=new $e;function s(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let R=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let y=l.attributes.position.count*S,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*M*4*u),v=new Pa(b,y,M,u);v.type=kn,v.needsUpdate=!0;let w=S*4;for(let T=0;T<u;T++){let P=g[T],D=m[T],I=_[T],H=y*M*4*T;for(let V=0;V<P.count;V++){let K=V*w;f===!0&&(i.fromBufferAttribute(P,V),b[H+K+0]=i.x,b[H+K+1]=i.y,b[H+K+2]=i.z,b[H+K+3]=0),p===!0&&(i.fromBufferAttribute(D,V),b[H+K+4]=i.x,b[H+K+5]=i.y,b[H+K+6]=i.z,b[H+K+7]=0),x===!0&&(i.fromBufferAttribute(I,V),b[H+K+8]=i.x,b[H+K+9]=i.y,b[H+K+10]=i.z,b[H+K+11]=I.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new ce(y,M)},n.set(l,d),l.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function ly(r,e,t,n,i){let s=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function l(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var cy={[bu]:"LINEAR_TONE_MAPPING",[wu]:"REINHARD_TONE_MAPPING",[Tu]:"CINEON_TONE_MAPPING",[Eu]:"ACES_FILMIC_TONE_MAPPING",[Ru]:"AGX_TONE_MAPPING",[Cu]:"NEUTRAL_TONE_MAPPING",[Au]:"CUSTOM_TONE_MAPPING"};function hy(r,e,t,n,i,s){let a=new Yn(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Ct;h.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new et([0,2,0,0,2,0],2));let u=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(h,u),f=new Ks(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,S=[],y=!1,M=performance.now();this.setSize=function(b,v){a.setSize(b,v),l!==null&&l.setSize(b,v),o!==null&&o.setSize(b,v);for(let w=0;w<S.length;w++){let R=S[w];R.setSize&&R.setSize(b,v)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let v=a.width,w=a.height;S.length>0&&l===null&&(l=new Yn(v,w,{type:vi,depthBuffer:!1,stencilBuffer:!1}),o=new Yn(v,w,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&S.some(T=>T.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Yi(v,w),s===!0&&(c.format=Ni,c.type=Qs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let T=0;T<S.length;T++){let P=S[T];P.setSize&&P.setSize(v,w),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,v){if(g||b.toneMapping===Ii&&S.length===0)return!1;if(_=v,v!==null){let w=v.width,R=v.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return y===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Ii,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;let v=performance.now(),w=(v-M)/1e3;M=v;let R=a,T=l;for(let P=0;P<S.length;P++){let D=S[P];D.enabled!==!1&&(D.render(b,T,R,w),D.needsSwap!==!1&&(R=T,T=T===l?o:l))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},pt.getTransfer(p)===Ut&&(u.defines.SRGB_TRANSFER="");let P=cy[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(_),b.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Rm=new dn,Cm=new Yi(1,1),Pm=new ka(1),Im=new Pa,Lm=new Il,Nm=new Ba,om=[],lm=[],cm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function Zr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=om[i];if(s===void 0&&(s=new Float32Array(i),om[i]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,r[a].toArray(s,l)}return s}function pn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function mn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Xc(r,e){let t=lm[e];t===void 0&&(t=new Int32Array(e),lm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function uy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function dy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2fv(this.addr,e),mn(t,e)}}function fy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;r.uniform3fv(this.addr,e),mn(t,e)}}function py(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4fv(this.addr,e),mn(t,e)}}function my(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;um.set(n),r.uniformMatrix2fv(this.addr,!1,um),mn(t,n)}}function gy(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;hm.set(n),r.uniformMatrix3fv(this.addr,!1,hm),mn(t,n)}}function xy(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;cm.set(n),r.uniformMatrix4fv(this.addr,!1,cm),mn(t,n)}}function vy(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function _y(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2iv(this.addr,e),mn(t,e)}}function yy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;r.uniform3iv(this.addr,e),mn(t,e)}}function My(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4iv(this.addr,e),mn(t,e)}}function Sy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function by(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2uiv(this.addr,e),mn(t,e)}}function wy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;r.uniform3uiv(this.addr,e),mn(t,e)}}function Ty(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4uiv(this.addr,e),mn(t,e)}}function qc(r){return r.version===0&&(r.compareFunction=Hu,r.needsUpdate=!0),r}function Ey(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=qc(Cm):s=Rm,t.setTexture2D(e||s,i)}function Ay(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Lm,i)}function Ry(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=qc(Pm):s=Nm,t.setTextureCube(e||s,i)}function Cy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Im,i)}function Py(r){switch(r){case 5126:return uy;case 35664:return dy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return xy;case 5124:case 35670:return vy;case 35667:case 35671:return _y;case 35668:case 35672:return yy;case 35669:case 35673:return My;case 5125:return Sy;case 36294:return by;case 36295:return wy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}function Iy(r,e){r.uniform1fv(this.addr,e)}function Ly(r,e){let t=Zr(e,this.size,2);r.uniform2fv(this.addr,t)}function Ny(r,e){let t=Zr(e,this.size,3);r.uniform3fv(this.addr,t)}function Dy(r,e){let t=Zr(e,this.size,4);r.uniform4fv(this.addr,t)}function Uy(r,e){let t=Zr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Fy(r,e){let t=Zr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Oy(r,e){let t=Zr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function By(r,e){r.uniform1iv(this.addr,e)}function ky(r,e){r.uniform2iv(this.addr,e)}function zy(r,e){r.uniform3iv(this.addr,e)}function Hy(r,e){r.uniform4iv(this.addr,e)}function Vy(r,e){r.uniform1uiv(this.addr,e)}function Gy(r,e){r.uniform2uiv(this.addr,e)}function Wy(r,e){r.uniform3uiv(this.addr,e)}function Xy(r,e){r.uniform4uiv(this.addr,e)}function qy(r,e,t){let n=this.cache,i=e.length,s=Xc(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=qc(Cm):a=Rm;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||a,s[l])}function Yy(r,e,t){let n=this.cache,i=e.length,s=Xc(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Lm,s[a])}function Ky(r,e,t){let n=this.cache,i=e.length,s=Xc(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=qc(Pm):a=Nm;for(let l=0;l!==i;++l)t.setTextureCube(e[l]||a,s[l])}function $y(r,e,t){let n=this.cache,i=e.length,s=Xc(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Im,s[a])}function Zy(r){switch(r){case 5126:return Iy;case 35664:return Ly;case 35665:return Ny;case 35666:return Dy;case 35674:return Uy;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return ky;case 35668:case 35672:return zy;case 35669:case 35673:return Hy;case 5125:return Vy;case 36294:return Gy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return $y}}var td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Py(t.type)}},nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zy(t.type)}},id=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let l=i[s];l.setValue(e,t[l.id],n)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function dm(r,e){r.seq.push(e),r.map[e.id]=e}function Jy(r,e,t){let n=r.name,i=n.length;for(Qu.lastIndex=0;;){let s=Qu.exec(n),a=Qu.lastIndex,l=s[1],o=s[2]==="]",c=s[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===i){dm(t,c===void 0?new td(l,r,e):new nd(l,r,e));break}else{let u=t.map[l];u===void 0&&(u=new id(l),dm(t,u)),t=u}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Jy(l,o,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let l=t[s],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function fm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Qy=37297,jy=0;function e1(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var pm=new at;function t1(r){pt._getMatrix(pm,pt.workingColorSpace,r);let e=`mat3( ${pm.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(r)){case Ra:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function mm(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+e1(r.getShaderSource(e),l)}else return s}function n1(r,e){let t=t1(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i1={[bu]:"Linear",[wu]:"Reinhard",[Tu]:"Cineon",[Eu]:"ACESFilmic",[Ru]:"AgX",[Cu]:"Neutral",[Au]:"Custom"};function s1(r,e){let t=i1[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zc=new U;function r1(){pt.getLuminanceCoefficients(zc);let r=zc.x.toFixed(4),e=zc.y.toFixed(4),t=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function o1(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l1(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,l=1;s.type===r.FLOAT_MAT2&&(l=2),s.type===r.FLOAT_MAT3&&(l=3),s.type===r.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:l}}return t}function bo(r){return r!==""}function gm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(r){return r.replace(c1,h1)}function h1(r,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sd(t)}var u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vm(r){return r.replace(u1,d1)}function d1(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function _m(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var f1={[ao]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function p1(r){return f1[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m1={[_s]:"ENVMAP_MODE_REFRACTION"};function g1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":m1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x1={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[Np]:"ENVMAP_BLENDING_MIX",[Dp]:"ENVMAP_BLENDING_ADD"};function v1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":x1[r.combine]||"ENVMAP_BLENDING_NONE"}function _1(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,l=t.fragmentShader,o=p1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g1(t),u=v1(t),d=a1(t),f=o1(s),p=i.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(bo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(bo).join(`
`),g.length>0&&(g+=`
`)):(x=[_m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),g=[_m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ii?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,n1("linearToOutputTexel",t.outputColorSpace),r1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bo).join(`
`)),a=sd(a),a=gm(a,t),a=xm(a,t),l=sd(l),l=gm(l,t),l=xm(l,t),a=vm(a),l=vm(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,S=m+g+l,y=fm(i,i.VERTEX_SHADER,_),M=fm(i,i.FRAGMENT_SHADER,S);i.attachShader(p,y),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(T){if(r.debug.checkShaderErrors){let P=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(y)||"",I=i.getShaderInfoLog(M)||"",H=P.trim(),V=D.trim(),K=I.trim(),F=!0,Z=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,M);else{let q=mm(i,y,"vertex"),z=mm(i,M,"fragment");Qe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+q+`
`+z)}else H!==""?qe("WebGLProgram: Program Info Log:",H):(V===""||K==="")&&(Z=!1);Z&&(T.diagnostics={runnable:F,programLog:H,vertexShader:{log:V,prefix:x},fragmentShader:{log:K,prefix:g}})}i.deleteShader(y),i.deleteShader(M),v=new Kr(i,p),w=l1(i,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,Qy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var y1=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ad(e),t.set(e,n)),n}},ad=class{constructor(e){this.id=y1++,this.code=e,this.usedTimes=0}};function M1(r){return r===ys||r===go||r===xo}function S1(r,e,t,n,i,s){let a=new Ia,l=new rd,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return o.add(v),v===0?"uv":`uv${v}`}function p(v,w,R,T,P,D){let I=T.fog,H=P.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=e.get(v.envMap||V,K),Z=d[v.type],q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&qe("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,te=z!==void 0?z.length:0,le=0;H.morphAttributes.position!==void 0&&(le=1),H.morphAttributes.normal!==void 0&&(le=2),H.morphAttributes.color!==void 0&&(le=3);let Ue,G,he,be;if(Z){let Ee=Ui[Z];Ue=Ee.vertexShader,G=Ee.fragmentShader}else{Ue=v.vertexShader,G=v.fragmentShader;let Ee=l.getVertexShaderStage(v),ut=l.getFragmentShaderStage(v);l.update(v,Ee,ut),he=Ee.id,be=ut.id}let Le=r.getRenderTarget(),oe=r.state.buffers.depth.getReversed(),Ce=P.isInstancedMesh===!0,Ze=P.isBatchedMesh===!0,De=!!v.map,Je=!!v.matcap,tt=!!F,ne=tt&&F.isPMREMTexture===!0,fe=!!v.aoMap,de=!!v.lightMap,Re=!!v.bumpMap&&v.wireframe===!1,me=!!v.normalMap,nt=!!v.displacementMap,He=!!v.emissiveMap,xt=!!v.metalnessMap,Mt=!!v.roughnessMap,Rt=v.anisotropy>0,B=v.clearcoat>0,sn=v.diffuseRoughness>0,vt=v.dispersion>0,zt=v.retroreflectivity>0,xe=v.iridescence>0,Qt=v.sheen>0,Ke=v.transmission>0,rt=Rt&&!!v.anisotropyMap,C=B&&!!v.clearcoatMap,E=B&&!!v.clearcoatNormalMap,W=B&&!!v.clearcoatRoughnessMap,se=sn&&!!v.diffuseRoughnessMap,ie=xe&&!!v.iridescenceMap,ve=xe&&!!v.iridescenceThicknessMap,ye=Qt&&!!v.sheenColorMap,j=Qt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,_e=!!v.specularColorMap,Fe=!!v.specularIntensityMap,N=Ke&&!!v.transmissionMap,Q=Ke&&!!v.thicknessMap,re=!!v.gradientMap,pe=!!v.alphaMap,we=v.alphaTest>0,Te=!!v.alphaHash,je=!!v.extensions,ae=Ii;v.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ae=r.toneMapping);let ct=ne?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,We={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Ue,fragmentShader:G,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Ze,batchingColor:Ze&&P._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&P.instanceColor!==null,instancingMorph:Ce&&P.morphTexture!==null,outputColorSpace:Le===null?r.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:De,matcap:Je,envMap:tt,envMapMode:tt&&F.mapping,envMapPMREM:ne,envMapMaxLod:ne?ct.length-1:null,envMapSize:ne?ct[0].width:null,aoMap:fe,lightMap:de,bumpMap:Re,normalMap:me,displacementMap:nt,emissiveMap:He,normalMapObjectSpace:me&&v.normalMapType===Bp,normalMapTangentSpace:me&&v.normalMapType===_o,packedNormalMap:me&&v.normalMapType===_o&&M1(v.normalMap.format),metalnessMap:xt,roughnessMap:Mt,anisotropy:Rt,anisotropyMap:rt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:sn,diffuseRoughnessMap:se,dispersion:vt,retroreflection:zt,iridescence:xe,iridescenceMap:ie,iridescenceThicknessMap:ve,sheen:Qt,sheenColorMap:ye,sheenRoughnessMap:j,specularMap:ee,specularColorMap:_e,specularIntensityMap:Fe,transmission:Ke,transmissionMap:N,thicknessMap:Q,gradientMap:re,opaque:v.transparent===!1&&v.blending===Gr&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:we,alphaHash:Te,combine:v.combine,mapUv:De&&f(v.map.channel),aoMapUv:fe&&f(v.aoMap.channel),lightMapUv:de&&f(v.lightMap.channel),bumpMapUv:Re&&f(v.bumpMap.channel),normalMapUv:me&&f(v.normalMap.channel),displacementMapUv:nt&&f(v.displacementMap.channel),emissiveMapUv:He&&f(v.emissiveMap.channel),metalnessMapUv:xt&&f(v.metalnessMap.channel),roughnessMapUv:Mt&&f(v.roughnessMap.channel),anisotropyMapUv:rt&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(v.sheenRoughnessMap.channel),specularMapUv:ee&&f(v.specularMap.channel),specularColorMapUv:_e&&f(v.specularColorMap.channel),specularIntensityMapUv:Fe&&f(v.specularIntensityMap.channel),transmissionMapUv:N&&f(v.transmissionMap.channel),thicknessMapUv:Q&&f(v.thicknessMap.channel),alphaMapUv:pe&&f(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(me||Rt),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(De||pe),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:ae,decodeVideoTexture:De&&v.map.isVideoTexture===!0&&pt.getTransfer(v.map.colorSpace)===Ut,decodeVideoTextureEmissive:He&&v.emissiveMap.isVideoTexture===!0&&pt.getTransfer(v.emissiveMap.colorSpace)===Ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Tt,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||Ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return We.vertexUv1s=o.has(1),We.vertexUv2s=o.has(2),We.vertexUv3s=o.has(3),o.clear(),We}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(w,v),m(w,v)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function m(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let w=d[v.type],R;if(w){let T=Ui[w];R=em.clone(T.uniforms)}else R=v.uniforms;return R}function S(v,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new _1(r,w,v,i),c.push(R),h.set(w,R)),R}function y(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){l.remove(v)}function b(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:b}}function b1(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let l=r.get(a);return l===void 0&&(l={},r.set(a,l)),l}function n(a){r.delete(a)}function i(a,l,o){r.get(a)[l]=o}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function w1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function ym(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Mm(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,p,x,g,m){let _=r[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},r[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function o(d,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let S=l(d,f,p,x,g,m);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):t.push(S)}function c(d,f,p,x,g,m){let _=l(d,f,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||w1),n.length>1&&n.sort(f||ym),i.length>1&&i.sort(f||ym)}function u(){for(let d=e,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:u,sort:h}}function T1(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new Mm,r.set(n,[a])):i>=s.length?(a=new Mm,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function E1(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ue};break;case"SpotLight":t={position:new U,direction:new U,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new U,halfWidth:new U,halfHeight:new U};break}return r[e.id]=t,t}}}function A1(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var R1=0;function C1(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function P1(r){let e=new E1,t=A1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,s=new Xe,a=new Xe;function l(c){let h=0,u=0,d=0,f=0,p=0,x=0,g=0,m=0,_=0,S=0,y=0,M=0,b=0,v=0,w=0,R=0;c.sort(C1);for(let P=0,D=c.length;P<D;P++){let I=c[P],H=I.color,V=I.intensity,K=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ys?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=H.r*V,u+=H.g*V,d+=H.b*V;else if(I.isSunLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,z=t.get(I);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=z,n.sunShadowMap[p]=F;let te=q.getViewportCount();for(let le=0;le<te;le++)n.sunShadowMatrix[x+le]=q.getMatrix(le),n.sunShadowCascade[x+le]=q._cascadeData[le];x+=te,p++}n.sun[f]=Z,f++}else if(I.isDirectionalLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,z=t.get(I);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.directionalShadow[g]=z,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=I.shadow.matrix,M++}n.directional[g]=Z,g++}else if(I.isSpotLight){let Z=e.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(H).multiplyScalar(V),Z.distance=K,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[_]=Z;let q=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,q.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[_]=q.matrix,I.castShadow){let z=t.get(I);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=F,v++}_++}else if(I.isRectAreaLight){let Z=e.get(I);Z.color.copy(H).multiplyScalar(V),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=Z,S++}else if(I.isPointLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let q=I.shadow,z=t.get(I);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=Z,m++}else if(I.isHemisphereLight){let Z=e.get(I);Z.skyColor.copy(I.color).multiplyScalar(V),Z.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[y]=Z,y++}}S>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==_||T.rectAreaLength!==S||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==M||T.numPointShadows!==b||T.numSpotShadows!==v||T.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,T.sunLength=f,T.directionalLength=g,T.pointLength=m,T.spotLength=_,T.rectAreaLength=S,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=M,T.numPointShadows=b,T.numSpotShadows=v,T.numSpotMaps=w,n.version=R1++)}function o(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let y=c[_];if(y.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:l,setupView:o,state:n}}function Sm(r){let e=new P1(r),t=[],n=[],i=[];function s(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function l(u){n.push(u)}function o(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function I1(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),l;return a===void 0?(l=new Sm(r),e.set(i,[l])):s>=a.length?(l=new Sm(r),a.push(l)):l=a[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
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
}`,D1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],U1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],bm=new Xe,So=new U,ju=new U;function F1(r,e,t){let n=new ms,i=new ce,s=new ce,a=new $e,l=new Vl,o=new Gl,c={},h=t.maxTextureSize,u={[Pi]:fn,[fn]:Pi,[Tt]:Tt},d=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:L1,fragmentShader:N1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ct;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ge(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let m=this.type;this.render=function(b,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===gp&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let R=r.getRenderTarget(),T=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Zs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=m!==this.type;I&&v.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=b.length;H<V;H++){let K=b[H],F=K.shadow;if(F===void 0){qe("WebGLShadowMap:",K,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let Z=F.getFrameExtents();i.multiply(Z),s.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,F.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,F.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(F.camera._reversedDepth=q,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Vr){if(K.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Yn(i.x,i.y,{format:ys,type:vi,minFilter:un,magFilter:un,generateMipmaps:!1}),F.map.texture.name=K.name+".shadowMap",F.map.depthTexture=new Yi(i.x,i.y,kn),F.map.depthTexture.name=K.name+".shadowMapDepth",F.map.depthTexture.format=Ei,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Wt,F.map.depthTexture.magFilter=Wt}else K.isPointLight?(F.map=new wo(i.x),F.map.depthTexture=new ka(i.x,xi)):(F.map=new Yn(i.x,i.y),F.map.depthTexture=new Yi(i.x,i.y,xi)),F.map.depthTexture.name=K.name+".shadowMap",F.map.depthTexture.format=Ei,this.type===ao?(F.map.depthTexture.compareFunction=q?zu:ku,F.map.depthTexture.minFilter=un,F.map.depthTexture.magFilter=un):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Wt,F.map.depthTexture.magFilter=Wt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let z=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();K.isPointLight!==!0&&F.updateMatrices(K,w);let te=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let le=0;le<z;le++){let Ue=F.getCamera(le);if(K.isPointLight){let G=F.camera,he=F.matrix,be=K.distance||G.far;be!==G.far&&(G.far=be,G.updateProjectionMatrix()),So.setFromMatrixPosition(K.matrixWorld),G.position.copy(So),ju.copy(G.position),ju.add(D1[le]),G.up.copy(U1[le]),G.lookAt(ju),G.updateMatrixWorld(),he.makeTranslation(-So.x,-So.y,-So.z),bm.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),F._frustum.setFromProjectionMatrix(bm,G.coordinateSystem,G.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)r.setRenderTarget(F.map,le),r.clear();else{le===0&&(r.setRenderTarget(F.map),r.clear());let G=F.getViewport(le);a.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),D.viewport(a)}n=F.getFrustum(le),y(v,w,Ue,K,te,this.type)}F.isPointLightShadow!==!0&&this.type===Vr&&_(F,w),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(R,T,P)};function _(b,v){let w=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Yn(i.x,i.y,{format:ys,type:vi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(v,null,w,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(v,null,w,f,x,null)}function S(b,v,w,R){let T=null,P=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)T=P;else if(T=w.isPointLight===!0?o:l,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=T.uuid,I=v.uuid,H=c[D];H===void 0&&(H={},c[D]=H);let V=H[I];V===void 0&&(V=T.clone(),H[I]=V,v.addEventListener("dispose",M)),T=V}if(T.visible=v.visible,T.wireframe=v.wireframe,R===Vr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:u[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=r.properties.get(T);D.light=w}return T}function y(b,v,w,R,T,P){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Vr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let H=e.update(b),V=b.material;if(Array.isArray(V)){let K=H.groups;for(let F=0,Z=K.length;F<Z;F++){let q=K[F],z=V[q.materialIndex];if(z&&z.visible){let te=S(b,z,R,P);b.onBeforeShadow(r,b,v,w,H,te,q),r.renderBufferDirect(w,null,H,te,b,q),b.onAfterShadow(r,b,v,w,H,te,q)}}}else if(V.visible){let K=S(b,V,R,P);b.onBeforeShadow(r,b,v,w,H,K,null),r.renderBufferDirect(w,null,H,K,b,null),b.onAfterShadow(r,b,v,w,H,K,null)}}let I=b.children;for(let H=0,V=I.length;H<V;H++)y(I[H],v,w,R,T,P)}function M(b){b.target.removeEventListener("dispose",M);for(let w in c){let R=c[w],T=b.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function O1(r,e){function t(){let N=!1,Q=new $e,re=null,pe=new $e(0,0,0,0);return{setMask:function(we){re!==we&&!N&&(r.colorMask(we,we,we,we),re=we)},setLocked:function(we){N=we},setClear:function(we,Te,je,ae,ct){ct===!0&&(we*=ae,Te*=ae,je*=ae),Q.set(we,Te,je,ae),pe.equals(Q)===!1&&(r.clearColor(we,Te,je,ae),pe.copy(Q))},reset:function(){N=!1,re=null,pe.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,re=null,pe=null,we=null;return{setReversed:function(Te){if(Q!==Te){let je=e.get("EXT_clip_control");Te?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Q=Te;let ae=we;we=null,this.setClear(ae)}},getReversed:function(){return Q},setTest:function(Te){Te?oe(r.DEPTH_TEST):Ce(r.DEPTH_TEST)},setMask:function(Te){re!==Te&&!N&&(r.depthMask(Te),re=Te)},setFunc:function(Te){if(Q&&(Te=Kp[Te]),pe!==Te){switch(Te){case Sl:r.depthFunc(r.NEVER);break;case bl:r.depthFunc(r.ALWAYS);break;case wl:r.depthFunc(r.LESS);break;case Mr:r.depthFunc(r.LEQUAL);break;case Tl:r.depthFunc(r.EQUAL);break;case El:r.depthFunc(r.GEQUAL);break;case Al:r.depthFunc(r.GREATER);break;case Rl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pe=Te}},setLocked:function(Te){N=Te},setClear:function(Te){we!==Te&&(we=Te,Q&&(Te=1-Te),r.clearDepth(Te))},reset:function(){N=!1,re=null,pe=null,we=null,Q=!1}}}function i(){let N=!1,Q=null,re=null,pe=null,we=null,Te=null,je=null,ae=null,ct=null;return{setTest:function(We){N||(We?oe(r.STENCIL_TEST):Ce(r.STENCIL_TEST))},setMask:function(We){Q!==We&&!N&&(r.stencilMask(We),Q=We)},setFunc:function(We,Ee,ut){(re!==We||pe!==Ee||we!==ut)&&(r.stencilFunc(We,Ee,ut),re=We,pe=Ee,we=ut)},setOp:function(We,Ee,ut){(Te!==We||je!==Ee||ae!==ut)&&(r.stencilOp(We,Ee,ut),Te=We,je=Ee,ae=ut)},setLocked:function(We){N=We},setClear:function(We){ct!==We&&(r.clearStencil(We),ct=We)},reset:function(){N=!1,Q=null,re=null,pe=null,we=null,Te=null,je=null,ae=null,ct=null}}}let s=new t,a=new n,l=new i,o={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,S=null,y=null,M=null,b=null,v=null,w=new ue(0,0,0),R=0,T=!1,P=null,D=null,I=null,H=null,V=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Z=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=Z>=2);let z=null,te={},le=r.getParameter(r.SCISSOR_BOX),Ue=r.getParameter(r.VIEWPORT),G=new $e().fromArray(le),he=new $e().fromArray(Ue);function be(N,Q,re,pe){let we=new Uint8Array(4),Te=r.createTexture();r.bindTexture(N,Te),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let je=0;je<re;je++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(Q,0,r.RGBA,1,1,pe,0,r.RGBA,r.UNSIGNED_BYTE,we):r.texImage2D(Q+je,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,we);return Te}let Le={};Le[r.TEXTURE_2D]=be(r.TEXTURE_2D,r.TEXTURE_2D,1),Le[r.TEXTURE_CUBE_MAP]=be(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[r.TEXTURE_2D_ARRAY]=be(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Le[r.TEXTURE_3D]=be(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),oe(r.DEPTH_TEST),a.setFunc(Mr),me(!1),nt(_u),oe(r.CULL_FACE),de(Zs);function oe(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function Ce(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Ze(N,Q){return N===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===Q&&d[r.READ_FRAMEBUFFER]===Q?!1:(r.bindFramebuffer(r.FRAMEBUFFER,Q),d[r.DRAW_FRAMEBUFFER]=Q,d[r.READ_FRAMEBUFFER]=Q,!0):d[N]===Q?!1:(r.bindFramebuffer(N,Q),d[N]=Q,!0)}function De(N){return N===r.FRAMEBUFFER&&(N=r.DRAW_FRAMEBUFFER),d[N]||null}function Je(N,Q){let re=p,pe=!1;if(N){re=f.get(Q),re===void 0&&(re=[],f.set(Q,re));let we=N.textures;if(re.length!==we.length||re[0]!==r.COLOR_ATTACHMENT0){for(let Te=0,je=we.length;Te<je;Te++)re[Te]=r.COLOR_ATTACHMENT0+Te;re.length=we.length,pe=!0}}else re[0]!==r.BACK&&(re[0]=r.BACK,pe=!0);pe&&r.drawBuffers(re)}function tt(N){return x!==N?(r.useProgram(N),x=N,!0):!1}let ne={[Js]:r.FUNC_ADD,[xp]:r.FUNC_SUBTRACT,[vp]:r.FUNC_REVERSE_SUBTRACT};ne[_p]=r.MIN,ne[yp]=r.MAX;let fe={[Mp]:r.ZERO,[vs]:r.ONE,[Sp]:r.SRC_COLOR,[Su]:r.SRC_ALPHA,[Rp]:r.SRC_ALPHA_SATURATE,[Ep]:r.DST_COLOR,[wp]:r.DST_ALPHA,[bp]:r.ONE_MINUS_SRC_COLOR,[es]:r.ONE_MINUS_SRC_ALPHA,[Ap]:r.ONE_MINUS_DST_COLOR,[Tp]:r.ONE_MINUS_DST_ALPHA,[Cp]:r.CONSTANT_COLOR,[Pp]:r.ONE_MINUS_CONSTANT_COLOR,[Ip]:r.CONSTANT_ALPHA,[Lp]:r.ONE_MINUS_CONSTANT_ALPHA};function de(N,Q,re,pe,we,Te,je,ae,ct,We){if(N===Zs){g===!0&&(Ce(r.BLEND),g=!1);return}if(g===!1&&(oe(r.BLEND),g=!0),N!==xs){if(N!==m||We!==T){if((_!==Js||M!==Js)&&(r.blendEquation(r.FUNC_ADD),_=Js,M=Js),We)switch(N){case Gr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oo:r.blendFunc(r.ONE,r.ONE);break;case yu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Qe("WebGLState: Invalid blending: ",N);break}else switch(N){case Gr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case yu:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",N);break}S=null,y=null,b=null,v=null,w.set(0,0,0),R=0,m=N,T=We}return}we=we||Q,Te=Te||re,je=je||pe,(Q!==_||we!==M)&&(r.blendEquationSeparate(ne[Q],ne[we]),_=Q,M=we),(re!==S||pe!==y||Te!==b||je!==v)&&(r.blendFuncSeparate(fe[re],fe[pe],fe[Te],fe[je]),S=re,y=pe,b=Te,v=je),(ae.equals(w)===!1||ct!==R)&&(r.blendColor(ae.r,ae.g,ae.b,ct),w.copy(ae),R=ct),m=N,T=!1}function Re(N,Q){N.side===Tt?Ce(r.CULL_FACE):oe(r.CULL_FACE);let re=N.side===fn;Q&&(re=!re),me(re),N.blending===Gr&&N.transparent===!1?de(Zs):de(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let pe=N.stencilWrite;l.setTest(pe),pe&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),xt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):Ce(r.SAMPLE_ALPHA_TO_COVERAGE)}function me(N){P!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),P=N)}function nt(N){N!==pp?(oe(r.CULL_FACE),N!==D&&(N===_u?r.cullFace(r.BACK):N===mp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ce(r.CULL_FACE),D=N}function He(N){N!==I&&(F&&r.lineWidth(N),I=N)}function xt(N,Q,re){N?(oe(r.POLYGON_OFFSET_FILL),(H!==Q||V!==re)&&(H=Q,V=re,a.getReversed()&&(Q=-Q,re=-re),r.polygonOffset(Q,re))):Ce(r.POLYGON_OFFSET_FILL)}function Mt(N){N?oe(r.SCISSOR_TEST):Ce(r.SCISSOR_TEST)}function Rt(N){N===void 0&&(N=r.TEXTURE0+K-1),z!==N&&(r.activeTexture(N),z=N)}function B(N,Q,re){re===void 0&&(z===null?re=r.TEXTURE0+K-1:re=z);let pe=te[re];pe===void 0&&(pe={type:void 0,texture:void 0},te[re]=pe),(pe.type!==N||pe.texture!==Q)&&(z!==re&&(r.activeTexture(re),z=re),r.bindTexture(N,Q||Le[N]),pe.type=N,pe.texture=Q)}function sn(){let N=te[z];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function vt(){try{r.compressedTexImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function zt(){try{r.compressedTexImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function xe(){try{r.texSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Qt(){try{r.texSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Ke(){try{r.compressedTexSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function rt(){try{r.compressedTexSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function C(){try{r.texStorage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function E(){try{r.texStorage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function W(){try{r.texImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function se(){try{r.texImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function ie(N){return u[N]!==void 0?u[N]:r.getParameter(N)}function ve(N,Q){u[N]!==Q&&(r.pixelStorei(N,Q),u[N]=Q)}function ye(N){G.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),G.copy(N))}function j(N){he.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function ee(N,Q){let re=c.get(Q);re===void 0&&(re=new WeakMap,c.set(Q,re));let pe=re.get(N);pe===void 0&&(pe=r.getUniformBlockIndex(Q,N.name),r.uniformBlockBinding(Q,pe,pe),re.set(N,pe))}function _e(N,Q,re){let we=c.get(Q).get(N);o[we]!==re&&(r.bindBufferBase(r.UNIFORM_BUFFER,we,re),o[we]=re)}function Fe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,te={},d={},o={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,S=null,y=null,M=null,b=null,v=null,w=new ue(0,0,0),R=0,T=!1,P=null,D=null,I=null,H=null,V=null,G.set(0,0,r.canvas.width,r.canvas.height),he.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:oe,disable:Ce,bindFramebuffer:Ze,getBoundFramebuffer:De,drawBuffers:Je,useProgram:tt,setBlending:de,setMaterial:Re,setFlipSided:me,setCullFace:nt,setLineWidth:He,setPolygonOffset:xt,setScissorTest:Mt,activeTexture:Rt,bindTexture:B,unbindTexture:sn,compressedTexImage2D:vt,compressedTexImage3D:zt,texImage2D:W,texImage3D:se,pixelStorei:ve,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:_e,texStorage2D:C,texStorage3D:E,texSubImage2D:xe,texSubImage3D:Qt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:rt,scissor:ye,viewport:j,reset:Fe}}function B1(r,e,t,n,i,s,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return g?new OffscreenCanvas(C,E):wr("canvas")}function _(C,E,W){let se=1,ie=rt(C);if((ie.width>W||ie.height>W)&&(se=W/Math.max(ie.width,ie.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ve=Math.floor(se*ie.width),ye=Math.floor(se*ie.height);d===void 0&&(d=m(ve,ye));let j=E?m(ve,ye):d;return j.width=ve,j.height=ye,j.getContext("2d").drawImage(C,0,0,ve,ye),qe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ve+"x"+ye+")."),j}else return"data"in C&&qe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function S(C){return C.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){r.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(C,E,W,se,ie,ve=!1){if(C!==null){if(r[C]!==void 0)return r[C];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye;se&&(ye=e.get("EXT_texture_norm16"),ye||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===r.RED&&(W===r.FLOAT&&(j=r.R32F),W===r.HALF_FLOAT&&(j=r.R16F),W===r.UNSIGNED_BYTE&&(j=r.R8),W===r.UNSIGNED_SHORT&&ye&&(j=ye.R16_EXT),W===r.SHORT&&ye&&(j=ye.R16_SNORM_EXT)),E===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.R8UI),W===r.UNSIGNED_SHORT&&(j=r.R16UI),W===r.UNSIGNED_INT&&(j=r.R32UI),W===r.BYTE&&(j=r.R8I),W===r.SHORT&&(j=r.R16I),W===r.INT&&(j=r.R32I)),E===r.RG&&(W===r.FLOAT&&(j=r.RG32F),W===r.HALF_FLOAT&&(j=r.RG16F),W===r.UNSIGNED_BYTE&&(j=r.RG8),W===r.UNSIGNED_SHORT&&ye&&(j=ye.RG16_EXT),W===r.SHORT&&ye&&(j=ye.RG16_SNORM_EXT)),E===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RG8UI),W===r.UNSIGNED_SHORT&&(j=r.RG16UI),W===r.UNSIGNED_INT&&(j=r.RG32UI),W===r.BYTE&&(j=r.RG8I),W===r.SHORT&&(j=r.RG16I),W===r.INT&&(j=r.RG32I)),E===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGB8UI),W===r.UNSIGNED_SHORT&&(j=r.RGB16UI),W===r.UNSIGNED_INT&&(j=r.RGB32UI),W===r.BYTE&&(j=r.RGB8I),W===r.SHORT&&(j=r.RGB16I),W===r.INT&&(j=r.RGB32I)),E===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),W===r.UNSIGNED_INT&&(j=r.RGBA32UI),W===r.BYTE&&(j=r.RGBA8I),W===r.SHORT&&(j=r.RGBA16I),W===r.INT&&(j=r.RGBA32I)),E===r.RGB&&(W===r.UNSIGNED_SHORT&&ye&&(j=ye.RGB16_EXT),W===r.SHORT&&ye&&(j=ye.RGB16_SNORM_EXT),W===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(j=r.R11F_G11F_B10F)),E===r.RGBA){let ee=ve?Ra:pt.getTransfer(ie);W===r.FLOAT&&(j=r.RGBA32F),W===r.HALF_FLOAT&&(j=r.RGBA16F),W===r.UNSIGNED_BYTE&&(j=ee===Ut?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT&&ye&&(j=ye.RGBA16_EXT),W===r.SHORT&&ye&&(j=ye.RGBA16_SNORM_EXT),W===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(C,E){let W;return C?E===null||E===xi||E===Qs?W=r.DEPTH24_STENCIL8:E===kn?W=r.DEPTH32F_STENCIL8:E===Xr&&(W=r.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xi||E===Qs?W=r.DEPTH_COMPONENT24:E===kn?W=r.DEPTH_COMPONENT32F:E===Xr&&(W=r.DEPTH_COMPONENT16),W}function w(C,E){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Wt&&C.minFilter!==un?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),x.register(C,E,E)}function T(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function P(C){I(C.target)}function D(C){H(C.target)}function I(C){C.removeEventListener("dispose",P),T(C),K(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function H(C){C.removeEventListener("dispose",D),T(C),Z(C)}function V(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?H(E):I(E))}p.clear(),u.clear()}function K(C){let E=n.get(C);if(E.__webglInit===void 0)return;let W=C.source,se=f.get(W);if(se){let ie=se[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&F(C),Object.keys(se).length===0&&f.delete(W)}n.remove(C)}function F(C){let E=n.get(C);r.deleteTexture(E.__webglTexture);let W=C.source,se=f.get(W);delete se[E.__cacheKey],a.memory.textures--}function Z(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&I(W),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let ve=0;ve<E.__webglFramebuffer[ie].length;ve++)r.deleteFramebuffer(E.__webglFramebuffer[ie][ve]);else r.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)r.deleteFramebuffer(E.__webglFramebuffer[ie]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let se=C.textures;for(let ie=0,ve=se.length;ie<ve;ie++){let ye=n.get(se[ie]);ye.__webglTexture&&(r.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(se[ie])}n.remove(C)}let q=0;function z(){q=0}function te(){return q}function le(C){q=C}function Ue(){let C=q;return C>=i.maxTextures&&qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,C}function G(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function he(C,E){let W=n.get(C);if(C.isVideoTexture&&Qt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let se=C.image;if(se===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{de(W,C,E);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+E)}function be(C,E){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){de(W,C,E);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+E)}function Le(C,E){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){de(W,C,E);return}t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+E)}function oe(C,E){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Re(W,C,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+E)}let Ce={[Ti]:r.REPEAT,[ei]:r.CLAMP_TO_EDGE,[Sr]:r.MIRRORED_REPEAT},Ze={[Wt]:r.NEAREST,[Wr]:r.NEAREST_MIPMAP_NEAREST,[ho]:r.NEAREST_MIPMAP_LINEAR,[un]:r.LINEAR,[jl]:r.LINEAR_MIPMAP_NEAREST,[Li]:r.LINEAR_MIPMAP_LINEAR},De={[zp]:r.NEVER,[Hu]:r.ALWAYS,[Hp]:r.LESS,[ku]:r.LEQUAL,[Vp]:r.EQUAL,[zu]:r.GEQUAL,[Gp]:r.GREATER,[Wp]:r.NOTEQUAL};function Je(C,E){let W=E.magFilter,se=E.minFilter;if(E.type===kn&&E.format!==Ei&&E.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((W!==Wt||se!==Wt&&se!==Wr)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Wt,se=se!==Wt&&se!==un&&E.mipmaps.length>0?Wr:Wt),r.texParameteri(C,r.TEXTURE_WRAP_S,Ce[E.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Ce[E.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Ce[E.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,Ze[W]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,Ze[se]),E.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Wt||E.minFilter!==ho&&E.minFilter!==Li||E.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function tt(C,E){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),R(E));let se=E.source,ie=f.get(se);ie===void 0&&(ie={},f.set(se,ie));let ve=G(E);if(ve!==C.__cacheKey){ie[ve]===void 0&&(ie[ve]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ie[ve].usedTimes++;let ye=ie[C.__cacheKey];ye!==void 0&&(ie[C.__cacheKey].usedTimes--,ye.usedTimes===0&&F(E)),C.__cacheKey=ve,C.__webglTexture=ie[ve].texture}return W}function ne(C,E,W){return Math.floor(Math.floor(C/W)/E)}function fe(C,E,W,se){let ve=C.updateRanges;if(ve.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,W,se,E.data);else{ve.sort((Fe,N)=>Fe.start-N.start);let ye=0;for(let Fe=1;Fe<ve.length;Fe++){let N=ve[ye],Q=ve[Fe],re=N.start+N.count,pe=ne(Q.start,E.width,4),we=ne(N.start,E.width,4);Q.start<=re+1&&pe===we&&ne(Q.start+Q.count-1,E.width,4)===pe?N.count=Math.max(N.count,Q.start+Q.count-N.start):(++ye,ve[ye]=Q)}ve.length=ye+1;let j=t.getParameter(r.UNPACK_ROW_LENGTH),ee=t.getParameter(r.UNPACK_SKIP_PIXELS),_e=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let Fe=0,N=ve.length;Fe<N;Fe++){let Q=ve[Fe],re=Math.floor(Q.start/4),pe=Math.ceil(Q.count/4),we=re%E.width,Te=Math.floor(re/E.width),je=pe,ae=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,we),t.pixelStorei(r.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(r.TEXTURE_2D,0,we,Te,je,ae,W,se,E.data)}C.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,j),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(r.UNPACK_SKIP_ROWS,_e)}}function de(C,E,W){let se=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=r.TEXTURE_3D);let ie=tt(C,E),ve=E.source;t.bindTexture(se,C.__webglTexture,r.TEXTURE0+W);let ye=n.get(ve);if(ve.version!==ye.__version||ie===!0){if(t.activeTexture(r.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ae=pt.getPrimaries(pt.workingColorSpace),ct=E.colorSpace===ns?null:pt.getPrimaries(E.colorSpace),We=E.colorSpace===ns||ae===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=_(E.image,!1,i.maxTextureSize);ee=Ke(E,ee);let _e=s.convert(E.format,E.colorSpace),Fe=s.convert(E.type),N=b(E.internalFormat,_e,Fe,E.normalized,E.colorSpace,E.isVideoTexture);Je(se,E);let Q,re=E.mipmaps,pe=E.isVideoTexture!==!0,we=ye.__version===void 0||ie===!0,Te=ve.dataReady,je=w(E,ee);if(E.isDepthTexture)N=v(E.format===Ni,E.type),we&&(pe?t.texStorage2D(r.TEXTURE_2D,1,N,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,N,ee.width,ee.height,0,_e,Fe,null));else if(E.isDataTexture)if(re.length>0){pe&&we&&t.texStorage2D(r.TEXTURE_2D,je,N,re[0].width,re[0].height);for(let ae=0,ct=re.length;ae<ct;ae++)Q=re[ae],pe?Te&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,Q.width,Q.height,_e,Fe,Q.data):t.texImage2D(r.TEXTURE_2D,ae,N,Q.width,Q.height,0,_e,Fe,Q.data);E.generateMipmaps=!1}else pe?(we&&t.texStorage2D(r.TEXTURE_2D,je,N,ee.width,ee.height),Te&&fe(E,ee,_e,Fe)):t.texImage2D(r.TEXTURE_2D,0,N,ee.width,ee.height,0,_e,Fe,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pe&&we&&t.texStorage3D(r.TEXTURE_2D_ARRAY,je,N,re[0].width,re[0].height,ee.depth);for(let ae=0,ct=re.length;ae<ct;ae++)if(Q=re[ae],E.format!==ri)if(_e!==null)if(pe){if(Te)if(E.layerUpdates.size>0){let We=Ju(Q.width,Q.height,E.format,E.type);for(let Ee of E.layerUpdates){let ut=Q.data.subarray(Ee*We/Q.data.BYTES_PER_ELEMENT,(Ee+1)*We/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,Ee,Q.width,Q.height,1,_e,ut)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,Q.width,Q.height,ee.depth,_e,Q.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ae,N,Q.width,Q.height,ee.depth,0,Q.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Te&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,Q.width,Q.height,ee.depth,_e,Fe,Q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ae,N,Q.width,Q.height,ee.depth,0,_e,Fe,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pe&&we&&t.texStorage2D(r.TEXTURE_2D,je,N,re[0].width,re[0].height);for(let ae=0,ct=re.length;ae<ct;ae++)Q=re[ae],E.format!==ri?_e!==null?pe?Te&&t.compressedTexSubImage2D(r.TEXTURE_2D,ae,0,0,Q.width,Q.height,_e,Q.data):t.compressedTexImage2D(r.TEXTURE_2D,ae,N,Q.width,Q.height,0,Q.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Te&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,Q.width,Q.height,_e,Fe,Q.data):t.texImage2D(r.TEXTURE_2D,ae,N,Q.width,Q.height,0,_e,Fe,Q.data)}else if(E.isDataArrayTexture)if(pe){if(we&&t.texStorage3D(r.TEXTURE_2D_ARRAY,je,N,ee.width,ee.height,ee.depth),Te)if(E.layerUpdates.size>0){let ae=Ju(ee.width,ee.height,E.format,E.type);for(let ct of E.layerUpdates){let We=ee.data.subarray(ct*ae/ee.data.BYTES_PER_ELEMENT,(ct+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ct,ee.width,ee.height,1,_e,Fe,We)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,Fe,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,N,ee.width,ee.height,ee.depth,0,_e,Fe,ee.data);else if(E.isData3DTexture)pe?(we&&t.texStorage3D(r.TEXTURE_3D,je,N,ee.width,ee.height,ee.depth),Te&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,Fe,ee.data)):t.texImage3D(r.TEXTURE_3D,0,N,ee.width,ee.height,ee.depth,0,_e,Fe,ee.data);else if(E.isFramebufferTexture){if(we)if(pe)t.texStorage2D(r.TEXTURE_2D,je,N,ee.width,ee.height);else{let ae=ee.width,ct=ee.height;for(let We=0;We<je;We++)t.texImage2D(r.TEXTURE_2D,We,N,ae,ct,0,_e,Fe,null),ae>>=1,ct>>=1}}else if(E.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ae=r.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ae){ae.appendChild(ee),u.add(E),ae.onpaint=ut=>{let rn=ut.changedElements;for(let hi of u)rn.includes(hi.image)&&(hi.needsUpdate=!0)},ae.requestPaint();return}let ct;try{ct=ae.getElementImageDefaultSize(ee)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;ae.requestPaint();return}let We=Math.ceil(ct.width),Ee=Math.ceil(ct.height);if(We===0||Ee===0)return;(we||C.__width!==We||C.__height!==Ee)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,We,Ee,0,r.RGBA,r.UNSIGNED_BYTE,null),C.__width=We,C.__height=Ee),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,ee,{width:We,height:Ee}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(re.length>0){if(pe&&we){let ae=rt(re[0]);t.texStorage2D(r.TEXTURE_2D,je,N,ae.width,ae.height)}for(let ae=0,ct=re.length;ae<ct;ae++)Q=re[ae],pe?Te&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,_e,Fe,Q):t.texImage2D(r.TEXTURE_2D,ae,N,_e,Fe,Q);E.generateMipmaps=!1}else if(pe){if(we){let ae=rt(ee);t.texStorage2D(r.TEXTURE_2D,je,N,ae.width,ae.height)}Te&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,_e,Fe,ee)}else t.texImage2D(r.TEXTURE_2D,0,N,_e,Fe,ee);S(E)&&E.mipmapsAutoUpdate===!0&&y(se),ye.__version=ve.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Re(C,E,W){if(E.image.length!==6)return;let se=tt(C,E),ie=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+W);let ve=n.get(ie);if(ie.version!==ve.__version||se===!0){t.activeTexture(r.TEXTURE0+W);let ye=pt.getPrimaries(pt.workingColorSpace),j=E.colorSpace===ns?null:pt.getPrimaries(E.colorSpace),ee=E.colorSpace===ns||ye===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _e=E.isCompressedTexture||E.image[0].isCompressedTexture,Fe=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Ee=0;Ee<6;Ee++)!_e&&!Fe?N[Ee]=_(E.image[Ee],!0,i.maxCubemapSize):N[Ee]=Fe?E.image[Ee].image:E.image[Ee],N[Ee]=Ke(E,N[Ee]);let Q=N[0],re=s.convert(E.format,E.colorSpace),pe=s.convert(E.type),we=b(E.internalFormat,re,pe,E.normalized,E.colorSpace),Te=E.isVideoTexture!==!0,je=ve.__version===void 0||se===!0,ae=ie.dataReady,ct=w(E,Q);Je(r.TEXTURE_CUBE_MAP,E);let We;if(E.isDepthTexture){if(we=v(E.format===Ni,E.type),je)if(Te)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,we,Q.width,Q.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,Q.width,Q.height,0,re,pe,null)}else if(_e){Te&&je&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ct,we,Q.width,Q.height);for(let Ee=0;Ee<6;Ee++){We=N[Ee].mipmaps;for(let ut=0;ut<We.length;ut++){let rn=We[ut];E.format!==ri?re!==null?Te?ae&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ut,0,0,rn.width,rn.height,re,rn.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ut,we,rn.width,rn.height,0,rn.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ut,0,0,rn.width,rn.height,re,pe,rn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ut,we,rn.width,rn.height,0,re,pe,rn.data)}}}else{if(We=E.mipmaps,Te&&je){We.length>0&&ct++;let Ee=rt(N[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ct,we,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Fe){Te?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,N[Ee].width,N[Ee].height,re,pe,N[Ee].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,N[Ee].width,N[Ee].height,0,re,pe,N[Ee].data);for(let ut=0;ut<We.length;ut++){let hi=We[ut].image[Ee].image;Te?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ut+1,0,0,hi.width,hi.height,re,pe,hi.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ut+1,we,hi.width,hi.height,0,re,pe,hi.data)}}else{Te?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,re,pe,N[Ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,re,pe,N[Ee]);for(let ut=0;ut<We.length;ut++){let rn=We[ut];Te?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ut+1,0,0,re,pe,rn.image[Ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ut+1,we,re,pe,rn.image[Ee])}}}S(E)&&E.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),ve.__version=ie.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function me(C,E,W,se,ie,ve){let ye=s.convert(W.format,W.colorSpace),j=s.convert(W.type),ee=b(W.internalFormat,ye,j,W.normalized,W.colorSpace),_e=n.get(E),Fe=n.get(W);if(Fe.__renderTarget=E,!_e.__hasExternalTextures){let N=Math.max(1,E.width>>ve),Q=Math.max(1,E.height>>ve);ie===r.TEXTURE_3D||ie===r.TEXTURE_2D_ARRAY?t.texImage3D(ie,ve,ee,N,Q,E.depth,0,ye,j,null):t.texImage2D(ie,ve,ee,N,Q,0,ye,j,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),xe(E)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,ie,Fe.__webglTexture,0,zt(E)):(ie===r.TEXTURE_2D||ie>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,ie,Fe.__webglTexture,ve),t.bindFramebuffer(r.FRAMEBUFFER,null)}function nt(C,E,W){if(r.bindRenderbuffer(r.RENDERBUFFER,C),E.depthBuffer){let se=E.depthTexture,ie=se&&se.isDepthTexture?se.type:null,ve=v(E.stencilBuffer,ie),ye=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;xe(E)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,zt(E),ve,E.width,E.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,zt(E),ve,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ve,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,C)}else{let se=E.textures;for(let ie=0;ie<se.length;ie++){let ve=se[ie],ye=s.convert(ve.format,ve.colorSpace),j=s.convert(ve.type),ee=b(ve.internalFormat,ye,j,ve.normalized,ve.colorSpace);xe(E)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,zt(E),ee,E.width,E.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,zt(E),ee,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ee,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function He(C,E,W){let se=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(E.depthTexture);ie.__renderTarget=E;let ve=se?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||ve.width!==E.width||ve.height!==E.height)&&(ve.width=E.width,ve.height=E.height,E.depthTexture.needsUpdate=!0),se?oe(E.depthTexture,0):he(E.depthTexture,0);let ye=ie.__webglTexture,j=zt(E),ee=se?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,_e=E.depthTexture.format===Ni?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ei)xe(E)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,ee,ye,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,_e,ee,ye,0);else if(E.depthTexture.format===Ni)xe(E)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,ee,ye,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,_e,ee,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(C){let E=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",ie)};se.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=se}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let se=0;se<6;se++)He(E.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?He(E.__webglFramebuffer[0],C,0):He(E.__webglFramebuffer,C,0);else if(W){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=r.createRenderbuffer(),nt(E.__webglDepthbuffer[se],C,!1);else{let ie=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ve=E.__webglDepthbuffer[se];r.bindRenderbuffer(r.RENDERBUFFER,ve),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,ve)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),nt(E.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ve=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ve),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,ve)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Mt(C,E,W){let se=n.get(C);E!==void 0&&me(se.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&xt(C)}function Rt(C){let E=C.texture,W=n.get(C),se=n.get(E);C.addEventListener("dispose",D),R(C);let ie=C.textures,ve=C.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(ye||(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=E.version,a.memory.textures++),ve){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let ee=0;ee<E.mipmaps.length;ee++)W.__webglFramebuffer[j][ee]=r.createFramebuffer()}else W.__webglFramebuffer[j]=r.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)W.__webglFramebuffer[j]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(ye)for(let j=0,ee=ie.length;j<ee;j++){let _e=n.get(ie[j]);_e.__webglTexture===void 0&&(_e.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<ie.length;j++){let ee=ie[j];W.__webglColorRenderbuffer[j]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let _e=s.convert(ee.format,ee.colorSpace),Fe=s.convert(ee.type),N=b(ee.internalFormat,_e,Fe,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),Q=zt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,N,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+j,r.RENDERBUFFER,W.__webglColorRenderbuffer[j])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),nt(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ve){t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),Je(r.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)me(W.__webglFramebuffer[j][ee],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else me(W.__webglFramebuffer[j],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(E)?y(r.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let j=0,ee=ie.length;j<ee;j++){let _e=ie[j],Fe=n.get(_e),N=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(N,Fe.__webglTexture),Je(N,_e),me(W.__webglFramebuffer,C,_e,r.COLOR_ATTACHMENT0+j,N,0),S(_e)&&y(N)}t.unbindTexture()}else{let j=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(j,se.__webglTexture),Je(j,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)me(W.__webglFramebuffer[ee],C,E,r.COLOR_ATTACHMENT0,j,ee);else me(W.__webglFramebuffer,C,E,r.COLOR_ATTACHMENT0,j,0);S(E)?y(j):E.mipmaps.length>0&&r.texParameteri(j,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&xt(C)}function B(C){let E=C.textures;for(let W=0,se=E.length;W<se;W++){let ie=E[W];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let ve=M(C),ye=n.get(ie).__webglTexture;t.bindTexture(ve,ye),y(ve),t.unbindTexture()}}}let sn=[];function vt(C){if(C.samples>0){if(xe(C)===!1){let E=C.textures,W=C.width,se=C.height,ie=r.COLOR_BUFFER_BIT,ve=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=n.get(C),j=E.length>1;if(j)for(let _e=0;_e<E.length;_e++)t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let _e=0;_e<E.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=r.STENCIL_BUFFER_BIT)),j){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let Fe=n.get(E[_e]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Fe,0)}r.blitFramebuffer(0,0,W,se,0,0,W,se,ie,r.NEAREST),o===!0&&(sn.length=0,sn.push(r.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&sn.push(ve),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),j)for(let _e=0;_e<E.length;_e++){t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let Fe=n.get(E[_e]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,Fe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let E=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function zt(C){return Math.min(i.maxSamples,C.samples)}function xe(C){let E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Qt(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Ke(C,E){let W=C.colorSpace,se=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Dn&&W!==ns&&(pt.getTransfer(W)===Ut?(se!==ri||ie!==Vn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",W)),E}function rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=z,this.getTextureUnits=te,this.setTextureUnits=le,this.setTexture2D=he,this.setTexture2DArray=be,this.setTexture3D=Le,this.setTextureCube=oe,this.rebindTextures=Mt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=me,this.useMultisampledRTT=xe,this.dispose=V}function k1(r,e){function t(n,i=ns){let s,a=pt.getTransfer(i);if(n===Vn)return r.UNSIGNED_BYTE;if(n===tc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Iu)return r.BYTE;if(n===Lu)return r.SHORT;if(n===Xr)return r.UNSIGNED_SHORT;if(n===ec)return r.INT;if(n===xi)return r.UNSIGNED_INT;if(n===kn)return r.FLOAT;if(n===vi)return r.HALF_FLOAT;if(n===Uu)return r.ALPHA;if(n===Fu)return r.RGB;if(n===ri)return r.RGBA;if(n===Ei)return r.DEPTH_COMPONENT;if(n===Ni)return r.DEPTH_STENCIL;if(n===ic)return r.RED;if(n===sc)return r.RED_INTEGER;if(n===ys)return r.RG;if(n===rc)return r.RG_INTEGER;if(n===ac)return r.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(a===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===lc||n===cc||n===hc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===oc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===go||n===gc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===uc||n===dc)return a===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===pc)return s.COMPRESSED_R11_EAC;if(n===mc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===go)return s.COMPRESSED_RG11_EAC;if(n===gc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xc||n===vc||n===_c||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Lc||n===Nc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ic)return a===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Uc||n===xo||n===Fc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Dc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:z1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends Ai{constructor(e,t){super();let n=this,i=null,s=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new od,m={},_=t.getContextAttributes(),S=null,y=null,M=[],b=[],v=new ce,w=null,R=null,T=new hn;T.viewport=new $e;let P=new hn;P.viewport=new $e;let D=[T,P],I=new Jl,H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let he=M[G];return he===void 0&&(he=new Ar,M[G]=he),he.getTargetRaySpace()},this.getControllerGrip=function(G){let he=M[G];return he===void 0&&(he=new Ar,M[G]=he),he.getGripSpace()},this.getHand=function(G){let he=M[G];return he===void 0&&(he=new Ar,M[G]=he),he.getHandSpace()};function K(G){let he=b.indexOf(G.inputSource);if(he===-1)return;let be=M[he];be!==void 0&&(be.update(G.inputSource,G.frame,c||a),be.dispatchEvent({type:G.type,data:G.inputSource}))}function F(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",Z);for(let G=0;G<M.length;G++){let he=b[G];he!==null&&(b[G]=null,M[G].disconnect(he))}H=null,V=null,g.reset();for(let G in m)delete m[G];if(e.setRenderTarget(S),f=null,d=null,u=null,i=null,y=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),R!==null){let G=R.camera;G.fov=R.fov,G.zoom=R.zoom,G.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",F),i.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Le=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=_.stencil?Ni:Ei,Le=_.stencil?Qs:xi);let Ce={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ce),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Yn(d.textureWidth,d.textureHeight,{format:ri,type:Vn,depthTexture:new Yi(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Yn(f.framebufferWidth,f.framebufferHeight,{format:ri,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await i.requestReferenceSpace(l),Ue.setContext(i),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(G){for(let he=0;he<G.removed.length;he++){let be=G.removed[he],Le=b.indexOf(be);Le>=0&&(b[Le]=null,M[Le].disconnect(be))}for(let he=0;he<G.added.length;he++){let be=G.added[he],Le=b.indexOf(be);if(Le===-1){for(let Ce=0;Ce<M.length;Ce++)if(Ce>=b.length){b.push(be),Le=Ce;break}else if(b[Ce]===null){b[Ce]=be,Le=Ce;break}if(Le===-1)break}let oe=M[Le];oe&&oe.connect(be)}}function q(G,he){he===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(he.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let he=G.near,be=G.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(be=g.depthFar)),I.near=P.near=T.near=he,I.far=P.far=T.far=be,(H!==I.near||V!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),H=I.near,V=I.far),I.layers.mask=G.layers.mask|6,T.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Le=G.parent,oe=I.cameras;q(I,Le);for(let Ce=0;Ce<oe.length;Ce++)q(oe[Ce],Le);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&G.isPerspectiveCamera&&(R={camera:G,fov:G.fov,zoom:G.zoom}),z(G,I,Le)};function z(G,he,be){be===null?G.matrix.copy(he.matrixWorld):(G.matrix.copy(be.matrixWorld),G.matrix.invert(),G.matrix.multiply(he.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(he.projectionMatrix),G.projectionMatrixInverse.copy(he.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Os*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(G){o=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(G){return m[G]};let te=null;function le(G,he){if(h=he.getViewerPose(c||a),p=he,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Le=!1;be.length!==I.cameras.length&&(I.cameras.length=0,Le=!0);for(let De=0;De<be.length;De++){let Je=be[De],tt=null;if(f!==null)tt=f.getViewport(Je);else{let fe=u.getViewSubImage(d,Je);tt=fe.viewport,De===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let ne=D[De];ne===void 0&&(ne=new hn,ne.layers.enable(De),ne.viewport=new $e,D[De]=ne),ne.matrix.fromArray(Je.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Je.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(tt.x,tt.y,tt.width,tt.height),De===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Le===!0&&I.cameras.push(ne)}let oe=i.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let De=u.getDepthInformation(be[0]);De&&De.isValid&&De.texture&&g.init(De,i.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let De=0;De<be.length;De++){let Je=be[De].camera;if(Je){let tt=m[Je];tt||(tt=new za,m[Je]=tt);let ne=u.getCameraImage(Je);tt.sourceTexture=ne}}}}for(let be=0;be<M.length;be++){let Le=b[be],oe=M[be];Le!==null&&oe!==void 0&&oe.update(Le,he,c||a)}te&&te(G,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null}let Ue=new wm;Ue.setAnimationLoop(le),this.setAnimationLoop=function(G){te=G},this.dispose=function(){}}},V1=new Xe,Dm=new at;Dm.set(-1,0,0,0,1,0,0,0,1);function G1(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ku(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?o(g,m,_,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),S=_.envMap,y=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Dm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,_,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function W1(r,e,t,n){let i={},s={};function a(_,S){let y=S.program;n.uniformBlockBinding(_,y,i[_.id])}function l(_,S){let y=i[_.id];y===void 0&&(p(_),y=o(_),i[_.id]=y,_.addEventListener("dispose",g));let M=S.program;n.updateUBOMapping(_,M);let b=e.render.frame;s[_.id]!==b&&(c(_),s[_.id]=b)}function o(_){let S=r.createBuffer(),y=_.__size,M=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,y,M),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(_){let S=i[_.id],y=_.uniforms,M=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let b=0,v=y.length;b<v;b++){let w=y[b];if(Array.isArray(w))for(let R=0,T=w.length;R<T;R++)h(w[R],b,R,M);else h(w,b,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,S,y,M){if(d(_,S,y,M)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let R=0;R<v.length;R++){let T=v[R],P=x(T,!0);u(T,_.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,_.__data)}}function u(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function d(_,S,y,M){let b=_.value,v=S+"_"+y;if(Array.isArray(b)){M[v]===void 0&&(M[v]=[]);let w=M[v],R=!1;for(let T=0;T<b.length;T++)f(b[T],w,T)===!0&&(R=!0);return R}return f(b,M,v)}function f(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let M=S[y];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function p(_){let S=_.uniforms,y=0,M=16;for(let v=0,w=S.length;v<w;v++){let R=Array.isArray(S[v])?S[v]:[S[v]];for(let T=0,P=R.length;T<P;T++){let D=R[T],I=Array.isArray(D.value)?D.value:[D.value],H=Array.isArray(S[v])||Array.isArray(D.value),V=y;for(let F=0,Z=I.length;F<Z;F++){let q=I[F],z=x(q,H),te=y%M,le=te%z.boundary,Ue=te+le;y+=le,Ue!==0&&M-Ue<z.storage&&(y+=M-Ue),F===0&&(V=y),y+=z.storage}let K=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new K((y-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}let b=y%M;return b>0&&(y+=M-b),_.__size=y,_.__cache={},this}function x(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let S=_.target;S.removeEventListener("dispose",g),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function m(){for(let _ in i)r.deleteBuffer(i[_]);i={},s={}}return{bind:a,update:l,dispose:m}}var X1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function q1(){return Di===null&&(Di=new Lr(X1,16,16,ys,vi),Di.name="DFG_LUT",Di.minFilter=un,Di.magFilter=un,Di.wrapS=ei,Di.wrapT=ei,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Wc=class{constructor(e={}){let{canvas:t=Xp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Vn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([ac,rc,sc]),m=new Set([Vn,xi,Xr,Qs,tc,nc]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,b=null,v=[],w=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,D=null,I=null,H=null,V=null;this._outputColorSpace=Lt;let K=0,F=0,Z=null,q=-1,z=null,te=new $e,le=new $e,Ue=null,G=new ue(0),he=0,be=t.width,Le=t.height,oe=1,Ce=null,Ze=null,De=new $e(0,0,be,Le),Je=new $e(0,0,be,Le),tt=!1,ne=new ms,fe=new Ll,de=!1,Re=!1,me=new Xe,nt=new U,He=new $e,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Rt(){return Z===null?oe:1}let B=n;function sn(A,O){return t.getContext(A,O)}let vt,zt,xe,Qt,Ke,rt,C,E,W,se,ie,ve,ye,j,ee,_e,Fe,N,Q,re,pe,we,Te;try{let A={alpha:!0,depth:i,stencil:s,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),B===null){let O="webgl2";if(B=sn(O,A),B===null)throw sn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(A){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Qe("WebGLRenderer: "+A.message),A}function je(){vt=new iy(B),vt.init(),pe=new k1(B,vt),zt=new q_(B,vt,e,pe),xe=new O1(B,vt),zt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),I=B.createFramebuffer(),H=B.createFramebuffer(),V=B.createFramebuffer(),Qt=new ay(B),Ke=new b1,rt=new B1(B,vt,xe,Ke,zt,pe,Qt),C=new ny(T),E=new rx(B),we=new W_(B,E),W=new sy(B,E,Qt,we),se=new ly(B,W,E,we,Qt),N=new oy(B,zt,rt),ee=new Y_(Ke),ie=new S1(T,C,vt,zt,we,ee),ve=new G1(T,Ke),ye=new T1,j=new I1(vt),Fe=new G_(T,C,xe,se,p,o),_e=new F1(T,se,zt),Te=new W1(B,Qt,zt,xe),Q=new X_(B,vt,Qt),re=new ry(B,vt,Qt),Qt.programs=ie.programs,T.capabilities=zt,T.extensions=vt,T.properties=Ke,T.renderLists=ye,T.shadowMap=_e,T.state=xe,T.info=Qt}x!==Vn&&(R=new hy(x,t.width,t.height,l,i,s));let ae=new ld(T,B);this.xr=ae,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(A){A===void 0||A===oe||(oe=A,this.setSize(be,Le,!1))},this.getSize=function(A){return A.set(be,Le)},this.setSize=function(A,O,J=!0){if(ae.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=A,Le=O,t.width=Math.floor(A*oe),t.height=Math.floor(O*oe),J===!0&&(t.style.width=A+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(be*oe,Le*oe).floor()},this.setDrawingBufferSize=function(A,O,J){be=A,Le=O,oe=J,t.width=Math.floor(A*J),t.height=Math.floor(O*J),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(x===Vn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(De)},this.setViewport=function(A,O,J,X){A.isVector4?De.set(A.x,A.y,A.z,A.w):De.set(A,O,J,X),xe.viewport(te.copy(De).multiplyScalar(Rt()).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,O,J,X){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,O,J,X),xe.scissor(le.copy(Je).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(A){xe.setScissorTest(tt=A)},this.setOpaqueSort=function(A){Ce=A},this.setTransparentSort=function(A){Ze=A},this.getClearColor=function(A){return A.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,J=!0){let X=0;if(A){let Y=!1;if(Z!==null){let Me=Z.texture.format;Y=g.has(Me)}if(Y){let Me=Z.texture.type,Be=m.has(Me),Se=Fe.getClearColor(),Pe=Fe.getClearAlpha(),Ye=Se.r,it=Se.g,St=Se.b;Be?(_[0]=Ye,_[1]=it,_[2]=St,_[3]=Pe,B.clearBufferuiv(B.COLOR,0,_)):(S[0]=Ye,S[1]=it,S[2]=St,S[3]=Pe,B.clearBufferiv(B.COLOR,0,S))}else X|=B.COLOR_BUFFER_BIT}O&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),R!==null&&R.dispose(),Fe.dispose(),ye.dispose(),j.dispose(),rt.dispose(),Ke.dispose(),C.dispose(),se.dispose(),W.dispose(),we.dispose(),Te.dispose(),ie.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",cf),ae.removeEventListener("sessionend",hf),Es.stop()};function ct(A){A.preventDefault(),Ca("WebGLRenderer: Context Lost."),P=!0}function We(){Ca("WebGLRenderer: Context Restored."),P=!1;let A=Qt.autoReset,O=_e.enabled,J=_e.autoUpdate,X=_e.needsUpdate,Y=_e.type;je(),Qt.autoReset=A,_e.enabled=O,_e.autoUpdate=J,_e.needsUpdate=X,_e.type=Y}function Ee(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ut(A){let O=A.target;O.removeEventListener("dispose",ut),rn(O)}function rn(A){hi(A),Ke.remove(A)}function hi(A){let O=Ke.get(A).programs;O!==void 0&&(O.forEach(function(J){ie.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,J,X,Y,Me){O===null&&(O=xt);let Be=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Se=Eg(A,O,J,X,Y);xe.setMaterial(X,Be);let Pe=J.index,Ye=1;if(X.wireframe===!0){if(Pe=W.getWireframeAttribute(J),Pe===void 0)return;Ye=2}let it=J.drawRange,St=J.attributes.position,Ve=it.start*Ye,_t=(it.start+it.count)*Ye;Me!==null&&(Ve=Math.max(Ve,Me.start*Ye),_t=Math.min(_t,(Me.start+Me.count)*Ye)),Pe!==null?(Ve=Math.max(Ve,0),_t=Math.min(_t,Pe.count)):St!=null&&(Ve=Math.max(Ve,0),_t=Math.min(_t,St.count));let jt=_t-Ve;if(jt<0||jt===1/0)return;we.setup(Y,X,Se,J,Pe);let Gt,Ht=Q;if(Pe!==null&&(Gt=E.get(Pe),Ht=re,Ht.setIndex(Gt)),Y.isMesh)X.wireframe===!0?(xe.setLineWidth(X.wireframeLinewidth*Rt()),Ht.setMode(B.LINES)):Ht.setMode(B.TRIANGLES);else if(Y.isLine){let En=X.linewidth;En===void 0&&(En=1),xe.setLineWidth(En*Rt()),Y.isLineSegments?Ht.setMode(B.LINES):Y.isLineLoop?Ht.setMode(B.LINE_LOOP):Ht.setMode(B.LINE_STRIP)}else Y.isPoints?Ht.setMode(B.POINTS):Y.isSprite&&Ht.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let En=Y._multiDrawStarts,ke=Y._multiDrawCounts,Ln=Y._multiDrawCount,It=Pe?E.get(Pe).bytesPerElement:1,As=Ke.get(X).currentProgram.getUniforms();for(let An=0;An<Ln;An++)As.setValue(B,"_gl_DrawID",An),Ht.render(En[An]/It,ke[An])}else if(Y.isInstancedMesh)Ht.renderInstances(Ve,jt,Y.count);else if(J.isInstancedBufferGeometry){let En=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ke=Math.min(J.instanceCount,En);Ht.renderInstances(Ve,jt,ke)}else Ht.render(Ve,jt)};function lf(A,O,J,X){D!==null&&A.isNodeMaterial&&D.setObject(X,A),de===!0&&ee.setState(A,J,!1),A.transparent===!0&&A.side===Tt&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,da(A,O,X),A.side=Pi,A.needsUpdate=!0,da(A,O,X),A.side=Tt):da(A,O,X)}this.compile=function(A,O,J=null){J===null&&(J=A),D!==null&&D.renderStart(A,O,J),b=j.get(J),b.init(O),w.push(b),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),A!==J&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Re=this.localClippingEnabled,de=ee.init(this.clippingPlanes,Re),de===!0&&ee.setGlobalState(this.clippingPlanes,O),D!==null&&_e.render(b.state.shadowsArray,J,O);let X=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Be=0;Be<Me.length;Be++){let Se=Me[Be];lf(Se,J,O,Y),X.add(Se)}else lf(Me,J,O,Y),X.add(Me)}),b=w.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(A,O,J=null){let X=this.compile(A,O,J);return new Promise(Y=>{function Me(){if(X.forEach(function(Be){let Pe=Ke.get(Be).currentProgram;(Pe===void 0||Pe.isReady())&&X.delete(Be)}),X.size===0){Y(A);return}setTimeout(Me,10)}vt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Eh=null;function wg(A){Eh&&Eh(A)}function cf(){Es.stop()}function hf(){Es.start()}let Es=new wm;Es.setAnimationLoop(wg),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(A){Eh=A,ae.setAnimationLoop(A),A===null?Es.stop():Es.start()},ae.addEventListener("sessionstart",cf),ae.addEventListener("sessionend",hf),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(A,O);let J=ae.enabled===!0&&ae.isPresenting===!0,X=R!==null&&(Z===null||J)&&R.begin(T,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,O,Z),b=j.get(A,w.length),b.init(O),b.state.textureUnits=rt.getTextureUnits(),w.push(b),me.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?fe.setFromArrayCamera(O):ne.setFromProjectionMatrix(me,ti,O.reversedDepth),Re=this.localClippingEnabled,de=ee.init(this.clippingPlanes,Re),M=ye.get(A,v.length),M.init(),v.push(M),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Be=T.xr.getDepthSensingMesh();Be!==null&&Ah(Be,O,-1/0,T.sortObjects)}Ah(A,O,0,T.sortObjects),M.finish(),D!==null&&D.updateLights(b.state.lightsArray),T.sortObjects===!0&&M.sort(Ce,Ze),Mt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Mt&&Fe.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),de===!0&&ee.beginShadows();let Y=b.state.shadowsArray;if(_e.render(Y,A,O),de===!0&&ee.endShadows(),(X&&R.hasRenderPass())===!1){let Be=M.opaque,Se=M.transmissive;if(b.setupLights(),O.isArrayCamera){let Pe=O.cameras;if(Se.length>0)for(let Ye=0,it=Pe.length;Ye<it;Ye++){let St=Pe[Ye];df(Be,Se,A,St)}Mt&&Fe.render(A);for(let Ye=0,it=Pe.length;Ye<it;Ye++){let St=Pe[Ye];uf(M,A,St,St.viewport)}}else Se.length>0&&df(Be,Se,A,O),Mt&&Fe.render(A),uf(M,A,O)}Z!==null&&F===0&&(rt.updateMultisampleRenderTarget(Z),rt.updateRenderTargetMipmap(Z)),X&&R.end(T),A.isScene===!0&&A.onAfterRender(T,A,O),we.resetDefaultState(),q=-1,z=null,w.pop(),w.length>0?(b=w[w.length-1],rt.setTextureUnits(b.state.textureUnits),de===!0&&ee.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,D!==null&&D.renderEnd()};function Ah(A,O,J,X){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Be=O.isArrayCamera?fe:ne;if(!A.frustumCulled||A.intersectsFrustum(Be)){X&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(me);let Se=se.update(A),Pe=A.material;Pe.visible&&M.push(A,Se,Pe,J,He.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Be=O.isArrayCamera?fe:ne;if(!A.frustumCulled||A.intersectsFrustum(Be)){let Se=se.update(A),Pe=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),He.copy(Se.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(me)),Array.isArray(Pe)){let Ye=Se.groups;for(let it=0,St=Ye.length;it<St;it++){let Ve=Ye[it],_t=Pe[Ve.materialIndex];_t&&_t.visible&&M.push(A,Se,_t,J,He.z,Ve,O)}}else Pe.visible&&M.push(A,Se,Pe,J,He.z,null,O)}}}let Me=A.children;for(let Be=0,Se=Me.length;Be<Se;Be++)Ah(Me[Be],O,J,X)}function uf(A,O,J,X){let{opaque:Y,transmissive:Me,transparent:Be}=A;b.setupLightsView(J),de===!0&&ee.setGlobalState(T.clippingPlanes,J),X&&xe.viewport(te.copy(X)),Y.length>0&&zo(Y,O,J),Me.length>0&&zo(Me,O,J),Be.length>0&&zo(Be,O,J),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function df(A,O,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let Ve=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Yn(1,1,{generateMipmaps:!0,type:Ve?vi:Vn,minFilter:Li,samples:Math.max(4,zt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Me=b.state.transmissionRenderTarget[X.id],Be=X.viewport||te;Me.setSize(Be.z*T.transmissionResolutionScale,Be.w*T.transmissionResolutionScale);let Se=T.getRenderTarget(),Pe=T.getActiveCubeFace(),Ye=T.getActiveMipmapLevel();T.setRenderTarget(Me),T.getClearColor(G),he=T.getClearAlpha(),he<1&&T.setClearColor(16777215,.5),T.clear(),Mt&&Fe.render(J);let it=T.toneMapping;T.toneMapping=Ii;let St=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),de===!0&&ee.setGlobalState(T.clippingPlanes,X),zo(A,J,X),rt.updateMultisampleRenderTarget(Me),rt.updateRenderTargetMipmap(Me),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let _t=0,jt=O.length;_t<jt;_t++){let Gt=O[_t],{object:Ht,geometry:En,material:ke,group:Ln}=Gt;if(ke.side===Tt&&Ht.layers.test(X.layers)){let It=ke.side;ke.side=fn,ke.needsUpdate=!0,ff(Ht,J,X,En,ke,Ln),ke.side=It,ke.needsUpdate=!0,Ve=!0}}Ve===!0&&(rt.updateMultisampleRenderTarget(Me),rt.updateRenderTargetMipmap(Me))}T.setRenderTarget(Se,Pe,Ye),T.setClearColor(G,he),St!==void 0&&(X.viewport=St),T.toneMapping=it}function zo(A,O,J){let X=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Me=A.length;Y<Me;Y++){let Be=A[Y],{object:Se,geometry:Pe,group:Ye}=Be,it=Be.material;it.allowOverride===!0&&X!==null&&(it=X),Se.layers.test(J.layers)&&ff(Se,O,J,Pe,it,Ye)}}function ff(A,O,J,X,Y,Me){D!==null&&Y.isNodeMaterial&&D.setObject(A,Y),A.onBeforeRender(T,O,J,X,Y,Me),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(T,O,J,X,A,Me),Y.transparent===!0&&Y.side===Tt&&Y.forceSinglePass===!1?(Y.side=fn,Y.needsUpdate=!0,T.renderBufferDirect(J,O,X,Y,A,Me),Y.side=Pi,Y.needsUpdate=!0,T.renderBufferDirect(J,O,X,Y,A,Me),Y.side=Tt):T.renderBufferDirect(J,O,X,Y,A,Me),A.onAfterRender(T,O,J,X,Y,Me)}function pf(A){let O=0;for(let J of A)J.texture!==null&&O++;return O}function da(A,O,J){O.isScene!==!0&&(O=xt);let X=Ke.get(A),Y=b.state.lights,Me=b.state.shadowsArray,Be=Y.state.version,Se=ie.getParameters(A,Y.state,Me,O,J,b.state.lightProbeGridArray),Pe=ie.getProgramCacheKey(Se),Ye=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=C.get(A.envMap||X.environment,it),X.envMapRotation=X.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",ut),Ye=new Map,X.programs=Ye,X.programVariants=new Map);let St=Ye.get(Pe);if(St!==void 0){if(X.currentProgram===St&&X.lightsStateVersion===Be)return gf(A,Se),St}else Se.uniforms=ie.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,J,Se),A.onBeforeCompile(Se,T),St=ie.acquireProgram(Se,Pe),Ye.set(Pe,St),X.uniforms=Se.uniforms;let Ve=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=ee.uniform),gf(A,Se),X.needsLights=Rg(A),X.lightsStateVersion=Be,X.needsLights&&(Ve.ambientLightColor.value=Y.state.ambient,Ve.sunLights.value=Y.state.sun,Ve.sunLightShadows.value=Y.state.sunShadow,Ve.directionalLights.value=Y.state.directional,Ve.directionalLightShadows.value=Y.state.directionalShadow,Ve.spotLights.value=Y.state.spot,Ve.spotLightShadows.value=Y.state.spotShadow,Ve.rectAreaLights.value=Y.state.rectArea,Ve.ltc_1.value=Y.state.rectAreaLTC1,Ve.ltc_2.value=Y.state.rectAreaLTC2,Ve.pointLights.value=Y.state.point,Ve.pointLightShadows.value=Y.state.pointShadow,Ve.hemisphereLights.value=Y.state.hemi,Ve.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ve.sunShadowCascade.value=Y.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Y.state.spotLightMatrix,Ve.spotLightMap.value=Y.state.spotLightMap,Ve.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=pf(b.state.lightProbeGridArray),X.currentProgram=St,X.uniformsList=null,St}function Tg(A,O,J,X,Y){let Me=Ke.get(A),Be=Me.currentProgram.id+","+X+","+Y,Se=Me.programVariants.get(Be);return Se===void 0?(Se=da(A,O,J),Me.programVariants.set(Be,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=X,Me.toneMapping=Y),Se}function mf(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Kr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function gf(A,O){let J=Ke.get(A);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Eg(A,O,J,X,Y){O.isScene!==!0&&(O=xt),rt.resetTextureUnits();let Me=O.fog,Be=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Se=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:pt.workingColorSpace,Pe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ye=C.get(X.envMap||Be,Pe),it=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,St=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ve=!!J.morphAttributes.position,_t=!!J.morphAttributes.normal,jt=!!J.morphAttributes.color,Gt=Ii;X.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Gt=T.toneMapping);let Ht=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,En=Ht!==void 0?Ht.length:0,ke=Ke.get(X),Ln=b.state.lights;if(de===!0&&(Re===!0||A!==z)){let Xt=A===z&&X.id===q;ee.setState(X,A,Xt)}let It=!1,As=!1;X.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Ln.state.version||Y.isBatchedMesh&&ke.batching===!1||!Y.isBatchedMesh&&ke.batching===!0||Y.isBatchedMesh&&ke.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ke.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ke.instancing===!1||!Y.isInstancedMesh&&ke.instancing===!0||Y.isSkinnedMesh&&ke.skinning===!1||!Y.isSkinnedMesh&&ke.skinning===!0||Y.isInstancedMesh&&ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ke.instancingMorph===!1&&Y.morphTexture!==null||ke.envMap!==Ye||X.fog===!0&&ke.fog!==Me||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ee.numPlanes||ke.numIntersection!==ee.numIntersection)||ke.vertexAlphas!==it||ke.vertexTangents!==St||ke.morphTargets!==Ve||ke.morphNormals!==_t||ke.morphColors!==jt||ke.morphTargetsCount!==En||ke.numLightProbeGrids!==pf(b.state.lightProbeGridArray)?It=!0:(ke.outputColorSpace!==Se||ke.toneMapping!==Gt)&&(As=!0):(It=!0,ke.__version=X.version);let An=ke.currentProgram;(It===!0||As===!0)&&(An=As===!0?Tg(X,O,Y,Se,Gt):da(X,O,Y),D&&X.isNodeMaterial&&D.onUpdateProgram(X,An,ke));let Ho=!1,ls=!1,Rs=!1,At=An.getUniforms(),xn=ke.uniforms;if(xe.useProgram(An.program)&&(Ho=!0,ls=!0,Rs=!0),X.id!==q&&(q=X.id,ls=!0),Ho||z!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(B,"projectionMatrix",A.projectionMatrix),At.setValue(B,"viewMatrix",A.matrixWorldInverse);let cn=At.map.cameraPosition;cn!==void 0&&cn.setValue(B,nt.setFromMatrixPosition(A.matrixWorld)),zt.logarithmicDepthBuffer&&At.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&At.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,ls=!0,Rs=!0)}if(ke.needsLights&&(Ln.state.sunShadowMap.length>0&&At.setValue(B,"sunShadowMap",Ln.state.sunShadowMap,rt),Ln.state.directionalShadowMap.length>0&&At.setValue(B,"directionalShadowMap",Ln.state.directionalShadowMap,rt),Ln.state.spotShadowMap.length>0&&At.setValue(B,"spotShadowMap",Ln.state.spotShadowMap,rt),Ln.state.pointShadowMap.length>0&&At.setValue(B,"pointShadowMap",Ln.state.pointShadowMap,rt)),Y.isSkinnedMesh){At.setOptional(B,Y,"bindMatrix"),At.setOptional(B,Y,"bindMatrixInverse");let Xt=Y.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),At.setValue(B,"boneTexture",Xt.boneTexture,rt))}Y.isBatchedMesh&&(At.setOptional(B,Y,"batchingTexture"),At.setValue(B,"batchingTexture",Y._matricesTexture,rt),At.setOptional(B,Y,"batchingIdTexture"),At.setValue(B,"batchingIdTexture",Y._indirectTexture,rt),At.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&At.setValue(B,"batchingColorTexture",Y._colorsTexture,rt));let ui=J.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&N.update(Y,J,An),(ls||ke.receiveShadow!==Y.receiveShadow)&&(ke.receiveShadow=Y.receiveShadow,At.setValue(B,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(xn.envMapIntensity.value=O.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=q1()),ls){if(At.setValue(B,"toneMappingExposure",T.toneMappingExposure),ke.needsLights&&Ag(xn,Rs),Me&&X.fog===!0&&ve.refreshFogUniforms(xn,Me),ve.refreshMaterialUniforms(xn,X,oe,Le,b.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Xt=y,cn=0;for(let Mi of b.state.lightProbeGridArray)Mi.texture!==null&&(Xt.textures[cn]=Mi.texture,Xt.min[cn]=Mi.boundingBox.min,Xt.max[cn]=Mi.boundingBox.max,Xt.resolution[cn]=Mi.resolution,Xt.intensity[cn]=Mi.intensity,cn++);for(let Mi in Xt)Xt[Mi].length=cn;xn.probesSH.value=Xt.textures,xn.probesMin.value=Xt.min,xn.probesMax.value=Xt.max,xn.probesResolution.value=Xt.resolution,xn.probesIntensity.value=Xt.intensity}Kr.upload(B,mf(ke),xn,rt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Kr.upload(B,mf(ke),xn,rt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&At.setValue(B,"center",Y.center),At.setValue(B,"modelViewMatrix",Y.modelViewMatrix),At.setValue(B,"normalMatrix",Y.normalMatrix),At.setValue(B,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Xt=X.uniformsGroups;for(let cn=0,Mi=Xt.length;cn<Mi;cn++){let vf=Xt[cn];Te.update(vf,An),Te.bind(vf,An)}}return An}function Ag(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Rg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,O,J){let X=Ke.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ke.get(A.texture).__webglTexture=O,Ke.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let J=Ke.get(A);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,J=0){Z=A,K=O,F=J;let X=null,Y=!1,Me=!1;if(A){let Se=Ke.get(A);if(Se.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(B.FRAMEBUFFER,Se.__webglFramebuffer),te.copy(A.viewport),le.copy(A.scissor),Ue=A.scissorTest,xe.viewport(te),xe.scissor(le),xe.setScissorTest(Ue),q=-1;return}else if(Se.__webglFramebuffer===void 0)rt.setupRenderTarget(A);else if(Se.__hasExternalTextures)rt.rebindTextures(A,Ke.get(A.texture).__webglTexture,Ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let it=A.depthTexture;if(Se.__boundDepthTexture!==it){if(it!==null&&Ke.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(A)}}let Pe=A.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);let Ye=Ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[O])?X=Ye[O][J]:X=Ye[O],Y=!0):A.samples>0&&rt.useMultisampledRTT(A)===!1?X=Ke.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?X=Ye[J]:X=Ye,te.copy(A.viewport),le.copy(A.scissor),Ue=A.scissorTest}else te.copy(De).multiplyScalar(oe).round(),le.copy(Je).multiplyScalar(oe).round(),Ue=tt;if(J!==0&&(X=I),xe.bindFramebuffer(B.FRAMEBUFFER,X)&&xe.drawBuffers(A,X),xe.viewport(te),xe.scissor(le),xe.setScissorTest(Ue),Y){let Se=Ke.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,J)}else if(Me){let Se=O;for(let Pe=0;Pe<A.textures.length;Pe++){let Ye=Ke.get(A.textures[Pe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pe,Ye.__webglTexture,J,Se)}}else if(A!==null&&J!==0){let Se=Ke.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,J)}q=-1};function xf(A){let O=Ke.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=zt.textureFormatReadable(A.format),O.__typeReadable=zt.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,J,X,Y,Me,Be,Se=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Ye=xe.getBoundFramebuffer(B.READ_FRAMEBUFFER);xe.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);try{let it=A.textures[Se],St=it.format,Ve=it.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let _t=xf(it);if(_t.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-X&&J>=0&&J<=A.height-Y&&B.readPixels(O,J,X,Y,pe.convert(St),pe.convert(Ve),Me)}finally{xe.bindFramebuffer(B.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,O,J,X,Y,Me,Be,Se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(O>=0&&O<=A.width-X&&J>=0&&J<=A.height-Y){let Ye=xe.getBoundFramebuffer(B.READ_FRAMEBUFFER);xe.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);let it=A.textures[Se],St=it.format,Ve=it.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let _t=xf(it);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(O,J,X,Y,pe.convert(St),pe.convert(Ve),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(B.READ_FRAMEBUFFER,Ye);let Gt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Yp(B,Gt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(jt),B.deleteSync(Gt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,J=0){let X=Math.pow(2,-J),Y=Math.floor(A.image.width*X),Me=Math.floor(A.image.height*X),Be=O!==null?O.x:0,Se=O!==null?O.y:0;rt.setTexture2D(A,0),xe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Be,Se,Y,Me),xe.unbindTexture()},this.copyTextureToTexture=function(A,O,J=null,X=null,Y=0,Me=0){let Be,Se,Pe,Ye,it,St,Ve,_t,jt,Gt=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(J!==null)Be=J.max.x-J.min.x,Se=J.max.y-J.min.y,Pe=J.isBox3?J.max.z-J.min.z:1,Ye=J.min.x,it=J.min.y,St=J.isBox3?J.min.z:0;else{let At=Math.pow(2,-Y);Be=Math.floor(A.width*At),Se=Math.floor(A.height*At),A.isDataArrayTexture?Pe=Gt.depth:A.isData3DTexture?Pe=Math.floor(Gt.depth*At):Pe=1,Ye=0,it=0,St=0}X!==null?(Ve=X.x,_t=X.y,jt=X.z):(Ve=0,_t=0,jt=0);let Ht=pe.convert(O.format),En=pe.convert(O.type),ke;O.isData3DTexture?(rt.setTexture3D(O,0),ke=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(rt.setTexture2DArray(O,0),ke=B.TEXTURE_2D_ARRAY):(rt.setTexture2D(O,0),ke=B.TEXTURE_2D),xe.activeTexture(B.TEXTURE0),xe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),xe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),xe.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Ln=xe.getParameter(B.UNPACK_ROW_LENGTH),It=xe.getParameter(B.UNPACK_IMAGE_HEIGHT),As=xe.getParameter(B.UNPACK_SKIP_PIXELS),An=xe.getParameter(B.UNPACK_SKIP_ROWS),Ho=xe.getParameter(B.UNPACK_SKIP_IMAGES);xe.pixelStorei(B.UNPACK_ROW_LENGTH,Gt.width),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Gt.height),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ye),xe.pixelStorei(B.UNPACK_SKIP_ROWS,it),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,St);let ls=A.isDataArrayTexture||A.isData3DTexture,Rs=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let At=Ke.get(A),xn=Ke.get(O),ui=Ke.get(At.__renderTarget),Xt=Ke.get(xn.__renderTarget);xe.bindFramebuffer(B.READ_FRAMEBUFFER,ui.__webglFramebuffer),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let cn=0;cn<Pe;cn++)ls&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.get(A).__webglTexture,Y,St+cn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.get(O).__webglTexture,Me,jt+cn)),B.blitFramebuffer(Ye,it,Ye+Be,it+Se,Ve,_t,Ve+Be,_t+Se,B.DEPTH_BUFFER_BIT,B.NEAREST);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Ke.has(A)){let At=Ke.get(A),xn=Ke.get(O);xe.bindFramebuffer(B.READ_FRAMEBUFFER,H),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,V);for(let ui=0;ui<Pe;ui++)ls?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,At.__webglTexture,Y,St+ui):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,At.__webglTexture,Y),Rs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xn.__webglTexture,Me,jt+ui):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xn.__webglTexture,Me),Y!==0?B.blitFramebuffer(Ye,it,Ye+Be,it+Se,Ve,_t,Ve+Be,_t+Se,B.COLOR_BUFFER_BIT,B.NEAREST):Rs?B.copyTexSubImage3D(ke,Me,Ve,_t,jt+ui,Ye,it,Be,Se):B.copyTexSubImage2D(ke,Me,Ve,_t,Ye,it,Be,Se);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Rs?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(ke,Me,Ve,_t,jt,Be,Se,Pe,Ht,En,Gt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(ke,Me,Ve,_t,jt,Gt.width,Gt.height,Pe,Ht,Gt.data):B.texSubImage3D(ke,Me,Ve,_t,jt,Be,Se,Pe,Ht,En,Gt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,Ve,_t,Be,Se,Ht,En,Gt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,Ve,_t,Gt.width,Gt.height,Ht,Gt.data):B.texSubImage2D(B.TEXTURE_2D,Me,Ve,_t,Be,Se,Ht,En,Gt);xe.pixelStorei(B.UNPACK_ROW_LENGTH,Ln),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,As),xe.pixelStorei(B.UNPACK_SKIP_ROWS,An),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,Ho),Me===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(ke),xe.unbindTexture()},this.initRenderTarget=function(A){Ke.get(A).__webglFramebuffer===void 0&&rt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?rt.setTextureCube(A,0):A.isData3DTexture?rt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?rt.setTexture2DArray(A,0):rt.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){K=0,F=0,Z=null,xe.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var L=U,bt=Un,ge=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Pt=(r,e,t)=>r+(e-r)*t,ot=(r,e,t)=>{let n=ge((t-r)/(e-r));return n*n*(3-2*n)},mt=(r,e)=>1-Math.exp(-r*e),k=(r=1,e)=>e===void 0?Math.random()*r:r+Math.random()*(e-r),Oe=(r=new L)=>{let e=k(-1,1),t=k(Math.PI*2),n=Math.sqrt(1-e*e);return r.set(n*Math.cos(t),e,n*Math.sin(t))},Et=15,Um=r=>Array.from({length:r},()=>new $e(0,-100,0,0)),yt={uTime:{value:0},uLP:{value:Um(4)},uLC:{value:Array.from({length:4},()=>new L)},uF:{value:Um(4)},uS:{value:new $e(0,-100,0,0)},uVoid:{value:new $e(0,0,0,0)},uSA:{value:0}},Jr=0;function Fm(){Jr=0;for(let r=0;r<4;r++)yt.uLC.value[r].set(0,0,0),yt.uF.value[r].set(0,-100,0,0)}function Kt(r,e,t,n,i){Jr>3||(yt.uLP.value[Jr].set(r.x,r.y,r.z,n),yt.uLC.value[Jr].set(e.r**2*t,e.g**2*t,e.b**2*t),yt.uF.value[Jr].set(r.x,r.y,r.z,i),Jr++)}var Fi=`
uniform vec4 uLP[4]; uniform vec3 uLC[4];
vec3 energyLight(vec3 wp, vec3 n){
  vec3 c = vec3(0.);
  for(int i=0;i<4;i++){
    vec3 d = uLP[i].xyz - wp; float l = length(d);
    float a = clamp(1. - l / max(uLP[i].w,.001), 0., 1.);
    c += uLC[i] * a * a * (.35 + .65 * max(dot(n, d/max(l,.001)), 0.));
  }
  return c;
}`,vn=`
float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`,is=new L(.45,.8,.4).normalize();function Bm(r){let e=new Ge(new si(400,32,20),new wt({side:fn,depthWrite:!1,uniforms:{uTime:yt.uTime,uSun:{value:is}},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; uniform float uTime; uniform vec3 uSun; ${vn}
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
    }`}));e.renderOrder=-10;let t=new Dt;r.add(t),e.frustumCulled=!1,t.add(e);let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d");i.fillStyle="#4b9a35",i.fillRect(0,0,512,512);for(let m=0;m<9e3;m++){i.fillStyle=`hsla(${k(88,122)},${k(42,62)}%,${k(24,46)}%,.35)`;let _=k(1,7),S=k(512),y=k(512);for(let M of[-512,0,512])for(let b of[-512,0,512])S+M<-8||S+M>520||y+b<-8||y+b>520||(i.beginPath(),i.ellipse(S+M,y+b,_,_*.5,m,0,7),i.fill())}let s=new ii(n);s.colorSpace=Lt,s.wrapS=s.wrapT=Ti,s.anisotropy=8;let a={value:[new $e,new $e]},l="uniform vec4 uCut[2]; float trench(vec2 p){ vec2 a=uCut[0].xy,b=uCut[0].zw-a; float t=clamp(dot(p-a,b)/max(dot(b,b),.001),0.,1.); return uCut[1].y*(1.-smoothstep(uCut[1].x*.86,uCut[1].x,length(p-a-b*t))); }",o={value:[0,1,2,3].map(()=>new $e(0,0,0,0))},c=new Ge(new Sn(Et*2,Et*2).rotateX(-Math.PI/2),new wt({uniforms:{...yt,map:{value:s},uB:o,uCut:a},vertexShader:"varying vec3 vW; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:`varying vec3 vW; uniform sampler2D map; uniform vec4 uB[4]; uniform vec4 uS; uniform float uSA; ${Fi} ${l}
    void main(){ vec3 c=texture2D(map,vW.xz*.22).rgb*.8+texture2D(map,vW.zx*.037).rgb*.3;
      for(int i=0;i<4;i++) c*=1.-uB[i].w*(1.-smoothstep(.15,1.,length(vW.xz-uB[i].xy)/max(uB[i].z,.01)));
      float cu=trench(vW.xz); c=mix(c,vec3(.13,.075,.04)*(.75+.5*c.g*2.),cu); c*=1.-.6*(smoothstep(.0,.5,cu)-smoothstep(.5,1.,cu));
      c+=(c*2.+.05)*energyLight(vW,vec3(0.,1.,0.));
      c*=1.+uSA*.7*exp(-pow((length(vW-uS.xyz)-uS.w)*2.2,2.));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));t.add(c);let h=new Ge(new Mn(Et*2,1.6,Et*2),new qt({color:7031343}));h.position.y=-.81,t.add(h);let u=[],d=[];for(let m=0;m<4;m++){let _=m*1.7+.3,S=Math.cos(m*2.4)*.07,y=Math.sin(m*2.4)*.07,M=u.length/3,b=Math.cos(_)*.013,v=Math.sin(_)*.013;u.push(S-b,0,y-v,S+b,0,y+v,S-b*.75,.55,y-v*.75,S+b*.75,.55,y+v*.75,S,1,y),d.push(M,M+1,M+2,M+1,M+3,M+2,M+2,M+3,M+4)}let f=1e4,p=new ji,x=new Float32Array(f*4);p.setAttribute("position",new et(u,3)),p.setIndex(d);for(let m=0;m<f;m++)x.set([k(-Et+.1,Et-.1),k(-Et+.1,Et-.1),k(6.28),k(.07,.17)],m*4);p.setAttribute("inst",new On(x,4)),p.instanceCount=f;let g=new Ge(p,new wt({side:Tt,uniforms:{...yt,uB:o,uCut:a},vertexShader:`attribute vec4 inst; uniform float uTime,uSA; uniform vec4 uF[4],uS,uVoid; uniform vec4 uB[4];
    varying vec3 vC; ${Fi} ${l}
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
      for(int i=0;i<4;i++) col*=1.-uB[i].w*.8*(1.-smoothstep(.15,1.,length(root.xz-uB[i].xy)/max(uB[i].z,.01)));
      vC=col+(col*2.5+.04)*energyLight(w,vec3(0.,1.,0.))*(.4+k);
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.);
      #include <colorspace_fragment>
    }`}));return g.frustumCulled=!1,t.add(g),{blobs:o.value,cut:a.value,out:t}}function km(r){let e=new Dt,t=Om(Y1),n=Om(K1);return n.visible=!1,e.add(t,n),e.position.set(3.9,0,.9),e.scale.setScalar(1.25),e.rotation.y=-.85,r.add(e),e.who=i=>{t.visible=i==="gojo",n.visible=!t.visible},e}var Y1=({head:r,line:e})=>{r("Hands","#d8b46a"),e("Grip: point.  Trigger: two fingers.  Both: fist.  None: palm."),r("Cursed Energy","#9fd0ff"),e("Press X and A together. Techniques need it."),r("Lapis Blue","#58b4ff"),e("Circle both hands. Grab it with grip, throw, let go."),r("Maximum Blue","#58b4ff"),e("Keep circling until it rings, push it out with both palms,"),e("circle 5 more seconds, then swipe a hand to send it."),r("Reversal Red","#ff6a5c"),e("Hold two fingers up until it bursts."),r("Maximum Red","#ff6a5c"),e("Right after Red, hold your open palm out in front."),r("Hollow Purple","#c58bff"),e("Hold both triggers with your hands pressed together."),e("When it forms, let go, aim, and pull a trigger to flick it."),e("Or finish the dummy with Maximum Blue, then hit the"),e("floating Blue with Maximum Red."),r("Infinite Void","#b9c8ff"),e("Press B by itself. Press B again to end it early."),r("Saw","#ff6a5c"),e("Lower an arm onto the blade. To grow it back, turn on"),e("Cursed Energy, then press B and Y together."),r("Close up","#d8b46a"),e("Hold the dummy with grip, hit it 3 times with a palm."),e("With Cursed Energy, a fist that connects has a 1 in 3"),e("chance of a Black Flash."),r("Change character","#9fd0ff"),e("Click either thumbstick.")},K1=({head:r,line:e})=>{r("Hands","#d8b46a"),e("Trigger: two fingers.  Grip: flat hand.  Both: fist."),r("Cursed Energy","#ff6a5c"),e("Press X and A together. Slashes and fire need it."),r("Dismantle","#ff6a5c"),e("Point two fingers ahead and hold them there."),r("Cleave","#ff6a5c"),e("Flick your two fingers. It cuts the way you flick,"),e("and takes off arms, legs and heads."),r("X slash","#ff6a5c"),e("Hold both grips and cross your hands in front of you."),r("Grab","#ff6a5c"),e("Grip someone by the head and pull to rip it off."),e("Grip the body to hold them, then hit with a palm."),r("Flame Arrow","#ffb45e"),e("1. Hold two fingers up on one hand."),e("2. Grab those fingers with the other hand (grip)."),e("3. Smash your hands together twice."),e("4. Hold grip, pull that hand back, and let go."),r("Punch","#d8b46a"),e("Your hits land harder than Gojo\u2019s. With Cursed Energy"),e("there is a 1 in 3 chance of a Black Flash."),r("Healing","#d8b46a"),e("Press B and Y together. 1.5 times faster than Gojo."),r("Change character","#9fd0ff"),e("Click either thumbstick.")};function Om(r){let n=document.createElement("canvas");n.width=1024,n.height=1815;let i=n.getContext("2d");i.fillStyle="#17202b",i.fillRect(0,0,1024,1815),i.strokeStyle="#d8b46a",i.lineWidth=10,i.strokeRect(14,14,996,1787);let s=22;r({head:(x,g)=>{s+=60,i.fillStyle=g,i.font="bold 46px sans-serif",i.fillText(x,56,s)},line:x=>{s+=44,i.fillStyle="#eef3f7",i.font="34px sans-serif",i.fillText(x,56,s)}});let o=new ii(n);o.colorSpace=Lt,o.anisotropy=8;let c=new Dt,h=1.6,u=h*1815/1024,d=new Ge(new Sn(h,u),new qt({map:o})),f=new qt({color:5913893}),p=new Ge(new Mn(h+.06,u+.06,.04),f);p.position.z=-.025,d.position.y=p.position.y=.45+u/2,c.add(d,p);for(let x of[-.65,.65]){let g=new Ge(new Mn(.07,.6,.07),f);g.position.set(x,.25,-.03),c.add(g)}return c}var $1=new Float64Array(1),Lw=new Int32Array($1.buffer);function cd(r,e){if(e===Ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===qr||e===vo){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)s.push(l);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===qr)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function zm(r){let e=new Map,t=new Map,n=r.clone();return Hm(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),l=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=l.map(function(o){return t.get(o)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Hm(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Hm(r.children[n],e.children[n],t)}var Yc=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new Kc(t,gt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kc(t,gt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pd(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Qi.extractUrlBase(e);a=Qi.resolveURL(c,this.path)}else a=Qi.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},o=new kr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},l={},o=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===qm){try{a[gt.KHR_BINARY_GLTF]=new Id(e)}catch(u){i&&i(u);return}s=JSON.parse(a[gt.KHR_BINARY_GLTF].content)}else s=JSON.parse(o.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Bd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case gt.KHR_MATERIALS_UNLIT:a[u]=new pd;break;case gt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ld(s,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:a[u]=new Nd;break;case gt.KHR_MESH_QUANTIZATION:a[u]=new Dd;break;default:d.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Z1(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Zt(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fd=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,o=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ue(16777215);o.color!==void 0&&h.setRGB(o.color[0],o.color[1],o.color[2],Dn);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new $s(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new so(h),c.distance=u;break;case"spot":c=new io(h),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Oi(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},pd=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return qt}extendParams(e,t,n){let i=[];e.color=new ue(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Dn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Lt))}return Promise.all(i)}},md=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},gd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(s,s)}return Promise.all(i)}},xd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},vd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_d=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},yd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Lt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Md=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Sd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(s[0],s[1],s[2],Dn),Promise.all(i)}},bd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},wd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(s[0],s[1],s[2],Dn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Lt)),Promise.all(i)}},Td=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Ed=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Ad=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Rd=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],l=i.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},Cd=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],l=i.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},Kc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){let o=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(l,o,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Pd=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ai.TRIANGLES&&c.mode!==ai.TRIANGLE_STRIP&&c.mode!==ai.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(h=>(o[c]=h,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new Xe,g=new U,m=new Un,_=new U(1,1,1),S=new ks(p.geometry,p.material,d);for(let M=0;M<d;M++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,M),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,M),o.SCALE&&_.fromBufferAttribute(o.SCALE,M),S.setMatrixAt(M,x.compose(g,m,_));let y=null;for(let M in o)if(M==="_COLOR_0"){let b=o[M];S.instanceColor=new On(b.array,b.itemSize,b.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(y===null){let v=S.geometry;y=new Ct,y.name=v.name;for(let w in v.attributes)y.setAttribute(w,v.attributes[w]);for(let w in v.morphAttributes)y.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let w of v.groups)y.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),S.geometry=y}let b=o[M];y.setAttribute(M,new On(b.array,b.itemSize,b.normalized))}en.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},qm="glTF",To=12,Vm={JSON:1313821514,BIN:5130562},Id=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,To),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-To,s=new DataView(e,To),a=0;for(;a<i;){let l=s.getUint32(a,!0);a+=4;let o=s.getUint32(a,!0);if(a+=4,o===Vm.JSON){let c=new Uint8Array(e,To+a,l);this.content=n.decode(c)}else if(o===Vm.BIN){let c=To+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ld=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},o={},c={};for(let h in a){let u=Fd[h]||h.toLowerCase();l[u]=a[h]}for(let h in e.attributes){let u=Fd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Qr[d.componentType];c[u]=f.name,o[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=o[p];g!==void 0&&(x.normalized=g)}u(f)},l,c,Dn,d)})})}},Nd=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Dd=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},$c=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,_=1-g,S=m-d+u;for(let y=0;y!==l;y++){let M=a[x+y+l],b=a[x+y+o]*h,v=a[p+y+l],w=a[p+y]*h;s[y]=_*M+S*b+g*v+m*w}return s}},J1=new Un,Ud=class extends $c{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return J1.fromArray(s).normalize().toArray(s),s}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gm={9728:Wt,9729:un,9984:Wr,9985:jl,9986:ho,9987:Li},Wm={33071:ei,33648:Sr,10497:Ti},hd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Q1={CUBICSPLINE:void 0,LINEAR:Fs,STEP:Us},ud={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function j1(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ws({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),r.DefaultMaterial}function er(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Oi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function eM(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],l=[],o=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;l.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;o.push(d)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function tM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nM(r){let e,t=r.extensions&&r.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dd(t.attributes):e=r.indices+":"+dd(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+dd(r.targets[n]);return e}function dd(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Od(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function iM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var sM=new Xe,Bd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Z1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,s=l.indexOf("Firefox")>-1,a=s?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new qs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ro(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return er(s,l,i),Oi(l,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let l=0,o=a.length;l<o;l++)e[a[l]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[c,h]of a.children.entries())s(h,l.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Qi.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=hd[i.type],l=Qr[i.componentType],o=i.normalized===!0,c=new l(i.count*a);return Promise.resolve(new Ft(c,a,o))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let l=a[0],o=hd[i.type],c=Qr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*o,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,S=t.cache.get(_);S||(x=new c(l,m*f,i.count*f/h),S=new Cr(x,f/h),t.cache.add(_,S)),g=new Pr(S,o,d%f/h,p)}else l===null?x=new c(i.count*o):x=new c(l,d,i.count*o),g=new Ft(x,o,p);if(i.sparse!==void 0){let m=hd.SCALAR,_=Qr[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,M=new _(a[1],S,i.sparse.count*m),b=new c(a[2],y,i.sparse.count*o);l!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,w=M.length;v<w;v++){let R=M[v];if(g.setX(R,b[v*o]),o>=2&&g.setY(R,b[v*o+1]),o>=3&&g.setZ(R,b[v*o+2]),o>=4&&g.setW(R,b[v*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],l=s.images[t],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Gm[d.magFilter]||un,h.minFilter=Gm[d.minFilter]||Li,h.wrapS=Wm[d.wrapS]||Ti,h.wrapT=Wm[d.wrapT]||Ti,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wt&&h.minFilter!==un,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],l=self.URL||self.webkitURL,o=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return o=l.createObjectURL(f),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(o).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new dn(g);m.needsUpdate=!0,f(m)}),t.load(Qi.resolveURL(d,s.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&l.revokeObjectURL(o),Oi(d,a),d.userData.mimeType=a.mimeType||iM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[gt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=s.associations.get(a);a=s.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),s.associations.set(a,o)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Dr,Fn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Nr,Fn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(i||s||a){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),s&&(o.vertexColors=!0),a&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return Ws}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,l={},o=s.extensions||{},c=[];if(o[gt.KHR_MATERIALS_UNLIT]){let u=i[gt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(l,s,t))}else{let u=s.pbrMetallicRoughness||{};if(l.color=new ue(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],Dn),l.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",u.baseColorTexture,Lt)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=Tt);let h=s.alphaMode||ud.OPAQUE;if(h===ud.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===ud.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==qt&&(c.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new ce(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;l.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==qt&&(c.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==qt){let u=s.emissiveFactor;l.emissive=new ue().setRGB(u[0],u[1],u[2],Dn)}return s.emissiveTexture!==void 0&&a!==qt&&c.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,Lt)),Promise.all(c).then(function(){let u=new a(l);return s.name&&(u.name=s.name),Oi(u,s),t.associations.set(u,{materials:e}),s.extensions&&er(i,u,s),u})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(l){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return Xm(o,l,t)})}let a=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],h=nM(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Xm(new Ct,c,t),c.mode===ai.TRIANGLE_STRIP?d=d.then(f=>cd(f,vo)):c.mode===ai.TRIANGLE_FAN&&(d=d.then(f=>cd(f,qr))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,l=[];for(let o=0,c=a.length;o<c;o++){let h=a[o].material===void 0?j1(this.cache):this.getDependency("material",a[o].material);l.push(h)}return l.push(t.loadGeometries(a)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),h=o[o.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,_=c[f];if(g.mode===ai.TRIANGLES||g.mode===ai.TRIANGLE_STRIP||g.mode===ai.TRIANGLE_FAN||g.mode===void 0){let S=s.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&y?new qi(x,_):new Ge(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ai.LINES)m=new Ua(x,_);else if(g.mode===ai.LINE_STRIP)m=new zs(x,_);else if(g.mode===ai.LINE_LOOP)m=new Fa(x,_);else if(g.mode===ai.POINTS)m=new Oa(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&tM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Oi(m,s),g.extensions&&er(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&er(i,u[0],s),u[0];let d=new Dt;s.extensions&&er(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(Bc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ks(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,l=[],o=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){l.push(u);let d=new Xe;s!==null&&d.fromArray(s.array,c*16),o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Da(l,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],l=[],o=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",_)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let S=0,y=d.length;S<y;S++){let M=d[S],b=f[S],v=p[S],w=x[S],R=g[S];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let T=n._createAnimationTracks(M,b,v,w,R);if(T)for(let P=0;P<T.length;P++)m.push(T[P])}let _=new eo(s,void 0,m);return Oi(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,c=i.weights.length;o<c;o++)l.morphTargetInfluences[o]=i.weights[o]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],l=i.children||[];for(let c=0,h=l.length;c<h;c++)a.push(n.getDependency("node",l[c]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),o]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,sM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new U().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",l=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),s.camera!==void 0&&l.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let h;if(s.isBone===!0?h=new Ir:c.length>1?h=new Dt:c.length===1?h=c[0]:h=new en,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Oi(h,s),s.extensions&&er(n,h,s),s.matrix!==void 0){let u=new Xe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Dt;n.name&&(s.name=i.createUniqueName(n.name)),Oi(s,n),n.extensions&&er(t,s,n);let a=n.nodes||[],l=[];for(let o=0,c=a.length;o<c;o++)l.push(i.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let h=0,u=o.length;h<u;h++){let d=o[h];d.parent!==null?s.add(zm(d)):s.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Fn||d instanceof dn)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],l=e.name?e.name:e.uuid,o=[];function c(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}Ms[s.path]===Ms.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let h;switch(Ms[s.path]){case Ms.weights:h=$i;break;case Ms.rotation:h=Zi;break;case Ms.translation:case Ms.scale:h=gs;break;default:n.itemSize===1?h=$i:h=gs;break}let u=i.interpolation!==void 0?Q1[i.interpolation]:Fs,d=this._getArrayFromAccessor(n);for(let f=0,p=o.length;f<p;f++){let x=new h(o[f]+"."+Ms[s.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Od(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Zi?Ud:$c;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function rM(r,e,t){let n=e.attributes,i=new $n;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(i.set(new U(o[0],o[1],o[2]),new U(c[0],c[1],c[2])),l.normalized){let h=Od(Qr[l.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let l=new U,o=new U;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Od(Qr[d.componentType]);o.multiplyScalar(x)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}r.boundingBox=i;let a=new zn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Xm(r,e,t){let n=e.attributes,i=[];function s(a,l){return t.getDependency("accessor",a).then(function(o){r.setAttribute(l,o)})}for(let a in n){let l=Fd[a]||a.toLowerCase();l in r.attributes||i.push(s(n[a],l))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(l){r.setIndex(l)});i.push(a)}return pt.workingColorSpace!==Dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Oi(r,e),rM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?eM(r,e.targets,t):r})}var aM=.085,Zc=-4.5,oM=`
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
}`,lM="uniform float uMirrorX; attribute float arm,skinp; varying vec2 vUv; varying vec3 vN,vW,vP; varying vec2 vA; void main(){ vA=vec2(arm,skinp); vP=position; vUv=uv; vN=mat3(modelMatrix)*normal; vec3 w=(modelMatrix*vec4(position,1.)).xyz; vW=w; if(uMirrorX>-90.) w.x=2.*uMirrorX-w.x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",cM=`
uniform sampler2D map,shade; uniform vec3 uSun,uCam,uAura,uTone; uniform float uMirrorX,uKeep; uniform vec4 uArm[2],uVoid,uWound[16],uWoundD[16]; varying vec2 vUv; varying vec3 vN,vW,vP; varying vec2 vA; ${Fi} ${vn}
void main(){
  // arms can be missing past a point: uArm = skin edge, cloth edge, glow of regrowth, on + bloodstain
  float ta=abs(vA.x),grow=0.,wet=0.;
  if(uKeep>0.){ if(ta<uKeep) discard; wet=exp(-(ta-uKeep)*30.); }
  else if(ta>.001){ vec4 A=vA.x>0.?uArm[1]:uArm[0]; if(A.w>.5){ float e=(vA.y>.5?A.x:A.y)+(n3(vP*150.)-.5)*(.003+A.z*.02)-ta; if(e<0.) discard; grow=exp(-e*42.)*A.z; wet=exp(-e*26.)*(A.w-1.); } }
  vec3 n=normalize(vN); vec3 cam=uCam; if(uMirrorX>-90.) cam.x=2.*uMirrorX-cam.x;
  vec3 v=normalize(cam-vW); if(dot(n,v)<0.) n=-n;
  float l=smoothstep(.02,.12,dot(n,uSun));
  vec3 c=mix(texture2D(shade,vUv).rgb*vec3(.86,.9,1.05),texture2D(map,vUv).rgb,l);
  #ifdef WOUNDS
  // slashes: a dark red slit with a raw edge, closing under blue light as it heals
  for(int i=0;i<16;i++){ float w=uWoundD[i].w; if(w<=0.) continue; vec3 q=vP-uWound[i].xyz; if(dot(q,q)>.05) continue; vec3 d=uWoundD[i].xyz; float x=dot(q,d); vec3 s=q-d*x; float y=length(s)*(1.+.25*sin(x*140.)), L=uWound[i].w, k=1.-abs(x)/L; if(k<=0.) continue; float e=.0088*sqrt(k)*min(w,1.)-y;
    c=mix(c,vec3(.85,.62,.55),smoothstep(-.0028,-.0012,e)*.6); c=mix(c,vec3(.50,.004,.014)*(.6+.4*l),smoothstep(-.0015,.0005,e)); c=mix(c,vec3(.13,.0,.006),smoothstep(.003,.006,e)); grow+=(1.-min(w,1.))*smoothstep(-.02,.0,e)*.9*step(.02,w); }
  #endif
  if(wet>.01) c=mix(c,vec3(.30,.004,.012)*(.6+.4*l),smoothstep(.3,.5,wet+(n3(vP*70.)-.5)*.5));
  float rim=pow(1.-max(dot(n,v),0.),3.); float vd=uVoid.w*step(length(vW.xz-uVoid.xy),uVoid.z); c*=mix(vec3(1.),vec3(.62,.66,1.),vd); c+=vec3(.45,.6,1.)*rim*vd*.55;
  c+=vec3(.55,.7,.9)*rim*.16*(.4+l);
  vec3 e=energyLight(vW,n); c+=(c*1.6+.09)*e+e*rim*.5+uAura*rim+(uTone*1.5+vec3(.7)*grow)*grow;
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;function hM(r,e,t,n){let i=Math.abs(e);if(/Top/.test(r)){let s=i<.3?ot(1.16,.92,t)*.95:0,a=i>.2&&i<.55?Math.sin(ge((i-.2)/.32)*Math.PI)*.4:0,l=i<.25&&t>1.1&&t<1.42?.2:0;return Math.max(s,a,l)}return/Bottom/.test(r)?.75*ot(.95,.5,t)*ot(.03,.2,t):/Hair/.test(r)?.55*ot(.09,.2,Math.hypot(e,t-1.72,n)):0}function uM(r){let e=r.attributes.position,t=r.attributes.normal,n=new Map,i=new Float32Array(e.count*3),s=a=>`${Math.round(e.getX(a)*2e3)},${Math.round(e.getY(a)*2e3)},${Math.round(e.getZ(a)*2e3)}`;for(let a=0;a<e.count;a++){let l=s(a),o=n.get(l)||new L;o.x+=t.getX(a),o.y+=t.getY(a),o.z+=t.getZ(a),n.set(l,o)}for(let a=0;a<e.count;a++){let l=n.get(s(a)),o=l.length()||1;i.set(o<.05?[0,0,0]:[l.x/o,l.y/o,l.z/o],a*3)}return new Ft(i,3)}var Ym={open:{t:[.05,.1],f:[[.22,.3,.05],[.28,.34,0],[.34,.4,-.04],[.38,.46,-.1]]},point:{t:[.28,.95],f:[[-.13,-.12,0],[1.42,1.65,0],[1.46,1.65,0],[1.46,1.6,0]]},cross:{t:[.42,1],f:[[.06,.1,-.2],[-.16,-.02,.2],[1.46,1.65,0],[1.46,1.6,0]]},two:{t:[.28,1],f:[[-.13,-.13,-.03],[-.14,-.13,.03],[1.46,1.65,0],[1.46,1.6,0]]},fist:{t:[.3,.9],f:[[1.36,1.7,0],[1.42,1.7,0],[1.46,1.65,0],[1.46,1.6,0]]},grab:{t:[-.1,.25],f:[[.42,.55,.12],[.46,.6,.02],[.5,.62,-.08],[.55,.66,-.18]]},palm:{t:[-.35,-.1],f:[[-.16,-.12,.16],[-.16,-.12,.04],[-.14,-.1,-.08],[-.12,-.08,-.2]]},flat:{t:[.32,.35],f:[[-.13,-.12,-.03],[-.14,-.12,0],[-.13,-.1,.02],[-.12,-.08,.05]]},pray:{t:[.05,.05],f:[[-.14,-.12,0],[-.15,-.12,0],[-.14,-.1,0],[-.12,-.08,0]]},flick:{t:[.42,.55],f:[[.3,.45,.06],[1.02,1.42,0],[.5,.6,-.05],[.36,.45,-.14]]},flicked:{t:[-.05,.1],f:[[.12,.2,.1],[-.24,-.16,0],[.3,.4,-.06],[.24,.3,-.16]]},cup:{t:[-.05,.2],f:[[.18,.3,.12],[.22,.34,.03],[.28,.38,-.07],[.34,.42,-.18]]}},Hw=new Xe,dM=new Xe,Jc=new L,Km=new L,jc=new L,Ss=new L,kd=new L,Eo=new bt,$m=new bt;function Qc(r,e,t){return Jc.copy(r).normalize(),jc.crossVectors(Jc,e).normalize(),Km.crossVectors(jc,Jc),t.setFromRotationMatrix(dM.makeBasis(Jc,Km,jc))}var fM={gojo:{file:"gojo",eye:new L(0,1.735,-.125),curl:0,name:"gojo",heal:1,bare:!1,shade:r=>r,energy:[.015,.07,.2],tone:[.12,.5,1]},sukuna:{file:"sukuna",eye:new L(0,1.735,-.062),curl:.22,name:"sukuna",heal:1.5,bare:!0,shade:r=>"S"+r,energy:[.17,.008,.012],tone:[1,.12,.07]}},jr=class r{static async load(e,t="gojo",n={}){let i=fM[t],s=new qs,a=d=>s.loadAsync(`assets/shade_${i.shade(d)}.png`).then(f=>(f.flipY=!1,f.colorSpace=Lt,f)),[l,o,c,h,u]=await Promise.all([new Yc().loadAsync(`assets/${i.file}.glb`),...["Accessory","Bottom","Hair","Top"].map(a)]);return new r(e,l.scene,{Accessory:o,Bottom:c,Hair:h,Top:u,Shoe:c},i,n)}constructor(e,t,n,i,s){this.look=i,this.eye=i.eye,this.opt=s,this.scene=e,this.root=t,e.add(t),t.updateMatrixWorld(!0),this.bones={},this.rest={},this.head=[],this.mirror=[],this.uni={uSwing:{value:new L},uFlutter:{value:0},uLift:{value:0},uCam:{value:new L},uAura:{value:new L},uTone:{value:new L(...i.tone)},uSun:{value:is},uArm:{value:[new $e(9,9,0,0),new $e(9,9,0,0)]},uLeg:{value:[new $e(9,9,0,0),new $e(9,9,0,0)]},uKeep:{value:0},uWound:{value:Array.from({length:16},()=>new $e(0,-9,0,0))},uWoundD:{value:Array.from({length:16},()=>new $e(1,0,0,0))}},this.mirrorX=Zc;let a=[];t.traverse(l=>{l.isBone&&(this.bones[l.name]=l,this.rest[l.name]={p:l.getWorldPosition(new L),q:l.getWorldQuaternion(new bt),l:l.quaternion.clone()}),l.isSkinnedMesh&&a.push(l)});for(let l of a){let o=l.material,c=Object.keys(n).find(g=>o.name.includes(g)),h=/Shoe/.test(l.name+l.parent.name+o.name),u=h||/Bottom/.test(o.name),d=l.geometry.attributes.position,f=new Float32Array(d.count);for(let g=0;g<d.count;g++)f[g]=h||/Suk_Top/.test(o.name)?0:hM(o.name,d.getX(g),d.getY(g),d.getZ(g));l.geometry.setAttribute("cloth",new Ft(f,1)),l.geometry.setAttribute("soft",uM(l.geometry)),/Top/.test(o.name)&&this._arms(l,o),u&&(this._legs(l),(this.legs||=[]).push(l));let p=(g,m)=>new wt({defines:s.wounds?{WOUNDS:1}:{},vertexShader:oM,fragmentShader:cM,side:Tt,...m,uniforms:{...yt,...this.uni,map:{value:o.map},shade:{value:n[c]},uArm:u?this.uni.uLeg:this.uni.uArm,uMirrorX:{value:g}}});if(l.userData.loose=(g,m)=>{let _=p(m?Zc:-100,m?{stencilWrite:!0,stencilRef:1,stencilFunc:Yr}:{});return _.vertexShader=lM,_.uniforms.uKeep={value:g},_},l.material=p(-100),l.frustumCulled=!1,/Accessory|Hair/.test(o.name)&&this.head.push(l),s.plain)continue;let x=new qi(l.geometry,p(Zc,{stencilWrite:!0,stencilRef:1,stencilFunc:Yr}));x.bind(l.skeleton,l.bindMatrix),x.frustumCulled=!1,x.renderOrder=6,x.matrixAutoUpdate=!1,e.add(x),this.mirror.push(x)}s.frame&&this._buildMirror(e),this.scale=1,this.yaw=0,this.hips=new L,this.lastHips=null,this.vel=new L,this.swing=new L,this.swingV=new L,this.time=0,this.feet=["Left","Right"].map(l=>({pos:this.rest[`bone_${l}Ankle`].p.clone(),yaw:0,t:1,from:new L,fromYaw:0,dur:.22})),this.fingers=[0,1].map(()=>Array.from({length:14},()=>({x:0,v:0}))),this.palm=[new L,new L],this.tip=[new L,new L],this.fdir=[new L,new L],this._handBasis()}_arms(e,t){this.top=e;let n=e.geometry,i=n.attributes.position,s=i.count,a=new Float32Array(s),l=new Float32Array(s),o=e.skeleton.bones.map(T=>T.name),c=n.attributes.skinIndex,h=n.attributes.skinWeight;["Left","Right"].forEach((T,P)=>{let D=this.rest[`bone_${T}Arm`].p,I=this.rest[`bone_${T}Hand`].p.clone().sub(D),H=I.length()/.518,V=o.map(F=>new RegExp(`^bone_${T}(Arm|ForeArm|Hand|_Finger|_Weapon)`).test(F)),K=o.map(F=>new RegExp(`^bone_${T}(Hand|_Finger|_Weapon)`).test(F));I.normalize();for(let F=0;F<s;F++){let Z=0;for(let q=0;q<4;q++)V[c.getComponent(F,q)]&&(Z+=h.getComponent(F,q));Z>.3&&(a[F]=(P?1:-1)*Math.max(.0011,Ss.fromBufferAttribute(i,F).sub(D).dot(I)/H)*ot(.3,.6,Z))}});let u=Int32Array.from({length:s},(T,P)=>P),d=T=>{for(;u[T]!==T;)T=u[T]=u[u[T]];return T},f=new Map,p=n.index;for(let T=0;T<s;T++){let P=[i.getX(T),i.getY(T),i.getZ(T)].map(D=>Math.round(D*5e3)).join();f.has(P)?u[d(T)]=d(f.get(P)):f.set(P,T)}for(let T=0;T<p.count;T+=3){let P=d(p.getX(T));u[d(p.getX(T+1))]=P,u[d(p.getX(T+2))]=P}let x=0,g=0;for(let T=0;T<s;T++)a[T]<a[x]&&(x=T),a[T]>a[g]&&(g=T);let m=d(x),_=d(g),S=[0,0,0],y=0,M=t.map.image,b=document.createElement("canvas");b.width=b.height=128;let v=b.getContext("2d",{willReadFrequently:!0});v.drawImage(M,0,0,128,128);let w=v.getImageData(0,0,128,128).data,R=n.attributes.uv;for(let T=0;T<s;T++)if(d(T)===m||d(T)===_){if(l[T]=1,Math.abs(a[T])<.3)continue;let P=(ge(Math.floor(R.getY(T)*128),0,127)*128+ge(Math.floor(R.getX(T)*128),0,127))*4;for(let D=0;D<3;D++)S[D]+=w[P+D];y++}this.skinTone=new ue().setRGB(...S.map(T=>T/y/255),Lt),n.setAttribute("arm",new Ft(a,1)),n.setAttribute("skinp",new Ft(l,1))}_legs(e){let t=e.geometry,n=t.attributes.position,i=n.count,s=new Float32Array(i),a=e.skeleton.bones.map(c=>c.name),l=t.attributes.skinIndex,o=t.attributes.skinWeight;["Left","Right"].forEach((c,h)=>{let u=this.rest[`bone_${c}LegUpper`].p,d=this.rest[`bone_${c}Ankle`].p.clone().sub(u),f=d.length()/.518,p=a.map(x=>new RegExp(`^bone_${c}(LegUpper|Leg|Ankle|Toe)`).test(x));d.normalize();for(let x=0;x<i;x++){let g=0;for(let m=0;m<4;m++)p[l.getComponent(x,m)]&&(g+=o.getComponent(x,m));g>.3&&(s[x]=(h?1:-1)*Math.max(.0011,Ss.fromBufferAttribute(n,x).sub(u).dot(d)/f)*ot(.3,.6,g))}}),t.setAttribute("arm",new Ft(s,1))}visible(e){this.root.visible=e;for(let t of this.mirror)t.visible=e}_buildMirror(e){let i=new Dt;i.position.set(Zc,2.5/2+.05,2.2),i.rotation.y=Math.PI/2;let s=new Ge(new Sn(2.4,2.5),new qt({colorWrite:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilZPass:Bu}));s.renderOrder=5;let a=new Ge(new Sn(2.4,2.5),new qt({color:12575999,transparent:!0,opacity:.1,depthWrite:!1}));a.renderOrder=8,a.position.z=.005,i.add(s,a);let l=new qt({color:13214298});for(let[o,c,h,u]of[[2.4+.2,.1,0,2.5/2+.05],[2.4+.2,.1,0,-2.5/2-.05],[.1,2.5,-2.4/2-.05,0],[.1,2.5,2.4/2+.05,0]]){let d=new Ge(new Mn(o,c,.08),l);d.position.set(h,u,0),i.add(d)}e.add(i),this.mirrorG=i}_handBasis(){this.hand=["Left","Right"].map((e,t)=>{let n=p=>this.rest[`bone_${e}${p}`].p,i=p=>this.rest[`bone_${e}_Finger${p}`],s=i("21").p.clone().sub(n("Hand")).normalize(),a=i("11").p.clone().sub(i("41").p).normalize();a.addScaledVector(s,-a.dot(s)).normalize();let l=t===0?new L().crossVectors(s,a):new L().crossVectors(a,s),o=Qc(s,a,new bt).invert(),c=new L().crossVectors(s,l).normalize(),h=(p,x)=>x.clone().applyQuaternion(i(p).q.clone().invert()).normalize(),u=i("02").p.clone().sub(i("01").p).normalize(),d=new L().crossVectors(u,l.clone().addScaledVector(a,-.75).addScaledVector(s,.35).normalize()).normalize(),f=[1,2,3,4].map(p=>({a:`bone_${e}_Finger${p}1`,b:`bone_${e}_Finger${p}2`,ca:h(p+"1",c),cb:h(p+"2",c),sp:h(p+"1",l.clone().multiplyScalar(t===0?1:-1))}));return{s:e,f:s,t:a,palm:l,inv:o,fr:f,th:{a:`bone_${e}_Finger01`,b:`bone_${e}_Finger02`,ca:h("01",d),cb:h("02",new L().crossVectors(l,a.clone().negate()).addScaledVector(d,.45).normalize())}}})}fit(e){this.eyeH=e,this.scale=ge(e/this.eye.y,.62,1.2),this.root.scale.setScalar(this.scale)}setWorld(e,t,n){let i=this.bones[e];n&&i.position.copy(i.parent.worldToLocal(kd.copy(n))),i.quaternion.copy(i.parent.getWorldQuaternion($m).invert().multiply(t)),i.updateMatrixWorld(!0)}limb(e,t,n,i,s,a,l,o){let c=this.rest,h=this.scale,u=c[e].p,d=c[t].p,f=c[n].p,p=this.bones[e].getWorldPosition(new L),x=u.distanceTo(d)*h,g=d.distanceTo(f)*h,m=i.clone().sub(p),_=m.length()||.001;m.divideScalar(_);let S=ge(_,Math.abs(x-g)+.01,(x+g)*.999),y=ge((x*x+S*S-g*g)/(2*x*S),-1,1),M=s.clone().addScaledVector(m,-s.dot(m)).normalize(),b=p.clone().addScaledVector(m,y*x).addScaledVector(M,Math.sqrt(1-y*y)*x),v=p.clone().addScaledVector(m,S),w=b.clone().sub(p),R=v.sub(b),T=new L().crossVectors(m,M),P=f.clone().sub(u).normalize(),D=new L().crossVectors(P,a).normalize(),I=(F,Z)=>Qc(Z,new L().crossVectors(T,Z),new bt).multiply(Qc(F,new L().crossVectors(D,F),new bt).invert()),H=I(d.clone().sub(u),w),V=f.clone().sub(d),K=I(V,R);if(this.setWorld(e,H.clone().multiply(c[e].q)),o){let F=o.clone().multiply(K.clone().invert());F.w<0&&F.set(-F.x,-F.y,-F.z,-F.w);let Z=R.clone().normalize(),q=2*Math.atan2(F.x*Z.x+F.y*Z.y+F.z*Z.z,F.w);K.premultiply(Eo.setFromAxisAngle(Z,ge(q,-2.4,2.4)*.5))}this.setWorld(t,K.clone().multiply(c[t].q))}poseFingers(e,t,n){let i=Ym[t.pose]||Ym.open,s=this.hand[e],a=this.fingers[e],l=t.charge||0,o=[...i.t,...i.f.flat()];for(let h=0;h<14;h++){let u=a[h],d=h<2?0:1+Math.floor((h-2)/3),f=o[h];h>1&&(h-2)%3<2&&(f-=this.look.curl*((h-2)%3?.6:1)*(o[h]>1?.3:1)),f+=Math.sin(this.time*1.3+h*1.9+e*2)*.022,l>0&&(f+=Math.sin(this.time*47+h*2.3)*.035*l*l),t.pose==="cup"&&(f+=Math.sin(this.time*7-d*.9)*.1*(h%3===2?1:.4));let p=26-d*3.2,x=Math.min(n,1/45);u.v+=((f-u.x)*p*p-u.v*1.5*p)*x,u.x+=u.v*x}let c=(h,u)=>this.bones[h].quaternion.copy(this.rest[h].l).multiply(u);c(s.th.a,Eo.setFromAxisAngle(s.th.ca,a[0].x)),c(s.th.b,Eo.setFromAxisAngle(s.th.cb,a[1].x)),s.fr.forEach((h,u)=>{let d=2+u*3;c(h.a,Eo.setFromAxisAngle(h.sp,a[d+2].x).multiply($m.setFromAxisAngle(h.ca,a[d].x))),c(h.b,Eo.setFromAxisAngle(h.cb,a[d+1].x))}),this.bones[`bone_${s.s}Hand`].updateMatrixWorld(!0)}update(e,t,n,i){this.time+=e;let s=this.scale,{head:a}=t,l=new L(0,0,-1).applyQuaternion(a.q),o=Math.asin(ge(l.y,-1,1));Math.abs(l.y)>.9&&l.set(0,Math.sign(l.y)*-1,0).applyQuaternion(a.q).setY(0);let c=Math.atan2(-l.x,-l.z),h=R=>Math.atan2(Math.sin(R),Math.cos(R)),u=h(c-this.yaw);Math.abs(u)>1.6&&(this.yaw+=u-Math.sign(u)*1.6),this.yaw+=h(c-this.yaw)*mt(3+Math.abs(u)*5,e);let d=new bt().setFromAxisAngle(new L(0,1,0),this.yaw),f=this.rest.bone_Neck.p,p=this.rest.bone_Hips.p,x=a.q.clone(),g=f.clone().sub(this.eye).multiplyScalar(s).applyQuaternion(x).add(a.p),m=ge(1-g.y/(f.y*s),0,.8),_=ge(m*1.5+Math.max(0,-o-.5)*.25,0,1.1)+Math.sin(this.time*1.7)*.006,S=d.clone().multiply(new bt().setFromAxisAngle(new L(1,0,0),-_)),y=S.clone().multiply(new bt().setFromAxisAngle(new L(0,1,0),ge(h(c-this.yaw),-.6,.6)*.4));this.hips.copy(g).sub(f.clone().sub(p).multiplyScalar(s).applyQuaternion(S)),this.lastHips?this.vel.lerp(Ss.copy(this.hips).sub(this.lastHips).divideScalar(Math.max(e,.001)).clampLength(0,8),mt(12,e)):this.lastHips=new L,this.lastHips.distanceTo(this.hips)>1.2&&(this.feet.forEach(R=>{R.t=1,R.pos.copy(this.hips)}),this.vel.set(0,0,0)),this.lastHips.copy(this.hips),this.setWorld("bone_Hips",d.clone().multiply(new bt().setFromAxisAngle(new L(1,0,0),-_*.5)).multiply(this.rest.bone_Hips.q),this.hips);let M=this.rest.bone_Spine.p.clone().sub(p).multiplyScalar(s).applyQuaternion(S).add(this.hips);this.setWorld("bone_Spine",S.clone().multiply(this.rest.bone_Spine.q),M),this.setWorld("bone_Spine1",y.clone().multiply(this.rest.bone_Spine1.q)),this.setWorld("bone_Neck",y.clone().slerp(x,.5).multiply(this.rest.bone_Neck.q),g),this.setWorld("bone_Head",x.clone().multiply(this.rest.bone_Head.q)),t.hands.forEach((R,T)=>{let P=this.hand[T],D=T===0?-1:1,I=new L(0,-1,0).applyQuaternion(R.q),H=new L(0,0,-1).applyQuaternion(R.q),V=(R.charge||0)**2*.0035,F=R.p.clone().add(Ss.set(Math.sin(this.time*71),Math.sin(this.time*83),Math.sin(this.time*67)).multiplyScalar(V)).addScaledVector(I,-aM*s),Z=Qc(I,H,new bt).multiply(P.inv),q=this.rest[`bone_${P.s}Arm`].p.clone().sub(f).multiplyScalar(s).applyQuaternion(y).add(g),z=ge((F.y-q.y)/(.5*s)+.2,0,1),te=new bt().setFromAxisAngle(new L(0,0,1),D*z*.32);this.setWorld(`bone_${P.s}Clav`,y.clone().multiply(te).multiply(this.rest[`bone_${P.s}Clav`].q));let le=new L(D*.45,-.75,.55).applyQuaternion(y);this.limb(`bone_${P.s}Arm`,`bone_${P.s}ForeArm`,`bone_${P.s}Hand`,F,le,new L(0,0,1),y,Z),this.setWorld(`bone_${P.s}Hand`,Z.clone().multiply(this.rest[`bone_${P.s}Hand`].q),F),this.poseFingers(T,R,e);let Ue=T===0?1:-1;this.palm[T].set(Ue*.075,-.02,0).multiplyScalar(s).applyQuaternion(R.q).add(R.p),this.fdir[T].copy(I);let G=be=>this.bones[`bone_${P.s}_Finger${be}`],he=G("11").getWorldPosition(Ss).add(G("21").getWorldPosition(kd)).multiplyScalar(.5).clone();this.tip[T].copy(G("12").getWorldPosition(Ss)).add(G("22").getWorldPosition(kd)).multiplyScalar(.5),this.tip[T].addScaledVector(he.sub(this.tip[T]),-1.15)});let b=Math.hypot(this.vel.x,this.vel.z);this.feet.forEach((R,T)=>{let P=T===0?"Left":"Right",D=T===0?-1:1,I=this.rest[`bone_${P}Ankle`].p,H=new L(I.x*.92,0,I.z*.5).multiplyScalar(s).applyQuaternion(d).add(Ss.set(this.hips.x,0,this.hips.z));H.x+=this.vel.x*.13,H.z+=this.vel.z*.13;let V=this.feet[1-T],K=Math.hypot(H.x-R.pos.x,H.z-R.pos.z),F=Math.abs(h(this.yaw-R.yaw));R.t>=1&&V.t>=.5&&(K>Pt(.16,.3,ge(b/3))||F>.6)&&(R.t=0,R.from.copy(R.pos),R.fromYaw=R.yaw,R.dur=Pt(.3,.17,ge(b/3)));let Z=0;if(R.t<1){R.t=Math.min(1,R.t+e/R.dur);let le=ot(0,1,R.t);R.pos.lerpVectors(R.from,H,le),R.yaw=R.fromYaw+h(this.yaw-R.fromYaw)*le,Z=Math.sin(R.t*Math.PI)}let z=new bt().setFromAxisAngle(new L(0,1,0),R.yaw-D*.12).clone().multiply(new bt().setFromAxisAngle(new L(1,0,0),-Z*.35)),te=new L(R.pos.x,(I.y+Z*.11)*s,R.pos.z);this.limb(`bone_${P}LegUpper`,`bone_${P}Leg`,`bone_${P}Ankle`,te,new L(D*.18,0,-1).applyQuaternion(d),new L(0,0,-1),d),this.setWorld(`bone_${P}Ankle`,z.multiply(this.rest[`bone_${P}Ankle`].q),te)});let v=Ss.copy(this.vel).multiplyScalar(-.035).clampLength(0,.1);v.y*=.5;let w=Math.min(e,1/45);this.swingV.addScaledVector(jc.copy(v).sub(this.swing),130*w).multiplyScalar(Math.exp(-7*w)),this.swing.addScaledVector(this.swingV,w),this.uni.uSwing.value.copy(this.swing),this.uni.uFlutter.value=Pt(this.uni.uFlutter.value,ge(n.flutter+b*.18),mt(6,e)),this.uni.uLift.value=Pt(this.uni.uLift.value,n.lift,mt(5,e)),this.uni.uAura.value.lerp(n.aura,mt(8,e)),this.uni.uCam.value.copy(i),this.root.updateMatrixWorld(!0)}showHead(e){for(let t of this.head)t.visible=e}};var Zm={head:[0,1.66,0],neck:[0,1.43,0],pel:[0,.93,0],shL:[-.21,1.38,0],shR:[.21,1.38,0],elL:[-.46,1.3,.02],elR:[.46,1.3,.02],haL:[-.7,1.24,.05],haR:[.7,1.24,.05],hiL:[-.12,.9,0],hiR:[.12,.9,0],knL:[-.15,.5,.03],knR:[.15,.5,.03],ftL:[-.17,.08,0],ftR:[.17,.08,0],bk:[0,1.15,-.13]},pM={head:.15,neck:.1,pel:.14,bk:.06,shL:.1,shR:.1,hiL:.1,hiR:.1},mM=`head-neck head-shL head-shR neck-shL neck-shR shL-shR neck-pel shL-hiL shR-hiR shL-hiR shR-hiL shL-pel shR-pel hiL-hiR hiL-pel hiR-pel
 bk-neck bk-pel bk-shL bk-shR bk-hiL bk-hiR head-bk shL-elL elL-haL shR-elR elR-haR hiL-knL knL-ftL hiR-knR knR-ftR`.split(/\s+/),gM=[["head","pel",.55],["hiL","ftL",.45],["hiR","ftR",.45],["shL","haL",.25],["shR","haR",.25],["knL","knR",.16],["ftL","ftR",.18]],nr=Object.keys(Zm),lt=Object.fromEntries(nr.map((r,e)=>[r,e]));function zd(r){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t.fillStyle="#c9a66b",t.fillRect(0,0,256,256);for(let i=0;i<256;i+=4)t.fillStyle=`rgba(90,60,25,${k(.05,.22)})`,t.fillRect(0,i,256,1.5),t.fillStyle=`rgba(255,235,180,${k(.03,.16)})`,t.fillRect(i,0,1.5,256);if(r)for(let[i,s]of[[60,"#b8322a"],[43,"#efe3c8"],[27,"#b8322a"],[11,"#efe3c8"]]){t.fillStyle=s;for(let a of[0,256])t.beginPath(),t.ellipse(a,112,i*.6,i*.42,0,0,7),t.fill()}let n=new ii(e);return n.colorSpace=Lt,n}var ea=class{constructor(e,t,n={}){this.scene=e,this.name=n.name||"Practice Dummy",this.P=n.points||Zm,this.side=n.side||0,this.mend=0,this.lame=!1,this.headless=!1,this.tug=null;let i=this.P;this.home=t.clone(),this.face=0,this.hit={value:0},this.hitC={value:new L(1,1,1)},this.p=nr.map(s=>new L(...i[s]).add(t)),this.o=this.p.map(s=>s.clone()),this.f=this.p.map(()=>new L),this.r=nr.map(s=>pM[s]||.065),this.s=mM.filter(Boolean).map(s=>{let[a,l]=s.split("-").map(o=>lt[o]);return[a,l,this.p[a].distanceTo(this.p[l])]}),this.max=1e3,this.hp=1e3,this.dead=!1,this.gone=!1,this.deadT=0,this.wait=!1,this.state="stand",this.stiff=1,this.rest=0,this.acc=0,this.base=t.clone(),this.center=new L,this.onLand=null,this.parts=[],this.build(e,n)}build(e){let t=(d,f=16777215)=>new wt({uniforms:{...yt,map:{value:d},uCol:{value:new ue(f)},uHit:this.hit,uHitC:this.hitC,uSun:{value:is}},vertexShader:"varying vec2 vUv; varying vec3 vN,vW; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:`varying vec2 vUv; varying vec3 vN,vW; uniform sampler2D map; uniform vec3 uCol,uSun,uHitC; uniform float uHit; uniform vec4 uVoid; ${Fi}
      void main(){ vec3 n=normalize(vN); float l=smoothstep(-.02,.1,dot(n,uSun)); vec3 c=texture2D(map,vUv).rgb*uCol*mix(vec3(.45,.48,.62),vec3(1.05),l);
        float rim=pow(1.-max(dot(n,normalize(cameraPosition-vW)),0.),2.5);
        float vd=uVoid.w*step(length(vW.xz-uVoid.xy),uVoid.z); c*=mix(vec3(1.),vec3(.6,.64,.95),vd); c+=vec3(.45,.6,1.)*rim*vd*.6;
        c+=(c*1.8+.08)*energyLight(vW,n); c=mix(c,uHitC*1.3,clamp(uHit*(.25+rim),0.,1.)); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),n=t(zd(!1)),i=t(zd(!0)),s=t(zd(!1),7227944),a=(d,f,p,x,g=n,m=1)=>{let _=this.p[lt[d]].distanceTo(this.p[lt[f]]),S=[new ce(0,-_/2-p)];for(let M=1;M<=5;M++){let b=M/5*Math.PI/2;S.push(new ce(Math.sin(b)*p,-_/2-Math.cos(b)*p))}for(let M=0;M<=5;M++){let b=M/5*Math.PI/2;S.push(new ce(Math.cos(b)*x,_/2+Math.sin(b)*x))}let y=new Ge(new Ja(S,16),g);y.scale.z=m,y.frustumCulled=!1,e.add(y),this.parts.push([y,lt[d],lt[f]]);for(let M of[-.5,.5])if(p<.1){let b=new Ge(new Gs((M<0?p:x)*1.02,.012,5,14).rotateX(Math.PI/2),s);b.position.y=M*_*.82,y.add(b)}return y},l=a("pel","neck",.16,.19,i,.72);for(let d of[-.2,-.05]){let f=new Ge(new Gs(.178,.014,6,24).rotateX(Math.PI/2),s);f.position.y=d,l.add(f)}a("shL","elL",.075,.065),a("elL","haL",.065,.075),a("shR","elR",.075,.065),a("elR","haR",.065,.075),a("hiL","knL",.095,.075),a("knL","ftL",.075,.085),a("hiR","knR",.095,.075),a("knR","ftR",.075,.085);let o=new Ge(new si(.15,20,16),n);o.scale.y=1.12,o.frustumCulled=!1,e.add(o),this.head=o;let c=new qt({color:2824976});for(let d of[-.055,.055])for(let f of[-.78,.78]){let p=new Ge(new Mn(.058,.012,.012),c);p.position.set(d,.02,.137),p.rotation.z=f,o.add(p)}let h=new Ge(new Mn(.075,.01,.012),c);h.position.set(0,-.055,.14),o.add(h);let u=new Ge(new Gs(.105,.016,6,20).rotateX(Math.PI/2),s);u.position.y=-.125,o.add(u)}attract(e,t,n,i=.5){if(this.gone)return 0;let s=new L,a=0;return this.p.forEach((l,o)=>{s.copy(e).sub(l);let c=s.length();if(c>n)return;let h=t*(1-c/n)**.6;if(a=Math.max(a,Math.abs(h)),s.divideScalar(Math.max(c,.05)),t>0&&c<i){let u=tr.copy(l).sub(this.o[o]).multiplyScalar(120);this.f[o].addScaledVector(s,h*c/i).addScaledVector(u,-5).add(bn.set(-s.z,.15,s.x).multiplyScalar(h*.5))}else this.f[o].addScaledVector(s,h);t>0&&(this.f[o].y+=6*(1-c/n))}),a>7&&this.knock(),a}blast(e,t,n,i){if(this.gone)return 0;let s=new L().copy(this.center).sub(e),a=s.length();if(a>n)return 0;s.normalize();let l=i?.65+.75*Math.max(0,s.dot(i)):1,o=t*l*(1-a/n)**.7;return o<1.2?0:(this.knock(),this.p.forEach((c,h)=>{let u=tr.copy(c).sub(e).normalize().lerp(s,.6).multiplyScalar(o*k(.82,1.18));u.y+=o*.38,this.o[h].addScaledVector(u,-1/120)}),o)}flash(e,t=1){this.hitC.value.set(e.r**2,e.g**2,e.b**2),this.hit.value=Math.max(this.hit.value,t)}knock(){this.state="down",this.stiff=0,this.rest=0,this.pin=null}near(e){if(this.gone)return{d:9,k:0};let t=9,n=0;for(let[i,s]of this.s){let a=this.p[i];bn.copy(this.p[s]).sub(a);let l=ge(tr.copy(e).sub(a).dot(bn)/(bn.lengthSq()||1)),o=tr.copy(a).addScaledVector(bn,l).distanceTo(e)-Math.max(this.r[i],this.r[s])*.6;o<t&&(t=o,n=l<.5?i:s)}return{d:Math.max(0,t),k:n}}grab(e,t){this.state="held",this.stiff=.3,this.pin={k:e,p:t.clone()}}release(){this.pin&&this.knock()}hurt(e){return this.dead||(this.hp=Math.max(0,this.hp-e),this.hp>0)?!1:(this.dead=!0,this.deadT=0,this.knock(),!0)}show(e){this.gone=!e;for(let t of this.parts)t[0].visible=e&&!t.off;this.head.visible=e&&!this.headless}limbs(){let e=[];for(let t of["L","R"])e.push({key:"sh"+t,a:this.p[lt["sh"+t]],b:this.p[lt["el"+t]],w:0},{key:"el"+t,a:this.p[lt["el"+t]],b:this.p[lt["ha"+t]],w:0},{key:"hi"+t,a:this.p[lt["hi"+t]],b:this.p[lt["kn"+t]],w:.15},{key:"kn"+t,a:this.p[lt["kn"+t]],b:this.p[lt["ft"+t]],w:.15});return e.push({key:"neck",a:this.p[lt.neck],b:this.p[lt.head],w:.1}),e.filter(t=>!this.missing(t.key))}missing(e){return e==="neck"?this.headless:!!this.parts.find(t=>t[1]===lt[e])?.off}lop(e,t,n,i){if(e==="neck")return this.behead(n,i);let s={sh:"el",hi:"kn"}[e.slice(0,2)],a=s?t<.65?[e,s+e[2]]:[s+e[2]]:[e],l=this.parts.filter(c=>!c.off&&a.some(h=>lt[h]===c[1]));if(!l.length)return null;let o=l.map(c=>c[0].clone());return l.forEach(c=>{c.off=!0,c[0].visible=!1}),this.mend=7,/hi|kn/.test(e)&&(this.lame=!0,this.knock()),n.straw(o,this.p[lt[a[0]]],i)}behead(e,t){if(this.headless)return null;this.headless=!0,this.head.visible=!1;let n=this.head.clone();return n.visible=!0,e.straw([n],this.p[lt.neck],t)}whole(){this.mend=0,this.lame=this.headless=!1;for(let e of this.parts)e.off=!1;this.show(!this.gone)}cut(e,t,n,i){for(let s=0;s<7;s++)i.parts.add({p:e,v:new L(k(-1,1),k(0,2),k(-1,1)).addScaledVector(n,k(1,4)),c:xM,s:k(.006,.014),s1:.004,kind:2,g:7,life:k(.5,1.1),drag:.8,st:.03})}shove(e,t,n){this.p.forEach((i,s)=>{this.o[s].addScaledVector(t,-n*ge(1.2-i.distanceTo(e))/120)})}launch(e,t){this.knock(),this.p.forEach((n,i)=>{this.o[i].copy(n).addScaledVector(e,-t*k(.88,1.12)/120)})}carry(e,t,n,i){if(this.center.distanceTo(e)>n)return;this.knock();let s=1-Math.exp(-14*i);this.p.forEach((a,l)=>{tr.copy(a).sub(this.o[l]).multiplyScalar(120).lerp(bn.copy(e).sub(a).multiplyScalar(5).add(t),s),this.o[l].copy(a).addScaledVector(tr,-1/120)})}step(e){let{p:t,o:n,f:i}=this,s=this.state==="down",a=0;for(let o=0;o<t.length;o++){let c=tr.copy(t[o]).sub(n[o]).multiplyScalar(.9985);c.length()>.5&&c.setLength(.5),n[o].copy(t[o]),t[o].add(c).addScaledVector(i[o],e*e),this.stiff<.5&&(t[o].y-=9.8*e*e);for(let h of["x","z"]){let u=Et-.25;if(Math.abs(t[o][h])>u){let d=(t[o][h]-n[o][h])*120;t[o][h]=Math.sign(t[o][h])*u,n[o][h]=t[o][h]+d*.3/120,Math.abs(d)>7&&this.onWall&&this.onWall(t[o],h,Math.abs(d))}}a+=c.length()}if(this.stiff>0){let o=Math.cos(this.face),c=Math.sin(this.face),h=this.state==="stand"?.09:this.stiff*.06;nr.forEach((u,d)=>{let[f,p,x]=this.P[u];bn.set(f*o+x*c,p,-f*c+x*o).add(this.base).sub(t[d]),t[d].addScaledVector(bn,h),n[d].addScaledVector(bn,h*.82)})}let l=this.pin;l&&n[l.k].copy(t[l.k]),this.tug&&t[0].lerp(this.tug,.3);for(let o=0;o<7;o++){l&&t[l.k].lerp(l.p,o?.5:ge(18*e*2));for(let[c,h,u]of this.s){bn.copy(t[h]).sub(t[c]);let d=bn.length()||.001,f=(d-u)/d*.5;t[c].addScaledVector(bn,f),t[h].addScaledVector(bn,-f)}for(let[c,h,u]of gM){let d=t[lt[c]],f=t[lt[h]];bn.copy(f).sub(d);let p=bn.length()||.001;if(p<u){let x=(p-u)/p*.5;d.addScaledVector(bn,x),f.addScaledVector(bn,-x)}}for(let c=0;c<t.length;c++){let h=this.r[c];if(t[c].y<h&&t[c].y>-.5&&Math.abs(t[c].x)<Et&&Math.abs(t[c].z)<Et){let u=n[c].y-t[c].y;o===0&&u>.03&&this.onLand&&this.onLand(t[c],u*120),t[c].y=h,o===0&&(n[c].y=h-Math.min(0,-u)*-.25,n[c].x+=(t[c].x-n[c].x)*.22,n[c].z+=(t[c].z-n[c].z)*.22)}}}return a/t.length/e}update(e,t){this.acc=this.frozen?0:Math.min(this.acc+e,.05);let n=0;for(;this.acc>=1/120;)n=this.step(1/120),this.acc-=1/120,this._sp=n;if(this.f.forEach(i=>i.set(0,0,0)),this.pin){let[i,s,a]=this.P[nr[this.pin.k]],l=Math.atan2(t.x-this.p[lt.pel].x,t.z-this.p[lt.pel].z);this.face+=Math.atan2(Math.sin(l-this.face),Math.cos(l-this.face))*Math.min(1,e*6);let o=Math.cos(this.face),c=Math.sin(this.face);this.base.set(this.pin.p.x-i*o-a*c,Math.max(0,this.pin.p.y-s),this.pin.p.z+i*c-a*o)}if(this.center.set(0,0,0),this.p.forEach(i=>this.center.add(i)),this.center.divideScalar(this.p.length),this.hit.value*=Math.exp(-4.5*e),this.dead)this.deadT+=e,this.wait&&(this.deadT=Math.min(this.deadT,2)),!this.gone&&this.deadT>2.8&&(this.show(!1),this.onGone&&this.onGone()),this.deadT>5.5&&(this.dead=!1,this.hp=this.max,this.gone=!1,this.whole(),this.onReturn&&this.onReturn());else if(this.frozen)this.rest=0;else if(this.state==="down"){if(this.rest=(this._sp||0)<.5?this.rest+e:0,this.lame&&(this.rest=Math.min(this.rest,1)),this.rest>1.1&&!this.dead&&Math.hypot(this.center.x-t.x,this.center.z-t.z)>9&&this.onReturn)this.onReturn();else if(this.rest>1.3){let i=this.p[lt.pel];this.state="rise",this.stiff=.01,this.base.set(ge(i.x,-Et+1,Et-1),0,ge(i.z,-Et+1,Et-1)),this.face=Math.atan2(t.x-this.base.x,t.z-this.base.z)}}else this.state==="rise"&&(this.stiff=Math.min(1,this.stiff+e*.75),this.stiff>=1&&(this.state="stand"));(this.center.y<-9||!isFinite(this.center.y))&&this.reset(),this.mend>0&&(this.mend-=e)<=0&&!this.dead&&this.whole(),this.draw(e)}draw(){let e=new L,t=new L,n=new L,i=new Xe,s=e.copy(this.p[lt.shR]).sub(this.p[lt.shL]).normalize().clone();for(let[a,l,o]of this.parts)t.copy(this.p[o]).sub(this.p[l]).normalize(),n.crossVectors(s,t),n.lengthSq()<.01&&n.copy(this.p[lt.neck]).sub(this.p[lt.bk]),n.addScaledVector(t,-n.dot(t)).normalize(),e.crossVectors(t,n),a.quaternion.setFromRotationMatrix(i.makeBasis(e,t,n)),a.position.copy(this.p[l]).add(this.p[o]).multiplyScalar(.5);t.copy(this.p[lt.head]).sub(this.p[lt.neck]).normalize(),n.crossVectors(s,t).normalize(),e.crossVectors(t,n),this.head.quaternion.setFromRotationMatrix(i.makeBasis(e,t,n)),this.head.position.copy(this.p[lt.head])}place(e,t,n){let i=this.hp;this.reset(),this.hp=i,this.base.set(e,0,t),this.face=n;let s=Math.cos(n),a=Math.sin(n);nr.forEach((l,o)=>{let[c,h,u]=this.P[l];this.p[o].set(c*s+u*a+e,h,-c*a+u*s+t),this.o[o].copy(this.p[o])})}reset(){this.dead=!1,this.hp=this.max,this.gone=!1,this.whole(),this.tug=null,this.base.copy(this.home),this.face=0,nr.forEach((e,t)=>{this.p[t].set(...this.P[e]).add(this.home),this.o[t].copy(this.p[t])}),this.state="stand",this.stiff=1,this.pin=null}},tr=new L,bn=new L,xM=new ue(.62,.46,.18);var Ie=new ue(.1,.42,1),Ne=new ue(1,.07,.05),Ot=new ue(1,1,1),nn=new ue(1,.33,.03),Ro={transparent:!0,depthWrite:!1,blending:xs,blendSrc:vs,blendDst:es},eg=r=>{let e=r.lastIndexOf("}");return r.slice(0,e)+" vec3 g_=min(gl_FragColor.rgb,vec3(1.)); gl_FragColor=vec4(g_,clamp(max(g_.r,max(g_.g,g_.b))*.88,0.,1.)); }"},Jm=1900,th=class{constructor(e){let t=new ji;t.setAttribute("position",new et([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let n=(s,a)=>{let l=new On(new Float32Array(Jm*a),a);return l.setUsage(yo),t.setAttribute(s,l),l};this.aP=n("iP",4),this.aV=n("iV",4),this.aC=n("iC",4),this.aS=n("iS",2),this.g=t,this.list=[];let i=new Ge(t,new wt({transparent:!0,depthWrite:!1,blending:xs,blendSrc:vs,blendDst:es,vertexShader:`attribute vec4 iP,iV,iC; attribute vec2 iS; varying vec2 vQ,vS; varying vec4 vC; varying float vK;
      void main(){ vQ=position.xy; vS=iS; vC=iC; vK=iV.w; vec4 c=viewMatrix*vec4(iP.xyz,1.); if(vK>2.5&&vK<3.48&&iP.w>.05) vC.a*=smoothstep(.25,1.3,-c.z); /* big flames thin out up close */ vec3 v=(viewMatrix*vec4(iV.xyz,0.)).xyz;
        float l=length(v.xy); vec2 ax=l>.0001?v.xy/l:vec2(1.,0.); float st=min(length(v),1.2);
        c.xy+=ax*position.x*(iP.w+st)+vec2(-ax.y,ax.x)*position.y*iP.w; gl_Position=projectionMatrix*c; }`,fragmentShader:`varying vec2 vQ,vS; varying vec4 vC; varying float vK; ${vn}
      void main(){ float r=length(vQ); float a;
        if(vK<.5){ a=pow(max(0.,1.-r),1.6); vec3 c=min(vC.rgb*a*1.3+vec3(1.)*pow(a,5.)*.7,vec3(1.)); gl_FragColor=vec4(c*vC.a,a*vC.a*.9); }
        else if(vK<1.5){ a=smoothstep(1.,0.,r)*vC.a; gl_FragColor=vec4(vC.rgb*a,a); }
        else if(vK>3.5){ float e=1.-r; if(e<=0.) discard; float ink=smoothstep(.3,.42,e); vec3 c=vec3(1.,.04,.05)*smoothstep(0.,.3,e)*(1.-ink); gl_FragColor=vec4(c,max(c.r,ink))*vC.a; } // black spark, red edge
        else if(vK>2.5){ // drawn flame: dark outline, flat blue, pale heart, eaten away from the tip as it dies
          float x=vQ.x*.5+.5, w=pow(1.-x,.75)*smoothstep(0.,.22,x)*1.15; float wob=(n3(vec3(vQ.x*2.2-vS.y*3.,vS.x*40.,vS.y*2.))-.5)*.9*x;
          float d=w-abs(vQ.y+wob)-(1.-vC.a)*.55-(n3(vec3(vQ.x*2.6-vS.y*5.,vQ.y*4.5,vS.x*70.))-.5)*.75; if(d<.02) discard;
          float b=smoothstep(.15,.2,d), h=smoothstep(.5,.72,d); vec3 c=mix(mix(vC.rgb*.16,vC.rgb*1.05,b),vC.b>.5?vec3(.45,.8,1.):vC.g>.2?vec3(1.,.93,.5):vec3(1.,.42,.34),h); a=mix(.5,.74,b)*(1.-clamp((vK-3.)/.45,0.,1.)); gl_FragColor=vec4(min(c,vec3(1.))*a,a); }
        else { if(abs(vQ.x)+abs(vQ.y)>1.||vC.a<.05) discard; gl_FragColor=vec4(pow(vC.rgb,vec3(.4545)),1.); }
      }`}));i.frustumCulled=!1,i.renderOrder=20,e.add(i)}add(e){this.list.length>=Jm||this.list.push({p:e.p.clone(),v:e.v?e.v.clone():new L,c:e.c||Ot,s:e.s||.02,s1:e.s1??0,life:e.life||1,t:0,a:e.a??1,kind:e.kind||0,g:e.g||0,drag:e.drag||0,to:e.to||null,pull:e.pull||0,swirl:e.swirl||0,st:e.st??.03,seed:Math.random()})}update(e){let t=this.list,n=oh,i=0;for(let s=0;s<t.length;s++){let a=t[s];if(a.t+=e,a.t>=a.life)continue;if(a.to){n.copy(a.to).sub(a.p);let c=n.length();if(c<.06)continue;n.divideScalar(c),a.v.addScaledVector(n,a.pull*e*(1+1.2/(c+.25))),a.v.x+=-n.z*a.swirl*e,a.v.z+=n.x*a.swirl*e,c<.8&&a.v.lerp(Vd.copy(n).multiplyScalar(a.v.length()),ge(e*9))}a.v.y-=a.g*e,a.v.multiplyScalar(Math.exp(-a.drag*e)),a.p.addScaledVector(a.v,e),a.kind===2&&a.p.y<.02&&(a.p.y=.02,a.v.set(0,0,0));let l=a.t/a.life,o=a.kind===2?l>.85?0:1:a.kind>=3&&a.kind<3.5?Math.min(1,l*10)*(1-l*l):a.kind===4?1-l**4:Math.min(1,l*8)*(1-l);this.aP.setXYZW(i,a.p.x,a.p.y,a.p.z,a.s+(a.s1-a.s)*l*(a.s1>a.s?1:.7)),this.aV.setXYZW(i,a.v.x*a.st,a.v.y*a.st,a.v.z*a.st,a.kind),this.aC.setXYZW(i,a.c.r,a.c.g,a.c.b,a.a*o),this.aS.setXY(i,a.seed,a.t),t[i++]=a}t.length=i,this.g.instanceCount=i;for(let s of[this.aP,this.aV,this.aC])s.clearUpdateRanges(),s.addUpdateRange(0,i*4),s.needsUpdate=!0;this.aS.clearUpdateRanges(),this.aS.addUpdateRange(0,i*2),this.aS.needsUpdate=!0}inflow(e,t,n,i,s,a=14,l=.014){for(let o=0;o<s;o++){let c=Oe(),h=c.clone().multiplyScalar(k(t,n)).add(e);h.y<.05&&(h.y=k(.05,.4)),this.add({p:h,v:new L(-c.z,k(-.2,.4),c.x).multiplyScalar(k(.6,2)*t),c:Math.random()<.25?Ot:i,s:l*k(.6,1.5),life:k(.5,1.1),to:e,pull:a,swirl:a*.45,drag:.8,st:.045})}}outflow(e,t,n,i,s,a=.012,l=.5){for(let o=0;o<i;o++){let c=Oe();this.add({p:c.clone().multiplyScalar(t).add(e),v:c.multiplyScalar(s*k(.5,1.4)),c:Math.random()<.2?Ot:n,s:a*k(.5,1.5),life:l*k(.6,1.3),drag:2.2,st:.05})}}chips(e,t,n,i,s,a=null){for(let l=0;l<n;l++){let o=k(6.28),c=Math.sqrt(Math.random())*t,h=new L(e.x+Math.cos(o)*c,.06,e.z+Math.sin(o)*c),u=Math.random()<.72;this.add({p:h,v:new L(Math.cos(o)*s*k(.4,1.2),i*k(.4,1.3),Math.sin(o)*s*k(.4,1.2)),c:u?vM[Math.random()*3|0]:Qm,s:u?k(.007,.013):k(.01,.024),s1:.006,kind:2,g:a?0:7,life:a?k(.8,1.5):k(1.2,2.4),to:a,pull:11,swirl:6,drag:.7,st:u?.02:.004})}}flame(e,t,n,i=.32,s=Ie,a=1,l=0){this.add({p:e,v:t,c:s,s:n*k(.75,1.25),s1:n*.5,life:i*k(.7,1.3),a,kind:3+l*.45,drag:.8,st:n*1.3/Math.max(.3,t.length())})}sparks(e,t,n,i,s,a){for(let l=0;l<t;l++)this.add({p:e,v:Oe().multiplyScalar(k(n,i)),s:s*k(.5,1.4),life:a*k(.5,1.3),kind:4,drag:2.4,g:1.5,st:.035})}rocks(e,t,n,i,s=null){for(let a=0;a<n;a++){let l=k(6.28),o=Math.sqrt(Math.random())*t;this.add({p:new L(e.x+Math.cos(l)*o,.08,e.z+Math.sin(l)*o),v:new L(k(-1,1),i*k(.5,1.3),k(-1,1)),c:Math.random()<.5?Qm:_M,s:k(.035,.1),s1:.03,kind:2,g:s?0:7,life:k(1,2),to:s,pull:8,swirl:9,drag:.8,st:.003})}}smoke(e,t,n,i,s,a=.4){for(let l=0;l<n;l++){let o=Oe();o.y=Math.abs(o.y)*.5,this.add({p:o.clone().multiplyScalar(t).add(e),v:o.multiplyScalar(s*k(.4,1)),c:i,s:a*.4,s1:a*k(.8,1.6),life:k(.7,1.7),kind:1,a:.3,drag:2.4,st:0})}}},vM=[new ue(.12,.38,.05),new ue(.2,.5,.08),new ue(.07,.26,.04)],Qm=new ue(.16,.085,.04),_M=new ue(.2,.17,.15),oh=new L,Vd=new L,bs=new L,jm=new L,eh=54,ss=9,nh=class{constructor(e){this.b=Array.from({length:eh},()=>({t:1,life:1})),this.i=0;let t=eh*(ss+1)*2;this.pos=new Ft(new Float32Array(t*3),3),this.col=new Ft(new Float32Array(t*4),4);let n=new Ct,i=[],s=new Float32Array(t);for(let l=0;l<t;l++)s[l]=l%2?1:-1;for(let l=0;l<eh;l++)for(let o=0;o<ss;o++){let c=(l*(ss+1)+o)*2;i.push(c,c+1,c+2,c+1,c+3,c+2)}n.setIndex(i),n.setAttribute("position",this.pos),n.setAttribute("col",this.col),n.setAttribute("side",new Ft(s,1));let a=new Ge(n,new wt({...Ro,side:Tt,vertexShader:"attribute vec4 col; attribute float side; varying vec4 vC; varying float vS; void main(){ vC=col; vS=side; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying vec4 vC; varying float vS; void main(){ float a=1.-abs(vS); vec3 c; float al; if(vC.a<0.){ float ink=smoothstep(.34,.42,a); c=vec3(1.,.03,.06)*smoothstep(0.,.3,a)*(1.-ink); al=max(c.r,ink)*min(1.,-vC.a*2.5); c*=min(1.,-vC.a*2.5); } else { c=min((vC.rgb*smoothstep(0.,.5,a)+vec3(1.)*smoothstep(.55,.7,a))*vC.a,vec3(1.)); al=max(c.r,max(c.g,c.b))*.9; } gl_FragColor=vec4(c,al); }"}));a.frustumCulled=!1,a.renderOrder=22,e.add(a)}add(e,t,n,i=.008,s=.12,a=.22,l=!1){let o=this.b[this.i=(this.i+1)%eh],c=e.distanceTo(t);o.t=0,o.life=s*k(.7,1.3),o.c=n,o.w=i,o.black=l,o.pts=[];for(let h=0;h<=ss;h++){let u=h/ss;o.pts.push(e.clone().lerp(t,u).addScaledVector(Oe(oh),c*a*Math.sin(u*Math.PI)*k(.3,1)))}}black(e,t,n,i,s){let a=e.clone().addScaledVector(t,n);this.add(e,a,Ot,i,s,.3,!0);let l=this.b[this.i].pts;for(let o=0;o<2;o++){let c=3+(Math.random()*4|0);this.add(l[c].clone(),l[c].clone().addScaledVector(Oe().multiplyScalar(.7).add(t).normalize(),n*k(.25,.5)),Ot,i*.55,s*.8,.32,!0)}}update(e,t){this.b.forEach((n,i)=>{n.t+=e;let s=n.pts&&n.t<n.life,a=(s?1-n.t/n.life:0)*(n.black?-1:1);for(let l=0;l<=ss;l++){let o=(i*(ss+1)+l)*2;if(!s){this.pos.setXYZ(o,0,-99,0),this.pos.setXYZ(o+1,0,-99,0);continue}let c=n.pts[l];Math.random()<.3&&c.addScaledVector(Oe(Vd),n.w*.8),bs.copy(n.pts[Math.min(l+1,ss)]).sub(n.pts[Math.max(l-1,0)]),jm.copy(t).sub(c),bs.cross(jm).setLength(n.w*(1-Math.abs(l/ss*2-1)*.6)),this.pos.setXYZ(o,c.x-bs.x,c.y-bs.y,c.z-bs.z),this.pos.setXYZ(o+1,c.x+bs.x,c.y+bs.y,c.z+bs.z),this.col.setXYZW(o,n.c.r,n.c.g,n.c.b,a),this.col.setXYZW(o+1,n.c.r,n.c.g,n.c.b,a)}}),this.pos.needsUpdate=this.col.needsUpdate=!0}},Hd=new si(1,40,28),Ao=new Sn(2,2),yM=new Qa(.02,1,72,1),ih="varying vec2 vQ; varying float vG; void main(){ vQ=position.xy; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); float s=length(modelMatrix[0].xyz); c.xy+=position.xy*s; vG=((transpose(mat3(viewMatrix))*(c.xyz-viewMatrix[3].xyz)).y-.05)/(.25+s*.3); gl_Position=projectionMatrix*c; }",oi=class{constructor(e,t,n,i=n>0?0:1){this.g=new Dt,this.g.visible=!1,e.add(this.g);let s=this.u={uTime:yt.uTime,uC:{value:t},uDir:{value:n},uPow:{value:1},uKind:{value:i}},a=(c,h,u,{ink:d,...f})=>{d?Object.assign(f,Ro):f.blending&&(f.fragmentShader=eg(f.fragmentShader));let p=new Ge(c,new wt({transparent:!0,depthWrite:!1,...f,uniforms:s}));return p.scale.setScalar(h),p.renderOrder=u,p.frustumCulled=!1,this.g.add(p),p},l="varying vec3 vO,vN,vV; void main(){ vO=position; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-v.xyz); gl_Position=projectionMatrix*v; }",o=`uniform float uTime,uPow,uDir,uKind; uniform vec3 uC; ${vn} float cut(float e,float x){ return smoothstep(e-.025,e+.025,x); }`;a(Ao,3.9,9,{ink:1,vertexShader:ih,fragmentShader:`varying vec2 vQ; varying float vG; ${o} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x)+log(r+.05)*1.6*uDir+uTime*1.5*uDir; float n=n3(vec3(cos(t)*2.6,sin(t)*2.6,r*5.+uTime*uDir*2.));
      float k=uKind<.5?.88:uKind<1.5?.5:.8; float a=(smoothstep(.95,.3,r+n*.35)*.55+cut(.5,1.-r-n*.45)*.45)*k*min(uPow,1.)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*uC*.05*a,a); }`}),a(Ao,6.5,12,{...Ro,vertexShader:ih,fragmentShader:`varying vec2 vQ; varying float vG; ${o} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x),k=floor(uTime*18.);
      float g=exp(-r*6.5)*1.5+exp(-r*2.6)*.26; float blue=uKind<.5?1.:uKind>1.5?.6:0., red=uKind<.5?0.:uKind<1.5?1.:.55;
      float gap=n3(vec3(cos(t)*2.2,sin(t)*2.2,floor((log(r+.02)*8.+uTime*11.)/6.283)*3.7)); g+=blue*cut(.82,.5+.5*sin(log(r+.02)*8.+uTime*11.))*cut(.52,gap)*.6*smoothstep(1.,.35,r);
      float q=t*3.5, id=floor(q), nd=h3(vec3(id,k,3.)), w=abs(fract(q)-.5); g+=red*cut(0.,.16*(1.-r/(.35+nd*.6))-w)*.75*step(.35,nd);
      g*=smoothstep(1.,.55,r)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*g*uPow+vec3(1.)*exp(-r*15.)*uPow*.8,1.); }`}),this.disks=[0,1,2].map(c=>{let h=a(Ao,2.05-c*.25,13,{ink:1,side:Tt,vertexShader:"varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vQ; ${o} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float ph=t*3.+log(r+.02)*11.*uDir+uTime*10.;
        float x=(sin(ph)*.5+.5)*(.45+.75*n3(vec3(cos(t-uTime*3.)*2.,sin(t-uTime*3.)*2.,r*9.+${c}.)))*smoothstep(1.,.7,r)*smoothstep(.36,.5,r);
        x-=uKind>1.5?.16:.06; float ink=cut(.5,x),lit=cut(.55,x),hot=cut(.86,x); vec3 c=mix(uC*uC*.06,uC*1.05,lit); c=mix(c,vec3(1.),hot*.85); float a=ink*min(1.,uPow)*mix(.65,.95,lit); gl_FragColor=vec4(min(c,vec3(1.))*a,a); }`});return h.rotation.set(1.2+c*.9,c*1.1,0),h}),this.shell=a(Hd,1.1,14,{ink:1,vertexShader:l,fragmentShader:`varying vec3 vO,vN,vV; ${o} void main(){ float f=1.-max(dot(vN,vV),0.);
      float a=uTime*2.6*uDir+vO.y*3.5; mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a)); vec3 q=vO; q.xz=m*q.xz; float n=n3(q*vec3(2.6,5.,2.6)+uTime*.7)*.65+n3(q*8.-uTime)*.35;
      float rim=cut(.72,f+n*.18),line=cut(.63,n),dark=cut(.55,n)*(1.-line); vec3 c=uC*1.1*max(rim,line)+vec3(1.)*(cut(.7,n)+cut(.93,f)*.55); float al=max(max(rim,line),dark*(uKind<.5?.62:.4)); c=min(c,vec3(1.)); gl_FragColor=vec4(c*max(rim,line),1.)*vec4(vec3(1.),al)*min(1.,uPow); }`}),this.core=a(Hd,.84,11,{vertexShader:l,fragmentShader:`varying vec3 vO,vN,vV; ${o} void main(){ float d=max(dot(vN,vV),0.)+(n3(vO*4.+vec3(0.,uTime*2.5,uTime))-.5)*.3;
      float w=uKind<.5?.84:uKind<1.5?.66:.7; vec3 c=mix(uC*uC*.22,uC*.75,cut(.32,d)); c=mix(c,min(uC*1.3+.12,vec3(1.)),cut((w+.32)*.5,d)); c=mix(c,vec3(1.),cut(w,d)); gl_FragColor=vec4(c,min(1.,uPow));
      #include <colorspace_fragment>
    }`})}set(e,t,n,i){if(this.g.visible=t>.001,!this.g.visible)return;this.g.position.copy(e);let s=yt.uTime.value;this.g.scale.setScalar(t*(1+Math.sin(s*23)*.025+Math.sin(s*37)*.02)),this.u.uPow.value=n,this.disks.forEach((a,l)=>{a.rotation.x+=i*(.7+l*.5),a.rotation.y+=i*(1.1-l*.7)})}},sh=class{constructor(e){this.pool=Array.from({length:34},()=>{let t={uC:{value:new ue},uK:{value:0},uS:{value:0},uTime:yt.uTime},n=(i,s,a,l={})=>{let o=new Ge(i,new wt({...Ro,side:Tt,uniforms:t,vertexShader:s,fragmentShader:eg(a),...l}));return o.visible=!1,o.frustumCulled=!1,o.renderOrder=18,e.add(o),o};return{t:9,life:1,u:t,shell:n(Hd,"varying vec3 vN,vV,vO; void main(){ vO=position; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-v.xyz); gl_Position=projectionMatrix*v; }",`varying vec3 vN,vV,vO; uniform vec3 uC; uniform float uK,uTime; ${vn} void main(){ float f=1.-abs(dot(vN,vV)); float n=n3(vO*6.+uTime*3.); float a=(pow(f,3.5)*1.3+pow(f,1.5)*.25*smoothstep(.4,.7,n))*(1.-uK)*(1.-uK); gl_FragColor=vec4(uC*a+vec3(1.)*pow(f,14.)*(1.-uK)*.6,1.); }`),disc:n(yM,"varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",`varying vec2 vQ; uniform vec3 uC; uniform float uK,uTime; ${vn} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float n=n3(vec3(cos(t)*5.,sin(t)*5.,r*4.-uTime*3.)); float a=smoothstep(.45,.92,r+n*.12)*smoothstep(1.,.93,r)*(1.-uK)*(.15+n*.75); gl_FragColor=vec4(uC*a+vec3(1.)*pow(a,5.)*.3,1.); }`),flash:n(Ao,ih,"varying vec2 vQ; varying float vG; uniform vec3 uC; uniform float uK; void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float s=pow(abs(sin(t*5.+1.)),14.)*.5+pow(abs(sin(t*3.)),22.)*.6; float g=exp(-r*6.)*2.+s*exp(-r*3.2)*.9; g*=smoothstep(1.,.5,r)*(1.-uK)*(1.-uK)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*g+vec3(1.)*g*g*.16,1.); }",{depthTest:!0}),ink:n(Ao,ih,"",{fragmentShader:`varying vec2 vQ; uniform float uK; ${vn} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float q=t*3.183,id=floor(q),w=1.-abs(fract(q)-.5)*2.,h=h3(vec3(id,uS,1.)); float e=mix(.12,.3+h*.68,w*w)*(1.-uK*uK)-r;
          float ink=smoothstep(.02,.03,e),red=smoothstep(-.035,.0,e)*(1.-ink); float a=max(ink,red)*(1.-smoothstep(.7,1.,uK)); gl_FragColor=vec4(vec3(1.,.04,.07)*red*a,a); }`.replace("uniform float uK;","uniform float uK,uS;")})}}),this.i=0}add(e,t,n,i,s,a,l){let o=this.pool[this.i=(this.i+1)%this.pool.length];for(let c of["shell","disc","flash","ink"])o[c].visible=!1;return o.m=o[e==="ring"?"disc":e],o.m.visible=!0,o.m.position.copy(t),o.t=0,o.life=a,o.r0=i,o.r1=s,o.u.uC.value.copy(n),o.u.uS.value=Math.random()*90,e==="disc"?(o.m.position.y=.13,o.m.rotation.set(-Math.PI/2,0,0)):e==="ring"&&o.m.quaternion.setFromUnitVectors(oh.set(0,0,1),l),o}update(e){for(let t of this.pool){if(!t.m||!t.m.visible)continue;t.t+=e;let n=t.t/t.life;if(n>=1){t.m.visible=!1;continue}t.u.uK.value=n,t.m.scale.setScalar(t.r0+(t.r1-t.r0)*(t.r1>t.r0?1-(1-n)**2.6:n*n))}}},rh=class{constructor(e){this.k=0,this.u={uK:{value:0},uP:{value:new L}},this.m=new Ge(new si(5,24,16),new wt({...Ro,side:fn,depthTest:!1,uniforms:this.u,vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vW; uniform float uK; uniform vec3 uP; void main(){ float d=max(dot(normalize(vW-cameraPosition),normalize(uP-cameraPosition)),0.); float a=uK*.86; gl_FragColor=vec4(vec3(.5,.0,.015)*pow(d,14.)*a,a); }"})),this.m.renderOrder=8,this.m.visible=!1,this.m.frustumCulled=!1,e.add(this.m)}hit(e){this.k=1,this.u.uP.value.copy(e)}update(e,t){this.k=Math.max(0,this.k-e/.55);let n=this.k;this.m.visible=n>0,this.u.uK.value=n*n*(3-2*n),this.m.position.copy(t)}},MM=["blue_form","blue_grab","blue_throw","blue_end","red_charge","red_burst","red_fizzle","clash","dummy_hit","dummy_land","punch_wind","dummy_grab","palm_hit","palm_launch","max_ready","max_push","max_sweep","max_end","maxred_charge","maxred_burst","ce_on","ce_off","purple_charge","flick","purple_shot","purple_nuke","ko","black_flash","saw_cut","heal_bone","heal_flesh","heal_cloth","void_cast","void_break","slash","cleave","flesh_cut","rip","fire_lit","fire_smash","fire_shot","fire_boom"],SM=["fire_loop","blue_gather","blue_pull","max_blue","ce_loop","purple_loop","saw_loop","void_loop"],ah=class{constructor(){this.buf={},this.loops={},this.last={},this.log=[],this.raw=[...MM.map(e=>[e,`assets/sfx/${e}.mp3`]),...SM.map(e=>[e,`assets/sfx/${e}.wav`])].map(([e,t])=>[e,fetch(t).then(n=>{if(!n.ok)throw new Error(t);return n.arrayBuffer()}).catch(n=>(console.error("sound",n),null))])}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.002,n.release.value=.18,this.vol=t.createGain(),this.vol.gain.value=.9,this.vol.connect(n),n.connect(t.destination);for(let[i,s]of this.raw)s.then(a=>a&&t.decodeAudioData(a)).then(a=>{a&&(this.buf[i]=a)}).catch(a=>console.error("sound",i,a))}_at(e){let t=this.ctx.createPanner();return t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.4,t.rolloffFactor=.75,this._move(t,e),t.connect(this.vol),t}_move(e,t){e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z):e.setPosition(t.x,t.y,t.z)}listen(e,t){if(!this.ctx)return;let n=this.ctx.listener,i=oh.set(0,0,-1).applyQuaternion(t),s=Vd.set(0,1,0).applyQuaternion(t);n.positionX?(n.positionX.value=e.x,n.positionY.value=e.y,n.positionZ.value=e.z,n.forwardX.value=i.x,n.forwardY.value=i.y,n.forwardZ.value=i.z,n.upX.value=s.x,n.upY.value=s.y,n.upZ.value=s.z):(n.setPosition(e.x,e.y,e.z),n.setOrientation(i.x,i.y,i.z,s.x,s.y,s.z))}play(e,{p:t=null,vol:n=1,rate:i=1,from:s=0,gap:a=0}={}){let l=this.ctx,o=this.buf[e];if(!l||!o||l.currentTime-(this.last[e]??-9)<a)return null;this.last[e]=l.currentTime;let c=l.createBufferSource(),h=l.createGain();c.buffer=o,c.playbackRate.value=i,h.gain.value=n,c.connect(h);let u=t&&this._at(t);return h.connect(u||this.vol),c.start(0,s),c.onended=()=>{h.disconnect(),u&&u.disconnect()},this.log.push(e),this.log.length>60&&this.log.shift(),{move:d=>u&&this._move(u,d),stop:(d=.06)=>{h.gain.setTargetAtTime(0,l.currentTime,d/3),c.stop(l.currentTime+d*2)}}}loop(e,t,n,i=1){let s=this.ctx,a=this.buf[e];if(!s||!a)return;let l=this.loops[e];if(!l){if(t<=0)return;let o=s.createBufferSource(),c=s.createGain(),h=this._at(n);o.buffer=a,o.loop=!0,c.gain.value=0,o.connect(c),c.connect(h),o.start(),l=this.loops[e]={s:o,g:c,pan:h,v:0}}t>0&&this._move(l.pan,n),t!==l.v&&(l.g.gain.setTargetAtTime(t,s.currentTime,t>l.v?.05:.09),l.v=t),t>0&&l.s.playbackRate.setTargetAtTime(i,s.currentTime,.08)}};var Nt=new ue(.56,.1,1),Co=new ue(.85,.7,1),tg=new ue(.5,.42,.5),wn={settle:.3,redAt:0,blueAt:1.1,mergeAt:2.2,done:4.8,together:.2,shotSpeed:27,hold:25},lh=class{constructor(e,t,n){this.P=t,this.land=n,this.r=new oi(e,Ne,-1),this.b=new oi(e,Ie,1),this.o=new oi(e,Nt,1,2),this.boom=new oi(e,Nt,-1,2),this.bolt=new oi(e,Ne,-1),this.boom.disks.forEach(i=>{i.visible=!1}),this.state=null,this.t=0,this.wait=0,this.pos=new L,this.rp=new L,this.bp=new L,this.flick=[0,0],this.fresh=[!1,!1],this.shots=[],this.nukes=[],this.ending=null,this.scorch=0,this.scar=0,this.join=0}get busy(){return this.state==="make"||this.state==="ready"}cancel(e){let{parts:t,sound:n}=this.P.fx;this.busy&&(this.snd&&(this.snd.stop(.15),this.snd=null),e||n.play("red_fizzle",{p:this.pos}),t.outflow(this.pos,.1,Nt,60,3,.01,.5),this.state=null,this.P.say("purple-cancelled"))}update(e,t,n){let i=this.P,{parts:s,arcs:a,shocks:l,sound:o}=i.fx,c=i.kin,h=c[0].palm.clone().add(c[1].palm).multiplyScalar(.5),u=i.flat,d=bM.set(-u.z,0,u.x),f=i.beat,p=t.every(m=>m.trigger>.5&&m.grip<.5),x=c[0].palm.distanceTo(c[1].palm)<wn.together*(this.state==="make"?1.8:1),g=0;if(this.near=p&&x,this.flick=this.flick.map(m=>Math.max(0,m-e)),this.state||(this.wait=this.near&&i.ce&&!i.hold&&!i.blues.some(m=>m.on&&m.state==="held")?this.wait+e:0,this.near&&!i.ce&&i.needCE(),this.wait>wn.settle&&(this.state="make",this.t=0,this.lost=0,this.wait=0,this.said=0,this.snd=o.play("purple_charge",{rate:4.8/wn.done,vol:1.1}),i.say("purple-start"))),this.join=Pt(this.join,this.state==="make"?1:0,mt(10,e)),this.join>.02&&t.forEach((m,_)=>{m.p.addScaledVector(ta.copy(h).addScaledVector(c[_].out,-.036).sub(m.p),this.join*.9)}),this.state==="make"){if(this.lost=this.near?0:this.lost+e,this.lost>.5)return this.cancel();this.t+=e;let m=this.t,_=Gd.copy(h).addScaledVector(u,.42);_.y+=.12;let S=ot(wn.redAt,wn.blueAt*.9,m),y=ot(wn.blueAt,wn.mergeAt*.97,m),M=ot(wn.mergeAt,wn.done-.5,m),b=ot(wn.done-.75,wn.done,m),v=M*M*9,w=Pt(.52,0,M),R=Math.cos(v)*w,T=Math.sin(v)*w*.55,P=M*.012;this.pos.copy(_),this.rp.copy(_).addScaledVector(d,R+k(-P,P)),this.rp.y+=T,this.bp.copy(_).addScaledVector(d,-R+k(-P,P)),this.bp.y-=T,this.said<1&&(this.said=1,l.add("flash",this.rp,Ne,.2,1.1,.4),i.say("purple-red")),this.said<2&&m>wn.blueAt&&(this.said=2,l.add("flash",this.bp,Ie,.2,1.1,.4),i.say("purple-blue")),this.said<3&&m>wn.mergeAt&&(this.said=3,i.say("purple-merging"));let D=S*(.1+M*.03)*(1-b),I=y*(.1+M*.03)*(1-b);if(this.r.set(this.rp,D,1+M*.5,e),this.b.set(this.bp,I,1+M*.5,e),this.o.set(_,M>.55?ot(.55,1,M)*.1+b*.2:0,.6+M*.8,e),M<.98&&Kt(this.rp,Ne,1.8*S*(1-b),4,-1.6*S),y&&Kt(this.bp,Ie,1.8*y*(1-b),4,1.6*y),M>.3&&Kt(_,Nt,3.5*M,4+M*7,-2*M),i.out.lift=Math.max(i.out.lift,.3+M),i.out.flutter=1,i.out.aura.set(.14*S,.02,.3*y).multiplyScalar(.5+M),f&&(S&&s.outflow(this.rp,.05,Ne,2,1.6,.006,.4),y&&s.inflow(this.bp,.15,.6,Ie,3,10,.007),M>.05)){for(let H=0;H<1+M*3;H++)Math.random()<.3+M*.6&&a.add(this.rp,this.bp,Math.random()<.5?Ne:Ie,.006+M*.008,.1,.3);s.inflow(_,.4,2.2,Nt,Math.floor(2+M*7),14,.008),s.chips(n.p,2.2,Math.floor(M*3),1.6,.6)}(this.pulse=(this.pulse||0)-e)<0&&M>.05&&(this.pulse=Pt(.4,.1,M),l.add("shell",_,Nt,1.6+M,.1,.35)),i.both(.1+S*.1+y*.15+M*.55,20),m>=wn.done&&(this.state="ready",this.t=0,this.snd=null,this.fresh=[!1,!1],this.size=.3,l.add("flash",_,Nt,1,5,.55),l.add("flash",_,Ot,.4,2.2,.3),l.add("shell",_,Nt,.2,6,.8),l.add("disc",_,Nt,.3,9,.9),s.outflow(_,.3,Nt,140,8,.015,.8),i.boomRing(_,Nt,.8,14),i.both(1,400),i.say("purple-ready"))}else if(this.state==="ready"){this.t+=e;let m=t[1].gone?0:1;if(t[0].gone&&t[1].gone)return this.cancel();t.forEach((M,b)=>{M.trigger<.3&&(this.fresh[b]=!0)}),this.size=Pt(this.size,.62,mt(2.5,e));let _=this.aim(m),S=Gd.copy(c[m].palm).addScaledVector(_,.5+this.size*1.25);S.y=Math.max(S.y,this.size+.1),this.pos.lerp(S,mt(11,e)),this.r.set(this.rp,0,0,e),this.b.set(this.bp,0,0,e),this.o.set(this.pos,this.size,1.25,e),this.halo(this.pos,this.size,e,1),i.out.lift=1,i.out.flutter=1,i.out.aura.set(.2,.04,.42),i.both(.3,20),g=.8;let y=t.findIndex((M,b)=>this.fresh[b]&&M.trigger>.5);y>=0?this.shoot(y):this.t>wn.hold&&this.cancel()}else this.r.set(this.rp,0,0,e),this.b.set(this.bp,0,0,e),this.shots.length||this.o.set(this.pos,0,0,e);this.fly(e),this.blow(e),this.shots.some(m=>m.purple)&&(g=1),o.loop("purple_loop",g,this.shots.find(m=>m.purple)?.p||this.pos,this.state==="ready"?1:1.3),this.scorch=Math.max(0,this.scorch-e/25),this.scar=Math.max(0,this.scar-e/25),this.land.cut[1].y=ge(this.scar*4),this.land.blobs[2].w=ge(this.scorch*3)*.78}pose(e){this.state==="ready"?e.forEach((t,n)=>{t.raw!=="fist"&&n===(e[1].gone?0:1)&&(t.pose="flick")}):this.state==="make"&&e.forEach(t=>{t.pose="pray",t.charge=ge(this.t/wn.done)*.6}),this.flick.forEach((t,n)=>{t>0&&(e[n].pose="flicked")})}aim(e){return this.P.avatar.fdir[e].clone().lerp(this.P.fwd,.35).normalize()}halo(e,t,n,i){let{parts:s,arcs:a,shocks:l}=this.P.fx;if(Kt(e,Nt,3*i,6+t*8,-2.6),this.P.beat){s.inflow(e,t*2,t*5.5,Nt,5,16,.012),s.outflow(e,t,Co,2,3,.007,.4);for(let o of[Ne,Ie,Co])Math.random()<.4&&a.add(e.clone().addScaledVector(Oe(),t*.9),e.clone().addScaledVector(Oe(),t*k(1.5,2.6)),o,.008+t*.012,.12,.4);e.y<3&&(s.chips(e,2+t,2,1.6,1),s.rocks(e,2+t,1,2,e))}(this.pulse=(this.pulse||0)-n)<0&&(this.pulse=.3,l.add("shell",e,Nt,t,t*3.4,.5))}shoot(e){let t=this.P,{parts:n,shocks:i,sound:s}=t.fx,a=this.aim(e);this.flick[e]=.7,this.state=null,t.reds[e].spent=!0,this.shots.push({purple:!0,p:this.pos.clone(),dir:a,r:this.size,t:0,ring:0}),s.play("flick",{p:t.kin[e].palm,vol:1.2}),s.play("purple_shot",{vol:1.7}),t.both(1,500),t.say("purple-shot"),i.add("flash",this.pos,Nt,1,4.5,.3);for(let l=0;l<4;l++)t.later(l*.05,()=>i.add("ring",this.pos.clone().addScaledVector(a,l*.8),Nt,.4,2.4+l*.5,.5,a));t.streaks(this.pos,a,Nt,90,14,40,.3),n.chips(t.kin[e].palm,2.5,80,5,6),t.boomRing(this.pos,Nt,1,20)}redBolt(e,t){let n=null,i=.82;for(let s of this.P.blues)if(s.on&&(s.state==="hang"||s.state==="max")){let a=s.p.clone().sub(e).normalize().dot(t);a>i&&(i=a,n=s)}this.shots.push({p:e.clone(),dir:t.clone(),r:.24,t:0,ring:0,to:n})}fly(e){let t=this.P,{parts:n,shocks:i}=t.fx,s=!1;this.shots=this.shots.filter(a=>{a.t+=e,a.to&&a.to.on&&a.dir.lerp(ta.copy(a.to.p).sub(a.p).normalize(),mt(14,e)).normalize(),a.p.addScaledVector(a.dir,(a.purple?wn.shotSpeed*ot(-.1,.25,a.t):26)*e);let l=Math.max(Math.abs(a.p.x),Math.abs(a.p.z))>Et-.5;if(a.purple){if(a.r=Pt(a.r,1.25,mt(4,e)),a.p.y<a.r*.75&&(a.p.y=a.r*.75,a.dir.y=Math.max(0,a.dir.y),a.dir.normalize()),this.pos.copy(a.p),this.o.set(a.p,a.r,1.4,e),this.halo(a.p,a.r,e,1.2),t.out.flutter=1,a.p.y<3.2){let o=this.land.cut;a.cut||(a.cut=!0,this.scar=0,o[0].set(a.p.x,a.p.z,a.p.x,a.p.z)),this.scar=1,o[0].z=a.p.x,o[0].w=a.p.z,o[1].x=a.r*1.15}return t.beat&&(t.streaks(a.p,a.dir.clone().negate(),Nt,12,5,18,.6),a.p.y<3.5&&(n.chips(a.p,1.6,14,7,4),n.smoke(ta.set(a.p.x,.3,a.p.z),.6,2,tg,3,.9))),(a.ring-=e)<0&&(a.ring=.06,i.add("ring",a.p,Nt,a.r,a.r*3,.4,a.dir)),t.each(o=>{!o.dead&&o.center.distanceTo(a.p)<a.r+1.1&&(o.launch(a.dir,30),t.hit(9999,"#d9a8ff"),a.end??=a.t+.4)}),l||a.t>(a.end??1.5)||a.t>1.5?(this.o.set(a.p,0,0,e),this.nuke(a.p,.85),!1):!0}s=!0,this.bolt.set(a.p,a.r,1.3,e),Kt(a.p,Ne,3,6,-2.5),t.beat&&(t.streaks(a.p,a.dir.clone().negate(),Ne,8,3,12,.5),n.outflow(a.p,.1,Ne,4,3,.01,.35),a.p.y<2.5&&n.chips(a.p,.8,4,4,2));for(let o of t.blues)if(o.on&&(o.state==="hang"||o.state==="max")&&o.p.distanceTo(a.p)<o.r+.75)return o.on=!1,o.vis.set(o.p,0,0,e),this.bolt.set(a.p,0,0,e),t.say("red-meets-blue"),this.nuke(o.p,1.25,!0),!1;return l||a.t>.95&&!a.to||a.t>2||a.p.y<.1?(i.add("flash",a.p,Ne,.5,3,.3),i.add("shell",a.p,Ne,.2,3,.5),n.outflow(a.p,.2,Ne,60,8,.015,.5),!1):!0}),s||this.bolt.set(this.pos,0,0,e)}nuke(e,t,n){let i=this.P,{parts:s,arcs:a,shocks:l,sound:o}=i.fx,c=e.clone(),h=.5;c.y=Math.max(c.y,1.2),i.say("hollow-purple-nuke"),o.play("purple_nuke",{vol:2}),i.both(.4,450);for(let u=0;u<4;u++)i.later(u*.1,()=>{l.add("shell",c,u%2?Ne:Ie,6*t,.1,.3),s.inflow(c,2,9,u%2?Ne:Ie,26,34,.025);for(let d=0;d<4;d++)a.add(c,c.clone().addScaledVector(Oe(),2.5),d%2?Ne:Ie,.04,.16,.35)});n&&l.add("flash",c,Ot,.5,4,.3),i.later(h,()=>{let u=Math.max(2,i.headP.distanceTo(c)-2);this.nukes.push({p:c,t:0,m:t,r:Math.min(7.5*t,u)}),i.both(1,1200),l.add("flash",c,Nt,4,17*t,.7),l.add("flash",c,Ot,2,8*t,.35),l.add("shell",c,Ot,.5,8*t,.45),l.add("shell",c,Nt,.5,17*t,1.3),l.add("disc",c,Nt,1,24*t,1.5);for(let f=1;f<4;f++)i.later(f*.17,()=>{l.add("shell",c,f%2?Co:Nt,1,(9+f*4)*t,1.1),l.add("disc",c,Nt,1,(12+f*6)*t,1.2)});s.outflow(c,.5,Nt,330,24*t,.04,1.1),s.outflow(c,.5,Co,90,13,.025,1),s.chips(c,6*t,170,13,9);for(let f=0;f<14;f++)a.add(c,c.clone().addScaledVector(Oe(),k(3,8)*t),[Nt,Ne,Ie][f%3],.06,.35,.28);i.boomRing(c,Nt,2.2,20);let d=this.land.blobs[2];d.x=c.x,d.y=c.z,d.z=7*t,this.scorch=1,i.each(f=>{let p=f.center.clone().sub(c),x=p.length();!f.gone&&x<17*t&&(f.launch(p.setY(Math.abs(p.y)+2.5).normalize(),34),f.dead||i.hit(9999,"#d9a8ff"))})})}blow(e){let t=this.P,{parts:n,arcs:i}=t.fx;this.nukes=this.nukes.filter(s=>{s.t+=e;let a=1-(1-ge(s.t/.9))**3,l=1-ot(1,1.9,s.t);if(s.t<1.9?(this.boom.set(s.p,s.r*(.15+.85*a)*(.6+.4*l),1.5*l,e),Kt(s.p,Nt,7*l,24*s.m,-3*l),t.out.flutter=1):this.boom.set(s.p,0,0,e),t.beat&&s.t<1.5){let o=1+s.t*5.5;n.smoke(ta.set(s.p.x,o,s.p.z),1.2,2,new ue(.34,.2,.42),3,2.2*s.m),n.smoke(ta.set(s.p.x,.5,s.p.z),3+s.t*5,2,tg,6,1.6),s.t<1.2&&i.add(s.p,s.p.clone().addScaledVector(Oe(),s.r*1.3),[Nt,Ne,Ie][Math.random()*3|0],.05,.2,.3)}if(t.beat&&s.t<4)for(let o=0;o<3;o++)n.add({p:ta.set(s.p.x+k(-9,9)*s.m,k(.5,9),s.p.z+k(-9,9)*s.m),v:Gd.set(k(-.3,.3),k(-.5,.3),k(-.3,.3)),c:Math.random()<.3?Co:Nt,s:k(.01,.026),life:k(1.4,3),drag:.2,st:.02});return s.t<4})}},ta=new L,Gd=new L,bM=new L;var st={circleTurns:1.5,handsApart:1,redWait:.4,redCharge:2.4,redReach:15,redPower:25,bluePull:52,blueReach:14,blueLife:5.5,maxBlueCharge:2.2,maxBlueFeed:5,maxBluePull:105,maxBlueReach:22,maxBlueSpeed:24,maxRedWindow:2.5,maxRedCharge:2,maxRedTimes:2,sukuna:1.6,hangTime:40,blackFlash:1/3,hurt:{fist:20,ceFist:90,black:2.5,wind:70,palm:[40,50,130],bluePerSec:45,maxBluePerSec:95,maxBlueEnd:700,red:300},punchSpeed:2,punchPower:13,palmSpeed:1.1,palmHits:3,palmLaunch:27},_n=new ue(.72,.86,1),ch=new ue(1,.45,.35),rs=new ue(.62,.55,.42),Xd=class{constructor(){this.h=[0,1].map(()=>({last:null,dir:null,w:new L,idle:0})),this.progress=0}update(e,t,n,i){let s=t.distanceTo(n)<st.handsApart,a=st.circleTurns*Math.PI*2;return[t,n].forEach((l,o)=>{let c=this.h[o];if(c.idle+=e,!c.last){c.last=l.clone();return}let h=l.clone().sub(c.last),u=h.length();if(u>.5){c.last.copy(l),c.dir=null;return}if(u>=.025){if(h.divideScalar(u),c.dir&&s&&i&&c.idle<.3){let p=ge(c.dir.dot(h),-1,1);if(p<-.3)c.w.multiplyScalar(.4);else{let x=new L().crossVectors(c.dir,h),g=x.length();g>1e-4&&c.w.addScaledVector(x,Math.acos(p)/g)}}c.dir=h,c.last.copy(l),c.idle=0}let d=!i||!s?8:c.idle>.25?4:.5,f=c.w.length();f>0&&c.w.setLength(ge(f-d*e,0,a*1.15))}),this.progress=ge(Math.min(this.h[0].w.length(),this.h[1].w.length())/a),this.progress}clear(){this.h.forEach(e=>e.w.set(0,0,0)),this.progress=0}},hh=class{become(e,t){this.ce&&this.setCE(!1),this.ceK=0,this.hold&&(this.dummy.release(),this.hold=null),this.domain?.stop(),this.purple.busy&&this.purple.cancel(!0),this.sukuna.clear();for(let n of this.blues)n.on&&this.implode(n);this.circle.clear(),this.reds.forEach(n=>{n.snd&&n.snd.stop(),n.snd=null,n.said=!1,n.t=n.win=0,n.max=!1,n.vis.set(n.p,0,0,0)}),this.who=e,this.avatar=t,this.tone=e==="gojo"?Ie:Ne,this.mul=e==="gojo"?1:st.sukuna,this.say("play-"+e)}constructor(e,t,n,i,s,a){Object.assign(this,{fx:t,foes:n,dummy:n[0],avatar:i,hud:a}),this.who="gojo",this.tone=Ie,this.mul=1,this.ce=!1,this.ceT=0,this.ceK=0,this.pressed=!1,this.headP=new L,this.dot=0,this.dotT=0,this.purple=new lh(e,this,s),this.circle=new Xd,this.blues=[0,1].map(()=>({on:!1,vis:new oi(e,Ie,1),p:new L,v:new L})),this.seed=new oi(e,Ie,1),this.reds=[0,1].map(()=>({t:0,mt:0,win:0,spent:!1,vis:new oi(e,Ne,-1),p:new L})),this.kin=[0,1].map(()=>({trail:[],v:new L,sp:0,palm:new L,out:new L})),this.prevGrip=[!1,!1],this.shock={t:9},this.clock=0,this.tick=0,this.timers=[],this.gusts=[],this.punch=[0,1].map(()=>({ready:!0,cool:0})),this.hold=null,this.ext=0,this.fwd=new L(0,0,-1),this.flat=new L(0,0,-1),this.out={lift:0,flutter:0,aura:new L},this.log=[],this.haptic=()=>{}}each(e){let t=this.dummy;for(let n of this.foes)this.dummy=n,e(n);this.dummy=t}target(){if(this.hold||this.punch.some(n=>n.pow||n.swing>0))return;let e=null,t=1e9;for(let n of this.foes){let i=Wd.copy(n.center).sub(this.headP).setY(0),s=i.length()||.01,a=Math.min(...this.kin.map(o=>n.near(o.palm).d)),l=a<.5?a-9:s*(1.7-i.dot(this.flat)/s);(n.dead||n.gone)&&(l+=40),n===this.dummy&&(l-=.12),l<t&&(t=l,e=n)}this.dummy=e}say(e){this.log.push({e,t:+this.clock.toFixed(2)}),this.log.length>60&&this.log.shift()}later(e,t){this.timers.push({t:this.clock+e,fn:t})}setCE(e){let{parts:t,arcs:n,shocks:i,sound:s}=this.fx,a=this.headP.clone().setY(this.headP.y*.55);if(e!==this.ce)if(this.ce=e,this.ceT=0,this.say(e?"ce-on":"ce-off"),s.play(e?"ce_on":"ce_off",{vol:e?1.4:.9}),this.both(e?1:.4,e?350:120),e){let l=this.tone;i.add("disc",a,l,.3,6,.8),i.add("disc",a,Ot,.2,3,.5),i.add("shell",a,l,.3,4,.7),t.chips(a,1.6,60,5,3),t.smoke(new L(a.x,.2,a.z),.5,8,rs,4,.7),this.boomRing(a,l,.8,13);for(let o=0;o<70;o++){let c=k(6.28),h=k(.3,.8);t.add({p:new L(a.x+Math.cos(c)*h,k(.1,1.2),a.z+Math.sin(c)*h),v:new L(Math.cos(c)*.5,k(2,7),Math.sin(c)*.5),c:Math.random()<.2?Ot:l,s:k(.01,.028),life:k(.4,1),drag:1.4,st:.06})}for(let o=0;o<6;o++)n.add(a,a.clone().addScaledVector(Oe(),k(.7,1.5)),l,.012,.25,.35)}else{let l=this.tone;this.purple.busy&&this.purple.cancel();for(let o of this.blues)o.on&&(o.state==="hover"||o.state==="held")&&this.implode(o);this.circle.clear(),t.outflow(a,.4,l,40,1.5,.01,.8)}}needCE(){this.hud.hint("Press X + A for Cursed Energy")}aura(e){let{parts:t,arcs:n}=this.fx,i=this.avatar.bones;if(this.ceT+=e,this.ceK=Pt(this.ceK,this.ce?1:0,mt(5,e)),this.fx.sound.loop("ce_loop",this.ce?.32:0,this.headP),!this.ce)return;let s=this.tone;this.out.aura.set(...this.avatar.look.energy).multiplyScalar(.75),this.out.flutter=.35,this.out.lift=.28;let a=this.zone>0;if(this.zone=Math.max(0,(this.zone||0)-e),this.beat){for(let l=0;l<6;l++){let o=i[ng[Math.random()*ng.length|0]].getWorldPosition(new L);if(o.distanceTo(this.headP)<.34)continue;let c=Oe().setY(0).multiplyScalar(k(.05,.12));t.flame(o.add(c),new L(c.x*1.5,k(.6,1.3),c.z*1.5),k(.06,.12),.36,s,.85,.72)}this.kin.forEach((l,o)=>{if(this.lost[o])return;let c=this.enchant[o],h=this.hq[o];for(let u=0;u<(c?3:1);u++){let d=Oe().multiplyScalar(.045).add(l.palm);c&&d.addScaledVector(this.fingers(h),.03),t.flame(d,Oe().multiplyScalar(.18).addScaledVector(l.v,-.22).add(Wd.set(0,c?.75:.5,0)),c?k(.05,.085):k(.022,.036),c?.26:.22,s,1,c?.55:.66)}Math.random()<(c?.12:.03)&&n.add(l.palm,l.palm.clone().addScaledVector(Oe(),k(.1,.2)),s,.004,.1,.35),a&&Math.random()<.22&&(n.add(l.palm,l.palm.clone().addScaledVector(Oe(),k(.12,.3)),Ot,.008,.13,.35,!0),t.sparks(l.palm,1,.5,1.6,.008,.3))})}this.kin.forEach((l,o)=>{this.enchant[o]&&Kt(l.palm,s,.8,.9,0)})}fingers(e){return TM.set(0,-1,0).applyQuaternion(e)}hit(e,t="#fff",n){let i=this.dummy;if(i.dead||(this.hud.damage(e,i.center,t),n&&this.hud.damage(n,i.center,t),!i.hurt(e)))return;this.say("dummy-killed");let{parts:s,shocks:a,sound:l}=this.fx;l.play("ko",{p:i.center,vol:1.4}),a.add("flash",i.center,Ot,.5,2.6,.35),a.add("shell",i.center,ch,.2,2.6,.5),s.outflow(i.center,.2,ch,70,6,.014,.7),this.both(.8,200)}bleed(e,t,n){let i=this.dummy;i.dot=(i.dot||0)+e*t,i.dotT=(i.dotT||0)+t,i.dotT>.4&&i.dot>=1&&(this.hit(i.dot,n),i.dot=0,i.dotT=0)}both(e,t){this.haptic(0,e,t),this.haptic(1,e,t)}track(e,t){let n=t.getWorldQuaternion(new bt);e.forEach((i,s)=>{let a=this.kin[s],l=this.avatar.scale;a.out.set(s?-1:1,0,0).applyQuaternion(i.q),a.palm.set((s?-1:1)*.075,-.02,0).multiplyScalar(l).applyQuaternion(i.q).add(i.p);let o=a.trail,c=t.worldToLocal(a.palm.clone());for(o.push({p:c,t:this.clock});o.length>2&&this.clock-o[0].t>.3;)o.shift();let h=o[0];for(let d of o)this.clock-d.t>=.065&&(h=d);let u=this.clock-h.t;u>.01?a.v.copy(c).sub(h.p).divideScalar(u).applyQuaternion(n):a.v.set(0,0,0),a.sp=a.v.length()}),this.rq=n}swipe(){for(let[e,t]of this.kin.entries()){if(this.lost?.[e])continue;let n=t.trail;if(n.length<3)continue;let i=0;for(let l=1;l<n.length;l++)i+=n[l].p.distanceTo(n[l-1].p);let s=n[n.length-1].p.clone().sub(n[0].p),a=s.length();if(a>.4&&a/i>.93&&t.sp>1.3)return{i:e,dir:s.divideScalar(a).applyQuaternion(this.rq)}}return null}update(e,t,n,i){this.clock+=e,this.dtNow=e;let{sound:s}=this.fx,a=n.p;this.beat=(this.tick+=e)>1/60,this.beat&&(this.tick=0);for(let d=this.timers.length;d--;)this.timers[d].t<=this.clock&&this.timers.splice(d,1)[0].fn();this.out.lift=0,this.out.flutter=0,this.out.aura.set(0,0,0),this.fwd.set(0,0,-1).applyQuaternion(n.q),Math.abs(this.fwd.y)<.95&&this.flat.set(this.fwd.x,0,this.fwd.z).normalize(),this.snd={gather:0,gp:null,gr:1,pull:0,pp:null,max:0,mp:null,mr:1},this.track(t,i),this.lost=t.map(d=>d.gone),this.enchant=t.map(d=>this.ce&&d.grip>.5&&d.trigger>.5),this.hq=t.map(d=>d.q),this.headP.copy(n.p),this.target();let l=t[0].face>.5&&t[1].face>.5;l&&!this.pressed&&this.setCE(!this.ce),this.pressed=l,this.aura(e);let o=this.who==="gojo";o&&this.domain?.input(e,t),this.purple.update(e,o?t:wM,n),this.domain?.update(e);{let d=this.blues.some(f=>f.on&&(f.state==="max"||f.state==="sweep"));for(let f of this.foes)f.wait=d}let c=0;o?(c=this.gather(e,t,a),this.poses(e,t,c),this.purple.pose(t),this.domain?.pose(t)):(this.seed.set(this.kin[0].palm,0,0,e),this.pushed=0,this.mid=this.headP,this.sukuna.pose(e,t,n)),this.melee(e,t,a),this.sukuna.update(e,t,n,!o);for(let d of this.blues)this.blue(e,d,t,a,c);o&&t.forEach((d,f)=>this.red(e,d,f,c,a)),this.windUpdate(e);let h=this.shock;h.t+=e,yt.uS.value.w=h.t*(h.v||15),yt.uSA.value=h.t<1.1?(h.power||0)*(1-h.t/1.1):0,h.t<.35&&(Kt(h.p,h.c,5*(1-h.t/.35)*h.power,9*Math.max(1,h.power),0),this.out.flutter=1);let u=this.snd;s.loop("blue_gather",u.gather,u.gp,u.gr),s.loop("blue_pull",u.pull,u.pp),s.loop("max_blue",u.max,u.mp,u.mr)}gather(e,t,n){let{parts:i,arcs:s,shocks:a,sound:l}=this.fx,o=this.reds.some(m=>m.t>st.redWait||m.max),c=this.blues.some(m=>m.on&&m.state==="held"),h=t.some(m=>m.grip>.5&&m.trigger>.5)||t.some(m=>m.gone)||this.purple.busy||this.purple.near,u=this.mid=this.kin[0].palm.clone().add(this.kin[1].palm).multiplyScalar(.5),d=this.blues.find(m=>m.on&&(m.state==="max"||m.state==="sweep")),f=this.blues.find(m=>m.on&&m.state==="hover"&&m.p.distanceTo(u)<.7),p=this.circle.update(e,t[0].local,t[1].local,!o&&!c&&!h&&!this.hold&&(d||f||this.blues.some(m=>!m.on)));if(!this.ce&&p>.3)return this.needCE(),this.circle.clear(),0;let x=this.kin.map(m=>m.palm.clone().sub(n).dot(this.flat)),g=(x[0]+x[1])/2;if(this.pushed=g-this.ext,this.ext=Pt(this.ext,g,mt(3,e)),!d&&!f&&p>.12){let m=ot(.12,1,p);if(this.seed.set(u,.012+m*.055,.35+m*.8,e),Object.assign(this.snd,{gather:.15+m*.75,gp:u,gr:.85+m*.5}),Kt(u,Ie,m*1.1,2.4,m*.5),this.out.lift=Math.max(this.out.lift,m*.5),this.out.flutter=Math.max(this.out.flutter,m*.5),this.out.aura.set(.02,.1,.3).multiplyScalar(m),this.beat){i.inflow(u,.15,.55,Ie,1+Math.floor(m*4),9,.006);for(let _ of this.kin)Math.random()<m*.25&&s.add(_.palm,u,Ie,.004,.09,.3)}this.both(.1+m*.4,20)}else this.seed.set(u,0,0,e);if(!d&&!f&&p>=1){let m=this.blues.find(_=>!_.on);this.circle.clear(),m&&(Object.assign(m,{on:!0,state:"hover",age:0,hand:-1,r:.067,kick:0,q:0,ready:!1,armed:!1,fed:0,idle:0,caught:!1,ending:!1}),m.p.copy(u),m.v.set(0,0,0),a.add("shell",u,Ie,.6,.06,.3),a.add("flash",u,Ie,.5,1.1,.35),l.play("blue_form",{p:u,from:.3}),this.both(.9,120),this.say("blue-made"))}return p}poses(e,t,n){let{sound:i}=this.fx;t.forEach((s,a)=>{let l=s.grip>.5,o=s.trigger>.5,c=this.kin[a],h=this.reds[a];if(s.raw=s.gone?"none":l&&o?"fist":l?"point":o?"two":"open",s.pose=s.raw==="open"?h.max||c.sp>1&&this.hold?"palm":n>.08?"cup":"open":s.raw,s.charge=0,l&&!this.prevGrip[a]){let u=this.blues.find(d=>d.on&&d.state==="hover"&&d.age>.15&&d.p.distanceTo(c.palm)<.24+d.r);if(u)u.state="held",u.hand=a,u.ready=!1,u.q=0,i.play("blue_grab",{p:u.p,vol:.8}),this.haptic(a,.7,60),this.say("blue-grabbed");else if(!this.hold){let d=this.dummy.near(c.palm);d.d<.24&&(this.hold={i:a,k:d.k,hits:0,cool:0,since:0,clear:!0},this.dummy.grab(d.k,c.palm),i.play("dummy_grab",{p:c.palm}),this.haptic(a,.6,70),this.say("dummy-grabbed"))}}this.prevGrip[a]=l})}melee(e,t,n){let{parts:i,arcs:s,shocks:a,sound:l}=this.fx,o=this.dummy,c=this.hold;if(c){let h=t[c.i],u=1-c.i,d=t[u],f=this.kin[u];if(h.pose="grab",c.cool-=e,c.since+=e,c.since>4&&(c.hits=0),h.grip<.35||!o.pin)o.release(),this.hold=null,this.say("dummy-released");else{o.pin.p.copy(this.kin[c.i].palm);let p=o.near(f.palm);if((p.d>.3||f.sp<.5)&&(c.clear=!0),d.raw==="open"&&c.clear&&c.cool<=0&&f.sp>st.palmSpeed&&p.d<.25){c.hits++,c.cool=.2,c.since=0,c.clear=!1;let x=f.palm.clone(),g=f.v.clone().normalize(),m=c.hits/st.palmHits;if(this.say("palm-"+c.hits),a.add("flash",x,_n,.25,.6+m*.9,.22),a.add("ring",x,_n,.06,.5+m*1.1,.32,g),a.add("shell",x,_n,.05,.35+m*.5,.28),i.outflow(x,.04,_n,18+c.hits*14,3+c.hits*1.6,.008,.35),i.smoke(x,.08,4,rs,1.6,.22),o.flash(Ot,.8),o.shove(x,g,2.5+c.hits),this.haptic(u,.6+m*.4,90),this.haptic(c.i,.4+m*.4,90),c.hits>=st.palmHits){let _=this.flat.clone().lerp(g,.15).setY(.24).normalize();this.hold=null,o.release(),o.launch(_,st.palmLaunch),this.hit(st.hurt.palm[2]*this.mul),this.say("palm-launch"),l.play("palm_launch",{p:x,vol:1.4}),this.both(1,240);for(let S=0;S<4;S++)this.later(S*.05,()=>a.add("ring",x.clone().addScaledVector(_,.3+S*.8),_n,.1,1+S*.5,.5,_));a.add("disc",x,_n,.2,5,.6),i.chips(x,1.2,50,4,4.5),i.smoke(x,.2,12,rs,5,.6),this.streaks(x,_,_n,50,12,26,.3);for(let S=0;S<6;S++)s.add(x,x.clone().addScaledVector(Oe(),k(.5,1.4)),_n,.012,.18,.25);this.boomRing(x,_n,.3,18),this.trail=.55}else this.hit(st.hurt.palm[c.hits-1]*this.mul),l.play("palm_hit",{p:x,rate:.9+c.hits*.14,vol:1.2})}}}this.trail>0&&(this.trail-=e,this.beat&&(i.smoke(o.center,.15,1,rs,.4,.35),this.streaks(o.center,this.flat.clone().negate(),_n,2,1,4,.4))),t.forEach((h,u)=>{let d=this.kin[u],f=this.punch[u];if(f.cool-=e,d.sp<.9&&(f.ready=!0),f.pow){f.swing-=e;let m=()=>{let _=f.pow;return f.pow=0,f.swing=0,_};if(h.raw==="fist"&&o.near(d.palm).d<.17)this.strike(u,f.dir,m());else if(f.swing<=0){let _=m();this.gust(d.palm.clone().addScaledVector(f.dir,.12),f.dir,_)}}else(f.swing=(f.swing||0)-e)>0&&o.near(d.palm).d<.14&&(f.swing=0,this.hit(st.hurt.fist*this.mul),o.launch(f.dir.clone().setY(.15).normalize(),3.5*this.mul),o.flash(Ot,.5),l.play("palm_hit",{p:d.palm,rate:1.15}),this.haptic(u,.8,80),a.add("flash",d.palm,_n,.1,.5,.15),this.say("fist-hit"));if(h.raw!=="fist"||h.pose!=="fist"||!f.ready||f.cool>0||d.sp<st.punchSpeed)return;let p=d.v.clone().normalize();if(p.dot(this.fwd)<.4)return;if(p.lerp(this.fwd,.4).normalize(),f.ready=!1,f.cool=.22,!this.ce){f.swing=.22,f.dir=p;return}let x=ge(d.sp/3,.8,1.6),g=o.near(d.palm).d;if(this.haptic(u,.9,110),!o.dead&&g<.8&&o.center.clone().sub(d.palm).setY(0).normalize().dot(p)>.5){f.swing=.2,f.dir=p,f.pow=x;return}this.gust(d.palm.clone().addScaledVector(p,.12),p,x)})}strike(e,t,n){let{parts:i,shocks:s,sound:a}=this.fx,l=this.dummy,o=this.kin[e].palm.clone().addScaledVector(t,.08);if(this.say("ce-punch"),this.sure||Math.random()<st.blackFlash)return this.blackFlash(e,o,t,n);l.launch(t.clone().setY(t.y*.5+.22).normalize(),11*n*this.mul),this.hit(st.hurt.ceFist*n*this.mul);let c=this.tone;l.flash(c,.9),this.both(.4,60),this.haptic(e,1,140),a.play("palm_hit",{p:o,rate:.85,vol:1.3}),a.play("punch_wind",{p:o,vol:.7}),s.add("flash",o,c,.2,1.3,.2),s.add("ring",o,_n,.06,1.1,.3,t),s.add("shell",o,c,.05,.8,.3);for(let h=0;h<16;h++)i.flame(o.clone(),Oe().multiplyScalar(.6).add(t).multiplyScalar(k(1.5,5)),k(.05,.1),.3,c);this.streaks(o,t,c,26,6,18,.5)}blackFlash(e,t,n,i){let{parts:s,arcs:a,shocks:l,sound:o,shade:c}=this.fx,h=this.dummy;this.say("black-flash"),o.play("black_flash",{vol:1.9}),this.both(1,420),this.zone=6,this.fx.freeze=.15,c.hit(t);let u=Oe().cross(n).normalize(),d=(f,p,x,g)=>{for(let m=0;m<f;m++){let _=u.applyAxisAngle(n,6.283/f+k(-.4,.4)).clone().addScaledVector(n,k(-.25,1)).normalize();a.black(t,_,p*k(.6,1.3),x,g)}};l.add("ink",t,Ne,.9,1.5,.3),l.add("flash",t,Ne,.8,3,.45),d(8,1.7,.034,.32),s.sparks(t,70,2,11,.016,.7),s.outflow(t,.05,Ne,60,9,.012,.5),this.later(.13,()=>{let f=h.center.clone();d(5,2.4,.04,.34),l.add("ring",t,Ne,.1,3.2,.4,n),l.add("shell",t,Ne,.1,2.8,.45),l.add("disc",t,Ne,.3,7,.7),s.chips(t,1.6,90,6,5),s.rocks(t,1.2,14,5),s.smoke(new L(f.x,.3,f.z),.4,9,rs,5,.8),this.streaks(t,n,Ne,60,12,32,.3),this.boomRing(t,Ne,1.2,20)});for(let f=0;f<9;f++)this.later(.2+f*.055,()=>{let p=h.center;for(let x=0;x<2;x++)a.black(p,Oe(),k(.4,.9),.017,.14);s.sparks(p,5,1,4,.011,.4)});h.launch(n.clone().setY(n.y*.5+.2).normalize(),26+4*i),h.flash(Ne,1),this.hit(st.hurt.ceFist*st.hurt.black*i*this.mul,"#ff3344","BLACK FLASH")}gust(e,t,n){let{parts:i,shocks:s,sound:a}=this.fx;this.say("punch-wind"),a.play("punch_wind",{p:e.clone().addScaledVector(t,.6),vol:.9+n*.3,rate:k(.92,1.08)}),this.gusts.push({p:e,dir:t,pow:n,t:0,ring:0}),s.add("flash",e,_n,.15,.7*n,.16),s.add("ring",e,_n,.06,.6*n,.25,t),this.streaks(e,t,_n,34,9,24,.22);for(let l=0;l<9;l++)i.flame(e.clone(),Oe().multiplyScalar(.35).add(t).multiplyScalar(k(2,6)),k(.04,.08),.26,this.tone);e.y<1.9&&i.smoke(new L(e.x,.2,e.z).addScaledVector(t,.8),.3,5,rs,2,.4)}streaks(e,t,n,i,s,a,l){for(let o=0;o<i;o++)this.fx.parts.add({p:e.clone().addScaledVector(Oe(),.07),v:Oe().multiplyScalar(l).add(t).normalize().multiplyScalar(k(s,a)),c:Math.random()<.3?Ot:n,s:k(.006,.015),life:k(.18,.5),a:.75,drag:2,st:.05})}windUpdate(e){let{parts:t,shocks:n}=this.fx,i=this.dummy;this.gusts=this.gusts.filter(s=>{s.t+=e,s.p.addScaledVector(s.dir,19*e);let a=.4+s.t*2.2,l=1-s.t/.55;if(l<=0)return!1;if(Kt(new L(s.p.x,Math.max(.2,s.p.y*.35),s.p.z),Ot,0,1,-3.2*s.pow*l),(s.ring-=e)<0&&(s.ring=.055,n.add("ring",s.p,_n,a*.35,a*1.15*s.pow,.3,s.dir)),this.beat){let o=new L(0,1,0).cross(s.dir).normalize(),c=new L().crossVectors(s.dir,o);for(let h=0;h<5;h++){let u=s.t*38+h*1.257,d=o.clone().multiplyScalar(Math.cos(u)).addScaledVector(c,Math.sin(u));t.add({p:s.p.clone().addScaledVector(d,a*.6),v:s.dir.clone().multiplyScalar(9).addScaledVector(d,2.5),c:_n,s:.011,life:.32,a:.7*l,drag:3,st:.06})}s.p.y<2.4&&t.chips(s.p,.7*a,3,2.6,1.5)}return this.each(o=>{if(!s.hit?.includes(o)&&!o.gone&&o.center.distanceTo(s.p)<.75+a*.5){(s.hit||=[]).push(o);let c=st.punchPower*s.pow*(.5+.5*l)*this.mul;o.launch(s.dir.clone().add(new L(0,.28,0)).normalize(),c),this.hit(st.hurt.wind*s.pow*this.mul),o.flash(Ot,.7),this.fx.sound.play("dummy_hit",{p:o.center}),this.say("punch-hit"),n.add("flash",o.center,_n,.3,1.3,.22)}}),!0})}blue(e,t,n,i,s){let{parts:a,arcs:l,shocks:o,sound:c}=this.fx,h=this.dummy,u=this.beat;if(!t.on){t.vis.set(t.p,0,0,e);return}t.age+=e;let d=0,f=0,p=s>.1;if(t.state==="hover"){if(t.v.multiplyScalar(Math.exp(-4*e)),t.p.addScaledVector(t.v,e),t.p.y+=Math.sin(this.clock*2.4)*6e-4,p&&t.p.distanceTo(this.mid)<.7&&(t.p.lerp(this.mid,mt(9,e)),t.age=.3,t.q=Math.min(1,t.q+e/st.maxBlueCharge),t.q>=1&&!t.ready&&(t.ready=!0,c.play("max_ready",{p:t.p}),o.add("shell",t.p,Ie,1.6,.12,.35),o.add("flash",t.p,Ie,.6,1.6,.35),o.add("disc",t.p,Ie,3.5,.2,.5),this.both(1,200),this.say("max-blue-ready"))),t.ready){t.p.lerp(this.mid,mt(this.mid.distanceTo(t.p)<.6?10:0,e)),this.both(.35,20),u&&Math.random()<.5&&l.add(t.p,t.p.clone().addScaledVector(Oe(),k(.15,.4)),Ie,.007,.1,.35);let x=this.kin.map(g=>g.v.dot(this.flat));if(!this.lost.some(Boolean)&&Math.min(x[0],x[1])>.55&&this.pushed>.1)return this.pushOut(t,i)}if(t.r=Pt(t.r,.085+t.q*.055+(t.ready?.02:0),mt(5,e)),Object.assign(this.snd,{gather:.3+t.q*.6,gp:t.p,gr:1.15-t.q*.35}),this.out.lift=Math.max(this.out.lift,t.q*.8),t.q>.02&&(this.out.aura.set(.02,.1,.3).multiplyScalar(t.q),this.out.flutter=Math.max(this.out.flutter,t.q)),u&&a.inflow(t.p,.2,.5+t.q*1.2,Ie,2+Math.floor(t.q*5),8+t.q*6,.005+t.q*.004),t.age>15)return this.implode(t)}else if(t.state==="held"){let x=n[t.hand],g=this.kin[t.hand];x.pose="grab",t.p.lerp(g.palm,mt(34,e)),t.r=Pt(t.r,.062,mt(8,e)),this.haptic(t.hand,.12,20),Object.assign(this.snd,{gather:.3,gp:t.p,gr:1.2}),u&&a.inflow(t.p,.2,.5,Ie,2,8,.005),x.grip<.35&&(t.hand=-1,t.v.copy(g.v).multiplyScalar(1.8).clampLength(0,19),g.sp>.7?(t.state="fly",t.age=0,t.ending=!1,c.play("blue_throw",{p:t.p.clone().addScaledVector(t.v,.06)}),o.add("shell",t.p,Ie,.08,.7,.35),this.say("blue-thrown")):(t.state="hover",t.age=.2))}else if(t.state==="fly"){let x=t.age<.45?.5:2.6;t.v.multiplyScalar(Math.exp(-x*e)),t.p.addScaledVector(t.v,e),t.p.y<.55&&(t.p.y=.55,t.v.y=Math.abs(t.v.y)*.4),d=ot(0,.3,t.age),t.r=Pt(t.r,.27,mt(3,e));let g=st.blueLife;if(t.age>g-.5&&(t.r=Pt(t.r,.42,mt(6,e))),t.age>g-.33&&!t.ending&&(t.ending=!0,c.play("blue_end",{p:t.p,vol:1.2})),h.center.distanceTo(t.p)<1.1&&t.v.multiplyScalar(Math.exp(-9*e)),this.drag(t,st.bluePull*d,st.blueReach),u&&(a.inflow(t.p,1.4,5.5,Ie,7,19,.019),t.p.y<3&&a.chips(t.p,3.2,3,1,0,t.p),Math.random()<.4&&l.add(t.p,t.p.clone().addScaledVector(Oe(),k(.5,1.2)),Ie,.016,.12,.35)),(t.kick-=e)<0&&(t.kick=.42,o.add("shell",t.p,Ie,3,.25,.42),t.p.y<2.2&&o.add("disc",t.p,Ie,4.6,.4,.5)),d>=this.snd.pull&&(this.snd.pull=d,this.snd.pp=t.p),t.age>g||Math.abs(t.p.x)>Et+12||Math.abs(t.p.z)>Et+12)return this.implode(t)}else if(t.state==="max"){t.p.lerp(t.to,mt(3.4,e));let x=t.fed/st.maxBlueFeed;if(f=.35+x*.65,d=ot(0,.5,t.age),p?(t.fed=Math.min(st.maxBlueFeed,t.fed+e),t.idle=0,this.both(.2+x*.5,20)):t.idle+=e,t.r=Pt(t.r,.3+x*.62,mt(3,e)),this.drag(t,st.maxBluePull*(.45+.55*x)*d,st.maxBlueReach),Object.assign(this.snd,{max:.55+x*.45,mp:t.p,mr:.85+x*.3}),this.out.lift=.4+x*.6,this.out.flutter=1,this.out.aura.set(.03,.14,.45).multiplyScalar(.4+x*.6),this.storm(t,x,e),u&&p&&Math.random()<.5&&l.add(this.kin[Math.random()<.5?0:1].palm,t.p,Ie,.008+x*.008,.1,.12),t.fed>=st.maxBlueFeed&&!t.armed&&(t.armed=!0,t.wait=0,c.play("max_ready",{p:t.p,vol:1.3,rate:.8}),o.add("shell",t.p,Ot,5,.9,.4),o.add("flash",t.p,Ie,2,5,.5),this.both(1,300),this.say("max-blue-armed")),t.armed){t.wait+=e;let g=t.wait>.45&&this.swipe();g&&(t.state="sweep",t.age=0,t.dir=g.dir,t.kick=0,c.play("max_sweep",{vol:1.5}),this.haptic(g.i,1,400),o.add("flash",t.p,Ie,2,6,.35),o.add("ring",t.p,Ot,.5,5,.45,t.dir),this.say("max-blue-swiped"))}if(t.idle>(t.armed?9:3.5))return this.foes.some(g=>g.dead)?this.hang(t):this.implode(t,1)}else if(t.state==="hang"){if(f=.7,t.p.lerp(t.to,mt(2,e)),t.p.y+=Math.sin(this.clock*1.3)*.002,t.r=Pt(t.r,.85,mt(2,e)),Object.assign(this.snd,{max:.5,mp:t.p,mr:.8}),this.storm(t,.25,e),t.age>st.hangTime)return this.implode(t,1)}else{f=1,d=1;let x=Wd.copy(t.dir).multiplyScalar(st.maxBlueSpeed*ot(0,.22,t.age));if(t.p.addScaledVector(x,e),t.p.y<t.r*.8&&(t.p.y=t.r*.8),this.each(g=>{g.carry(t.p,x,3.2,e),t.age>.3&&g.center.distanceTo(t.p)<4&&(g.swept=t)}),this.drag(t,st.maxBluePull,st.maxBlueReach),this.storm(t,1,e),Object.assign(this.snd,{max:1,mp:t.p,mr:1.35}),this.out.flutter=1,u&&(this.streaks(t.p,t.dir.clone().negate(),Ie,9,6,20,.5),t.p.y<3&&(a.chips(t.p,1.8,9,5,3),a.smoke(new L(t.p.x,.2,t.p.z),.5,1,rs,2,.7))),(t.kick2=(t.kick2||0)-e)<0&&(t.kick2=.09,o.add("ring",t.p,Ie,.8,3,.4,t.dir)),t.age>1.15||Math.max(Math.abs(t.p.x),Math.abs(t.p.z))>Et)return this.each(g=>{(g.swept===t||g.center.distanceTo(t.p)<6)&&this.hit(st.hurt.maxBlueEnd,"#8cc8ff"),g.swept=null}),this.foes.some(g=>g.dead)?this.hang(t):this.finishMax(t)}t.vis.set(t.p,t.r,1+f*.25,e),Kt(t.p,Ie,1.6+d*2.2+f*2.5,2.5+d*6+f*6,.4+t.q*.8+d*3+f*2.5),this.out.flutter=Math.max(this.out.flutter,ge(1-t.p.distanceTo(i)/8)*(.35+d*.7))}hang(e){let t=Et-4.5,n=this.headP,{shocks:i,sound:s}=this.fx;e.state="hang",e.age=0,e.to=new L(ge(e.p.x,-t,t),3.6,ge(e.p.z,-t,t));let a=e.to.clone().sub(n).setY(0);a.length()<7&&(a.lengthSq()<.01&&a.copy(this.flat),e.to.copy(n).add(a.setLength(7)),e.to.x=ge(e.to.x,-t,t),e.to.z=ge(e.to.z,-t,t),e.to.clone().sub(n).setY(0).length()<5&&e.to.sub(n).multiplyScalar(-1).setLength(7).add(n),e.to.y=3.6),i.add("shell",e.p,Ie,5,1,.5),i.add("flash",e.p,Ie,1,5,.5),s.play("max_ready",{p:e.p,rate:.65,vol:1.3}),this.both(.8,250),this.say("blue-hangs")}drag(e,t,n){this.each(i=>this.dragOne(i,e,t,n))}dragOne(e,t,n,i){e.attract(t.p,n,i,Math.max(.5,t.r*1.7))<=7||(e.flash(Ie,.18),e.center.distanceTo(t.p)<2.6&&this.bleed(t.state==="fly"?st.hurt.bluePerSec:st.hurt.maxBluePerSec,this.dtNow,"#8cc8ff"),t.caught||(t.caught=!0,this.fx.sound.play("dummy_hit",{p:e.center,vol:.6,rate:.85}),this.say("dummy-pulled")),this.beat&&Math.random()<.35&&this.fx.arcs.add(e.p[Math.random()*15|0],t.p,Ie,.012,.1,.2))}storm(e,t,n){let{parts:i,arcs:s,shocks:a}=this.fx;if(this.beat){i.inflow(e.p,2.5,9,Ie,8+Math.floor(t*7),26,.024+t*.012),i.chips(e.p,4+t*3,4+Math.floor(t*4),1.6,0,e.p),e.p.y<4.5&&Math.random()<.5+t*.5&&i.rocks(e.p,3+t*3,1+(t>.6?1:0),2,e.p);for(let l=0;l<2;l++)Math.random()<.3+t*.5&&s.add(e.p,e.p.clone().addScaledVector(Oe(),e.r+k(.6,1.8+t)),Ie,.022+t*.016,.13,.3)}(e.kick-=n)<0&&(e.kick=Pt(.42,.24,t),a.add("shell",e.p,Ie,4+t*3,e.r,.45),a.add("disc",e.p,Ie,6+t*4,.6,.55))}pushOut(e,t){let{parts:n,shocks:i,sound:s}=this.fx,a=Et-1;e.state="max",e.age=0,e.fed=0,e.idle=0,e.kick=.1,e.caught=!1,e.cut=!1,this.circle.clear(),this.say("max-blue-pushed"),e.to=t.clone().addScaledVector(this.flat,6.5),e.to.set(ge(e.to.x,-a,a),1.9,ge(e.to.z,-a,a)),s.play("max_push",{p:e.p,vol:1.3}),this.both(1,260),i.add("flash",e.p,Ie,.5,2.2,.3);for(let l=0;l<3;l++)this.later(l*.07,()=>i.add("ring",e.p,Ie,.15,1.6+l*.5,.45,this.flat));this.streaks(e.p,this.flat,Ie,60,6,20,.35),n.chips(t,1.8,40,3,4),this.boomRing(t,Ie,.6,13)}finishMax(e){let{parts:t,arcs:n,shocks:i,sound:s}=this.fx,a=e.p.clone(),l=e.dir;e.on=!1,e.vis.set(a,0,0,0),this.say("max-blue-gone"),i.add("shell",a,Ie,7,.1,.28),s.play("max_end",{vol:1.6}),this.both(1,350),this.later(.2,()=>{i.add("flash",a,Ie,2,8,.45),i.add("shell",a,Ie,.3,9,.8),i.add("shell",a,Ot,.2,4,.4),i.add("disc",a,Ie,.5,13,1),t.outflow(a,.3,Ie,260,17,.03,.9),t.chips(a,3.5,110,8,6),t.smoke(a,.8,14,rs,7,1.2);for(let o=0;o<12;o++)n.add(a,a.clone().addScaledVector(Oe(),k(1.5,4)),Ie,.035,.28,.28);this.boomRing(a,Ie,1.5,19),this.each(o=>{o.center.distanceTo(a)<6&&(o.launch(l.clone().add(new L(0,.3,0)).normalize(),32),o.flash(Ie,1))})})}implode(e,t=0){let{parts:n,shocks:i,sound:s}=this.fx;e.on=!1,e.caught=!1,this.say("blue-ended");let a=1+t;i.add("shell",e.p,Ie,1.6*a,.05,.25),i.add("flash",e.p,Ie,.6,2.6*a,.4),i.add("shell",e.p,Ie,.1,3.4*a,.6),n.outflow(e.p,.1,Ie,110,6*a,.015,.7),e.ending||s.play("blue_end",{p:e.p,from:.3,vol:1.2}),e.ending=!1,e.vis.set(e.p,0,0,0),this.shock.t>1.1&&this.boomRing(e.p,Ie,.5,15)}boomRing(e,t,n,i){this.shock={t:0,p:e.clone(),c:t,power:n,v:i},yt.uS.value.set(e.x,0,e.z,0)}red(e,t,n,i,s){let{parts:a,arcs:l,shocks:o,sound:c}=this.fx,h=this.reds[n],u=this.avatar,d=this.kin[n],f=()=>{h.snd&&(h.snd.stop(),h.snd=null,c.play("red_fizzle",{p:h.p,vol:.7})),h.said=!1};h.win=Math.max(0,h.win-e);let p=d.out.dot(this.fwd);!h.max&&h.win>0&&this.ce&&t.raw==="open"&&p>.4&&(h.max=!0,h.mt=0,h.lost=0,h.win=0,h.t=0,h.spent=!1,h.snd=c.play("maxred_charge",{p:d.palm,vol:1.2,rate:2/st.maxRedCharge}),o.add("shell",d.palm,Ne,1.2,.05,.3),this.say("max-red-charging"));let x,g=!1,m;if(h.max){if(t.raw!=="open"||p<.1||!this.ce?h.lost+=e:h.lost=0,h.lost>.3){h.max=!1,f(),a.outflow(h.p,.05,Ne,50,2,.01,.5),this.say("max-red-cancelled"),h.vis.set(h.p,0,0,e);return}g=!0,h.mt+=e,x=ge(h.mt/st.maxRedCharge),m=d.out.clone().lerp(this.fwd,.3).normalize(),h.p.copy(u.palm[n]).addScaledVector(d.out,.07+x*.07)}else{let y=t.pose==="two"&&i<.3&&!this.purple.near&&!this.purple.busy,M=y&&this.ce;if(y&&!this.ce&&(h.dry=(h.dry||0)+e)>.5&&this.needCE(),y||(h.dry=0),!M){f(),h.t>st.redWait+.2&&!h.spent&&(a.outflow(h.p,.02,Ne,24,1.2,.007,.4),this.say("red-cancelled")),h.t=0,h.spent=t.raw==="two"&&h.spent,h.vis.set(h.p,0,0,e);return}if(h.spent){h.vis.set(h.p,0,0,e);return}if(h.t+=e,m=u.fdir[n].clone(),h.p.copy(u.tip[n]).addScaledVector(m,.03),x=ge((h.t-st.redWait)/st.redCharge),x<=0){h.vis.set(h.p,0,0,e);return}h.said||(h.said=!0,h.snd=c.play("red_charge",{p:h.p,vol:.95,rate:2.4/st.redCharge}),this.say("red-glowing"))}let _=g?2:1;t.charge=Math.min(1,x*(g?1.2:1)),h.snd&&h.snd.move(h.p);let S=x>.85?(x-.85)/.15:0;h.vis.set(h.p,(g?.022+x*.085:.008+x*.05)-S*.022*_,.5+x*.8+S*.6,e),Kt(h.p,Ne,(.5+x*2.4)*_,(1.6+x*3.5)*(g?1.5:1),-x*2.4*_),this.out.lift=Math.max(this.out.lift,x*(g?1.3:1)),this.out.flutter=Math.max(this.out.flutter,x),this.out.aura.x+=.4*x*_,this.out.aura.y+=.03*x,this.beat&&(a.outflow(h.p,.015*_,Ne,(1+Math.floor(x*5))*_,(1+x*3)*_,.004+x*.005*_,.45),Math.random()<x*.5*_&&l.add(h.p,h.p.clone().addScaledVector(Oe(),(.08+x*.22)*_),Ne,.004*_,.08,.35),x>.35&&Math.random()<.5*_&&a.chips(s,1.8*_,_,1.4*x*_+.4,.8*_),g&&a.inflow(h.p,.3,1.4,Ne,3,12,.006)),h.pulse=(h.pulse||0)-e,h.pulse<0&&(h.pulse=Pt(.42,.13,x),o.add("shell",h.p,Ne,.03,(.18+x*.6)*(g?1.6:1),.4),g&&o.add("disc",s,Ne,.3,2+x*3,.45)),this.haptic(n,.15+x*.7,20),g&&this.haptic(1-n,x*.4,20),this.hold||this.each(y=>y.attract(h.p,-x*5*_,2.6*_));for(let y of this.blues)if(y.on&&y.state!=="held"&&y.state!=="hang"){let M=y.p.clone().sub(h.p),b=M.length();b<2.5&&y.v.addScaledVector(M.divideScalar(b+.01),x*9*_*e*(1-b/2.5))}x<1||(h.snd&&(h.snd.stop(.03),h.snd=null),h.vis.set(h.p,0,0,e),h.t=0,h.said=!1,h.spent=!g,h.max=!1,h.win=g?0:st.maxRedWindow,this.explode(h.p.clone().addScaledVector(m,.5*_),m,g?st.maxRedTimes:1),this.both(1,260*_))}explode(e,t,n=1){let{parts:i,arcs:s,shocks:a,sound:l}=this.fx,o=n>1,c=o?1.7:1.15;this.say(o?"max-red-burst":"red-burst"),a.add("flash",e,Ne,1,3.4*c,.3),a.add("shell",e,Ne,.1,3.4*c,.55),a.add("shell",e,ch,.1,1.7*c,.28),a.add("shell",e,Ne,.2,7.5*c,.95),a.add("disc",e,Ne,.3,10*c,.9),i.outflow(e,.1,Ne,170*c,14*c,.022*c,.75),i.outflow(e,.05,Ot,40,7,.012,.5);for(let u=0;u<70*n;u++)i.add({p:e,v:Oe().lerp(t,o?.7:.45).multiplyScalar(k(9,24)*c),c:Ne,s:k(.012,.03)*c,life:k(.35,.9),drag:1.8,st:.06});for(let u=0;u<40;u++)i.add({p:e.clone().addScaledVector(Oe(),k(.3,2)*c),v:Oe().multiplyScalar(.5).add(EM),c:Ne,s:k(.006,.013),life:k(1.2,2.8),drag:.6,g:-.35,st:.02});i.smoke(e,.3,14,new ue(.55,.06,.07),5*c,.8*c),i.chips(e,2.4*c,90,5.5*c,5*c);for(let u=0;u<12;u++)s.add(e,e.clone().addScaledVector(Oe(),k(.8,2.6)*c),Ne,.022*c,.22,.28);if(o)for(let u=1;u<=5;u++)this.later(u*.055,()=>{let d=e.clone().addScaledVector(t,u*2.3);a.add("ring",d,Ne,.4,2.4+u*.5,.5,t),this.streaks(d,t,Ne,26,12,34,.35),d.y<3.5&&(i.chips(d,1.6,26,7,4),i.smoke(new L(d.x,.3,d.z),.5,3,rs,4,.9)),s.add(e,d,ch,.05,.22,.12)});l.play(o?"maxred_burst":"red_burst",{vol:o?1.9:1.5}),this.boomRing(e,Ne,o?1.8:1.1,o?21:16),o&&this.purple.redBolt(e,t);let h=st.redReach*(o?1.4:1);this.each(()=>{let u=this.dummy.blast(e,st.redPower*n,h,t);u>0&&(this.hit(st.hurt.red*n*ge(u/(st.redPower*n),.35,1.15),"#ff9a8c"),this.dummy.flash(Ne,1),l.play("dummy_hit",{p:this.dummy.center}),this.say("dummy-blasted"))});for(let u of this.blues)if(u.on&&u.state!=="held"&&u.state!=="hang"&&!(o&&u.state==="max")){let d=u.p.clone().sub(e),f=d.length();f<h&&(u.v.addScaledVector(d.divideScalar(f+.01).lerp(t,.3),24*n*(1-f/h)),s.add(e,u.p,Ot,.02,.25,.15),a.add("shell",u.p,Ie,.1,1,.4),l.play("clash",{p:u.p,vol:.9,gap:.2}),u.state!=="fly"&&(u.state="fly",u.age=0,u.ready=!1,u.ending=!1),this.say("blue-repelled"))}}},wM=[0,1].map(()=>({grip:0,trigger:0,face:0,face2:0,p:new L,q:new bt,local:new L})),ng=["bone_Hips","bone_Spine","bone_Spine1","bone_LeftArm","bone_RightArm","bone_LeftForeArm","bone_RightForeArm","bone_LeftHand","bone_RightHand","bone_LeftLeg","bone_RightLeg","bone_LeftAnkle","bone_RightAnkle","bone_LeftLegUpper","bone_RightLegUpper"],TM=new L,EM=new L(0,.5,0),Wd=new L;var Po=class{constructor(e,t,n,i){this.c=document.createElement("canvas"),this.c.width=i,this.c.height=Math.round(i*n/t),this.g=this.c.getContext("2d"),this.t=new ii(this.c),this.t.colorSpace=Lt,this.m=new Ge(new Sn(t,n),new qt({map:this.t,transparent:!0,depthWrite:!1,side:Tt})),this.m.renderOrder=25,this.m.visible=!1,this.m.frustumCulled=!1,e.add(this.m)}face(e){let t=this.m.position;this.m.rotation.set(0,Math.atan2(e.x-t.x,e.z-t.z),0)}},uh=class{constructor(e,t){this.bars=t.map(n=>({D:n,l:new Po(e,1.15,.3,512),shown:-1,slow:1})),this.nums=Array.from({length:10},()=>({l:new Po(e,.9,.34,256),t:9,v:new L})),this.i=0,this.tip=new Po(e,1,.2,768),this.tipT=0,this.tipText=""}damage(e,t,n="#fff"){let i=this.nums[this.i=(this.i+1)%this.nums.length],{g:s,c:a,t:l}=i.l;s.clearRect(0,0,a.width,a.height),s.textAlign="center",s.textBaseline="middle";let o=typeof e=="string",c=o?e:e>=9999?"MAX":String(Math.round(e));s.font=`italic 900 ${o?33:e>=300?84:64}px sans-serif`,s.lineJoin="round",s.lineWidth=12,s.strokeStyle="#101820",s.strokeText(c,a.width/2,a.height/2),s.fillStyle=n,s.fillText(c,a.width/2,a.height/2),l.needsUpdate=!0,i.t=0,i.l.m.visible=!0,i.l.m.position.copy(t),i.l.m.position.x+=Math.random()*.5-.25,i.l.m.position.y+=.45,i.big=o?1.7:e>=300?1.5:1,i.l.m.position.y+=o?.4:0,i.slow=o?.6:1}hint(e){if(this.tipT=1.6,this.tipText===e)return;this.tipText=e;let{g:t,c:n,t:i}=this.tip;t.clearRect(0,0,n.width,n.height),t.fillStyle="#17202be6",t.beginPath(),t.roundRect(4,4,n.width-8,n.height-8,30),t.fill(),t.textAlign="center",t.textBaseline="middle",t.font="bold 54px sans-serif",t.fillStyle="#9fd0ff",t.fillText(e,n.width/2,n.height/2+3),i.needsUpdate=!0}health(e,t,n){let i=e.D,s=ge(i.hp/i.max),a=e.l;e.slow+=Math.max(s-e.slow,Math.min(0,(s-e.slow)*Math.min(1,t*3)));let l=Math.round(s*400)+"|"+Math.round(e.slow*400)+i.dead;if(l!==e.shown){e.shown=l;let{g:c,c:h,t:u}=a,d=h.width,f=h.height;c.clearRect(0,0,d,f),c.textBaseline="middle",c.font="bold 40px sans-serif",c.lineWidth=9,c.strokeStyle="#101820",c.fillStyle="#fff",c.textAlign="left";let p=i.dead?"Defeated":i.name;c.strokeText(p,14,32),c.fillText(p,14,32),c.textAlign="right";let x=String(Math.ceil(Math.max(0,i.hp)));c.strokeText(x,d-14,32),c.fillText(x,d-14,32),c.fillStyle="#101820",c.beginPath(),c.roundRect(6,64,d-12,56,14),c.fill();let g=(m,_)=>{m>.002&&(c.fillStyle=_,c.beginPath(),c.roundRect(14,72,(d-28)*m,40,8),c.fill())};g(e.slow,"#f4ead0"),g(s,s>.5?"#4fc44a":s>.22?"#f0ad2c":"#e2382f"),u.needsUpdate=!0}a.m.visible=!i.gone;let o=i.state==="down"?i.center.y+.75:i.p[0].y+.42;a.m.position.lerp(AM.set(i.center.x,Math.max(.8,o),i.center.z),Math.min(1,t*14)),a.face(n),a.m.scale.setScalar(ge(a.m.position.distanceTo(n)/5,1,2.6))}update(e,t,n){for(let s of this.bars)this.health(s,e,t);for(let s of this.nums){if(s.t>1){s.l.m.visible=!1;continue}s.t+=e*s.slow,s.l.m.position.y+=e*(1.1-s.t*.8),s.l.face(t),s.l.m.scale.setScalar(s.big*(1+.6*Math.max(0,1-s.t*9))*ge(s.l.m.position.distanceTo(t)/5,1,2.6)),s.l.m.material.opacity=ge((1-s.t)*3)}this.tipT-=e;let i=this.tip;i.m.visible=this.tipT>0,i.m.visible&&(i.m.position.copy(t).addScaledVector(n,1.5),i.m.position.y=t.y-.28,i.face(t),i.m.material.opacity=ge(this.tipT*2.5))}},AM=new L;var ig=.76,RM=[{n:"shoulder",at:0,cut:.075,bone:"Arm"},{n:"elbow",at:.258,cut:.235,bone:"Arm"},{n:"wrist",at:.518,cut:.5,bone:"ForeArm"}],Io=[["bone",0,1.6],["nerves",1.45,2.8],["arteries",2.65,4],["skin",3.85,5.3],["clothes",5.2,6.3]],li=(r,e,t)=>new ue(r,e,t),Lo=li(.95,.89,.74),sg=li(.42,.05,.05),qd=li(.62,.05,.06),rg=li(.42,.015,.03),CM=li(.95,.72,.42),na=li(1,.8,.22),ia=li(.85,.02,.04),dh=li(.16,.22,.62),ws=li(.31,.003,.008),hT=li(.62,.67,.72),PM=r=>`${r?`#include <common>
#include <skinning_pars_vertex>
`:""}uniform float uMirrorX; attribute vec3 tint; attribute vec3 info; varying vec3 vN,vW,vC,vP; varying vec3 vI;
void main(){ vC=tint; vI=info; vP=position; ${r?`
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  vN=normalize(objectNormal); vec4 sv=bindMatrix*vec4(position,1.); vec3 w=(boneMatX*sv*skinWeight.x+boneMatY*sv*skinWeight.y+boneMatZ*sv*skinWeight.z+boneMatW*sv*skinWeight.w).xyz;`:`
  vec4 q=vec4(position,1.); mat3 m3=mat3(modelMatrix);
  #ifdef USE_INSTANCING
  q=instanceMatrix*q; m3=m3*mat3(instanceMatrix);
  #endif
  vN=normalize(m3*normal); vec3 w=(modelMatrix*q).xyz;`}
  vW=w; if(uMirrorX>-90.) w.x=2.*uMirrorX-w.x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,IM=`varying vec3 vN,vW,vC,vP; varying vec3 vI; uniform vec3 uSun,uCam,uTone; uniform float uMirrorX,uBase,uGlow,uTime; uniform vec4 uFront; ${Fi} ${vn}
void main(){ vec3 cam=uCam; if(uMirrorX>-90.) cam.x=2.*uMirrorX-cam.x; vec3 n=normalize(vN),v=normalize(cam-vW); if(dot(n,v)<0.) n=-n; vec3 c=vC; float hot=0.;
  if(uBase>=0.){ if(vI.x<uBase-.004) discard; float f=vI.y<.5?uFront.x:vI.y<1.5?uFront.y:vI.y<2.5?uFront.z:uFront.w; float e=f+(n3(vP*160.)-.5)*.02-vI.x; if(e<0.) discard; hot=exp(-e*42.)*uGlow; }
  float l=smoothstep(.0,.1,dot(n,uSun)); c*=mix(vec3(.55,.5,.66),vec3(1.),l);
  float s=pow(max(dot(n,normalize(uSun+v)),0.),60.); c+=vec3(1.,.93,.9)*smoothstep(.25,.4,s)*vI.z*.85; c+=vec3(.5,.3,.35)*pow(1.-max(dot(n,v),0.),3.)*vI.z*.35;
  c+=(c*1.4+.05)*energyLight(vW,n); c+=(uTone*1.5+vec3(.7)*hot)*hot; gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`,No=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.x=[],this.si=[],this.sw=[]}vert(e,t,n,i,s){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.c.push(n.r,n.g,n.b),this.i.push(...i),s&&(this.si.push(...s[0]),this.sw.push(...s[1])),this.p.length/3-1}tube(e,t,n,i,s=!0){let a=new L,l=new L(1,.3,.2),o=new L,c=new L,h=new L,u;e.forEach((d,f)=>{a.copy(e[Math.min(f+1,e.length-1)].p).sub(e[Math.max(f-1,0)].p).normalize(),l.addScaledVector(a,-l.dot(a)).normalize(),o.crossVectors(a,l);let p=[];for(let x=0;x<t;x++){let g=x/t*6.28318;c.copy(l).multiplyScalar(Math.cos(g)).addScaledVector(o,Math.sin(g)),p.push(this.vert(h.copy(d.p).addScaledVector(c,d.r),c,d.c,[d.T,n,i],d.sk))}if(u)for(let x=0;x<t;x++){let g=(x+1)%t;this.x.push(u[x],p[x],u[g],u[g],p[x],p[g])}if(s&&(f===0||f===e.length-1)){let x=this.vert(h.copy(d.p).addScaledVector(a,f?d.r*.6:-d.r*.6),c.copy(a).multiplyScalar(f?1:-1),d.c,[d.T,n,i],d.sk);for(let g=0;g<t;g++)this.x.push(x,p[g],p[(g+1)%t])}u=p})}geo(){let e=new Ct,t=(n,i,s)=>e.setAttribute(n,new et(i,s));return t("position",this.p,3),t("normal",this.n,3),t("tint",this.c,3),t("info",this.i,3),this.si.length&&(e.setAttribute("skinIndex",new ps(this.si,4)),t("skinWeight",this.sw,4)),e.setIndex(this.x),e}},mh=class{constructor(e,t,n,i,s){Object.assign(this,{scene:e,fx:n,haptic:i,hint:s}),this.tone=Ie,this.time=0,this.log=[],this.pieces=[],this.drops=[],this.pressed=!1,this.stain=0,this.common={...yt,uSun:{value:is},uCam:{value:new L},uTone:{value:new L}},this.bodies=[],this.use(this.body(t)),this.saw(),this.blood()}body(e,t={}){let n=e.top,i=n.skeleton,s={avatar:e,top:n,sk:i,index:Object.fromEntries(i.bones.map((a,l)=>[a.name,l])),rate:e.look.heal,bare:e.look.bare,...t};return s.arms=[0,1].map(a=>this.arm(a,s)),t.doll&&(s.legs=[0,1].map(a=>this.leg(a,s)),s.neck=this.neck(s)),this.bodies.push(s),s}use(e){this.avatar&&this.mend(this.me),this.me=e,this.avatar=e.avatar,this.arms=e.arms}say(e){this.log.push({e,t:+this.time.toFixed(2)}),this.log.length>80&&this.log.shift()}mat(e,t,n){return new wt({vertexShader:PM(e),fragmentShader:IM,side:Tt,uniforms:{...this.common,uBase:{value:-1},uGlow:{value:0},uFront:{value:new $e},...t,uMirrorX:{value:n?-4.5:-100}},...n?{stencilWrite:!0,stencilRef:1,stencilFunc:Yr}:{}})}pair(e,t={},n=this.scene){let i=new Ge(e,this.mat(!1,t)),s=new Ge(e,this.mat(!1,t,!0));s.renderOrder=6,s.frustumCulled=i.frustumCulled=!1;let a=new Dt;return a.add(i,s),n.add(a),a}arm(e,t){let n=e?"Right":"Left",i=t.avatar.rest,s=z=>i[`bone_${n}${z}`].p,a=s("Arm"),l=s("ForeArm"),o=s("Hand"),c=o.distanceTo(a)/.518,h=o.clone().sub(a).normalize(),u=new L().crossVectors(h,new L(0,0,1)).normalize(),d=new L().crossVectors(h,u),f=z=>t.index[`bone_${n}${z}`],p=z=>z.clone().sub(a).dot(h)/c,x=new No,g=z=>{let te=ot(.225,.29,z),le=ot(.5,.535,z);return le>0?[[f("ForeArm"),f("Hand"),0,0],[1-le,le,0,0]]:[[f("Arm"),f("ForeArm"),0,0],[1-te,te,0,0]]},m=z=>z<.258?a.clone().lerp(l,z/.258):l.clone().lerp(o,(z-.258)/.26),_=(z,te,le)=>m(z).addScaledVector(u,te).addScaledVector(d,le),S=[0,1,2,3,4].map(z=>{let te=i[`bone_${n}_Finger${z}1`].p,le=i[`bone_${n}_Finger${z}2`].p,Ue=le.clone().sub(te).normalize();return{k:z,A:te,B:le,end:le.clone().addScaledVector(Ue,z?.036:.026),a:f(`_Finger${z}1`),b:f(`_Finger${z}2`)}}),y=z=>[[z,0,0,0],[1,0,0,0]],M=y(f("Hand")),b=(z,te,le,Ue,G,he=9)=>{let be=[];for(let Le=0;Le<=he;Le++){let oe=Le/he,Ce=Math.abs(oe*2-1),Ze=z.clone().lerp(te,oe);be.push({p:Ze,r:le+(Ue-le)*ot(.62,.93,Ce)*(1-.35*ot(.95,1,Ce)),T:p(Ze),c:Lo,sk:typeof G=="function"?G(p(Ze)):G})}x.tube(be,9,0,.12)},v=y(f("Arm")),w=y(f("ForeArm")),R=z=>z>.4?g(z):w;b(m(0),m(.247),.0125,.023,v,14),b(_(.264,.004,.012),_(.526,.002,.01),.0075,.0125,R,16),b(_(.258,-.004,-.011),_(.524,-.002,-.009),.0068,.0115,R,16);for(let[z,te,le]of[[.522,.012,.004],[.524,-.004,-.004],[.523,-.018,.003],[.534,.006,0],[.535,-.012,-.002]]){let Ue=_(.51,0,0).addScaledVector(h,z-.51).addScaledVector(d,te).addScaledVector(u,le);b(Ue.clone().addScaledVector(h,-.005),Ue.clone().addScaledVector(h,.006),.0075,.006,M,3)}for(let z of S){let te=o.clone().lerp(z.A,z.k?.26:.2);b(te,z.A.clone().lerp(o,.06),.0036,.0062,M,7),b(z.A,z.B.clone().lerp(z.A,.05),.0036,.0056,y(z.a),6),b(z.B,z.end,.003,.0048,y(z.b),6)}let T=(z,te,le,Ue,G,he,be,Le,oe,Ce)=>{let Ze=[],De=Math.ceil((G-Ue)/.013);for(let Je=0;Je<=De;Je++){let tt=Ue+(G-Ue)*Je/De,ne=he+be*tt*6+Math.sin(tt*38+oe)*.32,fe=Le*(1-.32*ot(.3,.52,tt))*(1+.16*Math.sin(tt*61+oe*2)),de=_(tt,Math.cos(ne)*fe,Math.sin(ne)*fe);Ze.push({p:de,r:le*(1-.35*(tt-Ue)),T:tt,c:te,sk:g(tt)})}x.tube(Ze,6,z,Ce);for(let Je=3;Je<Ze.length-3;Je+=3+((oe*7+Je)%3|0)){let tt=Ze[Je],ne=Oe().addScaledVector(h,1.1).normalize(),fe=[],de=k(.02,.045);for(let Re=0;Re<=4;Re++){let me=tt.p.clone().addScaledVector(ne,de*Re/4);me.x+=Math.sin(Re*2+Je)*.0025,me.z+=Math.cos(Re*1.7+Je)*.0025;let nt=m(tt.T),He=me.distanceTo(nt);He>.034&&me.sub(nt).multiplyScalar(.034/He).add(nt),fe.push({p:me,r:le*(.5-Re*.09),T:tt.T+de*Re/4,c:te,sk:tt.sk})}x.tube(fe,4,z,Ce)}return Ze[Ze.length-1]},P=(z,te,le,Ue,G,he,be)=>{let Le=new L().copy(d).multiplyScalar(he*.0045).addScaledVector(u,he*.004),oe=[{...Ue,r:le}],Ce=(Ze,De)=>oe.push({p:Ze.clone().add(Le),r:le*(1-oe.length*.05),T:p(Ze),c:te,sk:De});for(let Ze=1;Ze<5;Ze++)Ce(Ue.p.clone().sub(Le).lerp(G.A,Ze/5).addScaledVector(u,Math.sin(Ze*1.9+G.k)*.003),M);Ce(G.A,y(G.a)),Ce(G.A.clone().lerp(G.B,.5),y(G.a)),Ce(G.B,y(G.b)),Ce(G.B.clone().lerp(G.end,.85),y(G.b)),x.tube(oe,5,z,be)},D=[T(1,na,.0024,.02,.52,.4,.5,.021,1,.3),T(1,na,.0021,.02,.52,2.6,-.4,.023,2.4,.3),T(1,na,.0019,.05,.52,4.6,.7,.022,4.1,.3)];S.forEach(z=>P(1,na,.0014,D[z.k%3],z,1,.3));let I=[T(2,ia,.0042,0,.52,1.4,.3,.017,.6,1),T(2,ia,.0031,.24,.52,3.6,-.5,.018,3.3,1),T(2,dh,.0031,0,.52,5.5,.3,.028,5.2,.8),T(2,dh,.0026,.03,.52,3.1,.6,.029,1.9,.8)];S.forEach(z=>{P(2,ia,.0019,I[z.k%2],z,-1,1),P(2,dh,.0015,I[2+z.k%2],z,1.7,.8)});let H=z=>Pt(.05,.041,ot(0,.2,z))-.004*ot(.2,.26,z)+.003*Math.sin(ge((z-.26)/.15)*Math.PI)-.009*ot(.36,.51,z),V=t.avatar.skinTone,K=[];if(!t.bare)for(let z=0;z<=30;z++){let te=.01+.515*z/30;K.push({p:m(te),r:H(te),T:te,c:V,sk:g(te)})}t.bare||x.tube(K,14,3,.08);let F={uBase:{value:9},uGlow:{value:0},uTone:t.avatar.uni.uTone,uFront:{value:new $e}},Z=x.geo(),q=z=>{let te=new qi(Z,this.mat(!0,F,z));return te.bind(t.sk,t.top.bindMatrix),te.frustumCulled=!1,te.matrixAutoUpdate=!1,te.visible=!1,z&&(te.renderOrder=6),this.scene.add(te),te};return{B:t,i:e,s:n,S:a,u:h,v:u,w:d,line:m,own:F,meshes:[t.top],inner:[q(!1),q(!0)],uni:t.avatar.uni.uArm.value[e],cut:null,heal:-1,stage:-1,bleed:0,clear:!0,prev:null,stump:null}}leg(e,t){let n=e?"Right":"Left",i=t.avatar.rest,s=d=>i[`bone_${n}${d}`].p,a=s("LegUpper"),l=s("Leg"),o=s("Ankle"),c=o.clone().sub(a).normalize(),h=new L().crossVectors(c,new L(0,0,1)).normalize(),u=new L().crossVectors(c,h);return{B:t,i:e,s:n,S:a,u:c,v:h,w:u,leg:!0,line:d=>d<.259?a.clone().lerp(l,d/.259):l.clone().lerp(o,(d-.259)/.259),meshes:t.avatar.legs,inner:[],uni:t.avatar.uni.uLeg.value[e],cut:null,heal:-1,stage:-1,bleed:0,stump:null}}neck(e){let t=e.avatar.rest.bone_Neck.p.clone(),n=e.avatar.rest.bone_Head.p,i=n.clone().sub(t).normalize(),s=new L().crossVectors(i,new L(0,0,1)).normalize(),a=new L().crossVectors(i,s);return{B:e,i:0,s:"",S:t,u:i,v:s,w:a,neck:!0,line:l=>t.clone().addScaledVector(i,l),meshes:e.avatar.head,inner:[],cut:null,heal:-1,bleed:0,stump:null}}face(e,t,n,i){let s=new No,a=e.S.clone().addScaledVector(e.u,t.cut),l=e.u.clone().multiplyScalar(n),o=40,c=9,h=new L,u=[];a.add(e.line(t.cut).sub(a).addScaledVector(e.u,-e.line(t.cut).sub(a).dot(e.u)));let d=(S,y,M)=>a.clone().addScaledVector(e.v,S).addScaledVector(e.w,y).addScaledVector(l,M),f=[t.cut,0,1],p=k(50),x=(S,y)=>Math.sin(S*y+p)*.5+Math.sin(S*y*1.7+p*2.3)*.5;for(let S=0;S<=c;S++){let y=[],M=S/c;for(let b=0;b<o;b++){let v=b/o*6.28318,w=i[b]*.985,R=Math.cos(v)*w*M,T=Math.sin(v)*w*M,P=(Math.sin(R*260+p)*Math.sin(T*300+p)*.0032+x(v,9)*.0022)*(M>.9?.4:1),D=.004+P+(1-M*M)*.009+(S===c?x(v,13)*.005:0),I=Math.sin(v*34+M*9)*.5+.5,H=M>.93?e.B.avatar.skinTone.clone().lerp(ia,.35):M>.82?CM.clone().lerp(qd,.3+.5*I*I):qd.clone().lerp(rg,.75*I+(Math.sin(v*5+p)>.75?.4:0));y.push(s.vert(d(R,T,D),h.copy(l).addScaledVector(e.v,Math.cos(v)*M*.5+P*70).addScaledVector(e.w,Math.sin(v)*M*.5-P*60).normalize(),H,f))}u.push(y)}for(let S=0;S<c;S++)for(let y=0;y<o;y++){let M=(y+1)%o;s.x.push(u[S][y],u[S+1][y],u[S][M],u[S][M],u[S+1][y],u[S+1][M])}let g=t.n==="wrist"?[[.002,.012,.0098],[-.002,-.0105,.0088]]:[[0,0,(t.n==="elbow",.0165)]];for(let[S,y,M]of g){let v=(T,P,D,I,H)=>Array.from({length:16},(V,K)=>{let F=K/16*6.28318,Z=I*(.5+.5*Math.sin(K*2.7+p))*(K%2?1:.35);return s.vert(d(S+Math.cos(F)*T,y+Math.sin(F)*T,P+Z),h.copy(e.v).multiplyScalar(Math.cos(F)).addScaledVector(e.w,Math.sin(F)).addScaledVector(l,.35).normalize(),D,[t.cut,0,H])}),w=n>0?.026:.012,R=[v(M*1.12,.002,Lo.clone().lerp(ws,.75),0,1),v(M,.012,Lo.clone().lerp(ws,.22),0,.5),v(M*.97,w,Lo,.012,.15),v(M*.58,w-.001,Lo.clone().multiplyScalar(.86),.008,.15),v(M*.5,w-.008,sg,0,1),v(8e-4,w-.006,sg.clone().multiplyScalar(1.4),0,1)];for(let T=0;T<R.length-1;T++)for(let P=0;P<16;P++){let D=(P+1)%16;s.x.push(R[T][P],R[T+1][P],R[T][D],R[T][D],R[T+1][P],R[T+1][D])}}let m=i.reduce((S,y)=>S+y,0)/o,_=(S,y,M,b,v,w)=>{let R=[],T=Math.cos(S)*m*y,P=Math.sin(S)*m*y;for(let D=0;D<6;D++){let I=D/5;R.push({p:d(T*(1+I*.25),P*(1+I*.25),.002+b*I).add(on.set(Math.sin(I*4+S)*b*.18,-b*I*I*.55,Math.cos(I*3+S)*b*.18)),r:M*(1-I*.35),T:t.cut,c:v})}s.tube(R,7,0,w)};_(1.4,.55,.0045,.016,ia,1),_(3.7,.6,.0036,.014,ia,1),_(5.3,.62,.0038,.013,dh,1),_(.5,.5,.002,.034,na,.5),_(2.7,.58,.0018,.028,na,.5);for(let S=0;S<7;S++)_(k(6.28),k(.7,.92),k(.0025,.005),k(.012,.032),qd.clone().lerp(rg,k(1)),1);return s.geo()}rim(e,t){if(e.neck)return new Array(40).fill(.05);let n=e.meshes[0].geometry,i=n.attributes.position,s=n.attributes.arm,a=40,l=new Array(a).fill(0),o=e.line(t.cut),c=e.i?1:-1;for(let f of[.03,.06])for(let p=0;p<i.count;p++){let x=s.getX(p)*c;if(x<=.001||Math.abs(x-t.cut)>f)continue;on.fromBufferAttribute(i,p).sub(o);let g=on.dot(e.v),m=on.dot(e.w),_=Math.round((Math.atan2(m,g)/6.28318+1)*a)%a;(f<.05||!l[_])&&(l[_]=Math.max(l[_],Math.hypot(g,m)))}let h=l.filter(f=>f),u=h.reduce((f,p)=>f+p,0)/(h.length||1)||.045,d=l.map(f=>f?ge(f,u*.7,u*1.2):u);for(let f=0;f<3;f++)d=d.map((p,x)=>(d[(x+a-1)%a]+2*p+d[(x+1)%a])/4);return d}boneM(e,t,n){let i=e.B.index[`bone_${e.s}${t.bone}`];return n.multiplyMatrices(e.B.sk.bones[i].matrixWorld,e.B.sk.boneInverses[i])}saw(){let e=this.at=new L(-1.9,1,2.75),t=this.R=.3,n=this.sawG=new Dt;this.scene.add(n);let i=new Xs({color:10119997}),s=new Xs({color:3752524}),a=new Xs({color:12071978});n.add(new to(16777215,8952234,2.2));let l=new $s(16777215,1.6);l.position.copy(is),n.add(l,l.target);let o=(d,f,p,x,g,m,_)=>{let S=new Ge(new Mn(d,f,p),_);return S.position.set(e.x+x,g,e.z+m),n.add(S),S};o(.95,.06,.34,0,.86,0,i);for(let d of[-.4,.4])for(let f of[-.12,.12])o(.07,.84,.07,d,.42,f,i);o(.86,.06,.05,0,.3,.12,i),o(.86,.06,.05,0,.3,-.12,i),o(.68,.1,.1,0,.93,.075,s),o(.68,.1,.1,0,.93,-.075,s),o(.2,.16,.12,0,.97,-.11,a),this.top0={x:.475,z:.17,y:.89};let c=26,h=new Or;for(let d=0;d<c;d++){let f=-d/c*6.28318,p=-(d+.72)/c*6.28318;h[d?"lineTo":"moveTo"](Math.cos(f)*t,Math.sin(f)*t),h.lineTo(Math.cos(p)*t*.86,Math.sin(p)*t*.86)}h.closePath();let u=new $a(h,{depth:.006,bevelEnabled:!1});u.translate(0,0,-.003),this.bladeU={...this.common,uBlood:{value:0}},this.blade=new Ge(u,new wt({side:Tt,uniforms:this.bladeU,vertexShader:"varying vec3 vO,vN,vW; void main(){ vO=position; vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vO,vN,vW; uniform float uBlood; uniform vec3 uSun,uCam; ${Fi} ${vn} void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.) n=-n; float r=length(vO.xy)/${t.toFixed(2)}; vec3 c=vec3(.52,.57,.62)*(.8+.12*sin(r*90.)); if(abs(r-.62)<.012||r<.2) c=vec3(.2,.23,.27); if(r<.09) c=vec3(.75,.6,.25);
        vec2 q=normalize(vW.xy-vec2(${e.x.toFixed(2)},${e.y.toFixed(2)})); c+=vec3(.5)*pow(abs(dot(q,normalize(vec2(.7,.5)))),18.)*step(.2,r); float b=smoothstep(.12,-.05,1.05-r+(n3(vO*26.)-.5)*1.1-uBlood*.85); c=mix(c,vec3(.36,.004,.012)+.25*pow(abs(dot(q,vec2(.8,.6))),30.),b*step(.001,uBlood)); c+=c*2.*energyLight(vW,n); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`})),this.blade.position.copy(e),n.add(this.blade)}blood(){let e=(i,s=1)=>{let a=i.attributes.position.count,l=new Float32Array(a*3),o=new Float32Array(a*3);for(let c=0;c<a;c++)l.set([ws.r,ws.g,ws.b],c*3),o.set([0,0,s],c*3);return i.setAttribute("tint",new Ft(l,3)),i.setAttribute("info",new Ft(o,3)),i},t=(i,s)=>{let a=new ks(i,this.mat(!1,{}),s);a.count=s,a.frustumCulled=!1;for(let l=0;l<s;l++)a.setMatrixAt(l,og);return this.scene.add(a),a};this.dropM=t(e(new Za(1,1)),260);let n=i=>{let s=new No,a=(l,o,c,h,u)=>{let d=h?44:10,f=[],p=s.vert(on.set(l,u,o),Jn.set(0,1,0),ws,[0,0,1]),x=null;for(let g of[.45,.8,1]){let m=[];for(let _=0;_<d;_++){let S=_/d*6.28318,y=h?.74+.12*Math.sin(S*3+i)+.09*Math.sin(S*8+i*3)+.42*Math.max(0,Math.sin(S*h+i*1.7))**7:1,M=c*g*(1+(y-1)*g);m.push(s.vert(on.set(l+Math.cos(S)*M,u*(1-g**3),o+Math.sin(S)*M),Jn.set(Math.cos(S)*g,1.1-g*.7,Math.sin(S)*g).normalize(),g>.9?ws.clone().multiplyScalar(.7):ws,[0,0,1]))}if(x)for(let _=0;_<d;_++){let S=(_+1)%d;s.x.push(x[_],x[S],m[_],x[S],m[S],m[_])}else for(let _=0;_<d;_++)s.x.push(p,m[(_+1)%d],m[_]);x=m}};a(0,0,1,7+i%5,.13);for(let l=0;l<9;l++){let o=l*2.4+i,c=1.1+(l*37+i*11)%10/12;a(Math.cos(o)*c,Math.sin(o)*c,.05+(l*13+i)%7/60,0,.05)}return s.geo()};this.splats=[1,4,8].map(i=>({m:t(n(i),70),i:0,list:Array.from({length:70},()=>({t:1e3}))}))}drop(e,t,n){this.drops.length<260&&this.drops.push({p:e.clone(),v:t.clone(),r:n,t:0})}spray(e,t,n,i,s,a,l=.009){for(let o=0;o<n;o++)this.drop(Jn.copy(e).addScaledVector(Oe(),.02),Oe().multiplyScalar(a).add(t).normalize().multiplyScalar(k(i,s)),l*k(.3,1)*k(.6,1.5))}splat(e,t,n,i){let s=this.splats[Math.random()*3|0];s.i=(s.i+1)%70,s.list[s.i]={x:e,y:t,z:n,r:i,a:k(6.28),t:0}}flow(e){let t=0,n=this.top0,i=this.at;for(let s of this.drops){s.t+=e,s.v.y-=9.8*e,s.p.addScaledVector(s.v,e);let a=Math.abs(s.p.x-i.x)<n.x&&Math.abs(s.p.z-i.z)<n.z&&s.p.y<n.y&&s.p.y-s.v.y*e>=n.y-.02;if(a||s.p.y<.035){s.r>.0045&&this.splat(s.p.x,a?n.y+.004:.034,s.p.z,s.r*k(5,9)*(a?.6:1.25));continue}if(s.t>3)continue;let l=s.v.length();ph.setFromUnitVectors(Yd,on.copy(s.v).normalize()),this.dropM.setMatrixAt(t,Wn.compose(s.p,ph,on.set(s.r*.8,s.r*(1+l*.22),s.r*.8))),this.drops[t++]=s}this.drops.length=t,this.dropM.count=t,this.dropM.instanceMatrix.needsUpdate=!0;for(let s of this.splats)s.list.forEach((a,l)=>{if(a.t>60){a.x!==void 0&&(s.m.setMatrixAt(l,og),a.x=void 0);return}a.t+=e;let o=a.r*(1-(1-ge(a.t/.14))**3)*(1-ot(50,60,a.t));s.m.setMatrixAt(l,Wn.compose(on.set(a.x,a.y,a.z),ph.setFromAxisAngle(Yd,a.a),Jn.set(o,Math.max(o,.02)*.6,o)))}),s.m.instanceMatrix.needsUpdate=!0}chop(e,t){return this.take(this.arms[e],t,!0)}take(e,t,n,i){let s=e.i,{sound:a,parts:l}=this.fx,o=!e.cut||e.heal>Io[3][2]||e.leg&&e.heal>1.5;this.say(`${n?"":"foe-"}cut-${e.neck?"neck":`${s?"right":"left"}-${e.leg?"leg":t.n}`}`),this.boneM(e,t,Wn);let c=null,h=e.line(t.cut).applyMatrix4(Wn),u=e.u.clone().transformDirection(Wn),d=this.rim(e,t);return o&&(c=this.sever(e,t,Wn.clone(),d,u,i)),e.stump&&this.drop1(e),e.cut=t,e.heal=-1,e.stage=-1,e.bleed=0,e.clear=!1,e.stump=this.pair(this.face(e,t,1,d)),e.stump.children.forEach(f=>{f.matrixAutoUpdate=!1}),e.stump.matrixAutoUpdate=!1,n?(a.play("saw_cut",{p:this.at,vol:1.6}),this.haptic(s,1,600),this.haptic(1-s,.4,200),this.stain=Math.min(1,this.stain+.55),this.spray(h,new L(0,1,.3),60,1.5,5.5,.55),this.spray(h,u,40,.8,3.5,.8,.012),this.spray(this.at.clone().setY(this.at.y+this.R),new L(-1,.8,0),34,2,6,.25,.007),l.smoke(h,.04,5,li(.35,.01,.02),.9,.16),c):(this.spray(h,u,46,.8,4.5,.7,.011),this.spray(h,new L(0,1,0),26,1,4,.6),a.play("flesh_cut",{p:h,vol:1.3}),c)}drop1(e){e.stump&&(this.scene.remove(e.stump),e.stump.children[0].geometry.dispose(),e.stump=null)}sever(e,t,n,i,s,a){let l=new Dt,o=[],c=new L,h=0;for(let p of e.meshes){let x=this.freeze(p,e,t);x&&(o.push(x),c.add(x.c.multiplyScalar(x.n)),h+=x.n)}if(!h)return null;c.divideScalar(h);let u=[];for(let{g:p,m:x,P:g,T:m,sg:_}of o){for(let y=0;y<g.length;y+=3)g[y]-=c.x,g[y+1]-=c.y,g[y+2]-=c.z;p.setAttribute("position",new et(g,3));let S=y=>{let M=new Ge(p,x.userData.loose(e.neck?0:t.cut,y));M.frustumCulled=!1,y&&(M.renderOrder=6),l.add(M)};S(!1),S(!0);for(let y=0;y<g.length;y+=3*Math.max(1,Math.floor(g.length/3*o.length/36)))(e.neck||m[y/3]*_>t.cut)&&u.push(new L(g[y],g[y+1],g[y+2]))}let d=this.pair(this.face(e,t,-1,i),{},l);d.matrixAutoUpdate=!1,d.matrix.copy(n).premultiply(new Xe().makeTranslation(-c.x,-c.y,-c.z)),d.children.forEach(p=>{p.matrixAutoUpdate=!1}),l.position.copy(c),this.scene.add(l);let f=s.clone().multiplyScalar(.7).add(new L(k(-.5,.5),1.3,.3));return a&&f.addScaledVector(a,k(2,3.5)),this.loose({g:l,feel:u,at:e.line(t.cut).applyMatrix4(n).sub(c),v:f,w:Oe().multiplyScalar(4),t:0,drip:0})}loose(e){return this.pieces.push(e),this.pieces.length>8&&this.bin(this.pieces.shift()),e}straw(e,t,n){let i=new Dt,s=new L;e.forEach(l=>s.add(l.position)),s.divideScalar(e.length),i.position.copy(s);let a=[];for(let l of e){l.visible=!0,l.position.sub(s),i.add(l),l.updateMatrix();let o=l.geometry.attributes.position;for(let c=0;c<o.count;c+=Math.ceil(o.count/24))a.push(new L().fromBufferAttribute(o,c).applyMatrix4(l.matrix))}this.scene.add(i);for(let l=0;l<40;l++)this.fx.parts.add({p:t,v:Oe().multiplyScalar(k(.5,3)).add(on.set(0,1.5,0)),c:li(.62,.46,.18),s:k(.006,.016),s1:.004,kind:2,g:7,life:k(.6,1.5),drag:.8,st:.035});return this.fx.sound.play("dummy_hit",{p:t,vol:.8,rate:1.3}),this.loose({g:i,feel:a,at:t.clone().sub(s),v:new L(k(-.4,.4),1.6,k(-.4,.4)).addScaledVector(n||Yd,n?k(2,3.5):0),w:Oe().multiplyScalar(5),t:0,straw:!0,keep:!0})}freeze(e,t,n){let i=new L,s=t.neck,a=e.geometry,l=a.attributes.arm||ag,o=a.attributes.uv,c=a.attributes.normal,h=a.attributes.position,u=a.attributes.skinp||ag,d=t.i?1:-1,f=new Map,p=[],x=[],g=[],m=[],_=[],S=[],y=0,M=w=>{let R=f.get(w);return R!==void 0||(R=p.length/3,f.set(w,R),on.fromBufferAttribute(h,w),Jn.fromBufferAttribute(c,w).multiplyScalar(.01).add(on),e.applyBoneTransform(w,on),e.applyBoneTransform(w,Jn),on.applyMatrix4(e.matrixWorld),Jn.applyMatrix4(e.matrixWorld).sub(on).normalize(),p.push(on.x,on.y,on.z),x.push(Jn.x,Jn.y,Jn.z),g.push(o.getX(w),o.getY(w)),m.push(l.getX(w)),_.push(u.getX(w))),R};for(let w=0;w<a.index.count;w+=3){let R=[0,1,2].map(T=>a.index.getX(w+T));(s||R.some(T=>l.getX(T)*d>n.cut))&&S.push(...R.map(M))}for(let w=0;w<m.length;w++)(s||m[w]*d>n.cut)&&(i.x+=p[w*3],i.y+=p[w*3+1],i.z+=p[w*3+2],y++);if(!y)return null;i.divideScalar(y);let b=new Ct,v=(w,R,T)=>b.setAttribute(w,new et(R,T));return v("normal",x,3),v("uv",g,2),v("arm",m,1),v("skinp",_,1),b.setIndex(S),{g:b,m:e,P:p,T:m,sg:d,c:i,n:y}}bin(e){e.gone=!0,this.scene.remove(e.g),e.keep||e.g.traverse(t=>{t.geometry&&t.geometry.dispose()})}fall(e){this.pieces=this.pieces.filter(t=>{if(t.t+=e,t.t>45&&(t.g.scale.setScalar(Math.max(.001,1-(t.t-45)/.6)),t.t>45.6))return this.bin(t),!1;if(t.held)return t.held(t),t.t=0,!t.straw&&Math.random()<e*22&&this.drop(Jn.copy(t.at).applyQuaternion(t.g.quaternion).add(t.g.position),fh.set(k(-.2,.2),0,k(-.2,.2)),.008),!0;if(t.still)return!0;let n=Math.min(e,1/60),i=t.g;t.v.y-=9.8*n,i.position.addScaledVector(t.v,n);let s=t.w.length();s>.01&&i.quaternion.premultiply(ph.setFromAxisAngle(on.copy(t.w).divideScalar(s),s*n)).normalize();let a=0,l=0;for(let o of t.feel){let c=Jn.copy(o).applyQuaternion(i.quaternion),h=i.position.y+c.y-.028;if(h>=0)continue;l++,a=Math.min(a,h);let u=fh.crossVectors(t.w,c).add(t.v);if(u.y<0){let d=-u.y*1.15/(1+(c.x*c.x+c.z*c.z)/.006);t.v.y+=d,t.w.add(fh.set(-c.z*d/.006,0,c.x*d/.006).multiplyScalar(.9))}}if(l){if(i.position.y-=a,!t.thud||t.v.y>1.2){if(!t.thud&&(this.fx.sound.play("dummy_land",{p:i.position,vol:.7,rate:1.3}),!t.straw))for(let o=0;o<5;o++)this.splat(i.position.x+t.at.x+k(-.15,.15),.034,i.position.z+t.at.z+k(-.15,.15),k(.05,.13));t.thud=!0}t.v.x*=Math.exp(-9*n),t.v.z*=Math.exp(-9*n),t.w.multiplyScalar(Math.exp(-7*n)),t.w.clampLength(0,14),t.t>1.2&&t.v.length()<.35&&t.w.length()<.5&&(t.rest=(t.rest||0)+n),t.rest>.4&&(t.still=!0)}return t.t>6&&(t.still=!0),!t.straw&&(t.drip-=e)<0&&(t.drip=.07,this.drop(Jn.copy(t.at).applyQuaternion(i.quaternion).add(i.position),fh.set(k(-.3,.3),k(0,.5),k(-.3,.3)),.007)),!0})}input(e,t){let n=e[0].face2>.5&&e[1].face2>.5,i=this.arms.filter(s=>s.cut&&s.heal<0);if(this.ce=t,n&&!this.pressed&&i.length)if(!t)this.hint("Cursed Energy first: X + A");else for(let s of i)this.regrow(s);this.pressed=n,e.forEach((s,a)=>{s.gone=!!this.arms[a].cut,s.gone&&(s.grip=s.trigger=0)})}regrow(e){!e.cut||e.heal>=0||(e.heal=0,e.stage=-1,this.say(`heal-${e.i?"right":"left"}`))}mend(e){for(let t of[...e.arms,...e.legs||[],...e.neck?[e.neck]:[]])t.cut=null,t.heal=-1,this.drop1(t),t.inner.forEach(n=>{n.visible=!1}),t.uni?.set(9,9,0,0);e.neck&&e.avatar.showHead(!0)}whole(){for(let e of this.bodies)this.mend(e);for(let e of this.pieces)this.bin(e);this.pieces=[]}update(e){this.time+=e,this.common.uCam.value.copy(this.avatar.uni.uCam.value);let{sound:t}=this.fx;this.blade.rotation.z-=e*26,this.stain=Math.max(0,this.stain-e/45),this.bladeU.uBlood.value=this.stain,t.loop("saw_loop",this.sawG.visible?.3:0,this.at),this.bodies.forEach(n=>{(n===this.me||n.doll)&&this.live(n,e)}),this.flow(e),this.fall(e)}live(e,t){let{sound:n,parts:i,arcs:s}=this.fx,a=e.avatar,l=a.bones,o=a.scale,c=e===this.me,h=a.look.name==="sukuna"?Ne:Ie;if(!(e.doll&&(this.legs(e,t),e.quiet)))for(let u of e.arms){let d=P=>l[`bone_${u.s}${P}`].getWorldPosition(new L),f=[d("Arm"),d("ForeArm"),d("Hand"),a.tip[u.i]],p=u.cut?u.heal>=0?u.own.uFront.value.w:u.cut.cut:ig,x=null,g=!1,m=[];if(c)for(let P=0;P<24;P++){let D=P/23*.7,I=on;D<.258?I.lerpVectors(f[0],f[1],D/.258):D<.518?I.lerpVectors(f[1],f[2],(D-.258)/.26):I.lerpVectors(f[2],f[3],(D-.518)/.182);let H=I.x-this.at.x,V=I.y-this.at.y,K=I.z-this.at.z,F=u.prev&&u.prev[P];m.push(K),!(Math.hypot(H,V)>this.R+.022*o||Math.abs(K)>.02&&!(F!=null&&Math.abs(F-K)<.5&&F*K<0))&&(g=!0,D<p-.02&&(!x||Math.abs(K)+.06*Math.hypot(H,V)<x.z)&&(x={t:D,z:Math.abs(K)+.06*Math.hypot(H,V)}))}if(u.prev=m,g||(u.clear=!0),x&&u.clear&&this.sawG.visible){let P=RM.reduce((D,I)=>Math.abs(I.at-x.t)<Math.abs(D.at-x.t)?I:D);(!u.cut||u.heal>=0||P.cut<u.cut.cut-.05)&&(this.chop(u.i,P),this.hint(this.ce?"Press B + Y to heal":"Heal: X + A, then B + Y"))}if(!u.cut)continue;let _=u.cut,S=u.heal;this.boneM(u,_,Wn);let y=u.line(_.cut).applyMatrix4(Wn),M=u.u.clone().transformDirection(Wn);if(u.bleed+=t,u.stump)for(let P of[u.stump,...u.stump.children])P.matrix.copy(P===u.stump?lg:Wn),P.matrixWorldNeedsUpdate=!0;if(S<0){let P=Math.max(0,Math.sin(u.bleed*9))**3*Math.exp(-u.bleed*.45);Math.random()<P*t*110&&this.spray(y,M,3,1,3.4*P+.8,.22,.008),e.doll&&e.auto()&&u.bleed>1.3&&this.regrow(u),(u.dr=(u.dr||0)-t)<0&&(u.dr=.11+Math.min(.25,u.bleed*.02),this.drop(y.clone().addScaledVector(M,.02),M.clone().multiplyScalar(.3),k(.006,.011))),u.uni.set(_.cut,_.cut,0,2),u.inner.forEach(D=>{D.visible=!1});continue}if(c&&!this.ce){this.hint("Cursed Energy: X + A"),u.own.uGlow.value=.15;continue}u.heal+=t*e.rate;let b=Io.map(([,P,D])=>_.cut-.012+(ig-_.cut+.03)*ot(P,D,u.heal));u.own.uFront.value.set(b[0],b[1],b[2],b[3]),u.own.uBase.value=_.cut,u.own.uGlow.value=1,u.inner.forEach(P=>{P.visible=!0}),u.uni.set(b[3],b[4],1,1);let w=Io.reduce((P,[,D],I)=>u.heal>=D?I:P,-1);w!==u.stage&&(u.stage=w,this.say(Io[w][0]),n.play(w===0?"heal_bone":w<4?"heal_flesh":"heal_cloth",{p:y,vol:1.1,rate:w===1?1.35:w===3?.85:1,gap:.1}),c&&this.haptic(u.i,.6,160)),u.stump&&b[3]>_.cut+.02&&this.drop1(u);let R=Math.min(b[w],.7),T=new L;R<.258?T.lerpVectors(f[0],f[1],R/.258):R<.518?T.lerpVectors(f[1],f[2],(R-.258)/.26):T.lerpVectors(f[2],f[3],(R-.518)/.182),Kt(T,h,.45,.7,0),c&&this.haptic(u.i,.2,20),Math.random()<t*20&&i.flame(T.clone().addScaledVector(Oe(),.035),new L(k(-.15,.15),k(.4,.9),k(-.15,.15)),k(.018,.034),.28,h,1,.4),Math.random()<t*14&&s.add(T,T.clone().addScaledVector(Oe(),k(.06,.16)),h,.003,.1,.35),w===0&&Math.random()<t*14&&this.drop(T,Oe().multiplyScalar(.7),.005),u.heal>Io[e.bare?3:4][2]&&(u.cut=null,u.heal=-1,u.clear=!1,u.inner.forEach(P=>{P.visible=!1}),u.uni.set(9,9,0,0),this.say(`healed-${u.i?"right":"left"}`),i.outflow(T,.06,h,30,1.6,.008,.5),this.fx.shocks.add("flash",T,h,.1,.5,.3),c&&this.haptic(u.i,1,200))}}legs(e,t){for(let n of[...e.legs,e.neck]){if(!n.cut)continue;let i=n.cut;this.boneM(n,i,Wn);let s=n.line(i.cut).applyMatrix4(Wn),a=n.u.clone().transformDirection(Wn);if(n.bleed+=t,n.stump)for(let o of[n.stump,...n.stump.children])o.matrix.copy(o===n.stump?lg:Wn),o.matrixWorldNeedsUpdate=!0;if(n.heal<0){if(e.quiet)continue;let o=Math.max(0,Math.sin(n.bleed*9))**3*Math.exp(-n.bleed*.4);Math.random()<o*t*(n.neck?190:110)&&this.spray(s,a,4,1,(n.neck?5:3.4)*o+.8,.2,.009),n.uni?.set(i.cut,i.cut,0,2),!n.neck&&e.auto()&&n.bleed>1.3&&(n.heal=0);continue}n.heal+=t;let l=i.cut+(.82-i.cut)*ot(0,2.4,n.heal);n.uni.set(l,l,1,1),n.stump&&n.heal>.25&&this.drop1(n),Math.random()<t*20&&this.fx.parts.flame(s.clone(),new L(0,.6,0),.03,.3,Ie,1,.4),n.heal>2.5&&(n.cut=null,n.heal=-1,n.uni.set(9,9,0,0),this.say("foe-leg-back"))}}},ag={getX:()=>0},og=new Xe().makeScale(0,0,0),lg=new Xe,Wn=new Xe,on=new L,Jn=new L,fh=new L,ph=new bt,Yd=new L(0,1,0);var Bi={wait:.25,sign:1,grow:1.5,hold:20,shatter:1.9,rest:1.5,size:70},sa=new ue(.72,.84,1),LM=new ue(.5,.3,1),cg=`
uniform float uTime,uR,uOpen,uBreak; uniform vec3 uC,uH,uX,uY; varying vec3 vW; ${vn}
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
vec2 shard(vec3 d){ vec3 q=vec3(dot(d,vec3(.8,.36,.48)),dot(d,vec3(-.42,.9,.1)),dot(d,vec3(.3,-.24,.92)))*5.5+d.zxy*.9; vec3 f=abs(fract(q)-.5); return vec2(h3(floor(q)+2.),.5-max(f.x,max(f.y,f.z))); }`,gh=class{constructor(e,t,n){Object.assign(this,{scene:e,P:t,hide:n}),this.state=null,this.t=0,this.wait=0,this.cool=0,this.pressed=[!1,!1],this.nope=!1,this.center=new L,this.R=0;let i=this.u={uTime:yt.uTime,uR:{value:0},uOpen:{value:0},uBreak:{value:0},uC:{value:this.center},uH:{value:new L(0,.3,-1)},uX:{value:new L(1,0,0)},uY:{value:new L(0,1,0)},uP:{value:new L},uQ:{value:new L}},s="varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",a="if(uBreak>0.){ vec2 s=shard(d); float k=uBreak*1.35-s.x; if(k>.12) discard; col+=vec3(.75,.88,1.)*(smoothstep(.045,.0,s.y)*smoothstep(0.,.12,uBreak)*1.3+smoothstep(-.08,.12,k)*.8); }";this.dome=new Ge(new si(1,64,40),new wt({side:Tt,uniforms:i,vertexShader:s,fragmentShader:`${cg} void main(){ vec3 d=normalize(vW-cameraPosition), col;
      if(gl_FrontFacing){ vec3 n=normalize(vW-uC); float r=1.-abs(dot(n,d)); col=space(d)*.25+vec3(.6,.8,1.)*(pow(r,5.)*1.6+smoothstep(.72,.8,n3(n*7.+vec3(0.,uTime*2.,0.)))*.25); } // from outside: a black ball with a bright rim
      else { col=space(d); col+=vec3(.7,.85,1.)*exp(-uR*.35)*.22; } ${a}
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`})),this.floor=new Ge(new Hs(1,96).rotateX(-Math.PI/2),new wt({uniforms:{...i,uLP:yt.uLP,uLC:yt.uLC},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,vertexShader:s,fragmentShader:`uniform vec3 uP,uQ; uniform vec4 uLP[4]; uniform vec3 uLC[4]; ${cg}
      float rip(vec3 c,float s){ float r=length(vW.xz-c.xz); return sin(r*9.-uTime*3.2+s)*exp(-r*.55)*smoothstep(.0,.35,r); }
      void main(){ vec3 v=normalize(vW-cameraPosition); float a=rip(uP,0.),b=rip(uQ,2.); // no ground to see, only faint ripples where someone stands
        vec3 col=space(v); col+=vec3(.25,.5,.75)*(smoothstep(.6,1.,a*2.4)+smoothstep(.6,1.,b*2.4))*.16;
        for(int i=0;i<4;i++){ float q=clamp(1.-length(uLP[i].xyz-vW)/max(uLP[i].w,.001),0.,1.); col+=uLC[i]*q*q*.35; }
        float edge=uR-length(vW-uC); if(edge<0.) discard; col+=vec3(.7,.88,1.)*exp(-edge*5.)*smoothstep(66.,50.,uR); vec3 d=normalize(vec3(v.x,-abs(v.y)-.02,v.z)); ${a}
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`})),this.ink(),this.floor.position.y=.008,this.dome.renderOrder=-9,this.floor.renderOrder=-8;for(let l of[this.dome,this.floor])l.visible=!1,l.frustumCulled=!1,e.add(l)}ink(){let e=11,t=(y=1,M)=>{e=e*16807%2147483647;let b=e/2147483647;return M===void 0?b*y:y+b*(M-y)},n=[],i=[],s=[],a=[],l=[],o=[],c=[],h=[],u=(y,M,b,v,w,R,T,P)=>{let D=R>.3?30:13,I=n.length/3,H=t(6.28),V=t(6.28),K=R>.3?.035:0,F=(Z,q)=>{let z=y.p.clone().addScaledVector(M,Z).addScaledVector(b,q);n.push(z.x,z.y,z.z),i.push(y.p.x,y.p.y,y.p.z,P),s.push(T)};F(v,w);for(let Z=0;Z<D;Z++){let q=Z/D*6.28318,z=R*(1+K*Math.sin(q*5+H)+K*.8*Math.sin(q*9+V));F(v+Math.cos(q)*z,w+Math.sin(q)*z)}for(let Z=0;Z<D;Z++)a.push(I,I+1+Z,I+1+(Z+1)%D)},d=(y,M,b,v,w,R,T,P)=>{let D=v,I=new L(0,0,1),H=new L(Math.sin(M)*Math.cos(y),Math.sin(M)*Math.sin(y),Math.cos(M)),V=new L(Math.cos(M)*Math.cos(y),Math.cos(M)*Math.sin(y),-Math.sin(M)),K=new L().crossVectors(H,V),F={p:H.clone().multiplyScalar(b)},Z=t(-.5,.5),q=Math.cos(Z),z=Math.sin(Z),te=V.clone().multiplyScalar(q).addScaledVector(K,z),le=K.clone().multiplyScalar(q).addScaledVector(V,-z);V.copy(te),K.copy(le);let Ue=13+Math.round(w*9);for(let G=0;G<Ue;G++){let he=G/(Ue-1)-.5;u(F,V,K,he*w*D*2.4+t(-.25,.25)*D,t(-.62,.62)*D*(1.15-Math.abs(he)),D*(G%3?t(.13,.34):t(.36,.56))*(1.15-Math.abs(he)*.7),R,T)}for(let G=0;G<6;G++)u(F,V,K,t(-.6,.6)*(w+.6)*D*2,t(-.95,.95)*D,D*t(.09,.2),R,T);for(let G=0;G<30;G++){let he=t(6.28),be=D*(w+.5)*t(.9,2.1),Le=Math.cos(he)*be,oe=Math.sin(he)*be*.75,Ce=D*t(.015,.055);if(u(F,V,K,Le,oe,Ce,R,T),t()<.55){let Ze=Math.hypot(Le,oe);for(let De=1;De<5;De++)u(F,V,K,Le+Le/Ze*Ce*De*.9,oe+oe/Ze*Ce*De*.9,Ce*(1-De*.17),R,T)}}for(let G=0;G<P;G++){let he=t(-.5,.5)*w*D*2.2,be=t(-.3,.3)*D,Le=D*t(1.2,1.9),oe=l.length/3;for(let[Ce,Ze]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let De=F.p.clone().multiplyScalar(.985).addScaledVector(V,he+Ce*Le).addScaledVector(K,be+Ze*Le);l.push(De.x,De.y,De.z),o.push(F.p.x,F.p.y,F.p.z,T),c.push(Ce,Ze)}h.push(oe,oe+1,oe+2,oe,oe+2,oe+3)}};d(2.75,.98,24,3.6,.7,0,.05,1),d(3.35,.93,23,3.4,.75,0,.16,2),d(3.95,1,22,2.2,.7,0,.3,0),d(.42,.92,24,3.1,1.7,0,0,2),d(.3,1.22,25,3.6,.8,0,.1,1),d(5.55,.8,21,2.5,1.4,0,.22,2),d(2.35,1.12,24,1.5,.4,0,.34,0),d(4.9,.95,22,2.2,1,0,.4,1);for(let y=0;y<17;y++)d(t(6.28),t(1.35,2.95),t(20,30),t(1.4,3.6),t(.3,1.5),0,t(.6),t()<.5?1:0);d(2.7,.31,30,1.5,.55,1,.35,0),d(5.7,.335,30,1.6,.6,1,.45,0),d(3.35,.33,30,.7,.3,1,.5,0),d(5.2,.44,30,.65,.3,1,.55,0);let f=y=>`attribute vec4 at; uniform float uInk,uTime; varying float vK; ${y} float g_=clamp((uInk-at.w)/.16,0.,1.); g_=g_*(2.-g_)*(1.+.12*sin(min(1.,(uInk-at.w)/.4)*3.14159)*step(at.w,uInk)); vec3 p=at.xyz+(position-at.xyz)*g_; p*=1.+.012*sin(uTime*.35+at.x*3.); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,p=(y,M,b)=>new et(M,b),x={uInk:{value:0},uTime:yt.uTime};this.uInk=x.uInk,this.inkG=new Dt,this.inkG.visible=!1,this.scene.add(this.inkG);let g=new Ct;g.setAttribute("position",p(0,n,3)),g.setAttribute("at",p(0,i,4)),g.setAttribute("kind",p(0,s,1)),g.setIndex(a);let m=new Ge(g,new wt({side:Tt,uniforms:x,vertexShader:f("attribute float kind; void main(){ vK=kind;"),fragmentShader:"varying float vK; void main(){ gl_FragColor=vec4(vK>.5?vec3(.003,.005,.01):vec3(.90,.905,.915),1.); }"}));m.renderOrder=-7;let _=new Ct;_.setAttribute("position",p(0,l,3)),_.setAttribute("at",p(0,o,4)),_.setAttribute("q",p(0,c,2)),_.setIndex(h);let S=new Ge(_,new wt({side:Tt,transparent:!0,depthWrite:!1,blending:oo,uniforms:x,vertexShader:f("attribute vec2 q; varying vec2 vQ; void main(){ vK=0.; vQ=q;"),fragmentShader:"varying vec2 vQ; void main(){ float r=length(vQ); gl_FragColor=vec4(vec3(.82,.93,1.),pow(max(0.,1.-r),2.2)*.9); }"}));S.renderOrder=-6;for(let y of[m,S])y.frustumCulled=!1,this.inkG.add(y)}get on(){return this.state!==null}get inside(){return this.state==="open"}input(e,t){let n=t[0].face2>.5,i=t[1].face2>.5,s=i&&!this.pressed[1];this.cool-=e,this.pressed=[n,i],!i&&!n&&(this.nope=!1),n&&(this.nope=!0,this.wait=0),s&&!this.nope&&(this.wait=Bi.wait),this.wait>0&&(this.wait-=e)<=0&&(this.wait=0,this.press(t))}press(e){let t=this.P;if(this.state==="open"&&this.t>.6){this.close();return}if(this.on||this.cool>0)return;if(!t.ce){t.needCE();return}if(e[1].gone){t.hud.hint("Heal your hand first: B + Y");return}if(t.purple.busy)return;let{sound:n}=t.fx;this.state="sign",this.t=0,this.snd=n.play("void_cast",{vol:1.7}),t.say("domain-sign"),t.hud.hint("Domain Expansion")}pose(e){(this.state==="sign"||this.state==="grow"&&this.t<.8)&&(e[1].gone||(e[1].pose="cross",e[1].charge=this.state==="sign"?ge(this.t/Bi.sign)*.5:0))}get casting(){return this.state==="sign"||this.state==="grow"}close(){let e=this.P;this.state!=="open"&&this.state!=="grow"||(this.state="break",this.t=0,this.show(!0),e.fx.sound.play("void_break",{vol:1.7}),e.both(.8,400),e.say("domain-breaks"))}stop(){if(this.on){this.state=null,this.R=0,this.dome.visible=this.floor.visible=this.inkG.visible=!1,this.floor.material.depthWrite=!0;for(let e of this.P.foes)e.frozen=!1;yt.uVoid.value.set(0,0,0,0),this.show(!0)}}show(e){if(this.shown!==e){this.shown=e;for(let t of this.hide)t.visible=e}}update(e){let t=this.P,{parts:n,arcs:i,shocks:s,sound:a}=t.fx,l=t.dummy,o=this.u,c=0;if(!this.on){a.loop("void_loop",0,t.headP);return}this.t+=e;let h=this.t,u=t.avatar.tip[1];if(!t.ce){if(this.state==="sign"){this.state=null,this.snd&&this.snd.stop(.2),t.say("domain-cancelled");return}if(this.state!=="break"){this.close();return}}if(this.state==="sign"){let f=ge(h/Bi.sign);if(Kt(u,sa,.12+f*.3,1.5+f*3,f*2.4),t.out.lift=Math.max(t.out.lift,f),t.out.flutter=1,t.both(.1+f*.5,20),t.beat&&(n.inflow(u,.3,1+f*2.5,Math.random()<.5?sa:LM,2+Math.floor(f*6),14,.006),Math.random()<f*.5&&i.add(u,u.clone().addScaledVector(Oe(),k(.1,.35)),sa,.004,.1,.3)),f>=1){this.state="grow",this.t=0,this.R=.05,this.center.copy(t.headP).setY(t.headP.y*.75);let p=t.flat;o.uH.value.set(p.x,.3,p.z).normalize(),o.uX.value.set(-p.z,0,p.x),o.uY.value.crossVectors(o.uX.value,o.uH.value).normalize(),o.uBreak.value=0,this.caught=!1,this.dome.visible=this.floor.visible=!0,s.add("flash",u,Ot,.1,.7,.3),t.both(1,500),t.say("domain-grows"),t.hud.hint("Infinite Void")}}if(this.state==="grow"){let f=ge(h/Bi.grow);this.R=.15+Bi.size*f**3.4,o.uOpen.value=1,t.out.flutter=1,f>=1&&(this.state="open",this.t=0,this.show(!1),this.floor.material.depthWrite=!1,this.inkG.visible=!0,this.inkG.matrixAutoUpdate=!1,this.inkG.matrix.makeBasis(o.uX.value,o.uY.value,o.uH.value).setPosition(this.center),t.say("domain-open"))}if(this.state==="open"&&(c=.75,this.R=Bi.size,this.uInk.value=h*.85,o.uOpen.value=Math.exp(-h*.9),h>Bi.hold)){this.close();return}if(this.state==="break"){let f=ge(h/Bi.shatter);if(o.uBreak.value=Math.max(.001,f),this.floor.material.depthWrite=!0,this.uInk.value=Math.min(this.uInk.value,Math.max(0,.75*(1-f*3.5))),this.inkG.visible=this.uInk.value>0,c=.5*(1-f),f>.45&&t.foes.some(p=>p.frozen)&&this.free(),f>=1){this.stop(),this.cool=Bi.rest,t.say("domain-over");return}}o.uR.value=this.R,this.dome.position.copy(this.center),this.dome.scale.setScalar(Math.max(.001,this.R)),this.floor.position.x=this.center.x,this.floor.position.z=this.center.z,this.floor.scale.set(Math.max(.001,this.R),1,Math.max(.001,this.R)),o.uP.value.copy(t.avatar.hips),o.uQ.value.copy(l.center);let d=this.state==="break"?ot(.35,1,h/Bi.shatter):0;(this.state==="grow"||this.state==="open"||this.state==="break")&&yt.uVoid.value.set(this.center.x,this.center.z,this.R,1-d),t.each(f=>{if(!f.frozen&&!f.gone&&this.R>0&&(this.state==="grow"||this.state==="open")&&f.center.distanceTo(this.center)<this.R&&(this.caught=!0,f.frozen=!0,f.flash(Ot,1),t.say("dummy-frozen")),f.frozen&&!f.gone&&t.beat){let p=f.p[0];if(Math.random()<.55){let x=Oe().multiplyScalar(k(1.2,3.2)).add(p);x.y<.1&&(x.y=.1),n.add({p:x,v:p.clone().sub(x).multiplyScalar(1.7),c:Math.random()<.6?Ot:sa,s:k(.004,.009),life:.55,st:.13,a:.8})}Math.random()<.05&&i.add(p,p.clone().addScaledVector(Oe(),k(.2,.4)),sa,.004,.12,.35),f.flash(sa,.22+.12*Math.sin(yt.uTime.value*5))}}),a.loop("void_loop",c,t.headP)}free(){for(let e of this.P.foes)e.frozen&&(e.frozen=!1,!e.gone&&!e.dead&&e.knock());this.P.say("dummy-free")}};var NM=75,Kd=new L(0,0,-1),hg=16,yi=new L,ir=new L,Do=new L,dg=new Xe,ST=new bt,DM=new bt,UM=new bt,$d=(r,e,t)=>(yi.copy(r),ir.copy(e).normalize(),yi.addScaledVector(ir,-yi.dot(ir)).normalize(),Do.crossVectors(yi,ir),t.setFromRotationMatrix(dg.makeBasis(yi,ir,Do))),ug=(r,e,t)=>(yi.copy(r).normalize(),Do.crossVectors(yi,e).normalize(),ir.crossVectors(Do,yi),t.setFromRotationMatrix(dg.makeBasis(yi,ir,Do)));function FM(r){let e=l=>{let o=r.rest["bone_"+l].p;return[-o.x,o.y,-o.z]},t=(l,o)=>r.rest["bone_"+l].p.distanceTo(r.rest["bone_"+o].p),n={},i=e("Head");n.head=[0,i[1]+.1,i[2]+.02],n.neck=e("Neck"),n.pel=e("Hips");let s=(l,o,c)=>{let h=new L(...o).normalize().multiplyScalar(c);return[l[0]+h.x,l[1]+h.y,l[2]+h.z]};for(let[l,o,c]of[["L","Right",-1],["R","Left",1]])n["sh"+l]=e(o+"Arm"),n["el"+l]=s(n["sh"+l],[c*.3,-.95,-.04],t(o+"Arm",o+"ForeArm")),n["ha"+l]=s(n["el"+l],[c*.12,-.95,.28],t(o+"ForeArm",o+"Hand")),n["hi"+l]=e(o+"LegUpper"),n["kn"+l]=e(o+"Leg"),n["ft"+l]=e(o+"Ankle");return n.bk=[0,(n.neck[1]+n.pel[1])/2,n.neck[2]-.13],Object.fromEntries(["head","neck","pel","shL","shR","elL","elR","haL","haR","hiL","hiR","knL","knR","ftL","ftR","bk"].map(l=>[l,n[l]]))}var xh=class extends ea{constructor(e,t,n,i){super(e,t,{points:FM(n),name:"Gojo",side:2.4,avatar:n}),this.fx=i,this.next=0,this.cuts=Array.from({length:hg},()=>({t:9})),this.spots(),this.settle()}build(e,t){this.avatar=t.avatar}settle(){for(let e=0;e<90;e++)for(let t of[0,1])this.avatar.poseFingers(t,{pose:"open"},1/60)}spots(){this.spot=[];let e=this.avatar,t=new L,n=new L;e.root.traverse(i=>{if(!i.isSkinnedMesh||!i.geometry.attributes.cloth)return;let s=i.geometry;if(/Hair/.test(i.name+i.parent.name))return;let l=Math.max(1,Math.floor(s.attributes.position.count/(e.head.includes(i)?40:/Shoe/.test(i.name+i.parent.name)?10:300)));for(let o=0;o<s.attributes.position.count;o+=l)t.fromBufferAttribute(s.attributes.position,o),n.fromBufferAttribute(s.attributes.normal,o),t.y>.2&&this.spot.push({p:t.clone(),n:n.clone(),m:i,k:o})})}attach(e){this.gore=e,this.body=e.body(this.avatar,{doll:!0,auto:()=>!this.dead&&!this.frozen})}limbs(){let e=[];for(let[t,n,i]of[["L","Right",1],["R","Left",0]]){let s=this.body?.arms[i],a=this.body?.legs[i],l=o=>o?.cut?o.cut.cut:9;l(s)>.1&&e.push({key:"sh"+t,a:this.p[lt["sh"+t]],b:this.p[lt["el"+t]],w:0}),l(s)>.3&&e.push({key:"el"+t,a:this.p[lt["el"+t]],b:this.p[lt["ha"+t]],w:0}),l(a)>.1&&e.push({key:"hi"+t,a:this.p[lt["hi"+t]],b:this.p[lt["kn"+t]],w:.15}),l(a)>.3&&e.push({key:"kn"+t,a:this.p[lt["kn"+t]],b:this.p[lt["ft"+t]],w:.15})}return this.headless||e.push({key:"neck",a:this.p[lt.neck],b:this.p[lt.head],w:.1}),e}missing(e){return!this.limbs().some(t=>t.key===e)}lop(e,t,n,i){if(e==="neck")return this.behead(n,i);let s=e.slice(0,2),a=e[2]==="L"?1:0,l=s==="sh"||s==="el",o=s==="el"||s==="kn",c=ge((o?.259:0)+t*.259,.075,.49),h=(l?this.body.arms:this.body.legs)[a];return h.cut&&h.heal<0&&h.cut.cut<=c?null:(l||this.knock(),n.take(h,{n:l?c>.3?"wrist":"elbow":c>.3?"wrist":"shoulder",cut:c,bone:l?c<.25?"Arm":"ForeArm":c<.25?"LegUpper":"Leg"},!1,i))}behead(e,t){if(this.headless)return null;this.headless=!0;let n=e.take(this.body.neck,{n:"neck",cut:.035,bone:"Neck"},!1,t);return this.avatar.showHead(!1),n}whole(){this.mend=0,this.lame=this.headless=!1,this.body&&this.gore.mend(this.body),this.cuts?.forEach(e=>{e.t=9}),this.show(!this.gone)}show(e){if(this.gone=!e,this.avatar.visible(e),this.body&&(this.body.quiet=!e,!e))for(let t of[...this.body.arms,...this.body.legs,this.body.neck])this.gore.drop1(t),t.inner.forEach(n=>{n.visible=!1});e&&this.headless&&this.avatar.showHead(!1)}cut(e,t,n,i,s){this.open(e,t,n,i,s),s||this.open(e,t,n,i)}open(e,t,n,i,s){let a=null,l=1e9,o=new L,c=new L;for(let p=0;p<26;p++){let x=this.spot[Math.random()*this.spot.length|0];o.copy(x.p),x.m.applyBoneTransform(x.k,o),o.applyMatrix4(x.m.matrixWorld),c.copy(x.n).add(x.p),x.m.applyBoneTransform(x.k,c),c.applyMatrix4(x.m.matrixWorld).sub(o);let g=o.distanceTo(e)*(s?1:.45)+(c.dot(n)>.1?1.5:0)+k(.12);g<l&&(l=g,a={s:x,w:o.clone()})}let h=this.cuts[this.next=(this.next+1)%hg],u=a.s.n,d=Oe();d.addScaledVector(u,-d.dot(u)).normalize(),h.t=0,h.life=k(1.5,2.6),h.at=a.w;let f=this.avatar.uni;f.uWound.value[this.next].set(a.s.p.x,a.s.p.y,a.s.p.z,s?.2:k(.08,.17)),f.uWoundD.value[this.next].set(d.x,d.y,d.z,1),this.gore&&this.gore.spray(a.w,n.clone().multiplyScalar(-.6).add(OM),s?26:7,.8,s?4:2.6,.7,.007)}update(e,t){!this.dead&&!this.gone&&!this.frozen&&(this.hp=Math.min(this.max,this.hp+NM*e)),this.lame=!!this.body?.legs.some(s=>s.cut),super.update(e,t);let n=0;this.cuts.forEach((s,a)=>{let l=this.avatar.uni.uWoundD.value[a];if(s.t>8){l.w=0;return}!this.frozen&&!this.dead&&(s.t+=e);let o=1-ot(s.life*.35,s.life,s.t);l.w=o,o<=0?s.t=9:o<.95&&(n++,Math.random()<e*5&&this.fx.parts.flame(s.at.clone(),new L(k(-.1,.1),.5,k(-.1,.1)),k(.018,.03),.28,Ie,1,.35))});let i=this.avatar.uni;i.uAura.value.lerp(yi.set(.03,.1,.2).multiplyScalar(this.dead?0:.5+n*.25),Math.min(1,e*6)),i.uCam.value.copy(this.gore?this.gore.common.uCam.value:t),i.uFlutter.value+=(ge((this._sp||0)*.12)+.1-i.uFlutter.value)*Math.min(1,e*5)}draw(e){if(this.gone)return;let t=this.avatar,n=this.p,i=t.rest,s=m=>n[lt[m]],a=new L().copy(s("neck")).sub(s("pel")),l=$d(new L().copy(s("shL")).sub(s("shR")),a,new bt),o=$d(new L().copy(s("hiL")).sub(s("hiR")),a,new bt).slerp(l,.25),c=o.clone().slerp(l,.5),h=(m,_,S)=>t.setWorld("bone_"+m,UM.copy(_).multiply(i["bone_"+m].q),S);h("Hips",o,s("pel")),h("Spine",c),h("Spine1",l);let u=new L(1,0,0).applyQuaternion(l),d=new L().copy(s("head")).sub(s("neck")),f=$d(u,d,new bt);h("Neck",l.clone().slerp(f,.6),s("neck")),h("Head",f);let p=Kd.clone().applyQuaternion(l),x=Kd.clone().applyQuaternion(o),g=(m,_,S,y,M)=>{let b=ug(new L().copy(y).sub(S),M,new bt).multiply(ug(new L().copy(i["bone_"+_].p).sub(i["bone_"+m].p),Kd,DM).invert());return h(m,b,S),b};for(let[m,_]of[["L","Right"],["R","Left"]]){h(_+"Clav",l),g(_+"Arm",_+"ForeArm",s("sh"+m),s("el"+m),p);let S=g(_+"ForeArm",_+"Hand",s("el"+m),s("ha"+m),p);h(_+"Hand",S,s("ha"+m)),g(_+"LegUpper",_+"Leg",s("hi"+m),s("kn"+m),x);let y=g(_+"Leg",_+"Ankle",s("kn"+m),s("ft"+m),x);h(_+"Ankle",y,s("ft"+m))}t.root.updateMatrixWorld(!0);for(let m of[0,1])t.tip[m].copy(s(m?"haL":"haR")).addScaledVector(yi.copy(s(m?"haL":"haR")).sub(s(m?"elL":"elR")).normalize(),.18)}},OM=new L(0,.8,0);var yn={aimWait:.22,rate:15,speed:46,barrage:13,flick:7.5,cleave:230,cleaveSpeed:30,cross:210,rip:.24,touch:.17,apart:.25,clap:.19,pull:.36,arrow:950,arrowSpeed:36,fireLife:16},as=new ue(1,.55,.08),ra=new ue(1,.16,.02),Zd=new ue(.09,.04,.035),BM=new ue(.62,.55,.42),Tn=new L,Ts=new L,AT=new Xe,kM=new bt,sr=new L(0,1,0),fg=150,Jd=class{constructor(e){let t=new ji;t.setAttribute("position",new et([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.g=t,this.list=[];let n=i=>{let s=new On(new Float32Array(fg*4),4);return s.setUsage(yo),t.setAttribute(i,s),s};this.aP=n("iP"),this.aA=n("iA"),this.aS=n("iS"),this.m=new Ge(t,new wt({transparent:!0,depthWrite:!1,side:Tt,blending:xs,blendSrc:vs,blendDst:es,vertexShader:"attribute vec4 iP,iA,iS; varying vec2 vQ; varying vec4 vS; void main(){ vQ=position.xy; vS=iS; vec3 v=normalize(cameraPosition-iP.xyz), s=normalize(cross(iA.xyz,v)+vec3(0.,.0001,0.)); vec3 w=iP.xyz+iA.xyz*position.x*iP.w+s*position.y*iA.w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec2 vQ; varying vec4 vS; float prof(float x){ float a=1.-abs(x); return max(0.,.26*pow(max(a,0.),1.35)+vS.x*max(0.,1.-abs(x)*4.5)*.5); }
      void main(){ float k=vS.z, open=smoothstep(0.,.18,k), thin=1.-smoothstep(.45,1.,k); float x=vQ.x/max(open,.05); if(abs(x)>1.) discard; float y=vQ.y-vS.y*(1.-x*x)+vS.y*.5;
        float h=prof(x)*thin, h2=prof(x-.018)*thin+.02*thin; float ink=smoothstep(.012,-.012,abs(y)-h), pale=smoothstep(.014,-.014,abs(y-.055)-h2); float a=max(ink,pale*.92); if(a<.02) discard; vec3 c=mix(vec3(.80,.80,.84),vec3(.012,.008,.012),ink); gl_FragColor=vec4(c*a,a); }`})),this.m.frustumCulled=!1,this.m.renderOrder=23,e.add(this.m)}add(e,t,n,i,s,a={}){this.list.length>=fg&&this.list.shift();let l={p:e.clone(),ax:t.clone().normalize(),L:n,W:i,life:s,t:0,v:null,bulge:Math.random()<.3?k(.5,1):0,bend:Math.random()<.22?k(-.5,.5):0,seed:k(1),delay:0,...a};return this.list.push(l),l}update(e){let t=0,n=0,i=this.list;for(let s of i){if(s.delay>0){s.delay-=e,i[t++]=s;continue}s.t+=e,!(s.t>=s.life||s.off)&&(s.v&&s.p.addScaledVector(s.v,e),this.aP.setXYZW(n,s.p.x,s.p.y,s.p.z,s.L),this.aA.setXYZW(n,s.ax.x,s.ax.y,s.ax.z,s.W),this.aS.setXYZW(n,s.bulge,s.bend,s.v?ge(.12+s.t*4,0,.42):s.t/s.life,s.seed),i[t++]=s,n++)}i.length=t,this.g.instanceCount=n;for(let s of[this.aP,this.aA,this.aS])s.needsUpdate=!0;this.m.visible=n>0}},Qd=class{constructor(e){let t=[],n=[],i=[],s=(h,u,d)=>{let p=new L,x=new L,g=new L,m=t.length/3;h.forEach(([_,S,y,M,b=0],v)=>{let w=h[Math.max(0,v-1)],R=h[Math.min(h.length-1,v+1)];p.set(R[0]-w[0],R[1]-w[1],(R[4]||0)-(w[4]||0)).normalize(),x.set(-p.y,p.x,0).normalize(),g.crossVectors(p,x);for(let T=0;T<14;T++){let P=T/14*6.28318,D=Math.sign(Math.cos(P))*Math.abs(Math.cos(P))**.8,I=Math.sin(P);t.push(_+x.x*D*y+g.x*I*y*u,S+x.y*D*y+g.y*I*y*u,b+x.z*D*y+g.z*I*y*u),n.push(Math.abs(D),M,d+v*.13)}});for(let _=0;_<h.length-1;_++)for(let S=0;S<14;S++){let y=m+_*14+S,M=m+_*14+(S+1)%14;i.push(y,y+14,M,M,y+14,M+14)}},a=(h,u)=>{let d=new Fr(h.map(([p,x])=>new L(p,x,0)),!1,"centripetal"),f=[];for(let p=0;p<=u;p++){let x=p/u,g=x*(h.length-1),m=Math.min(h.length-2,Math.floor(g)),_=g-m,S=d.getPoint(x);f.push([S.x,S.y,Pt(h[m][2],h[m+1][2],_),Pt(h[m][3],h[m+1][3],_)])}return f};s(a([[-.66,0,.003,1],[-.45,0,.022,.4],[0,0,.034,.05],[.3,0,.05,0]],12),.8,1),s(a([[.22,0,.05,0],[.34,0,.15,.05],[.5,0,.115,0],[.8,.004,.062,.1],[1.28,0,.001,.5]],20),.34,2);for(let h of[1,-1])s(a([[.34,h*0,.07,0],[.38,h*.16,.115,0],[.33,h*.34,.125,.05],[.2,h*.52,.105,.15],[0,h*.68,.07,.3],[-.24,h*.8,.035,.55],[-.52,h*.88,.001,1]],34),.3,3+h),s(a([[.5,h*.1,.04,0],[.7,h*.2,.045,.2],[.86,h*.27,.001,.8]],10),.4,7+h);let l=new Ct;l.setAttribute("position",new et(t,3)),l.setAttribute("heat",new et(n,3)),l.setIndex(i),l.computeVertexNormals(),this.u={uTime:yt.uTime,uK:{value:0},uHot:{value:0}};let o=h=>`attribute vec3 heat; varying vec3 vO,vN,vH,vW; uniform float uTime,uK; ${vn} void main(){ vO=position; vH=heat; float w=heat.y; vec3 p=position; vec3 q=vec3(p.xy*5.,heat.z*9.); p+=normal*(${h}+(n3(vec3(p.x*13.+uTime*7.,p.y*13.,heat.z*7.))-.35)*.045*(.4+w)*uK); float back=max(0.,-normal.x*1.1)+abs(normal.y)*.25; float sp=pow(n3(vec3(p.y*17.+p.x*6.,heat.z,uTime*3.4)),2.2)*1.5+pow(n3(vec3(p.y*41.,p.x*9.,uTime*6.)),2.)*.35; p.x-=back*sp*.34*(1.-smoothstep(.45,.9,p.x)); p.x-=w*(.05+.10*n3(q+vec3(uTime*6.,0.,0.))); p.y+=w*(n3(q+vec3(uTime*5.,7.,2.))-.5)*.16; p*=mix(.25,1.,uK); vN=normalize(mat3(modelMatrix)*normal); vec4 c=modelMatrix*vec4(p,1.); vW=c.xyz; gl_Position=projectionMatrix*viewMatrix*c; }`,c=(h,u,d)=>{let f=new Ge(l,new wt({uniforms:this.u,vertexShader:o(h),fragmentShader:`varying vec3 vO,vN,vH,vW; uniform float uTime,uK,uHot; ${vn} ${u}`,...d}));return f.frustumCulled=!1,f};this.core=c("0.",`void main(){ vec3 v=normalize(cameraPosition-vW); float f=abs(dot(normalize(vN),v)); vec3 q=vO*vec3(9.,9.,14.)-vec3(uTime*-2.4,0.,0.); float n=n3(q)*.6+n3(q*2.7+3.)*.4; float vein=1.-smoothstep(.0,.055,abs(n3(vO*vec3(4.,7.,9.)+vec3(uTime*-1.2,0.,n))-.5)); float heart=smoothstep(.80,1.02,f+(n-.5)*.5)*(1.-vH.y);
      vec3 c=mix(vec3(.16,.008,.004),vec3(.86,.10,.01),smoothstep(.34,.47,n+f*.10)); c=mix(c,vec3(1.,.36,.03),smoothstep(.50,.60,n+f*.10)); c=mix(c,vec3(1.,.72,.18),smoothstep(.63,.72,n+f*.08)); c=mix(c,vec3(1.,.93,.55),max(heart*.9,vein*smoothstep(.3,.6,f)*(1.-vH.y*.7))); c=mix(c,vec3(1.),smoothstep(.7,1.,heart)*.6+uHot*.08); c=mix(c,vec3(.13,.006,.003),smoothstep(.40,.16,f)*.9); if(vH.y>.35&&n<(vH.y-.35)*.62) discard; gl_FragColor=vec4(c,1.); }`,{side:Tt}),this.halo=c(".03","void main(){ vec3 v=normalize(cameraPosition-vW); float f=abs(dot(normalize(vN),v)); float n=n3(vO*8.-vec3(uTime*-5.,uTime*2.,0.)); float a=pow(f,1.6)*(.25+.6*n)*uK; vec3 c=vec3(1.,.28,.03)*a; gl_FragColor=vec4(c,a*.35); }",{transparent:!0,depthWrite:!1,side:Tt,blending:xs,blendSrc:vs,blendDst:es}),this.halo.renderOrder=15,this.g=new Dt,this.g.add(this.core,this.halo),this.g.visible=!1,e.add(this.g),this.g.matrixAutoUpdate=!1}set(e,t,n,i,s=0){if(this.g.visible=n>.01,this.u.uK.value=n,this.u.uHot.value=s,!this.g.visible)return;Tn.copy(t).normalize(),Ts.copy(sr).addScaledVector(Tn,-Tn.y),Ts.lengthSq()<.01&&Ts.set(0,0,1),Ts.normalize();let a=new L().crossVectors(Tn,Ts);this.g.matrix.makeBasis(Tn,Ts,a).scale(new L(i,i,i)).setPosition(e),this.g.matrixWorldNeedsUpdate=!0}},vh=class{constructor(e,t){Object.assign(this,{scene:e,P:t}),this.sl=new Jd(e),this.bow=new Qd(e),this.flights=[],this.arrows=[],this.head=null,this.fin=[0,1].map(()=>({last:null,w:0,turn:new L,aim:0,cool:0,shot:0,trail:[]})),this.x={ready:!0,t:0},this.fire=null,this.lit=0,this.dir=new L}clear(){this.fire=null,this.head&&this.drop(),this.bow.set(Tn,sr,0,1);for(let e of this.fin)e.aim=0,e.last=null}through(e,t,n,i,s){let a=new L().crossVectors(n,i).normalize(),l=[],o=[];for(let h of e.limbs()){let u=Tn.copy(h.a).sub(t).dot(a),d=Ts.copy(h.b).sub(t).dot(a),f=u*d<0?u/(u-d):Math.abs(u)<Math.abs(d)?.12:.88,p=h.a.clone().lerp(h.b,f),x=Math.abs(p.clone().sub(t).dot(n)),g=Math.abs(p.sub(t).dot(a));x>s+.12||(u*d<0?l.push({l:h,t:f,s:x*.3+h.w}):g<.34&&h.key!=="neck"&&o.push({l:h,t:f,s:g+x*.3+h.w}))}let c=h=>h.sort((u,d)=>u.s-d.s);return l.length?c(l).slice(0,2):c(o).slice(0,1)}pose(e,t,n){let i=this.P,{sound:s}=i.fx,a=!!this.fire;t.forEach((o,c)=>{if(o.grip<=.5||i.prevGrip[c]||o.gone)return;let h=i.kin[c];if(a||o.trigger>.5){i.prevGrip[c]=!0;return}if(!((i.hold||this.head)&&(!i.hold||i.hold.i===c))){for(let u of i.foes)if(!(u.dead||u.gone||u.headless||h.palm.distanceTo(u.p[0])>(u===i.hold?.D?.4:.32))){this.head={i:c,D:u,from:h.palm.clone(),rel:u.p[0].clone().sub(h.palm).multiplyScalar(.6),t:0},i.prevGrip[c]=!0,s.play("dummy_grab",{p:h.palm,rate:.8}),i.haptic(c,.8,90),i.say("head-grabbed");break}}});let l=t.map(o=>o.trigger>.5&&o.grip<=.5);this.near(t)&&t.forEach((o,c)=>{l[c]||(i.prevGrip[c]=!0)}),i.poses(e,t,0),i.hold&&(i.hold.D??=i.dummy),t.forEach((o,c)=>{o.raw==="point"&&(o.pose="flat"),this.head?.i===c&&(o.pose="grab"),this.fire&&(o.pose=this.fire.nock?c===this.fire.rear?"grab":"two":o.raw==="two"?"two":o.raw==="open"?"cup":"grab",o.charge=.3)})}near(e){if(e.some(i=>i.gone))return!1;let t=this.P,n=t.avatar;for(let i of[0,1])if(e[i].trigger>.5&&e[i].grip<=.5){let s=t.kin[1-i].palm,a=Tn.copy(n.tip[i]).addScaledVector(n.fdir[i],-.07);if(Math.min(s.distanceTo(n.tip[i]),s.distanceTo(a))<yn.touch)return i+1}return!1}update(e,t,n,i){if(this.sl.update(e),this.fly(e),this.burn(e),!i){this.P.fx.sound.loop("fire_loop",this.arrows.length?.7:0,this.arrows[0]?.p||this.P.headP),this.bow.set(Tn,sr,this.arrows.length?1:0,1),this.arrows.length||(this.bow.g.visible=!1);return}let s=this.P;this.pull(e,t),this.flame(e,t);let a=!this.fire&&!s.hold&&!this.head;t.forEach((l,o)=>this.fingers(e,l,o,a,t)),this.crossed(e,t,a)}fingers(e,t,n,i,s){let a=this.P,{parts:l}=a.fx,o=this.fin[n],c=a.kin[n],h=a.avatar,u=a.fingers(t.q).clone().applyQuaternion(kM.copy(a.rq).invert());for(o.cool-=e,o.trail.push({d:u,t:a.clock});o.trail.length>2&&a.clock-o.trail[0].t>.09;)o.trail.shift();let d=o.trail[0],f=a.clock-d.t,p=Math.acos(ge(d.d.dot(u),-1,1)),x=f>.02?p/f:0;if(t.trigger<.3&&(o.mute=!1),!(t.raw==="two"&&i&&!o.mute)){o.aim=0,o.held=0,o.live=!1;return}if(o.held=(o.held||0)+e,t.charge=.15,!a.ce){o.held>.5&&a.needCE();return}if(o.held>.12&&o.cool<=0&&x>yn.flick&&p>.42){o.cool=.5,o.aim=-.25;let M=u.clone().sub(d.d).applyQuaternion(a.rq);this.cleave(n,M);return}let m=a.fingers(t.q).clone(),_=m.dot(a.fwd)>.55,S=x<(o.live?5.5:2.6),y=c.palm.distanceTo(a.kin[1-n].palm)>.27||s[1-n].grip<.3&&s[1-n].trigger<.3;if(o.aim=_&&S&&y?o.aim+e:Math.min(o.aim,0),o.live=o.aim>yn.aimWait,!!o.live){for(o.shot-=e,a.haptic(n,.35,20),Kt(h.tip[n],Ne,.7,1.2,-.4);o.shot<=0;)o.shot+=1/yn.rate,this.dismantle(h.tip[n],m.clone().addScaledVector(a.fwd,.15).normalize());a.beat&&Math.random()<.5&&l.flame(h.tip[n].clone(),m.clone().multiplyScalar(1.5),.03,.2,Ne,1,.5)}}slant(e){let t=new L().crossVectors(e,sr);t.lengthSq()<.01&&t.set(1,0,0),t.normalize();let n=new L().crossVectors(t,e).normalize(),i=k(6.283);return t.multiplyScalar(Math.cos(i)).addScaledVector(n,Math.sin(i))}dismantle(e,t){let n=this.P,i=t.clone().addScaledVector(Oe(),.055).normalize(),s=this.slant(i),a=e.clone().addScaledVector(i,.3).addScaledVector(s,k(-.08,.08)),l=k(.26,.5);n.fx.sound.play("slash",{p:e,vol:.75,rate:k(.85,1.3),gap:.05}),n.log.at(-1)?.e!=="dismantle"&&n.say("dismantle");let o=this.sl.add(a,s,l,l*.2,.8,{v:i.clone().multiplyScalar(yn.speed)});this.flights.push({s:o,d:i,ax:s,half:l,hit:null,kind:0,t:0})}cleave(e,t){let n=this.P,{shocks:i,parts:s,sound:a}=n.fx,l=n.avatar,o=n.dummy,c=l.tip[e].clone(),h=o.center.clone().sub(c),u=n.fwd.clone();!o.dead&&!o.gone&&h.clone().normalize().dot(n.flat)>.75&&(h.y+=.28,u.lerp(h.normalize(),.8).normalize());let d=t.addScaledVector(u,-t.dot(u));d.lengthSq()<1e-4&&d.copy(sr),d.normalize(),n.say("cleave"),a.play("cleave",{p:c,vol:1.5}),n.haptic(e,1,160),this.wave(c.addScaledVector(u,.35),u,d,1.15,yn.cleave,1),i.add("ring",c,Ne,.1,1.2,.25,u),s.outflow(c,.05,Ne,26,5,.008,.3)}wave(e,t,n,i,s,a){let l=this.sl.add(e,n,i,i*.2,1.4,{v:t.clone().multiplyScalar(yn.cleaveSpeed),bulge:.5,bend:0});this.flights.push({s:l,d:t.clone(),ax:n.clone(),half:i,dmg:s,hit:[],kind:a,t:0,puff:0})}crossed(e,t,n){let i=this.P,s=this.x,[a,l]=i.kin.map(M=>M.palm),o=Tn.set(-i.flat.z,0,i.flat.x),c=t.every(M=>M.raw==="point"&&!M.gone),h=a.clone().sub(l).dot(o),u=a.distanceTo(l)<.55;if(s.cool=(s.cool||0)-e,h<0&&(s.ready=!0),!(c&&n&&h>.05&&u)){s.t=0;return}if(!i.ce){i.needCE();return}if(s.t+=e,!s.ready||s.t<.07||s.cool>0)return;s.ready=!1,s.cool=.6;let d=i.fwd.clone(),f=i.dummy,p=a.clone().add(l).multiplyScalar(.5),x=f.center.clone().setY(f.center.y+.25).sub(p).normalize();!f.dead&&!f.gone&&x.dot(d)>.85&&d.lerp(x,.7).normalize();let g=new L().crossVectors(d,sr).normalize(),m=new L().crossVectors(g,d);p.addScaledVector(d,.4),this.wave(p,d,g.clone().add(m).normalize(),1.5,yn.cross,2),this.wave(p.clone().addScaledVector(d,.05),d,g.clone().sub(m).normalize(),1.5,yn.cross,2);let{shocks:_,sound:S,parts:y}=i.fx;S.play("cleave",{p,vol:1.6,rate:.82}),i.later(.07,()=>S.play("cleave",{p,vol:1.3,rate:1.05})),_.add("flash",p,Ne,.3,2,.25),_.add("ring",p,Ne,.2,1.3,.25,d),y.outflow(p,.1,Ne,50,7,.01,.4),i.both(1,260),i.say("x-slash")}fly(e){let t=this.P,{parts:n,shocks:i,sound:s}=t.fx;this.flights=this.flights.filter(a=>{a.t+=e;let l=a.s.p,o=a.kind>0,c=Et+4;if(a.t>.75||Math.abs(l.x)>c||Math.abs(l.z)>c||l.y-Math.abs(a.ax.y)*a.half<.15&&Math.abs(l.x)<Et&&Math.abs(l.z)<Et&&((o?t.beat:Math.random()<.5)&&(n.chips(l,o?.4:.15,o?5:2,2.6,1.2),o&&Math.random()<.5&&n.smoke(Tn.set(l.x,.15,l.z),.15,1,BM,1,.3)),l.y<.02&&!o))return a.s.off=!0,!1;o&&t.beat&&Kt(l,Ne,.6,2,-1);let h=!1;return t.each(u=>{if(h||u.gone||a.hit?.includes(u))return;if(!o){if(u.near(l).d>.2&&u.near(Tn.copy(l).addScaledVector(a.d,-yn.speed*e*.5)).d>.2||(h=!0,this.marks(l,a.d,1+(Math.random()<.5)),u.dead))return;u.dot=(u.dot||0)+yn.barrage,t.clock-(u.dotAt||0)>.26&&(u.dotAt=t.clock,t.hit(u.dot),u.dot=0),u.cut(l.clone(),a.ax,a.d,t.fx),u.flash(Ne,.22),u.shove(l,a.d,.7),s.play("flesh_cut",{p:l,vol:.35,rate:k(1.3,1.8),gap:.09}),t.log.at(-1)?.e!=="dismantle-hit"&&t.say("dismantle-hit");return}let d=Ts.copy(u.center).sub(l),f=d.dot(a.d);if(f>.12||f<-1.2)return;d.addScaledVector(a.d,-f);let p=new L().crossVectors(a.ax,a.d).normalize();Math.abs(d.dot(p))>.95||Math.abs(d.dot(a.ax))>a.half+.35||(a.hit.push(u),this.slice(u,a,l))}),h?(a.s.off=!0,!1):!0})}slice(e,t,n){let i=this.P,{shocks:s,sound:a,parts:l}=i.fx,o=e.center.clone().setY(e.center.y+.2),c=e.dead,h=0;for(let{l:u,t:d}of this.through(e,n,t.ax,t.d,t.half))e.lop(u.key,d,i.gore,t.d)&&(h++,i.say("lopped-"+u.key.slice(0,2)),u.key==="neck"&&i.later(.01,()=>i.each(f=>{f===e&&i.hit(9999,"#ff4a3c")})));for(let u=0;u<4;u++)e.cut(o.clone().addScaledVector(t.ax,k(-.3,.3)),t.ax,t.d,i.fx,!0);c||i.hit(t.dmg,"#ff6a5c"),e.launch(t.d.clone().setY(.16).normalize(),h?4.5:7),e.flash(Ne,.7),a.play("flesh_cut",{p:o,vol:1.2}),i.both(.7,120),i.say("sliced"),this.marks(o,t.d,7,t.ax),s.add("flash",o,Ne,.2,1.6,.22),l.sparks(o,12,2,6,.008,.35)}marks(e,t,n,i){for(let s=0;s<n;s++){let a=k(.12,.5)*(i&&s===0?2.4:1);this.sl.add(e.clone().addScaledVector(Oe(),i?k(.1,.55):k(.05,.3)),i&&s<2?i:this.slant(t),a,a*k(.12,.26),k(.14,.3),{delay:s*.018})}}pull(e,t){let n=this.head;if(!n)return;let i=this.P,s=t[n.i],a=i.kin[n.i],l=n.D;if(n.t+=e,n.piece){(s.grip<.35||s.gone||n.piece.gone)&&this.drop();return}if(s.grip<.35||s.gone||l.dead||l.gone||l.headless){l.tug=null,this.head=null,i.say("head-let-go");return}let o=a.palm.distanceTo(n.from),c=ge(o/yn.rip);if((l.tug||=new L).copy(n.from).add(n.rel).addScaledVector(Tn.copy(a.palm).sub(n.from),.45),i.haptic(n.i,.2+c*.7,20),c>.35&&Math.random()<e*30&&l.cut(l.p[1].clone(),sr,i.flat,i.fx),c<1)return;let h=l.behead(i.gore,a.v.clone().normalize().multiplyScalar(.3));if(l.tug=null,!h){this.head=null;return}let u=s.q.clone().invert(),d=h.g.position.clone().sub(a.palm).clampLength(0,.12).applyQuaternion(u),f=u.clone().multiply(h.g.quaternion);n.piece=h,h.held=p=>{p.g.position.copy(d).applyQuaternion(s.q).add(a.palm),p.g.quaternion.copy(s.q).multiply(f)},i.fx.sound.play("rip",{p:a.palm,vol:1.6}),i.both(1,350),i.say("head-ripped"),i.each(p=>{p===l&&i.hit(9999,"#ff4a3c")}),i.fx.shocks.add("flash",a.palm,Ne,.2,1.4,.25)}drop(){let e=this.head,t=e.piece;this.head=null,e.D.tug=null,t&&(t.held=null,t.still=!1,t.rest=0,t.thud=!1,t.v.copy(this.P.kin[e.i].v).multiplyScalar(1.3),t.w.copy(Oe()).multiplyScalar(5),this.P.say("head-dropped"))}flame(e,t){let n=this.P,{parts:i,shocks:s,sound:a}=n.fx,[l,o]=n.kin.map(f=>f.palm),c=l.distanceTo(o),h=l.clone().add(o).multiplyScalar(.5),u=this.fire;if(!u){this.lit=Pt(this.lit,0,mt(8,e));let f=this.near(t),p=f?2-f:0;if(f&&t[p].grip>.5&&!n.hold&&!this.head&&(n.ce?(this.fire=u={t:0,claps:0,far:!1,nock:!1,was:c,rear:p,draw:0,armed:!1},a.play("fire_lit",{p:h,vol:1.3}),s.add("flash",h,nn,.2,1.6,.35),i.outflow(h,.05,as,40,3,.009,.7),n.both(.8,200),n.say("fire-lit")):n.needCE()),!u){a.loop("fire_loop",this.arrows.length?.7:0,this.arrows[0]?.p||h),this.arrows.length||this.bow.set(h,n.fwd,0,1);return}}if(u.t+=e,!n.ce||u.t>yn.fireLife||t.some(f=>f.gone)){this.fire=null,a.play("red_fizzle",{p:h}),i.smoke(h,.1,6,Zd,1,.3),n.say("fire-out");return}this.lit=Pt(this.lit,1,mt(6,e)),n.out.aura.add(Tn.set(.22,.07,.01)),n.out.flutter=1,n.out.lift=Math.max(n.out.lift,.3+u.claps*.25);let d=.5+u.claps*.3;if(n.beat){for(let f of[l,o])for(let p=0;p<1+u.claps;p++)i.flame(f.clone().addScaledVector(Oe(),.04),new L(k(-.2,.2),k(.7,1.5),k(-.2,.2)),k(.035,.06)*(1+u.claps*.25),.3,Math.random()<.3?ra:nn,1,.25);Math.random()<.5&&i.add({p:h.clone().addScaledVector(Oe(),k(.1,.5)),v:new L(k(-.3,.3),k(.3,1.2),k(-.3,.3)),c:as,s:k(.004,.01),life:k(.7,1.6),drag:.5,st:.03})}if(Kt(h,nn,1.6*d,2.6+u.claps,-.8),u.nock){let f=[l,o].map(m=>m.dot(n.fwd));(u.rear<0||c<.2)&&(u.rear=f[0]<f[1]?0:1);let p=n.kin[u.rear].palm,x=n.kin[1-u.rear].palm,g=t[u.rear].grip>.45||t[u.rear].trigger>.45;if(u.draw=Pt(u.draw,ge((c-.14)/yn.pull),mt(18,e)),this.dir.copy(x).sub(p),this.dir.length()<.12&&this.dir.copy(n.fwd),this.dir.normalize().lerp(n.fwd,.25+.75*(1-u.draw)).normalize(),u.draw>.55&&g&&!u.armed&&(u.armed=!0,n.say("arrow-drawn"),n.haptic(u.rear,.8,100)),u.draw>.8&&!g&&!u.armed&&n.hud.hint("Hold grip, pull back, let go"),n.haptic(u.rear,.15+u.draw*.5,20),n.haptic(1-u.rear,.15+u.draw*.3,20),n.beat&&u.draw>.15){let m=Math.random();i.flame(p.clone().lerp(x,m),this.dir.clone().multiplyScalar(-.6).add(Tn.set(0,.5,0)),k(.03,.05),.25,nn,1,.3),i.inflow(x,.4,1.3,as,2,9,.006)}if(u.armed&&!g){if(u.draw>.3)return this.shoot(x,u.draw);u.armed=!1}this.bow.set(x.clone().addScaledVector(this.dir,-.32),this.dir,this.lit*(.45+u.draw*.55),.8+u.draw*.25,u.draw*.3)}else if(c>yn.apart&&(u.far=!0),u.far&&c<yn.clap){u.far=!1,u.claps++;let f=u.claps;a.play("fire_smash",{p:h,vol:1.2+f*.2,rate:f===1?1.1:.85}),s.add("flash",h,nn,.3,1.8+f,.35),s.add("shell",h,nn,.05,.9+f*.7,.4),s.add("disc",n.headP,nn,.3,3+f*2,.6),i.outflow(h,.05,as,60*f,5+f*2,.012,.7);for(let p=0;p<14*f;p++)i.flame(h.clone(),Oe().multiplyScalar(k(1,3.5)),k(.05,.11),.4,Math.random()<.4?ra:nn,1,.2);i.chips(n.headP,1.5,24*f,3,2.5),n.both(1,200+f*80),n.say("fire-smash-"+f),f>=2&&(u.nock=!0,u.t=Math.min(u.t,4),u.rear=-1)}!u.nock&&!this.arrows.length&&this.bow.set(h,n.fwd,0,1),a.loop("fire_loop",.45+u.claps*.15+u.draw*.2,h,.9+u.draw*.25)}shoot(e,t){let n=this.P,{parts:i,shocks:s,sound:a}=n.fx,l=n.dummy,o=this.dir.clone(),c=l.center.clone().sub(e);!l.dead&&!l.gone&&c.normalize().dot(o)>.93&&o.lerp(c,.6).normalize(),this.fire=null,this.fin.forEach(h=>{h.mute=!0}),this.arrows.push({p:e.clone(),d:o,t:0,ring:0,k:.6+t*.4}),n.say("arrow-shot"),a.play("fire_shot",{p:e,vol:1.7}),n.both(1,400),s.add("flash",e,nn,.4,3,.3),s.add("ring",e,nn,.2,1.8,.3,o),n.streaks(e,o,as,40,8,22,.4),i.chips(e,1.8,40,4,4)}burn(e){let t=this.P,{parts:n,shocks:i,sound:s}=t.fx;this.arrows=this.arrows.filter(a=>{if(a.t+=e,a.p.addScaledVector(a.d,yn.arrowSpeed*e),this.bow.set(a.p,a.d,1,1.3+a.t,.3),Kt(a.p,nn,4,9,-2.4),t.out.flutter=1,t.beat){for(let o=0;o<7;o++)n.flame(a.p.clone().addScaledVector(Oe(),.35).addScaledVector(a.d,k(-1.4,.2)),a.d.clone().multiplyScalar(-k(1,4)).add(Tn.set(0,k(.4,1.6),0)),k(.12,.28),.42,Math.random()<.4?ra:nn,1,.15);t.streaks(a.p,a.d.clone().negate(),as,5,3,14,.5),n.smoke(a.p,.2,1,Zd,.8,.7),a.p.y<2.6&&n.chips(a.p,.9,5,4,2.5)}(a.ring-=e)<0&&(a.ring=.06,i.add("ring",a.p,nn,.3,2,.35,a.d));let l=a.p.y<.15||a.t>1.1||Math.max(Math.abs(a.p.x),Math.abs(a.p.z))>Et-.5;for(let o of t.foes)!o.gone&&!o.dead&&o.center.distanceTo(a.p)<1.1&&(l=!0);return l?(this.blaze(a.p.clone(),a.k),!1):!0})}blaze(e,t){let n=this.P,{parts:i,shocks:s,sound:a}=n.fx;e.y=Math.max(e.y,.6),n.say("arrow-boom"),a.play("fire_boom",{vol:1.9}),n.both(1,600),n.boomRing(e,nn,1.7,20),s.add("flash",e,as,1,8,.5),s.add("shell",e,nn,.2,6,.6),s.add("shell",e,ra,.2,11,1),s.add("disc",e,nn,.4,16,1.1),i.outflow(e,.3,as,220,17,.026,1),i.chips(e,4,120,9,7),i.rocks(e,2,24,8);for(let l=0;l<90;l++)i.flame(e.clone().addScaledVector(Oe(),.4),Oe().multiplyScalar(k(2,9)).add(Tn.set(0,2,0)),k(.25,.6),.7,Math.random()<.4?ra:nn,1,.1);for(let l=0;l<26;l++)n.later(.05+l*.055,()=>{for(let o=0;o<6;o++){let c=k(6.28),h=k(.2,1.3)*(1-l/40);i.flame(new L(e.x+Math.cos(c)*h,k(.1,1.2),e.z+Math.sin(c)*h),new L(-Math.sin(c)*1.6,k(3,8.5),Math.cos(c)*1.6),k(.2,.5),.65,Math.random()<.4?ra:nn,1,.1)}Kt(e,nn,3,9,0),l%3===0&&i.smoke(new L(e.x,k(1,4),e.z),.6,2,Zd,2,1.6);for(let o=0;o<5;o++)i.add({p:e.clone().addScaledVector(Oe(),k(.5,3)),v:new L(k(-.6,.6),k(1,3),k(-.6,.6)),c:as,s:k(.006,.015),life:k(.8,2),drag:.5,st:.02})});n.each(l=>{let o=l.center.clone().sub(e),c=o.length();l.gone||c>6||(l.launch(o.setY(Math.abs(o.y)+1.2).normalize(),21*(1-c/9)),l.flash(nn,1),l.dead||n.hit(yn.arrow*t*(1-ot(1.5,6,c)*.8),"#ffb03a"),n.say("dummy-burned"))})}};var aa=[{id:"gojo",name:"Gojo",line:"Blue, Red, Purple, Infinite Void",col:"#58b4ff"},{id:"sukuna",name:"Sukuna",line:"Dismantle, Cleave, Flame Arrow",col:"#ff4a3c"}],jd=1.5,_h=1.02,pg=1200,yh=class{constructor(e,t){this.pick=t,this.on=!1,this.over=-1,this.now="gojo",this.block=[!1,!1];let n=this.c=document.createElement("canvas");n.width=pg,n.height=Math.round(pg*_h/jd),this.g=n.getContext("2d"),this.t=new ii(n),this.t.colorSpace=Lt,this.t.anisotropy=4,this.m=new Ge(new Sn(jd,_h),new qt({map:this.t,transparent:!0,depthTest:!1,side:Tt})),this.m.renderOrder=40,this.m.visible=!1,e.add(this.m),this.dot=new Ge(new Hs(.014,20),new qt({color:16766073,depthTest:!1,transparent:!0})),this.dot.renderOrder=41,this.dot.visible=!1,e.add(this.dot),this.pics=aa.map(i=>{let s=new Image;return s.onload=()=>this.draw(),s.src=`assets/pic_${i.id}.jpg`,s})}draw(){let{g:e,c:t}=this,n=t.width,i=t.height;e.clearRect(0,0,n,i),e.fillStyle="#17202bf2",e.beginPath(),e.roundRect(0,0,n,i,44),e.fill(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#f3f7fb",e.font="bold 58px sans-serif",e.fillText("Choose your character",n/2,66),aa.forEach((s,a)=>{let l=40+a*(n/2-20),o=126,c=n/2-60,h=i-166,u=this.now===s.id;e.save(),e.beginPath(),e.roundRect(l,o,c,h,28),e.clip(),e.fillStyle="#0c131c",e.fillRect(l,o,c,h);let d=this.pics[a];if(d.complete&&d.naturalWidth){let f=Math.max(c/d.naturalWidth,h/d.naturalHeight),p=d.naturalWidth*f;e.drawImage(d,l+(c-p)/2,o,p,d.naturalHeight*f)}e.fillStyle="#0c131cd9",e.fillRect(l,o+h-142,c,142),e.restore(),e.lineWidth=this.over===a?12:6,e.strokeStyle=this.over===a?"#ffd479":s.col,e.beginPath(),e.roundRect(l,o,c,h,28),e.stroke(),e.fillStyle="#fff",e.font="bold 60px sans-serif",e.fillText(s.name+(u?" (you)":""),l+c/2,o+h-94),e.font="32px sans-serif",e.fillStyle="#d5dfe8",e.fillText(s.line,l+c/2,o+h-38)}),this.t.needsUpdate=!0}show(e,t,n){this.on=e,this.m.visible=e,this.dot.visible=!1,this.over=-1,this.block=[!0,!0],this.touching=!0,e&&(this.m.position.copy(t).addScaledVector(n,1.25),this.m.position.y=t.y-.08,this.m.rotation.set(0,Math.atan2(t.x-this.m.position.x,t.z-this.m.position.z),0),this.m.updateMatrixWorld(!0),this.draw())}input(e,t){if(this.on){let n=-1,i=null,s=!1;e.forEach((a,l)=>{let o=this.m.matrixWorld.clone().invert(),c=t[l].clone().applyMatrix4(o),h=new L(0,-1,0).applyQuaternion(a.q).transformDirection(o),u=null,d=!1;if(Math.abs(c.z)<.05?(u=c,d=!0):h.z*c.z<0&&(u=c.clone().addScaledVector(h,-c.z/h.z)),!u||Math.abs(u.x)>jd/2||Math.abs(u.y)>_h/2)return;let f=u.y<_h/2-.15?u.x<0?0:1:-1;s||(n=f,i=u),f>=0&&(a.trigger>.5&&!this.block[l]||d&&!this.touching)&&(s=!0,n=f),this.touching=d}),n!==this.over&&(this.over=n,this.draw()),this.dot.visible=!!i,i&&(this.dot.position.copy(i).setZ(.004).applyMatrix4(this.m.matrixWorld),this.dot.quaternion.copy(this.m.quaternion)),e.forEach((a,l)=>{this.block[l]=a.trigger>.3||a.grip>.3}),s&&n>=0&&(this.show(!1),this.block=[!0,!0],this.pick(aa[n].id)),e.forEach(a=>{a.trigger=a.grip=0});return}e.forEach((n,i)=>{this.block[i]&&(n.trigger<.3&&n.grip<.3&&(this.block[i]=!1),n.trigger=n.grip=0)})}};var os=r=>document.getElementById(r),gn=new Wc({antialias:!0,stencil:!0,powerPreference:"high-performance"});gn.setPixelRatio(Math.min(devicePixelRatio,2));gn.setSize(innerWidth,innerHeight);gn.xr.enabled=!0;gn.xr.setReferenceSpaceType("local-floor");gn.xr.setFoveation(.6);os("stage").appendChild(gn.domElement);var tn=new La,Jt=new hn(55,innerWidth/innerHeight,.04,900),ze=new Dt;tn.add(ze);ze.position.set(0,0,4.2);addEventListener("resize",()=>{gn.xr.isPresenting||(Jt.aspect=innerWidth/innerHeight,Jt.updateProjectionMatrix(),gn.setSize(innerWidth,innerHeight))});var ca=Bm(tn);ca.blobs[2].set(0,0,1,0);var _g=km(tn),kt={parts:new th(tn),arcs:new nh(tn),shocks:new sh(tn),sound:new ah,shade:new rh(tn),freeze:0},ci=new ea(tn,new L(0,0,-.8)),Qn,la=[ci];function yg(r){r.onLand=(e,t)=>{t>4&&(kt.parts.smoke(e,.1,2,new ue(.6,.53,.4),1.2,.3),kt.parts.chips(e,.3,4,2,1.2),kt.sound.play("dummy_land",{p:e,vol:ge(t/12,.2,.9),rate:.85+Math.random()*.35,gap:.09}))},r.wallT=0,r.onWall=(e,t,n)=>{if(yt.uTime.value-r.wallT<.25)return;r.wallT=yt.uTime.value;let i=new L(t==="x"?1:0,0,t==="z"?1:0),s=new ue(.6,.85,1);kt.shocks.add("ring",e,s,.2,1+n*.13,.6,i),kt.shocks.add("ring",e,s,.1,.6+n*.07,.4,i),kt.sound.play("dummy_hit",{p:e,vol:ge(n/18,.4,1.3),rate:.75})},r.onGone=()=>{kt.parts.smoke(r.center,.3,14,new ue(.8,.84,.9),2.5,.6),kt.parts.outflow(r.center,.3,new ue(.4,.7,1),50,2.5,.01,1)},r.onReturn=()=>{let e=o=>{kt.parts.smoke(o,.3,10,new ue(.85,.87,.9),2.2,.55),kt.shocks.add("disc",o,new ue(.7,.85,1),.2,1.8,.4)};e(r.center);let t=ft.flat,n=Bt.head.p,i=Et-2,s=r.side,a=ge(n.x+t.x*4.8-t.z*s,-i,i),l=ge(n.z+t.z*4.8+t.x*s,-i,i);r.place(a,l,Math.atan2(n.x-a,n.z-l)),e(new L(a,.9,l)),kt.sound.play("dummy_grab",{p:new L(a,1,l),rate:.7})}}yg(ci);var ua=[null,null],Fo=[null,null];for(let r=0;r<2;r++){let e=gn.xr.getControllerGrip(r);ze.add(e),e.addEventListener("connected",t=>{let n=t.data.handedness==="left"?0:1;t.data.gripSpace&&(ua[n]=t.data,Fo[n]=e)}),e.addEventListener("disconnected",()=>{let t=Fo.indexOf(e);t>=0&&(ua[t]=null,Fo[t]=null)})}var mg=()=>({p:new L,q:new bt,local:new L,grip:0,trigger:0,face:0,face2:0,pose:"open",charge:0}),Bt={head:{p:new L,q:new bt},hands:[mg(),mg()]},ef=!1,gg=!1,Mh=-1,tf=0;function zM(r){let e=gn.xr.getCamera();ze.updateMatrixWorld(!0),Jt.getWorldPosition(Bt.head.p),Jt.getWorldQuaternion(Bt.head.q),Bt.hands.forEach((h,u)=>{let d=ua[u],f=Fo[u];if(d&&f&&f.visible){f.matrixWorld.decompose(h.p,h.q,GM),h.q.multiply(VM),h.local.copy(ze.worldToLocal(In.copy(h.p)));let p=d.gamepad?d.gamepad.buttons:[];h.trigger=p[0]?p[0].value:0,h.grip=p[1]?p[1].value:0,h.face=p[4]?p[4].value:0,h.face2=p[5]?p[5].value:0,h.stick=p[3]?p[3].value:0}else h.trigger=h.grip=h.face=h.face2=h.stick=0,HM(h,u,r)});let t=Bt.hands.some(h=>h.stick>.5);t&&!gg&&rr.show(!rr.on,Bt.head.p,ft.flat),gg=t,rr.input(Bt.hands,Yt.tip);let n=h=>{let u=ua[h]?.gamepad?.axes;return u?u.length>3?[u[2],u[3]]:[u[0]||0,u[1]||0]:[0,0]},[i,s]=n(0),[a]=n(1),l=Math.hypot(i,s);if(l>.15){In.set(0,0,-1).applyQuaternion(Bt.head.q);let h=Math.atan2(-In.x,-In.z),u=3.4*ot(.15,1,l)/l*r;ze.position.x+=(i*Math.cos(h)+s*Math.sin(h))*u,ze.position.z+=(-i*Math.sin(h)+s*Math.cos(h))*u}if(Math.abs(a)>.65&&!ef){ef=!0;let h=-Math.sign(a)*Math.PI/6;ze.position.sub(Bt.head.p).applyAxisAngle(af,h).add(Bt.head.p),ze.position.y=0,ze.rotation.y+=h}else Math.abs(a)<.35&&(ef=!1);let o=Et-.4,c=Bt.head.p;if(ze.position.x+=ge(c.x,-o,o)-c.x,ze.position.z+=ge(c.z,-o,o)-c.z,Mh>=0&&Mh<2.5){Mh+=r;let h=Bt.head.p.y;h>.6&&h<2.4&&h>tf&&(tf=h,Yt.fit(h))}}function HM(r,e,t){In.set(0,0,-1).applyQuaternion(Bt.head.q);let n=Math.atan2(-In.x,-In.z),i=e?1:-1;r.p.lerp(Sh.set(i*.27,-.82*Yt.scale,-.05).applyAxisAngle(af,n).add(Bt.head.p),mt(10,t)),r.q.slerp(Th.setFromEuler(new Kn(-.1,n,i*.12,"YXZ")),mt(10,t)),r.local.copy(ze.worldToLocal(nf.copy(r.p)))}var VM=new bt().setFromAxisAngle(new L(1,0,0),.75),In=new L,Sh=new L,nf=new L,GM=new L,Th=new bt,af=new L(0,1,0),$={act:null,t:0,keep:"open",yaw:0,orbit:{a:.62,e:.16,d:4.1},keys:{},look:new L(0,1.3,2.6)},WM=(r,e)=>{let t=r.clone().normalize().negate(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize().negate(),i=new L().crossVectors(t,n);return new bt().setFromRotationMatrix(new Xe().makeBasis(i,t,n))},XM={aimF:r=>[[r*.13,1.47,-.6],[r*-.03,.02,-1],[r*-.3,1,0]],flickA:r=>[[r*.34,1.42,-.36],[r*.95,.2,-.5],[r*-.1,1,0]],flickB:r=>[[r*.02,1.4,-.6],[r*-.55,.02,-1],[r*-.1,1,0]],xA:r=>[[r*.24,1.42,-.4],[r*.25,1,-.2],[r*-1,.2,0]],xB:r=>[[r*-.1,1.42,-.46-r*.03],[r*-.62,.8,-.12],[r*-.8,-.6,0]],fireF:r=>[[r*.1,1.34,-.44],[r*-.15,.1,-1],[r*-.3,1,0]],apart:r=>[[r*.3,1.32,-.4],[r*-.1,.4,-1],[r*-.2,1,0]],clap:r=>[[r*.075,1.34,-.46],[0,.4,-1],[r*-.2,1,0]],bowF:r=>[[r*.06,1.45,-.68],[0,.02,-1],[r*-.3,1,0]],bowR:r=>[[r*.1,1.45,-.12],[r*-.1,.02,-1],[r*-.3,1,0]],yank:r=>[[r*.3,1.62,-.16],[r*.1,.5,-1],[r*-.6,.8,0]],sign:r=>[[r*.1,1.38,-.36],[0,1,-.12],[r*-.25,.1,1]],over:r=>[[r*($.job[2]||0),1.62-($.lower||0)*.5,-.62],[0,-.1,-1],[r*-1,.3,0]],pray:r=>[[r*.045,1.3,-.34],[0,1,-.25],[0,.25,1]],swipeF:r=>[[r*.12,1.55,-.74],[r*.1,.3,-1],[r*-1,.1,0]],palmUp:r=>[[r*.15,1.52,-.6],[0,1,.12],[r*-1,0,0]],palmOut:r=>[[r*.15,1.4,-.64],[0,1,-.15],[r*-1,0,0]],pushIn:r=>[[r*.14,1.28,-.26],[0,1,-.2],[r*-1,0,0]],palmBack:r=>[[r*.24,1.3,-.1],[0,1,-.15],[r*-1,0,0]],gripAt:r=>[[r*.16,1.44,-.46],[0,.3,-1],[r*-.6,.8,0]],guard:r=>[[r*.17,1.36,-.2],[0,.1,-1],[r*-.3,1,0]],jab:r=>[[r*.05,1.42,-.7],[0,0,-1],[r*-.9,.4,0]],swipeA:r=>[[r*-.24,1.45,-.46],[0,.5,-1],[r*-1,.1,0]],swipeB:r=>[[r*.62,1.5,-.36],[r*.5,.4,-1],[r*-1,.1,0]],rest:r=>[[r*.3,.86,-.1],[r*.05,-1,-.12],[r*-.1,0,-1]],show:r=>[[r*.24,1.38,-.42],[0,.92,-.4],[r*-1,.1,0]],aim:r=>[[r*.16,1.42,-.52],[r*-.05,.22,-1],[0,1,.2]],cupL:r=>[[r*.17,1.25,-.4],[r*-.25,.1,-1],[0,1,0]],wind:r=>[[r*.34,1.52,.02],[r*.1,.9,-.2],[r*-1,.2,0]],thrown:r=>[[r*.12,1.42,-.68],[0,.05,-1],[r*-.6,.8,0]]};function qM(r){let e=$.t+=r,t=$.keys,n=new L((t.d?1:0)-(t.a?1:0),0,(t.s?1:0)-(t.w?1:0));if(n.lengthSq()){n.normalize().applyAxisAngle(af,$.orbit.a),ze.position.addScaledVector(n,2.6*r);let M=Et-.5;ze.position.x=ge(ze.position.x,-M,M),ze.position.z=ge(ze.position.z,-M,M)}let i=Mg.has($.act)?Qn:ci,s=ft.blues.find(M=>M.on&&M.state==="hang"),a=$.act==="saw"?Sh.set(ze.position.x,0,ze.position.z-1):s&&$.act==="nuke"?s.p:i.state==="down"&&$.act!=="blue"?Sh.set(ze.position.x-Math.sin($.yaw),0,ze.position.z-Math.cos($.yaw)):i.center,l=Math.atan2(-(a.x-ze.position.x),-(a.z-ze.position.z));$.yaw+=Math.atan2(Math.sin(l-$.yaw),Math.cos(l-$.yaw))*mt(5,r),ze.rotation.y=$.yaw,ze.updateMatrixWorld(!0),Bt.head.p.set(Math.sin(e*.8)*.008,1.735+Math.sin(e*1.6)*.005,0).applyMatrix4(ze.matrixWorld),Bt.head.q.setFromEuler(new Kn(-.03+Math.sin(e*.6)*.02,$.yaw,0,"YXZ"));let o=["rest","rest"],c=[[0,0],[0,0]],h=[null,null],u=9,d=0,f=e-$.mark,p=ft.blues.find(M=>M.on),x=M=>ft.log.some(b=>b.e===M&&b.t>=$.from),g=M=>{$.phase!==M&&($.phase=M,$.mark=e)};if($.act==="blue")x("blue-made")?(o[0]=f<.5?"cupL":"rest",o[1]=f<.75?"cupL":f<1.25?"wind":f<1.75?"thrown":"rest",c[1]=f>.45&&f<1.36?[1,0]:[0,0],u=f>.3&&f<.6?20:f>1.25&&f<1.7?17:9,f>.3&&f<.75&&p&&p.state!=="fly"&&(h[1]=p.p),f>2.4&&($.act=null)):(o[0]=o[1]="cupL",d=ot(.3,.6,e),$.mark=e,e>5&&($.act=null));else if($.act==="maxblue")if(!x("max-blue-ready"))o[0]=o[1]="cupL",d=ot(.3,.6,e),$.mark=e,e>9&&($.act=null);else if(!x("max-blue-pushed"))o[0]=o[1]=f<.3?"pushIn":"palmOut",u=f<.3?14:13,f>2&&($.act=null);else if(!x("max-blue-armed"))o[0]=o[1]="cupL",d=1,g("feed"),$.mark=e,e>22&&($.act=null);else{let M=f;o[1]=M<.9?"swipeA":M<1.6?"swipeB":"rest",u=M<.9?3.5:10,M>3&&($.act=null)}else if($.act==="red"||$.act==="maxred")x("red-burst")?$.act==="red"?(o[1]="aim",c[1]=[0,1],f>.8&&($.act=null)):(o[1]="palmOut",c[1]=f<.25?[0,1]:[0,0],(x("max-red-burst")?($.end??=e,e-$.end>.9):f>5)&&($.act=null)):(o[1]="aim",c[1]=[0,1],$.mark=e,e>6&&($.act=null));else if($.act==="purple")x("purple-ready")?(o[1]="aim",c[1]=x("purple-shot")?[0,1]:[0,f>1.8?1:0],x("purple-shot")&&($.end??=e,e-$.end>1.2)&&($.act=null)):(o[0]=o[1]="pray",c[0]=c[1]=[0,1],$.mark=e,e>8&&($.act=null));else if($.act==="nuke")if(x("max-blue-pushed"))x("max-blue-armed")?x("blue-hangs")?e-$.m2<1.2?o[1]="rest":x("red-burst")?(o[1]="palmUp",c[1]=e-$.m3<.2?[0,1]:[0,0],(x("hollow-purple-nuke")?($.end??=e,e-$.end>2.5):e-$.m3>6)&&($.act=null)):(o[1]="aim",c[1]=[0,1],$.m3=e):(o[1]=f<.9?"swipeA":f<1.6?"swipeF":"rest",u=f<.9?3.5:10,$.m2=e,f>6&&($.act=null)):(o[0]=o[1]="cupL",d=1,$.mark=e,e>22&&($.act=null));else{let M=x("max-blue-ready");o[0]=o[1]=M?f<.3?"pushIn":"palmOut":"cupL",d=M?0:ot(.3,.6,e),u=13,M||($.mark=e),e>9&&($.act=null)}else if($.act==="punch"){let M=e%.8,b=Math.floor(e/.8)%2?0:1;o[0]=o[1]="guard",M>.35&&M<.62&&(o[b]="jab",u=19),c[0]=c[1]=[1,1],e>2.4&&($.act=null)}else if($.act==="black"){let M=ci.center,b=Math.hypot(M.x-ze.position.x,M.z-ze.position.z);o[0]=o[1]="guard",c[0]=c[1]=[1,1],$.phase!=="hit"&&b>.74?(ze.position.x+=(M.x-ze.position.x)/b*3*r,ze.position.z+=(M.z-ze.position.z)/b*3*r,$.mark=e,e>9&&($.act=null)):($.phase!=="hit"&&($.phase="hit"),ft.sure=!0,f>.3&&f<.85&&(o[1]="jab",u=19,f<.5&&!x("ce-punch")&&(h[1]=M)),f>1.7&&($.act=null,ft.sure=!1))}else if($.act==="saw"){let[M,b,v]=$.job,w=ln.at,R=M?1:-1,T=w.x-R*v-ze.position.x,P=w.z+(e<1?1.25:b)-ze.position.z,D=Math.hypot(T,P),I=Math.min(D,2.6*r);D>.001&&(ze.position.x+=T/D*I,ze.position.z+=P/D*I),(D>.03||e<1.05)&&!$.phase?($.mark=e,ln.arms[M].cut||(o[M]="over"),e>9&&($.act=null)):($.phase="in",!ln.arms[M].cut&&f<2.2?(u=6,o[M]="over",$.lower=ge((f-.5)/.8)):($.end??=e,e-$.end>.5&&($.act=null)))}else if($.act==="palm"){let M=ci.center,b=Math.hypot(M.x-ze.position.x,M.z-ze.position.z);$.phase!=="hit"&&b>.62?(ze.position.x+=(M.x-ze.position.x)/b*2.6*r,ze.position.z+=(M.z-ze.position.z)/b*2.6*r,$.mark=e,(ci.state!=="stand"||e>9)&&($.act=null)):x("palm-launch")?(o[1]="palmOut",$.end??=e,e-$.end>.8&&($.act=null)):($.phase="hit",o[0]="palmOut",h[0]=ci.p[3],ci.pin&&(h[0]=null),ci.pin&&(o[0]="gripAt"),c[0]=f>.45?[1,0]:[0,0],o[1]="palmBack",f>.8&&(f-.8)%.75>.4&&(h[1]=ci.p[15],o[1]="palmOut",u=16),f>6&&($.act=null))}else if($.act==="barrage")o[1]="aimF",c[1]=[0,1],e>3&&($.act=null);else if($.act==="cleave")o[1]=e<.75?"flickA":"flickB",c[1]=[0,e<1.05?1:0],u=e<.75?9:26,e>1.5&&($.act=null);else if($.act==="xslash")o[0]=o[1]=e<.6?"xA":"xB",c[0]=c[1]=[1,0],u=e<.6?9:20,e>1.5&&($.act=null);else if($.act==="rip"){let M=Qn.p[0],b=Math.hypot(M.x-ze.position.x,M.z-ze.position.z);$.phase!=="hit"&&b>.55?(ze.position.x+=(M.x-ze.position.x)/b*2.8*r,ze.position.z+=(M.z-ze.position.z)/b*2.8*r,$.mark=e,(Qn.state!=="stand"||e>9)&&($.act=null)):($.phase="hit",o[1]="gripAt",c[1]=[f>.6?1:0,0],f<.85?h[1]=M:(o[1]="yank",u=5),f>2.6&&($.act=null))}else if($.act==="arrow")if(!x("fire-lit"))o[1]="fireF",o[0]="clap",c[1]=[0,1],e>.5&&(h[0]=Yt.tip[1]),c[0]=[e>.95?1:0,0],$.mark=e,e>4&&($.act=null);else if(!x("fire-smash-2"))o[0]=o[1]=f%.7<.38?"apart":"clap",u=15,c[1]=[0,1],c[0]=[1,0],$.m2=e,f>5&&($.act=null);else{let M=e-$.m2;o[1]="bowF",o[0]=M<.35?"clap":"bowR",u=7,c[1]=[0,1],c[0]=[M<1.5?1:0,0],M>3.2&&($.act=null)}else $.keep!=="open"&&(o[0]=o[1]="show",c[0]=c[1]={point:[1,0],two:[0,1],fist:[1,1]}[$.keep]);ft.who==="gojo"&&!$.act&&ft.domain.casting&&(o[1]="sign"),Bt.hands.forEach((M,b)=>{let v=b?1:-1,[w,R,T]=XM[o[b]](v);if(In.set(...w),d){let P=e*9.5+(b?0:Math.PI);In.set(Math.cos(P)*.13*d+v*.13*(1-d),1.25+Math.sin(P)*.13*d,-.42+v*.02)}h[b]&&(ze.worldToLocal(In.copy(h[b])),$.act==="blue"&&(In.x+=.05),In.z+=.03),M.local.lerp(In,d?mt(30,r):mt(u,r)),M.p.copy(M.local).applyMatrix4(ze.matrixWorld),Th.copy(ze.quaternion).multiply(WM(new L(...R),new L(...T))),M.q.slerp(Th,mt(u*1.2,r)),[M.grip,M.trigger]=c[b]});let m=$.orbit;$.look.lerp(In.set(ze.position.x,1.25,ze.position.z).add(Sh.copy(i.center).setY(1.1).sub(In).multiplyScalar(.4).clampLength(0,2)),mt(4,r));let _=ft.purple.nukes[0]?.p||$.act==="nuke"&&ft.blues.find(M=>M.on&&M.state==="hang")?.p;$.wide=Pt($.wide||0,_?1:0,mt(3,r));let S=m.a;if(_&&($.far=_.clone()),$.wide>.01&&$.far){let M=Math.atan2(ze.position.x-$.far.x,ze.position.z-$.far.z)+.42;S=m.a+Math.atan2(Math.sin(M-m.a),Math.cos(M-m.a))*$.wide}let y=Math.max(1,1.25/Jt.aspect)*(1+$.wide*.75);Jt.position.set(Math.sin(S)*Math.cos(m.e),Math.sin(m.e),Math.cos(S)*Math.cos(m.e)).multiplyScalar(m.d*y).add($.look),Jt.position.y=Math.max(.25,Jt.position.y),Jt.lookAt($.look)}var Mg=new Set(["barrage","cleave","xslash","rip","arrow"]),bh={},ha,rr,Yt,ft,ln,sf=0,Uo=new L;function xg(r){let e=ge((r-sf)/1e3,.001,.05);sf=r,yt.uTime.value+=e,Fm();let t=gn.xr.isPresenting;t?zM(e):qM(e),Jt.getWorldPosition(Uo),t&&Uo.copy(Bt.head.p),t?kt.sound.listen(Bt.head.p,Bt.head.q):kt.sound.listen(Jt.getWorldPosition(nf),Jt.getWorldQuaternion(Th)),ln.input(Bt.hands,ft.ce),ft.update(e,Bt.hands,Bt.head,ze),Yt.update(e,Bt,ft.out,Uo),ln.update(e);let n=e*(kt.freeze>0?.06:1);kt.freeze-=e;for(let a of la)a.update(n,Bt.head.p);ha.update(e,Uo,ft.flat),kt.parts.update(n),kt.arcs.update(e,Uo),kt.shocks.update(e),kt.shade.update(e,Jt.getWorldPosition(nf)),ca.blobs[0].set(Yt.hips.x,Yt.hips.z,.55,.5);let i=ci.center;ca.blobs[1].set(i.x,i.z,.5+i.y*.22,ge(.62-i.y*.16,0,.6));let s=Qn.center;ca.blobs[3].set(s.x,s.z,.42+s.y*.2,Qn.gone?0:ge(.62-s.y*.16,0,.6)),window.game?.blind||gn.render(tn,Jt)}function rf(r){if(r===ft.who)return;let e=bh[r],t=Yt;t.visible(!1),Yt=e.avatar,Yt.fit(t.eyeH||1.735),Yt.lastHips=new L(0,99,0),Yt.yaw=t.yaw,Yt.visible(!0),Yt.showHead(!gn.xr.isPresenting),ft.become(r,Yt),ln.use(e.body),ln.common.uTone.value.copy(Yt.uni.uTone.value),window.game.avatar=Yt,$.act=null,rr.now=r,Sg(r);let n=Yt.hips.copy(Bt.head.p).setY(1),{shocks:i,parts:s}=kt,a=ft.tone;i.add("disc",n,a,.3,4,.6),i.add("flash",n,a,.4,2.4,.4),s.outflow(n,.4,a,70,3,.012,.8),kt.sound.play("ce_on",{p:n,vol:.8,rate:r==="sukuna"?.7:1.1}),ha.hint("Playing as "+aa.find(l=>l.id===r).name)}function Sg(r){_g.who(r),document.body.dataset.who=r,os("who").textContent="Character: "+aa.find(e=>e.id===r).name,document.querySelectorAll("[data-pick]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.pick===r))}function vg(r){Yt.showHead(!r),document.body.classList.toggle("xr",r),r?(ze.add(Jt),ze.rotation.set(0,0,0),ze.position.set(0,0,4.2),Jt.position.set(0,0,0),Jt.quaternion.identity(),Mh=0,tf=0):(tn.add(Jt),Yt.fit(1.735),Jt.fov=55,Jt.aspect=innerWidth/innerHeight,Jt.updateProjectionMatrix(),gn.setSize(innerWidth,innerHeight)),rr.show(!1);for(let e of la)e.reset();ln.whole(),r&&setTimeout(()=>ha.hint("Click a stick to change character"),1500),ft.domain.stop(),ft.ce&&ft.setCE(!1)}var oa=null;async function bg(){if(kt.sound.start(),oa){oa.end();return}try{let r=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"],optionalFeatures:["bounded-floor"]});oa=r,r.addEventListener("end",()=>{oa=null,ua.fill(null),Fo.fill(null),vg(!1)}),await gn.xr.setSession(r),vg(!0)}catch(r){console.error(r),oa&&oa.end(),os("note").textContent="VR did not start. Check that the headset is awake and VR is allowed for this site, then press Enter VR again."}}async function YM(){let r=os("vr");navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)?(r.disabled=!1,r.onclick=bg):(r.textContent="No headset here",os("note").textContent="Open this page in your headset\u2019s browser to play in VR. You can try the powers here first.")}function of(r){if(kt.sound.start(),r==="energy"){ft.setCE(!ft.ce);return}if(r==="void"){if(ft.who!=="gojo"||$.act)return;ft.setCE(!0),ft.domain.press(Bt.hands);return}if(r==="heal"){ft.ce||ft.setCE(!0),ln.arms.forEach(e=>ln.regrow(e));return}if(r==="saw"&&!$.act){let e=($.nth=($.nth||0)+1)%3;$.job=[[1,.55,.17],[0,.14,.19],[1,-.04,.2]][(e+2)%3],ln.arms[$.job[0]].cut&&($.job[0]=1-$.job[0]),$.lower=0}if(["point","two","fist"].includes(r))$.keep=$.keep===r?"open":r;else{if($.act||Mg.has(r)&&ft.who!=="sukuna")return;r==="rip"&&(Qn.dead||Qn.state!=="stand")&&Qn.reset(),$.keep="open",$.act=r,$.t=0,$.mark=0,$.phase=null,$.end=void 0,$.from=ft.clock+.001,r!=="palm"&&r!=="saw"&&r!=="rip"&&ft.setCE(!0)}document.querySelectorAll("[data-act]").forEach(e=>e.blur())}document.querySelectorAll("[data-act]").forEach(r=>r.addEventListener("click",()=>of(r.dataset.act)));addEventListener("keydown",r=>{let e=r.key.toLowerCase();$.keys[e]=!0,!r.repeat&&{q:1,e:1}[e]&&of(e==="q"?"blue":"red")});addEventListener("keyup",r=>{$.keys[r.key.toLowerCase()]=!1});var wh=os("pick");os("who").onclick=()=>{kt.sound.start(),wh.showModal()};wh.addEventListener("click",r=>{let e=r.target.closest("[data-pick]");e&&rf(e.dataset.pick),(e||r.target===wh||r.target.id==="shut")&&wh.close()});var ko=gn.domElement,Oo=new Map,Bo=0;ko.addEventListener("pointerdown",r=>{Oo.set(r.pointerId,[r.clientX,r.clientY]),ko.setPointerCapture(r.pointerId),Bo=0});ko.addEventListener("pointermove",r=>{let e=Oo.get(r.pointerId);if(!e)return;let t=r.clientX-e[0],n=r.clientY-e[1];e[0]=r.clientX,e[1]=r.clientY;let i=$.orbit;if(Oo.size===1)i.a-=t*.006,i.e=ge(i.e+n*.005,-.1,1.2);else{let[s,a]=[...Oo.values()],l=Math.hypot(s[0]-a[0],s[1]-a[1]);Bo&&(i.d=ge(i.d*Bo/l,1.2,9)),Bo=l}});for(let r of["pointerup","pointercancel"])ko.addEventListener(r,e=>{Oo.delete(e.pointerId),Bo=0});ko.addEventListener("wheel",r=>{r.preventDefault(),$.orbit.d=ge($.orbit.d*Math.exp(r.deltaY*.001),1.2,9)},{passive:!1});Promise.all([jr.load(tn,"gojo",{frame:!0}),jr.load(tn,"sukuna"),jr.load(tn,"gojo",{wounds:!0})]).then(([r,e,t])=>{Yt=r,Qn=new xh(tn,new L(2.4,0,-.3),t,kt),yg(Qn),la.push(Qn),ha=new uh(tn,la),rr=new yh(tn,rf),ft=new hh(tn,kt,la,Yt,ca,ha),ft.sukuna=new vh(tn,ft),ft.haptic=(i,s,a)=>{let l=ua[i]?.gamepad,o=l?.hapticActuators?.[0];try{o?.pulse&&o.pulse(ge(s),a)}catch{}},ln=new mh(tn,Yt,kt,ft.haptic,i=>ha.hint(i)),ft.gore=ln,ln.common.uTone.value.copy(r.uni.uTone.value),Qn.attach(ln),bh.gojo={avatar:r,body:ln.me},bh.sukuna={avatar:e,body:ln.body(e)},e.visible(!1),ft.domain=new gh(tn,ft,[ca.out,_g,Yt.mirrorG,ln.sawG,...ln.splats.map(i=>i.m)]),tn.add(Jt),Bt.hands.forEach((i,s)=>i.local.set(s?.3:-.3,.9,-.1)),os("load").remove(),gn.setAnimationLoop(xg),YM(),Sg("gojo");let n=0;window.game={step:(i=1,s=1/60)=>{for(gn.setAnimationLoop(null);i--;)n||=sf,n+=s*1e3,xg(n)},avatar:Yt,powers:ft,gore:ln,dummy:ci,doll:Qn,foes:la,menu:rr,become:rf,cast:bh,pose:Bt,rig:ze,sim:$,camera:Jt,renderer:gn,scene:tn,fx:kt,act:of,enterVR:bg,TUNE:st,RED:Ne}}).catch(r=>{console.error(r),os("load").textContent="The game files did not load. Refresh the page to try again."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
