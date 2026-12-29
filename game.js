var Up=0,Ou=1,Fp=2;var So=1,Op=2,ea=3,ci=0,_n=1,yt=2,rr=0,ta=1,ar=2,ku=3,Bu=4,cs=5;var or=100,kp=101,Bp=102,zp=103,Hp=104,Vp=200,hs=201,Gp=202,Wp=203,zu=204,Ui=205,Xp=206,qp=207,Yp=208,Kp=209,$p=210,Zp=211,Jp=212,Qp=213,jp=214,Fl=0,Ol=1,kl=2,Ur=3,Bl=4,zl=5,Hl=6,Vl=7,dc=0,em=1,tm=2,Fi=0,Hu=1,Vu=2,Gu=3,Wu=4,Xu=5,qu=6,Yu=7,Su="attached",nm="detached",Ku=300,us=301,Cs=302,bo=303,wo=304,oi=1e3,si=1001,Fr=1002,Yt=1003,na=1004;var To=1005;var mn=1006,fc=1007;var Oi=1008;var Yn=1009,$u=1010,Zu=1011,ia=1012,pc=1013,Mi=1014,Vn=1015,Si=1016,mc=1017,gc=1018,lr=1020,Ju=35902,Qu=35899,ju=1021,ed=1022,hi=1023,Ci=1026,ki=1027,xc=1028,vc=1029,Ps=1030,_c=1031;var yc=1033,Eo=33776,Ao=33777,Ro=33778,Co=33779,Mc=35840,Sc=35841,bc=35842,wc=35843,Tc=36196,Ec=37492,Ac=37496,Rc=37488,Cc=37489,Po=37490,Pc=37491,Ic=37808,Lc=37809,Nc=37810,Dc=37811,Uc=37812,Fc=37813,Oc=37814,kc=37815,Bc=37816,zc=37817,Hc=37818,Vc=37819,Gc=37820,Wc=37821,Xc=36492,qc=36494,Yc=36495,Kc=36283,$c=36284,Io=36285,Zc=36286;var Xs=2300,qs=2301,Dl=2302,bu=2303,wu=2400,Tu=2401,Eu=2402,im=2500;var td=0,Lo=1,sa=2,sm=3200;var No=0,rm=1,ds="",Lt="srgb",On="srgb-linear",Va="linear",kt="srgb";var Ul=7680,nd=7681;var ra=514;var am=519,om=512,lm=513,cm=514,id=515,hm=516,um=517,sd=518,rd=519,ad=35044,aa=35048;var od="300 es",ri=2e3,Or=2001;function ag(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var og={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(og.Float16Array=Float16Array);function lg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function kr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function dm(){let r=kr("canvas");return r.style.display="block",r}var zf={},Br=null;function Ga(...r){let e="THREE."+r.shift();Br?Br("log",e,...r):console.log(e,...r)}function fm(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function qe(...r){r=fm(r);let e="THREE."+r.shift();if(Br)Br("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function tt(...r){r=fm(r);let e="THREE."+r.shift();if(Br)Br("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function ai(...r){let e=r.join(" ");e in zf||(zf[e]=!0,qe(...r))}function pm(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var mm={[Fl]:Fl,[kl]:Hl,[Bl]:Bl,[Ur]:zl,[Ol]:Ol,[Hl]:kl,[Vl]:Vl,[zl]:Ur},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hf=1234567,ka=Math.PI/180,Ys=180/Math.PI;function bi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function ft(r,e,t){return Math.max(e,Math.min(t,r))}function ld(r,e){return(r%e+e)%e}function cg(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function hg(r,e,t){return r!==e?(t-r)/(e-r):0}function Ba(r,e,t){return(1-t)*r+t*e}function ug(r,e,t,n){return Ba(r,e,1-Math.exp(-t*n))}function dg(r,e=1){return e-Math.abs(ld(r,e*2)-e)}function fg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function pg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function mg(r,e){return r+Math.floor(Math.random()*(e-r+1))}function gg(r,e){return r+Math.random()*(e-r)}function xg(r){return r*(.5-Math.random())}function vg(r){r!==void 0&&(Hf=r);let e=Hf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _g(r){return r*ka}function yg(r){return r*Ys}function Mg(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Sg(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Do(r){return Math.pow(2,Math.floor(Math.log2(r)))}function bg(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*f,o*h,o*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cd(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function hd(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Qc={DEG2RAD:ka,RAD2DEG:Ys,generateUUID:bi,clamp:ft,euclideanModulo:ld,mapLinear:cg,inverseLerp:hg,lerp:Ba,damp:ug,pingpong:dg,smoothstep:fg,smootherstep:pg,randInt:mg,randFloat:gg,randFloatSpread:xg,seededRandom:vg,degToRad:_g,radToDeg:yg,isPowerOfTwo:Mg,ceilPowerOfTwo:Sg,floorPowerOfTwo:Do,setQuaternionFromProperEuler:bg,normalize:hd,denormalize:cd},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yh.copy(this).projectOnVector(e),this.sub(Yh)}reflect(e){return this.sub(Yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yh=new O,Vf=new kn,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],S=i[4],y=i[7],M=i[2],b=i[5],_=i[8];return s[0]=a*x+o*v+l*M,s[3]=a*g+o*S+l*b,s[6]=a*m+o*y+l*_,s[1]=c*x+h*v+u*M,s[4]=c*g+h*S+u*b,s[7]=c*m+h*y+u*_,s[2]=d*x+f*v+p*M,s[5]=d*g+f*S+p*b,s[8]=d*m+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new ct,Gf=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wg(){let r={enabled:!0,workingColorSpace:On,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===kt&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(i.r=Dr(i.r),i.g=Dr(i.g),i.b=Dr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ds?Va:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[On]:{primaries:e,whitePoint:n,transfer:Va,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),r}var _t=wg();function Ji(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Dr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var yr,Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yr===void 0&&(yr=kr("canvas")),yr.width=e.width,yr.height=e.height;let i=yr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Ji(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tg=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push($h(i[a].image)):s.push($h(i[a]))}else s=$h(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function $h(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Gl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Eg=0,Zh=new O,gn=class r extends Pi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=si,i=si,s=mn,a=Oi,o=hi,l=Yn,c=r.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=bi(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ku;gn.DEFAULT_ANISOTROPY=1;var Ye=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(f+1)/2,M=(m+1)/2,b=(h+d)/4,_=(u+x)/4,w=(p+g)/4;return S>y&&S>M?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=b/n,s=_/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=b/i,s=w/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=_/s,i=w/s),this.set(n,i,s,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new gn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wa=class extends gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fe=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,a,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,f,p,x,g)}set(e,t,n,i,s,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Mr.setFromMatrixColumn(e,0).length(),s=1/Mr.setFromMatrixColumn(e,1).length(),a=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Rg)}lookAt(e,t,n){let i=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Ss.crossVectors(n,Zn),Ss.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Ss.crossVectors(n,Zn)),Ss.normalize(),nl.crossVectors(Zn,Ss),i[0]=Ss.x,i[4]=nl.x,i[8]=Zn.x,i[1]=Ss.y,i[5]=nl.y,i[9]=Zn.y,i[2]=Ss.z,i[6]=nl.z,i[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],S=n[7],y=n[11],M=n[15],b=i[0],_=i[4],w=i[8],C=i[12],T=i[1],A=i[5],N=i[9],D=i[13],B=i[2],k=i[6],W=i[10],F=i[14],G=i[3],X=i[7],V=i[11],te=i[15];return s[0]=a*b+o*T+l*B+c*G,s[4]=a*_+o*A+l*k+c*X,s[8]=a*w+o*N+l*W+c*V,s[12]=a*C+o*D+l*F+c*te,s[1]=h*b+u*T+d*B+f*G,s[5]=h*_+u*A+d*k+f*X,s[9]=h*w+u*N+d*W+f*V,s[13]=h*C+u*D+d*F+f*te,s[2]=p*b+x*T+g*B+m*G,s[6]=p*_+x*A+g*k+m*X,s[10]=p*w+x*N+g*W+m*V,s[14]=p*C+x*D+g*F+m*te,s[3]=v*b+S*T+y*B+M*G,s[7]=v*_+S*A+y*k+M*X,s[11]=v*w+S*N+y*W+M*V,s[15]=v*C+S*D+y*F+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],v=l*f-c*d,S=o*f-c*u,y=o*d-l*u,M=a*f-c*h,b=a*d-l*h,_=a*u-o*h;return t*(x*v-g*S+m*y)-n*(p*v-g*M+m*b)+i*(p*S-x*M+m*_)-s*(p*y-x*b+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+i*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=t*o-n*a,S=t*l-i*a,y=t*c-s*a,M=n*l-i*o,b=n*c-s*o,_=i*c-s*l,w=h*x-u*p,C=h*g-d*p,T=h*m-f*p,A=u*g-d*x,N=u*m-f*x,D=d*m-f*g,B=v*D-S*N+y*A+M*T-b*C+_*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return e[0]=(o*D-l*N+c*A)*k,e[1]=(i*N-n*D-s*A)*k,e[2]=(x*_-g*b+m*M)*k,e[3]=(d*b-u*_-f*M)*k,e[4]=(l*T-a*D-c*C)*k,e[5]=(t*D-i*T+s*C)*k,e[6]=(g*y-p*_-m*S)*k,e[7]=(h*_-d*y+f*S)*k,e[8]=(a*N-o*T+c*w)*k,e[9]=(n*T-t*N-s*w)*k,e[10]=(p*b-x*y+m*v)*k,e[11]=(u*y-h*b-f*v)*k,e[12]=(o*C-a*A-l*w)*k,e[13]=(t*A-n*C+i*w)*k,e[14]=(x*S-p*M-g*v)*k,e[15]=(h*M-u*S+d*v)*k,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,x=a*h,g=a*u,m=o*u,v=l*c,S=l*h,y=l*u,M=n.x,b=n.y,_=n.z;return i[0]=(1-(x+m))*M,i[1]=(f+y)*M,i[2]=(p-S)*M,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+m))*b,i[6]=(g+v)*b,i[7]=0,i[8]=(p+S)*_,i[9]=(g-v)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Mr.set(i[0],i[1],i[2]).length(),o=Mr.set(i[4],i[5],i[6]).length(),l=Mr.set(i[8],i[9],i[10]).length();s<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,u=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,t.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=ri,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===ri)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Or)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=ri,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===ri)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Or)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new O,gi=new Fe,Ag=new O(0,0,0),Rg=new O(1,1,1),Ss=new O,nl=new O,Zn=new O,Xf=new Fe,qf=new kn,Bn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qf.setFromEuler(this),this.setFromQuaternion(qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cg=0,Yf=new O,Sr=new kn,Xi=new Fe,il=new O,Aa=new O,Pg=new O,Ig=new kn,Kf=new O(1,0,0),$f=new O(0,1,0),Zf=new O(0,0,1),Jf={type:"added"},Lg={type:"removed"},br={type:"childadded",child:null},Jh={type:"childremoved",child:null},Qh=!0,jh=!0,Zt=class r extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new O,t=new Bn,n=new kn,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new ct}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Qh,this.matrixWorldAutoUpdate=jh,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(Kf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(Zf,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(Zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?il.copy(e):il.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Aa,il,this.up):Xi.lookAt(il,Aa,this.up),this.quaternion.setFromRotationMatrix(Xi),i&&(Xi.extractRotation(i.matrixWorld),Sr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),br.child=e,this.dispatchEvent(br),br.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Jh.child=e,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,Pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh=e}};Zt.DEFAULT_UP=new O(0,1,0);var Et=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function eu(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=_t.workingColorSpace){if(e=ld(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=eu(a,s,e+1/3),this.g=eu(a,s,e),this.b=eu(a,s,e-1/3)}return _t.colorSpaceToWorking(this,i),this}setStyle(e,t=Lt){function n(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=gm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return _t.workingToColorSpace(Pn.copy(this),e),Math.round(ft(Pn.r*255,0,255))*65536+Math.round(ft(Pn.g*255,0,255))*256+Math.round(ft(Pn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,i=Pn.g,s=Pn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Lt){_t.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,i=Pn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Bs),xi.s===0&&(xi.h=Bs.h),Bs.s===0&&(Bs.h=xi.h);let n=Ba(xi.h,Bs.h,t),i=Ba(xi.s,Bs.s,t),s=Ba(xi.l,Bs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new se;se.NAMES=gm;var qa=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new O,qi=new O,tu=new O,Yi=new O,wr=new O,Tr=new O,Qf=new O,nu=new O,iu=new O,su=new O,ru=new Ye,au=new Ye,ou=new Ye,Ya=class r{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vi.subVectors(e,t),i.cross(vi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){vi.subVectors(i,t),qi.subVectors(n,t),tu.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(qi),l=vi.dot(tu),c=qi.dot(qi),h=qi.dot(tu),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return ru.setScalar(0),au.setScalar(0),ou.setScalar(0),ru.fromBufferAttribute(e,t),au.fromBufferAttribute(e,n),ou.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ru,s.x),a.addScaledVector(au,s.y),a.addScaledVector(ou,s.z),a}static isFrontFacing(e,t,n,i){return vi.subVectors(n,t),qi.subVectors(e,t),vi.cross(qi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),vi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;wr.subVectors(i,n),Tr.subVectors(s,n),nu.subVectors(e,n);let l=wr.dot(nu),c=Tr.dot(nu);if(l<=0&&c<=0)return t.copy(n);iu.subVectors(e,i);let h=wr.dot(iu),u=Tr.dot(iu);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(wr,a);su.subVectors(e,s);let f=wr.dot(su),p=Tr.dot(su);if(p>=0&&f<=p)return t.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Tr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Qf.subVectors(s,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Qf,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(wr,a).addScaledVector(Tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(s,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sl.copy(n.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ra),rl.subVectors(this.max,Ra),Er.subVectors(e.a,Ra),Ar.subVectors(e.b,Ra),Rr.subVectors(e.c,Ra),!lu(Dg,Er,Ar,Rr,rl)))return!1;bs.subVectors(Ar,Er),ws.subVectors(Rr,Ar),zs.subVectors(Er,Rr);let t=[0,-bs.z,bs.y,0,-ws.z,ws.y,0,-zs.z,zs.y,bs.z,0,-bs.x,ws.z,0,-ws.x,zs.z,0,-zs.x,-bs.y,bs.x,0,-ws.y,ws.x,0,-zs.y,zs.x,0];return lu(t,Er,Ar,Rr,rl)?(al.crossVectors(bs,ws),t=[al.x,al.y,al.z],lu(t,Er,Ar,Rr,rl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new O,new O,new O,new O,new O,new O,new O,new O],_i=new O,sl=new jn,Er=new O,Ar=new O,Rr=new O,bs=new O,ws=new O,zs=new O,Ra=new O,rl=new O,al=new O,Hs=new O,Dg=[1,0,0,0,1,0,0,0,1];function lu(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Hs.fromArray(r,s);let o=i.x*Math.abs(Hs.x)+i.y*Math.abs(Hs.y)+i.z*Math.abs(Hs.z),l=e.dot(Hs),c=t.dot(Hs),h=n.dot(Hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var dn=new O,ol=new he,Ug=0,Ft=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ug++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ad,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?Jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hd(e,this.array)}};var Qi=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fg=new jn,Ca=new O,cu=new O,Wn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);let t=Ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ca,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(cu)),this.expandByPoint(Ca.copy(e.center).sub(cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Og=0,ii=new Fe,hu=new Zt,Cr=new O,Jn=new jn,Pa=new jn,Ei=new O,ll=new O,cl=new O,Nt=class r extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ag(e)?Ks:Qi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(ll.addVectors(this.boundingBox.min,Jn.min),cl.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(ll),this.boundingBox.expandByPoint(cl)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(ll.addVectors(Jn.min,Pa.min),cl.addVectors(Jn.max,Pa.max),Jn.expandByPoint(ll),Jn.expandByPoint(cl)):(Jn.expandByPoint(Pa.min),Jn.expandByPoint(Pa.max))}Jn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Ei.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ei));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ei.fromBufferAttribute(o,c),l&&(Cr.fromBufferAttribute(e,c),Ei.add(Cr)),i=Math.max(i,n.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new O,l[C]=new O;let h=new O,u=new O,d=new O,f=new he,p=new he,x=new he,g=new O,m=new O;function v(C,T,A){c[C]=c[T]=c[A]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,A),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,T),x.fromBufferAttribute(s,A),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),o[C].add(g),o[T].add(g),o[A].add(g),l[C].add(m),l[T].add(m),l[A].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,T=S.length;C<T;++C){let A=S[C],N=A.start,D=A.count;for(let B=N,k=Math.min(e.count,N+D);B<k;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new O,M=new O,b=new O,_=new O;function w(C){b.fromBufferAttribute(i,C),_.copy(b);let T=o[C];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),M.crossVectors(_,T);let N=M.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,T=n.count;C<T;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new O,s=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ei.fromBufferAttribute(e,t),Ei.normalize(),e.setXYZ(t,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ft(d,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ad,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jf(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=bi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Fn=new O,Gr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Jc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hd(e,this.data.array)}},uu=new O,kg=new O,Bg=new ct,yi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=uu.subVectors(n,t).cross(kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(uu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bg.getNormalMatrix(e),i=this.coplanarPoint(uu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zg=0,zn=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=ta,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=Ui,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ul,this.stencilZFail=Ul,this.stencilZPass=Ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $i=new O,du=new O,hl=new O,ul=new O,$s=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){du.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),ul.copy(this.origin).sub(du);let s=e.distanceTo(t)*.5,a=-this.direction.dot(hl),o=ul.dot(this.direction),l=-ul.dot(hl),c=ul.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(du).addScaledVector(hl,d),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),i=$i.dot($i)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(l),M=Math.abs(c),b=Math.abs(h),_,w,C,T,A,N,D,B,k,W,F,G;if(y>=M&&y>=b?(C=l,N=u,k=p,G=m,l>=0?(_=c,w=h,T=d,A=f,D=x,B=g,W=v,F=S):(_=h,w=c,T=f,A=d,D=g,B=x,W=S,F=v)):M>=b?(C=c,N=d,k=x,G=v,c>=0?(_=h,w=l,T=f,A=u,D=g,B=p,W=S,F=m):(_=l,w=h,T=u,A=f,D=p,B=g,W=m,F=S)):(C=h,N=f,k=g,G=S,h>=0?(_=l,w=c,T=u,A=d,D=p,B=x,W=m,F=v):(_=c,w=l,T=d,A=u,D=x,B=p,W=v,F=m)),C===0)return null;let X=_/C,V=w/C,te=1/C,le=T-X*N,Ue=A-V*N,q=D-X*k,ue=B-V*k,Te=W-X*G,De=F-V*G,ce=Te*ue-De*q,Ie=le*De-Ue*Te,je=q*Ue-ue*le;if(i){if(ce<0||Ie<0||je<0)return null}else if((ce<0||Ie<0||je<0)&&(ce>0||Ie>0||je>0))return null;let ke=ce+Ie+je;if(ke===0)return null;let et=te*(ce*N+Ie*k+je*G);return(ke>0?et<0:et>0)?null:this.at(et/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ep=new Fe,Vs=new $s,dl=new Wn,tp=new O,fl=new O,pl=new O,ml=new O,np=new O,ip=new O,sp=new O,gl=new he,xl=new he,vl=new he,fu=new Ye,_l=new Ye,rp=new O,yl=new O,Oe=class extends Zt{constructor(e=new Nt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){_l.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(fu.fromBufferAttribute(a[c],t),o?_l.addScaledVector(fu,u):_l.addScaledVector(fu.sub(n),u))}n.add(_l)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),Vs.copy(e.ray).recast(e.near),!(dl.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(dl,tp)===null||Vs.origin.distanceToSquared(tp)>(e.far-e.near)**2))&&(ep.copy(s).invert(),Vs.copy(e.ray).applyMatrix4(ep),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,M=S;y<M;y+=3){let b=o.getX(y),_=o.getX(y+1),w=o.getX(y+2);i=Ml(this,m,e,n,c,h,u,b,_,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);i=Ml(this,a,e,n,c,h,u,v,S,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,M=S;y<M;y+=3){let b=y,_=y+1,w=y+2;i=Ml(this,m,e,n,c,h,u,b,_,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=g,S=g+1,y=g+2;i=Ml(this,a,e,n,c,h,u,v,S,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Hg(r,e,t,n,i,s,a,o){let l;if(e.side===_n?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===ci,o),l===null)return null;yl.copy(o),yl.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(yl);return c<t.near||c>t.far?null:{distance:c,point:yl.clone(),object:r}}function Ml(r,e,t,n,i,s,a,o,l,c){r.getVertexAttribute("position",o,fl),r.getVertexAttribute("position",l,pl),r.getVertexAttribute("position",c,ml);let h=Hg(r,e,t,n,fl,pl,ml,rp);if(h){let u=new O;Ya.getBarycoord(rp,fl,pl,ml,u),i&&(r.getVertexAttribute("uv",o,gl),r.getVertexAttribute("uv",l,xl),r.getVertexAttribute("uv",c,vl),h.uv=new he().addScaledVector(gl,u.x).addScaledVector(xl,u.y).addScaledVector(vl,u.z)),s&&(r.getVertexAttribute("uv1",o,gl),r.getVertexAttribute("uv1",l,xl),r.getVertexAttribute("uv1",c,vl),h.uv1=new he().addScaledVector(gl,u.x).addScaledVector(xl,u.y).addScaledVector(vl,u.z)),a&&(r.getVertexAttribute("normal",o,np),r.getVertexAttribute("normal",l,ip),r.getVertexAttribute("normal",c,sp),h.normal=new O().addScaledVector(np,u.x).addScaledVector(ip,u.y).addScaledVector(sp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};Ya.getNormal(fl,pl,ml,d.normal),h.face=d,h.barycoord=u}return h}var Ia=new Ye,ap=new Ye,op=new Ye,lp=new Ye,La=new Ye,Sl=new O,pu=new Wn,cp=new Fe,mu=new $s,ji=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Su,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingBox.expandByPoint(Sl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingSphere.expandByPoint(Sl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pu.copy(this.boundingSphere),pu.applyMatrix4(i),e.ray.intersectsSphere(pu)!==!1&&(cp.copy(i).invert(),mu.copy(e.ray).applyMatrix4(cp),!(this.boundingBox!==null&&mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(La.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,La),n.x=La.x,n.y=La.y,n.z=La.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ap.fromBufferAttribute(i.attributes.skinIndex,e),op.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ia.copy(t),t.set(0,0,0,0)):(Ia.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=op.getComponent(s);if(a!==0){let o=ap.getComponent(s);lp.copy(Ia).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(lp,a)}}return t.isVector4&&(t.w=Ia.w),t.applyMatrix4(this.bindMatrixInverse)}},Wr=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xr=class extends gn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=Yt,h=Yt,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hp=new Fe,Vg=new Fe,Ka=class r{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Vg;hp.multiplyMatrices(o,t[s]),hp.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xr(t,e,e,hi,Vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(qe("Skeleton: No bone found with UUID:",s),a=new Wr),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},In=class extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new Fe,up=new Fe,bl=[],dp=new jn,Gg=new Fe,Na=new Oe,Da=new Wn,es=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),dp.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Da.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(n),e.ray.intersectsSphere(Da)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Pr),up.multiplyMatrices(n,Pr),Na.matrixWorld=up,Na.raycast(e,bl);for(let a=0,o=bl.length;a<o;a++){let l=bl[a];l.instanceId=s,l.object=this,t.push(l)}bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(i*this.count),i,this.count,xc,Vn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new Wn,Wg=new he(.5,.5),wl=new O,As=class{constructor(e=new yi,t=new yi,n=new yi,i=new yi,s=new yi,a=new yi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],v=s[12],S=s[13],y=s[14],M=s[15];if(i[0].setComponents(c-a,f-h,m-p,M-v).normalize(),i[1].setComponents(c+a,f+h,m+p,M+v).normalize(),i[2].setComponents(c+o,f+u,m+x,M+S).normalize(),i[3].setComponents(c-o,f-u,m-x,M-S).normalize(),n)i[4].setComponents(l,d,g,y).normalize(),i[5].setComponents(c-l,f-d,m-g,M-y).normalize();else if(i[4].setComponents(c-l,f-d,m-g,M-y).normalize(),t===ri)i[5].setComponents(c+l,f+d,m+g,M+y).normalize();else if(t===Or)i[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=Wg.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(wl.x=i.normal.x>0?e.max.x:e.min.x,wl.y=i.normal.y>0?e.max.y:e.min.y,wl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fp=new Fe,ql=class r{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];fp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new As),n[i].setFromProjectionMatrix(fp,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new As),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var qr=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yl=new O,Kl=new O,pp=new Fe,Ua=new $s,Tl=new Wn,gu=new O,mp=new O,Zs=class extends Zt{constructor(e=new Nt,t=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Yl.fromBufferAttribute(t,i-1),Kl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yl.distanceTo(Kl);e.setAttribute("lineDistance",new $e(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(i),Tl.radius+=s,e.ray.intersectsSphere(Tl)===!1)return;pp.copy(i).invert(),Ua.copy(e.ray).applyMatrix4(pp);let o=s/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),S=El(this,e,Ua,l,m,v,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=El(this,e,Ua,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=El(this,e,Ua,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=El(this,e,Ua,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function El(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(Yl.fromBufferAttribute(o,i),Kl.fromBufferAttribute(o,s),t.distanceSqToSegment(Yl,Kl,gu,mp)>n)return;gu.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(gu);if(!(c<e.near||c>e.far))return{distance:c,point:mp.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var gp=new O,xp=new O,$a=class extends Zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)gp.fromBufferAttribute(t,i),xp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gp.distanceTo(xp);e.setAttribute("lineDistance",new $e(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Za=class extends Zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Yr=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vp=new Fe,Au=new $s,Al=new Wn,Rl=new O,Ja=class extends Zt{constructor(e=new Nt,t=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(i),Al.radius+=s,e.ray.intersectsSphere(Al)===!1)return;vp.copy(i).invert(),Au.copy(e.ray).applyMatrix4(vp);let o=s/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Rl.fromBufferAttribute(u,g),_p(Rl,g,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Rl.fromBufferAttribute(u,p),_p(Rl,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function _p(r,e,t,n,i,s,a){let o=Au.distanceSqToPoint(r);if(o<t){let l=new O;Au.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qa=class extends gn{constructor(e=[],t=us,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},li=class extends gn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends gn{constructor(e,t,n=Mi,i,s,a,o=Yt,l=Yt,c,h=Ci,u=1){if(h!==Ci&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ja=class extends ts{constructor(e,t=Mi,n=us,i,s,a=Yt,o=Yt,l,c=Ci){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eo=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class r extends Nt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function p(x,g,m,v,S,y,M,b,_,w,C){let T=y/_,A=M/w,N=y/2,D=M/2,B=b/2,k=_+1,W=w+1,F=0,G=0,X=new O;for(let V=0;V<W;V++){let te=V*A-D;for(let le=0;le<k;le++){let Ue=le*T-N;X[x]=Ue*v,X[g]=te*S,X[m]=B,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(le/_),u.push(1-V/w),F+=1}}for(let V=0;V<w;V++)for(let te=0;te<_;te++){let le=d+te+k*V,Ue=d+te+k*(V+1),q=d+(te+1)+k*(V+1),ue=d+(te+1)+k*V;l.push(le,Ue,ue),l.push(Ue,q,ue),G+=6}o.addGroup(f,G,C),f+=G,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ns=class r extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new O,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var $l=class r extends Nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(s.slice(),3)),this.setAttribute("uv",new $e(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new O,y=new O,M=new O;for(let b=0;b<t.length;b+=3)f(t[b+0],S),f(t[b+1],y),f(t[b+2],M),l(S,y,M,v)}function l(v,S,y,M){let b=M+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let C=v.clone().lerp(y,w/b),T=S.clone().lerp(y,w/b),A=b-w;for(let N=0;N<=A;N++)N===0&&w===b?_[w][N]=C:_[w][N]=C.clone().lerp(T,N/A)}for(let w=0;w<b;w++)for(let C=0;C<2*(b-w)-1;C++){let T=Math.floor(C/2);C%2===0?(d(_[w][T+1]),d(_[w+1][T]),d(_[w][T])):(d(_[w][T+1]),d(_[w+1][T+1]),d(_[w+1][T]))}}function c(v){let S=new O;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(v),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function h(){let v=new O;for(let S=0;S<s.length;S+=3){v.x=s[S+0],v.y=s[S+1],v.z=s[S+2];let y=g(v)/2/Math.PI+.5,M=m(v)/Math.PI+.5;a.push(y,1-M)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],M=a[v+4],b=Math.max(S,y,M),_=Math.min(S,y,M);b>.9&&_<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,S){let y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){let v=new O,S=new O,y=new O,M=new O,b=new he,_=new he,w=new he;for(let C=0,T=0;C<s.length;C+=9,T+=6){v.set(s[C+0],s[C+1],s[C+2]),S.set(s[C+3],s[C+4],s[C+5]),y.set(s[C+6],s[C+7],s[C+8]),b.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),M.copy(v).add(S).add(y).divideScalar(3);let A=g(M);x(b,T+0,v,A),x(_,T+2,S,A),x(w,T+4,y,A)}}function x(v,S,y,M){M<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new he:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],s=[],a=[],o=new O,l=new Fe;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new O)}s[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ft(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(ft(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends ei{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zl=class extends Kr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ud(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var yp=new O,Mp=new O,xu=new ud,vu=new ud,_u=new ud,Ii=class extends ei{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Mp.subVectors(i[0],i[1]).add(i[0]),c=Mp);let u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(yp.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=yp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),xu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),vu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),_u.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(xu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),vu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_u.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(xu.calc(l),vu.calc(l),_u.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sp(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function Xg(r,e){let t=1-r;return t*t*e}function qg(r,e){return 2*(1-r)*r*e}function Yg(r,e){return r*r*e}function za(r,e,t,n){return Xg(r,e)+qg(r,t)+Yg(r,n)}function Kg(r,e){let t=1-r;return t*t*t*e}function $g(r,e){let t=1-r;return 3*t*t*r*e}function Zg(r,e){return 3*(1-r)*r*r*e}function Jg(r,e){return r*r*r*e}function Ha(r,e,t,n,i){return Kg(r,e)+$g(r,t)+Zg(r,n)+Jg(r,i)}var to=class extends ei{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ha(e,i.x,s.x,a.x,o.x),Ha(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jl=class extends ei{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ha(e,i.x,s.x,a.x,o.x),Ha(e,i.y,s.y,a.y,o.y),Ha(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends ei{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends ei{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends ei{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(za(e,i.x,s.x,a.x),za(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends ei{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(za(e,i.x,s.x,a.x),za(e,i.y,s.y,a.y),za(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Sp(o,l.x,c.x,h.x,u.x),Sp(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:Zl,CatmullRomCurve3:Ii,CubicBezierCurve:to,CubicBezierCurve3:Jl,EllipseCurve:Kr,LineCurve:no,LineCurve3:Ql,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:ro}),ec=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new jl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ao=class extends ec{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new no(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new io(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new to(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ro(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Kr(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$r=class extends ao{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ao().fromJSON(i))}return this}};function Qg(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=xm(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=ix(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let h=o,u=l;for(let d=t;d<i;d+=t){let f=r[d],p=r[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return oo(s,a,t,o,l,c,0),a}function xm(r,e,t,n,i){let s;if(i===px(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=bp(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=bp(a/n|0,r[a],r[a+1],s);return s&&Zr(s,s.next)&&(co(s),s=s.next),s}function Js(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Zr(t,t.next)||Qt(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oo(r,e,t,n,i,s,a){if(!r)return;!a&&s&&lx(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?ex(r,n,i,s):jg(r)){e.push(l.i,r.i,c.i),co(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=tx(Js(r),e),oo(r,e,t,n,i,s,2)):a===2&&nx(r,e,t,n,i,s):oo(Js(r),e,t,n,i,s,1);break}}}function jg(r){let e=r.prev,t=r,n=r.next;if(Qt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),d=Math.max(i,s,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Fa(i,o,s,l,a,c,p.x,p.y)&&Qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ex(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Qt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),m=Ru(f,p,e,t,n),v=Ru(x,g,e,t,n),S=r.prevZ,y=r.nextZ;for(;S&&S.z>=m&&y&&y.z<=v;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=g&&S!==i&&S!==a&&Fa(o,h,l,u,c,d,S.x,S.y)&&Qt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Fa(o,h,l,u,c,d,y.x,y.y)&&Qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=g&&S!==i&&S!==a&&Fa(o,h,l,u,c,d,S.x,S.y)&&Qt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Fa(o,h,l,u,c,d,y.x,y.y)&&Qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tx(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Zr(n,i)&&_m(n,t,t.next,i)&&lo(n,i)&&lo(i,n)&&(e.push(n.i,t.i,i.i),co(t),co(t.next),t=r=i),t=t.next}while(t!==r);return Js(t)}function nx(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ux(a,o)){let l=ym(a,o);a=Js(a,a.next),l=Js(l,l.next),oo(a,e,t,n,i,s,0),oo(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function ix(r,e,t,n){let i=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,c=xm(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(hx(c))}i.sort(sx);for(let s=0;s<i.length;s++)t=rx(i[s],t);return t}function sx(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function rx(r,e){let t=ax(r,e);if(!t)return e;let n=ym(t,r);return Js(n,n.next),Js(t,t.next)}function ax(r,e){let t=e,n=r.x,i=r.y,s=-1/0,a;if(Zr(r,t))return t;do{if(Zr(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&vm(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);lo(t,r)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&ox(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function ox(r,e){return Qt(r.prev,r,e.prev)<0&&Qt(e.next,r,r.next)<0}function lx(r,e,t,n){let i=r;do i.z===0&&(i.z=Ru(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,cx(i)}function cx(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function Ru(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function hx(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function vm(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Fa(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&vm(r,e,t,n,i,s,a,o)}function ux(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!dx(r,e)&&(lo(r,e)&&lo(e,r)&&fx(r,e)&&(Qt(r.prev,r,e.prev)||Qt(r,e.prev,e))||Zr(r,e)&&Qt(r.prev,r,r.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Zr(r,e){return r.x===e.x&&r.y===e.y}function _m(r,e,t,n){let i=Pl(Qt(r,e,t)),s=Pl(Qt(r,e,n)),a=Pl(Qt(t,n,r)),o=Pl(Qt(t,n,e));return!!(i!==s&&a!==o||i===0&&Cl(r,t,e)||s===0&&Cl(r,n,e)||a===0&&Cl(t,r,n)||o===0&&Cl(t,e,n))}function Cl(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Pl(r){return r>0?1:r<0?-1:0}function dx(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&_m(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function lo(r,e){return Qt(r.prev,r,r.next)<0?Qt(r,e,r.next)>=0&&Qt(r,r.prev,e)>=0:Qt(r,e,r.prev)<0||Qt(r,r.next,e)<0}function fx(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function ym(r,e){let t=Cu(r.i,r.x,r.y),n=Cu(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function bp(r,e,t,n){let i=Cu(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function co(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Cu(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function px(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var Pu=class{static triangulate(e,t,n=2){return Qg(e,t,n)}},Ws=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];wp(e),Tp(n,e);let a=e.length;t.forEach(wp);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Tp(n,t[l]);let o=Pu.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function wp(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Tp(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ho=class r extends Nt{constructor(e=new $r([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new $e(i,3)),this.setAttribute("uv",new $e(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:mx,S,y=!1,M,b,_,w;if(m){S=m.getSpacedPoints(h),y=!0,d=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(h,ne),b=new O,_=new O,w=new O}d||(g=0,f=0,p=0,x=0);let C=o.extractPoints(c),T=C.shape,A=C.holes;!Ws.isClockWise(T)&&(T=T.reverse());for(let ne=0,pe=A.length;ne<pe;ne++){let fe=A[ne];Ws.isClockWise(fe)&&(A[ne]=fe.reverse())}function D(ne){let fe=10000000000000001e-36,Pe=ne[0];for(let ve=1;ve<=ne.length;ve++){let rt=ve%ne.length,Ge=ne[rt],bt=Ge.x-Pe.x,At=Ge.y-Pe.y,Dt=bt*bt+At*At,H=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(Pe.x),Math.abs(Pe.y)),hn=fe*H*H;if(Dt<=hn){ne.splice(rt,1),ve--;continue}Pe=Ge}}D(T),A.forEach(D);let B=A.length,k=T;for(let ne=0;ne<B;ne++){let pe=A[ne];T=T.concat(pe)}function W(ne,pe,fe){return pe||tt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(pe,fe)}let F=T.length;function G(ne,pe,fe){let Pe,ve,rt,Ge=ne.x-pe.x,bt=ne.y-pe.y,At=fe.x-ne.x,Dt=fe.y-ne.y,H=Ge*Ge+bt*bt,hn=Ge*Dt-bt*At;if(Math.abs(hn)>Number.EPSILON){let wt=Math.sqrt(H),Ht=Math.sqrt(At*At+Dt*Dt),_e=pe.x-bt/wt,sn=pe.y+Ge/wt,Qe=fe.x-Dt/Ht,lt=fe.y+At/Ht,L=((Qe-_e)*Dt-(lt-sn)*At)/(Ge*Dt-bt*At);Pe=_e+Ge*L-ne.x,ve=sn+bt*L-ne.y;let E=Pe*Pe+ve*ve;if(E<=2)return new he(Pe,ve);rt=Math.sqrt(E/2)}else{let wt=!1;Ge>Number.EPSILON?At>Number.EPSILON&&(wt=!0):Ge<-Number.EPSILON?At<-Number.EPSILON&&(wt=!0):Math.sign(bt)===Math.sign(Dt)&&(wt=!0),wt?(Pe=-bt,ve=Ge,rt=Math.sqrt(H)):(Pe=Ge,ve=bt,rt=Math.sqrt(H/2))}return new he(Pe/rt,ve/rt)}let X=[];for(let ne=0,pe=k.length,fe=pe-1,Pe=ne+1;ne<pe;ne++,fe++,Pe++)fe===pe&&(fe=0),Pe===pe&&(Pe=0),X[ne]=G(k[ne],k[fe],k[Pe]);let V=[],te,le=X.concat();for(let ne=0,pe=B;ne<pe;ne++){let fe=A[ne];te=[];for(let Pe=0,ve=fe.length,rt=ve-1,Ge=Pe+1;Pe<ve;Pe++,rt++,Ge++)rt===ve&&(rt=0),Ge===ve&&(Ge=0),te[Pe]=G(fe[Pe],fe[rt],fe[Ge]);V.push(te),le=le.concat(te)}let Ue;if(g===0)Ue=Ws.triangulateShape(k,A);else{let ne=[],pe=[];for(let fe=0;fe<g;fe++){let Pe=fe/g,ve=f*Math.cos(Pe*Math.PI/2),rt=p*Math.sin(Pe*Math.PI/2)+x;for(let Ge=0,bt=k.length;Ge<bt;Ge++){let At=W(k[Ge],X[Ge],rt);Ie(At.x,At.y,-ve),Pe===0&&ne.push(At)}for(let Ge=0,bt=B;Ge<bt;Ge++){let At=A[Ge];te=V[Ge];let Dt=[];for(let H=0,hn=At.length;H<hn;H++){let wt=W(At[H],te[H],rt);Ie(wt.x,wt.y,-ve),Pe===0&&Dt.push(wt)}Pe===0&&pe.push(Dt)}}Ue=Ws.triangulateShape(ne,pe)}let q=Ue.length,ue=p+x;for(let ne=0;ne<F;ne++){let pe=d?W(T[ne],le[ne],ue):T[ne];y?(_.copy(M.normals[0]).multiplyScalar(pe.x),b.copy(M.binormals[0]).multiplyScalar(pe.y),w.copy(S[0]).add(_).add(b),Ie(w.x,w.y,w.z)):Ie(pe.x,pe.y,0)}for(let ne=1;ne<=h;ne++)for(let pe=0;pe<F;pe++){let fe=d?W(T[pe],le[pe],ue):T[pe];y?(_.copy(M.normals[ne]).multiplyScalar(fe.x),b.copy(M.binormals[ne]).multiplyScalar(fe.y),w.copy(S[ne]).add(_).add(b),Ie(w.x,w.y,w.z)):Ie(fe.x,fe.y,u/h*ne)}for(let ne=g-1;ne>=0;ne--){let pe=ne/g,fe=f*Math.cos(pe*Math.PI/2),Pe=p*Math.sin(pe*Math.PI/2)+x;for(let ve=0,rt=k.length;ve<rt;ve++){let Ge=W(k[ve],X[ve],Pe);Ie(Ge.x,Ge.y,u+fe)}for(let ve=0,rt=A.length;ve<rt;ve++){let Ge=A[ve];te=V[ve];for(let bt=0,At=Ge.length;bt<At;bt++){let Dt=W(Ge[bt],te[bt],Pe);y?Ie(Dt.x,Dt.y+S[h-1].y,S[h-1].x+fe):Ie(Dt.x,Dt.y,u+fe)}}}Te(),De();function Te(){let ne=i.length/3;if(d){let pe=0,fe=F*pe;for(let Pe=0;Pe<q;Pe++){let ve=Ue[Pe];je(ve[2]+fe,ve[1]+fe,ve[0]+fe)}pe=h+g*2,fe=F*pe;for(let Pe=0;Pe<q;Pe++){let ve=Ue[Pe];je(ve[0]+fe,ve[1]+fe,ve[2]+fe)}}else{for(let pe=0;pe<q;pe++){let fe=Ue[pe];je(fe[2],fe[1],fe[0])}for(let pe=0;pe<q;pe++){let fe=Ue[pe];je(fe[0]+F*h,fe[1]+F*h,fe[2]+F*h)}}n.addGroup(ne,i.length/3-ne,0)}function De(){let ne=i.length/3,pe=0;ce(k,pe),pe+=k.length;for(let fe=0,Pe=A.length;fe<Pe;fe++){let ve=A[fe];ce(ve,pe),pe+=ve.length}n.addGroup(ne,i.length/3-ne,1)}function ce(ne,pe){let fe=ne.length;for(;--fe>=0;){let Pe=fe,ve=fe-1;ve<0&&(ve=ne.length-1);for(let rt=0,Ge=h+g*2;rt<Ge;rt++){let bt=F*rt,At=F*(rt+1),Dt=pe+Pe+bt,H=pe+ve+bt,hn=pe+ve+At,wt=pe+Pe+At;ke(Dt,H,hn,wt)}}}function Ie(ne,pe,fe){l.push(ne),l.push(pe),l.push(fe)}function je(ne,pe,fe){et(ne),et(pe),et(fe);let Pe=i.length/3,ve=v.generateTopUV(n,i,Pe-3,Pe-2,Pe-1);st(ve[0]),st(ve[1]),st(ve[2])}function ke(ne,pe,fe,Pe){et(ne),et(pe),et(Pe),et(pe),et(fe),et(Pe);let ve=i.length/3,rt=v.generateSideWallUV(n,i,ve-6,ve-3,ve-2,ve-1);st(rt[0]),st(rt[1]),st(rt[3]),st(rt[1]),st(rt[2]),st(rt[3])}function et(ne){i.push(l[ne*3+0]),i.push(l[ne*3+1]),i.push(l[ne*3+2])}function st(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gx(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new jl[i.type]().fromJSON(i)),new r(n,e.options)}},mx={generateTopUV:function(r,e,t,n,i){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new he(s,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(d,1-p),new he(x,1-m)]:[new he(o,1-l),new he(h,1-u),new he(f,1-p),new he(g,1-m)]}};function gx(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qs=class r extends $l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},uo=class r extends Nt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ft(i,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new O,d=new he,f=new O,p=new O,x=new O,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=t;v++){let S=n+v*h*i,y=Math.sin(S),M=Math.cos(S);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*M,a.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),o.push(d.x,d.y);let _=l[3*b+0]*y,w=l[3*b+1],C=l[3*b+0]*M;c.push(_,w,C)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let y=S+v*e.length,M=y,b=y+e.length,_=y+e.length+1,w=y+1;s.push(M,b,w),s.push(_,w,b)}this.setIndex(s),this.setAttribute("position",new $e(a,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var vn=class r extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let S=0;S<c;S++){let y=S*u-s;p.push(y,-v,0),x.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,y=v+c*(m+1),M=v+1+c*(m+1),b=v+1+c*m;f.push(S,y,b),f.push(y,M,b)}this.setIndex(f),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},fo=class r extends Nt{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new O,p=new he;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=s+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let v=m+g,S=v,y=v+n+1,M=v+n+2,b=v+1;o.push(S,y,b),o.push(y,M,b)}}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Xn=class r extends Nt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,d=new O,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],S=m/n,y=a+S*o,M=e*Math.cos(y),b=Math.sqrt(e*e-M*M),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let C=w/t,T=i+C*s;u.x=-b*Math.cos(T),u.y=M,u.z=b*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(C+_,1-S),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let S=h[m][v+1],y=h[m][v],M=h[m+1][v],b=h[m+1][v+1];(m!==0||a>0)&&f.push(S,y,b),(m!==n-1||l<Math.PI)&&f.push(y,M,b)}this.setIndex(f),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var js=class r extends Nt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new O,f=new O,p=new O;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=i;m++){let v=m/i*s;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,v=(i+1)*(x-1)+g-1,S=(i+1)*(x-1)+g,y=(i+1)*x+g;l.push(m,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var po=class r extends Nt{constructor(e=new so(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new he,h=new O,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(f,2));function x(){for(let S=0;S<t;S++)g(S);g(s===!1?t:0),v(),m()}function g(S){h=e.getPointAt(S/t,h);let y=a.normals[S],M=a.binormals[S];for(let b=0;b<=i;b++){let _=b/i*Math.PI*2,w=Math.sin(_),C=-Math.cos(_);l.x=C*y.x+w*M.x,l.y=C*y.y+w*M.y,l.z=C*y.z+w*M.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let y=1;y<=i;y++){let M=(i+1)*(S-1)+(y-1),b=(i+1)*S+(y-1),_=(i+1)*S+y,w=(i+1)*(S-1)+y;p.push(M,b,w),p.push(b,_,w)}}function v(){for(let S=0;S<=t;S++)for(let y=0;y<=i;y++)c.x=S/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new jl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function cr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Ep(i))i.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ep(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ln(r){let e={};for(let t=0;t<r.length;t++){let n=cr(r[t]);for(let i in n)e[i]=n[i]}return e}function Ep(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function xx(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function dd(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Mm={clone:cr,merge:Ln},vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_x=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vx,this.fragmentShader=_x,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=xx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(i.value);break;case"v2":this.uniforms[n].value=new he().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tc=class extends pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},er=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hn=class extends er{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var tr=class extends zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nc=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Oa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function yx(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ap(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Mx(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var Li=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends Li{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tu:s=e,o=2*t-n;break;case Eu:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:a=e,l=2*n-t;break;case Eu:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let M=0;M!==o;++M)s[M]=m*a[h+M]+v*a[c+M]+S*a[l+M]+y*a[u+M];return s}},rc=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},ac=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},oc=class extends Li{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),x=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*x+a[l+g]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,v=u[m],S=u[m+1],y=e*d+p*2,M=h[y],b=h[y+1],_=bx(n,t,v,M,i);s[p]=Sm(_,x,S,b,g)}return s}};function Sm(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Sx(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function bx(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let o=Sm(s,e,t,n,i)-r;if(Math.abs(o)<1e-10)break;let l=Sx(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var qn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Oa(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case Dl:t=this.InterpolantFactoryMethodSmooth;break;case bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return Dl;case this.InterpolantFactoryMethodBezier:return bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Oa(this.settings)&&(Rp(this.settings.inTangents,e),Rp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Oa(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&lg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Dl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Oa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Rp(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Cp(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=qs;var is=class extends qn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Xs;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}};mo.prototype.ValueTypeName="color";var ss=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}};ss.prototype.ValueTypeName="number";var lc=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(s,0,a,c-o,a,c,l);return s}},rs=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}};rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends qn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Xs;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}};Rs.prototype.ValueTypeName="vector";var go=class{constructor(e="",t=-1,n=[],i=im){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Tx(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(qn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=yx(l);l=Ap(l,1,h),c=Ap(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new ss(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wx(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ss;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return mo;case"quaternion":return rs;case"bool":case"boolean":return is;case"string":return as}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Tx(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wx(r.type);if(r.times===void 0){let n=[],i=[];Mx(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),Oa(r.settings)&&(t.settings={inTangents:Es(r.settings.inTangents,Float32Array),outTangents:Es(r.settings.outTangents,Float32Array)}),t}var Ri={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Pp(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Pp(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Pp(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var cc=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jc=new cc,Ni=class{constructor(e){this.manager=e!==void 0?e:jc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi={},Iu=class extends Error{constructor(e,t){super(e),this.response=t}},Jr=class extends Ni{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ri.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Zi[e]!==void 0){Zi[e].push({onLoad:t,onProgress:n,onError:i});return}Zi[e]=[],Zi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Zi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:S,value:y})=>{if(S)m.close();else{x+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,_=h.length;b<_;b++){let w=h[b];w.onProgress&&w.onProgress(M)}m.enqueue(y),v()}},S=>{m.error(S)})}}});return new Response(g)}else throw new Iu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ri.add(`file:${e}`,c);let h=Zi[e];delete Zi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Zi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Zi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=new WeakMap,hc=class extends Ni{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ri.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Ir.get(a);u===void 0&&(u=[],Ir.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=kr("img");function l(){h(),t&&t(this);let u=Ir.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ir.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),Ri.remove(`image:${e}`);let d=Ir.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Ir.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ri.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var os=class extends Ni{constructor(e){super(e)}load(e,t,n,i){let s=new gn,a=new hc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},nr=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xo=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yu=new Fe,Ip=new O,Lp=new O,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ip),Lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===Or||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Il=new O,Ll=new kn,Ai=new O,vo=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Il,Ll,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Il,Ll,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,Ai.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ts=new O,Np=new he,Dp=new he,pn=class extends vo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Np,Dp),t.subVectors(Dp,Np)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ka*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lu=class extends Qr{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ys*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},_o=class extends nr{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Nu=class extends Qr{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},yo=class extends nr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ir=class extends vo{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Du=class extends Qr{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ls=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Di=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Mu=new WeakMap,Mo=class extends Ni{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ri.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{Mu.has(a)===!0?(i&&i(Mu.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ri.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Mu.set(l,c),Ri.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ri.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=-90,Nr=1,jr=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new pn(Lr,Nr,e,t);i.layers=this.layers,this.add(i);let s=new pn(Lr,Nr,e,t);s.layers=this.layers,this.add(s);let a=new pn(Lr,Nr,e,t);a.layers=this.layers,this.add(a);let o=new pn(Lr,Nr,e,t);o.layers=this.layers,this.add(o);let l=new pn(Lr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new pn(Lr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uc=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fd="\\[\\]\\.:\\/",Ex=new RegExp("["+fd+"]","g"),pd="[^"+fd+"]",Ax="[^"+fd.replace("\\.","")+"]",Rx=/((?:WC+[\/:])*)/.source.replace("WC",pd),Cx=/(WCOD+)?/.source.replace("WCOD",Ax),Px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),Lx=new RegExp("^"+Rx+Cx+Px+Ix+"$"),Nx=["material","materials","bones","map"],Nl=["__proto__","constructor","prototype"],Uu=class{constructor(e,t,n){let i=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ex,"")}static parseTrackName(e){let t=Lx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Nx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nl.includes(n)||Nl.includes(t.objectIndex)||Nl.includes(i)||Nl.includes(s)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Uu;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CS=new Float32Array(1);var Fu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};function md(r,e,t,n){let i=Dx(n);switch(t){case ju:return r*e;case xc:return r*e/i.components*i.byteLength;case vc:return r*e/i.components*i.byteLength;case Ps:return r*e*2/i.components*i.byteLength;case _c:return r*e*2/i.components*i.byteLength;case ed:return r*e*3/i.components*i.byteLength;case hi:return r*e*4/i.components*i.byteLength;case yc:return r*e*4/i.components*i.byteLength;case Eo:case Ao:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Co:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Sc:case wc:return Math.max(r,16)*Math.max(e,8)/4;case Mc:case bc:return Math.max(r,8)*Math.max(e,8)/2;case Tc:case Ec:case Rc:case Cc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ac:case Po:case Pc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Xc:case qc:case Yc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Kc:case $c:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Io:case Zc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dx(r){switch(r){case Yn:case $u:return{byteLength:1,components:1};case ia:case Zu:case Si:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Mi:case pc:case Vn:return{byteLength:4,components:1};case Ju:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wm(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Fx(r){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(r.bindBuffer(h,l),d.length===0)r.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];r.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kx=`#ifdef USE_ALPHAHASH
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
#endif`,Bx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gx=`#ifdef USE_AOMAP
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
#endif`,Wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xx=`#ifdef USE_BATCHING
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
#endif`,qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$x=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zx=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,av=`#define PI 3.141592653589793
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
} // validated`,ov=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bv=`#ifdef USE_GRADIENTMAP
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
}`,wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Av=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rv=`#ifdef USE_ANISOTROPY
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
#endif`,Cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nv=`PhysicalMaterial material;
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
#endif`,Dv=`uniform sampler2D dfgLUT;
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
}`,Uv=`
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qv=`#if defined( USE_POINTS_UV )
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
#endif`,Yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`#ifdef USE_MORPHTARGETS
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
#endif`,jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r_=`#ifdef USE_NORMALMAP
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
#endif`,a_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,S_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,E_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O_=`uniform sampler2D t2D;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform float backgroundBlurriness;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`#include <common>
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
}`,G_=`#if DEPTH_PACKING == 3200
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
}`,W_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`uniform float scale;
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
}`,$_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,J_=`uniform vec3 diffuse;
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
}`,Q_=`#define LAMBERT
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
}`,j_=`#define LAMBERT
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
}`,ey=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ny=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,ay=`#define STANDARD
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
}`,oy=`#define STANDARD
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
}`,ly=`#define TOON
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
}`,cy=`#define TOON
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
}`,hy=`uniform float size;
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
}`,uy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,fy=`uniform vec3 color;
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Ox,alphahash_pars_fragment:kx,alphamap_fragment:Bx,alphamap_pars_fragment:zx,alphatest_fragment:Hx,alphatest_pars_fragment:Vx,aomap_fragment:Gx,aomap_pars_fragment:Wx,batching_pars_vertex:Xx,batching_vertex:qx,begin_vertex:Yx,beginnormal_vertex:Kx,bsdfs:$x,iridescence_fragment:Zx,bumpmap_pars_fragment:Jx,clipping_planes_fragment:Qx,clipping_planes_pars_fragment:jx,clipping_planes_pars_vertex:ev,clipping_planes_vertex:tv,color_fragment:nv,color_pars_fragment:iv,color_pars_vertex:sv,color_vertex:rv,common:av,defaultnormal_vertex:ov,displacementmap_pars_vertex:lv,displacementmap_vertex:cv,emissivemap_fragment:hv,emissivemap_pars_fragment:uv,colorspace_fragment:dv,colorspace_pars_fragment:fv,envmap_fragment:pv,envmap_common_pars_fragment:mv,envmap_pars_fragment:gv,envmap_pars_vertex:xv,envmap_physical_pars_fragment:Rv,envmap_vertex:vv,fog_vertex:_v,fog_pars_vertex:yv,fog_fragment:Mv,fog_pars_fragment:Sv,gradientmap_pars_fragment:bv,lightmap_pars_fragment:wv,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Ev,lights_pars_begin:Av,lights_toon_fragment:Cv,lights_toon_pars_fragment:Pv,lights_phong_fragment:Iv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Nv,lights_physical_pars_fragment:Dv,lights_fragment_begin:Uv,lights_fragment_maps:Fv,lights_fragment_end:Ov,lightprobes_pars_fragment:kv,logdepthbuf_fragment:Bv,logdepthbuf_pars_fragment:zv,logdepthbuf_pars_vertex:Hv,logdepthbuf_vertex:Vv,map_fragment:Gv,map_pars_fragment:Wv,map_particle_fragment:Xv,map_particle_pars_fragment:qv,metalnessmap_fragment:Yv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:$v,morphcolor_vertex:Zv,morphnormal_vertex:Jv,morphtarget_pars_vertex:Qv,morphtarget_vertex:jv,normal_fragment_begin:e_,normal_fragment_maps:t_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:s_,normalmap_pars_fragment:r_,clearcoat_normal_fragment_begin:a_,clearcoat_normal_fragment_maps:o_,clearcoat_pars_fragment:l_,iridescence_pars_fragment:c_,opaque_fragment:h_,packing:u_,premultiplied_alpha_fragment:d_,project_vertex:f_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:v_,shadowmap_pars_vertex:__,shadowmap_vertex:y_,shadowmask_pars_fragment:M_,skinbase_vertex:S_,skinning_pars_vertex:b_,skinning_vertex:w_,skinnormal_vertex:T_,specularmap_fragment:E_,specularmap_pars_fragment:A_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:P_,transmission_pars_fragment:I_,uv_pars_fragment:L_,uv_pars_vertex:N_,uv_vertex:D_,worldpos_vertex:U_,background_vert:F_,background_frag:O_,backgroundCube_vert:k_,backgroundCube_frag:B_,cube_vert:z_,cube_frag:H_,depth_vert:V_,depth_frag:G_,distance_vert:W_,distance_frag:X_,equirect_vert:q_,equirect_frag:Y_,linedashed_vert:K_,linedashed_frag:$_,meshbasic_vert:Z_,meshbasic_frag:J_,meshlambert_vert:Q_,meshlambert_frag:j_,meshmatcap_vert:ey,meshmatcap_frag:ty,meshnormal_vert:ny,meshnormal_frag:iy,meshphong_vert:sy,meshphong_frag:ry,meshphysical_vert:ay,meshphysical_frag:oy,meshtoon_vert:ly,meshtoon_frag:cy,points_vert:hy,points_frag:uy,shadow_vert:dy,shadow_frag:fy,sprite_vert:py,sprite_frag:my},Oo=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Qa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xn(5,5,5),s=new pt({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:rr});s.uniforms.tEquirect.value=t;let a=new Oe(i,s),o=t.minFilter;return t.minFilter===Oi&&(t.minFilter=mn),new jr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},nh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new jr(1,10,null),this._boxMesh=new Oe(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===us||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ih(r,e,t){return new Oo(r,{minFilter:Oi,generateMipmaps:e,type:Si,colorSpace:On,depthBuffer:t})}function la(r,e,t){return new pt({name:r,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:_n,blending:rr,depthTest:!1,depthWrite:!1})}function bm(r){return la(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wm(r){return la(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gy=256,Tm=256,xy=512,vd=class{constructor(e){this._cubeMapGenerator=new nh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Do(6/s),16),gy),o=Math.min(2*a,Tm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ih(a,!1,!1),n.texture.minFilter=mn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===us||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Do(i),Tm),xy);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ih(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function vy(){return la("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},zi={basic:{uniforms:Ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Ln([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Ln([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Ln([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new se(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Ln([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Ln([Ce.points,Ce.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Ln([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Ln([Ce.common,Ce.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Ln([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Ln([Ce.sprite,Ce.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Ln([Ce.common,Ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Ln([Ce.lights,Ce.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};zi.physical={uniforms:Ln([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var eh={r:0,b:0,g:0},_y=new Fe,Xm=new ct;Xm.set(-1,0,0,0,1,0,0,0,1);function yy(r,e,t,n,i,s){let a=new se(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let _=b.mapping;(_===us||_===Cs||_===bo||_===wo)&&M.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(M):b=e.get(b)}return b}function g(M){let b=M.background,_=f.get(M);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(M,_));let w=M.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==w){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new vd(r)),_.renderTarget=p.fromTexture(b,w,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function m(M){let b=!1,_=x(M);_===null?S(a,o):_&&_.isColor&&(S(_,1),b=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(M,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new Oe(new xn(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:cr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_y.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xm),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==kt,(h!==_||u!==_.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Oe(new vn(2,2),new pt({name:"BackgroundMaterial",uniforms:cr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==kt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function S(M,b){M.getRGB(eh,dd(r)),t.buffers.color.setClear(eh.r,eh.g,eh.b,b,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,S(a,o)},render:m,addToRenderList:v,dispose:y}}function My(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,a=!1;function o(A,N,D,B,k){let W=!1,F=u(A,B,D,N);s!==F&&(s=F,c(s.object)),W=f(A,B,D,k),W&&p(A,B,D,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(A,N,D,B),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function c(A){return r.bindVertexArray(A)}function h(A){return r.deleteVertexArray(A)}function u(A,N,D,B){let k=B.wireframe===!0,W=n[N.id];W===void 0&&(W={},n[N.id]=W);let F=A.isInstancedMesh===!0?A.id:0,G=W[F];G===void 0&&(G={},W[F]=G);let X=G[D.id];X===void 0&&(X={},G[D.id]=X);let V=X[k];return V===void 0&&(V=d(l()),X[k]=V),V}function d(A){let N=[],D=[],B=[];for(let k=0;k<t;k++)N[k]=0,D[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:B,object:A,attributes:{},index:null}}function f(A,N,D,B){let k=s.attributes,W=N.attributes,F=0,G=D.getAttributes();for(let X in G)if(G[X].location>=0){let te=k[X],le=W[X];if(le===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(le=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(le=A.instanceColor)),te===void 0||te.attribute!==le||le&&te.data!==le.data)return!0;F++}return s.attributesNum!==F||s.index!==B}function p(A,N,D,B){let k={},W=N.attributes,F=0,G=D.getAttributes();for(let X in G)if(G[X].location>=0){let te=W[X];te===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(te=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(te=A.instanceColor));let le={};le.attribute=te,te&&te.data&&(le.data=te.data),k[X]=le,F++}s.attributes=k,s.attributesNum=F,s.index=B}function x(){let A=s.newAttributes;for(let N=0,D=A.length;N<D;N++)A[N]=0}function g(A){m(A,0)}function m(A,N){let D=s.newAttributes,B=s.enabledAttributes,k=s.attributeDivisors;D[A]=1,B[A]===0&&(r.enableVertexAttribArray(A),B[A]=1),k[A]!==N&&(r.vertexAttribDivisor(A,N),k[A]=N)}function v(){let A=s.newAttributes,N=s.enabledAttributes;for(let D=0,B=N.length;D<B;D++)N[D]!==A[D]&&(r.disableVertexAttribArray(D),N[D]=0)}function S(A,N,D,B,k,W,F){F===!0?r.vertexAttribIPointer(A,N,D,k,W):r.vertexAttribPointer(A,N,D,B,k,W)}function y(A,N,D,B){x();let k=B.attributes,W=D.getAttributes(),F=N.defaultAttributeValues;for(let G in W){let X=W[G];if(X.location>=0){let V=k[G];if(V===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),V!==void 0){let te=V.normalized,le=V.itemSize,Ue=e.get(V);if(Ue===void 0)continue;let q=Ue.buffer,ue=Ue.type,Te=Ue.bytesPerElement,De=ue===r.INT||ue===r.UNSIGNED_INT||V.gpuType===pc;if(V.isInterleavedBufferAttribute){let ce=V.data,Ie=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,je=V.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let ke=0;ke<X.locationSize;ke++)m(X.location+ke,ce.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ke=0;ke<X.locationSize;ke++)g(X.location+ke);r.bindBuffer(r.ARRAY_BUFFER,q);for(let ke=0;ke<X.locationSize;ke++)S(X.location+ke,le/X.locationSize,ue,te,Ie*Te,(je+le/X.locationSize*ke)*Te,De)}else{if(V.isInstancedBufferAttribute){for(let ce=0;ce<X.locationSize;ce++)m(X.location+ce,V.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ce=0;ce<X.locationSize;ce++)g(X.location+ce);r.bindBuffer(r.ARRAY_BUFFER,q);for(let ce=0;ce<X.locationSize;ce++)S(X.location+ce,le/X.locationSize,ue,te,le*Te,le/X.locationSize*ce*Te,De)}}else if(F!==void 0){let te=F[G];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(X.location,te);break;case 3:r.vertexAttrib3fv(X.location,te);break;case 4:r.vertexAttrib4fv(X.location,te);break;default:r.vertexAttrib1fv(X.location,te)}}}}v()}function M(){C();for(let A in n){let N=n[A];for(let D in N){let B=N[D];for(let k in B){let W=B[k];for(let F in W)h(W[F].object),delete W[F];delete B[k]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let N=n[A.id];for(let D in N){let B=N[D];for(let k in B){let W=B[k];for(let F in W)h(W[F].object),delete W[F];delete B[k]}}delete n[A.id]}function _(A){for(let N in n){let D=n[N];for(let B in D){let k=D[B];if(k[A.id]===void 0)continue;let W=k[A.id];for(let F in W)h(W[F].object),delete W[F];delete k[A.id]}}}function w(A){for(let N in n){let D=n[N],B=A.isInstancedMesh===!0?A.id:0,k=D[B];if(k!==void 0){for(let W in k){let F=k[W];for(let G in F)h(F[G].object),delete F[G];delete k[W]}delete D[B],Object.keys(D).length===0&&delete n[N]}}}function C(){T(),a=!0,s!==i&&(s=i,c(s.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Sy(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function by(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==hi&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Yn&&_!==Vn&&!w&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:M,samples:b}}function wy(r){let e=this,t=null,n=0,i=!1,s=!1,a=new yi,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let v=s?0:n,S=v*4,y=m.clippingState||null;l.value=y,y=h(p,d,S,f);for(let M=0;M!==S;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=f;S!==x;++S,y+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Em=256,Ty=3,Ey=20,qm=256,Ym=16,Ay=3,Ry=new O,Cy=new se,sh=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=Ry}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Cy));let g=new jr(n,i,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Em,Do(e))}_fromTexture(e,t){e.mapping===us||e.mapping===Cs?this._setSize(e.image.length===0?Em:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ih(e,!1,!1),n=Math.log2(e)-Ty;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ih(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Py(),this._integrationMaterial=Iy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ym);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-Ay)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(qm*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ly());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function Py(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qm}u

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
	`)}function Iy(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ym}},`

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
	`)}function Ly(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ey}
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
	`)}function Ny(r){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===bo||f===wo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Oo(p.height);return x.fromEquirectangularTexture(r,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===bo||f===wo,x=f===us||f===Cs;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new sh(r)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new sh(r)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===bo?d.mapping=us:f===wo&&(d.mapping=Cs),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Dy(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ai("WebGLRenderer: "+n+" extension not supported."),i}}}function Uy(r,e,t,n){let i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],r.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,S=g.count>=65535?Ks:Qi,y=new S(Math.ceil(v/3)*6,1),M=y.array;if(x!==null){let _=x.array;m=x.version;for(let w=0,C=0;w<v;w+=3){let T=_[w+0],A=_[w+1],N=_[w+2];M[C++]=T,M[C++]=A,M[C++]=A,M[C++]=N,M[C++]=N,M[C++]=T}}else{m=g.version;for(let _=0,w=0;_<v;_+=3){let C=_+0,T=_+1,A=_+2;M[w++]=C,M[w++]=T,M[w++]=T,M[w++]=A,M[w++]=A,M[w++]=C}}y.version=m;let b=s.get(p);b&&e.remove(b),s.set(p,y)}function d(p){let x=s.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Fy(r,e,t){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(n,d,s,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Oy(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ky(r,e,t){let n=new WeakMap,i=new Ye;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*M*4*u),_=new Wa(b,y,M,u);_.type=Vn,_.needsUpdate=!0;let w=S*4;for(let T=0;T<u;T++){let A=g[T],N=m[T],D=v[T],B=y*M*4*T;for(let k=0;k<A.count;k++){let W=k*w;f===!0&&(i.fromBufferAttribute(A,k),b[B+W+0]=i.x,b[B+W+1]=i.y,b[B+W+2]=i.z,b[B+W+3]=0),p===!0&&(i.fromBufferAttribute(N,k),b[B+W+4]=i.x,b[B+W+5]=i.y,b[B+W+6]=i.z,b[B+W+7]=0),x===!0&&(i.fromBufferAttribute(D,k),b[B+W+8]=i.x,b[B+W+9]=i.y,b[B+W+10]=i.z,b[B+W+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new he(y,M)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function By(r,e,t,n,i){let s=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var zy={[Hu]:"LINEAR_TONE_MAPPING",[Vu]:"REINHARD_TONE_MAPPING",[Gu]:"CINEON_TONE_MAPPING",[Wu]:"ACES_FILMIC_TONE_MAPPING",[qu]:"AGX_TONE_MAPPING",[Yu]:"NEUTRAL_TONE_MAPPING",[Xu]:"CUSTOM_TONE_MAPPING"};function Hy(r,e,t,n,i,s){let a=new Qn(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Nt;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));let u=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Oe(h,u),f=new ir(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,S=[],y=!1,M=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let w=0;w<S.length;w++){let C=S[w];C.setSize&&C.setSize(b,_)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let _=a.width,w=a.height;S.length>0&&o===null&&(o=new Qn(_,w,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(_,w,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&S.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ts(_,w),s===!0&&(c.format=ki,c.type=lr)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<S.length;T++){let A=S[T];A.setSize&&A.setSize(_,w),C&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,_){if(g||b.toneMapping===Fi&&S.length===0)return!1;if(v=_,_!==null){let w=_.width,C=_.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return y===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Fi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;let _=performance.now(),w=(_-M)/1e3;M=_;let C=a,T=o;for(let A=0;A<S.length;A++){let N=S[A];N.enabled!==!1&&(N.render(b,T,C,w),N.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},_t.getTransfer(p)===kt&&(u.defines.SRGB_TRANSFER="");let A=zy[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(v),b.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Km=new gn,$m=new ts(1,1),Zm=new ja(1),Jm=new Wa,Qm=new Xl,jm=new Qa,Am=[],Rm=[],Cm=new Float32Array(16),Pm=new Float32Array(9),Im=new Float32Array(4);function ca(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Am[i];if(s===void 0&&(s=new Float32Array(i),Am[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function yn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Mn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ah(r,e){let t=Rm[e];t===void 0&&(t=new Int32Array(e),Rm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Vy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Gy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;r.uniform2fv(this.addr,e),Mn(t,e)}}function Wy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;r.uniform3fv(this.addr,e),Mn(t,e)}}function Xy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;r.uniform4fv(this.addr,e),Mn(t,e)}}function qy(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;Im.set(n),r.uniformMatrix2fv(this.addr,!1,Im),Mn(t,n)}}function Yy(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;Pm.set(n),r.uniformMatrix3fv(this.addr,!1,Pm),Mn(t,n)}}function Ky(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;Cm.set(n),r.uniformMatrix4fv(this.addr,!1,Cm),Mn(t,n)}}function $y(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Zy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;r.uniform2iv(this.addr,e),Mn(t,e)}}function Jy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;r.uniform3iv(this.addr,e),Mn(t,e)}}function Qy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;r.uniform4iv(this.addr,e),Mn(t,e)}}function jy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function e1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;r.uniform2uiv(this.addr,e),Mn(t,e)}}function t1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;r.uniform3uiv(this.addr,e),Mn(t,e)}}function n1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;r.uniform4uiv(this.addr,e),Mn(t,e)}}function oh(r){return r.version===0&&(r.compareFunction=rd,r.needsUpdate=!0),r}function i1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=oh($m):s=Km,t.setTexture2D(e||s,i)}function s1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Qm,i)}function r1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=oh(Zm):s=jm,t.setTextureCube(e||s,i)}function a1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jm,i)}function o1(r){switch(r){case 5126:return Vy;case 35664:return Gy;case 35665:return Wy;case 35666:return Xy;case 35674:return qy;case 35675:return Yy;case 35676:return Ky;case 5124:case 35670:return $y;case 35667:case 35671:return Zy;case 35668:case 35672:return Jy;case 35669:case 35673:return Qy;case 5125:return jy;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return a1}}function l1(r,e){r.uniform1fv(this.addr,e)}function c1(r,e){let t=ca(e,this.size,2);r.uniform2fv(this.addr,t)}function h1(r,e){let t=ca(e,this.size,3);r.uniform3fv(this.addr,t)}function u1(r,e){let t=ca(e,this.size,4);r.uniform4fv(this.addr,t)}function d1(r,e){let t=ca(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function f1(r,e){let t=ca(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function p1(r,e){let t=ca(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function m1(r,e){r.uniform1iv(this.addr,e)}function g1(r,e){r.uniform2iv(this.addr,e)}function x1(r,e){r.uniform3iv(this.addr,e)}function v1(r,e){r.uniform4iv(this.addr,e)}function _1(r,e){r.uniform1uiv(this.addr,e)}function y1(r,e){r.uniform2uiv(this.addr,e)}function M1(r,e){r.uniform3uiv(this.addr,e)}function S1(r,e){r.uniform4uiv(this.addr,e)}function b1(r,e,t){let n=this.cache,i=e.length,s=ah(t,i);yn(n,s)||(r.uniform1iv(this.addr,s),Mn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=oh($m):a=Km;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function w1(r,e,t){let n=this.cache,i=e.length,s=ah(t,i);yn(n,s)||(r.uniform1iv(this.addr,s),Mn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Qm,s[a])}function T1(r,e,t){let n=this.cache,i=e.length,s=ah(t,i);yn(n,s)||(r.uniform1iv(this.addr,s),Mn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=oh(Zm):a=jm;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function E1(r,e,t){let n=this.cache,i=e.length,s=ah(t,i);yn(n,s)||(r.uniform1iv(this.addr,s),Mn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Jm,s[a])}function A1(r){switch(r){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return x1;case 35669:case 35673:return v1;case 5125:return _1;case 36294:return y1;case 36295:return M1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}var _d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o1(t.type)}},yd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A1(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},gd=/(\w+)(\])?(\[|\.)?/g;function Lm(r,e){r.seq.push(e),r.map[e.id]=e}function R1(r,e,t){let n=r.name,i=n.length;for(gd.lastIndex=0;;){let s=gd.exec(n),a=gd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Lm(t,c===void 0?new _d(o,r,e):new yd(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new Md(o),Lm(t,u)),t=u}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);R1(o,l,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Nm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var C1=37297,P1=0;function I1(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Dm=new ct;function L1(r){_t._getMatrix(Dm,_t.workingColorSpace,r);let e=`mat3( ${Dm.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(r)){case Va:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Um(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+I1(r.getShaderSource(e),o)}else return s}function N1(r,e){let t=L1(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var D1={[Hu]:"Linear",[Vu]:"Reinhard",[Gu]:"Cineon",[Wu]:"ACESFilmic",[qu]:"AgX",[Yu]:"Neutral",[Xu]:"Custom"};function U1(r,e){let t=D1[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var th=new O;function F1(){_t.getLuminanceCoefficients(th);let r=th.x.toFixed(4),e=th.y.toFixed(4),t=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function k1(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B1(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Fo(r){return r!==""}function Fm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Om(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var z1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(r){return r.replace(z1,H1)}function H1(r,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sd(t)}var V1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function km(r){return r.replace(V1,G1)}function G1(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Bm(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}var W1={[So]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function X1(r){return W1[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q1={[Cs]:"ENVMAP_MODE_REFRACTION"};function Y1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":q1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K1={[dc]:"ENVMAP_BLENDING_MULTIPLY",[em]:"ENVMAP_BLENDING_MIX",[tm]:"ENVMAP_BLENDING_ADD"};function $1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":K1[r.combine]||"ENVMAP_BLENDING_NONE"}function Z1(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=X1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Y1(t),u=$1(t),d=O1(t),f=k1(s),p=i.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),g.length>0&&(g+=`
`)):(x=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),g=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?xt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?U1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,N1("linearToOutputTexel",t.outputColorSpace),F1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),a=Sd(a),a=Fm(a,t),a=Om(a,t),o=Sd(o),o=Fm(o,t),o=Om(o,t),a=km(a),o=km(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,S=m+g+o,y=Nm(i,i.VERTEX_SHADER,v),M=Nm(i,i.FRAGMENT_SHADER,S);i.attachShader(p,y),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(T){if(r.debug.checkShaderErrors){let A=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(y)||"",D=i.getShaderInfoLog(M)||"",B=A.trim(),k=N.trim(),W=D.trim(),F=!0,G=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,M);else{let X=Um(i,y,"vertex"),V=Um(i,M,"fragment");tt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+X+`
`+V)}else B!==""?qe("WebGLProgram: Program Info Log:",B):(k===""||W==="")&&(G=!1);G&&(T.diagnostics={runnable:F,programLog:B,vertexShader:{log:k,prefix:x},fragmentShader:{log:W,prefix:g}})}i.deleteShader(y),i.deleteShader(M),_=new oa(i,p),w=B1(i,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,C1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var J1=0,bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wd(e),t.set(e,n)),n}},wd=class{constructor(e){this.id=J1++,this.code=e,this.usedTimes=0}};function Q1(r){return r===Ps||r===Po||r===Io}function j1(r,e,t,n,i,s){let a=new Xa,o=new bd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,C,T,A,N){let D=T.fog,B=A.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||k,W),G=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let V=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,te=V!==void 0?V.length:0,le=0;B.morphAttributes.position!==void 0&&(le=1),B.morphAttributes.normal!==void 0&&(le=2),B.morphAttributes.color!==void 0&&(le=3);let Ue,q,ue,Te;if(G){let Re=zi[G];Ue=Re.vertexShader,q=Re.fragmentShader}else{Ue=_.vertexShader,q=_.fragmentShader;let Re=o.getVertexShaderStage(_),gt=o.getFragmentShaderStage(_);o.update(_,Re,gt),ue=Re.id,Te=gt.id}let De=r.getRenderTarget(),ce=r.state.buffers.depth.getReversed(),Ie=A.isInstancedMesh===!0,je=A.isBatchedMesh===!0,ke=!!_.map,et=!!_.matcap,st=!!F,ne=st&&F.isPMREMTexture===!0,pe=!!_.aoMap,fe=!!_.lightMap,Pe=!!_.bumpMap&&_.wireframe===!1,ve=!!_.normalMap,rt=!!_.displacementMap,Ge=!!_.emissiveMap,bt=!!_.metalnessMap,At=!!_.roughnessMap,Dt=_.anisotropy>0,H=_.clearcoat>0,hn=_.diffuseRoughness>0,wt=_.dispersion>0,Ht=_.retroreflectivity>0,_e=_.iridescence>0,sn=_.sheen>0,Qe=_.transmission>0,lt=Dt&&!!_.anisotropyMap,L=H&&!!_.clearcoatMap,E=H&&!!_.clearcoatNormalMap,Y=H&&!!_.clearcoatRoughnessMap,re=hn&&!!_.diffuseRoughnessMap,ie=_e&&!!_.iridescenceMap,ye=_e&&!!_.iridescenceThicknessMap,Se=sn&&!!_.sheenColorMap,j=sn&&!!_.sheenRoughnessMap,ee=!!_.specularMap,Me=!!_.specularColorMap,Be=!!_.specularIntensityMap,U=Qe&&!!_.transmissionMap,Q=Qe&&!!_.thicknessMap,ae=!!_.gradientMap,me=!!_.alphaMap,Ee=_.alphaTest>0,Ae=!!_.alphaHash,nt=!!_.extensions,oe=Fi;_.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(oe=r.toneMapping);let dt=ne?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Xe={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:Ue,fragmentShader:q,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:Te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:je,batchingColor:je&&A._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&A.instanceColor!==null,instancingMorph:Ie&&A.morphTexture!==null,outputColorSpace:De===null?r.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ke,matcap:et,envMap:st,envMapMode:st&&F.mapping,envMapPMREM:ne,envMapMaxLod:ne?dt.length-1:null,envMapSize:ne?dt[0].width:null,aoMap:pe,lightMap:fe,bumpMap:Pe,normalMap:ve,displacementMap:rt,emissiveMap:Ge,normalMapObjectSpace:ve&&_.normalMapType===rm,normalMapTangentSpace:ve&&_.normalMapType===No,packedNormalMap:ve&&_.normalMapType===No&&Q1(_.normalMap.format),metalnessMap:bt,roughnessMap:At,anisotropy:Dt,anisotropyMap:lt,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:hn,diffuseRoughnessMap:re,dispersion:wt,retroreflection:Ht,iridescence:_e,iridescenceMap:ie,iridescenceThicknessMap:ye,sheen:sn,sheenColorMap:Se,sheenRoughnessMap:j,specularMap:ee,specularColorMap:Me,specularIntensityMap:Be,transmission:Qe,transmissionMap:U,thicknessMap:Q,gradientMap:ae,opaque:_.transparent===!1&&_.blending===ta&&_.alphaToCoverage===!1,alphaMap:me,alphaTest:Ee,alphaHash:Ae,combine:_.combine,mapUv:ke&&f(_.map.channel),aoMapUv:pe&&f(_.aoMap.channel),lightMapUv:fe&&f(_.lightMap.channel),bumpMapUv:Pe&&f(_.bumpMap.channel),normalMapUv:ve&&f(_.normalMap.channel),displacementMapUv:rt&&f(_.displacementMap.channel),emissiveMapUv:Ge&&f(_.emissiveMap.channel),metalnessMapUv:bt&&f(_.metalnessMap.channel),roughnessMapUv:At&&f(_.roughnessMap.channel),anisotropyMapUv:lt&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:ee&&f(_.specularMap.channel),specularColorMapUv:Me&&f(_.specularColorMap.channel),specularIntensityMapUv:Be&&f(_.specularIntensityMap.channel),transmissionMapUv:U&&f(_.transmissionMap.channel),thicknessMapUv:Q&&f(_.thicknessMap.channel),alphaMapUv:me&&f(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ve||Dt),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!B.attributes.uv&&(ke||me),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&ve===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:oe,decodeVideoTexture:ke&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===kt,decodeVideoTextureEmissive:Ge&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yt,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)w.push(C),w.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=d[_.type],C;if(w){let T=zi[w];C=Mm.clone(T.uniforms)}else C=_.uniforms;return C}function S(_,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Z1(r,w,_,i),c.push(C),h.set(w,C)),C}function y(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:b}}function eM(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function tM(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function zm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Hm(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let v=r[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},r[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,f,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let S=o(d,f,p,x,g,m);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):t.push(S)}function c(d,f,p,x,g,m){let v=o(d,f,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||tM),n.length>1&&n.sort(f||zm),i.length>1&&i.sort(f||zm)}function u(){for(let d=e,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:h}}function nM(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new Hm,r.set(n,[a])):i>=s.length?(a=new Hm,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function iM(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new se};break;case"SpotLight":t={position:new O,direction:new O,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new se,groundColor:new se};break;case"RectAreaLight":t={color:new se,position:new O,halfWidth:new O,halfHeight:new O};break}return r[e.id]=t,t}}}function sM(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var rM=0;function aM(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function oM(r){let e=new iM,t=sM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new O,s=new Fe,a=new Fe;function o(c){let h=0,u=0,d=0,f=0,p=0,x=0,g=0,m=0,v=0,S=0,y=0,M=0,b=0,_=0,w=0,C=0;c.sort(aM);for(let A=0,N=c.length;A<N;A++){let D=c[A],B=D.color,k=D.intensity,W=D.distance,F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ps?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*k,u+=B.g*k,d+=B.b*k;else if(D.isSunLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,V=t.get(D);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=F;let te=X.getViewportCount();for(let le=0;le<te;le++)n.sunShadowMatrix[x+le]=X.getMatrix(le),n.sunShadowCascade[x+le]=X._cascadeData[le];x+=te,p++}n.sun[f]=G,f++}else if(D.isDirectionalLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,V=t.get(D);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=D.shadow.matrix,M++}n.directional[g]=G,g++}else if(D.isSpotLight){let G=e.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(B).multiplyScalar(k),G.distance=W,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[v]=G;let X=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,X.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=X.matrix,D.castShadow){let V=t.get(D);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=F,_++}v++}else if(D.isRectAreaLight){let G=e.get(D);G.color.copy(B).multiplyScalar(k),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=G,S++}else if(D.isPointLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let X=D.shadow,V=t.get(D);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=G,m++}else if(D.isHemisphereLight){let G=e.get(D);G.skyColor.copy(D.color).multiplyScalar(k),G.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[y]=G,y++}}S>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==S||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==M||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,T.sunLength=f,T.directionalLength=g,T.pointLength=m,T.spotLength=v,T.rectAreaLength=S,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=M,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=w,n.version=rM++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Vm(r){let e=new oM(r),t=[],n=[],i=[];function s(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lM(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new Vm(r),e.set(i,[o])):s>=a.length?(o=new Vm(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var cM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hM=`uniform sampler2D shadow_pass;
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
}`,uM=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],dM=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Gm=new Fe,Uo=new O,xd=new O;function fM(r,e,t){let n=new As,i=new he,s=new he,a=new Ye,o=new nc,l=new ic,c={},h=t.maxTextureSize,u={[ci]:_n,[_n]:ci,[yt]:yt},d=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:cM,fragmentShader:hM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Nt;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let m=this.type;this.render=function(b,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Op&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=So);let C=r.getRenderTarget(),T=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),N=r.state;N.setBlending(rr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=m!==this.type;D&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(k=>k.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,k=b.length;B<k;B++){let W=b[B],F=W.shadow;if(F===void 0){qe("WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let G=F.getFrameExtents();i.multiply(G),s.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/G.x),i.x=s.x*G.x,F.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/G.y),i.y=s.y*G.y,F.mapSize.y=s.y));let X=r.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ea){if(W.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Qn(i.x,i.y,{format:Ps,type:Si,minFilter:mn,magFilter:mn,generateMipmaps:!1}),F.map.texture.name=W.name+".shadowMap",F.map.depthTexture=new ts(i.x,i.y,Vn),F.map.depthTexture.name=W.name+".shadowMapDepth",F.map.depthTexture.format=Ci,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Yt,F.map.depthTexture.magFilter=Yt}else W.isPointLight?(F.map=new Oo(i.x),F.map.depthTexture=new ja(i.x,Mi)):(F.map=new Qn(i.x,i.y),F.map.depthTexture=new ts(i.x,i.y,Mi)),F.map.depthTexture.name=W.name+".shadowMap",F.map.depthTexture.format=Ci,this.type===So?(F.map.depthTexture.compareFunction=X?sd:id,F.map.depthTexture.minFilter=mn,F.map.depthTexture.magFilter=mn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Yt,F.map.depthTexture.magFilter=Yt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let V=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();W.isPointLight!==!0&&F.updateMatrices(W,w);let te=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let le=0;le<V;le++){let Ue=F.getCamera(le);if(W.isPointLight){let q=F.camera,ue=F.matrix,Te=W.distance||q.far;Te!==q.far&&(q.far=Te,q.updateProjectionMatrix()),Uo.setFromMatrixPosition(W.matrixWorld),q.position.copy(Uo),xd.copy(q.position),xd.add(uM[le]),q.up.copy(dM[le]),q.lookAt(xd),q.updateMatrixWorld(),ue.makeTranslation(-Uo.x,-Uo.y,-Uo.z),Gm.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Gm,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)r.setRenderTarget(F.map,le),r.clear();else{le===0&&(r.setRenderTarget(F.map),r.clear());let q=F.getViewport(le);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),N.viewport(a)}n=F.getFrustum(le),y(_,w,Ue,W,te,this.type)}F.isPointLightShadow!==!0&&this.type===ea&&v(F,w),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(C,T,A)};function v(b,_){let w=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Qn(i.x,i.y,{format:Ps,type:Si}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(_,null,w,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(_,null,w,f,x,null)}function S(b,_,w,C){let T=null,A=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)T=A;else if(T=w.isPointLight===!0?l:o,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=T.uuid,D=_.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let k=B[D];k===void 0&&(k=T.clone(),B[D]=k,_.addEventListener("dispose",M)),T=k}if(T.visible=_.visible,T.wireframe=_.wireframe,C===ea?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=r.properties.get(T);N.light=w}return T}function y(b,_,w,C,T,A){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===ea)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let B=e.update(b),k=b.material;if(Array.isArray(k)){let W=B.groups;for(let F=0,G=W.length;F<G;F++){let X=W[F],V=k[X.materialIndex];if(V&&V.visible){let te=S(b,V,C,A);b.onBeforeShadow(r,b,_,w,B,te,X),r.renderBufferDirect(w,null,B,te,b,X),b.onAfterShadow(r,b,_,w,B,te,X)}}}else if(k.visible){let W=S(b,k,C,A);b.onBeforeShadow(r,b,_,w,B,W,null),r.renderBufferDirect(w,null,B,W,b,null),b.onAfterShadow(r,b,_,w,B,W,null)}}let D=b.children;for(let B=0,k=D.length;B<k;B++)y(D[B],_,w,C,T,A)}function M(b){b.target.removeEventListener("dispose",M);for(let w in c){let C=c[w],T=b.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function pM(r,e){function t(){let U=!1,Q=new Ye,ae=null,me=new Ye(0,0,0,0);return{setMask:function(Ee){ae!==Ee&&!U&&(r.colorMask(Ee,Ee,Ee,Ee),ae=Ee)},setLocked:function(Ee){U=Ee},setClear:function(Ee,Ae,nt,oe,dt){dt===!0&&(Ee*=oe,Ae*=oe,nt*=oe),Q.set(Ee,Ae,nt,oe),me.equals(Q)===!1&&(r.clearColor(Ee,Ae,nt,oe),me.copy(Q))},reset:function(){U=!1,ae=null,me.set(-1,0,0,0)}}}function n(){let U=!1,Q=!1,ae=null,me=null,Ee=null;return{setReversed:function(Ae){if(Q!==Ae){let nt=e.get("EXT_clip_control");Ae?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),Q=Ae;let oe=Ee;Ee=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(Ae){Ae?ce(r.DEPTH_TEST):Ie(r.DEPTH_TEST)},setMask:function(Ae){ae!==Ae&&!U&&(r.depthMask(Ae),ae=Ae)},setFunc:function(Ae){if(Q&&(Ae=mm[Ae]),me!==Ae){switch(Ae){case Fl:r.depthFunc(r.NEVER);break;case Ol:r.depthFunc(r.ALWAYS);break;case kl:r.depthFunc(r.LESS);break;case Ur:r.depthFunc(r.LEQUAL);break;case Bl:r.depthFunc(r.EQUAL);break;case zl:r.depthFunc(r.GEQUAL);break;case Hl:r.depthFunc(r.GREATER);break;case Vl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}me=Ae}},setLocked:function(Ae){U=Ae},setClear:function(Ae){Ee!==Ae&&(Ee=Ae,Q&&(Ae=1-Ae),r.clearDepth(Ae))},reset:function(){U=!1,ae=null,me=null,Ee=null,Q=!1}}}function i(){let U=!1,Q=null,ae=null,me=null,Ee=null,Ae=null,nt=null,oe=null,dt=null;return{setTest:function(Xe){U||(Xe?ce(r.STENCIL_TEST):Ie(r.STENCIL_TEST))},setMask:function(Xe){Q!==Xe&&!U&&(r.stencilMask(Xe),Q=Xe)},setFunc:function(Xe,Re,gt){(ae!==Xe||me!==Re||Ee!==gt)&&(r.stencilFunc(Xe,Re,gt),ae=Xe,me=Re,Ee=gt)},setOp:function(Xe,Re,gt){(Ae!==Xe||nt!==Re||oe!==gt)&&(r.stencilOp(Xe,Re,gt),Ae=Xe,nt=Re,oe=gt)},setLocked:function(Xe){U=Xe},setClear:function(Xe){dt!==Xe&&(r.clearStencil(Xe),dt=Xe)},reset:function(){U=!1,Q=null,ae=null,me=null,Ee=null,Ae=null,nt=null,oe=null,dt=null}}}let s=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,S=null,y=null,M=null,b=null,_=null,w=new se(0,0,0),C=0,T=!1,A=null,N=null,D=null,B=null,k=null,W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=G>=1):X.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=G>=2);let V=null,te={},le=r.getParameter(r.SCISSOR_BOX),Ue=r.getParameter(r.VIEWPORT),q=new Ye().fromArray(le),ue=new Ye().fromArray(Ue);function Te(U,Q,ae,me){let Ee=new Uint8Array(4),Ae=r.createTexture();r.bindTexture(U,Ae),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let nt=0;nt<ae;nt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(Q,0,r.RGBA,1,1,me,0,r.RGBA,r.UNSIGNED_BYTE,Ee):r.texImage2D(Q+nt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ee);return Ae}let De={};De[r.TEXTURE_2D]=Te(r.TEXTURE_2D,r.TEXTURE_2D,1),De[r.TEXTURE_CUBE_MAP]=Te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[r.TEXTURE_2D_ARRAY]=Te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),De[r.TEXTURE_3D]=Te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(r.DEPTH_TEST),a.setFunc(Ur),ve(!1),rt(Ou),ce(r.CULL_FACE),fe(rr);function ce(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Ie(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function je(U,Q){return U===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===Q&&d[r.READ_FRAMEBUFFER]===Q?!1:(r.bindFramebuffer(r.FRAMEBUFFER,Q),d[r.DRAW_FRAMEBUFFER]=Q,d[r.READ_FRAMEBUFFER]=Q,!0):d[U]===Q?!1:(r.bindFramebuffer(U,Q),d[U]=Q,!0)}function ke(U){return U===r.FRAMEBUFFER&&(U=r.DRAW_FRAMEBUFFER),d[U]||null}function et(U,Q){let ae=p,me=!1;if(U){ae=f.get(Q),ae===void 0&&(ae=[],f.set(Q,ae));let Ee=U.textures;if(ae.length!==Ee.length||ae[0]!==r.COLOR_ATTACHMENT0){for(let Ae=0,nt=Ee.length;Ae<nt;Ae++)ae[Ae]=r.COLOR_ATTACHMENT0+Ae;ae.length=Ee.length,me=!0}}else ae[0]!==r.BACK&&(ae[0]=r.BACK,me=!0);me&&r.drawBuffers(ae)}function st(U){return x!==U?(r.useProgram(U),x=U,!0):!1}let ne={[or]:r.FUNC_ADD,[kp]:r.FUNC_SUBTRACT,[Bp]:r.FUNC_REVERSE_SUBTRACT};ne[zp]=r.MIN,ne[Hp]=r.MAX;let pe={[Vp]:r.ZERO,[hs]:r.ONE,[Gp]:r.SRC_COLOR,[zu]:r.SRC_ALPHA,[$p]:r.SRC_ALPHA_SATURATE,[Yp]:r.DST_COLOR,[Xp]:r.DST_ALPHA,[Wp]:r.ONE_MINUS_SRC_COLOR,[Ui]:r.ONE_MINUS_SRC_ALPHA,[Kp]:r.ONE_MINUS_DST_COLOR,[qp]:r.ONE_MINUS_DST_ALPHA,[Zp]:r.CONSTANT_COLOR,[Jp]:r.ONE_MINUS_CONSTANT_COLOR,[Qp]:r.CONSTANT_ALPHA,[jp]:r.ONE_MINUS_CONSTANT_ALPHA};function fe(U,Q,ae,me,Ee,Ae,nt,oe,dt,Xe){if(U===rr){g===!0&&(Ie(r.BLEND),g=!1);return}if(g===!1&&(ce(r.BLEND),g=!0),U!==cs){if(U!==m||Xe!==T){if((v!==or||M!==or)&&(r.blendEquation(r.FUNC_ADD),v=or,M=or),Xe)switch(U){case ta:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ar:r.blendFunc(r.ONE,r.ONE);break;case ku:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Bu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:tt("WebGLState: Invalid blending: ",U);break}else switch(U){case ta:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ar:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case ku:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",U);break}S=null,y=null,b=null,_=null,w.set(0,0,0),C=0,m=U,T=Xe}return}Ee=Ee||Q,Ae=Ae||ae,nt=nt||me,(Q!==v||Ee!==M)&&(r.blendEquationSeparate(ne[Q],ne[Ee]),v=Q,M=Ee),(ae!==S||me!==y||Ae!==b||nt!==_)&&(r.blendFuncSeparate(pe[ae],pe[me],pe[Ae],pe[nt]),S=ae,y=me,b=Ae,_=nt),(oe.equals(w)===!1||dt!==C)&&(r.blendColor(oe.r,oe.g,oe.b,dt),w.copy(oe),C=dt),m=U,T=!1}function Pe(U,Q){U.side===yt?Ie(r.CULL_FACE):ce(r.CULL_FACE);let ae=U.side===_n;Q&&(ae=!ae),ve(ae),U.blending===ta&&U.transparent===!1?fe(rr):fe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let me=U.stencilWrite;o.setTest(me),me&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):Ie(r.SAMPLE_ALPHA_TO_COVERAGE)}function ve(U){A!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),A=U)}function rt(U){U!==Up?(ce(r.CULL_FACE),U!==N&&(U===Ou?r.cullFace(r.BACK):U===Fp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ie(r.CULL_FACE),N=U}function Ge(U){U!==D&&(F&&r.lineWidth(U),D=U)}function bt(U,Q,ae){U?(ce(r.POLYGON_OFFSET_FILL),(B!==Q||k!==ae)&&(B=Q,k=ae,a.getReversed()&&(Q=-Q,ae=-ae),r.polygonOffset(Q,ae))):Ie(r.POLYGON_OFFSET_FILL)}function At(U){U?ce(r.SCISSOR_TEST):Ie(r.SCISSOR_TEST)}function Dt(U){U===void 0&&(U=r.TEXTURE0+W-1),V!==U&&(r.activeTexture(U),V=U)}function H(U,Q,ae){ae===void 0&&(V===null?ae=r.TEXTURE0+W-1:ae=V);let me=te[ae];me===void 0&&(me={type:void 0,texture:void 0},te[ae]=me),(me.type!==U||me.texture!==Q)&&(V!==ae&&(r.activeTexture(ae),V=ae),r.bindTexture(U,Q||De[U]),me.type=U,me.texture=Q)}function hn(){let U=te[V];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function wt(){try{r.compressedTexImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function Ht(){try{r.compressedTexImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function _e(){try{r.texSubImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function sn(){try{r.texSubImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function Qe(){try{r.compressedTexSubImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function lt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function L(){try{r.texStorage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function E(){try{r.texStorage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function Y(){try{r.texImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function re(){try{r.texImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function ie(U){return u[U]!==void 0?u[U]:r.getParameter(U)}function ye(U,Q){u[U]!==Q&&(r.pixelStorei(U,Q),u[U]=Q)}function Se(U){q.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function j(U){ue.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),ue.copy(U))}function ee(U,Q){let ae=c.get(Q);ae===void 0&&(ae=new WeakMap,c.set(Q,ae));let me=ae.get(U);me===void 0&&(me=r.getUniformBlockIndex(Q,U.name),r.uniformBlockBinding(Q,me,me),ae.set(U,me))}function Me(U,Q,ae){let Ee=c.get(Q).get(U);l[Ee]!==ae&&(r.bindBufferBase(r.UNIFORM_BUFFER,Ee,ae),l[Ee]=ae)}function Be(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,te={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,v=null,S=null,y=null,M=null,b=null,_=null,w=new se(0,0,0),C=0,T=!1,A=null,N=null,D=null,B=null,k=null,q.set(0,0,r.canvas.width,r.canvas.height),ue.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ce,disable:Ie,bindFramebuffer:je,getBoundFramebuffer:ke,drawBuffers:et,useProgram:st,setBlending:fe,setMaterial:Pe,setFlipSided:ve,setCullFace:rt,setLineWidth:Ge,setPolygonOffset:bt,setScissorTest:At,activeTexture:Dt,bindTexture:H,unbindTexture:hn,compressedTexImage2D:wt,compressedTexImage3D:Ht,texImage2D:Y,texImage3D:re,pixelStorei:ye,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:Me,texStorage2D:L,texStorage3D:E,texSubImage2D:_e,texSubImage3D:sn,compressedTexSubImage2D:Qe,compressedTexSubImage3D:lt,scissor:Se,viewport:j,reset:Be}}function mM(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return g?new OffscreenCanvas(L,E):kr("canvas")}function v(L,E,Y){let re=1,ie=lt(L);if((ie.width>Y||ie.height>Y)&&(re=Y/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ye=Math.floor(re*ie.width),Se=Math.floor(re*ie.height);d===void 0&&(d=m(ye,Se));let j=E?m(ye,Se):d;return j.width=ye,j.height=Se,j.getContext("2d").drawImage(L,0,0,ye,Se),qe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ye+"x"+Se+")."),j}else return"data"in L&&qe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function S(L){return L.type===Vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){r.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(L,E,Y,re,ie,ye=!1){if(L!==null){if(r[L]!==void 0)return r[L];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Se;re&&(Se=e.get("EXT_texture_norm16"),Se||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===r.RED&&(Y===r.FLOAT&&(j=r.R32F),Y===r.HALF_FLOAT&&(j=r.R16F),Y===r.UNSIGNED_BYTE&&(j=r.R8),Y===r.UNSIGNED_SHORT&&Se&&(j=Se.R16_EXT),Y===r.SHORT&&Se&&(j=Se.R16_SNORM_EXT)),E===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(j=r.R8UI),Y===r.UNSIGNED_SHORT&&(j=r.R16UI),Y===r.UNSIGNED_INT&&(j=r.R32UI),Y===r.BYTE&&(j=r.R8I),Y===r.SHORT&&(j=r.R16I),Y===r.INT&&(j=r.R32I)),E===r.RG&&(Y===r.FLOAT&&(j=r.RG32F),Y===r.HALF_FLOAT&&(j=r.RG16F),Y===r.UNSIGNED_BYTE&&(j=r.RG8),Y===r.UNSIGNED_SHORT&&Se&&(j=Se.RG16_EXT),Y===r.SHORT&&Se&&(j=Se.RG16_SNORM_EXT)),E===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(j=r.RG8UI),Y===r.UNSIGNED_SHORT&&(j=r.RG16UI),Y===r.UNSIGNED_INT&&(j=r.RG32UI),Y===r.BYTE&&(j=r.RG8I),Y===r.SHORT&&(j=r.RG16I),Y===r.INT&&(j=r.RG32I)),E===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(j=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(j=r.RGB16UI),Y===r.UNSIGNED_INT&&(j=r.RGB32UI),Y===r.BYTE&&(j=r.RGB8I),Y===r.SHORT&&(j=r.RGB16I),Y===r.INT&&(j=r.RGB32I)),E===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),Y===r.UNSIGNED_INT&&(j=r.RGBA32UI),Y===r.BYTE&&(j=r.RGBA8I),Y===r.SHORT&&(j=r.RGBA16I),Y===r.INT&&(j=r.RGBA32I)),E===r.RGB&&(Y===r.UNSIGNED_SHORT&&Se&&(j=Se.RGB16_EXT),Y===r.SHORT&&Se&&(j=Se.RGB16_SNORM_EXT),Y===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),Y===r.UNSIGNED_INT_10F_11F_11F_REV&&(j=r.R11F_G11F_B10F)),E===r.RGBA){let ee=ye?Va:_t.getTransfer(ie);Y===r.FLOAT&&(j=r.RGBA32F),Y===r.HALF_FLOAT&&(j=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(j=ee===kt?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT&&Se&&(j=Se.RGBA16_EXT),Y===r.SHORT&&Se&&(j=Se.RGBA16_SNORM_EXT),Y===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(L,E){let Y;return L?E===null||E===Mi||E===lr?Y=r.DEPTH24_STENCIL8:E===Vn?Y=r.DEPTH32F_STENCIL8:E===ia&&(Y=r.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Mi||E===lr?Y=r.DEPTH_COMPONENT24:E===Vn?Y=r.DEPTH_COMPONENT32F:E===ia&&(Y=r.DEPTH_COMPONENT16),Y}function w(L,E){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Yt&&L.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function C(L){let E=new WeakRef(L);n.get(L).__ref=E,p.add(E),x.register(L,E,E)}function T(L){let E=n.get(L).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function A(L){D(L.target)}function N(L){B(L.target)}function D(L){L.removeEventListener("dispose",A),T(L),W(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function B(L){L.removeEventListener("dispose",N),T(L),G(L)}function k(){for(let L of p){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?B(E):D(E))}p.clear(),u.clear()}function W(L){let E=n.get(L);if(E.__webglInit===void 0)return;let Y=L.source,re=f.get(Y);if(re){let ie=re[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&F(L),Object.keys(re).length===0&&f.delete(Y)}n.remove(L)}function F(L){let E=n.get(L);r.deleteTexture(E.__webglTexture);let Y=L.source,re=f.get(Y);delete re[E.__cacheKey],a.memory.textures--}function G(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&D(Y),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let ye=0;ye<E.__webglFramebuffer[ie].length;ye++)r.deleteFramebuffer(E.__webglFramebuffer[ie][ye]);else r.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)r.deleteFramebuffer(E.__webglFramebuffer[ie]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let re=L.textures;for(let ie=0,ye=re.length;ie<ye;ie++){let Se=n.get(re[ie]);Se.__webglTexture&&(r.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(re[ie])}n.remove(L)}let X=0;function V(){X=0}function te(){return X}function le(L){X=L}function Ue(){let L=X;return L>=i.maxTextures&&qe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,L}function q(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function ue(L,E){let Y=n.get(L);if(L.isVideoTexture&&sn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let re=L.image;if(re===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(Y,L,E);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+E)}function Te(L,E){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){fe(Y,L,E);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+E)}function De(L,E){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){fe(Y,L,E);return}t.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+E)}function ce(L,E){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){Pe(Y,L,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+E)}let Ie={[oi]:r.REPEAT,[si]:r.CLAMP_TO_EDGE,[Fr]:r.MIRRORED_REPEAT},je={[Yt]:r.NEAREST,[na]:r.NEAREST_MIPMAP_NEAREST,[To]:r.NEAREST_MIPMAP_LINEAR,[mn]:r.LINEAR,[fc]:r.LINEAR_MIPMAP_NEAREST,[Oi]:r.LINEAR_MIPMAP_LINEAR},ke={[om]:r.NEVER,[rd]:r.ALWAYS,[lm]:r.LESS,[id]:r.LEQUAL,[cm]:r.EQUAL,[sd]:r.GEQUAL,[hm]:r.GREATER,[um]:r.NOTEQUAL};function et(L,E){let Y=E.magFilter,re=E.minFilter;if(E.type===Vn&&E.format!==Ci&&E.format!==ki&&e.has("OES_texture_float_linear")===!1&&((Y!==Yt||re!==Yt&&re!==na)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Yt,re=re!==Yt&&re!==mn&&E.mipmaps.length>0?na:Yt),r.texParameteri(L,r.TEXTURE_WRAP_S,Ie[E.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Ie[E.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Ie[E.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,je[Y]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,je[re]),E.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,ke[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yt||E.minFilter!==To&&E.minFilter!==Oi||E.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function st(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",A),C(E));let re=E.source,ie=f.get(re);ie===void 0&&(ie={},f.set(re,ie));let ye=q(E);if(ye!==L.__cacheKey){ie[ye]===void 0&&(ie[ye]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ie[ye].usedTimes++;let Se=ie[L.__cacheKey];Se!==void 0&&(ie[L.__cacheKey].usedTimes--,Se.usedTimes===0&&F(E)),L.__cacheKey=ye,L.__webglTexture=ie[ye].texture}return Y}function ne(L,E,Y){return Math.floor(Math.floor(L/Y)/E)}function pe(L,E,Y,re){let ye=L.updateRanges;if(ye.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,Y,re,E.data);else{ye.sort((Be,U)=>Be.start-U.start);let Se=0;for(let Be=1;Be<ye.length;Be++){let U=ye[Se],Q=ye[Be],ae=U.start+U.count,me=ne(Q.start,E.width,4),Ee=ne(U.start,E.width,4);Q.start<=ae+1&&me===Ee&&ne(Q.start+Q.count-1,E.width,4)===me?U.count=Math.max(U.count,Q.start+Q.count-U.start):(++Se,ye[Se]=Q)}ye.length=Se+1;let j=t.getParameter(r.UNPACK_ROW_LENGTH),ee=t.getParameter(r.UNPACK_SKIP_PIXELS),Me=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let Be=0,U=ye.length;Be<U;Be++){let Q=ye[Be],ae=Math.floor(Q.start/4),me=Math.ceil(Q.count/4),Ee=ae%E.width,Ae=Math.floor(ae/E.width),nt=me,oe=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(r.TEXTURE_2D,0,Ee,Ae,nt,oe,Y,re,E.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,j),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(r.UNPACK_SKIP_ROWS,Me)}}function fe(L,E,Y){let re=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=r.TEXTURE_3D);let ie=st(L,E),ye=E.source;t.bindTexture(re,L.__webglTexture,r.TEXTURE0+Y);let Se=n.get(ye);if(ye.version!==Se.__version||ie===!0){if(t.activeTexture(r.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let oe=_t.getPrimaries(_t.workingColorSpace),dt=E.colorSpace===ds?null:_t.getPrimaries(E.colorSpace),Xe=E.colorSpace===ds||oe===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=v(E.image,!1,i.maxTextureSize);ee=Qe(E,ee);let Me=s.convert(E.format,E.colorSpace),Be=s.convert(E.type),U=b(E.internalFormat,Me,Be,E.normalized,E.colorSpace,E.isVideoTexture);et(re,E);let Q,ae=E.mipmaps,me=E.isVideoTexture!==!0,Ee=Se.__version===void 0||ie===!0,Ae=ye.dataReady,nt=w(E,ee);if(E.isDepthTexture)U=_(E.format===ki,E.type),Ee&&(me?t.texStorage2D(r.TEXTURE_2D,1,U,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,U,ee.width,ee.height,0,Me,Be,null));else if(E.isDataTexture)if(ae.length>0){me&&Ee&&t.texStorage2D(r.TEXTURE_2D,nt,U,ae[0].width,ae[0].height);for(let oe=0,dt=ae.length;oe<dt;oe++)Q=ae[oe],me?Ae&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,Q.width,Q.height,Me,Be,Q.data):t.texImage2D(r.TEXTURE_2D,oe,U,Q.width,Q.height,0,Me,Be,Q.data);E.generateMipmaps=!1}else me?(Ee&&t.texStorage2D(r.TEXTURE_2D,nt,U,ee.width,ee.height),Ae&&pe(E,ee,Me,Be)):t.texImage2D(r.TEXTURE_2D,0,U,ee.width,ee.height,0,Me,Be,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){me&&Ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,nt,U,ae[0].width,ae[0].height,ee.depth);for(let oe=0,dt=ae.length;oe<dt;oe++)if(Q=ae[oe],E.format!==hi)if(Me!==null)if(me){if(Ae)if(E.layerUpdates.size>0){let Xe=md(Q.width,Q.height,E.format,E.type);for(let Re of E.layerUpdates){let gt=Q.data.subarray(Re*Xe/Q.data.BYTES_PER_ELEMENT,(Re+1)*Xe/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,Re,Q.width,Q.height,1,Me,gt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,ee.depth,Me,Q.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,oe,U,Q.width,Q.height,ee.depth,0,Q.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ae&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,ee.depth,Me,Be,Q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,oe,U,Q.width,Q.height,ee.depth,0,Me,Be,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{me&&Ee&&t.texStorage2D(r.TEXTURE_2D,nt,U,ae[0].width,ae[0].height);for(let oe=0,dt=ae.length;oe<dt;oe++)Q=ae[oe],E.format!==hi?Me!==null?me?Ae&&t.compressedTexSubImage2D(r.TEXTURE_2D,oe,0,0,Q.width,Q.height,Me,Q.data):t.compressedTexImage2D(r.TEXTURE_2D,oe,U,Q.width,Q.height,0,Q.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ae&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,Q.width,Q.height,Me,Be,Q.data):t.texImage2D(r.TEXTURE_2D,oe,U,Q.width,Q.height,0,Me,Be,Q.data)}else if(E.isDataArrayTexture)if(me){if(Ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,nt,U,ee.width,ee.height,ee.depth),Ae)if(E.layerUpdates.size>0){let oe=md(ee.width,ee.height,E.format,E.type);for(let dt of E.layerUpdates){let Xe=ee.data.subarray(dt*oe/ee.data.BYTES_PER_ELEMENT,(dt+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,dt,ee.width,ee.height,1,Me,Be,Xe)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,Me,Be,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,U,ee.width,ee.height,ee.depth,0,Me,Be,ee.data);else if(E.isData3DTexture)me?(Ee&&t.texStorage3D(r.TEXTURE_3D,nt,U,ee.width,ee.height,ee.depth),Ae&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,Me,Be,ee.data)):t.texImage3D(r.TEXTURE_3D,0,U,ee.width,ee.height,ee.depth,0,Me,Be,ee.data);else if(E.isFramebufferTexture){if(Ee)if(me)t.texStorage2D(r.TEXTURE_2D,nt,U,ee.width,ee.height);else{let oe=ee.width,dt=ee.height;for(let Xe=0;Xe<nt;Xe++)t.texImage2D(r.TEXTURE_2D,Xe,U,oe,dt,0,Me,Be,null),oe>>=1,dt>>=1}}else if(E.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let oe=r.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==oe){oe.appendChild(ee),u.add(E),oe.onpaint=gt=>{let un=gt.changedElements;for(let pi of u)un.includes(pi.image)&&(pi.needsUpdate=!0)},oe.requestPaint();return}let dt;try{dt=oe.getElementImageDefaultSize(ee)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;oe.requestPaint();return}let Xe=Math.ceil(dt.width),Re=Math.ceil(dt.height);if(Xe===0||Re===0)return;(Ee||L.__width!==Xe||L.__height!==Re)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Xe,Re,0,r.RGBA,r.UNSIGNED_BYTE,null),L.__width=Xe,L.__height=Re),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,ee,{width:Xe,height:Re}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ae.length>0){if(me&&Ee){let oe=lt(ae[0]);t.texStorage2D(r.TEXTURE_2D,nt,U,oe.width,oe.height)}for(let oe=0,dt=ae.length;oe<dt;oe++)Q=ae[oe],me?Ae&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,Me,Be,Q):t.texImage2D(r.TEXTURE_2D,oe,U,Me,Be,Q);E.generateMipmaps=!1}else if(me){if(Ee){let oe=lt(ee);t.texStorage2D(r.TEXTURE_2D,nt,U,oe.width,oe.height)}Ae&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Me,Be,ee)}else t.texImage2D(r.TEXTURE_2D,0,U,Me,Be,ee);S(E)&&E.mipmapsAutoUpdate===!0&&y(re),Se.__version=ye.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Pe(L,E,Y){if(E.image.length!==6)return;let re=st(L,E),ie=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+Y);let ye=n.get(ie);if(ie.version!==ye.__version||re===!0){t.activeTexture(r.TEXTURE0+Y);let Se=_t.getPrimaries(_t.workingColorSpace),j=E.colorSpace===ds?null:_t.getPrimaries(E.colorSpace),ee=E.colorSpace===ds||Se===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Me=E.isCompressedTexture||E.image[0].isCompressedTexture,Be=E.image[0]&&E.image[0].isDataTexture,U=[];for(let Re=0;Re<6;Re++)!Me&&!Be?U[Re]=v(E.image[Re],!0,i.maxCubemapSize):U[Re]=Be?E.image[Re].image:E.image[Re],U[Re]=Qe(E,U[Re]);let Q=U[0],ae=s.convert(E.format,E.colorSpace),me=s.convert(E.type),Ee=b(E.internalFormat,ae,me,E.normalized,E.colorSpace),Ae=E.isVideoTexture!==!0,nt=ye.__version===void 0||re===!0,oe=ie.dataReady,dt=w(E,Q);et(r.TEXTURE_CUBE_MAP,E);let Xe;if(E.isDepthTexture){if(Ee=_(E.format===ki,E.type),nt)if(Ae)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Ee,Q.width,Q.height);else for(let Re=0;Re<6;Re++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,Q.width,Q.height,0,ae,me,null)}else if(Me){Ae&&nt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,dt,Ee,Q.width,Q.height);for(let Re=0;Re<6;Re++){Xe=U[Re].mipmaps;for(let gt=0;gt<Xe.length;gt++){let un=Xe[gt];E.format!==hi?ae!==null?Ae?oe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt,0,0,un.width,un.height,ae,un.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt,Ee,un.width,un.height,0,un.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt,0,0,un.width,un.height,ae,me,un.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt,Ee,un.width,un.height,0,ae,me,un.data)}}}else{if(Xe=E.mipmaps,Ae&&nt){Xe.length>0&&dt++;let Re=lt(U[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,dt,Ee,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Be){Ae?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,U[Re].width,U[Re].height,ae,me,U[Re].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,U[Re].width,U[Re].height,0,ae,me,U[Re].data);for(let gt=0;gt<Xe.length;gt++){let pi=Xe[gt].image[Re].image;Ae?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt+1,0,0,pi.width,pi.height,ae,me,pi.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt+1,Ee,pi.width,pi.height,0,ae,me,pi.data)}}else{Ae?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ae,me,U[Re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,ae,me,U[Re]);for(let gt=0;gt<Xe.length;gt++){let un=Xe[gt];Ae?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt+1,0,0,ae,me,un.image[Re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,gt+1,Ee,ae,me,un.image[Re])}}}S(E)&&E.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),ye.__version=ie.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ve(L,E,Y,re,ie,ye){let Se=s.convert(Y.format,Y.colorSpace),j=s.convert(Y.type),ee=b(Y.internalFormat,Se,j,Y.normalized,Y.colorSpace),Me=n.get(E),Be=n.get(Y);if(Be.__renderTarget=E,!Me.__hasExternalTextures){let U=Math.max(1,E.width>>ye),Q=Math.max(1,E.height>>ye);ie===r.TEXTURE_3D||ie===r.TEXTURE_2D_ARRAY?t.texImage3D(ie,ye,ee,U,Q,E.depth,0,Se,j,null):t.texImage2D(ie,ye,ee,U,Q,0,Se,j,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),_e(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,ie,Be.__webglTexture,0,Ht(E)):(ie===r.TEXTURE_2D||ie>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,ie,Be.__webglTexture,ye),t.bindFramebuffer(r.FRAMEBUFFER,null)}function rt(L,E,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,L),E.depthBuffer){let re=E.depthTexture,ie=re&&re.isDepthTexture?re.type:null,ye=_(E.stencilBuffer,ie),Se=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;_e(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ht(E),ye,E.width,E.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ht(E),ye,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ye,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Se,r.RENDERBUFFER,L)}else{let re=E.textures;for(let ie=0;ie<re.length;ie++){let ye=re[ie],Se=s.convert(ye.format,ye.colorSpace),j=s.convert(ye.type),ee=b(ye.internalFormat,Se,j,ye.normalized,ye.colorSpace);_e(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ht(E),ee,E.width,E.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ht(E),ee,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ee,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ge(L,E,Y){let re=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(E.depthTexture);ie.__renderTarget=E;let ye=re?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||ye.width!==E.width||ye.height!==E.height)&&(ye.width=E.width,ye.height=E.height,E.depthTexture.needsUpdate=!0),re?ce(E.depthTexture,0):ue(E.depthTexture,0);let Se=ie.__webglTexture,j=Ht(E),ee=re?r.TEXTURE_CUBE_MAP_POSITIVE_X+Y:r.TEXTURE_2D,Me=E.depthTexture.format===ki?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ci)_e(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Me,ee,Se,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,Me,ee,Se,0);else if(E.depthTexture.format===ki)_e(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Me,ee,Se,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,Me,ee,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(L){let E=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let re=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),re){let ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=re}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let re=0;re<6;re++)Ge(E.__webglFramebuffer[re],L,re);else L.texture.mipmaps.length>0?Ge(E.__webglFramebuffer[0],L,0):Ge(E.__webglFramebuffer,L,0);else if(Y){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]===void 0)E.__webglDepthbuffer[re]=r.createRenderbuffer(),rt(E.__webglDepthbuffer[re],L,!1);else{let ie=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer[re];r.bindRenderbuffer(r.RENDERBUFFER,ye),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,ye)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),rt(E.__webglDepthbuffer,L,!1);else{let ie=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ye),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,ye)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function At(L,E,Y){let re=n.get(L);E!==void 0&&ve(re.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&bt(L)}function Dt(L){let E=L.texture,Y=n.get(L),re=n.get(E);L.addEventListener("dispose",N),C(L);let ie=L.textures,ye=L.isWebGLCubeRenderTarget===!0,Se=ie.length>1;if(Se||(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=E.version,a.memory.textures++),ye){Y.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){Y.__webglFramebuffer[j]=[];for(let ee=0;ee<E.mipmaps.length;ee++)Y.__webglFramebuffer[j][ee]=r.createFramebuffer()}else Y.__webglFramebuffer[j]=r.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)Y.__webglFramebuffer[j]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Se)for(let j=0,ee=ie.length;j<ee;j++){let Me=n.get(ie[j]);Me.__webglTexture===void 0&&(Me.__webglTexture=r.createTexture(),a.memory.textures++)}if(L.samples>0&&_e(L)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let j=0;j<ie.length;j++){let ee=ie[j];Y.__webglColorRenderbuffer[j]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[j]);let Me=s.convert(ee.format,ee.colorSpace),Be=s.convert(ee.type),U=b(ee.internalFormat,Me,Be,ee.normalized,ee.colorSpace,L.isXRRenderTarget===!0),Q=Ht(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,U,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+j,r.RENDERBUFFER,Y.__webglColorRenderbuffer[j])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),rt(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ye){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),et(r.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)ve(Y.__webglFramebuffer[j][ee],L,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else ve(Y.__webglFramebuffer[j],L,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(E)?y(r.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let j=0,ee=ie.length;j<ee;j++){let Me=ie[j],Be=n.get(Me),U=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(U,Be.__webglTexture),et(U,Me),ve(Y.__webglFramebuffer,L,Me,r.COLOR_ATTACHMENT0+j,U,0),S(Me)&&y(U)}t.unbindTexture()}else{let j=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(j,re.__webglTexture),et(j,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)ve(Y.__webglFramebuffer[ee],L,E,r.COLOR_ATTACHMENT0,j,ee);else ve(Y.__webglFramebuffer,L,E,r.COLOR_ATTACHMENT0,j,0);S(E)?y(j):E.mipmaps.length>0&&r.texParameteri(j,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&bt(L)}function H(L){let E=L.textures;for(let Y=0,re=E.length;Y<re;Y++){let ie=E[Y];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let ye=M(L),Se=n.get(ie).__webglTexture;t.bindTexture(ye,Se),y(ye),t.unbindTexture()}}}let hn=[];function wt(L){if(L.samples>0){if(_e(L)===!1){let E=L.textures,Y=L.width,re=L.height,ie=r.COLOR_BUFFER_BIT,ye=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=n.get(L),j=E.length>1;if(j)for(let Me=0;Me<E.length;Me++)t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Me=0;Me<E.length;Me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=r.STENCIL_BUFFER_BIT)),j){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let Be=n.get(E[Me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Be,0)}r.blitFramebuffer(0,0,Y,re,0,0,Y,re,ie,r.NEAREST),l===!0&&(hn.length=0,hn.push(r.COLOR_ATTACHMENT0+Me),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&hn.push(ye),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),j)for(let Me=0;Me<E.length;Me++){t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let Be=n.get(E[Me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.TEXTURE_2D,Be,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Ht(L){return Math.min(i.maxSamples,L.samples)}function _e(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function sn(L){let E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Qe(L,E){let Y=L.colorSpace,re=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==On&&Y!==ds&&(_t.getTransfer(Y)===kt?(re!==hi||ie!==Yn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",Y)),E}function lt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=V,this.getTextureUnits=te,this.setTextureUnits=le,this.setTexture2D=ue,this.setTexture2DArray=Te,this.setTexture3D=De,this.setTextureCube=ce,this.rebindTextures=At,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=_e,this.dispose=k}function gM(r,e){function t(n,i=ds){let s,a=_t.getTransfer(i);if(n===Yn)return r.UNSIGNED_BYTE;if(n===mc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===$u)return r.BYTE;if(n===Zu)return r.SHORT;if(n===ia)return r.UNSIGNED_SHORT;if(n===pc)return r.INT;if(n===Mi)return r.UNSIGNED_INT;if(n===Vn)return r.FLOAT;if(n===Si)return r.HALF_FLOAT;if(n===ju)return r.ALPHA;if(n===ed)return r.RGB;if(n===hi)return r.RGBA;if(n===Ci)return r.DEPTH_COMPONENT;if(n===ki)return r.DEPTH_STENCIL;if(n===xc)return r.RED;if(n===vc)return r.RED_INTEGER;if(n===Ps)return r.RG;if(n===_c)return r.RG_INTEGER;if(n===yc)return r.RGBA_INTEGER;if(n===Eo||n===Ao||n===Ro||n===Co)if(a===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Sc||n===bc||n===wc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Po||n===Pc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Tc||n===Ec)return a===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ac)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rc)return s.COMPRESSED_R11_EAC;if(n===Cc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return s.COMPRESSED_RG11_EAC;if(n===Pc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ic||n===Lc||n===Nc||n===Dc||n===Uc||n===Fc||n===Oc||n===kc||n===Bc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ic)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xc||n===qc||n===Yc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Xc)return a===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===$c||n===Io||n===Zc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Kc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var xM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vM=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:xM,fragmentShader:vM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends Pi{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Td,m={},v=t.getContextAttributes(),S=null,y=null,M=[],b=[],_=new he,w=null,C=null,T=new pn;T.viewport=new Ye;let A=new pn;A.viewport=new Ye;let N=[T,A],D=new uc,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=M[q];return ue===void 0&&(ue=new Hr,M[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=M[q];return ue===void 0&&(ue=new Hr,M[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=M[q];return ue===void 0&&(ue=new Hr,M[q]=ue),ue.getHandSpace()};function W(q){let ue=b.indexOf(q.inputSource);if(ue===-1)return;let Te=M[ue];Te!==void 0&&(Te.update(q.inputSource,q.frame,c||a),Te.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",G);for(let q=0;q<M.length;q++){let ue=b[q];ue!==null&&(b[q]=null,M[q].disconnect(ue))}B=null,k=null,g.reset();for(let q in m)delete m[q];if(e.setRenderTarget(S),f=null,d=null,u=null,i=null,y=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",F),i.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,De=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=v.stencil?ki:Ci,De=v.stencil?lr:Mi);let Ie={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ie),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Qn(d.textureWidth,d.textureHeight,{format:hi,type:Yn,depthTexture:new ts(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Qn(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ue.setContext(i),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(q){for(let ue=0;ue<q.removed.length;ue++){let Te=q.removed[ue],De=b.indexOf(Te);De>=0&&(b[De]=null,M[De].disconnect(Te))}for(let ue=0;ue<q.added.length;ue++){let Te=q.added[ue],De=b.indexOf(Te);if(De===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=b.length){b.push(Te),De=Ie;break}else if(b[Ie]===null){b[Ie]=Te,De=Ie;break}if(De===-1)break}let ce=M[De];ce&&ce.connect(Te)}}function X(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ue=q.near,Te=q.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),D.near=A.near=T.near=ue,D.far=A.far=T.far=Te,(B!==D.near||k!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,k=D.far),D.layers.mask=q.layers.mask|6,T.layers.mask=D.layers.mask&-5,A.layers.mask=D.layers.mask&-3;let De=q.parent,ce=D.cameras;X(D,De);for(let Ie=0;Ie<ce.length;Ie++)X(ce[Ie],De);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),V(q,D,De)};function V(q,ue,Te){Te===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(Te.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ys*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(q){return m[q]};let te=null;function le(q,ue){if(h=ue.getViewerPose(c||a),p=ue,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let De=!1;Te.length!==D.cameras.length&&(D.cameras.length=0,De=!0);for(let ke=0;ke<Te.length;ke++){let et=Te[ke],st=null;if(f!==null)st=f.getViewport(et);else{let pe=u.getViewSubImage(d,et);st=pe.viewport,ke===0&&(e.setRenderTargetTextures(y,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(y))}let ne=N[ke];ne===void 0&&(ne=new pn,ne.layers.enable(ke),ne.viewport=new Ye,N[ke]=ne),ne.matrix.fromArray(et.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(et.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(st.x,st.y,st.width,st.height),ke===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),De===!0&&D.cameras.push(ne)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ke=u.getDepthInformation(Te[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,i.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ke=0;ke<Te.length;ke++){let et=Te[ke].camera;if(et){let st=m[et];st||(st=new eo,m[et]=st);let ne=u.getCameraImage(et);st.sourceTexture=ne}}}}for(let Te=0;Te<M.length;Te++){let De=b[Te],ce=M[Te];De!==null&&ce!==void 0&&ce.update(De,ue,c||a)}te&&te(q,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}let Ue=new Wm;Ue.setAnimationLoop(le),this.setAnimationLoop=function(q){te=q},this.dispose=function(){}}},_M=new Fe,e0=new ct;e0.set(-1,0,0,0,1,0,0,0,1);function yM(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,dd(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,y=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(e0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function MM(r,e,t,n){let i={},s={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,S){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",g));let M=S.program;n.updateUBOMapping(v,M);let b=e.render.frame;s[v.id]!==b&&(c(v),s[v.id]=b)}function l(v){let S=r.createBuffer(),y=v.__size,M=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,y,M),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],y=v.uniforms,M=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let b=0,_=y.length;b<_;b++){let w=y[b];if(Array.isArray(w))for(let C=0,T=w.length;C<T;C++)h(w[C],b,C,M);else h(w,b,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,S,y,M){if(d(v,S,y,M)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let C=0;C<_.length;C++){let T=_[C],A=x(T,!0);u(T,v.__data,w),w+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,v.__data)}}function u(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function d(v,S,y,M){let b=v.value,_=S+"_"+y;if(Array.isArray(b)){M[_]===void 0&&(M[_]=[]);let w=M[_],C=!1;for(let T=0;T<b.length;T++)f(b[T],w,T)===!0&&(C=!0);return C}return f(b,M,_)}function f(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let M=S[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,M=16;for(let _=0,w=S.length;_<w;_++){let C=Array.isArray(S[_])?S[_]:[S[_]];for(let T=0,A=C.length;T<A;T++){let N=C[T],D=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(S[_])||Array.isArray(N.value),k=y;for(let F=0,G=D.length;F<G;F++){let X=D[F],V=x(X,B),te=y%M,le=te%V.boundary,Ue=te+le;y+=le,Ue!==0&&M-Ue<V.storage&&(y+=M-Ue),F===0&&(k=y),y+=V.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((y-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let b=y%M;return b>0&&(y+=M-b),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let S=v.target;S.removeEventListener("dispose",g),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function m(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:a,update:o,dispose:m}}var SM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function bM(){return Bi===null&&(Bi=new Xr(SM,16,16,Ps,Si),Bi.name="DFG_LUT",Bi.minFilter=mn,Bi.magFilter=mn,Bi.wrapS=si,Bi.wrapT=si,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var rh=class{constructor(e={}){let{canvas:t=dm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Yn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([yc,_c,vc]),m=new Set([Yn,Mi,ia,lr,mc,gc]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,b=null,_=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,N=null,D=null,B=null,k=null;this._outputColorSpace=Lt;let W=0,F=0,G=null,X=-1,V=null,te=new Ye,le=new Ye,Ue=null,q=new se(0),ue=0,Te=t.width,De=t.height,ce=1,Ie=null,je=null,ke=new Ye(0,0,Te,De),et=new Ye(0,0,Te,De),st=!1,ne=new As,pe=new ql,fe=!1,Pe=!1,ve=new Fe,rt=new O,Ge=new Ye,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Dt(){return G===null?ce:1}let H=n;function hn(R,z){return t.getContext(R,z)}let wt,Ht,_e,sn,Qe,lt,L,E,Y,re,ie,ye,Se,j,ee,Me,Be,U,Q,ae,me,Ee,Ae;try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Re,!1),H===null){let z="webgl2";if(H=hn(z,R),H===null)throw hn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(R){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),tt("WebGLRenderer: "+R.message),R}function nt(){wt=new Dy(H),wt.init(),me=new gM(H,wt),Ht=new by(H,wt,e,me),_e=new pM(H,wt),Ht.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),D=H.createFramebuffer(),B=H.createFramebuffer(),k=H.createFramebuffer(),sn=new Oy(H),Qe=new eM,lt=new mM(H,wt,_e,Qe,Ht,me,sn),L=new Ny(T),E=new Fx(H),Ee=new My(H,E),Y=new Uy(H,E,sn,Ee),re=new By(H,Y,E,Ee,sn),U=new ky(H,Ht,lt),ee=new wy(Qe),ie=new j1(T,L,wt,Ht,Ee,ee),ye=new yM(T,Qe),Se=new nM,j=new lM(wt),Be=new yy(T,L,_e,re,p,l),Me=new fM(T,re,Ht),Ae=new MM(H,sn,Ht,_e),Q=new Sy(H,wt,sn),ae=new Fy(H,wt,sn),sn.programs=ie.programs,T.capabilities=Ht,T.extensions=wt,T.properties=Qe,T.renderLists=Se,T.shadowMap=Me,T.state=_e,T.info=sn}x!==Yn&&(C=new Hy(x,t.width,t.height,o,i,s));let oe=new Ed(T,H);this.xr=oe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=wt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=wt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(R){R===void 0||R===ce||(ce=R,this.setSize(Te,De,!1))},this.getSize=function(R){return R.set(Te,De)},this.setSize=function(R,z,J=!0){if(oe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=R,De=z,t.width=Math.floor(R*ce),t.height=Math.floor(z*ce),J===!0&&(t.style.width=R+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(Te*ce,De*ce).floor()},this.setDrawingBufferSize=function(R,z,J){Te=R,De=z,ce=J,t.width=Math.floor(R*J),t.height=Math.floor(z*J),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(x===Yn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(te)},this.getViewport=function(R){return R.copy(ke)},this.setViewport=function(R,z,J,K){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,z,J,K),_e.viewport(te.copy(ke).multiplyScalar(Dt()).round())},this.getScissor=function(R){return R.copy(et)},this.setScissor=function(R,z,J,K){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,z,J,K),_e.scissor(le.copy(et).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(R){_e.setScissorTest(st=R)},this.setOpaqueSort=function(R){Ie=R},this.setTransparentSort=function(R){je=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,J=!0){let K=0;if(R){let $=!1;if(G!==null){let be=G.texture.format;$=g.has(be)}if($){let be=G.texture.type,ze=m.has(be),we=Be.getClearColor(),Le=Be.getClearAlpha(),Ke=we.r,at=we.g,Rt=we.b;ze?(v[0]=Ke,v[1]=at,v[2]=Rt,v[3]=Le,H.clearBufferuiv(H.COLOR,0,v)):(S[0]=Ke,S[1]=at,S[2]=Rt,S[3]=Le,H.clearBufferiv(H.COLOR,0,S))}else K|=H.COLOR_BUFFER_BIT}z&&(K|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(K|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&H.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),C!==null&&C.dispose(),Be.dispose(),Se.dispose(),j.dispose(),lt.dispose(),Qe.dispose(),L.dispose(),re.dispose(),Y.dispose(),Ee.dispose(),Ae.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Pf),oe.removeEventListener("sessionend",If),Fs.stop()};function dt(R){R.preventDefault(),Ga("WebGLRenderer: Context Lost."),A=!0}function Xe(){Ga("WebGLRenderer: Context Restored."),A=!1;let R=sn.autoReset,z=Me.enabled,J=Me.autoUpdate,K=Me.needsUpdate,$=Me.type;nt(),sn.autoReset=R,Me.enabled=z,Me.autoUpdate=J,Me.needsUpdate=K,Me.type=$}function Re(R){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function gt(R){let z=R.target;z.removeEventListener("dispose",gt),un(z)}function un(R){pi(R),Qe.remove(R)}function pi(R){let z=Qe.get(R).programs;z!==void 0&&(z.forEach(function(J){ie.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,J,K,$,be){z===null&&(z=bt);let ze=$.isMesh&&$.matrixWorld.determinantAffine()<0,we=ig(R,z,J,K,$);_e.setMaterial(K,ze);let Le=J.index,Ke=1;if(K.wireframe===!0){if(Le=Y.getWireframeAttribute(J),Le===void 0)return;Ke=2}let at=J.drawRange,Rt=J.attributes.position,We=at.start*Ke,Tt=(at.start+at.count)*Ke;be!==null&&(We=Math.max(We,be.start*Ke),Tt=Math.min(Tt,(be.start+be.count)*Ke)),Le!==null?(We=Math.max(We,0),Tt=Math.min(Tt,Le.count)):Rt!=null&&(We=Math.max(We,0),Tt=Math.min(Tt,Rt.count));let rn=Tt-We;if(rn<0||rn===1/0)return;Ee.setup($,K,we,J,Le);let qt,Vt=Q;if(Le!==null&&(qt=E.get(Le),Vt=ae,Vt.setIndex(qt)),$.isMesh)K.wireframe===!0?(_e.setLineWidth(K.wireframeLinewidth*Dt()),Vt.setMode(H.LINES)):Vt.setMode(H.TRIANGLES);else if($.isLine){let An=K.linewidth;An===void 0&&(An=1),_e.setLineWidth(An*Dt()),$.isLineSegments?Vt.setMode(H.LINES):$.isLineLoop?Vt.setMode(H.LINE_LOOP):Vt.setMode(H.LINE_STRIP)}else $.isPoints?Vt.setMode(H.POINTS):$.isSprite&&Vt.setMode(H.TRIANGLES);if($.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Vt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let An=$._multiDrawStarts,He=$._multiDrawCounts,Un=$._multiDrawCount,Ut=Le?E.get(Le).bytesPerElement:1,Os=Qe.get(K).currentProgram.getUniforms();for(let Rn=0;Rn<Un;Rn++)Os.setValue(H,"_gl_DrawID",Rn),Vt.render(An[Rn]/Ut,He[Rn])}else if($.isInstancedMesh)Vt.renderInstances(We,rn,$.count);else if(J.isInstancedBufferGeometry){let An=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,He=Math.min(J.instanceCount,An);Vt.renderInstances(We,rn,He)}else Vt.render(We,rn)};function Cf(R,z,J,K){N!==null&&R.isNodeMaterial&&N.setObject(K,R),fe===!0&&ee.setState(R,J,!1),R.transparent===!0&&R.side===yt&&R.forceSinglePass===!1?(R.side=_n,R.needsUpdate=!0,Ea(R,z,K),R.side=ci,R.needsUpdate=!0,Ea(R,z,K),R.side=yt):Ea(R,z,K)}this.compile=function(R,z,J=null){J===null&&(J=R),N!==null&&N.renderStart(R,z,J),b=j.get(J),b.init(z),w.push(b),J.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),R!==J&&R.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),Pe=this.localClippingEnabled,fe=ee.init(this.clippingPlanes,Pe),fe===!0&&ee.setGlobalState(this.clippingPlanes,z),N!==null&&Me.render(b.state.shadowsArray,J,z);let K=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let be=$.material;if(be)if(Array.isArray(be))for(let ze=0;ze<be.length;ze++){let we=be[ze];Cf(we,J,z,$),K.add(we)}else Cf(be,J,z,$),K.add(be)}),b=w.pop(),N!==null&&N.renderEnd(),K},this.compileAsync=function(R,z,J=null){let K=this.compile(R,z,J);return new Promise($=>{function be(){if(K.forEach(function(ze){let Le=Qe.get(ze).currentProgram;(Le===void 0||Le.isReady())&&K.delete(ze)}),K.size===0){$(R);return}setTimeout(be,10)}wt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Xh=null;function tg(R){Xh&&Xh(R)}function Pf(){Fs.stop()}function If(){Fs.start()}let Fs=new Wm;Fs.setAnimationLoop(tg),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(R){Xh=R,oe.setAnimationLoop(R),R===null?Fs.stop():Fs.start()},oe.addEventListener("sessionstart",Pf),oe.addEventListener("sessionend",If),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;N!==null&&N.renderStart(R,z);let J=oe.enabled===!0&&oe.isPresenting===!0,K=C!==null&&(G===null||J)&&C.begin(T,G);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(z),z=oe.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,z,G),b=j.get(R,w.length),b.init(z),b.state.textureUnits=lt.getTextureUnits(),w.push(b),ve.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?pe.setFromArrayCamera(z):ne.setFromProjectionMatrix(ve,ri,z.reversedDepth),Pe=this.localClippingEnabled,fe=ee.init(this.clippingPlanes,Pe),M=Se.get(R,_.length),M.init(),_.push(M),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let ze=T.xr.getDepthSensingMesh();ze!==null&&qh(ze,z,-1/0,T.sortObjects)}qh(R,z,0,T.sortObjects),M.finish(),N!==null&&N.updateLights(b.state.lightsArray),T.sortObjects===!0&&M.sort(Ie,je),At=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,At&&Be.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ee.beginShadows();let $=b.state.shadowsArray;if(Me.render($,R,z),fe===!0&&ee.endShadows(),(K&&C.hasRenderPass())===!1){let ze=M.opaque,we=M.transmissive;if(b.setupLights(),z.isArrayCamera){let Le=z.cameras;if(we.length>0)for(let Ke=0,at=Le.length;Ke<at;Ke++){let Rt=Le[Ke];Nf(ze,we,R,Rt)}At&&Be.render(R);for(let Ke=0,at=Le.length;Ke<at;Ke++){let Rt=Le[Ke];Lf(M,R,Rt,Rt.viewport)}}else we.length>0&&Nf(ze,we,R,z),At&&Be.render(R),Lf(M,R,z)}G!==null&&F===0&&(lt.updateMultisampleRenderTarget(G),lt.updateRenderTargetMipmap(G)),K&&C.end(T),R.isScene===!0&&R.onAfterRender(T,R,z),Ee.resetDefaultState(),X=-1,V=null,w.pop(),w.length>0?(b=w[w.length-1],lt.setTextureUnits(b.state.textureUnits),fe===!0&&ee.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,N!==null&&N.renderEnd()};function qh(R,z,J,K){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let ze=z.isArrayCamera?pe:ne;if(!R.frustumCulled||R.intersectsFrustum(ze)){K&&Ge.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ve);let we=re.update(R),Le=R.material;Le.visible&&M.push(R,we,Le,J,Ge.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let ze=z.isArrayCamera?pe:ne;if(!R.frustumCulled||R.intersectsFrustum(ze)){let we=re.update(R),Le=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ge.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ge.copy(we.boundingSphere.center)),Ge.applyMatrix4(R.matrixWorld).applyMatrix4(ve)),Array.isArray(Le)){let Ke=we.groups;for(let at=0,Rt=Ke.length;at<Rt;at++){let We=Ke[at],Tt=Le[We.materialIndex];Tt&&Tt.visible&&M.push(R,we,Tt,J,Ge.z,We,z)}}else Le.visible&&M.push(R,we,Le,J,Ge.z,null,z)}}}let be=R.children;for(let ze=0,we=be.length;ze<we;ze++)qh(be[ze],z,J,K)}function Lf(R,z,J,K){let{opaque:$,transmissive:be,transparent:ze}=R;b.setupLightsView(J),fe===!0&&ee.setGlobalState(T.clippingPlanes,J),K&&_e.viewport(te.copy(K)),$.length>0&&el($,z,J),be.length>0&&el(be,z,J),ze.length>0&&el(ze,z,J),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Nf(R,z,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let We=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new Qn(1,1,{generateMipmaps:!0,type:We?Si:Yn,minFilter:Oi,samples:Math.max(4,Ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let be=b.state.transmissionRenderTarget[K.id],ze=K.viewport||te;be.setSize(ze.z*T.transmissionResolutionScale,ze.w*T.transmissionResolutionScale);let we=T.getRenderTarget(),Le=T.getActiveCubeFace(),Ke=T.getActiveMipmapLevel();T.setRenderTarget(be),T.getClearColor(q),ue=T.getClearAlpha(),ue<1&&T.setClearColor(16777215,.5),T.clear(),At&&Be.render(J);let at=T.toneMapping;T.toneMapping=Fi;let Rt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),fe===!0&&ee.setGlobalState(T.clippingPlanes,K),el(R,J,K),lt.updateMultisampleRenderTarget(be),lt.updateRenderTargetMipmap(be),wt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Tt=0,rn=z.length;Tt<rn;Tt++){let qt=z[Tt],{object:Vt,geometry:An,material:He,group:Un}=qt;if(He.side===yt&&Vt.layers.test(K.layers)){let Ut=He.side;He.side=_n,He.needsUpdate=!0,Df(Vt,J,K,An,He,Un),He.side=Ut,He.needsUpdate=!0,We=!0}}We===!0&&(lt.updateMultisampleRenderTarget(be),lt.updateRenderTargetMipmap(be))}T.setRenderTarget(we,Le,Ke),T.setClearColor(q,ue),Rt!==void 0&&(K.viewport=Rt),T.toneMapping=at}function el(R,z,J){let K=z.isScene===!0?z.overrideMaterial:null;for(let $=0,be=R.length;$<be;$++){let ze=R[$],{object:we,geometry:Le,group:Ke}=ze,at=ze.material;at.allowOverride===!0&&K!==null&&(at=K),we.layers.test(J.layers)&&Df(we,z,J,Le,at,Ke)}}function Df(R,z,J,K,$,be){N!==null&&$.isNodeMaterial&&N.setObject(R,$),R.onBeforeRender(T,z,J,K,$,be),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(T,z,J,K,R,be),$.transparent===!0&&$.side===yt&&$.forceSinglePass===!1?($.side=_n,$.needsUpdate=!0,T.renderBufferDirect(J,z,K,$,R,be),$.side=ci,$.needsUpdate=!0,T.renderBufferDirect(J,z,K,$,R,be),$.side=yt):T.renderBufferDirect(J,z,K,$,R,be),R.onAfterRender(T,z,J,K,$,be)}function Uf(R){let z=0;for(let J of R)J.texture!==null&&z++;return z}function Ea(R,z,J){z.isScene!==!0&&(z=bt);let K=Qe.get(R),$=b.state.lights,be=b.state.shadowsArray,ze=$.state.version,we=ie.getParameters(R,$.state,be,z,J,b.state.lightProbeGridArray),Le=ie.getProgramCacheKey(we),Ke=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,K.fog=z.fog;let at=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=L.get(R.envMap||K.environment,at),K.envMapRotation=K.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Ke===void 0&&(R.addEventListener("dispose",gt),Ke=new Map,K.programs=Ke,K.programVariants=new Map);let Rt=Ke.get(Le);if(Rt!==void 0){if(K.currentProgram===Rt&&K.lightsStateVersion===ze)return Of(R,we),Rt}else we.uniforms=ie.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,J,we),R.onBeforeCompile(we,T),Rt=ie.acquireProgram(we,Le),Ke.set(Le,Rt),K.uniforms=we.uniforms;let We=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=ee.uniform),Of(R,we),K.needsLights=rg(R),K.lightsStateVersion=ze,K.needsLights&&(We.ambientLightColor.value=$.state.ambient,We.sunLights.value=$.state.sun,We.sunLightShadows.value=$.state.sunShadow,We.directionalLights.value=$.state.directional,We.directionalLightShadows.value=$.state.directionalShadow,We.spotLights.value=$.state.spot,We.spotLightShadows.value=$.state.spotShadow,We.rectAreaLights.value=$.state.rectArea,We.ltc_1.value=$.state.rectAreaLTC1,We.ltc_2.value=$.state.rectAreaLTC2,We.pointLights.value=$.state.point,We.pointLightShadows.value=$.state.pointShadow,We.hemisphereLights.value=$.state.hemi,We.sunShadowMatrix.value=$.state.sunShadowMatrix,We.sunShadowCascade.value=$.state.sunShadowCascade,We.directionalShadowMatrix.value=$.state.directionalShadowMatrix,We.spotLightMatrix.value=$.state.spotLightMatrix,We.spotLightMap.value=$.state.spotLightMap,We.pointShadowMatrix.value=$.state.pointShadowMatrix),K.numLightProbeGrids=Uf(b.state.lightProbeGridArray),K.currentProgram=Rt,K.uniformsList=null,Rt}function ng(R,z,J,K,$){let be=Qe.get(R),ze=be.currentProgram.id+","+K+","+$,we=be.programVariants.get(ze);return we===void 0?(we=Ea(R,z,J),be.programVariants.set(ze,we)):(be.currentProgram=we,be.uniformsList=null,be.outputColorSpace=K,be.toneMapping=$),we}function Ff(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=oa.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Of(R,z){let J=Qe.get(R);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function ig(R,z,J,K,$){z.isScene!==!0&&(z=bt),lt.resetTextureUnits();let be=z.fog,ze=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?z.environment:null,we=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:_t.workingColorSpace,Le=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ke=L.get(K.envMap||ze,Le),at=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Rt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),We=!!J.morphAttributes.position,Tt=!!J.morphAttributes.normal,rn=!!J.morphAttributes.color,qt=Fi;K.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(qt=T.toneMapping);let Vt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,An=Vt!==void 0?Vt.length:0,He=Qe.get(K),Un=b.state.lights;if(fe===!0&&(Pe===!0||R!==V)){let Kt=R===V&&K.id===X;ee.setState(K,R,Kt)}let Ut=!1,Os=!1;K.version===He.__version?He.needsLights&&He.lightsStateVersion!==Un.state.version||$.isBatchedMesh&&He.batching===!1||!$.isBatchedMesh&&He.batching===!0||$.isBatchedMesh&&He.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&He.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&He.instancing===!1||!$.isInstancedMesh&&He.instancing===!0||$.isSkinnedMesh&&He.skinning===!1||!$.isSkinnedMesh&&He.skinning===!0||$.isInstancedMesh&&He.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&He.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&He.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&He.instancingMorph===!1&&$.morphTexture!==null||He.envMap!==Ke||K.fog===!0&&He.fog!==be||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ee.numPlanes||He.numIntersection!==ee.numIntersection)||He.vertexAlphas!==at||He.vertexTangents!==Rt||He.morphTargets!==We||He.morphNormals!==Tt||He.morphColors!==rn||He.morphTargetsCount!==An||He.numLightProbeGrids!==Uf(b.state.lightProbeGridArray)?Ut=!0:(He.outputColorSpace!==we||He.toneMapping!==qt)&&(Os=!0):(Ut=!0,He.__version=K.version);let Rn=He.currentProgram;(Ut===!0||Os===!0)&&(Rn=Os===!0?ng(K,z,$,we,qt):Ea(K,z,$),N&&K.isNodeMaterial&&N.onUpdateProgram(K,Rn,He));let tl=!1,Ms=!1,ks=!1,It=Rn.getUniforms(),bn=He.uniforms;if(_e.useProgram(Rn.program)&&(tl=!0,Ms=!0,ks=!0),K.id!==X&&(X=K.id,Ms=!0),tl||V!==R){_e.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),It.setValue(H,"projectionMatrix",R.projectionMatrix),It.setValue(H,"viewMatrix",R.matrixWorldInverse);let fn=It.map.cameraPosition;fn!==void 0&&fn.setValue(H,rt.setFromMatrixPosition(R.matrixWorld)),Ht.logarithmicDepthBuffer&&It.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&It.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,Ms=!0,ks=!0)}if(He.needsLights&&(Un.state.sunShadowMap.length>0&&It.setValue(H,"sunShadowMap",Un.state.sunShadowMap,lt),Un.state.directionalShadowMap.length>0&&It.setValue(H,"directionalShadowMap",Un.state.directionalShadowMap,lt),Un.state.spotShadowMap.length>0&&It.setValue(H,"spotShadowMap",Un.state.spotShadowMap,lt),Un.state.pointShadowMap.length>0&&It.setValue(H,"pointShadowMap",Un.state.pointShadowMap,lt)),$.isSkinnedMesh){It.setOptional(H,$,"bindMatrix"),It.setOptional(H,$,"bindMatrixInverse");let Kt=$.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),It.setValue(H,"boneTexture",Kt.boneTexture,lt))}$.isBatchedMesh&&(It.setOptional(H,$,"batchingTexture"),It.setValue(H,"batchingTexture",$._matricesTexture,lt),It.setOptional(H,$,"batchingIdTexture"),It.setValue(H,"batchingIdTexture",$._indirectTexture,lt),It.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&It.setValue(H,"batchingColorTexture",$._colorsTexture,lt));let mi=J.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&U.update($,J,Rn),(Ms||He.receiveShadow!==$.receiveShadow)&&(He.receiveShadow=$.receiveShadow,It.setValue(H,"receiveShadow",$.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&z.environment!==null&&(bn.envMapIntensity.value=z.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=bM()),Ms){if(It.setValue(H,"toneMappingExposure",T.toneMappingExposure),He.needsLights&&sg(bn,ks),be&&K.fog===!0&&ye.refreshFogUniforms(bn,be),ye.refreshMaterialUniforms(bn,K,ce,De,b.state.transmissionRenderTarget[R.id]),He.needsLights&&He.numLightProbeGrids>0){let Kt=y,fn=0;for(let Ti of b.state.lightProbeGridArray)Ti.texture!==null&&(Kt.textures[fn]=Ti.texture,Kt.min[fn]=Ti.boundingBox.min,Kt.max[fn]=Ti.boundingBox.max,Kt.resolution[fn]=Ti.resolution,Kt.intensity[fn]=Ti.intensity,fn++);for(let Ti in Kt)Kt[Ti].length=fn;bn.probesSH.value=Kt.textures,bn.probesMin.value=Kt.min,bn.probesMax.value=Kt.max,bn.probesResolution.value=Kt.resolution,bn.probesIntensity.value=Kt.intensity}oa.upload(H,Ff(He),bn,lt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(oa.upload(H,Ff(He),bn,lt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&It.setValue(H,"center",$.center),It.setValue(H,"modelViewMatrix",$.modelViewMatrix),It.setValue(H,"normalMatrix",$.normalMatrix),It.setValue(H,"modelMatrix",$.matrixWorld),K.uniformsGroups!==void 0){let Kt=K.uniformsGroups;for(let fn=0,Ti=Kt.length;fn<Ti;fn++){let Bf=Kt[fn];Ae.update(Bf,Rn),Ae.bind(Bf,Rn)}}return Rn}function sg(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function rg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,z,J){let K=Qe.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Qe.get(R.texture).__webglTexture=z,Qe.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let J=Qe.get(R);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,J=0){G=R,W=z,F=J;let K=null,$=!1,be=!1;if(R){let we=Qe.get(R);if(we.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(H.FRAMEBUFFER,we.__webglFramebuffer),te.copy(R.viewport),le.copy(R.scissor),Ue=R.scissorTest,_e.viewport(te),_e.scissor(le),_e.setScissorTest(Ue),X=-1;return}else if(we.__webglFramebuffer===void 0)lt.setupRenderTarget(R);else if(we.__hasExternalTextures)lt.rebindTextures(R,Qe.get(R.texture).__webglTexture,Qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let at=R.depthTexture;if(we.__boundDepthTexture!==at){if(at!==null&&Qe.has(at)&&(R.width!==at.image.width||R.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(R)}}let Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(be=!0);let Ke=Qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[z])?K=Ke[z][J]:K=Ke[z],$=!0):R.samples>0&&lt.useMultisampledRTT(R)===!1?K=Qe.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?K=Ke[J]:K=Ke,te.copy(R.viewport),le.copy(R.scissor),Ue=R.scissorTest}else te.copy(ke).multiplyScalar(ce).round(),le.copy(et).multiplyScalar(ce).round(),Ue=st;if(J!==0&&(K=D),_e.bindFramebuffer(H.FRAMEBUFFER,K)&&_e.drawBuffers(R,K),_e.viewport(te),_e.scissor(le),_e.setScissorTest(Ue),$){let we=Qe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,we.__webglTexture,J)}else if(be){let we=z;for(let Le=0;Le<R.textures.length;Le++){let Ke=Qe.get(R.textures[Le]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Le,Ke.__webglTexture,J,we)}}else if(R!==null&&J!==0){let we=Qe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,we.__webglTexture,J)}X=-1};function kf(R){let z=Qe.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Ht.textureFormatReadable(R.format),z.__typeReadable=Ht.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,J,K,$,be,ze,we=0){if(!(R&&R.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ke=_e.getBoundFramebuffer(H.READ_FRAMEBUFFER);_e.bindFramebuffer(H.READ_FRAMEBUFFER,Le);try{let at=R.textures[we],Rt=at.format,We=at.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let Tt=kf(at);if(Tt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-K&&J>=0&&J<=R.height-$&&H.readPixels(z,J,K,$,me.convert(Rt),me.convert(We),be)}finally{_e.bindFramebuffer(H.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(R,z,J,K,$,be,ze,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze]),Array.isArray(Le)&&(Le=Le[0]),Le)if(z>=0&&z<=R.width-K&&J>=0&&J<=R.height-$){let Ke=_e.getBoundFramebuffer(H.READ_FRAMEBUFFER);_e.bindFramebuffer(H.READ_FRAMEBUFFER,Le);let at=R.textures[we],Rt=at.format,We=at.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let Tt=kf(at);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,rn),H.bufferData(H.PIXEL_PACK_BUFFER,be.byteLength,H.STREAM_READ),H.readPixels(z,J,K,$,me.convert(Rt),me.convert(We),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(H.READ_FRAMEBUFFER,Ke);let qt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await pm(H,qt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,rn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,be),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(rn),H.deleteSync(qt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,J=0){let K=Math.pow(2,-J),$=Math.floor(R.image.width*K),be=Math.floor(R.image.height*K),ze=z!==null?z.x:0,we=z!==null?z.y:0;lt.setTexture2D(R,0),_e.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,ze,we,$,be),_e.unbindTexture()},this.copyTextureToTexture=function(R,z,J=null,K=null,$=0,be=0){let ze,we,Le,Ke,at,Rt,We,Tt,rn,qt=R.isCompressedTexture?R.mipmaps[be]:R.image;if(J!==null)ze=J.max.x-J.min.x,we=J.max.y-J.min.y,Le=J.isBox3?J.max.z-J.min.z:1,Ke=J.min.x,at=J.min.y,Rt=J.isBox3?J.min.z:0;else{let It=Math.pow(2,-$);ze=Math.floor(R.width*It),we=Math.floor(R.height*It),R.isDataArrayTexture?Le=qt.depth:R.isData3DTexture?Le=Math.floor(qt.depth*It):Le=1,Ke=0,at=0,Rt=0}K!==null?(We=K.x,Tt=K.y,rn=K.z):(We=0,Tt=0,rn=0);let Vt=me.convert(z.format),An=me.convert(z.type),He;z.isData3DTexture?(lt.setTexture3D(z,0),He=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(lt.setTexture2DArray(z,0),He=H.TEXTURE_2D_ARRAY):(lt.setTexture2D(z,0),He=H.TEXTURE_2D),_e.activeTexture(H.TEXTURE0),_e.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),_e.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_e.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let Un=_e.getParameter(H.UNPACK_ROW_LENGTH),Ut=_e.getParameter(H.UNPACK_IMAGE_HEIGHT),Os=_e.getParameter(H.UNPACK_SKIP_PIXELS),Rn=_e.getParameter(H.UNPACK_SKIP_ROWS),tl=_e.getParameter(H.UNPACK_SKIP_IMAGES);_e.pixelStorei(H.UNPACK_ROW_LENGTH,qt.width),_e.pixelStorei(H.UNPACK_IMAGE_HEIGHT,qt.height),_e.pixelStorei(H.UNPACK_SKIP_PIXELS,Ke),_e.pixelStorei(H.UNPACK_SKIP_ROWS,at),_e.pixelStorei(H.UNPACK_SKIP_IMAGES,Rt);let Ms=R.isDataArrayTexture||R.isData3DTexture,ks=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let It=Qe.get(R),bn=Qe.get(z),mi=Qe.get(It.__renderTarget),Kt=Qe.get(bn.__renderTarget);_e.bindFramebuffer(H.READ_FRAMEBUFFER,mi.__webglFramebuffer),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let fn=0;fn<Le;fn++)Ms&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Qe.get(R).__webglTexture,$,Rt+fn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Qe.get(z).__webglTexture,be,rn+fn)),H.blitFramebuffer(Ke,at,Ke+ze,at+we,We,Tt,We+ze,Tt+we,H.DEPTH_BUFFER_BIT,H.NEAREST);_e.bindFramebuffer(H.READ_FRAMEBUFFER,null),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Qe.has(R)){let It=Qe.get(R),bn=Qe.get(z);_e.bindFramebuffer(H.READ_FRAMEBUFFER,B),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let mi=0;mi<Le;mi++)Ms?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.__webglTexture,$,Rt+mi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,It.__webglTexture,$),ks?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,bn.__webglTexture,be,rn+mi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bn.__webglTexture,be),$!==0?H.blitFramebuffer(Ke,at,Ke+ze,at+we,We,Tt,We+ze,Tt+we,H.COLOR_BUFFER_BIT,H.NEAREST):ks?H.copyTexSubImage3D(He,be,We,Tt,rn+mi,Ke,at,ze,we):H.copyTexSubImage2D(He,be,We,Tt,Ke,at,ze,we);_e.bindFramebuffer(H.READ_FRAMEBUFFER,null),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ks?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(He,be,We,Tt,rn,ze,we,Le,Vt,An,qt.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(He,be,We,Tt,rn,qt.width,qt.height,Le,Vt,qt.data):H.texSubImage3D(He,be,We,Tt,rn,ze,we,Le,Vt,An,qt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,be,We,Tt,ze,we,Vt,An,qt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,be,We,Tt,qt.width,qt.height,Vt,qt.data):H.texSubImage2D(H.TEXTURE_2D,be,We,Tt,ze,we,Vt,An,qt);_e.pixelStorei(H.UNPACK_ROW_LENGTH,Un),_e.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ut),_e.pixelStorei(H.UNPACK_SKIP_PIXELS,Os),_e.pixelStorei(H.UNPACK_SKIP_ROWS,Rn),_e.pixelStorei(H.UNPACK_SKIP_IMAGES,tl),be===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(He),_e.unbindTexture()},this.initRenderTarget=function(R){Qe.get(R).__webglFramebuffer===void 0&&lt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?lt.setTextureCube(R,0):R.isData3DTexture?lt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?lt.setTexture2DArray(R,0):lt.setTexture2D(R,0),_e.unbindTexture()},this.resetState=function(){W=0,F=0,G=null,_e.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var P=O,Mt=kn,de=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),ht=(r,e,t)=>r+(e-r)*t,Ze=(r,e,t)=>{let n=de((t-r)/(e-r));return n*n*(3-2*n)},mt=(r,e)=>1-Math.exp(-r*e),I=(r=1,e)=>e===void 0?Math.random()*r:r+Math.random()*(e-r),ge=(r=new P)=>{let e=I(-1,1),t=I(Math.PI*2),n=Math.sqrt(1-e*e);return r.set(n*Math.cos(t),e,n*Math.sin(t))},Pt=15,t0=r=>Array.from({length:r},()=>new Ye(0,-100,0,0)),it={uTime:{value:0},uLP:{value:t0(4)},uLC:{value:Array.from({length:4},()=>new P)},uF:{value:t0(4)},uS:{value:new Ye(0,-100,0,0)},uVoid:{value:new Ye(0,0,0,0)},uVT:{value:0},uSA:{value:0}},ha=0;function n0(){ha=0;for(let r=0;r<4;r++)it.uLC.value[r].set(0,0,0),it.uF.value[r].set(0,-100,0,0)}function Bt(r,e,t,n,i){ha>3||(it.uLP.value[ha].set(r.x,r.y,r.z,n),it.uLC.value[ha].set(e.r**2*t,e.g**2*t,e.b**2*t),it.uF.value[ha].set(r.x,r.y,r.z,i),ha++)}var Hi=`
uniform vec4 uLP[4]; uniform vec3 uLC[4];
vec3 energyLight(vec3 wp, vec3 n){
  vec3 c = vec3(0.);
  for(int i=0;i<4;i++){
    vec3 d = uLP[i].xyz - wp; float l = length(d);
    float a = clamp(1. - l / max(uLP[i].w,.001), 0., 1.);
    c += uLC[i] * a * a * (.35 + .65 * max(dot(n, d/max(l,.001)), 0.));
  }
  return c;
}`,an=`
float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`,fs=new P(.45,.8,.4).normalize();function s0(r){let e=new Oe(new Xn(400,32,20),new pt({side:_n,depthWrite:!1,uniforms:{uTime:it.uTime,uSun:{value:fs}},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; uniform float uTime; uniform vec3 uSun; ${an}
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
    }`}));e.renderOrder=-10;let t=new Et;r.add(t),e.frustumCulled=!1,t.add(e);let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d");i.fillStyle="#4b9a35",i.fillRect(0,0,512,512);for(let m=0;m<9e3;m++){i.fillStyle=`hsla(${I(88,122)},${I(42,62)}%,${I(24,46)}%,.35)`;let v=I(1,7),S=I(512),y=I(512);for(let M of[-512,0,512])for(let b of[-512,0,512])S+M<-8||S+M>520||y+b<-8||y+b>520||(i.beginPath(),i.ellipse(S+M,y+b,v,v*.5,m,0,7),i.fill())}let s=new li(n);s.colorSpace=Lt,s.wrapS=s.wrapT=oi,s.anisotropy=8;let a={value:[new Ye,new Ye]},o="uniform vec4 uCut[2]; float trench(vec2 p){ vec2 a=uCut[0].xy,b=uCut[0].zw-a; float t=clamp(dot(p-a,b)/max(dot(b,b),.001),0.,1.); return uCut[1].y*(1.-smoothstep(uCut[1].x*.86,uCut[1].x,length(p-a-b*t))); }",l={value:[0,1,2,3].map(()=>new Ye(0,0,0,0))},c=new Oe(new vn(Pt*2,Pt*2).rotateX(-Math.PI/2),new pt({uniforms:{...it,map:{value:s},uB:l,uCut:a},vertexShader:"varying vec3 vW; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:`varying vec3 vW; uniform sampler2D map; uniform vec4 uB[4]; uniform vec4 uS; uniform float uSA; ${Hi} ${o}
    void main(){ vec3 c=texture2D(map,vW.xz*.22).rgb*.8+texture2D(map,vW.zx*.037).rgb*.3;
      for(int i=0;i<4;i++) c*=1.-uB[i].w*(1.-smoothstep(.15,1.,length(vW.xz-uB[i].xy)/max(uB[i].z,.01)));
      float cu=trench(vW.xz); c=mix(c,vec3(.13,.075,.04)*(.75+.5*c.g*2.),cu); c*=1.-.6*(smoothstep(.0,.5,cu)-smoothstep(.5,1.,cu));
      c+=(c*2.+.05)*energyLight(vW,vec3(0.,1.,0.));
      c*=1.+uSA*.7*exp(-pow((length(vW-uS.xyz)-uS.w)*2.2,2.));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));t.add(c);let h=new Oe(new xn(Pt*2,1.6,Pt*2),new Wt({color:7031343}));h.position.y=-.81,t.add(h);let u=[],d=[];for(let m=0;m<4;m++){let v=m*1.7+.3,S=Math.cos(m*2.4)*.07,y=Math.sin(m*2.4)*.07,M=u.length/3,b=Math.cos(v)*.013,_=Math.sin(v)*.013;u.push(S-b,0,y-_,S+b,0,y+_,S-b*.75,.55,y-_*.75,S+b*.75,.55,y+_*.75,S,1,y),d.push(M,M+1,M+2,M+1,M+3,M+2,M+2,M+3,M+4)}let f=1e4,p=new Di,x=new Float32Array(f*4);p.setAttribute("position",new $e(u,3)),p.setIndex(d);for(let m=0;m<f;m++)x.set([I(-Pt+.1,Pt-.1),I(-Pt+.1,Pt-.1),I(6.28),I(.07,.17)],m*4);p.setAttribute("inst",new In(x,4)),p.instanceCount=f;let g=new Oe(p,new pt({side:yt,uniforms:{...it,uB:l,uCut:a},vertexShader:`attribute vec4 inst; uniform float uTime,uSA; uniform vec4 uF[4],uS,uVoid; uniform vec4 uB[4];
    varying vec3 vC; ${Hi} ${o}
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
    }`}));return g.frustumCulled=!1,t.add(g),{blobs:l.value,cut:a.value,out:t}}function r0(r){let e=new Et,t=i0(wM),n=i0(TM);return n.visible=!1,e.add(t,n),e.position.set(3.9,0,.9),e.scale.setScalar(1.25),e.rotation.y=-.85,r.add(e),e.who=i=>{t.visible=i==="gojo",n.visible=!t.visible},e}var wM=({head:r,line:e})=>{r("Hands","#d8b46a"),e("Grip: point.  Trigger: two fingers.  Both: fist.  None: palm."),r("Cursed Energy","#9fd0ff"),e("Press X and A together. Techniques need it."),r("Lapis Blue","#58b4ff"),e("Circle both hands. Grab it with grip, throw, let go."),r("Maximum Blue","#58b4ff"),e("Keep circling until it rings, push it out with both palms,"),e("circle 5 more seconds, then swipe a hand to send it."),r("Reversal Red","#ff6a5c"),e("Hold two fingers up until it bursts."),r("Maximum Red","#ff6a5c"),e("Right after Red, hold your open palm out in front."),r("Hollow Purple","#c58bff"),e("Hold both triggers with your hands pressed together."),e("When it forms, let go, aim, and pull a trigger to flick it."),e("Or finish the dummy with Maximum Blue, then hit the"),e("floating Blue with Maximum Red."),r("Infinite Void","#b9c8ff"),e("Press B by itself. Press B again to end it early."),r("Saw","#ff6a5c"),e("Lower an arm onto the blade. To grow it back, turn on"),e("Cursed Energy, then press B and Y together."),e("Press them twice fast to heal in one second."),r("Close up","#d8b46a"),e("Hold the dummy with grip, hit it 3 times with a palm."),e("With Cursed Energy, a fist that connects has a 1 in 3"),e("chance of a Black Flash."),r("Change character","#9fd0ff"),e("Click either thumbstick.")},TM=({head:r,line:e})=>{r("Hands","#d8b46a"),e("Trigger: two fingers.  Grip: flat hand.  Both: fist."),r("Cursed Energy","#ff6a5c"),e("Press X and A together. Slashes and fire need it."),r("Dismantle","#ff6a5c"),e("Point two fingers ahead and hold them there."),r("Cleave","#ff6a5c"),e("Flick your two fingers. It cuts the way you flick,"),e("and takes off arms, legs and heads."),r("X slash","#ff6a5c"),e("Hold both grips and cross your hands in front of you."),r("World Cutting Slash","#ff6a5c"),e("Hold grip on one hand and swing it. It cuts the way you"),e("swing, through everything in front of you."),r("Grab","#ff6a5c"),e("Grip someone by the head and pull to rip it off."),e("Grip the body to hold them, then hit with a palm."),r("Flame Arrow","#ffb45e"),e("1. Hold two fingers up on one hand."),e("2. Grab those fingers with the other hand (grip)."),e("3. Smash your hands together twice."),e("4. Hold grip, pull that hand back, and let go."),r("Malevolent Shrine","#ff6a5c"),e("Hold both triggers and press your hands together."),e("Do it again to end it early."),r("Rip your heart out","#ff6a5c"),e("Hold grip for a flat hand, push it into your chest,"),e("and pull it out. Trigger crushes it, letting go drops it."),r("Punch","#d8b46a"),e("Your hits land harder than Gojo\u2019s. With Cursed Energy"),e("there is a 1 in 3 chance of a Black Flash."),r("Healing","#d8b46a"),e("Press B and Y together. 1.5 times faster than Gojo."),e("Press them twice fast to heal in one second."),r("Change character","#9fd0ff"),e("Click either thumbstick.")};function i0(r){let n=document.createElement("canvas");n.width=1024,n.height=1815;let i=n.getContext("2d");i.fillStyle="#17202b",i.fillRect(0,0,1024,1815),i.strokeStyle="#d8b46a",i.lineWidth=10,i.strokeRect(14,14,996,1787);let s=22;r({head:(x,g)=>{s+=52,i.fillStyle=g,i.font="bold 46px sans-serif",i.fillText(x,56,s)},line:x=>{s+=39,i.fillStyle="#eef3f7",i.font="34px sans-serif",i.fillText(x,56,s)}});let l=new li(n);l.colorSpace=Lt,l.anisotropy=8;let c=new Et,h=1.6,u=h*1815/1024,d=new Oe(new vn(h,u),new Wt({map:l})),f=new Wt({color:5913893}),p=new Oe(new xn(h+.06,u+.06,.04),f);p.position.z=-.025,d.position.y=p.position.y=.45+u/2,c.add(d,p);for(let x of[-.65,.65]){let g=new Oe(new xn(.07,.6,.07),f);g.position.set(x,.25,-.03),c.add(g)}return c}var l0=new Float64Array(1),a0=new Int32Array(l0.buffer);function c0(r,e=1e-4){e=Math.max(e,Number.EPSILON);let t=r.getIndex(),n=Object.values(r.attributes),i=0;for(let b of n)i+=b.itemSize;let s=n.length>0?n[0].count:0,a=t?t.count:s,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,h=new Float64Array(s*i),u=0;for(let b of n){let _=b.itemSize;for(let w=0;w<s;w++)for(let C=0;C<_;C++){let T=Math.trunc(b.getComponent(w,C)*l+c)+0;h[w*i+u+C]=T===T?T:.5}u+=_}let d=1;for(;d<s*2;)d<<=1;let f=d-1,p=new Uint32Array(d).fill(4294967295),x=new Uint32Array(s).fill(4294967295),g=new Uint32Array(s),m=new Uint32Array(a),v=0;for(let b=0;b<a;b++){let _=t?t.getX(b):b,w=x[_];if(w===4294967295){let C=_*i,T=-2128831035;for(let N=0;N<i;N++)l0[0]=h[C+N],T^=a0[0]^a0[1],T=Math.imul(T,2654435761),T^=T>>>16;T=Math.imul(T,2246822507),T^=T>>>13,T=Math.imul(T,3266489909),T^=T>>>16;let A=T&f;for(;;){let N=p[A];if(N===4294967295){g[v]=_,w=v++,p[A]=_;break}let D=N*i,B=!0;for(let k=0;k<i;k++)if(h[D+k]!==h[C+k]){B=!1;break}if(B){w=x[N];break}A=A+1&f}x[_]=w}m[b]=w}let S=g.subarray(0,v),y=new Map,M=r.clone();for(let b in r.attributes)M.setAttribute(b,o0(r.attributes[b],S,y));for(let b in r.morphAttributes)M.morphAttributes[b]=r.morphAttributes[b].map(_=>o0(_,S,y));return M.setIndex(v>65535?new Ks(m.buffer,1):new Qi(m,1)),M}function Ad(r,e){if(e===td)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===sa||e===Lo){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===sa)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function o0(r,e,t=new Map){let n=r.isInterleavedBufferAttribute,i=n?r.data:r,s=n?i.stride:r.itemSize,a=n?t.get(i):void 0;if(a===void 0){let l=new i.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let h=0;h<s;h++)l[c*s+h]=i.array[e[c]*s+h];a=n?new i.constructor(l,s,i.meshPerAttribute):new r.constructor(l,r.itemSize,r.normalized,r.meshPerAttribute),a.setUsage(i.usage),n&&t.set(i,a)}let o=n?new r.constructor(a,r.itemSize,r.offset,r.normalized):a;return o.name=r.name,n||(o.gpuType=r.gpuType),o}function h0(r){let e=new Map,t=new Map,n=r.clone();return u0(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function u0(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)u0(r.children[n],e.children[n],t)}var da=class extends Ni{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new lh(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lh(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kd(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ls.extractUrlBase(e);a=ls.resolveURL(c,this.path)}else a=ls.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Jr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===g0){try{a[St.KHR_BINARY_GLTF]=new $d(e)}catch(u){i&&i(u);return}s=JSON.parse(a[St.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new nf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case St.KHR_MATERIALS_UNLIT:a[u]=new Ld;break;case St.KHR_DRACO_MESH_COMPRESSION:a[u]=new Zd(s,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:a[u]=new Jd;break;case St.KHR_MESH_QUANTIZATION:a[u]=new Qd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function EM(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function jt(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Id=class{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new se(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],On);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new sr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new yo(h),c.distance=u;break;case"spot":c=new _o(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Ld=class{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,n){let i=[];e.color=new se(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],On),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Lt))}return Promise.all(i)}},Nd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Dd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(s,s)}return Promise.all(i)}},Ud=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Fd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Od=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},kd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new se(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Lt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Bd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},zd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new se().setRGB(s[0],s[1],s[2],On),Promise.all(i)}},Hd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new se().setRGB(s[0],s[1],s[2],On),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Lt)),Promise.all(i)}},Gd=class{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Wd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Xd=class{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},qd=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Yd=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},lh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Kd=class{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ui.TRIANGLES&&c.mode!==ui.TRIANGLE_STRIP&&c.mode!==ui.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new Fe,g=new O,m=new kn,v=new O(1,1,1),S=new es(p.geometry,p.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),S.setMatrixAt(M,x.compose(g,m,v));let y=null;for(let M in l)if(M==="_COLOR_0"){let b=l[M];S.instanceColor=new In(b.array,b.itemSize,b.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(y===null){let _=S.geometry;y=new Nt,y.name=_.name;for(let w in _.attributes)y.setAttribute(w,_.attributes[w]);for(let w in _.morphAttributes)y.morphAttributes[w]=_.morphAttributes[w];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let w of _.groups)y.addGroup(w.start,w.count,w.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),S.geometry=y}let b=l[M];y.setAttribute(M,new In(b.array,b.itemSize,b.normalized))}Zt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},g0="glTF",ko=12,d0={JSON:1313821514,BIN:5130562},$d=class{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ko),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==g0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ko,s=new DataView(e,ko),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===d0.JSON){let c=new Uint8Array(e,ko+a,o);this.content=n.decode(c)}else if(l===d0.BIN){let c=ko+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Zd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=ef[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=ef[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=ua[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},o,c,On,d)})})}},Jd=class{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Qd=class{constructor(){this.name=St.KHR_MESH_QUANTIZATION}},ch=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,v=1-g,S=m-d+u;for(let y=0;y!==o;y++){let M=a[x+y+o],b=a[x+y+l]*h,_=a[p+y+o],w=a[p+y]*h;s[y]=v*M+S*b+g*_+m*w}return s}},AM=new kn,jd=class extends ch{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return AM.fromArray(s).normalize().toArray(s),s}},ui={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ua={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},f0={9728:Yt,9729:mn,9984:na,9985:fc,9986:To,9987:Oi},p0={33071:si,33648:Fr,10497:oi},Rd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ef={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},RM={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},Cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function CM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new er({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),r.DefaultMaterial}function hr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function PM(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function IM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function LM(r){let e,t=r.extensions&&r.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pd(t.attributes):e=r.indices+":"+Pd(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Pd(r.targets[n]);return e}function Pd(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function tf(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function NM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var DM=new Fe,nf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new EM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new os(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Mo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return hr(s,o,i),Vi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(ls.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Rd[i.type],o=ua[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Ft(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Rd[i.type],c=ua[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,S=t.cache.get(v);S||(x=new c(o,m*f,i.count*f/h),S=new Vr(x,f/h),t.cache.add(v,S)),g=new Gr(S,l,d%f/h,p)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),g=new Ft(x,l,p);if(i.sparse!==void 0){let m=Rd.SCALAR,v=ua[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,M=new v(a[1],S,i.sparse.count*m),b=new c(a[2],y,i.sparse.count*l);o!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,w=M.length;_<w;_++){let C=M[_];if(g.setX(C,b[_*l]),l>=2&&g.setY(C,b[_*l+1]),l>=3&&g.setZ(C,b[_*l+2]),l>=4&&g.setW(C,b[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=f0[d.magFilter]||mn,h.minFilter=f0[d.minFilter]||Oi,h.wrapS=p0[d.wrapS]||oi,h.wrapT=p0[d.wrapT]||oi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Yt&&h.minFilter!==mn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new gn(g);m.needsUpdate=!0,f(m)}),t.load(ls.resolveURL(d,s.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Vi(d,a),d.userData.mimeType=a.mimeType||NM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[St.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Yr,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new qr,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return er}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[St.KHR_MATERIALS_UNLIT]){let u=i[St.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new se(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],On),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Lt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=yt);let h=s.alphaMode||Cd.OPAQUE;if(h===Cd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Cd.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Wt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new he(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Wt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Wt){let u=s.emissiveFactor;o.emissive=new se().setRGB(u[0],u[1],u[2],On)}return s.emissiveTexture!==void 0&&a!==Wt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Lt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Vi(u,s),t.associations.set(u,{materials:e}),s.extensions&&hr(i,u,s),u})}createUniqueName(e){let t=Gt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return m0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=LM(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[St.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=m0(new Nt,c,t),c.mode===ui.TRIANGLE_STRIP?d=d.then(f=>Ad(f,Lo)):c.mode===ui.TRIANGLE_FAN&&(d=d.then(f=>Ad(f,sa))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?CM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,v=c[f];if(g.mode===ui.TRIANGLES||g.mode===ui.TRIANGLE_STRIP||g.mode===ui.TRIANGLE_FAN||g.mode===void 0){let S=s.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&y?new ji(x,v):new Oe(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ui.LINES)m=new $a(x,v);else if(g.mode===ui.LINE_STRIP)m=new Zs(x,v);else if(g.mode===ui.LINE_LOOP)m=new Za(x,v);else if(g.mode===ui.POINTS)m=new Ja(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&IM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Vi(m,s),g.extensions&&hr(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&hr(i,u[0],s),u[0];let d=new Et;s.extensions&&hr(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(Qc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ir(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Fe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ka(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let S=0,y=d.length;S<y;S++){let M=d[S],b=f[S],_=p[S],w=x[S],C=g[S];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let T=n._createAnimationTracks(M,b,_,w,C);if(T)for(let A=0;A<T.length;A++)m.push(T[A])}let v=new go(s,void 0,m);return Vi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,DM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new O().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Wr:c.length>1?h=new Et:c.length===1?h=c[0]:h=new Zt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Vi(h,s),s.extensions&&hr(n,h,s),s.matrix!==void 0){let u=new Fe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Et;n.name&&(s.name=i.createUniqueName(n.name)),Vi(s,n),n.extensions&&hr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?s.add(h0(d)):s.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof zn||d instanceof gn)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Is[s.path]===Is.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Is[s.path]){case Is.weights:h=ss;break;case Is.rotation:h=rs;break;case Is.translation:case Is.scale:h=Rs;break;default:n.itemSize===1?h=ss:h=Rs;break}let u=i.interpolation!==void 0?RM[i.interpolation]:qs,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+Is[s.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=tf(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof rs?jd:ch;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function UM(r,e,t){let n=e.attributes,i=new jn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),o.normalized){let h=tf(ua[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new O,l=new O;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=tf(ua[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Wn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function m0(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=ef[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return _t.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),Vi(r,e),UM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?PM(r,e.targets,t):r})}var FM=.085,hh=-4.5,OM=`
#include <common>
#include <skinning_pars_vertex>
uniform float uTime,uMirrorX,uFlutter,uLift; uniform vec3 uSwing; uniform vec4 uF[4];
attribute float cloth,arm,skinp; attribute vec3 soft; uniform vec4 uArm[2]; varying vec2 vUv; varying vec3 vN,vW,vP; varying vec2 vA;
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
  float k=cloth; float ta=abs(arm); if(ta>.001){ vec4 A=arm>0.?uArm[1]:uArm[0]; if(A.w>.5&&A.y<8.) k*=smoothstep(.0,.16,abs(ta-A.y)); } // the edge of a wound stays put
  float r=sin(position.y*24.+position.x*17.+uTime*3.1)*.5+sin(position.z*31.-position.y*13.-uTime*(4.3+uFlutter*16.))*.5;
  w+=sn*r*k*(.007+uFlutter*.022)+uSwing*k;
  w.y+=uLift*k*(.05+.035*sin(uTime*21.+position.x*25.+position.z*19.));
  w+=sn*k*uLift*.05;
  for(int i=0;i<4;i++){ vec3 d=uF[i].xyz-w; float l=length(d);
    w+=d/max(l,.05)*clamp(uF[i].w*exp(-l*.9)*.09,-.09,.09)*k*(.75+.25*sin(uTime*24.+l*20.)); }
  vW=w; vN=n; vUv=uv;
  if(uMirrorX>-90.){ w.x=2.*uMirrorX-w.x; }
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,kM="uniform float uMirrorX; attribute float arm,skinp; varying vec2 vUv; varying vec3 vN,vW,vP; varying vec2 vA; void main(){ vA=vec2(arm,skinp); vP=position; vUv=uv; vN=mat3(modelMatrix)*normal; vec3 w=(modelMatrix*vec4(position,1.)).xyz; vW=w; if(uMirrorX>-90.) w.x=2.*uMirrorX-w.x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",BM=`
uniform sampler2D map,shade; uniform vec3 uSun,uCam,uAura,uTone; uniform float uMirrorX,uKeep,uVT,uHoleG; uniform vec4 uHole; uniform vec4 uArm[2],uVoid,uWound[16],uWoundD[16]; varying vec2 vUv; varying vec3 vN,vW,vP; varying vec2 vA; ${Hi} ${an}
void main(){
  // arms can be missing past a point: uArm = skin edge, cloth edge, glow of regrowth, on + bloodstain
  float ta=abs(vA.x),grow=0.,wet=0.;
  if(uKeep>0.){ if(ta<uKeep) discard; wet=exp(-(ta-uKeep)*30.); }
  else if(ta>.001){ vec4 A=vA.x>0.?uArm[1]:uArm[0]; if(A.w>.5){ float e=(vA.y>.5?A.x:A.y)+(n3(vP*150.)-.5)*(.003+A.z*.02)-ta; if(e<0.) discard; grow=exp(-e*42.)*A.z; wet=exp(-e*26.)*(A.w-1.); } }
  vec3 n=normalize(vN); vec3 cam=uCam; if(uMirrorX>-90.) cam.x=2.*uMirrorX-cam.x;
  vec3 v=normalize(cam-vW); if(dot(n,v)<0.) n=-n;
  float l=smoothstep(.02,.12,dot(n,uSun));
  vec3 c=mix(texture2D(shade,vUv).rgb*vec3(.86,.9,1.05),texture2D(map,vUv).rgb,l);
  #ifdef HOLE
  if(uHole.w>.001&&vP.z<uHole.z){ vec2 h=vP.xy-uHole.xy; float t=atan(h.y,h.x), q=length(h)-uHole.w*(1.+.10*sin(t*5.+3.1)+.07*sin(t*9.+1.)+.05*sin(t*17.)); if(q<0.) discard; wet=max(wet,exp(-q*38.)*.75); wet=max(wet,exp(-abs(h.x+.006*sin(vP.y*60.))*70.)*smoothstep(0.,-.02,h.y)*smoothstep(-.30,-.05,h.y)*.62*smoothstep(.02,.05,uHole.w)); grow+=exp(-q*60.)*uHoleG; }
  #endif
  #ifdef WOUNDS
  // slashes: a dark red slit with a raw edge, closing under blue light as it heals
  for(int i=0;i<16;i++){ float w=uWoundD[i].w; if(w<=0.) continue; vec3 q=vP-uWound[i].xyz; if(dot(q,q)>.05) continue; vec3 d=uWoundD[i].xyz; float x=dot(q,d); vec3 s=q-d*x; float y=length(s)*(1.+.25*sin(x*140.)), L=uWound[i].w, k=1.-abs(x)/L; if(k<=0.) continue; float e=.0088*sqrt(k)*min(w,1.)-y;
    c=mix(c,vec3(.85,.62,.55),smoothstep(-.0028,-.0012,e)*.6); c=mix(c,vec3(.50,.004,.014)*(.6+.4*l),smoothstep(-.0015,.0005,e)); c=mix(c,vec3(.13,.0,.006),smoothstep(.003,.006,e)); grow+=(1.-min(w,1.))*smoothstep(-.02,.0,e)*.9*step(.02,w); }
  #endif
  if(wet>.01) c=mix(c,vec3(.30,.004,.012)*(.6+.4*l),smoothstep(.3,.5,wet+(n3(vP*70.)-.5)*.5));
  float rim=pow(1.-max(dot(n,v),0.),3.); float vd=uVoid.w*step(length(vW.xz-uVoid.xy),uVoid.z); c*=mix(vec3(1.),mix(vec3(.62,.66,1.),vec3(.86,.60,.58),uVT),vd); c+=mix(vec3(.45,.6,1.),vec3(1.4,.22,.16),uVT)*rim*vd*.55;
  c+=vec3(.55,.7,.9)*rim*.16*(.4+l);
  vec3 e=energyLight(vW,n); c+=(c*1.6+.09)*e+e*rim*.5+uAura*rim+(uTone*1.5+vec3(.7)*grow)*grow;
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;function zM(r,e,t,n){let i=Math.abs(e);if(/Top/.test(r)){let s=i<.3?Ze(1.16,.92,t)*.95:0,a=i>.2&&i<.55?Math.sin(de((i-.2)/.32)*Math.PI)*.4:0,o=i<.25&&t>1.1&&t<1.42?.2:0;return Math.max(s,a,o)}return/Bottom/.test(r)?.75*Ze(.95,.5,t)*Ze(.03,.2,t):/Hair/.test(r)?.55*Ze(.09,.2,Math.hypot(e,t-1.72,n)):0}function HM(r){let e=r.attributes.position,t=r.attributes.normal,n=new Map,i=new Float32Array(e.count*3),s=a=>`${Math.round(e.getX(a)*2e3)},${Math.round(e.getY(a)*2e3)},${Math.round(e.getZ(a)*2e3)}`;for(let a=0;a<e.count;a++){let o=s(a),l=n.get(o)||new P;l.x+=t.getX(a),l.y+=t.getY(a),l.z+=t.getZ(a),n.set(o,l)}for(let a=0;a<e.count;a++){let o=n.get(s(a)),l=o.length()||1;i.set(l<.05?[0,0,0]:[o.x/l,o.y/l,o.z/l],a*3)}return new Ft(i,3)}var x0={open:{t:[.05,.1],f:[[.22,.3,.05],[.28,.34,0],[.34,.4,-.04],[.38,.46,-.1]]},point:{t:[.28,.95],f:[[-.13,-.12,0],[1.42,1.65,0],[1.46,1.65,0],[1.46,1.6,0]]},cross:{t:[.42,1],f:[[.06,.1,-.2],[-.16,-.02,.2],[1.46,1.65,0],[1.46,1.6,0]]},two:{t:[.28,1],f:[[-.13,-.13,-.03],[-.14,-.13,.03],[1.46,1.65,0],[1.46,1.6,0]]},fist:{t:[.3,.9],f:[[1.36,1.7,0],[1.42,1.7,0],[1.46,1.65,0],[1.46,1.6,0]]},grab:{t:[-.1,.25],f:[[.42,.55,.12],[.46,.6,.02],[.5,.62,-.08],[.55,.66,-.18]]},palm:{t:[-.35,-.1],f:[[-.16,-.12,.16],[-.16,-.12,.04],[-.14,-.1,-.08],[-.12,-.08,-.2]]},flat:{t:[.32,.35],f:[[-.13,-.12,-.03],[-.14,-.12,0],[-.13,-.1,.02],[-.12,-.08,.05]]},pray:{t:[.05,.05],f:[[-.14,-.12,0],[-.15,-.12,0],[-.14,-.1,0],[-.12,-.08,0]]},flick:{t:[.42,.55],f:[[.3,.45,.06],[1.02,1.42,0],[.5,.6,-.05],[.36,.45,-.14]]},flicked:{t:[-.05,.1],f:[[.12,.2,.1],[-.24,-.16,0],[.3,.4,-.06],[.24,.3,-.16]]},cup:{t:[-.05,.2],f:[[.18,.3,.12],[.22,.34,.03],[.28,.38,-.07],[.34,.42,-.18]]}},yT=new Fe,VM=new Fe,uh=new P,v0=new P,fh=new P,Ls=new P,sf=new P,Bo=new Mt,_0=new Mt;function dh(r,e,t){return uh.copy(r).normalize(),fh.crossVectors(uh,e).normalize(),v0.crossVectors(fh,uh),t.setFromRotationMatrix(VM.makeBasis(uh,v0,fh))}var GM={gojo:{file:"gojo",eye:new P(0,1.735,-.125),curl:0,name:"gojo",heal:1,bare:!1,shade:r=>r,energy:[.015,.07,.2],tone:[.12,.5,1]},sukuna:{file:"sukuna",eye:new P(0,1.735,-.062),curl:.22,name:"sukuna",heal:1.5,bare:!0,shade:r=>"S"+r,energy:[.17,.008,.012],tone:[1,.12,.07]}},fa=class r{static async load(e,t="gojo",n={}){let i=GM[t],s=new os,a=d=>s.loadAsync(`assets/shade_${i.shade(d)}.png`).then(f=>(f.flipY=!1,f.colorSpace=Lt,f)),[o,l,c,h,u]=await Promise.all([new da().loadAsync(`assets/${i.file}.glb`),...["Accessory","Bottom","Hair","Top"].map(a)]);return new r(e,o.scene,{Accessory:l,Bottom:c,Hair:h,Top:u,Shoe:c},i,n)}constructor(e,t,n,i,s){this.look=i,this.eye=i.eye,this.opt=s,this.scene=e,this.root=t,e.add(t),t.updateMatrixWorld(!0),this.bones={},this.rest={},this.head=[],this.mirror=[],this.uni={uSwing:{value:new P},uFlutter:{value:0},uLift:{value:0},uCam:{value:new P},uAura:{value:new P},uTone:{value:new P(...i.tone)},uSun:{value:fs},uArm:{value:[new Ye(9,9,0,0),new Ye(9,9,0,0)]},uLeg:{value:[new Ye(9,9,0,0),new Ye(9,9,0,0)]},uNeck:{value:[new Ye(9,9,0,0),new Ye(9,9,0,0)]},uKeep:{value:0},uHole:{value:new Ye},uHoleG:{value:0},uWound:{value:Array.from({length:16},()=>new Ye(0,-9,0,0))},uWoundD:{value:Array.from({length:16},()=>new Ye(1,0,0,0))}},this.mirrorX=hh;let a=[];t.traverse(o=>{o.isBone&&(this.bones[o.name]=o,this.rest[o.name]={p:o.getWorldPosition(new P),q:o.getWorldQuaternion(new Mt),l:o.quaternion.clone()}),o.isSkinnedMesh&&a.push(o)});for(let o of a){let l=o.material,c=Object.keys(n).find(m=>l.name.includes(m)),h=/Shoe/.test(o.name+o.parent.name+l.name),u=h||/Bottom/.test(l.name),d=/Accessory|Hair/.test(l.name),f=o.geometry.attributes.position,p=new Float32Array(f.count);for(let m=0;m<f.count;m++)p[m]=h||/Suk_Top/.test(l.name)?0:zM(l.name,f.getX(m),f.getY(m),f.getZ(m));o.geometry.setAttribute("cloth",new Ft(p,1)),o.geometry.setAttribute("soft",HM(o.geometry)),/Top/.test(l.name)&&this._arms(o,l),u&&(this._legs(o),(this.legs||=[]).push(o)),d&&this._neck(o);let x=(m,v)=>new pt({defines:{...s.wounds?{WOUNDS:1}:{},.../Suk_Top/.test(l.name)?{HOLE:1}:{}},vertexShader:OM,fragmentShader:BM,side:yt,...v,uniforms:{...it,...this.uni,map:{value:l.map},shade:{value:n[c]},uArm:u?this.uni.uLeg:d?this.uni.uNeck:this.uni.uArm,uMirrorX:{value:m}}});if(o.userData.loose=(m,v)=>{let S=x(v?hh:-100,v?{stencilWrite:!0,stencilRef:1,stencilFunc:ra}:{});return S.vertexShader=kM,S.uniforms.uKeep={value:m},S},o.material=x(-100),o.frustumCulled=!1,/Accessory|Hair/.test(l.name)&&this.head.push(o),s.plain)continue;let g=new ji(o.geometry,x(hh,{stencilWrite:!0,stencilRef:1,stencilFunc:ra}));g.bind(o.skeleton,o.bindMatrix),g.frustumCulled=!1,g.renderOrder=6,g.matrixAutoUpdate=!1,e.add(g),this.mirror.push(g)}s.frame&&this._buildMirror(e),this.scale=1,this.yaw=0,this.hips=new P,this.lastHips=null,this.vel=new P,this.swing=new P,this.swingV=new P,this.time=0,this.feet=["Left","Right"].map(o=>({pos:this.rest[`bone_${o}Ankle`].p.clone(),yaw:0,t:1,from:new P,fromYaw:0,dur:.22})),this.fingers=[0,1].map(()=>Array.from({length:14},()=>({x:0,v:0}))),this.palm=[new P,new P],this.tip=[new P,new P],this.fdir=[new P,new P],this._handBasis()}_arms(e,t){this.top=e;let n=e.geometry,i=n.attributes.position,s=i.count,a=new Float32Array(s),o=new Float32Array(s),l=e.skeleton.bones.map(T=>T.name),c=n.attributes.skinIndex,h=n.attributes.skinWeight;["Left","Right"].forEach((T,A)=>{let N=this.rest[`bone_${T}Arm`].p,D=this.rest[`bone_${T}Hand`].p.clone().sub(N),B=D.length()/.518,k=l.map(F=>new RegExp(`^bone_${T}(Arm|ForeArm|Hand|_Finger|_Weapon)`).test(F)),W=l.map(F=>new RegExp(`^bone_${T}(Hand|_Finger|_Weapon)`).test(F));D.normalize();for(let F=0;F<s;F++){let G=0;for(let X=0;X<4;X++)k[c.getComponent(F,X)]&&(G+=h.getComponent(F,X));G>.3&&(a[F]=(A?1:-1)*Math.max(.0011,Ls.fromBufferAttribute(i,F).sub(N).dot(D)/B)*Ze(.3,.6,G))}});let u=Int32Array.from({length:s},(T,A)=>A),d=T=>{for(;u[T]!==T;)T=u[T]=u[u[T]];return T},f=new Map,p=n.index;for(let T=0;T<s;T++){let A=[i.getX(T),i.getY(T),i.getZ(T)].map(N=>Math.round(N*5e3)).join();f.has(A)?u[d(T)]=d(f.get(A)):f.set(A,T)}for(let T=0;T<p.count;T+=3){let A=d(p.getX(T));u[d(p.getX(T+1))]=A,u[d(p.getX(T+2))]=A}let x=0,g=0;for(let T=0;T<s;T++)a[T]<a[x]&&(x=T),a[T]>a[g]&&(g=T);let m=d(x),v=d(g),S=[0,0,0],y=0,M=t.map.image,b=document.createElement("canvas");b.width=b.height=128;let _=b.getContext("2d",{willReadFrequently:!0});_.drawImage(M,0,0,128,128);let w=_.getImageData(0,0,128,128).data,C=n.attributes.uv;for(let T=0;T<s;T++)if(d(T)===m||d(T)===v){if(o[T]=1,Math.abs(a[T])<.3)continue;let A=(de(Math.floor(C.getY(T)*128),0,127)*128+de(Math.floor(C.getX(T)*128),0,127))*4;for(let N=0;N<3;N++)S[N]+=w[A+N];y++}this.skinTone=new se().setRGB(...S.map(T=>T/y/255),Lt),n.setAttribute("arm",new Ft(a,1)),n.setAttribute("skinp",new Ft(o,1))}_legs(e){let t=e.geometry,n=t.attributes.position,i=n.count,s=new Float32Array(i),a=e.skeleton.bones.map(c=>c.name),o=t.attributes.skinIndex,l=t.attributes.skinWeight;["Left","Right"].forEach((c,h)=>{let u=this.rest[`bone_${c}LegUpper`].p,d=this.rest[`bone_${c}Ankle`].p.clone().sub(u),f=d.length()/.518,p=a.map(x=>new RegExp(`^bone_${c}(LegUpper|Leg|Ankle|Toe)`).test(x));d.normalize();for(let x=0;x<i;x++){let g=0;for(let m=0;m<4;m++)p[o.getComponent(x,m)]&&(g+=l.getComponent(x,m));g>.3&&(s[x]=(h?1:-1)*Math.max(.0011,Ls.fromBufferAttribute(n,x).sub(u).dot(d)/f)*Ze(.3,.6,g))}}),t.setAttribute("arm",new Ft(s,1))}_neck(e){e.geometry.setAttribute("arm",new Ft(new Float32Array(e.geometry.attributes.position.count).fill(1),1))}visible(e){this.root.visible=e;for(let t of this.mirror)t.visible=e}_buildMirror(e){let i=new Et;i.position.set(hh,2.5/2+.05,2.2),i.rotation.y=Math.PI/2;let s=new Oe(new vn(2.4,2.5),new Wt({colorWrite:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilZPass:nd}));s.renderOrder=5;let a=new Oe(new vn(2.4,2.5),new Wt({color:12575999,transparent:!0,opacity:.1,depthWrite:!1}));a.renderOrder=8,a.position.z=.005,i.add(s,a);let o=new Wt({color:13214298});for(let[l,c,h,u]of[[2.4+.2,.1,0,2.5/2+.05],[2.4+.2,.1,0,-2.5/2-.05],[.1,2.5,-2.4/2-.05,0],[.1,2.5,2.4/2+.05,0]]){let d=new Oe(new xn(l,c,.08),o);d.position.set(h,u,0),i.add(d)}e.add(i),this.mirrorG=i}_handBasis(){this.hand=["Left","Right"].map((e,t)=>{let n=p=>this.rest[`bone_${e}${p}`].p,i=p=>this.rest[`bone_${e}_Finger${p}`],s=i("21").p.clone().sub(n("Hand")).normalize(),a=i("11").p.clone().sub(i("41").p).normalize();a.addScaledVector(s,-a.dot(s)).normalize();let o=t===0?new P().crossVectors(s,a):new P().crossVectors(a,s),l=dh(s,a,new Mt).invert(),c=new P().crossVectors(s,o).normalize(),h=(p,x)=>x.clone().applyQuaternion(i(p).q.clone().invert()).normalize(),u=i("02").p.clone().sub(i("01").p).normalize(),d=new P().crossVectors(u,o.clone().addScaledVector(a,-.75).addScaledVector(s,.35).normalize()).normalize(),f=[1,2,3,4].map(p=>({a:`bone_${e}_Finger${p}1`,b:`bone_${e}_Finger${p}2`,ca:h(p+"1",c),cb:h(p+"2",c),sp:h(p+"1",o.clone().multiplyScalar(t===0?1:-1))}));return{s:e,f:s,t:a,palm:o,inv:l,fr:f,th:{a:`bone_${e}_Finger01`,b:`bone_${e}_Finger02`,ca:h("01",d),cb:h("02",new P().crossVectors(o,a.clone().negate()).addScaledVector(d,.45).normalize())}}})}fit(e){this.eyeH=e,this.scale=de(e/this.eye.y,.62,1.2),this.root.scale.setScalar(this.scale)}setWorld(e,t,n){let i=this.bones[e];n&&i.position.copy(i.parent.worldToLocal(sf.copy(n))),i.quaternion.copy(i.parent.getWorldQuaternion(_0).invert().multiply(t)),i.updateMatrixWorld(!0)}limb(e,t,n,i,s,a,o,l){let c=this.rest,h=this.scale,u=c[e].p,d=c[t].p,f=c[n].p,p=this.bones[e].getWorldPosition(new P),x=u.distanceTo(d)*h,g=d.distanceTo(f)*h,m=i.clone().sub(p),v=m.length()||.001;m.divideScalar(v);let S=de(v,Math.abs(x-g)+.01,(x+g)*.999),y=de((x*x+S*S-g*g)/(2*x*S),-1,1),M=s.clone().addScaledVector(m,-s.dot(m)).normalize(),b=p.clone().addScaledVector(m,y*x).addScaledVector(M,Math.sqrt(1-y*y)*x),_=p.clone().addScaledVector(m,S),w=b.clone().sub(p),C=_.sub(b),T=new P().crossVectors(m,M),A=f.clone().sub(u).normalize(),N=new P().crossVectors(A,a).normalize(),D=(F,G)=>dh(G,new P().crossVectors(T,G),new Mt).multiply(dh(F,new P().crossVectors(N,F),new Mt).invert()),B=D(d.clone().sub(u),w),k=f.clone().sub(d),W=D(k,C);if(this.setWorld(e,B.clone().multiply(c[e].q)),l){let F=l.clone().multiply(W.clone().invert());F.w<0&&F.set(-F.x,-F.y,-F.z,-F.w);let G=C.clone().normalize(),X=2*Math.atan2(F.x*G.x+F.y*G.y+F.z*G.z,F.w);W.premultiply(Bo.setFromAxisAngle(G,de(X,-2.4,2.4)*.5))}this.setWorld(t,W.clone().multiply(c[t].q))}poseFingers(e,t,n){let i=x0[t.pose]||x0.open,s=this.hand[e],a=this.fingers[e],o=t.charge||0,l=[...i.t,...i.f.flat()];for(let h=0;h<14;h++){let u=a[h],d=h<2?0:1+Math.floor((h-2)/3),f=l[h];h>1&&(h-2)%3<2&&(f-=this.look.curl*((h-2)%3?.6:1)*(l[h]>1?.3:1)),f+=Math.sin(this.time*1.3+h*1.9+e*2)*.022,o>0&&(f+=Math.sin(this.time*47+h*2.3)*.035*o*o),t.pose==="cup"&&(f+=Math.sin(this.time*7-d*.9)*.1*(h%3===2?1:.4));let p=26-d*3.2,x=Math.min(n,1/45);u.v+=((f-u.x)*p*p-u.v*1.5*p)*x,u.x+=u.v*x}let c=(h,u)=>this.bones[h].quaternion.copy(this.rest[h].l).multiply(u);c(s.th.a,Bo.setFromAxisAngle(s.th.ca,a[0].x)),c(s.th.b,Bo.setFromAxisAngle(s.th.cb,a[1].x)),s.fr.forEach((h,u)=>{let d=2+u*3;c(h.a,Bo.setFromAxisAngle(h.sp,a[d+2].x).multiply(_0.setFromAxisAngle(h.ca,a[d].x))),c(h.b,Bo.setFromAxisAngle(h.cb,a[d+1].x))}),this.bones[`bone_${s.s}Hand`].updateMatrixWorld(!0)}update(e,t,n,i){this.time+=e;let s=this.scale,{head:a}=t,o=new P(0,0,-1).applyQuaternion(a.q),l=Math.asin(de(o.y,-1,1));Math.abs(o.y)>.9&&o.set(0,Math.sign(o.y)*-1,0).applyQuaternion(a.q).setY(0);let c=Math.atan2(-o.x,-o.z),h=C=>Math.atan2(Math.sin(C),Math.cos(C)),u=h(c-this.yaw);Math.abs(u)>1.6&&(this.yaw+=u-Math.sign(u)*1.6),this.yaw+=h(c-this.yaw)*mt(3+Math.abs(u)*5,e);let d=new Mt().setFromAxisAngle(new P(0,1,0),this.yaw),f=this.rest.bone_Neck.p,p=this.rest.bone_Hips.p,x=a.q.clone(),g=f.clone().sub(this.eye).multiplyScalar(s).applyQuaternion(x).add(a.p),m=de(1-g.y/(f.y*s),0,.8),v=de(m*1.5+Math.max(0,-l-.5)*.25,0,1.1)+Math.sin(this.time*1.7)*.006,S=d.clone().multiply(new Mt().setFromAxisAngle(new P(1,0,0),-v)),y=S.clone().multiply(new Mt().setFromAxisAngle(new P(0,1,0),de(h(c-this.yaw),-.6,.6)*.4));this.hips.copy(g).sub(f.clone().sub(p).multiplyScalar(s).applyQuaternion(S)),this.lastHips?this.vel.lerp(Ls.copy(this.hips).sub(this.lastHips).divideScalar(Math.max(e,.001)).clampLength(0,8),mt(12,e)):this.lastHips=new P,this.lastHips.distanceTo(this.hips)>1.2&&(this.feet.forEach(C=>{C.t=1,C.pos.copy(this.hips)}),this.vel.set(0,0,0)),this.lastHips.copy(this.hips),this.setWorld("bone_Hips",d.clone().multiply(new Mt().setFromAxisAngle(new P(1,0,0),-v*.5)).multiply(this.rest.bone_Hips.q),this.hips);let M=this.rest.bone_Spine.p.clone().sub(p).multiplyScalar(s).applyQuaternion(S).add(this.hips);this.setWorld("bone_Spine",S.clone().multiply(this.rest.bone_Spine.q),M),this.setWorld("bone_Spine1",y.clone().multiply(this.rest.bone_Spine1.q)),this.setWorld("bone_Neck",y.clone().slerp(x,.5).multiply(this.rest.bone_Neck.q),g),this.setWorld("bone_Head",x.clone().multiply(this.rest.bone_Head.q)),t.hands.forEach((C,T)=>{let A=this.hand[T],N=T===0?-1:1,D=new P(0,-1,0).applyQuaternion(C.q),B=new P(0,0,-1).applyQuaternion(C.q),k=(C.charge||0)**2*.0035,F=C.p.clone().add(Ls.set(Math.sin(this.time*71),Math.sin(this.time*83),Math.sin(this.time*67)).multiplyScalar(k)).addScaledVector(D,-FM*s),G=dh(D,B,new Mt).multiply(A.inv),X=this.rest[`bone_${A.s}Arm`].p.clone().sub(f).multiplyScalar(s).applyQuaternion(y).add(g),V=de((F.y-X.y)/(.5*s)+.2,0,1),te=new Mt().setFromAxisAngle(new P(0,0,1),N*V*.32);this.setWorld(`bone_${A.s}Clav`,y.clone().multiply(te).multiply(this.rest[`bone_${A.s}Clav`].q));let le=new P(N*.45,-.75,.55).applyQuaternion(y);this.limb(`bone_${A.s}Arm`,`bone_${A.s}ForeArm`,`bone_${A.s}Hand`,F,le,new P(0,0,1),y,G),this.setWorld(`bone_${A.s}Hand`,G.clone().multiply(this.rest[`bone_${A.s}Hand`].q),F),this.poseFingers(T,C,e);let Ue=T===0?1:-1;this.palm[T].set(Ue*.075,-.02,0).multiplyScalar(s).applyQuaternion(C.q).add(C.p),this.fdir[T].copy(D);let q=Te=>this.bones[`bone_${A.s}_Finger${Te}`],ue=q("11").getWorldPosition(Ls).add(q("21").getWorldPosition(sf)).multiplyScalar(.5).clone();this.tip[T].copy(q("12").getWorldPosition(Ls)).add(q("22").getWorldPosition(sf)).multiplyScalar(.5),this.tip[T].addScaledVector(ue.sub(this.tip[T]),-1.15)});let b=Math.hypot(this.vel.x,this.vel.z);this.feet.forEach((C,T)=>{let A=T===0?"Left":"Right",N=T===0?-1:1,D=this.rest[`bone_${A}Ankle`].p,B=new P(D.x*.92,0,D.z*.5).multiplyScalar(s).applyQuaternion(d).add(Ls.set(this.hips.x,0,this.hips.z));B.x+=this.vel.x*.13,B.z+=this.vel.z*.13;let k=this.feet[1-T],W=Math.hypot(B.x-C.pos.x,B.z-C.pos.z),F=Math.abs(h(this.yaw-C.yaw));C.t>=1&&k.t>=.5&&(W>ht(.16,.3,de(b/3))||F>.6)&&(C.t=0,C.from.copy(C.pos),C.fromYaw=C.yaw,C.dur=ht(.3,.17,de(b/3)));let G=0;if(C.t<1){C.t=Math.min(1,C.t+e/C.dur);let le=Ze(0,1,C.t);C.pos.lerpVectors(C.from,B,le),C.yaw=C.fromYaw+h(this.yaw-C.fromYaw)*le,G=Math.sin(C.t*Math.PI)}let V=new Mt().setFromAxisAngle(new P(0,1,0),C.yaw-N*.12).clone().multiply(new Mt().setFromAxisAngle(new P(1,0,0),-G*.35)),te=new P(C.pos.x,(D.y+G*.11)*s,C.pos.z);this.limb(`bone_${A}LegUpper`,`bone_${A}Leg`,`bone_${A}Ankle`,te,new P(N*.18,0,-1).applyQuaternion(d),new P(0,0,-1),d),this.setWorld(`bone_${A}Ankle`,V.multiply(this.rest[`bone_${A}Ankle`].q),te)});let _=Ls.copy(this.vel).multiplyScalar(-.035).clampLength(0,.1);_.y*=.5;let w=Math.min(e,1/45);this.swingV.addScaledVector(fh.copy(_).sub(this.swing),130*w).multiplyScalar(Math.exp(-7*w)),this.swing.addScaledVector(this.swingV,w),this.uni.uSwing.value.copy(this.swing),this.uni.uFlutter.value=ht(this.uni.uFlutter.value,de(n.flutter+b*.18),mt(6,e)),this.uni.uLift.value=ht(this.uni.uLift.value,n.lift,mt(5,e)),this.uni.uAura.value.lerp(n.aura,mt(8,e)),this.uni.uCam.value.copy(i),this.root.updateMatrixWorld(!0)}showHead(e){for(let t of this.head)t.visible=e}};var y0={head:[0,1.66,0],neck:[0,1.43,0],pel:[0,.93,0],shL:[-.21,1.38,0],shR:[.21,1.38,0],elL:[-.46,1.3,.02],elR:[.46,1.3,.02],haL:[-.7,1.24,.05],haR:[.7,1.24,.05],hiL:[-.12,.9,0],hiR:[.12,.9,0],knL:[-.15,.5,.03],knR:[.15,.5,.03],ftL:[-.17,.08,0],ftR:[.17,.08,0],bk:[0,1.15,-.13]},WM={head:.15,neck:.1,pel:.14,bk:.06,shL:.1,shR:.1,hiL:.1,hiR:.1},XM=`head-neck head-shL head-shR neck-shL neck-shR shL-shR neck-pel shL-hiL shR-hiR shL-hiR shR-hiL shL-pel shR-pel hiL-hiR hiL-pel hiR-pel
 bk-neck bk-pel bk-shL bk-shR bk-hiL bk-hiR head-bk shL-elL elL-haL shR-elR elR-haR hiL-knL knL-ftL hiR-knR knR-ftR`.split(/\s+/),qM=[["head","pel",.55],["hiL","ftL",.45],["hiR","ftR",.45],["shL","haL",.25],["shR","haR",.25],["knL","knR",.16],["ftL","ftR",.18]],dr=Object.keys(y0),ut=Object.fromEntries(dr.map((r,e)=>[r,e]));function rf(r){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t.fillStyle="#c9a66b",t.fillRect(0,0,256,256);for(let i=0;i<256;i+=4)t.fillStyle=`rgba(90,60,25,${I(.05,.22)})`,t.fillRect(0,i,256,1.5),t.fillStyle=`rgba(255,235,180,${I(.03,.16)})`,t.fillRect(i,0,1.5,256);if(r)for(let[i,s]of[[60,"#b8322a"],[43,"#efe3c8"],[27,"#b8322a"],[11,"#efe3c8"]]){t.fillStyle=s;for(let a of[0,256])t.beginPath(),t.ellipse(a,112,i*.6,i*.42,0,0,7),t.fill()}let n=new li(e);return n.colorSpace=Lt,n}var pa=class{constructor(e,t,n={}){this.scene=e,this.name=n.name||"Practice Dummy",this.P=n.points||y0,this.side=n.side||0,this.mend=0,this.lame=!1,this.headless=!1,this.tug=null;let i=this.P;this.home=t.clone(),this.face=0,this.hit={value:0},this.hitC={value:new P(1,1,1)},this.p=dr.map(s=>new P(...i[s]).add(t)),this.o=this.p.map(s=>s.clone()),this.f=this.p.map(()=>new P),this.r=dr.map(s=>WM[s]||.065),this.s=XM.filter(Boolean).map(s=>{let[a,o]=s.split("-").map(l=>ut[l]);return[a,o,this.p[a].distanceTo(this.p[o])]}),this.max=1e3,this.hp=1e3,this.dead=!1,this.gone=!1,this.deadT=0,this.wait=!1,this.state="stand",this.stiff=1,this.rest=0,this.acc=0,this.base=t.clone(),this.center=new P,this.onLand=null,this.parts=[],this.build(e,n)}build(e){let t=(d,f=16777215)=>new pt({uniforms:{...it,map:{value:d},uCol:{value:new se(f)},uHit:this.hit,uHitC:this.hitC,uSun:{value:fs}},vertexShader:"varying vec2 vUv; varying vec3 vN,vW; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:`varying vec2 vUv; varying vec3 vN,vW; uniform sampler2D map; uniform vec3 uCol,uSun,uHitC; uniform float uHit,uVT; uniform vec4 uVoid; ${Hi}
      void main(){ vec3 n=normalize(vN); float l=smoothstep(-.02,.1,dot(n,uSun)); vec3 c=texture2D(map,vUv).rgb*uCol*mix(vec3(.45,.48,.62),vec3(1.05),l);
        float rim=pow(1.-max(dot(n,normalize(cameraPosition-vW)),0.),2.5);
        float vd=uVoid.w*step(length(vW.xz-uVoid.xy),uVoid.z); c*=mix(vec3(1.),mix(vec3(.6,.64,.95),vec3(.86,.60,.58),uVT),vd); c+=mix(vec3(.45,.6,1.),vec3(1.4,.22,.16),uVT)*rim*vd*.6;
        c+=(c*1.8+.08)*energyLight(vW,n); c=mix(c,uHitC*1.3,clamp(uHit*(.25+rim),0.,1.)); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),n=t(rf(!1)),i=t(rf(!0)),s=t(rf(!1),7227944),a=(d,f,p,x,g=n,m=1)=>{let v=this.p[ut[d]].distanceTo(this.p[ut[f]]),S=[new he(0,-v/2-p)];for(let M=1;M<=5;M++){let b=M/5*Math.PI/2;S.push(new he(Math.sin(b)*p,-v/2-Math.cos(b)*p))}for(let M=0;M<=5;M++){let b=M/5*Math.PI/2;S.push(new he(Math.cos(b)*x,v/2+Math.sin(b)*x))}let y=new Oe(new uo(S,16),g);y.scale.z=m,y.frustumCulled=!1,e.add(y),this.parts.push([y,ut[d],ut[f]]);for(let M of[-.5,.5])if(p<.1){let b=new Oe(new js((M<0?p:x)*1.02,.012,5,14).rotateX(Math.PI/2),s);b.position.y=M*v*.82,y.add(b)}return y},o=a("pel","neck",.16,.19,i,.72);for(let d of[-.2,-.05]){let f=new Oe(new js(.178,.014,6,24).rotateX(Math.PI/2),s);f.position.y=d,o.add(f)}a("shL","elL",.075,.065),a("elL","haL",.065,.075),a("shR","elR",.075,.065),a("elR","haR",.065,.075),a("hiL","knL",.095,.075),a("knL","ftL",.075,.085),a("hiR","knR",.095,.075),a("knR","ftR",.075,.085);let l=new Oe(new Xn(.15,20,16),n);l.scale.y=1.12,l.frustumCulled=!1,e.add(l),this.head=l;let c=new Wt({color:2824976});for(let d of[-.055,.055])for(let f of[-.78,.78]){let p=new Oe(new xn(.058,.012,.012),c);p.position.set(d,.02,.137),p.rotation.z=f,l.add(p)}let h=new Oe(new xn(.075,.01,.012),c);h.position.set(0,-.055,.14),l.add(h);let u=new Oe(new js(.105,.016,6,20).rotateX(Math.PI/2),s);u.position.y=-.125,l.add(u)}attract(e,t,n,i=.5){if(this.gone)return 0;let s=new P,a=0;return this.p.forEach((o,l)=>{s.copy(e).sub(o);let c=s.length();if(c>n)return;let h=t*(1-c/n)**.6;if(a=Math.max(a,Math.abs(h)),s.divideScalar(Math.max(c,.05)),t>0&&c<i){let u=ur.copy(o).sub(this.o[l]).multiplyScalar(120);this.f[l].addScaledVector(s,h*c/i).addScaledVector(u,-5).add(Tn.set(-s.z,.15,s.x).multiplyScalar(h*.5))}else this.f[l].addScaledVector(s,h);t>0&&(this.f[l].y+=6*(1-c/n))}),a>7&&this.knock(),a}blast(e,t,n,i){if(this.gone)return 0;let s=new P().copy(this.center).sub(e),a=s.length();if(a>n)return 0;s.normalize();let o=i?.65+.75*Math.max(0,s.dot(i)):1,l=t*o*(1-a/n)**.7;return l<1.2?0:(this.knock(),this.p.forEach((c,h)=>{let u=ur.copy(c).sub(e).normalize().lerp(s,.6).multiplyScalar(l*I(.82,1.18));u.y+=l*.38,this.o[h].addScaledVector(u,-1/120)}),l)}flash(e,t=1){this.hitC.value.set(e.r**2,e.g**2,e.b**2),this.hit.value=Math.max(this.hit.value,t)}knock(){this.state="down",this.stiff=0,this.rest=0,this.pin=null}near(e){if(this.gone)return{d:9,k:0};let t=9,n=0;for(let[i,s]of this.s){let a=this.p[i];Tn.copy(this.p[s]).sub(a);let o=de(ur.copy(e).sub(a).dot(Tn)/(Tn.lengthSq()||1)),l=ur.copy(a).addScaledVector(Tn,o).distanceTo(e)-Math.max(this.r[i],this.r[s])*.6;l<t&&(t=l,n=o<.5?i:s)}return{d:Math.max(0,t),k:n}}grab(e,t){this.state="held",this.stiff=.3,this.pin={k:e,p:t.clone()}}release(){this.pin&&this.knock()}hurt(e){return this.dead||(this.hp=Math.max(0,this.hp-e),this.hp>0)?!1:(this.dead=!0,this.deadT=0,this.knock(),!0)}show(e){this.gone=!e;for(let t of this.parts)t[0].visible=e&&!t.off;this.head.visible=e&&!this.headless}limbs(){let e=[];for(let t of["L","R"])e.push({key:"sh"+t,a:this.p[ut["sh"+t]],b:this.p[ut["el"+t]],w:0},{key:"el"+t,a:this.p[ut["el"+t]],b:this.p[ut["ha"+t]],w:0},{key:"hi"+t,a:this.p[ut["hi"+t]],b:this.p[ut["kn"+t]],w:.15},{key:"kn"+t,a:this.p[ut["kn"+t]],b:this.p[ut["ft"+t]],w:.15});return e.push({key:"neck",a:this.p[ut.neck],b:this.p[ut.head],w:.1}),e.filter(t=>!this.missing(t.key))}missing(e){return e==="neck"?this.headless:!!this.parts.find(t=>t[1]===ut[e])?.off}lop(e,t,n,i){if(e==="neck")return this.behead(n,i);let s={sh:"el",hi:"kn"}[e.slice(0,2)],a=s?t<.65?[e,s+e[2]]:[s+e[2]]:[e],o=this.parts.filter(c=>!c.off&&a.some(h=>ut[h]===c[1]));if(!o.length)return null;let l=o.map(c=>c[0].clone());return o.forEach(c=>{c.off=!0,c[0].visible=!1}),this.mend=7,/hi|kn/.test(e)&&(this.lame=!0,this.knock()),n.straw(l,this.p[ut[a[0]]],i)}behead(e,t){if(this.headless)return null;this.headless=!0,this.head.visible=!1;let n=this.head.clone();return n.visible=!0,e.straw([n],this.p[ut.neck],t)}whole(){this.mend=0,this.lame=this.headless=!1;for(let e of this.parts)e.off=!1;this.show(!this.gone)}cut(e,t,n,i){for(let s=0;s<7;s++)i.parts.add({p:e,v:new P(I(-1,1),I(0,2),I(-1,1)).addScaledVector(n,I(1,4)),c:YM,s:I(.006,.014),s1:.004,kind:2,g:7,life:I(.5,1.1),drag:.8,st:.03})}shove(e,t,n){this.p.forEach((i,s)=>{this.o[s].addScaledVector(t,-n*de(1.2-i.distanceTo(e))/120)})}launch(e,t){this.knock(),this.p.forEach((n,i)=>{this.o[i].copy(n).addScaledVector(e,-t*I(.88,1.12)/120)})}carry(e,t,n,i){if(this.center.distanceTo(e)>n)return;this.knock();let s=1-Math.exp(-14*i);this.p.forEach((a,o)=>{ur.copy(a).sub(this.o[o]).multiplyScalar(120).lerp(Tn.copy(e).sub(a).multiplyScalar(5).add(t),s),this.o[o].copy(a).addScaledVector(ur,-1/120)})}step(e){let{p:t,o:n,f:i}=this,s=this.state==="down",a=0;for(let l=0;l<t.length;l++){let c=ur.copy(t[l]).sub(n[l]).multiplyScalar(.9985);c.length()>.5&&c.setLength(.5),n[l].copy(t[l]),t[l].add(c).addScaledVector(i[l],e*e),this.stiff<.5&&(t[l].y-=9.8*e*e);for(let h of["x","z"]){let u=Pt-.25;if(Math.abs(t[l][h])>u){let d=(t[l][h]-n[l][h])*120;t[l][h]=Math.sign(t[l][h])*u,n[l][h]=t[l][h]+d*.3/120,Math.abs(d)>7&&this.onWall&&this.onWall(t[l],h,Math.abs(d))}}a+=c.length()}if(this.stiff>0){let l=Math.cos(this.face),c=Math.sin(this.face),h=this.state==="stand"?.09:this.stiff*.06;dr.forEach((u,d)=>{let[f,p,x]=this.P[u];Tn.set(f*l+x*c,p,-f*c+x*l).add(this.base).sub(t[d]),t[d].addScaledVector(Tn,h),n[d].addScaledVector(Tn,h*.82)})}let o=this.pin;o&&n[o.k].copy(t[o.k]),this.tug&&t[0].lerp(this.tug,.3);for(let l=0;l<7;l++){o&&t[o.k].lerp(o.p,l?.5:de(18*e*2));for(let[c,h,u]of this.s){Tn.copy(t[h]).sub(t[c]);let d=Tn.length()||.001,f=(d-u)/d*.5;t[c].addScaledVector(Tn,f),t[h].addScaledVector(Tn,-f)}for(let[c,h,u]of qM){let d=t[ut[c]],f=t[ut[h]];Tn.copy(f).sub(d);let p=Tn.length()||.001;if(p<u){let x=(p-u)/p*.5;d.addScaledVector(Tn,x),f.addScaledVector(Tn,-x)}}for(let c=0;c<t.length;c++){let h=this.r[c];if(t[c].y<h&&t[c].y>-.5&&Math.abs(t[c].x)<Pt&&Math.abs(t[c].z)<Pt){let u=n[c].y-t[c].y;l===0&&u>.03&&this.onLand&&this.onLand(t[c],u*120),t[c].y=h,l===0&&(n[c].y=h-Math.min(0,-u)*-.25,n[c].x+=(t[c].x-n[c].x)*.22,n[c].z+=(t[c].z-n[c].z)*.22)}}}return a/t.length/e}update(e,t){this.acc=this.frozen?0:Math.min(this.acc+e,.05);let n=0;for(;this.acc>=1/120;)n=this.step(1/120),this.acc-=1/120,this._sp=n;if(this.f.forEach(i=>i.set(0,0,0)),this.pin){let[i,s,a]=this.P[dr[this.pin.k]],o=Math.atan2(t.x-this.p[ut.pel].x,t.z-this.p[ut.pel].z);this.face+=Math.atan2(Math.sin(o-this.face),Math.cos(o-this.face))*Math.min(1,e*6);let l=Math.cos(this.face),c=Math.sin(this.face);this.base.set(this.pin.p.x-i*l-a*c,Math.max(0,this.pin.p.y-s),this.pin.p.z+i*c-a*l)}if(this.center.set(0,0,0),this.p.forEach(i=>this.center.add(i)),this.center.divideScalar(this.p.length),this.hit.value*=Math.exp(-4.5*e),this.dead)this.deadT+=e,this.wait&&(this.deadT=Math.min(this.deadT,2)),!this.gone&&this.deadT>2.8&&(this.show(!1),this.onGone&&this.onGone()),this.deadT>5.5&&(this.dead=!1,this.hp=this.max,this.gone=!1,this.whole(),this.onReturn&&this.onReturn());else if(this.frozen)this.rest=0;else if(this.state==="down"){if(this.rest=(this._sp||0)<.5?this.rest+e:0,this.lame&&(this.rest=Math.min(this.rest,1)),this.rest>1.1&&!this.dead&&Math.hypot(this.center.x-t.x,this.center.z-t.z)>9&&this.onReturn)this.onReturn();else if(this.rest>1.3){let i=this.p[ut.pel];this.state="rise",this.stiff=.01,this.base.set(de(i.x,-Pt+1,Pt-1),0,de(i.z,-Pt+1,Pt-1)),this.face=Math.atan2(t.x-this.base.x,t.z-this.base.z)}}else this.state==="rise"&&(this.stiff=Math.min(1,this.stiff+e*.75),this.stiff>=1&&(this.state="stand"));(this.center.y<-9||!isFinite(this.center.y))&&this.reset(),this.mend>0&&(this.mend-=e)<=0&&!this.dead&&this.whole(),this.draw(e)}draw(){let e=new P,t=new P,n=new P,i=new Fe,s=e.copy(this.p[ut.shR]).sub(this.p[ut.shL]).normalize().clone();for(let[a,o,l]of this.parts)t.copy(this.p[l]).sub(this.p[o]).normalize(),n.crossVectors(s,t),n.lengthSq()<.01&&n.copy(this.p[ut.neck]).sub(this.p[ut.bk]),n.addScaledVector(t,-n.dot(t)).normalize(),e.crossVectors(t,n),a.quaternion.setFromRotationMatrix(i.makeBasis(e,t,n)),a.position.copy(this.p[o]).add(this.p[l]).multiplyScalar(.5);t.copy(this.p[ut.head]).sub(this.p[ut.neck]).normalize(),n.crossVectors(s,t).normalize(),e.crossVectors(t,n),this.head.quaternion.setFromRotationMatrix(i.makeBasis(e,t,n)),this.head.position.copy(this.p[ut.head])}place(e,t,n){let i=this.hp;this.reset(),this.hp=i,this.base.set(e,0,t),this.face=n;let s=Math.cos(n),a=Math.sin(n);dr.forEach((o,l)=>{let[c,h,u]=this.P[o];this.p[l].set(c*s+u*a+e,h,-c*a+u*s+t),this.o[l].copy(this.p[l])})}reset(){this.dead=!1,this.hp=this.max,this.gone=!1,this.whole(),this.tug=null,this.base.copy(this.home),this.face=0,dr.forEach((e,t)=>{this.p[t].set(...this.P[e]).add(this.home),this.o[t].copy(this.p[t])}),this.state="stand",this.stiff=1,this.pin=null}},ur=new P,Tn=new P,YM=new se(.62,.46,.18);var Ne=new se(.1,.42,1),xe=new se(1,.07,.05),vt=new se(1,1,1),en=new se(1,.33,.03),Ho={transparent:!0,depthWrite:!1,blending:cs,blendSrc:hs,blendDst:Ui},w0=r=>{let e=r.lastIndexOf("}");return r.slice(0,e)+" vec3 g_=min(gl_FragColor.rgb,vec3(1.)); gl_FragColor=vec4(g_,clamp(max(g_.r,max(g_.g,g_.b))*.88,0.,1.)); }"},M0=1900,mh=class{constructor(e){let t=new Di;t.setAttribute("position",new $e([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let n=(s,a)=>{let o=new In(new Float32Array(M0*a),a);return o.setUsage(aa),t.setAttribute(s,o),o};this.aP=n("iP",4),this.aV=n("iV",4),this.aC=n("iC",4),this.aS=n("iS",2),this.g=t,this.list=[];let i=new Oe(t,new pt({transparent:!0,depthWrite:!1,blending:cs,blendSrc:hs,blendDst:Ui,vertexShader:`attribute vec4 iP,iV,iC; attribute vec2 iS; varying vec2 vQ,vS; varying vec4 vC; varying float vK;
      void main(){ vQ=position.xy; vS=iS; vC=iC; vK=iV.w; vec4 c=viewMatrix*vec4(iP.xyz,1.); if(vK>2.5&&vK<3.48&&iP.w>.05) vC.a*=smoothstep(.25,1.3,-c.z); /* big flames thin out up close */ vec3 v=(viewMatrix*vec4(iV.xyz,0.)).xyz;
        float l=length(v.xy); vec2 ax=l>.0001?v.xy/l:vec2(1.,0.); float st=min(length(v),1.2);
        c.xy+=ax*position.x*(iP.w+st)+vec2(-ax.y,ax.x)*position.y*iP.w; gl_Position=projectionMatrix*c; }`,fragmentShader:`varying vec2 vQ,vS; varying vec4 vC; varying float vK; ${an}
      void main(){ float r=length(vQ); float a;
        if(vK<.5){ a=pow(max(0.,1.-r),1.6); vec3 c=min(vC.rgb*a*1.3+vec3(1.)*pow(a,5.)*.7,vec3(1.)); gl_FragColor=vec4(c*vC.a,a*vC.a*.9); }
        else if(vK<1.5){ a=smoothstep(1.,0.,r)*vC.a; gl_FragColor=vec4(vC.rgb*a,a); }
        else if(vK>3.5){ float e=1.-r; if(e<=0.) discard; float ink=smoothstep(.3,.42,e); vec3 c=vec3(1.,.04,.05)*smoothstep(0.,.3,e)*(1.-ink); gl_FragColor=vec4(c,max(c.r,ink))*vC.a; } // black spark, red edge
        else if(vK>2.5){ // drawn flame: dark outline, flat blue, pale heart, eaten away from the tip as it dies
          float x=vQ.x*.5+.5, w=pow(1.-x,.75)*smoothstep(0.,.22,x)*1.15; float wob=(n3(vec3(vQ.x*2.2-vS.y*3.,vS.x*40.,vS.y*2.))-.5)*.9*x;
          float d=w-abs(vQ.y+wob)-(1.-vC.a)*.55-(n3(vec3(vQ.x*2.6-vS.y*5.,vQ.y*4.5,vS.x*70.))-.5)*.75; if(d<.02) discard;
          float b=smoothstep(.15,.2,d), h=smoothstep(.5,.72,d); vec3 c=mix(mix(vC.rgb*.16,vC.rgb*1.05,b),vC.b>.5?vec3(.45,.8,1.):vC.g>.2?vec3(1.,.93,.5):vec3(1.,.42,.34),h); a=mix(.5,.74,b)*(1.-clamp((vK-3.)/.45,0.,1.)); gl_FragColor=vec4(min(c,vec3(1.))*a,a); }
        else { if(abs(vQ.x)+abs(vQ.y)>1.||vC.a<.05) discard; gl_FragColor=vec4(pow(vC.rgb,vec3(.4545)),1.); }
      }`}));i.frustumCulled=!1,i.renderOrder=20,e.add(i)}add(e){this.list.length>=M0||this.list.push({p:e.p.clone(),v:e.v?e.v.clone():new P,c:e.c||vt,s:e.s||.02,s1:e.s1??0,life:e.life||1,t:0,a:e.a??1,kind:e.kind||0,g:e.g||0,drag:e.drag||0,to:e.to||null,pull:e.pull||0,swirl:e.swirl||0,st:e.st??.03,seed:Math.random()})}update(e){let t=this.list,n=Sh,i=0;for(let s=0;s<t.length;s++){let a=t[s];if(a.t+=e,a.t>=a.life)continue;if(a.to){n.copy(a.to).sub(a.p);let c=n.length();if(c<.06)continue;n.divideScalar(c),a.v.addScaledVector(n,a.pull*e*(1+1.2/(c+.25))),a.v.x+=-n.z*a.swirl*e,a.v.z+=n.x*a.swirl*e,c<.8&&a.v.lerp(lf.copy(n).multiplyScalar(a.v.length()),de(e*9))}a.v.y-=a.g*e,a.v.multiplyScalar(Math.exp(-a.drag*e)),a.p.addScaledVector(a.v,e),a.kind===2&&a.p.y<.02&&(a.p.y=.02,a.v.set(0,0,0));let o=a.t/a.life,l=a.kind===2?o>.85?0:1:a.kind>=3&&a.kind<3.5?Math.min(1,o*10)*(1-o*o):a.kind===4?1-o**4:Math.min(1,o*8)*(1-o);this.aP.setXYZW(i,a.p.x,a.p.y,a.p.z,a.s+(a.s1-a.s)*o*(a.s1>a.s?1:.7)),this.aV.setXYZW(i,a.v.x*a.st,a.v.y*a.st,a.v.z*a.st,a.kind),this.aC.setXYZW(i,a.c.r,a.c.g,a.c.b,a.a*l),this.aS.setXY(i,a.seed,a.t),t[i++]=a}t.length=i,this.g.instanceCount=i;for(let s of[this.aP,this.aV,this.aC])s.clearUpdateRanges(),s.addUpdateRange(0,i*4),s.needsUpdate=!0;this.aS.clearUpdateRanges(),this.aS.addUpdateRange(0,i*2),this.aS.needsUpdate=!0}inflow(e,t,n,i,s,a=14,o=.014){for(let l=0;l<s;l++){let c=ge(),h=c.clone().multiplyScalar(I(t,n)).add(e);h.y<.05&&(h.y=I(.05,.4)),this.add({p:h,v:new P(-c.z,I(-.2,.4),c.x).multiplyScalar(I(.6,2)*t),c:Math.random()<.25?vt:i,s:o*I(.6,1.5),life:I(.5,1.1),to:e,pull:a,swirl:a*.45,drag:.8,st:.045})}}outflow(e,t,n,i,s,a=.012,o=.5){for(let l=0;l<i;l++){let c=ge();this.add({p:c.clone().multiplyScalar(t).add(e),v:c.multiplyScalar(s*I(.5,1.4)),c:Math.random()<.2?vt:n,s:a*I(.5,1.5),life:o*I(.6,1.3),drag:2.2,st:.05})}}chips(e,t,n,i,s,a=null){for(let o=0;o<n;o++){let l=I(6.28),c=Math.sqrt(Math.random())*t,h=new P(e.x+Math.cos(l)*c,.06,e.z+Math.sin(l)*c),u=Math.random()<.72;this.add({p:h,v:new P(Math.cos(l)*s*I(.4,1.2),i*I(.4,1.3),Math.sin(l)*s*I(.4,1.2)),c:u?KM[Math.random()*3|0]:S0,s:u?I(.007,.013):I(.01,.024),s1:.006,kind:2,g:a?0:7,life:a?I(.8,1.5):I(1.2,2.4),to:a,pull:11,swirl:6,drag:.7,st:u?.02:.004})}}flame(e,t,n,i=.32,s=Ne,a=1,o=0){this.add({p:e,v:t,c:s,s:n*I(.75,1.25),s1:n*.5,life:i*I(.7,1.3),a,kind:3+o*.45,drag:.8,st:n*1.3/Math.max(.3,t.length())})}sparks(e,t,n,i,s,a){for(let o=0;o<t;o++)this.add({p:e,v:ge().multiplyScalar(I(n,i)),s:s*I(.5,1.4),life:a*I(.5,1.3),kind:4,drag:2.4,g:1.5,st:.035})}rocks(e,t,n,i,s=null){for(let a=0;a<n;a++){let o=I(6.28),l=Math.sqrt(Math.random())*t;this.add({p:new P(e.x+Math.cos(o)*l,.08,e.z+Math.sin(o)*l),v:new P(I(-1,1),i*I(.5,1.3),I(-1,1)),c:Math.random()<.5?S0:$M,s:I(.035,.1),s1:.03,kind:2,g:s?0:7,life:I(1,2),to:s,pull:8,swirl:9,drag:.8,st:.003})}}smoke(e,t,n,i,s,a=.4){for(let o=0;o<n;o++){let l=ge();l.y=Math.abs(l.y)*.5,this.add({p:l.clone().multiplyScalar(t).add(e),v:l.multiplyScalar(s*I(.4,1)),c:i,s:a*.4,s1:a*I(.8,1.6),life:I(.7,1.7),kind:1,a:.3,drag:2.4,st:0})}}},KM=[new se(.12,.38,.05),new se(.2,.5,.08),new se(.07,.26,.04)],S0=new se(.16,.085,.04),$M=new se(.2,.17,.15),Sh=new P,lf=new P,Ns=new P,b0=new P,ph=54,ps=9,gh=class{constructor(e){this.b=Array.from({length:ph},()=>({t:1,life:1})),this.i=0;let t=ph*(ps+1)*2;this.pos=new Ft(new Float32Array(t*3),3),this.col=new Ft(new Float32Array(t*4),4);let n=new Nt,i=[],s=new Float32Array(t);for(let o=0;o<t;o++)s[o]=o%2?1:-1;for(let o=0;o<ph;o++)for(let l=0;l<ps;l++){let c=(o*(ps+1)+l)*2;i.push(c,c+1,c+2,c+1,c+3,c+2)}n.setIndex(i),n.setAttribute("position",this.pos),n.setAttribute("col",this.col),n.setAttribute("side",new Ft(s,1));let a=new Oe(n,new pt({...Ho,side:yt,vertexShader:"attribute vec4 col; attribute float side; varying vec4 vC; varying float vS; void main(){ vC=col; vS=side; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying vec4 vC; varying float vS; void main(){ float a=1.-abs(vS); vec3 c; float al; if(vC.a<0.){ float ink=smoothstep(.34,.42,a); c=vec3(1.,.03,.06)*smoothstep(0.,.3,a)*(1.-ink); al=max(c.r,ink)*min(1.,-vC.a*2.5); c*=min(1.,-vC.a*2.5); } else { c=min((vC.rgb*smoothstep(0.,.5,a)+vec3(1.)*smoothstep(.55,.7,a))*vC.a,vec3(1.)); al=max(c.r,max(c.g,c.b))*.9; } gl_FragColor=vec4(c,al); }"}));a.frustumCulled=!1,a.renderOrder=22,e.add(a)}add(e,t,n,i=.008,s=.12,a=.22,o=!1){let l=this.b[this.i=(this.i+1)%ph],c=e.distanceTo(t);l.t=0,l.life=s*I(.7,1.3),l.c=n,l.w=i,l.black=o,l.pts=[];for(let h=0;h<=ps;h++){let u=h/ps;l.pts.push(e.clone().lerp(t,u).addScaledVector(ge(Sh),c*a*Math.sin(u*Math.PI)*I(.3,1)))}}black(e,t,n,i,s){let a=e.clone().addScaledVector(t,n);this.add(e,a,vt,i,s,.3,!0);let o=this.b[this.i].pts;for(let l=0;l<2;l++){let c=3+(Math.random()*4|0);this.add(o[c].clone(),o[c].clone().addScaledVector(ge().multiplyScalar(.7).add(t).normalize(),n*I(.25,.5)),vt,i*.55,s*.8,.32,!0)}}update(e,t){this.b.forEach((n,i)=>{n.t+=e;let s=n.pts&&n.t<n.life,a=(s?1-n.t/n.life:0)*(n.black?-1:1);for(let o=0;o<=ps;o++){let l=(i*(ps+1)+o)*2;if(!s){this.pos.setXYZ(l,0,-99,0),this.pos.setXYZ(l+1,0,-99,0);continue}let c=n.pts[o];Math.random()<.3&&c.addScaledVector(ge(lf),n.w*.8),Ns.copy(n.pts[Math.min(o+1,ps)]).sub(n.pts[Math.max(o-1,0)]),b0.copy(t).sub(c),Ns.cross(b0).setLength(n.w*(1-Math.abs(o/ps*2-1)*.6)),this.pos.setXYZ(l,c.x-Ns.x,c.y-Ns.y,c.z-Ns.z),this.pos.setXYZ(l+1,c.x+Ns.x,c.y+Ns.y,c.z+Ns.z),this.col.setXYZW(l,n.c.r,n.c.g,n.c.b,a),this.col.setXYZW(l+1,n.c.r,n.c.g,n.c.b,a)}}),this.pos.needsUpdate=this.col.needsUpdate=!0}},of=new Xn(1,40,28),zo=new vn(2,2),ZM=new fo(.02,1,72,1),xh="varying vec2 vQ; varying float vG; void main(){ vQ=position.xy; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); float s=length(modelMatrix[0].xyz); c.xy+=position.xy*s; vG=((transpose(mat3(viewMatrix))*(c.xyz-viewMatrix[3].xyz)).y-.05)/(.25+s*.3); gl_Position=projectionMatrix*c; }",di=class{constructor(e,t,n,i=n>0?0:1){this.g=new Et,this.g.visible=!1,e.add(this.g);let s=this.u={uTime:it.uTime,uC:{value:t},uDir:{value:n},uPow:{value:1},uKind:{value:i}},a=(c,h,u,{ink:d,...f})=>{d?Object.assign(f,Ho):f.blending&&(f.fragmentShader=w0(f.fragmentShader));let p=new Oe(c,new pt({transparent:!0,depthWrite:!1,...f,uniforms:s}));return p.scale.setScalar(h),p.renderOrder=u,p.frustumCulled=!1,this.g.add(p),p},o="varying vec3 vO,vN,vV; void main(){ vO=position; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-v.xyz); gl_Position=projectionMatrix*v; }",l=`uniform float uTime,uPow,uDir,uKind; uniform vec3 uC; ${an} float cut(float e,float x){ return smoothstep(e-.025,e+.025,x); }`;a(zo,3.9,9,{ink:1,vertexShader:xh,fragmentShader:`varying vec2 vQ; varying float vG; ${l} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x)+log(r+.05)*1.6*uDir+uTime*1.5*uDir; float n=n3(vec3(cos(t)*2.6,sin(t)*2.6,r*5.+uTime*uDir*2.));
      float k=uKind<.5?.88:uKind<1.5?.5:.8; float a=(smoothstep(.95,.3,r+n*.35)*.55+cut(.5,1.-r-n*.45)*.45)*k*min(uPow,1.)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*uC*.05*a,a); }`}),a(zo,6.5,12,{...Ho,vertexShader:xh,fragmentShader:`varying vec2 vQ; varying float vG; ${l} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x),k=floor(uTime*18.);
      float g=exp(-r*6.5)*1.5+exp(-r*2.6)*.26; float blue=uKind<.5?1.:uKind>1.5?.6:0., red=uKind<.5?0.:uKind<1.5?1.:.55;
      float gap=n3(vec3(cos(t)*2.2,sin(t)*2.2,floor((log(r+.02)*8.+uTime*11.)/6.283)*3.7)); g+=blue*cut(.82,.5+.5*sin(log(r+.02)*8.+uTime*11.))*cut(.52,gap)*.6*smoothstep(1.,.35,r);
      float q=t*3.5, id=floor(q), nd=h3(vec3(id,k,3.)), w=abs(fract(q)-.5); g+=red*cut(0.,.16*(1.-r/(.35+nd*.6))-w)*.75*step(.35,nd);
      g*=smoothstep(1.,.55,r)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*g*uPow+vec3(1.)*exp(-r*15.)*uPow*.8,1.); }`}),this.disks=[0,1,2].map(c=>{let h=a(zo,2.05-c*.25,13,{ink:1,side:yt,vertexShader:"varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vQ; ${l} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float ph=t*3.+log(r+.02)*11.*uDir+uTime*10.;
        float x=(sin(ph)*.5+.5)*(.45+.75*n3(vec3(cos(t-uTime*3.)*2.,sin(t-uTime*3.)*2.,r*9.+${c}.)))*smoothstep(1.,.7,r)*smoothstep(.36,.5,r);
        x-=uKind>1.5?.16:.06; float ink=cut(.5,x),lit=cut(.55,x),hot=cut(.86,x); vec3 c=mix(uC*uC*.06,uC*1.05,lit); c=mix(c,vec3(1.),hot*.85); float a=ink*min(1.,uPow)*mix(.65,.95,lit); gl_FragColor=vec4(min(c,vec3(1.))*a,a); }`});return h.rotation.set(1.2+c*.9,c*1.1,0),h}),this.shell=a(of,1.1,14,{ink:1,vertexShader:o,fragmentShader:`varying vec3 vO,vN,vV; ${l} void main(){ float f=1.-max(dot(vN,vV),0.);
      float a=uTime*2.6*uDir+vO.y*3.5; mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a)); vec3 q=vO; q.xz=m*q.xz; float n=n3(q*vec3(2.6,5.,2.6)+uTime*.7)*.65+n3(q*8.-uTime)*.35;
      float rim=cut(.72,f+n*.18),line=cut(.63,n),dark=cut(.55,n)*(1.-line); vec3 c=uC*1.1*max(rim,line)+vec3(1.)*(cut(.7,n)+cut(.93,f)*.55); float al=max(max(rim,line),dark*(uKind<.5?.62:.4)); c=min(c,vec3(1.)); gl_FragColor=vec4(c*max(rim,line),1.)*vec4(vec3(1.),al)*min(1.,uPow); }`}),this.core=a(of,.84,11,{vertexShader:o,fragmentShader:`varying vec3 vO,vN,vV; ${l} void main(){ float d=max(dot(vN,vV),0.)+(n3(vO*4.+vec3(0.,uTime*2.5,uTime))-.5)*.3;
      float w=uKind<.5?.84:uKind<1.5?.66:.7; vec3 c=mix(uC*uC*.22,uC*.75,cut(.32,d)); c=mix(c,min(uC*1.3+.12,vec3(1.)),cut((w+.32)*.5,d)); c=mix(c,vec3(1.),cut(w,d)); gl_FragColor=vec4(c,min(1.,uPow));
      #include <colorspace_fragment>
    }`})}set(e,t,n,i){if(this.g.visible=t>.001,!this.g.visible)return;this.g.position.copy(e);let s=it.uTime.value;this.g.scale.setScalar(t*(1+Math.sin(s*23)*.025+Math.sin(s*37)*.02)),this.u.uPow.value=n,this.disks.forEach((a,o)=>{a.rotation.x+=i*(.7+o*.5),a.rotation.y+=i*(1.1-o*.7)})}},vh=class{constructor(e){this.pool=Array.from({length:34},()=>{let t={uC:{value:new se},uK:{value:0},uS:{value:0},uTime:it.uTime},n=(i,s,a,o={})=>{let l=new Oe(i,new pt({...Ho,side:yt,uniforms:t,vertexShader:s,fragmentShader:w0(a),...o}));return l.visible=!1,l.frustumCulled=!1,l.renderOrder=18,e.add(l),l};return{t:9,life:1,u:t,shell:n(of,"varying vec3 vN,vV,vO; void main(){ vO=position; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-v.xyz); gl_Position=projectionMatrix*v; }",`varying vec3 vN,vV,vO; uniform vec3 uC; uniform float uK,uTime; ${an} void main(){ float f=1.-abs(dot(vN,vV)); float n=n3(vO*6.+uTime*3.); float a=(pow(f,3.5)*1.3+pow(f,1.5)*.25*smoothstep(.4,.7,n))*(1.-uK)*(1.-uK); gl_FragColor=vec4(uC*a+vec3(1.)*pow(f,14.)*(1.-uK)*.6,1.); }`),disc:n(ZM,"varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",`varying vec2 vQ; uniform vec3 uC; uniform float uK,uTime; ${an} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float n=n3(vec3(cos(t)*5.,sin(t)*5.,r*4.-uTime*3.)); float a=smoothstep(.45,.92,r+n*.12)*smoothstep(1.,.93,r)*(1.-uK)*(.15+n*.75); gl_FragColor=vec4(uC*a+vec3(1.)*pow(a,5.)*.3,1.); }`),flash:n(zo,xh,"varying vec2 vQ; varying float vG; uniform vec3 uC; uniform float uK; void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float s=pow(abs(sin(t*5.+1.)),14.)*.5+pow(abs(sin(t*3.)),22.)*.6; float g=exp(-r*6.)*2.+s*exp(-r*3.2)*.9; g*=smoothstep(1.,.5,r)*(1.-uK)*(1.-uK)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*g+vec3(1.)*g*g*.16,1.); }",{depthTest:!0}),ink:n(zo,xh,"",{fragmentShader:`varying vec2 vQ; uniform float uK; ${an} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float q=t*3.183,id=floor(q),w=1.-abs(fract(q)-.5)*2.,h=h3(vec3(id,uS,1.)); float e=mix(.12,.3+h*.68,w*w)*(1.-uK*uK)-r;
          float ink=smoothstep(.02,.03,e),red=smoothstep(-.035,.0,e)*(1.-ink); float a=max(ink,red)*(1.-smoothstep(.7,1.,uK)); gl_FragColor=vec4(vec3(1.,.04,.07)*red*a,a); }`.replace("uniform float uK;","uniform float uK,uS;")})}}),this.i=0}add(e,t,n,i,s,a,o){let l=this.pool[this.i=(this.i+1)%this.pool.length];for(let c of["shell","disc","flash","ink"])l[c].visible=!1;return l.m=l[e==="ring"?"disc":e],l.m.visible=!0,l.m.position.copy(t),l.t=0,l.life=a,l.r0=i,l.r1=s,l.u.uC.value.copy(n),l.u.uS.value=Math.random()*90,e==="disc"?(l.m.position.y=.13,l.m.rotation.set(-Math.PI/2,0,0)):e==="ring"&&l.m.quaternion.setFromUnitVectors(Sh.set(0,0,1),o),l}update(e){for(let t of this.pool){if(!t.m||!t.m.visible)continue;t.t+=e;let n=t.t/t.life;if(n>=1){t.m.visible=!1;continue}t.u.uK.value=n,t.m.scale.setScalar(t.r0+(t.r1-t.r0)*(t.r1>t.r0?1-(1-n)**2.6:n*n))}}},af=48,_h=class{constructor(e){let t=new Di;t.setAttribute("position",new $e([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),t.setIndex([0,2,1,0,3,2]),this.g=t,this.i=0,this.list=Array.from({length:af},()=>({t:1e3}));let n=i=>{let s=new In(new Float32Array(af*4),4);return s.setUsage(aa),t.setAttribute(i,s),s};this.aP=n("iP"),this.aD=n("iD"),this.aC=n("iC"),this.m=new Oe(t,new pt({transparent:!0,depthWrite:!1,side:yt,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,blending:cs,blendSrc:hs,blendDst:Ui,vertexShader:"attribute vec4 iP,iD,iC; varying vec2 vQ; varying vec4 vD,vC; varying float vL; void main(){ vQ=position.xz; vD=iD; vC=iC; vL=iP.z/iP.w; vec2 d=iD.xy, s=vec2(-d.y,d.x), w=iP.xy+d*position.x*iP.z+s*position.z*iP.w; gl_Position=projectionMatrix*viewMatrix*vec4(w.x,.055,w.y,1.); }",fragmentShader:`varying vec2 vQ; varying vec4 vD,vC; varying float vL; ${an} void main(){ float t=vD.z, fade=1.-smoothstep(11.,15.,t), hot=exp(-t*.55), a=0., g=0.; float s=vC.w;
        if(vD.w<.5){ float n=n3(vec3(vQ.x*vL*2.,s,1.))-.5, w=(1.-vQ.x*vQ.x)*(.55+.5*n), y=abs(vQ.y+n*.35); a=smoothstep(w,w*.55,y)*.92; float soil=smoothstep(w*1.9,w*.8,y)*.55*n3(vec3(vQ*vec2(vL*6.,5.),s)); g=smoothstep(w*.62,w*.0,y)*hot*1.4; a=max(a,soil); if(w<=0.) discard; }
        else { float r=length(vQ), an=atan(vQ.y,vQ.x); if(r>1.) discard; vec2 q=vQ*3.2; float c=1.; for(int k=0;k<2;k++){ float e=abs(n3(vec3(q*(1.+float(k)*1.1)+vec2(s,-s),s+float(k)*5.))-.5); c=min(c,e*(1.+float(k)*.5)); } float reach=1.-r*r*(.8+.35*sin(an*5.+s)); float line=smoothstep(.050*reach,.006,c)*step(0.,reach); float burnt=smoothstep(.62,.0,r+(n3(vec3(vQ*5.,s))-.5)*.5); a=max(line*.95,burnt*.80); g=line*hot*1.7*smoothstep(1.,.2,r)+burnt*exp(-t*2.2)*.5; }
        a*=fade; vec3 col=vec3(.030,.018,.014)*a+(vC.rgb+vec3(.35)*g*g*.5)*g*fade; if(a+g<.01) discard; gl_FragColor=vec4(col,a);
        #include <colorspace_fragment>
      }`})),this.m.frustumCulled=!1,this.m.renderOrder=1,this.m.visible=!1,e.add(this.m)}put(e,t,n,i,s,a,o,l){if(Math.abs(e)>15||Math.abs(t)>15)return;let c=this.i=(this.i+1)%af;this.list[c].t=0,this.aP.setXYZW(c,e,t,n,i),this.aD.setXYZW(c,s,a,0,o),this.aC.setXYZW(c,l.r,l.g,l.b,Math.random()*40),this.aP.needsUpdate=this.aC.needsUpdate=!0}slash(e,t,n,i){let s=Math.hypot(t.x,t.z);s<.2||this.put(e.x,e.z,n,.05+n*.05,t.x/s,t.z/s,0,i)}crack(e,t,n){let i=Math.random()*6.28;this.put(e.x,e.z,n,n,Math.cos(i),Math.sin(i),1,t)}update(e){let t=!1;this.list.forEach((n,i)=>{if(n.t>15){this.aP.setZ(i,0),this.aP.setW(i,1e-4);return}n.t+=e,t=!0,this.aD.setZ(i,n.t)}),this.m.visible=t,t&&(this.aD.needsUpdate=this.aP.needsUpdate=!0)}},yh=class{constructor(e){this.k=0,this.u={uK:{value:0},uP:{value:new P}},this.m=new Oe(new Xn(5,24,16),new pt({...Ho,side:_n,depthTest:!1,uniforms:this.u,vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vW; uniform float uK; uniform vec3 uP; void main(){ float d=max(dot(normalize(vW-cameraPosition),normalize(uP-cameraPosition)),0.); float a=uK*.86; gl_FragColor=vec4(vec3(.5,.0,.015)*pow(d,14.)*a,a); }"})),this.m.renderOrder=8,this.m.visible=!1,this.m.frustumCulled=!1,e.add(this.m)}hit(e){this.k=1,this.u.uP.value.copy(e)}update(e,t){this.k=Math.max(0,this.k-e/.55);let n=this.k;this.m.visible=n>0,this.u.uK.value=n*n*(3-2*n),this.m.position.copy(t)}},JM=["blue_form","blue_grab","blue_throw","blue_end","red_charge","red_burst","red_fizzle","clash","dummy_hit","dummy_land","punch_wind","dummy_grab","palm_hit","palm_launch","max_ready","max_push","max_sweep","max_end","maxred_charge","maxred_burst","ce_on","ce_off","purple_charge","flick","purple_shot","purple_nuke","ko","black_flash","saw_cut","heal_bone","heal_flesh","heal_cloth","void_cast","void_break","slash","cleave","flesh_cut","rip","fire_lit","fire_smash","fire_shot","fire_boom","slash2","slash3","thump","heal_fast","shrine_cast","shrine_rise","heart_rip","world_cut"],QM=["shrine_loop","heart_beat","fire_loop","blue_gather","blue_pull","max_blue","ce_loop","purple_loop","saw_loop","void_loop"],Mh=class{constructor(){this.buf={},this.loops={},this.last={},this.log=[],this.raw=[...JM.map(e=>[e,`assets/sfx/${e}.mp3`]),...QM.map(e=>[e,`assets/sfx/${e}.wav`])].map(([e,t])=>[e,fetch(t).then(n=>{if(!n.ok)throw new Error(t);return n.arrayBuffer()}).catch(n=>(console.error("sound",n),null))])}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.002,n.release.value=.18,this.vol=t.createGain(),this.vol.gain.value=.9,this.vol.connect(n),n.connect(t.destination);let i=(s,a,o)=>{let l=Math.floor(t.sampleRate*s),c=t.createBuffer(2,l,t.sampleRate);for(let h=0;h<2;h++){let u=c.getChannelData(h),d=0;for(let f=Math.floor(o*t.sampleRate);f<l;f++){let p=f/l;d+=(Math.random()*2-1-d)*a*(1-p*.7),u[f]=d*(1-p)**3.2}}return c};this.wet=[[.9,.5,.012,.16],[3.2,.22,.03,0]].map(([s,a,o,l])=>{let c=t.createConvolver(),h=t.createGain();return c.buffer=i(s,a,o),h.gain.value=l,this.vol.connect(c),c.connect(h),h.connect(n),h}),this.space(this.big||0);for(let[s,a]of this.raw)a.then(o=>o&&t.decodeAudioData(o)).then(o=>{o&&(this.buf[s]=o)}).catch(o=>console.error("sound",s,o))}space(e){if(this.big=e,!this.wet)return;let t=this.ctx.currentTime;this.wet[0].gain.setTargetAtTime(e?.05:.16,t,.3),this.wet[1].gain.setTargetAtTime(e*.55,t,.3)}_at(e){let t=this.ctx.createPanner();return t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.4,t.rolloffFactor=.75,this._move(t,e),t.connect(this.vol),t}_move(e,t){e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z):e.setPosition(t.x,t.y,t.z)}listen(e,t){if(!this.ctx)return;let n=this.ctx.listener,i=Sh.set(0,0,-1).applyQuaternion(t),s=lf.set(0,1,0).applyQuaternion(t);n.positionX?(n.positionX.value=e.x,n.positionY.value=e.y,n.positionZ.value=e.z,n.forwardX.value=i.x,n.forwardY.value=i.y,n.forwardZ.value=i.z,n.upX.value=s.x,n.upY.value=s.y,n.upZ.value=s.z):(n.setPosition(e.x,e.y,e.z),n.setOrientation(i.x,i.y,i.z,s.x,s.y,s.z))}play(e,{p:t=null,vol:n=1,rate:i=1,from:s=0,gap:a=0}={}){let o=this.ctx,l=this.buf[e];if(!o||!l||o.currentTime-(this.last[e]??-9)<a)return null;this.last[e]=o.currentTime;let c=o.createBufferSource(),h=o.createGain();c.buffer=l,c.playbackRate.value=i*(a||t?1+(Math.random()-.5)*.09:1),h.gain.value=n,c.connect(h);let u=t&&this._at(t);return h.connect(u||this.vol),c.start(0,s),c.onended=()=>{h.disconnect(),u&&u.disconnect()},this.log.push(e),this.log.length>60&&this.log.shift(),{move:d=>u&&this._move(u,d),stop:(d=.06)=>{h.gain.setTargetAtTime(0,o.currentTime,d/3),c.stop(o.currentTime+d*2)}}}loop(e,t,n,i=1){let s=this.ctx,a=this.buf[e];if(!s||!a)return;let o=this.loops[e];if(!o){if(t<=0)return;let l=s.createBufferSource(),c=s.createGain(),h=this._at(n);l.buffer=a,l.loop=!0,c.gain.value=0,l.connect(c),c.connect(h),l.start(),o=this.loops[e]={s:l,g:c,pan:h,v:0}}t>0&&this._move(o.pan,n),t!==o.v&&(o.g.gain.setTargetAtTime(t,s.currentTime,t>o.v?.05:.09),o.v=t),t>0&&o.s.playbackRate.setTargetAtTime(i,s.currentTime,.08)}};var Ot=new se(.56,.1,1),Vo=new se(.85,.7,1),T0=new se(.5,.42,.5),En={settle:.3,redAt:0,blueAt:1.1,mergeAt:2.2,done:4.8,together:.2,shotSpeed:27,hold:25},bh=class{constructor(e,t,n){this.P=t,this.land=n,this.r=new di(e,xe,-1),this.b=new di(e,Ne,1),this.o=new di(e,Ot,1,2),this.boom=new di(e,Ot,-1,2),this.bolt=new di(e,xe,-1),this.boom.disks.forEach(i=>{i.visible=!1}),this.state=null,this.t=0,this.wait=0,this.pos=new P,this.rp=new P,this.bp=new P,this.flick=[0,0],this.fresh=[!1,!1],this.shots=[],this.nukes=[],this.ending=null,this.scorch=0,this.scar=0,this.join=0}get busy(){return this.state==="make"||this.state==="ready"}cancel(e){let{parts:t,sound:n}=this.P.fx;this.busy&&(this.snd&&(this.snd.stop(.15),this.snd=null),e||n.play("red_fizzle",{p:this.pos}),t.outflow(this.pos,.1,Ot,60,3,.01,.5),this.state=null,this.P.say("purple-cancelled"))}update(e,t,n){let i=this.P,{parts:s,arcs:a,shocks:o,sound:l}=i.fx,c=i.kin,h=c[0].palm.clone().add(c[1].palm).multiplyScalar(.5),u=i.flat,d=jM.set(-u.z,0,u.x),f=i.beat,p=t.every(m=>m.trigger>.5&&m.grip<.5),x=c[0].palm.distanceTo(c[1].palm)<En.together*(this.state==="make"?1.8:1),g=0;if(this.near=p&&x,this.flick=this.flick.map(m=>Math.max(0,m-e)),this.state||(this.wait=this.near&&i.ce&&!i.hold&&!i.blues.some(m=>m.on&&m.state==="held")?this.wait+e:0,this.near&&!i.ce&&i.needCE(),this.wait>En.settle&&(this.state="make",this.t=0,this.lost=0,this.wait=0,this.said=0,this.snd=l.play("purple_charge",{rate:4.8/En.done,vol:1.1}),i.say("purple-start"))),this.join=ht(this.join,this.state==="make"?1:0,mt(10,e)),this.join>.02&&t.forEach((m,v)=>{m.p.addScaledVector(ma.copy(h).addScaledVector(c[v].out,-.036).sub(m.p),this.join*.9)}),this.state==="make"){if(this.lost=this.near?0:this.lost+e,this.lost>.5)return this.cancel();this.t+=e;let m=this.t,v=cf.copy(h).addScaledVector(u,.42);v.y+=.12;let S=Ze(En.redAt,En.blueAt*.9,m),y=Ze(En.blueAt,En.mergeAt*.97,m),M=Ze(En.mergeAt,En.done-.5,m),b=Ze(En.done-.75,En.done,m),_=M*M*9,w=ht(.52,0,M),C=Math.cos(_)*w,T=Math.sin(_)*w*.55,A=M*.012;this.pos.copy(v),this.rp.copy(v).addScaledVector(d,C+I(-A,A)),this.rp.y+=T,this.bp.copy(v).addScaledVector(d,-C+I(-A,A)),this.bp.y-=T,this.said<1&&(this.said=1,o.add("flash",this.rp,xe,.2,1.1,.4),i.say("purple-red")),this.said<2&&m>En.blueAt&&(this.said=2,o.add("flash",this.bp,Ne,.2,1.1,.4),i.say("purple-blue")),this.said<3&&m>En.mergeAt&&(this.said=3,i.say("purple-merging"));let N=S*(.1+M*.03)*(1-b),D=y*(.1+M*.03)*(1-b);if(this.r.set(this.rp,N,1+M*.5,e),this.b.set(this.bp,D,1+M*.5,e),this.o.set(v,M>.55?Ze(.55,1,M)*.1+b*.2:0,.6+M*.8,e),M<.98&&Bt(this.rp,xe,1.8*S*(1-b),4,-1.6*S),y&&Bt(this.bp,Ne,1.8*y*(1-b),4,1.6*y),M>.3&&Bt(v,Ot,3.5*M,4+M*7,-2*M),i.out.lift=Math.max(i.out.lift,.3+M),i.out.flutter=1,i.out.aura.set(.14*S,.02,.3*y).multiplyScalar(.5+M),f&&(S&&s.outflow(this.rp,.05,xe,2,1.6,.006,.4),y&&s.inflow(this.bp,.15,.6,Ne,3,10,.007),M>.05)){for(let B=0;B<1+M*3;B++)Math.random()<.3+M*.6&&a.add(this.rp,this.bp,Math.random()<.5?xe:Ne,.006+M*.008,.1,.3);s.inflow(v,.4,2.2,Ot,Math.floor(2+M*7),14,.008),s.chips(n.p,2.2,Math.floor(M*3),1.6,.6)}(this.pulse=(this.pulse||0)-e)<0&&M>.05&&(this.pulse=ht(.4,.1,M),o.add("shell",v,Ot,1.6+M,.1,.35)),i.both(.1+S*.1+y*.15+M*.55,20),m>=En.done&&(this.state="ready",this.t=0,this.snd=null,this.fresh=[!1,!1],this.size=.3,o.add("flash",v,Ot,1,5,.55),o.add("flash",v,vt,.4,2.2,.3),o.add("shell",v,Ot,.2,6,.8),o.add("disc",v,Ot,.3,9,.9),s.outflow(v,.3,Ot,140,8,.015,.8),i.boomRing(v,Ot,.8,14),i.both(1,400),i.say("purple-ready"))}else if(this.state==="ready"){this.t+=e;let m=t[1].gone?0:1;if(t[0].gone&&t[1].gone)return this.cancel();t.forEach((M,b)=>{M.trigger<.3&&(this.fresh[b]=!0)}),this.size=ht(this.size,.62,mt(2.5,e));let v=this.aim(m),S=cf.copy(c[m].palm).addScaledVector(v,.5+this.size*1.25);S.y=Math.max(S.y,this.size+.1),this.pos.lerp(S,mt(11,e)),this.r.set(this.rp,0,0,e),this.b.set(this.bp,0,0,e),this.o.set(this.pos,this.size,1.25,e),this.halo(this.pos,this.size,e,1),i.out.lift=1,i.out.flutter=1,i.out.aura.set(.2,.04,.42),i.both(.3,20),g=.8;let y=t.findIndex((M,b)=>this.fresh[b]&&M.trigger>.5);y>=0?this.shoot(y):this.t>En.hold&&this.cancel()}else this.r.set(this.rp,0,0,e),this.b.set(this.bp,0,0,e),this.shots.length||this.o.set(this.pos,0,0,e);this.fly(e),this.blow(e),this.shots.some(m=>m.purple)&&(g=1),l.loop("purple_loop",g,this.shots.find(m=>m.purple)?.p||this.pos,this.state==="ready"?1:1.3),this.scorch=Math.max(0,this.scorch-e/25),this.scar=Math.max(0,this.scar-e/25),this.land.cut[1].y=de(this.scar*4),this.land.blobs[2].w=de(this.scorch*3)*.78}pose(e){this.state==="ready"?e.forEach((t,n)=>{t.raw!=="fist"&&n===(e[1].gone?0:1)&&(t.pose="flick")}):this.state==="make"&&e.forEach(t=>{t.pose="pray",t.charge=de(this.t/En.done)*.6}),this.flick.forEach((t,n)=>{t>0&&(e[n].pose="flicked")})}aim(e){return this.P.avatar.fdir[e].clone().lerp(this.P.fwd,.35).normalize()}halo(e,t,n,i){let{parts:s,arcs:a,shocks:o}=this.P.fx;if(Bt(e,Ot,3*i,6+t*8,-2.6),this.P.beat){s.inflow(e,t*2,t*5.5,Ot,5,16,.012),s.outflow(e,t,Vo,2,3,.007,.4);for(let l of[xe,Ne,Vo])Math.random()<.4&&a.add(e.clone().addScaledVector(ge(),t*.9),e.clone().addScaledVector(ge(),t*I(1.5,2.6)),l,.008+t*.012,.12,.4);e.y<3&&(s.chips(e,2+t,2,1.6,1),s.rocks(e,2+t,1,2,e))}(this.pulse=(this.pulse||0)-n)<0&&(this.pulse=.3,o.add("shell",e,Ot,t,t*3.4,.5))}shoot(e){let t=this.P,{parts:n,shocks:i,sound:s}=t.fx,a=this.aim(e);this.flick[e]=.7,this.state=null,t.reds[e].spent=!0,this.shots.push({purple:!0,p:this.pos.clone(),dir:a,r:this.size,t:0,ring:0}),s.play("flick",{p:t.kin[e].palm,vol:1.2}),s.play("purple_shot",{vol:1.7}),t.both(1,500),t.say("purple-shot"),i.add("flash",this.pos,Ot,1,4.5,.3);for(let o=0;o<4;o++)t.later(o*.05,()=>i.add("ring",this.pos.clone().addScaledVector(a,o*.8),Ot,.4,2.4+o*.5,.5,a));t.streaks(this.pos,a,Ot,90,14,40,.3),n.chips(t.kin[e].palm,2.5,80,5,6),t.boomRing(this.pos,Ot,1,20)}redBolt(e,t){let n=null,i=.82;for(let s of this.P.blues)if(s.on&&(s.state==="hang"||s.state==="max")){let a=s.p.clone().sub(e).normalize().dot(t);a>i&&(i=a,n=s)}this.shots.push({p:e.clone(),dir:t.clone(),r:.24,t:0,ring:0,to:n})}fly(e){let t=this.P,{parts:n,shocks:i}=t.fx,s=!1;this.shots=this.shots.filter(a=>{a.t+=e,a.to&&a.to.on&&a.dir.lerp(ma.copy(a.to.p).sub(a.p).normalize(),mt(14,e)).normalize(),a.p.addScaledVector(a.dir,(a.purple?En.shotSpeed*Ze(-.1,.25,a.t):26)*e);let o=Math.max(Math.abs(a.p.x),Math.abs(a.p.z))>Pt-.5;if(a.purple){if(a.r=ht(a.r,1.25,mt(4,e)),a.p.y<a.r*.75&&(a.p.y=a.r*.75,a.dir.y=Math.max(0,a.dir.y),a.dir.normalize()),this.pos.copy(a.p),this.o.set(a.p,a.r,1.4,e),this.halo(a.p,a.r,e,1.2),t.out.flutter=1,a.p.y<3.2){let l=this.land.cut;a.cut||(a.cut=!0,this.scar=0,l[0].set(a.p.x,a.p.z,a.p.x,a.p.z)),this.scar=1,l[0].z=a.p.x,l[0].w=a.p.z,l[1].x=a.r*1.15}return t.beat&&(t.streaks(a.p,a.dir.clone().negate(),Ot,12,5,18,.6),a.p.y<3.5&&(n.chips(a.p,1.6,14,7,4),n.smoke(ma.set(a.p.x,.3,a.p.z),.6,2,T0,3,.9))),(a.ring-=e)<0&&(a.ring=.06,i.add("ring",a.p,Ot,a.r,a.r*3,.4,a.dir)),t.each(l=>{!l.dead&&l.center.distanceTo(a.p)<a.r+1.1&&(l.launch(a.dir,30),t.hit(9999,"#d9a8ff"),a.end??=a.t+.4)}),o||a.t>(a.end??1.5)||a.t>1.5?(this.o.set(a.p,0,0,e),this.nuke(a.p,.85),!1):!0}s=!0,this.bolt.set(a.p,a.r,1.3,e),Bt(a.p,xe,3,6,-2.5),t.beat&&(t.streaks(a.p,a.dir.clone().negate(),xe,8,3,12,.5),n.outflow(a.p,.1,xe,4,3,.01,.35),a.p.y<2.5&&n.chips(a.p,.8,4,4,2));for(let l of t.blues)if(l.on&&(l.state==="hang"||l.state==="max")&&l.p.distanceTo(a.p)<l.r+.75)return l.on=!1,l.vis.set(l.p,0,0,e),this.bolt.set(a.p,0,0,e),t.say("red-meets-blue"),this.nuke(l.p,1.25,!0),!1;return o||a.t>.95&&!a.to||a.t>2||a.p.y<.1?(i.add("flash",a.p,xe,.5,3,.3),i.add("shell",a.p,xe,.2,3,.5),n.outflow(a.p,.2,xe,60,8,.015,.5),!1):!0}),s||this.bolt.set(this.pos,0,0,e)}nuke(e,t,n){let i=this.P,{parts:s,arcs:a,shocks:o,sound:l}=i.fx,c=e.clone(),h=.5;c.y=Math.max(c.y,1.2),i.say("hollow-purple-nuke"),l.play("purple_nuke",{vol:2}),i.both(.4,450);for(let u=0;u<4;u++)i.later(u*.1,()=>{o.add("shell",c,u%2?xe:Ne,6*t,.1,.3),s.inflow(c,2,9,u%2?xe:Ne,26,34,.025);for(let d=0;d<4;d++)a.add(c,c.clone().addScaledVector(ge(),2.5),d%2?xe:Ne,.04,.16,.35)});n&&o.add("flash",c,vt,.5,4,.3),i.later(h,()=>{let u=Math.max(2,i.headP.distanceTo(c)-2);this.nukes.push({p:c,t:0,m:t,r:Math.min(7.5*t,u)}),i.both(1,1200),o.add("flash",c,Ot,4,17*t,.7),o.add("flash",c,vt,2,8*t,.35),o.add("shell",c,vt,.5,8*t,.45),o.add("shell",c,Ot,.5,17*t,1.3),o.add("disc",c,Ot,1,24*t,1.5);for(let f=1;f<4;f++)i.later(f*.17,()=>{o.add("shell",c,f%2?Vo:Ot,1,(9+f*4)*t,1.1),o.add("disc",c,Ot,1,(12+f*6)*t,1.2)});s.outflow(c,.5,Ot,330,24*t,.04,1.1),s.outflow(c,.5,Vo,90,13,.025,1),s.chips(c,6*t,170,13,9);for(let f=0;f<14;f++)a.add(c,c.clone().addScaledVector(ge(),I(3,8)*t),[Ot,xe,Ne][f%3],.06,.35,.28);i.boomRing(c,Ot,2.2,20);let d=this.land.blobs[2];d.x=c.x,d.y=c.z,d.z=7*t,this.scorch=1,i.each(f=>{let p=f.center.clone().sub(c),x=p.length();!f.gone&&x<17*t&&(f.launch(p.setY(Math.abs(p.y)+2.5).normalize(),34),f.dead||i.hit(9999,"#d9a8ff"))})})}blow(e){let t=this.P,{parts:n,arcs:i}=t.fx;this.nukes=this.nukes.filter(s=>{s.t+=e;let a=1-(1-de(s.t/.9))**3,o=1-Ze(1,1.9,s.t);if(s.t<1.9?(this.boom.set(s.p,s.r*(.15+.85*a)*(.6+.4*o),1.5*o,e),Bt(s.p,Ot,7*o,24*s.m,-3*o),t.out.flutter=1):this.boom.set(s.p,0,0,e),t.beat&&s.t<1.5){let l=1+s.t*5.5;n.smoke(ma.set(s.p.x,l,s.p.z),1.2,2,new se(.34,.2,.42),3,2.2*s.m),n.smoke(ma.set(s.p.x,.5,s.p.z),3+s.t*5,2,T0,6,1.6),s.t<1.2&&i.add(s.p,s.p.clone().addScaledVector(ge(),s.r*1.3),[Ot,xe,Ne][Math.random()*3|0],.05,.2,.3)}if(t.beat&&s.t<4)for(let l=0;l<3;l++)n.add({p:ma.set(s.p.x+I(-9,9)*s.m,I(.5,9),s.p.z+I(-9,9)*s.m),v:cf.set(I(-.3,.3),I(-.5,.3),I(-.3,.3)),c:Math.random()<.3?Vo:Ot,s:I(.01,.026),life:I(1.4,3),drag:.2,st:.02});return s.t<4})}},ma=new P,cf=new P,jM=new P;var ot={circleTurns:1.5,handsApart:1,redWait:.4,redCharge:2.4,redReach:15,redPower:25,bluePull:52,blueReach:14,blueLife:5.5,maxBlueCharge:2.2,maxBlueFeed:5,maxBluePull:105,maxBlueReach:22,maxBlueSpeed:24,maxRedWindow:2.5,maxRedCharge:2,maxRedTimes:2,sukuna:1.6,hangTime:40,blackFlash:1/3,hurt:{fist:20,ceFist:90,black:2.5,wind:70,palm:[40,50,130],bluePerSec:45,maxBluePerSec:95,maxBlueEnd:700,red:300},punchSpeed:2,punchPower:13,palmSpeed:1.1,palmHits:3,palmLaunch:27},wn=new se(.72,.86,1),wh=new se(1,.45,.35),ms=new se(.62,.55,.42),uf=class{constructor(){this.h=[0,1].map(()=>({last:null,dir:null,w:new P,idle:0})),this.progress=0}update(e,t,n,i){let s=t.distanceTo(n)<ot.handsApart,a=ot.circleTurns*Math.PI*2;return[t,n].forEach((o,l)=>{let c=this.h[l];if(c.idle+=e,!c.last){c.last=o.clone();return}let h=o.clone().sub(c.last),u=h.length();if(u>.5){c.last.copy(o),c.dir=null;return}if(u>=.025){if(h.divideScalar(u),c.dir&&s&&i&&c.idle<.3){let p=de(c.dir.dot(h),-1,1);if(p<-.3)c.w.multiplyScalar(.4);else{let x=new P().crossVectors(c.dir,h),g=x.length();g>1e-4&&c.w.addScaledVector(x,Math.acos(p)/g)}}c.dir=h,c.last.copy(o),c.idle=0}let d=!i||!s?8:c.idle>.25?4:.5,f=c.w.length();f>0&&c.w.setLength(de(f-d*e,0,a*1.15))}),this.progress=de(Math.min(this.h[0].w.length(),this.h[1].w.length())/a),this.progress}clear(){this.h.forEach(e=>e.w.set(0,0,0)),this.progress=0}},Th=class{become(e,t){this.ce&&this.setCE(!1),this.ceK=0,this.hold&&(this.dummy.release(),this.hold=null),this.domain?.stop(),this.shrine?.stop(),this.heart?.clear(),this.purple.busy&&this.purple.cancel(!0),this.sukuna.clear();for(let n of this.blues)n.on&&this.implode(n);this.circle.clear(),this.reds.forEach(n=>{n.snd&&n.snd.stop(),n.snd=null,n.said=!1,n.t=n.win=0,n.max=!1,n.vis.set(n.p,0,0,0)}),this.who=e,this.avatar=t,this.tone=e==="gojo"?Ne:xe,this.mul=e==="gojo"?1:ot.sukuna,this.say("play-"+e)}constructor(e,t,n,i,s,a){Object.assign(this,{fx:t,foes:n,dummy:n[0],avatar:i,hud:a}),this.who="gojo",this.tone=Ne,this.mul=1,this.ce=!1,this.ceT=0,this.ceK=0,this.pressed=!1,this.headP=new P,this.dot=0,this.dotT=0,this.purple=new bh(e,this,s),this.circle=new uf,this.blues=[0,1].map(()=>({on:!1,vis:new di(e,Ne,1),p:new P,v:new P})),this.seed=new di(e,Ne,1),this.reds=[0,1].map(()=>({t:0,mt:0,win:0,spent:!1,vis:new di(e,xe,-1),p:new P})),this.kin=[0,1].map(()=>({trail:[],v:new P,sp:0,palm:new P,out:new P})),this.prevGrip=[!1,!1],this.shock={t:9},this.clock=0,this.tick=0,this.timers=[],this.gusts=[],this.punch=[0,1].map(()=>({ready:!0,cool:0})),this.hold=null,this.ext=0,this.fwd=new P(0,0,-1),this.flat=new P(0,0,-1),this.out={lift:0,flutter:0,aura:new P},this.log=[],this.haptic=()=>{}}each(e){let t=this.dummy;for(let n of this.foes)this.dummy=n,e(n);this.dummy=t}target(){if(this.hold||this.punch.some(n=>n.pow||n.swing>0))return;let e=null,t=1e9;for(let n of this.foes){let i=hf.copy(n.center).sub(this.headP).setY(0),s=i.length()||.01,a=Math.min(...this.kin.map(l=>n.near(l.palm).d)),o=a<.5?a-9:s*(1.7-i.dot(this.flat)/s);(n.dead||n.gone)&&(o+=40),n===this.dummy&&(o-=.12),o<t&&(t=o,e=n)}this.dummy=e}say(e){this.log.push({e,t:+this.clock.toFixed(2)}),this.log.length>60&&this.log.shift()}later(e,t){this.timers.push({t:this.clock+e,fn:t})}setCE(e){let{parts:t,arcs:n,shocks:i,sound:s}=this.fx,a=this.headP.clone().setY(this.headP.y*.55);if(e!==this.ce)if(this.ce=e,this.ceT=0,this.say(e?"ce-on":"ce-off"),s.play(e?"ce_on":"ce_off",{vol:e?1.4:.9}),this.both(e?1:.4,e?350:120),e){let o=this.tone;i.add("disc",a,o,.3,6,.8),i.add("disc",a,vt,.2,3,.5),i.add("shell",a,o,.3,4,.7),t.chips(a,1.6,60,5,3),t.smoke(new P(a.x,.2,a.z),.5,8,ms,4,.7),this.boomRing(a,o,.8,13);for(let l=0;l<70;l++){let c=I(6.28),h=I(.3,.8);t.add({p:new P(a.x+Math.cos(c)*h,I(.1,1.2),a.z+Math.sin(c)*h),v:new P(Math.cos(c)*.5,I(2,7),Math.sin(c)*.5),c:Math.random()<.2?vt:o,s:I(.01,.028),life:I(.4,1),drag:1.4,st:.06})}for(let l=0;l<6;l++)n.add(a,a.clone().addScaledVector(ge(),I(.7,1.5)),o,.012,.25,.35)}else{let o=this.tone;this.purple.busy&&this.purple.cancel();for(let l of this.blues)l.on&&(l.state==="hover"||l.state==="held")&&this.implode(l);this.circle.clear(),t.outflow(a,.4,o,40,1.5,.01,.8)}}needCE(){this.hud.hint("Press X + A for Cursed Energy")}aura(e){let{parts:t,arcs:n}=this.fx,i=this.avatar.bones;if(this.ceT+=e,this.ceK=ht(this.ceK,this.ce?1:0,mt(5,e)),this.fx.sound.loop("ce_loop",this.ce?.32:0,this.headP),!this.ce)return;let s=this.tone;this.out.aura.set(...this.avatar.look.energy).multiplyScalar(.75),this.out.flutter=.35,this.out.lift=.28;let a=this.zone>0;if(this.zone=Math.max(0,(this.zone||0)-e),this.beat){for(let o=0;o<6;o++){let l=i[E0[Math.random()*E0.length|0]].getWorldPosition(new P);if(l.distanceTo(this.headP)<.34)continue;let c=ge().setY(0).multiplyScalar(I(.05,.12));t.flame(l.add(c),new P(c.x*1.5,I(.6,1.3),c.z*1.5),I(.06,.12),.36,s,.85,.72)}this.kin.forEach((o,l)=>{if(this.lost[l])return;let c=this.enchant[l],h=this.hq[l];for(let u=0;u<(c?3:1);u++){let d=ge().multiplyScalar(.045).add(o.palm);c&&d.addScaledVector(this.fingers(h),.03),t.flame(d,ge().multiplyScalar(.18).addScaledVector(o.v,-.22).add(hf.set(0,c?.75:.5,0)),c?I(.05,.085):I(.022,.036),c?.26:.22,s,1,c?.55:.66)}Math.random()<(c?.12:.03)&&n.add(o.palm,o.palm.clone().addScaledVector(ge(),I(.1,.2)),s,.004,.1,.35),a&&Math.random()<.22&&(n.add(o.palm,o.palm.clone().addScaledVector(ge(),I(.12,.3)),vt,.008,.13,.35,!0),t.sparks(o.palm,1,.5,1.6,.008,.3))})}this.kin.forEach((o,l)=>{this.enchant[l]&&Bt(o.palm,s,.8,.9,0)})}fingers(e){return tS.set(0,-1,0).applyQuaternion(e)}hit(e,t="#fff",n){let i=this.dummy;if(i.dead||(this.hud.damage(e,i.center,t),n&&this.hud.damage(n,i.center,t),!i.hurt(e)))return;this.say("dummy-killed");let{parts:s,shocks:a,sound:o}=this.fx;o.play("ko",{p:i.center,vol:1.4}),a.add("flash",i.center,vt,.5,2.6,.35),a.add("shell",i.center,wh,.2,2.6,.5),s.outflow(i.center,.2,wh,70,6,.014,.7),this.both(.8,200)}bleed(e,t,n){let i=this.dummy;i.dot=(i.dot||0)+e*t,i.dotT=(i.dotT||0)+t,i.dotT>.4&&i.dot>=1&&(this.hit(i.dot,n),i.dot=0,i.dotT=0)}both(e,t){this.haptic(0,e,t),this.haptic(1,e,t)}track(e,t){let n=t.getWorldQuaternion(new Mt);e.forEach((i,s)=>{let a=this.kin[s],o=this.avatar.scale;a.out.set(s?-1:1,0,0).applyQuaternion(i.q),a.palm.set((s?-1:1)*.075,-.02,0).multiplyScalar(o).applyQuaternion(i.q).add(i.p);let l=a.trail,c=t.worldToLocal(a.palm.clone());for(l.push({p:c,t:this.clock});l.length>2&&this.clock-l[0].t>.3;)l.shift();let h=l[0];for(let d of l)this.clock-d.t>=.065&&(h=d);let u=this.clock-h.t;u>.01?a.v.copy(c).sub(h.p).divideScalar(u).applyQuaternion(n):a.v.set(0,0,0),a.sp=a.v.length()}),this.rq=n}swipe(){for(let[e,t]of this.kin.entries()){if(this.lost?.[e])continue;let n=t.trail;if(n.length<3)continue;let i=0;for(let o=1;o<n.length;o++)i+=n[o].p.distanceTo(n[o-1].p);let s=n[n.length-1].p.clone().sub(n[0].p),a=s.length();if(a>.4&&a/i>.93&&t.sp>1.3)return{i:e,dir:s.divideScalar(a).applyQuaternion(this.rq)}}return null}update(e,t,n,i){this.clock+=e,this.dtNow=e;let{sound:s}=this.fx,a=n.p;this.beat=(this.tick+=e)>1/60,this.beat&&(this.tick=0);for(let d=this.timers.length;d--;)this.timers[d].t<=this.clock&&this.timers.splice(d,1)[0].fn();this.out.lift=0,this.out.flutter=0,this.out.aura.set(0,0,0),this.fwd.set(0,0,-1).applyQuaternion(n.q),Math.abs(this.fwd.y)<.95&&this.flat.set(this.fwd.x,0,this.fwd.z).normalize(),this.snd={gather:0,gp:null,gr:1,pull:0,pp:null,max:0,mp:null,mr:1},this.track(t,i),this.lost=t.map(d=>d.gone),this.enchant=t.map(d=>this.ce&&d.grip>.5&&d.trigger>.5),this.hq=t.map(d=>d.q),this.headP.copy(n.p),this.target();let o=t[0].face>.5&&t[1].face>.5;o&&!this.pressed&&this.setCE(!this.ce),this.pressed=o,this.aura(e);let l=this.who==="gojo";l&&this.domain?.input(e,t),this.purple.update(e,l?t:eS,n),this.domain?.update(e);{let d=this.blues.some(f=>f.on&&(f.state==="max"||f.state==="sweep"));for(let f of this.foes)f.wait=d}let c=0;l?(c=this.gather(e,t,a),this.poses(e,t,c),this.purple.pose(t),this.domain?.pose(t)):(this.seed.set(this.kin[0].palm,0,0,e),this.pushed=0,this.mid=this.headP,this.shrine.input(e,t),this.sukuna.pose(e,t,n),this.shrine.pose(t),this.heart.pose(e,t)),this.shrine.update(e),this.heart.update(e,t,!l),this.melee(e,t,a),this.sukuna.update(e,t,n,!l);for(let d of this.blues)this.blue(e,d,t,a,c);l&&t.forEach((d,f)=>this.red(e,d,f,c,a)),this.windUpdate(e);let h=this.shock;h.t+=e,it.uS.value.w=h.t*(h.v||15),it.uSA.value=h.t<1.1?(h.power||0)*(1-h.t/1.1):0,h.t<.35&&(Bt(h.p,h.c,5*(1-h.t/.35)*h.power,9*Math.max(1,h.power),0),this.out.flutter=1);let u=this.snd;s.loop("blue_gather",u.gather,u.gp,u.gr),s.loop("blue_pull",u.pull,u.pp),s.loop("max_blue",u.max,u.mp,u.mr)}gather(e,t,n){let{parts:i,arcs:s,shocks:a,sound:o}=this.fx,l=this.reds.some(m=>m.t>ot.redWait||m.max),c=this.blues.some(m=>m.on&&m.state==="held"),h=t.some(m=>m.grip>.5&&m.trigger>.5)||t.some(m=>m.gone)||this.purple.busy||this.purple.near,u=this.mid=this.kin[0].palm.clone().add(this.kin[1].palm).multiplyScalar(.5),d=this.blues.find(m=>m.on&&(m.state==="max"||m.state==="sweep")),f=this.blues.find(m=>m.on&&m.state==="hover"&&m.p.distanceTo(u)<.7),p=this.circle.update(e,t[0].local,t[1].local,!l&&!c&&!h&&!this.hold&&(d||f||this.blues.some(m=>!m.on)));if(!this.ce&&p>.3)return this.needCE(),this.circle.clear(),0;let x=this.kin.map(m=>m.palm.clone().sub(n).dot(this.flat)),g=(x[0]+x[1])/2;if(this.pushed=g-this.ext,this.ext=ht(this.ext,g,mt(3,e)),!d&&!f&&p>.12){let m=Ze(.12,1,p);if(this.seed.set(u,.012+m*.055,.35+m*.8,e),Object.assign(this.snd,{gather:.15+m*.75,gp:u,gr:.85+m*.5}),Bt(u,Ne,m*1.1,2.4,m*.5),this.out.lift=Math.max(this.out.lift,m*.5),this.out.flutter=Math.max(this.out.flutter,m*.5),this.out.aura.set(.02,.1,.3).multiplyScalar(m),this.beat){i.inflow(u,.15,.55,Ne,1+Math.floor(m*4),9,.006);for(let v of this.kin)Math.random()<m*.25&&s.add(v.palm,u,Ne,.004,.09,.3)}this.both(.1+m*.4,20)}else this.seed.set(u,0,0,e);if(!d&&!f&&p>=1){let m=this.blues.find(v=>!v.on);this.circle.clear(),m&&(Object.assign(m,{on:!0,state:"hover",age:0,hand:-1,r:.067,kick:0,q:0,ready:!1,armed:!1,fed:0,idle:0,caught:!1,ending:!1}),m.p.copy(u),m.v.set(0,0,0),a.add("shell",u,Ne,.6,.06,.3),a.add("flash",u,Ne,.5,1.1,.35),o.play("blue_form",{p:u,from:.3}),this.both(.9,120),this.say("blue-made"))}return p}poses(e,t,n){let{sound:i}=this.fx;t.forEach((s,a)=>{let o=s.grip>.5,l=s.trigger>.5,c=this.kin[a],h=this.reds[a];if(s.raw=s.gone?"none":o&&l?"fist":o?"point":l?"two":"open",s.pose=s.raw==="open"?h.max||c.sp>1&&this.hold?"palm":n>.08?"cup":"open":s.raw,s.charge=0,o&&!this.prevGrip[a]){let u=this.blues.find(d=>d.on&&d.state==="hover"&&d.age>.15&&d.p.distanceTo(c.palm)<.24+d.r);if(u)u.state="held",u.hand=a,u.ready=!1,u.q=0,i.play("blue_grab",{p:u.p,vol:.8}),this.haptic(a,.7,60),this.say("blue-grabbed");else if(!this.hold){let d=this.dummy.near(c.palm);d.d<.24&&(this.hold={i:a,k:d.k,hits:0,cool:0,since:0,clear:!0},this.dummy.grab(d.k,c.palm),i.play("dummy_grab",{p:c.palm}),this.haptic(a,.6,70),this.say("dummy-grabbed"))}}this.prevGrip[a]=o})}melee(e,t,n){let{parts:i,arcs:s,shocks:a,sound:o}=this.fx,l=this.dummy,c=this.hold;if(c){let h=t[c.i],u=1-c.i,d=t[u],f=this.kin[u];if(h.pose="grab",c.cool-=e,c.since+=e,c.since>4&&(c.hits=0),h.grip<.35||!l.pin)l.release(),this.hold=null,this.say("dummy-released");else{l.pin.p.copy(this.kin[c.i].palm);let p=l.near(f.palm);if((p.d>.3||f.sp<.5)&&(c.clear=!0),d.raw==="open"&&c.clear&&c.cool<=0&&f.sp>ot.palmSpeed&&p.d<.25){c.hits++,c.cool=.2,c.since=0,c.clear=!1;let x=f.palm.clone(),g=f.v.clone().normalize(),m=c.hits/ot.palmHits;if(this.say("palm-"+c.hits),a.add("flash",x,wn,.25,.6+m*.9,.22),a.add("ring",x,wn,.06,.5+m*1.1,.32,g),a.add("shell",x,wn,.05,.35+m*.5,.28),i.outflow(x,.04,wn,18+c.hits*14,3+c.hits*1.6,.008,.35),i.smoke(x,.08,4,ms,1.6,.22),l.flash(vt,.8),l.shove(x,g,2.5+c.hits),this.haptic(u,.6+m*.4,90),this.haptic(c.i,.4+m*.4,90),c.hits>=ot.palmHits){let v=this.flat.clone().lerp(g,.15).setY(.24).normalize();this.hold=null,l.release(),l.launch(v,ot.palmLaunch),this.hit(ot.hurt.palm[2]*this.mul),this.say("palm-launch"),o.play("palm_launch",{p:x,vol:1.4}),this.both(1,240);for(let S=0;S<4;S++)this.later(S*.05,()=>a.add("ring",x.clone().addScaledVector(v,.3+S*.8),wn,.1,1+S*.5,.5,v));a.add("disc",x,wn,.2,5,.6),i.chips(x,1.2,50,4,4.5),i.smoke(x,.2,12,ms,5,.6),this.streaks(x,v,wn,50,12,26,.3);for(let S=0;S<6;S++)s.add(x,x.clone().addScaledVector(ge(),I(.5,1.4)),wn,.012,.18,.25);this.boomRing(x,wn,.3,18),this.trail=.55}else this.hit(ot.hurt.palm[c.hits-1]*this.mul),o.play("palm_hit",{p:x,rate:.9+c.hits*.14,vol:1.2})}}}this.trail>0&&(this.trail-=e,this.beat&&(i.smoke(l.center,.15,1,ms,.4,.35),this.streaks(l.center,this.flat.clone().negate(),wn,2,1,4,.4))),t.forEach((h,u)=>{let d=this.kin[u],f=this.punch[u];if(f.cool-=e,d.sp<.9&&(f.ready=!0),f.pow){f.swing-=e;let m=()=>{let v=f.pow;return f.pow=0,f.swing=0,v};if(h.raw==="fist"&&l.near(d.palm).d<.17)this.strike(u,f.dir,m());else if(f.swing<=0){let v=m();this.gust(d.palm.clone().addScaledVector(f.dir,.12),f.dir,v)}}else(f.swing=(f.swing||0)-e)>0&&l.near(d.palm).d<.14&&(f.swing=0,this.hit(ot.hurt.fist*this.mul),l.launch(f.dir.clone().setY(.15).normalize(),3.5*this.mul),l.flash(vt,.5),o.play("palm_hit",{p:d.palm,rate:1.15}),this.haptic(u,.8,80),a.add("flash",d.palm,wn,.1,.5,.15),this.say("fist-hit"));if(h.raw!=="fist"||h.pose!=="fist"||!f.ready||f.cool>0||d.sp<ot.punchSpeed)return;let p=d.v.clone().normalize();if(p.dot(this.fwd)<.4)return;if(p.lerp(this.fwd,.4).normalize(),f.ready=!1,f.cool=.22,!this.ce){f.swing=.22,f.dir=p;return}let x=de(d.sp/3,.8,1.6),g=l.near(d.palm).d;if(this.haptic(u,.9,110),!l.dead&&g<.8&&l.center.clone().sub(d.palm).setY(0).normalize().dot(p)>.5){f.swing=.2,f.dir=p,f.pow=x;return}this.gust(d.palm.clone().addScaledVector(p,.12),p,x)})}strike(e,t,n){let{parts:i,shocks:s,sound:a}=this.fx,o=this.dummy,l=this.kin[e].palm.clone().addScaledVector(t,.08);if(this.say("ce-punch"),this.sure||Math.random()<ot.blackFlash)return this.blackFlash(e,l,t,n);o.launch(t.clone().setY(t.y*.5+.22).normalize(),11*n*this.mul),this.hit(ot.hurt.ceFist*n*this.mul);let c=this.tone;o.flash(c,.9),this.both(.4,60),this.haptic(e,1,140),a.play("palm_hit",{p:l,rate:.85,vol:1.3}),a.play("punch_wind",{p:l,vol:.7}),a.play("thump",{p:l,vol:1.2,rate:1.15}),this.fx.freeze=Math.max(this.fx.freeze,.07),s.add("flash",l,c,.2,1.3,.2),s.add("ring",l,wn,.06,1.1,.3,t),s.add("shell",l,c,.05,.8,.3);for(let h=0;h<16;h++)i.flame(l.clone(),ge().multiplyScalar(.6).add(t).multiplyScalar(I(1.5,5)),I(.05,.1),.3,c);this.streaks(l,t,c,26,6,18,.5)}blackFlash(e,t,n,i){let{parts:s,arcs:a,shocks:o,sound:l,shade:c}=this.fx,h=this.dummy;this.say("black-flash"),l.play("black_flash",{vol:1.9}),this.both(1,420),this.zone=6,this.fx.freeze=.15,c.hit(t);let u=ge().cross(n).normalize(),d=(f,p,x,g)=>{for(let m=0;m<f;m++){let v=u.applyAxisAngle(n,6.283/f+I(-.4,.4)).clone().addScaledVector(n,I(-.25,1)).normalize();a.black(t,v,p*I(.6,1.3),x,g)}};o.add("ink",t,xe,.9,1.5,.3),o.add("flash",t,xe,.8,3,.45),d(8,1.7,.034,.32),s.sparks(t,70,2,11,.016,.7),s.outflow(t,.05,xe,60,9,.012,.5),this.later(.13,()=>{let f=h.center.clone();d(5,2.4,.04,.34),o.add("ring",t,xe,.1,3.2,.4,n),o.add("shell",t,xe,.1,2.8,.45),o.add("disc",t,xe,.3,7,.7),s.chips(t,1.6,90,6,5),s.rocks(t,1.2,14,5),s.smoke(new P(f.x,.3,f.z),.4,9,ms,5,.8),this.streaks(t,n,xe,60,12,32,.3),this.boomRing(t,xe,1.2,20)});for(let f=0;f<9;f++)this.later(.2+f*.055,()=>{let p=h.center;for(let x=0;x<2;x++)a.black(p,ge(),I(.4,.9),.017,.14);s.sparks(p,5,1,4,.011,.4)});h.launch(n.clone().setY(n.y*.5+.2).normalize(),26+4*i),h.flash(xe,1),this.hit(ot.hurt.ceFist*ot.hurt.black*i*this.mul,"#ff3344","BLACK FLASH")}gust(e,t,n){let{parts:i,shocks:s,sound:a}=this.fx;this.say("punch-wind"),a.play("punch_wind",{p:e.clone().addScaledVector(t,.6),vol:.9+n*.3,rate:I(.92,1.08)}),this.gusts.push({p:e,dir:t,pow:n,t:0,ring:0}),s.add("flash",e,wn,.15,.7*n,.16),s.add("ring",e,wn,.06,.6*n,.25,t),this.streaks(e,t,wn,34,9,24,.22);for(let o=0;o<9;o++)i.flame(e.clone(),ge().multiplyScalar(.35).add(t).multiplyScalar(I(2,6)),I(.04,.08),.26,this.tone);e.y<1.9&&i.smoke(new P(e.x,.2,e.z).addScaledVector(t,.8),.3,5,ms,2,.4)}streaks(e,t,n,i,s,a,o){for(let l=0;l<i;l++)this.fx.parts.add({p:e.clone().addScaledVector(ge(),.07),v:ge().multiplyScalar(o).add(t).normalize().multiplyScalar(I(s,a)),c:Math.random()<.3?vt:n,s:I(.006,.015),life:I(.18,.5),a:.75,drag:2,st:.05})}windUpdate(e){let{parts:t,shocks:n}=this.fx,i=this.dummy;this.gusts=this.gusts.filter(s=>{s.t+=e,s.p.addScaledVector(s.dir,19*e);let a=.4+s.t*2.2,o=1-s.t/.55;if(o<=0)return!1;if(Bt(new P(s.p.x,Math.max(.2,s.p.y*.35),s.p.z),vt,0,1,-3.2*s.pow*o),(s.ring-=e)<0&&(s.ring=.055,n.add("ring",s.p,wn,a*.35,a*1.15*s.pow,.3,s.dir)),this.beat){let l=new P(0,1,0).cross(s.dir).normalize(),c=new P().crossVectors(s.dir,l);for(let h=0;h<5;h++){let u=s.t*38+h*1.257,d=l.clone().multiplyScalar(Math.cos(u)).addScaledVector(c,Math.sin(u));t.add({p:s.p.clone().addScaledVector(d,a*.6),v:s.dir.clone().multiplyScalar(9).addScaledVector(d,2.5),c:wn,s:.011,life:.32,a:.7*o,drag:3,st:.06})}s.p.y<2.4&&t.chips(s.p,.7*a,3,2.6,1.5)}return this.each(l=>{if(!s.hit?.includes(l)&&!l.gone&&l.center.distanceTo(s.p)<.75+a*.5){(s.hit||=[]).push(l);let c=ot.punchPower*s.pow*(.5+.5*o)*this.mul;l.launch(s.dir.clone().add(new P(0,.28,0)).normalize(),c),this.hit(ot.hurt.wind*s.pow*this.mul),l.flash(vt,.7),this.fx.sound.play("dummy_hit",{p:l.center}),this.say("punch-hit"),n.add("flash",l.center,wn,.3,1.3,.22)}}),!0})}blue(e,t,n,i,s){let{parts:a,arcs:o,shocks:l,sound:c}=this.fx,h=this.dummy,u=this.beat;if(!t.on){t.vis.set(t.p,0,0,e);return}t.age+=e;let d=0,f=0,p=s>.1;if(t.state==="hover"){if(t.v.multiplyScalar(Math.exp(-4*e)),t.p.addScaledVector(t.v,e),t.p.y+=Math.sin(this.clock*2.4)*6e-4,p&&t.p.distanceTo(this.mid)<.7&&(t.p.lerp(this.mid,mt(9,e)),t.age=.3,t.q=Math.min(1,t.q+e/ot.maxBlueCharge),t.q>=1&&!t.ready&&(t.ready=!0,c.play("max_ready",{p:t.p}),l.add("shell",t.p,Ne,1.6,.12,.35),l.add("flash",t.p,Ne,.6,1.6,.35),l.add("disc",t.p,Ne,3.5,.2,.5),this.both(1,200),this.say("max-blue-ready"))),t.ready){t.p.lerp(this.mid,mt(this.mid.distanceTo(t.p)<.6?10:0,e)),this.both(.35,20),u&&Math.random()<.5&&o.add(t.p,t.p.clone().addScaledVector(ge(),I(.15,.4)),Ne,.007,.1,.35);let x=this.kin.map(g=>g.v.dot(this.flat));if(!this.lost.some(Boolean)&&Math.min(x[0],x[1])>.55&&this.pushed>.1)return this.pushOut(t,i)}if(t.r=ht(t.r,.085+t.q*.055+(t.ready?.02:0),mt(5,e)),Object.assign(this.snd,{gather:.3+t.q*.6,gp:t.p,gr:1.15-t.q*.35}),this.out.lift=Math.max(this.out.lift,t.q*.8),t.q>.02&&(this.out.aura.set(.02,.1,.3).multiplyScalar(t.q),this.out.flutter=Math.max(this.out.flutter,t.q)),u&&a.inflow(t.p,.2,.5+t.q*1.2,Ne,2+Math.floor(t.q*5),8+t.q*6,.005+t.q*.004),t.age>15)return this.implode(t)}else if(t.state==="held"){let x=n[t.hand],g=this.kin[t.hand];x.pose="grab",t.p.lerp(g.palm,mt(34,e)),t.r=ht(t.r,.062,mt(8,e)),this.haptic(t.hand,.12,20),Object.assign(this.snd,{gather:.3,gp:t.p,gr:1.2}),u&&a.inflow(t.p,.2,.5,Ne,2,8,.005),x.grip<.35&&(t.hand=-1,t.v.copy(g.v).multiplyScalar(1.8).clampLength(0,19),g.sp>.7?(t.state="fly",t.age=0,t.ending=!1,c.play("blue_throw",{p:t.p.clone().addScaledVector(t.v,.06)}),l.add("shell",t.p,Ne,.08,.7,.35),this.say("blue-thrown")):(t.state="hover",t.age=.2))}else if(t.state==="fly"){let x=t.age<.45?.5:2.6;t.v.multiplyScalar(Math.exp(-x*e)),t.p.addScaledVector(t.v,e),t.p.y<.55&&(t.p.y=.55,t.v.y=Math.abs(t.v.y)*.4),d=Ze(0,.3,t.age),t.r=ht(t.r,.27,mt(3,e));let g=ot.blueLife;if(t.age>g-.5&&(t.r=ht(t.r,.42,mt(6,e))),t.age>g-.33&&!t.ending&&(t.ending=!0,c.play("blue_end",{p:t.p,vol:1.2})),h.center.distanceTo(t.p)<1.1&&t.v.multiplyScalar(Math.exp(-9*e)),this.drag(t,ot.bluePull*d,ot.blueReach),u&&(a.inflow(t.p,1.4,5.5,Ne,7,19,.019),t.p.y<3&&a.chips(t.p,3.2,3,1,0,t.p),Math.random()<.4&&o.add(t.p,t.p.clone().addScaledVector(ge(),I(.5,1.2)),Ne,.016,.12,.35)),(t.kick-=e)<0&&(t.kick=.42,l.add("shell",t.p,Ne,3,.25,.42),t.p.y<2.2&&l.add("disc",t.p,Ne,4.6,.4,.5)),d>=this.snd.pull&&(this.snd.pull=d,this.snd.pp=t.p),t.age>g||Math.abs(t.p.x)>Pt+12||Math.abs(t.p.z)>Pt+12)return this.implode(t)}else if(t.state==="max"){t.p.lerp(t.to,mt(3.4,e));let x=t.fed/ot.maxBlueFeed;if(f=.35+x*.65,d=Ze(0,.5,t.age),p?(t.fed=Math.min(ot.maxBlueFeed,t.fed+e),t.idle=0,this.both(.2+x*.5,20)):t.idle+=e,t.r=ht(t.r,.3+x*.62,mt(3,e)),this.drag(t,ot.maxBluePull*(.45+.55*x)*d,ot.maxBlueReach),Object.assign(this.snd,{max:.55+x*.45,mp:t.p,mr:.85+x*.3}),this.out.lift=.4+x*.6,this.out.flutter=1,this.out.aura.set(.03,.14,.45).multiplyScalar(.4+x*.6),this.storm(t,x,e),u&&p&&Math.random()<.5&&o.add(this.kin[Math.random()<.5?0:1].palm,t.p,Ne,.008+x*.008,.1,.12),t.fed>=ot.maxBlueFeed&&!t.armed&&(t.armed=!0,t.wait=0,c.play("max_ready",{p:t.p,vol:1.3,rate:.8}),l.add("shell",t.p,vt,5,.9,.4),l.add("flash",t.p,Ne,2,5,.5),this.both(1,300),this.say("max-blue-armed")),t.armed){t.wait+=e;let g=t.wait>.45&&this.swipe();g&&(t.state="sweep",t.age=0,t.dir=g.dir,t.kick=0,c.play("max_sweep",{vol:1.5}),this.haptic(g.i,1,400),l.add("flash",t.p,Ne,2,6,.35),l.add("ring",t.p,vt,.5,5,.45,t.dir),this.say("max-blue-swiped"))}if(t.idle>(t.armed?9:3.5))return this.foes.some(g=>g.dead)?this.hang(t):this.implode(t,1)}else if(t.state==="hang"){if(f=.7,t.p.lerp(t.to,mt(2,e)),t.p.y+=Math.sin(this.clock*1.3)*.002,t.r=ht(t.r,.85,mt(2,e)),Object.assign(this.snd,{max:.5,mp:t.p,mr:.8}),this.storm(t,.25,e),t.age>ot.hangTime)return this.implode(t,1)}else{f=1,d=1;let x=hf.copy(t.dir).multiplyScalar(ot.maxBlueSpeed*Ze(0,.22,t.age));if(t.p.addScaledVector(x,e),t.p.y<t.r*.8&&(t.p.y=t.r*.8),this.each(g=>{g.carry(t.p,x,3.2,e),t.age>.3&&g.center.distanceTo(t.p)<4&&(g.swept=t)}),this.drag(t,ot.maxBluePull,ot.maxBlueReach),this.storm(t,1,e),Object.assign(this.snd,{max:1,mp:t.p,mr:1.35}),this.out.flutter=1,u&&(this.streaks(t.p,t.dir.clone().negate(),Ne,9,6,20,.5),t.p.y<3&&(a.chips(t.p,1.8,9,5,3),a.smoke(new P(t.p.x,.2,t.p.z),.5,1,ms,2,.7))),(t.kick2=(t.kick2||0)-e)<0&&(t.kick2=.09,l.add("ring",t.p,Ne,.8,3,.4,t.dir)),t.age>1.15||Math.max(Math.abs(t.p.x),Math.abs(t.p.z))>Pt)return this.each(g=>{(g.swept===t||g.center.distanceTo(t.p)<6)&&this.hit(ot.hurt.maxBlueEnd,"#8cc8ff"),g.swept=null}),this.foes.some(g=>g.dead)?this.hang(t):this.finishMax(t)}t.vis.set(t.p,t.r,1+f*.25,e),Bt(t.p,Ne,1.6+d*2.2+f*2.5,2.5+d*6+f*6,.4+t.q*.8+d*3+f*2.5),this.out.flutter=Math.max(this.out.flutter,de(1-t.p.distanceTo(i)/8)*(.35+d*.7))}hang(e){let t=Pt-4.5,n=this.headP,{shocks:i,sound:s}=this.fx;e.state="hang",e.age=0,e.to=new P(de(e.p.x,-t,t),3.6,de(e.p.z,-t,t));let a=e.to.clone().sub(n).setY(0);a.length()<7&&(a.lengthSq()<.01&&a.copy(this.flat),e.to.copy(n).add(a.setLength(7)),e.to.x=de(e.to.x,-t,t),e.to.z=de(e.to.z,-t,t),e.to.clone().sub(n).setY(0).length()<5&&e.to.sub(n).multiplyScalar(-1).setLength(7).add(n),e.to.y=3.6),i.add("shell",e.p,Ne,5,1,.5),i.add("flash",e.p,Ne,1,5,.5),s.play("max_ready",{p:e.p,rate:.65,vol:1.3}),this.both(.8,250),this.say("blue-hangs")}drag(e,t,n){this.each(i=>this.dragOne(i,e,t,n))}dragOne(e,t,n,i){e.attract(t.p,n,i,Math.max(.5,t.r*1.7))<=7||(e.flash(Ne,.18),e.center.distanceTo(t.p)<2.6&&this.bleed(t.state==="fly"?ot.hurt.bluePerSec:ot.hurt.maxBluePerSec,this.dtNow,"#8cc8ff"),t.caught||(t.caught=!0,this.fx.sound.play("dummy_hit",{p:e.center,vol:.6,rate:.85}),this.say("dummy-pulled")),this.beat&&Math.random()<.35&&this.fx.arcs.add(e.p[Math.random()*15|0],t.p,Ne,.012,.1,.2))}storm(e,t,n){let{parts:i,arcs:s,shocks:a}=this.fx;if(this.beat){i.inflow(e.p,2.5,9,Ne,8+Math.floor(t*7),26,.024+t*.012),i.chips(e.p,4+t*3,4+Math.floor(t*4),1.6,0,e.p),e.p.y<4.5&&Math.random()<.5+t*.5&&i.rocks(e.p,3+t*3,1+(t>.6?1:0),2,e.p);for(let o=0;o<2;o++)Math.random()<.3+t*.5&&s.add(e.p,e.p.clone().addScaledVector(ge(),e.r+I(.6,1.8+t)),Ne,.022+t*.016,.13,.3)}(e.kick-=n)<0&&(e.kick=ht(.42,.24,t),a.add("shell",e.p,Ne,4+t*3,e.r,.45),a.add("disc",e.p,Ne,6+t*4,.6,.55))}pushOut(e,t){let{parts:n,shocks:i,sound:s}=this.fx,a=Pt-1;e.state="max",e.age=0,e.fed=0,e.idle=0,e.kick=.1,e.caught=!1,e.cut=!1,this.circle.clear(),this.say("max-blue-pushed"),e.to=t.clone().addScaledVector(this.flat,6.5),e.to.set(de(e.to.x,-a,a),1.9,de(e.to.z,-a,a)),s.play("max_push",{p:e.p,vol:1.3}),this.both(1,260),i.add("flash",e.p,Ne,.5,2.2,.3);for(let o=0;o<3;o++)this.later(o*.07,()=>i.add("ring",e.p,Ne,.15,1.6+o*.5,.45,this.flat));this.streaks(e.p,this.flat,Ne,60,6,20,.35),n.chips(t,1.8,40,3,4),this.boomRing(t,Ne,.6,13)}finishMax(e){let{parts:t,arcs:n,shocks:i,sound:s}=this.fx,a=e.p.clone(),o=e.dir;e.on=!1,e.vis.set(a,0,0,0),this.say("max-blue-gone"),i.add("shell",a,Ne,7,.1,.28),s.play("max_end",{vol:1.6}),this.both(1,350),this.later(.2,()=>{i.add("flash",a,Ne,2,8,.45),i.add("shell",a,Ne,.3,9,.8),i.add("shell",a,vt,.2,4,.4),i.add("disc",a,Ne,.5,13,1),t.outflow(a,.3,Ne,260,17,.03,.9),t.chips(a,3.5,110,8,6),t.smoke(a,.8,14,ms,7,1.2);for(let l=0;l<12;l++)n.add(a,a.clone().addScaledVector(ge(),I(1.5,4)),Ne,.035,.28,.28);this.boomRing(a,Ne,1.5,19),this.each(l=>{l.center.distanceTo(a)<6&&(l.launch(o.clone().add(new P(0,.3,0)).normalize(),32),l.flash(Ne,1))})})}implode(e,t=0){let{parts:n,shocks:i,sound:s}=this.fx;e.on=!1,e.caught=!1,this.say("blue-ended");let a=1+t;i.add("shell",e.p,Ne,1.6*a,.05,.25),i.add("flash",e.p,Ne,.6,2.6*a,.4),i.add("shell",e.p,Ne,.1,3.4*a,.6),n.outflow(e.p,.1,Ne,110,6*a,.015,.7),e.ending||s.play("blue_end",{p:e.p,from:.3,vol:1.2}),e.ending=!1,e.vis.set(e.p,0,0,0),this.shock.t>1.1&&this.boomRing(e.p,Ne,.5,15)}boomRing(e,t,n,i){e.y<3.2&&n>.45&&this.fx.scars.crack(e,t,.5+n*1.5),n>.25&&this.fx.sound.play("thump",{p:e,vol:.6+n*.5,rate:1.1-Math.min(.35,n*.15),gap:.12}),this.shock={t:0,p:e.clone(),c:t,power:n,v:i},it.uS.value.set(e.x,0,e.z,0)}red(e,t,n,i,s){let{parts:a,arcs:o,shocks:l,sound:c}=this.fx,h=this.reds[n],u=this.avatar,d=this.kin[n],f=()=>{h.snd&&(h.snd.stop(),h.snd=null,c.play("red_fizzle",{p:h.p,vol:.7})),h.said=!1};h.win=Math.max(0,h.win-e);let p=d.out.dot(this.fwd);!h.max&&h.win>0&&this.ce&&t.raw==="open"&&p>.4&&(h.max=!0,h.mt=0,h.lost=0,h.win=0,h.t=0,h.spent=!1,h.snd=c.play("maxred_charge",{p:d.palm,vol:1.2,rate:2/ot.maxRedCharge}),l.add("shell",d.palm,xe,1.2,.05,.3),this.say("max-red-charging"));let x,g=!1,m;if(h.max){if(t.raw!=="open"||p<.1||!this.ce?h.lost+=e:h.lost=0,h.lost>.3){h.max=!1,f(),a.outflow(h.p,.05,xe,50,2,.01,.5),this.say("max-red-cancelled"),h.vis.set(h.p,0,0,e);return}g=!0,h.mt+=e,x=de(h.mt/ot.maxRedCharge),m=d.out.clone().lerp(this.fwd,.3).normalize(),h.p.copy(u.palm[n]).addScaledVector(d.out,.07+x*.07)}else{let y=t.pose==="two"&&i<.3&&!this.purple.near&&!this.purple.busy,M=y&&this.ce;if(y&&!this.ce&&(h.dry=(h.dry||0)+e)>.5&&this.needCE(),y||(h.dry=0),!M){f(),h.t>ot.redWait+.2&&!h.spent&&(a.outflow(h.p,.02,xe,24,1.2,.007,.4),this.say("red-cancelled")),h.t=0,h.spent=t.raw==="two"&&h.spent,h.vis.set(h.p,0,0,e);return}if(h.spent){h.vis.set(h.p,0,0,e);return}if(h.t+=e,m=u.fdir[n].clone(),h.p.copy(u.tip[n]).addScaledVector(m,.03),x=de((h.t-ot.redWait)/ot.redCharge),x<=0){h.vis.set(h.p,0,0,e);return}h.said||(h.said=!0,h.snd=c.play("red_charge",{p:h.p,vol:.95,rate:2.4/ot.redCharge}),this.say("red-glowing"))}let v=g?2:1;t.charge=Math.min(1,x*(g?1.2:1)),h.snd&&h.snd.move(h.p);let S=x>.85?(x-.85)/.15:0;h.vis.set(h.p,(g?.022+x*.085:.008+x*.05)-S*.022*v,.5+x*.8+S*.6,e),Bt(h.p,xe,(.5+x*2.4)*v,(1.6+x*3.5)*(g?1.5:1),-x*2.4*v),this.out.lift=Math.max(this.out.lift,x*(g?1.3:1)),this.out.flutter=Math.max(this.out.flutter,x),this.out.aura.x+=.4*x*v,this.out.aura.y+=.03*x,this.beat&&(a.outflow(h.p,.015*v,xe,(1+Math.floor(x*5))*v,(1+x*3)*v,.004+x*.005*v,.45),Math.random()<x*.5*v&&o.add(h.p,h.p.clone().addScaledVector(ge(),(.08+x*.22)*v),xe,.004*v,.08,.35),x>.35&&Math.random()<.5*v&&a.chips(s,1.8*v,v,1.4*x*v+.4,.8*v),g&&a.inflow(h.p,.3,1.4,xe,3,12,.006)),h.pulse=(h.pulse||0)-e,h.pulse<0&&(h.pulse=ht(.42,.13,x),l.add("shell",h.p,xe,.03,(.18+x*.6)*(g?1.6:1),.4),g&&l.add("disc",s,xe,.3,2+x*3,.45)),this.haptic(n,.15+x*.7,20),g&&this.haptic(1-n,x*.4,20),this.hold||this.each(y=>y.attract(h.p,-x*5*v,2.6*v));for(let y of this.blues)if(y.on&&y.state!=="held"&&y.state!=="hang"){let M=y.p.clone().sub(h.p),b=M.length();b<2.5&&y.v.addScaledVector(M.divideScalar(b+.01),x*9*v*e*(1-b/2.5))}x<1||(h.snd&&(h.snd.stop(.03),h.snd=null),h.vis.set(h.p,0,0,e),h.t=0,h.said=!1,h.spent=!g,h.max=!1,h.win=g?0:ot.maxRedWindow,this.explode(h.p.clone().addScaledVector(m,.5*v),m,g?ot.maxRedTimes:1),this.both(1,260*v))}explode(e,t,n=1){let{parts:i,arcs:s,shocks:a,sound:o}=this.fx,l=n>1,c=l?1.7:1.15;this.say(l?"max-red-burst":"red-burst"),a.add("flash",e,xe,1,3.4*c,.3),a.add("shell",e,xe,.1,3.4*c,.55),a.add("shell",e,wh,.1,1.7*c,.28),a.add("shell",e,xe,.2,7.5*c,.95),a.add("disc",e,xe,.3,10*c,.9),i.outflow(e,.1,xe,170*c,14*c,.022*c,.75),i.outflow(e,.05,vt,40,7,.012,.5);for(let u=0;u<70*n;u++)i.add({p:e,v:ge().lerp(t,l?.7:.45).multiplyScalar(I(9,24)*c),c:xe,s:I(.012,.03)*c,life:I(.35,.9),drag:1.8,st:.06});for(let u=0;u<40;u++)i.add({p:e.clone().addScaledVector(ge(),I(.3,2)*c),v:ge().multiplyScalar(.5).add(nS),c:xe,s:I(.006,.013),life:I(1.2,2.8),drag:.6,g:-.35,st:.02});i.smoke(e,.3,14,new se(.55,.06,.07),5*c,.8*c),i.chips(e,2.4*c,90,5.5*c,5*c);for(let u=0;u<12;u++)s.add(e,e.clone().addScaledVector(ge(),I(.8,2.6)*c),xe,.022*c,.22,.28);if(l)for(let u=1;u<=5;u++)this.later(u*.055,()=>{let d=e.clone().addScaledVector(t,u*2.3);a.add("ring",d,xe,.4,2.4+u*.5,.5,t),this.streaks(d,t,xe,26,12,34,.35),d.y<3.5&&(i.chips(d,1.6,26,7,4),i.smoke(new P(d.x,.3,d.z),.5,3,ms,4,.9)),s.add(e,d,wh,.05,.22,.12)});o.play(l?"maxred_burst":"red_burst",{vol:l?1.9:1.5}),this.boomRing(e,xe,l?1.8:1.1,l?21:16),l&&this.purple.redBolt(e,t);let h=ot.redReach*(l?1.4:1);this.each(()=>{let u=this.dummy.blast(e,ot.redPower*n,h,t);u>0&&(this.hit(ot.hurt.red*n*de(u/(ot.redPower*n),.35,1.15),"#ff9a8c"),this.dummy.flash(xe,1),o.play("dummy_hit",{p:this.dummy.center}),this.say("dummy-blasted"))});for(let u of this.blues)if(u.on&&u.state!=="held"&&u.state!=="hang"&&!(l&&u.state==="max")){let d=u.p.clone().sub(e),f=d.length();f<h&&(u.v.addScaledVector(d.divideScalar(f+.01).lerp(t,.3),24*n*(1-f/h)),s.add(e,u.p,vt,.02,.25,.15),a.add("shell",u.p,Ne,.1,1,.4),o.play("clash",{p:u.p,vol:.9,gap:.2}),u.state!=="fly"&&(u.state="fly",u.age=0,u.ready=!1,u.ending=!1),this.say("blue-repelled"))}}},eS=[0,1].map(()=>({grip:0,trigger:0,face:0,face2:0,p:new P,q:new Mt,local:new P})),E0=["bone_Hips","bone_Spine","bone_Spine1","bone_LeftArm","bone_RightArm","bone_LeftForeArm","bone_RightForeArm","bone_LeftHand","bone_RightHand","bone_LeftLeg","bone_RightLeg","bone_LeftAnkle","bone_RightAnkle","bone_LeftLegUpper","bone_RightLegUpper"],tS=new P,nS=new P(0,.5,0),hf=new P;var Go=class{constructor(e,t,n,i){this.c=document.createElement("canvas"),this.c.width=i,this.c.height=Math.round(i*n/t),this.g=this.c.getContext("2d"),this.t=new li(this.c),this.t.colorSpace=Lt,this.m=new Oe(new vn(t,n),new Wt({map:this.t,transparent:!0,depthWrite:!1,side:yt})),this.m.renderOrder=25,this.m.visible=!1,this.m.frustumCulled=!1,e.add(this.m)}face(e){let t=this.m.position;this.m.rotation.set(0,Math.atan2(e.x-t.x,e.z-t.z),0)}},Eh=class{constructor(e,t){this.bars=t.map(n=>({D:n,l:new Go(e,1.15,.3,512),shown:-1,slow:1})),this.nums=Array.from({length:10},()=>({l:new Go(e,.9,.34,256),t:9,v:new P})),this.i=0,this.tip=new Go(e,1,.2,768),this.tipT=0,this.tipText=""}damage(e,t,n="#fff"){let i=this.nums[this.i=(this.i+1)%this.nums.length],{g:s,c:a,t:o}=i.l;s.clearRect(0,0,a.width,a.height),s.textAlign="center",s.textBaseline="middle";let l=typeof e=="string",c=l?e:e>=9999?"MAX":String(Math.round(e));s.font=`italic 900 ${l?33:e>=300?84:64}px sans-serif`,s.lineJoin="round",s.lineWidth=12,s.strokeStyle="#101820",s.strokeText(c,a.width/2,a.height/2),s.fillStyle=n,s.fillText(c,a.width/2,a.height/2),o.needsUpdate=!0,i.t=0,i.l.m.visible=!0,i.l.m.position.copy(t),i.l.m.position.x+=Math.random()*.5-.25,i.l.m.position.y+=.45,i.big=l?1.7:e>=300?1.5:1,i.l.m.position.y+=l?.4:0,i.slow=l?.6:1}hint(e){if(this.tipT=1.6,this.tipText===e)return;this.tipText=e;let{g:t,c:n,t:i}=this.tip;t.clearRect(0,0,n.width,n.height),t.fillStyle="#17202be6",t.beginPath(),t.roundRect(4,4,n.width-8,n.height-8,30),t.fill(),t.textAlign="center",t.textBaseline="middle",t.font="bold 54px sans-serif",t.fillStyle="#9fd0ff",t.fillText(e,n.width/2,n.height/2+3),i.needsUpdate=!0}health(e,t,n){let i=e.D,s=de(i.hp/i.max),a=e.l;e.slow+=Math.max(s-e.slow,Math.min(0,(s-e.slow)*Math.min(1,t*3)));let o=Math.round(s*400)+"|"+Math.round(e.slow*400)+i.dead;if(o!==e.shown){e.shown=o;let{g:c,c:h,t:u}=a,d=h.width,f=h.height;c.clearRect(0,0,d,f),c.textBaseline="middle",c.font="bold 40px sans-serif",c.lineWidth=9,c.strokeStyle="#101820",c.fillStyle="#fff",c.textAlign="left";let p=i.dead?"Defeated":i.name;c.strokeText(p,14,32),c.fillText(p,14,32),c.textAlign="right";let x=String(Math.ceil(Math.max(0,i.hp)));c.strokeText(x,d-14,32),c.fillText(x,d-14,32),c.fillStyle="#101820",c.beginPath(),c.roundRect(6,64,d-12,56,14),c.fill();let g=(m,v)=>{m>.002&&(c.fillStyle=v,c.beginPath(),c.roundRect(14,72,(d-28)*m,40,8),c.fill())};g(e.slow,"#f4ead0"),g(s,s>.5?"#4fc44a":s>.22?"#f0ad2c":"#e2382f"),u.needsUpdate=!0}a.m.visible=!i.gone;let l=i.state==="down"?i.center.y+.75:i.p[0].y+.42;a.m.position.lerp(iS.set(i.center.x,Math.max(.8,l),i.center.z),Math.min(1,t*14)),a.face(n),a.m.scale.setScalar(de(a.m.position.distanceTo(n)/5,1,2.6))}update(e,t,n){for(let s of this.bars)this.health(s,e,t);for(let s of this.nums){if(s.t>1){s.l.m.visible=!1;continue}s.t+=e*s.slow,s.l.m.position.y+=e*(1.1-s.t*.8),s.l.face(t),s.l.m.scale.setScalar(s.big*(1+.6*Math.max(0,1-s.t*9))*de(s.l.m.position.distanceTo(t)/5,1,2.6)),s.l.m.material.opacity=de((1-s.t)*3)}this.tipT-=e;let i=this.tip;i.m.visible=this.tipT>0,i.m.visible&&(i.m.position.copy(t).addScaledVector(n,1.5),i.m.position.y=t.y-.28,i.face(t),i.m.material.opacity=de(this.tipT*2.5))}},iS=new P;var A0=.76,sS=[{n:"shoulder",at:0,cut:.075,bone:"Arm"},{n:"elbow",at:.258,cut:.235,bone:"Arm"},{n:"wrist",at:.518,cut:.5,bone:"ForeArm"}],ga=[["bone",0,1.6],["nerves",1.45,2.8],["arteries",2.65,4],["skin",3.85,5.3],["clothes",5.2,6.3]],Gn=(r,e,t)=>new se(r,e,t),xa=Gn(.95,.89,.74),ff=Gn(.42,.05,.05),Rh=Gn(.62,.05,.06),pf=Gn(.42,.015,.03),L0=Gn(.95,.72,.42),fr=Gn(1,.8,.22),pr=Gn(.85,.02,.04),Xo=Gn(.16,.22,.62),gs=Gn(.31,.003,.008),VT=Gn(.62,.67,.72),rS=r=>`${r?`#include <common>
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
  vW=w; if(uMirrorX>-90.) w.x=2.*uMirrorX-w.x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,aS=`varying vec3 vN,vW,vC,vP; varying vec3 vI; uniform vec3 uSun,uCam,uTone; uniform float uMirrorX,uBase,uGlow,uTime; uniform vec4 uFront; ${Hi} ${an}
void main(){ vec3 cam=uCam; if(uMirrorX>-90.) cam.x=2.*uMirrorX-cam.x; vec3 n=normalize(vN),v=normalize(cam-vW); if(dot(n,v)<0.) n=-n; vec3 c=vC; float hot=0.;
  if(uBase>=0.){ if(vI.x<uBase-.004) discard; float f=vI.y<.5?uFront.x:vI.y<1.5?uFront.y:vI.y<2.5?uFront.z:uFront.w; float e=f+(n3(vP*160.)-.5)*.02-vI.x; if(e<0.) discard; hot=exp(-e*42.)*uGlow; }
  float l=smoothstep(.0,.1,dot(n,uSun)); c*=mix(vec3(.55,.5,.66),vec3(1.),l);
  float s=pow(max(dot(n,normalize(uSun+v)),0.),60.); c+=vec3(1.,.93,.9)*smoothstep(.25,.4,s)*vI.z*.85; c+=vec3(.5,.3,.35)*pow(1.-max(dot(n,v),0.),3.)*vI.z*.35;
  c+=(c*1.4+.05)*energyLight(vW,n); c+=(uTone*1.5+vec3(.7)*hot)*hot; gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`,N0={BONE:xa,MARROW:ff,FLESH:Rh,MEAT:pf,FAT:L0,NERVE:fr,ARTERY:pr,VEIN:Xo,BLOOD:gs},Gi=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.x=[],this.si=[],this.sw=[]}vert(e,t,n,i,s){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.c.push(n.r,n.g,n.b),this.i.push(...i),s&&(this.si.push(...s[0]),this.sw.push(...s[1])),this.p.length/3-1}tube(e,t,n,i,s=!0){let a=new P,o=new P(1,.3,.2),l=new P,c=new P,h=new P,u;e.forEach((d,f)=>{a.copy(e[Math.min(f+1,e.length-1)].p).sub(e[Math.max(f-1,0)].p).normalize(),o.addScaledVector(a,-o.dot(a)).normalize(),l.crossVectors(a,o);let p=[];for(let x=0;x<t;x++){let g=x/t*6.28318;c.copy(o).multiplyScalar(Math.cos(g)).addScaledVector(l,Math.sin(g)),p.push(this.vert(h.copy(d.p).addScaledVector(c,d.r),c,d.c,[d.T,n,i],d.sk))}if(u)for(let x=0;x<t;x++){let g=(x+1)%t;this.x.push(u[x],p[x],u[g],u[g],p[x],p[g])}if(s&&(f===0||f===e.length-1)){let x=this.vert(h.copy(d.p).addScaledVector(a,f?d.r*.6:-d.r*.6),c.copy(a).multiplyScalar(f?1:-1),d.c,[d.T,n,i],d.sk);for(let g=0;g<t;g++)this.x.push(x,p[g],p[(g+1)%t])}u=p})}geo(){let e=new Nt,t=(n,i,s)=>e.setAttribute(n,new $e(i,s));return t("position",this.p,3),t("normal",this.n,3),t("tint",this.c,3),t("info",this.i,3),this.si.length&&(e.setAttribute("skinIndex",new Qi(this.si,4)),t("skinWeight",this.sw,4)),e.setIndex(this.x),e}},Ch=class{constructor(e,t,n,i,s){Object.assign(this,{scene:e,fx:n,haptic:i,hint:s}),this.tone=Ne,this.time=0,this.log=[],this.pieces=[],this.drops=[],this.pressed=!1,this.stain=0,this.common={...it,uSun:{value:fs},uCam:{value:new P},uTone:{value:new P}},this.bodies=[],this.use(this.body(t)),this.saw(),this.blood()}body(e,t={}){let n=e.top,i=n.skeleton,s={avatar:e,top:n,sk:i,index:Object.fromEntries(i.bones.map((a,o)=>[a.name,o])),rate:e.look.heal,bare:e.look.bare,...t};return s.arms=[0,1].map(a=>this.arm(a,s)),t.doll&&(s.legs=[0,1].map(a=>this.leg(a,s)),s.neck=this.neck(s)),this.bodies.push(s),s}use(e){this.avatar&&this.mend(this.me),this.me=e,this.avatar=e.avatar,this.arms=e.arms}say(e){this.log.push({e,t:+this.time.toFixed(2)}),this.log.length>80&&this.log.shift()}mat(e,t,n){return new pt({vertexShader:rS(e),fragmentShader:aS,side:yt,uniforms:{...this.common,uBase:{value:-1},uGlow:{value:0},uFront:{value:new Ye},...t,uMirrorX:{value:n?-4.5:-100}},...n?{stencilWrite:!0,stencilRef:1,stencilFunc:ra}:{}})}pair(e,t={},n=this.scene){let i=new Oe(e,this.mat(!1,t)),s=new Oe(e,this.mat(!1,t,!0));s.renderOrder=6,s.frustumCulled=i.frustumCulled=!1;let a=new Et;return a.add(i,s),n.add(a),a}arm(e,t){let n=e?"Right":"Left",i=t.avatar.rest,s=V=>i[`bone_${n}${V}`].p,a=s("Arm"),o=s("ForeArm"),l=s("Hand"),c=l.distanceTo(a)/.518,h=l.clone().sub(a).normalize(),u=new P().crossVectors(h,new P(0,0,1)).normalize(),d=new P().crossVectors(h,u),f=V=>t.index[`bone_${n}${V}`],p=V=>V.clone().sub(a).dot(h)/c,x=new Gi,g=V=>{let te=Ze(.225,.29,V),le=Ze(.5,.535,V);return le>0?[[f("ForeArm"),f("Hand"),0,0],[1-le,le,0,0]]:[[f("Arm"),f("ForeArm"),0,0],[1-te,te,0,0]]},m=V=>V<.258?a.clone().lerp(o,V/.258):o.clone().lerp(l,(V-.258)/.26),v=(V,te,le)=>m(V).addScaledVector(u,te).addScaledVector(d,le),S=[0,1,2,3,4].map(V=>{let te=i[`bone_${n}_Finger${V}1`].p,le=i[`bone_${n}_Finger${V}2`].p,Ue=le.clone().sub(te).normalize();return{k:V,A:te,B:le,end:le.clone().addScaledVector(Ue,V?.036:.026),a:f(`_Finger${V}1`),b:f(`_Finger${V}2`)}}),y=V=>[[V,0,0,0],[1,0,0,0]],M=y(f("Hand")),b=(V,te,le,Ue,q,ue=9)=>{let Te=[];for(let De=0;De<=ue;De++){let ce=De/ue,Ie=Math.abs(ce*2-1),je=V.clone().lerp(te,ce);Te.push({p:je,r:le+(Ue-le)*Ze(.62,.93,Ie)*(1-.35*Ze(.95,1,Ie)),T:p(je),c:xa,sk:typeof q=="function"?q(p(je)):q})}x.tube(Te,9,0,.12)},_=y(f("Arm")),w=y(f("ForeArm")),C=V=>V>.4?g(V):w;b(m(0),m(.247),.0125,.023,_,14),b(v(.264,.004,.012),v(.526,.002,.01),.0075,.0125,C,16),b(v(.258,-.004,-.011),v(.524,-.002,-.009),.0068,.0115,C,16);for(let[V,te,le]of[[.522,.012,.004],[.524,-.004,-.004],[.523,-.018,.003],[.534,.006,0],[.535,-.012,-.002]]){let Ue=v(.51,0,0).addScaledVector(h,V-.51).addScaledVector(d,te).addScaledVector(u,le);b(Ue.clone().addScaledVector(h,-.005),Ue.clone().addScaledVector(h,.006),.0075,.006,M,3)}for(let V of S){let te=l.clone().lerp(V.A,V.k?.26:.2);b(te,V.A.clone().lerp(l,.06),.0036,.0062,M,7),b(V.A,V.B.clone().lerp(V.A,.05),.0036,.0056,y(V.a),6),b(V.B,V.end,.003,.0048,y(V.b),6)}let T=(V,te,le,Ue,q,ue,Te,De,ce,Ie)=>{let je=[],ke=Math.ceil((q-Ue)/.013);for(let et=0;et<=ke;et++){let st=Ue+(q-Ue)*et/ke,ne=ue+Te*st*6+Math.sin(st*38+ce)*.32,pe=De*(1-.32*Ze(.3,.52,st))*(1+.16*Math.sin(st*61+ce*2)),fe=v(st,Math.cos(ne)*pe,Math.sin(ne)*pe);je.push({p:fe,r:le*(1-.35*(st-Ue)),T:st,c:te,sk:g(st)})}x.tube(je,6,V,Ie);for(let et=3;et<je.length-3;et+=3+((ce*7+et)%3|0)){let st=je[et],ne=ge().addScaledVector(h,1.1).normalize(),pe=[],fe=I(.02,.045);for(let Pe=0;Pe<=4;Pe++){let ve=st.p.clone().addScaledVector(ne,fe*Pe/4);ve.x+=Math.sin(Pe*2+et)*.0025,ve.z+=Math.cos(Pe*1.7+et)*.0025;let rt=m(st.T),Ge=ve.distanceTo(rt);Ge>.034&&ve.sub(rt).multiplyScalar(.034/Ge).add(rt),pe.push({p:ve,r:le*(.5-Pe*.09),T:st.T+fe*Pe/4,c:te,sk:st.sk})}x.tube(pe,4,V,Ie)}return je[je.length-1]},A=(V,te,le,Ue,q,ue,Te)=>{let De=new P().copy(d).multiplyScalar(ue*.0045).addScaledVector(u,ue*.004),ce=[{...Ue,r:le}],Ie=(je,ke)=>ce.push({p:je.clone().add(De),r:le*(1-ce.length*.05),T:p(je),c:te,sk:ke});for(let je=1;je<5;je++)Ie(Ue.p.clone().sub(De).lerp(q.A,je/5).addScaledVector(u,Math.sin(je*1.9+q.k)*.003),M);Ie(q.A,y(q.a)),Ie(q.A.clone().lerp(q.B,.5),y(q.a)),Ie(q.B,y(q.b)),Ie(q.B.clone().lerp(q.end,.85),y(q.b)),x.tube(ce,5,V,Te)},N=[T(1,fr,.0024,.02,.52,.4,.5,.021,1,.3),T(1,fr,.0021,.02,.52,2.6,-.4,.023,2.4,.3),T(1,fr,.0019,.05,.52,4.6,.7,.022,4.1,.3)];S.forEach(V=>A(1,fr,.0014,N[V.k%3],V,1,.3));let D=[T(2,pr,.0042,0,.52,1.4,.3,.017,.6,1),T(2,pr,.0031,.24,.52,3.6,-.5,.018,3.3,1),T(2,Xo,.0031,0,.52,5.5,.3,.028,5.2,.8),T(2,Xo,.0026,.03,.52,3.1,.6,.029,1.9,.8)];S.forEach(V=>{A(2,pr,.0019,D[V.k%2],V,-1,1),A(2,Xo,.0015,D[2+V.k%2],V,1.7,.8)});let B=V=>ht(.05,.041,Ze(0,.2,V))-.004*Ze(.2,.26,V)+.003*Math.sin(de((V-.26)/.15)*Math.PI)-.009*Ze(.36,.51,V),k=t.avatar.skinTone,W=[];if(!t.bare)for(let V=0;V<=30;V++){let te=.01+.515*V/30;W.push({p:m(te),r:B(te),T:te,c:k,sk:g(te)})}t.bare||x.tube(W,14,3,.08);let F={uBase:{value:9},uGlow:{value:0},uTone:t.avatar.uni.uTone,uFront:{value:new Ye}},G=x.geo(),X=V=>{let te=new ji(G,this.mat(!0,F,V));return te.bind(t.sk,t.top.bindMatrix),te.frustumCulled=!1,te.matrixAutoUpdate=!1,te.visible=!1,V&&(te.renderOrder=6),this.scene.add(te),te};return{B:t,i:e,s:n,S:a,u:h,v:u,w:d,line:m,size:c,own:F,meshes:[t.top],inner:[X(!1),X(!0)],uni:t.avatar.uni.uArm.value[e],cut:null,heal:-1,stage:-1,bleed:0,clear:!0,prev:null,stump:null}}leg(e,t){let n=e?"Right":"Left",i=t.avatar.rest,s=d=>i[`bone_${n}${d}`].p,a=s("LegUpper"),o=s("Leg"),l=s("Ankle"),c=l.clone().sub(a).normalize(),h=new P().crossVectors(c,new P(0,0,1)).normalize(),u=new P().crossVectors(c,h);return{B:t,i:e,s:n,S:a,u:c,v:h,w:u,leg:!0,size:l.distanceTo(a)/.518,line:d=>d<.259?a.clone().lerp(o,d/.259):o.clone().lerp(l,(d-.259)/.259),meshes:t.avatar.legs,inner:[],uni:t.avatar.uni.uLeg.value[e],cut:null,heal:-1,stage:-1,bleed:0,stump:null}}neck(e){let t=e.top.geometry,n=t.attributes.position,i=t.index,s=M=>`${Math.round(n.getX(M)*5e3)},${Math.round(n.getY(M)*5e3)},${Math.round(n.getZ(M)*5e3)}`,a=new Map,o=new Map,l=e.avatar.rest.bone_Neck.p,c=e.avatar.rest.bone_Head.p,h=M=>new P().fromBufferAttribute(n,M);for(let M=0;M<i.count;M+=3)for(let[b,_]of[[0,1],[1,2],[2,0]]){let w=i.getX(M+b),C=i.getX(M+_),T=s(w),A=s(C);if(T===A)continue;let N=T<A?T+"|"+A:A+"|"+T;a.has(N)?a.set(N,null):a.set(N,[w,C,T,A])}for(let M of a.values())if(M)for(let[b,_,w]of[[M[2],M[3],M[0]],[M[3],M[2],M[1]]])o.has(b)||o.set(b,{k:w,to:[]}),o.get(b).to.push(_);let u=null,d=new Set;for(let M of o.keys()){if(d.has(M))continue;let b=[],_=M;for(;_&&!d.has(_);){d.add(_);let T=o.get(_);b.push(T.k),_=T.to.find(A=>!d.has(A))}if(b.length<6)continue;let w=b.reduce((T,A)=>T.add(h(A)),new P).divideScalar(b.length),C=w.distanceTo(l.clone().lerp(c,.9));(!u||C<u.d)&&(u={L:b,c:w,d:C})}let{L:f,c:p}=u,x=new P;f.forEach((M,b)=>{let _=h(M).sub(p),w=h(f[(b+1)%f.length]).sub(p);x.add(_.cross(w))}),x.normalize(),x.y<0&&x.negate();let g=new P().crossVectors(x,new P(0,0,1)).normalize(),m=new P().crossVectors(x,g),v=40,S=new Array(v).fill(0),y=new Map;f.forEach((M,b)=>{let _=h(M).sub(p),w=h(f[(b+1)%f.length]).sub(p);for(let C=0;C<12;C++){tn.lerpVectors(_,w,C/12);let T=tn.dot(g),A=tn.dot(m),N=Math.round((Math.atan2(A,T)/6.28318+1)*v)%v;S[N]=Math.max(S[N],Math.hypot(T,A))}for(let C=0;C<4;C++){let T=t.attributes.skinIndex.getComponent(M,C),A=t.attributes.skinWeight.getComponent(M,C)/f.length;A&&y.set(T,(y.get(T)||0)+A)}});for(let M=0;M<v;M++)S[M]||=S[(M+v-1)%v]||.05;return{B:e,i:0,s:"",S:p,u:x,v:g,w:m,neck:!0,size:1,loop:S,mix:[...y],uni:e.avatar.uni.uNeck.value[1],line:M=>p.clone().addScaledVector(x,M),meshes:e.avatar.head,inner:[],cut:null,heal:-1,bleed:0,stump:null}}face(e,t,n,i){let s=new Gi,a=this.mid(e,t.cut),o=e.u.clone().multiplyScalar(n),l=40,c=9,h=new P,u=[],d=(S,y,M)=>a.clone().addScaledVector(e.v,S).addScaledVector(e.w,y).addScaledVector(o,M),f=[t.cut,0,1],p=I(50),x=(S,y)=>Math.sin(S*y+p)*.5+Math.sin(S*y*1.7+p*2.3)*.5;for(let S=0;S<=c;S++){let y=[],M=S/c;for(let b=0;b<l;b++){let _=b/l*6.28318,w=i[b]*(.992-.03*M*(S<c)),C=Math.cos(_)*w*M,T=Math.sin(_)*w*M,A=(Math.sin(C*260+p)*Math.sin(T*300+p)*.0032+x(_,9)*.0022)*(M>.9?.4:1),N=.004+A+(1-M*M)*.009+(S===c?-.004-Math.abs(x(_,13))*.003:0),D=Math.sin(_*34+M*9)*.5+.5,B=M>.93?e.B.avatar.skinTone.clone().lerp(pr,.35):M>.82?L0.clone().lerp(Rh,.3+.5*D*D):Rh.clone().lerp(pf,.75*D+(Math.sin(_*5+p)>.75?.4:0));y.push(s.vert(d(C,T,N),h.copy(o).addScaledVector(e.v,Math.cos(_)*M*.5+A*70).addScaledVector(e.w,Math.sin(_)*M*.5-A*60).normalize(),B,f))}u.push(y)}for(let S=0;S<c;S++)for(let y=0;y<l;y++){let M=(y+1)%l;s.x.push(u[S][y],u[S+1][y],u[S][M],u[S][M],u[S+1][y],u[S+1][M])}let g=t.n==="wrist"?[[.002,.012,.0098],[-.002,-.0105,.0088]]:[[0,0,(t.n==="elbow",.0165)]];for(let[S,y,M]of g){let _=(T,A,N,D,B)=>Array.from({length:16},(k,W)=>{let F=W/16*6.28318,G=D*(.5+.5*Math.sin(W*2.7+p))*(W%2?1:.35);return s.vert(d(S+Math.cos(F)*T,y+Math.sin(F)*T,A+G),h.copy(e.v).multiplyScalar(Math.cos(F)).addScaledVector(e.w,Math.sin(F)).addScaledVector(o,.35).normalize(),N,[t.cut,0,B])}),w=n>0?.026:.012,C=[_(M*1.12,.002,xa.clone().lerp(gs,.75),0,1),_(M,.012,xa.clone().lerp(gs,.22),0,.5),_(M*.97,w,xa,.012,.15),_(M*.58,w-.001,xa.clone().multiplyScalar(.86),.008,.15),_(M*.5,w-.008,ff,0,1),_(8e-4,w-.006,ff.clone().multiplyScalar(1.4),0,1)];for(let T=0;T<C.length-1;T++)for(let A=0;A<16;A++){let N=(A+1)%16;s.x.push(C[T][A],C[T+1][A],C[T][N],C[T][N],C[T+1][A],C[T+1][N])}}let m=i.reduce((S,y)=>S+y,0)/l,v=(S,y,M,b,_,w)=>{let C=[],T=Math.cos(S)*m*y,A=Math.sin(S)*m*y;for(let N=0;N<6;N++){let D=N/5;C.push({p:d(T*(1+D*.25),A*(1+D*.25),.002+b*D).add(tn.set(Math.sin(D*4+S)*b*.18,-b*D*D*.55,Math.cos(D*3+S)*b*.18)),r:M*(1-D*.35),T:t.cut,c:_})}s.tube(C,7,0,w)};v(1.4,.55,.0045,.016,pr,1),v(3.7,.6,.0036,.014,pr,1),v(5.3,.62,.0038,.013,Xo,1),v(.5,.5,.002,.034,fr,.5),v(2.7,.58,.0018,.028,fr,.5);for(let S=0;S<7;S++)v(I(6.28),I(.7,.92),I(.0025,.005),I(.012,.032),Rh.clone().lerp(pf,I(1)),1);return s.geo()}rim(e,t){if(e.loop)return e.loop;let n=40,i=new Array(n).fill(0),s=this.mid(e,t.cut),a=e.i||e.neck?1:-1,o=new Map,l=new P,c=new P,h=0;for(let f of e.meshes){let p=f.geometry,x=p.attributes.position,g=p.attributes.arm,m=p.attributes.skinIndex,v=p.attributes.skinWeight,S=p.index,y=(M,b,_)=>{let w=g.getX(M)*a,C=g.getX(b)*a,T=(t.cut-w)/(C-w);_.fromBufferAttribute(x,M).lerp(Wo.fromBufferAttribute(x,b),T);for(let[A,N]of[[M,1-T],[b,T]])for(let D=0;D<4;D++){let B=v.getComponent(A,D)*N;if(B){let k=m.getComponent(A,D);o.set(k,(o.get(k)||0)+B),h+=B}}};for(let M=0;M<S.count;M+=3){let b=[S.getX(M),S.getX(M+1),S.getX(M+2)],_=b.map(T=>g.getX(T)*a-t.cut);if(b.some(T=>g.getX(T)*a<=.001)||_.every(T=>T>0)||_.every(T=>T<=0))continue;let w=[l,c],C=0;for(let[T,A]of[[0,1],[1,2],[2,0]])_[T]>0!=_[A]>0&&C<2&&y(b[T],b[A],w[C++]);if(!(C<2))for(let T=0;T<=6;T++){tn.lerpVectors(l,c,T/6).sub(s);let A=tn.dot(e.v),N=tn.dot(e.w),D=Math.hypot(A,N),B=Math.round((Math.atan2(N,A)/6.28318+1)*n)%n;D<.2&&(i[B]=Math.max(i[B],D))}}}e.mix=[...o].map(([f,p])=>[f,p/h]).filter(([,f])=>f>.004);let u=i.filter(f=>f),d=u.reduce((f,p)=>f+p,0)/(u.length||1)||.045;return u.length?i.map((f,p)=>{if(f)return f;let x=1,g=1;for(;!i[(p-x+n)%n];)x++;for(;!i[(p+g)%n];)g++;return ht(i[(p-x+n)%n],i[(p+g)%n],x/(x+g))}):i.fill(d)}mid(e,t){let n=e.line(t);return n.addScaledVector(e.u,t*e.size-n.clone().sub(e.S).dot(e.u))}boneM(e,t,n){let i=e.B.sk,s=e.mix||[[e.B.index[`bone_${e.s}${t.bone}`],1]];n.elements.fill(0);let a=0;for(let[o,l]of s){I0.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]);for(let c=0;c<16;c++)n.elements[c]+=I0.elements[c]*l;a+=l}for(let o=0;o<16;o++)n.elements[o]/=a;return n}saw(){let e=this.at=new P(-1.9,1,2.75),t=this.R=.3,n=this.sawG=new Et;this.scene.add(n);let i=new tr({color:10119997}),s=new tr({color:3752524}),a=new tr({color:12071978});n.add(new xo(16777215,8952234,2.2));let o=new sr(16777215,1.6);o.position.copy(fs),n.add(o,o.target);let l=(d,f,p,x,g,m,v)=>{let S=new Oe(new xn(d,f,p),v);return S.position.set(e.x+x,g,e.z+m),n.add(S),S};l(.95,.06,.34,0,.86,0,i);for(let d of[-.4,.4])for(let f of[-.12,.12])l(.07,.84,.07,d,.42,f,i);l(.86,.06,.05,0,.3,.12,i),l(.86,.06,.05,0,.3,-.12,i),l(.68,.1,.1,0,.93,.075,s),l(.68,.1,.1,0,.93,-.075,s),l(.2,.16,.12,0,.97,-.11,a),this.top0={x:.475,z:.17,y:.89};let c=26,h=new $r;for(let d=0;d<c;d++){let f=-d/c*6.28318,p=-(d+.72)/c*6.28318;h[d?"lineTo":"moveTo"](Math.cos(f)*t,Math.sin(f)*t),h.lineTo(Math.cos(p)*t*.86,Math.sin(p)*t*.86)}h.closePath();let u=new ho(h,{depth:.006,bevelEnabled:!1});u.translate(0,0,-.003),this.bladeU={...this.common,uBlood:{value:0}},this.blade=new Oe(u,new pt({side:yt,uniforms:this.bladeU,vertexShader:"varying vec3 vO,vN,vW; void main(){ vO=position; vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vO,vN,vW; uniform float uBlood; uniform vec3 uSun,uCam; ${Hi} ${an} void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.) n=-n; float r=length(vO.xy)/${t.toFixed(2)}; vec3 c=vec3(.52,.57,.62)*(.8+.12*sin(r*90.)); if(abs(r-.62)<.012||r<.2) c=vec3(.2,.23,.27); if(r<.09) c=vec3(.75,.6,.25);
        vec2 q=normalize(vW.xy-vec2(${e.x.toFixed(2)},${e.y.toFixed(2)})); c+=vec3(.5)*pow(abs(dot(q,normalize(vec2(.7,.5)))),18.)*step(.2,r); float b=smoothstep(.12,-.05,1.05-r+(n3(vO*26.)-.5)*1.1-uBlood*.85); c=mix(c,vec3(.36,.004,.012)+.25*pow(abs(dot(q,vec2(.8,.6))),30.),b*step(.001,uBlood)); c+=c*2.*energyLight(vW,n); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`})),this.blade.position.copy(e),n.add(this.blade)}blood(){let e=(i,s=1)=>{let a=i.attributes.position.count,o=new Float32Array(a*3),l=new Float32Array(a*3);for(let c=0;c<a;c++)o.set([gs.r,gs.g,gs.b],c*3),l.set([0,0,s],c*3);return i.setAttribute("tint",new Ft(o,3)),i.setAttribute("info",new Ft(l,3)),i},t=(i,s)=>{let a=new es(i,this.mat(!1,{}),s);a.count=s,a.frustumCulled=!1;for(let o=0;o<s;o++)a.setMatrixAt(o,C0);return this.scene.add(a),a};this.dropM=t(e(new Qs(1,1)),260);let n=i=>{let s=new Gi,a=(o,l,c,h,u)=>{let d=h?44:10,f=[],p=s.vert(tn.set(o,u,l),ti.set(0,1,0),gs,[0,0,1]),x=null;for(let g of[.45,.8,1]){let m=[];for(let v=0;v<d;v++){let S=v/d*6.28318,y=h?.74+.12*Math.sin(S*3+i)+.09*Math.sin(S*8+i*3)+.42*Math.max(0,Math.sin(S*h+i*1.7))**7:1,M=c*g*(1+(y-1)*g);m.push(s.vert(tn.set(o+Math.cos(S)*M,u*(1-g**3),l+Math.sin(S)*M),ti.set(Math.cos(S)*g,1.1-g*.7,Math.sin(S)*g).normalize(),g>.9?gs.clone().multiplyScalar(.7):gs,[0,0,1]))}if(x)for(let v=0;v<d;v++){let S=(v+1)%d;s.x.push(x[v],x[S],m[v],x[S],m[S],m[v])}else for(let v=0;v<d;v++)s.x.push(p,m[(v+1)%d],m[v]);x=m}};a(0,0,1,7+i%5,.13);for(let o=0;o<9;o++){let l=o*2.4+i,c=1.1+(o*37+i*11)%10/12;a(Math.cos(l)*c,Math.sin(l)*c,.05+(o*13+i)%7/60,0,.05)}return s.geo()};this.splats=[1,4,8].map(i=>({m:t(n(i),70),i:0,list:Array.from({length:70},()=>({t:1e3}))}))}drop(e,t,n){this.drops.length<260&&this.drops.push({p:e.clone(),v:t.clone(),r:n,t:0})}spray(e,t,n,i,s,a,o=.009){for(let l=0;l<n;l++)this.drop(ti.copy(e).addScaledVector(ge(),.02),ge().multiplyScalar(a).add(t).normalize().multiplyScalar(I(i,s)),o*I(.3,1)*I(.6,1.5))}mist(e,t=1){this.fx.parts.smoke(e,.05*t,5,Gn(.36,.008,.016),1.1,.16*t)}splat(e,t,n,i){let s=this.splats[Math.random()*3|0];s.i=(s.i+1)%70,s.list[s.i]={x:e,y:t,z:n,r:i,a:I(6.28),t:0}}flow(e){let t=0,n=this.top0,i=this.at;for(let s of this.drops){s.t+=e,s.v.y-=9.8*e,s.p.addScaledVector(s.v,e);let a=Math.abs(s.p.x-i.x)<n.x&&Math.abs(s.p.z-i.z)<n.z&&s.p.y<n.y&&s.p.y-s.v.y*e>=n.y-.02;if(a||s.p.y<.035){s.r>.0045&&this.splat(s.p.x,a?n.y+.004:.034,s.p.z,s.r*I(5,9)*(a?.6:1.25));continue}if(s.t>3)continue;let o=s.v.length();Ah.setFromUnitVectors(df,tn.copy(s.v).normalize()),this.dropM.setMatrixAt(t,Kn.compose(s.p,Ah,tn.set(s.r*.8,s.r*(1+o*.22),s.r*.8))),this.drops[t++]=s}this.drops.length=t,this.dropM.count=t,this.dropM.instanceMatrix.needsUpdate=!0;for(let s of this.splats)s.list.forEach((a,o)=>{if(a.t>60){a.x!==void 0&&(s.m.setMatrixAt(o,C0),a.x=void 0);return}a.t+=e;let l=a.r*(1-(1-de(a.t/.14))**3)*(1-Ze(50,60,a.t));s.m.setMatrixAt(o,Kn.compose(tn.set(a.x,a.y,a.z),Ah.setFromAxisAngle(df,a.a),ti.set(l,Math.max(l,.02)*.6,l)))}),s.m.instanceMatrix.needsUpdate=!0}chop(e,t){return this.take(this.arms[e],t,!0)}take(e,t,n,i){let s=e.i,{sound:a,parts:o}=this.fx,l=!e.cut||e.heal>ga[3][2]||e.leg&&e.heal>1.5;this.say(`${n?"":"foe-"}cut-${e.neck?"neck":`${s?"right":"left"}-${e.leg?"leg":t.n}`}`);let c=null,h=this.rim(e,t);this.boneM(e,t,Kn);let u=this.mid(e,t.cut).applyMatrix4(Kn),d=e.u.clone().transformDirection(Kn);return l&&(c=this.sever(e,t,Kn.clone(),h,d,i)),e.stump&&this.drop1(e),e.cut=t,e.heal=-1,e.fast=0,e.stage=-1,e.bleed=0,e.clear=!1,e.stump=this.pair(this.face(e,t,1,h)),e.stump.children.forEach(f=>{f.matrixAutoUpdate=!1}),e.stump.matrixAutoUpdate=!1,this.mist(u,1.6),n?(a.play("saw_cut",{p:this.at,vol:1.6}),this.haptic(s,1,600),this.haptic(1-s,.4,200),this.stain=Math.min(1,this.stain+.55),this.spray(u,new P(0,1,.3),60,1.5,5.5,.55),this.spray(u,d,40,.8,3.5,.8,.012),this.spray(this.at.clone().setY(this.at.y+this.R),new P(-1,.8,0),34,2,6,.25,.007),o.smoke(u,.04,5,Gn(.35,.01,.02),.9,.16),c):(this.spray(u,d,46,.8,4.5,.7,.011),this.spray(u,new P(0,1,0),26,1,4,.6),a.play("flesh_cut",{p:u,vol:1.3}),c)}drop1(e){e.stump&&(this.scene.remove(e.stump),e.stump.children[0].geometry.dispose(),e.stump=null)}sever(e,t,n,i,s,a){let o=new Et,l=[],c=new P,h=0;for(let p of e.meshes){let x=this.freeze(p,e,t);x&&(l.push(x),c.add(x.c.multiplyScalar(x.n)),h+=x.n)}if(!h)return null;c.divideScalar(h);let u=[];for(let{g:p,m:x,P:g,T:m,sg:v}of l){for(let y=0;y<g.length;y+=3)g[y]-=c.x,g[y+1]-=c.y,g[y+2]-=c.z;p.setAttribute("position",new $e(g,3));let S=y=>{let M=new Oe(p,x.userData.loose(e.neck?.5:t.cut,y));M.frustumCulled=!1,y&&(M.renderOrder=6),o.add(M)};S(!1),S(!0);for(let y=0;y<g.length;y+=3*Math.max(1,Math.floor(g.length/3*l.length/36)))m[y/3]*v>t.cut&&u.push(new P(g[y],g[y+1],g[y+2]))}let d=this.pair(this.face(e,t,-1,i),{},o);d.matrixAutoUpdate=!1,d.matrix.copy(n).premultiply(new Fe().makeTranslation(-c.x,-c.y,-c.z)),d.children.forEach(p=>{p.matrixAutoUpdate=!1}),o.position.copy(c),this.scene.add(o);let f=s.clone().multiplyScalar(.7).add(new P(I(-.5,.5),1.3,.3));return a&&f.addScaledVector(a,I(2,3.5)),this.loose({g:o,feel:u,at:this.mid(e,t.cut).applyMatrix4(n).sub(c),v:f,w:ge().multiplyScalar(4),t:0,drip:0})}loose(e){return this.pieces.push(e),this.pieces.length>8&&this.bin(this.pieces.shift()),e}straw(e,t,n){let i=new Et,s=new P;e.forEach(o=>s.add(o.position)),s.divideScalar(e.length),i.position.copy(s);let a=[];for(let o of e){o.visible=!0,o.position.sub(s),i.add(o),o.updateMatrix();let l=o.geometry.attributes.position;for(let c=0;c<l.count;c+=Math.ceil(l.count/24))a.push(new P().fromBufferAttribute(l,c).applyMatrix4(o.matrix))}this.scene.add(i);for(let o=0;o<40;o++)this.fx.parts.add({p:t,v:ge().multiplyScalar(I(.5,3)).add(tn.set(0,1.5,0)),c:Gn(.62,.46,.18),s:I(.006,.016),s1:.004,kind:2,g:7,life:I(.6,1.5),drag:.8,st:.035});return this.fx.sound.play("dummy_hit",{p:t,vol:.8,rate:1.3}),this.loose({g:i,feel:a,at:t.clone().sub(s),v:new P(I(-.4,.4),1.6,I(-.4,.4)).addScaledVector(n||df,n?I(2,3.5):0),w:ge().multiplyScalar(5),t:0,straw:!0,keep:!0})}freeze(e,t,n){let i=new P,s=!1,a=e.geometry,o=a.attributes.arm||R0,l=a.attributes.uv,c=a.attributes.normal,h=a.attributes.position,u=a.attributes.skinp||R0,d=t.i||t.neck?1:-1,f=new Map,p=[],x=[],g=[],m=[],v=[],S=[],y=0,M=w=>{let C=f.get(w);return C!==void 0||(C=p.length/3,f.set(w,C),tn.fromBufferAttribute(h,w),ti.fromBufferAttribute(c,w).multiplyScalar(.01).add(tn),e.applyBoneTransform(w,tn),e.applyBoneTransform(w,ti),tn.applyMatrix4(e.matrixWorld),ti.applyMatrix4(e.matrixWorld).sub(tn).normalize(),p.push(tn.x,tn.y,tn.z),x.push(ti.x,ti.y,ti.z),g.push(l.getX(w),l.getY(w)),m.push(o.getX(w)),v.push(u.getX(w))),C};for(let w=0;w<a.index.count;w+=3){let C=[0,1,2].map(T=>a.index.getX(w+T));(s||C.some(T=>o.getX(T)*d>n.cut))&&S.push(...C.map(M))}for(let w=0;w<m.length;w++)(s||m[w]*d>n.cut)&&(i.x+=p[w*3],i.y+=p[w*3+1],i.z+=p[w*3+2],y++);if(!y)return null;i.divideScalar(y);let b=new Nt,_=(w,C,T)=>b.setAttribute(w,new $e(C,T));return _("normal",x,3),_("uv",g,2),_("arm",m,1),_("skinp",v,1),b.setIndex(S),{g:b,m:e,P:p,T:m,sg:d,c:i,n:y}}bin(e){e.gone=!0,this.scene.remove(e.g),e.keep||e.g.traverse(t=>{t.geometry&&t.geometry.dispose()})}fall(e){this.pieces=this.pieces.filter(t=>{if(t.t+=e,t.t>45&&(t.g.scale.setScalar(Math.max(.001,1-(t.t-45)/.6)),t.t>45.6))return this.bin(t),!1;if(t.held)return t.held(t),t.t=0,!t.straw&&Math.random()<e*22&&this.drop(ti.copy(t.at).applyQuaternion(t.g.quaternion).add(t.g.position),Wo.set(I(-.2,.2),0,I(-.2,.2)),.008),!0;if(t.still)return!0;let n=Math.min(e,1/60),i=t.g;t.v.y-=9.8*n,i.position.addScaledVector(t.v,n);let s=t.w.length();s>.01&&i.quaternion.premultiply(Ah.setFromAxisAngle(tn.copy(t.w).divideScalar(s),s*n)).normalize();let a=0,o=0;for(let l of t.feel){let c=ti.copy(l).applyQuaternion(i.quaternion),h=i.position.y+c.y-.028;if(h>=0)continue;o++,a=Math.min(a,h);let u=Wo.crossVectors(t.w,c).add(t.v);if(u.y<0){let d=-u.y*1.15/(1+(c.x*c.x+c.z*c.z)/.006);t.v.y+=d,t.w.add(Wo.set(-c.z*d/.006,0,c.x*d/.006).multiplyScalar(.9))}}if(o){if(i.position.y-=a,!t.thud||t.v.y>1.2){if(!t.thud&&(this.fx.sound.play("dummy_land",{p:i.position,vol:.7,rate:1.3}),!t.straw))for(let l=0;l<5;l++)this.splat(i.position.x+t.at.x+I(-.15,.15),.034,i.position.z+t.at.z+I(-.15,.15),I(.05,.13));t.thud=!0}t.v.x*=Math.exp(-9*n),t.v.z*=Math.exp(-9*n),t.w.multiplyScalar(Math.exp(-7*n)),t.w.clampLength(0,14),t.t>1.2&&t.v.length()<.35&&t.w.length()<.5&&(t.rest=(t.rest||0)+n),t.rest>.4&&(t.still=!0)}return t.t>6&&(t.still=!0),!t.straw&&(t.drip-=e)<0&&(t.drip=.07,this.drop(ti.copy(t.at).applyQuaternion(i.quaternion).add(i.position),Wo.set(I(-.3,.3),I(0,.5),I(-.3,.3)),.007)),!0})}input(e,t){let n=e[0].face2>.5&&e[1].face2>.5,i=this.arms.filter(s=>s.cut&&s.heal<0);if(this.ce=t,n&&!this.pressed&&t&&this.time-(this.tapped??-9)<.75&&this.rapid()?this.tapped=-9:n&&!this.pressed&&(this.tapped=this.time),n&&!this.pressed&&i.length)if(!t)this.hint("Cursed Energy first: X + A");else for(let s of i)this.regrow(s);this.pressed=n,e.forEach((s,a)=>{s.gone=!!this.arms[a].cut,s.gone&&(s.grip=s.trigger=0)})}rapid(){let e=this.arms.filter(o=>o.cut),{sound:t,parts:n,shocks:i}=this.fx;if(!e.length&&!this.heart?.open)return!1;let s=this.avatar.look.name==="sukuna"?xe:Ne,a=this.avatar.hips.clone().setY(this.avatar.hips.y+.35);this.say("rapid"),this.hint("Reverse Cursed Technique");for(let o of e)this.regrow(o),o.fast=Math.max(.1,ga[o.B.bare?3:4][2]-o.heal)/.95;return this.heart?.mend?.(!0),t.play("heal_fast",{p:a,vol:1.6}),this.haptic(0,1,500),this.haptic(1,1,500),i.add("disc",a,s,.3,5,.6),i.add("shell",a,vt,1.6,.2,.3),i.add("flash",a,s,.3,1.6,.5),n.inflow(a,.6,2,vt,40,12,.008),n.smoke(a,.3,8,Gn(.85,.9,.95),1.2,.5),!0}regrow(e){!e.cut||e.heal>=0||(e.fast=0,e.heal=0,e.stage=-1,this.say(`heal-${e.i?"right":"left"}`))}mend(e){for(let t of[...e.arms,...e.legs||[],...e.neck?[e.neck]:[]])t.cut=null,t.heal=-1,this.drop1(t),t.inner.forEach(n=>{n.visible=!1}),t.uni?.set(9,9,0,0)}whole(){this.heart?.clear();for(let e of this.bodies)this.mend(e);for(let e of this.pieces)this.bin(e);this.pieces=[]}update(e){this.time+=e,this.common.uCam.value.copy(this.avatar.uni.uCam.value);let{sound:t}=this.fx;this.blade.rotation.z-=e*26,this.stain=Math.max(0,this.stain-e/45),this.bladeU.uBlood.value=this.stain,t.loop("saw_loop",this.sawG.visible?.3:0,this.at),this.bodies.forEach(n=>{(n===this.me||n.doll)&&this.live(n,e)}),this.flow(e),this.fall(e)}live(e,t){let{sound:n,parts:i,arcs:s}=this.fx,a=e.avatar,o=a.bones,l=a.scale,c=e===this.me,h=a.look.name==="sukuna"?xe:Ne;if(!(e.doll&&(this.legs(e,t),e.quiet)))for(let u of e.arms){let d=A=>o[`bone_${u.s}${A}`].getWorldPosition(new P),f=[d("Arm"),d("ForeArm"),d("Hand"),a.tip[u.i]],p=u.cut?u.heal>=0?u.own.uFront.value.w:u.cut.cut:A0,x=null,g=!1,m=[];if(c)for(let A=0;A<24;A++){let N=A/23*.7,D=tn;N<.258?D.lerpVectors(f[0],f[1],N/.258):N<.518?D.lerpVectors(f[1],f[2],(N-.258)/.26):D.lerpVectors(f[2],f[3],(N-.518)/.182);let B=D.x-this.at.x,k=D.y-this.at.y,W=D.z-this.at.z,F=u.prev&&u.prev[A];m.push(W),!(Math.hypot(B,k)>this.R+.022*l||Math.abs(W)>.02&&!(F!=null&&Math.abs(F-W)<.5&&F*W<0))&&(g=!0,N<p-.02&&(!x||Math.abs(W)+.06*Math.hypot(B,k)<x.z)&&(x={t:N,z:Math.abs(W)+.06*Math.hypot(B,k)}))}if(u.prev=m,g||(u.clear=!0),x&&u.clear&&this.sawG.visible){let A=sS.reduce((N,D)=>Math.abs(D.at-x.t)<Math.abs(N.at-x.t)?D:N);(!u.cut||u.heal>=0||A.cut<u.cut.cut-.05)&&(this.chop(u.i,A),this.hint(this.ce?"Press B + Y to heal":"Heal: X + A, then B + Y"))}if(!u.cut)continue;let v=u.cut,S=u.heal;this.boneM(u,v,Kn);let y=this.mid(u,v.cut).applyMatrix4(Kn),M=u.u.clone().transformDirection(Kn);if(u.bleed+=t,u.stump)for(let A of[u.stump,...u.stump.children])A.matrix.copy(A===u.stump?P0:Kn),A.matrixWorldNeedsUpdate=!0;if(S<0){let A=Math.max(0,Math.sin(u.bleed*9))**3*Math.exp(-u.bleed*.45);Math.random()<A*t*110&&this.spray(y,M,3,1,3.4*A+.8,.22,.008),e.doll&&e.auto()&&u.bleed>1.3&&this.regrow(u),(u.dr=(u.dr||0)-t)<0&&(u.dr=.11+Math.min(.25,u.bleed*.02),this.drop(y.clone().addScaledVector(M,.02),M.clone().multiplyScalar(.3),I(.006,.011))),u.uni.set(v.cut,v.cut,0,2),u.inner.forEach(N=>{N.visible=!1});continue}if(c&&!this.ce){this.hint("Cursed Energy: X + A"),u.own.uGlow.value=.15;continue}if(u.heal+=t*(u.fast||e.rate),u.fast&&Math.random()<t*60){let A=f[1].clone().lerp(f[2],Math.random());i.smoke(A,.04,1,Gn(.9,.93,.96),.5,.12),i.add({p:A.addScaledVector(ge(),.05),v:ge().multiplyScalar(.8),c:vt,s:.008,life:.35,st:.04})}let b=ga.map(([,A,N])=>v.cut-.012+(A0-v.cut+.03)*Ze(A,N,u.heal));u.own.uFront.value.set(b[0],b[1],b[2],b[3]),u.own.uBase.value=v.cut,u.own.uGlow.value=1,u.inner.forEach(A=>{A.visible=!0}),u.uni.set(b[3],b[4],1,1);let w=ga.reduce((A,[,N],D)=>u.heal>=N?D:A,-1);w!==u.stage&&(u.stage=w,this.say(ga[w][0]),n.play(w===0?"heal_bone":w<4?"heal_flesh":"heal_cloth",{p:y,vol:1.1,rate:w===1?1.35:w===3?.85:1,gap:.1}),c&&this.haptic(u.i,.6,160)),u.stump&&b[3]>v.cut+.02&&this.drop1(u);let C=Math.min(b[w],.7),T=new P;C<.258?T.lerpVectors(f[0],f[1],C/.258):C<.518?T.lerpVectors(f[1],f[2],(C-.258)/.26):T.lerpVectors(f[2],f[3],(C-.518)/.182),Bt(T,h,.45,.7,0),c&&this.haptic(u.i,.2,20),Math.random()<t*20&&i.flame(T.clone().addScaledVector(ge(),.035),new P(I(-.15,.15),I(.4,.9),I(-.15,.15)),I(.018,.034),.28,h,1,.4),Math.random()<t*14&&s.add(T,T.clone().addScaledVector(ge(),I(.06,.16)),h,.003,.1,.35),w===0&&Math.random()<t*14&&this.drop(T,ge().multiplyScalar(.7),.005),u.heal>ga[e.bare?3:4][2]&&(u.cut=null,u.heal=-1,u.clear=!1,u.inner.forEach(A=>{A.visible=!1}),u.uni.set(9,9,0,0),this.say(`healed-${u.i?"right":"left"}`),i.outflow(T,.06,h,30,1.6,.008,.5),this.fx.shocks.add("flash",T,h,.1,.5,.3),c&&this.haptic(u.i,1,200))}}legs(e,t){for(let n of[...e.legs,e.neck]){if(!n.cut)continue;let i=n.cut;this.boneM(n,i,Kn);let s=this.mid(n,i.cut).applyMatrix4(Kn),a=n.u.clone().transformDirection(Kn);if(n.bleed+=t,n.stump)for(let l of[n.stump,...n.stump.children])l.matrix.copy(l===n.stump?P0:Kn),l.matrixWorldNeedsUpdate=!0;if(n.heal<0){if(e.quiet)continue;let l=Math.max(0,Math.sin(n.bleed*9))**3*Math.exp(-n.bleed*.4);Math.random()<l*t*(n.neck?190:110)&&this.spray(s,a,4,1,(n.neck?5:3.4)*l+.8,.2,.009),n.uni?.set(i.cut,i.cut,0,2),!n.neck&&e.auto()&&n.bleed>1.3&&(n.heal=0);continue}n.heal+=t;let o=i.cut+(.82-i.cut)*Ze(0,2.4,n.heal);n.uni.set(o,o,1,1),n.stump&&n.heal>.25&&this.drop1(n),Math.random()<t*20&&this.fx.parts.flame(s.clone(),new P(0,.6,0),.03,.3,Ne,1,.4),n.heal>2.5&&(n.cut=null,n.heal=-1,n.uni.set(9,9,0,0),this.say("foe-leg-back"))}}},R0={getX:()=>0},C0=new Fe().makeScale(0,0,0),P0=new Fe,Kn=new Fe,I0=new Fe,tn=new P,ti=new P,Wo=new P,Ah=new Mt,df=new P(0,1,0);var Wi={wait:.25,sign:1,grow:1.5,hold:20,shatter:1.9,rest:1.5,size:70},va=new se(.72,.84,1),oS=new se(.5,.3,1),D0=`
uniform float uTime,uR,uOpen,uBreak; uniform vec3 uC,uH,uX,uY; varying vec3 vW; ${an}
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
vec2 shard(vec3 d){ vec3 q=vec3(dot(d,vec3(.8,.36,.48)),dot(d,vec3(-.42,.9,.1)),dot(d,vec3(.3,-.24,.92)))*5.5+d.zxy*.9; vec3 f=abs(fract(q)-.5); return vec2(h3(floor(q)+2.),.5-max(f.x,max(f.y,f.z))); }`,Ph=class{constructor(e,t,n){Object.assign(this,{scene:e,P:t,hide:n}),this.state=null,this.t=0,this.wait=0,this.cool=0,this.pressed=[!1,!1],this.nope=!1,this.center=new P,this.R=0;let i=this.u={uTime:it.uTime,uR:{value:0},uOpen:{value:0},uBreak:{value:0},uC:{value:this.center},uH:{value:new P(0,.3,-1)},uX:{value:new P(1,0,0)},uY:{value:new P(0,1,0)},uP:{value:new P},uQ:{value:new P}},s="varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",a="if(uBreak>0.){ vec2 s=shard(d); float k=uBreak*1.35-s.x; if(k>.12) discard; col+=vec3(.75,.88,1.)*(smoothstep(.045,.0,s.y)*smoothstep(0.,.12,uBreak)*1.3+smoothstep(-.08,.12,k)*.8); }";this.dome=new Oe(new Xn(1,64,40),new pt({side:yt,uniforms:i,vertexShader:s,fragmentShader:`${D0} void main(){ vec3 d=normalize(vW-cameraPosition), col;
      if(gl_FrontFacing){ vec3 n=normalize(vW-uC); float r=1.-abs(dot(n,d)); col=space(d)*.25+vec3(.6,.8,1.)*(pow(r,5.)*1.6+smoothstep(.72,.8,n3(n*7.+vec3(0.,uTime*2.,0.)))*.25); } // from outside: a black ball with a bright rim
      else { col=space(d); col+=vec3(.7,.85,1.)*exp(-uR*.35)*.22; } ${a}
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`})),this.floor=new Oe(new ns(1,96).rotateX(-Math.PI/2),new pt({uniforms:{...i,uLP:it.uLP,uLC:it.uLC},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,vertexShader:s,fragmentShader:`uniform vec3 uP,uQ; uniform vec4 uLP[4]; uniform vec3 uLC[4]; ${D0}
      float rip(vec3 c,float s){ float r=length(vW.xz-c.xz); return sin(r*9.-uTime*3.2+s)*exp(-r*.55)*smoothstep(.0,.35,r); }
      void main(){ vec3 v=normalize(vW-cameraPosition); float a=rip(uP,0.),b=rip(uQ,2.); // no ground to see, only faint ripples where someone stands
        vec3 col=space(v); col+=vec3(.25,.5,.75)*(smoothstep(.6,1.,a*2.4)+smoothstep(.6,1.,b*2.4))*.16;
        for(int i=0;i<4;i++){ float q=clamp(1.-length(uLP[i].xyz-vW)/max(uLP[i].w,.001),0.,1.); col+=uLC[i]*q*q*.35; }
        float edge=uR-length(vW-uC); if(edge<0.) discard; col+=vec3(.7,.88,1.)*exp(-edge*5.)*smoothstep(66.,50.,uR); vec3 d=normalize(vec3(v.x,-abs(v.y)-.02,v.z)); ${a}
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`})),this.ink(),this.floor.position.y=.008,this.dome.renderOrder=-9,this.floor.renderOrder=-8;for(let o of[this.dome,this.floor])o.visible=!1,o.frustumCulled=!1,e.add(o)}ink(){let e=11,t=(y=1,M)=>{e=e*16807%2147483647;let b=e/2147483647;return M===void 0?b*y:y+b*(M-y)},n=[],i=[],s=[],a=[],o=[],l=[],c=[],h=[],u=(y,M,b,_,w,C,T,A)=>{let N=C>.3?30:13,D=n.length/3,B=t(6.28),k=t(6.28),W=C>.3?.035:0,F=(G,X)=>{let V=y.p.clone().addScaledVector(M,G).addScaledVector(b,X);n.push(V.x,V.y,V.z),i.push(y.p.x,y.p.y,y.p.z,A),s.push(T)};F(_,w);for(let G=0;G<N;G++){let X=G/N*6.28318,V=C*(1+W*Math.sin(X*5+B)+W*.8*Math.sin(X*9+k));F(_+Math.cos(X)*V,w+Math.sin(X)*V)}for(let G=0;G<N;G++)a.push(D,D+1+G,D+1+(G+1)%N)},d=(y,M,b,_,w,C,T,A)=>{let N=_,D=new P(0,0,1),B=new P(Math.sin(M)*Math.cos(y),Math.sin(M)*Math.sin(y),Math.cos(M)),k=new P(Math.cos(M)*Math.cos(y),Math.cos(M)*Math.sin(y),-Math.sin(M)),W=new P().crossVectors(B,k),F={p:B.clone().multiplyScalar(b)},G=t(-.5,.5),X=Math.cos(G),V=Math.sin(G),te=k.clone().multiplyScalar(X).addScaledVector(W,V),le=W.clone().multiplyScalar(X).addScaledVector(k,-V);k.copy(te),W.copy(le);let Ue=13+Math.round(w*9);for(let q=0;q<Ue;q++){let ue=q/(Ue-1)-.5;u(F,k,W,ue*w*N*2.4+t(-.25,.25)*N,t(-.62,.62)*N*(1.15-Math.abs(ue)),N*(q%3?t(.13,.34):t(.36,.56))*(1.15-Math.abs(ue)*.7),C,T)}for(let q=0;q<6;q++)u(F,k,W,t(-.6,.6)*(w+.6)*N*2,t(-.95,.95)*N,N*t(.09,.2),C,T);for(let q=0;q<30;q++){let ue=t(6.28),Te=N*(w+.5)*t(.9,2.1),De=Math.cos(ue)*Te,ce=Math.sin(ue)*Te*.75,Ie=N*t(.015,.055);if(u(F,k,W,De,ce,Ie,C,T),t()<.55){let je=Math.hypot(De,ce);for(let ke=1;ke<5;ke++)u(F,k,W,De+De/je*Ie*ke*.9,ce+ce/je*Ie*ke*.9,Ie*(1-ke*.17),C,T)}}for(let q=0;q<A;q++){let ue=t(-.5,.5)*w*N*2.2,Te=t(-.3,.3)*N,De=N*t(1.2,1.9),ce=o.length/3;for(let[Ie,je]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let ke=F.p.clone().multiplyScalar(.985).addScaledVector(k,ue+Ie*De).addScaledVector(W,Te+je*De);o.push(ke.x,ke.y,ke.z),l.push(F.p.x,F.p.y,F.p.z,T),c.push(Ie,je)}h.push(ce,ce+1,ce+2,ce,ce+2,ce+3)}};d(2.75,.98,24,3.6,.7,0,.05,1),d(3.35,.93,23,3.4,.75,0,.16,2),d(3.95,1,22,2.2,.7,0,.3,0),d(.42,.92,24,3.1,1.7,0,0,2),d(.3,1.22,25,3.6,.8,0,.1,1),d(5.55,.8,21,2.5,1.4,0,.22,2),d(2.35,1.12,24,1.5,.4,0,.34,0),d(4.9,.95,22,2.2,1,0,.4,1);for(let y=0;y<17;y++)d(t(6.28),t(1.35,2.95),t(20,30),t(1.4,3.6),t(.3,1.5),0,t(.6),t()<.5?1:0);d(2.7,.31,30,1.5,.55,1,.35,0),d(5.7,.335,30,1.6,.6,1,.45,0),d(3.35,.33,30,.7,.3,1,.5,0),d(5.2,.44,30,.65,.3,1,.55,0);let f=y=>`attribute vec4 at; uniform float uInk,uTime; varying float vK; ${y} float g_=clamp((uInk-at.w)/.16,0.,1.); g_=g_*(2.-g_)*(1.+.12*sin(min(1.,(uInk-at.w)/.4)*3.14159)*step(at.w,uInk)); vec3 p=at.xyz+(position-at.xyz)*g_; p*=1.+.012*sin(uTime*.35+at.x*3.); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,p=(y,M,b)=>new $e(M,b),x={uInk:{value:0},uTime:it.uTime};this.uInk=x.uInk,this.inkG=new Et,this.inkG.visible=!1,this.scene.add(this.inkG);let g=new Nt;g.setAttribute("position",p(0,n,3)),g.setAttribute("at",p(0,i,4)),g.setAttribute("kind",p(0,s,1)),g.setIndex(a);let m=new Oe(g,new pt({side:yt,uniforms:x,vertexShader:f("attribute float kind; void main(){ vK=kind;"),fragmentShader:"varying float vK; void main(){ gl_FragColor=vec4(vK>.5?vec3(.003,.005,.01):vec3(.90,.905,.915),1.); }"}));m.renderOrder=-7;let v=new Nt;v.setAttribute("position",p(0,o,3)),v.setAttribute("at",p(0,l,4)),v.setAttribute("q",p(0,c,2)),v.setIndex(h);let S=new Oe(v,new pt({side:yt,transparent:!0,depthWrite:!1,blending:ar,uniforms:x,vertexShader:f("attribute vec2 q; varying vec2 vQ; void main(){ vK=0.; vQ=q;"),fragmentShader:"varying vec2 vQ; void main(){ float r=length(vQ); gl_FragColor=vec4(vec3(.82,.93,1.),pow(max(0.,1.-r),2.2)*.9); }"}));S.renderOrder=-6;for(let y of[m,S])y.frustumCulled=!1,this.inkG.add(y)}get on(){return this.state!==null}get inside(){return this.state==="open"}input(e,t){let n=t[0].face2>.5,i=t[1].face2>.5,s=i&&!this.pressed[1];this.cool-=e,this.pressed=[n,i],!i&&!n&&(this.nope=!1),n&&(this.nope=!0,this.wait=0),s&&!this.nope&&(this.wait=Wi.wait),this.wait>0&&(this.wait-=e)<=0&&(this.wait=0,this.press(t))}press(e){let t=this.P;if(this.state==="open"&&this.t>.6){this.close();return}if(this.on||this.cool>0)return;if(!t.ce){t.needCE();return}if(e[1].gone){t.hud.hint("Heal your hand first: B + Y");return}if(t.purple.busy)return;let{sound:n}=t.fx;this.state="sign",this.t=0,this.snd=n.play("void_cast",{vol:1.7}),t.say("domain-sign"),t.hud.hint("Domain Expansion")}pose(e){(this.state==="sign"||this.state==="grow"&&this.t<.8)&&(e[1].gone||(e[1].pose="cross",e[1].charge=this.state==="sign"?de(this.t/Wi.sign)*.5:0))}get casting(){return this.state==="sign"||this.state==="grow"}close(){let e=this.P;this.state!=="open"&&this.state!=="grow"||(this.state="break",this.t=0,this.show(!0),e.fx.sound.play("void_break",{vol:1.7}),e.both(.8,400),e.say("domain-breaks"))}stop(){if(this.on){this.P.fx.sound.space(0),this.state=null,this.R=0,this.dome.visible=this.floor.visible=this.inkG.visible=!1,this.floor.material.depthWrite=!0;for(let e of this.P.foes)e.frozen=!1;it.uVoid.value.set(0,0,0,0),this.show(!0)}}show(e){if(this.shown!==e){this.shown=e;for(let t of this.hide)t.visible=e}}update(e){let t=this.P,{parts:n,arcs:i,shocks:s,sound:a}=t.fx,o=t.dummy,l=this.u,c=0;if(!this.on){a.loop("void_loop",0,t.headP);return}this.t+=e;let h=this.t,u=t.avatar.tip[1];if(!t.ce){if(this.state==="sign"){this.state=null,this.snd&&this.snd.stop(.2),t.say("domain-cancelled");return}if(this.state!=="break"){this.close();return}}if(this.state==="sign"){let f=de(h/Wi.sign);if(Bt(u,va,.12+f*.3,1.5+f*3,f*2.4),t.out.lift=Math.max(t.out.lift,f),t.out.flutter=1,t.both(.1+f*.5,20),t.beat&&(n.inflow(u,.3,1+f*2.5,Math.random()<.5?va:oS,2+Math.floor(f*6),14,.006),Math.random()<f*.5&&i.add(u,u.clone().addScaledVector(ge(),I(.1,.35)),va,.004,.1,.3)),f>=1){this.P.fx.sound.space(1),this.state="grow",this.t=0,this.R=.05,this.center.copy(t.headP).setY(t.headP.y*.75);let p=t.flat;l.uH.value.set(p.x,.3,p.z).normalize(),l.uX.value.set(-p.z,0,p.x),l.uY.value.crossVectors(l.uX.value,l.uH.value).normalize(),l.uBreak.value=0,this.caught=!1,this.dome.visible=this.floor.visible=!0,s.add("flash",u,vt,.1,.7,.3),t.both(1,500),t.say("domain-grows"),t.hud.hint("Infinite Void")}}if(this.state==="grow"){let f=de(h/Wi.grow);this.R=.15+Wi.size*f**3.4,l.uOpen.value=1,t.out.flutter=1,f>=1&&(this.state="open",this.t=0,this.show(!1),this.floor.material.depthWrite=!1,this.inkG.visible=!0,this.inkG.matrixAutoUpdate=!1,this.inkG.matrix.makeBasis(l.uX.value,l.uY.value,l.uH.value).setPosition(this.center),t.say("domain-open"))}if(this.state==="open"&&(c=.75,this.R=Wi.size,this.uInk.value=h*.85,l.uOpen.value=Math.exp(-h*.9),h>Wi.hold)){this.close();return}if(this.state==="break"){let f=de(h/Wi.shatter);if(l.uBreak.value=Math.max(.001,f),this.floor.material.depthWrite=!0,this.uInk.value=Math.min(this.uInk.value,Math.max(0,.75*(1-f*3.5))),this.inkG.visible=this.uInk.value>0,c=.5*(1-f),f>.45&&t.foes.some(p=>p.frozen)&&this.free(),f>=1){this.stop(),this.cool=Wi.rest,t.say("domain-over");return}}l.uR.value=this.R,this.dome.position.copy(this.center),this.dome.scale.setScalar(Math.max(.001,this.R)),this.floor.position.x=this.center.x,this.floor.position.z=this.center.z,this.floor.scale.set(Math.max(.001,this.R),1,Math.max(.001,this.R)),l.uP.value.copy(t.avatar.hips),l.uQ.value.copy(o.center);let d=this.state==="break"?Ze(.35,1,h/Wi.shatter):0;(this.state==="grow"||this.state==="open"||this.state==="break")&&it.uVoid.value.set(this.center.x,this.center.z,this.R,1-d),t.each(f=>{if(!f.frozen&&!f.gone&&this.R>0&&(this.state==="grow"||this.state==="open")&&f.center.distanceTo(this.center)<this.R&&(this.caught=!0,f.frozen=!0,f.flash(vt,1),t.say("dummy-frozen")),f.frozen&&!f.gone&&t.beat){let p=f.p[0];if(Math.random()<.55){let x=ge().multiplyScalar(I(1.2,3.2)).add(p);x.y<.1&&(x.y=.1),n.add({p:x,v:p.clone().sub(x).multiplyScalar(1.7),c:Math.random()<.6?vt:va,s:I(.004,.009),life:.55,st:.13,a:.8})}Math.random()<.05&&i.add(p,p.clone().addScaledVector(ge(),I(.2,.4)),va,.004,.12,.35),f.flash(va,.22+.12*Math.sin(it.uTime.value*5))}}),a.loop("void_loop",c,t.headP)}free(){for(let e of this.P.foes)e.frozen&&(e.frozen=!1,!e.gone&&!e.dead&&e.knock());this.P.say("dummy-free")}};var lS=75,mf=new P(0,0,-1),U0=16,wi=new P,mr=new P,qo=new P,O0=new Fe,eE=new Mt,cS=new Mt,hS=new Mt,gf=(r,e,t)=>(wi.copy(r),mr.copy(e).normalize(),wi.addScaledVector(mr,-wi.dot(mr)).normalize(),qo.crossVectors(wi,mr),t.setFromRotationMatrix(O0.makeBasis(wi,mr,qo))),F0=(r,e,t)=>(wi.copy(r).normalize(),qo.crossVectors(wi,e).normalize(),mr.crossVectors(qo,wi),t.setFromRotationMatrix(O0.makeBasis(wi,mr,qo)));function uS(r){let e=o=>{let l=r.rest["bone_"+o].p;return[-l.x,l.y,-l.z]},t=(o,l)=>r.rest["bone_"+o].p.distanceTo(r.rest["bone_"+l].p),n={},i=e("Head");n.head=[0,i[1]+.1,i[2]+.02],n.neck=e("Neck"),n.pel=e("Hips");let s=(o,l,c)=>{let h=new P(...l).normalize().multiplyScalar(c);return[o[0]+h.x,o[1]+h.y,o[2]+h.z]};for(let[o,l,c]of[["L","Right",-1],["R","Left",1]])n["sh"+o]=e(l+"Arm"),n["el"+o]=s(n["sh"+o],[c*.3,-.95,-.04],t(l+"Arm",l+"ForeArm")),n["ha"+o]=s(n["el"+o],[c*.12,-.95,.28],t(l+"ForeArm",l+"Hand")),n["hi"+o]=e(l+"LegUpper"),n["kn"+o]=e(l+"Leg"),n["ft"+o]=e(l+"Ankle");return n.bk=[0,(n.neck[1]+n.pel[1])/2,n.neck[2]-.13],Object.fromEntries(["head","neck","pel","shL","shR","elL","elR","haL","haR","hiL","hiR","knL","knR","ftL","ftR","bk"].map(o=>[o,n[o]]))}var Ih=class extends pa{constructor(e,t,n,i){super(e,t,{points:uS(n),name:"Gojo",side:2.4,avatar:n}),this.fx=i,this.next=0,this.cuts=Array.from({length:U0},()=>({t:9})),this.spots(),this.settle()}build(e,t){this.avatar=t.avatar}settle(){for(let e=0;e<90;e++)for(let t of[0,1])this.avatar.poseFingers(t,{pose:"open"},1/60)}spots(){this.spot=[];let e=this.avatar,t=new P,n=new P;e.root.traverse(i=>{if(!i.isSkinnedMesh||!i.geometry.attributes.cloth)return;let s=i.geometry;if(/Hair/.test(i.name+i.parent.name))return;let o=Math.max(1,Math.floor(s.attributes.position.count/(e.head.includes(i)?40:/Shoe/.test(i.name+i.parent.name)?10:300)));for(let l=0;l<s.attributes.position.count;l+=o)t.fromBufferAttribute(s.attributes.position,l),n.fromBufferAttribute(s.attributes.normal,l),t.y>.2&&this.spot.push({p:t.clone(),n:n.clone(),m:i,k:l})})}attach(e){this.gore=e,this.body=e.body(this.avatar,{doll:!0,auto:()=>!this.dead&&!this.frozen})}limbs(){let e=[];for(let[t,n,i]of[["L","Right",1],["R","Left",0]]){let s=this.body?.arms[i],a=this.body?.legs[i],o=l=>l?.cut?l.cut.cut:9;o(s)>.1&&e.push({key:"sh"+t,a:this.p[ut["sh"+t]],b:this.p[ut["el"+t]],w:0}),o(s)>.3&&e.push({key:"el"+t,a:this.p[ut["el"+t]],b:this.p[ut["ha"+t]],w:0}),o(a)>.1&&e.push({key:"hi"+t,a:this.p[ut["hi"+t]],b:this.p[ut["kn"+t]],w:.15}),o(a)>.3&&e.push({key:"kn"+t,a:this.p[ut["kn"+t]],b:this.p[ut["ft"+t]],w:.15})}return this.headless||e.push({key:"neck",a:this.p[ut.neck],b:this.p[ut.head],w:.1}),e}missing(e){return!this.limbs().some(t=>t.key===e)}lop(e,t,n,i){if(e==="neck")return this.behead(n,i);let s=e.slice(0,2),a=e[2]==="L"?1:0,o=s==="sh"||s==="el",l=s==="el"||s==="kn",c=de((l?.259:0)+t*.259,.075,.49),h=(o?this.body.arms:this.body.legs)[a];return h.cut&&h.heal<0&&h.cut.cut<=c?null:(o||this.knock(),n.take(h,{n:o?c>.3?"wrist":"elbow":c>.3?"wrist":"shoulder",cut:c,bone:o?c<.25?"Arm":"ForeArm":c<.25?"LegUpper":"Leg"},!1,i))}behead(e,t){return this.headless?null:(this.headless=!0,e.take(this.body.neck,{n:"neck",cut:0,bone:"Neck"},!1,t))}whole(){this.mend=0,this.lame=this.headless=!1,this.body&&this.gore.mend(this.body),this.cuts?.forEach(e=>{e.t=9}),this.show(!this.gone)}show(e){if(this.gone=!e,this.avatar.visible(e),this.body&&(this.body.quiet=!e,!e))for(let t of[...this.body.arms,...this.body.legs,this.body.neck])this.gore.drop1(t),t.inner.forEach(n=>{n.visible=!1})}cut(e,t,n,i,s){this.open(e,t,n,i,s),s||this.open(e,t,n,i)}open(e,t,n,i,s){let a=null,o=1e9,l=new P,c=new P;for(let p=0;p<26;p++){let x=this.spot[Math.random()*this.spot.length|0];l.copy(x.p),x.m.applyBoneTransform(x.k,l),l.applyMatrix4(x.m.matrixWorld),c.copy(x.n).add(x.p),x.m.applyBoneTransform(x.k,c),c.applyMatrix4(x.m.matrixWorld).sub(l);let g=l.distanceTo(e)*(s?1:.45)+(c.dot(n)>.1?1.5:0)+I(.12);g<o&&(o=g,a={s:x,w:l.clone()})}let h=this.cuts[this.next=(this.next+1)%U0],u=a.s.n,d=ge();d.addScaledVector(u,-d.dot(u)).normalize(),h.t=0,h.life=I(1.5,2.6),h.at=a.w;let f=this.avatar.uni;f.uWound.value[this.next].set(a.s.p.x,a.s.p.y,a.s.p.z,s?.2:I(.08,.17)),f.uWoundD.value[this.next].set(d.x,d.y,d.z,1),this.gore&&this.gore.spray(a.w,n.clone().multiplyScalar(-.6).add(dS),s?26:7,.8,s?4:2.6,.7,.007)}update(e,t){!this.dead&&!this.gone&&!this.frozen&&(this.hp=Math.min(this.max,this.hp+lS*e)),this.lame=!!this.body?.legs.some(s=>s.cut),super.update(e,t);let n=0;this.cuts.forEach((s,a)=>{let o=this.avatar.uni.uWoundD.value[a];if(s.t>8){o.w=0;return}!this.frozen&&!this.dead&&(s.t+=e);let l=1-Ze(s.life*.35,s.life,s.t);o.w=l,l<=0?s.t=9:l<.95&&(n++,Math.random()<e*5&&this.fx.parts.flame(s.at.clone(),new P(I(-.1,.1),.5,I(-.1,.1)),I(.018,.03),.28,Ne,1,.35))});let i=this.avatar.uni;i.uAura.value.lerp(wi.set(.03,.1,.2).multiplyScalar(this.dead?0:.5+n*.25),Math.min(1,e*6)),i.uCam.value.copy(this.gore?this.gore.common.uCam.value:t),i.uFlutter.value+=(de((this._sp||0)*.12)+.1-i.uFlutter.value)*Math.min(1,e*5)}draw(e){if(this.gone)return;let t=this.avatar,n=this.p,i=t.rest,s=m=>n[ut[m]],a=new P().copy(s("neck")).sub(s("pel")),o=gf(new P().copy(s("shL")).sub(s("shR")),a,new Mt),l=gf(new P().copy(s("hiL")).sub(s("hiR")),a,new Mt).slerp(o,.25),c=l.clone().slerp(o,.5),h=(m,v,S)=>t.setWorld("bone_"+m,hS.copy(v).multiply(i["bone_"+m].q),S);h("Hips",l,s("pel")),h("Spine",c),h("Spine1",o);let u=new P(1,0,0).applyQuaternion(o),d=new P().copy(s("head")).sub(s("neck")),f=gf(u,d,new Mt);h("Neck",o.clone().slerp(f,.6),s("neck")),h("Head",f);let p=mf.clone().applyQuaternion(o),x=mf.clone().applyQuaternion(l),g=(m,v,S,y,M)=>{let b=F0(new P().copy(y).sub(S),M,new Mt).multiply(F0(new P().copy(i["bone_"+v].p).sub(i["bone_"+m].p),mf,cS).invert());return h(m,b,S),b};for(let[m,v]of[["L","Right"],["R","Left"]]){h(v+"Clav",o),g(v+"Arm",v+"ForeArm",s("sh"+m),s("el"+m),p);let S=g(v+"ForeArm",v+"Hand",s("el"+m),s("ha"+m),p);h(v+"Hand",S,s("ha"+m)),g(v+"LegUpper",v+"Leg",s("hi"+m),s("kn"+m),x);let y=g(v+"Leg",v+"Ankle",s("kn"+m),s("ft"+m),x);h(v+"Ankle",y,s("ft"+m))}t.root.updateMatrixWorld(!0);for(let m of[0,1])t.tip[m].copy(s(m?"haL":"haR")).addScaledVector(wi.copy(s(m?"haL":"haR")).sub(s(m?"elL":"elR")).normalize(),.18)}},dS=new P(0,.8,0);var nn={aimWait:.22,rate:15,speed:46,barrage:13,flick:7.5,cleave:230,cleaveSpeed:30,cross:210,world:900,swing:2.3,sweep:.34,rip:.24,touch:.17,apart:.25,clap:.19,pull:.36,arrow:950,arrowSpeed:36,fireLife:16},xs=new se(1,.55,.08),_a=new se(1,.16,.02),xf=new se(.09,.04,.035),k0=new se(.62,.55,.42),Sn=new P,Ds=new P,sE=new Fe,fS=new Mt,gr=new P(0,1,0),B0=150,vf=class{constructor(e){let t=new Di;t.setAttribute("position",new $e([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.g=t,this.list=[];let n=i=>{let s=new In(new Float32Array(B0*4),4);return s.setUsage(aa),t.setAttribute(i,s),s};this.aP=n("iP"),this.aA=n("iA"),this.aS=n("iS"),this.m=new Oe(t,new pt({transparent:!0,depthWrite:!1,side:yt,blending:cs,blendSrc:hs,blendDst:Ui,vertexShader:"attribute vec4 iP,iA,iS; varying vec2 vQ; varying vec4 vS; void main(){ vQ=position.xy; vS=iS; vec3 v=normalize(cameraPosition-iP.xyz), s=normalize(cross(iA.xyz,v)+vec3(0.,.0001,0.)); vec3 w=iP.xyz+iA.xyz*position.x*iP.w+s*position.y*iA.w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec2 vQ; varying vec4 vS; float prof(float x){ float a=1.-abs(x); return max(0.,.26*pow(max(a,0.),1.35)+vS.x*max(0.,1.-abs(x)*4.5)*.5); }
      void main(){ float k=vS.z, open=smoothstep(0.,.18,k), thin=1.-smoothstep(.45,1.,k); float x=vQ.x/max(open,.05); if(abs(x)>1.) discard; float y=vQ.y-vS.y*(1.-x*x)+vS.y*.5;
        float h=prof(x)*thin, h2=prof(x-.018)*thin+.02*thin; float ink=smoothstep(.012,-.012,abs(y)-h), pale=smoothstep(.014,-.014,abs(y-.055)-h2); float a=max(ink,pale*.92); if(a<.02) discard; float w=vS.w; vec3 core=mix(vec3(.012,.008,.012),vec3(1.,.95,.93),smoothstep(.55,.95,w)), rimc=mix(vec3(.80,.80,.84),vec3(1.,.16,.12),smoothstep(.2,.5,w)); vec3 c=mix(rimc,core,ink); gl_FragColor=vec4(c*a,a); }`})),this.m.frustumCulled=!1,this.m.renderOrder=23,e.add(this.m)}add(e,t,n,i,s,a={}){this.list.length>=B0&&this.list.shift();let o={p:e.clone(),ax:t.clone().normalize(),L:n,W:i,life:s,t:0,v:null,bulge:Math.random()<.3?I(.5,1):0,bend:Math.random()<.22?I(-.5,.5):0,tone:0,delay:0,...a};return this.list.push(o),o}update(e){let t=0,n=0,i=this.list;for(let s of i){if(s.delay>0){s.delay-=e,i[t++]=s;continue}s.t+=e,!(s.t>=s.life||s.off)&&(s.v&&s.p.addScaledVector(s.v,e),this.aP.setXYZW(n,s.p.x,s.p.y,s.p.z,s.L),this.aA.setXYZW(n,s.ax.x,s.ax.y,s.ax.z,s.W),this.aS.setXYZW(n,s.bulge,s.bend,s.v?de(.12+s.t*4,0,.42):s.t/s.life,s.tone),i[t++]=s,n++)}i.length=t,this.g.instanceCount=n;for(let s of[this.aP,this.aA,this.aS])s.needsUpdate=!0;this.m.visible=n>0}},_f=class{constructor(e){let t=[],n=[],i=[],s=(h,u,d)=>{let p=new P,x=new P,g=new P,m=t.length/3;h.forEach(([v,S,y,M,b=0],_)=>{let w=h[Math.max(0,_-1)],C=h[Math.min(h.length-1,_+1)];p.set(C[0]-w[0],C[1]-w[1],(C[4]||0)-(w[4]||0)).normalize(),x.set(-p.y,p.x,0).normalize(),g.crossVectors(p,x);for(let T=0;T<14;T++){let A=T/14*6.28318,N=Math.sign(Math.cos(A))*Math.abs(Math.cos(A))**.8,D=Math.sin(A);t.push(v+x.x*N*y+g.x*D*y*u,S+x.y*N*y+g.y*D*y*u,b+x.z*N*y+g.z*D*y*u),n.push(Math.abs(N),M,d+_*.13)}});for(let v=0;v<h.length-1;v++)for(let S=0;S<14;S++){let y=m+v*14+S,M=m+v*14+(S+1)%14;i.push(y,y+14,M,M,y+14,M+14)}},a=(h,u)=>{let d=new Ii(h.map(([p,x])=>new P(p,x,0)),!1,"centripetal"),f=[];for(let p=0;p<=u;p++){let x=p/u,g=x*(h.length-1),m=Math.min(h.length-2,Math.floor(g)),v=g-m,S=d.getPoint(x);f.push([S.x,S.y,ht(h[m][2],h[m+1][2],v),ht(h[m][3],h[m+1][3],v)])}return f};s(a([[-.66,0,.003,1],[-.45,0,.022,.4],[0,0,.034,.05],[.3,0,.05,0]],12),.8,1),s(a([[.22,0,.05,0],[.34,0,.15,.05],[.5,0,.115,0],[.8,.004,.062,.1],[1.28,0,.001,.5]],20),.34,2);for(let h of[1,-1])s(a([[.34,h*0,.07,0],[.38,h*.16,.115,0],[.33,h*.34,.125,.05],[.2,h*.52,.105,.15],[0,h*.68,.07,.3],[-.24,h*.8,.035,.55],[-.52,h*.88,.001,1]],34),.3,3+h),s(a([[.5,h*.1,.04,0],[.7,h*.2,.045,.2],[.86,h*.27,.001,.8]],10),.4,7+h);let o=new Nt;o.setAttribute("position",new $e(t,3)),o.setAttribute("heat",new $e(n,3)),o.setIndex(i),o.computeVertexNormals(),this.u={uTime:it.uTime,uK:{value:0},uHot:{value:0}};let l=h=>`attribute vec3 heat; varying vec3 vO,vN,vH,vW; uniform float uTime,uK; ${an} void main(){ vO=position; vH=heat; float w=heat.y; vec3 p=position; vec3 q=vec3(p.xy*5.,heat.z*9.); p+=normal*(${h}+(n3(vec3(p.x*13.+uTime*7.,p.y*13.,heat.z*7.))-.35)*.045*(.4+w)*uK); float back=max(0.,-normal.x*1.1)+abs(normal.y)*.25; float sp=pow(n3(vec3(p.y*17.+p.x*6.,heat.z,uTime*3.4)),2.2)*1.5+pow(n3(vec3(p.y*41.,p.x*9.,uTime*6.)),2.)*.35; p.x-=back*sp*.34*(1.-smoothstep(.45,.9,p.x)); p.x-=w*(.05+.10*n3(q+vec3(uTime*6.,0.,0.))); p.y+=w*(n3(q+vec3(uTime*5.,7.,2.))-.5)*.16; p*=mix(.25,1.,uK); vN=normalize(mat3(modelMatrix)*normal); vec4 c=modelMatrix*vec4(p,1.); vW=c.xyz; gl_Position=projectionMatrix*viewMatrix*c; }`,c=(h,u,d)=>{let f=new Oe(o,new pt({uniforms:this.u,vertexShader:l(h),fragmentShader:`varying vec3 vO,vN,vH,vW; uniform float uTime,uK,uHot; ${an} ${u}`,...d}));return f.frustumCulled=!1,f};this.core=c("0.",`void main(){ vec3 v=normalize(cameraPosition-vW); float f=abs(dot(normalize(vN),v)); vec3 q=vO*vec3(9.,9.,14.)-vec3(uTime*-2.4,0.,0.); float n=n3(q)*.6+n3(q*2.7+3.)*.4; float vein=1.-smoothstep(.0,.055,abs(n3(vO*vec3(4.,7.,9.)+vec3(uTime*-1.2,0.,n))-.5)); float heart=smoothstep(.80,1.02,f+(n-.5)*.5)*(1.-vH.y);
      vec3 c=mix(vec3(.16,.008,.004),vec3(.86,.10,.01),smoothstep(.34,.47,n+f*.10)); c=mix(c,vec3(1.,.36,.03),smoothstep(.50,.60,n+f*.10)); c=mix(c,vec3(1.,.72,.18),smoothstep(.63,.72,n+f*.08)); c=mix(c,vec3(1.,.93,.55),max(heart*.9,vein*smoothstep(.3,.6,f)*(1.-vH.y*.7))); c=mix(c,vec3(1.),smoothstep(.7,1.,heart)*.6+uHot*.08); c=mix(c,vec3(.13,.006,.003),smoothstep(.40,.16,f)*.9); if(vH.y>.35&&n<(vH.y-.35)*.62) discard; gl_FragColor=vec4(c,1.); }`,{side:yt}),this.halo=c(".03","void main(){ vec3 v=normalize(cameraPosition-vW); float f=abs(dot(normalize(vN),v)); float n=n3(vO*8.-vec3(uTime*-5.,uTime*2.,0.)); float a=pow(f,1.6)*(.25+.6*n)*uK; vec3 c=vec3(1.,.28,.03)*a; gl_FragColor=vec4(c,a*.35); }",{transparent:!0,depthWrite:!1,side:yt,blending:cs,blendSrc:hs,blendDst:Ui}),this.halo.renderOrder=15,this.g=new Et,this.g.add(this.core,this.halo),this.g.visible=!1,e.add(this.g),this.g.matrixAutoUpdate=!1}set(e,t,n,i,s=0){if(this.g.visible=n>.01,this.u.uK.value=n,this.u.uHot.value=s,!this.g.visible)return;Sn.copy(t).normalize(),Ds.copy(gr).addScaledVector(Sn,-Sn.y),Ds.lengthSq()<.01&&Ds.set(0,0,1),Ds.normalize();let a=new P().crossVectors(Sn,Ds);this.g.matrix.makeBasis(Sn,Ds,a).scale(new P(i,i,i)).setPosition(e),this.g.matrixWorldNeedsUpdate=!0}},Lh=class{constructor(e,t){Object.assign(this,{scene:e,P:t}),this.sl=new vf(e),this.bow=new _f(e),this.flights=[],this.arrows=[],this.head=null,this.fin=[0,1].map(()=>({last:null,w:0,turn:new P,aim:0,cool:0,shot:0,trail:[]})),this.x={ready:!0,t:0},this.fire=null,this.lit=0,this.dir=new P}clear(){this.fire=null,this.head&&this.drop(),this.bow.set(Sn,gr,0,1);for(let e of this.fin)e.aim=0,e.last=null}through(e,t,n,i,s,a=2){let o=new P().crossVectors(n,i).normalize(),l=[],c=[];for(let u of e.limbs()){let d=Sn.copy(u.a).sub(t).dot(o),f=Ds.copy(u.b).sub(t).dot(o),p=d*f<0?d/(d-f):Math.abs(d)<Math.abs(f)?.12:.88,x=u.a.clone().lerp(u.b,p),g=Math.abs(x.clone().sub(t).dot(n)),m=Math.abs(x.sub(t).dot(o));g>s+.12||(d*f<0?l.push({l:u,t:p,s:g*.3+u.w}):m<.34&&u.key!=="neck"&&c.push({l:u,t:p,s:m+g*.3+u.w}))}let h=u=>u.sort((d,f)=>d.s-f.s);return l.length?h(l).slice(0,a):h(c).slice(0,1)}pose(e,t,n){let i=this.P,{sound:s}=i.fx,a=!!this.fire;t.forEach((l,c)=>{if(l.grip<=.5||i.prevGrip[c]||l.gone)return;let h=i.kin[c];if(a||l.trigger>.5){i.prevGrip[c]=!0;return}if(!((i.hold||this.head)&&(!i.hold||i.hold.i===c))){for(let u of i.foes)if(!(u.dead||u.gone||u.headless||h.palm.distanceTo(u.p[0])>(u===i.hold?.D?.4:.32))){this.head={i:c,D:u,from:h.palm.clone(),rel:u.p[0].clone().sub(h.palm).multiplyScalar(.6),t:0},i.prevGrip[c]=!0,s.play("dummy_grab",{p:h.palm,rate:.8}),i.haptic(c,.8,90),i.say("head-grabbed");break}}});let o=t.map(l=>l.trigger>.5&&l.grip<=.5);this.near(t)&&t.forEach((l,c)=>{o[c]||(i.prevGrip[c]=!0)}),i.poses(e,t,0),i.hold&&(i.hold.D??=i.dummy),t.forEach((l,c)=>{l.raw==="point"&&(l.pose="flat"),this.head?.i===c&&(l.pose="grab"),this.fire&&(l.pose=this.fire.nock?c===this.fire.rear?"grab":"two":l.raw==="two"?"two":l.raw==="open"?"cup":"grab",l.charge=.3)})}near(e){if(e.some(i=>i.gone)||this.P.heart?.busy)return!1;let t=this.P,n=t.avatar;for(let i of[0,1])if(e[i].trigger>.5&&e[i].grip<=.5){let s=t.kin[1-i].palm,a=Sn.copy(n.tip[i]).addScaledVector(n.fdir[i],-.07);if(Math.min(s.distanceTo(n.tip[i]),s.distanceTo(a))<nn.touch)return i+1}return!1}update(e,t,n,i){if(this.sl.update(e),this.fly(e),this.burn(e),!i){this.P.fx.sound.loop("fire_loop",this.arrows.length?.7:0,this.arrows[0]?.p||this.P.headP),this.bow.set(Sn,gr,this.arrows.length?1:0,1),this.arrows.length||(this.bow.g.visible=!1);return}let s=this.P;this.pull(e,t),this.flame(e,t);let a=!this.fire&&!s.hold&&!this.head&&!s.shrine?.joined&&!s.shrine?.casting&&!s.heart?.busy;t.forEach((o,l)=>this.fingers(e,o,l,a,t)),this.crossed(e,t,a),t.forEach((o,l)=>this.swing(e,o,l,a,t))}fingers(e,t,n,i,s){let a=this.P,{parts:o}=a.fx,l=this.fin[n],c=a.kin[n],h=a.avatar,u=a.fingers(t.q).clone().applyQuaternion(fS.copy(a.rq).invert());for(l.cool-=e,l.trail.push({d:u,t:a.clock});l.trail.length>2&&a.clock-l.trail[0].t>.09;)l.trail.shift();let d=l.trail[0],f=a.clock-d.t,p=Math.acos(de(d.d.dot(u),-1,1)),x=f>.02?p/f:0;if(t.trigger<.3&&(l.mute=!1),!(t.raw==="two"&&i&&!l.mute)){l.aim=0,l.held=0,l.live=!1;return}if(l.held=(l.held||0)+e,t.charge=.15,!a.ce){l.held>.5&&a.needCE();return}if(l.held>.12&&l.cool<=0&&x>nn.flick&&p>.42){l.cool=.5,l.aim=-.25;let M=u.clone().sub(d.d).applyQuaternion(a.rq);this.cleave(n,M);return}let m=a.fingers(t.q).clone(),v=m.dot(a.fwd)>.55,S=x<(l.live?5.5:2.6),y=c.palm.distanceTo(a.kin[1-n].palm)>.27||s[1-n].grip<.3&&s[1-n].trigger<.3;if(l.aim=v&&S&&y?l.aim+e:Math.min(l.aim,0),l.live=l.aim>nn.aimWait,!!l.live){for(l.shot-=e,a.haptic(n,.35,20),Bt(h.tip[n],xe,.7,1.2,-.4);l.shot<=0;)l.shot+=1/nn.rate,this.dismantle(h.tip[n],m.clone().addScaledVector(a.fwd,.15).normalize());a.beat&&Math.random()<.5&&o.flame(h.tip[n].clone(),m.clone().multiplyScalar(1.5),.03,.2,xe,1,.5)}}slant(e){let t=new P().crossVectors(e,gr);t.lengthSq()<.01&&t.set(1,0,0),t.normalize();let n=new P().crossVectors(t,e).normalize(),i=I(6.283);return t.multiplyScalar(Math.cos(i)).addScaledVector(n,Math.sin(i))}dismantle(e,t){let n=this.P,i=t.clone().addScaledVector(ge(),.055).normalize(),s=this.slant(i),a=e.clone().addScaledVector(i,.3).addScaledVector(s,I(-.08,.08)),o=I(.26,.5);n.fx.sound.play(["slash","slash2","slash"][Math.random()*3|0],{p:e,vol:.75,rate:I(.85,1.3),gap:.05}),n.log.at(-1)?.e!=="dismantle"&&n.say("dismantle");let l=this.sl.add(a,s,o,o*.2,.8,{v:i.clone().multiplyScalar(nn.speed)});this.flights.push({s:l,d:i,ax:s,half:o,hit:null,kind:0,t:0})}cleave(e,t){let n=this.P,{shocks:i,parts:s,sound:a}=n.fx,o=n.avatar,l=n.dummy,c=o.tip[e].clone(),h=l.center.clone().sub(c),u=n.fwd.clone();!l.dead&&!l.gone&&h.clone().normalize().dot(n.flat)>.75&&(h.y+=.28,u.lerp(h.normalize(),.8).normalize());let d=t.addScaledVector(u,-t.dot(u));d.lengthSq()<1e-4&&d.copy(gr),d.normalize(),n.say("cleave"),a.play("cleave",{p:c,vol:1.5}),n.haptic(e,1,160),this.wave(c.addScaledVector(u,.35),u,d,1.15,nn.cleave,1),i.add("ring",c,xe,.1,1.2,.25,u),s.outflow(c,.05,xe,26,5,.008,.3)}wave(e,t,n,i,s,a){let o=this.sl.add(e,n,i,i*.2,1.4,{v:t.clone().multiplyScalar(nn.cleaveSpeed),bulge:.5,bend:0});this.flights.push({s:o,d:t.clone(),ax:n.clone(),half:i,dmg:s,hit:[],kind:a,t:0,puff:0})}crossed(e,t,n){let i=this.P,s=this.x,[a,o]=i.kin.map(M=>M.palm),l=Sn.set(-i.flat.z,0,i.flat.x),c=t.every(M=>M.raw==="point"&&!M.gone),h=a.clone().sub(o).dot(l),u=a.distanceTo(o)<.55;if(s.cool=(s.cool||0)-e,h<0&&(s.ready=!0),!(c&&n&&h>.05&&u)){s.t=0;return}if(!i.ce){i.needCE();return}if(s.t+=e,!s.ready||s.t<.07||s.cool>0)return;s.ready=!1,s.cool=.6;let d=i.fwd.clone(),f=i.dummy,p=a.clone().add(o).multiplyScalar(.5),x=f.center.clone().setY(f.center.y+.25).sub(p).normalize();!f.dead&&!f.gone&&x.dot(d)>.85&&d.lerp(x,.7).normalize();let g=new P().crossVectors(d,gr).normalize(),m=new P().crossVectors(g,d);p.addScaledVector(d,.4),this.wave(p,d,g.clone().add(m).normalize(),1.5,nn.cross,2),this.wave(p.clone().addScaledVector(d,.05),d,g.clone().sub(m).normalize(),1.5,nn.cross,2);let{shocks:v,sound:S,parts:y}=i.fx;S.play("cleave",{p,vol:1.6,rate:.82}),i.later(.07,()=>S.play("cleave",{p,vol:1.3,rate:1.05})),v.add("flash",p,xe,.3,2,.25),v.add("ring",p,xe,.2,1.3,.25,d),y.outflow(p,.1,xe,50,7,.01,.4),i.both(1,260),i.say("x-slash")}swing(e,t,n,i,s){let a=this.P,o=this.fin[n],l=a.kin[n];o.wcool=(o.wcool||0)-e;let c=t.raw==="point"&&!t.gone&&i&&s[1-n].raw!=="point";if(o.flat=c?(o.flat||0)+e:0,l.sp<1&&(o.set=!0),!c||o.flat<.12||o.wcool>0||!o.set||l.sp<nn.swing)return;let h=l.trail.filter(m=>a.clock-m.t<o.flat),u=h[0];if(!u)return;let d=h.at(-1).p.clone().sub(u.p),f=d.length();if(f<nn.sweep)return;let p=0;for(let m=1;m<h.length;m++)p+=h[m].p.distanceTo(h[m-1].p);if(f/p<.8)return;d.divideScalar(f).applyQuaternion(a.rq);let x=a.fwd.clone(),g=d.dot(x);if(!(Math.abs(g)>.75)){if(o.set=!1,!a.ce){a.needCE();return}this.fin.forEach(m=>{m.wcool=1}),this.world(n,d,x)}}world(e,t,n){let i=this.P,{shocks:s,sound:a,parts:o,shade:l,scars:c,arcs:h}=i.fx,u=i.dummy,d=i.headP.clone().setY(i.headP.y-.28),f=u.center.clone().setY(u.center.y+.2).sub(d).normalize();!u.dead&&!u.gone&&f.dot(n)>.8&&n.lerp(f,.75).normalize(),t.addScaledVector(n,-t.dot(n)).normalize(),i.say("world-slash"),a.play("world_cut",{vol:1.9}),i.both(1,500),l.hit(d),i.fx.freeze=Math.max(i.fx.freeze,.14),d.addScaledVector(n,.7);let p=this.sl.add(d,t,10,.55,1.2,{v:n.clone().multiplyScalar(nn.speed),bulge:0,bend:0,tone:1});this.flights.push({s:p,d:n.clone(),ax:t.clone(),half:10,dmg:nn.world,hit:[],kind:3,t:0});let x=(v,S,y,M,b,_)=>this.sl.add(d.clone().addScaledVector(n,v),t,S,y,M,{delay:b,tone:_,bulge:0,bend:0});x(58,95,2.6,1.9,.16,0),x(57,95,1.1,.5,.14,1),x(13,17,.5,1.5,.1,0),x(12.8,17,.26,.4,.08,1),x(2.5,4,.07,.5,0,1);let g=new P().crossVectors(t,n).normalize();for(let v=0;v<34;v++){let S=d.clone().addScaledVector(n,I(3,15)).addScaledVector(t,I(-9,9));S.y<.1||(this.sl.add(S,t.clone().addScaledVector(ge(),.35),I(.3,1.3),I(.02,.07),I(.25,.8),{delay:I(.05,.5),tone:Math.random()<.4?1:0}),v%2&&o.add({p:S,v:g.clone().multiplyScalar(I(-2.5,2.5)).add(ge().multiplyScalar(.6)),c:v%4>1?xe:vt,s:I(.012,.03),life:I(.5,1.3),drag:1.5,st:.05}))}for(let v=0;v<7;v++){let S=d.clone().addScaledVector(n,I(3,13)).addScaledVector(t,I(-6,6));h.black(S,t.clone().addScaledVector(ge(),.5).normalize(),I(.6,1.6),.02,I(.25,.45))}if(Math.abs(t.y)>.2){let v=Sn.set(n.x,0,n.z).normalize().clone(),S=-d.y/t.y;for(let[y,M]of[[5,5],[12,5]]){let b=d.clone().addScaledVector(v,y).addScaledVector(t,S);c.slash(b,v,M,xe),i.later(y/nn.speed,()=>{o.chips(b,2.4,60,5,5),o.smoke(b.clone().setY(.2),.6,9,k0,3,.8),o.rocks(b,1.6,10,5)})}}let m=d.clone().addScaledVector(n,2.2);s.add("flash",m,vt,.3,2.2,.22),s.add("ring",m,xe,.2,1.8,.3,n),Bt(d,xe,3,8,0),i.boomRing(d.clone().setY(3.4),xe,.9,24)}fly(e){let t=this.P,{parts:n,shocks:i,sound:s}=t.fx;this.flights=this.flights.filter(a=>{a.t+=e;let o=a.s.p,l=a.kind>0,c=Pt+4;if(a.t>.75||Math.abs(o.x)>c||Math.abs(o.z)>c||o.y-Math.abs(a.ax.y)*a.half<.15&&Math.abs(o.x)<Pt&&Math.abs(o.z)<Pt&&((l?t.beat:Math.random()<.5)&&(n.chips(o,l?.4:.15,l?5:2,2.6,1.2),l&&Math.random()<.5&&n.smoke(Sn.set(o.x,.15,o.z),.15,1,k0,1,.3)),o.y<.02&&!l))return a.s.off=!0,!1;l&&a.kind<3&&t.beat&&(Bt(o,xe,.6,2,-1),this.sl.add(o.clone().addScaledVector(a.d,-.25),a.ax,a.half*I(.7,.95),a.half*.06,.16,{tone:.5,bulge:0,bend:0}),n.sparks(Sn.copy(o).addScaledVector(a.ax,I(-1,1)*a.half*.8),1,1,4,.007,.3),(!a.scar||a.t-a.scar>.055)&&o.y-Math.abs(a.ax.y)*a.half<.5&&(a.scar=a.t,t.fx.scars.slash(o,a.d,a.half*.55,xe)));let h=!1;return t.each(u=>{if(h||u.gone||a.hit?.includes(u))return;if(!l){if(u.near(o).d>.2&&u.near(Sn.copy(o).addScaledVector(a.d,-nn.speed*e*.5)).d>.2||(h=!0,this.marks(o,a.d,1+(Math.random()<.5)),u.dead))return;u.dot=(u.dot||0)+nn.barrage,t.clock-(u.dotAt||0)>.26&&(u.dotAt=t.clock,t.hit(u.dot),u.dot=0),u.cut(o.clone(),a.ax,a.d,t.fx),u.flash(xe,.22),u.shove(o,a.d,.7),s.play("flesh_cut",{p:o,vol:.35,rate:I(1.3,1.8),gap:.09}),t.log.at(-1)?.e!=="dismantle-hit"&&t.say("dismantle-hit");return}let d=Ds.copy(u.center).sub(o),f=d.dot(a.d);if(f>.12||f<-1.2)return;d.addScaledVector(a.d,-f);let p=new P().crossVectors(a.ax,a.d).normalize();Math.abs(d.dot(p))>.95||Math.abs(d.dot(a.ax))>a.half+.35||(a.hit.push(u),this.slice(u,a,o))}),h?(a.s.off=!0,!1):!0})}slice(e,t,n){let i=this.P,{shocks:s,sound:a,parts:o}=i.fx,l=e.center.clone().setY(e.center.y+.2),c=e.dead,h=0;for(let{l:u,t:d}of this.through(e,n,t.ax,t.d,t.half,t.kind===3?6:2))e.lop(u.key,d,i.gore,t.d)&&(h++,i.say("lopped-"+u.key.slice(0,2)),u.key==="neck"&&i.later(.01,()=>i.each(f=>{f===e&&i.hit(9999,"#ff4a3c")})));for(let u=0;u<4;u++)e.cut(l.clone().addScaledVector(t.ax,I(-.3,.3)),t.ax,t.d,i.fx,!0);c||i.hit(t.dmg,"#ff6a5c"),e.launch(t.d.clone().setY(.16).normalize(),h?4.5:7),e.flash(xe,.7),a.play("flesh_cut",{p:l,vol:1.2}),a.play("thump",{p:l,vol:1.1}),i.fx.freeze=Math.max(i.fx.freeze,h?.1:.06),e!==i.foes[0]&&i.gore.mist(l,2.4),i.both(.7,120),i.say("sliced"),this.marks(l,t.d,7,t.ax),s.add("flash",l,xe,.2,1.6,.22),o.sparks(l,12,2,6,.008,.35)}marks(e,t,n,i){for(let s=0;s<n;s++){let a=I(.12,.5)*(i&&s===0?2.4:1);this.sl.add(e.clone().addScaledVector(ge(),i?I(.1,.55):I(.05,.3)),i&&s<2?i:this.slant(t),a,a*I(.12,.26),I(.14,.3),{delay:s*.018})}}pull(e,t){let n=this.head;if(!n)return;let i=this.P,s=t[n.i],a=i.kin[n.i],o=n.D;if(n.t+=e,n.piece){(s.grip<.35||s.gone||n.piece.gone)&&this.drop();return}if(s.grip<.35||s.gone||o.dead||o.gone||o.headless){o.tug=null,this.head=null,i.say("head-let-go");return}let l=a.palm.distanceTo(n.from),c=de(l/nn.rip);if((o.tug||=new P).copy(n.from).add(n.rel).addScaledVector(Sn.copy(a.palm).sub(n.from),.45),i.haptic(n.i,.2+c*.7,20),c>.35&&Math.random()<e*30&&o.cut(o.p[1].clone(),gr,i.flat,i.fx),c<1)return;let h=o.behead(i.gore,a.v.clone().normalize().multiplyScalar(.3));if(o.tug=null,!h){this.head=null;return}let u=s.q.clone().invert(),d=h.g.position.clone().sub(a.palm).clampLength(0,.12).applyQuaternion(u),f=u.clone().multiply(h.g.quaternion);n.piece=h,h.held=p=>{p.g.position.copy(d).applyQuaternion(s.q).add(a.palm),p.g.quaternion.copy(s.q).multiply(f)},i.fx.sound.play("rip",{p:a.palm,vol:1.6}),i.both(1,350),i.say("head-ripped"),i.each(p=>{p===o&&i.hit(9999,"#ff4a3c")}),i.fx.shocks.add("flash",a.palm,xe,.2,1.4,.25)}drop(){let e=this.head,t=e.piece;this.head=null,e.D.tug=null,t&&(t.held=null,t.still=!1,t.rest=0,t.thud=!1,t.v.copy(this.P.kin[e.i].v).multiplyScalar(1.3),t.w.copy(ge()).multiplyScalar(5),this.P.say("head-dropped"))}flame(e,t){let n=this.P,{parts:i,shocks:s,sound:a}=n.fx,[o,l]=n.kin.map(f=>f.palm),c=o.distanceTo(l),h=o.clone().add(l).multiplyScalar(.5),u=this.fire;if(!u){this.lit=ht(this.lit,0,mt(8,e));let f=this.near(t),p=f?2-f:0;if(f&&t[p].grip>.5&&!n.hold&&!this.head&&(n.ce?(this.fire=u={t:0,claps:0,far:!1,nock:!1,was:c,rear:p,draw:0,armed:!1},a.play("fire_lit",{p:h,vol:1.3}),s.add("flash",h,en,.2,1.6,.35),i.outflow(h,.05,xs,40,3,.009,.7),n.both(.8,200),n.say("fire-lit")):n.needCE()),!u){a.loop("fire_loop",this.arrows.length?.7:0,this.arrows[0]?.p||h),this.arrows.length||this.bow.set(h,n.fwd,0,1);return}}if(u.t+=e,!n.ce||u.t>nn.fireLife||t.some(f=>f.gone)){this.fire=null,a.play("red_fizzle",{p:h}),i.smoke(h,.1,6,xf,1,.3),n.say("fire-out");return}this.lit=ht(this.lit,1,mt(6,e)),n.out.aura.add(Sn.set(.22,.07,.01)),n.out.flutter=1,n.out.lift=Math.max(n.out.lift,.3+u.claps*.25);let d=.5+u.claps*.3;if(n.beat){for(let f of[o,l])for(let p=0;p<1+u.claps;p++)i.flame(f.clone().addScaledVector(ge(),.04),new P(I(-.2,.2),I(.7,1.5),I(-.2,.2)),I(.035,.06)*(1+u.claps*.25),.3,Math.random()<.3?_a:en,1,.25);Math.random()<.5&&i.add({p:h.clone().addScaledVector(ge(),I(.1,.5)),v:new P(I(-.3,.3),I(.3,1.2),I(-.3,.3)),c:xs,s:I(.004,.01),life:I(.7,1.6),drag:.5,st:.03})}if(Bt(h,en,1.6*d,2.6+u.claps,-.8),u.nock){let f=[o,l].map(m=>m.dot(n.fwd));(u.rear<0||c<.2)&&(u.rear=f[0]<f[1]?0:1);let p=n.kin[u.rear].palm,x=n.kin[1-u.rear].palm,g=t[u.rear].grip>.45||t[u.rear].trigger>.45;if(u.draw=ht(u.draw,de((c-.14)/nn.pull),mt(18,e)),this.dir.copy(x).sub(p),this.dir.length()<.12&&this.dir.copy(n.fwd),this.dir.normalize().lerp(n.fwd,.25+.75*(1-u.draw)).normalize(),u.draw>.55&&g&&!u.armed&&(u.armed=!0,n.say("arrow-drawn"),n.haptic(u.rear,.8,100)),u.draw>.8&&!g&&!u.armed&&n.hud.hint("Hold grip, pull back, let go"),n.haptic(u.rear,.15+u.draw*.5,20),n.haptic(1-u.rear,.15+u.draw*.3,20),n.beat&&u.draw>.15){let m=Math.random();i.flame(p.clone().lerp(x,m),this.dir.clone().multiplyScalar(-.6).add(Sn.set(0,.5,0)),I(.03,.05),.25,en,1,.3),i.inflow(x,.4,1.3,xs,2,9,.006)}if(u.armed&&!g){if(u.draw>.3)return this.shoot(x,u.draw);u.armed=!1}this.bow.set(x.clone().addScaledVector(this.dir,-.32),this.dir,this.lit*(.45+u.draw*.55),.8+u.draw*.25,u.draw*.3)}else if(c>nn.apart&&(u.far=!0),u.far&&c<nn.clap){u.far=!1,u.claps++;let f=u.claps;a.play("fire_smash",{p:h,vol:1.2+f*.2,rate:f===1?1.1:.85}),s.add("flash",h,en,.3,1.8+f,.35),s.add("shell",h,en,.05,.9+f*.7,.4),s.add("disc",n.headP,en,.3,3+f*2,.6),i.outflow(h,.05,xs,60*f,5+f*2,.012,.7);for(let p=0;p<14*f;p++)i.flame(h.clone(),ge().multiplyScalar(I(1,3.5)),I(.05,.11),.4,Math.random()<.4?_a:en,1,.2);i.chips(n.headP,1.5,24*f,3,2.5),n.both(1,200+f*80),n.say("fire-smash-"+f),f>=2&&(u.nock=!0,u.t=Math.min(u.t,4),u.rear=-1)}!u.nock&&!this.arrows.length&&this.bow.set(h,n.fwd,0,1),a.loop("fire_loop",.45+u.claps*.15+u.draw*.2,h,.9+u.draw*.25)}shoot(e,t){let n=this.P,{parts:i,shocks:s,sound:a}=n.fx,o=n.dummy,l=this.dir.clone(),c=o.center.clone().sub(e);!o.dead&&!o.gone&&c.normalize().dot(l)>.93&&l.lerp(c,.6).normalize(),this.fire=null,this.fin.forEach(h=>{h.mute=!0}),this.arrows.push({p:e.clone(),d:l,t:0,ring:0,k:.6+t*.4}),n.say("arrow-shot"),a.play("fire_shot",{p:e,vol:1.7}),n.both(1,400),s.add("flash",e,en,.4,3,.3),s.add("ring",e,en,.2,1.8,.3,l),n.streaks(e,l,xs,40,8,22,.4),i.chips(e,1.8,40,4,4)}burn(e){let t=this.P,{parts:n,shocks:i,sound:s}=t.fx;this.arrows=this.arrows.filter(a=>{if(a.t+=e,a.p.addScaledVector(a.d,nn.arrowSpeed*e),this.bow.set(a.p,a.d,1,1.3+a.t,.3),Bt(a.p,en,4,9,-2.4),t.out.flutter=1,t.beat){for(let l=0;l<7;l++)n.flame(a.p.clone().addScaledVector(ge(),.35).addScaledVector(a.d,I(-1.4,.2)),a.d.clone().multiplyScalar(-I(1,4)).add(Sn.set(0,I(.4,1.6),0)),I(.12,.28),.42,Math.random()<.4?_a:en,1,.15);t.streaks(a.p,a.d.clone().negate(),xs,5,3,14,.5),n.smoke(a.p,.2,1,xf,.8,.7),a.p.y<2.6&&n.chips(a.p,.9,5,4,2.5)}(a.ring-=e)<0&&(a.ring=.06,i.add("ring",a.p,en,.3,2,.35,a.d));let o=a.p.y<.15||a.t>1.1||Math.max(Math.abs(a.p.x),Math.abs(a.p.z))>Pt-.5;for(let l of t.foes)!l.gone&&!l.dead&&l.center.distanceTo(a.p)<1.1&&(o=!0);return o?(this.blaze(a.p.clone(),a.k),!1):!0})}blaze(e,t){let n=this.P,{parts:i,shocks:s,sound:a}=n.fx;e.y=Math.max(e.y,.6),n.say("arrow-boom"),a.play("fire_boom",{vol:1.9}),n.both(1,600),n.boomRing(e,en,1.7,20),s.add("flash",e,xs,1,8,.5),s.add("shell",e,en,.2,6,.6),s.add("shell",e,_a,.2,11,1),s.add("disc",e,en,.4,16,1.1),i.outflow(e,.3,xs,220,17,.026,1),i.chips(e,4,120,9,7),i.rocks(e,2,24,8);for(let o=0;o<90;o++)i.flame(e.clone().addScaledVector(ge(),.4),ge().multiplyScalar(I(2,9)).add(Sn.set(0,2,0)),I(.25,.6),.7,Math.random()<.4?_a:en,1,.1);for(let o=0;o<26;o++)n.later(.05+o*.055,()=>{for(let l=0;l<6;l++){let c=I(6.28),h=I(.2,1.3)*(1-o/40);i.flame(new P(e.x+Math.cos(c)*h,I(.1,1.2),e.z+Math.sin(c)*h),new P(-Math.sin(c)*1.6,I(3,8.5),Math.cos(c)*1.6),I(.2,.5),.65,Math.random()<.4?_a:en,1,.1)}Bt(e,en,3,9,0),o%3===0&&i.smoke(new P(e.x,I(1,4),e.z),.6,2,xf,2,1.6);for(let l=0;l<5;l++)i.add({p:e.clone().addScaledVector(ge(),I(.5,3)),v:new P(I(-.6,.6),I(1,3),I(-.6,.6)),c:xs,s:I(.006,.015),life:I(.8,2),drag:.5,st:.02})});n.each(o=>{let l=o.center.clone().sub(e),c=l.length();o.gone||c>6||(o.launch(l.setY(Math.abs(l.y)+1.2).normalize(),21*(1-c/9)),o.flash(en,1),o.dead||n.hit(nn.arrow*t*(1-Ze(1.5,6,c)*.8),"#ffb03a"),n.say("dummy-burned"))})}};var ln={together:.2,settle:.3,sign:1.3,grow:1.4,rise:2.6,hold:26,end:2,rest:1.5,size:70,away:21,rate:58,hurt:24,lop:.8},pS=new se(1,.08,.06),mS=new se(.22,.62,.6),Nh=new se(.62,.3,.32),Dh=10,z0="varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",H0=`uniform float uTime,uR,uBreak; uniform vec3 uC,uH,uX; varying vec3 vW; ${an}
// Heavy red cloud over a black horizon, brightest behind the shrine.
vec3 sky(vec3 d,float q){ float y=max(d.y,0.); float a=dot(d,uH), b=dot(d,uX); vec2 p=vec2(b,a)/(.22+y*.9); vec3 s=vec3(p*1.15,uTime*.035); s.x+=uTime*.05;
  float n=n3(s)*.55; if(q>.5) n+=n3(s*2.3+vec3(4.,uTime*.03,1.))*.26+n3(s*5.1+7.)*.13+(n3(s*13.+2.)-.5)*.13+.03; else n+=.22;
  float front=.5+.5*a, belt=exp(-pow((y-.20-.10*front)*3.4,2.)); vec3 c=mix(vec3(.045,.004,.008),vec3(.38,.020,.032),smoothstep(.38,.64,n)*(.35+.65*belt)); c+=vec3(.66,.13,.14)*smoothstep(.53,.76,n)*belt*(.30+.70*front); c*=mix(.35,1.,smoothstep(.95,.40,y)); c=mix(vec3(.020,.003,.006),c,smoothstep(-.01,.13,y+n*.05));
  return c+vec3(1.,.16,.10)*pow(max(a,0.),18.)*exp(-y*5.)*.16; }
vec2 shard(vec3 d){ vec3 q=vec3(dot(d,vec3(.8,.36,.48)),dot(d,vec3(-.42,.9,.1)),dot(d,vec3(.3,-.24,.92)))*5.5+d.zxy*.9; vec3 f=abs(fract(q)-.5); return vec2(h3(floor(q)+2.),.5-max(f.x,max(f.y,f.z))); }`,V0="if(uBreak>0.){ vec2 s=shard(d); float k=uBreak*1.35-s.x; if(k>.12) discard; col+=vec3(1.,.35,.28)*(smoothstep(.045,.0,s.y)*smoothstep(0.,.12,uBreak)*1.3+smoothstep(-.08,.12,k)*.8); }",Uh=class{constructor(e,t,n){Object.assign(this,{scene:e,P:t,hide:n}),this.state=null,this.t=0,this.wait=0,this.cool=0,this.apart=!0,this.R=0,this.center=new P,this.nth=0,this.big=0,this.lopT=0,this.hitT=0,this.lamps=[];let i=this.u={uTime:it.uTime,uR:{value:0},uBreak:{value:0},uOpen:{value:0},uC:{value:this.center},uH:{value:new P(0,0,-1)},uX:{value:new P(1,0,0)},uP:{value:new P},uQ:{value:[new P,new P]},uL:{value:[new P,new P]},uRing:{value:Array.from({length:Dh},()=>new Ye(0,0,9,0))},uLit:{value:0},uMir:{value:0}};this.dome=new Oe(new Xn(1,64,40),new pt({side:yt,uniforms:i,vertexShader:z0,fragmentShader:`${H0} void main(){ vec3 d=normalize(vW-cameraPosition), col;
      if(gl_FrontFacing){ vec3 n=normalize(vW-uC); float r=1.-abs(dot(n,d)); col=sky(n,1.)*.6+vec3(1.,.12,.08)*(pow(r,4.)*1.5+smoothstep(.70,.8,n3(n*vec3(5.,16.,5.)+vec3(0.,uTime*2.,0.)))*.35); }
      else { col=sky(d,1.); col+=vec3(1.,.15,.1)*exp(-uR*.35)*.25; } ${V0} gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`})),this.water=new Oe(new ns(1,96).rotateX(-Math.PI/2),new pt({uniforms:{...i,uLP:it.uLP,uLC:it.uLC},transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,vertexShader:z0,fragmentShader:`uniform vec3 uP,uQ[2],uL[2]; uniform vec4 uRing[${Dh}],uLP[4]; uniform vec3 uLC[4]; uniform float uOpen,uLit; ${H0}
      vec2 rip(vec2 c,float f,float sp,float fall){ vec2 e=vW.xz-c; float r=length(e)+.001; return e/r*cos(r*f-uTime*sp)*exp(-r*fall); }
      void main(){ vec3 v=vW-cameraPosition; float far=length(v); v/=far; float edge=uR-length(vW-uC); if(edge<0.) discard; float calm=1./(1.+far*.09);
        vec2 q=vW.xz; float e=.09, a=n3(vec3(q*1.6,uTime*.55)); vec2 g=vec2(n3(vec3(q.x*1.6+e,q.y*1.6,uTime*.55))-a,n3(vec3(q.x*1.6,q.y*1.6+e,uTime*.55))-a)*2.4; if(far<16.){ float b=n3(vec3(q*4.6+3.,uTime*.9)); g+=vec2(n3(vec3(q.x*4.6+3.+e,q.y*4.6+3.,uTime*.9))-b,n3(vec3(q.x*4.6+3.,q.y*4.6+3.+e,uTime*.9))-b)*1.1*calm*smoothstep(16.,11.,far); }
        g+=(rip(uP.xz,11.,4.,1.1)+rip(uQ[0].xz,11.,4.,1.1)+rip(uQ[1].xz,11.,4.,1.1))*.09; float foam=0.;
        for(int i=0;i<${Dh};i++){ vec4 k=uRing[i]; if(k.z>1.4) continue; vec2 d=q-k.xy; float r=length(d)+.001, w=r-k.z*3.4*k.w; float s=exp(-w*w*26.)*(1.-k.z/1.4); g+=d/r*s*.5*sign(w); foam+=s*(1.-k.z/1.4)*step(k.z*.3,r); }
        vec3 n=normalize(vec3(-g.x,1.,-g.y)), r=reflect(v,n); r.y=abs(r.y)+.02; float f=.05+.95*pow(1.-max(dot(-v,n),0.),4.); vec3 d=normalize(vec3(v.x,-abs(v.y)-.02,v.z));
        vec3 col=vec3(.006,.002,.004)+sky(r,0.)*(.055+f*.42); for(int i=0;i<2;i++){ vec3 l=normalize(uL[i]-vW), h=normalize(l-v); col+=vec3(1.,.42,.10)*pow(max(dot(n,h),0.),420.)*2.6*uLit; col+=vec3(1.,.32,.08)*uLit*.35/(1.+dot(uL[i]-vW,uL[i]-vW)*.35); }
        col+=vec3(.80,.38,.38)*foam*.55; float ce=length(q-uC.xz); if(ce>8.) col+=vec3(.0,.10,.085)*smoothstep(.6,.85,n3(vec3(q*.35,3.)))*smoothstep(8.,18.,ce)*(1.-f); for(int i=0;i<4;i++){ float k=clamp(1.-length(uLP[i].xyz-vW)/max(uLP[i].w,.001),0.,1.); col+=uLC[i]*k*k*(.25+.8*max(g.x+g.y,0.)); }
        col+=vec3(1.,.2,.12)*exp(-edge*5.)*smoothstep(66.,50.,uR); ${V0} gl_FragColor=vec4(col,mix(1.,mix(.55,.93,f),uOpen));
        #include <colorspace_fragment>
      }`})),this.water.position.y=.01,this.water.renderOrder=2,this.dome.renderOrder=-9,this.g=new Et,this.mir=new Et;for(let s of[this.dome,this.water,this.g,this.mir])s.visible=!1,s.frustumCulled=!1,e.add(s);this.mats=[],this.rocks(),this.lanterns(),this.load()}mat(e,t,n=[1,1,1],i=0){return[0,1].map(s=>new pt({side:s||i===2?yt:ci,defines:{...e?{MAP:1}:{},...s?{MIR:1}:{}},uniforms:{...this.u,map:{value:e},uTint:{value:new P(...n)},uGloss:{value:t},uLP:it.uLP,uLC:it.uLC},vertexShader:`varying vec2 vUv; varying vec3 vN,vP3; varying float vY; uniform float uTime; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vY=w.y;
        #ifdef MIR
        w.x+=sin(w.y*5.+uTime*2.3)*.05*min(2.,-w.y); w.z+=sin(w.y*7.-uTime*1.7)*.04*min(2.,-w.y);
        #endif
        vP3=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec2 vUv; varying vec3 vN,vP3; varying float vY; uniform sampler2D map; uniform vec3 uTint,uH,uL[2],uLC[4]; uniform vec4 uLP[4]; uniform float uGloss,uLit,uTime; ${an} void main(){
        #ifdef MIR
        if(vY>.05) discard;
        #else
        if(vY<-.15) discard;
        #endif
        vec3 n=normalize(vN), v=normalize(cameraPosition-vP3); if(dot(n,v)<0.) n=-n; vec3 c=uTint; float mouth=0.;
        #ifdef MAP
        vec3 tx=texture2D(map,vUv).rgb; c*=tx; mouth=smoothstep(.012,.05,min(tx.g,tx.b)-tx.r)*smoothstep(7.6,7.0,vY); c=mix(c,vec3(.05,.004,.006),mouth);
        #else
        float k=n3(vP3*2.3)*.6+n3(vP3*7.)*.4; c*=.45+k*.9;
        #endif
        c=pow(c,vec3(1.25)); vec3 back=normalize(uH+vec3(0.,.55,0.)), key=normalize(vec3(0.,.75,0.)-uH*.9); float up=.5+.5*n.y;
        vec3 l=vec3(.10,.035,.045)+vec3(.22,.035,.045)*up+vec3(.40,.33,.36)*smoothstep(-.05,.75,dot(n,key)); vec3 o=c*l; o+=c*vec3(1.1,.12,.10)*smoothstep(.1,.9,dot(n,back))*.8;
        for(int i=0;i<2;i++){ vec3 d=uL[i]-vP3; float q=length(d); d/=q; float f=1./(1.+q*q*.22); o+=c*vec3(1.6,.62,.16)*max(dot(n,d)*.7+.3,0.)*f*uLit*1.9; o+=vec3(1.,.5,.16)*pow(max(dot(n,normalize(d+v)),0.),40.)*f*uGloss*uLit*1.6; }
        for(int i=0;i<4;i++){ float q=clamp(1.-length(uLP[i].xyz-vP3)/max(uLP[i].w,.001),0.,1.); o+=(c+.05)*uLC[i]*q*q; }
        o+=vec3(1.,.28,.26)*pow(max(dot(n,normalize(back+v)),0.),26.)*uGloss*.8+vec3(.75,.70,.74)*pow(max(dot(n,normalize(key+v)),0.),60.)*uGloss*.5; float rim=pow(1.-max(dot(n,v),0.),3.); o+=vec3(.75,.08,.08)*rim*.45;
        o+=vec3(1.,.05,.03)*mouth*(.10+.12*sin(uTime*2.1)+.10*n3(vP3*3.+uTime)); float far=length(cameraPosition-vP3); o=mix(o,vec3(.13,.012,.018),smoothstep(18.,62.,far)*.75*smoothstep(9.,0.,vY)); o*=.55+.45*smoothstep(-.1,1.1,vY);
        #ifdef MIR
        o*=.62*exp(vY*.10);
        #endif
        gl_FragColor=vec4(o,1.);
        #include <colorspace_fragment>
      }`}))}put(e,t,n=null){let i=new Oe(e,t[0]),s=new Oe(e,t[1]);return i.frustumCulled=s.frustumCulled=!1,(n?n[0]:this.g).add(i),(n?n[1]:this.mir).add(s),[i,s]}load(){this.tex=[];let e=new os,t=i=>{let s=e.load(`assets/shr_${i}.jpg`);return s.flipY=!1,s.colorSpace=Lt,s.anisotropy=4,s.wrapS=s.wrapT=oi,this.tex.push(s),s},n={shrine:[.8,[.62,.5,.52]],mouth:[1,[.86,.72,.72]],extra:[.6,[.62,.56,.55]],bull:[.45,[.6,.54,.5]],skull:[.4,[.72,.66,.6]]};this.body=[new Et,new Et],this.g.add(this.body[0]),this.mir.add(this.body[1]),this.ready=new da().loadAsync("assets/shrine.glb").then(i=>{i.scene.updateMatrixWorld(!0),i.scene.traverse(s=>{if(!s.isMesh)return;let a=(s.material.name+s.name).match(/Shr_([a-z]+)/)[1];s.geometry.applyMatrix4(s.matrixWorld),this.put(s.geometry,this.mat(t(a),...n[a]),this.body)})}).catch(i=>console.error("shrine",i))}rocks(){let e=7,t=(f,p)=>(e=e*16807%2147483647,f+e/2147483647*(p-f)),n=[0,1,2].map(f=>{let p=new Qs(1,5);p.deleteAttribute("uv"),p.deleteAttribute("normal"),p=c0(p,1e-4);let x=p.attributes.position,g=new P;for(let m=0;m<x.count;m++){g.fromBufferAttribute(x,m);let v=g.clone(),S=.72+.22*Math.sin(v.x*3.1+f*2)*Math.sin(v.y*2.7+f)+.16*Math.sin(v.z*5.3+v.x*4+f)+.1*Math.abs(Math.sin(v.x*9+v.y*7+f))+.06*Math.sin(v.z*17+v.y*13)-.1*Math.abs(Math.sin(v.y*6+v.x*5+Math.sin(v.z*4)*2))+.035*Math.sin(v.x*31+v.y*23)*Math.sin(v.z*29);g.multiplyScalar(S),x.setXYZ(m,g.x,g.y*.72,g.z)}return p.computeVertexNormals(),p}),i=64,s=new Zt,a=(f,p,x)=>p.forEach((g,m)=>{let v=new es(f,g.clone(),x.length);v.material.uniforms=g.uniforms,v.material.vertexShader=g.vertexShader.replaceAll("modelMatrix","(modelMatrix*instanceMatrix)"),v.frustumCulled=!1,x.forEach((S,y)=>v.setMatrixAt(y,S)),(m?this.mir:this.g).add(v)}),o=[[],[],[]],l=[];for(let f=0;f<i;f++){let p=f%2?1:-1,x=f<44,g=x?p*t(.42,1.35):t(-3.1,3.1),m=x?t(15,27):t(27,46),v=t(.7,x?2.6:5);s.position.set(Math.sin(g)*m,t(-.5,.1)*v*.5,ln.away-Math.cos(g)*m-0),s.position.z=Math.cos(g)*-m+0,s.rotation.set(t(-.3,.3),t(0,6.3),t(-.3,.3)),s.scale.set(v*t(.9,1.5),v*t(.6,1.1),v),s.updateMatrix(),o[f%3].push(s.matrix.clone()),(x&&f%2===0||f%5===0)&&(s.rotation.set(t(-.5,.5),t(0,6.3),t(-.5,.5)),s.position.y=0,s.scale.setScalar(t(.8,2.2)),s.updateMatrix(),l.push(s.matrix.clone()))}let c=this.mat(null,1.1,[.085,.07,.078]);n.forEach((f,p)=>a(f,c,o[p]));let h=new Ii([new P(0,-.3,0),new P(.12,.5,0),new P(.42,1.1,0),new P(.95,1.5,0)]),u=new po(h,14,.11,7),d=u.attributes.position;for(let f=0;f<=14;f++){let p=h.getPoint(f/14),x=Math.max(.02,1-(f/14)**1.6);for(let g=0;g<=7;g++){let m=f*8+g;d.setXYZ(m,p.x+(d.getX(m)-p.x)*x,p.y+(d.getY(m)-p.y)*x,p.z+(d.getZ(m)-p.z)*x)}}a(u,this.mat(null,.7,[.62,.55,.48],2),l)}lanterns(){this.lampG=[new Et,new Et],this.g.add(this.lampG[0]),this.mir.add(this.lampG[1]);let e=this.mat(null,.8,[.16,.11,.09]),t=[0,1].map(n=>new Wt({color:n?10109712:16756816}));for(let n of[-1,1]){let i=new P(n*3.15,3,6.6);this.lamps.push(i);let s=(o,l,c,h,u,d,f)=>this.put(new xn(o,l,c).translate(i.x+h,i.y+u,i.z+d),f,this.lampG);s(.4,.55,.4,0,0,0,t),s(.62,.07,.62,0,.32,0,e),s(.4,.1,.4,0,.41,0,e),s(.54,.07,.54,0,-.31,0,e);for(let o of[-.22,.22])for(let l of[-.22,.22])s(.05,.6,.05,o,0,l,e);for(let[o,l]of[[0,.21],[0,-.21],[.21,0],[-.21,0]])s(o?.02:.03,.56,l?.02:.03,o,0,l,e);s(.03,1.6,.03,0,1.2,0,e);let a=new Oe(new vn(4.2,4.2),new pt({transparent:!0,depthWrite:!1,blending:ar,uniforms:this.u,vertexShader:"varying vec2 vQ; void main(){ vQ=position.xy/2.1; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); c.xy+=position.xy; c.z+=.5; gl_Position=projectionMatrix*c; }",fragmentShader:"varying vec2 vQ; uniform float uLit; void main(){ float r=length(vQ); gl_FragColor=vec4(vec3(1.,.42,.10)*(pow(max(0.,1.-r),3.)*.55+exp(-r*16.)*.6)*uLit,1.); }"}));a.position.copy(i),a.renderOrder=7,a.frustumCulled=!1,this.lampG[0].add(a)}}get on(){return this.state!==null}get casting(){return this.state==="sign"||this.state==="grow"}input(e,t){let n=this.P,i=n.kin,s=t.every(l=>l.trigger>.5&&l.grip<.5&&!l.gone),a=i[0].palm.distanceTo(i[1].palm);this.cool-=e;let o=t[1].face2>.5&&t[0].face2<.5;this.bT=o?(this.bT||0)+e:0,this.bT>.25&&!this.on&&(this.bT=-9,n.hud.hint("Hold both triggers, hands together")),(a>.32||!s)&&(this.apart=!0),this.joined=s&&a<.32,s&&a<ln.together&&this.apart&&!n.sukuna.fire&&!n.hold&&!n.sukuna.head?(this.wait+=e,this.wait>ln.settle&&(this.wait=0,this.apart=!1,this.press(t))):this.wait=0}press(e){let t=this.P;if(this.state==="open"&&this.t>1.5){this.close();return}if(!(this.on||this.cool>0)){if(!t.ce){t.needCE();return}if(e.some(n=>n.gone)){t.hud.hint("Heal your hands first: B + Y");return}this.state="sign",this.t=0,this.snd=t.fx.sound.play("shrine_cast",{vol:1.8}),t.say("shrine-sign"),t.hud.hint("Domain Expansion")}}pose(e){(this.state==="sign"||this.state==="grow"&&this.t<.8)&&e.forEach(t=>{t.pose="two",t.charge=this.state==="sign"?de(this.t/ln.sign)*.6:0})}close(){let e=this.P;this.state!=="open"&&this.state!=="grow"||(this.state="break",this.t=0,this.show(!0),this.u.uOpen.value=0,e.fx.sound.play("void_break",{vol:1.5,rate:.72}),e.both(.8,400),e.say("shrine-breaks"))}stop(){if(this.on){this.snd&&this.state==="sign"&&this.snd.stop(.2),this.state=null,this.R=0;for(let e of[this.dome,this.water,this.g,this.mir])e.visible=!1;it.uVoid.value.set(0,0,0,0),it.uVT.value=0,this.show(!0),this.P.fx.sound.space(0)}}show(e){if(this.shown!==e){this.shown=e;for(let t of this.hide)t.visible=e}}ring(e,t,n=1){this.nr=((this.nr||0)+1)%Dh,this.u.uRing.value[this.nr].set(e,t,0,n)}update(e){let t=this.P,{parts:n,arcs:i,shocks:s,sound:a}=t.fx,o=this.u;if(!this.on){a.loop("shrine_loop",0,t.headP);return}this.t+=e;let l=this.t,c=t.kin[0].palm.clone().add(t.kin[1].palm).multiplyScalar(.5),h=0;if(!t.ce){if(this.state==="sign"){this.stop(),t.say("shrine-cancelled");return}if(this.state!=="break"){this.close();return}}if(this.state==="sign"){let u=de(l/ln.sign);if(Bt(c,xe,.4+u*2,1.5+u*4,-u*2.4),t.out.lift=Math.max(t.out.lift,u*1.2),t.out.flutter=1,t.out.aura.x+=.35*u,t.both(.1+u*.6,20),t.beat&&(n.inflow(c,.3,1+u*2.6,Math.random()<.4?pS:xe,2+Math.floor(u*6),14,.006),n.flame(c.clone().addScaledVector(ge(),.05),new P(I(-.3,.3),I(.8,1.8),I(-.3,.3)),I(.03,.06),.3,xe,1,.4),Math.random()<u*.5&&i.add(c,c.clone().addScaledVector(ge(),I(.1,.4)),vt,.006,.1,.3,!0),Math.random()<u*.4&&t.sukuna.sl.add(c.clone().addScaledVector(ge(),I(.4,1.4)),ge(),I(.15,.6),I(.02,.07),.2,{tone:.6})),u>=1){this.state="grow",this.t=0,this.R=.05,this.center.copy(t.headP).setY(t.headP.y*.75);let d=t.flat;o.uH.value.set(d.x,0,d.z).normalize(),o.uX.value.set(-d.z,0,d.x),o.uBreak.value=0,o.uOpen.value=0,o.uLit.value=0,this.dome.visible=this.water.visible=!0,it.uVT.value=1,this.place(-15),s.add("flash",c,xe,.2,1.6,.4),s.add("shell",c,xe,.1,4,.5),t.both(1,600),t.say("shrine-grows"),t.hud.hint("Malevolent Shrine"),a.space(1)}}if(this.state==="grow"){let u=de(l/ln.grow);this.R=.15+ln.size*u**3.2,t.out.flutter=1,u>=1&&(this.state="open",this.t=0,this.burst=!1,this.show(!1),o.uOpen.value=1,this.g.visible=this.mir.visible=!0,a.play("shrine_rise",{vol:1.8}),t.say("shrine-open"))}if(this.state==="open"){h=.8,this.R=ln.size;let u=de(l/ln.rise),d=-15*(1-u)**2.6;if(this.place(u<1?d:0),o.uLit.value=Ze(.55,1,u)*(.92+.08*Math.sin(it.uTime.value*9)*Math.sin(it.uTime.value*5.3)),u<1?(t.both(.25+.4*(1-u),20),this.surge(u)):this.burst||(this.burst=!0,t.both(1,400),a.play("fire_boom",{vol:.7,rate:.6}),t.say("shrine-risen")),this.storm(e,l),this.mist(),l>ln.hold){this.close();return}}if(this.state==="break"){let u=de(l/ln.end);if(o.uBreak.value=Math.max(.001,u),this.place(-16*u*u),o.uLit.value=1-u,u>.5&&(this.mir.visible=this.g.visible=!1),h=.5*(1-u),u>=1){this.stop(),this.cool=ln.rest,t.say("shrine-over");return}}o.uR.value=this.R,this.dome.position.copy(this.center),this.dome.scale.setScalar(Math.max(.001,this.R)),this.water.position.x=this.center.x,this.water.position.z=this.center.z,this.water.scale.set(Math.max(.001,this.R),1,Math.max(.001,this.R)),o.uP.value.copy(t.avatar.hips),t.foes.forEach((u,d)=>{o.uQ.value[d]&&o.uQ.value[d].copy(u.center)});for(let u of o.uRing.value)u.z+=e;this.state!=="sign"&&this.state&&it.uVoid.value.set(this.center.x,this.center.z,this.R,1-(this.state==="break"?Ze(.35,1,l/ln.end):0)),a.loop("shrine_loop",h,t.headP)}place(e){let t=this.u.uH.value,n=Math.atan2(-t.x,-t.z);for(let[i,s]of[[this.g,1],[this.mir,-1]])i.position.set(this.center.x,0,this.center.z),i.rotation.y=n,i.scale.y=s;for(let i of[...this.body,...this.lampG])i.position.set(0,e,-ln.away);for(let i of this.lampG)i.visible=e>-2.4;this.lamps.forEach((i,s)=>{this.u.uL.value[s].set(i.x,i.y+e,i.z-ln.away).applyAxisAngle(gS,n).add(xS.set(this.center.x,0,this.center.z))})}at(e,t,n=0){let i=this.u.uH.value;return new P(this.center.x+i.x*t-i.z*e,n,this.center.z+i.z*t+i.x*e)}surge(e){let{parts:t}=this.P.fx;if(this.P.beat)for(let n=0;n<5;n++){let i=I(6.28),s=this.at(Math.cos(i)*I(6,9),ln.away+Math.sin(i)*I(6,9),.1);t.add({p:s,v:new P(I(-1.5,1.5),I(4,11)*(1-e*.6),I(-1.5,1.5)),c:Nh,s:I(.04,.12),life:I(.7,1.5),g:9,drag:.3,st:.05,a:.8}),n<2&&t.smoke(s,.8,1,Nh,2,2.4),Math.random()<.12&&this.ring(s.x,s.z,2)}}mist(){let{parts:e}=this.P.fx;if(this.P.beat){if(Math.random()<.16){let t=Math.random()<.5?-1:1;e.add({p:this.at(t*I(4.5,7),ln.away-I(3,6),I(1.5,4)),v:new P(I(-.3,.3),I(.5,1.1),I(-.3,.3)),c:mS,s:.6,s1:I(1.6,2.8),life:I(2,3.5),kind:1,a:.16,st:0})}Math.random()<.25&&e.add({p:this.at(I(-9,9),I(1,18),I(0,1)),v:new P(I(-.2,.2),I(.3,1),I(-.2,.2)),c:en,s:I(.008,.02),life:I(2,4),drag:.1,st:.02,a:.8}),Math.random()<.1&&e.add({p:this.at(I(-14,14),I(6,18),.25),v:new P(I(-.4,.4),.05,0),c:Nh,s:1,s1:3,life:3.5,kind:1,a:.07,st:0})}}storm(e,t){if(t<.9)return;let n=this.P,{parts:i,sound:s,shocks:a}=n.fx,o=n.sukuna.sl,l=Ze(.9,2.2,t);for(this.nth+=ln.rate*l*e;this.nth>1;){this.nth--;let u=I(6.283),d=1.6+Math.sqrt(Math.random())*13,f=this.at(Math.sin(u)*d,Math.cos(u)*d,I(.15,4.2)),p=I(.35,1.5)*(.7+d*.06);o.add(f,ge(),p,p*I(.07,.15),I(.18,.42),{tone:Math.random()<.6?1:.5}),Math.random()<.2&&this.splash(f,p),Math.random()<.3&&s.play(["slash","slash2","slash3"][Math.random()*3|0],{p:f,vol:I(.4,.9),rate:I(.75,1.35),gap:.045})}if((this.big-=e)<0){this.big=I(.2,.5);let u=I(-1.5,1.5),d=I(5,17),f=this.at(Math.sin(u)*d,Math.cos(u)*d,I(.8,5)),p=ge();p.y*=.7;let x=I(3,7);o.add(f,p,x,x*.07,.45,{tone:1,bulge:.2,bend:I(-.25,.25)}),o.add(f.clone().addScaledVector(ge(),.5),p.addScaledVector(ge(),.3),x*.7,x*.04,.3,{tone:.5,delay:.04}),s.play("cleave",{p:f,vol:.8,rate:I(.7,1.1)}),n.both(.25,60);for(let g=-2;g<=2;g++)this.splash(f.clone().addScaledVector(p,g*x*.2),1.6)}this.hitT-=e,this.lopT-=e;let c=this.hitT<0,h=this.lopT<0;c&&(this.hitT=.085),h&&(this.lopT=ln.lop*I(.8,1.4)),c&&n.each(u=>{if(u.gone||u.center.distanceTo(this.center)>ln.size)return;let d=u.p[Math.random()*15|0].clone().addScaledVector(ge(),.12),f=ge();f.y*=.4,f.normalize();let p=n.sukuna.slant(f),x=I(.3,.8);if(o.add(d,p,x,x*.11,.2,{tone:Math.random()<.6?1:0}),u.cut(d.clone(),p,f,n.fx),u.shove(d,f,.9),!u.dead){if(u.dot=(u.dot||0)+ln.hurt,n.clock-(u.dotAt||0)>.26){u.dotAt=n.clock;let g=u.dot;u.dot=0,n.hit(g,"#ff6a5c"),s.play("flesh_cut",{p:d,vol:.7,rate:I(.9,1.5),gap:.06}),n.log.at(-1)?.e!=="shrine-hit"&&n.say("shrine-hit")}if(h&&t>1.8&&!u.dead){let g=u.limbs().filter(m=>m.key!=="neck");if(g.length){let m=g[Math.random()*g.length|0];u.lop(m.key,I(.2,.8),n.gore,f)&&n.say("shrine-lops")}}}})}splash(e,t){let{parts:n}=this.P.fx;this.ring(e.x,e.z,de(t,.4,1.4));for(let i=0;i<5;i++)n.add({p:new P(e.x+I(-.2,.2),.05,e.z+I(-.2,.2)),v:new P(I(-1.2,1.2),I(1.2,4.2),I(-1.2,1.2)),c:Nh,s:I(.01,.026),life:I(.35,.8),g:9,drag:.4,st:.035,a:.9})}},gS=new P(0,1,0),xS=new P;var vs={in:.125,pull:.17,snap:.42,close:4.5,heal:1.1},{BONE:yf,MARROW:G0,FLESH:ya,MEAT:xr,FAT:Fh,ARTERY:Us,VEIN:Yo}=N0,vS=new Fe,Oh=new P(0,1,0),$n=new P,_s=new P,_S=new Mt,W0=new Fe,kh=class{constructor(e,t,n){Object.assign(this,{scene:e,P:t,body:n}),this.gore=t.gore,this.gore.heart=this,this.k=0,this.heal=-1,this.age=0,this.beatT=0,this.now=null,this.clearT=[0,0],this.free=!0;let i=n.avatar,s=i.top.geometry,a=s.attributes.position,o=s.index,l=[],c=new P,h=new P,u=new P,d=-.045,f=1.355;for(let A=0;A<o.count;A+=3)c.fromBufferAttribute(a,o.getX(A)),h.fromBufferAttribute(a,o.getX(A+1)),u.fromBufferAttribute(a,o.getX(A+2)),!([c,h,u].every(N=>Math.abs(N.x-d)>.16)||[c,h,u].every(N=>Math.abs(N.y-f)>.16)||c.z+h.z+u.z>.12)&&l.push([c.clone(),h.clone(),u.clone()]);let p=(A,N)=>{let D=9;for(let[B,k,W]of l){let F=(k.y-W.y)*(B.x-W.x)+(W.x-k.x)*(B.y-W.y);if(Math.abs(F)<1e-9)continue;let G=((k.y-W.y)*(A-W.x)+(W.x-k.x)*(N-W.y))/F,X=((W.y-B.y)*(A-W.x)+(B.x-W.x)*(N-W.y))/F,V=1-G-X;G<-.001||X<-.001||V<-.001||(D=Math.min(D,G*B.z+X*k.z+V*W.z))}return D};this.at=new P(d,f,p(d,f));let x=this.R=.052,g=i.skinTone,m=3.1,v=A=>x*(1+.1*Math.sin(A*5+m)+.07*Math.sin(A*9+1)+.05*Math.sin(A*17));this.edge=v,i.uni.uHole.value.set(d,f,this.at.z+.09,0);let S=new Map,y=0,M=s.attributes.skinIndex,b=s.attributes.skinWeight;for(let A=0;A<a.count;A++)if(c.fromBufferAttribute(a,A),!(c.distanceTo(this.at)>.08))for(let N=0;N<4;N++){let D=b.getComponent(A,N);D&&(S.set(M.getComponent(A,N),(S.get(M.getComponent(A,N))||0)+D),y+=D)}this.A={B:n,mix:[...S].map(([A,N])=>[A,N/y]).filter(([,A])=>A>.02)};let _=new Gi,w=48,C=[];[[1.13,-.0015,g,.1],[1.05,-.007,g.clone().lerp(Us,.35),.5],[.95,-.004,Fh.clone().lerp(ya,.35),1],[.9,.008,ya,1],[.93,.024,xr,1],[1,.045,ya.clone().multiplyScalar(.5),1],[.8,.066,xr.clone().multiplyScalar(.45),1],[.4,.076,xr.clone().multiplyScalar(.35),1],[.01,.078,xr.clone().multiplyScalar(.3),1]].forEach(([A,N,D,B],k)=>{let W=[];for(let F=0;F<w;F++){let G=F/w*6.28318,X=v(G)*A,V=d+Math.cos(G)*X,te=f+Math.sin(G)*X,le=(Math.sin(G*23+k)+Math.sin(G*11+k*2))*.0016,Ue=p(d+Math.cos(G)*v(G)*Math.min(1.13,A+.1),f+Math.sin(G)*v(G)*Math.min(1.13,A+.1)),q=ht(Ue>1?this.at.z:Ue,this.at.z,Ze(.01,.05,N));W.push(_.vert(c.set(V,te,q+N+le*(k>0)),h.set(-Math.cos(G)*(k>2?.8:-.4)+le*60,-Math.sin(G)*(k>2?.8:-.4)-le*50,-1).normalize(),D,[0,0,B]))}C.push(W)});for(let A=0;A<C.length-1;A++)for(let N=0;N<w;N++){let D=(N+1)%w;_.x.push(C[A][N],C[A+1][N],C[A][D],C[A][D],C[A+1][N],C[A+1][D])}for(let[A,N,D,B]of[[.03,-.058,-.014,1],[.026,.058,.02,1],[.002,-.06,-.022,1],[-.004,.058,.012,1],[-.03,-.052,-.008,1],[-.034,.05,.024,1]]){let k=[];for(let G=0;G<=7;G++){let X=G/7;k.push({p:new P(d+ht(N,D,X),f+A+.004*Math.sin(X*3),this.at.z+.014+.006*X*X-.008*Math.sin(X*2)),r:.0062-8e-4*X,T:0,c:yf.clone().lerp(Us,.12+.25*(1-X))})}_.tube(k,9,0,.4);let W=k[7].p,F=Math.sign(D-N);for(let G=0;G<4;G++)_.tube([{p:W.clone().add($n.set(-F*.002,Math.cos(G*1.6)*.003,Math.sin(G*1.6)*.003)),r:.0024,T:0,c:yf},{p:W.clone().add($n.set(F*(.004+G*.0022),Math.cos(G*1.6)*.0035,Math.sin(G*1.6)*.0035)),r:4e-4,T:0,c:yf}],5,0,.2);_.tube([{p:W.clone(),r:.0036,T:0,c:G0},{p:W.clone().add($n.set(F*.003,0,0)),r:.003,T:0,c:G0}],6,0,1)}for(let A=0;A<11;A++){let N=I(6.28),D=[],B=I(.018,.04),k=v(N)*I(.6,.9),W=[Us,Yo,ya,xr][A%4];for(let F=0;F<6;F++){let G=F/5;D.push({p:new P(d+Math.cos(N)*k*(1-G*.25),f+Math.sin(N)*k*(1-G*.25)-B*G*G,this.at.z+.05-B*1.2*G+.004*Math.sin(G*7+A)),r:I(.002,.0036)*(1-G*.4),T:0,c:W})}_.tube(D,6,0,1)}this.bowl=this.gore.pair(_.geo()),this.bowl.matrixAutoUpdate=!1,this.bowl.children.forEach(A=>{A.matrixAutoUpdate=!1}),this.bowl.visible=!1,this.geo=this.organ(),this.strings=[0,1,2,3].map(A=>{let N=new Gi,D=[];for(let k=0;k<=10;k++)D.push({p:new P(Math.sin(k*.9+A)*.07*Math.sin(k/10*3.14),k/10,Math.cos(k*.7+A)*.07*Math.sin(k/10*3.14)),r:1-.55*Math.sin(k/10*3.14),T:0,c:[Us,Yo,ya,Us][A]});N.tube(D,6,0,1);let B=this.gore.pair(N.geo());return B.visible=!1,B.userData.r=[.0042,.0036,.003,.0026][A],B})}organ(){let e=new Gi,t=34,n=24,i=[],s=.92,a=(d,f)=>{let p=(f>0?Math.pow(Math.max(0,1-f**2.4),.5)*.036:Math.pow(Math.max(0,1-(-f)**1.9),.62)*.036)*(1+.13*Math.cos(d-.4)+.05*Math.cos(2*d)),x=-f*.01;return new P(Math.cos(d)*p*1.1+x,f>0?f*.026:f*.052,Math.sin(d)*p*.88+x*.6).multiplyScalar(s)},o=(d,f)=>{let p=Math.sin(d-.5-f*.5);return Math.exp(-((p/.2)**2))*(Math.cos(d)>-2,1)},l=(d,f,p=0)=>{let g=a(d,f),m=new P().crossVectors(a(d,Math.min(.999,f+.01)).sub(a(d,f-.01)),a(d+.01,f).sub(a(d-.01,f))).normalize();m.dot($n.copy(g))<0&&m.negate();let v=Math.sin(d*7+f*9)*Math.sin(f*13+d*3)*7e-4-o(d,f)*.0016;return{p:g.addScaledVector(m,v+p),n:m}};for(let d=0;d<=n;d++){let f=-.998+1.996*d/n,p=[];for(let x=0;x<t;x++){let g=x/t*6.28318,{p:m,n:v}=l(g,f),S=o(g,f),y=Ze(.05,.3,f)*Ze(.75,.4,f),M=.5+.5*Math.sin(g*19+f*26+Math.sin(f*9)*2),b=new se(.4,.012,.02).lerp(new se(.2,.005,.012),M*.7).lerp(Fh.clone().multiplyScalar(.85),de(S*.3+y*.5*(.6+.4*Math.sin(g*5))));p.push(e.vert(m,v,b,[0,0,1]))}i.push(p)}for(let d=0;d<n;d++)for(let f=0;f<t;f++){let p=(f+1)%t;e.x.push(i[d][f],i[d+1][f],i[d][p],i[d][p],i[d+1][f],i[d+1][p])}let c=(d,f,p,x,g,m,v=0)=>{let S=[];for(let y=0;y<=12;y++){let M=y/12,b=l(ht(d,p,M)+Math.sin(M*11+d)*.06,ht(f,x,M),6e-4);S.push({p:b.p,r:g*(1-M*.72),T:0,c:m})}if(e.tube(S,6,0,1),v)for(let y=1;y<=v;y++){let M=y/(v+1),b=y%2?1:-1;c(ht(d,p,M),ht(f,x,M),ht(d,p,M)+b*I(.4,.8),ht(f,x,M)-I(.25,.45),g*.6,m)}};c(.5,.35,1.1,-.92,.0026,Us,5),c(3.64,.35,4,-.85,.0024,Us,4),c(.72,.3,1.35,-.85,.0021,Yo,4),c(3.9,.3,4.3,-.8,.002,Yo,3),c(2,.25,2.3,-.6,.0018,Us,3),c(5.4,.25,5,-.6,.0018,Yo,3);let h=(d,f,p,x=14)=>{let g=new Ii(d.map(w=>new P(...w).multiplyScalar(s))),m=[];for(let w=0;w<=x;w++){let C=w/x;m.push({p:g.getPoint(C),r:f*s*(1+(C>.9?.1*Math.sin(w*9):0)),T:0,c:p})}e.tube(m,12,0,1,!1);let v=m[x],S=g.getTangent(1),y=[];for(let w=0;w<3;w++)y.push({p:v.p.clone().addScaledVector(S,-.006*w),r:v.r*.74,T:0,c:xr.clone().multiplyScalar(.35)});e.tube(y,10,0,1);let M=new P().crossVectors(S,new P(.3,.2,1)).normalize(),b=new P().crossVectors(S,M),_=[[],[]];for(let w=0;w<16;w++){let C=w/16*6.28318,T=_s.copy(M).multiplyScalar(Math.cos(C)).addScaledVector(b,Math.sin(C));for(let[A,N]of[[0,1],[1,.7]])_[A].push(e.vert($n.copy(v.p).addScaledVector(T,v.r*N).addScaledVector(S,w%2*.0028*(1-A*.5)+4e-4),S,p.clone().lerp(Fh,.35*A),[0,0,1]))}for(let w=0;w<16;w++){let C=(w+1)%16;e.x.push(_[0][w],_[1][w],_[0][C],_[0][C],_[1][w],_[1][C])}},u=new se(.72,.2,.17);h([[.002,.012,0],[.004,.034,.002],[-.006,.05,.001],[-.022,.05,-.002],[-.032,.038,-.004]],.0098,u,20),h([[-.01,.012,.012],[-.012,.034,.014],[-.003,.046,.016],[.014,.05,.012]],.0084,new se(.3,.13,.34)),h([[.022,.01,-.006],[.024,.034,-.006],[.023,.054,-.007]],.0074,new se(.22,.12,.4));for(let[d,f,p]of[[-.006,.06,.001],[-.015,.062,-.001],[.001,.056,.001]])h([[d,.046,p],[d,f-.004,p],[d-.001,f+.006,p]],.0034,u,6);for(let[d,f,p,x]of[[.027,.01,.008,.014],[-.026,.012,.01,.012]]){let g=new P(d,f,p).multiplyScalar(s),m=[];for(let v=0;v<=8;v++){let S=[];for(let y=0;y<14;y++){let M=v/8*3.14159,b=y/14*6.28318,_=new P(Math.sin(M)*Math.cos(b),Math.cos(M),Math.sin(M)*Math.sin(b)),w=x*s*(1+.16*Math.sin(b*4+M*3));S.push(e.vert($n.copy(g).add(_s.copy(_).multiply(new P(1,.72,.9)).multiplyScalar(w)),_,new se(.42,.03,.05).lerp(Fh,.18+.15*Math.sin(b*4)),[0,0,1]))}m.push(S)}for(let v=0;v<8;v++)for(let S=0;S<14;S++){let y=(S+1)%14;e.x.push(m[v][S],m[v+1][S],m[v][y],m[v][y],m[v+1][S],m[v+1][y])}}return e.geo()}get open(){return this.k>.01&&this.heal<0}get busy(){return!!this.now}mend(e){this.open&&this.now?.state!=="in"&&(this.heal=0,this.rate=e?1.25:1,this.P.say("heart-mend"),e||this.P.fx.sound.play("heal_flesh",{p:this.C,vol:.9}))}clear(){let e=this.now;e?.g&&this.gore.bin({g:e.g,keep:!0}),this.now=null,this.k=0,this.heal=-1,this.body.avatar.uni.uHole.value.w=0,this.bowl.visible=!1,this.strings.forEach(t=>{t.visible=!1}),this.P.fx.sound.loop("heart_beat",0,this.P.headP)}frame(){this.gore.boneM(this.A,null,this.M||=new Fe),(this.C||=new P).copy(this.at).applyMatrix4(this.M),(this.O||=new P(0,0,-1)).set(0,0,-1).transformDirection(this.M)}pose(e,t){this.frame();let n=this.P,i=n.avatar,s=this.now;!s&&(t.forEach((a,o)=>{let l=i.tip[o],c=n.kin[o].palm;l.distanceTo(this.C)>.2&&(this.clearT[o]=1);let u=$n.copy(l).sub(this.C).dot(this.O);a.raw==="point"&&!a.gone&&this.clearT[o]&&!n.hold&&!n.sukuna.head&&!n.sukuna.fire&&!n.shrine.on&&this.k<.05&&Math.min(l.distanceTo(this.C),c.distanceTo(this.C))<vs.in*i.scale&&u<.05&&$n.copy(this.C).sub(n.kin[o].palm).dot(this.O)<0&&t[1-o].raw!=="point"&&!this.now&&this.dive(o)}),s=this.now,!s)||(t[s.i].pose=s.state==="in"?s.t<.12?"flat":"fist":"grab",t[s.i].pose==="fist"&&(t[s.i].pose="grab"),s.trig=t[s.i].trigger>.6)}dive(e){let t=this.P,{sound:n,parts:i}=t.fx;this.now={i:e,state:"in",t:0,from:t.kin[e].palm.clone().sub(this.C)},this.clearT[e]=0,this.heal=-1,this.age=0,this.squeeze=!1,t.say("heart-in"),n.play("heart_rip",{p:this.C,vol:1.4}),t.haptic(e,1,220),this.gore.spray(this.C,this.O,60,.8,4,.75,.01),this.gore.spray(this.C,Oh,20,.6,2.6,.7),i.smoke(this.C.clone().addScaledVector(this.O,.05),.05,5,new se(.35,.01,.02),.9,.14)}tear(){let e=this.P,t=this.now,{sound:n,shocks:i,parts:s}=e.fx,a=e.kin[t.i].palm;t.state="out",t.t=0,t.tied=!0,t.trig0=t.trig,t.g=this.gore.pair(this.geo),t.g.position.copy(a),this.hold(t,1),e.say("heart-out"),e.hud.hint("Squeeze the trigger to crush it"),n.play("rip",{p:a,vol:1.2,rate:1.2}),e.both(.8,260),this.gore.spray(a,this.O,70,1,5,.7,.011),this.gore.spray(this.C,this.O,40,1,4,.5,.012),i.add("flash",a,xe,.1,.9,.22),s.smoke(a,.06,8,new se(.38,.01,.02),1.4,.2),e.fx.freeze=Math.max(e.fx.freeze,.05)}hold(e,t){let n=this.P,i=n.hq[e.i],s=e.i?1:-1;e.g.position.lerp($n.copy(n.kin[e.i].palm).add(_s.set(s*.026,-.012,-.004).applyQuaternion(i)),t),e.g.quaternion.slerp(_S.copy(i).multiply(yS[e.i]),t)}update(e,t,n){let i=this.P,{sound:s,parts:a}=i.fx,o=this.now;if(!n){(this.k||o)&&this.clear();return}this.C||this.frame();let l=0,c=this.C;this.age+=e,this.beatT=(this.beatT+e)%.85;let h=this.beatT,u=Math.exp(-(((h-.05)/.05)**2))+.65*Math.exp(-(((h-.27)/.05)**2)),d=(this.lastQ??1)>h||this.lastQ<.22&&h>=.22;if(this.lastQ=h,o){let x=t[o.i],g=i.kin[o.i].palm;if(o.t+=e,this.age=0,o.state==="in"){this.k=Math.min(1,this.k+e*8),l=.9,d&&i.haptic(o.i,.8,70),Math.random()<e*40&&this.gore.drop($n.copy(this.C).addScaledVector(this.O,.01),_s.copy(this.O).multiplyScalar(I(.2,1.1)).add(ge().multiplyScalar(.3)),I(.004,.009));let m=g.clone().sub(this.C),v=m.length()-o.from.length()>vs.pull*.55||m.length()>vs.in+vs.pull;x.grip<.35||x.gone?(this.now=null,i.say("heart-left")):v&&o.t>.12&&this.tear()}else{if(c=o.g.position,l=1.1,this.hold(o,mt(40,e)),o.g.scale.set(1+u*.09,1-u*.05,1+u*.11),d&&(i.haptic(o.i,.6,60),h<.5))for(let S=0;S<4;S++)this.gore.drop($n.set(-.03,.035,0).applyQuaternion(o.g.quaternion).add(o.g.position),_s.copy(Oh).multiplyScalar(I(.3,1)).add(ge().multiplyScalar(.4)),I(.004,.008));Math.random()<e*14&&this.gore.drop($n.copy(o.g.position).setY(o.g.position.y-.045),_s.set(0,0,0),I(.005,.009));let m=o.g.position.distanceTo(this.C);if(o.tied&&m>vs.snap&&(o.tied=!1,i.say("heart-snap"),s.play("flesh_cut",{p:c,vol:1.1,rate:.8}),this.gore.spray(c.clone().lerp(this.C,.5),this.O,36,.6,3.4,.9,.008),i.haptic(o.i,1,120)),o.trig||(o.trig0=!1),o.trig&&!o.trig0&&x.grip>.4)this.crush(o),o=null;else if(x.grip<.35||x.gone){let S=o.g,y=[];for(let M=0;M<14;M++)y.push(ge().multiplyScalar(.034));this.gore.loose({g:S,feel:y,at:new P(0,.03,0),v:i.kin[o.i].v.clone().multiplyScalar(1.3),w:ge().multiplyScalar(4),t:0,drip:0,keep:!0,heart:!0}),this.loose=S,this.looseT=0,this.now=null,i.say("heart-dropped"),o=null}}}if(this.loose)if(this.looseT+=e,this.looseT>12||!this.loose.parent)this.loose=null;else{let x=de(1-this.looseT/12);this.loose.scale.set(1+u*.08*x,1-u*.05*x,1+u*.1*x),o||(l=.7*x,c=this.loose.position)}this.k>0&&!o&&this.heal<0&&this.age>vs.close&&this.mend(),!o&&this.k>0&&this.heal<0&&Math.random()<e*9&&this.gore.drop(this.C,_s.copy(this.O).multiplyScalar(.3),I(.004,.008)),this.heal>=0&&(this.heal+=e*this.rate,this.k=1-Ze(0,vs.heal,this.heal),Bt(this.C,xe,.8,.8,0),Math.random()<e*40&&a.flame(this.C.clone().addScaledVector(ge(),.04),_s.copy(this.O).multiplyScalar(.3).add($n.set(0,.5,0)).clone(),I(.02,.035),.28,xe,1,.4),Math.random()<e*24&&a.smoke(this.C.clone(),.03,1,new se(.9,.92,.95),.4,.1),this.heal>=vs.heal&&(this.heal=-1,this.k=0,i.say("heart-whole"),a.outflow(this.C,.05,xe,26,1.4,.008,.5),i.fx.shocks.add("flash",this.C,vt,.1,.5,.3)));let f=i.avatar.uni.uHole.value;if(f.w=this.R*this.k,this.glow=this.heal>=0?1:0,i.avatar.uni.uHoleG.value=this.glow,this.frame(),this.bowl.visible=this.k>.02,this.bowl.visible){W0.copy(this.M).multiply(new Fe().makeTranslation(this.at.x,this.at.y,this.at.z)).multiply(new Fe().makeScale(this.k,this.k,.3+.7*this.k)).multiply(new Fe().makeTranslation(-this.at.x,-this.at.y,-this.at.z));for(let x of[this.bowl,...this.bowl.children])x.matrix.copy(x===this.bowl?vS:W0),x.matrixWorldNeedsUpdate=!0}let p=this.now?.state==="out"&&this.now.tied;this.strings.forEach((x,g)=>{if(x.visible=p,!p)return;let m=$n.set((g-1.5)*.014,.012*Math.sin(g*2),-0).add(_s.set(this.at.x,this.at.y,this.at.z+.03)).applyMatrix4(this.M).clone(),v=new P((g-1.5)*.011,.036-.01*(g%2),0).applyQuaternion(this.now.g.quaternion).add(this.now.g.position),S=v.sub(m),y=S.length(),M=x.userData.r*ht(1.15,.45,de(y/vs.snap));x.position.copy(m),x.quaternion.setFromUnitVectors(Oh,S.divideScalar(y)),x.scale.set(M,y,M)}),s.loop("heart_beat",l,c)}crush(e){let t=this.P,{sound:n,parts:i,shocks:s}=t.fx,a=e.g.position.clone();this.gore.bin({g:e.g,keep:!0}),this.now=null,t.say("heart-crushed"),n.play("heart_rip",{p:a,vol:1.6,rate:1.25,from:.38}),n.play("thump",{p:a,vol:1}),t.haptic(e.i,1,320);for(let[o,l,c]of[[Oh,60,4.5],[this.O,50,5],[ge(),40,3]])this.gore.spray(a,o,l,.8,c,1.1,.011);i.smoke(a,.06,12,new se(.42,.01,.02),2,.3),s.add("flash",a,xe,.15,1.1,.22),t.fx.freeze=Math.max(t.fx.freeze,.05);for(let o=0;o<6;o++){let l=new Gi;l.tube([0,1,2,3].map(h=>({p:new P(Math.sin(h+o)*.006,(h-1.5)*.009,Math.cos(h*2+o)*.005),r:.009*Math.sin((h+.7)/4.4*3.14),T:0,c:o%3?xr:ya})),7,0,1);let c=this.gore.pair(l.geo());c.position.copy(a),this.gore.loose({g:c,feel:[new P(0,.015,0),new P(0,-.015,0),new P(.01,0,0),new P(-.01,0,.01)],at:new P,v:ge().multiplyScalar(I(.8,2.4)).add(new P(0,1.4,0)),w:ge().multiplyScalar(8),t:30,drip:9})}}},yS=[0,1].map(r=>new Mt().setFromEuler(new Bn(-1.2,0,r?.5:-.5)));var Ma=[{id:"gojo",name:"Gojo",line:"Blue, Red, Purple, Infinite Void",col:"#58b4ff"},{id:"sukuna",name:"Sukuna",line:"Dismantle, Cleave, Flame Arrow",col:"#ff4a3c"}],Mf=1.5,Bh=1.02,X0=1200,zh=class{constructor(e,t){this.pick=t,this.on=!1,this.over=-1,this.now="gojo",this.block=[!1,!1];let n=this.c=document.createElement("canvas");n.width=X0,n.height=Math.round(X0*Bh/Mf),this.g=n.getContext("2d"),this.t=new li(n),this.t.colorSpace=Lt,this.t.anisotropy=4,this.m=new Oe(new vn(Mf,Bh),new Wt({map:this.t,transparent:!0,depthTest:!1,side:yt})),this.m.renderOrder=40,this.m.visible=!1,e.add(this.m),this.dot=new Oe(new ns(.014,20),new Wt({color:16766073,depthTest:!1,transparent:!0})),this.dot.renderOrder=41,this.dot.visible=!1,e.add(this.dot),this.pics=Ma.map(i=>{let s=new Image;return s.onload=()=>this.draw(),s.src=`assets/pic_${i.id}.jpg`,s})}draw(){let{g:e,c:t}=this,n=t.width,i=t.height;e.clearRect(0,0,n,i),e.fillStyle="#17202bf2",e.beginPath(),e.roundRect(0,0,n,i,44),e.fill(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#f3f7fb",e.font="bold 58px sans-serif",e.fillText("Choose your character",n/2,66),Ma.forEach((s,a)=>{let o=40+a*(n/2-20),l=126,c=n/2-60,h=i-166,u=this.now===s.id;e.save(),e.beginPath(),e.roundRect(o,l,c,h,28),e.clip(),e.fillStyle="#0c131c",e.fillRect(o,l,c,h);let d=this.pics[a];if(d.complete&&d.naturalWidth){let f=Math.max(c/d.naturalWidth,h/d.naturalHeight),p=d.naturalWidth*f;e.drawImage(d,o+(c-p)/2,l,p,d.naturalHeight*f)}e.fillStyle="#0c131cd9",e.fillRect(o,l+h-142,c,142),e.restore(),e.lineWidth=this.over===a?12:6,e.strokeStyle=this.over===a?"#ffd479":s.col,e.beginPath(),e.roundRect(o,l,c,h,28),e.stroke(),e.fillStyle="#fff",e.font="bold 60px sans-serif",e.fillText(s.name+(u?" (you)":""),o+c/2,l+h-94),e.font="32px sans-serif",e.fillStyle="#d5dfe8",e.fillText(s.line,o+c/2,l+h-38)}),this.t.needsUpdate=!0}show(e,t,n){this.on=e,this.m.visible=e,this.dot.visible=!1,this.over=-1,this.block=[!0,!0],this.touching=!0,e&&(this.m.position.copy(t).addScaledVector(n,1.25),this.m.position.y=t.y-.08,this.m.rotation.set(0,Math.atan2(t.x-this.m.position.x,t.z-this.m.position.z),0),this.m.updateMatrixWorld(!0),this.draw())}input(e,t){if(this.on){let n=-1,i=null,s=!1;e.forEach((a,o)=>{let l=this.m.matrixWorld.clone().invert(),c=t[o].clone().applyMatrix4(l),h=new P(0,-1,0).applyQuaternion(a.q).transformDirection(l),u=null,d=!1;if(Math.abs(c.z)<.05?(u=c,d=!0):h.z*c.z<0&&(u=c.clone().addScaledVector(h,-c.z/h.z)),!u||Math.abs(u.x)>Mf/2||Math.abs(u.y)>Bh/2)return;let f=u.y<Bh/2-.15?u.x<0?0:1:-1;s||(n=f,i=u),f>=0&&(a.trigger>.5&&!this.block[o]||d&&!this.touching)&&(s=!0,n=f),this.touching=d}),n!==this.over&&(this.over=n,this.draw()),this.dot.visible=!!i,i&&(this.dot.position.copy(i).setZ(.004).applyMatrix4(this.m.matrixWorld),this.dot.quaternion.copy(this.m.quaternion)),e.forEach((a,o)=>{this.block[o]=a.trigger>.3||a.grip>.3}),s&&n>=0&&(this.show(!1),this.block=[!0,!0],this.pick(Ma[n].id)),e.forEach(a=>{a.trigger=a.grip=0});return}e.forEach((n,i)=>{this.block[i]&&(n.trigger<.3&&n.grip<.3&&(this.block[i]=!1),n.trigger=n.grip=0)})}};var ys=r=>document.getElementById(r),on=new rh({antialias:!0,stencil:!0,powerPreference:"high-performance"});on.setPixelRatio(Math.min(devicePixelRatio,2));on.setSize(innerWidth,innerHeight);on.xr.enabled=!0;on.xr.setReferenceSpaceType("local-floor");on.xr.setFoveation(.6);ys("stage").appendChild(on.domElement);var Xt=new qa,Jt=new pn(55,innerWidth/innerHeight,.04,900),Ve=new Et;Xt.add(Ve);Ve.position.set(0,0,4.2);addEventListener("resize",()=>{on.xr.isPresenting||(Jt.aspect=innerWidth/innerHeight,Jt.updateProjectionMatrix(),on.setSize(innerWidth,innerHeight))});var wa=s0(Xt);wa.blobs[2].set(0,0,1,0);var Z0=r0(Xt),Ct={parts:new mh(Xt),arcs:new gh(Xt),shocks:new vh(Xt),sound:new Mh,shade:new yh(Xt),scars:new _h(Xt),freeze:0},fi=new pa(Xt,new P(0,0,-.8)),ni,ba=[fi];function J0(r){r.onLand=(e,t)=>{t>4&&(Ct.parts.smoke(e,.1,2,new se(.6,.53,.4),1.2,.3),Ct.parts.chips(e,.3,4,2,1.2),Ct.sound.play("dummy_land",{p:e,vol:de(t/12,.2,.9),rate:.85+Math.random()*.35,gap:.09}))},r.wallT=0,r.onWall=(e,t,n)=>{if(it.uTime.value-r.wallT<.25)return;r.wallT=it.uTime.value;let i=new P(t==="x"?1:0,0,t==="z"?1:0),s=new se(.6,.85,1);Ct.shocks.add("ring",e,s,.2,1+n*.13,.6,i),Ct.shocks.add("ring",e,s,.1,.6+n*.07,.4,i),Ct.sound.play("dummy_hit",{p:e,vol:de(n/18,.4,1.3),rate:.75})},r.onGone=()=>{Ct.parts.smoke(r.center,.3,14,new se(.8,.84,.9),2.5,.6),Ct.parts.outflow(r.center,.3,new se(.4,.7,1),50,2.5,.01,1)},r.onReturn=()=>{let e=l=>{Ct.parts.smoke(l,.3,10,new se(.85,.87,.9),2.2,.55),Ct.shocks.add("disc",l,new se(.7,.85,1),.2,1.8,.4)};e(r.center);let t=Je.flat,n=zt.head.p,i=Pt-2,s=r.side,a=de(n.x+t.x*4.8-t.z*s,-i,i),o=de(n.z+t.z*4.8+t.x*s,-i,i);r.place(a,o,Math.atan2(n.x-a,n.z-o)),e(new P(a,.9,o)),Ct.sound.play("dummy_grab",{p:new P(a,1,o),rate:.7})}}J0(fi);var Ta=[null,null],Zo=[null,null];for(let r=0;r<2;r++){let e=on.xr.getControllerGrip(r);Ve.add(e),e.addEventListener("connected",t=>{let n=t.data.handedness==="left"?0:1;t.data.gripSpace&&(Ta[n]=t.data,Zo[n]=e)}),e.addEventListener("disconnected",()=>{let t=Zo.indexOf(e);t>=0&&(Ta[t]=null,Zo[t]=null)})}var q0=()=>({p:new P,q:new Mt,local:new P,grip:0,trigger:0,face:0,face2:0,pose:"open",charge:0}),zt={head:{p:new P,q:new Mt},hands:[q0(),q0()]},Sf=!1,Y0=!1,Hh=-1,bf=0;function MS(r){let e=on.xr.getCamera();Ve.updateMatrixWorld(!0),Jt.getWorldPosition(zt.head.p),Jt.getWorldQuaternion(zt.head.q),zt.hands.forEach((h,u)=>{let d=Ta[u],f=Zo[u];if(d&&f&&f.visible){f.matrixWorld.decompose(h.p,h.q,wS),h.q.multiply(bS),h.local.copy(Ve.worldToLocal(Dn.copy(h.p)));let p=d.gamepad?d.gamepad.buttons:[];h.trigger=p[0]?p[0].value:0,h.grip=p[1]?p[1].value:0,h.face=p[4]?p[4].value:0,h.face2=p[5]?p[5].value:0,h.stick=p[3]?p[3].value:0}else h.trigger=h.grip=h.face=h.face2=h.stick=0,SS(h,u,r)});let t=zt.hands.some(h=>h.stick>.5);t&&!Y0&&_r.show(!_r.on,zt.head.p,Je.flat),Y0=t,_r.input(zt.hands,$t.tip);let n=h=>{let u=Ta[h]?.gamepad?.axes;return u?u.length>3?[u[2],u[3]]:[u[0]||0,u[1]||0]:[0,0]},[i,s]=n(0),[a]=n(1),o=Math.hypot(i,s);if(o>.15){Dn.set(0,0,-1).applyQuaternion(zt.head.q);let h=Math.atan2(-Dn.x,-Dn.z),u=3.4*Ze(.15,1,o)/o*r;Ve.position.x+=(i*Math.cos(h)+s*Math.sin(h))*u,Ve.position.z+=(-i*Math.sin(h)+s*Math.cos(h))*u}if(Math.abs(a)>.65&&!Sf){Sf=!0;let h=-Math.sign(a)*Math.PI/6;Ve.position.sub(zt.head.p).applyAxisAngle(Af,h).add(zt.head.p),Ve.position.y=0,Ve.rotation.y+=h}else Math.abs(a)<.35&&(Sf=!1);let l=Pt-.4,c=zt.head.p;if(Ve.position.x+=de(c.x,-l,l)-c.x,Ve.position.z+=de(c.z,-l,l)-c.z,Hh>=0&&Hh<2.5){Hh+=r;let h=zt.head.p.y;h>.6&&h<2.4&&h>bf&&(bf=h,$t.fit(h))}}function SS(r,e,t){Dn.set(0,0,-1).applyQuaternion(zt.head.q);let n=Math.atan2(-Dn.x,-Dn.z),i=e?1:-1;r.p.lerp(Vh.set(i*.27,-.82*$t.scale,-.05).applyAxisAngle(Af,n).add(zt.head.p),mt(10,t)),r.q.slerp(Wh.setFromEuler(new Bn(-.1,n,i*.12,"YXZ")),mt(10,t)),r.local.copy(Ve.worldToLocal(wf.copy(r.p)))}var bS=new Mt().setFromAxisAngle(new P(1,0,0),.75),Dn=new P,Vh=new P,wf=new P,wS=new P,Wh=new Mt,Af=new P(0,1,0),Z={act:null,t:0,keep:"open",yaw:0,orbit:{a:.62,e:.16,d:4.1},keys:{},look:new P(0,1.3,2.6)},TS=(r,e)=>{let t=r.clone().normalize().negate(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize().negate(),i=new P().crossVectors(t,n);return new Mt().setFromRotationMatrix(new Fe().makeBasis(i,t,n))},ES={aimF:r=>[[r*.13,1.47,-.6],[r*-.03,.02,-1],[r*-.3,1,0]],flickA:r=>[[r*.34,1.42,-.36],[r*.95,.2,-.5],[r*-.1,1,0]],flickB:r=>[[r*.02,1.4,-.6],[r*-.55,.02,-1],[r*-.1,1,0]],xA:r=>[[r*.24,1.42,-.4],[r*.25,1,-.2],[r*-1,.2,0]],xB:r=>[[r*-.1,1.42,-.46-r*.03],[r*-.62,.8,-.12],[r*-.8,-.6,0]],fireF:r=>[[r*.1,1.34,-.44],[r*-.15,.1,-1],[r*-.3,1,0]],apart:r=>[[r*.3,1.32,-.4],[r*-.1,.4,-1],[r*-.2,1,0]],clap:r=>[[r*.075,1.34,-.46],[0,.4,-1],[r*-.2,1,0]],bowF:r=>[[r*.06,1.45,-.68],[0,.02,-1],[r*-.3,1,0]],bowR:r=>[[r*.1,1.45,-.12],[r*-.1,.02,-1],[r*-.3,1,0]],yank:r=>[[r*.3,1.62,-.16],[r*.1,.5,-1],[r*-.6,.8,0]],chestA:r=>[[r*.1,1.36,-.42],[r*-.35,.02,1],[r*-.2,1,0]],chestB:r=>[[r*.012,1.375,-.165],[r*-.35,-.05,1],[r*-.2,1,0]],chestC:r=>[[r*.1,1.42,-.5],[r*-.5,.55,-.6],[r*-.8,.1,.3]],shrineF:r=>[[r*.055,1.34,-.38],[0,1,-.18],[r*-.2,.1,1]],worldA:r=>[[r*.46,1.72,-.3],[r*.5,.75,-.5],[r*-.6,.6,0]],worldB:r=>[[r*-.26,1.06,-.5],[r*-.8,-.15,-.6],[r*-.2,.9,-.2]],sign:r=>[[r*.1,1.38,-.36],[0,1,-.12],[r*-.25,.1,1]],over:r=>[[r*(Z.job[2]||0),1.62-(Z.lower||0)*.5,-.62],[0,-.1,-1],[r*-1,.3,0]],pray:r=>[[r*.045,1.3,-.34],[0,1,-.25],[0,.25,1]],swipeF:r=>[[r*.12,1.55,-.74],[r*.1,.3,-1],[r*-1,.1,0]],palmUp:r=>[[r*.15,1.52,-.6],[0,1,.12],[r*-1,0,0]],palmOut:r=>[[r*.15,1.4,-.64],[0,1,-.15],[r*-1,0,0]],pushIn:r=>[[r*.14,1.28,-.26],[0,1,-.2],[r*-1,0,0]],palmBack:r=>[[r*.24,1.3,-.1],[0,1,-.15],[r*-1,0,0]],gripAt:r=>[[r*.16,1.44,-.46],[0,.3,-1],[r*-.6,.8,0]],guard:r=>[[r*.17,1.36,-.2],[0,.1,-1],[r*-.3,1,0]],jab:r=>[[r*.05,1.42,-.7],[0,0,-1],[r*-.9,.4,0]],swipeA:r=>[[r*-.24,1.45,-.46],[0,.5,-1],[r*-1,.1,0]],swipeB:r=>[[r*.62,1.5,-.36],[r*.5,.4,-1],[r*-1,.1,0]],rest:r=>[[r*.3,.86,-.1],[r*.05,-1,-.12],[r*-.1,0,-1]],show:r=>[[r*.24,1.38,-.42],[0,.92,-.4],[r*-1,.1,0]],aim:r=>[[r*.16,1.42,-.52],[r*-.05,.22,-1],[0,1,.2]],cupL:r=>[[r*.17,1.25,-.4],[r*-.25,.1,-1],[0,1,0]],wind:r=>[[r*.34,1.52,.02],[r*.1,.9,-.2],[r*-1,.2,0]],thrown:r=>[[r*.12,1.42,-.68],[0,.05,-1],[r*-.6,.8,0]]};function AS(r){let e=Z.t+=r,t=Z.keys,n=new P((t.d?1:0)-(t.a?1:0),0,(t.s?1:0)-(t.w?1:0));if(n.lengthSq()){n.normalize().applyAxisAngle(Af,Z.orbit.a),Ve.position.addScaledVector(n,2.6*r);let M=Pt-.5;Ve.position.x=de(Ve.position.x,-M,M),Ve.position.z=de(Ve.position.z,-M,M)}let i=Q0.has(Z.act)?ni:fi,s=Je.blues.find(M=>M.on&&M.state==="hang"),a=Z.act==="saw"?Vh.set(Ve.position.x,0,Ve.position.z-1):s&&Z.act==="nuke"?s.p:i.state==="down"&&Z.act!=="blue"?Vh.set(Ve.position.x-Math.sin(Z.yaw),0,Ve.position.z-Math.cos(Z.yaw)):i.center,o=Math.atan2(-(a.x-Ve.position.x),-(a.z-Ve.position.z));Z.yaw+=Math.atan2(Math.sin(o-Z.yaw),Math.cos(o-Z.yaw))*mt(5,r),Ve.rotation.y=Z.yaw,Ve.updateMatrixWorld(!0),zt.head.p.set(Math.sin(e*.8)*.008,1.735+Math.sin(e*1.6)*.005,0).applyMatrix4(Ve.matrixWorld),zt.head.q.setFromEuler(new Bn(-.03+Math.sin(e*.6)*.02,Z.yaw,0,"YXZ"));let l=["rest","rest"],c=[[0,0],[0,0]],h=[null,null],u=9,d=0,f=e-Z.mark,p=Je.blues.find(M=>M.on),x=M=>Je.log.some(b=>b.e===M&&b.t>=Z.from),g=M=>{Z.phase!==M&&(Z.phase=M,Z.mark=e)};if(Z.act==="blue")x("blue-made")?(l[0]=f<.5?"cupL":"rest",l[1]=f<.75?"cupL":f<1.25?"wind":f<1.75?"thrown":"rest",c[1]=f>.45&&f<1.36?[1,0]:[0,0],u=f>.3&&f<.6?20:f>1.25&&f<1.7?17:9,f>.3&&f<.75&&p&&p.state!=="fly"&&(h[1]=p.p),f>2.4&&(Z.act=null)):(l[0]=l[1]="cupL",d=Ze(.3,.6,e),Z.mark=e,e>5&&(Z.act=null));else if(Z.act==="maxblue")if(!x("max-blue-ready"))l[0]=l[1]="cupL",d=Ze(.3,.6,e),Z.mark=e,e>9&&(Z.act=null);else if(!x("max-blue-pushed"))l[0]=l[1]=f<.3?"pushIn":"palmOut",u=f<.3?14:13,f>2&&(Z.act=null);else if(!x("max-blue-armed"))l[0]=l[1]="cupL",d=1,g("feed"),Z.mark=e,e>22&&(Z.act=null);else{let M=f;l[1]=M<.9?"swipeA":M<1.6?"swipeB":"rest",u=M<.9?3.5:10,M>3&&(Z.act=null)}else if(Z.act==="red"||Z.act==="maxred")x("red-burst")?Z.act==="red"?(l[1]="aim",c[1]=[0,1],f>.8&&(Z.act=null)):(l[1]="palmOut",c[1]=f<.25?[0,1]:[0,0],(x("max-red-burst")?(Z.end??=e,e-Z.end>.9):f>5)&&(Z.act=null)):(l[1]="aim",c[1]=[0,1],Z.mark=e,e>6&&(Z.act=null));else if(Z.act==="purple")x("purple-ready")?(l[1]="aim",c[1]=x("purple-shot")?[0,1]:[0,f>1.8?1:0],x("purple-shot")&&(Z.end??=e,e-Z.end>1.2)&&(Z.act=null)):(l[0]=l[1]="pray",c[0]=c[1]=[0,1],Z.mark=e,e>8&&(Z.act=null));else if(Z.act==="nuke")if(x("max-blue-pushed"))x("max-blue-armed")?x("blue-hangs")?e-Z.m2<1.2?l[1]="rest":x("red-burst")?(l[1]="palmUp",c[1]=e-Z.m3<.2?[0,1]:[0,0],(x("hollow-purple-nuke")?(Z.end??=e,e-Z.end>2.5):e-Z.m3>6)&&(Z.act=null)):(l[1]="aim",c[1]=[0,1],Z.m3=e):(l[1]=f<.9?"swipeA":f<1.6?"swipeF":"rest",u=f<.9?3.5:10,Z.m2=e,f>6&&(Z.act=null)):(l[0]=l[1]="cupL",d=1,Z.mark=e,e>22&&(Z.act=null));else{let M=x("max-blue-ready");l[0]=l[1]=M?f<.3?"pushIn":"palmOut":"cupL",d=M?0:Ze(.3,.6,e),u=13,M||(Z.mark=e),e>9&&(Z.act=null)}else if(Z.act==="punch"){let M=e%.8,b=Math.floor(e/.8)%2?0:1;l[0]=l[1]="guard",M>.35&&M<.62&&(l[b]="jab",u=19),c[0]=c[1]=[1,1],e>2.4&&(Z.act=null)}else if(Z.act==="black"){let M=fi.center,b=Math.hypot(M.x-Ve.position.x,M.z-Ve.position.z);l[0]=l[1]="guard",c[0]=c[1]=[1,1],Z.phase!=="hit"&&b>.74?(Ve.position.x+=(M.x-Ve.position.x)/b*3*r,Ve.position.z+=(M.z-Ve.position.z)/b*3*r,Z.mark=e,e>9&&(Z.act=null)):(Z.phase!=="hit"&&(Z.phase="hit"),Je.sure=!0,f>.3&&f<.85&&(l[1]="jab",u=19,f<.5&&!x("ce-punch")&&(h[1]=M)),f>1.7&&(Z.act=null,Je.sure=!1))}else if(Z.act==="saw"){let[M,b,_]=Z.job,w=cn.at,C=M?1:-1,T=w.x-C*_-Ve.position.x,A=w.z+(e<1?1.25:b)-Ve.position.z,N=Math.hypot(T,A),D=Math.min(N,2.6*r);N>.001&&(Ve.position.x+=T/N*D,Ve.position.z+=A/N*D),(N>.03||e<1.05)&&!Z.phase?(Z.mark=e,cn.arms[M].cut||(l[M]="over"),e>9&&(Z.act=null)):(Z.phase="in",!cn.arms[M].cut&&f<2.2?(u=6,l[M]="over",Z.lower=de((f-.5)/.8)):(Z.end??=e,e-Z.end>.5&&(Z.act=null)))}else if(Z.act==="palm"){let M=fi.center,b=Math.hypot(M.x-Ve.position.x,M.z-Ve.position.z);Z.phase!=="hit"&&b>.62?(Ve.position.x+=(M.x-Ve.position.x)/b*2.6*r,Ve.position.z+=(M.z-Ve.position.z)/b*2.6*r,Z.mark=e,(fi.state!=="stand"||e>9)&&(Z.act=null)):x("palm-launch")?(l[1]="palmOut",Z.end??=e,e-Z.end>.8&&(Z.act=null)):(Z.phase="hit",l[0]="palmOut",h[0]=fi.p[3],fi.pin&&(h[0]=null),fi.pin&&(l[0]="gripAt"),c[0]=f>.45?[1,0]:[0,0],l[1]="palmBack",f>.8&&(f-.8)%.75>.4&&(h[1]=fi.p[15],l[1]="palmOut",u=16),f>6&&(Z.act=null))}else if(Z.act==="barrage")l[1]="aimF",c[1]=[0,1],e>3&&(Z.act=null);else if(Z.act==="cleave")l[1]=e<.75?"flickA":"flickB",c[1]=[0,e<1.05?1:0],u=e<.75?9:26,e>1.5&&(Z.act=null);else if(Z.act==="xslash")l[0]=l[1]=e<.6?"xA":"xB",c[0]=c[1]=[1,0],u=e<.6?9:20,e>1.5&&(Z.act=null);else if(Z.act==="rip"){let M=ni.p[0],b=Math.hypot(M.x-Ve.position.x,M.z-Ve.position.z);Z.phase!=="hit"&&b>.55?(Ve.position.x+=(M.x-Ve.position.x)/b*2.8*r,Ve.position.z+=(M.z-Ve.position.z)/b*2.8*r,Z.mark=e,(ni.state!=="stand"||e>9)&&(Z.act=null)):(Z.phase="hit",l[1]="gripAt",c[1]=[f>.6?1:0,0],f<.85?h[1]=M:(l[1]="yank",u=5),f>2.6&&(Z.act=null))}else if(Z.act==="world")l[1]=e<.7?"worldA":"worldB",c[1]=[e<1.5?1:0,0],u=e<.7?9:17,e>1.8&&(Z.act=null);else if(Z.act==="shrine")l[0]=l[1]=e<2.6?"shrineF":"rest",c[0]=c[1]=[0,e<2.6?1:0],u=7,e>3&&(Z.act=null);else if(Z.act==="heart")c[1]=[1,0],l[1]=e<.55?"chestA":e<1.25?"chestB":"chestC",u=e<.55?9:e<1.25?12:9,e>4.6&&(c[1]=[1,1]),e>5.4&&(Z.act=null);else if(Z.act==="arrow")if(!x("fire-lit"))l[1]="fireF",l[0]="clap",c[1]=[0,1],e>.5&&(h[0]=$t.tip[1]),c[0]=[e>.95?1:0,0],Z.mark=e,e>4&&(Z.act=null);else if(!x("fire-smash-2"))l[0]=l[1]=f%.7<.38?"apart":"clap",u=15,c[1]=[0,1],c[0]=[1,0],Z.m2=e,f>5&&(Z.act=null);else{let M=e-Z.m2;l[1]="bowF",l[0]=M<.35?"clap":"bowR",u=7,c[1]=[0,1],c[0]=[M<1.5?1:0,0],M>3.2&&(Z.act=null)}else Z.keep!=="open"&&(l[0]=l[1]="show",c[0]=c[1]={point:[1,0],two:[0,1],fist:[1,1]}[Z.keep]);Je.who==="gojo"&&!Z.act&&Je.domain.casting&&(l[1]="sign"),zt.hands.forEach((M,b)=>{let _=b?1:-1,[w,C,T]=ES[l[b]](_);if(Dn.set(...w),d){let A=e*9.5+(b?0:Math.PI);Dn.set(Math.cos(A)*.13*d+_*.13*(1-d),1.25+Math.sin(A)*.13*d,-.42+_*.02)}h[b]&&(Ve.worldToLocal(Dn.copy(h[b])),Z.act==="blue"&&(Dn.x+=.05),Dn.z+=.03),M.local.lerp(Dn,d?mt(30,r):mt(u,r)),M.p.copy(M.local).applyMatrix4(Ve.matrixWorld),Wh.copy(Ve.quaternion).multiply(TS(new P(...C),new P(...T))),M.q.slerp(Wh,mt(u*1.2,r)),[M.grip,M.trigger]=c[b]});let m=Z.orbit;Z.look.lerp(Dn.set(Ve.position.x,1.25,Ve.position.z).add(Vh.copy(i.center).setY(1.1).sub(Dn).multiplyScalar(.4).clampLength(0,2)),mt(4,r));let v=Je.purple.nukes[0]?.p||Z.act==="nuke"&&Je.blues.find(M=>M.on&&M.state==="hang")?.p;Z.wide=ht(Z.wide||0,v?1:0,mt(3,r));let S=m.a;if(v&&(Z.far=v.clone()),Z.wide>.01&&Z.far){let M=Math.atan2(Ve.position.x-Z.far.x,Ve.position.z-Z.far.z)+.42;S=m.a+Math.atan2(Math.sin(M-m.a),Math.cos(M-m.a))*Z.wide}let y=Math.max(1,1.25/Jt.aspect)*(1+Z.wide*.75);Jt.position.set(Math.sin(S)*Math.cos(m.e),Math.sin(m.e),Math.cos(S)*Math.cos(m.e)).multiplyScalar(m.d*y).add(Z.look),Jt.position.y=Math.max(.25,Jt.position.y),Jt.lookAt(Z.look)}var Q0=new Set(["barrage","cleave","xslash","rip","arrow","shrine","heart","world"]),$o={},vr,_r,$t,Je,cn,Tf=0,Ko=new P;function K0(r){let e=de((r-Tf)/1e3,.001,.05);Tf=r,it.uTime.value+=e,n0();let t=on.xr.isPresenting;t?MS(e):AS(e),Jt.getWorldPosition(Ko),t&&Ko.copy(zt.head.p),t?Ct.sound.listen(zt.head.p,zt.head.q):Ct.sound.listen(Jt.getWorldPosition(wf),Jt.getWorldQuaternion(Wh)),cn.input(zt.hands,Je.ce),Je.update(e,zt.hands,zt.head,Ve),$t.update(e,zt,Je.out,Ko),cn.update(e);let n=e*(Ct.freeze>0?.06:1);Ct.freeze-=e;for(let a of ba)a.update(n,zt.head.p);if(vr.update(e,Ko,Je.flat),Ct.parts.update(n),Ct.arcs.update(e,Ko),Ct.shocks.update(e),Ct.scars.update(e),Ct.shade.update(e,Jt.getWorldPosition(wf)),t){let a=Je.shrine.on||Je.domain.on?1:.6;a!==Ct.fov&&on.xr.setFoveation(Ct.fov=a)}wa.blobs[0].set($t.hips.x,$t.hips.z,.55,.5);let i=fi.center;wa.blobs[1].set(i.x,i.z,.5+i.y*.22,de(.62-i.y*.16,0,.6));let s=ni.center;wa.blobs[3].set(s.x,s.z,.42+s.y*.2,ni.gone?0:de(.62-s.y*.16,0,.6)),window.game?.blind||on.render(Xt,Jt)}function Ef(r){if(r===Je.who)return;let e=$o[r],t=$t;t.visible(!1),$t=e.avatar,$t.fit(t.eyeH||1.735),$t.lastHips=new P(0,99,0),$t.yaw=t.yaw,$t.visible(!0),$t.showHead(!on.xr.isPresenting),Je.become(r,$t),cn.use(e.body),cn.common.uTone.value.copy($t.uni.uTone.value),window.game.avatar=$t,Z.act=null,_r.now=r,j0(r);let n=$t.hips.copy(zt.head.p).setY(1),{shocks:i,parts:s}=Ct,a=Je.tone;i.add("disc",n,a,.3,4,.6),i.add("flash",n,a,.4,2.4,.4),s.outflow(n,.4,a,70,3,.012,.8),Ct.sound.play("ce_on",{p:n,vol:.8,rate:r==="sukuna"?.7:1.1}),vr.hint("Playing as "+Ma.find(o=>o.id===r).name)}function j0(r){Z0.who(r),document.body.dataset.who=r,ys("who").textContent="Character: "+Ma.find(e=>e.id===r).name,document.querySelectorAll("[data-pick]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.pick===r))}function $0(r){$t.showHead(!r),document.body.classList.toggle("xr",r),r?(Ve.add(Jt),Ve.rotation.set(0,0,0),Ve.position.set(0,0,4.2),Jt.position.set(0,0,0),Jt.quaternion.identity(),Hh=0,bf=0):(Xt.add(Jt),$t.fit(1.735),Jt.fov=55,Jt.aspect=innerWidth/innerHeight,Jt.updateProjectionMatrix(),on.setSize(innerWidth,innerHeight)),_r.show(!1);for(let e of ba)e.reset();cn.whole(),r&&setTimeout(()=>vr.hint("Click a stick to change character"),1500),Je.domain.stop(),Je.shrine.stop(),Je.heart.clear(),Je.ce&&Je.setCE(!1)}var Sa=null;async function eg(){if(Ct.sound.start(),Sa){Sa.end();return}try{let r=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"],optionalFeatures:["bounded-floor"]});Sa=r,r.addEventListener("end",()=>{Sa=null,Ta.fill(null),Zo.fill(null),$0(!1)}),await on.xr.setSession(r),$0(!0)}catch(r){console.error(r),Sa&&Sa.end(),ys("note").textContent="VR did not start. Check that the headset is awake and VR is allowed for this site, then press Enter VR again."}}async function RS(){let r=ys("vr");navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)?(r.disabled=!1,r.onclick=eg):(r.textContent="No headset here",ys("note").textContent="Open this page in your headset\u2019s browser to play in VR. You can try the powers here first.")}function Rf(r){if(Ct.sound.start(),r==="energy"){Je.setCE(!Je.ce);return}if(r==="void"){if(Je.who!=="gojo"||Z.act)return;Je.setCE(!0),Je.domain.press(zt.hands);return}if(r==="heal"){Je.ce||Je.setCE(!0),cn.arms.forEach(e=>cn.regrow(e));return}if(r==="rapid"){Je.ce||Je.setCE(!0),cn.rapid()||vr.hint("Nothing to heal");return}if(r==="saw"&&!Z.act){let e=(Z.nth=(Z.nth||0)+1)%3;Z.job=[[1,.55,.17],[0,.14,.19],[1,-.04,.2]][(e+2)%3],cn.arms[Z.job[0]].cut&&(Z.job[0]=1-Z.job[0]),Z.lower=0}if(["point","two","fist"].includes(r))Z.keep=Z.keep===r?"open":r;else{if(Z.act||Q0.has(r)&&Je.who!=="sukuna")return;r==="rip"&&(ni.dead||ni.state!=="stand")&&ni.reset(),Z.keep="open",Z.act=r,Z.t=0,Z.mark=0,Z.phase=null,Z.end=void 0,Z.from=Je.clock+.001,r!=="palm"&&r!=="saw"&&r!=="rip"&&r!=="heart"&&Je.setCE(!0)}document.querySelectorAll("[data-act]").forEach(e=>e.blur())}document.querySelectorAll("[data-act]").forEach(r=>r.addEventListener("click",()=>Rf(r.dataset.act)));addEventListener("keydown",r=>{let e=r.key.toLowerCase();Z.keys[e]=!0,!r.repeat&&{q:1,e:1}[e]&&Rf(e==="q"?"blue":"red")});addEventListener("keyup",r=>{Z.keys[r.key.toLowerCase()]=!1});var Gh=ys("pick");ys("who").onclick=()=>{Ct.sound.start(),Gh.showModal()};Gh.addEventListener("click",r=>{let e=r.target.closest("[data-pick]");e&&Ef(e.dataset.pick),(e||r.target===Gh||r.target.id==="shut")&&Gh.close()});var jo=on.domElement,Jo=new Map,Qo=0;jo.addEventListener("pointerdown",r=>{Jo.set(r.pointerId,[r.clientX,r.clientY]),jo.setPointerCapture(r.pointerId),Qo=0});jo.addEventListener("pointermove",r=>{let e=Jo.get(r.pointerId);if(!e)return;let t=r.clientX-e[0],n=r.clientY-e[1];e[0]=r.clientX,e[1]=r.clientY;let i=Z.orbit;if(Jo.size===1)i.a-=t*.006,i.e=de(i.e+n*.005,-.1,1.2);else{let[s,a]=[...Jo.values()],o=Math.hypot(s[0]-a[0],s[1]-a[1]);Qo&&(i.d=de(i.d*Qo/o,1.2,9)),Qo=o}});for(let r of["pointerup","pointercancel"])jo.addEventListener(r,e=>{Jo.delete(e.pointerId),Qo=0});jo.addEventListener("wheel",r=>{r.preventDefault(),Z.orbit.d=de(Z.orbit.d*Math.exp(r.deltaY*.001),1.2,9)},{passive:!1});Promise.all([fa.load(Xt,"gojo",{frame:!0}),fa.load(Xt,"sukuna"),fa.load(Xt,"gojo",{wounds:!0})]).then(([r,e,t])=>{$t=r,ni=new Ih(Xt,new P(2.4,0,-.3),t,Ct),J0(ni),ba.push(ni),vr=new Eh(Xt,ba),_r=new zh(Xt,Ef),Je=new Th(Xt,Ct,ba,$t,wa,vr),Je.sukuna=new Lh(Xt,Je),Je.haptic=(i,s,a)=>{let o=Ta[i]?.gamepad,l=o?.hapticActuators?.[0];try{l?.pulse&&l.pulse(de(s),a)}catch{}},cn=new Ch(Xt,$t,Ct,Je.haptic,i=>vr.hint(i)),Je.gore=cn,cn.common.uTone.value.copy(r.uni.uTone.value),ni.attach(cn),$o.gojo={avatar:r,body:cn.me},$o.sukuna={avatar:e,body:cn.body(e)},e.visible(!1),Je.domain=new Ph(Xt,Je,[wa.out,Z0,$t.mirrorG,cn.sawG,...cn.splats.map(i=>i.m),Ct.scars.g2=new Et]),Ct.scars.g2.add(Ct.scars.m),Xt.add(Ct.scars.g2),Je.shrine=new Uh(Xt,Je,Je.domain.hide),Je.heart=new kh(Xt,Je,$o.sukuna.body),Je.shrine.ready.then(()=>{let i=()=>Je.shrine.tex.forEach(s=>s.image&&on.initTexture(s));return jc.onLoad=i,i(),on.compileAsync(Xt,Jt)}).catch(()=>{}),Xt.add(Jt),zt.hands.forEach((i,s)=>i.local.set(s?.3:-.3,.9,-.1)),ys("load").remove(),on.setAnimationLoop(K0),RS(),j0("gojo");let n=0;window.game={step:(i=1,s=1/60)=>{for(on.setAnimationLoop(null);i--;)n||=Tf,n+=s*1e3,K0(n)},avatar:$t,powers:Je,gore:cn,dummy:fi,doll:ni,foes:ba,menu:_r,become:Ef,cast:$o,pose:zt,rig:Ve,sim:Z,camera:Jt,renderer:on,scene:Xt,fx:Ct,act:Rf,enterVR:eg,TUNE:ot,RED:xe}}).catch(r=>{console.error(r),ys("load").textContent="The game files did not load. Refresh the page to try again."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
