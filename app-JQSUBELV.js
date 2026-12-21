(()=>{var pu=0,Ic=1,Bu=2;var Sa=1,gu=2,Mr=3,As=0,tn=1,Jn=2,Si=0,Lr=1,si=2,Qc=3,Uc=4,Nf=5;var Ci=100,Pu=101,Du=102,mu=103,Hu=104,vu=200,Ca=201,wu=202,bu=203,zc=204,Nr=205,xu=206,Eu=207,Xu=208,Ru=209,Tu=210,yu=211,Fu=212,Mu=213,Lu=214,$o=0,ef=1,tf=2,Hr=3,nf=4,sf=5,rf=6,af=7,Vc=0,Nu=1,Su=2,Ai=0,kc=1,Jc=2,Zc=3,jc=4,Oc=5,Gc=6,Yc=7;var Kc=300,Us=301,Sr=302,Sf=303,Cf=304,of=1e3,ui=1001,ff=1002,un=1003,Cu=1004;var Ia=1005;var Wt=1006,If=1007;var Ii=1008;var Cn=1009,Wc=1010,qc=1011,Cr=1012,Qf=1013,ri=1014,ai=1015,Jt=1016,Uf=1017,zf=1018,zs=1020,_c=35902,$c=35899,eh=1021,th=1022,oi=1023,Mi=1026,Qi=1027,Qa=1028,Vf=1029,ps=1030,kf=1031;var Jf=1033,Ua=33776,za=33777,Va=33778,ka=33779,Zf=35840,jf=35841,Of=35842,Gf=35843,Yf=36196,Kf=37492,Wf=37496,qf=37488,_f=37489,Ja=37490,$f=37491,e0=37808,t0=37809,n0=37810,i0=37811,s0=37812,r0=37813,a0=37814,o0=37815,f0=37816,c0=37817,h0=37818,l0=37819,u0=37820,d0=37821,A0=36492,p0=36494,B0=36495,g0=36283,P0=36284,Za=36285,D0=36286;var ma=2300,cf=2301,qo=2302,yc=2303,Fc=2400,Mc=2401,Lc=2402;var Iu=3200;var nh=0,Qu=1,Ui="",Nn="srgb",Ns="srgb-linear",Ha="linear",mt="srgb";var _o=7680;var Uu=519,zu=512,Vu=513,ku=514,ih=515,Ju=516,Zu=517,sh=518,rh=519,ju=35044,Bs=35048;var ah="300 es",zn=2e3,va=2001;function ig(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ou(){let i=wa("canvas");return i.style.display="block",i}var kl={},vr=null;function oh(...i){let e="THREE."+i.shift();vr?vr("log",e,...i):console.log(e,...i)}function Gu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=Gu(i);let e="THREE."+i.shift();if(vr)vr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Oe(...i){i=Gu(i);let e="THREE."+i.shift();if(vr)vr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Da(...i){let e=i.join(" ");e in kl||(kl[e]=!0,Ve(...i))}function Yu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ku={[$o]:$o,[tf]:rf,[nf]:nf,[Hr]:sf,[ef]:ef,[rf]:tf,[af]:af,[sf]:Hr},di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,hf=180/Math.PI;function ja(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function rg(i,e){return(i%e+e)%e}function fc(i,e,t){return(1-t)*i+t*e}function Wu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ag(i,e){if(e.constructor===Float32Array)return i;let t=fh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function og(i,e){if(e.constructor===Float32Array)return i;let t=fh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let f=n[s+0],c=n[s+1],h=n[s+2],l=n[s+3],d=r[a+0],B=r[a+1],p=r[a+2],g=r[a+3];if(l!==g||f!==d||c!==B||h!==p){let A=f*d+c*B+h*p+l*g;A<0&&(d=-d,B=-B,p=-p,g=-g,A=-A);let u=1-o;if(A<.9995){let D=Math.acos(A),x=Math.sin(D);u=Math.sin(u*D)/x,o=Math.sin(o*D)/x,f=f*u+d*o,c=c*u+B*o,h=h*u+p*o,l=l*u+g*o}else{f=f*u+d*o,c=c*u+B*o,h=h*u+p*o,l=l*u+g*o;let D=1/Math.sqrt(f*f+c*c+h*h+l*l);f*=D,c*=D,h*=D,l*=D}}e[t]=f,e[t+1]=c,e[t+2]=h,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],f=n[s+1],c=n[s+2],h=n[s+3],l=r[a],d=r[a+1],B=r[a+2],p=r[a+3];return e[t]=o*p+h*l+f*B-c*d,e[t+1]=f*p+h*d+c*l-o*B,e[t+2]=c*p+h*B+o*d-f*l,e[t+3]=h*p-o*l-f*d-c*B,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,f=Math.sin,c=o(n/2),h=o(s/2),l=o(r/2),d=f(n/2),B=f(s/2),p=f(r/2);switch(a){case"XYZ":this._x=d*h*l+c*B*p,this._y=c*B*l-d*h*p,this._z=c*h*p+d*B*l,this._w=c*h*l-d*B*p;break;case"YXZ":this._x=d*h*l+c*B*p,this._y=c*B*l-d*h*p,this._z=c*h*p-d*B*l,this._w=c*h*l+d*B*p;break;case"ZXY":this._x=d*h*l-c*B*p,this._y=c*B*l+d*h*p,this._z=c*h*p+d*B*l,this._w=c*h*l-d*B*p;break;case"ZYX":this._x=d*h*l-c*B*p,this._y=c*B*l+d*h*p,this._z=c*h*p-d*B*l,this._w=c*h*l+d*B*p;break;case"YZX":this._x=d*h*l+c*B*p,this._y=c*B*l+d*h*p,this._z=c*h*p-d*B*l,this._w=c*h*l-d*B*p;break;case"XZY":this._x=d*h*l-c*B*p,this._y=c*B*l-d*h*p,this._z=c*h*p+d*B*l,this._w=c*h*l+d*B*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],f=t[9],c=t[2],h=t[6],l=t[10],d=n+o+l;if(d>0){let B=.5/Math.sqrt(d+1);this._w=.25/B,this._x=(h-f)*B,this._y=(r-c)*B,this._z=(a-s)*B}else if(n>o&&n>l){let B=2*Math.sqrt(1+n-o-l);this._w=(h-f)/B,this._x=.25*B,this._y=(s+a)/B,this._z=(r+c)/B}else if(o>l){let B=2*Math.sqrt(1+o-n-l);this._w=(r-c)/B,this._x=(s+a)/B,this._y=.25*B,this._z=(f+h)/B}else{let B=2*Math.sqrt(1+l-n-o);this._w=(a-s)/B,this._x=(r+c)/B,this._y=(f+h)/B,this._z=.25*B}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,f=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*f,this._y=s*h+a*f+r*o-n*c,this._z=r*h+a*c+n*f-s*o,this._w=a*h-n*o-s*f-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let f=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);f=Math.sin(f*c)/h,t=Math.sin(t*c)/h,this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+r*t,this._w=this._w*f+a*t,this._onChangeCallback()}else this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+r*t,this._w=this._w*f+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,f=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),l=2*(r*n-a*t);return this.x=t+f*c+a*l-o*h,this.y=n+f*h+o*c-r*l,this.z=s+f*l+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,f=t.z;return this.x=s*f-r*o,this.y=r*a-n*f,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new C,Jl=new Vn,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,f,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,f,c)}set(e,t,n,s,r,a,o,f,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=f,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],f=n[6],c=n[1],h=n[4],l=n[7],d=n[2],B=n[5],p=n[8],g=s[0],A=s[3],u=s[6],D=s[1],x=s[4],m=s[7],b=s[2],w=s[5],P=s[8];return r[0]=a*g+o*D+f*b,r[3]=a*A+o*x+f*w,r[6]=a*u+o*m+f*P,r[1]=c*g+h*D+l*b,r[4]=c*A+h*x+l*w,r[7]=c*u+h*m+l*P,r[2]=d*g+B*D+p*b,r[5]=d*A+B*x+p*w,r[8]=d*u+B*m+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],f=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*f+s*r*c-s*a*f}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],f=e[6],c=e[7],h=e[8],l=h*a-o*c,d=o*f-h*r,B=c*r-a*f,p=t*l+n*d+s*B;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=l*g,e[1]=(s*c-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=d*g,e[4]=(h*t-s*f)*g,e[5]=(s*r-o*t)*g,e[6]=B*g,e[7]=(n*f-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let f=Math.cos(r),c=Math.sin(r);return this.set(n*f,n*c,-n*(f*a+c*o)+a+e,-s*c,s*f,-s*(-c*a+f*o)+o+t,0,0,1),this}scale(e,t){return Da("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(e,t)),this}rotate(e){return Da("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return Da("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hc=new Ze,Zl=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:e,whitePoint:n,transfer:Ha,toXYZ:Zl,fromXYZ:jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Zl,fromXYZ:jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var it=fg();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,lf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=wa("canvas")),or.width=e.width,or.height=e.height;let s=or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cg=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ja(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var hg=0,uc=new C,Xn=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=Wt,a=Ii,o=oi,f=Cn,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ja(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=f,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case of:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case ff:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case of:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case ff:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Kc;Xn.DEFAULT_ANISOTROPY=1;var Ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,f=e.elements,c=f[0],h=f[4],l=f[8],d=f[1],B=f[5],p=f[9],g=f[2],A=f[6],u=f[10];if(Math.abs(h-d)<.01&&Math.abs(l-g)<.01&&Math.abs(p-A)<.01){if(Math.abs(h+d)<.1&&Math.abs(l+g)<.1&&Math.abs(p+A)<.1&&Math.abs(c+B+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,m=(B+1)/2,b=(u+1)/2,w=(h+d)/4,P=(l+g)/4,E=(p+A)/4;return x>m&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=P/n):m>b?m<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(m),n=w/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=P/r,s=E/r),this.set(n,s,r,t),this}let D=Math.sqrt((A-p)*(A-p)+(l-g)*(l-g)+(d-h)*(d-h));return Math.abs(D)<.001&&(D=1),this.x=(A-p)/D,this.y=(l-g)/D,this.z=(d-h)/D,this.w=Math.acos((c+B+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uf=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends uf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var df=class extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,f,c,h,l,d,B,p,g,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,f,c,h,l,d,B,p,g,A)}set(e,t,n,s,r,a,o,f,c,h,l,d,B,p,g,A){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=f,u[2]=c,u[6]=h,u[10]=l,u[14]=d,u[3]=B,u[7]=p,u[11]=g,u[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),f=Math.cos(s),c=Math.sin(s),h=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){let d=a*h,B=a*l,p=o*h,g=o*l;t[0]=f*h,t[4]=-f*l,t[8]=c,t[1]=B+p*c,t[5]=d-g*c,t[9]=-o*f,t[2]=g-d*c,t[6]=p+B*c,t[10]=a*f}else if(e.order==="YXZ"){let d=f*h,B=f*l,p=c*h,g=c*l;t[0]=d+g*o,t[4]=p*o-B,t[8]=a*c,t[1]=a*l,t[5]=a*h,t[9]=-o,t[2]=B*o-p,t[6]=g+d*o,t[10]=a*f}else if(e.order==="ZXY"){let d=f*h,B=f*l,p=c*h,g=c*l;t[0]=d-g*o,t[4]=-a*l,t[8]=p+B*o,t[1]=B+p*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*f}else if(e.order==="ZYX"){let d=a*h,B=a*l,p=o*h,g=o*l;t[0]=f*h,t[4]=p*c-B,t[8]=d*c+g,t[1]=f*l,t[5]=g*c+d,t[9]=B*c-p,t[2]=-c,t[6]=o*f,t[10]=a*f}else if(e.order==="YZX"){let d=a*f,B=a*c,p=o*f,g=o*c;t[0]=f*h,t[4]=g-d*l,t[8]=p*l+B,t[1]=l,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=B*l+p,t[10]=d-g*l}else if(e.order==="XZY"){let d=a*f,B=a*c,p=o*f,g=o*c;t[0]=f*h,t[4]=-l,t[8]=c*h,t[1]=d*l+g,t[5]=a*h,t[9]=B*l-p,t[2]=p*l-B,t[6]=o*h,t[10]=g*l+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lg,e,ug)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),es.crossVectors(n,Mn),es.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),es.crossVectors(n,Mn)),es.normalize(),Xo.crossVectors(Mn,es),s[0]=es.x,s[4]=Xo.x,s[8]=Mn.x,s[1]=es.y,s[5]=Xo.y,s[9]=Mn.y,s[2]=es.z,s[6]=Xo.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],f=n[8],c=n[12],h=n[1],l=n[5],d=n[9],B=n[13],p=n[2],g=n[6],A=n[10],u=n[14],D=n[3],x=n[7],m=n[11],b=n[15],w=s[0],P=s[4],E=s[8],M=s[12],T=s[1],L=s[5],H=s[9],N=s[13],S=s[2],V=s[6],K=s[10],O=s[14],oe=s[3],z=s[7],ee=s[11],ce=s[15];return r[0]=a*w+o*T+f*S+c*oe,r[4]=a*P+o*L+f*V+c*z,r[8]=a*E+o*H+f*K+c*ee,r[12]=a*M+o*N+f*O+c*ce,r[1]=h*w+l*T+d*S+B*oe,r[5]=h*P+l*L+d*V+B*z,r[9]=h*E+l*H+d*K+B*ee,r[13]=h*M+l*N+d*O+B*ce,r[2]=p*w+g*T+A*S+u*oe,r[6]=p*P+g*L+A*V+u*z,r[10]=p*E+g*H+A*K+u*ee,r[14]=p*M+g*N+A*O+u*ce,r[3]=D*w+x*T+m*S+b*oe,r[7]=D*P+x*L+m*V+b*z,r[11]=D*E+x*H+m*K+b*ee,r[15]=D*M+x*N+m*O+b*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],f=e[9],c=e[13],h=e[2],l=e[6],d=e[10],B=e[14],p=e[3],g=e[7],A=e[11],u=e[15],D=f*B-c*d,x=o*B-c*l,m=o*d-f*l,b=a*B-c*h,w=a*d-f*h,P=a*l-o*h;return t*(g*D-A*x+u*m)-n*(p*D-A*b+u*w)+s*(p*x-g*b+u*P)-r*(p*m-g*w+A*P)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],f=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*f)+s*(r*c-a*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],f=e[6],c=e[7],h=e[8],l=e[9],d=e[10],B=e[11],p=e[12],g=e[13],A=e[14],u=e[15],D=t*o-n*a,x=t*f-s*a,m=t*c-r*a,b=n*f-s*o,w=n*c-r*o,P=s*c-r*f,E=h*g-l*p,M=h*A-d*p,T=h*u-B*p,L=l*A-d*g,H=l*u-B*g,N=d*u-B*A,S=D*N-x*H+m*L+b*T-w*M+P*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/S;return e[0]=(o*N-f*H+c*L)*V,e[1]=(s*H-n*N-r*L)*V,e[2]=(g*P-A*w+u*b)*V,e[3]=(d*w-l*P-B*b)*V,e[4]=(f*T-a*N-c*M)*V,e[5]=(t*N-s*T+r*M)*V,e[6]=(A*m-p*P-u*x)*V,e[7]=(h*P-d*m+B*x)*V,e[8]=(a*H-o*T+c*E)*V,e[9]=(n*T-t*H-r*E)*V,e[10]=(p*w-g*m+u*D)*V,e[11]=(l*m-h*w-B*D)*V,e[12]=(o*M-a*L-f*E)*V,e[13]=(t*L-n*M+s*E)*V,e[14]=(g*x-p*b-A*D)*V,e[15]=(h*b-l*x+d*D)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,f=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*f,c*f+s*o,0,c*o+s*f,h*o+n,h*f-s*a,0,c*f-s*o,h*f+s*a,r*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,f=t._w,c=r+r,h=a+a,l=o+o,d=r*c,B=r*h,p=r*l,g=a*h,A=a*l,u=o*l,D=f*c,x=f*h,m=f*l,b=n.x,w=n.y,P=n.z;return s[0]=(1-(g+u))*b,s[1]=(B+m)*b,s[2]=(p-x)*b,s[3]=0,s[4]=(B-m)*w,s[5]=(1-(d+u))*w,s[6]=(A+D)*w,s[7]=0,s[8]=(p+x)*P,s[9]=(A-D)*P,s[10]=(1-(d+g))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),f=fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,l=1/f;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=l,qn.elements[9]*=l,qn.elements[10]*=l,t.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=f,this}makePerspective(e,t,n,s,r,a,o=zn,f=!1){let c=this.elements,h=2*r/(t-e),l=2*r/(n-s),d=(t+e)/(t-e),B=(n+s)/(n-s),p,g;if(f)p=r/(a-r),g=a*r/(a-r);else if(o===zn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===va)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=l,c[9]=B,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn,f=!1){let c=this.elements,h=2/(t-e),l=2/(n-s),d=-(t+e)/(t-e),B=-(n+s)/(n-s),p,g;if(f)p=1/(a-r),g=a/(a-r);else if(o===zn)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===va)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=l,c[9]=0,c[13]=B,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new C,qn=new dt,lg=new C(0,0,0),ug=new C(1,1,1),es=new C,Xo=new C,Mn=new C,Ol=new dt,Gl=new Vn,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],f=s[1],c=s[5],h=s[9],l=s[2],d=s[6],B=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,B),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,B),this._z=Math.atan2(f,c)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-l,B),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-$e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(d,B),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(o,B));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,B),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ol.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ol,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dg=0,Yl=new C,cr=new Vn,Ei=new dt,Ro=new C,Aa=new C,Ag=new C,pg=new Vn,Kl=new C(1,0,0),Wl=new C(0,1,0),ql=new C(0,0,1),_l={type:"added"},Bg={type:"removed"},hr={type:"childadded",child:null},dc={type:"childremoved",child:null},Rn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new kn,n=new Vn,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ze}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(Kl,e)}rotateY(e){return this.rotateOnAxis(Wl,e)}rotateZ(e){return this.rotateOnAxis(ql,e)}translateOnAxis(e,t){return Yl.copy(e).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kl,e)}translateY(e){return this.translateOnAxis(Wl,e)}translateZ(e){return this.translateOnAxis(ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ro.copy(e):Ro.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Aa,Ro,this.up):Ei.lookAt(Ro,Aa,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Ei),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_l),hr.child=e,this.dispatchEvent(hr),hr.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bg),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_l),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,Ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let c=0,h=f.length;c<h;c++){let l=f[c];r(e.shapes,l)}else r(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,c=this.material.length;f<c;f++)o.push(r(e.materials,this.material[f]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];s.animations.push(r(e.animations,f))}}if(t){let o=a(e.geometries),f=a(e.materials),c=a(e.textures),h=a(e.images),l=a(e.shapes),d=a(e.skeletons),B=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),f.length>0&&(n.materials=f),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),l.length>0&&(n.shapes=l),d.length>0&&(n.skeletons=d),B.length>0&&(n.animations=B),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let f=[];for(let c in o){let h=o[c];delete h.metadata,f.push(h)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rn.DEFAULT_UP=new C(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,f=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let A=t.getJointPose(g,n),u=this._getHandJoint(c,g);A!==null&&(u.matrix.fromArray(A.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=A.radius),u.visible=A!==null}let h=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],d=h.position.distanceTo(l.position),B=.02,p=.005;c.inputState.pinching&&d>B+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=B-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return o!==null&&(o.visible=s!==null),f!==null&&(f.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},To={h:0,s:0,l:0};function Ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=rg(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ac(a,r,e+1/3),this.g=Ac(a,r,e),this.b=Ac(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return it.workingToColorSpace(mn.copy(this),e),Math.round($e(mn.r*255,0,255))*65536+Math.round($e(mn.g*255,0,255))*256+Math.round($e(mn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),f,c,h=(o+a)/2;if(o===a)f=0,c=0;else{let l=a-o;switch(c=h<=.5?l/(a+o):l/(2-a-o),a){case n:f=(s-r)/l+(s<r?6:0);break;case s:f=(r-n)/l+2;break;case r:f=(n-s)/l+4;break}f/=6}return e.h=f,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Nn){it.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(To);let n=fc(ts.h,To.h,t),s=fc(ts.s,To.s,t),r=fc(ts.l,To.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new We;We.NAMES=qu;var Ss=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new C,Xi=new C,pc=new C,Ri=new C,lr=new C,ur=new C,$l=new C,Bc=new C,gc=new C,Pc=new C,Dc=new Ft,mc=new Ft,Hc=new Ft,rs=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Xi.subVectors(n,t),pc.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(Xi),f=_n.dot(pc),c=Xi.dot(Xi),h=Xi.dot(pc),l=a*c-o*o;if(l===0)return r.set(0,0,0),null;let d=1/l,B=(c*f-o*h)*d,p=(a*h-o*f)*d;return r.set(1-B-p,p,B)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,f){return this.getBarycoord(e,t,n,s,Ri)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,Ri.x),f.addScaledVector(a,Ri.y),f.addScaledVector(o,Ri.z),f)}static getInterpolatedAttribute(e,t,n,s,r,a){return Dc.setScalar(0),mc.setScalar(0),Hc.setScalar(0),Dc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,n),Hc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Dc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(Hc,r.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Xi.subVectors(e,t),_n.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),_n.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,n),ur.subVectors(r,n),Bc.subVectors(e,n);let f=lr.dot(Bc),c=ur.dot(Bc);if(f<=0&&c<=0)return t.copy(n);gc.subVectors(e,s);let h=lr.dot(gc),l=ur.dot(gc);if(h>=0&&l<=h)return t.copy(s);let d=f*l-h*c;if(d<=0&&f>=0&&h<=0&&f-h>0)return a=f/(f-h),t.copy(n).addScaledVector(lr,a);Pc.subVectors(e,r);let B=lr.dot(Pc),p=ur.dot(Pc);if(p>=0&&B<=p)return t.copy(r);let g=B*c-f*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ur,o);let A=h*p-B*l;if(A<=0&&l-h>=0&&B-p>=0)return $l.subVectors(r,s),o=(l-h)/(l-h+(B-p)),t.copy(s).addScaledVector($l,o);let u=1/(A+g+d);return a=g*u,o=d*u,t.copy(n).addScaledVector(lr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},as=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),Fo.subVectors(this.max,pa),dr.subVectors(e.a,pa),Ar.subVectors(e.b,pa),pr.subVectors(e.c,pa),ns.subVectors(Ar,dr),is.subVectors(pr,Ar),ys.subVectors(dr,pr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-ys.z,ys.y,ns.z,0,-ns.x,is.z,0,-is.x,ys.z,0,-ys.x,-ns.y,ns.x,0,-is.y,is.x,0,-ys.y,ys.x,0];return!vc(t,dr,Ar,pr,Fo)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,dr,Ar,pr,Fo))?!1:(Mo.crossVectors(ns,is),t=[Mo.x,Mo.y,Mo.z],vc(t,dr,Ar,pr,Fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new C,new C,new C,new C,new C,new C,new C,new C],$n=new C,yo=new as,dr=new C,Ar=new C,pr=new C,ns=new C,is=new C,ys=new C,pa=new C,Fo=new C,Mo=new C,Fs=new C;function vc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fs.fromArray(i,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),f=e.dot(Fs),c=t.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(f,c,h),Math.min(f,c,h))>o)return!1}return!0}var Kt=new C,Lo=new ke,Pg=0,_e=class extends di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ju,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?fh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ag(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):og(e,this.array)}};var Ea=class extends _e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xa=class extends _e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends _e{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dg=new as,Ba=new C,wc=new C,os=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ba.subVectors(e,this.center);let t=Ba.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ba,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ba.copy(e.center).add(wc)),this.expandByPoint(Ba.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mg=0,Un=new dt,bc=new Rn,Br=new C,Ln=new as,ga=new as,ln=new C,Et=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ig(e)?Xa:Ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Ln.min,ga.min),Ln.expandByPoint(ln),ln.addVectors(Ln.max,ga.max),Ln.expandByPoint(ln)):(Ln.expandByPoint(ga.min),Ln.expandByPoint(ga.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],f=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),f&&(Br.fromBufferAttribute(e,c),ln.add(Br)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],f=[],c=new Uint8Array(n.count);for(let M=0;M<n.count;M++)o[M]=new C,f[M]=new C;let h=new C,l=new C,d=new C,B=new ke,p=new ke,g=new ke,A=new C,u=new C;function D(M,T,L){c[M]=c[T]=c[L]=1,h.fromBufferAttribute(n,M),l.fromBufferAttribute(n,T),d.fromBufferAttribute(n,L),B.fromBufferAttribute(r,M),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,L),l.sub(h),d.sub(h),p.sub(B),g.sub(B);let H=1/(p.x*g.y-g.x*p.y);isFinite(H)&&(A.copy(l).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(H),u.copy(d).multiplyScalar(p.x).addScaledVector(l,-g.x).multiplyScalar(H),o[M].add(A),o[T].add(A),o[L].add(A),f[M].add(u),f[T].add(u),f[L].add(u))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let M=0,T=x.length;M<T;++M){let L=x[M],H=L.start,N=L.count;for(let S=H,V=H+N;S<V;S+=3)D(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let m=new C,b=new C,w=new C,P=new C;function E(M){w.fromBufferAttribute(s,M),P.copy(w);let T=o[M];m.copy(T),m.sub(w.multiplyScalar(w.dot(T))).normalize(),b.crossVectors(P,T);let H=b.dot(f[M])<0?-1:1;a.setXYZW(M,m.x,m.y,m.z,H)}for(let M=0,T=n.count;M<T;++M)c[M]&&E(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,B=n.count;d<B;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,f=new C,c=new C,h=new C,l=new C;if(e)for(let d=0,B=e.count;d<B;d+=3){let p=e.getX(d+0),g=e.getX(d+1),A=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,A),h.subVectors(a,r),l.subVectors(s,r),h.cross(l),o.fromBufferAttribute(n,p),f.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),o.add(h),f.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,f.x,f.y,f.z),n.setXYZ(A,c.x,c.y,c.z)}else for(let d=0,B=t.count;d<B;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),l.subVectors(s,r),h.cross(l),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,f){let c=o.array,h=o.itemSize,l=o.normalized,d=new c.constructor(f.length*h),B=0,p=0;for(let g=0,A=f.length;g<A;g++){o.isInterleavedBufferAttribute?B=f[g]*o.data.stride+o.offset:B=f[g]*h;for(let u=0;u<h;u++)d[p++]=c[B++]}return new _e(d,h,l)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let f=s[o],c=e(f,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let f=[],c=r[o];for(let h=0,l=c.length;h<l;h++){let d=c[h],B=e(d,n);f.push(B)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,f=a.length;o<f;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let c in f)f[c]!==void 0&&(e[c]=f[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let c=n[f];e.data.attributes[f]=c.toJSON(e.data)}let s={},r=!1;for(let f in this.morphAttributes){let c=this.morphAttributes[f],h=[];for(let l=0,d=c.length;l<d;l++){let B=c[l];h.push(B.toJSON(e.data))}h.length>0&&(s[f]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],l=r[c];for(let d=0,B=l.length;d<B;d++)h.push(l[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let l=a[c];this.addGroup(l.start,l.count,l.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xc=new C,Hg=new C,vg=new Ze,ei=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xc.subVectors(n,t).cross(Hg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vg.getNormalMatrix(e),s=this.coplanarPoint(xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wg=0,Li=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=ja(),this.name="",this.type="Material",this.blending=Lr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Nr,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let f=r[o];delete f.metadata,a.push(f)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new C,Ec=new C,No=new C,So=new C,xr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),So.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot(No),o=So.dot(this.direction),f=-So.dot(No),c=So.lengthSq(),h=Math.abs(1-a*a),l,d,B,p;if(h>0)if(l=a*f-o,d=a*o-f,p=r*h,l>=0)if(d>=-p)if(d<=p){let g=1/h;l*=g,d*=g,B=l*(l+a*d+2*o)+d*(a*l+d+2*f)+c}else d=r,l=Math.max(0,-(a*d+o)),B=-l*l+d*(d+2*f)+c;else d=-r,l=Math.max(0,-(a*d+o)),B=-l*l+d*(d+2*f)+c;else d<=-p?(l=Math.max(0,-(-a*r+o)),d=l>0?-r:Math.min(Math.max(-r,-f),r),B=-l*l+d*(d+2*f)+c):d<=p?(l=0,d=Math.min(Math.max(-r,-f),r),B=d*(d+2*f)+c):(l=Math.max(0,-(a*r+o)),d=l>0?r:Math.min(Math.max(-r,-f),r),B=-l*l+d*(d+2*f)+c);else d=a>0?-r:r,l=Math.max(0,-(a*d+o)),B=-l*l+d*(d+2*f)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Ec).addScaledVector(No,d),B}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,f=n+a;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,f,c=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),l>=0?(o=(e.min.z-d.z)*l,f=(e.max.z-d.z)*l):(o=(e.max.z-d.z)*l,f=(e.min.z-d.z)*l),n>f||o>s)||((o>n||n!==n)&&(n=o),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,f=o.x,c=o.y,h=o.z,l=e.x-a.x,d=e.y-a.y,B=e.z-a.z,p=t.x-a.x,g=t.y-a.y,A=t.z-a.z,u=n.x-a.x,D=n.y-a.y,x=n.z-a.z,m=Math.abs(f),b=Math.abs(c),w=Math.abs(h),P,E,M,T,L,H,N,S,V,K,O,oe;if(m>=b&&m>=w?(M=f,H=l,V=p,oe=u,f>=0?(P=c,E=h,T=d,L=B,N=g,S=A,K=D,O=x):(P=h,E=c,T=B,L=d,N=A,S=g,K=x,O=D)):b>=w?(M=c,H=d,V=g,oe=D,c>=0?(P=h,E=f,T=B,L=l,N=A,S=p,K=x,O=u):(P=f,E=h,T=l,L=B,N=p,S=A,K=u,O=x)):(M=h,H=B,V=A,oe=x,h>=0?(P=f,E=c,T=l,L=d,N=p,S=g,K=u,O=D):(P=c,E=f,T=d,L=l,N=g,S=p,K=D,O=u)),M===0)return null;let z=P/M,ee=E/M,ce=1/M,ge=T-z*H,Le=L-ee*H,te=N-z*V,se=S-ee*V,ue=K-z*oe,Xe=O-ee*oe,He=ue*se-Xe*te,Ne=ge*Xe-Le*ue,Rt=te*Le-se*ge;if(s){if(He<0||Ne<0||Rt<0)return null}else if((He<0||Ne<0||Rt<0)&&(He>0||Ne>0||Rt>0))return null;let Se=He+Ne+Rt;if(Se===0)return null;let rt=ce*(He*H+Ne*V+Rt*oe);return(Se>0?rt<0:rt>0)?null:this.at(rt/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Er=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eu=new dt,Ms=new xr,Co=new os,tu=new C,Io=new C,Qo=new C,Uo=new C,Xc=new C,zo=new C,nu=new C,Vo=new C,kt=class extends Rn{constructor(e=new Et,t=new Er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){zo.set(0,0,0);for(let f=0,c=r.length;f<c;f++){let h=o[f],l=r[f];h!==0&&(Xc.fromBufferAttribute(l,e),a?zo.addScaledVector(Xc,h):zo.addScaledVector(Xc.sub(t),h))}t.add(zo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(Co.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Co,tu)===null||Ms.origin.distanceToSquared(tu)>(e.far-e.near)**2))&&(eu.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(eu),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,f=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,l=r.attributes.normal,d=r.groups,B=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let A=d[p],u=a[A.materialIndex],D=Math.max(A.start,B.start),x=Math.min(o.count,Math.min(A.start+A.count,B.start+B.count));for(let m=D,b=x;m<b;m+=3){let w=o.getX(m),P=o.getX(m+1),E=o.getX(m+2);s=ko(this,u,e,n,c,h,l,w,P,E),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let p=Math.max(0,B.start),g=Math.min(o.count,B.start+B.count);for(let A=p,u=g;A<u;A+=3){let D=o.getX(A),x=o.getX(A+1),m=o.getX(A+2);s=ko(this,a,e,n,c,h,l,D,x,m),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let A=d[p],u=a[A.materialIndex],D=Math.max(A.start,B.start),x=Math.min(f.count,Math.min(A.start+A.count,B.start+B.count));for(let m=D,b=x;m<b;m+=3){let w=m,P=m+1,E=m+2;s=ko(this,u,e,n,c,h,l,w,P,E),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let p=Math.max(0,B.start),g=Math.min(f.count,B.start+B.count);for(let A=p,u=g;A<u;A+=3){let D=A,x=A+1,m=A+2;s=ko(this,a,e,n,c,h,l,D,x,m),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}}};function bg(i,e,t,n,s,r,a,o){let f;if(e.side===tn?f=n.intersectTriangle(a,r,s,!0,o):f=n.intersectTriangle(s,r,a,e.side===As,o),f===null)return null;Vo.copy(o),Vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:i}}function ko(i,e,t,n,s,r,a,o,f,c){i.getVertexPosition(o,Io),i.getVertexPosition(f,Qo),i.getVertexPosition(c,Uo);let h=bg(i,e,t,n,Io,Qo,Uo,nu);if(h){let l=new C;rs.getBarycoord(nu,Io,Qo,Uo,l),s&&(h.uv=rs.getInterpolatedAttribute(s,o,f,c,l,new ke)),r&&(h.uv1=rs.getInterpolatedAttribute(r,o,f,c,l,new ke)),a&&(h.normal=rs.getInterpolatedAttribute(a,o,f,c,l,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:f,c,normal:new C,materialIndex:0};rs.getNormal(Io,Qo,Uo,d.normal),h.face=d,h.barycoord=l}return h}var Xr=class extends Xn{constructor(e=null,t=1,n=1,s,r,a,o,f,c=un,h=un,l,d){super(null,a,o,f,c,h,s,r,l,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class extends _e{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ls=new os,xg=new ke(.5,.5),Jo=new C,Cs=class{constructor(e=new ei,t=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],f=r[2],c=r[3],h=r[4],l=r[5],d=r[6],B=r[7],p=r[8],g=r[9],A=r[10],u=r[11],D=r[12],x=r[13],m=r[14],b=r[15];if(s[0].setComponents(c-a,B-h,u-p,b-D).normalize(),s[1].setComponents(c+a,B+h,u+p,b+D).normalize(),s[2].setComponents(c+o,B+l,u+g,b+x).normalize(),s[3].setComponents(c-o,B-l,u-g,b-x).normalize(),n)s[4].setComponents(f,d,A,m).normalize(),s[5].setComponents(c-f,B-d,u-A,b-m).normalize();else if(s[4].setComponents(c-f,B-d,u-A,b-m).normalize(),t===zn)s[5].setComponents(c+f,B+d,u+A,b+m).normalize();else if(t===va)s[5].setComponents(f,d,A,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=xg.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jo.x=s.normal.x>0?e.max.x:e.min.x,Jo.y=s.normal.y>0?e.max.y:e.min.y,Jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new dt,Af=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(iu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var pf=class extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bf=new C,gf=new C,su=new dt,Pa=new xr,Zo=new os,Rc=new C,ru=new C,Rr=class extends Rn{constructor(e=new Et,t=new pf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Bf.fromBufferAttribute(t,s-1),gf.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Bf.distanceTo(gf);e.setAttribute("lineDistance",new vt(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;su.copy(s).invert(),Pa.copy(e.ray).applyMatrix4(su);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let B=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=B,A=p-1;g<A;g+=c){let u=h.getX(g),D=h.getX(g+1),x=jo(this,e,Pa,f,u,D,g);x&&t.push(x)}if(this.isLineLoop){let g=h.getX(p-1),A=h.getX(B),u=jo(this,e,Pa,f,g,A,p-1);u&&t.push(u)}}else{let B=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=B,A=p-1;g<A;g+=c){let u=jo(this,e,Pa,f,g,g+1,g);u&&t.push(u)}if(this.isLineLoop){let g=jo(this,e,Pa,f,p-1,B,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Bf.fromBufferAttribute(o,s),gf.fromBufferAttribute(o,r),t.distanceSqToSegment(Bf,gf,Rc,ru)>n)return;Rc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rc);if(!(c<e.near||c>e.far))return{distance:c,point:ru.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var au=new C,ou=new C,Is=class extends Rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)au.fromBufferAttribute(t,s),ou.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+au.distanceTo(ou);e.setAttribute("lineDistance",new vt(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pf=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fu=new dt,Nc=new xr,Oo=new os,Go=new C,ii=class extends Rn{constructor(e=new Et,t=new Pf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;fu.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(fu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=o*o,c=n.index,l=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),B=Math.min(c.count,a.start+a.count);for(let p=d,g=B;p<g;p++){let A=c.getX(p);Go.fromBufferAttribute(l,A),cu(Go,A,f,s,e,t,this)}}else{let d=Math.max(0,a.start),B=Math.min(l.count,a.start+a.count);for(let p=d,g=B;p<g;p++)Go.fromBufferAttribute(l,p),cu(Go,p,f,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cu(i,e,t,n,s,r,a){let o=Nc.distanceSqToPoint(i);if(o<t){let f=new C;Nc.closestPointToPoint(i,f),f.applyMatrix4(n);let c=s.ray.origin.distanceTo(f);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ra=class extends Xn{constructor(e=[],t=Us,n,s,r,a,o,f,c,h){super(e,t,n,s,r,a,o,f,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ni=class extends Xn{constructor(e,t,n=ri,s,r,a,o=un,f=un,c,h=Mi,l=1){if(h!==Mi&&h!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:l};super(d,s,r,a,o,f,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ta=class extends Ni{constructor(e,t=ri,n=Us,s,r,a=un,o=un,f,c=Mi){let h={width:e,height:e,depth:1},l=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,f,c),this.image=l,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ya=class extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tr=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let f=[],c=[],h=[],l=[],d=0,B=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(l,2));function p(g,A,u,D,x,m,b,w,P,E,M){let T=m/P,L=b/E,H=m/2,N=b/2,S=w/2,V=P+1,K=E+1,O=0,oe=0,z=new C;for(let ee=0;ee<K;ee++){let ce=ee*L-N;for(let ge=0;ge<V;ge++){let Le=ge*T-H;z[g]=Le*D,z[A]=ce*x,z[u]=S,c.push(z.x,z.y,z.z),z[g]=0,z[A]=0,z[u]=w>0?1:-1,h.push(z.x,z.y,z.z),l.push(ge/P),l.push(1-ee/E),O+=1}}for(let ee=0;ee<E;ee++)for(let ce=0;ce<P;ce++){let ge=d+ce+V*ee,Le=d+ce+V*(ee+1),te=d+(ce+1)+V*(ee+1),se=d+(ce+1)+V*ee;f.push(ge,Le,se),f.push(Le,te,se),oe+=6}o.addGroup(B,oe,M),B+=oe,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Df=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,f=r-1,c;for(;o<=f;)if(s=Math.floor(o+(f-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)f=s-1;else{f=s;break}if(s=f,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,B=(a-h)/d;return(s+B)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),f=t||(a.isVector2?new ke:new C);return f.copy(o).sub(a).normalize(),f}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],a=[],o=new C,f=new dt;for(let B=0;B<=e;B++){let p=B/e;s[B]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),l=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),l<=c&&(c=l,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let B=1;B<=e;B++){if(r[B]=r[B-1].clone(),a[B]=a[B-1].clone(),o.crossVectors(s[B-1],s[B]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos($e(s[B-1].dot(s[B]),-1,1));r[B].applyMatrix4(f.makeRotationAxis(o,p))}a[B].crossVectors(s[B],r[B])}if(t===!0){let B=Math.acos($e(r[0].dot(r[e]),-1,1));B/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(B=-B);for(let p=1;p<=e;p++)r[p].applyMatrix4(f.makeRotationAxis(s[p],B*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Eg(i,e){let t=1-i;return t*t*e}function Xg(i,e){return 2*(1-i)*i*e}function Rg(i,e){return i*i*e}function Tc(i,e,t,n){return Eg(i,e)+Xg(i,t)+Rg(i,n)}var Fa=class extends Df{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Tc(e,s.x,r.x,a.x),Tc(e,s.y,r.y,a.y),Tc(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var fs=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),f=Math.floor(s),c=o+1,h=f+1,l=e/o,d=t/f,B=[],p=[],g=[],A=[];for(let u=0;u<h;u++){let D=u*d-a;for(let x=0;x<c;x++){let m=x*l-r;p.push(m,-D,0),g.push(0,0,1),A.push(x/o),A.push(1-u/f)}}for(let u=0;u<f;u++)for(let D=0;D<o;D++){let x=D+c*u,m=D+c*(u+1),b=D+1+c*(u+1),w=D+1+c*u;B.push(x,m,w),B.push(m,b,w)}this.setIndex(B),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ma=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],f=[],c=[],h=[],l=e,d=(t-e)/s,B=new C,p=new ke;for(let g=0;g<=s;g++){for(let A=0;A<=n;A++){let u=r+A/n*a;B.x=l*Math.cos(u),B.y=l*Math.sin(u),f.push(B.x,B.y,B.z),c.push(0,0,1),p.x=(B.x/t+1)/2,p.y=(B.y/t+1)/2,h.push(p.x,p.y)}l+=d}for(let g=0;g<s;g++){let A=g*(n+1);for(let u=0;u<n;u++){let D=u+A,x=D,m=D+n+1,b=D+n+2,w=D+1;o.push(x,m,w),o.push(m,b,w)}}this.setIndex(o),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var cs=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let f=Math.min(a+o,Math.PI),c=0,h=[],l=new C,d=new C,B=[],p=[],g=[],A=[];for(let u=0;u<=n;u++){let D=[],x=u/n,m=a+x*o,b=e*Math.cos(m),w=Math.sqrt(e*e-b*b),P=0;u===0&&a===0?P=.5/t:u===n&&f===Math.PI&&(P=-.5/t);for(let E=0;E<=t;E++){let M=E/t,T=s+M*r;l.x=-w*Math.cos(T),l.y=b,l.z=w*Math.sin(T),p.push(l.x,l.y,l.z),d.copy(l).normalize(),g.push(d.x,d.y,d.z),A.push(M+P,1-x),D.push(c++)}h.push(D)}for(let u=0;u<n;u++)for(let D=0;D<t;D++){let x=h[u][D+1],m=h[u][D],b=h[u+1][D],w=h[u+1][D+1];(u!==0||a>0)&&B.push(x,m,w),(u!==n-1||f<Math.PI)&&B.push(m,b,w)}this.setIndex(B),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(hu(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var ks={clone:Vs,merge:Hn},yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,et=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=Fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=Tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mf=class extends et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Hf=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vf=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let f=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wf=class extends hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],f=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=e,o=2*t-n;break;case Lc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(f===void 0)switch(this.getSettings_().endingEnd){case Mc:a=e,f=2*n-t;break;case Lc:a=1,f=n+s[1]-s[0];break;default:a=e-1,f=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(f-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=e*o,c=f-o,h=this._offsetPrev,l=this._offsetNext,d=this._weightPrev,B=this._weightNext,p=(n-t)/(s-t),g=p*p,A=g*p,u=-d*A+2*d*g-d*p,D=(1+d)*A+(-1.5-2*d)*g+(-.5+d)*p+1,x=(-1-B)*A+(1.5+B)*g+.5*p,m=B*A-B*g;for(let b=0;b!==o;++b)r[b]=u*a[h+b]+D*a[c+b]+x*a[f+b]+m*a[l+b];return r}},bf=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=e*o,c=f-o,h=(n-t)/(s-t),l=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*l+a[f+d]*h;return r}},xf=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ef=class extends hs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=e*o,c=f-o,h=this.inTangents,l=this.outTangents;if(!h||!l){let p=(n-t)/(s-t),g=1-p;for(let A=0;A!==o;++A)r[A]=a[c+A]*g+a[f+A]*p;return r}let d=o*2,B=e-1;for(let p=0;p!==o;++p){let g=a[c+p],A=a[f+p],u=B*d+p*2,D=l[u],x=l[u+1],m=e*d+p*2,b=h[m],w=h[m+1],P=Lg(n,t,D,b,s);r[p]=_u(P,g,x,w,A)}return r}};function _u(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Lg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=_u(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let f=Mg(r,e,t,n,s);if(Math.abs(f)<1e-10)break;r=Math.max(0,Math.min(1,r-o/f))}return r}var Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gr(t,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gr(e.times,Array),values:gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Yo(e.settings)&&(n.settings={inTangents:gr(e.settings.inTangents,Array),outTangents:gr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ef(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case cf:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break;case yc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return cf;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Yo(this.settings)&&(lu(this.settings.inTangents,e),lu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Yo(this.settings)&&(uu(this.settings.inTangents,e),uu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let f=n[o];if(typeof f=="number"&&isNaN(f)){Oe("KeyframeTrack: Time is not a valid number.",this,o,f),e=!1;break}if(a!==null&&a>f){Oe("KeyframeTrack: Out of order keys.",this,o,f,a),e=!1;break}a=f}if(s!==void 0&&sg(s))for(let o=0,f=s.length;o!==f;++o){let c=s[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qo,r=e.length-1,a=1;for(let o=1;o<r;++o){let f=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)f=!0;else{let l=o*n,d=l-n,B=l+n;for(let p=0;p!==n;++p){let g=t[l+p];if(g!==t[d+p]||g!==t[B+p]){f=!0;break}}}if(f){if(o!==a){e[a]=e[o];let l=o*n,d=a*n;for(let B=0;B!==n;++B)t[d+B]=t[l+B]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,f=a*n,c=0;c!==n;++c)t[f+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=cf;var ls=class extends Sn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=ma;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Xf=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Xf.prototype.ValueTypeName="color";var Rf=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Rf.prototype.ValueTypeName="number";var Tf=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Vn.slerpFlat(r,0,a,c-o,a,c,f);return r}},La=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Tf(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Sn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ma;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};yf.prototype.ValueTypeName="vector";var Ff=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,f,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),f?f(h):h},this.setURLModifier=function(h){return f=h,this},this.addHandler=function(h,l){return c.push(h,l),this},this.removeHandler=function(h){let l=c.indexOf(h);return l!==-1&&c.splice(l,2),this},this.getHandler=function(h){for(let l=0,d=c.length;l<d;l+=2){let B=c[l],p=c[l+1];if(B.global&&(B.lastIndex=0),B.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$u=new Ff,Mf=class{constructor(e){this.manager=e!==void 0?e:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=new C,Wo=new Vn,li=new C,Qs=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ko,Wo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Wo,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ko,Wo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Wo,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ss=new C,du=new ke,Au=new ke,bn=class extends Qs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hf*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,du,Au),t.subVectors(Au,du)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let f=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/f,t-=a.offsetY*n/c,s*=a.width/f,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var yr=class extends Qs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,f=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,f=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ds=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Pr=-90,Dr=1,Fr=class extends Rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Pr,Dr,e,t);s.layers=this.layers,this.add(s);let r=new bn(Pr,Dr,e,t);r.layers=this.layers,this.add(r);let a=new bn(Pr,Dr,e,t);a.layers=this.layers,this.add(a);let o=new bn(Pr,Dr,e,t);o.layers=this.layers,this.add(o);let f=new bn(Pr,Dr,e,t);f.layers=this.layers,this.add(f);let c=new bn(Pr,Dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,f]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,f,c,h]=this.children,l=e.getRenderTarget(),d=e.getActiveCubeFace(),B=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(n,4,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(l,d,B),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Lf=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Na=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ng.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ng(){this._document.hidden===!1&&this.reset()}var hh="\\[\\]\\.:\\/",Sg=new RegExp("["+hh+"]","g"),lh="[^"+hh+"]",Cg="[^"+hh.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",lh),Qg=/(WCOD+)?/.source.replace("WCOD",Cg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Vg=new RegExp("^"+Ig+Qg+Ug+zg+"$"),kg=["material","materials","bones","map"],Sc=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(e){let t=Vg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let f=n(o.children);if(f)return f}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(f=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Sc;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sb=new Float32Array(1);var Cc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function uh(i,e,t,n){let s=Jg(n);switch(t){case eh:return i*e;case Qa:return i*e/s.components*s.byteLength;case Vf:return i*e/s.components*s.byteLength;case ps:return i*e*2/s.components*s.byteLength;case kf:return i*e*2/s.components*s.byteLength;case th:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case Jf:return i*e*4/s.components*s.byteLength;case Ua:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jf:case Gf:return Math.max(i,16)*Math.max(e,8)/4;case Zf:case Of:return Math.max(i,8)*Math.max(e,8)/2;case Yf:case Kf:case qf:case _f:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wf:case Ja:case $f:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case e0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case t0:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case n0:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case i0:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case s0:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case r0:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case a0:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case o0:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case f0:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case c0:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case h0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case l0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case u0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case d0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case A0:case p0:case B0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case g0:case P0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Za:case D0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jg(i){switch(i){case Cn:case Wc:return{byteLength:1,components:1};case Cr:case qc:case Jt:return{byteLength:2,components:1};case Uf:case zf:return{byteLength:2,components:4};case ri:case Qf:case ai:return{byteLength:4,components:1};case _c:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jg(i){let e=new WeakMap;function t(o,f){let c=o.array,h=o.usage,l=c.byteLength,d=i.createBuffer();i.bindBuffer(f,d),i.bufferData(f,c,h),o.onUploadCallback();let B;if(c instanceof Float32Array)B=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)B=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?B=i.HALF_FLOAT:B=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)B=i.SHORT;else if(c instanceof Uint32Array)B=i.UNSIGNED_INT;else if(c instanceof Int32Array)B=i.INT;else if(c instanceof Int8Array)B=i.BYTE;else if(c instanceof Uint8Array)B=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)B=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:B,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:l}}function n(o,f,c){let h=f.array,l=f.updateRanges;if(i.bindBuffer(c,o),l.length===0)i.bufferSubData(c,0,h);else{l.sort((B,p)=>B.start-p.start);let d=0;for(let B=1;B<l.length;B++){let p=l[d],g=l[B];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,l[d]=g)}l.length=d+1;for(let B=0,p=l.length;B<p;B++){let g=l[B];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let f=e.get(o);f&&(i.deleteBuffer(f.buffer),e.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,f));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,f),c.version=o.version}}return{get:s,remove:r,update:a}}var Og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r1=`#ifdef USE_IRIDESCENCE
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
#endif`,a1=`#ifdef USE_BUMPMAP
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
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p1=`#define PI 3.141592653589793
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
} // validated`,B1=`vec3 transformedNormal = objectNormal;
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
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H1="gl_FragColor = linearToOutputTexel( gl_FragColor );",v1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M1=`#ifdef USE_GRADIENTMAP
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
}`,L1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,I1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k1=`PhysicalMaterial material;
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
#endif`,J1=`uniform sampler2D dfgLUT;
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
}`,Z1=`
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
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
#endif`,O1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eP=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tP=`#if defined( USE_POINTS_UV )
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
#endif`,nP=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iP=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sP=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rP=`#if defined( USE_MORPHCOLORS )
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
#endif`,aP=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oP=`#ifdef USE_MORPHTARGETS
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
#endif`,fP=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cP=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hP=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dP=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,AP=`#ifdef USE_NORMALMAP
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
#endif`,pP=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BP=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gP=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PP=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,DP=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mP=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,HP=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vP=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wP=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bP=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xP=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,EP=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XP=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RP=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TP=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yP=`float getShadowMask() {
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
}`,FP=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MP=`#ifdef USE_SKINNING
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
#endif`,LP=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NP=`#ifdef USE_SKINNING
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
#endif`,SP=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CP=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,IP=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,QP=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,UP=`#ifdef USE_TRANSMISSION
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
#endif`,zP=`#ifdef USE_TRANSMISSION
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
#endif`,VP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZP=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jP=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OP=`uniform sampler2D t2D;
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
}`,GP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YP=`uniform float backgroundBlurriness;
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
}`,KP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WP=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qP=`#include <common>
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
}`,_P=`#if DEPTH_PACKING == 3200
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
}`,$P=`#define DISTANCE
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
}`,e3=`#define DISTANCE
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
}`,t3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i3=`uniform float scale;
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
}`,s3=`uniform vec3 diffuse;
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
}`,r3=`#include <common>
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
}`,a3=`uniform vec3 diffuse;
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
}`,o3=`#define LAMBERT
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
}`,f3=`#define LAMBERT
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
}`,c3=`#define MATCAP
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
}`,h3=`#define MATCAP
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
}`,l3=`#define NORMAL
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
}`,u3=`#define NORMAL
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
}`,d3=`#define PHONG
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
}`,A3=`#define PHONG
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
}`,p3=`#define STANDARD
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
}`,B3=`#define STANDARD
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
}`,g3=`#define TOON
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
}`,P3=`#define TOON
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
}`,D3=`uniform float size;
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
}`,m3=`uniform vec3 diffuse;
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
}`,H3=`#include <common>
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
}`,v3=`uniform vec3 color;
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
}`,w3=`uniform float rotation;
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
}`,b3=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Og,alphahash_pars_fragment:Gg,alphamap_fragment:Yg,alphamap_pars_fragment:Kg,alphatest_fragment:Wg,alphatest_pars_fragment:qg,aomap_fragment:_g,aomap_pars_fragment:$g,batching_pars_vertex:e1,batching_vertex:t1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:s1,iridescence_fragment:r1,bumpmap_pars_fragment:a1,clipping_planes_fragment:o1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:h1,color_fragment:l1,color_pars_fragment:u1,color_pars_vertex:d1,color_vertex:A1,common:p1,defaultnormal_vertex:B1,displacementmap_pars_vertex:g1,displacementmap_vertex:P1,emissivemap_fragment:D1,emissivemap_pars_fragment:m1,colorspace_fragment:H1,colorspace_pars_fragment:v1,envmap_fragment:w1,envmap_common_pars_fragment:b1,envmap_pars_fragment:x1,envmap_pars_vertex:E1,envmap_physical_pars_fragment:I1,envmap_vertex:X1,fog_vertex:R1,fog_pars_vertex:T1,fog_fragment:y1,fog_pars_fragment:F1,gradientmap_pars_fragment:M1,lightmap_pars_fragment:L1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:S1,lights_pars_begin:C1,lights_toon_fragment:Q1,lights_toon_pars_fragment:U1,lights_phong_fragment:z1,lights_phong_pars_fragment:V1,lights_physical_fragment:k1,lights_physical_pars_fragment:J1,lights_fragment_begin:Z1,lights_fragment_maps:j1,lights_fragment_end:O1,lightprobes_pars_fragment:G1,logdepthbuf_fragment:Y1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:W1,logdepthbuf_vertex:q1,map_fragment:_1,map_pars_fragment:$1,map_particle_fragment:eP,map_particle_pars_fragment:tP,metalnessmap_fragment:nP,metalnessmap_pars_fragment:iP,morphinstance_vertex:sP,morphcolor_vertex:rP,morphnormal_vertex:aP,morphtarget_pars_vertex:oP,morphtarget_vertex:fP,normal_fragment_begin:cP,normal_fragment_maps:hP,normal_pars_fragment:lP,normal_pars_vertex:uP,normal_vertex:dP,normalmap_pars_fragment:AP,clearcoat_normal_fragment_begin:pP,clearcoat_normal_fragment_maps:BP,clearcoat_pars_fragment:gP,iridescence_pars_fragment:PP,opaque_fragment:DP,packing:mP,premultiplied_alpha_fragment:HP,project_vertex:vP,dithering_fragment:wP,dithering_pars_fragment:bP,roughnessmap_fragment:xP,roughnessmap_pars_fragment:EP,shadowmap_pars_fragment:XP,shadowmap_pars_vertex:RP,shadowmap_vertex:TP,shadowmask_pars_fragment:yP,skinbase_vertex:FP,skinning_pars_vertex:MP,skinning_vertex:LP,skinnormal_vertex:NP,specularmap_fragment:SP,specularmap_pars_fragment:CP,tonemapping_fragment:IP,tonemapping_pars_fragment:QP,transmission_fragment:UP,transmission_pars_fragment:zP,uv_pars_fragment:VP,uv_pars_vertex:kP,uv_vertex:JP,worldpos_vertex:ZP,background_vert:jP,background_frag:OP,backgroundCube_vert:GP,backgroundCube_frag:YP,cube_vert:KP,cube_frag:WP,depth_vert:qP,depth_frag:_P,distance_vert:$P,distance_frag:e3,equirect_vert:t3,equirect_frag:n3,linedashed_vert:i3,linedashed_frag:s3,meshbasic_vert:r3,meshbasic_frag:a3,meshlambert_vert:o3,meshlambert_frag:f3,meshmatcap_vert:c3,meshmatcap_frag:h3,meshnormal_vert:l3,meshnormal_frag:u3,meshphong_vert:d3,meshphong_frag:A3,meshphysical_vert:p3,meshphysical_frag:B3,meshtoon_vert:g3,meshtoon_frag:P3,points_vert:D3,points_frag:m3,shadow_vert:H3,shadow_frag:v3,sprite_vert:w3,sprite_frag:b3},Re={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Bi={basic:{uniforms:Hn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Hn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Hn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Hn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Hn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new We(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Hn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Hn([Re.points,Re.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Hn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Hn([Re.common,Re.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Hn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Hn([Re.sprite,Re.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Hn([Re.common,Re.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Hn([Re.lights,Re.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Bi.physical={uniforms:Hn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var m0={r:0,b:0,g:0},x3=new dt,vd=new Ze;vd.set(-1,0,0,0,1,0,0,0,1);function E3(i,e,t,n,s,r){let a=new We(0),o=s===!0?0:1,f,c,h=null,l=0,d=null;function B(D){let x=D.isScene===!0?D.background:null;if(x&&x.isTexture){let m=D.backgroundBlurriness>0;x=e.get(x,m)}return x}function p(D){let x=!1,m=B(D);m===null?A(a,o):m&&m.isColor&&(A(m,1),x=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(D,x){let m=B(x);m&&m.isCubeTexture?(c===void 0&&(c=new kt(new Tr(1,1,1),new et({name:"BackgroundCubeMaterial",uniforms:Vs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x3.makeRotationFromEuler(x.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vd),c.material.toneMapped=it.getTransfer(m.colorSpace)!==mt,(h!==m||l!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,l=m.version,d=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(f===void 0&&(f=new kt(new fs(2,2),new et({name:"BackgroundMaterial",uniforms:Vs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(f)),f.material.uniforms.t2D.value=m,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.toneMapped=it.getTransfer(m.colorSpace)!==mt,m.matrixAutoUpdate===!0&&m.updateMatrix(),f.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||l!==m.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,h=m,l=m.version,d=i.toneMapping),f.layers.enableAll(),D.unshift(f,f.geometry,f.material,0,0,null))}function A(D,x){D.getRGB(m0,ch(i)),t.buffers.color.setClear(m0.r,m0.g,m0.b,x,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return a},setClearColor:function(D,x=1){a.set(D),o=x,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,A(a,o)},render:p,addToRenderList:g,dispose:u}}function X3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,H,N,S,V){let K=!1,O=l(L,S,N,H);r!==O&&(r=O,c(r.object)),K=B(L,S,N,V),K&&p(L,S,N,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,m(L,H,N,S),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function f(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function l(L,H,N,S){let V=S.wireframe===!0,K=n[H.id];K===void 0&&(K={},n[H.id]=K);let O=L.isInstancedMesh===!0?L.id:0,oe=K[O];oe===void 0&&(oe={},K[O]=oe);let z=oe[N.id];z===void 0&&(z={},oe[N.id]=z);let ee=z[V];return ee===void 0&&(ee=d(f()),z[V]=ee),ee}function d(L){let H=[],N=[],S=[];for(let V=0;V<t;V++)H[V]=0,N[V]=0,S[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:N,attributeDivisors:S,object:L,attributes:{},index:null}}function B(L,H,N,S){let V=r.attributes,K=H.attributes,O=0,oe=N.getAttributes();for(let z in oe)if(oe[z].location>=0){let ce=V[z],ge=K[z];if(ge===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor)),ce===void 0||ce.attribute!==ge||ge&&ce.data!==ge.data)return!0;O++}return r.attributesNum!==O||r.index!==S}function p(L,H,N,S){let V={},K=H.attributes,O=0,oe=N.getAttributes();for(let z in oe)if(oe[z].location>=0){let ce=K[z];ce===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));let ge={};ge.attribute=ce,ce&&ce.data&&(ge.data=ce.data),V[z]=ge,O++}r.attributes=V,r.attributesNum=O,r.index=S}function g(){let L=r.newAttributes;for(let H=0,N=L.length;H<N;H++)L[H]=0}function A(L){u(L,0)}function u(L,H){let N=r.newAttributes,S=r.enabledAttributes,V=r.attributeDivisors;N[L]=1,S[L]===0&&(i.enableVertexAttribArray(L),S[L]=1),V[L]!==H&&(i.vertexAttribDivisor(L,H),V[L]=H)}function D(){let L=r.newAttributes,H=r.enabledAttributes;for(let N=0,S=H.length;N<S;N++)H[N]!==L[N]&&(i.disableVertexAttribArray(N),H[N]=0)}function x(L,H,N,S,V,K,O){O===!0?i.vertexAttribIPointer(L,H,N,V,K):i.vertexAttribPointer(L,H,N,S,V,K)}function m(L,H,N,S){g();let V=S.attributes,K=N.getAttributes(),O=H.defaultAttributeValues;for(let oe in K){let z=K[oe];if(z.location>=0){let ee=V[oe];if(ee===void 0&&(oe==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),oe==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),ee!==void 0){let ce=ee.normalized,ge=ee.itemSize,Le=e.get(ee);if(Le===void 0)continue;let te=Le.buffer,se=Le.type,ue=Le.bytesPerElement,Xe=se===i.INT||se===i.UNSIGNED_INT||ee.gpuType===Qf;if(ee.isInterleavedBufferAttribute){let He=ee.data,Ne=He.isInterleavedBuffer===!0?He.stride:He.itemSize,Rt=ee.offset;if(He.isInstancedInterleavedBuffer||He.isInstancedBufferAttribute){for(let Se=0;Se<z.locationSize;Se++)u(z.location+Se,He.meshPerAttribute);L.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=He.meshPerAttribute*He.count)}else for(let Se=0;Se<z.locationSize;Se++)A(z.location+Se);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Se=0;Se<z.locationSize;Se++)x(z.location+Se,ge/z.locationSize,se,ce,Ne*ue,(Rt+ge/z.locationSize*Se)*ue,Xe)}else{if(ee.isInstancedBufferAttribute){for(let He=0;He<z.locationSize;He++)u(z.location+He,ee.meshPerAttribute);L.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let He=0;He<z.locationSize;He++)A(z.location+He);i.bindBuffer(i.ARRAY_BUFFER,te);for(let He=0;He<z.locationSize;He++)x(z.location+He,ge/z.locationSize,se,ce,ge*ue,ge/z.locationSize*He*ue,Xe)}}else if(O!==void 0){let ce=O[oe];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(z.location,ce);break;case 3:i.vertexAttrib3fv(z.location,ce);break;case 4:i.vertexAttrib4fv(z.location,ce);break;default:i.vertexAttrib1fv(z.location,ce)}}}}D()}function b(){M();for(let L in n){let H=n[L];for(let N in H){let S=H[N];for(let V in S){let K=S[V];for(let O in K)h(K[O].object),delete K[O];delete S[V]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let H=n[L.id];for(let N in H){let S=H[N];for(let V in S){let K=S[V];for(let O in K)h(K[O].object),delete K[O];delete S[V]}}delete n[L.id]}function P(L){for(let H in n){let N=n[H];for(let S in N){let V=N[S];if(V[L.id]===void 0)continue;let K=V[L.id];for(let O in K)h(K[O].object),delete K[O];delete V[L.id]}}}function E(L){for(let H in n){let N=n[H],S=L.isInstancedMesh===!0?L.id:0,V=N[S];if(V!==void 0){for(let K in V){let O=V[K];for(let oe in O)h(O[oe].object),delete O[oe];delete V[K]}delete N[S],Object.keys(N).length===0&&delete n[H]}}}function M(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:A,disableUnusedAttributes:D}}function R3(i,e,t){let n;function s(f){n=f}function r(f,c){i.drawArrays(n,f,c),t.update(c,n,1)}function a(f,c,h){h!==0&&(i.drawArraysInstanced(n,f,c,h),t.update(c,n,h))}function o(f,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,c,0,h);let d=0;for(let B=0;B<h;B++)d+=c[B];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function T3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==oi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let E=P===Jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Cn&&P!==ai&&!E&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function f(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=f(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&l===!1;t.reversedDepthBuffer===!0&&l===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let B=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),D=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:l,maxTextures:B,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:A,maxAttributes:u,maxVertexUniforms:D,maxVaryings:x,maxFragmentUniforms:m,maxSamples:b,samples:w}}function y3(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ei,o=new Ze,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(l,d){let B=l.length!==0||d||n!==0||s;return s=d,n=l.length,B},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,d){t=h(l,d,0)},this.setState=function(l,d,B){let p=l.clippingPlanes,g=l.clipIntersection,A=l.clipShadows,u=i.get(l);if(!s||p===null||p.length===0||r&&!A)r?h(null):c();else{let D=r?0:n,x=D*4,m=u.clippingState||null;f.value=m,m=h(p,d,x,B);for(let b=0;b!==x;++b)m[b]=t[b];u.clippingState=m,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=D}};function c(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(l,d,B,p){let g=l!==null?l.length:0,A=null;if(g!==0){if(A=f.value,p!==!0||A===null){let u=B+g*4,D=d.matrixWorldInverse;o.getNormalMatrix(D),(A===null||A.length<u)&&(A=new Float32Array(u));for(let x=0,m=B;x!==g;++x,m+=4)a.copy(l[x]).applyMatrix4(D,o),a.normal.toArray(A,m),A[m+3]=a.constant}f.value=A,f.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,A}}var Js=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tr(5,5,5),r=new et({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Si});r.uniforms.tEquirect.value=t;let a=new kt(s,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Wt),new Fr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ed=256,F3=3,M3=20,wd=256,bd=16,L3=3,N3=new C,S3=new We,v0=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new kt(new Tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=N3}=r,f=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let l=f.autoClear,d=f.autoClearColor,B=f.autoClearDepth,p=f.autoClearStencil,g=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,g===null&&(e.background=f.getClearColor(S3));let A=new Fr(n,s,h);return A.position.copy(o),A.update(f,e),f.autoClear=l,f.autoClearColor=d,f.autoClearDepth=B,f.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ed,Wu(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===Sr?this._setSize(e.image.length===0?ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=td(e,!1,!1),n=Math.log2(e)-F3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=td(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Us||e.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=C3(),this._integrationMaterial=I3());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-L3)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let f=o>0?Math.log2(t)+.5*Math.log2(6/(wd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=f,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Q3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function td(i,e,t){return new Js(i,{minFilter:Ii,generateMipmaps:e,type:Jt,colorSpace:Ns,depthBuffer:t})}function Ya(i,e,t){return new et({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:tn,blending:Si,depthTest:!1,depthWrite:!1})}function C3(){return Ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wd}u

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
	`)}function I3(){return Ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bd}},`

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
	`)}function Q3(){return Ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M3}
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
	`)}function nd(){return Ya("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function id(){return Ya("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function U3(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,B=!1){return d==null?null:B?a(d):r(d)}function r(d){if(d&&d.isTexture){let B=d.mapping;if(B===Sf||B===Cf)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new Js(p.height);return g.fromEquirectangularTexture(i,d),e.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let B=d.mapping,p=B===Sf||B===Cf,g=B===Us||B===Sr;if(p||g){let A=t.get(d),u=A!==void 0?A.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new v0(i)),A=p?n.fromEquirectangular(d,A):n.fromCubemap(d,A),A.texture.pmremVersion=d.pmremVersion,t.set(d,A),A.texture;if(A!==void 0)return A.texture;{let D=d.image;return p&&D&&D.height>0||g&&D&&f(D)?(n===null&&(n=new v0(i)),A=p?n.fromEquirectangular(d):n.fromCubemap(d),A.texture.pmremVersion=d.pmremVersion,t.set(d,A),d.addEventListener("dispose",h),A.texture):null}}}return d}function o(d,B){return B===Sf?d.mapping=Us:B===Cf&&(d.mapping=Sr),d}function f(d){let B=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&B++;return B===p}function c(d){let B=d.target;B.removeEventListener("dispose",c);let p=e.get(B);p!==void 0&&(e.delete(B),p.dispose())}function h(d){let B=d.target;B.removeEventListener("dispose",h);let p=t.get(B);p!==void 0&&(t.delete(B),p.dispose())}function l(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:l}}function z3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Da("WebGLRenderer: "+n+" extension not supported."),s}}}function V3(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){f(p.target)}function f(p){p.index!==null&&e.remove(p.index);for(let A in p.attributes)e.remove(p.attributes[A]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let A in g)e.update(g[A],i.ARRAY_BUFFER)}function l(p){let g=p.index,A=p.attributes.position,u=0;if(A===void 0)return;let D=g!==null?g.array.length:A.array.length/3-1,x=A.count>=65535?Xa:Ea,m=new x(Math.ceil(D/3)*6,1),b=m.array;if(g!==null){let P=g.array;u=g.version;for(let E=0,M=0;E<D;E+=3){let T=P[E+0],L=P[E+1],H=P[E+2];b[M++]=T,b[M++]=L,b[M++]=L,b[M++]=H,b[M++]=H,b[M++]=T}}else{u=A.version;for(let P=0,E=0;P<D;P+=3){let M=P+0,T=P+1,L=P+2;b[E++]=M,b[E++]=T,b[E++]=T,b[E++]=L,b[E++]=L,b[E++]=M}}m.version=u;let w=r.get(p);w&&e.remove(w),r.set(p,m)}function d(p){let g=r.get(p);if(g){let A=p.index;A!==null&&g.version<A.version&&l(p)}else l(p);return r.get(p)}function B(){for(let p in s){let g=s[p].deref();g!==void 0&&f(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:B}}function k3(i,e,t){let n;function s(l){n=l}let r,a;function o(l){r=l.type,a=l.bytesPerElement}function f(l,d){i.drawElements(n,d,r,l*a),t.update(d,n,1)}function c(l,d,B){B!==0&&(i.drawElementsInstanced(n,d,r,l*a,B),t.update(d,n,B))}function h(l,d,B){if(B===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,l,0,B);let g=0;for(let A=0;A<B;A++)g+=d[A];t.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=f,this.renderInstances=c,this.renderMultiDraw=h}function J3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Z3(i,e,t){let n=new WeakMap,s=new Ft;function r(a,o,f){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==l){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let B=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,A=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],D=o.morphAttributes.color||[],x=0;B===!0&&(x=1),p===!0&&(x=2),g===!0&&(x=3);let m=o.attributes.position.count*x,b=1;m>e.maxTextureSize&&(b=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let w=new Float32Array(m*b*4*l),P=new ba(w,m,b,l);P.type=ai,P.needsUpdate=!0;let E=x*4;for(let T=0;T<l;T++){let L=A[T],H=u[T],N=D[T],S=m*b*4*T;for(let V=0;V<L.count;V++){let K=V*E;B===!0&&(s.fromBufferAttribute(L,V),w[S+K+0]=s.x,w[S+K+1]=s.y,w[S+K+2]=s.z,w[S+K+3]=0),p===!0&&(s.fromBufferAttribute(H,V),w[S+K+4]=s.x,w[S+K+5]=s.y,w[S+K+6]=s.z,w[S+K+7]=0),g===!0&&(s.fromBufferAttribute(N,V),w[S+K+8]=s.x,w[S+K+9]=s.y,w[S+K+10]=s.z,w[S+K+11]=N.itemSize===4?s.w:1)}}d={count:l,texture:P,size:new ke(m,b)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let B=0;for(let g=0;g<c.length;g++)B+=c[g];let p=o.morphTargetsRelative?1:1-B;f.getUniforms().setValue(i,"morphTargetBaseInfluence",p),f.getUniforms().setValue(i,"morphTargetInfluences",c)}f.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function j3(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,l=c.geometry,d=e.get(c,l);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",f)===!1&&c.addEventListener("dispose",f),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let B=c.skeleton;r.get(B)!==h&&(B.update(),r.set(B,h))}return d}function o(){r=new WeakMap}function f(c){let h=c.target;h.removeEventListener("dispose",f),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var O3={[kc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[jc]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function G3(i,e,t,n,s,r){let a=new Vt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,f=null,c=null,h=new Et;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));let l=new mf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new kt(h,l),B=new yr(-1,1,1,-1,0,1),p=null,g=null,A=!1,u,D=null,x=[],m=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),f!==null&&f.setSize(b,w);for(let P=0;P<x.length;P++){let E=x[P];E.setSize&&E.setSize(b,w)}},this.setEffects=function(b){x=b,m=x.length>0&&x[0].isRenderPass===!0;let w=a.width,P=a.height;x.length>0&&o===null&&(o=new Vt(w,P,{type:Jt,depthBuffer:!1,stencilBuffer:!1}),f=new Vt(w,P,{type:Jt,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&x.some(M=>M.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ni(w,P),r===!0&&(c.format=Qi,c.type=zs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let M=0;M<x.length;M++){let T=x[M];T.setSize&&T.setSize(w,P),E&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,w){if(A||b.toneMapping===Ai&&x.length===0)return!1;if(D=w,w!==null){let P=w.width,E=w.height;(a.width!==P||a.height!==E)&&this.setSize(P,E)}return m===!1&&b.setRenderTarget(a),u=b.toneMapping,b.toneMapping=Ai,!0},this.hasRenderPass=function(){return m},this.end=function(b,w){b.toneMapping=u,A=!0;let P=a,E=o;for(let M=0;M<x.length;M++){let T=x[M];T.enabled!==!1&&(T.render(b,E,P,w),T.needsSwap!==!1&&(P=E,E=E===o?f:o))}if(p!==b.outputColorSpace||g!==b.toneMapping){p=b.outputColorSpace,g=b.toneMapping,l.defines={},it.getTransfer(p)===mt&&(l.defines.SRGB_TRANSFER="");let M=O3[g];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(D),b.render(d,B),D=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),f!==null&&f.dispose(),h.dispose(),l.dispose()}}var xd=new Xn,Ed=new Ni(1,1),Xd=new Ta(1),Rd=new ba,Td=new df,yd=new Ra,sd=[],rd=[],ad=new Float32Array(16),od=new Float32Array(9),fd=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function b0(i,e){let t=rd[e];t===void 0&&(t=new Int32Array(e),rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Y3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function W3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function q3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function _3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;fd.set(n),i.uniformMatrix2fv(this.addr,!1,fd),sn(t,n)}}function $3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;od.set(n),i.uniformMatrix3fv(this.addr,!1,od),sn(t,n)}}function eD(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),sn(t,n)}}function tD(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nD(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function iD(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function sD(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function rD(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function aD(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function oD(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function fD(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function x0(i){return i.version===0&&(i.compareFunction=rh,i.needsUpdate=!0),i}function cD(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=x0(Ed):r=xd,t.setTexture2D(e||r,s)}function hD(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Td,s)}function lD(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=x0(Xd):r=yd,t.setTextureCube(e||r,s)}function uD(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rd,s)}function dD(i){switch(i){case 5126:return Y3;case 35664:return K3;case 35665:return W3;case 35666:return q3;case 35674:return _3;case 35675:return $3;case 35676:return eD;case 5124:case 35670:return tD;case 35667:case 35671:return nD;case 35668:case 35672:return iD;case 35669:case 35673:return sD;case 5125:return rD;case 36294:return aD;case 36295:return oD;case 36296:return fD;case 35678:case 36198:case 36298:case 36306:case 35682:return cD;case 35679:case 36299:case 36307:return hD;case 35680:case 36300:case 36308:case 36293:return lD;case 36289:case 36303:case 36311:case 36292:return uD}}function AD(i,e){i.uniform1fv(this.addr,e)}function pD(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function BD(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function gD(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function PD(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function DD(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mD(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function HD(i,e){i.uniform1iv(this.addr,e)}function vD(i,e){i.uniform2iv(this.addr,e)}function wD(i,e){i.uniform3iv(this.addr,e)}function bD(i,e){i.uniform4iv(this.addr,e)}function xD(i,e){i.uniform1uiv(this.addr,e)}function ED(i,e){i.uniform2uiv(this.addr,e)}function XD(i,e){i.uniform3uiv(this.addr,e)}function RD(i,e){i.uniform4uiv(this.addr,e)}function TD(i,e,t){let n=this.cache,s=e.length,r=b0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=x0(Ed):a=xd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function yD(i,e,t){let n=this.cache,s=e.length,r=b0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Td,r[a])}function FD(i,e,t){let n=this.cache,s=e.length,r=b0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=x0(Xd):a=yd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function MD(i,e,t){let n=this.cache,s=e.length,r=b0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rd,r[a])}function LD(i){switch(i){case 5126:return AD;case 35664:return pD;case 35665:return BD;case 35666:return gD;case 35674:return PD;case 35675:return DD;case 35676:return mD;case 5124:case 35670:return HD;case 35667:case 35671:return vD;case 35668:case 35672:return wD;case 35669:case 35673:return bD;case 5125:return xD;case 36294:return ED;case 36295:return XD;case 36296:return RD;case 35678:case 36198:case 36298:case 36306:case 35682:return TD;case 35679:case 36299:case 36307:return yD;case 35680:case 36300:case 36308:case 36293:return FD;case 36289:case 36303:case 36311:case 36292:return MD}}var ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dD(t.type)}},Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LD(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function cd(i,e){i.seq.push(e),i.map[e.id]=e}function ND(i,e,t){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),a=dh.lastIndex,o=r[1],f=r[2]==="]",c=r[3];if(f&&(o=o|0),c===void 0||c==="["&&a+2===s){cd(t,c===void 0?new ph(o,i,e):new Bh(o,i,e));break}else{let l=t.map[o];l===void 0&&(l=new gh(o),cd(t,l)),t=l}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),f=e.getUniformLocation(t,o.name);ND(o,f,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],f=n[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var SD=37297,CD=0;function ID(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ld=new Ze;function QD(i){it._getMatrix(ld,it.workingColorSpace,i);let e=`mat3( ${ld.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Ha:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ud(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ID(i.getShaderSource(e),o)}else return r}function UD(i,e){let t=QD(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zD={[kc]:"Linear",[Jc]:"Reinhard",[Zc]:"Cineon",[jc]:"ACESFilmic",[Gc]:"AgX",[Yc]:"Neutral",[Oc]:"Custom"};function VD(i,e){let t=zD[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var H0=new C;function kD(){it.getLuminanceCoefficients(H0);let i=H0.x.toFixed(4),e=H0.y.toFixed(4),t=H0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JD(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function ZD(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jD(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ga(i){return i!==""}function dd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var OD=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(OD,GD)}function GD(i,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ph(t)}var YD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(i){return i.replace(YD,KD)}function KD(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var WD={[Sa]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function qD(i){return WD[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _D={[Sr]:"ENVMAP_MODE_REFRACTION"};function $D(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_D[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var em={[Vc]:"ENVMAP_BLENDING_MULTIPLY",[Nu]:"ENVMAP_BLENDING_MIX",[Su]:"ENVMAP_BLENDING_ADD"};function tm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":em[i.combine]||"ENVMAP_BLENDING_NONE"}function nm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,f=qD(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$D(t),l=tm(t),d=JD(t),B=ZD(r),p=s.createProgram(),g,A,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B].filter(Ga).join(`
`),g.length>0&&(g+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B].filter(Ga).join(`
`),A.length>0&&(A+=`
`)):(g=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),A=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?qe.tonemapping_pars_fragment:"",t.toneMapping!==Ai?VD("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,UD("linearToOutputTexel",t.outputColorSpace),kD(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),a=Ph(a),a=dd(a,t),a=Ad(a,t),o=Ph(o),o=dd(o,t),o=Ad(o,t),a=pd(a),o=pd(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,A=["#define varying in",t.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let D=u+g+a,x=u+A+o,m=hd(s,s.VERTEX_SHADER,D),b=hd(s,s.FRAGMENT_SHADER,x);s.attachShader(p,m),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",H=s.getShaderInfoLog(m)||"",N=s.getShaderInfoLog(b)||"",S=L.trim(),V=H.trim(),K=N.trim(),O=!0,oe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,m,b);else{let z=ud(s,m,"vertex"),ee=ud(s,b,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+S+`
`+z+`
`+ee)}else S!==""?Ve("WebGLProgram: Program Info Log:",S):(V===""||K==="")&&(oe=!1);oe&&(T.diagnostics={runnable:O,programLog:S,vertexShader:{log:V,prefix:g},fragmentShader:{log:K,prefix:A}})}s.deleteShader(m),s.deleteShader(b),P=new Ir(s,p),E=jD(s,p)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(p,SD)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=CD++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=m,this.fragmentShader=b,this}var im=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mh(e),t.set(e,n)),n}},mh=class{constructor(e){this.id=im++,this.code=e,this.usedTimes=0}};function sm(i){return i===ps||i===Ja||i===Za}function rm(i,e,t,n,s,r){let a=new xa,o=new Dh,f=new Set,c=[],h=new Map,l=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function B(P){return f.add(P),P===0?"uv":`uv${P}`}function p(P,E,M,T,L,H){let N=T.fog,S=L.geometry,V=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?T.environment:null,K=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,O=e.get(P.envMap||V,K),oe=d[P.type],z=n.precision;P.precision!==null&&(z=n.getMaxPrecision(P.precision),z!==P.precision&&Ve("WebGLProgram.getParameters:",P.precision,"not supported, using",z,"instead."));let ee=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,ce=ee!==void 0?ee.length:0,ge=0;S.morphAttributes.position!==void 0&&(ge=1),S.morphAttributes.normal!==void 0&&(ge=2),S.morphAttributes.color!==void 0&&(ge=3);let Le,te,se,ue;if(oe){let De=Bi[oe];Le=De.vertexShader,te=De.fragmentShader}else{Le=P.vertexShader,te=P.fragmentShader;let De=o.getVertexShaderStage(P),je=o.getFragmentShaderStage(P);o.update(P,De,je),se=De.id,ue=je.id}let Xe=i.getRenderTarget(),He=i.state.buffers.depth.getReversed(),Ne=L.isInstancedMesh===!0,Rt=L.isBatchedMesh===!0,Se=!!P.map,rt=!!P.matcap,at=!!O,Ge=at&&O.isPMREMTexture===!0,Qt=!!P.aoMap,wt=!!P.lightMap,ot=!!P.bumpMap&&P.wireframe===!1,ut=!!P.normalMap,Ut=!!P.displacementMap,ft=!!P.emissiveMap,zt=!!P.metalnessMap,Gt=!!P.roughnessMap,bt=P.anisotropy>0,J=P.clearcoat>0,cn=P.diffuseRoughness>0,Pt=P.dispersion>0,Dt=P.retroreflectivity>0,j=P.iridescence>0,ve=P.sheen>0,he=P.transmission>0,me=bt&&!!P.anisotropyMap,y=J&&!!P.clearcoatMap,v=J&&!!P.clearcoatNormalMap,F=J&&!!P.clearcoatRoughnessMap,Q=cn&&!!P.diffuseRoughnessMap,Z=j&&!!P.iridescenceMap,_=j&&!!P.iridescenceThicknessMap,re=ve&&!!P.sheenColorMap,G=ve&&!!P.sheenRoughnessMap,q=!!P.specularMap,Ae=!!P.specularColorMap,I=!!P.specularIntensityMap,fe=he&&!!P.transmissionMap,ie=he&&!!P.thicknessMap,Be=!!P.gradientMap,pe=!!P.alphaMap,Pe=P.alphaTest>0,Ce=!!P.alphaHash,de=!!P.extensions,ne=Ai;P.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(ne=i.toneMapping);let we=Ge?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ue={shaderID:oe,shaderType:P.type,shaderName:P.name,vertexShader:Le,fragmentShader:te,defines:P.defines,customVertexShaderID:se,customFragmentShaderID:ue,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:z,batching:Rt,batchingColor:Rt&&L._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&L.instanceColor!==null,instancingMorph:Ne&&L.morphTexture!==null,outputColorSpace:Xe===null?i.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!P.alphaToCoverage,map:Se,matcap:rt,envMap:at,envMapMode:at&&O.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?we.length-1:null,envMapSize:Ge?we[0].width:null,aoMap:Qt,lightMap:wt,bumpMap:ot,normalMap:ut,displacementMap:Ut,emissiveMap:ft,normalMapObjectSpace:ut&&P.normalMapType===Qu,normalMapTangentSpace:ut&&P.normalMapType===nh,packedNormalMap:ut&&P.normalMapType===nh&&sm(P.normalMap.format),metalnessMap:zt,roughnessMap:Gt,anisotropy:bt,anisotropyMap:me,clearcoat:J,clearcoatMap:y,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:cn,diffuseRoughnessMap:Q,dispersion:Pt,retroreflection:Dt,iridescence:j,iridescenceMap:Z,iridescenceThicknessMap:_,sheen:ve,sheenColorMap:re,sheenRoughnessMap:G,specularMap:q,specularColorMap:Ae,specularIntensityMap:I,transmission:he,transmissionMap:fe,thicknessMap:ie,gradientMap:Be,opaque:P.transparent===!1&&P.blending===Lr&&P.alphaToCoverage===!1,alphaMap:pe,alphaTest:Pe,alphaHash:Ce,combine:P.combine,mapUv:Se&&B(P.map.channel),aoMapUv:Qt&&B(P.aoMap.channel),lightMapUv:wt&&B(P.lightMap.channel),bumpMapUv:ot&&B(P.bumpMap.channel),normalMapUv:ut&&B(P.normalMap.channel),displacementMapUv:Ut&&B(P.displacementMap.channel),emissiveMapUv:ft&&B(P.emissiveMap.channel),metalnessMapUv:zt&&B(P.metalnessMap.channel),roughnessMapUv:Gt&&B(P.roughnessMap.channel),anisotropyMapUv:me&&B(P.anisotropyMap.channel),clearcoatMapUv:y&&B(P.clearcoatMap.channel),clearcoatNormalMapUv:v&&B(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&B(P.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&B(P.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&B(P.iridescenceMap.channel),iridescenceThicknessMapUv:_&&B(P.iridescenceThicknessMap.channel),sheenColorMapUv:re&&B(P.sheenColorMap.channel),sheenRoughnessMapUv:G&&B(P.sheenRoughnessMap.channel),specularMapUv:q&&B(P.specularMap.channel),specularColorMapUv:Ae&&B(P.specularColorMap.channel),specularIntensityMapUv:I&&B(P.specularIntensityMap.channel),transmissionMapUv:fe&&B(P.transmissionMap.channel),thicknessMapUv:ie&&B(P.thicknessMap.channel),alphaMapUv:pe&&B(P.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(ut||bt),vertexNormals:!!S.attributes.normal,vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!S.attributes.uv&&(Se||pe),fog:!!N,useFog:P.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:P.wireframe===!1&&(P.flatShading===!0||S.attributes.normal===void 0&&ut===!1&&(P.isMeshLambertMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isMeshPhysicalMaterial)),sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:He,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ge,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:H.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:P.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Se&&P.map.isVideoTexture===!0&&it.getTransfer(P.map.colorSpace)===mt,decodeVideoTextureEmissive:ft&&P.emissiveMap.isVideoTexture===!0&&it.getTransfer(P.emissiveMap.colorSpace)===mt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Jn,flipSided:P.side===tn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:de&&P.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&P.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Ue.vertexUv1s=f.has(1),Ue.vertexUv2s=f.has(2),Ue.vertexUv3s=f.has(3),f.clear(),Ue}function g(P){let E=[];if(P.shaderID?E.push(P.shaderID):(E.push(P.customVertexShaderID),E.push(P.customFragmentShaderID)),P.defines!==void 0)for(let M in P.defines)E.push(M),E.push(P.defines[M]);return P.isRawShaderMaterial===!1&&(A(E,P),u(E,P),E.push(i.outputColorSpace)),E.push(P.customProgramCacheKey),E.join()}function A(P,E){P.push(E.precision),P.push(E.outputColorSpace),P.push(E.envMapMode),P.push(E.envMapPMREM),P.push(E.envMapMaxLod),P.push(E.envMapSize),P.push(E.mapUv),P.push(E.alphaMapUv),P.push(E.lightMapUv),P.push(E.aoMapUv),P.push(E.bumpMapUv),P.push(E.normalMapUv),P.push(E.displacementMapUv),P.push(E.emissiveMapUv),P.push(E.metalnessMapUv),P.push(E.roughnessMapUv),P.push(E.anisotropyMapUv),P.push(E.clearcoatMapUv),P.push(E.clearcoatNormalMapUv),P.push(E.clearcoatRoughnessMapUv),P.push(E.diffuseRoughnessMapUv),P.push(E.iridescenceMapUv),P.push(E.iridescenceThicknessMapUv),P.push(E.sheenColorMapUv),P.push(E.sheenRoughnessMapUv),P.push(E.specularMapUv),P.push(E.specularColorMapUv),P.push(E.specularIntensityMapUv),P.push(E.transmissionMapUv),P.push(E.thicknessMapUv),P.push(E.combine),P.push(E.fogExp2),P.push(E.sizeAttenuation),P.push(E.morphTargetsCount),P.push(E.numSunLights),P.push(E.numDirLights),P.push(E.numPointLights),P.push(E.numSpotLights),P.push(E.numSpotLightMaps),P.push(E.numHemiLights),P.push(E.numRectAreaLights),P.push(E.numSunLightShadows),P.push(E.numDirLightShadows),P.push(E.numPointLightShadows),P.push(E.numSpotLightShadows),P.push(E.numSpotLightShadowsWithMaps),P.push(E.numLightProbes),P.push(E.numLightProbeGrids),P.push(E.shadowMapType),P.push(E.toneMapping),P.push(E.numClippingPlanes),P.push(E.numClipIntersection),P.push(E.depthPacking)}function u(P,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),P.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),P.push(a.mask)}function D(P){let E=d[P.type],M;if(E){let T=Bi[E];M=ks.clone(T.uniforms)}else M=P.uniforms;return M}function x(P,E){let M=h.get(E);return M!==void 0?++M.usedTimes:(M=new nm(i,E,P,s),c.push(M),h.set(E,M)),M}function m(P){if(--P.usedTimes===0){let E=c.indexOf(P);c[E]=c[c.length-1],c.pop(),h.delete(P.cacheKey),P.destroy()}}function b(P){o.remove(P)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:D,acquireProgram:x,releaseProgram:m,releaseShaderCache:b,programs:c,dispose:w}}function am(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,f){i.get(a)[o]=f}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function om(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let B=0;return d.isInstancedMesh&&(B+=2),d.isSkinnedMesh&&(B+=1),B}function o(d,B,p,g,A,u){let D=i[e];return D===void 0?(D={id:d.id,object:d,geometry:B,material:p,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:A,group:u},i[e]=D):(D.id=d.id,D.object=d,D.geometry=B,D.material=p,D.materialVariant=a(d),D.groupOrder=g,D.renderOrder=d.renderOrder,D.z=A,D.group=u),e++,D}function f(d,B,p,g,A,u,D){D.reversedDepth===!0&&(A=-A);let x=o(d,B,p,g,A,u);p.transmission>0?n.push(x):p.transparent===!0?s.push(x):t.push(x)}function c(d,B,p,g,A,u){let D=o(d,B,p,g,A,u);p.transmission>0?n.unshift(D):p.transparent===!0?s.unshift(D):t.unshift(D)}function h(d,B){t.length>1&&t.sort(d||om),n.length>1&&n.sort(B||gd),s.length>1&&s.sort(B||gd)}function l(){for(let d=e,B=i.length;d<B;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:f,unshift:c,finish:l,sort:h}}function fm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Pd,i.set(n,[a])):s>=r.length?(a=new Pd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function cm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new We};break;case"SpotLight":t={position:new C,direction:new C,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function hm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lm=0;function um(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dm(i){let e=new cm,t=hm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new dt,a=new dt;function o(c){let h=0,l=0,d=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let B=0,p=0,g=0,A=0,u=0,D=0,x=0,m=0,b=0,w=0,P=0,E=0,M=0,T=0;c.sort(um);for(let H=0,N=c.length;H<N;H++){let S=c[H],V=S.color,K=S.intensity,O=S.distance,oe=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===ps?oe=S.shadow.map.texture:oe=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=V.r*K,l+=V.g*K,d+=V.b*K;else if(S.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(S.sh.coefficients[z],K);T++}else if(S.isSunLight){let z=e.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let ee=S.shadow,ce=t.get(S);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[p]=ce,n.sunShadowMap[p]=oe;let ge=ee.getViewportCount();for(let Le=0;Le<ge;Le++)n.sunShadowMatrix[g+Le]=ee.getMatrix(Le),n.sunShadowCascade[g+Le]=ee._cascadeData[Le];g+=ge,p++}n.sun[B]=z,B++}else if(S.isDirectionalLight){let z=e.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let ee=S.shadow,ce=t.get(S);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,n.directionalShadow[A]=ce,n.directionalShadowMap[A]=oe,n.directionalShadowMatrix[A]=S.shadow.matrix,b++}n.directional[A]=z,A++}else if(S.isSpotLight){let z=e.get(S);z.position.setFromMatrixPosition(S.matrixWorld),z.color.copy(V).multiplyScalar(K),z.distance=O,z.coneCos=Math.cos(S.angle),z.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),z.decay=S.decay,n.spot[D]=z;let ee=S.shadow;if(S.map&&(n.spotLightMap[E]=S.map,E++,ee.updateMatrices(S),S.castShadow&&M++),n.spotLightMatrix[D]=ee.matrix,S.castShadow){let ce=t.get(S);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,n.spotShadow[D]=ce,n.spotShadowMap[D]=oe,P++}D++}else if(S.isRectAreaLight){let z=e.get(S);z.color.copy(V).multiplyScalar(K),z.halfWidth.set(S.width*.5,0,0),z.halfHeight.set(0,S.height*.5,0),n.rectArea[x]=z,x++}else if(S.isPointLight){let z=e.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),z.distance=S.distance,z.decay=S.decay,S.castShadow){let ee=S.shadow,ce=t.get(S);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,ce.shadowCameraNear=ee.camera.near,ce.shadowCameraFar=ee.camera.far,n.pointShadow[u]=ce,n.pointShadowMap[u]=oe,n.pointShadowMatrix[u]=S.shadow.matrix,w++}n.point[u]=z,u++}else if(S.isHemisphereLight){let z=e.get(S);z.skyColor.copy(S.color).multiplyScalar(K),z.groundColor.copy(S.groundColor).multiplyScalar(K),n.hemi[m]=z,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=l,n.ambient[2]=d;let L=n.hash;(L.sunLength!==B||L.directionalLength!==A||L.pointLength!==u||L.spotLength!==D||L.rectAreaLength!==x||L.hemiLength!==m||L.numSunShadows!==p||L.numDirectionalShadows!==b||L.numPointShadows!==w||L.numSpotShadows!==P||L.numSpotMaps!==E||L.numLightProbes!==T)&&(n.sun.length=B,n.directional.length=A,n.spot.length=D,n.rectArea.length=x,n.point.length=u,n.hemi.length=m,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=P,n.spotShadowMap.length=P,n.spotLightMatrix.length=P+E-M,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,L.sunLength=B,L.directionalLength=A,L.pointLength=u,L.spotLength=D,L.rectAreaLength=x,L.hemiLength=m,L.numSunShadows=p,L.numDirectionalShadows=b,L.numPointShadows=w,L.numSpotShadows=P,L.numSpotMaps=E,L.numLightProbes=T,n.version=lm++)}function f(c,h){let l=0,d=0,B=0,p=0,g=0,A=0,u=h.matrixWorldInverse;for(let D=0,x=c.length;D<x;D++){let m=c[D];if(m.isSunLight){let b=n.sun[l];b.direction.setFromMatrixPosition(m.matrixWorld),b.direction.transformDirection(u),l++}else if(m.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),d++}else if(m.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(m.matrixWorld),b.position.applyMatrix4(u),b.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),p++}else if(m.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(m.matrixWorld),b.position.applyMatrix4(u),a.identity(),r.copy(m.matrixWorld),r.premultiply(u),a.extractRotation(r),b.halfWidth.set(m.width*.5,0,0),b.halfHeight.set(0,m.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(m.isPointLight){let b=n.point[B];b.position.setFromMatrixPosition(m.matrixWorld),b.position.applyMatrix4(u),B++}else if(m.isHemisphereLight){let b=n.hemi[A];b.direction.setFromMatrixPosition(m.matrixWorld),b.direction.transformDirection(u),A++}}}return{setup:o,setupView:f,state:n}}function Dd(i){let e=new dm(i),t=[],n=[],s=[];function r(l){h.camera=l,t.length=0,n.length=0,s.length=0}function a(l){l.isLightProbeGrid?s.push(l):t.push(l)}function o(l){n.push(l)}function f(){e.setup(t),s.sort((l,d)=>l.priority-d.priority||l.id-d.id)}function c(l){e.setupView(t,l)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:f,setupLightsView:c,pushLight:a,pushShadow:o}}function Am(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Dd(i),e.set(s,[o])):r>=a.length?(o=new Dd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bm=`uniform sampler2D shadow_pass;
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
}`,gm=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Pm=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],md=new dt,Oa=new C,Ah=new C;function Dm(i,e,t){let n=new Cs,s=new ke,r=new ke,a=new Ft,o=new Hf,f=new vf,c={},h=t.maxTextureSize,l={[As]:tn,[tn]:As,[Jn]:Jn},d=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:pm,fragmentShader:Bm}),B=d.clone();B.defines.HORIZONTAL_PASS=1;let p=new Et;p.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new kt(p,d),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let u=this.type;this.render=function(w,P,E){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||w.length===0)return;this.type===gu&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);let M=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Si),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=u!==this.type;N&&P.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(V=>V.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,V=w.length;S<V;S++){let K=w[S],O=K.shadow;if(O===void 0){Ve("WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let oe=O.getFrameExtents();s.multiply(oe),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,O.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=z,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Mr){if(K.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Vt(s.x,s.y,{format:ps,type:Jt,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),O.map.texture.name=K.name+".shadowMap",O.map.depthTexture=new Ni(s.x,s.y,ai),O.map.depthTexture.name=K.name+".shadowMapDepth",O.map.depthTexture.format=Mi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=un,O.map.depthTexture.magFilter=un}else K.isPointLight?(O.map=new Js(s.x),O.map.depthTexture=new Ta(s.x,ri)):(O.map=new Vt(s.x,s.y),O.map.depthTexture=new Ni(s.x,s.y,ri)),O.map.depthTexture.name=K.name+".shadowMap",O.map.depthTexture.format=Mi,this.type===Sa?(O.map.depthTexture.compareFunction=z?sh:ih,O.map.depthTexture.minFilter=Wt,O.map.depthTexture.magFilter=Wt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=un,O.map.depthTexture.magFilter=un);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let ee=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();K.isPointLight!==!0&&O.updateMatrices(K,E);let ce=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let ge=0;ge<ee;ge++){let Le=O.getCamera(ge);if(K.isPointLight){let te=O.camera,se=O.matrix,ue=K.distance||te.far;ue!==te.far&&(te.far=ue,te.updateProjectionMatrix()),Oa.setFromMatrixPosition(K.matrixWorld),te.position.copy(Oa),Ah.copy(te.position),Ah.add(gm[ge]),te.up.copy(Pm[ge]),te.lookAt(Ah),te.updateMatrixWorld(),se.makeTranslation(-Oa.x,-Oa.y,-Oa.z),md.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),O._frustum.setFromProjectionMatrix(md,te.coordinateSystem,te.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(O.map),i.clear());let te=O.getViewport(ge);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),H.viewport(a)}n=O.getFrustum(ge),m(P,E,Le,K,ce,this.type)}O.isPointLightShadow!==!0&&this.type===Mr&&D(O,E),O.needsUpdate=!1}u=this.type,A.needsUpdate=!1,i.setRenderTarget(M,T,L)};function D(w,P){let E=e.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,B.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,B.needsUpdate=!0),w.mapPass===null?w.mapPass=new Vt(s.x,s.y,{format:ps,type:Jt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(P,null,E,d,g,null),B.uniforms.shadow_pass.value=w.mapPass.texture,B.uniforms.resolution.value.set(w.map.width,w.map.height),B.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(P,null,E,B,g,null)}function x(w,P,E,M){let T=null,L=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)T=L;else if(T=E.isPointLight===!0?f:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let H=T.uuid,N=P.uuid,S=c[H];S===void 0&&(S={},c[H]=S);let V=S[N];V===void 0&&(V=T.clone(),S[N]=V,P.addEventListener("dispose",b)),T=V}if(T.visible=P.visible,T.wireframe=P.wireframe,M===Mr?T.side=P.shadowSide!==null?P.shadowSide:P.side:T.side=P.shadowSide!==null?P.shadowSide:l[P.side],T.alphaMap=P.alphaMap,T.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let H=i.properties.get(T);H.light=E}return T}function m(w,P,E,M,T,L){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Mr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let S=e.update(w),V=w.material;if(Array.isArray(V)){let K=S.groups;for(let O=0,oe=K.length;O<oe;O++){let z=K[O],ee=V[z.materialIndex];if(ee&&ee.visible){let ce=x(w,ee,M,L);w.onBeforeShadow(i,w,P,E,S,ce,z),i.renderBufferDirect(E,null,S,ce,w,z),w.onAfterShadow(i,w,P,E,S,ce,z)}}}else if(V.visible){let K=x(w,V,M,L);w.onBeforeShadow(i,w,P,E,S,K,null),i.renderBufferDirect(E,null,S,K,w,null),w.onAfterShadow(i,w,P,E,S,K,null)}}let N=w.children;for(let S=0,V=N.length;S<V;S++)m(N[S],P,E,M,T,L)}function b(w){w.target.removeEventListener("dispose",b);for(let E in c){let M=c[E],T=w.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}function mm(i,e){function t(){let I=!1,fe=new Ft,ie=null,Be=new Ft(0,0,0,0);return{setMask:function(pe){ie!==pe&&!I&&(i.colorMask(pe,pe,pe,pe),ie=pe)},setLocked:function(pe){I=pe},setClear:function(pe,Pe,Ce,de,ne){ne===!0&&(pe*=de,Pe*=de,Ce*=de),fe.set(pe,Pe,Ce,de),Be.equals(fe)===!1&&(i.clearColor(pe,Pe,Ce,de),Be.copy(fe))},reset:function(){I=!1,ie=null,Be.set(-1,0,0,0)}}}function n(){let I=!1,fe=!1,ie=null,Be=null,pe=null;return{setReversed:function(Pe){if(fe!==Pe){let Ce=e.get("EXT_clip_control");Pe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),fe=Pe;let de=pe;pe=null,this.setClear(de)}},getReversed:function(){return fe},setTest:function(Pe){Pe?He(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(Pe){ie!==Pe&&!I&&(i.depthMask(Pe),ie=Pe)},setFunc:function(Pe){if(fe&&(Pe=Ku[Pe]),Be!==Pe){switch(Pe){case $o:i.depthFunc(i.NEVER);break;case ef:i.depthFunc(i.ALWAYS);break;case tf:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case nf:i.depthFunc(i.EQUAL);break;case sf:i.depthFunc(i.GEQUAL);break;case rf:i.depthFunc(i.GREATER);break;case af:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=Pe}},setLocked:function(Pe){I=Pe},setClear:function(Pe){pe!==Pe&&(pe=Pe,fe&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){I=!1,ie=null,Be=null,pe=null,fe=!1}}}function s(){let I=!1,fe=null,ie=null,Be=null,pe=null,Pe=null,Ce=null,de=null,ne=null;return{setTest:function(we){I||(we?He(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(we){fe!==we&&!I&&(i.stencilMask(we),fe=we)},setFunc:function(we,Ue,De){(ie!==we||Be!==Ue||pe!==De)&&(i.stencilFunc(we,Ue,De),ie=we,Be=Ue,pe=De)},setOp:function(we,Ue,De){(Pe!==we||Ce!==Ue||de!==De)&&(i.stencilOp(we,Ue,De),Pe=we,Ce=Ue,de=De)},setLocked:function(we){I=we},setClear:function(we){ne!==we&&(i.clearStencil(we),ne=we)},reset:function(){I=!1,fe=null,ie=null,Be=null,pe=null,Pe=null,Ce=null,de=null,ne=null}}}let r=new t,a=new n,o=new s,f={},c=new WeakMap,h={},l={},d={},B=new WeakMap,p=[],g=null,A=!1,u=null,D=null,x=null,m=null,b=null,w=null,P=null,E=new We(0,0,0),M=0,T=!1,L=null,H=null,N=null,S=null,V=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,oe=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=oe>=1):z.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=oe>=2);let ee=null,ce={},ge=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),te=new Ft().fromArray(ge),se=new Ft().fromArray(Le);function ue(I,fe,ie,Be){let pe=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(I,Pe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ie;Ce++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(fe+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return Pe}let Xe={};Xe[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Xe[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xe[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),He(i.DEPTH_TEST),a.setFunc(Hr),ot(!1),ut(Ic),He(i.CULL_FACE),Qt(Si);function He(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ne(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Rt(I,fe){return d[I]!==fe?(i.bindFramebuffer(I,fe),d[I]=fe,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=fe),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Se(I,fe){let ie=p,Be=!1;if(I){ie=B.get(fe),ie===void 0&&(ie=[],B.set(fe,ie));let pe=I.textures;if(ie.length!==pe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Ce=pe.length;Pe<Ce;Pe++)ie[Pe]=i.COLOR_ATTACHMENT0+Pe;ie.length=pe.length,Be=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Be=!0);Be&&i.drawBuffers(ie)}function rt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}let at={[Ci]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};at[mu]=i.MIN,at[Hu]=i.MAX;let Ge={[vu]:i.ZERO,[Ca]:i.ONE,[wu]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[Tu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[Nr]:i.ONE_MINUS_SRC_ALPHA,[Ru]:i.ONE_MINUS_DST_COLOR,[Eu]:i.ONE_MINUS_DST_ALPHA,[yu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function Qt(I,fe,ie,Be,pe,Pe,Ce,de,ne,we){if(I===Si){A===!0&&(Ne(i.BLEND),A=!1);return}if(A===!1&&(He(i.BLEND),A=!0),I!==Nf){if(I!==u||we!==T){if((D!==Ci||b!==Ci)&&(i.blendEquation(i.FUNC_ADD),D=Ci,b=Ci),we)switch(I){case Lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case si:i.blendFunc(i.ONE,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Oe("WebGLState: Invalid blending: ",I);break}else switch(I){case Lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qc:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",I);break}x=null,m=null,w=null,P=null,E.set(0,0,0),M=0,u=I,T=we}return}pe=pe||fe,Pe=Pe||ie,Ce=Ce||Be,(fe!==D||pe!==b)&&(i.blendEquationSeparate(at[fe],at[pe]),D=fe,b=pe),(ie!==x||Be!==m||Pe!==w||Ce!==P)&&(i.blendFuncSeparate(Ge[ie],Ge[Be],Ge[Pe],Ge[Ce]),x=ie,m=Be,w=Pe,P=Ce),(de.equals(E)===!1||ne!==M)&&(i.blendColor(de.r,de.g,de.b,ne),E.copy(de),M=ne),u=I,T=!1}function wt(I,fe){I.side===Jn?Ne(i.CULL_FACE):He(i.CULL_FACE);let ie=I.side===tn;fe&&(ie=!ie),ot(ie),I.blending===Lr&&I.transparent===!1?Qt(Si):Qt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Be=I.stencilWrite;o.setTest(Be),Be&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?He(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function ut(I){I!==pu?(He(i.CULL_FACE),I!==H&&(I===Ic?i.cullFace(i.BACK):I===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),H=I}function Ut(I){I!==N&&(O&&i.lineWidth(I),N=I)}function ft(I,fe,ie){I?(He(i.POLYGON_OFFSET_FILL),(S!==fe||V!==ie)&&(S=fe,V=ie,a.getReversed()&&(fe=-fe,ie=-ie),i.polygonOffset(fe,ie))):Ne(i.POLYGON_OFFSET_FILL)}function zt(I){I?He(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function Gt(I){I===void 0&&(I=i.TEXTURE0+K-1),ee!==I&&(i.activeTexture(I),ee=I)}function bt(I,fe,ie){ie===void 0&&(ee===null?ie=i.TEXTURE0+K-1:ie=ee);let Be=ce[ie];Be===void 0&&(Be={type:void 0,texture:void 0},ce[ie]=Be),(Be.type!==I||Be.texture!==fe)&&(ee!==ie&&(i.activeTexture(ie),ee=ie),i.bindTexture(I,fe||Xe[I]),Be.type=I,Be.texture=fe)}function J(){let I=ce[ee];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function cn(){try{i.compressedTexImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Dt(){try{i.texSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function j(){try{i.texSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function me(){try{i.texStorage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function y(){try{i.texStorage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function v(){try{i.texImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function F(){try{i.texImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Q(I){return l[I]!==void 0?l[I]:i.getParameter(I)}function Z(I,fe){l[I]!==fe&&(i.pixelStorei(I,fe),l[I]=fe)}function _(I){te.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),te.copy(I))}function re(I){se.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),se.copy(I))}function G(I,fe){let ie=c.get(fe);ie===void 0&&(ie=new WeakMap,c.set(fe,ie));let Be=ie.get(I);Be===void 0&&(Be=i.getUniformBlockIndex(fe,I.name),i.uniformBlockBinding(fe,Be,Be),ie.set(I,Be))}function q(I,fe,ie){let pe=c.get(fe).get(I);f[pe]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,ie),f[pe]=ie)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},l={},ee=null,ce={},d={},f={},B=new WeakMap,p=[],g=null,A=!1,u=null,D=null,x=null,m=null,b=null,w=null,P=null,E=new We(0,0,0),M=0,T=!1,L=null,H=null,N=null,S=null,V=null,te.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:He,disable:Ne,bindFramebuffer:Rt,drawBuffers:Se,useProgram:rt,setBlending:Qt,setMaterial:wt,setFlipSided:ot,setCullFace:ut,setLineWidth:Ut,setPolygonOffset:ft,setScissorTest:zt,activeTexture:Gt,bindTexture:bt,unbindTexture:J,compressedTexImage2D:cn,compressedTexImage3D:Pt,texImage2D:v,texImage3D:F,pixelStorei:Z,getParameter:Q,updateUBOMapping:G,uniformBlockBinding:q,texStorage2D:me,texStorage3D:y,texSubImage2D:Dt,texSubImage3D:j,compressedTexSubImage2D:ve,compressedTexSubImage3D:he,scissor:_,viewport:re,reset:Ae}}function Hm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,l=new Set,d,B=new WeakMap,p=new Set,g=new FinalizationRegistry(y=>p.delete(y)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(y,v){return A?new OffscreenCanvas(y,v):wa("canvas")}function D(y,v,F){let Q=1,Z=me(y);if((Z.width>F||Z.height>F)&&(Q=F/Math.max(Z.width,Z.height)),Q<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let _=Math.floor(Q*Z.width),re=Math.floor(Q*Z.height);d===void 0&&(d=u(_,re));let G=v?u(_,re):d;return G.width=_,G.height=re,G.getContext("2d").drawImage(y,0,0,_,re),Ve("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+_+"x"+re+")."),G}else return"data"in y&&Ve("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),y;return y}function x(y){return y.generateMipmaps}function m(y){i.generateMipmap(y)}function b(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(y,v,F,Q,Z,_=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let re;Q&&(re=e.get("EXT_texture_norm16"),re||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=v;if(v===i.RED&&(F===i.FLOAT&&(G=i.R32F),F===i.HALF_FLOAT&&(G=i.R16F),F===i.UNSIGNED_BYTE&&(G=i.R8),F===i.UNSIGNED_SHORT&&re&&(G=re.R16_EXT),F===i.SHORT&&re&&(G=re.R16_SNORM_EXT)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.R8UI),F===i.UNSIGNED_SHORT&&(G=i.R16UI),F===i.UNSIGNED_INT&&(G=i.R32UI),F===i.BYTE&&(G=i.R8I),F===i.SHORT&&(G=i.R16I),F===i.INT&&(G=i.R32I)),v===i.RG&&(F===i.FLOAT&&(G=i.RG32F),F===i.HALF_FLOAT&&(G=i.RG16F),F===i.UNSIGNED_BYTE&&(G=i.RG8),F===i.UNSIGNED_SHORT&&re&&(G=re.RG16_EXT),F===i.SHORT&&re&&(G=re.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RG8UI),F===i.UNSIGNED_SHORT&&(G=i.RG16UI),F===i.UNSIGNED_INT&&(G=i.RG32UI),F===i.BYTE&&(G=i.RG8I),F===i.SHORT&&(G=i.RG16I),F===i.INT&&(G=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGB8UI),F===i.UNSIGNED_SHORT&&(G=i.RGB16UI),F===i.UNSIGNED_INT&&(G=i.RGB32UI),F===i.BYTE&&(G=i.RGB8I),F===i.SHORT&&(G=i.RGB16I),F===i.INT&&(G=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),F===i.UNSIGNED_INT&&(G=i.RGBA32UI),F===i.BYTE&&(G=i.RGBA8I),F===i.SHORT&&(G=i.RGBA16I),F===i.INT&&(G=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_SHORT&&re&&(G=re.RGB16_EXT),F===i.SHORT&&re&&(G=re.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),v===i.RGBA){let q=_?Ha:it.getTransfer(Z);F===i.FLOAT&&(G=i.RGBA32F),F===i.HALF_FLOAT&&(G=i.RGBA16F),F===i.UNSIGNED_BYTE&&(G=q===mt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&re&&(G=re.RGBA16_EXT),F===i.SHORT&&re&&(G=re.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function P(y,v){let F;return y?v===null||v===ri||v===zs?F=i.DEPTH24_STENCIL8:v===ai?F=i.DEPTH32F_STENCIL8:v===Cr&&(F=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ri||v===zs?F=i.DEPTH_COMPONENT24:v===ai?F=i.DEPTH_COMPONENT32F:v===Cr&&(F=i.DEPTH_COMPONENT16),F}function E(y,v){return x(y)===!0||y.isFramebufferTexture&&y.minFilter!==un&&y.minFilter!==Wt?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function M(y){let v=new WeakRef(y);n.get(y).__ref=v,p.add(v),g.register(y,v,v)}function T(y){let v=n.get(y).__ref;v!==void 0&&(p.delete(v),g.unregister(v))}function L(y){N(y.target)}function H(y){S(y.target)}function N(y){y.removeEventListener("dispose",L),T(y),K(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&l.delete(y)}function S(y){y.removeEventListener("dispose",H),T(y),oe(y)}function V(){for(let y of p){let v=y.deref();v!==void 0&&(v.isRenderTarget===!0?S(v):N(v))}p.clear(),l.clear()}function K(y){let v=n.get(y);if(v.__webglInit===void 0)return;let F=y.source,Q=B.get(F);if(Q){let Z=Q[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&O(y),Object.keys(Q).length===0&&B.delete(F)}n.remove(y)}function O(y){let v=n.get(y);i.deleteTexture(v.__webglTexture);let F=y.source,Q=B.get(F);delete Q[v.__cacheKey],a.memory.textures--}function oe(y){let v=n.get(y);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=y.depthTexture;if(F&&F.renderTarget===y&&N(F),y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let _=0;_<v.__webglFramebuffer[Z].length;_++)i.deleteFramebuffer(v.__webglFramebuffer[Z][_]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Q=y.textures;for(let Z=0,_=Q.length;Z<_;Z++){let re=n.get(Q[Z]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(Q[Z])}n.remove(y)}let z=0;function ee(){z=0}function ce(){return z}function ge(y){z=y}function Le(){let y=z;return y>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,y}function te(y){let v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.mipmapsAutoUpdate),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function se(y,v){let F=n.get(y);if(y.isVideoTexture&&ve(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&F.__version!==y.version){let Q=y.image;if(Q===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(F,y,v);return}}else y.isExternalTexture&&(F.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function ue(y,v){let F=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&F.__version!==y.version){wt(F,y,v);return}else y.isExternalTexture&&(F.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function Xe(y,v){let F=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&F.__version!==y.version){wt(F,y,v);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function He(y,v){let F=n.get(y);if(y.version>0&&F.__version!==y.version){ot(F,y,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}let Ne={[of]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[ff]:i.MIRRORED_REPEAT},Rt={[un]:i.NEAREST,[Cu]:i.NEAREST_MIPMAP_NEAREST,[Ia]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[If]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Se={[zu]:i.NEVER,[rh]:i.ALWAYS,[Vu]:i.LESS,[ih]:i.LEQUAL,[ku]:i.EQUAL,[sh]:i.GEQUAL,[Ju]:i.GREATER,[Zu]:i.NOTEQUAL};function rt(y,v){if(v.type===ai&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Wt||v.magFilter===If||v.magFilter===Ia||v.magFilter===Ii||v.minFilter===Wt||v.minFilter===If||v.minFilter===Ia||v.minFilter===Ii)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Ne[v.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Ne[v.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Ne[v.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Rt[v.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Rt[v.minFilter]),v.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Se[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===un||v.minFilter!==Ia&&v.minFilter!==Ii||v.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function at(y,v){let F=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",L),M(v));let Q=v.source,Z=B.get(Q);Z===void 0&&(Z={},B.set(Q,Z));let _=te(v);if(_!==y.__cacheKey){Z[_]===void 0&&(Z[_]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Z[_].usedTimes++;let re=Z[y.__cacheKey];re!==void 0&&(Z[y.__cacheKey].usedTimes--,re.usedTimes===0&&O(v)),y.__cacheKey=_,y.__webglTexture=Z[_].texture}return F}function Ge(y,v,F){return Math.floor(Math.floor(y/F)/v)}function Qt(y,v,F,Q){let _=y.updateRanges;if(_.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,Q,v.data);else{_.sort((I,fe)=>I.start-fe.start);let re=0;for(let I=1;I<_.length;I++){let fe=_[re],ie=_[I],Be=fe.start+fe.count,pe=Ge(ie.start,v.width,4),Pe=Ge(fe.start,v.width,4);ie.start<=Be+1&&pe===Pe&&Ge(ie.start+ie.count-1,v.width,4)===pe?fe.count=Math.max(fe.count,ie.start+ie.count-fe.start):(++re,_[re]=ie)}_.length=re+1;let G=t.getParameter(i.UNPACK_ROW_LENGTH),q=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let I=0,fe=_.length;I<fe;I++){let ie=_[I],Be=Math.floor(ie.start/4),pe=Math.ceil(ie.count/4),Pe=Be%v.width,Ce=Math.floor(Be/v.width),de=pe,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,Pe,Ce,de,ne,F,Q,v.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,G),t.pixelStorei(i.UNPACK_SKIP_PIXELS,q),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function wt(y,v,F){let Q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=i.TEXTURE_3D);let Z=at(y,v),_=v.source;t.bindTexture(Q,y.__webglTexture,i.TEXTURE0+F);let re=n.get(_);if(_.version!==re.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ne=it.getPrimaries(it.workingColorSpace),we=v.colorSpace===Ui?null:it.getPrimaries(v.colorSpace),Ue=v.colorSpace===Ui||ne===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let q=D(v.image,!1,s.maxTextureSize);q=he(v,q);let Ae=r.convert(v.format,v.colorSpace),I=r.convert(v.type),fe=w(v.internalFormat,Ae,I,v.normalized,v.colorSpace,v.isVideoTexture);rt(Q,v);let ie,Be=v.mipmaps,pe=v.isVideoTexture!==!0,Pe=re.__version===void 0||Z===!0,Ce=_.dataReady,de=E(v,q);if(v.isDepthTexture)fe=P(v.format===Qi,v.type),Pe&&(pe?t.texStorage2D(i.TEXTURE_2D,1,fe,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,fe,q.width,q.height,0,Ae,I,null));else if(v.isDataTexture)if(Be.length>0){pe&&Pe&&t.texStorage2D(i.TEXTURE_2D,de,fe,Be[0].width,Be[0].height);for(let ne=0,we=Be.length;ne<we;ne++)ie=Be[ne],pe?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ie.width,ie.height,Ae,I,ie.data):t.texImage2D(i.TEXTURE_2D,ne,fe,ie.width,ie.height,0,Ae,I,ie.data);v.generateMipmaps=!1}else pe?(Pe&&t.texStorage2D(i.TEXTURE_2D,de,fe,q.width,q.height),Ce&&Qt(v,q,Ae,I)):t.texImage2D(i.TEXTURE_2D,0,fe,q.width,q.height,0,Ae,I,q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pe&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,fe,Be[0].width,Be[0].height,q.depth);for(let ne=0,we=Be.length;ne<we;ne++)if(ie=Be[ne],v.format!==oi)if(Ae!==null)if(pe){if(Ce)if(v.layerUpdates.size>0){let Ue=uh(ie.width,ie.height,v.format,v.type);for(let De of v.layerUpdates){let je=ie.data.subarray(De*Ue/ie.data.BYTES_PER_ELEMENT,(De+1)*Ue/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,De,ie.width,ie.height,1,Ae,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ie.width,ie.height,q.depth,Ae,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,fe,ie.width,ie.height,q.depth,0,ie.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ie.width,ie.height,q.depth,Ae,I,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,fe,ie.width,ie.height,q.depth,0,Ae,I,ie.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pe&&Pe&&t.texStorage2D(i.TEXTURE_2D,de,fe,Be[0].width,Be[0].height);for(let ne=0,we=Be.length;ne<we;ne++)ie=Be[ne],v.format!==oi?Ae!==null?pe?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,ie.width,ie.height,Ae,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,fe,ie.width,ie.height,0,ie.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ie.width,ie.height,Ae,I,ie.data):t.texImage2D(i.TEXTURE_2D,ne,fe,ie.width,ie.height,0,Ae,I,ie.data)}else if(v.isDataArrayTexture)if(pe){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,fe,q.width,q.height,q.depth),Ce)if(v.layerUpdates.size>0){let ne=uh(q.width,q.height,v.format,v.type);for(let we of v.layerUpdates){let Ue=q.data.subarray(we*ne/q.data.BYTES_PER_ELEMENT,(we+1)*ne/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,q.width,q.height,1,Ae,I,Ue)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,Ae,I,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,q.width,q.height,q.depth,0,Ae,I,q.data);else if(v.isData3DTexture)pe?(Pe&&t.texStorage3D(i.TEXTURE_3D,de,fe,q.width,q.height,q.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,Ae,I,q.data)):t.texImage3D(i.TEXTURE_3D,0,fe,q.width,q.height,q.depth,0,Ae,I,q.data);else if(v.isFramebufferTexture){if(Pe)if(pe)t.texStorage2D(i.TEXTURE_2D,de,fe,q.width,q.height);else{let ne=q.width,we=q.height;for(let Ue=0;Ue<de;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,fe,ne,we,0,Ae,I,null),ne>>=1,we>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),q.parentNode!==ne){ne.appendChild(q),l.add(v),ne.onpaint=we=>{let Ue=we.changedElements;for(let De of l)Ue.includes(De.image)&&(De.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,q);else{let Ue=i.RGBA,De=i.RGBA,je=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ue,De,je,q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Be.length>0){if(pe&&Pe){let ne=me(Be[0]);t.texStorage2D(i.TEXTURE_2D,de,fe,ne.width,ne.height)}for(let ne=0,we=Be.length;ne<we;ne++)ie=Be[ne],pe?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ae,I,ie):t.texImage2D(i.TEXTURE_2D,ne,fe,Ae,I,ie);v.generateMipmaps=!1}else if(pe){if(Pe){let ne=me(q);t.texStorage2D(i.TEXTURE_2D,de,fe,ne.width,ne.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,I,q)}else t.texImage2D(i.TEXTURE_2D,0,fe,Ae,I,q);x(v)&&v.mipmapsAutoUpdate===!0&&m(Q),re.__version=_.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function ot(y,v,F){if(v.image.length!==6)return;let Q=at(y,v),Z=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+F);let _=n.get(Z);if(Z.version!==_.__version||Q===!0){t.activeTexture(i.TEXTURE0+F);let re=it.getPrimaries(it.workingColorSpace),G=v.colorSpace===Ui?null:it.getPrimaries(v.colorSpace),q=v.colorSpace===Ui||re===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let Ae=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,fe=[];for(let De=0;De<6;De++)!Ae&&!I?fe[De]=D(v.image[De],!0,s.maxCubemapSize):fe[De]=I?v.image[De].image:v.image[De],fe[De]=he(v,fe[De]);let ie=fe[0],Be=r.convert(v.format,v.colorSpace),pe=r.convert(v.type),Pe=w(v.internalFormat,Be,pe,v.normalized,v.colorSpace),Ce=v.isVideoTexture!==!0,de=_.__version===void 0||Q===!0,ne=Z.dataReady,we=E(v,ie);rt(i.TEXTURE_CUBE_MAP,v);let Ue;if(v.isDepthTexture){if(Pe=P(v.format===Qi,v.type),de)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,ie.width,ie.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Pe,ie.width,ie.height,0,Be,pe,null)}else if(Ae){Ce&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Pe,ie.width,ie.height);for(let De=0;De<6;De++){Ue=fe[De].mipmaps;for(let je=0;je<Ue.length;je++){let ct=Ue[je];v.format!==oi?Be!==null?Ce?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,je,0,0,ct.width,ct.height,Be,ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,je,Pe,ct.width,ct.height,0,ct.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,je,0,0,ct.width,ct.height,Be,pe,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,je,Pe,ct.width,ct.height,0,Be,pe,ct.data)}}}else{if(Ue=v.mipmaps,Ce&&de){Ue.length>0&&we++;let De=me(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Pe,De.width,De.height)}for(let De=0;De<6;De++)if(I){Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,fe[De].width,fe[De].height,Be,pe,fe[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Pe,fe[De].width,fe[De].height,0,Be,pe,fe[De].data);for(let je=0;je<Ue.length;je++){let Fn=Ue[je].image[De].image;Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,je+1,0,0,Fn.width,Fn.height,Be,pe,Fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,je+1,Pe,Fn.width,Fn.height,0,Be,pe,Fn.data)}}else{Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Be,pe,fe[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Pe,Be,pe,fe[De]);for(let je=0;je<Ue.length;je++){let ct=Ue[je];Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,je+1,0,0,Be,pe,ct.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,je+1,Pe,Be,pe,ct.image[De])}}}x(v)&&v.mipmapsAutoUpdate===!0&&m(i.TEXTURE_CUBE_MAP),_.__version=Z.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function ut(y,v,F,Q,Z,_){let re=r.convert(F.format,F.colorSpace),G=r.convert(F.type),q=w(F.internalFormat,re,G,F.normalized,F.colorSpace),Ae=n.get(v),I=n.get(F);if(I.__renderTarget=v,!Ae.__hasExternalTextures){let fe=Math.max(1,v.width>>_),ie=Math.max(1,v.height>>_);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,_,q,fe,ie,v.depth,0,re,G,null):t.texImage2D(Z,_,q,fe,ie,0,re,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),j(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,I.__webglTexture,0,Dt(v)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,I.__webglTexture,_),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(y,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,y),v.depthBuffer){let Q=v.depthTexture,Z=Q&&Q.isDepthTexture?Q.type:null,_=P(v.stencilBuffer,Z),re=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;j(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(v),_,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(v),_,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,_,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,y)}else{let Q=v.textures;for(let Z=0;Z<Q.length;Z++){let _=Q[Z],re=r.convert(_.format,_.colorSpace),G=r.convert(_.type),q=w(_.internalFormat,re,G,_.normalized,_.colorSpace);j(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(v),q,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(v),q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,q,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(y,v,F){let Q=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(v.depthTexture);Z.__renderTarget=v;let _=Q?v.depthTexture.image[0]:v.depthTexture.image;(!Z.__webglTexture||_.width!==v.width||_.height!==v.height)&&(_.width=v.width,_.height=v.height,v.depthTexture.needsUpdate=!0),Q?He(v.depthTexture,0):se(v.depthTexture,0);let re=Z.__webglTexture,G=Dt(v),q=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Ae=v.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Mi)j(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,q,re,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,q,re,0);else if(v.depthTexture.format===Qi)j(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,q,re,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,q,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(y){let v=n.get(y),F=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){let Q=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",Z)};Q.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=Q}if(y.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let Q=0;Q<6;Q++)ft(v.__webglFramebuffer[Q],y,Q);else y.texture.mipmaps.length>0?ft(v.__webglFramebuffer[0],y,0):ft(v.__webglFramebuffer,y,0);else if(F){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=i.createRenderbuffer(),Ut(v.__webglDepthbuffer[Q],y,!1);else{let Z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_=v.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,_),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,_)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ut(v.__webglDepthbuffer,y,!1);else{let Z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,_)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(y,v,F){let Q=n.get(y);v!==void 0&&ut(Q.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&zt(y)}function bt(y){let v=y.texture,F=n.get(y),Q=n.get(v);y.addEventListener("dispose",H),M(y);let Z=y.textures,_=y.isWebGLCubeRenderTarget===!0,re=Z.length>1;if(re||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=v.version,a.memory.textures++),_){F.__webglFramebuffer=[];for(let G=0;G<6;G++)if(v.mipmaps.length>0){F.__webglFramebuffer[G]=[];for(let q=0;q<v.mipmaps.length;q++)F.__webglFramebuffer[G][q]=i.createFramebuffer()}else F.__webglFramebuffer[G]=i.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let G=0;G<v.mipmaps.length;G++)F.__webglFramebuffer[G]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(re)for(let G=0,q=Z.length;G<q;G++){let Ae=n.get(Z[G]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&j(y)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let G=0;G<Z.length;G++){let q=Z[G];F.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[G]);let Ae=r.convert(q.format,q.colorSpace),I=r.convert(q.type),fe=w(q.internalFormat,Ae,I,q.normalized,q.colorSpace,y.isXRRenderTarget===!0),ie=Dt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,fe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,F.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(F.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),rt(i.TEXTURE_CUBE_MAP,v);for(let G=0;G<6;G++)if(v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)ut(F.__webglFramebuffer[G][q],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,q);else ut(F.__webglFramebuffer[G],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);x(v)?m(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(re){for(let G=0,q=Z.length;G<q;G++){let Ae=Z[G],I=n.get(Ae),fe=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(fe=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,I.__webglTexture),rt(fe,Ae),ut(F.__webglFramebuffer,y,Ae,i.COLOR_ATTACHMENT0+G,fe,0),x(Ae)&&m(fe)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(G=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,Q.__webglTexture),rt(G,v),v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)ut(F.__webglFramebuffer[q],y,v,i.COLOR_ATTACHMENT0,G,q);else ut(F.__webglFramebuffer,y,v,i.COLOR_ATTACHMENT0,G,0);x(v)?m(G):v.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&zt(y)}function J(y){let v=y.textures;for(let F=0,Q=v.length;F<Q;F++){let Z=v[F];if(x(Z)&&Z.mipmapsAutoUpdate===!0){let _=b(y),re=n.get(Z).__webglTexture;t.bindTexture(_,re),m(_),t.unbindTexture()}}}let cn=[];function Pt(y){if(y.samples>0){if(j(y)===!1){let v=y.textures,F=y.width,Q=y.height,Z=i.COLOR_BUFFER_BIT,_=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(y),G=v.length>1;if(G)for(let Ae=0;Ae<v.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Ae=0;Ae<v.length;Ae++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[Ae]);let I=n.get(v[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,F,Q,0,0,F,Q,Z,i.NEAREST),f===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+Ae),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&cn.push(_),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let Ae=0;Ae<v.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,re.__webglColorRenderbuffer[Ae]);let I=n.get(v[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&f){let v=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Dt(y){return Math.min(s.maxSamples,y.samples)}function j(y){let v=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ve(y){let v=a.render.frame;h.get(y)!==v&&(h.set(y,v),y.update())}function he(y,v){let F=y.colorSpace,Q=y.format,Z=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||F!==Ns&&F!==Ui&&(it.getTransfer(F)===mt?(Q!==oi||Z!==Cn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",F)),v}function me(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=ee,this.getTextureUnits=ce,this.setTextureUnits=ge,this.setTexture2D=se,this.setTexture2DArray=ue,this.setTexture3D=Xe,this.setTextureCube=He,this.rebindTextures=Gt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=j,this.dispose=V}function vm(i,e){function t(n,s=Ui){let r,a=it.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Uf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wc)return i.BYTE;if(n===qc)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Qf)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Jt)return i.HALF_FLOAT;if(n===eh)return i.ALPHA;if(n===th)return i.RGB;if(n===oi)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===Qa)return i.RED;if(n===Vf)return i.RED_INTEGER;if(n===ps)return i.RG;if(n===kf)return i.RG_INTEGER;if(n===Jf)return i.RGBA_INTEGER;if(n===Ua||n===za||n===Va||n===ka)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zf||n===jf||n===Of||n===Gf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Of)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yf||n===Kf||n===Wf||n===qf||n===_f||n===Ja||n===$f)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yf||n===Kf)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wf)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qf)return r.COMPRESSED_R11_EAC;if(n===_f)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ja)return r.COMPRESSED_RG11_EAC;if(n===$f)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===e0||n===t0||n===n0||n===i0||n===s0||n===r0||n===a0||n===o0||n===f0||n===c0||n===h0||n===l0||n===u0||n===d0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===e0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===t0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===n0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===i0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===s0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===r0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===a0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===o0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===f0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===c0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===h0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===l0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===u0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===d0)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===A0||n===p0||n===B0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===A0)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===p0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===B0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===g0||n===P0||n===Za||n===D0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===g0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===P0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===D0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bm=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new et({vertexShader:wm,fragmentShader:bm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends di{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",f=1,c=null,h=null,l=null,d=null,B=null,p=null,g=typeof XRWebGLBinding<"u",A=new Hh,u={},D=t.getContextAttributes(),x=null,m=null,b=[],w=[],P=new ke,E=null,M=null,T=new bn;T.viewport=new Ft;let L=new bn;L.viewport=new Ft;let H=[T,L],N=new Lf,S=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let se=b[te];return se===void 0&&(se=new br,b[te]=se),se.getTargetRaySpace()},this.getControllerGrip=function(te){let se=b[te];return se===void 0&&(se=new br,b[te]=se),se.getGripSpace()},this.getHand=function(te){let se=b[te];return se===void 0&&(se=new br,b[te]=se),se.getHandSpace()};function K(te){let se=w.indexOf(te.inputSource);if(se===-1)return;let ue=b[se];ue!==void 0&&(ue.update(te.inputSource,te.frame,c||a),ue.dispatchEvent({type:te.type,data:te.inputSource}))}function O(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",oe);for(let te=0;te<b.length;te++){let se=w[te];se!==null&&(w[te]=null,b[te].disconnect(se))}S=null,V=null,A.reset();for(let te in u)delete u[te];if(e.setRenderTarget(x),B=null,d=null,l=null,s=null,m=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),M!==null){let te=M.camera;te.fov=M.fov,te.zoom=M.zoom,te.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:B},this.getBinding=function(){return l===null&&g&&(l=new XRWebGLBinding(s,t)),l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",O),s.addEventListener("inputsourceschange",oe),D.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Xe=null,He=null;D.depth&&(He=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=D.stencil?Qi:Mi,Xe=D.stencil?zs:ri);let Ne={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:r};l=this.getBinding(),d=l.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new Vt(d.textureWidth,d.textureHeight,{format:oi,type:Cn,depthTexture:new Ni(d.textureWidth,d.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:r};B=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:B}),e.setPixelRatio(1),e.setSize(B.framebufferWidth,B.framebufferHeight,!1),m=new Vt(B.framebufferWidth,B.framebufferHeight,{format:oi,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:B.ignoreDepthValues===!1,resolveStencilBuffer:B.ignoreDepthValues===!1,storeMultisampledDepthBuffer:B.ignoreDepthValues===!1,storeMultisampledStencilBuffer:B.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(f),c=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function oe(te){for(let se=0;se<te.removed.length;se++){let ue=te.removed[se],Xe=w.indexOf(ue);Xe>=0&&(w[Xe]=null,b[Xe].disconnect(ue))}for(let se=0;se<te.added.length;se++){let ue=te.added[se],Xe=w.indexOf(ue);if(Xe===-1){for(let Ne=0;Ne<b.length;Ne++)if(Ne>=w.length){w.push(ue),Xe=Ne;break}else if(w[Ne]===null){w[Ne]=ue,Xe=Ne;break}if(Xe===-1)break}let He=b[Xe];He&&He.connect(ue)}}function z(te,se){se===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(se.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let se=te.near,ue=te.far;A.texture!==null&&(A.depthNear>0&&(se=A.depthNear),A.depthFar>0&&(ue=A.depthFar)),N.near=L.near=T.near=se,N.far=L.far=T.far=ue,(S!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),S=N.near,V=N.far),N.layers.mask=te.layers.mask|6,T.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Xe=te.parent,He=N.cameras;z(N,Xe);for(let Ne=0;Ne<He.length;Ne++)z(He[Ne],Xe);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),M===null&&te.isPerspectiveCamera&&(M={camera:te,fov:te.fov,zoom:te.zoom}),ee(te,N,Xe)};function ee(te,se,ue){ue===null?te.matrix.copy(se.matrixWorld):(te.matrix.copy(ue.matrixWorld),te.matrix.invert(),te.matrix.multiply(se.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(se.projectionMatrix),te.projectionMatrixInverse.copy(se.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=hf*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&B===null))return f},this.setFoveation=function(te){f=te,d!==null&&(d.fixedFoveation=te),B!==null&&B.fixedFoveation!==void 0&&(B.fixedFoveation=te)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(N)},this.getCameraTexture=function(te){return u[te]};let ce=null;function ge(te,se){if(h=se.getViewerPose(c||a),p=se,h!==null){let ue=h.views;B!==null&&(e.setRenderTargetFramebuffer(m,B.framebuffer),e.setRenderTarget(m));let Xe=!1;ue.length!==N.cameras.length&&(N.cameras.length=0,Xe=!0);for(let Se=0;Se<ue.length;Se++){let rt=ue[Se],at=null;if(B!==null)at=B.getViewport(rt);else{let Qt=l.getViewSubImage(d,rt);at=Qt.viewport,Se===0&&(e.setRenderTargetTextures(m,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(m))}let Ge=H[Se];Ge===void 0&&(Ge=new bn,Ge.layers.enable(Se),Ge.viewport=new Ft,H[Se]=Ge),Ge.matrix.fromArray(rt.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(rt.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(at.x,at.y,at.width,at.height),Se===0&&(N.matrix.copy(Ge.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Xe===!0&&N.cameras.push(Ge)}let He=s.enabledFeatures;if(He&&He.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){l=n.getBinding();let Se=l.getDepthInformation(ue[0]);Se&&Se.isValid&&Se.texture&&A.init(Se,s.renderState)}if(He&&He.includes("camera-access")&&g){e.state.unbindTexture(),l=n.getBinding();for(let Se=0;Se<ue.length;Se++){let rt=ue[Se].camera;if(rt){let at=u[rt];at||(at=new ya,u[rt]=at);let Ge=l.getCameraImage(rt);at.sourceTexture=Ge}}}}for(let ue=0;ue<b.length;ue++){let Xe=w[ue],He=b[ue];Xe!==null&&He!==void 0&&He.update(Xe,se,c||a)}ce&&ce(te,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}let Le=new Hd;Le.setAnimationLoop(ge),this.setAnimationLoop=function(te){ce=te},this.dispose=function(){}}},xm=new dt,Fd=new Ze;Fd.set(-1,0,0,0,1,0,0,0,1);function Em(i,e){function t(A,u){A.matrixAutoUpdate===!0&&A.updateMatrix(),u.value.copy(A.matrix)}function n(A,u){u.color.getRGB(A.fogColor.value,ch(i)),u.isFog?(A.fogNear.value=u.near,A.fogFar.value=u.far):u.isFogExp2&&(A.fogDensity.value=u.density)}function s(A,u,D,x,m){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(A,u):u.isMeshLambertMaterial?(r(A,u),u.envMap&&(A.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(A,u),l(A,u)):u.isMeshPhongMaterial?(r(A,u),h(A,u),u.envMap&&(A.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(A,u),d(A,u),u.isMeshPhysicalMaterial&&B(A,u,m)):u.isMeshMatcapMaterial?(r(A,u),p(A,u)):u.isMeshDepthMaterial?r(A,u):u.isMeshDistanceMaterial?(r(A,u),g(A,u)):u.isMeshNormalMaterial?r(A,u):u.isLineBasicMaterial?(a(A,u),u.isLineDashedMaterial&&o(A,u)):u.isPointsMaterial?f(A,u,D,x):u.isSpriteMaterial?c(A,u):u.isShadowMaterial?(A.color.value.copy(u.color),A.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(A,u){A.opacity.value=u.opacity,u.color&&A.diffuse.value.copy(u.color),u.emissive&&A.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(A.map.value=u.map,t(u.map,A.mapTransform)),u.alphaMap&&(A.alphaMap.value=u.alphaMap,t(u.alphaMap,A.alphaMapTransform)),u.bumpMap&&(A.bumpMap.value=u.bumpMap,t(u.bumpMap,A.bumpMapTransform),A.bumpScale.value=u.bumpScale,u.side===tn&&(A.bumpScale.value*=-1)),u.normalMap&&(A.normalMap.value=u.normalMap,t(u.normalMap,A.normalMapTransform),A.normalScale.value.copy(u.normalScale),u.side===tn&&A.normalScale.value.negate()),u.displacementMap&&(A.displacementMap.value=u.displacementMap,t(u.displacementMap,A.displacementMapTransform),A.displacementScale.value=u.displacementScale,A.displacementBias.value=u.displacementBias),u.emissiveMap&&(A.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,A.emissiveMapTransform)),u.specularMap&&(A.specularMap.value=u.specularMap,t(u.specularMap,A.specularMapTransform)),u.alphaTest>0&&(A.alphaTest.value=u.alphaTest);let D=e.get(u),x=D.envMap,m=D.envMapRotation;x&&(A.envMap.value=x,A.envMapRotation.value.setFromMatrix4(xm.makeRotationFromEuler(m)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(Fd),A.reflectivity.value=u.reflectivity,A.ior.value=u.ior,A.refractionRatio.value=u.refractionRatio),u.lightMap&&(A.lightMap.value=u.lightMap,A.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,A.lightMapTransform)),u.aoMap&&(A.aoMap.value=u.aoMap,A.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,A.aoMapTransform))}function a(A,u){A.diffuse.value.copy(u.color),A.opacity.value=u.opacity,u.map&&(A.map.value=u.map,t(u.map,A.mapTransform))}function o(A,u){A.dashSize.value=u.dashSize,A.totalSize.value=u.dashSize+u.gapSize,A.scale.value=u.scale}function f(A,u,D,x){A.diffuse.value.copy(u.color),A.opacity.value=u.opacity,A.size.value=u.size*D,A.scale.value=x*.5,u.map&&(A.map.value=u.map,t(u.map,A.uvTransform)),u.alphaMap&&(A.alphaMap.value=u.alphaMap,t(u.alphaMap,A.alphaMapTransform)),u.alphaTest>0&&(A.alphaTest.value=u.alphaTest)}function c(A,u){A.diffuse.value.copy(u.color),A.opacity.value=u.opacity,A.rotation.value=u.rotation,u.map&&(A.map.value=u.map,t(u.map,A.mapTransform)),u.alphaMap&&(A.alphaMap.value=u.alphaMap,t(u.alphaMap,A.alphaMapTransform)),u.alphaTest>0&&(A.alphaTest.value=u.alphaTest)}function h(A,u){A.specular.value.copy(u.specular),A.shininess.value=Math.max(u.shininess,1e-4)}function l(A,u){u.gradientMap&&(A.gradientMap.value=u.gradientMap)}function d(A,u){A.metalness.value=u.metalness,u.metalnessMap&&(A.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,A.metalnessMapTransform)),A.roughness.value=u.roughness,u.roughnessMap&&(A.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,A.roughnessMapTransform)),u.envMap&&(A.envMapIntensity.value=u.envMapIntensity)}function B(A,u,D){A.ior.value=u.ior,u.diffuseRoughness>0&&(A.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),u.sheen>0&&(A.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),A.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(A.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,A.sheenColorMapTransform)),u.sheenRoughnessMap&&(A.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,A.sheenRoughnessMapTransform))),u.clearcoat>0&&(A.clearcoat.value=u.clearcoat,A.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(A.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,A.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(A.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===tn&&A.clearcoatNormalScale.value.negate())),u.dispersion>0&&(A.dispersion.value=u.dispersion),u.retroreflectivity>0&&(A.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(A.iridescence.value=u.iridescence,A.iridescenceIOR.value=u.iridescenceIOR,A.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(A.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,A.iridescenceMapTransform)),u.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),u.transmission>0&&(A.transmission.value=u.transmission,A.transmissionSamplerMap.value=D.texture,A.transmissionSamplerSize.value.set(D.width,D.height),u.transmissionMap&&(A.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,A.transmissionMapTransform)),A.thickness.value=u.thickness,u.thicknessMap&&(A.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=u.attenuationDistance,A.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(A.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(A.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=u.specularIntensity,A.specularColor.value.copy(u.specularColor),u.specularColorMap&&(A.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,A.specularColorMapTransform)),u.specularIntensityMap&&(A.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,A.specularIntensityMapTransform))}function p(A,u){u.matcap&&(A.matcap.value=u.matcap)}function g(A,u){let D=e.get(u).light;A.referencePosition.value.setFromMatrixPosition(D.matrixWorld),A.nearDistance.value=D.shadow.camera.near,A.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xm(i,e,t,n){let s={},r={};function a(D,x){let m=x.program;n.uniformBlockBinding(D,m,s[D.id])}function o(D,x){let m=s[D.id];m===void 0&&(p(D),m=f(D),s[D.id]=m,D.addEventListener("dispose",A));let b=x.program;n.updateUBOMapping(D,b);let w=e.render.frame;r[D.id]!==w&&(c(D),r[D.id]=w)}function f(D){let x=i.createBuffer(),m=D.__size,b=D.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,m,b),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function c(D){let x=s[D.id],m=D.uniforms,b=D.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,P=m.length;w<P;w++){let E=m[w];if(Array.isArray(E))for(let M=0,T=E.length;M<T;M++)h(E[M],w,M,b);else h(E,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(D,x,m,b){if(d(D,x,m,b)===!0){let w=D.__offset,P=D.value;if(Array.isArray(P)){let E=0;for(let M=0;M<P.length;M++){let T=P[M],L=g(T,!0);l(T,D.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else l(P,D.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,D.__data)}}function l(D,x,m){typeof D=="number"||typeof D=="boolean"?x[m]=D:D.isMatrix3?(x[m]=D.elements[0],x[m+1]=D.elements[1],x[m+2]=D.elements[2],x[m+3]=0,x[m+4]=D.elements[3],x[m+5]=D.elements[4],x[m+6]=D.elements[5],x[m+7]=0,x[m+8]=D.elements[6],x[m+9]=D.elements[7],x[m+10]=D.elements[8],x[m+11]=0):ArrayBuffer.isView(D)?x.set(D.subarray(0,x.length-m),m):D.toArray(x,m)}function d(D,x,m,b){let w=D.value,P=x+"_"+m;if(Array.isArray(w)){b[P]===void 0&&(b[P]=[]);let E=b[P],M=!1;for(let T=0;T<w.length;T++)B(w[T],E,T)===!0&&(M=!0);return M}return B(w,b,P)}function B(D,x,m){if(x[m]===void 0)return typeof D=="number"||typeof D=="boolean"?x[m]=D:ArrayBuffer.isView(D)?x[m]=D.slice():x[m]=D.clone(),!0;{let b=x[m];if(typeof D=="number"||typeof D=="boolean"){if(b!==D)return x[m]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(b.equals(D)===!1)return b.copy(D),!0}}return!1}function p(D){let x=D.uniforms,m=0,b=16;for(let P=0,E=x.length;P<E;P++){let M=Array.isArray(x[P])?x[P]:[x[P]];for(let T=0,L=M.length;T<L;T++){let H=M[T],N=Array.isArray(H.value)?H.value:[H.value],S=Array.isArray(x[P])||Array.isArray(H.value),V=m;for(let O=0,oe=N.length;O<oe;O++){let z=N[O],ee=g(z,S),ce=m%b,ge=ce%ee.boundary,Le=ce+ge;m+=ge,Le!==0&&b-Le<ee.storage&&(m+=b-Le),O===0&&(V=m),m+=ee.storage}let K=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new K((m-V)/Float32Array.BYTES_PER_ELEMENT),H.__offset=V}}let w=m%b;return w>0&&(m+=b-w),D.__size=m,D.__cache={},this}function g(D,x){let m={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(m.boundary=4,m.storage=4):D.isVector2?(m.boundary=8,m.storage=8):D.isVector3||D.isColor?(m.boundary=16,m.storage=12):D.isVector4?(m.boundary=16,m.storage=16):D.isMatrix3?(m.boundary=16,m.storage=48):D.isMatrix4?(m.boundary=16,m.storage=64):D.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(m.boundary=16,m.storage=D.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",D),x===!0&&(m.boundary=16,m.storage=Math.ceil(m.storage/16)*16),m}function A(D){let x=D.target;x.removeEventListener("dispose",A),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(let D in s)i.deleteBuffer(s[D]);s={},r={}}return{bind:a,update:o,dispose:u}}var Rm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Tm(){return pi===null&&(pi=new Xr(Rm,16,16,ps,Jt),pi.name="DFG_LUT",pi.minFilter=Wt,pi.magFilter=Wt,pi.wrapS=ui,pi.wrapT=ui,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var w0=class{constructor(e={}){let{canvas:t=Ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:d=!1,outputBufferType:B=Cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=B,A=new Set([Jf,kf,Vf]),u=new Set([Cn,ri,Cr,zs,Uf,zf]),D=new Uint32Array(4),x=new Int32Array(4),m={textures:[],min:[],max:[],resolution:[]},b=null,w=null,P=[],E=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,H=null,N=null,S=null,V=null;this._outputColorSpace=Nn;let K=0,O=0,oe=null,z=-1,ee=null,ce=new Ft,ge=new Ft,Le=null,te=new We(0),se=0,ue=t.width,Xe=t.height,He=1,Ne=null,Rt=null,Se=new Ft(0,0,ue,Xe),rt=new Ft(0,0,ue,Xe),at=!1,Ge=new Cs,Qt=new Af,wt=!1,ot=!1,ut=new dt,Ut=new C,ft=new Ft,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function bt(){return oe===null?He:1}let J=n;function cn(R,U){return t.getContext(R,U)}let Pt,Dt,j,ve,he,me,y,v,F,Q,Z,_,re,G,q,Ae,I,fe,ie,Be,pe,Pe,Ce;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",De,!1),J===null){let U="webgl2";if(J=cn(U,R),J===null)throw cn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(R){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Oe("WebGLRenderer: "+R.message),R}function de(){Pt=new z3(J),Pt.init(),pe=new vm(J,Pt),Dt=new T3(J,Pt,e,pe),j=new mm(J,Pt),Dt.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),N=J.createFramebuffer(),S=J.createFramebuffer(),V=J.createFramebuffer(),ve=new J3(J),he=new am,me=new Hm(J,Pt,j,he,Dt,pe,ve),y=new U3(T),v=new jg(J),Pe=new X3(J,v),F=new V3(J,v,ve,Pe),Q=new j3(J,F,v,Pe,ve),fe=new Z3(J,Dt,me),q=new y3(he),Z=new rm(T,y,Pt,Dt,Pe,q),_=new Em(T,he),re=new fm,G=new Am(Pt),I=new E3(T,y,j,Q,p,f),Ae=new Dm(T,Q,Dt),Ce=new Xm(J,ve,Dt,j),ie=new R3(J,Pt,ve),Be=new k3(J,Pt,ve),ve.programs=Z.programs,T.capabilities=Dt,T.extensions=Pt,T.properties=he,T.renderLists=re,T.shadowMap=Ae,T.state=j,T.info=ve}g!==Cn&&(M=new G3(g,t.width,t.height,o,s,r));let ne=new vh(T,J);this.xr=ne,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let R=Pt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Pt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return He},this.setPixelRatio=function(R){R!==void 0&&(He=R,this.setSize(ue,Xe,!1))},this.getSize=function(R){return R.set(ue,Xe)},this.setSize=function(R,U,$=!0){if(ne.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=R,Xe=U,t.width=Math.floor(R*He),t.height=Math.floor(U*He),$===!0&&(t.style.width=R+"px",t.style.height=U+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(ue*He,Xe*He).floor()},this.setDrawingBufferSize=function(R,U,$){ue=R,Xe=U,He=$,t.width=Math.floor(R*$),t.height=Math.floor(U*$),this.setViewport(0,0,R,U)},this.setEffects=function(R){if(g===Cn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let U=0;U<R.length;U++)if(R[U].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ce)},this.getViewport=function(R){return R.copy(Se)},this.setViewport=function(R,U,$,Y){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,U,$,Y),j.viewport(ce.copy(Se).multiplyScalar(bt()).round())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,U,$,Y){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,U,$,Y),j.scissor(ge.copy(rt).multiplyScalar(bt()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(R){j.setScissorTest(at=R)},this.setOpaqueSort=function(R){Ne=R},this.setTransparentSort=function(R){Rt=R},this.getClearColor=function(R){return R.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(R=!0,U=!0,$=!0){let Y=0;if(R){let W=!1;if(oe!==null){let xe=oe.texture.format;W=A.has(xe)}if(W){let xe=oe.texture.type,ye=u.has(xe),be=I.getClearColor(),Te=I.getClearAlpha(),Qe=be.r,Ye=be.g,tt=be.b;ye?(D[0]=Qe,D[1]=Ye,D[2]=tt,D[3]=Te,J.clearBufferuiv(J.COLOR,0,D)):(x[0]=Qe,x[1]=Ye,x[2]=tt,x[3]=Te,J.clearBufferiv(J.COLOR,0,x))}else Y|=J.COLOR_BUFFER_BIT}U&&(Y|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&J.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),H=R},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",De,!1),I.dispose(),re.dispose(),G.dispose(),me.dispose(),he.dispose(),y.dispose(),Q.dispose(),F.dispose(),Pe.dispose(),Ce.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Ml),ne.removeEventListener("sessionend",Ll),Xs.stop()};function we(R){R.preventDefault(),oh("WebGLRenderer: Context Lost."),L=!0}function Ue(){oh("WebGLRenderer: Context Restored."),L=!1;let R=ve.autoReset,U=Ae.enabled,$=Ae.autoUpdate,Y=Ae.needsUpdate,W=Ae.type;de(),ve.autoReset=R,Ae.enabled=U,Ae.autoUpdate=$,Ae.needsUpdate=Y,Ae.type=W}function De(R){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function je(R){let U=R.target;U.removeEventListener("dispose",je),ct(U)}function ct(R){Fn(R),he.remove(R)}function Fn(R){let U=he.get(R).programs;U!==void 0&&(U.forEach(function($){Z.releaseProgram($)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,$,Y,W,xe){U===null&&(U=zt);let ye=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=eg(R,U,$,Y,W);j.setMaterial(Y,ye);let Te=$.index,Qe=1;if(Y.wireframe===!0){if(Te=F.getWireframeAttribute($),Te===void 0)return;Qe=2}let Ye=$.drawRange,tt=$.attributes.position,Fe=Ye.start*Qe,nt=(Ye.start+Ye.count)*Qe;xe!==null&&(Fe=Math.max(Fe,xe.start*Qe),nt=Math.min(nt,(xe.start+xe.count)*Qe)),Te!==null?(Fe=Math.max(Fe,0),nt=Math.min(nt,Te.count)):tt!=null&&(Fe=Math.max(Fe,0),nt=Math.min(nt,tt.count));let Yt=nt-Fe;if(Yt<0||Yt===1/0)return;Pe.setup(W,Y,be,$,Te);let Tt,xt=ie;if(Te!==null&&(Tt=v.get(Te),xt=Be,xt.setIndex(Tt)),W.isMesh)Y.wireframe===!0?(j.setLineWidth(Y.wireframeLinewidth*bt()),xt.setMode(J.LINES)):xt.setMode(J.TRIANGLES);else if(W.isLine){let gn=Y.linewidth;gn===void 0&&(gn=1),j.setLineWidth(gn*bt()),W.isLineSegments?xt.setMode(J.LINES):W.isLineLoop?xt.setMode(J.LINE_LOOP):xt.setMode(J.LINE_STRIP)}else W.isPoints?xt.setMode(J.POINTS):W.isSprite&&xt.setMode(J.TRIANGLES);if(W.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let gn=W._multiDrawStarts,Me=W._multiDrawCounts,wn=W._multiDrawCount,pt=Te?v.get(Te).bytesPerElement:1,Rs=he.get(Y).currentProgram.getUniforms();for(let Pn=0;Pn<wn;Pn++)Rs.setValue(J,"_gl_DrawID",Pn),xt.render(gn[Pn]/pt,Me[Pn])}else if(W.isInstancedMesh)xt.renderInstances(Fe,Yt,W.count);else if($.isInstancedBufferGeometry){let gn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Me=Math.min($.instanceCount,gn);xt.renderInstances(Fe,Yt,Me)}else xt.render(Fe,Yt)};function ua(R,U,$,Y){H!==null&&R.isNodeMaterial&&H.setObject(Y,R),wt===!0&&q.setState(R,$,!1),R.transparent===!0&&R.side===Jn&&R.forceSinglePass===!1?(R.side=tn,R.needsUpdate=!0,da(R,U,Y),R.side=As,R.needsUpdate=!0,da(R,U,Y),R.side=Jn):da(R,U,Y)}this.compile=function(R,U,$=null){$===null&&($=R),H!==null&&H.renderStart(R,U,$),w=G.get($),w.init(U),E.push(w),$.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),R!==$&&R.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),ot=this.localClippingEnabled,wt=q.init(this.clippingPlanes,ot),wt===!0&&q.setGlobalState(this.clippingPlanes,U),H!==null&&Ae.render(w.state.shadowsArray,$,U);let Y=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let ye=0;ye<xe.length;ye++){let be=xe[ye];ua(be,$,U,W),Y.add(be)}else ua(xe,$,U,W),Y.add(xe)}),w=E.pop(),H!==null&&H.renderEnd(),Y},this.compileAsync=function(R,U,$=null){let Y=this.compile(R,U,$);return new Promise(W=>{function xe(){if(Y.forEach(function(ye){let Te=he.get(ye).currentProgram;(Te===void 0||Te.isReady())&&Y.delete(ye)}),Y.size===0){W(R);return}setTimeout(xe,10)}Pt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ar=null;function bo(R){ar&&ar(R)}function Ml(){Xs.stop()}function Ll(){Xs.start()}let Xs=new Hd;Xs.setAnimationLoop(bo),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(R){ar=R,ne.setAnimationLoop(R),R===null?Xs.stop():Xs.start()},ne.addEventListener("sessionstart",Ml),ne.addEventListener("sessionend",Ll),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H!==null&&H.renderStart(R,U);let $=ne.enabled===!0&&ne.isPresenting===!0,Y=M!==null&&(oe===null||$)&&M.begin(T,oe);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,U,oe),w=G.get(R,E.length),w.init(U),w.state.textureUnits=me.getTextureUnits(),E.push(w),ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Qt.setFromArrayCamera(U):Ge.setFromProjectionMatrix(ut,zn,U.reversedDepth),ot=this.localClippingEnabled,wt=q.init(this.clippingPlanes,ot),b=re.get(R,P.length),b.init(),P.push(b),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let ye=T.xr.getDepthSensingMesh();ye!==null&&ac(ye,U,-1/0,T.sortObjects)}ac(R,U,0,T.sortObjects),b.finish(),H!==null&&H.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(Ne,Rt),Gt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Gt&&I.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),wt===!0&&q.beginShadows();let W=w.state.shadowsArray;if(Ae.render(W,R,U),wt===!0&&q.endShadows(),(Y&&M.hasRenderPass())===!1){let ye=b.opaque,be=b.transmissive;if(w.setupLights(),U.isArrayCamera){let Te=U.cameras;if(be.length>0)for(let Qe=0,Ye=Te.length;Qe<Ye;Qe++){let tt=Te[Qe];Sl(ye,be,R,tt)}Gt&&I.render(R);for(let Qe=0,Ye=Te.length;Qe<Ye;Qe++){let tt=Te[Qe];Nl(b,R,tt,tt.viewport)}}else be.length>0&&Sl(ye,be,R,U),Gt&&I.render(R),Nl(b,R,U)}oe!==null&&O===0&&(me.updateMultisampleRenderTarget(oe),me.updateRenderTargetMipmap(oe)),Y&&M.end(T),R.isScene===!0&&R.onAfterRender(T,R,U),Pe.resetDefaultState(),z=-1,ee=null,E.pop(),E.length>0?(w=E[E.length-1],me.setTextureUnits(w.state.textureUnits),wt===!0&&q.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,P.pop(),P.length>0?b=P[P.length-1]:b=null,H!==null&&H.renderEnd()};function ac(R,U,$,Y){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let ye=U.isArrayCamera?Qt:Ge;if(!R.frustumCulled||R.intersectsFrustum(ye)){Y&&ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ut);let be=Q.update(R),Te=R.material;Te.visible&&b.push(R,be,Te,$,ft.z,null,U)}}else if(R.isMesh||R.isLine||R.isPoints){let ye=U.isArrayCamera?Qt:Ge;if(!R.frustumCulled||R.intersectsFrustum(ye)){let be=Q.update(R),Te=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ft.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ft.copy(be.boundingSphere.center)),ft.applyMatrix4(R.matrixWorld).applyMatrix4(ut)),Array.isArray(Te)){let Qe=be.groups;for(let Ye=0,tt=Qe.length;Ye<tt;Ye++){let Fe=Qe[Ye],nt=Te[Fe.materialIndex];nt&&nt.visible&&b.push(R,be,nt,$,ft.z,Fe,U)}}else Te.visible&&b.push(R,be,Te,$,ft.z,null,U)}}}let xe=R.children;for(let ye=0,be=xe.length;ye<be;ye++)ac(xe[ye],U,$,Y)}function Nl(R,U,$,Y){let{opaque:W,transmissive:xe,transparent:ye}=R;w.setupLightsView($),wt===!0&&q.setGlobalState(T.clippingPlanes,$),Y&&j.viewport(ce.copy(Y)),W.length>0&&xo(W,U,$),xe.length>0&&xo(xe,U,$),ye.length>0&&xo(ye,U,$),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Sl(R,U,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Fe=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Vt(1,1,{generateMipmaps:!0,type:Fe?Jt:Cn,minFilter:Ii,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let xe=w.state.transmissionRenderTarget[Y.id],ye=Y.viewport||ce;xe.setSize(ye.z*T.transmissionResolutionScale,ye.w*T.transmissionResolutionScale);let be=T.getRenderTarget(),Te=T.getActiveCubeFace(),Qe=T.getActiveMipmapLevel();T.setRenderTarget(xe),T.getClearColor(te),se=T.getClearAlpha(),se<1&&T.setClearColor(16777215,.5),T.clear(),Gt&&I.render($);let Ye=T.toneMapping;T.toneMapping=Ai;let tt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),wt===!0&&q.setGlobalState(T.clippingPlanes,Y),xo(R,$,Y),me.updateMultisampleRenderTarget(xe),me.updateRenderTargetMipmap(xe),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let nt=0,Yt=U.length;nt<Yt;nt++){let Tt=U[nt],{object:xt,geometry:gn,material:Me,group:wn}=Tt;if(Me.side===Jn&&xt.layers.test(Y.layers)){let pt=Me.side;Me.side=tn,Me.needsUpdate=!0,Cl(xt,$,Y,gn,Me,wn),Me.side=pt,Me.needsUpdate=!0,Fe=!0}}Fe===!0&&(me.updateMultisampleRenderTarget(xe),me.updateRenderTargetMipmap(xe))}T.setRenderTarget(be,Te,Qe),T.setClearColor(te,se),tt!==void 0&&(Y.viewport=tt),T.toneMapping=Ye}function xo(R,U,$){let Y=U.isScene===!0?U.overrideMaterial:null;for(let W=0,xe=R.length;W<xe;W++){let ye=R[W],{object:be,geometry:Te,group:Qe}=ye,Ye=ye.material;Ye.allowOverride===!0&&Y!==null&&(Ye=Y),be.layers.test($.layers)&&Cl(be,U,$,Te,Ye,Qe)}}function Cl(R,U,$,Y,W,xe){H!==null&&W.isNodeMaterial&&H.setObject(R,W),R.onBeforeRender(T,U,$,Y,W,xe),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(T,U,$,Y,R,xe),W.transparent===!0&&W.side===Jn&&W.forceSinglePass===!1?(W.side=tn,W.needsUpdate=!0,T.renderBufferDirect($,U,Y,W,R,xe),W.side=As,W.needsUpdate=!0,T.renderBufferDirect($,U,Y,W,R,xe),W.side=Jn):T.renderBufferDirect($,U,Y,W,R,xe),R.onAfterRender(T,U,$,Y,W,xe)}function Il(R){let U=0;for(let $ of R)$.texture!==null&&U++;return U}function da(R,U,$){U.isScene!==!0&&(U=zt);let Y=he.get(R),W=w.state.lights,xe=w.state.shadowsArray,ye=W.state.version,be=Z.getParameters(R,W.state,xe,U,$,w.state.lightProbeGridArray),Te=Z.getProgramCacheKey(be),Qe=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?U.environment:null,Y.fog=U.fog;let Ye=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=y.get(R.envMap||Y.environment,Ye),Y.envMapRotation=Y.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,Qe===void 0&&(R.addEventListener("dispose",je),Qe=new Map,Y.programs=Qe,Y.programVariants=new Map);let tt=Qe.get(Te);if(tt!==void 0){if(Y.currentProgram===tt&&Y.lightsStateVersion===ye)return Ul(R,be),tt}else be.uniforms=Z.getUniforms(R),H!==null&&R.isNodeMaterial&&H.build(R,$,be),R.onBeforeCompile(be,T),tt=Z.acquireProgram(be,Te),Qe.set(Te,tt),Y.uniforms=be.uniforms;let Fe=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=q.uniform),Ul(R,be),Y.needsLights=ng(R),Y.lightsStateVersion=ye,Y.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.lightProbe.value=W.state.probe,Fe.sunLights.value=W.state.sun,Fe.sunLightShadows.value=W.state.sunShadow,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.sunShadowMatrix.value=W.state.sunShadowMatrix,Fe.sunShadowCascade.value=W.state.sunShadowCascade,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.numLightProbeGrids=Il(w.state.lightProbeGridArray),Y.currentProgram=tt,Y.uniformsList=null,tt}function $B(R,U,$,Y,W){let xe=he.get(R),ye=xe.currentProgram.id+","+Y+","+W,be=xe.programVariants.get(ye);return be===void 0?(be=da(R,U,$),xe.programVariants.set(ye,be)):(xe.currentProgram=be,xe.uniformsList=null,xe.outputColorSpace=Y,xe.toneMapping=W),be}function Ql(R){if(R.uniformsList===null){let U=R.currentProgram.getUniforms();R.uniformsList=Ir.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function Ul(R,U){let $=he.get(R);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function eg(R,U,$,Y,W){U.isScene!==!0&&(U=zt),me.resetTextureUnits();let xe=U.fog,ye=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?U.environment:null,be=oe===null?T.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:it.workingColorSpace,Te=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Qe=y.get(Y.envMap||ye,Te),Ye=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,tt=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Fe=!!$.morphAttributes.position,nt=!!$.morphAttributes.normal,Yt=!!$.morphAttributes.color,Tt=Ai;Y.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Tt=T.toneMapping);let xt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,gn=xt!==void 0?xt.length:0,Me=he.get(Y),wn=w.state.lights;if(wt===!0&&(ot===!0||R!==ee)){let Lt=R===ee&&Y.id===z;q.setState(Y,R,Lt)}let pt=!1,Rs=!1;Y.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==wn.state.version||W.isBatchedMesh&&Me.batching===!1||!W.isBatchedMesh&&Me.batching===!0||W.isBatchedMesh&&Me.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Me.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Me.instancing===!1||!W.isInstancedMesh&&Me.instancing===!0||W.isSkinnedMesh&&Me.skinning===!1||!W.isSkinnedMesh&&Me.skinning===!0||W.isInstancedMesh&&Me.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Me.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Me.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Me.instancingMorph===!1&&W.morphTexture!==null||Me.envMap!==Qe||Y.fog===!0&&Me.fog!==xe||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==q.numPlanes||Me.numIntersection!==q.numIntersection)||Me.vertexAlphas!==Ye||Me.vertexTangents!==tt||Me.morphTargets!==Fe||Me.morphNormals!==nt||Me.morphColors!==Yt||Me.morphTargetsCount!==gn||Me.numLightProbeGrids!==Il(w.state.lightProbeGridArray)?pt=!0:(Me.outputColorSpace!==be||Me.toneMapping!==Tt)&&(Rs=!0):(pt=!0,Me.__version=Y.version);let Pn=Me.currentProgram;(pt===!0||Rs===!0)&&(Pn=Rs===!0?$B(Y,U,W,be,Tt):da(Y,U,W),H&&Y.isNodeMaterial&&H.onUpdateProgram(Y,Pn,Me));let Eo=!1,$i=!1,Ts=!1,ht=Pn.getUniforms(),pn=Me.uniforms;if(j.useProgram(Pn.program)&&(Eo=!0,$i=!0,Ts=!0),Y.id!==z&&(z=Y.id,$i=!0),Eo||ee!==R){j.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ht.setValue(J,"projectionMatrix",R.projectionMatrix),ht.setValue(J,"viewMatrix",R.matrixWorldInverse);let hn=ht.map.cameraPosition;hn!==void 0&&hn.setValue(J,Ut.setFromMatrixPosition(R.matrixWorld)),Dt.logarithmicDepthBuffer&&ht.setValue(J,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ht.setValue(J,"isOrthographic",R.isOrthographicCamera===!0),ee!==R&&(ee=R,$i=!0,Ts=!0)}if(Me.needsLights&&(wn.state.sunShadowMap.length>0&&ht.setValue(J,"sunShadowMap",wn.state.sunShadowMap,me),wn.state.directionalShadowMap.length>0&&ht.setValue(J,"directionalShadowMap",wn.state.directionalShadowMap,me),wn.state.spotShadowMap.length>0&&ht.setValue(J,"spotShadowMap",wn.state.spotShadowMap,me),wn.state.pointShadowMap.length>0&&ht.setValue(J,"pointShadowMap",wn.state.pointShadowMap,me)),W.isSkinnedMesh){ht.setOptional(J,W,"bindMatrix"),ht.setOptional(J,W,"bindMatrixInverse");let Lt=W.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ht.setValue(J,"boneTexture",Lt.boneTexture,me))}W.isBatchedMesh&&(ht.setOptional(J,W,"batchingTexture"),ht.setValue(J,"batchingTexture",W._matricesTexture,me),ht.setOptional(J,W,"batchingIdTexture"),ht.setValue(J,"batchingIdTexture",W._indirectTexture,me),ht.setOptional(J,W,"batchingColorTexture"),W._colorsTexture!==null&&ht.setValue(J,"batchingColorTexture",W._colorsTexture,me));let Wn=$.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&fe.update(W,$,Pn),($i||Me.receiveShadow!==W.receiveShadow)&&(Me.receiveShadow=W.receiveShadow,ht.setValue(J,"receiveShadow",W.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&U.environment!==null&&(pn.envMapIntensity.value=U.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Tm()),$i){if(ht.setValue(J,"toneMappingExposure",T.toneMappingExposure),Me.needsLights&&tg(pn,Ts),xe&&Y.fog===!0&&_.refreshFogUniforms(pn,xe),_.refreshMaterialUniforms(pn,Y,He,Xe,w.state.transmissionRenderTarget[R.id]),Me.needsLights&&Me.numLightProbeGrids>0){let Lt=m,hn=0;for(let xi of w.state.lightProbeGridArray)xi.texture!==null&&(Lt.textures[hn]=xi.texture,Lt.min[hn]=xi.boundingBox.min,Lt.max[hn]=xi.boundingBox.max,Lt.resolution[hn]=xi.resolution,hn++);for(let xi in Lt)Lt[xi].length=hn;pn.probesSH.value=Lt.textures,pn.probesMin.value=Lt.min,pn.probesMax.value=Lt.max,pn.probesResolution.value=Lt.resolution}Ir.upload(J,Ql(Me),pn,me)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ir.upload(J,Ql(Me),pn,me),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ht.setValue(J,"center",W.center),ht.setValue(J,"modelViewMatrix",W.modelViewMatrix),ht.setValue(J,"normalMatrix",W.normalMatrix),ht.setValue(J,"modelMatrix",W.matrixWorld),Y.uniformsGroups!==void 0){let Lt=Y.uniformsGroups;for(let hn=0,xi=Lt.length;hn<xi;hn++){let Vl=Lt[hn];Ce.update(Vl,Pn),Ce.bind(Vl,Pn)}}return Pn}function tg(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.sunLights.needsUpdate=U,R.sunLightShadows.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function ng(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(R,U,$){let Y=he.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),he.get(R.texture).__webglTexture=U,he.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,U){let $=he.get(R);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,$=0){oe=R,K=U,O=$;let Y=null,W=!1,xe=!1;if(R){let be=he.get(R);if(be.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(J.FRAMEBUFFER,be.__webglFramebuffer),ce.copy(R.viewport),ge.copy(R.scissor),Le=R.scissorTest,j.viewport(ce),j.scissor(ge),j.setScissorTest(Le),z=-1;return}else if(be.__webglFramebuffer===void 0)me.setupRenderTarget(R);else if(be.__hasExternalTextures)me.rebindTextures(R,he.get(R.texture).__webglTexture,he.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ye=R.depthTexture;if(be.__boundDepthTexture!==Ye){if(Ye!==null&&he.has(Ye)&&(R.width!==Ye.image.width||R.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(R)}}let Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(xe=!0);let Qe=he.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[U])?Y=Qe[U][$]:Y=Qe[U],W=!0):R.samples>0&&me.useMultisampledRTT(R)===!1?Y=he.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?Y=Qe[$]:Y=Qe,ce.copy(R.viewport),ge.copy(R.scissor),Le=R.scissorTest}else ce.copy(Se).multiplyScalar(He).floor(),ge.copy(rt).multiplyScalar(He).floor(),Le=at;if($!==0&&(Y=N),j.bindFramebuffer(J.FRAMEBUFFER,Y)&&j.drawBuffers(R,Y),j.viewport(ce),j.scissor(ge),j.setScissorTest(Le),W){let be=he.get(R.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,$)}else if(xe){let be=U;for(let Te=0;Te<R.textures.length;Te++){let Qe=he.get(R.textures[Te]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Te,Qe.__webglTexture,$,be)}}else if(R!==null&&$!==0){let be=he.get(R.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,be.__webglTexture,$)}z=-1};function zl(R){let U=he.get(R);return(U.__readFormat!==R.format||U.__readType!==R.type)&&(U.__readFormat=R.format,U.__readType=R.type,U.__formatReadable=Dt.textureFormatReadable(R.format),U.__typeReadable=Dt.textureTypeReadable(R.type)),U}this.readRenderTargetPixels=function(R,U,$,Y,W,xe,ye,be=0){if(!(R&&R.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=he.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye],Array.isArray(Te)&&(Te=Te[0])),Te){j.bindFramebuffer(J.FRAMEBUFFER,Te);try{let Qe=R.textures[be],Ye=Qe.format,tt=Qe.type;R.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+be);let Fe=zl(Qe);if(Fe.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-Y&&$>=0&&$<=R.height-W&&J.readPixels(U,$,Y,W,pe.convert(Ye),pe.convert(tt),xe)}finally{let Qe=oe!==null?he.get(oe).__webglFramebuffer:null;j.bindFramebuffer(J.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(R,U,$,Y,W,xe,ye,be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=he.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye],Array.isArray(Te)&&(Te=Te[0])),Te)if(U>=0&&U<=R.width-Y&&$>=0&&$<=R.height-W){j.bindFramebuffer(J.FRAMEBUFFER,Te);let Qe=R.textures[be],Ye=Qe.format,tt=Qe.type;R.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+be);let Fe=zl(Qe);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,nt),J.bufferData(J.PIXEL_PACK_BUFFER,xe.byteLength,J.STREAM_READ),J.readPixels(U,$,Y,W,pe.convert(Ye),pe.convert(tt),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let Yt=oe!==null?he.get(oe).__webglFramebuffer:null;j.bindFramebuffer(J.FRAMEBUFFER,Yt);let Tt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Yu(J,Tt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,nt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,xe),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(nt),J.deleteSync(Tt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,U=null,$=0){let Y=Math.pow(2,-$),W=Math.floor(R.image.width*Y),xe=Math.floor(R.image.height*Y),ye=U!==null?U.x:0,be=U!==null?U.y:0;me.setTexture2D(R,0),J.copyTexSubImage2D(J.TEXTURE_2D,$,0,0,ye,be,W,xe),j.unbindTexture()},this.copyTextureToTexture=function(R,U,$=null,Y=null,W=0,xe=0){let ye,be,Te,Qe,Ye,tt,Fe,nt,Yt,Tt=R.isCompressedTexture?R.mipmaps[xe]:R.image;if($!==null)ye=$.max.x-$.min.x,be=$.max.y-$.min.y,Te=$.isBox3?$.max.z-$.min.z:1,Qe=$.min.x,Ye=$.min.y,tt=$.isBox3?$.min.z:0;else{let ht=Math.pow(2,-W);ye=Math.floor(Tt.width*ht),be=Math.floor(Tt.height*ht),R.isDataArrayTexture?Te=Tt.depth:R.isData3DTexture?Te=Math.floor(Tt.depth*ht):Te=1,Qe=0,Ye=0,tt=0}Y!==null?(Fe=Y.x,nt=Y.y,Yt=Y.z):(Fe=0,nt=0,Yt=0);let xt=pe.convert(U.format),gn=pe.convert(U.type),Me;U.isData3DTexture?(me.setTexture3D(U,0),Me=J.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(me.setTexture2DArray(U,0),Me=J.TEXTURE_2D_ARRAY):(me.setTexture2D(U,0),Me=J.TEXTURE_2D),j.activeTexture(J.TEXTURE0),j.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,U.flipY),j.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),j.pixelStorei(J.UNPACK_ALIGNMENT,U.unpackAlignment);let wn=j.getParameter(J.UNPACK_ROW_LENGTH),pt=j.getParameter(J.UNPACK_IMAGE_HEIGHT),Rs=j.getParameter(J.UNPACK_SKIP_PIXELS),Pn=j.getParameter(J.UNPACK_SKIP_ROWS),Eo=j.getParameter(J.UNPACK_SKIP_IMAGES);j.pixelStorei(J.UNPACK_ROW_LENGTH,Tt.width),j.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Tt.height),j.pixelStorei(J.UNPACK_SKIP_PIXELS,Qe),j.pixelStorei(J.UNPACK_SKIP_ROWS,Ye),j.pixelStorei(J.UNPACK_SKIP_IMAGES,tt);let $i=R.isDataArrayTexture||R.isData3DTexture,Ts=U.isDataArrayTexture||U.isData3DTexture;if(R.isDepthTexture){let ht=he.get(R),pn=he.get(U),Wn=he.get(ht.__renderTarget),Lt=he.get(pn.__renderTarget);j.bindFramebuffer(J.READ_FRAMEBUFFER,Wn.__webglFramebuffer),j.bindFramebuffer(J.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let hn=0;hn<Te;hn++)$i&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,he.get(R).__webglTexture,W,tt+hn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,he.get(U).__webglTexture,xe,Yt+hn)),J.blitFramebuffer(Qe,Ye,Qe+ye,Ye+be,Fe,nt,Fe+ye,nt+be,J.DEPTH_BUFFER_BIT,J.NEAREST);j.bindFramebuffer(J.READ_FRAMEBUFFER,null),j.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||he.has(R)){let ht=he.get(R),pn=he.get(U);j.bindFramebuffer(J.READ_FRAMEBUFFER,S),j.bindFramebuffer(J.DRAW_FRAMEBUFFER,V);for(let Wn=0;Wn<Te;Wn++)$i?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ht.__webglTexture,W,tt+Wn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ht.__webglTexture,W),Ts?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,pn.__webglTexture,xe,Yt+Wn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,pn.__webglTexture,xe),W!==0?J.blitFramebuffer(Qe,Ye,Qe+ye,Ye+be,Fe,nt,Fe+ye,nt+be,J.COLOR_BUFFER_BIT,J.NEAREST):Ts?J.copyTexSubImage3D(Me,xe,Fe,nt,Yt+Wn,Qe,Ye,ye,be):J.copyTexSubImage2D(Me,xe,Fe,nt,Qe,Ye,ye,be);j.bindFramebuffer(J.READ_FRAMEBUFFER,null),j.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ts?R.isDataTexture||R.isData3DTexture?J.texSubImage3D(Me,xe,Fe,nt,Yt,ye,be,Te,xt,gn,Tt.data):U.isCompressedArrayTexture?J.compressedTexSubImage3D(Me,xe,Fe,nt,Yt,ye,be,Te,xt,Tt.data):J.texSubImage3D(Me,xe,Fe,nt,Yt,ye,be,Te,xt,gn,Tt):R.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,xe,Fe,nt,ye,be,xt,gn,Tt.data):R.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,xe,Fe,nt,Tt.width,Tt.height,xt,Tt.data):J.texSubImage2D(J.TEXTURE_2D,xe,Fe,nt,ye,be,xt,gn,Tt);j.pixelStorei(J.UNPACK_ROW_LENGTH,wn),j.pixelStorei(J.UNPACK_IMAGE_HEIGHT,pt),j.pixelStorei(J.UNPACK_SKIP_PIXELS,Rs),j.pixelStorei(J.UNPACK_SKIP_ROWS,Pn),j.pixelStorei(J.UNPACK_SKIP_IMAGES,Eo),xe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&J.generateMipmap(Me),j.unbindTexture()},this.initRenderTarget=function(R){he.get(R).__webglFramebuffer===void 0&&me.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?me.setTextureCube(R,0):R.isData3DTexture?me.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?me.setTexture2DArray(R,0):me.setTexture2D(R,0),j.unbindTexture()},this.resetState=function(){K=0,O=0,oe=null,j.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ym=new yr(-1,1,1,-1,0,1),bh=class extends Et{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}},Fm=new bh,zr=class{constructor(e){this._mesh=new kt(Fm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ym)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vr=class extends fi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ks.clone(e.uniforms),this.material=new et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new zr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ka=class extends fi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},E0=class extends fi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var X0=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ke);this._width=n.width,this._height=n.height,t=new Vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vr(Ur),this.copyPass.material.blending=Si,this.timer=new Na}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),f=this.renderer.state.buffers.stencil;f.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),f.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ka!==void 0&&(a instanceof Ka?n=!0:a instanceof E0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var R0=class extends fi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new We}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Md={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var kr=class i extends fi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ke(e.x,e.y):new ke(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Vt(r,a,{type:Jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let l=new Vt(r,a,{type:Jt,depthBuffer:!1});l.texture.name="UnrealBloomPass.h"+h,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);let d=new Vt(r,a,{type:Jt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Md;this.highPassUniforms=ks.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new et({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let f=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(f[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ke(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ks.clone(Ur.uniforms),this.blendMaterial=new et({uniforms:this.copyUniforms,vertexShader:Ur.vertexShader,fragmentShader:Ur.fragmentShader,premultipliedAlpha:!0,blending:si,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new Er,this._fsQuad=new zr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ke(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let f=0;f<this.nMips;f++)this._fsQuad.material=this.separableBlurMaterials[f],this.separableBlurMaterials[f].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[f].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[f]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[f].uniforms.colorTexture.value=this.renderTargetsHorizontal[f].texture,this.separableBlurMaterials[f].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[f]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[f];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],f=a+1<e?t[a+1]:0,c=o+f;s.push((a*o+(a+1)*f)/c),r.push(c)}return new et({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ke(.5,.5)},direction:{value:new ke(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};kr.BlurDirectionX=new ke(1,0);kr.BlurDirectionY=new ke(0,1);var Xt={w:13.4,up:4.5,low:3.2,iris:5.5,pupil:2.4,tilt:.06,ball:9.5},Jr=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Wa=(i,e,t)=>i+(e-i)*t,Ld=i=>{let e=Math.min(1,Math.abs(i/Xt.w));return Xt.up*(1-e**2.3)**.85*(1-.1*(i/Xt.w))},Mm=i=>{let e=Math.min(1,Math.abs(i/Xt.w));return-Xt.low*(1-e**2.1)**.95*(1+.12*(i/Xt.w))},Nd=(i,e)=>Math.abs(i)<Xt.w&&e<Ld(i)&&e>Mm(i);function Sd(i,e,t,n,s){let r=i-t,a=e-n,o=Math.hypot(r,a),{iris:f,pupil:c}=Xt,h=Wa(.22,1,Jr(0,3.4,Ld(i)-e))*Wa(.3,1,Jr(1,.55,Math.abs(i/Xt.w))),l=.4*h,d=Jr(-f*.4,f,-(a*.8+r*s*.6)),B=.85+.15*Math.sin(Math.atan2(a,r)*15),p=(.01+.12*d)*B*Jr(c*.9,c*1.35,o)*Wa(1,.08,Jr(f*.74,f*.95,o))*Wa(.55,1,h),g=Math.exp(-((r-1.8*s)**2+(a-1.7)**2)/1.2)*1.5+Math.exp(-((r+2*s)**2+(a+2)**2)/.8)*.35;return Math.min(1,Wa(p,l,Jr(f*.98,f*1.16,o))+g)}var zi=i=>Number(i).toFixed(4),Cd=`
float lidUp(float a){float t=min(1.,abs(a/${zi(Xt.w)}));return ${zi(Xt.up)}*pow(max(1.-pow(t,2.3),0.),.85)*(1.-.1*a/${zi(Xt.w)});}
float lidLow(float a){float t=min(1.,abs(a/${zi(Xt.w)}));return -${zi(Xt.low)}*pow(max(1.-pow(t,2.1),0.),.95)*(1.+.12*a/${zi(Xt.w)});}
float eyeTone(vec2 p,vec2 o,float s){
  vec2 d=p-o; float r=length(d),R=${zi(Xt.iris)},P=${zi(Xt.pupil)},shade=mix(.22,1.,smoothstep(0.,3.4,lidUp(p.x)-p.y))*mix(1.,.3,smoothstep(.55,1.,abs(p.x/${zi(Xt.w)})));
  float white=.4*shade,glow=smoothstep(-R*.4,R,-(d.y*.8+d.x*s*.6)),fibre=.85+.15*sin(atan(d.y,d.x)*15.);
  float iris=(.01+.12*glow)*fibre*smoothstep(P*.9,P*1.35,r)*mix(1.,.08,smoothstep(R*.74,R*.95,r))*mix(.55,1.,shade);
  vec2 k=d-vec2(1.8*s,1.7),l=d+vec2(2.*s,2.); return min(1.,mix(iris,white,smoothstep(R*.98,R*1.16,r))+exp(-dot(k,k)/1.2)*1.5+exp(-dot(l,l)/.8)*.35); }`;var Zs={tilt:0,eyes:[[-30.3,.9],[30,-1.5]],lips:[[-21.6,-66.1],[.4,-67.4],[24.9,-67.4]],chin:[0,-112]};var Id=()=>fetch("fichiers/tete-C4903F42.bin").then(i=>{if(!i.ok)throw new Error("portrait "+i.status);return i.arrayBuffer()}).then(i=>new Uint8Array(i));var Ps=[[14,86,4.4],[14,16,5.8],[41,57,4.2],[68,16,6.4],[68,86,4.4],[68,53,4],[104,86,4.8]],gs={x:100,y:18,r:12.5},xh=-1,Lm=[[0,1],[1,2],[2,3],[3,5],[5,4],[5,xh],[5,6]],js={fin:{w:2.7,gap:3.6,dot:1,star:12.5},moyen:{w:4.6,gap:3.2,dot:1.22,star:13.5},gras:{w:8.5,gap:0,dot:0,star:19,node:9.5}},Qd=i=>i===xh?[gs.x,gs.y,0]:Ps[i];function _a(i="fin"){let e=js[i];return Lm.map(([t,n])=>{let[s,r,a]=Qd(t),[o,f,c]=Qd(n),h=Math.hypot(o-s,f-r),l=(o-s)/h,d=(f-r)/h,B=(A,u)=>u===xh?e.gap?e.star*.55+e.gap:e.star*.2:e.gap?A*e.dot+e.gap:0,p=B(a,t),g=B(c,n);return[s+l*p,r+d*p,o-l*g,f-d*g]})}var Eh=(i,e="fin")=>js[e].node??i*js[e].dot,Nm=({x:i,y:e,r:t},n=.17)=>{let s=(a,o)=>`${(i+Math.cos(a)*o).toFixed(2)} ${(e+Math.sin(a)*o).toFixed(2)}`,r=`M${s(-Math.PI/2,t)}`;for(let a=0;a<4;a++){let o=-Math.PI/2+a*Math.PI/2;r+=`Q${s(o+Math.PI/4,t*n)} ${s(o+Math.PI/2,t)}`}return`${r}Z`},Xh=(i="fin")=>Nm({...gs,r:js[i].star}),qa=i=>+i.toFixed(2),Sm=(i="fin")=>_a(i).map(([e,t,n,s])=>`M${qa(e)} ${qa(t)}L${qa(n)} ${qa(s)}`).join(""),Cm=({ink:i="currentColor",light:e="var(--light)",weight:t="fin"}={})=>`<path d="${Sm(t)}" fill="none" stroke="${i}" stroke-width="${js[t].w}" stroke-linecap="round"/><g fill="${i}">${Ps.map(([n,s,r])=>`<circle cx="${n}" cy="${s}" r="${qa(Eh(r,t))}"/>`).join("")}</g><path class="spark" d="${Xh(t)}" fill="${e}"/>`,Im="6 3 109 90",Ud=({ink:i="currentColor",light:e="var(--light)",box:t=Im,weight:n="moyen",bg:s="",attrs:r='aria-hidden="true"'}={})=>{let[a,o,f,c]=t.split(" ");return`<svg viewBox="${t}" ${r}>${s?`<rect x="${a}" y="${o}" width="${f}" height="${c}" rx="${f*.23}" fill="${s}"/>`:""}${Cm({ink:i,light:e,weight:n})}</svg>`};var zd=[[[-5.9,35.8],[-5.3,35.9],[-3.9,35.25],[-2.95,35.3],[-2.2,35.1],[-.65,35.75],[3.05,36.8],[5.1,36.8],[7.8,37],[9.9,37.3],[11,37.05],[10.6,36.4],[11.1,35.5],[10.8,34.7],[10.1,33.9],[11.1,33.5],[13.2,32.9],[15.1,32.4],[16.6,31.2],[19,30.3],[20.1,32.1],[21.8,32.9],[25,31.6],[31,31.4],[34,31],[34,4],[9.6,4],[6,4.3],[3.4,6.4],[-.2,5.5],[-7.7,4.4],[-10.8,6.3],[-13.2,8.5],[-13.7,9.5],[-16,11.8],[-16.8,13.4],[-17.5,14.7],[-16.5,16],[-16,18.1],[-16.5,19.4],[-17.05,20.8],[-15.9,23.7],[-14.5,26.1],[-13.4,27.2],[-12.9,27.95],[-11.3,28.5],[-10.2,29.4],[-9.6,30.4],[-9.9,30.65],[-9.8,31.5],[-9.24,32.3],[-9.3,32.55],[-8.5,33.25],[-7.6,33.6],[-6.85,34.05],[-6.6,34.35],[-6.15,35.2]],[[-5.6,36],[-5.35,36.15],[-4.4,36.7],[-2.4,36.8],[-2.2,36.7],[-.9,37.6],[-.5,38.35],[.2,38.75],[-.3,39.5],[.9,40.7],[2.2,41.4],[3.3,42.3],[3.05,42.9],[3.9,43.5],[5.3,43.3],[6,43.05],[7.3,43.7],[8.9,44.4],[10.3,43.5],[12.2,41.8],[14.2,40.8],[15.7,38],[16.5,38.9],[17.2,40.4],[18.4,39.8],[16.9,41.1],[13.5,43.6],[12.4,45.4],[13.8,45.6],[16.4,43.5],[19.4,41.8],[19.4,40.2],[21.5,37],[23,36.5],[24,38],[23,40.5],[26,40.8],[29,41.2],[28,45],[32,46.5],[34,60],[14,57],[10.5,57.6],[8.1,56.5],[8.6,53.9],[4.5,52.2],[1.8,50.95],[.1,49.5],[-1.7,49.7],[-2,48.7],[-4.7,48.4],[-4.35,47.8],[-2.2,47.2],[-1.2,46.1],[-1.2,44.7],[-1.6,43.45],[-3.8,43.5],[-5.7,43.6],[-7.9,43.75],[-9.3,42.9],[-8.85,42.1],[-8.65,41.1],[-9.4,39.35],[-9.5,38.8],[-8.9,38.4],[-8.9,37.95],[-9,37],[-7.9,37],[-6.95,37.2],[-6.3,36.5]],[[-5.6,50.1],[-3.5,50.3],[1.3,51.1],[1.7,52.7],[.2,53],[-1.5,55],[-2.1,57.4],[-4,57.7],[-5,58.6],[-6,56.6],[-4.8,54.8],[-3,54],[-4.6,53],[-5.2,51.8],[-3,51.4]]],Qm=[[-16.6,28.3,.38,.26],[-15.6,27.95,.25,.22],[-14,28.4,.24,.42],[-13.6,29.05,.2,.22],[3,39.6,.5,.3],[9,40.1,.55,1.1],[9.1,42.2,.3,.7],[14.1,37.5,1.3,.6],[-17,32.75,.2,.1],[-8,53.3,1.7,1.7]],Rh=[[-7.59,33.57,5],[-6.84,34.02,3],[-5,34.03,3],[-9.24,32.3,1.6],[-8,31.63,3],[-5.8,35.77,2.4],[-9.6,30.42,2.2],[-5.55,33.9,1.6],[-1.9,34.68,1.4],[-3.7,40.42,5],[-9.14,38.72,3.4],[-8.62,41.15,2],[2.17,41.39,3.6],[-.38,39.47,2],[-5.98,37.39,2],[-4.42,36.72,1.6],[3.06,36.75,3.6],[-.63,35.7,1.8],[10.18,36.8,2.6],[2.35,48.86,6],[5.37,43.3,2],[4.83,45.76,2],[-.58,44.84,1.4],[12.5,41.9,3.4],[9.19,45.46,3.6],[-.12,51.5,5],[4.35,50.85,3],[-17.45,14.7,2.4],[-15.43,28.1,1.2],[13.19,32.89,1.8]],Ds=Math.PI/180,Vd=33.3,kd=-7,eo=12;function jr(i,e,t=0){let n=(i-kd)*Ds,s=e*Ds,r=Vd*Ds,a=Math.cos(s)*Math.sin(n),o=Math.sin(s),f=Math.cos(s)*Math.cos(n),c=eo+t;return[a*c,(o*Math.cos(r)-f*Math.sin(r))*c,(o*Math.sin(r)+f*Math.cos(r))*c-eo]}var Um=(i,e,t)=>{let n=Vd*Ds,s=e*Math.cos(n)+t*Math.sin(n),r=-e*Math.sin(n)+t*Math.cos(n);return[kd+Math.atan2(i,r)/Ds,Math.asin(Math.max(-1,Math.min(1,s)))/Ds]},zm=(i,e,t)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[a,o]=i[s],[f,c]=i[r];o>t!=c>t&&e<(f-a)*(t-o)/(c-o)+a&&(n=!n)}return n},Zr=(i,e)=>zd.some(t=>zm(t,i,e))||Qm.some(([t,n,s,r])=>((i-t)/s)**2+((e-n)/r)**2<1),T0=[["Safi",-9.24,32.3],["F\xE8s",-5,34.03],["Casablanca",-7.59,33.57]],Vm=(i,e)=>{let[,t,n]=T0[i],[,s,r]=T0[i+1];return jr(t+(s-t)*e,n+(r-n)*e,Math.sin(Math.PI*e)*(i?.2:.34))},$a=zd.flatMap(i=>i.map((e,t)=>[e,i[(t+1)%i.length]])).filter(([i,e])=>!(Math.max(i[0],e[0])>31.5||i[1]<4.1&&e[1]<4.1||i[1]>56&&e[1]>56)).map(([i,e])=>[i,e,Math.hypot((e[0]-i[0])*Math.cos(i[1]*Ds),e[1]-i[1])*Math.exp(-Math.hypot(i[0]+7,i[1]-33)/26)]),km=$a.reduce((i,e)=>i+e[2],0);function Jd(i,e){let t=i();if(t<.014)return{p:Vm(i()<.62?0:1,i()).map(s=>s+e()*.004),role:1,l:.9};if(t>.58){let n=i()*km,s=0;for(;s<$a.length-1&&n>$a[s][2];)n-=$a[s++][2];let[r,a]=$a[s],o=i(),f=.05+.16*Math.abs(e())*i();return{p:jr(r[0]+(a[0]-r[0])*o+e()*f,r[1]+(a[1]-r[1])*o+e()*f),role:0,l:.8+i()*.2}}if(t<.1){let n=i()*Rh.reduce((h,l)=>h+l[2],0),s=Rh[0];for(s of Rh)if((n-=s[2])<0)break;let r=.1+s[2]*.06,a=Math.abs(e())*r,o=i()*6.2832,f=s[0]+Math.cos(o)*a*1.2,c=s[1]+Math.sin(o)*a;if(Zr(f,c))return{p:jr(f,c,.005),role:1,l:.5+i()*.5}}for(;;){let n=58*Ds*Math.pow(i(),.72),s=i()*6.2832,[r,a]=Um(Math.sin(n)*Math.cos(s),Math.sin(n)*Math.sin(s),Math.cos(n)),o=Zr(r,a),f=o&&!(Zr(r+.22,a)&&Zr(r-.22,a)&&Zr(r,a+.18)&&Zr(r,a-.18));if(!(i()>(f?1:o?.5:.1)))return{p:jr(r,a),role:0,l:f?.85:o?.3+i()*.3:.1}}}var Th=7,Ke=()=>(Th=Th*1664525+1013904223>>>0,Th/4294967296),Fh=()=>Math.sqrt(-2*Math.log(Ke()+1e-9))*Math.cos(6.28318*Ke());var y0=Math.PI*2,Mh=.056,Jm=60,Zm=50,Lh=Ps.map(([,,i])=>i*i),jm=Lh.reduce((i,e)=>i+e,0),Nh=_a("fin").map(([i,e,t,n])=>[[i,e],[t,n]]),Gr=Nh.map(([i,e])=>Math.hypot(e[0]-i[0],e[1]-i[1])),Om=Gr.reduce((i,e)=>i+e,0),yh=(i,e,t)=>[(i-Jm)*Mh,(Zm-e)*Mh,t];function Gm(){let i=Ke();if(i<.17){let h=Math.floor(Ke()*4)*(y0/4),l=Math.pow(Ke(),1.5)*gs.r*1.12,d=(1-l/(gs.r*1.12))*2.4*(Ke()-.5),B=Math.cos(h),p=Math.sin(h);return{p:yh(gs.x+B*l-p*d,gs.y+p*l+B*d,Fh()*.07),light:1}}if(i<.24){let h=Ke()*y0,l=Math.pow(Ke(),.5)*3.3,d=Ke()*2-1;return{p:[Math.cos(h)*l,Math.sin(h)*l,d*1.6],light:0,faint:1}}if(i<.46){let h=Ke()*jm,l=0;for(;l<Ps.length-1&&h>Lh[l];)h-=Lh[l++];let[d,B,p]=Ps[l],g=Ke()*y0,A=p*1.1*Math.sqrt(-Math.log(1-Ke()*.95))*.62;return{p:yh(d+Math.cos(g)*A,B+Math.sin(g)*A,Fh()*.05),light:0}}let e=Ke()*Om,t=0;for(;t<Nh.length-1&&e>Gr[t];)e-=Gr[t++];let[n,s]=Nh[t],r=e/Gr[t],a=Ke()*y0,o=1.7*Math.pow(Ke(),.35),f=(s[0]-n[0])/Gr[t],c=(s[1]-n[1])/Gr[t];return{p:yh(n[0]+(s[0]-n[0])*r-c*Math.cos(a)*o,n[1]+(s[1]-n[1])*r+f*Math.cos(a)*o,Math.sin(a)*o*Mh*1.5),light:0}}var M0=new Uint8Array(0),gi=new DataView(M0.buffer),Zd=null,Gs=0,L0=()=>Zd??=Id().then(i=>{M0=i,gi=new DataView(i.buffer,i.byteOffset,i.byteLength),Gs=i.length/11},i=>{throw Zd=null,i}),Or=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Ym=(i,e,t)=>i+(e-i)*t,Os=.0128,to=[0,-18,-62],F0=Zs.tilt,jd=(i,e,[t,n])=>[(i-t)*Math.cos(F0)+(e-n)*Math.sin(F0),(e-n)*Math.cos(F0)-(i-t)*Math.sin(F0)],Km=[0,2].reduce((i,e)=>i+jd(...Zs.lips[e],Zs.lips[1])[1],0)/2,Od=(i,e,t)=>{if(t<-40)return null;let n=i>0?1:-1,[s,r]=Zs.eyes[n>0?1:0],a=(i-s)*n,o=e-r,f=Math.cos(Xt.tilt),c=Math.sin(Xt.tilt),h=a*f+o*c,l=o*f-a*c;return Nd(h,l)?[h,l,n]:null},Sh=Zs.eyes.map(([i,e])=>[(i-to[0])*Os,(e-to[1])*Os]);function Wm(i){let e=i%Gs*11,[t,n,s]=[0,2,4].map(p=>gi.getInt16(e+p,!0)/100),r=[6,7,8,9].map(p=>gi.getInt8(e+p)/127),[a,o]=jd(t,n,Zs.lips[1]),f=Math.abs(a),c=Or(.8,-.8,o-Km*(a/24)**2),h=Or(15,-29,o),l=Ym(h,c,Or(31,20,f)*Or(-6,8,s))*Or(-72,-22,s)*r[3]*(1-Or(-58,-80,o)),d=M0[e+10],B=d>127?1:Od(t,n,s)?.5:0;return{p:[(t-to[0])*Os,(n-to[1])*Os,(s-to[2])*Os],n:r,f:[(d&127)/127,l,B,i<Gs?1:0]}}var Gd=()=>Array.from({length:Gs},(i,e)=>{let t=e*11,n=M0[t+10],s=n>127?null:Od(gi.getInt16(t,!0)/100,gi.getInt16(t+2,!0)/100,gi.getInt16(t+4,!0)/100);return{x:gi.getInt16(t,!0)/100,y:gi.getInt16(t+2,!0)/100,z:gi.getInt16(t+4,!0)/100,n:[6,7,8].map(r=>gi.getInt8(t+r)/127),edge:n>127,l:(n&127)/127*(s?Sd(s[0],s[1],2.8*s[2],.6,s[2]):1),eye:!!s}});function Ch(i,e,t){let n=i/e;if(n<.035){let f=.25+Math.pow(Ke(),1.4)*1.2,c=Ke()*2-1,h=Ke()*6.28318,l=Math.sqrt(1-c*c);return[Math.cos(h)*l*f,c*f*.8,Math.sin(h)*l*f]}if(n<.075){let f=t[Math.floor(Ke()*t.length)],c=.35+Ke()*.75,h=Ke()*2-1,l=Ke()*6.28318,d=Math.sqrt(1-h*h);return[f[0]+Math.cos(l)*d*c,f[1]+h*c,f[2]+Math.sin(l)*d*c]}let s=7+Math.pow(Ke(),.6)*26,r=Ke()*2-1,a=Ke()*6.28318,o=Math.sqrt(1-r*r);return[Math.cos(a)*o*s,r*s*.7,Math.sin(a)*o*s]}function Yd(i,e){let t=()=>new Float32Array(i*3),n={cloud:t(),bust:t(),nor:new Float32Array(i*4),brain:t(),dust:t(),rnd:new Float32Array(i*4),face:new Float32Array(i*4),kind:new Float32Array(i*2)},s=(r,a,o)=>{r[a*3]=o[0],r[a*3+1]=o[1],r[a*3+2]=o[2]};for(let r=0;r<i;r++){let a=r*7919%i,o=Jd(Ke,Fh),f=Gm();s(n.cloud,r,f.p),s(n.brain,r,o.p),s(n.dust,r,Ch(a*31%i,i,e)),n.kind.set([f.faint?-1:f.light,o.role?1+o.l:o.l],r*2),n.rnd.set([Ke(),.55+Math.pow(Ke(),3)*1.5,Ke(),Ke()],r*4)}return Gs?Ih(n):n}function Ih(i){for(let e=0,t=i.face.length/4;e<t;e++){let n=Wm(e);i.bust.set(n.p,e*3),i.nor.set(n.n,e*4),i.face.set(n.f,e*4)}return i}var Vh=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Qh=(i,e,t)=>{let n=Vh((t-i)/(e-i));return n*n*(3-2*n)},no={transparent:!0,depthWrite:!1,depthTest:!1,blending:si},Uh={transparent:!0,depthWrite:!1,depthTest:!1,blending:Nf,blendEquation:Ci,blendSrc:Ca,blendDst:Nr,blendSrcAlpha:Ca,blendDstAlpha:Nr},zh=90210,xn=()=>(zh=Math.imul(zh,1664525)+1013904223>>>0,zh/4294967296),Vi={r:36,x:-4,y:-47,z:-34,low:13},Kd={wide:[.98,-.13,-1],tall:[.1,-.15,-1]},N0={heart:[.84,.88,1],fastloan:[.3,.42,1],engagement:[.62,.62,1],paiement:[.4,.56,1],ebics:[1,.36,.66],ia:[.42,.92,.78],lombard:[1,.52,.8],adria:[.76,.82,1],skills:[.5,.6,1],path:[.7,.6,1],voices:[1,.48,.72],others:[.46,.58,1]},io=`
float sq(float x){ return x*x; }
float h3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
const mat3 TURN=mat3(.00,.80,.60,-.80,.36,-.48,-.60,-.48,.64);
float fbm(vec3 p,int o){ float a=.5,s=0.; for(int i=0;i<8;i++){ if(i>=o)break; s+=a*n3(p); p=TURN*p*2.03+17.; a*=.5; } return s; }
float rid(vec3 p,int o){ float a=.5,s=0.,w=1.; for(int i=0;i<8;i++){ if(i>=o)break; float v=1.-abs(2.*n3(p)-1.); v*=v; s+=a*v*w; w=clamp(v*1.6,0.,1.); p=TURN*p*2.07+11.; a*=.5; } return s; }`,qm=io.replace("float fbm(",`float m3(vec3 p){ return clamp((n3(p)+n3(TURN*TURN*p*1.13+31.7)-1.)*.72+.5,0.,1.); }
float fbm(`).replace("s+=a*n3(p)","s+=a*m3(p)").replace("abs(2.*n3(p)-1.)","abs(2.*m3(p)-1.)"),_m=`varying vec2 vUv; uniform int uFace; ${qm}
void main(){ vec2 q=vUv*2.-1.; vec3 d=uFace==0?vec3(1.,-q.y,-q.x):uFace==1?vec3(-1.,-q.y,q.x):uFace==2?vec3(q.x,1.,q.y):uFace==3?vec3(q.x,-1.,-q.y):uFace==4?vec3(q.x,-q.y,1.):vec3(-q.x,-q.y,-1.); d=normalize(d);
 vec3 w=vec3(fbm(d*2.1,5),fbm(d*2.1+5.2,5),fbm(d*2.1+9.7,5))-.5;
 // la galaxie vue par la tranche : un disque, un bulbe, et des nuages de poussi\xE8re en travers
 float k=dot(d,vec3(.446,-.891,-.089))+w.x*.07, core=max(dot(d,normalize(vec3(.55,.28,-1.))),0.), bulge=pow(core,7.);
 float disk=exp(-k*k*16.)*.3+exp(-k*k*80.)*.75, arms=.25+1.25*pow(fbm(d*3.6+w*1.5+4.,7),1.4)*2.;
 float lane=rid(d*3.1+w*1.9+2.,8), wisp=rid(d*7.5+w*2.6+40.,7), clouds=fbm(d*4.6+w*2.6+8.,7);
 float mid=exp(-sq(k+.015+w.y*.08)*130.), wide=exp(-k*k*26.);
 float dark=clamp(1.-mid*smoothstep(.2,.56,lane)*1.15-wide*smoothstep(.46,.68,clouds)*.8-wide*smoothstep(.34,.66,wisp)*.35,0.,1.);
 float grain=.8+.4*n3(d*330.);
 float light=disk*arms*(.55+1.2*bulge)*grain*1.5;
 // le gaz : des voiles tordus, des filaments, et des creux
 vec3 g=d*2.7+w*2.3; float body=fbm(g+1.7,7), fil=rid(g*1.5+w*1.9+6.,7);
 float where=exp(-sq(length(d-normalize(vec3(-.72,.16,-1.)))*1.9))*1.+exp(-sq(length(d-normalize(vec3(.5,.52,-1.)))*2.5))*.75+smoothstep(.5,.72,fbm(d*1.25+13.,4))*.85*smoothstep(.15,-.5,-d.z+.2);
 float gas=where*pow(smoothstep(.3,.8,body),1.5)*(.18+2.9*fil*fil+.5*fil)*(.6+.8*rid(g*4.+w*3.,6))*1.15;
 vec3 b=d*3.3+w*1.8+21.; float blue=(where*.7+.3*exp(-k*k*9.))*pow(smoothstep(.34,.86,fbm(b,7)),1.7)*(.5+.9*rid(b*1.3,5));
 float cut=smoothstep(.36,.66,rid(d*4.6+w*2.6+31.,6)); gas*=1.-.7*cut; blue*=1.-.5*cut;
 gl_FragColor=vec4(light*dark,gas,blue,dark); }`,$m="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",eH="varying vec3 vP; void main(){ vP=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p; }",tH=`varying vec3 vP; uniform samplerCube uMap; uniform float uSky,uTint,uReady; uniform vec3 uBlue,uDeep,uSun;
void main(){ vec3 d=normalize(vP); vec4 t=textureCube(uMap,d); t.rgb*=uReady;
 vec3 c=t.r/(1.+t.r*.3)*mix(vec3(.75,.36,.42),mix(vec3(.55,.68,1.),vec3(1.,.9,.92),clamp(t.r*1.6,0.,1.)),smoothstep(0.,.75,t.a))*.24;
 c+=mix(uBlue,vec3(1.,.82,.9),clamp(t.g*.55,0.,.5))*t.g*.3+mix(vec3(.1,.26,.95),uDeep*9.,.25)*t.b*.24+uDeep*.008;
 c*=(1.-uTint*.3)*.2; c+=vec3(.5,.66,1.)*pow(max(dot(d,uSun),0.),24.)*.03; // l'air n'existe pas, mais l'objectif diffuse un peu
 gl_FragColor=vec4(c*uSky,1.); }`,nH=`attribute vec4 aC; uniform float uDpr,uSky,uTime,uTw; uniform vec2 uPar; varying vec3 vC; varying float vS; void main(){ gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);
 float h=fract(sin(dot(position,vec3(12.9898,78.233,45.164)))*43758.5453), b=aC.w, lay=max(step(.5,h)*.5+step(.82,h)*.5,step(1.4,b));
 gl_Position.xy+=uPar*(.003+lay*.04)*gl_Position.w;
 float tw=1.+uTw*(.22+.3*step(.88,fract(h*7.31)))*(sin(uTime*(1.1+h*2.3)+h*61.)*.6+sin(uTime*(2.7+fract(h*13.7)*3.9)+h*23.)*.4);
 vS=smoothstep(1.2,3.,b); gl_PointSize=uDpr*(1.35+min(b,1.)*1.1+vS*15.+lay*.4)*(.93+.07*tw);
 vec3 c=aC.rgb; c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.75),0.);
 vC=c*min(.06+b*1.3,2.4)*uSky*max(tw,.15)*(.85+lay*.3); }`,iH="varying vec3 vC; varying float vS; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=length(p); if(d>1.)discard; vec2 a=abs(mat2(.96,.28,-.28,.96)*p); float k=mix(2.6,60.,vS), s=exp(-d*d*k)+vS*(exp(-d*7.)*.12+(exp(-a.y*34.)*exp(-a.x*5.)+exp(-a.x*34.)*exp(-a.y*5.))*.3*(1.-d)); gl_FragColor=vec4(vC*s,1.); }",sH="varying vec2 vUv; uniform vec3 uSun; void main(){ vUv=position.xy; vec4 c=viewMatrix*vec4(uSun*50.,0.); gl_Position=projectionMatrix*vec4(c.xyz+vec3(position.xy*9.,0.),1.); }",rH="varying vec2 vUv; uniform float uOn; void main(){ float d=length(vUv)*9.; if(d>9.)discard; float s=smoothstep(.46,.36,d)*9.+exp(-d*2.1)*1.1+.09/(.35+d*d)*smoothstep(9.,3.,d); gl_FragColor=vec4(mix(vec3(.62,.76,1.),vec3(1.),smoothstep(1.2,.3,d))*s*uOn,1.); }",aH="varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",oH=`varying vec3 vW; uniform vec3 uC,uSun,uBlue; uniform float uR,uTime,uOn,uPx; uniform int uOct; ${io}
void main(){ vec3 v=normalize(vW-cameraPosition),o=cameraPosition-uC; float b=dot(o,v),cc=dot(o,o),h2=cc-b*b,rc=sqrt(max(h2,0.)),aa=uPx*-b; // distance du rayon au centre
 vec3 near=o-v*b; vec3 tn=near/max(rc,1e-4); float H=uR*.0052;
 float hit=smoothstep(uR+aa,uR-aa,rc), face=max(dot(v,uSun),0.), mie=pow(face,9.)*.55+pow(face,90.)*2.6+pow(face,900.)*9.;
 // l'air au bord du disque : bleu du c\xF4t\xE9 du jour, un fin liser\xE9 rose au lever
 float day=dot(tn,uSun), alt=max(rc-uR,0.)/H, dens=exp(-alt*.62), lit=smoothstep(-.16,.2,day);
 vec3 ray=mix(vec3(.6,.32,.7),vec3(.2,.47,1.),smoothstep(-.1,.13,day+alt*.018)); ray=mix(ray,vec3(.1,.28,1.),smoothstep(1.,5.,alt)*.6);
 vec3 c=ray*dens*lit*(.5+mie*1.15)*1.5+mix(uBlue,vec3(.3,.6,1.),.6)*exp(-sq((alt-5.5)*.8))*.012; float a=hit;
 if(hit>.001){ float s=sqrt(max(uR*uR-h2,0.)); vec3 n=(near-v*s)/uR; float mu=max(dot(n,-v),0.), sun=dot(n,uSun); float an=uTime*.0022,ca=cos(an),sa=sin(an); vec3 p=vec3(ca*n.x+sa*n.z,n.y,ca*n.z-sa*n.x)*8.;
  float path=1.-exp(-.16/(mu+.035)), lw=smoothstep(-.13,.16,sun); vec3 g=vec3(0.);
  float land=fbm(p*.62+3.,4);
  if(sun>-.14){ vec3 q=p+.9*vec3(n3(p*.9),n3(p*.9+7.),n3(p*.9+13.)); float cl=fbm(q*vec3(1.1,2.1,1.1),uOct), cs=fbm((q+uSun*.09)*vec3(1.1,2.1,1.1),uOct); float cov=smoothstep(.43,.68,cl), rel=clamp(1.+(cl-cs)*7.,.25,1.9);
   vec3 sea=mix(vec3(.016,.07,.24),vec3(.04,.065,.09),smoothstep(.52,.6,land)); vec3 hv=normalize(uSun-v); float gl=pow(max(dot(n,hv),0.),70.)*(1.-cov)*smoothstep(.58,.5,land);
   vec3 warm=mix(vec3(.55,.5,.85),vec3(.94,.97,1.),smoothstep(-.02,.22,sun)); float di=smoothstep(-.1,.5,sun)*1.25;
   g=(mix(sea,vec3(.8)*rel,cov)*di+gl*.9)*warm; }
  float ci=smoothstep(.54,.6,land)*smoothstep(.02,-.14,sun); if(ci>.01){ float cluster=smoothstep(.56,.82,fbm(p*2.4+40.,4)), dots=smoothstep(.74,.93,n3(p*38.))+.6*smoothstep(.72,.95,n3(p*71.+5.)); g+=vec3(1.,.74,.58)*dots*cluster*ci*.42*smoothstep(.04,.3,mu); }
  g+=vec3(.01,.02,.06)*(.35+.65*fbm(p*1.6+9.,3))*.5; // la lueur du ciel sur la face de nuit
  vec3 ac=mix(vec3(.32,.3,.75),vec3(.2,.5,1.),smoothstep(-.06,.2,sun)); g=g*(1.-path*.75)+ac*path*lw*(.8+mie*.8); c=mix(c,g,hit); }
 c*=uOn; gl_FragColor=vec4(c,clamp(a+dens*lit*.5*(1.-hit),0.,1.)*uOn); }`,fH=`attribute vec3 iPos; attribute vec4 iA,iC; uniform float uFocus,uAper,uPix; varying vec2 vUv; varying vec4 vA,vC; varying float vNear,vB,vAA; const float S=7.;
void main(){ vec4 mv=modelViewMatrix*vec4(iPos,1.); float depth=-mv.z; vB=clamp(abs(depth-uFocus)/max(depth,.6)*uAper-.1,0.,1.)*.8; vUv=position.xy*S; vA=iA; vC=iC; vNear=smoothstep(.02,.05,iA.x/max(depth,.1));
 vAA=1.3/max(uPix*iA.x/max(depth,.1),1.)+vB*.5; mv.xy+=position.xy*S*iA.x*(1.+vB*.35); vA.y*=smoothstep(.35,1.5,depth); gl_Position=projectionMatrix*mv; }`,cH=`varying vec2 vUv; varying vec4 vA,vC; varying float vNear,vB,vAA; uniform float uTime; ${io}
void main(){ float r=length(vUv); if(r>7.||vA.y<.002)discard; vec3 C=vC.rgb; float t=uTime, sd=vC.w*57., disc=smoothstep(1.+vAA,1.-vAA,r), lit=vA.z; mat3 M=transpose(mat3(viewMatrix)); vec3 col=vec3(0.);
 if(r<1.+vAA){ vec3 n=vec3(vUv,sqrt(max(0.,1.-r*r))); float mu=n.z; vec3 w=M*n; float a=t*.045+sd,ca=cos(a),sa=sin(a); vec3 p=vec3(ca*w.x+sa*w.z,w.y,ca*w.z-sa*w.x);
  vec3 surf=C; if(vNear>.01){ vec3 q=p*2.6+sd; vec3 fl=vec3(n3(q+t*.05),n3(q+4.+t*.04),n3(q+8.-t*.05))-.5; float big=fbm(q*1.1+fl*1.8,6), cell=rid(p*8.+fl*2.6+t*.05+sd,5), fine=n3(p*30.+fl*5.-t*.22)*.55+n3(p*58.+t*.3)*.45, veins=rid(q*1.5+fl*1.2-t*.015,4);
    float heat=.12+.5*big+(.62*cell+.26*fine-.36)*mix(.45,1.,vNear*vNear)+.36; float act=smoothstep(.5,.7,big), um=smoothstep(.335,.27,big), pen=smoothstep(.39,.31,big); heat+=act*.34*veins*1.8; heat*=1.-pen*.3-um*.45; // granulation, r\xE9gions actives, taches et leur p\xE9nombre
    vec3 deep=C*C*C*.1, body=C*mix(C,vec3(1.),.1)*.72; surf=mix(deep,body,smoothstep(.28,.86,heat)); surf=mix(surf,mix(C,vec3(1.),.7)*1.15,smoothstep(.84,1.3,heat)); surf*=.22+.86*pow(max(mu,0.),.6); surf+=C*pow(1.-mu,4.)*.42; }
  float g=exp(-r*r*2.4); vec3 far=mix(C,vec3(1.),g*.9)*(.25+2.6*g); col=mix(far,surf*1.05,vNear*(1.-vB*.6))*disc; }
 float o=max(r-1.,0.), out_=1.-disc; vec3 dw=M*vec3(vUv/max(r,1e-3),0.);
 float ray=n3(dw*4.6+sd+vec3(0.,-o*.5+t*.07,0.))*.6+n3(dw*12.+sd-vec3(t*.06,0.,o*.8))*.4; ray=smoothstep(.2,.85,ray);
 float cor=exp(-o*mix(1.1,1.9,vNear))*(.07+.36*ray*ray)*mix(1.1,.75,vNear)+exp(-o*mix(3.2,9.,vNear))*mix(.5,.42,vNear)+.02/(.3+o*o); cor*=smoothstep(7.,2.6,r);
 vec3 cc=mix(C*C,vec3(1.),exp(-o*5.)*.4); col+=cc*cor*out_*(.62+lit*.28);
 if(vNear>.01&&o<.6){ float th=n3(dw*5.+sd+t*.02), q=smoothstep(.6,.82,th), up=.02+.2*q*(.4+.6*n3(dw*15.+t*.08)); float pr=q*exp(-sq((o-up)*mix(34.,17.,q)))*(.55+.9*fbm(dw*12.+vec3(o*9.)-t*.1,4)); col+=mix(C,vec3(1.,.45,.6),.4)*pr*out_*vNear*.75*(1.-vB); }
 vec2 s=abs(mat2(.966,.259,-.259,.966)*vUv); float sp=(exp(-s.y*13.)*exp(-s.x*.95)+exp(-s.x*13.)*exp(-s.y*.95))*(1.-vNear)*(1.-vB)*smoothstep(7.,3.,r); col+=mix(C,vec3(1.),.35)*sp*.6*out_;
 col*=vA.y*(1.+vA.w*.7); gl_FragColor=vec4(col,disc*min(vA.y,1.)); }`,hH=`attribute vec3 iPos,iSun; attribute vec4 iM; uniform float uFocus,uAper,uPix; varying vec2 vUv; varying vec3 vL; varying vec4 vM; varying float vAA,vTiny;
void main(){ vec4 mv=modelViewMatrix*vec4(iPos,1.),sv=modelViewMatrix*vec4(iSun,1.); float depth=-mv.z,B=clamp(abs(depth-uFocus)/max(depth,.6)*uAper-.1,0.,1.); float px=max(uPix*iM.x/max(depth,.1),.01); vTiny=min(1.,px/1.5); vUv=position.xy*1.5; vL=normalize(sv.xyz-mv.xyz); vM=iM; vAA=1.3/max(px,1.5)+B*.5; mv.xy+=position.xy*1.5*max(iM.x,iM.x*1.5/px); gl_Position=projectionMatrix*mv; }`,lH=`varying vec2 vUv; varying vec3 vL; varying vec4 vM; varying float vAA,vTiny; uniform float uTime; ${io}
void main(){ float r=length(vUv); if(r>1.5)discard; float s=vM.w,disc=smoothstep(1.+vAA*.5,1.-vAA*.5,r); vec3 n=vec3(vUv/max(1.,r),sqrt(max(0.,1.-r*r))); vec3 w=transpose(mat3(viewMatrix))*n; float a=uTime*.12+s*9.,ca=cos(a),sa=sin(a); vec3 p=vec3(ca*w.x+sa*w.z,w.y,ca*w.z-sa*w.x);
 float gaz=step(.5,fract(s*7.3)), b=mix(fbm(p*3.2+s*31.,5),fbm(vec3(p.x*.8,p.y*7.+n3(p*3.+s*9.)*1.3,p.z*.8)+s*17.,4),gaz), bump=gaz>.5?0.:(fbm(p*3.2+s*31.+vL*.07,5)-b)*3.; float d=dot(n,vL); float lit=smoothstep(-.05,.9,d-bump*.5)*1.15;
 vec3 A=mix(vec3(.5,.46,.5),vec3(.42,.55,.8),fract(s*3.7)), C=mix(A*.3,A*1.15,smoothstep(.28,.7,b)); vec3 air=mix(vec3(.3,.55,1.),vec3(1.,.5,.7),step(.7,fract(s*5.1)))*pow(1.-max(n.z,0.),2.6)*smoothstep(-.25,.5,d)*.9;
 vec3 c=(C*lit*1.5+air)*disc+air*(1.-disc)*exp(-(r-1.)*16.)*.6; c+=vec3(.55,.74,1.)*vM.z*(disc*(.3+.6*pow(1.-max(n.z,0.),2.))+(1.-disc)*exp(-(r-1.)*7.)*.9)/max(vTiny,.4); gl_FragColor=vec4(c*vM.y*vTiny,disc*vM.y*vTiny); }`,uH="varying vec3 vL,vW; void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",dH=`varying vec3 vL,vW; uniform float uA,uTime,uIn,uOut,uSeed; uniform vec3 uTone; ${io}
void main(){ float r=length(vL.xy),x=(r-uIn)/(uOut-uIn); float a=atan(vL.y,vL.x)-uTime*.16/pow(r+.3,1.5); float b=.35+.65*n3(vec3(r*46.,uSeed,1.))*(.55+.6*n3(vec3(r*130.,uSeed,4.))); b*=1.-.85*smoothstep(.05,.0,abs(x-.56)-.012); float g=.72+.5*n3(vec3(cos(a)*7.,sin(a)*7.,r*18.)); float e=smoothstep(0.,.09,x)*smoothstep(1.,.8,x); gl_FragColor=vec4(uTone*b*g*e*uA*.5*(.35+.9*exp(-x*1.3)),1.); }`,AH=`attribute vec4 aR; uniform float uPix,uTime,uOn; uniform vec3 uSun,uBlue; varying float vA; varying vec3 vC; const float B=15.;
void main(){ vec3 p=mod(position*B+vec3(sin(uTime*.05+aR.x*9.),cos(uTime*.04+aR.y*9.),sin(uTime*.03+aR.z*9.))*.5-cameraPosition+B*.5,B)-B*.5; vec4 mv=viewMatrix*vec4(p,0.); mv.w=1.; float d=length(p); float s=.006+.013*aR.w*aR.w; float px=uPix*s/max(-mv.z,.05);
 gl_PointSize=clamp(px*(1.+smoothstep(1.6,.4,d)*2.5),1.,22.); float f=pow(max(dot(p/max(d,.01),uSun),0.),7.); vA=smoothstep(.25,1.2,d)*smoothstep(B*.5,B*.26,d)*(.16+f*1.1)*min(1.,px)*uOn/(1.+smoothstep(1.6,.4,d)*4.); vC=mix(vec3(.72,.82,1.),uBlue,aR.x*.35); gl_Position=projectionMatrix*mv; }`,pH="varying float vA; varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.)discard; gl_FragColor=vec4(vC*vA*exp(-d*d*2.8),1.); }",Wd=`
vec3 flare(vec2 uv,float asp,vec3 s,vec3 tone){ if(s.z<.003) return vec3(0.); vec2 A=vec2(asp,1.),p=(uv-s.xy)*A; float r=length(p),an=atan(p.y,p.x);
 float star=pow(.5+.5*cos(an*6.+.5),34.)*exp(-r*7.)+pow(.5+.5*cos(an*14.+2.1),60.)*exp(-r*13.)*.5;
 vec3 c=vec3(.75,.85,1.)*(exp(-r*5.2)*.17+star*.22)+vec3(.34,.55,1.)*exp(-abs(p.y)*150.)*exp(-abs(p.x)*1.9)*.34+vec3(.34,.55,1.)*exp(-abs(p.y)*26.)*exp(-abs(p.x)*3.2)*.05; // le trait horizontal des optiques de cin\xE9ma
 vec2 m=vec2(.5)-s.xy; for(int i=0;i<4;i++){ float k=float(i); vec2 q=(uv-(s.xy+m*(.62+k*.43)))*A; float R=.018+.03*fract(k*.61+.2),d=length(q); c+=mix(vec3(.2,.4,1.),tone,fract(k*.37))*smoothstep(R,R*.86,d)*(.35+.65*smoothstep(R*.5,R,d))*.028; }
 float h=length((uv-.5)*A-(s.xy-.5)*A*-.55); c+=vec3(.9,.5,.8)*exp(-(h-.3)*(h-.3)*1444.)*.008; return c*s.z; }`;function BH(i){let e=i/100,t=e<=66?255:329.7*(e-60)**-.1332,n=e<=66?99.47*Math.log(e)-161.12:288.12*(e-60)**-.0755,s=e>=66?255:e<=19?0:138.52*Math.log(e-10)-305.04,r=[t,n,s].map(o=>Vh(o/255)),a=(r[0]+r[1]+r[2])/3;return r.map(o=>Math.max(0,a+(o-a)*1.25))}var kh=()=>{let i=xn();return BH(i<.16?3300+xn()*900:i<.4?4800+xn()*1300:i<.72?6500+xn()*2500:9500+xn()*12e3)},S0=class{constructor({renderer:e,scene:t,dof:n,pu:s,small:r}){this.r=e,this.small=r,this.face=0,this.dawn=this.dawnGoal=.7,this.on=1,this.sun=new C,this.C=new C,this.flare=new C,this._v=new C,this.seen=0;let a=r?640:1024;this.map=new Js(a,{type:Jt,generateMipmaps:!1,minFilter:Wt,magFilter:Wt,depthBuffer:!1}),this.bakeM=new et({vertexShader:$m,fragmentShader:_m,uniforms:{uFace:{value:0}},depthTest:!1,depthWrite:!1}),this.bakeS=new Ss,this.bakeS.add(new kt(new fs(2,2),this.bakeM)),this.bakeC=new Qs;let o=(w,P,E,M,T,L)=>{let H=new kt(w,new et({vertexShader:P,fragmentShader:E,uniforms:M,...T}));return H.frustumCulled=!1,H.renderOrder=L,t.add(H),H};this.sky={uMap:{value:this.map.texture},uSky:{value:0},uTint:{value:0},uReady:{value:0},uDeep:{value:new C(.02,.03,.12)},uBlue:n.uBlue,uSun:{value:this.sun}},o(new cs(60,24,16),eH,tH,this.sky,{...no,side:tn},-20);let f=r?7e3:17e3,c=new Float32Array(f*3),h=new Float32Array(f*4),l=new C(.446,-.891,-.089),d=new C(1,0,0).cross(l).normalize(),B=l.clone().cross(d),p=new C;for(let w=0;w<f;w++){if(xn()<.68){let P=xn()*6.2832,E=(xn()+xn()+xn()-1.5)*.36;p.copy(d).multiplyScalar(Math.cos(P)).addScaledVector(B,Math.sin(P)).addScaledVector(l,E).normalize()}else{let P=xn()*2-1,E=xn()*6.2832,M=Math.sqrt(1-P*P);p.set(Math.cos(E)*M,P,Math.sin(E)*M)}p.multiplyScalar(55).toArray(c,w*3),h.set([...kh(),Math.min(3.2,.07*(xn()+.0011)**-.6)],w*4)}let g=new Et;g.setAttribute("position",new _e(c,3)),g.setAttribute("aC",new _e(h,4)),this.far={uDpr:{value:1},uSky:this.sky.uSky,uTime:s.uTime,uTw:{value:1},uPar:{value:new ke}};let A=new ii(g,new et({vertexShader:nH,fragmentShader:iH,uniforms:this.far,...no}));A.frustumCulled=!1,A.renderOrder=-19,t.add(A),this.su={uSun:{value:this.sun},uOn:{value:0}},o(new fs(2,2),sH,rH,this.su,no,-18),this.pl={uC:{value:this.C},uSun:{value:this.sun},uBlue:n.uBlue,uR:{value:Vi.r},uTime:s.uTime,uOn:{value:0},uPx:{value:6e-4},uOct:{value:r?5:7}},this.planet=o(new cs(Vi.r*1.05,96,64),aH,oH,this.pl,Uh,-17),this.mu={uPix:s.uPix,uTime:s.uTime,uOn:{value:0},uSun:{value:this.sun},uBlue:n.uBlue};let u=r?260:620,D=new Float32Array(u*3).map(xn),x=new Float32Array(u*4).map(xn),m=new Et;m.setAttribute("position",new _e(D,3)),m.setAttribute("aR",new _e(x,4));let b=new ii(m,new et({vertexShader:AH,fragmentShader:pH,uniforms:this.mu,...no}));b.frustumCulled=!1,b.renderOrder=20,t.add(b),this.aim(!1),this.place()}aim(e){this.sun.set(...e?Kd.tall:Kd.wide).normalize()}place(){let e=1-this.dawn;this.C.set(Vi.x,Vi.y-Vi.low*e*e,Vi.z),this.planet.position.copy(this.C)}bodies(e,t,n,s){let r=e.length,a=new ds;a.setAttribute("position",new _e(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]);let o=(c,h)=>{let l=new ni(new Float32Array(r*h),h).setUsage(Bs);return a.setAttribute(c,l),l};this.bp=o("iPos",3),this.ba=o("iA",4),this.bc=o("iC",4),a.instanceCount=r,this.list=e,this.blue=n.uBlue.value,e.forEach((c,h)=>this.bc.setXYZW(h,...N0[c.id]||N0.others,h*.618%1));let f=new kt(a,new et({vertexShader:fH,fragmentShader:cH,uniforms:{uFocus:n.uFocus,uAper:n.uAper,uPix:s.uPix,uTime:s.uTime},...Uh}));f.frustumCulled=!1,f.renderOrder=6,t.add(f);for(let c of e)if(c.shape==="rings"||c.shape==="atom"){let l=c.shape==="rings"?.92:.74;c.ringU={uA:{value:0},uTime:s.uTime,uIn:{value:.42},uOut:{value:l},uSeed:{value:c.id.length},uTone:{value:new C(...N0[c.id]||N0.others)}},c.ice=new kt(new Ma(.42,l,128,1),new et({vertexShader:uH,fragmentShader:dH,uniforms:c.ringU,side:Jn,...no})),c.ice.renderOrder=5,c.ice.rotation.set(c.shape==="rings"?-1.2:-1.02,c.shape==="rings"?.28:-.34,0),t.add(c.ice)}}moons(e,t,n,s){let r=new ds;r.setAttribute("position",new _e(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]);let a=(f,c)=>{let h=new ni(new Float32Array(e*c),c).setUsage(Bs);return r.setAttribute(f,h),h};this.mp=a("iPos",3),this.ms=a("iSun",3),this.mm=a("iM",4),r.instanceCount=e;let o=new kt(r,new et({vertexShader:hH,fragmentShader:lH,uniforms:{uFocus:n.uFocus,uAper:n.uAper,uPix:s.uPix,uTime:s.uTime},...Uh}));o.frustumCulled=!1,o.renderOrder=7,t.add(o)}moon(e,t,n,s,r,a,o=0){this.mp.setXYZ(e,t.x,t.y,t.z),this.ms.setXYZ(e,n.x,n.y,n.z),this.mm.setXYZW(e,s,r,o,a)}body(e,t,n,s,r,a){this.bp.setXYZ(e,t.x,t.y,t.z),this.ba.setXYZW(e,n,s,r,a);let o=this.list[e];if(o.size=n,o.glow=s,o.you){let f=this.blue;this.bc.setXYZW(e,.25+f.x*.75,.25+f.y*.75,.25+f.z*.75,.3)}o.ice&&(o.ice.position.copy(t),o.ice.scale.setScalar(1+Math.max(0,n/.15-1)*.55),o.ringU.uA.value=s,o.ice.visible=s>.01)}paint(){if(this.face>5)return;this.bakeM.uniforms.uFace.value=this.face;let e=this.r.getRenderTarget();this.r.setRenderTarget(this.map,this.face++),this.r.render(this.bakeS,this.bakeC),this.r.setRenderTarget(e),this.face>5&&(this.bakeM.dispose(),this.bakeS.children[0].geometry.dispose())}frame(e,t,{sky:n,show:s,calm:r,h:a,pr:o,look:f,tilt:c}){this.paint();let h=m=>r?1:1-Math.exp(-e*m);this.face>5&&(this.sky.uReady.value+=(1-this.sky.uReady.value)*h(1.4)),this.dawn+=Vh((this.dawnGoal-this.dawn)*h(.5),-e*.5,r?1:e*.14),this.on+=(s-this.on)*h(1.5),this.place(),this.sky.uSky.value=n,this.far.uDpr.value=o*Math.max(.85,a/950),this.far.uTw.value=r?0:1;let l=this.far.uPar.value,d=this.pl.uTime.value;l.x+=((r?0:f.x+c.x*1.6+Math.sin(d*.05)*.2)-l.x)*h(2),l.y+=((r?0:f.y+c.y*1.6+Math.cos(d*.037)*.14)-l.y)*h(2),this.pl.uOn.value=this.on,this.planet.visible=this.on>.004,this.pl.uPx.value=1.1/(a*o*1.2071),this.mu.uOn.value=this.on*n,this.bp.needsUpdate=this.ba.needsUpdate=this.bc.needsUpdate=this.mp.needsUpdate=this.ms.needsUpdate=this.mm.needsUpdate=!0;let B=this.sun,p=this._v,g=t.position,A=this.on;p.copy(g).sub(this.C);let u=p.dot(B),D=Math.sqrt(Math.max(0,p.lengthSq()-u*u));u<0&&(A*=Qh(Vi.r-.25,Vi.r+.35,D));for(let m of this.list){if(!(m.glow>.2))continue;p.copy(m.p).sub(g);let b=p.dot(B);if(b<.5)continue;let w=Math.sqrt(Math.max(0,p.lengthSq()-b*b));A*=1-m.glow*(1-Qh(m.size*.75,m.size*1.25,w))}p.copy(B).multiplyScalar(50).add(g).project(t);let x=p.z<1?1-Qh(1,1.5,Math.max(Math.abs(p.x),Math.abs(p.y))):0;this.su.uOn.value=this.on,this.seen+=(A*x-this.seen)*h(14),this.flare.set(p.x*.5+.5,p.y*.5+.5,this.seen)}keepOut(e){let t=this._v.copy(e).sub(this.C),n=t.length(),s=Vi.r+3.5;n<s&&e.copy(this.C).addScaledVector(t,s/n)}low(){this.pl.uOct.value=Math.max(3,this.pl.uOct.value-1)}};var Ys=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),C0=(i,e,t)=>{let n=Ys((t-i)/(e-i));return n*n*(3-2*n)},Jh=1105,Ct=()=>(Jh=Math.imul(Jh,1664525)+1013904223>>>0,Jh/4294967296),gH={transparent:!0,depthWrite:!1,depthTest:!1,blending:si},qt={R:1.15,N:11,start:-Math.PI/3,step:Math.PI*5/3/10,gate:.15,roles:19,tilt:[.5,0,.2]},PH=`attribute float aG,aS,aL; uniform float uLit[11],uBad[11],uNear[11],uA,uPix,uTime,uFocus,uAper; varying vec3 vC; varying float vA,vB;
void main(){ float on=step(0.,aG); int g=int(clamp(aG,0.,10.)+.5); vec4 mv=modelViewMatrix*vec4(position,1.); float depth=-mv.z,c=clamp(abs(depth-uFocus)/max(depth,.6)*uAper-.1,0.,1.);
 float lit=uLit[g]*on,bad=uBad[g]*on,near=uNear[g]*on,tw=.78+.22*sin(uTime*(1.3+aS*2.7)+aS*40.);
 float s=mix(.0019,.0058,aS*aS*aS*aS)*(1.+near*.5)*mix(.8,1.,on),px=uPix*s*2./max(depth,.05); gl_PointSize=clamp(px*(1.+c*2.),1.,36.);
 vec3 ice=mix(vec3(.58,.66,.8),vec3(.86,.9,1.),aS)*(.3+.7*aL),lum=mix(vec3(.42,.63,1.),vec3(.92,.96,1.),.2+.4*aS)*(.7+.6*aL),rose=vec3(1.,.42,.62)*(.6+.5*aL);
 vC=mix(mix(ice,lum,lit),rose,bad); vB=c;
 vA=uA*tw*mix(.3,.45+.75*lit+.9*near+bad*(.7+.3*sin(uTime*11.)),on)*min(1.2,px*.9)/(1.+c*2.4)*smoothstep(.1,.4,depth); gl_Position=projectionMatrix*mv; }`,DH="varying vec3 vC; varying float vA,vB; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.)discard; float s=exp(-d*d*5.)*.75+smoothstep(.34,.16,d)*.6; gl_FragColor=vec4(vC*vA*mix(s,smoothstep(1.,.5,d)*.5,vB),1.); }";function qd(i,e,t){let n=i.length,s=d=>d<0?i[0].clone().multiplyScalar(2).sub(i[1]):d>=n?i[n-1].clone().multiplyScalar(2).sub(i[n-2]):i[d],r=new C,a=new C,o=new C,f=new C,c=new C,h=0,l=d=>{t[h++]=d.x,t[h++]=d.y,t[h++]=d.z};for(let d=0;d<n-1;d++){let B=s(d-1),p=s(d),g=s(d+1),A=s(d+2),u=(b,w)=>Math.max(1e-4,Math.sqrt(b.distanceTo(w))),D=u(B,p),x=D+u(p,g),m=x+u(g,A);for(let b=0;b<e;b++){let w=D+(x-D)*b/e,P=(E,M,T,L,H,N,S)=>E.copy(M).multiplyScalar((S-L)/(S-N)).addScaledVector(T,(L-N)/(S-N));P(r,B,p,w,0,0,D),P(a,p,g,w,0,D,x),P(o,g,A,w,0,x,m),P(f,r,a,w,0,0,x),P(c,a,o,w,0,D,m),l(P(r,f,c,w,0,D,x))}}l(i[n-1])}var I0=class{constructor({scene:e,dof:t,pu:n,Glows:s,small:r,moon:a}){this.g=new ti,this.g.rotation.set(...qt.tilt),e.add(this.g),this.moon=a;let o=r?380:720,f=r?300:600,c=qt.N*o+f,h=new Float32Array(c*3),l=new Float32Array(c),d=new Float32Array(c),B=new Float32Array(c),p=0;for(let u=0;u<qt.N;u++){let D=this.angle(u),x=Math.cos(D),m=Math.sin(D);for(let b=0;b<o;b++,p++){let w=Ct()*Math.PI*2,P=qt.gate+(Ct()+Ct()+Ct()-1.5)*.011+(Ct()<.06?(Ct()-.3)*.07:0),E=(Ct()-.5)*.012,M=Math.cos(w)*P,T=Math.sin(w)*P;h.set([(qt.R+M)*x-m*E,T,(qt.R+M)*m+x*E],p*3),l[p]=u,d[p]=Ct(),B[p]=.15+.85*(.5-.5*Math.cos(w))}}for(;p<c;p++){let u=this.angle(-.6+Ct()*11.2),D=qt.R+(Ct()+Ct()-1)*.11,x=(Ct()+Ct()-1)*.08;h.set([D*Math.cos(u),x,D*Math.sin(u)],p*3),l[p]=-1,d[p]=Ct()*.7,B[p]=.5}let g=new Et;g.setAttribute("position",new _e(h,3)),g.setAttribute("aG",new _e(l,1)),g.setAttribute("aS",new _e(d,1)),g.setAttribute("aL",new _e(B,1)),this.u={uLit:{value:new Array(11).fill(0)},uBad:{value:new Array(11).fill(0)},uNear:{value:new Array(11).fill(0)},uA:{value:0},uPix:n.uPix,uTime:n.uTime,uFocus:t.uFocus,uAper:t.uAper};let A=new ii(g,new et({vertexShader:PH,fragmentShader:DH,uniforms:this.u,...gH}));A.frustumCulled=!1,A.renderOrder=5,this.g.add(A),this.glow=new s(24,t);for(let u=0;u<24;u++)this.glow.core.setX(u,u===0||u===16?.08:-1);this.glow.mesh.renderOrder=8,e.add(this.glow.mesh),this.roles=Array.from({length:qt.roles},(u,D)=>{let x=D%2?.5+Ct()*.36:1.5+Ct()*.42;return{r:x,incl:(Ct()-.5)*1.1,node:Ct()*6.28,w:.3*x**-1.5*(Ct()<.15?-1:1),ph:Ct()*6.28,s:.022+Ct()*.022,seed:Ct(),phase:Math.floor(D*qt.N/qt.roles),glow:0}}),this.pos=-1.4,this.goal=null,this.game=!1,this.away=0,this.fade=0,this.flash=0,this.bad=-1,this.fall=!1,this.mend=null,this.lit=new Array(11).fill(0),this.cur=-1,this.v=new C,this.w=new C,this.star=new C,this.e=new kn,this.m=new dt,this.time=0}angle(e){return qt.start+e*qt.step}at(e,t=new C){let n=this.angle(e);return this.g.localToWorld(t.set(qt.R*Math.cos(n),0,qt.R*Math.sin(n)))}along(e,t=new C){let n=this.angle(e);return t.set(-Math.sin(n),0,Math.cos(n)).transformDirection(this.g.matrixWorld)}event(e,t){this.game=!0,this.away=0,e==="step"?this.goal=t>=6?11.5:t?Math.round(t*qt.N/6)-1:-.9:e==="fall"?this.fall=!0:e==="mend"?this.mend={t:0}:e==="ok"?(this.bad=-1,this.fall=!1):e==="new"&&this.restart(-.9)}restart(e=null){this.pos=-1.4,this.goal=e,this.fade=0,this.lit.fill(0),this.bad=-1,this.fall=!1,this.mend=null,this.cur=-1}path(e,t,n,s){let r=z=>this.at(z),a=(z,ee)=>this.along(z).multiplyScalar(ee),o=(z,ee)=>r(z).sub(s).normalize().multiplyScalar(ee),f=new C,c=new C,h=(z,ee)=>{f.subVectors(ee,z);let ce=Ys(c.subVectors(s,z).dot(f)/f.lengthSq());return c.copy(z).addScaledVector(f,ce).distanceTo(s)},l=1e9,d=0,B=1;for(let z=0;z<qt.N;z++)for(let ee of[1,-1]){let ce=z+ee;if(ce<0||ce>=qt.N)continue;let ge=r(z).add(a(z,-ee*1.2)).add(o(z,.25)),Le=r(ce).add(a(ce,ee*.8)).add(o(ce,.9)),te=f.subVectors(ge,e).normalize().dot(a(z,ee)),ue=2*f.subVectors(Le,s).normalize().angleTo(c.subVectors(n,s))+.8*(1-te)+(h(e,ge)<1.5?12:0);ue<l&&(l=ue,d=z,B=ee)}let p=d+B,g=Ys(d+2*B,0,10),A=e.distanceTo(n),u=new C(0,.12,0),D=r(p).add(a(p,B*.8)).add(o(p,.9)).add(u.clone().multiplyScalar(2)),x=f.subVectors(D,s).normalize().add(c.subVectors(n,s).normalize()).normalize().multiplyScalar(Math.max(2.8,D.distanceTo(s)+.6)).add(s),m=[e.clone(),e.clone().sub(t).normalize().multiplyScalar(Math.min(1.5,A*.14)).add(e),r(d).add(a(d,-B*1.2)).add(o(d,.25)),r(d).add(a(d,-B*.45)),r(d),r(p),D,x,n.clone()],b=[t.clone(),t.clone().lerp(r(d),.5),r(d),r(d).add(a(d,B*.4)),r(p),r(g),r(g).lerp(s,.6),s.clone(),s.clone()],w=40,P=(m.length-1)*w+1,E=new Float32Array(P*3),M=new Float32Array(P*3),T=new Float32Array(P);qd(m,w,E),qd(b,w,M);let L=new C,H=new C,N=[0];for(let z=1;z<P;z++)N.push(N[z-1]+L.fromArray(E,z*3).distanceTo(H.fromArray(E,z*3-3)));let S=N[P-1],V=r(d),K=r(p),O=z=>(.7+8*C0(.45,5,Math.min(L.fromArray(E,z*3).distanceTo(V),L.distanceTo(K))))*(.16+.84*C0(0,1.6,N[z]))*(.22+.78*C0(0,2.4,S-N[z]));for(let z=1;z<P;z++)T[z]=T[z-1]+(N[z]-N[z-1])/((O(z)+O(z-1))/2);let oe=T[P-1];for(let z=0;z<P;z++)T[z]/=oe;return this.game||(this.pos=B>0?d-.7:p-.9,this.fade=1),{e:E,k:M,tau:T,dur:Ys(oe,3.9,5),out:T[5*w]}}frame(e,{p:t,vis:n,grow:s,focus:r,calm:a}){let o=g=>a?1:1-Math.exp(-e*g);this.time+=e,this.g.position.copy(t),this.g.updateMatrixWorld(),this.star.copy(t),r?this.away=0:(this.away+=e)>1&&this.game&&(this.game=!1,this.goal=null,this.bad=-1,this.fall=!1,this.mend=null);let f=this.pos;if(a&&!this.game){this.pos=5,this.fade=1,this.cur=5;for(let g=0;g<qt.N;g++)this.lit[g]=g<=5?1:0}else if(this.game&&this.goal!=null){let g=this.goal-this.pos,A=Ys(Math.abs(g)*2.4,.3,2.6);this.pos=a?this.goal:this.pos+Math.sign(g)*Math.min(Math.abs(g),A*e),Math.abs(this.goal-this.pos)<.001&&this.fall&&(this.fall=!1,this.bad=Ys(Math.round(this.pos),0,10))}else if(!this.game)if(this.pos<11.6){let g=Math.abs(this.pos-Math.round(this.pos));this.pos+=e*.5*(.35+.65*C0(.04,.32,g))}else(this.fade-=e*.9)<=0&&this.restart();(this.pos<11.6||this.game)&&(this.fade=Math.min(1,this.fade+e*(a?99:.8)));for(let g=0;g<qt.N;g++)f<g&&this.pos>=g&&(this.lit[g]=1,this.cur=g,this.onGate?.(g));this.pos>=11.45&&f<11.45&&(this.flash=1),this.flash=Math.max(0,this.flash-e*.9),this.near=(this.near||0)+((r?1:0)-(this.near||0))*o(1.5);let c=this.u,h=n*(.34+.66*Math.max(s,this.near));for(let g=0;g<qt.N;g++)c.uLit.value[g]+=(this.lit[g]-c.uLit.value[g])*o(this.lit[g]?3:.8),c.uBad.value[g]+=((this.bad===g?1:0)-c.uBad.value[g])*o(4),c.uNear.value[g]=Math.exp(-(((this.pos-g)/.32)**2))*this.fade;c.uA.value=h;let l=this.bad>=0?1:0,d=this.glow;if(d._sick!==l){d._sick=l;for(let g=0;g<16;g++)d.tone.setXYZ(g,...l?[1,.45,.66]:[.72,.84,1]);for(let g=16;g<24;g++)d.tone.setXYZ(g,.75,.86,1);d.tone.needsUpdate=!0}let B=h*this.fade*(l?.55+.45*Math.sin(this.time*14)**2:1);for(let g=0;g<16;g++){let A=this.pos-g*.05*(this.game&&!this.goalReached()?1.4:1);this.at(A,this.v),d.set(g,this.v,g?.07*(1-g/16)+.02:.1*(1+this.flash*1.6),0,A<-1.6?0:g?B*(1-g/16)**2*.5:B*(1.2+this.flash*1.5))}let p=this.mend;p&&(p.t+=e/1.3);for(let g=0;g<8;g++){if(!p||p.t>=1){d.set(16+g,this.v.set(0,0,200),0,0,0);continue}let A=Ys(p.t-g*.035),u=A*A*(3-2*A);this.at(this.pos,this.w),this.v.copy(this.star).lerp(this.w,u),this.v.y+=Math.sin(Math.PI*u)*.28,d.set(16+g,this.v,g?.05*(1-g/8):.09,0,A<=0?0:h*(g?(1-g/8)*.6:1.4))}p&&p.t>=1&&(this.mend=null,this.flash=.7),d.flush(),this.roles.forEach((g,A)=>{g.glow+=((this.cur===g.phase&&Math.abs(this.pos-g.phase)<.85&&this.fade>.3?1:0)-g.glow)*o(g.glow<.5?3:1.2);let u=this.time*g.w+g.ph;this.v.set(g.r*Math.cos(u),0,g.r*Math.sin(u)).applyEuler(this.e.set(g.incl,g.node,0)),this.g.localToWorld(this.v),this.moon(A,this.v,t,g.s*(1+s*.4),n*(.55+.45*s),g.seed,g.glow*(.4+.6*s))})}goalReached(){return this.goal==null||Math.abs(this.goal-this.pos)<.01}};var Ks=45,Zh="uBlue",_d="vec3(.9,.95,1.)",mH=[.4,.6,1],st=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),HH=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,ms={transparent:!0,depthWrite:!1,depthTest:!1,blending:si},U0=`
uniform float uFocus, uAper, uPull, uSpin; uniform vec3 uBlue, uHoleV, uIce;
float coc(float depth){ return clamp(abs(depth-uFocus)/max(depth,.6)*uAper-.1,0.,1.); }
// attraction et tourbillon autour du trou noir, calcul\xE9s face \xE0 la cam\xE9ra
vec4 pull(vec4 mv,float w){
  if(abs(uPull)+uSpin<.002||w<.01) return mv;
  vec2 o=uHoleV.xy*(mv.z/uHoleV.z); float s=12./max(-mv.z,.5); vec2 q=(mv.xy-o)*s; float r=length(q),f=w*exp(-r*.3);
  float a=uSpin*f*2.2/(r+.8),c=cos(a),n=sin(a); q=mat2(c,n,-n,c)*q*(1.-uPull*f*.72); mv.xy=o+q/s; return mv; }`,vH=`
attribute vec3 aCloud,aBust,aBrain,aDust,aText; attribute vec4 aRnd,aFace,aNor; attribute vec2 aKind;
uniform float uStage,uTime,uFaceAt,uPix,uMini,uWorld,uGlow,uText,uTalk,uLight,uBlink,uTale; uniform mat4 uTextM; uniform mat3 uHead,uChest; ${U0}
varying float vA; varying vec3 vC; varying float vB;
float e(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}
const vec3 KEY=vec3(.703,.399,.589);${Cd}
float behind(vec3 q,vec3 d){float a=dot(d,d),b=dot(q,d),c=dot(q,q)-1.;return c<=0.||b>=0.?0.:smoothstep(0.,.12,(b*b-a*c)/a);} // ce point est-il cach\xE9 par la t\xEAte ?
float seg(float s,float d){return e((s-d*.5)/.5);}
vec3 rotY(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);}
void main(){
  float s1=seg(uStage,aRnd.x),s2=seg(uStage-1.,aRnd.z),s3=seg(uStage-2.,aRnd.x),keep=step(aRnd.w,.46);
  float faint=step(aKind.x,-.5),spark=max(aKind.x,0.);
  vec3 cloud=rotY(aCloud,sin(uTime*.32)*.42+(faint*uTime*.05));
  cloud+=vec3(0.,0.,.03*sin(uTime*.9+aRnd.x*40.));
  // le buste : la m\xE2choire s'ouvre, puis la t\xEAte et les \xE9paules tournent autour du cou
  vec3 b=aBust,n=aNor.xyz; float ja=uTalk*aFace.y*.07,jc=cos(ja),js=sin(ja); vec2 q=b.yz-vec2(-.03,-.2); b.yz=vec2(jc*q.x-js*q.y,js*q.x+jc*q.y)+vec2(-.03,-.2);
  float real=step(.5,aFace.w)*clamp((uTime-uFaceAt)*1.4,0.,1.); // le portrait s'allume doucement quand ses points arrivent
  b.y+=.016*sin(uTime*1.15)*smoothstep(-1.3,-2.2,aBust.y); // la respiration soul\xE8ve les \xE9paules
  float neck=aNor.w,was=max(dot(n,KEY),0.); b=mix(uChest*b,uHead*b,neck); n=normalize(mix(uChest*n,uHead*n,neck));
  float room=mix(1.,(.3+max(dot(n,KEY),0.))/(.3+was),.85); // la lampe reste en place quand la t\xEAte tourne
  b+=n*.006*sin(uTime*1.3+aRnd.z*40.);
  float fly=step(.95,aFace.z)*step(aRnd.w,.1),life=fract(uTime*(.05+aRnd.x*.05)+aRnd.z); b+=fly*life*(n*.34+vec3(.1*sin(uTime*.6+aRnd.x*30.),.3,0.)*life); // quelques \xE9tincelles quittent le contour
  vec3 p=mix(cloud,b,s1); p=mix(p,aBrain,s2);
  vec3 dust=aDust+.06*sin(uTime*.25+aRnd.xzy*50.);
  float near=1.-smoothstep(2.,6.,length(aDust));
  p=mix(p,dust,s3);
  float mid=4.*(s1*(1.-s1)+s2*(1.-s2)*.7+s3*(1.-s3)*.5);
  p+=mid*.55*vec3(sin(p.y*2.1+uTime+aRnd.x*6.),cos(p.x*1.7+aRnd.z*6.),sin(p.x*1.3+p.y+aRnd.x*9.));
  float mini=smoothstep(0.,.96,uMini); p=mix(p,b*.68+vec3(0.,.16,0.),mini);
  float tx=seg(uText,aRnd.z);
  p=mix(p,(uTextM*vec4(aText,1.)).xyz,tx);
  p+=tx*(1.-tx)*1.6*vec3(sin(p.y*1.1+aRnd.x*9.+uTime),cos(p.x*.9+aRnd.z*7.),sin(p.x+aRnd.y*8.));
  vec4 mv=pull(modelViewMatrix*vec4(p,1.),s3*(1.-tx)*(1.-mini));
  // le portrait : chaque point garde la lumi\xE8re de la photo ; elle arrive de la droite et traverse le visage
  float isFace=max(s1*(1.-s2),mini),edge=step(.9,aFace.z),globe=step(.4,aFace.z)*(1.-edge),lum=aFace.x;
  vec3 look=normalize(cameraPosition-p),lh=look*uHead; float fr=dot(n,look),rim=smoothstep(.26,.03,abs(fr))*(.5+.5*smoothstep(-.8,.5,n.x)),faces=smoothstep(-.04,.24,fr);
  // l'\u0153il : l'iris glisse vers celui qui regarde
  float sd=aBust.x>0.?1.:-1.; vec2 eo=(aBust.xy-(sd>0.?vec2(${Sh[1].map(i=>i.toFixed(4))}):vec2(${Sh[0].map(i=>i.toFixed(4))})))/${Os}; eo.x*=sd; eo=mat2(${Math.cos(Xt.tilt).toFixed(4)},${(-Math.sin(Xt.tilt)).toFixed(4)},${Math.sin(Xt.tilt).toFixed(4)},${Math.cos(Xt.tilt).toFixed(4)})*eo;
  vec2 gz=clamp(lh.xy/max(lh.z,.2)*${Xt.ball.toFixed(1)},vec2(-4.6,-1.3),vec2(4.6,1.3)); gz.x*=sd; float ly=eo.y-mix(lidUp(eo.x)+1.,lidLow(eo.x)+.5,uBlink); // la paupi\xE8re descend sur le globe, les cils au bord
  lum=mix(lum,ly>0.?step(.66,fract(aRnd.w*7.31))*.42*lum*smoothstep(.2,1.6,ly):lum*eyeTone(eo,gz+vec2(0.,.6),sd),globe);
  float hid=step(.5,neck)*max(behind((aBust-vec3(0.,.54,-.077))/vec3(.76,.85,.95),lh/vec3(.76,.85,.95)),behind((aBust-vec3(0.,-.41,.28))/vec3(.67,.67,.61),lh/vec3(.67,.67,.61)));
  float sweep=smoothstep(0.,.32,uLight*1.34-clamp((1.15-aBust.x)/2.3,0.,1.)),breath=.88+.12*sin(aBust.x*1.6+aBust.y*.7-uTime*.55);
  float wave=.62+.38*sin(b.y*3.1+b.x*2.3+sin(b.x*4.+uTime*.35)*1.4+uTime*.22);
  float line=edge*lum*wave*mix(1.,(1.-life)*smoothstep(0.,.1,life),fly);
  float faceA=real*(1.-hid)*((1.-edge)*(.04+1.15*lum)*min(room,1.5)*faces*sweep*breath*1.22+line*rim*2.1)*(1.+uTalk*.3);
  vec3 faceC=mix(vec3(.58,.67,1.),vec3(.93,.95,1.),smoothstep(.08,.5,lum)); faceC=mix(faceC,vec3(.84,.86,.98),globe*.75);
  float role=step(1.,aKind.y),lit=aKind.y-role;
  float a=mix(mix(.86+.34*aRnd.z*sin(uTime*.9+aRnd.x*50.),.14,faint)+spark*.4,faceA,s1);
  a=mix(a,(lit*(1.15-role*.55)+role*.12*sin(uTime*1.7+aRnd.x*60.)),s2);
  a=mix(a,mix(.3,.75,near)*(.6+.4*sin(uTime*1.3+aRnd.z*60.))*keep,s3);
  a=mix(a,faceA*.3,mini);
  a=mix(a,(.8+.6*sin(uTime*2.+aRnd.z*60.)*aRnd.x)*keep*mix(1.,.2,uTale),tx);
  a*=uGlow;
  float depth=-mv.z, c=coc(depth)*mix(.4,1.,s3)*(1.-tx)*(1.-isFace);
  float size=mix(mix(.95,(.36+lum*(.4+edge*.4))*(uGlow>1.?1.14:1.),s1),1.35,s3)*mix(aRnd.y,.95,max(isFace,s2*(1.-s3)))*mix(1.,.7,mini); size*=mix(1.,.74,globe*isFace); size=mix(size,.86+role*.1,s2*(1.-s3)*(1.-mini)); size=mix(size,.85+aRnd.y*.5,tx);
  float px=uPix*size*.021/max(depth,.1);
  float big=1.+c*3.2;
  gl_PointSize=clamp(px*big,1.3,90.);
  vA=a/mix(1.,big*big*.55,c)*smoothstep(.15,1.1,depth)*min(1.,px/1.3+.25);
  vB=c; vC=mix(${_d},mix(uBlue,vec3(1.),.35),tx*aRnd.x*.75);
  vC=mix(vC,mix(uIce*1.35,vec3(1.1),.42),(1.-s1)*.9); vC=mix(vC,uBlue*1.3,(1.-s1)*spark*.8); // le logo
  vC=mix(vC,mix(uIce*1.1,mix(uBlue,vec3(1.),.4)*1.15,role),s2*(1.-s3)); // la Terre
  vC=mix(vC,faceC,isFace*(1.-tx));
  gl_Position=projectionMatrix*mv;
}`,wH=`
varying float vA; varying vec3 vC; varying float vB;
void main(){ float d=length(gl_PointCoord-.5)*2.; float s=mix(exp(-d*d*4.5),smoothstep(1.,.55,d)*.7,vB); if(d>1.)discard; gl_FragColor=vec4(vC*vA*s,1.); }`,bH=`
attribute vec3 iPos,iTone; attribute vec4 iData; attribute float iCore; ${U0}
varying vec2 vUv; varying vec4 vD; varying float vB, vCore; varying vec3 vT;
void main(){
  vec4 mv=pull(modelViewMatrix*vec4(iPos,1.),iData.w); float depth=-mv.z; float c=coc(depth);
  vUv=position.xy; vD=iData; vB=c; vCore=iCore; vT=iTone;
  mv.xy+=position.xy*iData.x*mix(1.,1.15,c)*pow(clamp(depth/14.,.12,1.),.42);
  vD.z*=smoothstep(.3,1.6,depth);
  gl_Position=projectionMatrix*mv;
}`,xH=`
varying vec2 vUv; varying vec4 vD; varying float vB, vCore; varying vec3 vT; uniform vec3 uBlue;
void main(){
  float d=length(vUv); if(d>1.)discard;
  float w=max(1.-d,0.); if(vCore<0.){ gl_FragColor=vec4(vec3(.62,.7,1.)*w*w*(3.-2.*w)*w*vD.z,1.); return; } // simple lueur, sans noyau
  float core=smoothstep(vCore*1.5,vCore*.55,d);
  float halo=exp(-d*d*26.)*.3+pow(w,3.)*.055;
  float disc=smoothstep(.2,.1,d)*.11+pow(w,3.)*.035;
  vec3 tint=mix(vT,${Zh},vD.y);
  vec3 hot=mix(mix(vT,vec3(1.),.5),mix(uBlue,vec3(1.),.58),vD.y);
  vec3 sharp=tint*halo*(1.+vD.y*1.5)+hot*core*1.25;
  gl_FragColor=vec4(mix(sharp,tint*disc*1.6,smoothstep(.12,.75,vB))*vD.z,1.);
}`,ki=class{constructor(e,t){let n=new ds;n.setAttribute("position",new _e(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.pos=new ni(new Float32Array(e*3),3).setUsage(Bs),this.data=new ni(new Float32Array(e*4),4).setUsage(Bs),this.core=new ni(new Float32Array(e).fill(.07),1),this.tone=new ni(new Float32Array(e*3).map((s,r)=>[.9,.95,1][r%3]),3),n.setAttribute("iPos",this.pos),n.setAttribute("iData",this.data),n.setAttribute("iCore",this.core),n.setAttribute("iTone",this.tone),n.instanceCount=e,this.mesh=new kt(n,new et({vertexShader:bH,fragmentShader:xH,uniforms:t,...ms})),this.mesh.frustumCulled=!1}set(e,t,n,s,r,a=0){this.pos.setXYZ(e,t.x,t.y,t.z),this.data.setXYZW(e,n,s,r,a)}flush(){this.pos.needsUpdate=!0,this.data.needsUpdate=!0}},$d=`uniform float uPluck,uPlT,uFlash,uMini; // les fils s'effacent devant le portrait
float clear(vec3 p){ return mix(1.,smoothstep(1.7,3.6,length(p))*.4,uMini); } uniform vec2 uDir;
vec2 vib(float t){ return uDir*uPluck*(sin(3.1416*t)*sin(uPlT*34.)+.35*sin(6.2832*t)*sin(uPlT*57.)); }`,EH=`attribute float aT; varying float vT,vN; ${$d} void main(){ vT=aT; vN=clear(position); vec4 mv=modelViewMatrix*vec4(position,1.); mv.xy+=vib(aT); gl_Position=projectionMatrix*mv; }`,XH=`varying float vT,vN; uniform float uLit,uAlpha,uDraw,uFlash; uniform vec3 uBlue;
void main(){ if(vT>uDraw)discard; float ends=vN*smoothstep(0.,.06,vT)*smoothstep(1.,.94,vT); gl_FragColor=vec4(mix(${_d}*.05,${Zh}*.3,max(uLit,uFlash))*(uAlpha+uFlash*2.)*ends,1.); }`,RH=`attribute float aT; uniform vec3 uA,uM,uB; uniform float uLit,uAlpha,uDraw,uTime,uPix,uSeed,uHot; ${U0} ${$d} varying float vA,vB; varying vec3 vC;
void main(){ vec3 j=position; float t=fract(aT+uTime*mix(.006,.02,j.x)*(1.+uLit*.8)),q=1.-t,fat=sin(3.1416*t); vec3 p=uA*q*q+uM*2.*q*t+uB*t*t; // la poussi\xE8re suit la courbe du fil
  float far=j.z*j.z*j.z; p+=(vec3(fract(j.x*7.13),fract(j.y*5.71),fract(j.z*9.37))-.5)*(.035+.5*fat*far); vec4 mv=modelViewMatrix*vec4(p,1.); mv.xy+=vib(t); float depth=-mv.z; float c=coc(depth);
  float head=fract(uTime*.09+uSeed)*1.5-.25; float pulse=exp(-(t-head)*(t-head)*121.);
  float s=mix(.0035,.0105,j.y*j.y*j.y)*(1.+uHot*.5)*(1.+pulse*.7+uLit*.35); float px=uPix*s*2./depth;
  gl_PointSize=clamp(px*(1.+c*2.2),1.2,60.);
  vA=clear(p)*step(t,uDraw)*smoothstep(0.,.07,t)*smoothstep(1.,.93,t)*uAlpha*(1.-far*.6)*(mix(.5,1.,uLit)+pulse*mix(.6,1.4,uLit))*(1.+uFlash*2.2)*min(1.3,px*.8)/(1.+c*2.6); vB=c; vC=mix(mix(vec3(.62,.75,1.),vec3(1.),j.y),mix(${Zh},vec3(1.),j.y*.45),max(max(uLit,uFlash),uHot)); gl_Position=projectionMatrix*mv; }`,TH=`varying float vA,vB; varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.)discard;
  float s=exp(-d*d*5.)*.75+smoothstep(.34,.16,d)*.7; gl_FragColor=vec4(vC*vA*mix(s,smoothstep(1.,.5,d)*.5,vB),1.); }`,yH=`attribute float aEnd; uniform vec3 uVel; uniform float uTime; varying float vA;
void main(){ vec3 p=position; vec4 a=modelViewMatrix*vec4(p,1.); p+=uVel*aEnd; vec4 mv=modelViewMatrix*vec4(p,1.);
  float sp=length(uVel); vA=(1.-aEnd)*smoothstep(.08,.9,sp)*.5*smoothstep(26.,5.,-a.z)*smoothstep(.4,2.,-a.z); gl_Position=projectionMatrix*mv; }`,FH="varying float vA; void main(){ gl_FragColor=vec4(vec3(.85,.88,1.)*vA,1.); }",MH=`attribute vec4 aR; attribute vec2 aK; uniform float uR,uTime,uAlpha,uPlate; uniform sampler2D uBins; varying float vA; ${U0}
void main(){ float rot=aK.x>1.5?uTime*.016:0., a=aR.x+rot, v=aK.x<.5?texture2D(uBins,vec2(aR.w,.5)).r:0.; float r=aR.y+aR.z*(.0+v*.3);
  vec2 q=aK.x>1.5?vec2(cos(rot)*aR.x-sin(rot)*aR.y,sin(rot)*aR.x+cos(rot)*aR.y):vec2(cos(a),sin(a))*r;
  vec4 mv=modelViewMatrix*vec4(q*uR,aK.x>.5?.02*uR:0.,1.); vA=aK.y*uAlpha*(aK.x<.5?.75+v*1.5:uPlate)*(1.-coc(-mv.z)*.35); gl_Position=projectionMatrix*mv; }`,LH="varying float vA; uniform vec3 uIce; void main(){ gl_FragColor=vec4(uIce*vA,1.); }",NH="varying vec3 vN,vV; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }",SH="varying vec3 vN,vV; uniform float uOn; uniform vec3 uIce,uBlue; void main(){ float f=clamp(-dot(normalize(vN),normalize(vV)),0.,1.); float h=smoothstep(0.,.26,f)*exp(-pow(max(f-.2,0.)*7.,1.4)); gl_FragColor=vec4((mix(uIce,uBlue,.18)*h*.72+vec3(1.)*pow(h,6.)*.05)*uOn,1.); }",CH={uniforms:{tDiffuse:{value:null},uTime:{value:0},uAb:{value:.0035},uAsp:{value:1.6},uHole:{value:new C},uWave:{value:new Ft(.5,.5,9,0)},uFlare:{value:new C},uExpo:{value:1},uFade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uTime,uAb,uAsp,uExpo,uFade; uniform vec3 uHole,uBlue,uFlare; uniform vec4 uWave; ${Wd}
  float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uTime)*43758.5453);}
  float v1(vec2 i){return fract(sin(dot(i,vec2(41.3,289.1)))*45758.54);}
  float v(vec2 p){ p.y*=2.; vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(v1(i),v1(i+vec2(1,0)),f.x),mix(v1(i+vec2(0,1)),v1(i+vec2(1,1)),f.x),f.y); }
  void main(){ vec2 d=vUv-.5; float q=dot(d,d); vec2 o=d*q*uAb*1.6, u=vUv, A=vec2(uAsp,1.); vec3 plus=vec3(0.); float dark=1.;
   // trou noir : l'image se courbe, l'horizon reste noir, la mati\xE8re s'enroule autour
   if(uHole.z>.002){ vec2 p=(vUv-uHole.xy)*A; float r=max(length(p),1e-4),R=.1*min(1.,.4+uAsp*.5)*uHole.z; u=uHole.xy+p/r*(r-R*R*1.9/r)/A; o+=p/r*R*R*.05/(r+R*.4);
    dark=smoothstep(R*.96,R*1.04,r); float cs=cos(.32),sn=sin(.32); vec2 t=mat2(cs,-sn,sn,cs)*p; float rr=length(vec2(t.x,t.y*6.2)),an=atan(t.y*6.2,t.x);
    float disk=smoothstep(R*1.25,R*1.7,rr)*smoothstep(R*3.9,R*1.8,rr)*(.3+.95*v(vec2(rr/R*9.,an*1.2-uTime*1.5/(rr/R)))*(.55+.45*v(vec2(rr/R*26.,an*2.5-uTime*2.2/(rr/R)))));
    float arc=smoothstep(R*1.0,R*1.07,r)*smoothstep(R*1.75,R*1.1,r)*(.35+.8*v(vec2(r/R*13.,an*1.5-uTime*.8))); float dop=1.-.55*t.x/(abs(t.x)+R);
    vec3 hot=mix(uBlue,vec3(1.),.5); plus=(hot*disk*1.5*mix(dark,1.,step(t.y,0.))+hot*arc*1.1+vec3(1.)*exp(-pow((r-R*1.06)/(R*.05+1e-4),2.))*.7)*dop*uHole.z; }
   if(uWave.w>.002){ vec2 p=(vUv-uWave.xy)*A; float r=max(length(p),1e-4),g=exp(-pow((r-uWave.z)/(.035+uWave.z*.06),2.))*uWave.w; u-=p/r*g*.05/A; o+=p/r*g*.006; plus+=mix(uBlue,vec3(1.),.4)*g*.28; }
   vec3 c=vec3(texture2D(tDiffuse,u+o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-o).b)*dark+plus;
   c+=flare(u,uAsp,uFlare,uBlue)*dark; c=1.-exp(-c*1.35*uExpo*(1.-q*.95)); c=mix(c,c*c*(3.-2.*c),.16);
   float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,.9); c=mix(c,c*vec3(.95,.985,1.05),smoothstep(.45,1.,l)*.6); c+=vec3(.005,.009,.024)*(1.-smoothstep(0.,.22,l)); c*=1.-smoothstep(.1,.5,q)*.2; // \xE9talonnage : couleurs un peu plus sobres, hautes lumi\xE8res froides, noirs bleu nuit, coins plus sombres
   c*=uFade; c+=(r(vUv*917.)-.5)*.016; gl_FragColor=vec4(max(c,0.),1.); }`},IH=(i,e,t=0)=>Array.from({length:i},(n,s)=>{let r=i===1?.2:1-(s+.5)/i*2,a=s*2.39996+t,o=Math.sqrt(1-r*r);return new C(Math.cos(a)*o*e,r*e*.95,Math.sin(a)*o*e*.7)}),Q0=class{constructor(e,t,{small:n=!1,calm:s=!1}={}){this.el=e,this.calm=s,this.time=0,this.renderer=new w0({antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Ns,this.maxPix=n?2:1.6,this.slow=0,e.appendChild(this.renderer.domElement),this.scene=new Ss,this.camera=new bn(Ks,1,.05,120),this.dof={uFocus:{value:12},uAper:{value:.9},uBlue:{value:new C(.27,.4,1)},uIce:{value:new C(...mH)},uHoleV:{value:new C(0,0,-1)},uPull:{value:0},uSpin:{value:0}},this.hue={light:new C(.27,.4,1),deep:new C(.02,.03,.12),aurora:.12},this.hole={x:.5,y:.5,s:0,goal:0,pull:0,v:0,spin:0,wave:9},this.look={x:0,y:0,gx:0,gy:0},this.tilt={x:0,y:0},this.textGoal=0,this.textRatio=.3,this.sk=null,this.skyOpen=!1,this.cam={x:0,y:0,z:0,dist:13,yaw:0,pitch:0,roll:0,sx:0,sy:0},this.vel={yaw:0,pitch:0},this.tween=null,this.morph=null,this.talk=0,this.lit=new Set,this.focusId=null,this.hoverId=null,this.world=0,this.worldGoal=0,this.youGoal=0,this.you=0,this.tint=0,this.mini=0,this.core=0,this.coreGoal=0,this.build(t,n);let r=new ke(800,600);this.composer=new X0(this.renderer,new Vt(800,600,{type:Jt,samples:devicePixelRatio>1.4?0:4})),this.composer.addPass(new R0(this.scene,this.camera)),this.bloom=new kr(r,.36,.7,.08),this.bloom.highPassUniforms.smoothWidth.value=.5,this.composer.addPass(this.bloom),this.final=new Vr(CH),this.final.uniforms.uBlue=this.dof.uBlue,this.composer.addPass(this.final),this.resize()}build(e,t){this.nodes=e.map(p=>({...p,lit:0,hot:0,dim:1,kids:[]})),this.byId=Object.fromEntries(this.nodes.map(p=>[p.id,p]));for(let p of this.nodes)p.parent&&this.byId[p.parent].kids.push(p);this.layout(),this.mains=this.nodes.filter(p=>p.main);let n=t?26e3:42e3,s=this.parts=Yd(n,this.mains.filter(p=>!p.you).map(p=>p.p.toArray())),r=new Et;r.setAttribute("position",new _e(s.cloud,3));for(let[p,g]of Object.entries({aCloud:s.cloud,aBust:s.bust,aBrain:s.brain,aDust:this.dust=s.dust}))r.setAttribute(p,new _e(g,3));r.setAttribute("aRnd",new _e(s.rnd,4)),r.setAttribute("aFace",new _e(s.face,4)),r.setAttribute("aNor",new _e(s.nor,4)),r.setAttribute("aKind",new _e(s.kind,2)),this.text=new _e(new Float32Array(n*3),3).setUsage(Bs),r.setAttribute("aText",this.text),this.pu={uStage:{value:0},uTime:{value:0},uPix:{value:1},uMini:{value:0},uFaceAt:{value:1e6},uWorld:{value:0},uGlow:{value:t?1.2:.92},uText:{value:0},uTextM:{value:new dt},uTalk:{value:0},uLight:{value:0},uBlink:{value:0},uTale:{value:0},uHead:{value:new Ze},uChest:{value:new Ze},...this.dof},this.turn={x:0,y:0,light:0,blink:3};let a=new ii(r,new et({vertexShader:vH,fragmentShader:wH,uniforms:this.pu,...ms}));a.frustumCulled=!1,this.scene.add(a),this.points=r,this.space=new S0({renderer:this.renderer,scene:this.scene,dof:this.dof,pu:this.pu,small:t}),this.sky=this.space.sky,this.space.bodies(this.mains,this.scene,this.dof,this.pu),this.air={uOn:{value:0},uIce:this.dof.uIce,uBlue:this.dof.uBlue};let o=new kt(new cs(eo*1.035,96,64),new et({vertexShader:NH,fragmentShader:SH,uniforms:this.air,...ms,side:tn}));o.position.z=-eo,this.scene.add(o),this.airMesh=o,this.towns=T0.map(([p,g,A])=>({name:p,p:new C(...jr(g,A,.03))})),this.townGlows=new ki(3,this.dof),this.scene.add(this.townGlows.mesh),this.sats=[];for(let p of this.mains){if(p.you||p.heart||p.id==="fastloan")continue;let g=p.project?4:2;IH(g,1,p.label.length).forEach(A=>this.sats.push({n:p,o:A.multiplyScalar(.8+Ke()*.55),s:.026+Ke()**2*.05,ph:Ke()*6,seed:Ke()}))}this.space.moons(this.sats.length+19,this.scene,this.dof,this.pu);let f=this.sats.length;this.fl=new I0({scene:this.scene,dof:this.dof,pu:this.pu,Glows:ki,small:t,moon:(p,...g)=>this.space.moon(f+p,...g)}),this.fl.onGate=p=>this.focusId==="fastloan"&&this.onGate?.(p),this.haze=new ki(1,this.dof),this.haze.core.setX(0,-1),this.scene.add(this.haze.mesh),this.nodeGlows=new ki(this.nodes.length+this.sats.length+1,this.dof),this.nodes.forEach((p,g)=>this.nodeGlows.core.setX(g,.07)),this.nodeGlows.core.setX(this.nodes.length+this.sats.length,.1),this.scene.add(this.nodeGlows.mesh);let c=t?110:190;this.stars=[],this.starGlows=new ki(c,this.dof);let h=new Float32Array(c*6),l=new Float32Array(c*2);for(let p=0;p<c;p++){let g=new C((Ke()-.5)*34,(Ke()-.5)*22,(Ke()-.5)*30+2),A=this.mains.every(u=>u.p.distanceTo(g)>1.5);this.stars.push({p:g,s:.2+Math.pow(Ke(),3)*.6,b:A?.14+Math.pow(Ke(),2)*.6:.08,ph:Ke()*6.28}),this.starGlows.core.setX(p,.045),this.starGlows.tone.setXYZ(p,...kh()),h.set([g.x,g.y,g.z,g.x,g.y,g.z],p*6),l.set([0,1],p*2)}this.scene.add(this.starGlows.mesh);let d=new Et;d.setAttribute("position",new _e(h,3)),d.setAttribute("aEnd",new _e(l,1)),this.streak={uVel:{value:new C},uTime:{value:0}};let B=new Is(d,new et({vertexShader:yH,fragmentShader:FH,uniforms:this.streak,...ms}));B.frustumCulled=!1,this.scene.add(B),this.edges=this.nodes.filter(p=>p.parent).map((p,g)=>this.edge(this.byId[p.parent],p,g)),[...this.edges].sort((p,g)=>g.len-p.len).forEach((p,g)=>{p.note=g}),this.buildRing(),this.comets=Array.from({length:8},()=>({on:!1,burst:0,pts:Array.from({length:26},()=>new C),vel:[]})),this.cometGlows=new ki(208,this.dof);for(let p=0;p<208;p++)this.cometGlows.core.setX(p,p%26?.05:.1);this.cometGlows.mesh.renderOrder=8,this.scene.add(this.cometGlows.mesh)}layout(){let e=this.tall=this.el.clientWidth/this.el.clientHeight<.9;for(let t of this.nodes)t.pos&&(t.p=e&&t.posPhone?new C(...t.posPhone):new C(t.pos[0]*(e?.58:1),t.pos[1]*(e?1.3:1),t.pos[2]),t.main=!0);if(this.near){let t=this.near.filter(r=>!this.byId[r].heart&&!this.byId[r].you),n=t.length,s=0;for(let r of this.nodes){if(!r.pos||r.heart||r.you)continue;let a=t.indexOf(r.id);if(a<0){let f=e?1.18:1.2;r.p.x*=f,r.p.y*=f,r.p.z-=4.5+s++%3;continue}let o=(212-a/Math.max(1,n-1)*244)*Math.PI/180;r.p.set(Math.cos(o)*(e?2.15:4.7),Math.sin(o)*(e?3.9:2.55)+.25,.5)}}for(let t of this.nodes)t.left=this.near?t.p.x<-.3:t.side==="left",t.rest=this.near&&t.main&&!t.heart&&!t.you&&!this.near.includes(t.id)?1:0;for(let t of this.nodes){let n=t.kids.filter(s=>!s.pos);n.forEach((s,r)=>{let a=.5+r/n.length*Math.PI*2,o=1.75+r%2*.35;s.p=t.p.clone().add(new C(Math.cos(a)*o,Math.sin(a)*o*.82,r%2?.6:-.5))})}}arrange(e,t){let n=new Map(this.nodes.map(c=>[c,c.p.clone()])),s=this.mains.filter(c=>!c.you);this.near=e,this.layout();let r=new Map(this.nodes.map(c=>[c,c.p.clone()])),a=[],o=this.dust,f=new C;for(let c=0;c<o.length;c+=3){if(Math.abs(o[c])>9||Math.abs(o[c+1])>6||(f.set(o[c],o[c+1],o[c+2]),f.length()<1.5))continue;let h=null,l=1.2;for(let d of s){let B=n.get(d).distanceTo(f);B<l&&(l=B,h=d)}h&&a.push([c,h,f.clone().sub(n.get(h))])}this.slide={was:n,to:r,dust:a,t:0,dur:t||this.calm?.001:2.8},this.slideFrame(.001)}slideFrame(e){let t=this.slide;if(!t)return;t.t=Math.min(t.dur,t.t+e);let n=t.t/t.dur;this.nodes.forEach((s,r)=>{let a=st(n*1.35-r%7*.05),o=a*a*a*(a*(a*6-15)+10);s.p.lerpVectors(t.was.get(s),t.to.get(s),o)});for(let[s,r,a]of t.dust)this.dust[s]=r.p.x+a.x,this.dust[s+1]=r.p.y+a.y,this.dust[s+2]=r.p.z+a.z;this.points.attributes.aDust.needsUpdate=!0,this.edges.forEach(s=>this.bend(s)),n>=1&&(this.slide=null)}relayout(){if(this.w/this.h<.9===this.tall)return!1;this.layout();let e=this.mains.filter(n=>!n.you).map(n=>n.p.toArray()),t=this.dust.length/3;for(let n=0;n<t;n++)this.dust.set(Ch(n*7919%t*31%t,t,e),n*3);if(this.points.attributes.aDust.needsUpdate=!0,this.edges=this.edges.map(n=>{this.scene.remove(n.group),n.group.traverse(r=>{r.geometry?.dispose(),r.material?.dispose()});let s=this.edge(n.a,n.b,n.i);for(let r of["uLit","uAlpha","uDraw","uHot"])s.u[r].value=n.u[r].value;return s.note=n.note,s}),this.sk){let{sky:n,onStar:s}=this.sk;this.setSky(n,null),this.sk.t=this.sk.seen=n.stars.length+1,this.sk.onStar=s}return!0}edge(e,t,n){let s=e.p.distanceTo(t.p),r={uLit:{value:t.you?1:0},uAlpha:{value:0},uDraw:{value:0},uTime:this.pu.uTime,uPix:this.pu.uPix,uMini:this.pu.uMini,uSeed:{value:n*.37%1},uHot:{value:t.you?1:0},uPluck:{value:0},uPlT:{value:0},uFlash:{value:0},uDir:{value:new ke(0,1)},uA:{value:new C},uM:{value:new C},uB:{value:new C},...this.dof},a=new ti;for(let l of[0,1]){let B=new Float32Array(183),p=new Float32Array(61);for(let A=0;A<=60;A++)p[A]=A/60;let g=new Et;g.setAttribute("position",new _e(B,3)),g.setAttribute("aT",new _e(p,1)),a.add(new Rr(g,new et({vertexShader:EH,fragmentShader:XH,uniforms:r,...ms})))}let o=Math.round(s*(t.you?64:46)),f=new Float32Array(o*3).map(Ke),c=new Float32Array(o).map(Ke),h=new Et;return h.setAttribute("position",new _e(f,3)),h.setAttribute("aT",new _e(c,1)),a.add(new ii(h,new et({vertexShader:RH,fragmentShader:TH,uniforms:r,...ms}))),a.traverse(l=>{l.frustumCulled=!1}),this.scene.add(a),this.bend({a:e,b:t,u:r,i:n,group:a,len:s,amp:0,t:9,pts:Array.from({length:13},()=>new C)})}bend(e){let{a:t,b:n,i:s}=e,r=e.len=t.p.distanceTo(n.p),a=n.p.clone().sub(t.p).normalize(),o=new C(-a.y,a.x,.35*Math.sin(s*2.3)).normalize().multiplyScalar(r*(n.you?-.2:.1*(s%2?1:-1))),f=t.p.clone().add(n.p).multiplyScalar(.5).add(o),c=new Fa(t.p,f,n.p),h=new C;return e.u.uA.value.copy(t.p),e.u.uM.value.copy(f),e.u.uB.value.copy(n.p),e.group.children.slice(0,2).forEach((l,d)=>{let B=l.geometry.attributes.position,p=l.geometry.attributes.aT;for(let g=0;g<B.count;g++){let A=p.getX(g),u=Math.sin(A*Math.PI)*Math.sin(A*9+s)*.05*(d?1:-1);c.getPoint(A,h),B.setXYZ(g,h.x+u*.4,h.y+u,h.z+u)}B.needsUpdate=!0}),e.pts.forEach((l,d)=>c.getPoint(d/12,l)),e}resize(){let e=this.el.clientWidth||innerWidth,t=this.el.clientHeight||innerHeight;this.w=e,this.h=t;let n=Math.min(devicePixelRatio||1,this.maxPix);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.camera.aspect=e/t,this.final.uniforms.uAsp.value=e/t,this.pr=n,this.lens(this.camera.fov),this.space.aim(e/t<.9)}lens(e){this.camera.fov=e,this.pu.uPix.value=this.h*this.pr/(2*Math.tan(e*Math.PI/360))}get wide(){return this.w/this.h}pose(e){let t=this.wide<.9,n=t?1.5:1,s=t?0:-.17,r=t?.13:0;switch(e){case"gate":return{x:0,y:0,z:0,dist:11*(t?1.72:1),yaw:.06,pitch:.05,sx:s*1.28,sy:t?.235:0};case"logo":return{x:0,y:0,z:0,dist:7.6*(t?1.5:1),yaw:-.3,pitch:-.1,sx:s,sy:r};case"portrait":return{x:0,y:-.62,z:0,dist:10.6*n,yaw:.1,pitch:.03,sx:s,sy:r};case"portrait2":return{x:0,y:-.42,z:0,dist:8.9*n,yaw:-.08,pitch:0,sx:s,sy:r};case"terre":return{x:0,y:.9,z:0,dist:8.2*n,yaw:-.12,pitch:-.82,sx:s*.8,sy:r};case"terre2":return{x:0,y:.1,z:0,dist:3.9*n,yaw:.16,pitch:-.56,sx:s,sy:r};case"wide":return{x:.2,y:.2,z:0,dist:14.5*(t?1.5:1),yaw:-.5,pitch:.22,sx:s*.6,sy:r*.6};case"you":return{x:-1.6,y:-.6,z:0,dist:13.5*(t?1.5:1),yaw:-.16,pitch:.12,sx:s*.6,sy:r*.6};default:return{x:t?-.2:.2,y:.1,z:0,dist:(t?Math.min(25,Math.max(18.5,12/(this.wide*1.02))):Math.max(14.6,24/this.wide))*(this.near&&!t?.92:1),yaw:0,pitch:.03,sx:0,sy:t?.035:.015}}}nodePose(e,t=0,n=0){let s=this.wide<.9,r=(e.heart?5.6:e.you?4.6:e.main?e.kids.length?6.2:4.4:3.5)*(s?e.heart?1.86:1.25:1),a=st(Math.atan2(e.p.x,14)*-.7,-.5,.5);return{x:e.p.x,y:e.p.y,z:e.p.z,dist:r,yaw:a,pitch:.1,sx:t,sy:n}}fly(e,t=2.2,n=!1){this.calm&&(t=Math.min(t,.01)),this.vel.yaw=this.vel.pitch=0;let s={...this.cam},r={...this.cam,...e},a=Math.PI*2;s.yaw=((s.yaw+Math.PI)%a+a)%a-Math.PI,r.yaw-s.yaw>Math.PI&&(s.yaw+=a),r.yaw-s.yaw<-Math.PI&&(s.yaw-=a),this.tween?.trip?.land?.(!0),this.tween={from:s,to:r,t:0,dur:t,soft:n}}voyage(e,t=3.4,n=null){if(this.calm||!this.started)return this.fly(e,t),0;let s={...this.cam,...e};if(this.eyeOf(s,new C).distanceTo(this.camera.position)<3.2)return this.fly(e,Math.min(2.1,t)),0;this.fly(e,t);let a=this.tween,o=()=>new C,f=this.eyeOf(a.from,o()),c=o().copy(a.from),h=f.distanceTo(this.eyeOf(a.to,o())),l=this.byId.fastloan;if(this.fl&&l&&this.focusId==="fastloan"&&Math.hypot(a.to.x-l.p.x,a.to.y-l.p.y,a.to.z-l.p.z)<.001){let d=this.fl.path(f,c,this.eyeOf(a.to,o()),l.p);return a.dur=d.dur,a.trip={path:d,land:n,k:1,side:a.to.x>=a.from.x?1:-1,p:o(),q:o()},a.dur}return a.trip={a:f,l:c,far:h,land:n,k:st(h/9,.25,1),side:a.to.x>=a.from.x?1:-1,b:o(),c:o(),d:o(),p:o(),q:o()},t*=st(h/11,.9,1.25),a.dur=t,t}get trip(){return!!this.tween?.trip}hurry(){this.tween&&(this.tween.hurry=!0)}eyeOf(e,t){return t.set(e.x+Math.sin(e.yaw)*Math.cos(e.pitch)*e.dist,e.y+Math.sin(e.pitch)*e.dist,e.z+Math.cos(e.yaw)*Math.cos(e.pitch)*e.dist)}tripFrame(e,t){if(e.trip.path){let{e:E,k:M,tau:T}=e.trip.path,{p:L,q:H}=e.trip,N=e.to,S=0,V=T.length-1;for(;V-S>1;){let ge=S+V>>1;T[ge]<=t?S=ge:V=ge}let K=st((t-T[S])/(T[V]-T[S]||1)),O=this._pv||(this._pv=new C);L.fromArray(E,S*3).lerp(O.fromArray(E,V*3),K),H.fromArray(M,S*3).lerp(O.fromArray(M,V*3),K);let oe=this.cam,z=st(t*1.4),ee=z*z*(3-2*z);oe.x=H.x,oe.y=H.y,oe.z=H.z,L.sub(H),oe.dist=Math.max(.3,L.length()),oe.pitch=Math.asin(st(L.y/oe.dist,-1,1)),oe.yaw=Math.atan2(L.x,L.z),oe.sx=e.from.sx+(N.sx-e.from.sx)*ee,oe.sy=e.from.sy+(N.sy-e.from.sy)*ee;let ce=Math.sin(Math.PI*Math.pow(t,.8))**2;this.bank=e.trip.side*ce*.14,this.lens(Ks+ce*11);return}let{a:n,l:s,b:r,c:a,d:o,p:f,q:c,far:h,side:l,k:d}=e.trip,B=e.to,p=1-Math.pow(1-t,1.5),g=p*p*p*(p*(p*6-15)+10),A=st(t*1.7),u=A*A*A*(A*(A*6-15)+10),D=1-g;this.eyeOf(B,o);let x=-(o.z-n.z),m=o.x-n.x,b=(Math.hypot(x,m)||1)*(x*l<0?-1:1);r.copy(n).sub(s).normalize().multiplyScalar(Math.min(1.5,h*.14)).add(n),r.x+=x/b*h*.1,r.z+=m/b*h*.1,a.set(B.x,B.y,B.z).lerp(o,.62),a.x+=x/b*h*.24,a.z+=m/b*h*.24,a.y-=h*.05,f.copy(n).multiplyScalar(D*D*D).addScaledVector(r,3*D*D*g).addScaledVector(a,3*D*g*g).addScaledVector(o,g*g*g),c.copy(s).lerp(a.set(B.x,B.y,B.z),u);let w=this.cam;w.x=c.x,w.y=c.y,w.z=c.z,f.sub(c),w.dist=Math.max(.6,f.length()),w.pitch=Math.asin(st(f.y/w.dist,-1,1)),w.yaw=Math.atan2(f.x,f.z),w.sx=e.from.sx+(B.sx-e.from.sx)*u,w.sy=e.from.sy+(B.sy-e.from.sy)*u;let P=Math.sin(Math.PI*Math.pow(t,.8))**2*d;this.bank=l*P*.2,this.lens(Ks+P*9)}cut(e,t=.9,n=1.6){this.black={t:0,out:t,back:n,fn:e}}uncut(){this.black&&(this.black={t:0,out:0,back:.7,fn:null,low:this.final.uniforms.uFade.value})}shift(e,t){this.tween?(this.tween.to.sx=e,this.tween.to.sy=t):this.fly({sx:e,sy:t},1.2)}face(){Ih(this.parts);for(let e of["aBust","aNor","aFace"])this.points.attributes[e].needsUpdate=!0;this.pu.uFaceAt.value=this.pu.uTime.value}stage(e,t=3){this.morph={from:this.pu.uStage.value,to:e,t:0,dur:this.calm?.01:t}}jump(){this.tween&&(this.tween.t=this.tween.dur),this.morph&&(this.morph.t=this.morph.dur)}focus(e){if(this.focusId=e,this.lit.clear(),!e)return;let t=this.byId[e];this.lit.add(e),t.kids.forEach(n=>{(!n.main||t.heart)&&this.lit.add(n.id)}),t.heart&&this.lit.delete("you")}drag(e,t){if(this.tween){this.tween.from.yaw-=e,this.tween.to.yaw-=e;return}this.cam.yaw-=e,this.cam.pitch=st(this.cam.pitch+t,-1.1,1.1),this.vel.yaw=-e*60,this.vel.pitch=t*60}zoom(e){this.tween||(this.cam.dist=st(this.cam.dist*e,2.2,32))}setMood(e,t){this.hue.light.set(...e.light),this.hue.deep.set(...e.deep),this.hue.aurora=e.aurora,t&&(this.dof.uBlue.value.copy(this.hue.light),this.sky.uDeep.value.copy(this.hue.deep))}crossed(e,t,n,s){let r=[],a=(o,f,c,h,l,d)=>(c-o)*(d-f)-(h-f)*(l-o);for(let o of this.edges){if(o.t<.14||o.u.uDraw.value<.9||o.u.uAlpha.value<.15)continue;let f=this.project(o.pts[0]);for(let c=1;c<o.pts.length;c++){let h=this.project(o.pts[c]);if(f.on&&h.on&&a(e,t,n,s,f.x,f.y)*a(e,t,n,s,h.x,h.y)<0&&a(f.x,f.y,h.x,h.y,e,t)*a(f.x,f.y,h.x,h.y,n,s)<0){r.push(o);break}f=h}}return r}nearEdge(e,t,n){let s=null,r=n;for(let a of this.edges)if(!(a.u.uDraw.value<.9||a.u.uAlpha.value<.15))for(let o=0;o<a.pts.length-1;o++){let f=this.project(a.pts[o]),c=this.project(a.pts[o+1]);if(!f.on||!c.on)continue;let h=c.x-f.x,l=c.y-f.y,d=st(((e-f.x)*h+(t-f.y)*l)/(h*h+l*l||1)),B=Math.hypot(f.x+h*d-e,f.y+l*d-t);B<r&&(r=B,s=a)}return s}note(e){let t=this.byId[e];t&&!this.calm&&(t.beat=1)}pluck(e,t=1){let n=this.project(e.pts[5]),s=this.project(e.pts[7]),r=Math.hypot(s.x-n.x,s.y-n.y)||1;return e.u.uDir.value.set((s.y-n.y)/r,(s.x-n.x)/r),e.t=0,e.amp=this.calm?0:(.06+Math.min(e.len,8)*.028)*t*st(this.cam.dist/14,.3,1.2),st(n.x/this.w)*2-1}holeAt(e,t){this.hole.x=e/this.w,this.hole.y=1-t/this.h}holeStart(e,t){this.holeAt(e,t),this.hole.goal=1}holeEnd(){let e=this.hole;e.goal&&(e.goal=0,e.v=-5.5*e.pull,e.wave=0,this.final.uniforms.uWave.value.set(e.x,e.y,0,e.s))}at(e,t,n,s=new C){let r=this._f||(this._f=new C);return this.camera.getWorldDirection(r),s.set(e,t,.5).unproject(this.camera).sub(this.camera.position),s.multiplyScalar(n/s.dot(r)).add(this.camera.position)}launch(){let e=this.comets.find(r=>!r.on);if(!e)return!1;let t=Math.random()<.5?1:-1,n=.35+Math.random()*.55,s=this.cam.dist*(.85+Math.random()*.2);return e.a=this.at(-1.2*t,n,s),e.m=this.at(0,n-.05,s*.95),e.b=this.at(1.25*t,n-.5-Math.random()*.6,s),Object.assign(e,{on:!0,burst:0,t:0,s:st(s/12,.2,1),dur:(this.tall?6.4:5.4)+Math.random()*1.6}),!0}cometAt(e,t,n){return this.comets.find(s=>s.on&&!s.burst&&s.t<1&&[0,3,7].some(r=>{let a=this.project(s.pts[r]);return a.on&&Math.hypot(a.x-e,a.y-t)<n}))}burst(e){e.burst=.001,e.o=e.pts[0].clone(),e.vel=e.pts.map(()=>new C(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar((.5+Math.random()*1.6)*this.cam.dist*.11))}write(e,t){let n=this.text.count,s=e.length/2,r=this.text.array;for(let a=0;a<n;a++){let o=Math.floor(Math.random()*s);r[a*3]=e[o*2]+(Math.random()-.5)*.004,r[a*3+1]=e[o*2+1]+(Math.random()-.5)*.004,r[a*3+2]=(Math.random()-.5)*.03}this.text.needsUpdate=!0,this.textRatio=t,this.textGoal=1,this.pu.uTale.value=0}tale(e){let t=this.text.count,n=e.length/3,s=this.text.array,r=()=>(Math.random()+Math.random()-1)*.009;for(let a=0;a<t;a++){let o=Math.floor(Math.random()*n)*3;for(let f=0;f<3;f++)s[a*3+f]=e[o+f]+r()}this.text.needsUpdate=!0,this.textGoal=1,this.pu.uTale.value=1}unwrite(){this.textGoal=0}setSky(e,t){if(this.sk){for(let p of[this.sk.glows.mesh,this.sk.lines])this.scene.remove(p),p.geometry.dispose(),p.material.dispose();this.sk=null}if(!e)return;let n=this.tall?new C(-2.3,5.5,-1.5):new C(-7.2,3.3,-2),s=this.tall?1.1:1.45,r=e.stars.length,a=e.stars.map(p=>new C(n.x+p.x*s,n.y+p.y*s,n.z+p.z*.45)),o=new ki(r,this.dof),f=[],c=[],h=[];a.forEach((p,g)=>o.core.setX(g,.055));for(let[p,g]of e.links){let A=g-p>1,u=a[p].clone().add(a[g]).multiplyScalar(.5);A&&u.add(new C(0,.55,.3));let D=x=>A?a[p].clone().multiplyScalar((1-x)**2).addScaledVector(u,2*x*(1-x)).addScaledVector(a[g],x*x):a[p].clone().lerp(a[g],x);for(let x=0;x<40;x++)for(let m of[x/40,(x+1)/40]){let b=D(m);f.push(b.x,b.y,b.z),c.push(A?r-1+m:p+m),h.push(A?2+m:m)}}let l=new Et;l.setAttribute("position",new vt(f,3)),l.setAttribute("aT",new vt(c,1)),l.setAttribute("aE",new vt(h,1));let d={uDraw:{value:0},uAlpha:{value:1},uBlue:this.dof.uBlue},B=new Is(l,new et({uniforms:d,...ms,vertexShader:"attribute float aT,aE; varying float vT,vE; void main(){ vT=aT; vE=aE; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float vT,vE; uniform float uDraw,uAlpha; uniform vec3 uBlue; void main(){ if(vT>uDraw)discard; float far=step(1.5,vE); if(far>.5&&fract(vE*13.)>.45)discard; gl_FragColor=vec4(mix(uBlue,vec3(1.),.3)*mix(1.5,.75,far)*uAlpha,1.); }"}));B.frustumCulled=!1,this.scene.add(o.mesh,B),this.sk={sky:e,c:n,k:s,P:a,glows:o,lines:B,u:d,t:-1.1,seen:0,onStar:t,hot:0,total:r+.2}}skyPose(e=0,t=0){let{c:n,k:s}=this.sk,r=1-Math.abs(e)*2;return{x:n.x,y:n.y,z:n.z,dist:Math.max(5,s*1.32/(.4142*this.wide*r)),yaw:this.tall?.12:.3,pitch:.06,sx:e,sy:t}}skyHit(e,t){return!!this.sk&&this.sk.t>1&&this.sk.P.some(n=>{let s=this.project(n);return s.on&&Math.hypot(s.x-e,s.y-t)<26})}project(e){let t=this._v||(this._v=new C);return t.copy(e).project(this.camera),{x:(t.x*.5+.5)*this.w,y:(-t.y*.5+.5)*this.h,on:t.z<1}}pick(e,t){let n=null,s=1e9;for(let r of this.nodes){if(!this.visible(r))continue;let a=this.project(r.p);if(!a.on)continue;let o=Math.hypot(a.x-e,a.y-t);o<(r.main?34:24)&&o<s&&(s=o,n=r)}return n}visible(e){return e.you?this.you>.5:e.main?this.world>.6:this.world>.6&&(this.lit.has(e.id)||this.hoverId===e.parent||this.cam.dist<9)}frame(e){let t=this.time+=e,n=this.cam,s=H=>1-Math.exp(-e*H);if(this.tween){let H=this.tween;H.t+=e*(H.hurry?6:1);let N=st(H.t/H.dur),S=H.soft==="plan"?N:H.soft?.5-Math.cos(N*Math.PI)/2:HH(N);if(H.trip&&N<1)this.tripFrame(H,N);else for(let V in H.to)n[V]=H.from[V]+(H.to[V]-H.from[V])*S;H.t>=H.dur&&(this.tween=null,H.trip&&(this.pulse=1,H.trip.land?.()))}else this.held||(n.yaw+=this.vel.yaw*e,n.pitch=st(n.pitch+this.vel.pitch*e,-1.1,1.1),this.vel.yaw*=Math.exp(-e*3.2),this.vel.pitch*=Math.exp(-e*3.2));if(!this.tween?.trip){this.bank=Math.abs(this.bank||0)<1e-4?0:this.bank*(1-s(3));let H=this.camera.fov;H!==Ks&&this.lens(Math.abs(H-Ks)<.01?Ks:H+(Ks-H)*s(3))}if(this.morph){let H=this.morph;H.t+=e,this.pu.uStage.value=H.from+(H.to-H.from)*st(H.t/H.dur),H.t>=H.dur&&(this.morph=null)}this.slideFrame(e),this.hush=(this.hush||0)+((this.hushed?1:0)-(this.hush||0))*s(2);let r=this.calm?0:1,a=this.look;a.x+=((this.held?0:a.gx)-a.x)*s(2.2),a.y+=((this.held?0:a.gy)-a.y)*s(2.2);let o=this.focusId&&this.focusId!=="heart"&&!this.tween&&!this.hushed;this.orb=(this.orb||0)+((o?1:0)-(this.orb||0))*s(o?.5:2.2),this.orbT=o&&!this.held?(this.orbT||0)+e*.14*this.orb:o?this.orbT:(this.orbT||0)*(1-s(2));let f=n.yaw+(Math.sin(t*.16)*.05+a.x*.07+Math.sin(this.orbT)*.34*this.orb)*r,c=n.pitch+(Math.sin(t*.21+1)*.02+a.y*.035)*r,h=this.camera,l=this._old||(this._old=new C);l.copy(h.position),h.position.set(n.x+Math.sin(f)*Math.cos(c)*n.dist,n.y+Math.sin(c)*n.dist,n.z+Math.cos(f)*Math.cos(c)*n.dist),this.space.keepOut(h.position),h.lookAt(n.x,n.y,n.z),this.bank&&h.rotateZ(-this.bank),h.setViewOffset(this.w,this.h,n.sx*this.w,n.sy*this.h,this.w,this.h),h.updateMatrixWorld();let d=this.streak.uVel.value;e>0&&this.started&&d.lerp(l.sub(h.position).multiplyScalar(-.16/e).clampLength(0,3.2),s(7)),this.started=!0,this.pu.uTime.value=t,this.final.uniforms.uTime.value=this.calm?0:t%10,this.headFrame(e,r),this.world+=(this.worldGoal-this.world)*s(1.1),this.you+=(this.youGoal-this.you)*s(1.3),this.core+=(this.coreGoal-this.core)*s(1.6);let B=this.focusId&&this.byId[this.focusId],p=B||this.skyOpen,g=this.hue;this.dof.uBlue.value.lerp(g.light,s(1.3)),this.sky.uDeep.value.lerp(g.deep,s(1.3)),this.holeFrame(e),this.textFrame(e);let A=1-.9*st(this.pu.uText.value*1.6);this.tint+=((p?1:0)-this.tint)*s(1.8),this.mini+=((B&&B.heart?1:0)-this.mini)*s(1.6),this.pu.uMini.value=this.mini,this.sky.uTint.value=this.tint,this.sky.uSky.value=(.6+.4*this.world)*(1-.45*this.mini)*(1-.8*st(1-Math.abs(this.pu.uStage.value-1)*1.3))*(1-.8*st(1.6-Math.abs(this.pu.uStage.value-2)*2.4)),this.dof.uFocus.value=n.dist,this.dof.uAper.value=.95+this.tint*.35;let u=(this._r||(this._r=new C)).copy(h.position).normalize(),D=this._o||(this._o=new C),x=H=>{if(this.mini<.01)return 1;let N=D.copy(H).addScaledVector(u,-D.copy(H).dot(u)).length(),S=st((N-(this.tall?1.7:2))/.5);return 1-this.mini*(1-S*S*(3-2*S))};this.nodes.forEach((H,N)=>{let S=this.lit.has(H.id)||H.you,V=this.hoverId===H.id;H.lit+=((S?1:0)-H.lit)*s(4),H.hot+=((V?1:0)-H.hot)*s(9),H.beat=(H.beat||0)*(1-s(2.6)),H.dim+=((p&&!S?H.you?.5:.28:1)-H.dim)*s(3);let K=1+Math.sin(t*1.4+N*1.7)*.07;H.gone=(H.gone||0)+((H.rest&&!S&&!V?.72:0)-(H.gone||0))*s(2);let O=H.open=H.heart?1:x(H.p)*(1-.9*this.hush)*(1-H.gone),oe=(H.you?this.you:this.world)*A*O*(H.heart?st(1-this.mini*1.08):1);if(H.main){let z=H.body??(H.body=this.mains.indexOf(H)),ee=H.heart?.2:H.you?.17:H.kids.length?.15:.13,ce=this.tween?.trip?.path&&this.tween.t/this.tween.dur<this.tween.trip.path.out+.05;H.grow=(H.grow||0)+((this.focusId===H.id&&!ce||this.starring===H.id?1:0)-(H.grow||0))*s(ce?3:1.6),H.vis=oe*H.dim,this.space.body(z,H.p,ee*(1+H.grow*2.3+H.hot*.22+H.beat*.12)*(1+(K-1)*.3),oe*(H.dim+(1-H.dim)*.12),H.you?.6:H.lit,H.beat+H.hot*.8),this.nodeGlows.set(N,H.p,.01,0,0)}else this.nodeGlows.set(N,H.p,.5*K*(1+H.hot*.35+H.beat*.6),H.lit,oe*H.dim*.8)});let m=this._t||(this._t=new C);this.sats.forEach((H,N)=>{let S=t*.11+H.ph,V=H.o,K=Math.cos(S),O=Math.sin(S);m.set(H.n.p.x+V.x*K+V.z*O,H.n.p.y+V.y,H.n.p.z-V.x*O+V.z*K),this.nodeGlows.set(this.nodes.length+N,m,.01,0,0),this.space.moon(N,m,H.n.p,H.s*(1+H.n.grow*.5),this.world*A*x(m)*H.n.dim,H.seed)});let b=this.byId.fastloan;b&&this.fl.frame(e,{p:b.p,vis:(b.vis||0)*A,grow:b.grow||0,focus:this.focusId==="fastloan",calm:this.calm});let w=this.pu.uStage.value,P=st(1-Math.abs(w-1)*1.6)*this.pu.uLight.value,E=Math.max(P,this.mini*.3*this.pu.uLight.value);this.haze.set(0,m.set(.75,.35,-1.2),3.1+Math.sin(t*.6)*.12,0,E*.085),this.haze.flush(),this.haze.mesh.visible=E>.002,this.nodeGlows.set(this.nodes.length+this.sats.length,m.set(0,0,-1.4),1.5+Math.sin(t*1.2)*.06,.04,this.core),this.nodeGlows.flush(),this.stars.forEach((H,N)=>this.starGlows.set(N,H.p,H.s*1.15,0,(.06+this.world)*H.b*.8*(1-this.tint*.35)*(.4+.6*A),1)),this.starGlows.flush();for(let H of this.edges){let N=H.b.you||B&&(this.lit.has(H.b.id)&&this.lit.has(H.a.id)||H.b===B||B.main&&H.a===B&&this.lit.has(H.b.id))?1:0,S=this.hoverId===H.b.id||this.hoverId===H.a.id&&!H.b.main?1:0,V=H.u;V.uLit.value+=(N-V.uLit.value)*s(3.5);let K=H.b.you?this.you:this.world;V.uDraw.value=st(K*1.7-(H.b.you?.3:.25+H.i%5*.08)),H.t+=e,V.uPlT.value=H.t,V.uPluck.value=H.amp*Math.exp(-H.t*2),V.uFlash.value=Math.exp(-H.t*2.4)*A;let O=((p&&!N?.22:N?1:H.b.main?.75:.5)+S*.8)*A;V.uAlpha.value+=(O-V.uAlpha.value)*s(3)}this.cometFrame(e),this.skyFrame(e,A),this.ringFrame(e,A,B);let M=this.final.uniforms,T=st(1-w*2)+st((w-2.25)*2);this.pulse=(this.pulse||0)*(1-s(1.8)),this.space.frame(e,h,{sky:this.sky.uSky.value,show:T*(1-.8*this.mini)*(1-.5*this.hush),calm:this.calm,h:this.h,pr:this.pr,look:this.look,tilt:this.tilt});let L=this.space.flare;if(M.uFlare.value.set(L.x,L.y,L.z*(1-.35*this.tint)),M.uExpo.value=1-L.z*.14+this.pulse*.16,this.black){let H=this.black;H.t+=e,H.fn&&H.t>=H.out&&(H.fn(),H.fn=null);let N=st((H.t-H.out)/H.back)**.8;M.uFade.value=H.fn?1-st(H.t/H.out)**2:(H.low||0)+(1-(H.low||0))*N,H.t>H.out+H.back&&(this.black=null,M.uFade.value=1)}this.composer.render(e),!(e>.1)&&(this.slow=this.slow*.97+e*.03,t>4&&this.slow>.024&&this.lows!==9&&(this.maxPix>1?this.maxPix=Math.max(1,this.maxPix-.2):(this.lows=(this.lows||0)+1)<4?this.space.low():this.lows=9,this.slow=.012,this.resize()))}buildRing(){let e=[],t=[],n=(c,h,l,d)=>{e.push(...c,...h),t.push(l,d,l,d)},s=Math.PI*2,r=(c,h,l,d)=>{for(let B=0;B<h;B++)n([B/h*s,c,0,0],[(B+1)/h*s,c,0,0],l,d)};for(let c=0;c<240;c++){let h=c/240*s,l=Math.abs((h-Math.PI/2+s*1.5)%s-Math.PI)/Math.PI,d=c%20===0?.085:c%10===0?.06:.032;n([h,1,0,l],[h,1+d,1,l],0,c%20===0?1:.62)}r(1,180,.4,.55);let a=(c,h,l,d,B)=>{let p=g=>{let A=g/d*s,u=Math.cos(A)*c,D=Math.sin(A)*h;return[u*Math.cos(l)-D*Math.sin(l),u*Math.sin(l)+D*Math.cos(l),0,0]};for(let g=0;g<d;g++)n(p(g),p(g+1),2,B)};a(.8,.5,.35,160,.4),a(.62,.42,-.7,140,.28),r(.3,90,1,.22);let o=new Et,f=e.length/4;o.setAttribute("position",new _e(new Float32Array(f*3),3)),o.setAttribute("aR",new vt(e,4)),o.setAttribute("aK",new vt(t,2)),this.bins=new Xr(new Uint8Array(48),48,1,Qa),this.bins.minFilter=this.bins.magFilter=Wt,this.bins.needsUpdate=!0,this.ru={uR:{value:3.7},uAlpha:{value:0},uPlate:{value:0},uTime:this.pu.uTime,uBins:{value:this.bins},...this.dof},this.ring=new Is(o,new et({vertexShader:MH,fragmentShader:LH,uniforms:this.ru,...ms})),this.ring.frustumCulled=!1,this.scene.add(this.ring)}headFrame(e,t){let n=this.turn,s=this.time,r=1-Math.exp(-e*3),a=this.cam.yaw,o=Math.sin(s*.34)*.1+Math.sin(s*.83)*.02;n.x+=((this.look.gx*.2*(this.held?0:1)+o*(1-Math.min(1,Math.abs(this.look.gx)))+a*.75)*t-n.x)*r,n.y+=((-this.look.gy*.12+Math.sin(s*.47+1)*.03)*t-n.y)*r;let f=Math.max(this.mini,st(1-Math.abs(this.pu.uStage.value-1)*1.6)),c=f>.75?1:0;n.light+=(c-n.light)*(t?1-Math.exp(-e*(c?.6:2.5)):1);let h=st(n.light*1.12),l=h*h*(3-2*h),d=-.86+l*.64;this.pu.uLight.value=l*(.94+.06*Math.sin(s*.9));let B=this._hm||(this._hm=new dt),p=this._he||(this._he=new kn);p.set(n.y+.03+this.talk*.03,n.x+d,Math.sin(s*.29)*.02*t-.05-(1-l)*.2,"YXZ"),this.pu.uHead.value.setFromMatrix4(B.makeRotationFromEuler(p)),p.set(0,n.x*.3+d*.45,0),this.pu.uChest.value.setFromMatrix4(B.makeRotationFromEuler(p)),n.blink-=e,n.blink<-.19&&(n.blink=Math.random()<.18?.12:2.4+Math.random()*3.6),this.pu.uBlink.value=n.blink<0&&t?Math.sin(-n.blink/.19*Math.PI):0,this.pu.uTalk.value+=(this.talk-this.pu.uTalk.value)*(1-Math.exp(-e*22));let g=this.earth=st(1-Math.abs(this.pu.uStage.value-2)*2.2);this.air.uOn.value=g,this.airMesh.visible=g>.001,this.townGlows.mesh.visible=g>.001,g&&(this.towns.forEach((A,u)=>this.townGlows.set(u,A.p,.5+(u===2?.25:0)+Math.sin(s*1.6+u)*.05,.75,g*1.1)),this.townGlows.flush())}hear(e){let t=this.bins.image.data,n=0,s=0;if(e)for(let r=3;r<26;r++)s+=e[r];this.talk=st((s/23-46)/105);for(let r=0;r<48;r++){let a=e?e[r]:0;t[r]+=(a-t[r])*(a>t[r]?.6:.18),n+=t[r]}(n||this._heard)&&(this.bins.needsUpdate=!0),this._heard=n>0}ringFrame(e,t,n){let s=this.pu.uStage.value,r=this.ru,a=this.ring.quaternion,o=this._rp||(this._rp=new C),f=1-Math.exp(-e*2.1),c,h,l=0,d=!0;n?(o.copy(n.p),c=n.heart?1.62:n.you?.78:n.main?.95:.5,h=n.heart?.22:n.id==="fastloan"?.12:.6,d=!1,n.heart&&(o.y+=.1)):this.skyOpen&&this.sk?(o.copy(this.sk.c),c=this.sk.k*1.45,h=.35,d=!1):s>2.45?(o.set(0,.1,-1.4),c=this.tall?4.5:5.15,h=.24,l=1):(c=s<.5?3.45:s<1.5?2.36:2.5,o.set(0,s>.5&&s<1.5?.08:0,0),h=s<.2?.75:0),this.ring.position.lerp(o,f),r.uR.value+=(c-r.uR.value)*f,r.uAlpha.value+=(h*t-r.uAlpha.value)*f,r.uPlate.value+=(l-r.uPlate.value)*f,a.slerp(d?this._q0||(this._q0=new Vn):this.camera.quaternion,f)}holeFrame(e){let t=this.hole,n=r=>1-Math.exp(-e*r),s=this.final.uniforms.uWave.value;if(t.s+=(t.goal-t.s)*n(t.goal?1.7:11),t.goal)t.pull+=(1-t.pull)*n(1.3),t.spin=Math.min(6,t.spin+e*1.7*t.s);else{for(let r=0;r<4;r++)t.v+=(-24*t.pull-4*t.v)*(e/4),t.pull+=t.v*(e/4);t.spin*=Math.exp(-e*2.4)}t.wave+=e,s.z=t.wave*.85,s.w*=Math.exp(-e*1.1),t.wave>2.4&&(s.w=0),this.final.uniforms.uHole.value.set(t.x,t.y,t.s>.004?t.s*(1+Math.sin(this.time*5)*.015):0),this.dof.uPull.value=Math.abs(t.pull)<.002?0:t.pull,this.dof.uSpin.value=t.spin<.002?0:t.spin,t.goal&&this.dof.uHoleV.value.set(t.x*2-1,t.y*2-1,.5).unproject(this.camera).applyMatrix4(this.camera.matrixWorldInverse)}textFrame(e){let t=this.pu.uText;if(!this.textGoal&&!t.value)return;if(t.value=this.calm?this.textGoal:st(t.value+(this.textGoal?e/2.4:-e/2)),this.pu.uTale.value){let f=this.pu.uTextM.value,c=this._m||(this._m=new dt),h=this._s||(this._s=new C),l=this.tall?2.9:3.5,d=this.calm?0:this.time;f.makeTranslation(0,.2,0).multiply(c.makeRotationY(Math.sin(d*.5)*.42+this.look.x*.5)).multiply(c.makeRotationX(-this.look.y*.25+.06)).scale(h.setScalar(l));return}let n=this.cam.dist*.62,s=n*.4142,r=Math.min(2*s*this.wide*.8,2*s*.6/this.textRatio),a=this.pu.uTextM.value,o=this._m||(this._m=new dt);a.copy(this.camera.matrixWorld).multiply(o.makeTranslation(0,s*.1,-n)).multiply(o.makeRotationY(this.look.x*.35)).multiply(o.makeRotationX(-this.look.y*.22)).scale(this._s?this._s.setScalar(r):this._s=new C(r,r,r))}cometFrame(e){let t=this.cometGlows,n=this._z||(this._z=new C(0,0,200)),s=this._c||(this._c=new C);this.comets.forEach((r,a)=>{if(r.on){r.burst?r.burst+=e/1.5:r.t+=e/r.dur,(r.burst>1||r.t>1.3)&&(r.on=!1);let o=r.burst?.05:-1;if(r.w!==o){r.w=o;for(let f=1;f<26;f++)t.core.setX(a*26+f,o);t.core.needsUpdate=!0}}for(let o=0;o<26;o++){if(!r.on){t.set(a*26+o,n,0,0,0);continue}if(r.burst){s.copy(r.o).addScaledVector(r.vel[o],1-Math.exp(-3.2*r.burst)),t.set(a*26+o,s,.8*(1-r.burst*.5),1,(1-r.burst)**2*1.4);continue}let f=r.t-o*.0062-o*o*12e-5,c=st(f),h=1-c,l=1-o/26;r.pts[o].set(0,0,0).addScaledVector(r.a,h*h).addScaledVector(r.m,2*h*c).addScaledVector(r.b,c*c),t.set(a*26+o,r.pts[o],(o?.62-.3*l:.95)*r.s,.3,f<0||f>1?0:o?l*l*.5:1.35)}}),t.flush()}skyFrame(e,t){let n=this.sk;if(!n)return;for(n.t=this.calm?n.total:Math.min(n.total,n.t+e*2.5);n.seen<n.P.length&&n.t>=n.seen;)n.onStar?.(n.sky.stars[n.seen],n.seen),n.seen++;let s=(this.focusId?.25:1)*t*this.world;n.dim=(n.dim??s)+(s-(n.dim??s))*(1-Math.exp(-e*3)),n.lit=(n.lit||0)+((this.skyOpen||n.hot?1:.55)-(n.lit||0))*(1-Math.exp(-e*4)),n.u.uDraw.value=Math.max(0,n.t),n.u.uAlpha.value=n.dim*n.lit,n.P.forEach((r,a)=>{let o=st((n.t-a)*1.6),f=1+Math.max(0,1-(n.t-a)*.8)*1.4*(o>0?1:0);n.glows.set(a,r,1.25*n.sky.stars[a].s*f*(1+.07*Math.sin(this.time*1.6+a*2)),.6,o*n.dim*(.5+n.lit*.5))}),n.glows.flush()}};var eA="./fichiers/f43f896617-AR5OJBRZ.m4a";var tA="./fichiers/0543707929-N5J5VVUP.m4a";var nA="./fichiers/89eaaf247f-54EZ5KHU.m4a";var iA="./fichiers/3cee3ef60c-YUMCML6Y.m4a";var sA="./fichiers/969bf44e42-SDOKPZIX.m4a";var rA="./fichiers/66ad5ba8ab-U6SEDON6.m4a";var aA="./fichiers/33f51857f5-RNE5EJWG.m4a";var oA="./fichiers/cf97ae9866-CGO4L3XS.m4a";var fA="./fichiers/06f9483fa2-CHXOFU57.m4a";var cA="./fichiers/54b999e4f0-DTTFO54V.m4a";var hA="./fichiers/fb635f9483-RNQTB264.m4a";var lA="./fichiers/28191ec976-6DTE6LGF.m4a";var uA="./fichiers/790a275afd-OVTWEBSW.m4a";var dA="./fichiers/7b91466b57-57DKKCFU.m4a";var AA="./fichiers/2a9c6d21f3-TVTXFQDS.m4a";var pA="./fichiers/a9ea94f7b3-VJSRNE3U.m4a";var BA="./fichiers/38112a3bde-I5PC7YNA.m4a";var gA="./fichiers/76f9fb2e2b-DFATCGGF.m4a";var PA="./fichiers/7d18d0ebd8-FWBRRSNW.m4a";var DA="./fichiers/9ecb90e84a-BLZA6BN4.m4a";var mA="./fichiers/8f130c112c-H3CTTKB3.m4a";var HA="./fichiers/f50d2d043d-PJZ2PPKP.m4a";var vA="./fichiers/169da68e2e-YYCSOYXY.m4a";var wA="./fichiers/48a4cfee4d-QQIQUINX.m4a";var bA="./fichiers/2fc3734f35-22VMJ5MB.m4a";var xA="./fichiers/0ebc5a48e5-37C3KZ55.m4a";var EA="./fichiers/640844232a-SIXTNMZG.m4a";var XA="./fichiers/7d82c8e87f-AHBOUZET.m4a";var RA="./fichiers/abee0756f2-YDQZPLAZ.m4a";var TA="./fichiers/d71de1216b-K6OCVM6W.m4a";var yA="./fichiers/c2ffc42fd2-TXIRVO7G.m4a";var FA="./fichiers/beddae7bd5-3MXAHMXP.m4a";var MA="./fichiers/1799c02767-J5AQDE3V.m4a";var LA="./fichiers/4933068831-4DGKPQ37.m4a";var NA="./fichiers/070e4f76be-4CJMAWWU.m4a";var SA="./fichiers/79e82f2d4f-HSDE3GCS.m4a";var CA="./fichiers/a1de75197d-VHWOC6HX.m4a";var IA="./fichiers/91a13b52e7-6X7G2OXU.m4a";var QA="./fichiers/f83d0485aa-3WIMHRX4.m4a";var UA="./fichiers/ef13ce61c0-M47BXK4A.m4a";var zA="./fichiers/076bb06a48-4BLYNCA4.m4a";var VA="./fichiers/87964e7458-YLIFX4S3.m4a";var kA="./fichiers/969f3bfba8-YFOFQH5K.m4a";var JA="./fichiers/1dac9dfc0c-NVFXPCLY.m4a";var ZA="./fichiers/4723edf007-DUAOHBP2.m4a";var jA="./fichiers/800d2be274-YICCHTGA.m4a";var OA="./fichiers/196c4fd447-MHAQCWSK.m4a";var GA="./fichiers/0aefb152b6-JLLAM7EK.m4a";var YA="./fichiers/71ce55cd0e-54RRIRVV.m4a";var KA="./fichiers/c112d1ecbb-WQ5MLXEX.m4a";var WA="./fichiers/e188e41d5d-T5TJPD56.m4a";var qA="./fichiers/2cd74f686f-Y5DRKULQ.m4a";var _A="./fichiers/7569859577-C22KYP56.m4a";var $A="./fichiers/b5e4b2cb11-GEZOI66I.m4a";var ep="./fichiers/a05cfe9ac9-Y4SF7Z6T.m4a";var tp="./fichiers/3526b441b8-73JSQBL3.m4a";var np="./fichiers/db3491d2b5-ISZS5VTZ.m4a";var ip="./fichiers/075ced9851-7IWOMEOJ.m4a";var sp="./fichiers/ea51a49851-SRM6F3D4.m4a";var rp="./fichiers/dc5a3e3b01-U2IMO42X.m4a";var ap="./fichiers/ae51d9be00-IQKRIS2P.m4a";var op="./fichiers/dc237aa73d-W5E75YFH.m4a";var fp="./fichiers/0d94d89986-FKA3LZ5L.m4a";var cp="./fichiers/60309e5dc0-RD2HWJC5.m4a";var hp="./fichiers/8d3004213c-BFQQXWML.m4a";var lp="./fichiers/303097ca91-G5RB6PXY.m4a";var up="./fichiers/d223873631-34ZKF53F.m4a";var dp="./fichiers/ae09b49d42-QKULDCG7.m4a";var Ap="./fichiers/ae1aa11daf-VGYZN7LS.m4a";var pp="./fichiers/f8053ceb07-KUEKFP2J.m4a";var Bp="./fichiers/1b66c70a05-P43ZVOMU.m4a";var gp="./fichiers/24a9bdde87-ZR4LB7EI.m4a";var Pp="./fichiers/9554a1c866-VM4QOPOU.m4a";var Dp="./fichiers/f5a6ff8c43-5245RBWT.m4a";var mp="./fichiers/2df17dfa0b-SDGT4WGN.m4a";var Hp="./fichiers/8f2e68d1cb-KZ2IBKO3.m4a";var vp="./fichiers/ddaa4260bf-CSJO5DTU.m4a";var wp="./fichiers/02862b6050-DMTJ6Q4Z.m4a";var bp="./fichiers/e21d4bebc3-45COCORP.m4a";var xp="./fichiers/d94c5f7f9e-ISPFLC36.m4a";var Ep="./fichiers/9eb7c72027-JG7KDVJW.m4a";var Xp="./fichiers/6d624517c6-7KL6JE3W.m4a";var Rp="./fichiers/953c75c762-CKXF2WVS.m4a";var Tp="./fichiers/43af5118a9-6ULWWHHJ.m4a";var yp="./fichiers/d4f5ae3d62-X63ZX5W6.m4a";var Fp="./fichiers/47fc951359-LNHFYDEG.m4a";var Mp="./fichiers/9b9a13c29a-7M5WAAV7.m4a";var Lp="./fichiers/9eb9940964-N4SJAAYK.m4a";var Np="./fichiers/39034b1c86-KMLHFI4F.m4a";var Sp="./fichiers/6ed476c543-S5BLSREQ.m4a";var Cp="./fichiers/e783914313-4RXANVXD.m4a";var Ip="./fichiers/9ec81b502f-XWNPJUKC.m4a";var Qp="./fichiers/104b17a987-WFO5BTXT.m4a";var Up="./fichiers/108fdadf4a-R4YKAPRK.m4a";var zp="./fichiers/7bc206c098-AZOHEXX5.m4a";var Vp="./fichiers/ba8223d082-TV73LMJG.m4a";var kp="./fichiers/539d51df92-ADFXWVQW.m4a";var Jp="./fichiers/0a0a43c486-UH5ARZZH.m4a";var Zp="./fichiers/5b2179a9ca-NEV7GVAB.m4a";var jp="./fichiers/f645860a9f-V3BBKHUH.m4a";var Op="./fichiers/2d6b402fd6-HUKDG3WV.m4a";var Gp="./fichiers/338cc325b8-AF2GLGHA.m4a";var Yp="./fichiers/5e22403508-SROOA65A.m4a";var Kp="./fichiers/46728cf629-GGLABOSR.m4a";var Wp="./fichiers/66a12f82ca-5VAP7XHK.m4a";var qp="./fichiers/2198dcbe17-74HPGSRI.m4a";var _p="./fichiers/9c483101d5-YDSSIGMQ.m4a";var $p="./fichiers/ce68e06353-T7TG6UAZ.m4a";var e8="./fichiers/cdf0ddf7c8-V72YZ2U6.m4a";var t8="./fichiers/6db25c93c1-UWXPJXV4.m4a";var n8={fr:new Map([["Quand un logiciel est bien fait, personne ne le remarque.",eA],["Moi, je m\u2019occupe de ce qu\u2019on ne voit pas. Je suis Mohammed Khezami.",tA],["Ing\xE9nieur full-stack, du serveur jusqu\u2019\xE0 l\u2019\xE9cran.",nA],["Mon chemin commence \xE0 Safi, au bord de l\u2019Atlantique. Il passe par F\xE8s.",iA],["Et il m\xE8ne \xE0 Casablanca, o\xF9 j\u2019ai appris \xE0 construire des syst\xE8mes sans droit \xE0 l\u2019erreur.",sA],["Ici, chaque \xE9toile est un projet r\xE9el.",rA],["La banque m\u2019a appris l\u2019exigence. Elle sert dans tous les m\xE9tiers.",aA],["Il reste une place dans ce ciel. C\u2019est la v\xF4tre.",oA],["\xC0 vous d\u2019explorer.",fA],["Je suis Mohammed Khezami, ing\xE9nieur full-stack. Ouvert \xE0 toute opportunit\xE9, dans tous les secteurs.",cA],["Depuis juillet 2024, chez Adria, \xE9diteur de solutions de banque digitale.",hA],["FastLoan : l\u2019octroi de cr\xE9dit aux entreprises, pour Saham Bank.",lA],["Portail Engagement : tous les engagements d\u2019un client, sur un seul \xE9cran.",uA],["Paiement instantan\xE9 : le virement imm\xE9diat entre banques, en Afrique de l\u2019Ouest.",dA],["EBICS Transporteur : des fichiers s\xE9curis\xE9s, entre les entreprises et leur banque.",AA],["Cat\xE9gorisation par IA : des relev\xE9s bancaires qui se classent tout seuls.",pA],["Cr\xE9dit Lombard : des cr\xE9dits garantis par des titres, suivis chaque jour.",BA],["C\xF4t\xE9 technique : Java, Spring Boot, Angular, et la s\xE9curit\xE9 qui va avec.",gA],["Un parcours commenc\xE9 \xE0 Safi, un master en qualit\xE9 du logiciel \xE0 F\xE8s, puis Casablanca.",PA],["Et avant cela : du mobile, du web, et mes premiers projets personnels.",DA],["Deux personnes racontent leur collaboration.",mA],["Un poste, un projet, une id\xE9e ? Quel que soit votre secteur, \xE9crivez-moi.",HA],["Une entreprise demande un cr\xE9dit. Son dossier va traverser onze phases, et dix-neuf m\xE9tiers.",vA],["FastLoan tient le fil. \xC0 chaque \xE9tape, la bonne personne, la bonne d\xE9cision.",wA],["Et derri\xE8re chaque r\xE8gle, des tests. Plus de mille, au total.",bA],["Un conseiller, un client, et tous ses engagements sur un seul \xE9cran.",xA],["Simuler un cr\xE9dit. Lever une garantie. Suivre chaque demande.",EA],["Et si quelqu\u2019un franchit une fronti\xE8re du code, le projet refuse de se construire.",XA],["En Afrique de l\u2019Ouest, un virement entre deux banques doit arriver tout de suite.",RA],["Chaque message est sign\xE9 au d\xE9part, et v\xE9rifi\xE9 \xE0 l\u2019arriv\xE9e.",TA],["Ici, la s\xE9curit\xE9 n\u2019est pas une couche de plus. Elle est le service.",yA],["Une entreprise confie ses virements \xE0 sa banque. Par fichiers entiers.",FA],["Le serveur v\xE9rifie le certificat, la signature, puis la structure du message.",MA],["Un projet commenc\xE9 en stage, et poursuivi comme ing\xE9nieur.",LA],["Sur un relev\xE9 bancaire, certains libell\xE9s sont presque illisibles.",NA],["D\u2019abord des r\xE8gles. Puis un r\xE9seau de neurones. Et en dernier recours, un mod\xE8le de langage.",SA],["\xC0 chaque correction, le syst\xE8me apprend.",CA],["Un cr\xE9dit garanti par des titres. Leur valeur bouge, la garantie aussi.",IA],["\xC0 chaque flux re\xE7u, le taux de couverture est recalcul\xE9.",QA],["Et quand un seuil est franchi, le dossier change de statut.",UA],["Six histoires, six \xE9toiles. Vous connaissez maintenant le travail.",zA],["Le m\xE9tier change d\u2019un projet \xE0 l\u2019autre. L\u2019exigence, elle, ne change pas.",VA],["Retenez un nom : Mohammed Khezami.",kA],["Bonjour ! Posez une question, ou touchez une \xE9toile.",JA],["Le plus simple est d\u2019en parler directement.",ZA],["Je suis ouvert \xE0 toute opportunit\xE9, dans tous les secteurs. Ce que j\u2019ai appris sert partout.",jA],["\xC0 Casablanca, au Maroc.",OA],["La r\xE9ponse n\u2019est pas ici. Le plus s\xFBr est d\u2019\xE9crire directement.",GA],["Vous recrutez ? Voici l\u2019essentiel : ce que j\u2019ai construit, ce que je ma\xEEtrise, et ce qu\u2019on dit de moi.",YA],["Mon CV est pr\xEAt \xE0 \xEAtre t\xE9l\xE9charg\xE9. Pour la suite, \xE9crivez-moi.",KA],["Entre d\xE9veloppeurs, allons droit au but : les pannes, les files de messages et les signatures.",WA],["Et vous, quelle panne vous a le plus appris ? Racontez-moi.",qA],["Vous avez une id\xE9e, ou un probl\xE8me \xE0 r\xE9soudre ? Voyons ce que mes projets peuvent apporter au v\xF4tre.",_A],["D\xE9crivez-moi votre besoin en quelques lignes. C\u2019est le meilleur d\xE9but.",$A],["Voici le vrai ciel de Casablanca, \xE0 cette minute.",ep]]),en:new Map([["When software is well made, nobody notices it.",tp],["I take care of what you don\u2019t see. I am Mohammed Khezami.",np],["Full-stack engineer, from the server to the screen.",ip],["My path begins in Safi, on the edge of the Atlantic. It passes through Fez.",sp],["And it leads to Casablanca, where I learned to build systems with no room for error.",rp],["Here, every star is a real project.",ap],["Banking taught me to be exacting. That is useful in every trade.",op],["There is one place left in this sky. It is yours.",fp],["Now, go and explore.",cp],["I am Mohammed Khezami, full-stack engineer. Open to any opportunity, in every industry.",hp],["Since July 2024, at Adria, a digital banking software company.",lp],["FastLoan: corporate lending, for Saham Bank.",up],["Portail Engagement: all of a client\u2019s commitments, on a single screen.",dp],["Instant payment: immediate transfers between banks, in West Africa.",Ap],["EBICS Transporteur: secure files, between companies and their bank.",pp],["AI categorisation: bank statements that sort themselves.",Bp],["Lombard credit: loans secured by securities, monitored every day.",gp],["On the technical side: Java, Spring Boot, Angular, and the security that goes with them.",Pp],["A path that began in Safi, a master\u2019s degree in software quality in Fez, then Casablanca.",Dp],["And before that: mobile, web, and my first personal projects.",mp],["Two people describe working with me.",Hp],["A job, a project, an idea? Whatever your industry, write to me.",vp],["A company asks for a loan. Its file will go through eleven phases, and nineteen roles.",wp],["FastLoan holds the thread. At every step, the right person, the right decision.",bp],["And behind every rule, tests. More than a thousand, in all.",xp],["An adviser, a client, and every commitment on a single screen.",Ep],["Simulate a loan. Release a guarantee. Follow every request.",Xp],["And if anyone crosses a boundary in the code, the project refuses to build.",Rp],["In West Africa, a transfer between two banks has to arrive right away.",Tp],["Every message is signed when it leaves, and verified when it arrives.",yp],["Here, security is not one more layer. It is the service.",Fp],["A company hands its transfers to its bank. Whole files of them.",Mp],["The server checks the certificate, the signature, then the structure of the message.",Lp],["A project I began as an intern, and carried on as an engineer.",Np],["On a bank statement, some labels are almost unreadable.",Sp],["First, rules. Then a neural network. And as a last resort, a language model.",Cp],["With every correction, the system learns.",Ip],["A loan secured by securities. Their value moves, and so does the guarantee.",Qp],["With every message received, the coverage ratio is computed again.",Up],["And when a threshold is crossed, the file changes status.",zp],["Six stories, six stars. Now you know the work.",Vp],["The trade changes from one project to the next. The standards do not.",kp],["Remember one name: Mohammed Khezami.",Jp],["Hello! Ask a question, or touch a star.",Zp],["The simplest thing is to talk about it directly.",jp],["I am open to any opportunity, in every industry. What I have learned is useful everywhere.",Op],["In Casablanca, Morocco.",Gp],["The answer isn\u2019t here. The surest way is to write directly.",Yp],["Hiring? Here are the essentials: what I have built, what I know, and what people say about me.",Kp],["My CV is ready to download. For what comes next, write to me.",Wp],["Between developers, let\u2019s get straight to the point: failures, message queues and signatures.",qp],["And you, which failure taught you the most? Tell me about it.",_p],["You have an idea, or a problem to solve? Let\u2019s see what my projects can bring to yours.",$p],["Describe what you need in a few lines. It is the best place to start.",e8],["This is the real sky over Casablanca, at this very minute.",t8]])};var i8="./fichiers/film-O7XIPLPE.m4a";var s8="./fichiers/ciel-7FETNQ5F.m4a";var Ji={titre:"my music",page:"ton dossier T\xE9l\xE9chargements",originale:!0},In={tonique:329.63,film:{son:i8,systems:34.4,live:61.1,secret:58.9,force:[-25,-21,-25,-24,-25,-18,-17,-23,-23,-22,-18,-19,-22,-21,-23,-16,-16,-21,-22,-22,-16,-19,-22,-21,-19,-15,-20,-22,-21,-19,-17,-21,-22,-22,-16,-12,-13,-14,-15,-14,-15,-15,-15,-15,-14,-15,-15,-16,-15,-13,-14,-15,-15,-15,-19,-26,-24,-27,-22,-22,-25,-22,-26,-15,-13,-13,-14,-15,-15,-15,-15,-16,-14,-14,-14,-14,-15,-15,-15,-14,-14,-14,-13,-14,-14,-15,-15,-14,-14,-14,-15,-14,-15,-20,-26,-24,-28,-21,-22,-24,-23,-28,-18,-20,-25,-24,-24,-19,-22,-24,-24,-20,-18,-22,-27,-25,-22,-19,-25,-22,-24,-26,-31,-56],notes:[.09,.84,1.6,3.2,4.04,4.85,5.69,6.48,8.08,8.94,9.66,10.54,11.35,12.82,13.68,14.49,15.37,16.18,17.48,18.62,19.46,20.27,21.06,22.06,23.5,25.1,25.91,27.21,28.35,29.14,29.98,30.79,32,33.23,34.44,35.2,36.04,37.2,38.38,39.17,39.98,41.08,42.12,42.89,43.63,44.42,45.4,46.6,47.42,48.6,49.74,50.48,51.29,52.18,53.06,54.43,55.17,56.01,56.82,58.49,59.26,60.86,61.65,62.37,63.32,64.18,65.25,66.62,67.59,69.08,70.43,71.52,72.68,73.93,74.65,75.51,76.35,77.07,77.81,78.81,79.85,80.57,81.32,82.66,83.52,85.03,85.96,87.45,88.19,89.7,91,91.72,92.46,93.27,94.09,94.9,95.71,97.38,98.15,99.78,100.59,102.21,103.03,104.63,105.47,107.11,107.88,109.48,110.32,111.94,112.76,114.38,115.19,116.82,117.63,118.42,119.23,120.05,121.25,122.23]},ciel:{son:s8,force:[-21,-21,-27,-26,-30,-21,-25,-27,-28,-27,-19,-21,-27,-29,-24,-20,-26,-28,-30,-20,-18,-28,-30,-30,-22,-21,-29,-25,-27,-20,-19,-26,-27,-31,-22,-23,-29,-28,-37,-19,-20,-28,-29,-27,-20,-24,-27,-26,-22,-19,-26,-33,-30,-23,-20,-27,-26,-28,-20,-18,-24,-26,-26,-23,-23,-27,-26,-28,-20,-20,-25,-27,-27,-21,-23,-26,-25,-26,-18,-23,-28,-28,-24,-21,-24,-24,-23,-25],notes:[.42,1.21,2.81,3.62,4.44,5.29,6.06,6.85,7.66,8.99,10.12,10.94,12.54,13.89,15.02,15.79,17.41,18.72,19.85,20.67,21.46,22.27,23.08,23.87,24.73,25.52,27.12,27.96,29.16,30.42,32,33.32,34.48,35.25,36.04,36.87,38.17,39.31,40.12,41.73,42.54,43.33,44.21,44.98,45.77,46.6,47.42,48.2,49.04,49.85,50.64,51.46,52.27,53.08,53.92,54.71,55.5,56.33,57.14,58.35,59.58,61.18,62.53,63.67,64.44,66.04,66.9,68.5,69.31,70.94,71.75,73.4,74.19,75.77,76.6,78.23,79.06,80.64,81.46,83.1,83.92,85.57,86.33,87.54]}};var jh=["logo","portrait","portrait2","terre","terre2","systems","wide","you","live"],kv={ciel:.7,visite:.75,histoire:.85,vrai:.85},Gh=In.tonique/440,Oh={},r8=i=>(Oh[i]||=typeof In[i].son!="string"?Promise.resolve(In[i].son.slice().buffer):fetch(In[i].son).then(e=>{if(!e.ok)throw new Error(`musique ${e.status}`);return e.arrayBuffer()})).catch(e=>{throw delete Oh[i],e}),a8=()=>r8("film").catch(()=>{});function o8(i,e){let t=(m,b)=>{let w=i.createGain();return w.gain.value=m,w.connect(b),w},n=i.createBiquadFilter();n.type="lowpass",n.Q.value=.4,n.frequency.value=2e4;let s=t(1.45,e);n.connect(s);let r={},a=m=>r[m]||=r8(m).then(b=>(delete Oh[m],i.decodeAudioData(b))).catch(b=>{throw delete r[m],b}),o=null,f=0,c="",h=1,l=i.currentTime,d="ciel",B=[],p=0,g=null,A=()=>{let m=i.currentTime;return o&&(o.pos+=(m-l)*h),l=m,o?o.pos:0};async function u(m,b,w=2){let P=++f,E=i.currentTime;c=m;let M;try{M=await a(m)}catch{P===f&&(c="");return}if(P!==f)return;A();let T=i.currentTime,L=o,H=m==="film"?T-E:0,N=i.createBufferSource(),S=t(0,n);if(!(b+H>M.duration-1)&&(N.buffer=M,N.playbackRate.value=h,N.connect(S),N.start(T,b+H),S.gain.setValueAtTime(0,T),S.gain.linearRampToValueAtTime(1,T+w),o={kind:m,s:N,g:S,pos:b+H,len:M.duration},L)){L.g.gain.cancelScheduledValues(T),L.g.gain.setValueAtTime(L.g.gain.value,T),L.g.gain.linearRampToValueAtTime(0,T+w*1.15);try{L.s.stop(T+w*1.2)}catch{}}}let D=()=>{let m=i.currentTime,b=!jh.includes(d)&&d!=="secret"&&d!=="cinema"&&c!=="film";n.frequency.setTargetAtTime(h<1?900:b?Math.min(2e4,3e3*2**(B.length*.46)):2e4,m,h<1?.8:1.2),s.gain.setTargetAtTime(1.45*(b?kv[d]||.7:1),m,1)};return{scene(m){if(m===d&&c)return;let b=d;d=m;let w=A(),P=c==="film";m==="logo"?u("film",0,.6):m==="cinema"?u("film",0,3):m==="secret"?u("film",Math.max(0,In.film.secret),3):jh.includes(m)?P||u("film",In.film[m]??(jh.indexOf(m)<5?4:In.film.systems),2):P?(m!=="ciel"||b==="cinema"||w<In.film.live-1)&&u("ciel",0,3):c!=="ciel"&&u("ciel",0,3),m==="systems"&&a("ciel").catch(()=>{}),D()},stars(m){B=m,D()},hold(m){let b=In.film[m],w=b-A();return c==="film"&&o?.kind==="film"&&w>.12&&w<5?w:0},aim(m,b){let w=In.film[m]-b;c==="film"&&o?.kind==="film"&&w>0&&Math.abs(A()-w)>.5&&u("film",w,1.8)},slow(m){A(),h=m?.5:1,o?.s.playbackRate.setTargetAtTime(h,i.currentTime,m?.7:.1),D()},get under(){let m=o&&In[o.kind].force,b=Math.max(0,Math.round(A())),w=m?Math.max(...m.slice(b,b+2),-60):-30;return Math.min(.7,Math.max(.06,10**((-28-w)/20)))},set onNote(m){g=m},advance(){let m=o?.pos||0,b=A();if(!o)return;o.pos>o.len-6&&c===o.kind&&u("ciel",0,5);let w=d==="cinema"?[0,1,2,3,4,5]:B;w.length&&In[o.kind].notes.some(P=>P>m&&P<=b)&&g?.(w[p++%w.length],i.currentTime)}}}var Yh={Transport:"Transport",Safi:"Safi",Casablanca:"Casablanca",Restaurants:"Restaurants","Agrandir : {0}":"Enlarge: {0}","Portrait en \xE9toiles de Mohammed Khezami":"Mohammed Khezami\u2019s portrait in stars","Votre nom":"Your name","Votre email":"Your email","Votre message":"Your message","Envoyer le message":"Send message","Envoi en cours\u2026":"Sending\u2026","Votre message passe par Web3Forms, uniquement pour me parvenir.":"Your message goes through Web3Forms, only to reach me.","L\u2019envoi n\u2019a pas abouti. R\xE9essayez dans un instant, ou \xE9crivez-moi directement : ":"The message could not be sent. Try again in a moment, or write to me directly: ","Merci {0}, votre message est bien parti.":"Thank you {0}, your message is on its way.","Je vous r\xE9ponds au plus vite, \xE0 l\u2019adresse que vous avez donn\xE9e.":"I\u2019ll reply as soon as I can, to the address you gave.","Me contacter":"Contact me","R\xE9\xE9couter l\u2019histoire":"Hear the story again","\xC9couter l\u2019histoire":"Hear the story","Ma carte de visite":"My business card","T\xE9l\xE9charger le CV":"Download my CV","Poser une question":"Ask a question","Y aller":"Go there","Capture d\u2019\xE9cran : {0}":"Screenshot: {0}",T\u00E9l\u00E9phone:"Phone",Ailleurs:"Elsewhere","\xC9toiles voisines":"Neighbouring stars",Fermer:"Close",Explorer:"Explore",Menu:"Menu","Java, Spring Boot, Angular et React":"Java, Spring Boot, Angular and React",Jouer:"Play","Le film":"The film","{0} histoire{1} \xE9cout\xE9e{2} sur {3}":"{0} of {3} stories heard","Passez sur les fils : chacun joue une note":"Sweep across the threads: each one plays a note","\xE0 d\xE9couvrir":"to discover","{0} : histoire {1}":"{0}: story {1}","\xC9coutez les six histoires pour ouvrir celle-ci":"Hear all six stories to open this one","Histoire secr\xE8te":"Secret story","Histoire secr\xE8te, verrouill\xE9e":"Secret story, locked","{0} histoire{1} sur {2}":"{0} of {2} stories","Arr\xEAter l\u2019histoire":"Stop the story","Les six \xE9toiles brillent : la derni\xE8re histoire est ouverte":"All six stars are shining: the last story is open","Une \xE9toile de plus":"One more star","Commencer ma visite":"Start my visit","Voir tout le ciel":"See the whole sky","Pourquoi \xEAtes-vous l\xE0 ?":"What brings you here?",Passer:"Skip","Arr\xEAter la visite":"Stop the tour","Une question sur \xAB {0} \xBB ?":"A question about \u201C{0}\u201D?","La dict\xE9e n\u2019est pas disponible ici. \xC9crivez votre question.":"Dictation isn\u2019t available here. Type your question.","Le micro n\u2019a pas r\xE9pondu. \xC9crivez votre question.":"The microphone didn\u2019t respond. Type your question.","Glissez pour tourner":"Drag to turn","Touchez une \xE9toile":"Touch a star","Fr\xF4lez les fils, ils sonnent":"Brush the threads, they ring","Passer le film":"Skip the film",F\u00E8s:"Fez","Selon l\u2019heure":"By time of day","Les r\xE8gles sont toutes \xE0 vous : lancez la pluie":"You have every rule: start the shower","Chacune porte une r\xE8gle de m\xE9tier : {0} sur {1} attrap\xE9e{2}":"Each one carries a rule of the craft: {0} of {1} caught","Activez le son pour les entendre":"Turn the sound on to hear them","R\xE8gle de m\xE9tier, {0} sur {1}":"Rule of the craft, {0} of {1}","Une r\xE8gle d\xE9j\xE0 attrap\xE9e":"A rule you already have","Les {0} r\xE8gles sont \xE0 vous : pluie de com\xE8tes":"All {0} rules are yours: comet shower","Ce mot ne se dessine pas, essayez avec des lettres":"That word can\u2019t be drawn, try letters","\xC9crivez au moins une lettre":"Type at least one letter","Constellation de {0}":"{0}\u2019s constellation","Carte de la constellation de {0}":"Card of {0}\u2019s constellation","Enregistrer la carte":"Save the card","Carte enregistr\xE9e en image":"Card saved as an image","\xC9couter sa m\xE9lodie":"Hear its melody","L\u2019\xE9crire en \xE9toiles":"Write it in stars","Essayer un autre pr\xE9nom":"Try another name","Copier le lien":"Copy the link","Lien copi\xE9":"Link copied",Effacer:"Remove","Une \xE9toile et une note par lettre. Le m\xEAme pr\xE9nom donne toujours le m\xEAme dessin.":"One star and one note per letter. The same name always gives the same drawing.","Ce que le ciel en dit":"What the sky says about it","Touchez l\u2019\xE9cran pour revenir":"Touch the screen to come back","Ambiance {0}.":"Mood: {0}.","Ing\xE9nieur full-stack":"Full-stack engineer","Java, Spring Boot et Angular":"Java, Spring Boot and Angular","Scannez,":"Scan,","et entrez dans":"and step into","ma constellation.":"my constellation.","je passe dans":"and I\u2019m in","vos contacts.":"your contacts.","{0}, Maroc":"{0}, Morocco","Du serveur jusqu\u2019\xE0 l\u2019\xE9cran.":"From the server to the screen.","Entrez dans mon ciel":"Step into my sky","Retour \xE0 la constellation":"Back to the constellation","Retourner la carte":"Flip the card","Ajouter \xE0 vos contacts":"Add to your contacts","Fiche de contact enregistr\xE9e":"Contact saved","Enregistrer en image":"Save as an image","Verso : QR code et coordonn\xE9es. {0}, {1}":"Back: QR code and contact details. {0}, {1}","Recto : portrait en \xE9toiles, {0}, ing\xE9nieur full-stack Java, Spring Boot et Angular":"Front: portrait in stars, {0}, full-stack engineer, Java, Spring Boot and Angular",Pl\u00E9iades:"Pleiades",H\u00E9lice:"Helix",Car\u00E8ne:"Carina","juste avant de dormir":"just before falling asleep","par la fen\xEAtre d\u2019un train":"from a train window","un soir sans t\xE9l\xE9phone":"on an evening without a phone","apr\xE8s la pluie":"after the rain","depuis un toit tranquille":"from a quiet rooftop","en attendant quelqu\u2019un":"while waiting for someone","au bord de l\u2019eau":"by the water","quand tout le monde est couch\xE9":"when everyone else is asleep","{0} \xE9toile{1}, une par lettre":"{0} star{1}, one per letter",", un fil pointill\xE9 les relie":", a dotted thread joins them","La lettre {0} revient {1} fois{2}":"The letter {0} comes back {1} times{2}","Aucune lettre ne se r\xE9p\xE8te":"No letter repeats","\xC0 regarder {0}":"Best seen {0}","au nord":"in the north","au nord-est":"in the north-east","\xE0 l\u2019est":"in the east","au sud-est":"in the south-east","au sud":"in the south","au sud-ouest":"in the south-west","\xE0 l\u2019ouest":"in the west","au nord-ouest":"in the north-west","Glissez pour regarder autour de vous. Ou revoyez le ciel des grandes dates de mon parcours :":"Drag to look around. Or revisit the sky on the big dates of my path:","Choisir une date":"Choose a date",Maintenant:"Now","Ce soir, 22 h":"Tonight, 10 pm","Le vrai ciel de Casablanca":"The real sky over Casablanca","Le ciel de {0}":"The sky over {0}",Lune:"Moon","la Lune (\xE9clair\xE9e \xE0 {0} %)":"the Moon ({0}% lit)","{0}. Voici le ciel au d\xE9but de ce mois.":"{0}. Here is the sky at the start of that month.","Il fait jour \xE0 {0} : le Soleil cache ces \xE9toiles, mais elles sont bien l\xE0.":"It\u2019s daytime in {0}: the Sun hides these stars, but they are there.","Cach\xE9es elles aussi":"Hidden too","\xC0 rep\xE9rer":"Look for","Ni Lune ni plan\xE8te brillante au-dessus de l\u2019horizon.":"No Moon and no bright planet above the horizon.",Soleil:"Sun","\xC9toile polaire":"Polaris",Nord:"North",Est:"East",Sud:"South",Ouest:"West",Alimentation:"Groceries",Abonnements:"Subscriptions",Sant\u00E9:"Health",Logement:"Housing",Achats:"Shopping",Loisirs:"Leisure",R\u00E8gles:"Rules","mots-cl\xE9s, gratuit":"keywords, free","R\xE9seau de neurones":"Neural network","calcul\xE9 ici, gratuit":"computed here, free","Mod\xE8le de langage":"Language model","payant, en dernier recours":"paid, last resort","Une d\xE9pense, comme sur un relev\xE9":"An expense, as on a bank statement","Libell\xE9 de la d\xE9pense":"Expense label","Retenu : \xAB {0} \xBB ira dans {1}. Relancez pour voir.":"Noted: \u201C{0}\u201D will go to {1}. Run it again to see.","Il ne reste rien une fois les nombres masqu\xE9s. \xC9crivez un nom de commerce.":"Nothing is left once the numbers are masked. Type a shop name.","Libell\xE9 nettoy\xE9 : \xAB {0} \xBB":"Cleaned label: \u201C{0}\u201D","{0}. Trouv\xE9 par une simple r\xE8gle : les deux autres \xE9tages n\u2019ont rien co\xFBt\xE9.":"{0}. Found by a simple rule: the other two layers cost nothing.","aucun mot-cl\xE9":"no keyword"," C\u2019est vous qui le lui avez appris.":" You taught it that one.","{0}, s\xFBr \xE0 {1}.{2}":"{0}, {1} sure.{2}","Il se trompe ? Corrigez-le :":"Is it wrong? Correct it:","pas assez s\xFBr, {0}":"not sure enough, {0}","d\xE9branch\xE9 ici":"unplugged here","Dans la vraie application, un mod\xE8le de langage trancherait. Ici, c\u2019est vous.":"In the real app, a language model would decide. Here, it\u2019s you.","O\xF9 le rangez-vous ?":"Where would you put it?",Classer:"Sort","\xC0 vous de classer":"Your turn to sort","\xC9crivez une d\xE9pense, ou prenez un exemple. Trois \xE9tages la lisent, du moins cher au plus cher.":"Type an expense, or pick an example. Three layers read it, from cheapest to most expensive.","D\xE9monstration : un petit r\xE9seau de neurones est vraiment entra\xEEn\xE9 dans votre navigateur, sur des exemples invent\xE9s.":"Demo: a small neural network is really trained in your browser, on made-up examples. The sample labels are Moroccan, so they stay in French.",Initier:"Initiate",Monter:"Build",V\u00E9rifier:"Check",D\u00E9cider:"Decide",Valider:"Approve",Notifier:"Notify","le charg\xE9 d\u2019affaires":"the account manager","l\u2019analyste":"the analyst","le juridique":"legal","le comit\xE9":"the committee","la direction":"management","le syst\xE8me, qui pr\xE9vient le client":"the system, which notifies the client",Base:"Database","Nouveau dossier":"New file","Initier le dossier":"Initiate the file","Monter le dossier":"Build the file","V\xE9rifier le dossier":"Check the file","Valider la d\xE9cision":"Approve the decision","Pr\xE9venir le client":"Notify the client","Un nouveau dossier arrive. La main est au charg\xE9 d\u2019affaires.":"A new file arrives. The account manager has it."," Malgr\xE9 la panne, rien n\u2019a \xE9t\xE9 perdu.":" Despite the outage, nothing was lost.","Cr\xE9dit accord\xE9 et client pr\xE9venu.{0}":"Credit granted and client notified.{0}","\xC9tape valid\xE9e. La main passe : {0}.":"Step approved. Next: {0}.","La t\xE2che est finie dans Camunda, mais la base n\u2019a pas r\xE9pondu. Le dossier est marqu\xE9.":"The task is done in Camunda, but the database didn\u2019t answer. The file is flagged.","Un travail planifi\xE9 relit le dossier depuis Camunda\u2026":"A scheduled job reads the file back from Camunda\u2026","Remis d\u2019aplomb, sans que personne n\u2019intervienne.":"Back in line, and nobody had to step in.","Couper la base":"Cut the database","La base tombera \xE0 la prochaine \xE9tape. Validez pour voir.":"The database will go down at the next step. Approve to see.","La base r\xE9pond de nouveau.":"The database is answering again.","Le dossier vient d\u2019arriver. La main est au charg\xE9 d\u2019affaires.":"The file has just arrived. The account manager has it.","\xC0 vous de faire avancer le dossier":"Your turn to move the file forward","Validez les \xE9tapes une \xE0 une. Puis coupez la base de donn\xE9es au milieu, pour voir ce qui se passe.":"Approve the steps one by one. Then cut the database halfway, to see what happens.","Simulation. Le vrai parcours compte onze phases : en voici les six grandes \xE9tapes, avec des r\xF4les simplifi\xE9s.":"Simulation. The real process has eleven phases: these are its six main steps, with simplified roles.","Banque A":"Bank A",Commutateur:"Switch","Banque B":"Bank B","Montant \xE0 envoyer":"Amount to send","{0} F CFA":"{0} CFA francs","Modifier le montant en route":"Change the amount on the way","Un pirate ajoutera un z\xE9ro entre les deux banques. Envoyez pour voir.":"A hacker will add a zero between the two banks. Send to see.","Plus personne ne touche au message.":"Nobody is touching the message any more.","Signer et envoyer":"Sign and send","Ce navigateur ne permet pas de signer depuis cette page.":"This browser can\u2019t sign from this page.","Montant sign\xE9":"Signed amount","Le message est sign\xE9 par la banque A.":"Bank A signs the message.","Montant re\xE7u":"Amount received","En route, quelqu\u2019un change le montant.":"On the way, someone changes the amount.","Signature exacte : l\u2019argent arrive. Signer et v\xE9rifier a pris {0} ms.":"Signature matches: the money arrives. Signing and checking took {0} ms.","La signature ne correspond plus au montant. Virement rejet\xE9, l\u2019argent n\u2019a pas boug\xE9.":"The signature no longer matches the amount. Transfer rejected, the money hasn\u2019t moved.","\xC0 vous d\u2019envoyer l\u2019argent":"Your turn to send the money","Chaque virement est sign\xE9. Essayez de le falsifier en chemin.":"Every transfer is signed. Try to tamper with it on the way.","La signature RS256 est vraiment calcul\xE9e et v\xE9rifi\xE9e dans votre navigateur. Les banques et le montant sont fictifs.":"The RS256 signature is really computed and verified in your browser. The banks and the amount are fictional.",Contr\u00F4les:"Checks","certificat, signature, structure":"certificate, signature, structure",Banque:"Bank","fichiers remis":"files delivered","File de rebut":"Dead-letter queue","\xE0 reprendre":"to retry","Fichier {0} : contr\xF4les pass\xE9s, remis \xE0 la banque.":"File {0}: checks passed, delivered to the bank.","Fichier {0} : signature illisible. Il attend dans la file de rebut, les suivants passent.":"File {0}: unreadable signature. It waits in the dead-letter queue while the next ones go through.","Reprendre les rejets":"Retry the rejects","D\xE9posez deux ou trois fichiers, dont un ab\xEEm\xE9.":"Drop two or three files, one of them damaged.","\xC0 vous de d\xE9poser des fichiers":"Your turn to drop files","Un fichier ab\xEEm\xE9 ne doit ni dispara\xEEtre, ni bloquer les autres. V\xE9rifiez.":"A damaged file must neither vanish nor block the others. See for yourself.","D\xE9poser un fichier":"Drop a file","En d\xE9poser un ab\xEEm\xE9":"Drop a damaged one","Simulation du principe. Le vrai serveur re\xE7oit de l\u2019XML sign\xE9 et chiffr\xE9.":"Simulation of the principle. The real server receives signed and encrypted XML.","Taux de couverture au fil des derniers flux re\xE7us":"Coverage ratio over the latest messages received","alerte sous {0} %":"alert below {0}%","appel de marge sous {0} %":"margin call below {0}%","Cr\xE9dit couvert. Rien \xE0 faire.":"Credit covered. Nothing to do.","Seuil d\u2019alerte franchi : le dossier passe \xAB \xE0 surveiller \xBB.":"Alert threshold crossed: the file moves to \u201Cwatch\u201D.","Appel de marge : le client doit apporter des titres, ou rembourser.":"Margin call: the client must add securities, or repay.","Valeur du portefeuille":"Portfolio value","Laisser bouger la bourse":"Let the market move","Arr\xEAter la bourse":"Stop the market","Renvoyer le m\xEAme message":"Send the same message again","Message n\xB0 {0} d\xE9j\xE0 trait\xE9 : re\xE7u deux fois, compt\xE9 une seule.":"Message no. {0} already handled: received twice, counted once.","\xC0 vous de jouer avec la bourse":"Your turn to play the market","Un cr\xE9dit de 1 000 000 DH, garanti par des titres. Faites varier leur valeur.":"A 1,000,000 DH loan, secured by securities. Change their value.","Taux de couverture":"Coverage ratio","Seuils et montants d\u2019exemple.":"Example thresholds and amounts.","Part du capital et des int\xE9r\xEAts pay\xE9s chaque ann\xE9e":"Share of principal and interest paid each year","{0} par mois":"{0} per month","Au total, {0} d\u2019int\xE9r\xEAts sur {1} ans.":"In total, {0} of interest over {1} years.",Montant:"Amount",Dur\u00E9e:"Term",Taux:"Rate","\xC0 vous de simuler":"Your turn to simulate","R\xE9glez le montant, la dur\xE9e et le taux. L\u2019\xE9ch\xE9ancier se recalcule aussit\xF4t.":"Set the amount, the term and the rate. The schedule updates right away.",int\u00E9r\u00EAts:"interest","par ann\xE9e":"per year","Voir le tableau d\u2019amortissement":"See the repayment schedule",Ann\u00E9e:"Year",Capital:"Principal",Int\u00E9r\u00EAts:"Interest","Reste d\xFB":"Balance","Calcul exact, taux d\u2019exemple : ce n\u2019est pas une offre de cr\xE9dit.":"Exact calculation, example rate: this is not a loan offer.","Camunda fait autorit\xE9. La base locale en est le reflet, relu quand il d\xE9croche.":"Camunda is the authority. The local database mirrors it, and is read back when it falls behind.","Les six \xE9tapes d\u2019un dossier, tenues par Camunda, avec leur reflet en base de donn\xE9es.":"The six steps of a file, held by Camunda, with their mirror in the database.","Base de donn\xE9es : le reflet du dossier":"Database: the file\u2019s mirror","relecture automatique en cas d\u2019\xE9cart":"automatic read-back if they differ","Le m\xE9tier au centre, sans rien savoir du reste.":"Business logic at the centre, knowing nothing of the rest.","Architecture hexagonale : le domaine, entour\xE9 des ports puis des adaptateurs.":"Hexagonal architecture: the domain, surrounded by ports, then adapters.",Domaine:"Domain","sans Spring":"no Spring",Adaptateurs:"Adapters","Rapport PDF":"PDF report","ArchUnit : fronti\xE8re franchie, build refus\xE9":"ArchUnit: boundary crossed, build refused","Sign\xE9 au d\xE9part, v\xE9rifi\xE9 \xE0 l\u2019arriv\xE9e.":"Signed on departure, verified on arrival.","Un message sign\xE9 passe de la banque A au commutateur r\xE9gional, puis \xE0 la banque B.":"A signed message goes from bank A to the regional switch, then to bank B.","normes BCEAO":"BCEAO standards","signature RS256":"RS256 signature",v\u00E9rification:"verification","enr\xF4lement, alias, virement, remboursement, rejet":"enrolment, alias, transfer, refund, rejection","Un fichier v\xE9rifi\xE9 avant d\u2019entrer, jamais perdu s\u2019il \xE9choue.":"A file checked before it enters, never lost if it fails.","L\u2019entreprise envoie un fichier au serveur EBICS, qui le contr\xF4le puis le transmet \xE0 la banque.":"The company sends a file to the EBICS server, which checks it and passes it on to the bank.",Entreprise:"Company","ses virements":"its transfers","Serveur EBICS":"EBICS server","versions 2.5 et 3.0":"versions 2.5 and 3.0","ses relev\xE9s":"its statements","Certificat X.509":"X.509 certificate","19 types d\u2019ordres":"19 order types","La moins ch\xE8re r\xE9pond d\u2019abord. La suivante ne voit que ce qui reste.":"The cheapest answers first. The next one only sees what is left.","Trois strat\xE9gies en cascade : r\xE8gles, r\xE9seau de neurones, mod\xE8le de langage.":"Three cascading strategies: rules, neural network, language model.","R\xE8gles par mots-cl\xE9s":"Keyword rules","imm\xE9diat, sans co\xFBt":"instant, no cost","Deeplearning4j, en local":"Deeplearning4j, local","en dernier recours":"as a last resort","ce qui reste ind\xE9cis":"what is still undecided","num\xE9ros masqu\xE9s":"numbers masked","r\xE9ponses en cache, appels plafonn\xE9s":"cached answers, capped calls","Quand la couverture franchit un seuil, le dossier change de statut.":"When coverage crosses a threshold, the file changes status.","Courbe d\u2019exemple du taux de couverture, avec un seuil d\u2019alerte et un appel de marge.":"Example curve of the coverage ratio, with an alert threshold and a margin call.","seuil d\u2019alerte":"alert threshold","appel de marge":"margin call","changement de statut":"status change","taux recalcul\xE9 \xE0 chaque flux re\xE7u (courbe d\u2019exemple)":"ratio recomputed with every message received (example curve)","Nord-est":"North-east","Sud-est":"South-east","Sud-ouest":"South-west","Nord-ouest":"North-west","Voix off de synth\xE8se.":"Synthetic voiceover.","Musique :":"Music:","Musique originale :":"Original music:",", extraits":", excerpts"," et ":" and ",vue:"heard","\xAB {0} \xBB":"\u201C{0}\u201D","le Taureau":"Taurus","les Pl\xE9iades":"the Pleiades","le Cocher":"Auriga","les G\xE9meaux":"Gemini","le Grand Chien":"Canis Major","le Petit Chien":"Canis Minor","le Li\xE8vre":"Lepus","le Lion":"Leo","la Vierge":"Virgo","le Bouvier":"Bo\xF6tes","la Couronne bor\xE9ale":"Corona Borealis","le Corbeau":"Corvus","la Grande Ourse":"the Big Dipper","la Petite Ourse":"the Little Dipper",Cassiop\u00E9e:"Cassiopeia",C\u00E9ph\u00E9e:"Cepheus",Pers\u00E9e:"Perseus",Androm\u00E8de:"Andromeda",P\u00E9gase:"Pegasus","le B\xE9lier":"Aries","le Triangle":"Triangulum","la Lyre":"Lyra","le Cygne":"Cygnus","l\u2019Aigle":"Aquila","le Dauphin":"Delphinus","le Scorpion":"Scorpius","le Sagittaire":"Sagittarius",Hercule:"Hercules","la Balance":"Libra","le Dragon":"Draco","le Capricorne":"Capricornus","le Verseau":"Aquarius",Orion:"Orion",Ophiuchus:"Ophiuchus",Mars:"Mars",Jupiter:"Jupiter",Mercure:"Mercury",V\u00E9nus:"Venus",Saturne:"Saturn",B\u00E9telgeuse:"Betelgeuse",Sa\u00EFph:"Saiph",Ald\u00E9baran:"Aldebaran",\u00C9lectre:"Electra",Ma\u00EFa:"Maia",M\u00E9rope:"Merope",Tayg\u00E8te:"Taygeta",R\u00E9gulus:"Regulus","Gienah du Corbeau":"Gienah",Alka\u00EFd:"Alkaid",Ald\u00E9ramin:"Alderamin",Alph\u00E9ratz:"Alpheratz",Alg\u00E9nib:"Algenib",Alna\u00EFr:"Alnair",V\u00E9ga:"Vega",Albir\u00E9o:"Albireo",Alta\u00EFr:"Altair",Antar\u00E8s:"Antares",Ouvrir:"Open","Projet suivant":"Next project",Ensuite:"Next",Projet:"Project",T\u00E9moignage:"Testimonial","Autre projet":"Other project",Contact:"Contact",Fiche:"Page",Action:"Action","Voir le film":"Watch the film","Jouer avec le ciel":"Play with the sky","Faire la visite guid\xE9e":"Take the guided tour","Couper le son":"Mute the sound","Activer le son":"Turn the sound on","Rien trouv\xE9. Essayez un autre mot.":"Nothing found. Try another word."};var f8="khezami-langue",Jv=typeof document<"u";function Zv(){if(!Jv)return globalThis.process?.env.LANGUE||"fr";let i="";try{i=localStorage.getItem(f8)||""}catch{}return/^(fr|ar)/i.test(new URLSearchParams(location.search).get("lang")||i||navigator.language||"fr")?"fr":"en"}var Kh=Zv(),rn=Kh==="en",Pi=rn?"en-GB":"fr-FR";function X(i,...e){let t=typeof i=="string"?i:i.reduce((s,r,a)=>`${s}{${a-1}}${r}`),n=rn?Yh[t]??t:t;return rn&&t in Yh,e.length?n.replace(/\{(\d)\}/g,(s,r)=>e[r]):n}function c8(i){try{localStorage.setItem(f8,i)}catch{}let e=new URL(location.href);e.searchParams.set("lang",i),location.replace(e)}function Tn(i,e){return!rn||e===void 0?i:Array.isArray(i)?Array.isArray(e)?i.map((t,n)=>Tn(t,e[n])):i:i&&typeof i=="object"?{...i,...Object.fromEntries(Object.entries(e).map(([t,n])=>[t,Tn(i[t],n)]))}:e}var ro=n8[Kh],Ee,jn,ji,En,Zt=!1,Yr=null,h8="ciel",l8=[],$h=null,Wh=new Map,qh=null,Hs,Ws,qs,Zi,z0,Zn=null,V0=null,Wr=1,so=new Map,_h=.36,Kr=(i,e=.25,t=0)=>{if(!Hs)return;let n=Ee.currentTime+t;Wr=i,Hs.gain.cancelScheduledValues(Ee.currentTime),Hs.gain.setTargetAtTime(i,n,e);for(let s of z0)s.gain.cancelScheduledValues(Ee.currentTime),s.gain.setTargetAtTime(i<1?-5:0,n,e)};function jv(){Ee=new(window.AudioContext||window.webkitAudioContext);let i=Ee.createDynamicsCompressor();i.threshold.value=-5,i.knee.value=4,i.ratio.value=14,i.attack.value=.003,i.release.value=.2,i.connect(Ee.destination),Hs=Ee.createGain(),z0=[320,2100].map(o=>{let f=Ee.createBiquadFilter();return f.type="peaking",f.frequency.value=o,f.Q.value=.6,f.gain.value=0,f}),Hs.connect(z0[0]).connect(z0[1]).connect(i),jn=Ee.createGain(),jn.gain.value=0,Ws=Ee.createBiquadFilter(),Ws.type="lowpass",Ws.frequency.value=2e4,Ws.Q.value=.4,jn.connect(Ws).connect(Hs),qs=Ee.createGain(),qs.gain.value=0,qs.connect(i),Zi=Ee.createAnalyser(),Zi.fftSize=1024,Zi.smoothingTimeConstant=.72,Zi.minDecibels=-78,Zi.maxDecibels=-24,V0=new Uint8Array(Zi.frequencyBinCount),qs.connect(Zi);let e=Math.round(Ee.sampleRate*6),t=Ee.createBuffer(2,e,Ee.sampleRate);for(let o=0;o<2;o++){let f=t.getChannelData(o),c=0;for(let h=0;h<e;h++){let l=h/e;c+=(Math.random()*2-1-c)*(.9-.72*Math.sqrt(l)),f[h]=c*Math.pow(1-l,2.8)*(1+l)}}ji=Ee.createConvolver(),ji.buffer=t;let n=Ee.createGain();n.gain.value=.5,ji.connect(n).connect(jn);let s=Ee.createConvolver(),r=Ee.createBuffer(2,Ee.sampleRate*1.1,Ee.sampleRate),a=Ee.createGain();for(let o=0;o<2;o++){let f=r.getChannelData(o);for(let c=0;c<f.length;c++)f[c]=(Math.random()*2-1)*Math.pow(1-c/f.length,5)}s.buffer=r,a.gain.value=.09,qs.connect(s).connect(a).connect(i),Gv(),En=o8(Ee,jn),En.stars(l8),Promise.resolve().then(()=>En.scene(h8)),En.onNote=(o,f)=>$h&&setTimeout(()=>Zt&&$h(o),Math.max(0,(f-Ee.currentTime)*1e3)),setInterval(Ov,120)}var Ov=()=>{if(!(!Zt||Ee.state!=="running")&&(En.advance(),Zn?.node)){let i=En.under;Math.abs(i-Wr)>Wr*.15&&Kr(i,i<Wr?.18:.6)}};typeof document<"u"&&document.addEventListener("visibilitychange",()=>{Ee&&(document.hidden?Ee.suspend():Zt&&Ee.resume())});async function Gv(){if(!navigator.connection?.saveData)for(let[i]of ro)await el(i).catch(()=>{})}var qr=new Map,u8=i=>typeof i!="string"?i.slice().buffer:qr.get(i)||fetch(i).then(e=>{if(!e.ok)throw new Error(`voix ${e.status}`);return e.arrayBuffer()});function el(i){if(!so.has(i)){let e=ro.get(i);so.set(i,e?Promise.resolve(u8(e)).then(t=>(qr.delete(e),Ee.decodeAudioData(t))).catch(t=>{throw so.delete(i),qr.delete(e),t}):Promise.reject(new Error("phrase non enregistr\xE9e")))}return so.get(i)}var ze={get on(){return Zt},set(i){if(Zt=i,i&&!Ee)try{jv()}catch{return}Ee&&(i&&Ee.resume(),jn.gain.cancelScheduledValues(Ee.currentTime),jn.gain.setTargetAtTime(i?.5:0,Ee.currentTime,i?1.2:.25),qs.gain.setTargetAtTime(i?.88:0,Ee.currentTime,.05),i||(this.hush(),setTimeout(()=>{Zt||Ee.suspend()},1500)))},scene(i){h8=i,En?.scene(i)},hold:i=>Zt&&En?.hold(i)||0,aim(i,e,t){Zt&&En&&Promise.all(e.map(n=>el(n))).then(n=>Zt&&En.aim(i,t+n.reduce((s,r)=>s+r.duration+_h+.6,0))).catch(()=>{})},stars(i){l8=i,En?.stars(i)},set onNote(i){$h=i},string(i=0,e=.2,t=0){if(!Zt||!Ee)return;let n=110*Gh*Math.pow(2,([0,3,5,7,10][i%5]+12*Math.floor(i/5))/12),s=n.toFixed(1);if(!Wh.has(s)){let f=Ee.sampleRate,c=Math.round(f/n),h=Math.round(f*2.6),l=Ee.createBuffer(1,h,f),d=l.getChannelData(0),B=new Float32Array(c),p=Math.min(1,320/n),g=0,A=0;for(let u=0;u<c;u++)g+=(Math.random()*2-1-g)*.45,B[u]=g;for(let u=0,D=0;u<h;u++){let x=(D+1)%c,m=B[D];d[u]=m*Math.min(1,(h-u)/(f*.5)),Math.abs(m)>A&&(A=Math.abs(m)),B[D]=.9985*(m*(1-p*.5)+B[x]*p*.5),D=x}for(let u=0;u<h;u++)d[u]/=A||1;Wh.set(s,l)}let r=Ee.createBufferSource(),a=Ee.createGain(),o=Ee.createStereoPanner();r.buffer=Wh.get(s),a.gain.value=e*1.6,o.pan.value=Math.max(-1,Math.min(1,t*.8)),r.connect(a).connect(o),o.connect(jn),o.connect(ji),r.start()},rumble(i){if(!Ee)return;let e=Ee.currentTime;if(En.slow(i&&Zt),Yr&&(Yr.gain.gain.cancelScheduledValues(e),Yr.gain.gain.setTargetAtTime(0,e,.08),Yr.o.forEach(s=>s.stop(e+.6)),Yr=null),!i||!Zt)return;let t=Ee.createGain(),n=[36.7,55,73.6].map((s,r)=>{let a=Ee.createOscillator();return a.type=r?"sine":"triangle",a.frequency.setValueAtTime(s*1.6,e),a.frequency.exponentialRampToValueAtTime(s*.8,e+5),a.connect(t),a.start(),a});t.gain.setValueAtTime(0,e),t.gain.linearRampToValueAtTime(.32,e+2.2),t.connect(jn),t.connect(ji),Yr={gain:t,o:n}},boom(){if(!Zt||!Ee)return;let i=Ee.currentTime,e=Ee.createOscillator(),t=Ee.createGain();e.frequency.setValueAtTime(120,i),e.frequency.exponentialRampToValueAtTime(26,i+1.1),t.gain.setValueAtTime(.7,i),t.gain.exponentialRampToValueAtTime(1e-4,i+1.8),e.connect(t),t.connect(jn),t.connect(ji),e.start(),e.stop(i+1.9),[4,6,9,11,13].forEach((n,s)=>setTimeout(()=>this.ping(n,.07),120+s*90)),this.whoosh(1.8)},comet(){!Zt||!Ee||[7,6,5,4,3].forEach((i,e)=>setTimeout(()=>this.ping(i+4,.035),e*110))},ping(i=0,e=.12){if(!Zt||!Ee)return;let t=[0,3,7,10,12,15,19,22],n=440*Gh*Math.pow(2,(t[i%8]+12*Math.floor(i/8))/12),s=Ee.currentTime;[1,2.76].forEach((r,a)=>{let o=Ee.createOscillator(),f=Ee.createGain();o.frequency.value=n*r,f.gain.setValueAtTime(0,s),f.gain.linearRampToValueAtTime(e/(a*4+1),s+.008),f.gain.exponentialRampToValueAtTime(1e-4,s+1.6/(a+1)),o.connect(f),f.connect(ji),f.connect(jn),o.start(s),o.stop(s+1.8)})},whoosh(i=2){if(!Zt||!Ee)return;let e=Ee.sampleRate*i,t=Ee.createBuffer(1,e,Ee.sampleRate),n=t.getChannelData(0),s=0;for(let c=0;c<e;c++)s+=(Math.random()*2-1-s)*.06,n[c]=s*Math.sin(Math.PI*c/e);let r=Ee.createBufferSource(),a=Ee.createBiquadFilter(),o=Ee.createGain(),f=Ee.currentTime;r.buffer=t,a.type="bandpass",a.Q.value=.7,a.frequency.setValueAtTime(180,f),a.frequency.linearRampToValueAtTime(700,f+i/2),a.frequency.linearRampToValueAtTime(160,f+i),o.gain.value=.55,r.connect(a).connect(o),o.connect(jn),o.connect(ji),r.start()},depart(i=3){if(!Zt||!Ee)return;let e=Ee.currentTime,t=Ws.frequency;t.cancelScheduledValues(e),t.setTargetAtTime(430,e,.28),t.setTargetAtTime(2e4,e+i+1.5,.5);let n=Math.round(Ee.sampleRate*(i+.5)),s=Ee.createBuffer(2,n,Ee.sampleRate);for(let f=0;f<2;f++){let c=s.getChannelData(f),h=0,l=0;for(let d=0;d<n;d++){let B=d/n;h+=(Math.random()*2-1-h)*.03,l+=(h-l)*.12,c[d]=l*5*Math.sin(Math.PI*Math.pow(B,1.35))**2}}let r=Ee.createBufferSource(),a=Ee.createBiquadFilter(),o=Ee.createGain();r.buffer=s,a.type="lowpass",a.frequency.setValueAtTime(90,e),a.frequency.exponentialRampToValueAtTime(520,e+i*.62),a.frequency.exponentialRampToValueAtTime(80,e+i+.4),o.gain.value=.5,r.connect(a).connect(o).connect(Hs),r.start(),r.stop(e+i+.5),qh?.gain.setTargetAtTime(0,e,.2),qh=o},land(i){if(!Zt||!Ee)return;let e=Ee.currentTime,t=Ws.frequency;if(t.cancelScheduledValues(e),t.setTargetAtTime(2e4,e,i?.2:.55),i){qh?.gain.setTargetAtTime(0,e,.15);return}let n=Ee.createOscillator(),s=Ee.createGain();n.frequency.setValueAtTime(58,e),n.frequency.exponentialRampToValueAtTime(33,e+1.8),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.34,e+.07),s.gain.exponentialRampToValueAtTime(1e-4,e+2.4),n.connect(s),s.connect(Hs),s.connect(ji),n.start(e),n.stop(e+2.5)},has:i=>ro.has(i),async prefetch(i){if(!navigator.connection?.saveData){for(let e of i){let t=ro.get(e);if(typeof t=="string"&&!qr.has(t)&&!so.has(e)){let n=u8(t);qr.set(t,n),await n.catch(()=>qr.delete(t))}}await a8()}},async say(i,e){this.hush(!0);let t=()=>{Wr<1&&Kr(1,.5)};if(!Zt||!Ee||!ro.has(i))return t();let n=Zn={text:i},s;try{s=await el(i)}catch{Zn===n&&(Zn=null,t());return}if(Zn!==n||!Zt)return;let r=n.node=Ee.createBufferSource();r.buffer=s,r.connect(qs),Kr(En.under,.11),r.start(Ee.currentTime+_h),e?.(s.duration+_h),r.onended=()=>{Zn===n&&(Zn=null,Kr(1,.9,.5))}},lean(){Zt&&En&&!Zn?.node&&Kr(En.under,.3)},hush(i){let e=Zn;Zn=null;try{e?.node?.stop()}catch{}!i&&Wr<1&&Kr(1,.5)},get speaking(){return!!Zn?.node},spectrum(i){if(!Zn?.node||!Zi)return null;Zi.getByteFrequencyData(V0);let e=V0.length*(7200/(Ee.sampleRate/2));for(let t=0;t<48;t++){let n=Math.floor(2+Math.pow(t/48,1.9)*e),s=Math.max(n+1,Math.floor(2+Math.pow((t+1)/48,1.9)*e)),r=0;for(let a=n;a<s;a++)r=Math.max(r,V0[a]);i[t]=r}return i}};var Oi=[{id:"orion",label:"Orion",css:"#ff4f9e",light:[1,.2,.55],deep:[.034,.018,.092],aurora:.34,hours:[21,5]},{id:"pleiades",label:X("Pl\xE9iades"),css:"#7f95ff",light:[.24,.34,1],deep:[.012,.028,.11],aurora:.3,hours:[10,17]},{id:"helice",label:X("H\xE9lice"),css:"#6fe3c1",light:[.12,.82,.62],deep:[.008,.046,.082],aurora:.34,hours:[5,10]},{id:"carene",label:X("Car\xE8ne"),css:"#a48cff",light:[.5,.3,1],deep:[.04,.018,.105],aurora:.34,hours:[17,21]}],p8=i=>Oi.find(({hours:[e,t]})=>e<t?i>=e&&i<t:i>=e||i<t)||Oi[0];async function B8(i,e){try{await document.fonts.load('600 200px "Mona Sans"')}catch{}let t=i.trim().split(/\s+/),n=[""];for(let h of t){let l=n[n.length-1];l&&(l+" "+h).length>e&&n.length<3?n.push(h):n[n.length-1]=l?`${l} ${h}`:h}let s=200,r=document.createElement("canvas"),a=r.getContext("2d",{willReadFrequently:!0}),o=`600 ${s}px "Mona Sans", system-ui, sans-serif`;a.font=o,r.width=Math.ceil(Math.max(...n.map(h=>a.measureText(h).width))+60),r.height=Math.ceil(n.length*s*1.08+60),a.font=o,a.textAlign="center",a.textBaseline="middle",a.fillStyle="#fff",n.forEach((h,l)=>a.fillText(h,r.width/2,30+s*1.08*(l+.5)));let f=a.getImageData(0,0,r.width,r.height).data,c=[];for(let h=0;h<r.height;h+=3)for(let l=0;l<r.width;l+=3)f[(h*r.width+l)*4+3]>120&&c.push((l-r.width/2)/r.width,(r.height/2-h)/r.width);return{pts:c,ratio:r.height/r.width}}var d8=i=>i.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");function g8(i){let e=[...i.trim()].filter(u=>new RegExp("\\p{L}|\\p{N}","u").test(u)).slice(0,14),t=e.map(u=>{let D=d8(u).codePointAt(0);return D>=97&&D<=122?D-97:D%26}),n=2166136261;for(let u of d8(i.trim()))n=Math.imul(n^u.codePointAt(0),16777619)>>>0;let s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),r=0,a=0,o=s()>.5?1:-1,f=[];t.forEach((u,D)=>{if(D){let x=o*(.25+u/25*1.05),m=.7+s()*.55;r+=Math.cos(x)*m,a+=Math.sin(x)*m,o=a>.5?-1:a<-.5?1:s()>.35?-o:o}f.push({x:r,y:a,z:s()*2-1,s:.6+u%5*.13,letter:e[D],note:4+u%11})});let c=f.map(u=>u.x),h=f.map(u=>u.y),l=(Math.min(...c)+Math.max(...c))/2,d=(Math.min(...h)+Math.max(...h))/2,B=Math.max((Math.max(...c)-Math.min(...c))/2,(Math.max(...h)-Math.min(...h))/1.3,.6);f.forEach(u=>{u.x=(u.x-l)/B,u.y=(u.y-d)/B});let p=f.slice(1).map((u,D)=>[D,D+1]),g=0;t.forEach((u,D)=>{let x=t.indexOf(u,D+1);x>D+1&&(p.push([D,x]),g++)});let A=e.map(u=>[u.toUpperCase(),t.filter(D=>D===t[e.indexOf(u)]).length]).sort((u,D)=>D[1]-u[1])[0];return{name:i.trim().slice(0,24),stars:f,links:p,twins:g,echo:A,seed:n}}var A8=[X("juste avant de dormir"),X("par la fen\xEAtre d\u2019un train"),X("un soir sans t\xE9l\xE9phone"),X("apr\xE8s la pluie"),X("depuis un toit tranquille"),X("en attendant quelqu\u2019un"),X("au bord de l\u2019eau"),X("quand tout le monde est couch\xE9")],tl=i=>({count:X`${i.stars.length} étoile${i.stars.length>1?"s":""}, une par lettre`,twins:i.echo[1]>1?X`La lettre ${i.echo[0]} revient ${i.echo[1]} fois${i.twins?X(", un fil pointill\xE9 les relie"):""}`:X("Aucune lettre ne se r\xE9p\xE8te"),moment:X`À regarder ${A8[i.seed%A8.length]}`});async function nl(i,e,t,n){try{await Promise.all([document.fonts.load('600 90px "Mona Sans"'),document.fonts.load('400 30px "Mona Sans"'),document.fonts.load('500 40px "Mona Sans"')])}catch{}let s=i.width=1080,r=i.height=1350,a=i.getContext("2d"),o=e.seed||1,f=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296),c=(B,p,g,A,u)=>{let D=a.createRadialGradient(B,p,0,B,p,g);D.addColorStop(0,A),D.addColorStop(1,"transparent"),a.globalAlpha=u,a.fillStyle=D,a.fillRect(B-g,p-g,g*2,g*2),a.globalAlpha=1};a.fillStyle="#02030a",a.fillRect(0,0,s,r),c(s*(.25+f()*.5),r*(.2+f()*.3),760,t.css,.2),c(s*f(),r*.75,620,t.css,.1);for(let B=0;B<420;B++)a.globalAlpha=.12+Math.pow(f(),4)*.75,a.fillStyle="#fff",a.beginPath(),a.arc(f()*s,f()*r,.6+Math.pow(f(),5)*2.6,0,7),a.fill();a.globalAlpha=1;let h=e.stars.map(B=>[s/2+B.x*385,520-B.y*385]);a.strokeStyle=t.css,a.lineCap="round";for(let[B,p]of e.links){let[g,A]=h[B],[u,D]=h[p],x=p-B>1;a.globalAlpha=x?.35:.75,a.lineWidth=x?1.6:2.4,a.setLineDash(x?[3,13]:[]),a.beginPath(),a.moveTo(g,A),x?a.quadraticCurveTo((g+u)/2,(A+D)/2-90,u,D):a.lineTo(u,D),a.stroke()}a.setLineDash([]),a.globalAlpha=1,e.stars.forEach((B,p)=>{let[g,A]=h[p],u=8+B.s*7;c(g,A,u*8,t.css,.6),c(g,A,u*2.4,"#fff",.85),a.fillStyle="#fff",a.beginPath(),a.arc(g,A,u*.62,0,7),a.fill(),a.fillStyle="#c6cfe8",a.font='500 26px "Mona Sans", sans-serif',a.textAlign="center",a.fillText(B.letter.toUpperCase(),g,A+u+42)});let l=tl(e);a.textAlign="left",a.fillStyle="#eef2ff";let d=104;do d-=4,a.font=`600 ${d}px "Mona Sans", sans-serif`;while(a.measureText(e.name).width>s-160&&d>40);a.fillText(e.name,80,1080),a.font='400 31px "Mona Sans", sans-serif',a.fillStyle="#aeb8d6",a.fillText(l.count,82,1145),a.fillText(l.moment,82,1190),a.fillStyle=t.css,a.font='500 34px "Mona Sans", sans-serif',a.fillText(n,80,1280),a.textAlign="right",a.fillStyle="#8791b0",a.font='400 26px "Mona Sans", sans-serif',a.fillText(new Date().toLocaleDateString(Pi,{day:"numeric",month:"long",year:"numeric"}),s-80,1278)}var P8={role:"Full-stack engineer, Java, Spring Boot, Angular and React",lede:"Full-stack engineer in Casablanca. I build solid software, from the server to the screen. Open to any opportunity, in every industry.",enter:"Hear the introduction",enterQuiet:"Read without sound",note:"One minute of film, then the sky is yours."},D8=[{text:"When software is well made, nobody notices it."},{text:"I take care of what you don\u2019t see. I am Mohammed Khezami."},{text:"Full-stack engineer, from the server to the screen."},{text:"My path begins in Safi, on the edge of the Atlantic. It passes through Fez."},{text:"And it leads to Casablanca, where I learned to build systems with no room for error."},{text:"Here, every star is a real project."},{text:"Banking taught me to be exacting. That is useful in every trade."},{text:"There is one place left in this sky. It is yours."},{text:"Now, go and explore."}],m8=["A question about my work?","Try \u201Ctell me about FastLoan\u201D","Try \u201Cwhich technologies?\u201D","Try \u201Cwhich industries?\u201D","Try \u201Cwrite hello\u201D"],H8=["A message queue always redelivers. Better be ready for it.","The safest rule is the one the build checks.","The cheapest solution answers first.","A failed file must neither vanish nor block the ones behind it.","When two banks disagree, the signature settles it.","You can\u2019t prevent every failure. You learn to recover on your own.","Business logic at the centre, the framework around it."],v8={heart:{words:"I design reliable, secure applications, from the Spring Boot API to the Angular interface. Any opportunity interests me, whatever the industry.",voice:"I am Mohammed Khezami, full-stack engineer. Open to any opportunity, in every industry.",figures:[["2+ years","of professional experience"],["6","major projects"],["1,900+","automated tests, across three of them"]],facts:[["Current role","Full-stack Java / Angular engineer, Adria Business & Technology"],["City","Casablanca, Morocco"],["Certifications","Oracle Java SE 17 and Camunda Developer"],["Languages","Arabic (native), French B2, English B2"]],blocks:[{h:"How I work",text:"I like well-separated microservices, security and thoroughly tested code. I start with the boundaries: what the business can do on one side, what comes from the outside world on the other. And I would rather have the build check them than the code review."},{h:"Then I look at",points:["What can happen twice","What can happen out of order","What must restart on its own after a failure"]},{h:"And in another industry?",text:"These questions don\u2019t belong to banking. A hospital, a carrier, an online shop or a public office faces them too. Every project in this sky ends with an idea of what it could bring elsewhere."}],keys:["who are","who is","about you","resume","language","english","arabic"]},adria:{words:"A digital banking software company in Casablanca. I have been a full-stack engineer there since July 2024.",voice:"Since July 2024, at Adria, a digital banking software company.",figures:[["6","systems"],["5","banking groups"]],blocks:[{h:"The six projects"},{h:"The banks"},{h:"How I got there",text:"Through a final-year internship, from February to July 2024, which led to a job. That is where EBICS Transporteur was born."}],keys:["company","employer","job","bank","work for"]},fastloan:{words:"The corporate lending platform of Saham Bank, adapted for three of the group\u2019s subsidiaries.",voice:"FastLoan: corporate lending, for Saham Bank.",figures:[["11","phases per file"],["19","business roles"],["1,000+","automated tests"]],facts:[["For","Saham Bank: Saham Leasing, Saham Offshore, Dar Al Amane"],["Period","2024 to 2026"]],blocks:[{h:"In detail",points:["BPMN process with 10 user tasks, run by Camunda","5 Spring Boot services: Spring Cloud Gateway BFF, orchestration, business core, reference data and shared library","Complete file: credit lines, guarantees, attachments, reservations, profitability (ROE), Excel exports","Angular 19 front end with more than 60 components, from initiation to dashboard","OAuth2 access scoped to each person, auditing with Spring AOP","Flyway migrations, SonarQube, Kubernetes delivery with Jenkins"]},{h:"The tricky part",text:"Completing a task touches two systems that share no transaction. If the second one fails, the file is flagged, then a scheduled job reads it back from Camunda to put it right. The failure isn\u2019t prevented: the system knows how to recover on its own."},{h:"Useful elsewhere",text:"A file that goes from hand to hand, with rules and deadlines: an insurance claim, a hospital admission, a permit at the town hall. The mechanics are the same."},{h:"Technologies"}],story:["A company asks for a loan. Its file will go through eleven phases, and nineteen roles.","FastLoan holds the thread. At every step, the right person, the right decision.","And behind every rule, tests. More than a thousand, in all."],keys:["loan","lending","corporate credit"]},engagement:{label:"Engagement Portal",title:"Engagement Portal",words:"The workstation of Saham Bank\u2019s advisers: client commitments, loan simulation, release of guarantees.",voice:"Portail Engagement: all of a client\u2019s commitments, on a single screen.",figures:[["13","Maven modules"],["16","endpoints for guarantee releases"],["800+","automated tests"]],facts:[["For","Saham Bank"],["Period","2025"]],blocks:[{h:"In detail",points:["Hexagonal microservices, one per business context","Simulation: rate matrices, repayment schedule, PDF report","Guarantee release: multi-criteria search, reassignment, appointments, attachments, CSV export","Statuses governed by an immutable transition table","Shared, auto-configured libraries for the bank\u2019s APIs","Angular 19 front end with more than 60 components, multilingual, with access rights"]},{h:"The tricky part",text:"Keeping business logic isolated from everything that comes from Spring. ArchUnit tests break the build as soon as anyone, me included, crosses the boundary. It is no longer personal discipline, it is a rule checked on every build."},{h:"Useful elsewhere",text:"Knowing everything about a person on one screen, and acting without switching tools: customer service, technical support and medical practices need that too."},{h:"Technologies"}],story:["An adviser, a client, and every commitment on a single screen.","Simulate a loan. Release a guarantee. Follow every request.","And if anyone crosses a boundary in the code, the project refuses to build."],keys:["adviser","advisor","simulation","guarantee","hexagonal","commitment"]},paiement:{label:"Instant payment",title:"Instant payment",words:"Attijariwafa Bank\u2019s APIs for instant transfers between banks, across the UEMOA zone.",voice:"Instant payment: immediate transfers between banks, in West Africa.",figures:[["30+","REST endpoints"],["RS256","signature on every message"]],facts:[["For","Attijariwafa Bank"],["Period","2025"],["Standard","BCEAO, central bank of the UEMOA"]],blocks:[{h:"In detail",points:["Enrolment, alias lookup, transfer, refund, rejection","Messages signed with JWS RS256, verified on arrival","Anti-fraud checks"]},{h:"The tricky part",text:"When a bank on the other side of the zone disputes an operation, the signature settles it. Between banks, security isn\u2019t a layer on top of the service: it is the service."},{h:"Useful elsewhere",text:"Organisations that exchange in real time and must be able to trust each other: prescriptions, electronic invoices, data from connected devices."},{h:"Technologies",chips:["Java 17","Spring Boot","REST API","JWS RS256"]}],story:["In West Africa, a transfer between two banks has to arrive right away.","Every message is signed when it leaves, and verified when it arrives.","Here, security is not one more layer. It is the service."],keys:["payment","instant","transfer","fraud"]},ebics:{label:"EBICS Transporter",title:"EBICS Transporter",words:"The server through which a company sends its transfers to the bank and collects its statements.",voice:"EBICS Transporteur: secure files, between companies and their bank.",figures:[["19","order types"],["2.5 and 3.0","protocol versions"]],facts:[["For","Banque Populaire and CIH Bank"],["Period","2024 to 2026, started as an intern"]],blocks:[{h:"In detail",points:["Single XML entry point, messages validated against an XSD schema","A005 and A006 signatures, E002 encryption, X002 authentication","X.509 certificates checked with OCSP and CRL","Rate limiting per IP address, transfers split into segments","Several banks on one server, Prometheus metrics"]},{h:"The tricky part",text:"A file that fails must neither vanish nor block the ones behind it. Transfers go through RabbitMQ, with a dead-letter queue for the cases to retry."},{h:"Useful elsewhere",text:"Receiving sensitive files without losing a single one: logistics, healthcare, telecoms and public services depend on it every day."},{h:"Technologies"}],story:["A company hands its transfers to its bank. Whole files of them.","The server checks the certificate, the signature, then the structure of the message.","A project I began as an intern, and carried on as an engineer."],keys:["file transfer","certificate","encryption"]},ia:{label:"AI categorisation",title:"AI categorisation",words:"Automatic sorting of bank statement entries, for Bank of Africa\u2019s budgeting app.",voice:"AI categorisation: bank statements that sort themselves.",figures:[["3","cascading strategies"],["26","REST endpoints"]],facts:[["For","Bank of Africa, PFM project"],["Period","2025 to 2026"]],blocks:[{h:"In detail",points:["Keyword rules, a Deeplearning4j neural network, then a language model through LangChain4j","Moroccan labels: French and Darija terms, with shop and city names normalised","Amounts, dates and account numbers masked","The model learns from corrections, replaying old examples so that it doesn\u2019t forget","Measured by precision, recall, F1 and confusion matrix"]},{h:"The tricky part",text:"The order is about cost. The cheapest layer answers first, and the language model only sees what the first two couldn\u2019t settle. Its answers are cached and its calls are capped."},{h:"Useful elsewhere",text:"Sorting short, badly written texts: support tickets, catalogue entries, customer reviews. With the same care for cost."},{h:"Technologies"}],story:["On a bank statement, some labels are almost unreadable.","First, rules. Then a neural network. And as a last resort, a language model.","With every correction, the system learns."],keys:["artificial","categorisation","categorization","neural","language model","ai"]},lombard:{label:"Lombard credit",title:"Lombard credit",words:"Monitoring of loans secured by a portfolio of securities, for Saham Bank\u2019s private banking.",voice:"Lombard credit: loans secured by securities, monitored every day.",figures:[["6","Maven modules"],["100+","automated tests"]],facts:[["For","Saham Bank, private banking"],["Period","2025"]],blocks:[{h:"In detail",points:["Messages received through IBM MQ, with transactional JMS","Consolidation per securities account, calculation of the coverage ratio","Role and permission matrix, OAuth2 token exchange (RFC 8693) with Keycloak","Angular 19 front end: indicators, multi-criteria search, threshold settings"]},{h:"The tricky part",text:"A queue redelivers its messages, so processing gives the same result the second time. And a PostgreSQL lock stops two instances from evaluating the same portfolio at once."},{h:"Useful elsewhere",text:"Watching a value that moves and warning at the right threshold: stock levels, energy use, a sensor on a machine."},{h:"Technologies"}],story:["A loan secured by securities. Their value moves, and so does the guarantee.","With every message received, the coverage ratio is computed again.","And when a threshold is crossed, the file changes status."],keys:["securities","coverage","private banking"]},skills:{label:"Skills",title:"Skills",words:"What I use every day, from the server to the screen.",voice:"On the technical side: Java, Spring Boot, Angular, and the security that goes with them.",blocks:[{h:"Back end"},{h:"Front end"},{h:"Architecture and integration",chips:["Microservices","Hexagonal architecture","API Gateway / BFF","REST / OpenAPI 3","EBICS 2.5 / 3.0","IBM MQ (JMS)","RabbitMQ","XML / XSD (JAXB)","Core banking connectors"]},{h:"Security",chips:["OAuth2 / OIDC","Keycloak","JWT / JWKS","JWS (RS256)","PKI: X.509, PKCS#12, XMLDsig","Bouncy Castle"]},{h:"Data and AI",chips:["PostgreSQL","Oracle","MySQL","Redis","Flyway","Liquibase","Deeplearning4j","LangChain4j","TF-IDF","Incremental learning"]},{h:"Quality and DevOps"}],keys:["skill","technolog","database","security","tool","can you do","framework"]},path:{label:"Path",title:"Path",words:"From Safi to Casablanca, by way of Fez and Rabat.",voice:"A path that began in Safi, a master\u2019s degree in software quality in Fez, then Casablanca.",blocks:[{h:"Experience",timeline:[["Since July 2024","Full-stack Java / Angular engineer","Adria Business & Technology, Casablanca"],["February to July 2024","Final-year internship, full-stack Java / React","Adria Business & Technology. First version of EBICS Transporteur, then hired."],["April to June 2022","Mobile developer internship","ELISOFT, Rabat. React Native income management app, with the Yodlee API."],["June to August 2021","Web developer internship","OCP Group, Safi. Intern management application, in PHP and MySQL."]]},{h:"Education",timeline:[["2024","Specialised master\u2019s degree, Software Quality","Facult\xE9 des Sciences Dhar El Mahraz, Fez"],["2022","Professional bachelor\u2019s degree, Information Systems Engineering","\xC9cole Sup\xE9rieure de Technologie, Safi"],["2021","Two-year technical degree (DUT), Computer Science","\xC9cole Sup\xE9rieure de Technologie, Safi"],["2018","Baccalaureate, Physical Sciences","Lyc\xE9e Najib El Mahfoud, Safi"]]},{h:"Certifications"},{h:"Languages",points:["Arabic, native","French, B2","English, B2"]}],keys:["experience","education","study","studies","degree","school","university","internship","certified","career","background","fez"]},others:{label:"Other projects",title:"Other projects",words:"Mobile, web, a desktop application and my first personal projects.",voice:"And before that: mobile, web, and my first personal projects.",blocks:[{h:"Worth a look"}],keys:["other projects","personal","website","project"]},elisyan:{note:"Mobile app, ELISOFT, 2022",words:"A mobile app to follow your income and bank accounts in one place.",blocks:[{h:"In short",text:"Accounts are gathered through the Yodlee API. Built during my internship in Rabat."},{h:"Technologies"}]},safimarket:{note:"Online shop, 2021",words:"An e-commerce site, from design to day-to-day running.",blocks:[{h:"In short",text:"Design, development, operation and promotion of the site."},{h:"Technologies"}],keys:["shop","store"]},scouts:{note:"Association website",words:"The association\u2019s official website, with its internal management tools.",url:["https://scoutessalam.ma/","Visit the site"],blocks:[{h:"Technologies"}]},rubriques:{label:"Adria\u2019s website",title:"Three sections for Adria",note:"Company website, 2020",words:"Three sections of the company\u2019s website, each designed for a specific audience.",url:["https://adria-bt.com/","Visit the site"],blocks:[{h:"Technologies"}]},coverspace:{note:"Desktop application, 2020",words:"An application to compose custom covers and export them.",blocks:[{h:"Technologies"}]},portfolio2:{title:"Portfolio, second version",note:"Personal project, 2022",words:"Rebuilding my own site, to keep up with what the web can newly do.",blocks:[{h:"Technologies"}]},portfolio1:{title:"Portfolio, first version",note:"Personal project, 2021",words:"The very first version. You have to start somewhere.",blocks:[{h:"Technologies"}]},voices:{label:"Testimonials",title:"Testimonials",words:"Two people I have worked with.",voice:"Two people describe working with me.",blocks:[{h:"In their words (translated from French)"}],keys:["review","testimonial","recommend","trust"]},v1:{quote:"Serious, skilled and thorough. His deliverables are of high quality.",by:"Hicham Haouala, president of the Scouts Essalam association",full:"Mohammed is serious, skilled and thorough. We had the opportunity to work together on the institutional website project, where he showed great professionalism; his deliverables are of high quality."},v2:{quote:"A talented, responsive person who loves his craft and keeps his commitments.",full:"It was a pleasure to work with Mohammed, a talented, responsive person who loves his craft and keeps his commitments. We are satisfied with the quality of his work and would like to collaborate on other projects in the future."},you:{label:"You",title:"A job, a project, an idea?",words:"Write to me, whatever your industry. Tell me what the team does: that is what interests me first.",voice:"A job, a project, an idea? Whatever your industry, write to me.",keys:["write to","reach","call","talk","phone","number","hire","hiring","recruit","available","meeting"]}},w8=[void 0,void 0,{label:"Projects"}],b8=[{label:"I\u2019m hiring",title:"A recruiter\u2019s sky",hello:"Hiring? Here are the essentials: what I have built, what I know, and what people say about me.",end:"My CV is ready to download. For what comes next, write to me."},{label:"I\u2019m a dev",title:"A developer\u2019s sky",first:"The tricky part",hello:"Between developers, let\u2019s get straight to the point: failures, message queues and signatures.",end:"And you, which failure taught you the most? Tell me about it."},{label:"I have a project",title:"A project owner\u2019s sky",first:"Useful elsewhere",hello:"You have an idea, or a problem to solve? Let\u2019s see what my projects can bring to yours.",end:"Describe what you need in a few lines. It is the best place to start."}],x8={voice:"This is the real sky over Casablanca, at this very minute.",dates:[{label:"June 2021",note:"First internship, at OCP Group"},{label:"April 2022",note:"Mobile internship, at ELISOFT"},{label:"February 2024",note:"Joining Adria, as an intern"},{label:"July 2024",note:"Hired by Adria"}]},E8=["Six stories, six stars. Now you know the work.","The trade changes from one project to the next. The standards do not.","Remember one name: Mohammed Khezami."],X8={hello:"Hello! Ask a question, or touch a star.",price:"The simplest thing is to talk about it directly.",open:"I am open to any opportunity, in every industry. What I have learned is useful everywhere.",where:"In Casablanca, Morocco.",fallback:"The answer isn\u2019t here. The surest way is to write directly."},R8={EBICS:"Ebbix",FastLoan:"Fast Loan",Khezami:"Kezahmi",AI:"A.I.",CV:"C. V.",2024:"twenty twenty-four",Portail:"Portay",Transporteur:"Transporter","full-stack":"full stack"};var Ie=Tn({brand:"Khezami",person:"Mohammed Khezami",role:"Ing\xE9nieur full-stack Java, Spring Boot, Angular et React",first:"Mohammed",last:"Khezami",lede:"Ing\xE9nieur full-stack \xE0 Casablanca. Je construis des logiciels solides, du serveur jusqu\u2019\xE0 l\u2019\xE9cran. Ouvert \xE0 toute opportunit\xE9, dans tous les secteurs.",enter:"\xC9couter la pr\xE9sentation",enterQuiet:"Lire sans le son",note:"Une minute de film, puis le ciel est \xE0 vous.",email:"mohammed.khezamii@gmail.com",formKey:"23e9103a-1537-4fd2-8178-1d21c4949ff5",phone:"+212 6 16 35 83 21",linkedin:"https://www.linkedin.com/in/mohammed-khezami/",github:"https://github.com/Mohammed-Khzami",city:"Casablanca",zone:"Africa/Casablanca",depot:"simouhero/simouhero.github.io",url:"https://mohammedkhezami.com/",autoMood:!1,narrate:!0},P8),_r=Tn([{scene:"logo",avant:3.6,text:"Quand un logiciel est bien fait, personne ne le remarque."},{scene:"portrait",avant:1.4,text:"Moi, je m\u2019occupe de ce qu\u2019on ne voit pas. Je suis Mohammed Khezami."},{scene:"portrait2",text:"Ing\xE9nieur full-stack, du serveur jusqu\u2019\xE0 l\u2019\xE9cran."},{scene:"terre",avant:1.6,text:"Mon chemin commence \xE0 Safi, au bord de l\u2019Atlantique. Il passe par F\xE8s."},{scene:"terre2",text:"Et il m\xE8ne \xE0 Casablanca, o\xF9 j\u2019ai appris \xE0 construire des syst\xE8mes sans droit \xE0 l\u2019erreur."},{scene:"systems",avant:4.2,text:"Ici, chaque \xE9toile est un projet r\xE9el."},{scene:"wide",text:"La banque m\u2019a appris l\u2019exigence. Elle sert dans tous les m\xE9tiers."},{scene:"you",avant:1.8,text:"Il reste une place dans ce ciel. C\u2019est la v\xF4tre."},{scene:"live",text:"\xC0 vous d\u2019explorer."}],D8),k0=Tn(["Une question sur mon travail ?","Essayez \xAB parle-moi de FastLoan \xBB","Essayez \xAB quelles technologies ? \xBB","Essayez \xAB dans quels secteurs ? \xBB","Essayez \xAB \xE9cris bonjour \xBB"],m8),Gi=Tn(["Une file de messages red\xE9livre toujours. Autant s\u2019y pr\xE9parer.","La r\xE8gle la plus s\xFBre est celle que le build v\xE9rifie.","La solution la moins ch\xE8re r\xE9pond en premier.","Un fichier en \xE9chec ne doit ni dispara\xEEtre, ni bloquer les suivants.","Quand deux banques ne sont pas d\u2019accord, c\u2019est la signature qui tranche.","On n\u2019emp\xEAche pas toutes les pannes. On apprend \xE0 en sortir seul.","Le m\xE9tier au centre, le framework autour."],H8),On=[{id:"heart",label:"Mohammed Khezami",pos:[0,0,0],shape:"none",heart:!0,title:"Mohammed Khezami",photo:!0,words:"Je con\xE7ois des applications fiables et s\xE9curis\xE9es, de l\u2019API Spring Boot \xE0 l\u2019interface Angular. Toute opportunit\xE9 m\u2019int\xE9resse, quel que soit le secteur.",voice:"Je suis Mohammed Khezami, ing\xE9nieur full-stack. Ouvert \xE0 toute opportunit\xE9, dans tous les secteurs.",figures:[["2+ ans","d\u2019exp\xE9rience en entreprise"],["6","grands projets"],["1 900+","tests automatis\xE9s, sur trois d\u2019entre eux"]],facts:[["Poste actuel","Ing\xE9nieur full-stack Java / Angular, Adria Business & Technology"],["Ville","Casablanca, Maroc"],["Certifications","Oracle Java SE 17 et Camunda Developer"],["Langues","Arabe (langue maternelle), fran\xE7ais B2, anglais B2"]],blocks:[{h:"Ma fa\xE7on de travailler",text:"J\u2019aime les microservices bien d\xE9coup\xE9s, la s\xE9curit\xE9 et le code solidement test\xE9. Je commence par les fronti\xE8res : ce que le m\xE9tier sait faire d\u2019un c\xF4t\xE9, ce qui vient du monde ext\xE9rieur de l\u2019autre. Et je pr\xE9f\xE8re que le build les v\xE9rifie plut\xF4t que la revue de code."},{h:"Ensuite, je regarde",points:["Ce qui peut arriver deux fois","Ce qui peut arriver dans le d\xE9sordre","Ce qui doit repartir seul apr\xE8s une panne"]},{h:"Et dans un autre secteur ?",text:"Ces questions ne sont pas propres \xE0 la banque. Un h\xF4pital, un transporteur, une boutique en ligne ou une administration se les posent aussi. Chaque projet de ce ciel se termine par une id\xE9e de ce qu\u2019il peut apporter ailleurs."}],cv:!0,links:!0,keys:["mohammed","khezami","qui es","qui est","presente","cv","profil","langue","anglais","arabe"]},{id:"adria",label:"Adria",pos:[.35,-1.6,.9],posPhone:[.5,-1.5,.9],parent:"heart",shape:"k8",title:"Adria Business & Technology",words:"\xC9diteur de solutions de banque digitale, \xE0 Casablanca. J\u2019y suis ing\xE9nieur full-stack depuis juillet 2024.",voice:"Depuis juillet 2024, chez Adria, \xE9diteur de solutions de banque digitale.",figures:[["6","syst\xE8mes"],["5","groupes bancaires"]],blocks:[{h:"Les six projets",list:["fastloan","engagement","paiement","ebics","ia","lombard"]},{h:"Les banques",points:["Saham Bank","Attijariwafa Bank","Bank of Africa","Banque Populaire","CIH Bank"]},{h:"Comment j\u2019y suis arriv\xE9",text:"Par un stage de fin d\u2019\xE9tudes, de f\xE9vrier \xE0 juillet 2024, conclu par une embauche. C\u2019est l\xE0 qu\u2019est n\xE9 EBICS Transporteur."}],keys:["adria","entreprise","employeur","poste","banque","travaille"]},{id:"fastloan",label:"FastLoan",pos:[3,2.5,-.5],posPhone:[2.1,3,-.5],parent:"heart",shape:"k12",project:!0,title:"FastLoan",words:"La plateforme d\u2019octroi de cr\xE9dit aux entreprises de Saham Bank, d\xE9clin\xE9e pour trois filiales du groupe.",voice:"FastLoan : l\u2019octroi de cr\xE9dit aux entreprises, pour Saham Bank.",figures:[["11","phases par dossier"],["19","r\xF4les m\xE9tier"],["1 000+","tests automatis\xE9s"]],facts:[["Pour","Saham Bank : Saham Leasing, Saham Offshore, Dar Al Amane"],["P\xE9riode","2024 \xE0 2026"]],schema:"fastloan",blocks:[{h:"Dans le d\xE9tail",points:["Processus BPMN de 10 t\xE2ches utilisateur, ex\xE9cut\xE9 par Camunda","5 services Spring Boot : BFF Spring Cloud Gateway, orchestration, c\u0153ur m\xE9tier, r\xE9f\xE9rentiel et biblioth\xE8que commune","Dossier complet : lignes de cr\xE9dit, garanties, pi\xE8ces jointes, r\xE9serves, rentabilit\xE9 (ROE), exports Excel","Front Angular 19 de plus de 60 composants, du parcours d\u2019initiation au tableau de bord","Acc\xE8s OAuth2 selon le p\xE9rim\xE8tre de chacun, audit par aspect Spring AOP","Migrations Flyway, SonarQube, livraison Kubernetes par Jenkins"]},{h:"Le point d\xE9licat",text:"Terminer une t\xE2che touche deux syst\xE8mes qui n\u2019ont pas de transaction commune. Si le second \xE9choue, le dossier est marqu\xE9, puis un travail planifi\xE9 le relit depuis Camunda pour le remettre d\u2019aplomb. La panne n\u2019est pas emp\xEAch\xE9e : le syst\xE8me sait en sortir seul."},{h:"Utile ailleurs",text:"Un dossier qui passe de main en main, avec des r\xE8gles et des d\xE9lais : un sinistre en assurance, une admission \xE0 l\u2019h\xF4pital, un permis dans une mairie. La m\xE9canique est la m\xEAme."},{h:"Technologies",chips:["Java 17","Spring Boot 3.4","Spring Cloud Gateway","OpenFeign","Camunda","PostgreSQL","Redis","Angular 19","PrimeNG"]}],story:["Une entreprise demande un cr\xE9dit. Son dossier va traverser onze phases, et dix-neuf m\xE9tiers.","FastLoan tient le fil. \xC0 chaque \xE9tape, la bonne personne, la bonne d\xE9cision.","Et derri\xE8re chaque r\xE8gle, des tests. Plus de mille, au total."],keys:["fastloan","fast loan","credit aux entreprises","octroi","camunda","workflow","bpmn","saham","credit"]},{id:"engagement",label:"Portail Engagement",pos:[-2.9,2.75,-.3],posPhone:[-1.9,3.5,-.3],parent:"heart",shape:"k6",project:!0,side:"left",title:"Portail Engagement",words:"Le poste de travail des conseillers de Saham Bank : engagements du client, simulation de cr\xE9dit, mainlev\xE9e de garantie.",voice:"Portail Engagement : tous les engagements d\u2019un client, sur un seul \xE9cran.",figures:[["13","modules Maven"],["16","points d\u2019entr\xE9e pour la mainlev\xE9e"],["800+","tests automatis\xE9s"]],facts:[["Pour","Saham Bank"],["P\xE9riode","2025"]],schema:"engagement",blocks:[{h:"Dans le d\xE9tail",points:["Microservices en architecture hexagonale, un par contexte m\xE9tier","Simulation : matrices de taux, tableau d\u2019amortissement, rapport PDF","Mainlev\xE9e : recherche multicrit\xE8re, r\xE9affectation, rendez-vous, pi\xE8ces jointes, export CSV","Statuts r\xE9gl\xE9s par une table de transitions immuable","Biblioth\xE8ques partag\xE9es, auto-configur\xE9es, vers les API de la banque","Front Angular 19 de plus de 60 composants, multilingue, avec habilitations"]},{h:"Le point d\xE9licat",text:"Garder le m\xE9tier isol\xE9 de tout ce qui vient de Spring. Des tests ArchUnit font \xE9chouer le build d\xE8s que quelqu\u2019un, moi compris, franchit la fronti\xE8re. Ce n\u2019est plus une discipline personnelle, c\u2019est une r\xE8gle v\xE9rifi\xE9e \xE0 chaque construction."},{h:"Utile ailleurs",text:"Tout savoir d\u2019une personne sur un seul \xE9cran, et agir sans changer d\u2019outil : c\u2019est aussi le besoin d\u2019un service client, d\u2019un support technique ou d\u2019un cabinet m\xE9dical."},{h:"Technologies",chips:["Java 17","Spring Boot 4","Spring Security","PostgreSQL","Liquibase","MapStruct","Angular 19","Kubernetes"]}],story:["Un conseiller, un client, et tous ses engagements sur un seul \xE9cran.","Simuler un cr\xE9dit. Lever une garantie. Suivre chaque demande.","Et si quelqu\u2019un franchit une fronti\xE8re du code, le projet refuse de se construire."],keys:["portail","engagement","conseiller","simulation","mainlevee","garantie","hexagonal","archunit","architecture"]},{id:"paiement",label:"Paiement instantan\xE9",pos:[4.4,-.35,.5],posPhone:[2.6,.5,.5],parent:"heart",shape:"k8b",project:!0,title:"Paiement instantan\xE9",words:"Les API de virement instantan\xE9 entre banques d\u2019Attijariwafa Bank, pour la zone UEMOA.",voice:"Paiement instantan\xE9 : le virement imm\xE9diat entre banques, en Afrique de l\u2019Ouest.",figures:[["30+","points d\u2019entr\xE9e REST"],["RS256","signature de chaque message"]],facts:[["Pour","Attijariwafa Bank"],["P\xE9riode","2025"],["Norme","BCEAO, banque centrale de l\u2019UEMOA"]],schema:"paiement",blocks:[{h:"Dans le d\xE9tail",points:["Enr\xF4lement, consultation d\u2019alias, virement, remboursement, rejet","\xC9changes sign\xE9s en JWS RS256, v\xE9rifi\xE9s \xE0 l\u2019arriv\xE9e","Contr\xF4les anti-fraude"]},{h:"Le point d\xE9licat",text:"Quand une banque, \xE0 l\u2019autre bout de la zone, conteste une op\xE9ration, c\u2019est la signature qui tranche. Entre banques, la s\xE9curit\xE9 n\u2019est pas une couche pos\xE9e sur le service : elle est le service."},{h:"Utile ailleurs",text:"Des organisations qui \xE9changent en temps r\xE9el et doivent pouvoir se faire confiance : ordonnances, factures \xE9lectroniques, donn\xE9es d\u2019objets connect\xE9s."},{h:"Technologies",chips:["Java 17","Spring Boot","API REST","JWS RS256"]}],story:["En Afrique de l\u2019Ouest, un virement entre deux banques doit arriver tout de suite.","Chaque message est sign\xE9 au d\xE9part, et v\xE9rifi\xE9 \xE0 l\u2019arriv\xE9e.","Ici, la s\xE9curit\xE9 n\u2019est pas une couche de plus. Elle est le service."],keys:["paiement","instantane","virement","uemoa","bceao","attijari","jws","isfn","fraude"]},{id:"ebics",label:"EBICS Transporteur",pos:[2.6,-2.45,.7],posPhone:[1.6,-3.1,.7],parent:"heart",shape:"k10",project:!0,title:"EBICS Transporteur",words:"Le serveur par lequel une entreprise d\xE9pose ses virements \xE0 la banque et r\xE9cup\xE8re ses relev\xE9s.",voice:"EBICS Transporteur : des fichiers s\xE9curis\xE9s, entre les entreprises et leur banque.",figures:[["19","types d\u2019ordres"],["2.5 et 3.0","versions du protocole"]],facts:[["Pour","Banque Populaire et CIH Bank"],["P\xE9riode","2024 \xE0 2026, commenc\xE9 en stage"]],schema:"ebics",blocks:[{h:"Dans le d\xE9tail",points:["Point d\u2019entr\xE9e XML unique, messages valid\xE9s par sch\xE9ma XSD","Signatures A005 et A006, chiffrement E002, authentification X002","Certificats X.509 contr\xF4l\xE9s par OCSP et CRL","Limitation de d\xE9bit par adresse IP, transferts d\xE9coup\xE9s en segments","Plusieurs banques sur un m\xEAme serveur, m\xE9triques Prometheus"]},{h:"Le point d\xE9licat",text:"Un fichier qui \xE9choue ne doit ni dispara\xEEtre, ni bloquer les suivants. Les transferts passent par RabbitMQ, avec une file de rebut pour les cas \xE0 reprendre."},{h:"Utile ailleurs",text:"Recevoir des fichiers sensibles sans en perdre un seul : la logistique, la sant\xE9, les t\xE9l\xE9coms et les administrations en vivent chaque jour."},{h:"Technologies",chips:["Java 21","Spring Boot 3.2","Spring Cloud","JAXB","Bouncy Castle","Apache Santuario","EU DSS","PostgreSQL","RabbitMQ","Docker","Kubernetes"]}],story:["Une entreprise confie ses virements \xE0 sa banque. Par fichiers entiers.","Le serveur v\xE9rifie le certificat, la signature, puis la structure du message.","Un projet commenc\xE9 en stage, et poursuivi comme ing\xE9nieur."],keys:["ebics","fichier","certificat","signature","chiffrement","cih","populaire","rabbitmq","pki","x.509"]},{id:"ia",label:"Cat\xE9gorisation par IA",pos:[-4.4,.75,-.4],posPhone:[-2.5,1,-.4],parent:"heart",shape:"k16",project:!0,side:"left",title:"Cat\xE9gorisation par IA",words:"Le classement automatique des op\xE9rations d\u2019un relev\xE9, pour l\u2019application de gestion de budget de Bank of Africa.",voice:"Cat\xE9gorisation par IA : des relev\xE9s bancaires qui se classent tout seuls.",figures:[["3","strat\xE9gies en cascade"],["26","points d\u2019entr\xE9e REST"]],facts:[["Pour","Bank of Africa, projet PFM"],["P\xE9riode","2025 \xE0 2026"]],schema:"ia",blocks:[{h:"Dans le d\xE9tail",points:["R\xE8gles par mots-cl\xE9s, r\xE9seau de neurones Deeplearning4j, puis mod\xE8le de langage par LangChain4j","Libell\xE9s marocains : fran\xE7ais et termes en darija, enseignes et villes normalis\xE9es","Montants, dates et num\xE9ros de compte masqu\xE9s","Le mod\xE8le apprend des corrections, avec rejeu d\u2019anciens exemples pour ne pas oublier","Mesure par pr\xE9cision, rappel, F1 et matrice de confusion"]},{h:"Le point d\xE9licat",text:"L\u2019ordre est \xE9conomique. La couche la moins ch\xE8re r\xE9pond d\u2019abord, et le mod\xE8le de langage ne voit que ce que les deux premi\xE8res n\u2019ont pas su trancher. Ses r\xE9ponses sont gard\xE9es en cache et ses appels plafonn\xE9s."},{h:"Utile ailleurs",text:"Classer des textes courts et mal \xE9crits : tickets de support, fiches d\u2019un catalogue, avis de clients. Avec le m\xEAme souci du co\xFBt."},{h:"Technologies",chips:["Java 21","Spring Boot 3.2","Deeplearning4j","LangChain4j","PostgreSQL","Flyway","Spring Cloud"]}],story:["Sur un relev\xE9 bancaire, certains libell\xE9s sont presque illisibles.","D\u2019abord des r\xE8gles. Puis un r\xE9seau de neurones. Et en dernier recours, un mod\xE8le de langage.","\xC0 chaque correction, le syst\xE8me apprend."],keys:["ia","intelligence","categorisation","pfm","neurone","llm","langchain","machine learning","bank of africa","nlp","budget"]},{id:"lombard",label:"Cr\xE9dit Lombard",pos:[-2.8,-1.85,.3],posPhone:[-1.9,-2.3,.3],parent:"heart",shape:"k10b",project:!0,side:"left",title:"Cr\xE9dit Lombard",words:"Le suivi des cr\xE9dits garantis par un portefeuille de titres, pour la banque priv\xE9e de Saham Bank.",voice:"Cr\xE9dit Lombard : des cr\xE9dits garantis par des titres, suivis chaque jour.",figures:[["6","modules Maven"],["100+","tests automatis\xE9s"]],facts:[["Pour","Saham Bank, banque priv\xE9e"],["P\xE9riode","2025"]],schema:"lombard",blocks:[{h:"Dans le d\xE9tail",points:["Flux re\xE7us par IBM MQ, en JMS transactionnel","Consolidation par compte titres, calcul du taux de couverture","Matrice de r\xF4les et permissions, \xE9change de jetons OAuth2 (RFC 8693) avec Keycloak","Front Angular 19 : indicateurs, recherche multicrit\xE8re, r\xE9glage des seuils"]},{h:"Le point d\xE9licat",text:"Une file red\xE9livre ses messages : le traitement donne donc le m\xEAme r\xE9sultat la deuxi\xE8me fois. Et un verrou PostgreSQL emp\xEAche deux instances d\u2019\xE9valuer le m\xEAme portefeuille en m\xEAme temps."},{h:"Utile ailleurs",text:"Surveiller une valeur qui bouge et pr\xE9venir au bon seuil : un stock, une consommation d\u2019\xE9nergie, un capteur sur une machine."},{h:"Technologies",chips:["Java 17","Spring Boot 4","IBM MQ","PostgreSQL","Liquibase","Keycloak","Angular 19"]}],story:["Un cr\xE9dit garanti par des titres. Leur valeur bouge, la garantie aussi.","\xC0 chaque flux re\xE7u, le taux de couverture est recalcul\xE9.","Et quand un seuil est franchi, le dossier change de statut."],keys:["lombard","titres","couverture","banque privee","ibm mq","keycloak","nanti"]},{id:"skills",label:"Comp\xE9tences",pos:[-7.2,-.6,-1],posPhone:[-3.2,-1.5,-1],parent:"ia",shape:"k12b",title:"Comp\xE9tences",words:"Ce que j\u2019utilise au quotidien, du serveur \xE0 l\u2019\xE9cran.",voice:"C\xF4t\xE9 technique : Java, Spring Boot, Angular, et la s\xE9curit\xE9 qui va avec.",blocks:[{h:"Back-end",chips:["Java 17 / 21","SQL","Spring Boot 3 / 4","Spring Cloud (Gateway, Config, Eureka, OpenFeign)","Spring Security","Spring Batch","Hibernate / JPA","MapStruct","Camunda BPM"]},{h:"Front-end",chips:["Angular 19","TypeScript","JavaScript","RxJS","NGXS","Angular Material","PrimeNG","React","Redux","React Native","Node.js"]},{h:"Architecture et int\xE9gration",chips:["Microservices","Architecture hexagonale","API Gateway / BFF","REST / OpenAPI 3","EBICS 2.5 / 3.0","IBM MQ (JMS)","RabbitMQ","XML / XSD (JAXB)","Connecteurs Core Banking"]},{h:"S\xE9curit\xE9",chips:["OAuth2 / OIDC","Keycloak","JWT / JWKS","JWS (RS256)","PKI : X.509, PKCS#12, XMLDsig","Bouncy Castle"]},{h:"Donn\xE9es et IA",chips:["PostgreSQL","Oracle","MySQL","Redis","Flyway","Liquibase","Deeplearning4j","LangChain4j","TF-IDF","Apprentissage incr\xE9mental"]},{h:"Qualit\xE9 et DevOps",chips:["JUnit 5","Mockito","WireMock","ArchUnit","JaCoCo","SonarQube","Docker","Kubernetes","Jenkins","Git","Maven","Prometheus"]}],keys:["competence","techno","stack","java","spring","angular","langage","outil","docker","kubernetes","sait faire","sais faire","base de donnees","securite","oauth","react","test"]},{id:"path",label:"Parcours",pos:[7.2,2.3,-1.5],posPhone:[3.1,5,-1.5],parent:"heart",shape:"atom",title:"Parcours",words:"De Safi \xE0 Casablanca, en passant par F\xE8s et Rabat.",voice:"Un parcours commenc\xE9 \xE0 Safi, un master en qualit\xE9 du logiciel \xE0 F\xE8s, puis Casablanca.",blocks:[{h:"Exp\xE9rience",timeline:[["Depuis juillet 2024","Ing\xE9nieur full-stack Java / Angular","Adria Business & Technology, Casablanca"],["F\xE9vrier \xE0 juillet 2024","Stage de fin d\u2019\xE9tudes, full-stack Java / React","Adria Business & Technology. Premi\xE8re version d\u2019EBICS Transporteur, puis embauche."],["Avril \xE0 juin 2022","Stage d\xE9veloppeur mobile","ELISOFT, Rabat. Application React Native de gestion de revenus, avec l\u2019API Yodlee."],["Juin \xE0 ao\xFBt 2021","Stage d\xE9veloppeur web","Groupe OCP, Safi. Application de gestion des stagiaires, en PHP et MySQL."]]},{h:"Formation",timeline:[["2024","Master sp\xE9cialis\xE9, Qualit\xE9 du logiciel","Facult\xE9 des Sciences Dhar El Mahraz, F\xE8s"],["2022","Licence professionnelle, Ing\xE9nierie des syst\xE8mes d\u2019information","\xC9cole Sup\xE9rieure de Technologie, Safi"],["2021","DUT G\xE9nie informatique","\xC9cole Sup\xE9rieure de Technologie, Safi"],["2018","Baccalaur\xE9at, Sciences physiques","Lyc\xE9e Najib El Mahfoud, Safi"]]},{h:"Certifications",points:["Oracle Certified Professional, Java SE 17 Developer","Camunda Certified Professional, Developer"]},{h:"Langues",points:["Arabe, langue maternelle","Fran\xE7ais, B2","Anglais, B2"]}],cv:!0,keys:["parcours","experience","formation","etude","etudie","diplome","master","ecole","universite","fes","safi","stage","certification","certifie","oracle","ocp","elisoft"]},{id:"others",label:"Autres projets",pos:[7,-2.1,-.3],posPhone:[2.9,-4.7,-.3],parent:"path",shape:"k6b",title:"Autres projets",words:"Du mobile, du web, une application de bureau et mes premiers projets personnels.",voice:"Et avant cela : du mobile, du web, et mes premiers projets personnels.",blocks:[{h:"\xC0 d\xE9couvrir",children:!0}],keys:["autres projets","personnel","site","mobile","projet","realisation","portfolio","github"]},{id:"elisyan",label:"Elisyan Wealth",parent:"others",title:"Elisyan Wealth",note:"Application mobile, ELISOFT, 2022",image:"elisyan",words:"Une application mobile pour suivre ses revenus et ses comptes bancaires au m\xEAme endroit.",blocks:[{h:"En bref",text:"Les comptes sont rassembl\xE9s gr\xE2ce \xE0 l\u2019API Yodlee. R\xE9alis\xE9e pendant mon stage \xE0 Rabat."},{h:"Technologies",chips:["React Native","Spring Boot","Redux","Formik","Yodlee"]}],keys:["elisyan","yodlee","react native"]},{id:"safimarket",label:"SafiMarket",parent:"others",title:"SafiMarket",note:"Boutique en ligne, 2021",image:"safimarket",words:"Un site e-commerce, de la conception \xE0 la gestion de tous les jours.",blocks:[{h:"En bref",text:"Conception, d\xE9veloppement, exploitation et promotion du site."},{h:"Technologies",chips:["HTML5","CSS3","JavaScript","PHP","MySQL"]}],keys:["safimarket","commerce","boutique"]},{id:"scouts",label:"Scouts Essalam",parent:"others",title:"Scouts Essalam",note:"Site d\u2019association",image:"ase",words:"Le site officiel de l\u2019association, avec ses outils de gestion interne.",url:["https://scoutessalam.ma/","Voir le site"],blocks:[{h:"Technologies",chips:["PHP","WordPress","jQuery","Yoast"]}],keys:["scout","association"]},{id:"rubriques",label:"Site d\u2019Adria",parent:"others",title:"Trois rubriques pour Adria",note:"Site d\u2019entreprise, 2020",image:"adria",words:"Trois sections du site de l\u2019entreprise, chacune pens\xE9e pour un public pr\xE9cis.",url:["https://adria-bt.com/","Voir le site"],blocks:[{h:"Technologies",chips:["PHP","WordPress","Ajax","Google Analytics"]}],keys:["wordpress","rubrique"]},{id:"coverspace",label:"CoverSpace",parent:"others",title:"CoverSpace",note:"Application de bureau, 2020",image:"coverspace",words:"Une application pour composer des couvertures sur mesure et les exporter.",blocks:[{h:"Technologies",chips:["JavaFX","FXML","Scene Builder"]}],keys:["coverspace","javafx","desktop","bureau"]},{id:"portfolio2",label:"Portfolio 2",parent:"others",title:"Portfolio, deuxi\xE8me version",note:"Projet personnel, 2022",image:"portfolio2",words:"Reprendre son propre site, pour suivre ce que le web sait faire de nouveau.",blocks:[{h:"Technologies",chips:["HTML5","CSS3","JavaScript"]}]},{id:"portfolio1",label:"Portfolio 1",parent:"others",title:"Portfolio, premi\xE8re version",note:"Projet personnel, 2021",image:"portfolio",words:"La toute premi\xE8re version. Il faut bien commencer quelque part.",blocks:[{h:"Technologies",chips:["HTML5","CSS3","JavaScript","jQuery"]}]},{id:"voices",label:"T\xE9moignages",pos:[.5,3.9,-1.3],posPhone:[-.5,6,-1.3],parent:"heart",shape:"rings",title:"T\xE9moignages",words:"Deux personnes avec qui j\u2019ai travaill\xE9.",voice:"Deux personnes racontent leur collaboration.",blocks:[{h:"Leurs mots",quotes:!0}],keys:["avis","temoignage","recommand","client","confiance","reference"]},{id:"v1",label:"Hicham Haouala",parent:"voices",quote:"S\xE9rieux, comp\xE9tent et rigoureux. Ses livrables sont d\u2019une grande qualit\xE9.",by:"Hicham Haouala, pr\xE9sident de l\u2019association Scouts Essalam",full:"Mohammed est quelqu\u2019un de s\xE9rieux, comp\xE9tent et rigoureux. Nous avons eu l\u2019occasion de collaborer sur le projet du site web institutionnel, o\xF9 il a fait preuve d\u2019un grand professionnalisme ; ses livrables sont d\u2019une grande qualit\xE9."},{id:"v2",label:"Mohammed Tarraq",parent:"voices",quote:"Une personne talentueuse et r\xE9active, qui aime son m\xE9tier et respecte ses engagements.",by:"Mohammed Tarraq, tech lead",full:"C\u2019\xE9tait un plaisir de collaborer avec Mohammed, une personne talentueuse et r\xE9active qui aime son m\xE9tier et respecte ses engagements. Nous sommes satisfaits de la qualit\xE9 de son travail et aimerions collaborer sur d\u2019autres projets \xE0 l\u2019avenir."},{id:"you",label:"Vous",pos:[-5.9,-3.4,1.6],posPhone:[-2.5,-4.7,1.6],parent:"heart",shape:"none",you:!0,title:"Un poste, un projet, une id\xE9e ?",words:"\xC9crivez-moi, quel que soit votre secteur. Dites-moi ce que fait l\u2019\xE9quipe : c\u2019est ce qui m\u2019int\xE9resse en premier.",voice:"Un poste, un projet, une id\xE9e ? Quel que soit votre secteur, \xE9crivez-moi.",form:!0,contact:!0,keys:["contact","ecrire","rendez-vous","appeler","email","mail","joindre","parler","telephone","numero","linkedin","recrut","embauch","dispo"]}].map(i=>{let e=v8[i.id];return e?{...Tn(i,{...e,keys:void 0}),nom:i.label,keys:[...i.keys||[],...e.keys||[]]}:i}),T8=Tn([{id:"heart"},{id:"adria"},{label:"Projets",items:["fastloan","engagement","paiement","ebics","ia","lombard"]},{id:"skills"},{id:"path"},{id:"others"},{id:"voices"},{id:"you"}],w8),J0=["heart","adria","fastloan","engagement","paiement","ebics","ia","lombard","skills","path","others","voices","you"],ao=Tn([{id:"recrute",label:"Je recrute",nom:"Je recrute",title:"Le ciel d\u2019un recruteur",near:["heart","fastloan","skills","path","voices","you"],hello:"Vous recrutez ? Voici l\u2019essentiel : ce que j\u2019ai construit, ce que je ma\xEEtrise, et ce qu\u2019on dit de moi.",end:"Mon CV est pr\xEAt \xE0 \xEAtre t\xE9l\xE9charg\xE9. Pour la suite, \xE9crivez-moi."},{id:"code",label:"Je d\xE9veloppe",nom:"Je d\xE9veloppe",title:"Le ciel d\u2019un d\xE9veloppeur",near:["fastloan","paiement","ebics","ia","lombard","skills"],first:"Le point d\xE9licat",hello:"Entre d\xE9veloppeurs, allons droit au but : les pannes, les files de messages et les signatures.",end:"Et vous, quelle panne vous a le plus appris ? Racontez-moi."},{id:"projet",label:"J\u2019ai un projet",nom:"J\u2019ai un projet",title:"Le ciel d\u2019un porteur de projet",near:["engagement","fastloan","ia","lombard","others","you"],first:"Utile ailleurs",hello:"Vous avez une id\xE9e, ou un probl\xE8me \xE0 r\xE9soudre ? Voyons ce que mes projets peuvent apporter au v\xF4tre.",end:"D\xE9crivez-moi votre besoin en quelques lignes. C\u2019est le meilleur d\xE9but."}],b8),Z0=Tn({voice:"Voici le vrai ciel de Casablanca, \xE0 cette minute.",places:{Casablanca:[33.573,-7.589],Rabat:[34.021,-6.841],Safi:[32.299,-9.237]},dates:[{label:"Juin 2021",at:"2021-06-01T22:00:00+01:00",place:"Safi",note:"Premier stage, au Groupe OCP"},{label:"Avril 2022",at:"2022-04-01T22:00:00+00:00",place:"Rabat",note:"Stage mobile, chez ELISOFT"},{label:"F\xE9vrier 2024",at:"2024-02-01T22:00:00+01:00",place:"Casablanca",note:"Arriv\xE9e chez Adria, en stage"},{label:"Juillet 2024",at:"2024-07-01T22:00:00+01:00",place:"Casablanca",note:"Embauche chez Adria"}]},x8),Di=["fastloan","engagement","paiement","ebics","ia","lombard"],y8=Tn(["Six histoires, six \xE9toiles. Vous connaissez maintenant le travail.","Le m\xE9tier change d\u2019un projet \xE0 l\u2019autre. L\u2019exigence, elle, ne change pas.","Retenez un nom : Mohammed Khezami."],E8),_s=Tn({hello:"Bonjour ! Posez une question, ou touchez une \xE9toile.",price:"Le plus simple est d\u2019en parler directement.",open:"Je suis ouvert \xE0 toute opportunit\xE9, dans tous les secteurs. Ce que j\u2019ai appris sert partout.",where:"\xC0 Casablanca, au Maroc.",fallback:"La r\xE9ponse n\u2019est pas ici. Le plus s\xFBr est d\u2019\xE9crire directement."},X8),qy=Tn({EBICS:"\xC9bixe",FastLoan:"Fast L\xF4ne",Khezami:"Kh\xE9zami",Mohammed:"Mohamed",IA:"i-a",CV:"c\xE9v\xE9",Adria:"Adria",2024:"deux mille vingt-quatre","full-stack":"foule stack"},R8);function F8(i){let{$:e,h:t,world:n,sound:s,set:r,say:a,toast:o,after:f,cancel:c,saved:h,save:l,calm:d,phone:B,clear:p,showSky:g,goHome:A,idle:u}=i,D=0,x=Oi[0];function m(F,Q){let Z=!Oi.some(_=>_.id===F);return x=Z?Ie.autoMood?p8(new Date().getHours()):Oi[0]:Oi.find(_=>_.id===F),document.documentElement.style.setProperty("--light",x.css),n.setMood(x,Q),document.querySelectorAll("#moods button").forEach(_=>_.setAttribute("aria-pressed",_.dataset.id===(Z?"":F))),Q||(h.mood=Z?"":F,l(),s.ping(2,.14),s.ping(5,.1),Qt()),x}e("moods").append(...Oi.map(F=>{let Q=t("button",{type:"button",onclick:()=>m(F.id)},t("i"),F.label);return Q.dataset.id=F.id,Q.style.setProperty("--c",F.css),Q}),(()=>{let F=t("button",{type:"button",className:"auto",textContent:X("Selon l\u2019heure"),onclick:()=>m("")});return F.dataset.id="",F})()),Ie.autoMood||e("moods").lastChild.remove();let b=e("play"),w=e("play-btn");function P(F,Q){if(F===!b.hidden){F&&Q&&e("word").focus();return}F&&p(),b.hidden=!F,w.setAttribute("aria-expanded",F),r("playing",F),F&&(E(),Q&&e("word").focus())}w.onclick=()=>P(b.hidden);let E=()=>{e("toy-comet").querySelector("small").textContent=h.ideas.length>=Gi.length?X("Les r\xE8gles sont toutes \xE0 vous : lancez la pluie"):X`Chacune porte une règle de métier : ${h.ideas.length} sur ${Gi.length} attrapée${h.ideas.length>1?"s":""}`},M=0,T=(F,Q=1,Z=.2)=>{let _=n.pluck(F,Q);s.string(F.note,Z,_)};function L(F,Q,Z,_,re){let G=Math.hypot(Z-F,_-Q);if(G<.5||G>500)return!1;let q=n.crossed(F,Q,Z,_);return q.forEach(Ae=>T(Ae,Math.min(1.5,.55+G/45),re??Math.min(.26,.09+G/320))),q.length>0}function H(F,Q){let Z=n.nearEdge(F,Q,22);return Z?(T(Z,1.3,.24),!0):!1}function N(){let F=[...n.edges].sort((Q,Z)=>Q.pts[6].x-Z.pts[6].x);P(!1),s.on||o(X("Activez le son pour les entendre")),F.forEach((Q,Z)=>f(.5+Z*.13,()=>T(Q,1.2,.2)))}let S=!1,V={start(F,Q){d||S||(S=!0,r("holed",!0),n.holeStart(F,Q),s.rumble(!0))},move(F,Q){S&&n.holeAt(F,Q)},end(){S&&(S=!1,n.holeEnd(),s.rumble(!1),s.boom(),f(1,()=>{S||r("holed",!1)}))},get on(){return S}};function K(){P(!1),f(.35,()=>V.start(innerWidth*(B()?.5:.56),innerHeight*.4)),f(3.6,V.end)}let O=16,oe=null,z=()=>{n.launch()&&s.comet()};function ee(){for(let F=0;F<8;F++)f(.2+F*.42,()=>n.launch());s.comet()}function ce(F,Q){let Z=n.cometAt(F,Q,B()?62:50);if(!Z)return!1;n.burst(Z),[0,2,4,7].forEach((G,q)=>f(q*.07,()=>s.ping(G,.16)));let _=Gi.map((G,q)=>q).filter(G=>!h.ideas.includes(G)),re=_.length?_[Math.floor(Math.random()*_.length)]:Math.floor(Math.random()*Gi.length);return _.length&&(h.ideas.push(re),l()),e("heard").textContent=_.length?X`Règle de métier, ${h.ideas.length} sur ${Gi.length}`:X("Une r\xE8gle d\xE9j\xE0 attrap\xE9e"),r("talking",!0),a(Gi[re],{hold:5.2,voice:!1}),c(oe),oe=f(5.8,()=>{e("heard").textContent="",r("talking",!1)}),_.length===1&&f(6.2,()=>{o(X`Les ${Gi.length} règles sont à vous : pluie de comètes`),ee()}),!0}let ge=!1,Le=null;async function te(F){if(F=F.trim().slice(0,24),!F)return;let{pts:Q,ratio:Z}=await B8(F,B()?8:15);if(Q.length<60)return o(X("Ce mot ne se dessine pas, essayez avec des lettres"));p(),A(1.6),n.write(Q,Z),ge=!0,r("writing",!0),s.whoosh(2.6),[...F.toLowerCase()].slice(0,12).forEach((_,re)=>f(.5+re*.16,()=>s.string(6+_.codePointAt(0)%9,.12,re%5/2-1))),c(Le),Le=f(7+F.length*.1,se)}function se(){ge&&(ge=!1,c(Le),n.unwrite(),s.whoosh(1.6),f(1,()=>{ge||r("writing",!1)}))}let ue=null,Xe=null,He=e("letters"),Ne=t("button",{type:"button",className:"sky-tag",onclick:()=>at()});e("labels").after(Ne);let Rt=(F,Q)=>s.string(F.note,.2,Q%2?.35:-.35);function Se(F,{quiet:Q,visit:Z}={}){let _=g8(F);if(!_.stars.length){o(X("\xC9crivez au moins une lettre"));return}ue=_,Z||(h.name=_.name,l()),r("has-sky",!0),Ne.textContent=_.name.replace(new RegExp("\\p{L}+","gu"),re=>re[0]+re.slice(1).toLowerCase()),Ne._w=0,Ne.setAttribute("aria-label",X`Constellation de ${_.name}`),He.replaceChildren(..._.stars.map(re=>t("span",{textContent:re.letter}))),n.setSky(_,Q?null:Rt),Q?n.sk.t=n.sk.seen=_.stars.length+1:at()}function rt(){ue=null,Xe=null,h.name="",l(),r("has-sky",!1),A(2,!0),f(.8,()=>{ue||(n.setSky(null),He.replaceChildren())})}let at=()=>{ue&&g()};function Ge(){ue&&(s.on||i.setSound(!0),ue.stars.forEach((F,Q)=>f(.25+Q*.34,()=>{Rt(F,Q),n.sk&&(n.sk.hot=1)})),f(.6+ue.stars.length*.34,()=>{n.sk&&(n.sk.hot=0)}))}let Qt=()=>{Xe&&ue&&Xe.isConnected&&nl(Xe,ue,x,Ie.person)};function wt(){let F=tl(ue);Xe=t("canvas",{className:"card"}),Xe.setAttribute("role","img"),Xe.setAttribute("aria-label",X`Carte de la constellation de ${ue.name}`),nl(Xe,ue,x,Ie.person);let Z=[t("button",{className:"cta",type:"button",textContent:X("Enregistrer la carte"),onclick:()=>Xe.toBlob(re=>{let G=URL.createObjectURL(re);t("a",{href:G,download:`constellation-${ue.name.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"ciel"}.png`}).click(),setTimeout(()=>URL.revokeObjectURL(G),4e3),o(X("Carte enregistr\xE9e en image"))},"image/png")}),t("button",{className:"ghosted",type:"button",textContent:X("\xC9couter sa m\xE9lodie"),onclick:Ge})],_=[t("button",{type:"button",textContent:X("L\u2019\xE9crire en \xE9toiles"),onclick:()=>te(ue.name)}),t("button",{type:"button",textContent:X("Essayer un autre pr\xE9nom"),onclick:()=>P(!0,!0)})];return/^https?:$/.test(location.protocol)&&_.push(t("button",{type:"button",textContent:X("Copier le lien"),onclick:async()=>{let re=`${location.origin}${location.pathname}#ciel=${encodeURIComponent(ue.name)}`;try{await navigator.clipboard.writeText(re),o(X("Lien copi\xE9"))}catch{o(re)}}})),_.push(t("button",{type:"button",textContent:X("Effacer"),onclick:rt})),[t("h2",{textContent:ue.name}),t("p",{className:"words",textContent:X("Une \xE9toile et une note par lettre. Le m\xEAme pr\xE9nom donne toujours le m\xEAme dessin.")}),t("div",{className:"actions"},Z),Xe,t("div",{className:"block"},t("h3",{textContent:X("Ce que le ciel en dit")}),t("ul",{className:"points"},[F.count,F.twins,F.moment].map(re=>t("li",{textContent:re})))),t("div",{className:"block"},t("div",{className:"wired"},_))]}e("sky-form").onsubmit=F=>{F.preventDefault();let Q=e("word").value.trim();if(!Q)return e("word").focus();let Z=F.submitter?.value==="write";P(!1),e("word").blur(),Z?te(Q):Se(Q)},e("make").onclick=()=>P(!0,!0);let ot=!1,ut=null,Ut=null,ft=null,zt=0,Gt=0,bt=()=>n.tall?1.45:1,J=F=>{let Q=n.byId[F],Z=Q.p;return n.starring=F,Q.grow=1,{x:Z.x,y:Z.y,z:Z.z}},cn=()=>{let F=n.space.sun;return{yaw:Math.atan2(-F.x,-F.z),pitch:-Math.asin(F.y)}},Pt=[()=>{let F=cn(),Q={x:0,y:-1.6,z:0,dist:5};return n.space.dawn=.5,[{...Q,yaw:F.yaw+.16,pitch:F.pitch+.03},{...Q,y:-.4,yaw:F.yaw-.05,pitch:F.pitch+.05},15]},()=>[{...J("path"),dist:4.4*bt(),yaw:1.25,pitch:.24},{...J("path"),dist:3.3*bt(),yaw:.5,pitch:.06},14],()=>[{x:-6.5,y:.3,z:.4,dist:5.2*bt(),yaw:.62,pitch:.06},{x:4.2,y:.9,z:0,dist:5.8*bt(),yaw:.3,pitch:.02},17],()=>{let F=cn(),Q=J("fastloan");return[{...Q,dist:4.4*bt(),yaw:F.yaw-.22,pitch:F.pitch-.05},{...Q,dist:3.7*bt(),yaw:F.yaw+.16,pitch:F.pitch+.02},14]},()=>[{x:.5,y:-.4,z:0,dist:17*bt(),yaw:-.45,pitch:.86},{x:.5,y:-.4,z:0,dist:14*bt(),yaw:-.1,pitch:.62},15],()=>[{...J("ia"),dist:2.5*bt(),yaw:-.7,pitch:-.12},{...J("ia"),dist:3.6*bt(),yaw:.1,pitch:.04},14],()=>[{x:1,y:1.4,z:0,dist:11*bt(),yaw:-.5,pitch:-.46},{x:1,y:1.4,z:0,dist:12.5*bt(),yaw:-.22,pitch:-.34},15]];function Dt(F){if(!ot)return;let Q=Pt[zt++%Pt.length],Z=()=>{if(!ot)return;n.starring=null;let[_,re,G]=Q(),q={sx:0,sy:0};n.fly({...re,...q},G+1.6,"plan"),Object.assign(n.tween.from,_,q),ut=f(G,Dt)};if(F!==!0){n.cut(Z);return}n.fly({...n.pose("live"),dist:n.pose("live").dist*.8,yaw:.22,pitch:.1},13,!0),ut=f(11,Dt)}function j(){if(!ot)return;let F=n.edges.filter(Z=>Z.u.uAlpha.value>.3),Q=F[Math.floor(Math.random()*F.length)];Q&&T(Q,1,.13),Ut=f(.7+Math.random()*2.4,j)}function ve(F){if(F===ot||F&&(d||ot))return;let Q=F==="doux"||ot==="doux";if(F&&!Q&&p(),ot=F,r("cinema",F),r("doux",F==="doux"),Q||s.scene(F?"cinema":"ciel"),F){if(Gt=D,zt=Math.floor(Math.random()*Pt.length),Dt(!0),Q)return;O=D+8,j(),o(X("Touchez l\u2019\xE9cran pour revenir")),document.documentElement.requestFullscreen?.().catch(()=>{}),navigator.wakeLock?.request("screen").then(Z=>{ot?ft=Z:Z.release()}).catch(()=>{})}else c(ut),c(Ut),n.uncut(),n.starring=null,ft?.release().catch(()=>{}),ft=null,document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),A(Q?2.4:3)}addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&ot&&D-Gt>1&&ve(!1)}),e("toy-strings").onclick=N,e("toy-hole").onclick=K,e("toy-cinema").onclick=()=>ve(!0),e("toy-comet").onclick=()=>{P(!1),f(.3,h.ideas.length>=Gi.length?ee:z)};function he(F){let Q=F.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),Z=Ae=>{let I=F.normalize("NFC").match(Ae);return I&&I[1].trim().replace(/[«»"”“.!?]+/g,"").trim()},_=Z(/^\s*[ée]cri[st]?(?:[\s-]+moi)?\s+(.+)$/i);if(_&&!/^(a|à|nous|lui|un|une|le|la|les|vous)\s/i.test(_))return te(_),!0;let re=Z(/^\s*write\s+(.+)$/i);if(re&&!/^(to|me|us|him|an?|the|you)\s/i.test(re))return te(re),!0;let G=Z(/(?:je m.appelle|my name is|mon pr[ée]nom (?:est|c.est)|constellation\s*(?:de|d.|pour|:)?)\s+([\p{L}\p{N} '’-]{1,24})\s*[.!?]*\s*$/iu);if(G)return Se(G),!0;let q=Oi.find(Ae=>(Q.includes(Ae.id)||Q.includes(Ae.label.toLowerCase()))&&/ambiance|couleur|mode|passe|mets|mood|colou?r|switch/.test(Q));return q?(m(q.id),a(X`Ambiance ${q.label.toLowerCase()}.`,{hold:3,voice:!1}),!0):/planetarium/.test(Q)?(ve(!0),!0):/comete?\b|shooting star|etoile filante/.test(Q)?(z(),!0):/trou noir|black hole/.test(Q)&&!d?(K(),!0):!1}let me=()=>{let F=n.sk,Q=F&&n.skyOpen&&!ge;[...He.children].forEach((_,re)=>{let G=F?.P[re],q=0;if(Q&&G&&F.t>re+.3){let Ae=n.project(G);q=Ae.on?.9:0,_.style.transform=`translate(-50%,0) translate(${Ae.x.toFixed(1)}px,${(Ae.y+24).toFixed(1)}px)`}_._o=(_._o||0)+(q-(_._o||0))*.12,_.style.opacity=_._o.toFixed(3)});let Z=0;if(F&&!n.skyOpen&&F.t>0&&i.mode()==="live"){let _=F.P.reduce((G,q)=>q.y<G.y?q:G),re=n.project({...F.c,y:_.y});Ne._w||=Ne.offsetWidth,Z=re.on&&!document.querySelector(".open")&&re.x>20&&re.x<innerWidth-20&&re.y<innerHeight-170?F.hot?1:.8:0,Ne.style.transform=`translate(${Math.max(8,Math.min(innerWidth-Ne._w-8,re.x-Ne._w/2)).toFixed(1)}px,${(re.y+16).toFixed(1)}px)`}Ne._o=(Ne._o||0)+(Z-(Ne._o||0))*.12,Ne.style.opacity=Ne._o.toFixed(3),Ne.style.pointerEvents=Z>.5?"auto":"none",Ne.tabIndex=Z>.5?0:-1};function y(F,Q){D=Q,me(),Q>O&&(!d&&(ot||u()&&!ge&&!S&&b.hidden&&document.visibilityState==="visible")?(z(),O=Q+(ot?12:30)+Math.random()*18):O=Q+4)}function v(){se(),V.end(),ot&&ve(!1)}return m(h.mood,!0),{setMood:m,toggle:P,strum:L,tapString:H,hole:V,catchAt:ce,write:te,makeSky:Se,openSky:at,skyPanel:wt,cine:ve,command:he,frame:y,quit:v,send:z,get cinema(){return ot},get sky(){return ue},get menuOpen(){return!b.hidden}}}var Bt=(i,e,t,n="",s="middle")=>`<text x="${i}" y="${e}" text-anchor="${s}" class="${n}">${t}</text>`,$s=(i,e,t=0)=>`<circle r="4.5" class="m"><animateMotion path="${i}" dur="${e}s" begin="${t}s" repeatCount="indefinite"/></circle>`,$r=(i,e,t)=>`<svg viewBox="0 0 480 ${i}" role="img" aria-label="${e}">${t}</svg>`,il=(i,e,t)=>Array.from({length:6},(n,s)=>`${(i+t*Math.sin(s*Math.PI/3)).toFixed(1)},${(e-t*Math.cos(s*Math.PI/3)).toFixed(1)}`).join(" "),Kv=[X("Initier"),X("Monter"),X("V\xE9rifier"),X("D\xE9cider"),X("Valider"),X("Notifier")],M8={fastloan:[X("Camunda fait autorit\xE9. La base locale en est le reflet, relu quand il d\xE9croche."),$r(232,X("Les six \xE9tapes d\u2019un dossier, tenues par Camunda, avec leur reflet en base de donn\xE9es."),Bt(8,22,"Camunda","k","start")+'<path class="g" d="M40 74Q240 34 440 74"/>'+Kv.map((i,e)=>{let t=40+e*80,n=74-20*(1-((t-240)/200)**2);return`<line class="d" x1="${t}" y1="${n+34}" x2="${t}" y2="166"/><circle class="p" cx="${t}" cy="${n}" r="8"/>${Bt(t,n+27,i)}`}).join("")+$s("M40 74Q240 34 440 74",7)+'<rect class="l" x="8" y="166" width="440" height="34" rx="4"/>'+Bt(228,188,X("Base de donn\xE9es : le reflet du dossier"),"s")+'<path class="v d" d="M448 183C478 183 478 74 452 74"/>'+Bt(448,224,X("relecture automatique en cas d\u2019\xE9cart"),"a","end"))],engagement:[X("Le m\xE9tier au centre, sans rien savoir du reste."),$r(330,X("Architecture hexagonale : le domaine, entour\xE9 des ports puis des adaptateurs."),`<polygon class="d" points="${il(240,150,138)}"/><polygon class="l" points="${il(240,150,96)}"/><polygon class="g f" points="${il(240,150,54)}"/>`+Bt(240,147,X("Domaine"),"k")+Bt(240,165,X("sans Spring"),"s")+Bt(240,85,"Ports","s")+Bt(240,42,X("Adaptateurs"),"s")+[[42,92,"REST",120],[438,92,"PostgreSQL",360],[42,208,X("Rapport PDF"),120],[438,208,"OAuth2",360]].map(([i,e,t,n])=>`<line class="d" x1="${i<240?i+42:i-42}" y1="${e}" x2="${n}" y2="${e}"/>${Bt(i,e+5,t)}`).join("")+'<line class="v" x1="60" y1="304" x2="420" y2="304"/>'+Bt(240,325,X("ArchUnit : fronti\xE8re franchie, build refus\xE9"),"a"))],paiement:[X("Sign\xE9 au d\xE9part, v\xE9rifi\xE9 \xE0 l\u2019arriv\xE9e."),$r(168,X("Un message sign\xE9 passe de la banque A au commutateur r\xE9gional, puis \xE0 la banque B."),[[8,X("Banque A")],[184,X("Commutateur")],[360,X("Banque B")]].map(([i,e],t)=>`<rect class="${t===1?"g":"l"}" x="${i}" y="52" width="112" height="60" rx="4"/>${Bt(i+56,t===1?79:87,e)}${t===1?Bt(i+56,97,X("normes BCEAO"),"s"):""}`).join("")+'<line class="l" x1="120" y1="82" x2="184" y2="82"/><line class="l" x1="296" y1="82" x2="360" y2="82"/>'+Bt(152,38,X("signature RS256"),"a")+Bt(328,38,X("v\xE9rification"),"a")+'<line class="v d" x1="152" y1="46" x2="152" y2="76"/><line class="v d" x1="328" y1="46" x2="328" y2="76"/>'+$s("M120 82H184",1.1)+$s("M296 82H360",1.1,.55)+Bt(240,146,X("enr\xF4lement, alias, virement, remboursement, rejet"),"s"))],ebics:[X("Un fichier v\xE9rifi\xE9 avant d\u2019entrer, jamais perdu s\u2019il \xE9choue."),$r(246,X("L\u2019entreprise envoie un fichier au serveur EBICS, qui le contr\xF4le puis le transmet \xE0 la banque."),[[8,X("Entreprise"),X("ses virements")],[174,X("Serveur EBICS"),X("versions 2.5 et 3.0")],[370,X("Banque"),X("ses relev\xE9s")]].map(([i,e,t],n)=>{let s=n===1?138:102;return`<rect class="${n===1?"g":"l"}" x="${i}" y="22" width="${s}" height="62" rx="4"/>${Bt(i+s/2,50,e)}${Bt(i+s/2,69,t,"s")}`}).join("")+'<line class="l" x1="110" y1="53" x2="174" y2="53"/><line class="l" x1="312" y1="53" x2="370" y2="53"/>'+$s("M110 53H174",1.6)+$s("M312 53H370",1.6,.8)+'<path class="v d" d="M208 84V124M278 84V124"/><rect class="v" x="120" y="124" width="112" height="44" rx="4"/><rect class="v" x="254" y="124" width="112" height="44" rx="4"/>'+Bt(176,143,X("Certificat X.509"),"a")+Bt(176,159,"OCSP, CRL","s")+Bt(310,143,X("File de rebut"),"a")+Bt(310,159,"RabbitMQ","s")+Array.from({length:19},(i,e)=>`<line class="g" x1="${96+e*16}" y1="196" x2="${96+e*16}" y2="212"/>`).join("")+Bt(240,236,X("19 types d\u2019ordres"),"s"))],ia:[X("La moins ch\xE8re r\xE9pond d\u2019abord. La suivante ne voit que ce qui reste."),$r(250,X("Trois strat\xE9gies en cascade : r\xE8gles, r\xE9seau de neurones, mod\xE8le de langage."),[[8,464,X("R\xE8gles par mots-cl\xE9s"),X("imm\xE9diat, sans co\xFBt"),"l"],[92,300,X("R\xE9seau de neurones"),X("Deeplearning4j, en local"),"l"],[176,180,X("Mod\xE8le de langage"),X("en dernier recours"),"g"]].map(([i,e,t,n,s],r)=>`<rect class="${s}" x="8" y="${i}" width="${e}" height="52" rx="4"/>${Bt(24,i+23,t,"","start")}${Bt(24,i+41,n,"s","start")}${r<2?`<line class="d" x1="${r?150:240}" y1="${i+52}" x2="${r?150:240}" y2="${i+84}"/>${$s(`M${r?150:240} ${i+52}V${i+84}`,1.8,r*.9)}${Bt(r?162:252,i+73,X("ce qui reste ind\xE9cis"),"s","start")}`:""}`).join("")+Bt(204,198,X("num\xE9ros masqu\xE9s"),"a","start")+Bt(204,216,X("r\xE9ponses en cache, appels plafonn\xE9s"),"a","start"))],lombard:[X("Quand la couverture franchit un seuil, le dossier change de statut."),$r(220,X("Courbe d\u2019exemple du taux de couverture, avec un seuil d\u2019alerte et un appel de marge."),'<line class="d" x1="8" y1="104" x2="472" y2="104"/><line class="d" x1="8" y1="58" x2="472" y2="58"/>'+Bt(8,97,X("seuil d\u2019alerte"),"s","start")+Bt(8,51,X("appel de marge"),"s","start")+'<path class="g" d="M8 168L56 156L104 162L152 140L200 132L248 112L296 92L344 78L392 84L440 50"/>'+$s("M8 168L56 156L104 162L152 140L200 132L248 112L296 92L344 78L392 84L440 50",8)+'<circle class="p" cx="440" cy="50" r="7"/>'+Bt(472,28,X("changement de statut"),"a","end")+'<line class="l" x1="8" y1="188" x2="472" y2="188"/>'+Bt(8,210,X("taux recalcul\xE9 \xE0 chaque flux re\xE7u (courbe d\u2019exemple)"),"s","start"))]};var Wv="http://www.w3.org/2000/svg",oo=new Intl.NumberFormat(Pi,{maximumFractionDigits:0}),N8=new Intl.NumberFormat(Pi,{maximumFractionDigits:1,minimumFractionDigits:1}),j0=i=>`${oo.format(i)} DH`,qv=i=>i.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),Yi=(i,e={},...t)=>{let n=document.createElementNS(Wv,i);for(let[s,r]of Object.entries(e))n.setAttribute(s,r);return n.append(...t),n};function S8(i,e){let t={ia:iw,fastloan:sw,paiement:rw,ebics:aw,lombard:ow,engagement:fw}[i];if(!t)return null;let{h:n}=e,s=n("section",{className:`block trial t-${i}`}),r=g=>new Promise(A=>setTimeout(A,e.calm?Math.min(g,120):g)),a=()=>s.isConnected,o=(g,A,u="ghosted")=>n("button",{type:"button",className:u,textContent:g,onclick:A}),f=(g,A,u,D,x,m,b)=>{let w=n("output",{textContent:m(x)}),P=n("input",{type:"range",min:A,max:u,step:D,value:x});P.oninput=()=>{w.textContent=m(+P.value),E(),b()};let E=()=>P.style.setProperty("--f",`${(P.value-A)/(u-A)*100}%`);return E(),{el:P,row:n("label",{className:"dial"},n("span",{textContent:g}),w,P)}},c=n("p",{className:"verdict"});c.setAttribute("role","status");let h=(g,A="")=>{c.className=`verdict ${A}`,c.textContent=g},{title:l,lede:d,body:B,note:p}=t({...e,box:s,wait:r,alive:a,button:o,slider:f,status:c,tell:h});return s.append(n("h3",{textContent:l}),n("p",{className:"more",textContent:d}),...B,n("p",{className:"note",textContent:p})),s}var ea=["Alimentation","Transport","Restaurants","Abonnements","Sant\xE9","Logement","Achats","Loisirs"],al=rn?"%":" %",C8={Alimentation:"marjane carrefour bim acima",Transport:"afriquia shell oncf autoroute",Restaurants:"glovo mcdonald",Abonnements:"netflix spotify inwi",Sant\u00E9:"pharmacie clinique",Logement:"loyer syndic lydec",Achats:"zara ikea jumia",Loisirs:"megarama"},_v={Alimentation:"hanout derb|epicerie du quartier|boulangerie patisserie|boucherie|marche central legumes|superette|primeur fruits|lait et pain|poissonnerie",Transport:"taxi sghir|grand taxi|tramway ticket|station gasoil|parking gare|peage|bus ctm|lavage auto|vidange garage|train billet|careem course",Restaurants:"snack tacos|cafe terrasse|pizzeria|restaurant grill|sandwich kefta|creperie|sushi|tajine couscous|salon de the|brasserie",Abonnements:"forfait mobile|abonnement internet fibre|recharge telephone|abonnement mensuel|stockage cloud|facture telecom|adsl box",Sant\u00E9:"dentiste|laboratoire analyses|opticien lunettes|medecin consultation|parapharmacie|hopital|radiologie|kine seance",Logement:"facture eau electricite|plombier|menage appartement|agence immobiliere|serrurier|assurance habitation|redal eau|gaz bouteille|peinture travaux",Achats:"boutique vetements|chaussures|electromenager|librairie papeterie|bijouterie|quincaillerie|parfumerie|magasin meubles|souk habits|telephone boutique",Loisirs:"cinema place|salle de sport|hammam spa|piscine|concert billet|musee entree|jeux video|hotel week end|voyage agence|foot terrain"},$v=/\b(casablanca|casa|rabat|fes|safi|marrakech|tanger|agadir|maarif|anfa|maroc|ma)\b/g,ew=/\b(paiement|achat|cb|carte|prlv|prelevement|vir|virement|facture cb|ref|tpe|web)\b/g,tw=i=>qv(i).replace(/\d{2}[/.-]\d{2}([/.-]\d{2,4})?/g," ").replace(/[^a-z ]+/g," ").replace($v," ").replace(ew," ").replace(/\s+/g," ").trim();function nw(){let t=ea.length,n=7,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296-.5,r=Float32Array.from({length:512*20},()=>s()*.5),a=Float32Array.from({length:20*t},()=>s()*.5),o=new Float32Array(t),f=new Set,c=g=>{let A=` ${g} `,u=[];for(let D=0;D<A.length-2;D++)u.push(A.slice(D,D+3));return u},h=g=>{let A=2166136261;for(let u of g)A=Math.imul(A^u.charCodeAt(0),16777619);return(A>>>0)%512},l=g=>{let A=new Float32Array(20),u=new Float32Array(t),D=1/Math.sqrt(g.length||1);for(let b of g)for(let w=0;w<20;w++)A[w]+=r[b*20+w]*D;for(let b=0;b<20;b++)A[b]=Math.tanh(A[b]*2);let x=-1e9,m=0;for(let b=0;b<t;b++){u[b]=o[b];for(let w=0;w<20;w++)u[b]+=A[w]*a[w*t+b];x=Math.max(x,u[b])}for(let b=0;b<t;b++)m+=u[b]=Math.exp(u[b]-x);return{a:A,z:D,p:u.map(b=>b/m)}},d=([g,A],u)=>{let{a:D,z:x,p:m}=l(g),b=new Float32Array(20);for(let w=0;w<t;w++){let P=m[w]-(w===A?1:0);o[w]-=u*P;for(let E=0;E<20;E++)b[E]+=P*a[E*t+w],a[E*t+w]-=u*P*D[E]}for(let w of g)for(let P=0;P<20;P++)r[w*20+P]-=u*b[P]*(1-D[P]*D[P])*2*x},B=[],p=(g,A)=>{let u=c(g);return u.forEach(D=>f.add(D)),B.push([u.map(h),A]),B.at(-1)};ea.forEach((g,A)=>[..._v[g].split("|"),...C8[g].split(" ")].forEach(u=>p(u,A)));for(let g=0;g<70;g++)for(let A=0;A<B.length;A++)d(B[(A*37+g*11)%B.length],.16);return{guess(g){let A=c(g);if(!g)return{k:0,sure:0};let{p:u}=l(A.map(h)),D=u.indexOf(Math.max(...u)),x=A.filter(m=>f.has(m)).length/A.length;return{k:D,sure:u[D]*Math.min(1,x*1.9)}},learn(g,A){let u=p(g,A);for(let D=0;D<45;D++){d(u,.16);for(let x=0;x<9;x++)d(B[Math.floor((s()+.5)*B.length)],.1)}}}}var sl=null,L8=new Map;function iw({h:i,ping:e,wait:t,alive:n,button:s,status:r,tell:a}){let o=[[X("R\xE8gles"),X("mots-cl\xE9s, gratuit")],[X("R\xE9seau de neurones"),X("calcul\xE9 ici, gratuit")],[X("Mod\xE8le de langage"),X("payant, en dernier recours")]].map(([A,u])=>{let D=i("span",{className:"out"});return{out:D,li:i("li",{},i("b",{textContent:A}),i("small",{textContent:u}),D)}}),f=i("input",{type:"text",maxLength:48,placeholder:X("Une d\xE9pense, comme sur un relev\xE9"),autocomplete:"off",spellcheck:!1});f.setAttribute("aria-label",X("Libell\xE9 de la d\xE9pense"));let c=i("div",{className:"picks"}),h=()=>{o.forEach(A=>{A.li.className="",A.out.textContent=""}),c.replaceChildren()},l=0,d=(A,u)=>c.replaceChildren(i("span",{textContent:u}),...ea.map((D,x)=>s(X(D),()=>{sl.learn(A,x),L8.set(A,x),c.replaceChildren(),e(5),a(X`Retenu : « ${A} » ira dans ${X(D)}. Relancez pour voir.`,"good")},"")));async function B(A){let u=++l,D=tw(A);if(h(),!D){a(X("Il ne reste rien une fois les nombres masqu\xE9s. \xC9crivez un nom de commerce."));return}sl||=nw(),a(X`Libellé nettoyé : « ${D} »`);let x=async T=>(o[T].li.className="now",e(T*2),await t(650),u===l&&n()),m=(T,L)=>{o[T].li.className="hit",o[T].out.textContent=L},b=(T,L)=>{o[T].li.className="miss",o[T].out.textContent=L};if(!await x(0))return;let w=ea.find(T=>C8[T].split(" ").some(L=>D.includes(L)));if(w){m(0,X(w)),a(X`${X(w)}. Trouvé par une simple règle : les deux autres étages n’ont rien coûté.`,"good");return}if(b(0,X("aucun mot-cl\xE9")),!await x(1))return;let{k:P,sure:E}=sl.guess(D),M=`${Math.round(E*100)}${al}`;if(E>.62){m(1,`${X(ea[P])}, ${M}`),a(X`${X(ea[P])}, sûr à ${M}.${L8.has(D)?X(" C\u2019est vous qui le lui avez appris."):""}`,"good"),d(D,X("Il se trompe ? Corrigez-le :"));return}b(1,X`pas assez sûr, ${M}`),await x(2)&&(b(2,X("d\xE9branch\xE9 ici")),a(X("Dans la vraie application, un mod\xE8le de langage trancherait. Ici, c\u2019est vous."),"ask"),d(D,X("O\xF9 le rangez-vous ?")))}let p=i("form",{className:"line"},f,i("button",{className:"cta",textContent:X("Classer")}));p.onsubmit=A=>{A.preventDefault(),B(f.value)};let g=i("div",{className:"tries"},["CB MARJANE CASA 12/11","TAXI SGHIR MAARIF","HANOUT SI BRAHIM 4587","PRLV SLNP 00982"].map(A=>s(A,()=>{f.value=A,B(A)},"")));return{title:X("\xC0 vous de classer"),lede:X("\xC9crivez une d\xE9pense, ou prenez un exemple. Trois \xE9tages la lisent, du moins cher au plus cher."),body:[p,g,i("ol",{className:"tiers"},o.map(A=>A.li)),r,c],note:X("D\xE9monstration : un petit r\xE9seau de neurones est vraiment entra\xEEn\xE9 dans votre navigateur, sur des exemples invent\xE9s.")}}function sw({h:i,ping:e,wait:t,alive:n,button:s,status:r,tell:a,sky:o=()=>{}}){let f=[X("Initier"),X("Monter"),X("V\xE9rifier"),X("D\xE9cider"),X("Valider"),X("Notifier")],c=[X("le charg\xE9 d\u2019affaires"),X("l\u2019analyste"),X("le juridique"),X("le comit\xE9"),X("la direction"),X("le syst\xE8me, qui pr\xE9vient le client")],h=w=>{let P=f.map(()=>i("i"));return{dots:P,el:i("div",{className:"lane"},i("b",{textContent:w}),i("span",{},P))}},l=h("Camunda"),d=h(X("Base")),B=i("div",{className:"lane names"},i("b"),i("span",{},f.map(w=>i("i",{textContent:w})))),p=0,g=0,A=!1,u=!1,D=!1,x=()=>{[[l,p],[d,g]].forEach(([w,P])=>w.dots.forEach((E,M)=>{E.className=M<P?"on":M===P?"now":""})),d.el.classList.toggle("late",g<p),m.disabled=u,b.disabled=u||p>=f.length,b.setAttribute("aria-pressed",A),m.textContent=p>=f.length?X("Nouveau dossier"):[X("Initier le dossier"),X("Monter le dossier"),X("V\xE9rifier le dossier"),X("D\xE9cider"),X("Valider la d\xE9cision"),X("Pr\xE9venir le client")][p]},m=s("",async()=>{if(p>=f.length){p=g=0,D=!1,o("new"),a(X("Un nouveau dossier arrive. La main est au charg\xE9 d\u2019affaires.")),x();return}if(p++,e(p),o("step",p),!A){g=p,a(p===f.length?X`Crédit accordé et client prévenu.${D?X(" Malgr\xE9 la panne, rien n\u2019a \xE9t\xE9 perdu."):""}`:X`Étape validée. La main passe : ${c[p]}.`,p===f.length?"good":""),x();return}A=!1,u=D=!0,o("fall"),x(),a(X("La t\xE2che est finie dans Camunda, mais la base n\u2019a pas r\xE9pondu. Le dossier est marqu\xE9."),"bad"),await t(2600),n()&&(a(X("Un travail planifi\xE9 relit le dossier depuis Camunda\u2026"),"ask"),o("mend"),await t(2200),n()&&(g=p,u=!1,o("ok"),e(7),a(X("Remis d\u2019aplomb, sans que personne n\u2019intervienne."),"good"),x()))},"cta"),b=s(X("Couper la base"),()=>{A=!A,e(A?1:3),a(A?X("La base tombera \xE0 la prochaine \xE9tape. Validez pour voir."):X("La base r\xE9pond de nouveau."),A?"bad":""),x()});return x(),a(X("Le dossier vient d\u2019arriver. La main est au charg\xE9 d\u2019affaires.")),{title:X("\xC0 vous de faire avancer le dossier"),lede:X("Validez les \xE9tapes une \xE0 une. Puis coupez la base de donn\xE9es au milieu, pour voir ce qui se passe."),body:[i("div",{className:"lanes"},B,l.el,d.el),r,i("div",{className:"actions"},m,b)],note:X("Simulation. Le vrai parcours compte onze phases : en voici les six grandes \xE9tapes, avec des r\xF4les simplifi\xE9s.")}}var rl=null;function rw({h:i,ping:e,wait:t,alive:n,button:s,slider:r,status:a,tell:o}){let f=x=>btoa(String.fromCharCode(...new Uint8Array(x))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),c=new TextEncoder,h=!1,l=!1,d=[X("Banque A"),X("Commutateur"),X("Banque B")].map(x=>i("li",{textContent:x})),B=i("ol",{className:"road"},d),p=i("dl",{className:"slip"}),g=r(X("Montant \xE0 envoyer"),100,5e4,100,12500,x=>X`${oo.format(x)} F CFA`,()=>{}),A=x=>p.replaceChildren(...x.map(([m,b,w])=>i("div",{className:w||""},i("dt",{textContent:m}),i("dd",{textContent:b})))),u=s(X("Modifier le montant en route"),()=>{h=!h,u.setAttribute("aria-pressed",h),e(h?1:3),o(h?X("Un pirate ajoutera un z\xE9ro entre les deux banques. Envoyez pour voir."):X("Plus personne ne touche au message."),h?"bad":"")});u.setAttribute("aria-pressed",!1);let D=s(X("Signer et envoyer"),async()=>{if(l)return;l=!0,D.disabled=!0,d.forEach(N=>N.className="");let x=globalThis.crypto?.subtle;if(!x){o(X("Ce navigateur ne permet pas de signer depuis cette page.")),l=!1;return}let m={name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"};rl||=await x.generateKey({...m,modulusLength:2048,publicExponent:new Uint8Array([1,0,1])},!1,["sign","verify"]);let b=+g.el.value,w=performance.now(),P=f(c.encode('{"alg":"RS256"}')),E=N=>`${P}.${f(c.encode(JSON.stringify({de:X("Banque A"),vers:X("Banque B"),montant:N,devise:"XOF"})))}`,M=await x.sign(m,rl.privateKey,c.encode(E(b))),T=h?b*10:b,L=await x.verify(m,rl.publicKey,M,c.encode(E(T))),H=performance.now()-w;d[0].className="on",e(1),A([[X("Montant sign\xE9"),X`${oo.format(b)} F CFA`],["Signature",`${f(M).slice(0,26)}\u2026`]]),o(X("Le message est sign\xE9 par la banque A.")),await t(1e3),n()&&(d[1].className=h?"hurt":"on",e(3),h&&(A([[X("Montant re\xE7u"),X`${oo.format(T)} F CFA`,"hurt"],["Signature",`${f(M).slice(0,26)}\u2026`]]),o(X("En route, quelqu\u2019un change le montant."),"bad")),await t(1100),n()&&(d[2].className=L?"on":"hurt",e(L?7:0),o(L?X`Signature exacte : l’argent arrive. Signer et vérifier a pris ${N8.format(H)} ms.`:X("La signature ne correspond plus au montant. Virement rejet\xE9, l\u2019argent n\u2019a pas boug\xE9."),L?"good":"bad"),l=!1,D.disabled=!1))},"cta");return{title:X("\xC0 vous d\u2019envoyer l\u2019argent"),lede:X("Chaque virement est sign\xE9. Essayez de le falsifier en chemin."),body:[g.row,B,p,a,i("div",{className:"actions"},D,u)],note:X("La signature RS256 est vraiment calcul\xE9e et v\xE9rifi\xE9e dans votre navigateur. Les banques et le montant sont fictifs.")}}function aw({h:i,ping:e,wait:t,alive:n,button:s,status:r,tell:a}){let o=[[X("Contr\xF4les"),X("certificat, signature, structure")],[X("Banque"),X("fichiers remis")],[X("File de rebut"),X("\xE0 reprendre")]].map(([B,p])=>{let g=i("div",{className:"files"});return{list:g,el:i("div",{className:"col"},i("b",{textContent:B}),i("small",{textContent:p}),g)}}),f=0,c=(B,p)=>{o[p].list.append(B),B.classList.remove("in"),B.offsetWidth,B.classList.add("in"),d.disabled=!o[2].list.childElementCount},h=async(B,p)=>{c(B,0),B.className="file in",e(2),await t(1300),n()&&(B.classList.add(p?"good":"bad"),c(B,p?1:2),e(p?5:0),o[1].list.childElementCount>8&&o[1].list.firstChild.remove(),a(p?X`Fichier ${B.textContent} : contrôles passés, remis à la banque.`:X`Fichier ${B.textContent} : signature illisible. Il attend dans la file de rebut, les suivants passent.`,p?"good":"bad"))},l=B=>()=>{let p=i("span",{className:"file",textContent:++f});h(p,B)},d=s(X("Reprendre les rejets"),async()=>{for(let B of[...o[2].list.children])if(h(B,!0),await t(420),!n())return});return d.disabled=!0,a(X("D\xE9posez deux ou trois fichiers, dont un ab\xEEm\xE9.")),{title:X("\xC0 vous de d\xE9poser des fichiers"),lede:X("Un fichier ab\xEEm\xE9 ne doit ni dispara\xEEtre, ni bloquer les autres. V\xE9rifiez."),body:[i("div",{className:"cols"},o.map(B=>B.el)),r,i("div",{className:"actions"},s(X("D\xE9poser un fichier"),l(!0),"cta"),s(X("En d\xE9poser un ab\xEEm\xE9"),l(!1)),d)],note:X("Simulation du principe. Le vrai serveur re\xE7oit de l\u2019XML sign\xE9 et chiffr\xE9.")}}function ow({h:i,ping:e,calm:t,alive:n,button:s,slider:r,status:a,tell:o}){let B=N=>142-(Math.min(200,Math.max(70,N))-70)/130*130,p=[168,164,170,166,160,163,158],g="",A=1041,u=0,D=Yi("path",{class:"g"}),x=Yi("circle",{class:"p",r:6}),m=(N,S)=>[Yi("line",{class:"d",x1:0,x2:480,y1:B(N),y2:B(N)}),Object.assign(Yi("text",{x:480,y:B(N)-6,"text-anchor":"end",class:"s"}),{textContent:S})],b=Yi("svg",{viewBox:"0 0 480 150",role:"img","aria-label":X("Taux de couverture au fil des derniers flux re\xE7us")},...m(130,X`alerte sous ${130} %`),...m(110,X`appel de marge sous ${110} %`),D,x),w=i("output",{className:"big"}),P=()=>{let N=M.el.value/1e6*100,S=N<110?"bad":N<130?"ask":"good",V=[...p.slice(-23),N],K=O=>O/Math.max(8,V.length-1)*468;return D.setAttribute("d",V.map((O,oe)=>`${oe?"L":"M"}${K(oe).toFixed(1)} ${B(O).toFixed(1)}`).join("")),x.setAttribute("cx",K(V.length-1)),x.setAttribute("cy",B(N)),x.style.stroke=S==="good"?"":"var(--light)",w.textContent=`${N8.format(N)}${al}`,w.className=`big ${S}`,S!==g&&(g&&e(S==="good"?6:S==="ask"?3:0),g=S,o({good:X("Cr\xE9dit couvert. Rien \xE0 faire."),ask:X("Seuil d\u2019alerte franchi : le dossier passe \xAB \xE0 surveiller \xBB."),bad:X("Appel de marge : le client doit apporter des titres, ou rembourser.")}[S],S)),N},E=()=>{p.push(P()),p.length>60&&p.shift(),A++},M=r(X("Valeur du portefeuille"),7e5,2e6,1e4,156e4,j0,P);M.el.onchange=E;let T=s(X("Laisser bouger la bourse"),()=>{if(u)return L();T.setAttribute("aria-pressed",!0),T.textContent=X("Arr\xEAter la bourse"),u=setInterval(()=>{if(!n())return L();let N=+M.el.value;M.el.value=N+(Math.random()-.6)*15e4+(N<95e4?32e4:0),M.el.dispatchEvent(new Event("input")),E()},t?1400:520)},"cta"),L=()=>{clearInterval(u),u=0,T.textContent=X("Laisser bouger la bourse"),T.setAttribute("aria-pressed",!1)},H=s(X("Renvoyer le m\xEAme message"),()=>{L(),e(2),o(X`Message n° ${A} déjà traité : reçu deux fois, compté une seule.`),g=""});return P(),{title:X("\xC0 vous de jouer avec la bourse"),lede:X("Un cr\xE9dit de 1 000 000 DH, garanti par des titres. Faites varier leur valeur."),body:[i("div",{className:"head"},i("span",{textContent:X("Taux de couverture")}),w),b,M.row,a,i("div",{className:"actions"},T,H)],note:X("Seuils et montants d\u2019exemple.")}}function fw({h:i,ping:e,slider:t,status:n,tell:s}){let o=Yi("svg",{viewBox:"0 0 480 150",role:"img","aria-label":X("Part du capital et des int\xE9r\xEAts pay\xE9s chaque ann\xE9e")}),f=i("output",{className:"big good"}),c=i("tbody"),h=()=>{let p=+l.el.value,g=+d.el.value,A=B.el.value/1200,u=g*12,D=p*A/(1-(1+A)**-u),x=p,m=[];for(let E=1;E<=g;E++){let M=0,T=0;for(let L=0;L<12;L++){let H=x*A;T+=H,M+=D-H,x-=D-H}m.push([E,M,T,Math.max(0,x)])}let b=480/g,w=D*12,P=E=>E/w*124;f.textContent=X`${j0(D)} par mois`,o.replaceChildren(...m.flatMap(([E,M,T],L)=>{let H=L*b+b*.14,N=b*.72;return[Yi("rect",{class:"cap",x:H,width:N,y:130-P(M),height:P(M)}),Yi("rect",{class:"int",x:H,width:N,y:128-P(M)-P(T),height:Math.max(0,P(T))}),...g<=12||E%5===0||E===1?[Object.assign(Yi("text",{x:H+N/2,y:147,"text-anchor":"middle",class:"s"}),{textContent:E})]:[]]})),c.replaceChildren(...m.map(E=>i("tr",{},E.map((M,T)=>i(T?"td":"th",{textContent:T?oo.format(M):M}))))),s(X`Au total, ${j0(D*u-p)} d’intérêts sur ${g} ans.`)},l=t(X("Montant"),5e4,3e6,1e4,8e5,j0,h),d=t(X("Dur\xE9e"),1,25,1,10,p=>`${p} ${rn?"year":"an"}${p>1?"s":""}`,h),B=t(X("Taux"),2,9,.05,4.75,p=>`${new Intl.NumberFormat(Pi,{minimumFractionDigits:2}).format(p)}${al}`,h);return[l,d,B].forEach((p,g)=>{p.el.onchange=()=>e(g*2+1)}),h(),{title:X("\xC0 vous de simuler"),lede:X("R\xE9glez le montant, la dur\xE9e et le taux. L\u2019\xE9ch\xE9ancier se recalcule aussit\xF4t."),body:[f,o,i("p",{className:"key"},i("span",{className:"c",textContent:"capital"}),i("span",{className:"i",textContent:X("int\xE9r\xEAts")}),i("span",{textContent:X("par ann\xE9e")})),l.row,d.row,B.row,n,i("details",{},i("summary",{textContent:X("Voir le tableau d\u2019amortissement")}),i("div",{className:"scroll"},i("table",{},i("thead",{},i("tr",{},[X("Ann\xE9e"),X("Capital"),X("Int\xE9r\xEAts"),X("Reste d\xFB")].map(p=>i("th",{textContent:p})))),c)))],note:X("Calcul exact, taux d\u2019exemple : ce n\u2019est pas une offre de cr\xE9dit.")}}var er=Math.PI*2,ta=(i,e,t,n=0,s=er,r=0,a=t)=>Array.from({length:41},(o,f)=>{let c=n+(s-n)*f/40;return[i+Math.cos(c)*t,e+Math.sin(c)*a,r]}),I8=(i,e,t,n,s=0)=>[[i,e,s],[i+t,e,s],[i+t,e+n,s],[i,e+n,s],[i,e,s]],Mt=(...i)=>i.map(([e,t,n=0])=>[e,t,n]),Q8=(i,e,t,n,s=0)=>[Mt([i,e,s],[i+t,e,s],[i+t,e+n*.74,s],[i+t*.7,e+n,s],[i,e+n,s],[i,e,s]),Mt([i+t*.7,e+n,s],[i+t*.7,e+n*.74,s],[i+t,e+n*.74,s])],U8=(i,e,t,n=0)=>Mt([i-t,e,n],[i-t*.25,e-t*.75,n],[i+t,e+t*.8,n]),z8={fastloan(){let i=t=>[-.46+t*.66,-.26+t*.3+Math.sin(t*Math.PI*2.6)*.1,-.25+t*.4],e=[[Array.from({length:81},(t,n)=>i(n/80)),.8]];for(let t=0;t<11;t++){let[n,s,r]=i(t/10),a=.016+t*.0014;e.push([Mt([n,s+a,r],[n+a,s,r],[n,s-a,r],[n-a,s,r],[n,s+a,r]),2.6])}return e.push(...Q8(.21,.02,.24,.31,.17).map(t=>[t,1.5]),[U8(.33,.13,.055,.19),2.6],...[.26,.225].map(t=>[Mt([.245,t,.17],[.35-(.26-t),t,.17]),.9])),e},engagement:()=>[[I8(-.46,-.2,.92,.52),1.5],[Mt([-.46,.25],[.46,.25]),.6],[Mt([-.06,-.2],[-.1,-.31]),1],[Mt([.06,-.2],[.1,-.31]),1],[Mt([-.2,-.31],[.2,-.31]),1.4],[ta(-.26,.11,.062,0,er,.09),1.7],[ta(-.26,-.11,.125,0,Math.PI,.09,.12),1.7],[Mt([-.385,-.11,.09],[-.135,-.11,.09]),1.2],...[[.18,.36],[.11,.27],[.04,.32]].map(([i,e],t)=>[Mt([-.03,i,.05],[-.03+e,i,.05]),1.5-t*.2]),[Mt([-.03,-.13,.13],[.07,-.08,.13],[.15,-.1,.13],[.25,-.03,.13],[.38,-.05,.13]),2]],paiement(){let i=(t,n)=>[[Mt([t-.14,.02,n],[t,.11,n],[t+.14,.02,n],[t-.14,.02,n]),1.6],[Mt([t-.15,-.22,n],[t+.15,-.22,n]),1.7],[Mt([t-.13,-.19,n],[t+.13,-.19,n]),1],...[-.1,-.035,.035,.1].map(s=>[Mt([t+s,0,n],[t+s,-.18,n]),1.1])],e=Array.from({length:61},(t,n)=>{let s=n/60;return[-.3+s*.6,.15+Math.sin(s*Math.PI)*.17,.12*Math.sin(s*Math.PI)]});return[...i(-.33,-.05),...i(.33,-.05),[e.slice(0,25),1.1],[e.slice(36),1.1],[Mt([.255,.215,.02],[.3,.15,0],[.225,.165,.02]),1.6],[ta(0,.32,.075,0,er,.12),2.2],[ta(0,.32,.094,0,er,.12),.8],[U8(0,.32,.036,.13),2.8]]},ebics(){let i=(e,t)=>[...Array.from({length:13},(n,s)=>{let r=s/12;return[(-.21+.42*r)*e,(.2+Math.sin(r*Math.PI)*.05)*e,t]}),...Array.from({length:13},(n,s)=>{let r=s/12;return[.21*e*Math.cos(r*Math.PI/2)**.7,(.2-.48*r**1.25)*e,t]}),...Array.from({length:13},(n,s)=>{let r=1-s/12;return[-.21*e*Math.cos(r*Math.PI/2)**.7,(.2-.48*r**1.25)*e,t]})];return[[i(1.1,0),1.6],[i(1.22,-.06),.6],...Q8(-.085,-.085,.17,.22,.12).map(e=>[e,1.8]),...[.05,.01,-.03].map(e=>[Mt([-.05,e,.12],[.05,e,.12]),1]),...Array.from({length:19},(e,t)=>{let n=t/19*er;return[Mt([Math.cos(n)*.4,Math.sin(n)*.4,-.02],[Math.cos(n)*.45,Math.sin(n)*.45,-.02]),1.6]})]},ia(){let i=[4,6,6,3].map((t,n)=>Array.from({length:t},(s,r)=>[-.42+n*.28,(r-(t-1)/2)*.118,Math.sin(r*1.7+n*2.1)*.12])),e=[];for(let t=0;t<3;t++)for(let n of i[t])for(let s of i[t+1])e.push([Mt(n,s),.3]);for(let t of i)for(let[n,s,r]of t)e.push([ta(n,s,.026,0,er,r),2.6],[ta(n,s,.008,0,er,r),3.4]);return e},lombard(){let i=[.1,.16,.12,.2,.24,.17,.2,.1,.04,.07,-.02,-.07,0],e=[[i.map((t,n)=>[-.44+n*.073,t+.06,.12]),2.2]];i.forEach((t,n)=>{let s=-.44+n*.073,r=.04+n*7%5*.014;e.push([I8(s-.018,t-r/2,.036,r,-.06),1.2],[Mt([s,t+r/2,-.06],[s,t+r/2+.035,-.06]),1],[Mt([s,t-r/2,-.06],[s,t-r/2-.035,-.06]),1])});for(let t=0;t<16;t++)e.push([Mt([-.47+t*.06,-.12,.04],[-.437+t*.06,-.12,.04]),1.4]);return e.push([Mt([-.49,.36,0],[-.49,-.24,0],[.5,-.24,0]),1]),e}},ol={};function V8(i,e=9e3){if(!z8[i])return null;if(ol[i])return ol[i];let t=[],n=0;for(let[o,f]of z8[i]())for(let c=1;c<o.length;c++){let h=Math.hypot(...o[c].map((l,d)=>l-o[c-1][d]))*f;t.push([o[c-1],o[c],h]),n+=h}let s=new Float32Array(e*3),r=0,a=0;for(let[o,f,c]of t)for(a+=c/n*e;r<a&&r<e;r++){let h=Math.random();for(let l=0;l<3;l++)s[r*3+l]=o[l]+(f[l]-o[l])*h+(r%4?0:(Math.random()+Math.random()+Math.random()-1.5)*.045)}for(;r<e;r++)s.copyWithin(r*3,0,3);return ol[i]=s}var cw=`B\xE9telgeuse 5.919 7.407 0.5 o|Rigel 5.242 -8.202 0.13 b|Bellatrix 5.419 6.35 1.64 b|Mintaka 5.533 -0.299 2.23 b|Alnilam 5.604 -1.202 1.69 b|Alnitak 5.679 -1.943 1.77 b|Sa\xEFph 5.796 -9.67 2.09 b|Meissa 5.585 9.934 3.5 b
Ald\xE9baran 4.599 16.509 0.85 o|Elnath 5.438 28.608 1.65 b|Alcyone 3.791 24.105 2.87 b|zTau 5.627 21.143 3 b|gTau 4.33 15.628 3.65 y|Atlas 3.819 24.053 3.6 b|\xC9lectre 3.748 24.113 3.7 b|Ma\xEFa 3.763 24.368 3.87 b|M\xE9rope 3.772 23.948 4.18 b|Tayg\xE8te 3.754 24.467 4.3 b
Capella 5.278 45.998 0.08 y|Menkalinan 5.992 44.947 1.9 w|tAur 5.995 37.213 2.62 w|iAur 4.95 33.166 2.69 o|eAur 5.033 43.823 3 w|Castor 7.577 31.888 1.58 w|Pollux 7.755 28.026 1.14 o|Alhena 6.629 16.399 1.93 w|Mebsuta 6.732 25.131 3 y|Tejat 6.383 22.514 2.87 o|Wasat 7.335 21.982 3.5 w|Propus 6.248 22.507 3.3 o
Sirius 6.752 -16.716 -1.46 w|Mirzam 6.378 -17.956 1.98 b|Wezen 7.14 -26.393 1.83 y|Adhara 6.977 -28.972 1.5 b|Aludra 7.402 -29.303 2.45 b|Procyon 7.655 5.225 0.34 w|Gomeisa 7.453 8.289 2.9 b|Canopus 6.399 -52.696 -0.74 w|Regor 8.158 -47.337 1.8 b|Suhail 9.133 -43.433 2.2 o|Naos 8.06 -40.003 2.25 b|Arneb 5.546 -17.822 2.6 w|Nihal 5.471 -20.759 2.8 y|Phact 5.661 -34.074 2.65 b|Cursa 5.131 -5.086 2.8 w
R\xE9gulus 10.139 11.967 1.35 b|Denebola 11.818 14.572 2.14 w|Algieba 10.333 19.842 2.1 o|Zosma 11.235 20.524 2.56 w|Chertan 11.237 15.43 3.33 w|eLeo 9.764 23.774 2.98 y|zLeo 10.278 23.417 3.44 w|hLeo 10.122 16.763 3.5 w|Alphard 9.46 -8.659 2 o
Spica 13.42 -11.161 0.97 b|Porrima 12.694 -1.449 2.74 w|Vindemiatrix 13.036 10.959 2.8 y|zVir 13.578 -0.596 3.37 w|dVir 12.927 3.397 3.38 o|Arcturus 14.261 19.182 -0.05 o|Izar 14.75 27.074 2.4 o|Seginus 14.535 38.308 3 w|Nekkar 15.032 40.391 3.5 y|dBoo 15.258 33.315 3.5 y|Muphrid 13.911 18.398 2.68 y
Alphecca 15.578 26.715 2.23 w|bCrB 15.464 29.106 3.7 w|gCrB 15.712 26.296 3.8 w|tCrB 15.549 31.359 4.1 b|eCrB 15.96 26.878 4.1 o|Cor_Caroli 12.934 38.318 2.9 w|Gienah_du_Corbeau 12.263 -17.542 2.6 b|Kraz 12.573 -23.397 2.65 y|Algorab 12.498 -16.515 2.95 w|Minkar 12.169 -22.62 3 o
Dubhe 11.062 61.751 1.79 o|Merak 11.031 56.383 2.37 w|Phecda 11.897 53.695 2.44 w|Megrez 12.257 57.033 3.3 w|Alioth 12.9 55.96 1.77 w|Mizar 13.399 54.925 2.27 w|Alka\xEFd 13.792 49.313 1.86 b|\xC9toile_polaire 2.53 89.264 1.98 y|Kochab 14.845 74.156 2.08 o|Pherkad 15.345 71.834 3 w|eUMi 16.766 82.037 4.2 y|dUMi 17.537 86.586 4.35 w|zUMi 15.734 77.794 4.3 w
Schedar 0.675 56.537 2.23 o|Caph 0.153 59.15 2.27 w|Navi 0.945 60.717 2.47 b|Ruchbah 1.43 60.235 2.68 w|Segin 1.907 63.67 3.37 b|Ald\xE9ramin 21.31 62.586 2.5 w|Errai 23.656 77.632 3.2 o|Alfirk 21.478 70.561 3.2 b
Mirfak 3.405 49.861 1.8 y|Algol 3.136 40.956 2.1 b|gPer 3.08 53.506 2.9 y|dPer 3.715 47.788 3 b|ePer 3.964 40.01 2.9 b|zPer 3.902 31.884 2.85 b|Alph\xE9ratz 0.14 29.09 2.06 b|Mirach 1.162 35.621 2.05 o|Almach 2.065 42.33 2.1 o|Markab 23.079 15.205 2.48 b|Scheat 23.063 28.083 2.42 o|Alg\xE9nib 0.221 15.184 2.83 b|Enif 21.736 9.875 2.39 o|Matar 22.717 30.221 2.9 y|Homam 22.691 10.831 3.4 b
Hamal 2.12 23.462 2 o|Sheratan 1.911 20.808 2.64 w|Diphda 0.726 -17.987 2.02 o|Menkar 3.038 4.09 2.5 o|Fomalhaut 22.961 -29.622 1.16 w|bTri 2.159 34.987 3 w|aTri 1.885 29.579 3.4 w|Ankaa 0.438 -42.306 2.4 o|Alna\xEFr 22.137 -46.961 1.74 b|Tiaki 22.711 -46.885 2.1 o
V\xE9ga 18.616 38.784 0.03 w|Sheliak 18.835 33.363 3.5 b|Sulafat 18.982 32.69 3.25 b|zLyr 18.746 37.605 4.3 w|dLyr 18.908 36.899 4.3 o|Deneb 20.69 45.28 1.25 w|Sadr 20.37 40.257 2.2 y|Albir\xE9o 19.512 27.96 3.05 o|eCyg 20.77 33.97 2.46 o|dCyg 19.75 45.131 2.87 b
Alta\xEFr 19.846 8.868 0.77 w|Tarazed 19.771 10.613 2.7 o|Alshain 19.922 6.407 3.7 y|zAql 19.09 13.863 3 w|dAql 19.425 3.115 3.4 w|tAql 20.188 -0.821 3.2 b|lAql 19.104 -4.883 3.4 b|Rotanev 20.625 14.595 3.6 w|Sualocin 20.661 15.912 3.8 b|gDel 20.777 16.124 3.9 o|dDel 20.724 15.075 4.4 w|eDel 20.554 11.303 4 b
Antar\xE8s 16.49 -26.432 1 o|Dschubba 16.006 -22.622 2.3 b|Acrab 16.091 -19.805 2.5 b|pSco 15.981 -26.114 2.9 b|sSco 16.353 -25.593 2.9 b|tSco 16.598 -28.216 2.8 b|eSco 16.836 -34.293 2.3 o|mSco 16.865 -38.047 3 b|zSco 16.909 -42.361 3.6 o|hSco 17.203 -43.239 3.3 w|Sargas 17.622 -42.998 1.87 w|iSco 17.793 -40.127 3 w|kSco 17.708 -39.03 2.4 b|Shaula 17.56 -37.104 1.63 b|Lesath 17.513 -37.296 2.7 b
Kaus_Australis 18.403 -34.385 1.85 b|Nunki 18.921 -26.297 2.05 b|Kaus_Media 18.35 -29.828 2.7 o|Kaus_Borealis 18.466 -25.422 2.8 o|Ascella 19.044 -29.88 2.6 w|fSgr 18.761 -26.991 3.2 b|tSgr 19.116 -27.67 3.3 o|Alnasl 18.097 -30.424 3 o
Rasalhague 17.582 12.56 2.07 w|Sabik 17.173 -15.725 2.4 w|zOph 16.619 -10.567 2.56 b|Yed 16.239 -3.694 2.7 o|kOph 16.961 9.375 3.2 o|Cebalrai 17.725 4.567 2.8 o|Kornephoros 16.504 21.49 2.8 y|zHer 16.688 31.603 2.8 y|hHer 16.715 38.922 3.5 y|pHer 17.251 36.809 3.2 o|eHer 17.005 30.926 3.9 w|dHer 17.25 24.839 3.1 w|Rasalgethi 17.244 14.39 3.1 o|Unukalhai 15.738 6.426 2.65 o
Zubeneschamali 15.283 -9.383 2.6 b|Zubenelgenubi 14.848 -16.042 2.75 w|Eltanin 17.943 51.489 2.2 o|Rastaban 17.507 52.301 2.8 y|xDra 17.892 56.873 3.7 o|dDra 19.209 67.661 3.07 y|zDra 17.146 65.715 3.2 b|hDra 16.4 61.514 2.7 y|iDra 15.415 58.966 3.3 o|Thuban 14.073 64.376 3.65 w|kDra 12.558 69.788 3.85 b|lDra 11.523 69.331 3.8 o
Menkent 14.111 -36.37 2.06 o|Muhlifain 12.692 -48.96 2.2 w|eCen 13.665 -53.466 2.3 b|Deneb_Algedi 21.784 -16.127 2.85 w|Dabih 20.35 -14.781 3.05 y|Algedi 20.301 -12.545 3.6 y|Sadalsuud 21.526 -5.571 2.9 y|Sadalmelik 22.096 -0.32 2.95 y|Skat 22.911 -15.821 3.3 w`,fo=cw.split(/[|\n]/).map(i=>{let[e,t,n,s,r]=i.trim().split(" ");return{id:e,name:/^[a-z][A-Z]/.test(e)?"":e.replace(/_/g," "),ra:t*15,dec:+n,mag:+s,hue:r}}),co=Object.entries({Orion:"Meissa B\xE9telgeuse Alnitak Sa\xEFph Rigel Mintaka Bellatrix Meissa / Alnitak Alnilam Mintaka / B\xE9telgeuse Bellatrix","le Taureau":"zTau Ald\xE9baran gTau / Ald\xE9baran Elnath","les Pl\xE9iades":"Atlas Alcyone M\xE9rope \xC9lectre Tayg\xE8te Ma\xEFa Alcyone","le Cocher":"Capella Menkalinan tAur Elnath iAur eAur Capella","les G\xE9meaux":"Castor Mebsuta Tejat Propus / Pollux Wasat Alhena / Castor Pollux","le Grand Chien":"Mirzam Sirius Wezen Aludra / Wezen Adhara","le Petit Chien":"Procyon Gomeisa","le Li\xE8vre":"Arneb Nihal","le Lion":"eLeo zLeo Algieba hLeo R\xE9gulus Chertan Denebola Zosma Algieba / Chertan Zosma","la Vierge":"Spica Porrima dVir Vindemiatrix / Spica zVir dVir","le Bouvier":"Muphrid Arcturus Izar dBoo Nekkar Seginus Arcturus","la Couronne bor\xE9ale":"tCrB bCrB Alphecca gCrB eCrB","le Corbeau":"Gienah_du_Corbeau Algorab Kraz Minkar Gienah_du_Corbeau","la Grande Ourse":"Alka\xEFd Mizar Alioth Megrez Dubhe Merak Phecda Megrez","la Petite Ourse":"\xC9toile_polaire dUMi eUMi zUMi Kochab Pherkad",Cassiop\u00E9e:"Segin Ruchbah Navi Schedar Caph",C\u00E9ph\u00E9e:"Ald\xE9ramin Alfirk Errai",Pers\u00E9e:"gPer Mirfak dPer ePer zPer / Mirfak Algol",Androm\u00E8de:"Alph\xE9ratz Mirach Almach",P\u00E9gase:"Markab Scheat Alph\xE9ratz Alg\xE9nib Markab Homam Enif / Scheat Matar","le B\xE9lier":"Hamal Sheratan","le Triangle":"bTri aTri","la Lyre":"V\xE9ga zLyr Sheliak Sulafat dLyr zLyr","le Cygne":"Deneb Sadr Albir\xE9o / eCyg Sadr dCyg","l\u2019Aigle":"Tarazed Alta\xEFr Alshain / zAql Alta\xEFr dAql lAql / dAql tAql","le Dauphin":"eDel Rotanev Sualocin gDel dDel Rotanev","le Scorpion":"Acrab Dschubba pSco / Dschubba sSco Antar\xE8s tSco eSco mSco zSco hSco Sargas iSco kSco Shaula Lesath","le Sagittaire":"Alnasl Kaus_Media Kaus_Australis Ascella tSgr Nunki fSgr Kaus_Borealis Kaus_Media / fSgr Ascella",Ophiuchus:"Rasalhague Cebalrai Sabik zOph Yed kOph Rasalhague",Hercule:"Kornephoros zHer hHer pHer eHer zHer / eHer dHer Kornephoros","la Balance":"Zubeneschamali Zubenelgenubi","le Dragon":"Rastaban Eltanin xDra dDra zDra hDra iDra Thuban kDra lDra","le Capricorne":"Algedi Dabih Deneb_Algedi","le Verseau":"Sadalsuud Sadalmelik Skat"}).map(([i,e])=>({name:i,lines:e.split(" / ").map(t=>t.split(" ").map(n=>{let s=fo.findIndex(r=>r.id===n);if(s<0)throw new Error(`\xE9toile inconnue : ${n}`);return s}))})),na=Math.PI/180,At=i=>Math.sin(i*na),an=i=>Math.cos(i*na),tr=(i,e)=>Math.atan2(i,e)/na,nr=i=>(i%360+360)%360,hw=i=>i.getTime()/864e5+24405875e-1-24515435e-1,ho=(i,e)=>nr(280.46061837+360.98564736629*(i.getTime()/864e5+24405875e-1-2451545)+e);function ia(i,e,t,n){let s=t-i,r=an(s)*an(e),a=At(s)*an(e),o=At(e),f=r*At(n)-o*an(n),c=Math.asin(Math.max(-1,Math.min(1,r*an(n)+o*At(n))))/na;return[nr(tr(a,f)+180),c]}var fl=(i,e,t,n,s,r)=>{let a=r+s/na*At(r)*(1+s*an(r));for(let d=0;d<6;d++)a-=(a-s/na*At(a)-r)/(1-s*an(a));let o=n*(an(a)-s),f=n*Math.sqrt(1-s*s)*At(a),c=tr(f,o),h=Math.hypot(o,f),l=c+t;return{r:h,v:c,x:h*(an(i)*an(l)-At(i)*At(l)*an(e)),y:h*(At(i)*an(l)+an(i)*At(l)*an(e)),z:h*At(l)*At(e)}},lw={Mercure:[48.3313,324587e-10,7.0047,5e-8,29.1241,101444e-10,.387098,.205635,168.6562,4.0923344368],V\u00E9nus:[76.6799,24659e-9,3.3946,275e-10,54.891,138374e-10,.72333,.006773,48.0052,1.6021302244],Mars:[49.5574,211081e-10,1.8497,-178e-10,286.5016,292961e-10,1.523688,.093405,18.6021,.5240207766],Jupiter:[100.4542,276854e-10,1.303,-1557e-10,273.8777,164505e-10,5.20256,.048498,19.895,.0830853001],Saturne:[113.6634,23898e-9,2.4886,-1081e-10,339.3939,297661e-10,9.55475,.055546,316.967,.0334442282]},k8={Mercure:[0,"y"],V\u00E9nus:[-4,"w"],Mars:[.5,"o"],Jupiter:[-2.2,"w"],Saturne:[.7,"y"]};function lo(i){let e=hw(i),t=23.4393-3563e-10*e,n=(D,x,m)=>{let b=x*an(t)-m*At(t),w=x*At(t)+m*an(t);return{ra:nr(tr(b,D)),dec:tr(w,Math.hypot(D,b))}},s=282.9404+470935e-10*e,r=nr(356.047+.9856002585*e),a=fl(0,0,s,1,.016709-1151e-12*e,r),o=[{name:"Soleil",mag:-20,hue:"y",...n(a.x,a.y,0)}],f=125.1228-.0529538083*e,c=318.0634+.1643573223*e,h=nr(115.3654+13.0649929509*e),l=fl(f,5.1454,c,60.2666,.0549,h),d=tr(l.y,l.x),B=tr(l.z,Math.hypot(l.x,l.y)),p=s+r,g=f+c+h,A=g-p,u=g-f;d+=-1.274*At(h-2*A)+.658*At(2*A)-.186*At(r)-.059*At(2*h-2*A)-.057*At(h-2*A+r)+.053*At(h+2*A)+.046*At(2*A-r)+.041*At(h-r)-.035*At(A)-.031*At(h+r),B+=-.173*At(u-2*A)-.055*At(h-u-2*A)-.046*At(h+u-2*A)+.033*At(u+2*A)+.017*At(2*h+u),o.push({name:"Lune",mag:-12,hue:"w",phase:nr(d-tr(a.y,a.x)),...n(an(d)*an(B),At(d)*an(B),At(B))});for(let[D,[x,m,b,w,P,E,M,T,L,H]]of Object.entries(lw)){let N=fl(x+m*e,b+w*e,P+E*e,M,T,nr(L+H*e));o.push({name:D,mag:k8[D][0],hue:k8[D][1],...n(N.x+a.x,N.y+a.y,N.z)})}return o}function O0(i,{after:e,setWorld:t}){let n=!1,s=null,r=[];return{get on(){return n},open(a){n||(n=!0,s=document.activeElement,i.hidden=!1,i.offsetWidth,i.classList.add("in"),r=[...i.parentElement.children].filter(o=>o!==i&&!o.inert),r.forEach(o=>{o.inert=!0}),a?.focus({preventScroll:!0}),e(1.2,()=>n&&t(!1)))},close(){n&&(n=!1,t(!0),i.classList.remove("in"),r.forEach(a=>{a.inert=!1}),e(.9,()=>{n||(i.hidden=!0)}),s?.isConnected&&s.focus({preventScroll:!0}))}}}var jt=Math.PI/180,G8="Africa/Casablanca",ci=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),J8=i=>i*i*i*(i*(i*6-15)+10),sa=(i,e,t)=>i+(e-i)*t,cl={b:"176,200,255",w:"238,242,255",y:"255,236,214",o:"255,200,190"},uw=new Intl.DateTimeFormat(Pi,{timeZone:G8,day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}),dw=new Intl.DateTimeFormat("en-GB",{timeZone:G8,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),Z8=i=>uw.format(i).replace(/^1 /,rn?"1 ":"1er ").replace(/ (à|at) /,", "),Aw=[X("au nord"),X("au nord-est"),X("\xE0 l\u2019est"),X("au sud-est"),X("au sud"),X("au sud-ouest"),X("\xE0 l\u2019ouest"),X("au nord-ouest")],j8=i=>Aw[Math.round(i/45)%8];function pw(){let i=new Date,e=Object.fromEntries(dw.formatToParts(i).map(t=>[t.type,+t.value]));return new Date(Math.floor(i.getTime()/6e4)*6e4+((22-e.hour)*60-e.minute)*6e4)}var G0=(()=>{let i=11,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=[];for(let n=0;n<2600;n++){let s=e()<.45,r=(s?(e()+e()+e()-1.5)*90:e()*360)*jt,a=(e()+e()+e()-1.5)*(s?17:12)*jt,o=Math.asin(Math.sin(a)*Math.sin(27.13*jt)+Math.cos(a)*Math.cos(27.13*jt)*Math.cos(122.93*jt-r)),f=Math.atan2(Math.cos(a)*Math.sin(122.93*jt-r),Math.sin(a)*Math.cos(27.13*jt)-Math.cos(a)*Math.sin(27.13*jt)*Math.cos(122.93*jt-r));t.push([f/jt+192.86,o/jt,.25+e()*.75])}return t})(),O8=(()=>{let i=5,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=[],n=[],s=38;for(;s<232;){let r=s>147&&s<149||s>150&&s<152,a=r?1.15:.7+e()*1.7,o=Math.min(1,(s-38)/16,(232-s)/16),f=r?5.2:(.5+e()*e()*2.5)*o;t.push([s,f],[s+a,f]);for(let c=0;c<f*1.6;c++)e()<.55&&n.push([s+a*(.2+e()*.6),f*(.12+e()*.72),e()]);s+=a+(e()<.2?.5:0)}return{pts:t,lamps:n}})();function Y8({$:i,h:e,sound:t,calm:n,phone:s,clear:r,after:a,setWorld:o}){let f=i("firmament"),c=e("canvas"),h=c.getContext("2d"),l=e("h2"),d=e("p",{className:"when"}),B=e("p",{className:"lede2"}),p=e("div",{className:"chips"}),g=e("button",{type:"button",className:"link shut",textContent:X("Retour \xE0 la constellation"),onclick:()=>ue()});c.tabIndex=0,c.setAttribute("role","img"),f.append(c,e("header",{},l,d,B),g,e("div",{className:"dates"},e("p",{textContent:X("Glissez pour regarder autour de vous. Ou revoyez le ciel des grandes dates de mon parcours :")}),p)),p.setAttribute("role","group"),p.setAttribute("aria-label",X("Choisir une date")),B.setAttribute("role","status");let A=O0(f,{after:a,setWorld:o}),u=!0,D="Casablanca",x=new Date,m=0,b=null,w={az:165,alt:34,fov:78},P=null,E=[0,0],M=1,T=1,L=1,H=1,N=null,S=-1,V=0,K=0,O="",oe=["sans-serif","sans-serif"],z=()=>Z0.places[D],ee=[{label:X("Maintenant"),now:!0},{label:X("Ce soir, 22 h"),tonight:!0},...Z0.dates];p.append(...ee.map(j=>{let ve=e("button",{type:"button",className:"chip soft",onclick:()=>ge(j)},e("b",{textContent:j.label}),j.note?e("small",{textContent:j.note}):"");return j.el=ve,ve}));let ce=null;function ge(j,ve){let he=j.now?new Date:j.tonight?pw():new Date(j.at),me={lst:m,date:x.getTime(),lat:z()[0]};ce=j,u=!!j.now,D=j.place||"Casablanca",ee.forEach(Q=>Q.el.setAttribute("aria-pressed",Q===j)),p.scrollTo({left:j.el.offsetLeft-p.offsetLeft-(p.clientWidth-j.el.offsetWidth)/2,behavior:n?"auto":"smooth"});let y=ho(he,z()[1]),v=he>=x?1:-1,F=((y-m)%360+360)%360;v<0&&(F-=360),F+=Math.abs(he-x)>2e8?v*360:0,ve||n?(x=he,m=y,b=null):(b={was:me,to:he.getTime(),d:F,t:0,dur:Math.abs(he-x)>2e8?5:2.6},t.whoosh(b.dur*.7)),ve||Rt(he,b?.dur||1),l.textContent=j.now||j.tonight?X("Le vrai ciel de Casablanca"):X`Le ciel de ${D}`,O="",Le(he)}function Le(j){let ve=ho(j,z()[1]),he=lo(j).map(re=>{let[G,q]=ia(re.ra,re.dec,ve,z()[0]);return{...re,az:G,alt:q}}),me=he[0].alt,y=he[1],v=Math.round((1-Math.cos(y.phase*jt))*50),F=new Map;for(let re of he.slice(1))re.alt>3&&F.set(j8(re.az),[...F.get(j8(re.az))||[],re.name==="Lune"?X`la Lune (éclairée à ${v} %)`:X(re.name)]);let Q=[...F].map(([re,G])=>`${G.length>1?`${G.slice(0,-1).join(", ")}${X(" et ")}${G.at(-1)}`:G[0]} ${re}`),Z=Q.join(rn?"; ":" ; "),_=[ce?.note&&X`${ce.note}. Voici le ciel au début de ce mois.`,me>-4&&X`Il fait jour à ${D} : le Soleil cache ces étoiles, mais elles sont bien là.`,Z?`${me>-4?X("Cach\xE9es elles aussi"):X("\xC0 rep\xE9rer")}${rn?":":" :"} ${Z}.`:X("Ni Lune ni plan\xE8te brillante au-dessus de l\u2019horizon.")].filter(Boolean).join(" ");_!==O&&(O=_,B.textContent=_,c.setAttribute("aria-label",`${l.textContent}, ${Z8(j)}. ${_}`))}function te(){L=Math.min(2,devicePixelRatio||1),M=innerWidth,T=innerHeight,c.width=M*L,c.height=T*L,w.fov=M/T<.9?92:78}function se(j=ee[0]){if(A.on)return ge(j);r(),A.open(g),oe=["--display","--body"].map(ve=>getComputedStyle(document.documentElement).getPropertyValue(ve).trim()||"sans-serif"),te(),ge(j,!0),ee[1].el.hidden=Xe()<-12,Object.assign(w,{az:172,alt:82}),Rt(x,4.2),t.scene("vrai"),t.whoosh(3),a(.7,()=>A.on&&j.now&&t.say(Z0.voice))}function ue(){A.on&&(t.hush(),t.scene("ciel")),A.close()}let Xe=()=>{let j=lo(x)[0];return ia(j.ra,j.dec,m,z()[0])[1]},He=()=>s()?21:24;function Ne(j){let ve=ho(j,z()[1]),he=lo(j).map(y=>[...ia(y.ra,y.dec,ve,z()[0]),y]),me=he[0][1]>-6?null:he.slice(1).filter(y=>y[1]>9).sort((y,v)=>y[2].mag-v[2].mag)[0];return me?{az:me[0],alt:ci(me[1]-4,He(),s()?56:36)}:{az:172,alt:He()}}function Rt(j,ve){let he=Ne(j);he.az=w.az+((he.az-w.az)%360+540)%360-180,n?(w.az=he.az,w.alt=he.alt,P=null):P={from:{...w},...he,t:0,dur:ve}}let Se=null,rt=0;c.onpointerdown=j=>{c.setPointerCapture(j.pointerId),Se=[j.clientX,j.clientY],rt=0,P=null,E=[0,0]},c.onpointermove=j=>{if(N=[j.clientX,j.clientY],!Se)return;let ve=w.fov/T,he=(j.clientX-Se[0])*ve,me=(j.clientY-Se[1])*ve;rt+=Math.abs(he)+Math.abs(me),at(-he/Math.max(.35,Math.cos(w.alt*jt)),me),E=[-he*30,me*30],Se=[j.clientX,j.clientY]},c.onpointerup=c.onpointercancel=j=>{Se=null,n&&(E=[0,0]),j.pointerType!=="mouse"&&rt>2&&(N=null)},c.onpointerleave=()=>{N=null},c.onwheel=j=>{j.preventDefault(),w.fov=ci(w.fov*Math.exp(j.deltaY*.001),30,110)};let at=(j,ve)=>{w.az=(w.az+j+360)%360,w.alt=ci(w.alt+ve,12,86)};f.addEventListener("keydown",j=>{if(j.stopPropagation(),j.key==="Escape")return ue();let ve={ArrowLeft:[-9,0],ArrowRight:[9,0],ArrowUp:[0,7],ArrowDown:[0,-7]}[j.key];ve&&(j.preventDefault(),P=null,n?at(...ve):E=[E[0]+ve[0]*3,E[1]+ve[1]*3])}),addEventListener("resize",()=>A.on&&te());let Ge=null,Qt=()=>{let j=w.az*jt,ve=w.alt*jt;Ge={f:[Math.sin(j)*Math.cos(ve),Math.cos(j)*Math.cos(ve),Math.sin(ve)],r:[Math.cos(j),-Math.sin(j),0],u:[-Math.sin(j)*Math.sin(ve),-Math.cos(j)*Math.sin(ve),Math.cos(ve)],s:T/2/(2*Math.tan(w.fov*jt/4)),cy:T*(s()?.56:.53)}},wt=(j,ve)=>{let he=Math.cos(ve*jt),me=[he*Math.sin(j*jt),he*Math.cos(j*jt),Math.sin(ve*jt)],y=Q=>Q[0]*me[0]+Q[1]*me[1]+Q[2]*me[2],v=y(Ge.f);if(v<-.93)return null;let F=2/(1+v)*Ge.s;return[M/2+F*y(Ge.r),Ge.cy-F*y(Ge.u)]},ot=(j,ve)=>{let[he,me]=ia(j,ve,m,ut),y=wt(he,me);return y&&[y[0],y[1],me,he]},ut=33.573,Ut=(j,ve,he,me,y)=>{let v=h.createRadialGradient(j,ve,0,j,ve,he);for(let F=0;F<=7;F++)v.addColorStop(F/7,`rgba(${me},${(y*(1-F/7)**2.6).toFixed(4)})`);h.fillStyle=v,h.fillRect(j-he,ve-he,he*2,he*2)},ft=(j,ve=30)=>j&&j[0]>-ve&&j[0]<M+ve&&j[1]>-ve&&j[1]<T+ve,zt=[],Gt=(j,ve,he,me,y,v="left")=>{h.font=me;let F=h.measureText(j).width,Q=v==="center"?ve-F/2:ve,Z=[Q-4,he-14,Q+F+4,he+5];return Z[0]<4||Z[2]>M-4||zt.some(_=>Z[0]<_[2]&&Z[2]>_[0]&&Z[1]<_[3]&&Z[3]>_[1])?!1:(zt.push(Z),h.textAlign="left",h.fillStyle=y,h.fillText(j,Q,he),!0)};function bt(j){if(!A.on&&f.hidden)return;if(K+=j,b){b.t=Math.min(b.dur,b.t+j);let de=b.t/b.dur,ne=J8(de);m=b.was.lst+b.d*ne,x=new Date(sa(b.was.date,b.to,ne)),ut=sa(b.was.lat,z()[0],ne),H=b.dur>4?Math.max(0,Math.abs(de-.5)*4-1):1,de>=1&&(b=null,t.ping(5,.1))}else u&&(x=new Date),m=ho(x,z()[1]),ut=z()[0],H=1;let ve=Z8(x);if(d.textContent!==ve&&(d.textContent=ve),P){P.t+=j;let de=J8(ci(P.t/P.dur));w.az=sa(P.from.az,P.az,de),w.alt=sa(P.from.alt,P.alt,de),de>=1&&(w.az=(w.az+360)%360,P=null)}if(!Se&&(Math.abs(E[0])>.05||Math.abs(E[1])>.05)){at(E[0]*j,E[1]*j);let de=Math.exp(-j*3.2);E=[E[0]*de,E[1]*de]}Qt(),zt=[],h.setTransform(L,0,0,L,0,0);let he=f.querySelector("header").getBoundingClientRect(),me=f.querySelector(".dates").getBoundingClientRect();zt.push([he.left,he.top,he.right,he.bottom],[me.left,me.top,me.right,me.bottom]);let y=g.getBoundingClientRect();zt.push([y.left,y.top,y.right,y.bottom]);let v=de=>de[0]>he.left-12&&de[0]<he.right+12&&de[1]>he.top-12&&de[1]<he.bottom+12,F=lo(x).map(de=>({...de,p:ot(de.ra,de.dec)})),Q=F[0],Z=ia(Q.ra,Q.dec,m,ut)[1],_=ci((Z+12)/18),re=ci(1-Math.abs(Z+3)/13),G=wt(w.az,0)?.[1]??T,q=h.createLinearGradient(0,Math.min(0,G-T),0,G),Ae=(de,ne)=>`rgb(${de.map((we,Ue)=>Math.round(sa(we,ne[Ue],_))).join()})`;q.addColorStop(0,Ae([3,4,14],[9,18,58])),q.addColorStop(.6,Ae([8,11,34],[22,42,112])),q.addColorStop(1,Ae([27,30,76],[70,92,168])),h.fillStyle=q,h.fillRect(0,0,M,T),h.globalCompositeOperation="lighter",Q.p&&re>.01&&Ut(Q.p[0],Q.p[1],T*.9,"255,120,180",.34*re);let I=wt(150,-2);I&&Ut(I[0],I[1],T*.55,"120,140,255",.16*(1-_));let fe=1-.5*_,ie=(1-_*.8)*.05;if(ie>.012)for(let de=0;de<G0.length;de+=11){let ne=ot(G0[de][0],G0[de][1]);ne&&ne[2]>-4&&ft(ne,90)&&Ut(ne[0],ne[1],T*.13,de%2?"150,160,255":"215,170,255",ie*ci((ne[2]+4)/16))}h.fillStyle="rgb(200,208,255)";for(let[de,ne,we]of G0){let Ue=ot(de,ne);!Ue||Ue[2]<0||!ft(Ue,0)||(h.globalAlpha=we*.55*fe*(1-_*.6)*ci(Ue[2]/14),h.fillRect(Ue[0],Ue[1],1.3,1.3))}h.globalAlpha=1;let Be=fo.map(de=>ot(de.ra,de.dec)),pe=-1,Pe=s()?60:46;N&&!Se&&co.forEach((de,ne)=>de.lines.forEach(we=>we.forEach(Ue=>{let De=Be[Ue];if(De&&De[2]>0){let je=Math.hypot(De[0]-N[0],De[1]-N[1]);je<Pe&&(Pe=je,pe=ne)}}))),pe>=0&&pe!==S&&(S=pe,V=0,t.ping(pe%9,.04)),V+=((pe>=0?1:0)-V)*Math.min(1,j*7),h.lineCap="round",h.lineWidth=1,co.forEach((de,ne)=>{let we=(ne===S?sa(.26,.95,V):.26)*fe;h.strokeStyle=`rgba(142,162,255,${we})`,h.beginPath();for(let Ue of de.lines)for(let De=1;De<Ue.length;De++){let je=Be[Ue[De-1]],ct=Be[Ue[De]];if(!je||!ct||v(je)||v(ct)||!ft(je,200)&&!ft(ct,200)||Math.hypot(je[0]-ct[0],je[1]-ct[1])>T)continue;let Fn=Math.hypot(ct[0]-je[0],ct[1]-je[1]),ua=Math.min(.35,7/Fn),ar=(ct[0]-je[0])*ua,bo=(ct[1]-je[1])*ua;h.moveTo(je[0]+ar,je[1]+bo),h.lineTo(ct[0]-ar,ct[1]-bo)}h.stroke()}),fo.forEach((de,ne)=>{let we=Be[ne];if(!we||we[2]<-1||!ft(we))return;let Ue=Math.max(.25,ci((we[2]+1)/12)),De=n?1:1-(.1+.22*(1-ci(we[2]/45)))*(.5+.5*Math.sin(K*(2+ne%7*.6)+ne*2.4)),je=1+Math.max(0,4.2-de.mag)*.5,ct=ci(1.25-de.mag*.12)*Ue*De*fe*(v(we)?.18:1),Fn=cl[de.hue];de.mag<3&&Ut(we[0],we[1],je*8,Fn,ct*.6),h.fillStyle=`rgba(${Fn},${ct})`,h.beginPath(),h.arc(we[0],we[1],je,0,7),h.fill()});let Ce=[];for(let de of F){let ne=de.p;if(!ne||ne[2]<-1.5||!ft(ne))continue;if(de.name==="Lune"){H>.02&&(Pt(ne,de,Q.p,H),Ce.push([de.name,ne,17]));continue}if(de.name==="Soleil"){Ut(ne[0],ne[1],150,"255,236,214",.8),h.fillStyle="#fff6ea",h.beginPath(),h.arc(ne[0],ne[1],11,0,7),h.fill(),Ce.push([de.name,ne,40]);continue}let we=2.4+Math.max(0,1-de.mag)*.45;Ut(ne[0],ne[1],we*8,cl[de.hue],.6),h.fillStyle=`rgb(${cl[de.hue]})`,h.beginPath(),h.arc(ne[0],ne[1],we,0,7),h.fill(),Ce.push([de.name,ne,11])}h.globalCompositeOperation="source-over",Dt(G,_);for(let[de,ne,we]of Ce)ne[2]>1&&Gt(X(de),ne[0]+we,ne[1]+5,`600 14px ${oe[1]}`,"#ff7fb8");S>=0&&V>.05&&cn(co[S],Be,.2+V*.8,!0),fo.forEach((de,ne)=>{let we=Be[ne];de.name&&we&&we[2]>3&&ft(we,0)&&(de.mag<(s()?.7:1.4)||de.name==="\xC9toile polaire")&&Gt(/[^A-Z ]| du /i.test(de.name)?X(de.name):de.name,we[0]+10,we[1]+4,`500 13px ${oe[1]}`,`rgba(238,242,255,${.82*fe+.1})`)}),co.forEach((de,ne)=>{(ne!==S||V<.05)&&cn(de,Be,.62)})}let J=j=>j[0].toUpperCase()+j.slice(1);function cn(j,ve,he,me){let y=[...new Set(j.lines.flat())].map(Q=>ve[Q]).filter(Q=>Q&&Q[2]>2&&ft(Q,0));if(y.length<2)return;let v=y.reduce((Q,Z)=>Q+Z[0],0)/y.length,F=Math.max(...y.map(Q=>Q[1]))+22;Gt(J(X(j.name)),v,F,`500 ${me?17:14}px ${oe[0]}`,`rgba(142,162,255,${he})`,"center")}function Pt([j,ve],he,me,y){let F=Math.cos(he.phase*jt),Q=me?Math.atan2(me[1]-ve,me[0]-j):0;Ut(j,ve,70,"238,242,255",.42*y*(1-F)*.5+.06*y),h.globalCompositeOperation="source-over",h.save(),h.translate(j,ve),h.rotate(Q),h.globalAlpha=y,h.fillStyle="#1a2044",h.beginPath(),h.arc(0,0,11,0,7),h.fill(),h.fillStyle="#f4f6ff",h.beginPath(),h.arc(0,0,11,-Math.PI/2,Math.PI/2),h.ellipse(0,0,11*Math.abs(F),11,0,Math.PI/2,-Math.PI/2,F>0),h.fill(),h.restore(),h.globalAlpha=1,h.globalCompositeOperation="lighter"}function Dt(j,ve){h.beginPath(),h.rect(-9,-9,M+18,T+18);let he=!0,me=(v,F)=>{let Q=wt(v,F);Q&&(he?h.moveTo(Q[0],Q[1]):h.lineTo(Q[0],Q[1]),he=!1)};for(let v=0;v<38;v+=2)me(v,0);for(let[v,F]of O8.pts)me(v,F);for(let v=232;v<=360;v+=2)me(v,0);h.closePath();let y=h.createLinearGradient(0,j-30,0,Math.max(j+60,T));y.addColorStop(0,ve>.5?"#0b1230":"#060817"),y.addColorStop(1,"#03040c"),h.fillStyle=y,h.fill("evenodd"),h.fillStyle="#ffb6da";for(let[v,F,Q]of O8.lamps){let Z=wt(v,F);!Z||!ft(Z,0)||(h.globalAlpha=(.25+Q*.6)*(1-ve*.8),h.fillRect(Z[0],Z[1],1.5,1.5))}h.globalAlpha=1,[X("Nord"),X("Nord-est"),X("Est"),X("Sud-est"),X("Sud"),X("Sud-ouest"),X("Ouest"),X("Nord-ouest")].forEach((v,F)=>{let Q=wt(F*45,-3.2);ft(Q,0)&&Gt(v,Q[0],Q[1]+8,`${F%2?400:600} 13px ${oe[1]}`,`rgba(238,242,255,${F%2?.5:.8})`,"center")})}return{show:se,hide:ue,frame:bt,choices:ee,get on(){return A.on}}}var uo=[0,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26],W8=[0,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16],q8=i=>{let e=(16*i+128)*i+64;if(i>1){let t=Math.floor(i/7)+2;e-=(25*t-10)*t-55,i>6&&(e-=36)}return e},K8=i=>Math.floor(q8(i)/8)-uo[i]*W8[i],hl=(i,e)=>{let t=0;for(let n=7;n>=0;n--)t=t<<1^(t>>>7)*285^(e>>>n&1)*i;return t&255};function Bw(i,e){let t=new Uint8Array(e);t[e-1]=1;let n=1;for(let r=0;r<e;r++){for(let a=0;a<e;a++)t[a]=hl(t[a],n),a+1<e&&(t[a]^=t[a+1]);n=hl(n,2)}let s=new Uint8Array(e);for(let r of i){let a=r^s[0];s.copyWithin(0,1),s[e-1]=0;for(let o=0;o<e;o++)s[o]^=hl(t[o],a)}return s}var gw=[(i,e)=>(i+e)%2,(i,e)=>e%2,i=>i%3,(i,e)=>(i+e)%3,(i,e)=>(Math.floor(i/3)+Math.floor(e/2))%2,(i,e)=>i*e%2+i*e%3,(i,e)=>(i*e%2+i*e%3)%2,(i,e)=>((i+e)%2+i*e%3)%2];function _8(i){let e=new TextEncoder().encode(i),t=1,n=()=>t<10?8:16;for(;t<21&&4+n()+e.length*8>K8(t)*8;)t++;if(t>20)throw new Error("texte trop long pour ce QR code");let s=[],r=(M,T)=>{for(let L=T-1;L>=0;L--)s.push(M>>>L&1)};r(4,4),r(e.length,n());for(let M of e)r(M,8);let a=K8(t)*8;for(r(0,Math.min(4,a-s.length));s.length%8;)s.push(0);for(let M=236;s.length<a;M^=253)r(M,8);let o=Uint8Array.from({length:a/8},(M,T)=>s.slice(T*8,T*8+8).reduce((L,H)=>L*2+H,0)),f=Math.floor(q8(t)/8),c=W8[t],h=c-f%c,l=Math.floor(f/c),d=[],B=0;for(let M=0;M<c;M++){let T=o.slice(B,B+=l-uo[t]+(M<h?0:1));d.push([T,Bw(T,uo[t])])}let p=[];for(let M=0;M<=l-uo[t];M++)for(let[T]of d)M<T.length&&p.push(T[M]);for(let M=0;M<uo[t];M++)for(let[,T]of d)p.push(T[M]);let g=t*4+17,A=Array.from({length:g},()=>new Uint8Array(g)),u=Array.from({length:g},()=>new Uint8Array(g)),D=(M,T,L)=>{M>=0&&T>=0&&M<g&&T<g&&(A[T][M]=L?1:0,u[T][M]=1)};for(let M=0;M<g;M++)D(6,M,M%2===0),D(M,6,M%2===0);for(let[M,T]of[[3,3],[g-4,3],[3,g-4]])for(let L=-4;L<=4;L++)for(let H=-4;H<=4;H++){let N=Math.max(Math.abs(H),Math.abs(L));D(M+H,T+L,N!==2&&N!==4)}if(t>1){let M=Math.floor(t/7)+2,T=Math.ceil((t*4+4)/(M*2-2))*2,L=[6];for(let H=g-7;L.length<M;H-=T)L.splice(1,0,H);L.forEach((H,N)=>L.forEach((S,V)=>{if(!(N===0&&V===0||N===0&&V===M-1||N===M-1&&V===0))for(let K=-2;K<=2;K++)for(let O=-2;O<=2;O++)D(H+O,S+K,Math.max(Math.abs(O),Math.abs(K))!==1)}))}let x=M=>{let T=M;for(let N=0;N<10;N++)T=T<<1^(T>>>9)*1335;let L=(M<<10|T)^21522,H=N=>L>>>N&1;for(let N=0;N<6;N++)D(8,N,H(N));D(8,7,H(6)),D(8,8,H(7)),D(7,8,H(8));for(let N=9;N<15;N++)D(14-N,8,H(N));for(let N=0;N<8;N++)D(g-1-N,8,H(N));for(let N=8;N<15;N++)D(8,g-15+N,H(N));D(8,g-8,1)};if(x(0),t>6){let M=t;for(let L=0;L<12;L++)M=M<<1^(M>>>11)*7973;let T=t<<12|M;for(let L=0;L<18;L++){let H=T>>>L&1,N=g-11+L%3,S=Math.floor(L/3);D(N,S,H),D(S,N,H)}}let m=0;for(let M=g-1;M>=1;M-=2){M===6&&(M=5);for(let T=0;T<g;T++)for(let L=0;L<2;L++){let H=M-L,N=M+1&2?T:g-1-T;!u[N][H]&&m<p.length*8&&(A[N][H]=p[m>>>3]>>>7-(m&7)&1,m++)}}let b=M=>{for(let T=0;T<g;T++)for(let L=0;L<g;L++)!u[T][L]&&gw[M](L,T)===0&&(A[T][L]^=1)},w=()=>{let M=0,T=0,L=[(H,N)=>A[H][N],(H,N)=>A[N][H]];for(let H of L)for(let N=0;N<g;N++){let S=1;for(let V=1;V<=g;V++)V<g&&H(N,V)===H(N,V-1)?S++:(S>4&&(M+=S-2),S=1);for(let V=0;V+10<g;V++){let K=Array.from({length:11},(O,oe)=>H(N,V+oe)).join("");(K==="10111010000"||K==="00001011101")&&(M+=40)}}for(let H=0;H<g;H++)for(let N=0;N<g;N++)T+=A[H][N],N+1<g&&H+1<g&&A[H][N]===A[H][N+1]&&A[H][N]===A[H+1][N]&&A[H][N]===A[H+1][N+1]&&(M+=3);return M+Math.floor(Math.abs(T*20-g*g*10)/(g*g))*10},P=0,E=1/0;for(let M=0;M<8;M++){b(M),x(M);let T=w();T<E&&(E=T,P=M),b(M)}return b(P),x(P),A.map(M=>Array.from(M,Boolean))}var oa=[850,550],ll=Math.PI*2,Y0=(i,e)=>`${i} ${e}px "Mona Sans", sans-serif`,Ao=(i,e)=>`${i} ${e}px "Mona Sans", sans-serif`,$8=i=>i.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,""),iB=i=>Math.min(1,Math.max(0,i)),Pw=i=>1-(1-i)**4,Dw=(i,e)=>{let t=`${i}:${e}`,n=[];for(let s=0;s<t.length;s+=74)n.push((s?" ":"")+t.slice(s,s+74));return n.join(`\r
`)},sB=i=>["BEGIN:VCARD","VERSION:3.0",`N:${Ie.last};${Ie.first}`,`FN:${Ie.person}`,i?`TITLE:${Ie.role}`:"TITLE:Full-stack Java / Angular",`TEL;TYPE=CELL:${Ie.phone.replace(/ /g,"")}`,`EMAIL:${Ie.email}`,`URL:${Ie.url||Ie.linkedin}`,...i?[`ADR:;;;${Ie.city};;;Maroc`,Dw("PHOTO;ENCODING=b;TYPE=JPEG",i)]:[],"END:VCARD"].join(i?`\r
`:`
`),mw=()=>Ie.url||sB(),ra=null,rB=i=>{let e=i;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296};function aB(i,e,t,n,{yaw:s=0,pitch:r=0,t:a=1,T:o=0,fine:f=!1,step:c=1,box:h,cut:l,left:d}={}){if(!ra){if(!Gs)return;let L=rB(3);ra=Gd().map(H=>({...H,l:H.eye?H.l*.8:H.l,r:[L(),L(),L()],bin:Math.min(9,Math.floor((H.edge?.25+H.l*.75:H.l)*10))})),ra.sort((H,N)=>H.bin-N.bin)}s-=.3;let B=Math.cos(s),p=Math.sin(s),g=Math.cos(r),A=Math.sin(r),[u,D,x,m]=h,b=-1,w=1;i.save();let P=new Float32Array(26).fill(1e3),E=new Float32Array(26).fill(-1e3),M=L=>Math.floor((L.y+52)/4),T=L=>L.x*B+(L.z+62)*p;for(let L of ra)if(Math.abs(L.y)<52){let H=M(L),N=T(L);N<P[H]&&(P[H]=N),N>E[H]&&(E[H]=N)}i.globalCompositeOperation="lighter";for(let L=0;L<ra.length;L+=c){let H=ra[L];if(H.bin!==b){b=H.bin;let se=(b+.5)/10;w=(.5+se*.6)*n*.86*(c>1?1.3:1),i.fillStyle=`rgb(${Math.round(150+se*100)},${Math.round(172+se*76)},255)`,i.globalAlpha=Math.min(1,.05+se*se*.24+se*.4)}let N=H.n[0]*B+H.n[2]*p,S=H.n[2]*B-H.n[0]*p,V=S*g-H.n[1]*A;if((H.edge?Math.abs(V)>.2||N<-.2&&H.r[1]>.6:V<.06)||(H.edge||V<.3&&N<0)&&Math.abs(H.y)<52&&T(H)>P[M(H)]+4&&T(H)<E[M(H)]-4)continue;let K=H.z+62,O=H.y+18,oe=H.x*B+K*p,z=K*B-H.x*p,ee=O*g+z*A,ce=900/(900-(z*g-O*A)),ge=e+oe*ce*n,Le=t+(143-ee)*ce*n;if(l&&Le>l&&H.r[2]<(Le-l)/(D+m-l)||d&&ge<d&&H.r[1]<(d-ge)/70)continue;if(a<1){let se=Pw(iB(a*1.7-H.r[2]*.7));ge=u+H.r[0]*x+(ge-u-H.r[0]*x)*se,Le=D+H.r[1]*m+(Le-D-H.r[1]*m)*se}let te=o&&H.r[0]<.2?w*(.72+.6*Math.abs(Math.sin(o*1.4+H.r[1]*30))):w;f?(i.beginPath(),i.arc(ge,Le,te*.62,0,ll),i.fill()):i.fillRect(ge-te/2,Le-te/2,te,te)}i.restore()}var fa=(i,e,t,n,s,r)=>{let a=i.createRadialGradient(e,t,0,e,t,n);for(let o=0;o<=8;o++)a.addColorStop(o/8,`rgba(${s},${(r*(1-o/8)**2.2).toFixed(4)})`);i.fillStyle=a,i.fillRect(e-n,t-n,n*2,n*2)};function ul(i,e,t,n,s,r=9){i.fillStyle="#02030a",i.fillRect(-n,-n,e+n*2,t+n*2);let a=rB(r);for(let o=0;o<s;o++){let f=a()**5;i.globalAlpha=.12+a()**4*.75,i.fillStyle=o%9?"#dfe7ff":"#ff4f9e",i.beginPath(),i.arc(-n+a()*(e+n*2),-n+a()*(t+n*2),.45+f*1.5,0,ll),i.fill()}i.globalAlpha=1}var oB=(i,e,t,n)=>{i.save(),i.translate(e-8*n,t-5*n),i.scale(n,n),i.lineWidth=js.moyen.w,i.lineCap="round",i.strokeStyle=i.fillStyle="#eef2ff";for(let[s,r,a,o]of _a("moyen"))i.beginPath(),i.moveTo(s,r),i.lineTo(a,o),i.stroke();for(let[s,r,a]of Ps)i.beginPath(),i.arc(s,r,Eh(a,"moyen"),0,Math.PI*2),i.fill();i.fillStyle="#ff4f9e",i.fill(new Path2D(Xh("moyen"))),i.restore()},aa=(i,e,t,n,s,r,a)=>{i.font=s,i.fillStyle=r,i.wordSpacing=a?`${a}px`:"0px",i.fillText(e,t,n)};function eB(i,e={}){let[t,n]=oa,s=e.b||0;ul(i,t,n,s,260),fa(i,640,250,430,"70,100,255",.3),fa(i,830,150,300,"255,90,170",.14),fa(i,60,560,330,"60,80,220",.16),aB(i,626,40,1.72,{...e,box:[-s,-s,t+s*2,n+s*2],cut:500,left:440}),oB(i,62,62,.78),i.textAlign="left",aa(i,Ie.first,60,372,Y0(500,60),"#eef2ff"),aa(i,Ie.last,60,432,Y0(500,60),"#eef2ff"),aa(i,X("Ing\xE9nieur full-stack"),62,474,Ao(500,21),"#a8c0ff"),aa(i,X("Java, Spring Boot et Angular"),62,501,Ao(400,18),"#b1bad6")}function tB(i,e={}){let[t,n]=oa,s=e.b||0;ul(i,t,n,s,240,21),fa(i,270,280,420,"70,100,255",.26),fa(i,790,520,300,"255,90,170",.12);let r=62,a=62,o=426,f=26,c=_8(mw()),h=c.length,l=o/(h+7),d=u=>3.5*l+u*l,B=(u,D)=>c[D]?.[u];i.fillStyle="#f1f4ff",i.beginPath(),[[f,0],[o-f,0],[o,f],[o,o-f],[o-f,o],[f,o],[0,o-f],[0,f]].forEach(([u,D])=>i.lineTo(r+u,a+D)),i.fill();let p=(u,D)=>u<7&&D<7||u>=h-7&&D<7||u<7&&D>=h-7;i.fillStyle="#0b1140",i.beginPath();for(let u=0;u<h;u++)for(let D=0;D<h;D++){if(!B(D,u)||p(D,u))continue;let x=r+d(D)+l/2,m=a+d(u)+l/2;if(!B(D-1,u)&&!B(D+1,u)&&!B(D,u-1)&&!B(D,u+1)){let b=l*.8,w=b*.36;i.moveTo(x,m-b);for(let P=0;P<4;P++){let E=-Math.PI/2+P*Math.PI/2;i.quadraticCurveTo(x+Math.cos(E+Math.PI/4)*w,m+Math.sin(E+Math.PI/4)*w,x+Math.cos(E+Math.PI/2)*b,m+Math.sin(E+Math.PI/2)*b)}}else i.moveTo(x+l*.47,m),i.arc(x,m,l*.47,0,ll)}i.fill();let g=(u,D,x,m)=>{i.beginPath(),[[m,0],[x-m,0],[x,m],[x,x-m],[x-m,x],[m,x],[0,x-m],[0,m]].forEach(([b,w])=>i.lineTo(u+b,D+w)),i.closePath()};for(let[u,D]of[[0,0],[h-7,0],[0,h-7]]){let x=r+d(u),m=a+d(D);i.lineWidth=l,i.strokeStyle="#0b1140",g(x+l/2,m+l/2,l*6,l*1.1),i.stroke(),i.fillStyle="#a3195f",g(x+l*2,m+l*2,l*3,l*.6),i.fill()}i.textAlign="left";let A=530;oB(i,A,64,.5),(Ie.url?[X("Scannez,"),X("et entrez dans"),X("ma constellation.")]:[X("Scannez,"),X("je passe dans"),X("vos contacts.")]).forEach((u,D)=>aa(i,u,A,172+D*38,Y0(500,31),"#eef2ff",3)),[[Ie.phone,600,"#eef2ff"],[Ie.email,400,"#cdd6f2"],[$8(Ie.linkedin),400,"#cdd6f2"],[$8(Ie.github),400,"#cdd6f2"],[X`${Ie.city}, Maroc`,400,"#a8c0ff"]].forEach(([u,D,x],m)=>{let b=18.5;do b-=.5,i.font=Ao(D,b);while(i.measureText(u).width>t-A-50);aa(i,u,A,358+m*31,i.font,x)})}var Hw=()=>Promise.all([document.fonts.load(Y0(500,60),"Khezami"),document.fonts.load(Ao(400,20),"Khezami"),document.fonts.load(Ao(600,20),"Khezami"),L0()]);function nB(i,e=2,t=oa,n=0,s={}){let r=document.createElement("canvas");r.width=Math.round((t[0]+n*2)*e),r.height=Math.round((t[1]+n*2)*e);let a=r.getContext("2d");return a.setTransform(e,0,0,e,n*e,n*e),i(a,{b:n,fine:!0,...s}),r}function dl(i=480){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i/320;return t.scale(n,n),ul(t,320,320,0,60),fa(t,190,150,220,"70,100,255",.35),aB(t,172,24,1.02,{fine:!0,box:[0,0,320,320],cut:280}),e}function fB({$:i,h:e,sound:t,calm:n,phone:s,clear:r,after:a,setWorld:o,toast:f}){let c=i("carte"),h=e("canvas"),l=e("canvas"),d=()=>e("i",{className:"shine"}),B=e("div",{className:"slab"},e("div",{className:"side"},h,d()),e("div",{className:"side verso"},l,d())),p=e("div",{className:"stage"},B),g=O0(c,{after:a,setWorld:o}),A=(se,ue,Xe="ghosted")=>e("button",{type:"button",className:Xe,textContent:se,onclick:ue}),u=A(X("Retour \xE0 la constellation"),()=>ge(),"link shut"),D=(se,ue)=>{let Xe=URL.createObjectURL(se);e("a",{href:Xe,download:ue}).click(),setTimeout(()=>URL.revokeObjectURL(Xe),4e3)},x=A(X("Retourner la carte"),()=>ee()),m=e("p",{className:"sr"});m.setAttribute("role","status"),p.setAttribute("role","img"),c.append(e("h2",{textContent:X("Ma carte de visite")}),p,e("div",{className:"actions"},A(X("Ajouter \xE0 vos contacts"),()=>{let se=dl().toDataURL("image/jpeg",.88).split(",")[1];D(new Blob([sB(se)],{type:"text/vcard;charset=utf-8"}),"mohammed-khezami.vcf"),f(X("Fiche de contact enregistr\xE9e")),t.ping(5,.12)},"cta"),x,A(X("Enregistrer en image"),()=>{(w%360?nB(tB,2.4):nB(eB,2.4)).toBlob(se=>D(se,`carte-khezami-${w%360?"verso":"recto"}.png`),"image/png"),f(X("Carte enregistr\xE9e en image"))})),u,m);let b=0,w=0,P=0,E=0,M=0,T=0,L=0,H=0,N=null,S=0,V=0,K=null,O=0,oe=-9,z=()=>{let se=w%360?X`Verso : QR code et coordonnées. ${Ie.phone}, ${Ie.email}`:X`Recto : portrait en étoiles, ${Ie.person}, ingénieur full-stack Java, Spring Boot et Angular`;p.setAttribute("aria-label",se),m.textContent=se};function ee(se=1){w+=180*se,t.whoosh(.9),a(.25,()=>t.ping(4,.1)),n&&(b=w),z()}async function ce(){g.on||(r(),w=b=P=E=0,H=n?99:0,await Hw(),Le(),g.open(x),z(),t.whoosh(2))}function ge(){g.close()}function Le(){let se=Math.min(innerWidth-32,760,(innerHeight-(s()?330:260))*1.545),ue=se/oa[0]*Math.min(2,devicePixelRatio||1);p.style.width=`${se}px`;for(let He of[h,l])He.width=oa[0]*ue,He.height=oa[1]*ue;K=h.getContext("2d",{alpha:!1}),K.setTransform(ue,0,0,ue,0,0);let Xe=l.getContext("2d",{alpha:!1});Xe.setTransform(ue,0,0,ue,0,0),tB(Xe)}p.onpointerdown=se=>{p.setPointerCapture(se.pointerId),N=se.clientX,S=V=0},c.onpointermove=se=>{if(N!==null){let Xe=se.clientX-N;S+=Math.abs(Xe),V=Xe,b+=Xe*.45,N=se.clientX;return}if(se.pointerType!=="mouse")return;let ue=p.getBoundingClientRect();M=Math.max(-1,Math.min(1,(se.clientX-ue.left)/ue.width*2-1)),T=Math.max(-1,Math.min(1,(se.clientY-ue.top)/ue.height*2-1)),oe=L},p.onpointerup=p.onpointercancel=se=>{if(N===null)return;if(N=null,S<6){se.type==="pointerup"&&ee();return}let ue=Math.round((b+V*4)/180)*180;ue!==w&&(w=ue,t.whoosh(.8),z())},addEventListener("deviceorientation",se=>{!g.on||n||se.gamma==null||!s()||(M=Math.max(-1,Math.min(1,se.gamma/28)),T=Math.max(-1,Math.min(1,(se.beta-45)/30)),oe=L)}),c.addEventListener("keydown",se=>{se.stopPropagation(),se.key==="Escape"?ge():(se.key==="ArrowLeft"||se.key==="ArrowRight")&&(se.preventDefault(),ee(se.key==="ArrowLeft"?-1:1))}),addEventListener("resize",()=>g.on&&Le());function te(se){if(!g.on&&c.hidden||!K)return;L+=se,H+=se;let ue=1-Math.exp(-se*6);(L-oe>4||!1)&&!n&&(M=Math.sin(L*.6)*.55,T=Math.sin(L*.43)*.35),n&&(M=T=0),P+=(M-P)*ue,E+=(T-E)*ue,N===null&&(b+=(w-b)*(1-Math.exp(-se*5))),B.style.transform=`rotateX(${(-E*9).toFixed(2)}deg) rotateY(${(b+P*13).toFixed(2)}deg)`,B.style.setProperty("--x",`${50+P*50}%`),B.style.setProperty("--y",`${50+E*50}%`),Math.cos((b+P*13)*Math.PI/180)>0&&(H<2.6||(O=(O+1)%2)===0||!n)&&eB(K,{t:iB(H/2.2),T:n?0:L,yaw:P*.34,pitch:E*.16,step:s()?2:1})}return{show:ce,hide:ge,frame:te,get on(){return g.on}}}var cB="./fichiers/elisyan-TOVGE3YN.webp";var hB="./fichiers/safimarket-EJO5VXQ4.webp";var lB="./fichiers/ase-CKLJ3JWB.webp";var uB="./fichiers/adria-3C5CX2HO.webp";var dB="./fichiers/coverspace-XBLEWFPN.webp";var AB="./fichiers/portfolio-DBYP3DO7.webp";var pB="./fichiers/portfolio2-42SPMWIU.webp";var po="./fichiers/cv-LWSVGJDR.pdf";var BB={elisyan:cB,safimarket:hB,ase:lB,adria:uB,coverspace:dB,portfolio:AB,portfolio2:pB};var ae=i=>document.getElementById(i),Bn=ae("app"),on=ae("panel"),ca=ae("caption"),Ot=ae("q"),Es=matchMedia("(prefers-reduced-motion: reduce)").matches,Gn=()=>innerWidth<=700,St=Object.fromEntries(On.map(i=>[i.id,i])),Bl=i=>On.filter(e=>e.parent===i),le=(i,e={},...t)=>{let n=Object.assign(document.createElement(i),e);return n.append(...t.flat().filter(s=>s!=null&&s!==!1)),n},yB="khezami",$t={seen:!1,stories:[],ideas:[],mood:"",name:"",who:""};try{$t={...$t,...JSON.parse(localStorage.getItem(yB)||"{}")}}catch{}var vo=()=>{try{localStorage.setItem(yB,JSON.stringify($t))}catch{}};if(rn){document.documentElement.lang="en",document.title=`${Ie.person}, full-stack engineer, Java / Angular`;for(let[i,e]of[["en",(t,n)=>{t.textContent=n}],["en-label",(t,n)=>t.setAttribute("aria-label",n)],["en-placeholder",(t,n)=>{t.placeholder=n}]])document.querySelectorAll(`[data-${i}]`).forEach(t=>e(t,t.getAttribute(`data-${i}`)))}document.querySelectorAll("[data-lang]").forEach(i=>{i.textContent=rn?"Fran\xE7ais":"English",i.dataset.short=rn?"FR":"EN",i.lang=rn?"fr":"en",i.onclick=()=>{gt==="live"&&($t.seen=!0,vo()),c8(rn?"fr":"en")}});ae("brand").insertAdjacentHTML("afterbegin",Ud());ae("brand-name").textContent=Ie.brand;ae("h1").textContent=`${Ie.person}, ${Ie.role[0].toLowerCase()+Ie.role.slice(1)}`;ae("g-first").textContent=Ie.first;ae("g-last").textContent=Ie.last;ae("g-lede").textContent=Ie.lede;ae("g-enter").textContent=Ie.enter;ae("quiet").textContent=Ie.enterQuiet;var gB=(i,e)=>le("a",{href:e,target:"_blank",rel:"noopener"},i),FB=()=>Ji.licence?[X("Musique :")," ",gB(Ji.titre,Ji.page),", ",Ji.auteur," (",gB(Ji.licence,Ji.texte),X(", extraits"),")."]:[X(Ji.originale?"Musique originale :":"Musique :"),` ${Ji.titre}.`];ae("g-note").append(...[Ie.note,Ie.narrate&&X("Voix off de synth\xE8se.")].filter(Boolean).flatMap(i=>[i," "]),...FB());ae("credit").append(...FB());ae("mail").textContent=Ie.email;ae("mail").href=`mailto:${Ie.email}`;var MB=typeof po=="string"?po:URL.createObjectURL(new Blob([po],{type:"application/pdf"})),sr=(i,e,t="")=>le("a",{href:i,textContent:e,className:t,target:"_blank",rel:"noopener"}),LB=(i,e="")=>le("a",{href:MB,download:"CV-KHEZAMI-Mohammed.pdf",textContent:i,className:e});ae("foot-links").append(LB("CV"),sr(Ie.linkedin,"LinkedIn"),sr(Ie.github,"GitHub"));ae("cv-top").href=MB;ae("contact-btn").onclick=()=>{en(!1),An("you")};ae("play-btn").dataset.short=X("Jouer");ae("replay").dataset.short=X("Le film");ae("find-kbd").textContent=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent)?"\u2318K":"Ctrl K";var yw=new Intl.DateTimeFormat(Pi,{hour:"2-digit",minute:"2-digit",timeZone:Ie.zone}),NB=()=>{ae("foot-place").textContent=`${Ie.city}, ${yw.format(new Date)}`};NB();setInterval(NB,15e3);Ot.placeholder=k0[0];var k=null;try{k=new Q0(ae("gl"),On,{small:Math.min(innerWidth,innerHeight)<600,calm:Es})}catch(i){console.warn("WebGL indisponible",i)}var tc=new Map;for(let i of On){let e=le("span",{className:i.heart?"heart":i.you?"you":Di.includes(i.id)?"story":""},i.label);i.heart&&e.append(le("small",{ariaHidden:"true"},X("Ing\xE9nieur full-stack"),le("br"),X("Java, Spring Boot, Angular et React"))),ae("labels").append(e),tc.set(i.id,e)}var Fw=(k?.towns||[]).map(i=>{let e=le("span",{className:"town",textContent:X(i.name)});return ae("labels").append(e),[i,e]}),gt="gate",dn=ao.find(i=>i.id===$t.who)||null,Ht=null,Je=null,_t=0,ha=[],fn=null;var vs=0,It=(i,e)=>{let t={at:_t+i,fn:e};return ha.push(t),t},bi=i=>{ha=ha.filter(e=>e!==i)},lt=(i,e)=>Bn.classList.toggle(i,e),Al=null;function ws(i,{hold:e=0,voice:t=!0,onLength:n}={}){if(bi(Al),ca.className="caption",!i){ca.classList.add("out"),Al=It(.45,()=>{ca.textContent=""});return}ca.textContent=i,ca.offsetWidth,ca.classList.add("in"),t&&Ie.narrate&&ze.say(i,n),e&&(Al=It(e,()=>ws("")))}function wo(i,{each:e,done:t}){let n={stop(){n.dead=!0,bi(n.t),ze.hush()}},s=0,r=()=>{if(n.dead)return;if(s>=i.length){fn=null,ws(""),t?.();return}let a=typeof i[s]=="string"?{text:i[s]}:i[s],o=s,f=a.scene?ze.hold(a.scene):0;if(f){n.t=It(f,r);return}e?.(a,s),s++;let c=()=>{let h=_t;n.t=It(Math.max(2.6,1.5+a.text.length*.06),r),ws(a.text,{onLength:l=>{n.dead||s!==o+1||(bi(n.t),n.t=It(Math.max(.3,l+.6-(_t-h)),r))}})};a.avant&&ze.on?(ws(""),n.t=It(a.avant,c),It(Math.max(0,a.avant-.8),()=>{n.dead||ze.lean()})):c()};return fn=n,r(),n}var Do=()=>innerWidth/innerHeight<.9?[0,.13]:[-.17,0],PB={logo:.82,portrait:0,terre:0,systems:.45,wide:.62,you:.62,live:1},Mw={logo(){k.stage(0,1),k.fly(k.pose("logo"),6,!0)},portrait(){k.stage(1,3.2),k.fly(k.pose("portrait"),4),k.coreGoal=0,ze.whoosh(2.6)},portrait2(){k.fly(k.pose("portrait2"),5,!0)},terre(){k.stage(2,3),k.fly(k.pose("terre"),4.6),ze.whoosh(2.6)},terre2(){k.fly(k.pose("terre2"),5.5,!0)},systems(){k.stage(3,3),k.worldGoal=1,k.focus("fastloan"),k.fly({...k.nodePose(k.byId.fastloan,...Do()),dist:4.6},3.2),ze.whoosh(3)},wide(){k.focus(null),k.fly(k.pose("wide"),4.4),ze.whoosh(3)},you(){k.youGoal=1,k.focus("you"),k.fly({...k.nodePose(k.byId.you,...Do()),dist:7.5},3.6),ze.ping(4,.2)},live(){k.focus(null),k.fly(k.pose("live"),2.8)}};function Lw(i){let e={terre:"systems",you:"live"}[_r[i].scene];if(!e)return;let t=_r.slice(i,_r.findIndex(n=>n.scene===e));ze.aim(e,t.map(n=>n.text),.5+t.reduce((n,s)=>n+(s.avant||0),0))}function wl(i){if(gt="intro",nc(i),yn(),Je?.toggle(!1),Kn(!0),en(!1),Qn(!1),vn(),lt("gated",!1),lt("intro",!0),ae("gate").classList.add("leaving"),It(1.5,()=>{ae("gate").hidden=!0}),!k)return la();k.focus(null),k.worldGoal=0,k.youGoal=0,k.coreGoal=0,k.pu.uStage.value>2.9&&(k.world=k.you=0,k.pu.uStage.value=0,k.cam={...k.cam,...k.pose("gate")}),ae("skip").hidden=!1,ze.ping(0,.2),wo(_r,{each:(e,t)=>{ze.scene(e.scene),Mw[e.scene]?.(),e.scene in PB&&(k.space.dawnGoal=PB[e.scene]),Lw(t)},done:()=>la()})}function la(i){if(gt="live",fn?.stop(),fn=null,ws(""),ze.scene(i||!k?"ciel":"live"),It(5,()=>{gt==="live"&&!fn&&ze.scene("ciel")}),lt("gated",!1),lt("intro",!1),ae("skip").hidden=!0,ae("gate").classList.add("leaving"),It(1.5,()=>{ae("gate").hidden=!0}),$t.seen=!0,vo(),vs=_t+5,!k){lt("flat",!0),en(!0);return}k.worldGoal=k.youGoal=1,k.coreGoal=0,k.space.dawnGoal=1,k.pu.uStage.value<3&&k.stage(3,i?1.8:2.4),k.fly(k.pose("live"),i?2.6:3)}var yn=()=>{fn?.stop(),fn=null,ws(""),lt("telling",!1),lt("touring",!1),ae("skip").hidden=!0,zB(null),Je?.quit(),k&&(k.hushed=!1,k.pu.uTale.value&&k.unwrite()),ze.scene("ciel")};function nc(i){ze.set(i),ae("sound").setAttribute("aria-pressed",i)}function SB(i,e){let t=le("button",{type:"button",className:"look",onclick:()=>{ae("zoom").replaceChildren(i.cloneNode(!0)),ae("zoom").hidden=!1,ae("zoom").focus(),lt("zoomed",!0),ae("zoom").back=t}},i);return t.setAttribute("aria-label",X`Agrandir : ${e}`),t}var Nw=()=>{let i=dl(800);return i.setAttribute("role","img"),i.setAttribute("aria-label",X("Portrait en \xE9toiles de Mohammed Khezami")),i},Sw=(i,e)=>le("img",{src:BB[i],alt:e,width:800,height:500,decoding:"async"});function Cw(i){let[e,t]=M8[i],n=document.createElement("template");return n.innerHTML=t,le("figure",{className:"schema"},SB(n.content.firstChild,e),le("figcaption",{textContent:e}))}var CB=()=>{ae("zoom").hidden=!0,lt("zoomed",!1),ae("zoom").back?.focus()};function Iw(){let i=le("form",{className:"form"}),e=(c,h)=>(h.placeholder=" ",le("label",{className:"float"},h,le("span",{textContent:c}))),t=le("input",{name:"name",required:!0,autocomplete:"name"}),n=le("input",{name:"email",type:"email",required:!0,autocomplete:"email"}),s=le("textarea",{name:"message",rows:4,required:!0}),r=le("p",{className:"status"});r.setAttribute("role","status");let a=le("input",{type:"checkbox",name:"botcheck",tabIndex:-1,className:"trap"});a.setAttribute("aria-hidden","true");let o=le("button",{className:"cta",textContent:X("Envoyer le message")});i.append(e(X("Votre nom"),t),e(X("Votre email"),n),e(X("Votre message"),s),a,o,r,le("p",{className:"note",textContent:X("Votre message passe par Web3Forms, uniquement pour me parvenir.")}));let f=()=>{r.className="status bad",r.replaceChildren(X("L\u2019envoi n\u2019a pas abouti. R\xE9essayez dans un instant, ou \xE9crivez-moi directement : "),le("a",{href:`mailto:${Ie.email}`,textContent:Ie.email}))};return i.onsubmit=async c=>{if(c.preventDefault(),o.disabled)return;if(!Ie.formKey)return console.warn("formKey manquante dans src/content.js"),f();o.disabled=!0,o.textContent=X("Envoi en cours\u2026"),r.className="status",r.textContent="";let h=()=>{let l=t.value.trim().split(/\s+/)[0],d=le("div",{className:"sent"},le("i",{innerHTML:'<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" pathLength="1"/><path d="M11 18.5l5 5 9.5-10" pathLength="1"/></svg>'}),le("div",{},le("b",{textContent:X`Merci ${l}, votre message est bien parti.`}),le("p",{textContent:X("Je vous r\xE9ponds au plus vite, \xE0 l\u2019adresse que vous avez donn\xE9e.")})));d.setAttribute("role","status"),i.replaceWith(d)};if(a.checked)return h();try{let l=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:Ie.formKey,subject:`Portfolio : nouveau message de ${t.value.trim()}`,from_name:"mohammedkhezami.com",name:t.value.trim(),email:n.value.trim(),message:s.value.trim()})}),d=await l.json().catch(()=>({}));if(!l.ok||!d.success)throw new Error(d.message||l.status);h(),ze.ping(4,.16)}catch(l){console.warn("envoi du formulaire",l),f(),o.disabled=!1,o.textContent=X("Envoyer le message")}},i}var Qw=i=>le("ul",{className:"chips-list"},i.map(e=>le("li",{textContent:e}))),DB=i=>le("ul",{className:"rows"},i.map(e=>le("li",{},le("button",{type:"button",onclick:()=>An(e.id)},le("b",{textContent:e.title}),le("span",{className:"note",textContent:e.note||e.facts?.[0][1]})))));function mB(i,e){let t=le("div",{className:"block"},le("h3",{textContent:i.h}));return i.points&&t.append(le("ul",{className:"points"},i.points.map(n=>le("li",{textContent:n})))),i.text&&t.append(le("p",{className:"more",textContent:i.text})),i.chips&&t.append(Qw(i.chips)),i.timeline&&t.append(le("ol",{className:"timeline"},i.timeline.map(([n,s,r])=>le("li",{},le("span",{className:"when",textContent:n}),le("b",{textContent:s}),le("span",{textContent:r}))))),i.list&&t.append(DB(i.list.map(n=>St[n]))),i.children&&t.append(DB(Bl(e.id))),i.quotes&&t.append(le("ul",{className:"quotes"},Bl(e.id).map(n=>le("li",{},le("button",{type:"button",onclick:()=>An(n.id)},le("q",{textContent:n.quote}),le("span",{className:"by",textContent:n.by})))))),t}function IB(i){let e=[],t=dn?.first&&i.blocks?.find(o=>o.h===dn.first);if(i.quote)e.push(le("p",{className:"said",textContent:X`« ${i.full} »`}),le("p",{className:"who-said",textContent:i.by}));else{e.push(le("h2",{textContent:i.title}),le("p",{className:"words",textContent:i.words})),i.figures&&e.push(le("dl",{className:"figures"},i.figures.map(([f,c])=>le("div",{},le("dt",{textContent:c}),le("dd",{textContent:f})))));let o=[];i.heart&&o.push(le("button",{className:"cta",type:"button",textContent:X("Me contacter"),onclick:()=>An("you")})),i.story&&o.push(le("button",{className:"cta",type:"button",textContent:$t.stories.includes(i.id)?X("R\xE9\xE9couter l\u2019histoire"):X("\xC9couter l\u2019histoire"),onclick:()=>VB(i.id)})),(i.you||i.cv)&&o.push(le("button",{type:"button",className:"ghosted",textContent:X("Ma carte de visite"),onclick:()=>wi.show()})),(i.cv||i.you&&dn?.id==="recrute")&&o.push(LB(X("T\xE9l\xE9charger le CV"),"ghosted")),i.url&&o.push(sr(i.url[0],i.url[1],"ghosted")),i.project&&o.push(le("button",{className:"ghosted",type:"button",textContent:X("Poser une question"),onclick:()=>Ow(i)})),Bn.classList.contains("exploring")&&k&&o.push(le("button",{className:"ghosted",type:"button",textContent:X("Y aller"),onclick:()=>en(!1)})),o.length&&e.push(le("div",{className:"actions"},o)),t&&e.push(mB(t,i)),i.project&&e.push(S8(i.id,{h:le,calm:Es,ping:f=>ze.ping(f,.12),sky:(f,c)=>k?.fl?.event(f,c)})),i.image&&e.push(le("div",{className:"shot"},SB(Sw(i.image,X`Capture d’écran : ${i.title}`),i.title))),i.schema&&e.push(Cw(i.schema)),i.form&&e.push(Iw()),i.contact&&e.push(le("dl",{className:"facts"},[["Email",le("a",{href:`mailto:${Ie.email}`,textContent:Ie.email})],[X("T\xE9l\xE9phone"),le("a",{href:`tel:${Ie.phone.replace(/ /g,"")}`,textContent:Ie.phone})],[X("Ailleurs"),le("span",{},sr(Ie.linkedin,"LinkedIn"),X(" et "),sr(Ie.github,"GitHub"))]].map(([f,c])=>le("div",{},le("dt",{textContent:f}),le("dd",{},c))))),i.facts&&e.push(le("dl",{className:"facts"},i.facts.map(([f,c])=>le("div",{},le("dt",{textContent:f}),le("dd",{textContent:c})))))}for(let o of i.blocks||[])o!==t&&e.push(mB(o,i));i.photo&&!k&&e.push(le("div",{className:"photo"},Nw())),i.links&&e.push(le("div",{className:"block"},le("h3",{textContent:X("Ailleurs")}),le("div",{className:"wired"},sr(Ie.linkedin,"LinkedIn"),sr(Ie.github,"GitHub"))));let n=[i.parent,...Bl(i.id).filter(o=>o.pos).map(o=>o.id)].filter(Boolean);n.length&&e.push(le("div",{className:"block"},le("h3",{textContent:X("\xC9toiles voisines")}),le("div",{className:"wired"},n.map(o=>le("button",{type:"button",textContent:St[o].label,onclick:()=>An(o)})))));let s=dn?dn.near:J0,r=s.indexOf(i.id),a=r>=0&&St[s[r+1]];a&&e.push(le("button",{type:"button",className:"next",onclick:()=>An(a.id)},le("small",{textContent:i.project&&a.project?X("Projet suivant"):X("Ensuite")}),le("b",{textContent:a.title||a.label}),le("i",{innerHTML:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>'}))),e.forEach((o,f)=>o.style.setProperty("--i",Math.min(f,6))),on.replaceChildren(...e),on.scrollTop=0,on.setAttribute("aria-label",i.title||i.by)}function bl(){let i=on.scrollHeight-on.clientHeight;lt("long",!on.hidden&&i>80),ae("read").style.setProperty("--p",i>0?(on.scrollTop/i).toFixed(3):0)}on.addEventListener("scroll",bl,{passive:!0});function _0(){return Gn()?[0,.26]:[-Math.min(544,innerWidth*.46)/2/innerWidth,0]}var HB=0;function xl(i,e){let t=k.voyage(i,e?3:[4.2,3.6,3.2][HB]??2.9,n=>ze.land(n));t?(e||HB++,ze.depart(t)):ze.whoosh(1.6)}var $0=new Set;function An(i,{quiet:e,keepScript:t}={}){if(gt==="gate")return;t||yn();let n=St[i];Ht=i,vn(),Qn(!1),Je?.toggle(!1),k&&(k.skyOpen=!1),_i(null),IB(n),El(gl(n)),on.hidden=!0,on.offsetWidth,on.hidden=!1,lt("open",!0),ae("back").hidden=!1,requestAnimationFrame(bl),k&&(k.focus(i),xl(k.nodePose(k.byId[i],..._0()))),e||ze.ping(On.indexOf(St[i])%8),!e&&!t&&n.voice&&Ie.narrate&&!$0.has(i)&&($0.add(i),It(.5,()=>{Ht===i&&!fn&&ze.say(n.voice)})),ic()}function Uw(){yn(),Je.toggle(!1),en(!1),Qn(!1),vn(),Ht="sky";let i=Je.skyPanel();i.forEach((e,t)=>e.style.setProperty("--i",Math.min(t,6))),on.replaceChildren(...i),on.scrollTop=0,on.setAttribute("aria-label",Je.sky.name),on.hidden=!0,on.offsetWidth,on.hidden=!1,lt("open",!0),ae("back").hidden=!1,requestAnimationFrame(bl),k.focus(null),k.skyOpen=!0,xl(k.skyPose(..._0())),ic(),El("")}var gl=i=>Yn(i.nom||i.label).replace(/[^a-z0-9]+/g,"-");function El(i){try{history.replaceState(null,"",i?`#${i}`:location.pathname+location.search)}catch{}}function QB(){let i="";try{i=decodeURIComponent(location.hash.slice(1))}catch{}if(i.startsWith("ciel=")&&Je)return()=>Je.makeSky(i.slice(5,29),{visit:!0});if(i==="vrai-ciel")return()=>vi.show();if(i==="carte")return()=>wi.show();let e=i&&ao.find(n=>gl(n)===i);if(e)return()=>mo(e);let t=i&&On.find(n=>gl(n)===i);return t?()=>An(t.id):null}function Kn(i){!Ht&&on.hidden||(fn||ze.hush(),Ht=null,on.hidden=!0,lt("open",!1),ae("back").hidden=!0,ic(),El(""),k&&(k.focus(null),k.skyOpen=!1,i||xl(k.pose("live"),!0)))}var Pl=new Map;for(let i of T8){let e=t=>{let n=le("button",{type:"button",textContent:St[t].label,onclick:()=>{An(t),Gn()&&en(!1)}});return Pl.set(t,n),n};ae("thread").append(le("div",{className:"item"},le("i"),i.items?le("details",{open:!0},le("summary",{textContent:i.label}),le("div",{},i.items.map(e))):e(i.id)))}function ic(){Pl.forEach((i,e)=>{let t=e===Ht||e===St[Ht]?.parent&&!Pl.has(Ht);i.classList.toggle("on",t),t?i.setAttribute("aria-current","true"):i.removeAttribute("aria-current")}),document.querySelectorAll(".item").forEach(i=>i.classList.toggle("on",!!i.querySelector("button.on"))),Fl()}function en(i){if(i===Bn.classList.contains("exploring"))return;lt("exploring",i);let e=ae("explore-btn");e.setAttribute("aria-expanded",i),e.textContent=i?X("Fermer"):X("Menu"),i?(yn(),vn(),Je?.toggle(!1),Gn()||An(St[Ht]?Ht:"heart",{quiet:!0})):St[Ht]?IB(St[Ht]):k||lt("exploring",!0)}var zw='<svg width="12" height="13" viewBox="0 0 12 13"><path d="M2.6 5.2V3.6a3.4 3.4 0 016.8 0v1.6h.5c.6 0 1.1.5 1.1 1.1v5.1c0 .6-.5 1.1-1.1 1.1H2.1c-.6 0-1.1-.5-1.1-1.1V6.3c0-.6.5-1.1 1.1-1.1zm1.5 0h3.8V3.6a1.9 1.9 0 00-3.8 0z"/></svg>',Vw='<svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 0l1.7 5.3L14 7 8.7 8.7 7 14 5.3 8.7 0 7l5.3-1.7z"/></svg>',Bo=()=>Di.every(i=>$t.stories.includes(i));function UB(){ze.stars(Di.map((r,a)=>$t.stories.includes(r)?a:-1).filter(r=>r>=0));let i=ae("lights");i.replaceChildren(...Di.map(r=>{let a=$t.stories.includes(r),o=le("button",{type:"button",className:a?"on":"",onclick:()=>VB(r)});return o.dataset.id=r,o.setAttribute("aria-label",X`${St[r].label} : histoire ${a?X("vue"):X("\xE0 d\xE9couvrir")}`),o.title=St[r].label,o}));let e=le("button",{type:"button",className:`secret${Bo()?" open":""}`,innerHTML:Bo()?Vw:zw,onclick:()=>Bo()?kw():(e.classList.remove("no"),e.offsetWidth,e.classList.add("no"),sc(X("\xC9coutez les six histoires pour ouvrir celle-ci")))});e.setAttribute("aria-label",Bo()?X("Histoire secr\xE8te"):X("Histoire secr\xE8te, verrouill\xE9e"));let t=$t.stories.filter(r=>Di.includes(r)).length,n=t>1?"s":"",s=X`${t} histoire${n} écoutée${n} sur ${Di.length}`;i.append(e,le("small",{title:s,ariaHidden:"true",textContent:`${t}/${Di.length}`}),le("span",{className:"sr",textContent:s}));for(let r of Di)tc.get(r)?.classList.toggle("seen",$t.stories.includes(r))}var zB=i=>document.querySelectorAll(".lights button").forEach(e=>e.classList.toggle("now",!!i&&e.dataset.id===i)),vB;function sc(i){ae("toast").textContent=i,ae("toast").classList.add("on"),bi(vB),vB=It(3.2,()=>ae("toast").classList.remove("on"))}function VB(i){if(gt!=="live")return;yn(),Kn(!0),en(!1),Qn(!1),vn(),lt("telling",!0),zB(i),ae("skip").textContent=X("Arr\xEAter l\u2019histoire"),ae("skip").hidden=!1;let e=k?.byId.heart,t=e&&V8(i);ze.scene("histoire"),e&&(k.focus("heart"),k.hushed=!0,ze.whoosh(2)),wo(St[i].story,{each:(n,s)=>{if(ze.ping(s*2),!e)return;let r=k.nodePose(e,...Do()),a=s%3;k.fly({...r,y:r.y+(k.tall?0:.1),dist:r.dist*[1.06,.94,1][a],yaw:[.12,-.16,.06][a],pitch:[.04,.1,.02][a]},a?3.6:2.6,a===1),a===1?(k.tale(t),ze.whoosh(2.4)):a===2&&(k.unwrite(),ze.whoosh(2))},done:()=>{let n=!$t.stories.includes(i);n&&($t.stories.push(i),vo()),lt("telling",!1),ze.scene("ciel"),k&&(k.hushed=!1),ae("skip").hidden=!0,UB(),ze.ping(7,.2),n&&sc(Bo()?X("Les six \xE9toiles brillent : la derni\xE8re histoire est ouverte"):X("Une \xE9toile de plus")),An(i,{quiet:!0})}})}function kw(){yn(),Kn(!0),Qn(!1),vn(),lt("telling",!0),ae("skip").textContent=X("Arr\xEAter l\u2019histoire"),ae("skip").hidden=!1,ze.scene("secret"),k&&(k.focus("heart"),ze.whoosh(3)),wo(y8,{each:(i,e)=>{k&&k.fly({...k.nodePose(k.byId.heart,...Do()),dist:[5.4,12,4.6][e],yaw:[.5,-.5,.1][e]},4.2),ze.ping(e*2+1,.2)},done:()=>{lt("telling",!1),ze.scene("ciel"),ae("skip").hidden=!0,k&&(k.focus(null),k.fly(k.pose("live"),2.6))}})}function kB(){let i=(e,t,n="chip")=>le("button",{type:"button",className:n,textContent:e,onclick:t});ae("who").replaceChildren(...dn?[i(X("Commencer ma visite"),Xl),i(X("Voir tout le ciel"),()=>mo(null),"chip soft")]:ao.map(e=>i(e.label,()=>mo(e)))),ae("who-ask").textContent=dn?dn.title:X("Pourquoi \xEAtes-vous l\xE0 ?"),ae("tour").hidden=!!dn}function mo(i,e){if(dn=i,$t.who=i?.id||"",vo(),kB(),!!k&&(k.arrange(i?.near||null,e),!e)){if(yn(),Kn(!0),en(!1),Qn(!1),vn(),ze.whoosh(2.4),!i){k.fly(k.pose("live"),2.6);return}lt("telling",!0),k.focus("heart"),k.hushed=!0,ae("skip").textContent=X("Passer"),ae("skip").hidden=!1,wo([i.hello],{each:()=>{k.fly({...k.nodePose(k.byId.heart,...Do()),yaw:.1,pitch:.03},2.6),ze.ping(2)},done:()=>{lt("telling",!1),ae("skip").hidden=!0,k.hushed=!1,k.focus(null),k.fly(k.pose("live"),3),ze.whoosh(2.4),i.near.forEach((t,n)=>It(.9+n*.22,()=>ze.ping(n,.1)))}})}}function Xl(){if(gt!=="live")return;yn(),en(!1),Qn(!1),lt("touring",!0),vn(),ze.scene("visite"),ae("skip").textContent=X("Arr\xEAter la visite"),ae("skip").hidden=!1;let i=dn?dn.near:J0,e=dn&&{text:dn.end,id:i.at(-1)==="you"?null:"you"};wo([...i.map(t=>({text:St[t].voice,id:t})),...e?[e]:[]],{each:t=>{t.id&&An(t.id,{keepScript:!0})},done:()=>{lt("touring",!1),ze.scene("ciel"),ae("skip").hidden=!0,i.forEach(t=>$0.add(t))}})}var Yn=i=>i.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),Jw=[],Zw=new Set("avec alors aussi avoir bien cela cette comment combien dans demain depuis dire elle encore entre est-ce etes etre etait faire fait faut font hier jour leur mais merci moins moment nous parle parler pour pourquoi peux peut plus quand quel quelle quelles quels quoi sans sont suis tous tout toute tres veux vous votre chez donc ceux celle avez avais aimes aime chose temps about what which when where your have does with that this they them from tell show know more want would could should like just some there here been were will into then than how the and you are can for".split(" "));async function jw(i){let e=` ${Yn(i)} `;if(/prix|tarif|cout|budget|devis|salaire|pretention|tjm|dispo|preavis|price|rate\b|cost|salary|quote|available|notice period/.test(e))return{text:_s.price,node:"you"};if(/secteur|domaine|opportunit|assurance|sante|hopital|logistique|industrie|energie|telecom|startup|autre (metier|chose)|mission|freelance|ouvert|industr(y|ies)|sector|opportunit|insurance|health|logistics|open to|other field/.test(e))return{text:_s.open,node:"you"};if(/ ou (habit|vis|es tu|est il|se trouve|travaill)|ville|localis|casablanca|maroc|morocco|where (are|do|is)|located|based|which city/.test(e))return{text:_s.where,node:"heart"};let t=null,n=0;for(let r of On)for(let a of r.keys||[]){let o=Yn(a);(o.length<4?e.includes(` ${o} `):e.includes(o))&&o.length>n&&(t=r,n=o.length)}if(t)return{text:t.voice||t.words,node:t.id};if(/bonjour|salut|hello|coucou|bonsoir|\bhi\b|good (morning|evening)/.test(e))return{text:_s.hello};let s=[...new Set(e.match(/[a-z0-9+#]{4,}/g)||[])].filter(r=>!Zw.has(r));for(let r of On){let a=r.corpus||=` ${Yn(JSON.stringify([r.title,r.words,r.facts,r.figures,r.blocks,r.by,r.full])).replace(/[^a-z0-9+#]+/g," ")} `,o=s.filter(f=>a.includes(` ${f} `)).length;o>n&&(t=r,n=o)}return t?{text:t.voice||t.words||_s.where,node:t.id}:{text:_s.fallback,node:"you"}}function wB(i,e){Jw.push(e),ae("log-list").append(le("li",{className:e,textContent:i})),ae("log-btn").hidden=!1}function Qn(i){if(ae("log").hidden=!i,lt("logging",i),ae("log-btn").setAttribute("aria-expanded",i),i){let e=ae("log").firstElementChild;e.scrollTop=e.scrollHeight}}async function JB(i){if(/vrai ciel|ciel d[eu] ?(casa|rabat|safi|ce soir|maroc)|quelles? (etoiles?|planetes?|constellations?)|ou est la lune|real sky|which (stars|planets|constellations)|where is the moon/.test(Yn(i)))return vi.show();if(/\b(carte|business card)\b/.test(Yn(i)))return wi.show();if(Je?.command(i))return;let e=ao.find(n=>Yn(i).includes(Yn(n.label)));if(e)return mo(e);yn(),Gn()&&en(!1),ae("heard").textContent=X`« ${i} »`,lt("talking",!0),wB(i,"visitor");let t=await jw(i);It(.7,()=>{wB(t.text,"site");let n=!ae("log").hidden;t.node&&$0.add(t.node),t.node&&!n&&An(t.node),ws(t.text,{hold:2.5+t.text.length*.07}),It(3+t.text.length*.07,()=>{ae("heard").textContent="",lt("talking",!1)})})}function Ow(i){Bn.classList.contains("exploring")&&en(!1),Ot.value="",Ot.placeholder=X`Une question sur « ${i.title} » ?`,ZB=_t+20,Ot.focus()}var ZB=0,bB=0,xB=6;Ot.oninput=()=>ae("ask").classList.toggle("ready",!!Ot.value.trim());ae("ask").onsubmit=i=>{i.preventDefault();let e=Ot.value.trim();if(!e)return Gw();Ot.value="",Ot.oninput(),JB(e)};function Gw(){let i=window.SpeechRecognition||window.webkitSpeechRecognition;if(!i){ae("hint").textContent=X("La dict\xE9e n\u2019est pas disponible ici. \xC9crivez votre question."),Ot.focus();return}let e=new i;e.lang=rn?"en-US":"fr-FR",e.interimResults=!0,lt("listening",!0),ze.hush(),e.onresult=t=>{if(Ot.value=[...t.results].map(n=>n[0].transcript).join(""),Ot.oninput(),t.results[t.results.length-1].isFinal){let n=Ot.value.trim();Ot.value="",Ot.oninput(),n&&JB(n)}},e.onerror=()=>{ae("hint").textContent=X("Le micro n\u2019a pas r\xE9pondu. \xC9crivez votre question.")},e.onend=()=>lt("listening",!1);try{e.start()}catch{lt("listening",!1)}}var Nt={t:-1,n:0,armed:!1};for(let i of["pointerdown","keydown","wheel"])addEventListener(i,()=>{Nt.t<0&&(vs=Math.max(vs,_t+9))},{capture:!0,passive:!0});function vn(){ae("ghost").classList.remove("on"),Nt.t=-1,vs=_t+40}function Yw(i){if(gt!=="live"||!k||Es||Gn()||(Nt.armed||(Nt.armed=!0,vs=Math.max(vs,_t+9)),Nt.t<0&&_t>vs&&!Ht&&!fn&&Nt.n<3&&!Je.menuOpen&&!Je.cinema&&!Bn.classList.contains("exploring")&&ae("log").hidden&&(Nt.t=0,ae("ghost-text").textContent=[X("Glissez pour tourner"),X("Touchez une \xE9toile"),X("Passez sur les fils : chacun joue une note")][Nt.n],Nt.x=null,ae("ghost").classList.add("on")),Nt.t<0))return;Nt.t+=i;let e=Nt.t,t=Nt.n===0?null:k.project(Nt.n===1?k.byId.fastloan.p:(k.edges.find(h=>h.b.id==="lombard")||k.edges.find(h=>h.b.id==="voices")).pts[7]),n=Math.min(1,e/2.2),s=n*n*(3-2*n),r=innerWidth*.36,a=innerHeight*.56,o=Nt.n===2&&n===1?Math.sin((e-2.2)*2.6)*60:0,f=t?r+(t.x-r)*s+o:r+Math.sin(e*1.3)*innerWidth*.07,c=t?a+(t.y-a)*s:a+Math.sin(e*2.6)*10;ae("ghost").style.transform=`translate(${f}px,${c}px)`,o&&Nt.x!=null&&Je.strum(Nt.x,Nt.y,f,c,.09),Nt.x=f,Nt.y=c,e>6&&(Nt.n++,ae("ghost").classList.remove("on"),Nt.t=-1,vs=_t+8)}var K0=0,pl=null,EB=null,Kw=i=>{if(i.type==="pointermove"){if((pl==null?9:Math.hypot(i.clientX-pl,i.clientY-EB))<3)return;pl=i.clientX,EB=i.clientY}K0=_t,Je?.cinema==="doux"&&i.type!=="pointerdown"&&Je.cine(!1)};for(let i of["pointermove","pointerdown","wheel","keydown","focusin","resize"])addEventListener(i,Kw,{capture:!0,passive:!0});var Ww=()=>gt==="live"&&!Es&&yl&&!Ht&&!fn&&!k.tween&&!k.held&&!Je.cinema&&!Je.menuOpen&&!Je.hole.on&&Nt.t<0&&!vi.on&&!wi.on&&!Bn.classList.contains("exploring")&&ae("log").hidden&&ae("zoom").hidden&&!Ot.value&&(document.activeElement===document.body||document.activeElement===null)&&!Bn.classList.contains("talking")&&document.visibilityState==="visible",bs=ae("gl"),hi=new Map,Ho=0,W0=0,Dl=null,go=null;bs.addEventListener("contextmenu",i=>{(hi.size||Je?.hole.on)&&i.preventDefault()});bs.addEventListener("pointerdown",i=>{if(!(gt!=="live"||!k||i.button)){if(Je.cinema){Je.cine(!1);return}if(Je.menuOpen){Je.toggle(!1);return}if(Je.catchAt(i.clientX,i.clientY)){vn();return}if(bi(Dl),!hi.size&&!fn){let e=i.clientX,t=i.clientY;Dl=It(.45,()=>{hi.size===1&&Ho<8&&(vn(),Je.hole.start(e,t))})}bs.setPointerCapture(i.pointerId),hi.set(i.pointerId,[i.clientX,i.clientY]),Ho=0,W0=0,k.held=!0}});var ir=null;addEventListener("deviceorientation",i=>{!k||i.beta==null||i.gamma==null||(ir??=[i.beta,i.gamma],ir[0]+=(i.beta-ir[0])*.01,ir[1]+=(i.gamma-ir[1])*.01,k.tilt.x=Math.max(-1,Math.min(1,(i.gamma-ir[1])/20)),k.tilt.y=Math.max(-1,Math.min(1,(i.beta-ir[0])/20)))},{passive:!0});bs.addEventListener("pointermove",i=>{if(gt!=="live"||!k)return;let e=hi.get(i.pointerId);if(i.pointerType==="mouse"&&(k.look.gx=i.clientX/innerWidth*2-1,k.look.gy=i.clientY/innerHeight*2-1),Je.cinema)return;if(!e){let s=k.pick(i.clientX,i.clientY);if(Rl(s),k.sk){let r=!s&&!k.skyOpen&&k.skyHit(i.clientX,i.clientY);k.sk.hot=r,s||lt("over",r)}go&&!s&&!fn&&Je.strum(go[0],go[1],i.clientX,i.clientY),go=[i.clientX,i.clientY];return}let t=i.clientX-e[0],n=i.clientY-e[1];if(hi.set(i.pointerId,[i.clientX,i.clientY]),Ho+=Math.abs(t)+Math.abs(n),hi.size===2){let[s,r]=[...hi.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);W0&&k.zoom(W0/a),W0=a;return}if(Je.hole.on){Je.hole.move(i.clientX,i.clientY);return}Ho>5&&(vn(),k.drag(t*.0045,n*.0035))});var jB=i=>{if(!(!hi.delete(i.pointerId)||!k)){if(k.held=hi.size>0,bi(Dl),Je.hole.on){Je.hole.end();return}if(i.type==="pointerup"&&Ho<6&&!hi.size){let e=k.pick(i.clientX,i.clientY),t=i.pointerType!=="mouse";e&&t&&e.id!==Wi&&Tl(e.id)?(_i(e.id),ze.ping(On.indexOf(St[e.id])%8,.035)):e&&e.id!==Ht?An(e.id):t&&Wi?_i(null):k.trip?k.hurry():k.skyHit(i.clientX,i.clientY)?k.skyOpen||Je.openSky():Ht&&!fn?Kn():fn||Je.tapString(i.clientX,i.clientY)}}};bs.addEventListener("pointerup",jB);bs.addEventListener("pointercancel",jB);bs.addEventListener("pointerleave",()=>{Rl(null),go=null});bs.addEventListener("wheel",i=>{gt!=="live"||!k||(i.preventDefault(),vn(),k.zoom(Math.exp(i.deltaY*.0012)))},{passive:!1});function Rl(i){let e=i?.id||null;k.hoverId!==e&&(k.hoverId=e,lt("over",!!e),e&&ze.ping(On.indexOf(St[e])%8,.035),OB(e))}var Ki=ae("peek"),Wi=null,Po=null,rc=!1,Tl=i=>gt==="live"&&!!k&&!!St[i]&&!St[i].heart&&!Ht&&!fn&&!Je?.cinema&&!Je?.menuOpen&&!Bn.classList.contains("exploring")&&ae("log").hidden&&ae("palette").hidden;function _i(i){if(bi(Po),i===Wi)return;if(Wi=i,Ki.classList.toggle("on",!!i),!i){rc=!1;return}let e=St[i],t=(e.blocks||[]).find(n=>n.chips)?.chips.slice(0,3)||[];Ki.replaceChildren(le("b",{textContent:e.title||e.label}),le("p",{textContent:e.words||e.quote||""}),t.length?le("ul",{},t.map(n=>le("li",{textContent:n}))):null,le("button",{type:"button",className:"cta",textContent:X("Ouvrir"),onclick:()=>An(i)})),Ki._w=0,GB()}function OB(i){bi(Po),i&&Tl(i)?Po=It(.16,()=>_i(i)):Wi&&(Po=It(.35,()=>{rc||_i(null)}))}Ki.onpointerenter=()=>{rc=!0,bi(Po)};Ki.onpointerleave=()=>{rc=!1,OB(k?.hoverId)};function GB(){if(!Wi)return;if(!Tl(Wi))return _i(null);let i=k.project(k.byId[Wi].p);if(!i.on)return _i(null);let e=Ki._w||=Ki.offsetWidth,t=Ki.offsetHeight,n=innerWidth,s=innerHeight,r,a;Gn()?(r=Math.min(Math.max(12,i.x-e/2),n-e-12),a=i.y+20,a+t>s-290&&(a=Math.max(110,i.y-t-20))):(r=i.x+24+e<n-16?i.x+24:i.x-24-e,a=Math.min(Math.max(84,i.y-26),s-t-150)),Ki.style.transform=`translate(${r.toFixed(1)}px,${a.toFixed(1)}px)`}ae("enter").onclick=()=>wl(!0);ae("quiet").onclick=()=>wl(!1);ae("skip").onclick=()=>{if(gt==="intro")return la(!0);let i=Bn.classList.contains("touring");yn(),i||(Kn(!0),k?.focus(null),k?.fly(k.pose("live"),2))};ae("replay").onclick=()=>{en(!1),ae("skip").textContent=X("Passer le film"),wl(ze.on)};ae("brand").onclick=i=>{i.preventDefault(),gt==="live"&&(yn(),Je?.toggle(!1),en(!1),Qn(!1),Kn(),_i(null))};ae("back").onclick=()=>{yn(),Kn()};ae("sound").onclick=()=>nc(!ze.on);ae("explore-btn").onclick=()=>en(!Bn.classList.contains("exploring"));document.querySelector("[data-close]").onclick=()=>en(!1);ae("tour").onclick=ae("tour-in").onclick=Xl;ae("log-btn").onclick=()=>Qn(ae("log").hidden);ae("log").onclick=i=>{!i.target.closest("li")&&!getSelection().toString()&&Qn(!1)};ae("zoom").onclick=CB;addEventListener("keydown",i=>{let e=i.target.closest?.("input,textarea"),t=i.key;if((i.metaKey||i.ctrlKey)&&!i.altKey&&(t==="k"||t==="K")){xs.hidden?gt==="live"&&!vi.on&&!wi.on&&(i.preventDefault(),_B()):(i.preventDefault(),ec());return}if(!xs.hidden){t==="Escape"&&(i.preventDefault(),ec());return}if(vi.on||wi.on){t==="Escape"&&(vi.on?vi:wi).hide();return}if(Je?.cinema===!0){i.preventDefault(),Je.cine(!1);return}if(t!=="Escape"){!e&&!i.metaKey&&!i.ctrlKey&&!i.altKey&&gt==="live"&&k&&qw(i);return}Je?.menuOpen?(Je.toggle(!1),ae("play-btn").focus()):ae("zoom").hidden?ae("log").hidden?Bn.classList.contains("exploring")?en(!1):gt==="intro"?la(!0):fn?ae("skip").click():Kn():Qn(!1):CB()});var mi=null;function qw(i){let e={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[i.key];if(i.key==="p"||i.key==="P"){Je.cine(!0);return}if(i.key==="/"){i.preventDefault(),Ot.focus();return}if(i.key==="Enter"&&mi&&!i.target.closest?.("button,a,summary")){i.preventDefault(),An(mi);return}if(!(!e||Je.menuOpen||fn||Bn.classList.contains("exploring")||!ae("log").hidden||!ae("zoom").hidden)){if(Ht){if(!e[0])return;i.preventDefault();let t=dn?dn.near:J0,n=t.indexOf(St[Ht]?.pos?Ht:St[Ht]?.parent);An(mi=t[(Math.max(n,0)+e[0]+t.length)%t.length]);return}if(i.preventDefault(),vn(),document.activeElement!==document.body&&document.activeElement.blur(),!mi)mi="heart";else{let t=k.project(k.byId[mi].p),n=null,s=1e9;for(let r of k.mains){if(r.id===mi)continue;let a=k.project(r.p),o=a.x-t.x,f=a.y-t.y,c=o*e[0]+f*e[1],h=Math.abs(o*e[1])+Math.abs(f*e[0]);if(!a.on||c<12)continue;let l=c+h*2;l<s&&(s=l,n=r)}n&&(mi=n.id)}Rl(St[mi]),ae("near").textContent=St[mi].label}}addEventListener("hashchange",()=>{gt==="live"&&QB()?.()});var XB;addEventListener("resize",()=>{k?.resize(),cancelAnimationFrame(XB),XB=requestAnimationFrame(()=>{!k||gt==="intro"||(k.relayout(),k.fly(gt==="gate"?k.pose("gate"):Ht==="sky"?k.skyPose(..._0()):Ht?k.nodePose(k.byId[Ht],..._0()):k.pose("live"),.6))})});function _w(){for(let[n,s]of Fw){let r=k.earth>.01&&k.project(n.p);s.style.opacity=r&&r.on?(k.earth*.95).toFixed(3):0,r&&(s.style.transform=`translate(${(r.x+(n.name==="F\xE8s"?18:-s.offsetWidth-14)).toFixed(1)}px,${(r.y-s.offsetHeight/2+(n.name==="Casablanca"?-12:0)).toFixed(1)}px)`)}let i=innerWidth,e=Ht&&!Gn()?Math.min(544,i*.46):0,t=null;for(let n of k.nodes){let s=tc.get(n.id),r=0;if(gt!=="gate"&&k.visible(n)){let o=k.project(n.p),f=k.lit.has(n.id),c=k.hoverId===n.id;r=o.on?(gt==="intro"?n.you?1:.5:c||f||n.you?1:n.heart?.95:.72)*(Ht&&!f&&!c?.25:1):0,Bn.classList.contains("telling")&&!f&&(r=0),(k.hushed&&!n.heart||n.rest&&!c&&!f)&&(r=0),r*=n.open??1,k.focusId===n.id&&(n.heart||Ht&&n.main)&&(r=0),o.y>innerHeight-150&&!n.you&&(r*=Math.max(0,(innerHeight-90-o.y)/60)),s._w||=s.offsetWidth;let h=n.you?24:n.heart?18:n.main?Gn()?24:34:14,l=n.left&&o.x-h-s._w>e+8||o.x+h+s._w>i-8;(o.x>i-4||o.x<e+4||Ht&&Gn()&&o.y>innerHeight*.45)&&(r=0);let d=n.heart&&Gn(),B=d?o.x-s._w/2:l?o.x-h-s._w:o.x+h;s.style.transform=`translate(${Math.max(6,B).toFixed(1)}px,${(o.y+(d?14:-s.offsetHeight/2)).toFixed(1)}px)`;let p=o.y+(d?14:-s.offsetHeight/2);if(n.heart){let g=s._sw||=s.lastChild.offsetWidth+16,A=Math.max(s._w,g);t=r>.3?[d?o.x-A/2:Math.max(6,B),p,A,s.offsetHeight+(s._sh||=s.lastChild.offsetHeight+4)]:null}else if(t&&!c&&!f){let g=Math.max(6,B);g<t[0]+t[2]&&g+s._w>t[0]&&p<t[1]+t[3]&&p+s.offsetHeight>t[1]&&(r=0)}s.classList.toggle("lit",f),s.classList.toggle("hot",c)}n.id===Wi&&(r=0);let a=s._o=(s._o||0)+(Math.max(0,r)-(s._o||0))*.12;s.style.opacity=a.toFixed(3)}GB()}ze.onNote=i=>{k?.note(Di[i]);let e=ae("lights").children[i];e&&gt==="live"&&!Es&&e.animate([{transform:"scale(1.45)"},{transform:"none"}],{duration:700,easing:"ease-out"})};var RB=0,yl=!0,$w=new Uint8Array(48);function eb(i){_t+=i;let e=ha.filter(t=>t.at<=_t);e.length&&(ha=ha.filter(t=>t.at>_t),e.forEach(t=>t.fn())),vi.frame(i),wi.frame(i),k&&yl&&(k.hear(ze.spectrum($w)),k.frame(i),_w(),Je.frame(i,_t),Yw(i),Ww()?_t-K0>13&&Je.cine("doux"):K0=Math.max(K0,_t-5)),_t>xB&&gt==="live"&&(xB=_t+5.5,_t>ZB&&!Ot.value&&document.activeElement!==Ot&&(ae("ask").classList.add("swap"),It(.35,()=>{Ot.placeholder=k0[bB=(bB+1)%k0.length],ae("ask").classList.remove("swap")})))}var TB=!1,YB=(i=0)=>L0().then(()=>k?.face(),e=>{console.warn("Portrait indisponible",e),i<3&&setTimeout(()=>YB(i+1),2500)});function KB(i){let e=Math.min(.2,(i-RB)/1e3||.016);RB=i,eb(e),TB||(TB=!0,requestAnimationFrame(()=>document.documentElement.classList.add("loaded")),YB()),requestAnimationFrame(KB)}UB();ic();kB();lt("calm",Es);dn&&mo(dn,!0);k&&(k.onGate=i=>ze.ping(i,.045),Je=F8({$:ae,h:le,world:k,sound:ze,set:lt,say:ws,toast:sc,after:It,cancel:bi,saved:$t,save:vo,calm:Es,phone:Gn,setSound:nc,showSky:Uw,mode:()=>gt,clear(){yn(),Je?.toggle(!1),Kn(!0),en(!1),Qn(!1),vn()},goHome(i,e){e&&Kn(!0),k.fly(k.pose("live"),i)},idle:()=>gt==="live"&&!Ht&&!fn&&!Bn.classList.contains("exploring")&&ae("log").hidden&&document.activeElement!==Ot}),$t.name&&Je.makeSky($t.name,{quiet:!0}));var WB={$:ae,h:le,sound:ze,calm:Es,phone:Gn,after:It,toast:sc,setWorld:i=>{yl=i},clear(){yn(),Je?.toggle(!1),Kn(!0),en(!1),Qn(!1),vn()}},vi=Y8(WB),wi=fB(WB);ae("toy-card").onclick=()=>wi.show();ae("real").onclick=ae("toy-real").onclick=()=>vi.show();var tb={ciel:()=>ae("brand").click(),projets:()=>ae("explore-btn").click(),jouer:()=>ae("play-btn").click(),film:()=>ae("replay").click(),contact:()=>ae("contact-btn").click()};document.querySelectorAll("#tabs [data-tab]").forEach(i=>{i.onclick=()=>tb[i.dataset.tab]()});function Fl(){let i=Bn.classList.contains("intro")?"film":Bn.classList.contains("exploring")?"projets":Je?.menuOpen?"jouer":Ht==="you"?"contact":"ciel";document.querySelectorAll("#tabs [data-tab]").forEach(e=>e.dataset.tab===i?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current"))}new MutationObserver(Fl).observe(Bn,{attributes:!0,attributeFilter:["class"]});Fl();var xs=ae("palette"),rr=ae("pal-q"),ml=ae("pal-list"),Hi=[],qi=0,q0=null,nb=i=>i.project?X("Projet"):i.quote?X("T\xE9moignage"):i.parent==="others"?X("Autre projet"):i.you?X("Contact"):X("Fiche");function ib(){let i=s=>()=>{ec(),s()},e=X("Action"),t=On.filter(s=>s.title||s.quote).map(s=>({t:s.title||s.label,k:nb(s),hay:Yn([s.label,s.title,s.words,s.by,...s.keys||[],...(s.blocks||[]).flatMap(r=>r.chips||[])].join(" ")),run:i(()=>{en(!1),An(s.id)})})),n=[[X("T\xE9l\xE9charger le CV"),()=>ae("cv-top").click()],[X("Me contacter"),()=>{en(!1),An("you")}],[X("Voir le film"),()=>ae("replay").click()],k&&[X("Jouer avec le ciel"),()=>Je.toggle(!0)],[X("Le vrai ciel de Casablanca"),()=>vi.show()],[X("Ma carte de visite"),()=>wi.show()],k&&[X("Faire la visite guid\xE9e"),Xl],[rn?"Fran\xE7ais":"English",()=>document.querySelector("[data-lang]").click()],[ze.on?X("Couper le son"):X("Activer le son"),()=>nc(!ze.on)]].filter(Boolean).map(([s,r])=>({t:s,k:e,hay:Yn(s),run:i(r)}));return[...t,...n]}function qB(){let i=ib(),e=Yn(rr.value.trim()),t=e.split(/\s+/).filter(Boolean);Hi=t.length?i.map(n=>{let s=Yn(n.t);return t.every(r=>n.hay.includes(r)||s.includes(r))?[n,s.startsWith(e)?0:s.includes(e)?1:2]:null}).filter(Boolean).sort((n,s)=>n[1]-s[1]).map(([n])=>n):[...i.filter(n=>n.k===X("Projet")),...i.filter(n=>n.k===X("Action")).slice(0,3)],Hi=Hi.slice(0,9),qi=0,ml.replaceChildren(...Hi.length?Hi.map((n,s)=>{let r=le("li",{id:`pal-${s}`,onclick:()=>n.run(),onpointermove:()=>{qi!==s&&(qi=s,Hl())}},le("b",{textContent:n.t}),le("small",{textContent:n.k}));return r.setAttribute("role","option"),r}):[le("li",{className:"none",textContent:X("Rien trouv\xE9. Essayez un autre mot.")})]),Hl()}function Hl(){[...ml.children].forEach((i,e)=>i.setAttribute("aria-selected",e===qi)),Hi.length?rr.setAttribute("aria-activedescendant",`pal-${qi}`):rr.removeAttribute("aria-activedescendant"),ml.children[qi]?.scrollIntoView({block:"nearest"})}function _B(){gt!=="live"||!xs.hidden||(q0=document.activeElement,_i(null),vn(),xs.hidden=!1,rr.value="",qB(),rr.focus())}function ec(){xs.hidden||(xs.hidden=!0,q0?.isConnected&&q0!==document.body?q0.focus():document.activeElement?.blur())}rr.oninput=qB;rr.onkeydown=i=>{i.key==="ArrowDown"||i.key==="ArrowUp"?(i.preventDefault(),Hi.length&&(qi=(qi+(i.key==="ArrowDown"?1:-1)+Hi.length)%Hi.length,Hl())):i.key==="Enter"&&(i.preventDefault(),Hi[qi]?.run())};xs.onclick=i=>{i.target===xs&&ec()};ae("find-btn").onclick=_B;var vl=QB();vl&&($t.seen=!0);document.fonts?.ready.then(()=>tc.forEach(i=>{i._w=0}));k&&Object.assign(k.cam,k.pose("gate"));$t.seen?(gt="live",ae("gate").hidden=!0,k&&(k.pu.uStage.value=3,Object.assign(k.cam,k.pose("live"),{dist:k.pose("live").dist*1.5})),la(!0)):k||la();vl&&gt==="live"&&It(k?1.2:.1,vl);requestAnimationFrame(KB);gt==="gate"&&Ie.narrate&&addEventListener("load",()=>ze.prefetch(_r.slice(0,3).map(i=>i.text)));})();
