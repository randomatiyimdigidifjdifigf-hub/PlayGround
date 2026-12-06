(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $o="187",Ad=0,Nl=1,Rd=2,Fa=1,ih=2,Ns=3,Un=0,fi=1,ni=2,os=0,Fs=1,cs=2,Ul=3,zl=4,Cd=5,rs=100,kd=101,Pd=102,Dd=103,Ld=104,Id=200,Nd=201,Ud=202,zd=203,nh=204,sh=205,Fd=206,Od=207,Bd=208,Gd=209,Hd=210,Vd=211,Wd=212,qd=213,Xd=214,io=0,no=1,so=2,Vs=3,ao=4,ro=5,oo=6,lo=7,ah=0,Kd=1,Yd=2,en=0,rh=1,oh=2,lh=3,Qo=4,ch=5,hh=6,dh=7,uh=300,hs=301,Ws=302,_r=303,br=304,_n=1e3,Ii=1001,co=1002,si=1003,Zd=1004,sa=1005,pi=1006,Mr=1007,vn=1008,yi=1009,fh=1010,ph=1011,qs=1012,jo=1013,Hi=1014,Ni=1015,Vi=1016,tl=1017,el=1018,ds=1020,mh=35902,gh=35899,vh=1021,yh=1022,Bi=1023,Mn=1026,yn=1027,il=1028,nl=1029,zn=1030,sl=1031,al=1033,Oa=33776,Ba=33777,Ga=33778,Ha=33779,ho=35840,uo=35841,fo=35842,po=35843,mo=36196,go=37492,vo=37496,yo=37488,xo=37489,qa=37490,_o=37491,bo=37808,Mo=37809,So=37810,wo=37811,Eo=37812,To=37813,Ao=37814,Ro=37815,Co=37816,ko=37817,Po=37818,Do=37819,Lo=37820,Io=37821,No=36492,Uo=36494,zo=36495,Fo=36283,Oo=36284,Xa=36285,Bo=36286,Jd=3200,Go=0,$d=1,gn="",ti="srgb",Ka="srgb-linear",Ya="linear",be="srgb",Sr=7680,Qd=519,jd=512,tu=513,eu=514,xh=515,iu=516,nu=517,_h=518,bh=519,Mh=35044,Fl="300 es",Ui=2e3,Xs=2001;function su(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function au(){const n=Za("canvas");return n.style.display="block",n}const Ol={};function Ja(...n){const t="THREE."+n.shift();console.log(t,...n)}function Sh(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Kt(...n){n=Sh(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function me(...n){n=Sh(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Va(...n){const t=n.join(" ");t in Ol||(Ol[t]=!0,Kt(...n))}function ru(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const ou={[io]:io,[so]:oo,[ao]:ao,[Vs]:ro,[no]:no,[oo]:so,[lo]:lo,[ro]:Vs};class On{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wr=Math.PI/180,Ho=180/Math.PI;function En(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[e&63|128]+oi[e>>8&255]+"-"+oi[e>>16&255]+oi[e>>24&255]+oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function lu(n,t){return(n%t+t)%t}function Er(n,t,e){return(1-e)*n+e*t}function cu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ar(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wh(n,t){if(t.constructor===Float32Array)return n;const e=ar(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Eh(n,t){if(t.constructor===Float32Array)return n;const e=ar(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const _l=class _l{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_l.prototype.isVector2=!0;let at=_l;class vs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,r,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=a[r+0],f=a[r+1],p=a[r+2],v=a[r+3];if(d!==v||c!==u||l!==f||h!==p){let m=c*u+l*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const x=Math.acos(m),w=Math.sin(x);g=Math.sin(g*x)/w,o=Math.sin(o*x)/w,c=c*g+u*o,l=l*g+f*o,h=h*g+p*o,d=d*g+v*o}else{c=c*g+u*o,l=l*g+f*o,h=h*g+p*o,d=d*g+v*o;const x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,a,r){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=a[r],u=a[r+1],f=a[r+2],p=a[r+3];return t[e]=o*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-o*f,t[e+2]=l*p+h*f+o*u-c*d,t[e+3]=h*p-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(a/2),u=c(i/2),f=c(s/2),p=c(a/2);switch(r){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-i*l,this._z=a*h+r*l+i*c-s*o,this._w=r*h-i*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const bl=class bl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*i),h=2*(o*e-a*s),d=2*(a*i-r*e);return this.x=e+c*l+r*d-o*h,this.y=i+c*h+o*l-a*d,this.z=s+c*d+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-i*c,this.z=i*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tr.copy(this).projectOnVector(t),this.sub(Tr)}reflect(t){return this.sub(Tr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bl.prototype.isVector3=!0;let P=bl;const Tr=new P,Bl=new vs,Ml=class Ml{constructor(t,e,i,s,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,c,l)}set(t,e,i,s,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=s[0],m=s[3],g=s[6],x=s[1],w=s[4],_=s[7],T=s[2],R=s[5],y=s[8];return a[0]=r*v+o*x+c*T,a[3]=r*m+o*w+c*R,a[6]=r*g+o*_+c*y,a[1]=l*v+h*x+d*T,a[4]=l*m+h*w+d*R,a[7]=l*g+h*_+d*y,a[2]=u*v+f*x+p*T,a[5]=u*m+f*w+p*R,a[8]=u*g+f*_+p*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-i*a*h+i*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*r-o*l,u=o*c-h*a,f=l*a-r*c,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(s*l-h*i)*v,t[2]=(o*i-s*r)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*a-o*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return Va("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ar.makeScale(t,e)),this}rotate(t){return Va("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ar.makeRotation(-t)),this}translate(t,e){return Va("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ar.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ml.prototype.isMatrix3=!0;let Zt=Ml;const Ar=new Zt,Gl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hu(){const n={enabled:!0,workingColorSpace:Ka,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===be&&(s.r=nn(s.r),s.g=nn(s.g),s.b=nn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===be&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gn?Ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ka]:{primaries:t,whitePoint:i,transfer:Ya,toXYZ:Gl,fromXYZ:Hl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:t,whitePoint:i,transfer:be,toXYZ:Gl,fromXYZ:Hl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),n}const ue=hu();function nn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Hn;class du{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hn===void 0&&(Hn=Za("canvas")),Hn.width=t.width,Hn.height=t.height;const s=Hn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Hn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Za("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=nn(a[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(nn(e[i]/255)*255):e[i]=nn(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let uu=0;class rl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=En(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Rr(s[r].image)):a.push(Rr(s[r]))}else a=Rr(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function Rr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?du.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let fu=0;const Cr=new P;class ci extends On{constructor(t=ci.DEFAULT_IMAGE,e=ci.DEFAULT_MAPPING,i=Ii,s=Ii,a=pi,r=vn,o=Bi,c=yi,l=ci.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=En(),this.name="",this.source=new rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cr).x}get height(){return this.source.getSize(Cr).y}get depth(){return this.source.getSize(Cr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=uh;ci.DEFAULT_ANISOTROPY=1;const Sl=class Sl{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,_=(f+1)/2,T=(g+1)/2,R=(h+u)/4,y=(d+v)/4,b=(p+m)/4;return w>_&&w>T?w<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(w),s=R/i,a=y/i):_>T?_<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),i=R/s,a=b/s):T<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),i=y/a,s=b/a),this.set(i,s,a,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sl.prototype.isVector4=!0;let Ne=Sl;class pu extends On{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new ci({width:t,height:e,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new rl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends pu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Th extends ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mu extends ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const sr=class sr{constructor(t,e,i,s,a,r,o,c,l,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,c,l,h,d,u,f,p,v,m)}set(t,e,i,s,a,r,o,c,l,h,d,u,f,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Vn.setFromMatrixColumn(t,0).length(),a=1/Vn.setFromMatrixColumn(t,1).length(),r=1/Vn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,f=r*d,p=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=p+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,p=l*h,v=l*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,p=l*h,v=l*d;e[0]=u-v*o,e[4]=-r*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,f=r*d,p=o*h,v=o*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,p=o*c,v=o*l;e[0]=c*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*c,f=r*l,p=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=r*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gu,t,vu)}lookAt(t,e,i){const s=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),cn.crossVectors(i,mi),cn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),cn.crossVectors(i,mi)),cn.normalize(),aa.crossVectors(mi,cn),s[0]=cn.x,s[4]=aa.x,s[8]=mi.x,s[1]=cn.y,s[5]=aa.y,s[9]=mi.y,s[2]=cn.z,s[6]=aa.z,s[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],x=i[3],w=i[7],_=i[11],T=i[15],R=s[0],y=s[4],b=s[8],L=s[12],A=s[1],k=s[5],N=s[9],F=s[13],D=s[2],O=s[6],W=s[10],B=s[14],st=s[3],K=s[7],tt=s[11],it=s[15];return a[0]=r*R+o*A+c*D+l*st,a[4]=r*y+o*k+c*O+l*K,a[8]=r*b+o*N+c*W+l*tt,a[12]=r*L+o*F+c*B+l*it,a[1]=h*R+d*A+u*D+f*st,a[5]=h*y+d*k+u*O+f*K,a[9]=h*b+d*N+u*W+f*tt,a[13]=h*L+d*F+u*B+f*it,a[2]=p*R+v*A+m*D+g*st,a[6]=p*y+v*k+m*O+g*K,a[10]=p*b+v*N+m*W+g*tt,a[14]=p*L+v*F+m*B+g*it,a[3]=x*R+w*A+_*D+T*st,a[7]=x*y+w*k+_*O+T*K,a[11]=x*b+w*N+_*W+T*tt,a[15]=x*L+w*F+_*B+T*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],x=c*f-l*u,w=o*f-l*d,_=o*u-c*d,T=r*f-l*h,R=r*u-c*h,y=r*d-o*h;return e*(v*x-m*w+g*_)-i*(p*x-m*T+g*R)+s*(p*w-v*T+g*y)-a*(p*_-v*R+m*y)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(r*h-o*l)-i*(a*h-o*c)+s*(a*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=e*o-i*r,w=e*c-s*r,_=e*l-a*r,T=i*c-s*o,R=i*l-a*o,y=s*l-a*c,b=h*v-d*p,L=h*m-u*p,A=h*g-f*p,k=d*m-u*v,N=d*g-f*v,F=u*g-f*m,D=x*F-w*N+_*k+T*A-R*L+y*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/D;return t[0]=(o*F-c*N+l*k)*O,t[1]=(s*N-i*F-a*k)*O,t[2]=(v*y-m*R+g*T)*O,t[3]=(u*R-d*y-f*T)*O,t[4]=(c*A-r*F-l*L)*O,t[5]=(e*F-s*A+a*L)*O,t[6]=(m*_-p*y-g*w)*O,t[7]=(h*y-u*_+f*w)*O,t[8]=(r*N-o*A+l*b)*O,t[9]=(i*A-e*N-a*b)*O,t[10]=(p*R-v*_+g*x)*O,t[11]=(d*_-h*R-f*x)*O,t[12]=(o*L-r*k-c*b)*O,t[13]=(e*k-i*L+s*b)*O,t[14]=(v*w-p*T-m*x)*O,t[15]=(h*T-d*w+u*x)*O,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,d=o+o,u=a*l,f=a*h,p=a*d,v=r*h,m=r*d,g=o*d,x=c*l,w=c*h,_=c*d,T=i.x,R=i.y,y=i.z;return s[0]=(1-(v+g))*T,s[1]=(f+_)*T,s[2]=(p-w)*T,s[3]=0,s[4]=(f-_)*R,s[5]=(1-(u+g))*R,s[6]=(m+x)*R,s[7]=0,s[8]=(p+w)*y,s[9]=(m-x)*y,s[10]=(1-(u+v))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let r=Vn.set(s[0],s[1],s[2]).length();const o=Vn.set(s[4],s[5],s[6]).length(),c=Vn.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Ri.copy(this);const l=1/r,h=1/o,d=1/c;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=d,Ri.elements[9]*=d,Ri.elements[10]*=d,e.setFromRotationMatrix(Ri),i.x=r,i.y=o,i.z=c,this}makePerspective(t,e,i,s,a,r,o=Ui,c=!1){const l=this.elements,h=2*a/(e-t),d=2*a/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let p,v;if(c)p=a/(r-a),v=r*a/(r-a);else if(o===Ui)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Xs)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,a,r,o=Ui,c=!1){const l=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let p,v;if(c)p=1/(r-a),v=r/(r-a);else if(o===Ui)p=-2/(r-a),v=-(r+a)/(r-a);else if(o===Xs)p=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};sr.prototype.isMatrix4=!0;let xe=sr;const Vn=new P,Ri=new xe,gu=new P(0,0,0),vu=new P(1,1,1),cn=new P,aa=new P,mi=new P,Vl=new xe,Wl=new vs;class rn{constructor(t=0,e=0,i=0,s=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class Ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yu=0;const ql=new P,Wn=new vs,Xi=new xe,ra=new P,_s=new P,xu=new P,_u=new vs,Xl=new P(1,0,0),Kl=new P(0,1,0),Yl=new P(0,0,1),Zl={type:"added"},bu={type:"removed"},qn={type:"childadded",child:null},kr={type:"childremoved",child:null};class Ae extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new P,e=new rn,i=new vs,s=new P(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Zt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wn.setFromAxisAngle(t,e),this.quaternion.multiply(Wn),this}rotateOnWorldAxis(t,e){return Wn.setFromAxisAngle(t,e),this.quaternion.premultiply(Wn),this}rotateX(t){return this.rotateOnAxis(Xl,t)}rotateY(t){return this.rotateOnAxis(Kl,t)}rotateZ(t){return this.rotateOnAxis(Yl,t)}translateOnAxis(t,e){return ql.copy(t).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xl,t)}translateY(t){return this.translateOnAxis(Kl,t)}translateZ(t){return this.translateOnAxis(Yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ra.copy(t):ra.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(_s,ra,this.up):Xi.lookAt(ra,_s,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Wn.setFromRotationMatrix(Xi),this.quaternion.premultiply(Wn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zl),qn.child=t,this.dispatchEvent(qn),qn.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bu),kr.child=t,this.dispatchEvent(kr),kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zl),qn.child=t,this.dispatchEvent(qn),qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,xu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,_u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*s,a[13]+=i-a[1]*e-a[5]*i-a[9]*s,a[14]+=s-a[2]*e-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];a(t.shapes,d)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ae.DEFAULT_UP=new P(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class lt extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mu={type:"move"};class Pr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Dr(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Nt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=lu(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=Dr(r,a,t+1/3),this.g=Dr(r,a,t),this.b=Dr(r,a,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=ti){function i(a){a!==void 0&&parseFloat(a)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ti){const i=Rh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nn(t.r),this.g=nn(t.g),this.b=nn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ti){return ue.workingToColorSpace(li.copy(this),t),Math.round(re(li.r*255,0,255))*65536+Math.round(re(li.g*255,0,255))*256+Math.round(re(li.b*255,0,255))}getHexString(t=ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(li.copy(this),e);const i=li.r,s=li.g,a=li.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case i:c=(s-a)/d+(s<a?6:0);break;case s:c=(a-i)/d+2;break;case a:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=ti){ue.workingToColorSpace(li.copy(this),t);const e=li.r,i=li.g,s=li.b;return t!==ti?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(oa);const i=Er(hn.h,oa.h,e),s=Er(hn.s,oa.s,e),a=Er(hn.l,oa.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const li=new Nt;Nt.NAMES=Rh;class rr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new rr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ch extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ci=new P,Ki=new P,Lr=new P,Yi=new P,Xn=new P,Kn=new P,Jl=new P,Ir=new P,Nr=new P,Ur=new P,zr=new Ne,Fr=new Ne,Or=new Ne;class wi{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){Ci.subVectors(s,e),Ki.subVectors(i,e),Lr.subVectors(t,e);const r=Ci.dot(Ci),o=Ci.dot(Ki),c=Ci.dot(Lr),l=Ki.dot(Ki),h=Ki.dot(Lr),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,p=(r*h-o*c)*u;return a.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,i,s,a,r,o,c){return this.getBarycoord(t,e,i,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Yi.x),c.addScaledVector(r,Yi.y),c.addScaledVector(o,Yi.z),c)}static getInterpolatedAttribute(t,e,i,s,a,r){return zr.setScalar(0),Fr.setScalar(0),Or.setScalar(0),zr.fromBufferAttribute(t,e),Fr.fromBufferAttribute(t,i),Or.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(zr,a.x),r.addScaledVector(Fr,a.y),r.addScaledVector(Or,a.z),r}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),Ki.subVectors(t,e),Ci.cross(Ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Ci.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return wi.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return wi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let r,o;Xn.subVectors(s,i),Kn.subVectors(a,i),Ir.subVectors(t,i);const c=Xn.dot(Ir),l=Kn.dot(Ir);if(c<=0&&l<=0)return e.copy(i);Nr.subVectors(t,s);const h=Xn.dot(Nr),d=Kn.dot(Nr);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),e.copy(i).addScaledVector(Xn,r);Ur.subVectors(t,a);const f=Xn.dot(Ur),p=Kn.dot(Ur);if(p>=0&&f<=p)return e.copy(a);const v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Kn,o);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Jl.subVectors(a,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Jl,o);const g=1/(m+v+u);return r=v*g,o=u*g,e.copy(i).addScaledVector(Xn,r).addScaledVector(Kn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Bn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ki):ki.fromBufferAttribute(a,r),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),ca.subVectors(this.max,bs),Yn.subVectors(t.a,bs),Zn.subVectors(t.b,bs),Jn.subVectors(t.c,bs),dn.subVectors(Zn,Yn),un.subVectors(Jn,Zn),kn.subVectors(Yn,Jn);let e=[0,-dn.z,dn.y,0,-un.z,un.y,0,-kn.z,kn.y,dn.z,0,-dn.x,un.z,0,-un.x,kn.z,0,-kn.x,-dn.y,dn.x,0,-un.y,un.x,0,-kn.y,kn.x,0];return!Br(e,Yn,Zn,Jn,ca)||(e=[1,0,0,0,1,0,0,0,1],!Br(e,Yn,Zn,Jn,ca))?!1:(ha.crossVectors(dn,un),e=[ha.x,ha.y,ha.z],Br(e,Yn,Zn,Jn,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zi=[new P,new P,new P,new P,new P,new P,new P,new P],ki=new P,la=new Bn,Yn=new P,Zn=new P,Jn=new P,dn=new P,un=new P,kn=new P,bs=new P,ca=new P,ha=new P,Pn=new P;function Br(n,t,e,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Pn.fromArray(n,a);const o=s.x*Math.abs(Pn.x)+s.y*Math.abs(Pn.y)+s.z*Math.abs(Pn.z),c=t.dot(Pn),l=e.dot(Pn),h=i.dot(Pn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const We=new P,da=new at;let Su=0;class Ei extends On{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Su++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mh,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=t!==void 0?ar(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eh(t,this.array)}}class kh extends Ei{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ph extends Ei{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class de extends Ei{constructor(t,e,i){super(new Float32Array(t),e,i)}}const wu=new Bn,Ms=new P,Gr=new P;class Gn{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):wu.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ms,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Gr)),this.expandByPoint(Ms.copy(t.center).sub(Gr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Eu=0;const xi=new xe,Hr=new Ae,$n=new P,gi=new Bn,Ss=new Bn,Qe=new P;class De extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(su(t)?Ph:kh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Zt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return Hr.lookAt(t),Hr.updateMatrix(),this.applyMatrix4(Hr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($n).negate(),this.translate($n.x,$n.y,$n.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new de(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];gi.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(gi.min,Ss.min),gi.expandByPoint(Qe),Qe.addVectors(gi.max,Ss.max),gi.expandByPoint(Qe)):(gi.expandByPoint(Ss.min),gi.expandByPoint(Ss.max))}gi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)Qe.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Qe.fromBufferAttribute(o,l),c&&($n.fromBufferAttribute(t,l),Qe.add($n)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new P,c[L]=new P;const h=new P,d=new P,u=new P,f=new at,p=new at,v=new at,m=new P,g=new P;function x(L,A,k){l[L]=l[A]=l[k]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,k),f.fromBufferAttribute(a,L),p.fromBufferAttribute(a,A),v.fromBufferAttribute(a,k),d.sub(h),u.sub(h),p.sub(f),v.sub(f);const N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(N),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(N),o[L].add(m),o[A].add(m),o[k].add(m),c[L].add(g),c[A].add(g),c[k].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,A=w.length;L<A;++L){const k=w[L],N=k.start,F=k.count;for(let D=N,O=N+F;D<O;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const _=new P,T=new P,R=new P,y=new P;function b(L){R.fromBufferAttribute(s,L),y.copy(R);const A=o[L];_.copy(A),_.sub(R.multiplyScalar(R.dot(A))).normalize(),T.crossVectors(y,A);const N=T.dot(c[L])<0?-1:1;r.setXYZW(L,_.x,_.y,_.z,N)}for(let L=0,A=i.count;L<A;++L)l[L]&&b(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ei(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new P,a=new P,r=new P,o=new P,c=new P,l=new P,h=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,p=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let g=0;g<h;g++)u[p++]=l[f++]}return new Ei(u,h,d)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],d=a[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=$l(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=$l(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function $l(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=En()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const di=new P;class $a{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?ar(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)di.fromBufferAttribute(this,e),di.applyMatrix4(t),this.setXYZ(e,di.x,di.y,di.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)di.fromBufferAttribute(this,e),di.applyNormalMatrix(t),this.setXYZ(e,di.x,di.y,di.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)di.fromBufferAttribute(this,e),di.transformDirection(t),this.setXYZ(e,di.x,di.y,di.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){Ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new Ei(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $a(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eh(t,this.data.array)}}const Vr=new P,Au=new P,Ru=new Zt;class pn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Vr.subVectors(i,e).cross(Au.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(Vr),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ru.getNormalMatrix(t),s=this.coplanarPoint(Vr).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Cu=0;class Tn extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=En(),this.name="",this.type="Material",this.blending=Fs,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=sh,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class bn extends Tn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Qn;const ws=new P,jn=new P,ts=new P,es=new at,Es=new at,Dh=new xe,ua=new P,Ts=new P,fa=new P,Ql=new at,Wr=new at,jl=new at;class sn extends Ae{constructor(t=new bn){if(super(),this.isSprite=!0,this.type="Sprite",Qn===void 0){Qn=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Tu(e,5);Qn.setIndex([0,1,2,0,2,3]),Qn.setAttribute("position",new $a(i,3,0,!1)),Qn.setAttribute("uv",new $a(i,2,3,!1))}this.geometry=Qn,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jn.setFromMatrixScale(this.matrixWorld),Dh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jn.multiplyScalar(-ts.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const r=this.center;pa(ua.set(-.5,-.5,0),ts,r,jn,s,a),pa(Ts.set(.5,-.5,0),ts,r,jn,s,a),pa(fa.set(.5,.5,0),ts,r,jn,s,a),Ql.set(0,0),Wr.set(1,0),jl.set(1,1);let o=t.ray.intersectTriangle(ua,Ts,fa,!1,ws);if(o===null&&(pa(Ts.set(-.5,.5,0),ts,r,jn,s,a),Wr.set(0,1),o=t.ray.intersectTriangle(ua,fa,Ts,!1,ws),o===null))return;const c=t.ray.origin.distanceTo(ws);c<t.near||c>t.far||e.push({distance:c,point:ws.clone(),uv:wi.getInterpolation(ws,ua,Ts,fa,Ql,Wr,jl,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function pa(n,t,e,i,s,a){es.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Es.x=a*es.x-s*es.y,Es.y=s*es.x+a*es.y):Es.copy(es),n.copy(t),n.x+=Es.x,n.y+=Es.y,n.applyMatrix4(Dh)}const Ji=new P,qr=new P,ma=new P,ga=new P;class ol{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){qr.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(qr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ma),o=ga.dot(this.direction),c=-ga.dot(ma),l=ga.lengthSq(),h=Math.abs(1-r*r);let d,u,f,p;if(h>0)if(d=r*c-o,u=r*o-c,p=a*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*o)+u*(r*d+u+2*c)+l}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(qr).addScaledVector(ma,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);const i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,a){const r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-r.x,u=t.y-r.y,f=t.z-r.z,p=e.x-r.x,v=e.y-r.y,m=e.z-r.z,g=i.x-r.x,x=i.y-r.y,w=i.z-r.z,_=Math.abs(c),T=Math.abs(l),R=Math.abs(h);let y,b,L,A,k,N,F,D,O,W,B,st;if(_>=T&&_>=R?(L=c,N=d,O=p,st=g,c>=0?(y=l,b=h,A=u,k=f,F=v,D=m,W=x,B=w):(y=h,b=l,A=f,k=u,F=m,D=v,W=w,B=x)):T>=R?(L=l,N=u,O=v,st=x,l>=0?(y=h,b=c,A=f,k=d,F=m,D=p,W=w,B=g):(y=c,b=h,A=d,k=f,F=p,D=m,W=g,B=w)):(L=h,N=f,O=m,st=w,h>=0?(y=c,b=l,A=d,k=u,F=p,D=v,W=g,B=x):(y=l,b=c,A=u,k=d,F=v,D=p,W=x,B=g)),L===0)return null;const K=y/L,tt=b/L,it=1/L,Rt=A-K*N,Ut=k-tt*N,Y=F-K*O,ct=D-tt*O,kt=W-K*st,Ht=B-tt*st,Et=kt*ct-Ht*Y,Vt=Rt*Ht-Ut*kt,Ce=Y*Ut-ct*Rt;if(s){if(Et<0||Vt<0||Ce<0)return null}else if((Et<0||Vt<0||Ce<0)&&(Et>0||Vt>0||Ce>0))return null;const qt=Et+Vt+Ce;if(qt===0)return null;const ie=it*(Et*N+Vt*O+Ce*st);return(qt>0?ie<0:ie>0)?null:this.at(ie/qt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ll extends Tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tc=new xe,Dn=new ol,va=new Gn,ec=new P,ya=new P,xa=new P,_a=new P,Xr=new P,ba=new P,ic=new P,Ma=new P;class Q extends Ae{constructor(t=new De,e=new ll){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){ba.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],d=a[c];h!==0&&(Xr.fromBufferAttribute(d,t),r?ba.addScaledVector(Xr,h):ba.addScaledVector(Xr.sub(e),h))}e.add(ba)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(a),Dn.copy(t.ray).recast(t.near),!(va.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(va,ec)===null||Dn.origin.distanceToSquared(ec)>(t.far-t.near)**2))&&(tc.copy(a).invert(),Dn.copy(t.ray).applyMatrix4(tc),!(i.boundingBox!==null&&Dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Dn)))}_computeIntersections(t,e,i){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=r[m.materialIndex],x=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,T=w;_<T;_+=3){const R=o.getX(_),y=o.getX(_+1),b=o.getX(_+2);s=Sa(this,g,t,i,l,h,d,R,y,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const x=o.getX(m),w=o.getX(m+1),_=o.getX(m+2);s=Sa(this,r,t,i,l,h,d,x,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=r[m.materialIndex],x=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,T=w;_<T;_+=3){const R=_,y=_+1,b=_+2;s=Sa(this,g,t,i,l,h,d,R,y,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const x=m,w=m+1,_=m+2;s=Sa(this,r,t,i,l,h,d,x,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ku(n,t,e,i,s,a,r,o){let c;if(t.side===fi?c=i.intersectTriangle(r,a,s,!0,o):c=i.intersectTriangle(s,a,r,t.side===Un,o),c===null)return null;Ma.copy(o),Ma.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ma);return l<e.near||l>e.far?null:{distance:l,point:Ma.clone(),object:n}}function Sa(n,t,e,i,s,a,r,o,c,l){n.getVertexPosition(o,ya),n.getVertexPosition(c,xa),n.getVertexPosition(l,_a);const h=ku(n,t,e,i,ya,xa,_a,ic);if(h){const d=new P;wi.getBarycoord(ic,ya,xa,_a,d),s&&(h.uv=wi.getInterpolatedAttribute(s,o,c,l,d,new at)),a&&(h.uv1=wi.getInterpolatedAttribute(a,o,c,l,d,new at)),r&&(h.normal=wi.getInterpolatedAttribute(r,o,c,l,d,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new P,materialIndex:0};wi.getNormal(ya,xa,_a,u.normal),h.face=u,h.barycoord=d}return h}class Lh extends ci{constructor(t=null,e=1,i=1,s,a,r,o,c,l=si,h=si,d,u){super(null,r,o,c,l,h,s,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nc extends Ei{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const is=new xe,sc=new xe,wa=[],ac=new Bn,Pu=new xe,As=new Q,Rs=new Gn;class $i extends Q{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Pu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,is),ac.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(ac)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,is),Rs.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(i),t.ray.intersectsSphere(Rs)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,is),sc.multiplyMatrices(i,is),As.matrixWorld=sc,As.raycast(t,wa);for(let r=0,o=wa.length;r<o;r++){const c=wa[r];c.instanceId=a,c.object=this,e.push(c)}wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lh(new Float32Array(s*this.count),s,this.count,il,Ni));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*t;return a[c]=o,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ln=new Gn,Du=new at(.5,.5),Ea=new P;class Ks{constructor(t=new pn,e=new pn,i=new pn,s=new pn,a=new pn,r=new pn){this.planes=[t,e,i,s,a,r]}set(t,e,i,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui,i=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],u=a[6],f=a[7],p=a[8],v=a[9],m=a[10],g=a[11],x=a[12],w=a[13],_=a[14],T=a[15];if(s[0].setComponents(l-r,f-h,g-p,T-x).normalize(),s[1].setComponents(l+r,f+h,g+p,T+x).normalize(),s[2].setComponents(l+o,f+d,g+v,T+w).normalize(),s[3].setComponents(l-o,f-d,g-v,T-w).normalize(),i)s[4].setComponents(c,u,m,_).normalize(),s[5].setComponents(l-c,f-u,g-m,T-_).normalize();else if(s[4].setComponents(l-c,f-u,g-m,T-_).normalize(),e===Ui)s[5].setComponents(l+c,f+u,g+m,T+_).normalize();else if(e===Xs)s[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ln.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ln.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ln)}intersectsSprite(t){Ln.center.set(0,0,0);const e=Du.distanceTo(t.center);return Ln.radius=.7071067811865476+e,Ln.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ln)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const rc=new xe;class cl{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];rc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ks),i[s].setFromProjectionMatrix(rc,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ks),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new cl().copy(this)}}class or extends Tn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qa=new P,ja=new P,oc=new xe,Cs=new ol,Ta=new Gn,Kr=new P,lc=new P;class hl extends Ae{constructor(t=new De,e=new or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,a=e.count;s<a;s++)Qa.fromBufferAttribute(e,s-1),ja.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Qa.distanceTo(ja);t.setAttribute("lineDistance",new de(i,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=a,t.ray.intersectsSphere(Ta)===!1)return;oc.copy(s).invert(),Cs.copy(t.ray).applyMatrix4(oc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=f,m=p-1;v<m;v+=l){const g=h.getX(v),x=h.getX(v+1),w=Aa(this,t,Cs,c,g,x,v);w&&e.push(w)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(f),g=Aa(this,t,Cs,c,v,m,p-1);g&&e.push(g)}}else{const f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let v=f,m=p-1;v<m;v+=l){const g=Aa(this,t,Cs,c,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){const v=Aa(this,t,Cs,c,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Aa(n,t,e,i,s,a,r){const o=n.geometry.attributes.position;if(Qa.fromBufferAttribute(o,s),ja.fromBufferAttribute(o,a),e.distanceSqToSegment(Qa,ja,Kr,lc)>i)return;Kr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Kr);if(!(l<t.near||l>t.far))return{distance:l,point:lc.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}class dl extends Tn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const cc=new xe,Vo=new ol,Ra=new Gn,Ca=new P;class Ih extends Ae{constructor(t=new De,e=new dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=a,t.ray.intersectsSphere(Ra)===!1)return;cc.copy(s).invert(),Vo.copy(t.ray).applyMatrix4(cc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=u,v=f;p<v;p++){const m=l.getX(p);Ca.fromBufferAttribute(d,m),hc(Ca,m,c,s,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let p=u,v=f;p<v;p++)Ca.fromBufferAttribute(d,p),hc(Ca,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function hc(n,t,e,i,s,a,r){const o=Vo.distanceSqToPoint(n);if(o<e){const c=new P;Vo.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Nh extends ci{constructor(t=[],e=hs,i,s,a,r,o,c,l,h){super(t,e,i,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $s extends ci{constructor(t,e,i,s,a,r,o,c,l){super(t,e,i,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class us extends ci{constructor(t,e,i=Hi,s,a,r,o=si,c=si,l,h=Mn,d=1){if(h!==Mn&&h!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,a,r,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Uh extends us{constructor(t,e=Hi,i=hs,s,a,r=si,o=si,c,l=Mn){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,a,r,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class zh extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Me extends De{constructor(t=1,e=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,e,t,r,a,0),p("z","y","x",1,-1,i,e,-t,r,a,1),p("x","z","y",1,1,t,i,e,s,r,2),p("x","z","y",1,-1,t,i,-e,s,r,3),p("x","y","z",1,-1,t,e,i,s,a,4),p("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2));function p(v,m,g,x,w,_,T,R,y,b,L){const A=_/y,k=T/b,N=_/2,F=T/2,D=R/2,O=y+1,W=b+1;let B=0,st=0;const K=new P;for(let tt=0;tt<W;tt++){const it=tt*k-F;for(let Rt=0;Rt<O;Rt++){const Ut=Rt*A-N;K[v]=Ut*x,K[m]=it*w,K[g]=D,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[g]=R>0?1:-1,h.push(K.x,K.y,K.z),d.push(Rt/y),d.push(1-tt/b),B+=1}}for(let tt=0;tt<b;tt++)for(let it=0;it<y;it++){const Rt=u+it+O*tt,Ut=u+it+O*(tt+1),Y=u+(it+1)+O*(tt+1),ct=u+(it+1)+O*tt;c.push(Rt,Ut,ct),c.push(Ut,Y,ct),st+=6}o.addGroup(f,st,L),f+=st,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class an extends De{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new P,h=new at;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class we extends De{constructor(t=1,e=1,i=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],u=[],f=[];let p=0;const v=[],m=i/2;let g=0;x(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function x(){const _=new P,T=new P;let R=0;const y=(e-t)/i;for(let b=0;b<=a;b++){const L=[],A=b/a,k=A*(e-t)+t;for(let N=0;N<=s;N++){const F=N/s,D=F*c+o,O=Math.sin(D),W=Math.cos(D);T.x=k*O,T.y=-A*i+m,T.z=k*W,d.push(T.x,T.y,T.z),_.set(O,y,W).normalize(),u.push(_.x,_.y,_.z),f.push(F,1-A),L.push(p++)}v.push(L)}for(let b=0;b<s;b++)for(let L=0;L<a;L++){const A=v[L][b],k=v[L+1][b],N=v[L+1][b+1],F=v[L][b+1];(t>0||L!==0)&&(h.push(A,k,F),R+=3),(e>0||L!==a-1)&&(h.push(k,N,F),R+=3)}l.addGroup(g,R,0),g+=R}function w(_){const T=p,R=new at,y=new P;let b=0;const L=_===!0?t:e,A=_===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;const k=p;for(let N=0;N<=s;N++){const D=N/s*c+o,O=Math.cos(D),W=Math.sin(D);y.x=L*W,y.y=m*A,y.z=L*O,d.push(y.x,y.y,y.z),u.push(0,A,0),R.x=O*.5+.5,R.y=W*.5*A+.5,f.push(R.x,R.y),p++}for(let N=0;N<s;N++){const F=T+N,D=k+N;_===!0?h.push(D,D+1,F):h.push(D+1,D,F),b+=3}l.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pe extends we{constructor(t=1,e=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Pe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lr extends De{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const a=[],r=[];o(s),l(i),h(),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(a.slice(),3)),this.setAttribute("uv",new de(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const w=new P,_=new P,T=new P;for(let R=0;R<e.length;R+=3)f(e[R+0],w),f(e[R+1],_),f(e[R+2],T),c(w,_,T,x)}function c(x,w,_,T){const R=T+1,y=[];for(let b=0;b<=R;b++){y[b]=[];const L=x.clone().lerp(_,b/R),A=w.clone().lerp(_,b/R),k=R-b;for(let N=0;N<=k;N++)N===0&&b===R?y[b][N]=L:y[b][N]=L.clone().lerp(A,N/k)}for(let b=0;b<R;b++)for(let L=0;L<2*(R-b)-1;L++){const A=Math.floor(L/2);L%2===0?(u(y[b][A+1]),u(y[b+1][A]),u(y[b][A])):(u(y[b][A+1]),u(y[b+1][A+1]),u(y[b+1][A]))}}function l(x){const w=new P;for(let _=0;_<a.length;_+=3)w.x=a[_+0],w.y=a[_+1],w.z=a[_+2],w.normalize().multiplyScalar(x),a[_+0]=w.x,a[_+1]=w.y,a[_+2]=w.z}function h(){const x=new P;for(let w=0;w<a.length;w+=3){x.x=a[w+0],x.y=a[w+1],x.z=a[w+2];const _=m(x)/2/Math.PI+.5,T=g(x)/Math.PI+.5;r.push(_,1-T)}p(),d()}function d(){for(let x=0;x<r.length;x+=6){const w=r[x+0],_=r[x+2],T=r[x+4],R=Math.max(w,_,T),y=Math.min(w,_,T);R>.9&&y<.1&&(w<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),T<.2&&(r[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function f(x,w){const _=x*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function p(){const x=new P,w=new P,_=new P,T=new P,R=new at,y=new at,b=new at;for(let L=0,A=0;L<a.length;L+=9,A+=6){x.set(a[L+0],a[L+1],a[L+2]),w.set(a[L+3],a[L+4],a[L+5]),_.set(a[L+6],a[L+7],a[L+8]),R.set(r[A+0],r[A+1]),y.set(r[A+2],r[A+3]),b.set(r[A+4],r[A+5]),T.copy(x).add(w).add(_).divideScalar(3);const k=m(T);v(R,A+0,x,k),v(y,A+2,w,k),v(b,A+4,_,k)}}function v(x,w,_,T){T<0&&x.x===1&&(r[w]=x.x-1),_.x===0&&_.z===0&&(r[w]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.vertices,t.indices,t.radius,t.detail)}}class cr extends lr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cr(t.radius,t.detail)}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(s),e.push(a),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const a=i.length;let r;e?r=e:r=t*i[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(a-1);const h=i[s],u=i[s+1]-h,f=(r-h)/u;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=e||(r.isVector2?new at:new P);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new P,s=[],a=[],r=[],o=new P,c=new xe;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new P)}a[0]=new P,r[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(re(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,p))}r[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(re(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let p=1;p<=t;p++)a[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class ul extends Wi{constructor(t=0,e=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new at){const i=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Lu extends ul{constructor(t,e,i,s,a,r){super(t,e,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function fl(){let n=0,t=0,e=0,i=0;function s(a,r,o,c){n=a,t=o,e=-3*a+3*r-2*o-c,i=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,d){let u=(r-a)/l-(o-a)/(l+h)+(o-r)/h,f=(o-r)/h-(c-r)/(h+d)+(c-o)/d;u*=h,f*=h,s(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return n+t*a+e*r+i*o}}}const dc=new P,uc=new P,Yr=new fl,Zr=new fl,Jr=new fl;class fs extends Wi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){const i=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%a]:(uc.subVectors(s[0],s[1]).add(s[0]),l=uc);const d=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(dc.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=dc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Yr.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,v,m),Zr.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,v,m),Jr.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Yr.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Zr.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Jr.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Yr.calc(c),Zr.calc(c),Jr.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fc(n,t,e,i,s){const a=(i-t)*.5,r=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+a+r)*c+(-3*e+3*i-2*a-r)*o+a*n+e}function Iu(n,t){const e=1-n;return e*e*t}function Nu(n,t){return 2*(1-n)*n*t}function Uu(n,t){return n*n*t}function Os(n,t,e,i){return Iu(n,t)+Nu(n,e)+Uu(n,i)}function zu(n,t){const e=1-n;return e*e*e*t}function Fu(n,t){const e=1-n;return 3*e*e*n*t}function Ou(n,t){return 3*(1-n)*n*n*t}function Bu(n,t){return n*n*n*t}function Bs(n,t,e,i,s){return zu(n,t)+Fu(n,e)+Ou(n,i)+Bu(n,s)}class Fh extends Wi{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){const i=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Bs(t,s.x,a.x,r.x,o.x),Bs(t,s.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gu extends Wi{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){const i=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Bs(t,s.x,a.x,r.x,o.x),Bs(t,s.y,a.y,r.y,o.y),Bs(t,s.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Oh extends Wi{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hu extends Wi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bh extends Wi{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,s=this.v0,a=this.v1,r=this.v2;return i.set(Os(t,s.x,a.x,r.x),Os(t,s.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gh extends Wi{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){const i=e,s=this.v0,a=this.v1,r=this.v2;return i.set(Os(t,s.x,a.x,r.x),Os(t,s.y,a.y,r.y),Os(t,s.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hh extends Wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(fc(o,c.x,l.x,h.x,d.x),fc(o,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var tr=Object.freeze({__proto__:null,ArcCurve:Lu,CatmullRomCurve3:fs,CubicBezierCurve:Fh,CubicBezierCurve3:Gu,EllipseCurve:ul,LineCurve:Oh,LineCurve3:Hu,QuadraticBezierCurve:Bh,QuadraticBezierCurve3:Gh,SplineCurve:Hh});class Vu extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tr[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const r=s[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new tr[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class pc extends Vu{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Oh(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const a=new Bh(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,a,r){const o=new Fh(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Hh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,a,r){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,a,r),this}absarc(t,e,i,s,a,r){return this.absellipse(t,e,i,i,s,a,r),this}ellipse(t,e,i,s,a,r,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,a,r,o,c),this}absellipse(t,e,i,s,a,r,o,c){const l=new ul(t,e,i,s,a,r,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Qs extends pc{constructor(t){super(t),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new pc().fromJSON(s))}return this}}function Wu(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let a=Vh(n,0,s,e,!0);const r=[];if(!a||a.next===a.prev)return r;let o,c,l;if(i&&(a=Zu(n,t,a,e)),n.length>80*e){o=n[0],c=n[1];let h=o,d=c;for(let u=e;u<s;u+=e){const f=n[u],p=n[u+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Ys(a,r,e,o,c,l,0),r}function Vh(n,t,e,i,s){let a;if(s===of(n,t,e,i)>0)for(let r=t;r<e;r+=i)a=mc(r/i|0,n[r],n[r+1],a);else for(let r=e-i;r>=t;r-=i)a=mc(r/i|0,n[r],n[r+1],a);return a&&ps(a,a.next)&&(Js(a),a=a.next),a}function Fn(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ps(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Js(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ys(n,t,e,i,s,a,r){if(!n)return;!r&&a&&tf(n,i,s,a);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(a?Xu(n,i,s,a):qu(n)){t.push(c.i,n.i,l.i),Js(n),n=l.next,o=l.next;continue}if(n=l,n===o){r?r===1?(n=Ku(Fn(n),t),Ys(n,t,e,i,s,a,2)):r===2&&Yu(n,t,e,i,s,a):Ys(Fn(n),t,e,i,s,a,1);break}}}function qu(n){const t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;const s=t.x,a=e.x,r=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,a,r),d=Math.min(o,c,l),u=Math.max(s,a,r),f=Math.max(o,c,l);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Us(s,o,a,c,r,l,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xu(n,t,e,i){const s=n.prev,a=n,r=n.next;if(Ue(s,a,r)>=0)return!1;const o=s.x,c=a.x,l=r.x,h=s.y,d=a.y,u=r.y,f=Math.min(o,c,l),p=Math.min(h,d,u),v=Math.max(o,c,l),m=Math.max(h,d,u),g=Wo(f,p,t,e,i),x=Wo(v,m,t,e,i);let w=n.prevZ,_=n.nextZ;for(;w&&w.z>=g&&_&&_.z<=x;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==r&&Us(o,h,c,d,l,u,w.x,w.y)&&Ue(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==r&&Us(o,h,c,d,l,u,_.x,_.y)&&Ue(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==r&&Us(o,h,c,d,l,u,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==r&&Us(o,h,c,d,l,u,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ku(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ps(i,s)&&qh(i,e,e.next,s)&&Zs(i,s)&&Zs(s,i)&&(t.push(i.i,e.i,s.i),Js(e),Js(e.next),e=n=s),e=e.next}while(e!==n);return Fn(e)}function Yu(n,t,e,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&sf(r,o)){let c=Xh(r,o);r=Fn(r,r.next),c=Fn(c,c.next),Ys(r,t,e,i,s,a,0),Ys(c,t,e,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function Zu(n,t,e,i){const s=[];for(let a=0,r=t.length;a<r;a++){const o=t[a]*i,c=a<r-1?t[a+1]*i:n.length,l=Vh(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(nf(l))}s.sort(Ju);for(let a=0;a<s.length;a++)e=$u(s[a],e);return e}function Ju(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function $u(n,t){const e=Qu(n,t);if(!e)return t;const i=Xh(e,n);return Fn(i,i.next),Fn(e,e.next)}function Qu(n,t){let e=t;const i=n.x,s=n.y;let a=-1/0,r;if(ps(n,e))return e;do{if(ps(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>a&&(a=d,r=e.x<e.next.x?e:e.next,d===i))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,c=r.x,l=r.y;let h=1/0;e=r;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Wh(s<l?i:a,s,c,l,s<l?a:i,s,e.x,e.y)){const d=Math.abs(s-e.y)/(i-e.x);Zs(e,n)&&(d<h||d===h&&(e.x>r.x||e.x===r.x&&ju(r,e)))&&(r=e,h=d)}e=e.next}while(e!==o);return r}function ju(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function tf(n,t,e,i){let s=n;do s.z===0&&(s.z=Wo(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ef(s)}function ef(n){let t,e=1;do{let i=n,s;n=null;let a=null;for(t=0;i;){t++;let r=i,o=0;for(let l=0;l<e&&(o++,r=r.nextZ,!!r);l++);let c=e;for(;o>0||c>0&&r;)o!==0&&(c===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,c--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=r}a.nextZ=null,e*=2}while(t>1);return n}function Wo(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function nf(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Wh(n,t,e,i,s,a,r,o){return(s-r)*(t-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(s-r)*(i-o)}function Us(n,t,e,i,s,a,r,o){return!(n===r&&t===o)&&Wh(n,t,e,i,s,a,r,o)}function sf(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!af(n,t)&&(Zs(n,t)&&Zs(t,n)&&rf(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||ps(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ps(n,t){return n.x===t.x&&n.y===t.y}function qh(n,t,e,i){const s=Pa(Ue(n,t,e)),a=Pa(Ue(n,t,i)),r=Pa(Ue(e,i,n)),o=Pa(Ue(e,i,t));return!!(s!==a&&r!==o||s===0&&ka(n,e,t)||a===0&&ka(n,i,t)||r===0&&ka(e,n,i)||o===0&&ka(e,t,i))}function ka(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Pa(n){return n>0?1:n<0?-1:0}function af(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&qh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Zs(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function rf(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,a=(n.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&s<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xh(n,t){const e=qo(n.i,n.x,n.y),i=qo(t.i,t.x,t.y),s=n.next,a=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function mc(n,t,e,i){const s=qo(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Js(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qo(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function of(n,t,e,i){let s=0;for(let a=t,r=e-i;a<e;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}class lf{static triangulate(t,e,i=2){return Wu(t,e,i)}}class tn{static area(t){const e=t.length;let i=0;for(let s=e-1,a=0;a<e;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return tn.area(t)<0}static triangulateShape(t,e){const i=[],s=[],a=[];gc(t),vc(i,t);let r=t.length;e.forEach(gc);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,vc(i,e[c]);const o=lf.triangulate(i,s);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}}function gc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function vc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class pl extends De{constructor(t=new Qs([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];r(l)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(a,2)),this.computeVertexNormals();function r(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:cf;let w,_=!1,T,R,y,b;if(g){w=g.getSpacedPoints(h),_=!0,u=!1;const nt=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,nt),R=new P,y=new P,b=new P}u||(m=0,f=0,p=0,v=0);const L=o.extractPoints(l);let A=L.shape;const k=L.holes;if(!tn.isClockWise(A)){A=A.reverse();for(let nt=0,pt=k.length;nt<pt;nt++){const dt=k[nt];tn.isClockWise(dt)&&(k[nt]=dt.reverse())}}function F(nt){const dt=10000000000000001e-36;let Pt=nt[0];for(let St=1;St<=nt.length;St++){const $t=St%nt.length,Ft=nt[$t],ae=Ft.x-Pt.x,oe=Ft.y-Pt.y,ge=ae*ae+oe*oe,z=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Pt.x),Math.abs(Pt.y)),He=dt*z*z;if(ge<=He){nt.splice($t,1),St--;continue}Pt=Ft}}F(A),k.forEach(F);const D=k.length,O=A;for(let nt=0;nt<D;nt++){const pt=k[nt];A=A.concat(pt)}function W(nt,pt,dt){return pt||me("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(pt,dt)}const B=A.length;function st(nt,pt,dt){let Pt,St,$t;const Ft=nt.x-pt.x,ae=nt.y-pt.y,oe=dt.x-nt.x,ge=dt.y-nt.y,z=Ft*Ft+ae*ae,He=Ft*ge-ae*oe;if(Math.abs(He)>Number.EPSILON){const ne=Math.sqrt(z),Ee=Math.sqrt(oe*oe+ge*ge),_t=pt.x-ae/ne,ze=pt.y+Ft/ne,Wt=dt.x-ge/Ee,Yt=dt.y+oe/Ee,C=((Wt-_t)*ge-(Yt-ze)*oe)/(Ft*ge-ae*oe);Pt=_t+Ft*C-nt.x,St=ze+ae*C-nt.y;const S=Pt*Pt+St*St;if(S<=2)return new at(Pt,St);$t=Math.sqrt(S/2)}else{let ne=!1;Ft>Number.EPSILON?oe>Number.EPSILON&&(ne=!0):Ft<-Number.EPSILON?oe<-Number.EPSILON&&(ne=!0):Math.sign(ae)===Math.sign(ge)&&(ne=!0),ne?(Pt=-ae,St=Ft,$t=Math.sqrt(z)):(Pt=Ft,St=ae,$t=Math.sqrt(z/2))}return new at(Pt/$t,St/$t)}const K=[];for(let nt=0,pt=O.length,dt=pt-1,Pt=nt+1;nt<pt;nt++,dt++,Pt++)dt===pt&&(dt=0),Pt===pt&&(Pt=0),K[nt]=st(O[nt],O[dt],O[Pt]);const tt=[];let it,Rt=K.concat();for(let nt=0,pt=D;nt<pt;nt++){const dt=k[nt];it=[];for(let Pt=0,St=dt.length,$t=St-1,Ft=Pt+1;Pt<St;Pt++,$t++,Ft++)$t===St&&($t=0),Ft===St&&(Ft=0),it[Pt]=st(dt[Pt],dt[$t],dt[Ft]);tt.push(it),Rt=Rt.concat(it)}let Ut;if(m===0)Ut=tn.triangulateShape(O,k);else{const nt=[],pt=[];for(let dt=0;dt<m;dt++){const Pt=dt/m,St=f*Math.cos(Pt*Math.PI/2),$t=p*Math.sin(Pt*Math.PI/2)+v;for(let Ft=0,ae=O.length;Ft<ae;Ft++){const oe=W(O[Ft],K[Ft],$t);Vt(oe.x,oe.y,-St),Pt===0&&nt.push(oe)}for(let Ft=0,ae=D;Ft<ae;Ft++){const oe=k[Ft];it=tt[Ft];const ge=[];for(let z=0,He=oe.length;z<He;z++){const ne=W(oe[z],it[z],$t);Vt(ne.x,ne.y,-St),Pt===0&&ge.push(ne)}Pt===0&&pt.push(ge)}}Ut=tn.triangulateShape(nt,pt)}const Y=Ut.length,ct=p+v;for(let nt=0;nt<B;nt++){const pt=u?W(A[nt],Rt[nt],ct):A[nt];_?(y.copy(T.normals[0]).multiplyScalar(pt.x),R.copy(T.binormals[0]).multiplyScalar(pt.y),b.copy(w[0]).add(y).add(R),Vt(b.x,b.y,b.z)):Vt(pt.x,pt.y,0)}for(let nt=1;nt<=h;nt++)for(let pt=0;pt<B;pt++){const dt=u?W(A[pt],Rt[pt],ct):A[pt];_?(y.copy(T.normals[nt]).multiplyScalar(dt.x),R.copy(T.binormals[nt]).multiplyScalar(dt.y),b.copy(w[nt]).add(y).add(R),Vt(b.x,b.y,b.z)):Vt(dt.x,dt.y,d/h*nt)}for(let nt=m-1;nt>=0;nt--){const pt=nt/m,dt=f*Math.cos(pt*Math.PI/2),Pt=p*Math.sin(pt*Math.PI/2)+v;for(let St=0,$t=O.length;St<$t;St++){const Ft=W(O[St],K[St],Pt);Vt(Ft.x,Ft.y,d+dt)}for(let St=0,$t=k.length;St<$t;St++){const Ft=k[St];it=tt[St];for(let ae=0,oe=Ft.length;ae<oe;ae++){const ge=W(Ft[ae],it[ae],Pt);_?Vt(ge.x,ge.y+w[h-1].y,w[h-1].x+dt):Vt(ge.x,ge.y,d+dt)}}}kt(),Ht();function kt(){const nt=s.length/3;if(u){let pt=0,dt=B*pt;for(let Pt=0;Pt<Y;Pt++){const St=Ut[Pt];Ce(St[2]+dt,St[1]+dt,St[0]+dt)}pt=h+m*2,dt=B*pt;for(let Pt=0;Pt<Y;Pt++){const St=Ut[Pt];Ce(St[0]+dt,St[1]+dt,St[2]+dt)}}else{for(let pt=0;pt<Y;pt++){const dt=Ut[pt];Ce(dt[2],dt[1],dt[0])}for(let pt=0;pt<Y;pt++){const dt=Ut[pt];Ce(dt[0]+B*h,dt[1]+B*h,dt[2]+B*h)}}i.addGroup(nt,s.length/3-nt,0)}function Ht(){const nt=s.length/3;let pt=0;Et(O,pt),pt+=O.length;for(let dt=0,Pt=k.length;dt<Pt;dt++){const St=k[dt];Et(St,pt),pt+=St.length}i.addGroup(nt,s.length/3-nt,1)}function Et(nt,pt){let dt=nt.length;for(;--dt>=0;){const Pt=dt;let St=dt-1;St<0&&(St=nt.length-1);for(let $t=0,Ft=h+m*2;$t<Ft;$t++){const ae=B*$t,oe=B*($t+1),ge=pt+Pt+ae,z=pt+St+ae,He=pt+St+oe,ne=pt+Pt+oe;qt(ge,z,He,ne)}}}function Vt(nt,pt,dt){c.push(nt),c.push(pt),c.push(dt)}function Ce(nt,pt,dt){ie(nt),ie(pt),ie(dt);const Pt=s.length/3,St=x.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);se(St[0]),se(St[1]),se(St[2])}function qt(nt,pt,dt,Pt){ie(nt),ie(pt),ie(Pt),ie(pt),ie(dt),ie(Pt);const St=s.length/3,$t=x.generateSideWallUV(i,s,St-6,St-3,St-2,St-1);se($t[0]),se($t[1]),se($t[3]),se($t[1]),se($t[2]),se($t[3])}function ie(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function se(nt){a.push(nt.x),a.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return hf(e,i,t)}static fromJSON(t,e){const i=[];for(let a=0,r=t.shapes.length;a<r;a++){const o=e[t.shapes[a]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tr[s.type]().fromJSON(s)),new pl(i,t.options)}}const cf={generateTopUV:function(n,t,e,i,s){const a=t[e*3],r=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new at(a,r),new at(o,c),new at(l,h)]},generateSideWallUV:function(n,t,e,i,s,a){const r=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[a*3],m=t[a*3+1],g=t[a*3+2];return Math.abs(o-h)<Math.abs(r-l)?[new at(r,1-c),new at(l,1-d),new at(u,1-p),new at(v,1-g)]:[new at(o,1-c),new at(h,1-d),new at(f,1-p),new at(m,1-g)]}};function hf(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const a=n[i];e.shapes.push(a.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Gs extends lr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gs(t.radius,t.detail)}}class Be extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const x=g*u-r;for(let w=0;w<l;w++){const _=w*d-a;p.push(_,-x,0),v.push(0,0,1),m.push(w/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){const w=x+l*g,_=x+l*(g+1),T=x+1+l*(g+1),R=x+1+l*g;f.push(w,_,R),f.push(_,T,R)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.widthSegments,t.heightSegments)}}class hr extends De{constructor(t=new Qs([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],a=[],r=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(r,2));function l(h){const d=s.length/3,u=h.extractPoints(e);let f=u.shape;const p=u.holes;tn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const x=p[m];tn.isClockWise(x)===!0&&(p[m]=x.reverse())}const v=tn.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){const x=f[m];s.push(x.x,x.y,0),a.push(0,0,1),r.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){const x=v[m],w=x[0]+d,_=x[1]+d,T=x[2]+d;i.push(w,_,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return df(e,t)}static fromJSON(t,e){const i=[];for(let s=0,a=t.shapes.length;s<a;s++){const r=e[t.shapes[s]];i.push(r)}return new hr(i,t.curveSegments)}}function df(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Ti extends De{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let l=0;const h=[],d=new P,u=new P,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){const x=[],w=g/i,_=r+w*o,T=t*Math.cos(_),R=Math.sqrt(t*t-T*T);let y=0;g===0&&r===0?y=.5/e:g===i&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){const L=b/e,A=s+L*a;d.x=-R*Math.cos(A),d.y=T,d.z=R*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(L+y,1-w),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){const w=h[g][x+1],_=h[g][x],T=h[g+1][x],R=h[g+1][x+1];(g!==0||r>0)&&f.push(w,_,R),(g!==i-1||c<Math.PI)&&f.push(_,T,R)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class js extends De{constructor(t=1,e=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],l=[],h=[],d=[],u=new P,f=new P,p=new P;for(let v=0;v<=i;v++){const m=r+v/i*o;for(let g=0;g<=s;g++){const x=g/s*a;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,w=(s+1)*(v-1)+m,_=(s+1)*v+m;c.push(g,x,_),c.push(x,w,_)}this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class ms extends De{constructor(t=new Gh(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new P,c=new P,l=new at;let h=new P;const d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function v(){for(let w=0;w<e;w++)m(w);m(a===!1?e:0),x(),g()}function m(w){h=t.getPointAt(w/e,h);const _=r.normals[w],T=r.binormals[w];for(let R=0;R<=s;R++){const y=R/s*Math.PI*2,b=Math.sin(y),L=-Math.cos(y);c.x=L*_.x+b*T.x,c.y=L*_.y+b*T.y,c.z=L*_.z+b*T.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=e;w++)for(let _=1;_<=s;_++){const T=(s+1)*(w-1)+(_-1),R=(s+1)*w+(_-1),y=(s+1)*w+_,b=(s+1)*(w-1)+_;p.push(T,R,b),p.push(R,y,b)}}function x(){for(let w=0;w<=e;w++)for(let _=0;_<=s;_++)l.x=w/e,l.y=_/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ms(new tr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function gs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(yc(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(yc(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][i]=a}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ui(n){const t={};for(let e=0;e<n.length;e++){const i=gs(n[e]);for(const s in i)t[s]=i[s]}return t}function yc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function uf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Kh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const ff={clone:gs,merge:ui};var pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sn extends Tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pf,this.fragmentShader=mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[i].value=new at().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class gf extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ke extends Tn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vf extends Tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class yf extends Tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class dr extends Ae{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Yh extends dr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const $r=new xe,xc=new P,_c=new P;class Zh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(xc),_c.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_c),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){$r.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($r,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,c=s?s.x/a.x:0,l=s?s.y/a.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply($r)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Da=new P,La=new vs,zi=new P;class Jh extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Da,La,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,La,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Da,La,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,La,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const fn=new P,bc=new at,Mc=new at;class vi extends Jh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fn.x,fn.y).multiplyScalar(-t/fn.z),fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fn.x,fn.y).multiplyScalar(-t/fn.z)}getViewSize(t,e){return this.getViewBounds(t,bc,Mc),e.subVectors(Mc,bc)}setViewOffset(t,e,i,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class xf extends Zh{constructor(){super(new vi(90,1,.5,500)),this.isPointLightShadow=!0}}class ur extends dr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class $h extends Jh{constructor(t=-1,e=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _f extends Zh{constructor(){super(new $h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class er extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new _f}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class bf extends dr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const ns=-90,ss=1;class Xo extends Ae{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vi(ns,ss,t,e);s.layers=this.layers,this.add(s);const a=new vi(ns,ss,t,e);a.layers=this.layers,this.add(a);const r=new vi(ns,ss,t,e);r.layers=this.layers,this.add(r);const o=new vi(ns,ss,t,e);o.layers=this.layers,this.add(o);const c=new vi(ns,ss,t,e);c.layers=this.layers,this.add(c);const l=new vi(ns,ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Mf extends vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Sc(n,t,e,i){const s=Sf(i);switch(e){case vh:return n*t;case il:return n*t/s.components*s.byteLength;case nl:return n*t/s.components*s.byteLength;case zn:return n*t*2/s.components*s.byteLength;case sl:return n*t*2/s.components*s.byteLength;case yh:return n*t*3/s.components*s.byteLength;case Bi:return n*t*4/s.components*s.byteLength;case al:return n*t*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uo:case po:return Math.max(n,16)*Math.max(t,8)/4;case ho:case fo:return Math.max(n,8)*Math.max(t,8)/2;case mo:case go:case yo:case xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vo:case qa:case _o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case So:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case To:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Co:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ko:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Po:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Io:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case No:case Uo:case zo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fo:case Oo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xa:case Bo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sf(n){switch(n){case yi:case fh:return{byteLength:1,components:1};case qs:case ph:case Vi:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Hi:case jo:case Ni:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$o}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$o);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qh(){let n=null,t=!1,e=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function wf(n){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tf=`#ifdef USE_ALPHAHASH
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
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lf=`#ifdef USE_BATCHING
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
#endif`,If=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yf=`#define PI 3.141592653589793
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
} // validated`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bp=`PhysicalMaterial material;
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
#endif`,Mp=`uniform sampler2D dfgLUT;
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
}`,Sp=`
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ip=`#if defined( USE_POINTS_UV )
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
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform float backgroundBlurriness;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,L0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,X0=`#define PHONG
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
}`,K0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,$0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,em=`uniform vec3 color;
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
}`,im=`uniform float rotation;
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
}`,nm=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Ef,alphahash_pars_fragment:Tf,alphamap_fragment:Af,alphamap_pars_fragment:Rf,alphatest_fragment:Cf,alphatest_pars_fragment:kf,aomap_fragment:Pf,aomap_pars_fragment:Df,batching_pars_vertex:Lf,batching_vertex:If,begin_vertex:Nf,beginnormal_vertex:Uf,bsdfs:zf,iridescence_fragment:Ff,bumpmap_pars_fragment:Of,clipping_planes_fragment:Bf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Vf,color_fragment:Wf,color_pars_fragment:qf,color_pars_vertex:Xf,color_vertex:Kf,common:Yf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:Jf,displacementmap_vertex:$f,emissivemap_fragment:Qf,emissivemap_pars_fragment:jf,colorspace_fragment:tp,colorspace_pars_fragment:ep,envmap_fragment:ip,envmap_common_pars_fragment:np,envmap_pars_fragment:sp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:gp,envmap_vertex:rp,fog_vertex:op,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:hp,gradientmap_pars_fragment:dp,lightmap_pars_fragment:up,lights_lambert_fragment:fp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:vp,lights_toon_pars_fragment:yp,lights_phong_fragment:xp,lights_phong_pars_fragment:_p,lights_physical_fragment:bp,lights_physical_pars_fragment:Mp,lights_fragment_begin:Sp,lights_fragment_maps:wp,lights_fragment_end:Ep,lightprobes_pars_fragment:Tp,logdepthbuf_fragment:Ap,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Cp,logdepthbuf_vertex:kp,map_fragment:Pp,map_pars_fragment:Dp,map_particle_fragment:Lp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Up,morphinstance_vertex:zp,morphcolor_vertex:Fp,morphnormal_vertex:Op,morphtarget_pars_vertex:Bp,morphtarget_vertex:Gp,normal_fragment_begin:Hp,normal_fragment_maps:Vp,normal_pars_fragment:Wp,normal_pars_vertex:qp,normal_vertex:Xp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:$p,opaque_fragment:Qp,packing:jp,premultiplied_alpha_fragment:t0,project_vertex:e0,dithering_fragment:i0,dithering_pars_fragment:n0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:o0,shadowmap_vertex:l0,shadowmask_pars_fragment:c0,skinbase_vertex:h0,skinning_pars_vertex:d0,skinning_vertex:u0,skinnormal_vertex:f0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:v0,transmission_fragment:y0,transmission_pars_fragment:x0,uv_pars_fragment:_0,uv_pars_vertex:b0,uv_vertex:M0,worldpos_vertex:S0,background_vert:w0,background_frag:E0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:k0,depth_frag:P0,distance_vert:D0,distance_frag:L0,equirect_vert:I0,equirect_frag:N0,linedashed_vert:U0,linedashed_frag:z0,meshbasic_vert:F0,meshbasic_frag:O0,meshlambert_vert:B0,meshlambert_frag:G0,meshmatcap_vert:H0,meshmatcap_frag:V0,meshnormal_vert:W0,meshnormal_frag:q0,meshphong_vert:X0,meshphong_frag:K0,meshphysical_vert:Y0,meshphysical_frag:Z0,meshtoon_vert:J0,meshtoon_frag:$0,points_vert:Q0,points_frag:j0,shadow_vert:tm,shadow_frag:em,sprite_vert:im,sprite_frag:nm},At={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Oi={basic:{uniforms:ui([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:ui([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:ui([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:ui([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:ui([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:ui([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:ui([At.points,At.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:ui([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:ui([At.common,At.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:ui([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:ui([At.sprite,At.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:ui([At.common,At.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:ui([At.lights,At.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Oi.physical={uniforms:ui([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Ia={r:0,b:0,g:0},sm=new xe,jh=new Zt;jh.set(-1,0,0,0,1,0,0,0,1);function am(n,t,e,i,s,a){const r=new Nt(0);let o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){const _=x.backgroundBlurriness>0;w=t.get(w,_)}return w}function p(x){let w=!1;const _=f(x);_===null?m(r,o):_&&_.isColor&&(m(_,1),w=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,w){const _=f(w);_&&_.isCubeTexture?(l===void 0&&(l=new Q(new Me(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:gs(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,R,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(jh),l.material.toneMapped=ue.getTransfer(_.colorSpace)!==be,(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Q(new Be(2,2),new Sn({name:"BackgroundMaterial",uniforms:gs(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ue.getTransfer(_.colorSpace)!==be,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,w){x.getRGB(Ia,Kh(n)),e.buffers.color.setClear(Ia.r,Ia.g,Ia.b,w,a)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,w=1){r.set(x),o=w,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(r,o)},render:p,addToRenderList:v,dispose:g}}function rm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let a=s,r=!1;function o(k,N,F,D,O){let W=!1;const B=d(k,D,F,N);a!==B&&(a=B,l(a.object)),W=f(k,D,F,O),W&&p(k,D,F,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,_(k,N,F,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(k){return n.bindVertexArray(k)}function h(k){return n.deleteVertexArray(k)}function d(k,N,F,D){const O=D.wireframe===!0;let W=i[N.id];W===void 0&&(W={},i[N.id]=W);const B=k.isInstancedMesh===!0?k.id:0;let st=W[B];st===void 0&&(st={},W[B]=st);let K=st[F.id];K===void 0&&(K={},st[F.id]=K);let tt=K[O];return tt===void 0&&(tt=u(c()),K[O]=tt),tt}function u(k){const N=[],F=[],D=[];for(let O=0;O<e;O++)N[O]=0,F[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:D,object:k,attributes:{},index:null}}function f(k,N,F,D){const O=a.attributes,W=N.attributes;let B=0;const st=F.getAttributes();for(const K in st)if(st[K].location>=0){const it=O[K];let Rt=W[K];if(Rt===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(Rt=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(Rt=k.instanceColor)),it===void 0||it.attribute!==Rt||Rt&&it.data!==Rt.data)return!0;B++}return a.attributesNum!==B||a.index!==D}function p(k,N,F,D){const O={},W=N.attributes;let B=0;const st=F.getAttributes();for(const K in st)if(st[K].location>=0){let it=W[K];it===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(it=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(it=k.instanceColor));const Rt={};Rt.attribute=it,it&&it.data&&(Rt.data=it.data),O[K]=Rt,B++}a.attributes=O,a.attributesNum=B,a.index=D}function v(){const k=a.newAttributes;for(let N=0,F=k.length;N<F;N++)k[N]=0}function m(k){g(k,0)}function g(k,N){const F=a.newAttributes,D=a.enabledAttributes,O=a.attributeDivisors;F[k]=1,D[k]===0&&(n.enableVertexAttribArray(k),D[k]=1),O[k]!==N&&(n.vertexAttribDivisor(k,N),O[k]=N)}function x(){const k=a.newAttributes,N=a.enabledAttributes;for(let F=0,D=N.length;F<D;F++)N[F]!==k[F]&&(n.disableVertexAttribArray(F),N[F]=0)}function w(k,N,F,D,O,W,B){B===!0?n.vertexAttribIPointer(k,N,F,O,W):n.vertexAttribPointer(k,N,F,D,O,W)}function _(k,N,F,D){v();const O=D.attributes,W=F.getAttributes(),B=N.defaultAttributeValues;for(const st in W){const K=W[st];if(K.location>=0){let tt=O[st];if(tt===void 0&&(st==="instanceMatrix"&&k.instanceMatrix&&(tt=k.instanceMatrix),st==="instanceColor"&&k.instanceColor&&(tt=k.instanceColor)),tt!==void 0){const it=tt.normalized,Rt=tt.itemSize,Ut=t.get(tt);if(Ut===void 0)continue;const Y=Ut.buffer,ct=Ut.type,kt=Ut.bytesPerElement,Ht=ct===n.INT||ct===n.UNSIGNED_INT||tt.gpuType===jo;if(tt.isInterleavedBufferAttribute){const Et=tt.data,Vt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Ce=tt.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let qt=0;qt<K.locationSize;qt++)g(K.location+qt,Et.meshPerAttribute);k.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let qt=0;qt<K.locationSize;qt++)m(K.location+qt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let qt=0;qt<K.locationSize;qt++)w(K.location+qt,Rt/K.locationSize,ct,it,Vt*kt,(Ce+Rt/K.locationSize*qt)*kt,Ht)}else{if(tt.isInstancedBufferAttribute){for(let Et=0;Et<K.locationSize;Et++)g(K.location+Et,tt.meshPerAttribute);k.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Et=0;Et<K.locationSize;Et++)m(K.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Et=0;Et<K.locationSize;Et++)w(K.location+Et,Rt/K.locationSize,ct,it,Rt*kt,Rt/K.locationSize*Et*kt,Ht)}}else if(B!==void 0){const it=B[st];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(K.location,it);break;case 3:n.vertexAttrib3fv(K.location,it);break;case 4:n.vertexAttrib4fv(K.location,it);break;default:n.vertexAttrib1fv(K.location,it)}}}}x()}function T(){L();for(const k in i){const N=i[k];for(const F in N){const D=N[F];for(const O in D){const W=D[O];for(const B in W)h(W[B].object),delete W[B];delete D[O]}}delete i[k]}}function R(k){if(i[k.id]===void 0)return;const N=i[k.id];for(const F in N){const D=N[F];for(const O in D){const W=D[O];for(const B in W)h(W[B].object),delete W[B];delete D[O]}}delete i[k.id]}function y(k){for(const N in i){const F=i[N];for(const D in F){const O=F[D];if(O[k.id]===void 0)continue;const W=O[k.id];for(const B in W)h(W[B].object),delete W[B];delete O[k.id]}}}function b(k){for(const N in i){const F=i[N],D=k.isInstancedMesh===!0?k.id:0,O=F[D];if(O!==void 0){for(const W in O){const B=O[W];for(const st in B)h(B[st].object),delete B[st];delete O[W]}delete F[D],Object.keys(F).length===0&&delete i[N]}}}function L(){A(),r=!0,a!==s&&(a=s,l(a.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function om(n,t,e){let i;function s(c){i=c}function a(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function r(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function lm(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(y){return!(y!==Bi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){const b=y===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==yi&&y!==Ni&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:_,maxSamples:T,samples:R}}function cm(n){const t=this;let e=null,i=0,s=!1,a=!1;const r=new pn,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||a&&!m)a?h(null):l();else{const x=a?0:i,w=x*4;let _=g.clippingState||null;c.value=_,_=h(p,u,w,f);for(let T=0;T!==w;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,p!==!0||m===null){const g=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,_=f;w!==v;++w,_+=4)r.copy(d[w]).applyMatrix4(x,o),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}class ml extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Nh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Me(5,5,5),a=new Sn({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fi,blending:os});a.uniforms.tEquirect.value=e;const r=new Q(s,a),o=e.minFilter;return e.minFilter===vn&&(e.minFilter=pi),new Xo(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(a)}}const wc=256,hm=3,dm=20,td=256,ed=16,um=3,fm=new P,pm=new Nt;class ir{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xo(1,10,null),this._boxMesh=new Q(new Me(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,a={}){const{size:r=256,position:o=fm}=a,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(pm));const m=new Xo(i,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wc,cu(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Ws?this._setSize(t.image.length===0?wc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Ec(t,!1,!1),i=Math.log2(t)-hm;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ec(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===hs||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mm(),this._integrationMaterial=gm());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/ed);for(let r=0;r<=i;r++){const o=ir.lodToRoughness(r,i);if(r>i-um)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(td*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vm());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}}function Ec(n,t,e){return new ml(n,{minFilter:vn,generateMipmaps:t,type:Vi,colorSpace:Ka,depthBuffer:e})}function ta(n,t,e){return new Sn({name:n,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:fi,blending:os,depthTest:!1,depthWrite:!1})}function mm(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${td}u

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
	`)}function gm(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ed}},`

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
	`)}function vm(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dm}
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
	`)}function Tc(){return ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ac(){return ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ym(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===_r||f===br)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new ml(p.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===_r||f===br,v=f===hs||f===Ws;if(p||v){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new ir(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return p&&x&&x.height>0||v&&x&&c(x)?(i===null&&(i=new ir(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===_r?u.mapping=hs:f===br&&(u.mapping=Ws),u}function c(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function l(u){const f=u.target;f.removeEventListener("dispose",l);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function xm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Va("WebGLRenderer: "+i+" extension not supported."),s}}}function _m(n,t,e,i){const s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);const v=a.get(p);v&&(t.remove(v),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)t.update(v[m],n.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?Ph:kh,_=new w(Math.ceil(x/3)*6,1),T=_.array;if(v!==null){const y=v.array;g=v.version;for(let b=0,L=0;b<x;b+=3){const A=y[b+0],k=y[b+1],N=y[b+2];T[L++]=A,T[L++]=k,T[L++]=k,T[L++]=N,T[L++]=N,T[L++]=A}}else{g=m.version;for(let y=0,b=0;y<x;y+=3){const L=y+0,A=y+1,k=y+2;T[b++]=L,T[b++]=A,T[b++]=A,T[b++]=k,T[b++]=k,T[b++]=L}}_.version=g;const R=a.get(p);R&&t.remove(R),a.set(p,_)}function u(p){const v=a.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return a.get(p)}function f(){for(const p in s){const v=s[p].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function bm(n,t,e){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,u){n.drawElements(i,u,a,d*r),e.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,a,d*r,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Mm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:me("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Sm(n,t,e){const i=new WeakMap,s=new Ne;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let A=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",A)};var f=A;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let T=o.attributes.position.count*_,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const y=new Float32Array(T*R*4*d),b=new Th(y,T,R,d);b.type=Ni,b.needsUpdate=!0;const L=_*4;for(let k=0;k<d;k++){const N=g[k],F=x[k],D=w[k],O=T*R*4*k;for(let W=0;W<N.count;W++){const B=W*L;p===!0&&(s.fromBufferAttribute(N,W),y[O+B+0]=s.x,y[O+B+1]=s.y,y[O+B+2]=s.z,y[O+B+3]=0),v===!0&&(s.fromBufferAttribute(F,W),y[O+B+4]=s.x,y[O+B+5]=s.y,y[O+B+6]=s.z,y[O+B+7]=0),m===!0&&(s.fromBufferAttribute(D,W),y[O+B+8]=s.x,y[O+B+9]=s.y,y[O+B+10]=s.z,y[O+B+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:b,size:new at(T,R)},i.set(o,u),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function wm(n,t,e,i,s){let a=new WeakMap;function r(l){const h=s.render.frame,d=l.geometry,u=t.get(l,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return u}function o(){a=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Em={[rh]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[Qo]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[dh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function Tm(n,t,e,i,s,a){const r=new Gi(t,e,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new De;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));const d=new gf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Q(h,d),f=new $h(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,x=null,w=[],_=!1;this.setSize=function(T,R){r.setSize(T,R),o!==null&&o.setSize(T,R),c!==null&&c.setSize(T,R);for(let y=0;y<w.length;y++){const b=w[y];b.setSize&&b.setSize(T,R)}},this.setEffects=function(T){w=T,_=w.length>0&&w[0].isRenderPass===!0;const R=r.width,y=r.height;w.length>0&&o===null&&(o=new Gi(R,y,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),c=new Gi(R,y,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&w.some(L=>L.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&l===null&&(l=new us(R,y),a===!0&&(l.format=yn,l.type=ds)),r.dispose(),r.depthTexture=b?l:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let L=0;L<w.length;L++){const A=w[L];A.setSize&&A.setSize(R,y),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(T,R){if(m||T.toneMapping===en&&w.length===0)return!1;if(x=R,R!==null){const y=R.width,b=R.height;(r.width!==y||r.height!==b)&&this.setSize(y,b)}return _===!1&&T.setRenderTarget(r),g=T.toneMapping,T.toneMapping=en,!0},this.hasRenderPass=function(){return _},this.end=function(T,R){T.toneMapping=g,m=!0;let y=r,b=o;for(let L=0;L<w.length;L++){const A=w[L];A.enabled!==!1&&(A.render(T,b,y,R),A.needsSwap!==!1&&(y=b,b=b===o?c:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,d.defines={},ue.getTransfer(p)===be&&(d.defines.SRGB_TRANSFER="");const L=Em[v];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(x),T.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const id=new ci,nd=new us(1,1),sd=new Uh(1),ad=new Th,rd=new mu,od=new Nh,Rc=[],Cc=[],kc=new Float32Array(16),Pc=new Float32Array(9),Dc=new Float32Array(4);function ys(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=Rc[s];if(a===void 0&&(a=new Float32Array(s),Rc[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(a,o)}return a}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fr(n,t){let e=Cc[t];e===void 0&&(e=new Int32Array(t),Cc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Am(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Rm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),Ze(e,t)}}function Cm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),Ze(e,t)}}function km(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),Ze(e,t)}}function Pm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Dc.set(i),n.uniformMatrix2fv(this.addr,!1,Dc),Ze(e,i)}}function Dm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Pc.set(i),n.uniformMatrix3fv(this.addr,!1,Pc),Ze(e,i)}}function Lm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;kc.set(i),n.uniformMatrix4fv(this.addr,!1,kc),Ze(e,i)}}function Im(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Nm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),Ze(e,t)}}function Um(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),Ze(e,t)}}function zm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),Ze(e,t)}}function Fm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Om(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),Ze(e,t)}}function Bm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),Ze(e,t)}}function Gm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),Ze(e,t)}}function pr(n){return n.version===0&&(n.compareFunction=bh,n.needsUpdate=!0),n}function Hm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=pr(nd):a=id,e.setTexture2D(t||a,s)}function Vm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||rd,s)}function Wm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=pr(sd):a=od,e.setTextureCube(t||a,s)}function qm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ad,s)}function Xm(n){switch(n){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return km;case 35674:return Pm;case 35675:return Dm;case 35676:return Lm;case 5124:case 35670:return Im;case 35667:case 35671:return Nm;case 35668:case 35672:return Um;case 35669:case 35673:return zm;case 5125:return Fm;case 36294:return Om;case 36295:return Bm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return qm}}function Km(n,t){n.uniform1fv(this.addr,t)}function Ym(n,t){const e=ys(t,this.size,2);n.uniform2fv(this.addr,e)}function Zm(n,t){const e=ys(t,this.size,3);n.uniform3fv(this.addr,e)}function Jm(n,t){const e=ys(t,this.size,4);n.uniform4fv(this.addr,e)}function $m(n,t){const e=ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qm(n,t){const e=ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jm(n,t){const e=ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function tg(n,t){n.uniform1iv(this.addr,t)}function eg(n,t){n.uniform2iv(this.addr,t)}function ig(n,t){n.uniform3iv(this.addr,t)}function ng(n,t){n.uniform4iv(this.addr,t)}function sg(n,t){n.uniform1uiv(this.addr,t)}function ag(n,t){n.uniform2uiv(this.addr,t)}function rg(n,t){n.uniform3uiv(this.addr,t)}function og(n,t){n.uniform4uiv(this.addr,t)}function lg(n,t,e){const i=this.cache,s=t.length,a=fr(e,s);Ye(i,a)||(n.uniform1iv(this.addr,a),Ze(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=pr(nd):r=id;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function cg(n,t,e){const i=this.cache,s=t.length,a=fr(e,s);Ye(i,a)||(n.uniform1iv(this.addr,a),Ze(i,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||rd,a[r])}function hg(n,t,e){const i=this.cache,s=t.length,a=fr(e,s);Ye(i,a)||(n.uniform1iv(this.addr,a),Ze(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=pr(sd):r=od;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function dg(n,t,e){const i=this.cache,s=t.length,a=fr(e,s);Ye(i,a)||(n.uniform1iv(this.addr,a),Ze(i,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||ad,a[r])}function ug(n){switch(n){case 5126:return Km;case 35664:return Ym;case 35665:return Zm;case 35666:return Jm;case 35674:return $m;case 35675:return Qm;case 35676:return jm;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ig;case 35669:case 35673:return ng;case 5125:return sg;case 36294:return ag;case 36295:return rg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return dg}}class fg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xm(e.type)}}class pg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ug(e.type)}}class mg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],i)}}}const Qr=/(\w+)(\])?(\[|\.)?/g;function Lc(n,t){n.seq.push(t),n.map[t.id]=t}function gg(n,t,e){const i=n.name,s=i.length;for(Qr.lastIndex=0;;){const a=Qr.exec(i),r=Qr.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Lc(e,l===void 0?new fg(o,n,t):new pg(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new mg(o),Lc(e,d)),e=d}}}class Wa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),c=t.getUniformLocation(e,o.name);gg(o,c,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Ic(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const vg=37297;let yg=0;function xg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Nc=new Zt;function _g(n){ue._getMatrix(Nc,ue.workingColorSpace,n);const t=`mat3( ${Nc.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case Ya:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Uc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+xg(n.getShaderSource(t),o)}else return a}function bg(n,t){const e=_g(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Mg={[rh]:"Linear",[oh]:"Reinhard",[lh]:"Cineon",[Qo]:"ACESFilmic",[hh]:"AgX",[dh]:"Neutral",[ch]:"Custom"};function Sg(n,t){const e=Mg[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Na=new P;function wg(){ue.getLuminanceCoefficients(Na);const n=Na.x.toFixed(4),t=Na.y.toFixed(4),e=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function Tg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ag(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function zs(n){return n!==""}function zc(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(n){return n.replace(Rg,Cg)}function Cg(n,t){const e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ko(e)}const kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(n){return n.replace(kg,Pg)}function Pg(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Bc(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Dg={[Fa]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function Lg(n){return Dg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ig={[Ws]:"ENVMAP_MODE_REFRACTION"};function Ng(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ig[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ug={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function zg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ug[n.combine]||"ENVMAP_BLENDING_NONE"}function Fg(n,t,e,i){const s=n.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=Lg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ng(e),d=zg(e),u=Eg(e),f=Tg(a),p=s.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zs).join(`
`),m.length>0&&(m+=`
`)):(v=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),m=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==en?"#define TONE_MAPPING":"",e.toneMapping!==en?ee.tonemapping_pars_fragment:"",e.toneMapping!==en?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,bg("linearToOutputTexel",e.outputColorSpace),wg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),r=Ko(r),r=zc(r,e),r=Fc(r,e),o=Ko(o),o=zc(o,e),o=Fc(o,e),r=Oc(r),o=Oc(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+v+r,w=g+m+o,_=Ic(s,s.VERTEX_SHADER,x),T=Ic(s,s.FRAGMENT_SHADER,w);s.attachShader(p,_),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(A){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(T)||"",D=k.trim(),O=N.trim(),W=F.trim();let B=!0,st=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,T);else{const K=Uc(s,_,"vertex"),tt=Uc(s,T,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+K+`
`+tt)}else D!==""?Kt("WebGLProgram: Program Info Log:",D):(O===""||W==="")&&(st=!1);st&&(A.diagnostics={runnable:B,programLog:D,vertexShader:{log:O,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(_),s.deleteShader(T),y=new Wa(s,p),b=Ag(s,p)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,vg)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}let Og=0;class Bg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Gg(t),e.set(t,i)),i}}class Gg{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}}function Hg(n){return n===zn||n===qa||n===Xa}function Vg(n,t,e,i,s,a){const r=new Ah,o=new Bg,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,b,L,A,k,N){const F=A.fog,D=k.geometry,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=t.get(y.envMap||O,W),st=u[y.type];let K=i.precision;y.precision!==null&&(K=i.getMaxPrecision(y.precision),K!==y.precision&&Kt("WebGLProgram.getParameters:",y.precision,"not supported, using",K,"instead."));const tt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,it=tt!==void 0?tt.length:0;let Rt=0;D.morphAttributes.position!==void 0&&(Rt=1),D.morphAttributes.normal!==void 0&&(Rt=2),D.morphAttributes.color!==void 0&&(Rt=3);let Ut,Y,ct,kt;if(st){const Tt=Oi[st];Ut=Tt.vertexShader,Y=Tt.fragmentShader}else{Ut=y.vertexShader,Y=y.fragmentShader;const Tt=o.getVertexShaderStage(y),_e=o.getFragmentShaderStage(y);o.update(y,Tt,_e),ct=Tt.id,kt=_e.id}const Ht=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),Vt=k.isInstancedMesh===!0,Ce=k.isBatchedMesh===!0,qt=!!y.map,ie=!!y.matcap,se=!!B,nt=se&&B.isPMREMTexture===!0,pt=!!y.aoMap,dt=!!y.lightMap,Pt=!!y.bumpMap&&y.wireframe===!1,St=!!y.normalMap,$t=!!y.displacementMap,Ft=!!y.emissiveMap,ae=!!y.metalnessMap,oe=!!y.roughnessMap,ge=y.anisotropy>0,z=y.clearcoat>0,He=y.diffuseRoughness>0,ne=y.dispersion>0,Ee=y.retroreflectivity>0,_t=y.iridescence>0,ze=y.sheen>0,Wt=y.transmission>0,Yt=ge&&!!y.anisotropyMap,C=z&&!!y.clearcoatMap,S=z&&!!y.clearcoatNormalMap,V=z&&!!y.clearcoatRoughnessMap,rt=He&&!!y.diffuseRoughnessMap,et=_t&&!!y.iridescenceMap,ut=_t&&!!y.iridescenceThicknessMap,bt=ze&&!!y.sheenColorMap,J=ze&&!!y.sheenRoughnessMap,$=!!y.specularMap,mt=!!y.specularColorMap,I=!!y.specularIntensityMap,j=Wt&&!!y.transmissionMap,Z=Wt&&!!y.thicknessMap,gt=!!y.gradientMap,ht=!!y.alphaMap,ft=y.alphaTest>0,Ot=!!y.alphaHash,te=!!y.extensions;let ot=en;y.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(ot=n.toneMapping);const Bt=nt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,jt={shaderID:st,shaderType:y.type,shaderName:y.name,vertexShader:Ut,fragmentShader:Y,defines:y.defines,customVertexShaderID:ct,customFragmentShaderID:kt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:K,batching:Ce,batchingColor:Ce&&k._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&k.instanceColor!==null,instancingMorph:Vt&&k.morphTexture!==null,outputColorSpace:Ht===null?n.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:qt,matcap:ie,envMap:se,envMapMode:se&&B.mapping,envMapPMREM:nt,envMapMaxLod:nt?Bt.length-1:null,envMapSize:nt?Bt[0].width:null,aoMap:pt,lightMap:dt,bumpMap:Pt,normalMap:St,displacementMap:$t,emissiveMap:Ft,normalMapObjectSpace:St&&y.normalMapType===$d,normalMapTangentSpace:St&&y.normalMapType===Go,packedNormalMap:St&&y.normalMapType===Go&&Hg(y.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:ge,anisotropyMap:Yt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:He,diffuseRoughnessMap:rt,dispersion:ne,retroreflection:Ee,iridescence:_t,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:ze,sheenColorMap:bt,sheenRoughnessMap:J,specularMap:$,specularColorMap:mt,specularIntensityMap:I,transmission:Wt,transmissionMap:j,thicknessMap:Z,gradientMap:gt,opaque:y.transparent===!1&&y.blending===Fs&&y.alphaToCoverage===!1,alphaMap:ht,alphaTest:ft,alphaHash:Ot,combine:y.combine,mapUv:qt&&f(y.map.channel),aoMapUv:pt&&f(y.aoMap.channel),lightMapUv:dt&&f(y.lightMap.channel),bumpMapUv:Pt&&f(y.bumpMap.channel),normalMapUv:St&&f(y.normalMap.channel),displacementMapUv:$t&&f(y.displacementMap.channel),emissiveMapUv:Ft&&f(y.emissiveMap.channel),metalnessMapUv:ae&&f(y.metalnessMap.channel),roughnessMapUv:oe&&f(y.roughnessMap.channel),anisotropyMapUv:Yt&&f(y.anisotropyMap.channel),clearcoatMapUv:C&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:$&&f(y.specularMap.channel),specularColorMapUv:mt&&f(y.specularColorMap.channel),specularIntensityMapUv:I&&f(y.specularIntensityMap.channel),transmissionMapUv:j&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:ht&&f(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(St||ge),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!D.attributes.uv&&(qt||ht),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&St===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Et,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:qt&&y.map.isVideoTexture===!0&&ue.getTransfer(y.map.colorSpace)===be,decodeVideoTextureEmissive:Ft&&y.emissiveMap.isVideoTexture===!0&&ue.getTransfer(y.emissiveMap.colorSpace)===be,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ni,flipSided:y.side===fi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:te&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&y.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function v(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)b.push(L),b.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function x(y){const b=u[y.type];let L;if(b){const A=Oi[b];L=ff.clone(A.uniforms)}else L=y.uniforms;return L}function w(y,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new Fg(n,b,y,s),l.push(L),h.set(b,L)),L}function _(y){if(--y.usedTimes===0){const b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function R(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:w,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:R}}function Wg(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,c){n.get(r)[o]=c}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function qg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Gc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hc(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},n[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=r(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=g),t++,x}function c(u,f,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);const w=o(u,f,p,v,m,g);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):e.push(w)}function l(u,f,p,v,m,g){const x=o(u,f,p,v,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||qg),i.length>1&&i.sort(f||Gc),s.length>1&&s.sort(f||Gc)}function d(){for(let u=t,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:c,unshift:l,finish:d,sort:h}}function Xg(){let n=new WeakMap;function t(i,s){const a=n.get(i);let r;return a===void 0?(r=new Hc,n.set(i,[r])):s>=a.length?(r=new Hc,a.push(r)):r=a[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Kg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Nt};break;case"SpotLight":e={position:new P,direction:new P,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function Yg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Zg=0;function Jg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $g(n){const t=new Kg,e=Yg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);const s=new P,a=new xe,r=new xe;function o(l){let h=0,d=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,x=0,w=0,_=0,T=0,R=0,y=0,b=0,L=0,A=0;l.sort(Jg);for(let N=0,F=l.length;N<F;N++){const D=l[N],O=D.color,W=D.intensity,B=D.distance;let st=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===zn?st=D.shadow.map.texture:st=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*W,d+=O.g*W,u+=O.b*W;else if(D.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(D.sh.coefficients[K],W);A++}else if(D.isSunLight){const K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const tt=D.shadow,it=e.get(D);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[p]=it,i.sunShadowMap[p]=st;const Rt=tt.getViewportCount();for(let Ut=0;Ut<Rt;Ut++)i.sunShadowMatrix[v+Ut]=tt.getMatrix(Ut),i.sunShadowCascade[v+Ut]=tt._cascadeData[Ut];v+=Rt,p++}i.sun[f]=K,f++}else if(D.isDirectionalLight){const K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const tt=D.shadow,it=e.get(D);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=st,i.directionalShadowMatrix[m]=D.shadow.matrix,T++}i.directional[m]=K,m++}else if(D.isSpotLight){const K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(O).multiplyScalar(W),K.distance=B,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,i.spot[x]=K;const tt=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,tt.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[x]=tt.matrix,D.castShadow){const it=e.get(D);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,i.spotShadow[x]=it,i.spotShadowMap[x]=st,y++}x++}else if(D.isRectAreaLight){const K=t.get(D);K.color.copy(O).multiplyScalar(W),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=K,w++}else if(D.isPointLight){const K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){const tt=D.shadow,it=e.get(D);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,it.shadowCameraNear=tt.camera.near,it.shadowCameraFar=tt.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=st,i.pointShadowMatrix[g]=D.shadow.matrix,R++}i.point[g]=K,g++}else if(D.isHemisphereLight){const K=t.get(D);K.skyColor.copy(D.color).multiplyScalar(W),K.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[_]=K,_++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const k=i.hash;(k.sunLength!==f||k.directionalLength!==m||k.pointLength!==g||k.spotLength!==x||k.rectAreaLength!==w||k.hemiLength!==_||k.numSunShadows!==p||k.numDirectionalShadows!==T||k.numPointShadows!==R||k.numSpotShadows!==y||k.numSpotMaps!==b||k.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=w,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=A,k.sunLength=f,k.directionalLength=m,k.pointLength=g,k.spotLength=x,k.rectAreaLength=w,k.hemiLength=_,k.numSunShadows=p,k.numDirectionalShadows=T,k.numPointShadows=R,k.numSpotShadows=y,k.numSpotMaps=b,k.numLightProbes=A,i.version=Zg++)}function c(l,h){let d=0,u=0,f=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let x=0,w=l.length;x<w;x++){const _=l[x];if(_.isSunLight){const T=i.sun[d];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),d++}else if(_.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(_.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const T=i.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),r.identity(),a.copy(_.matrixWorld),a.premultiply(g),r.extractRotation(a),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),v++}else if(_.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Vc(n){const t=new $g(n),e=[],i=[],s=[];function a(d){h.camera=d,e.length=0,i.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function Qg(n){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Vc(n),t.set(s,[o])):a>=r.length?(o=new Vc(n),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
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
}`,ev=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],iv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Wc=new xe,ks=new P,jr=new P;function nv(n,t,e){let i=new Ks;const s=new at,a=new at,r=new Ne,o=new vf,c=new yf,l={},h=e.maxTextureSize,d={[Un]:fi,[fi]:Un,[ni]:ni},u=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:jg,fragmentShader:tv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new De;p.setAttribute("position",new Ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Q(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let g=this.type;this.render=function(R,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===ih&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fa);const L=n.getRenderTarget(),A=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),N=n.state;N.setBlending(os),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=g!==this.type;F&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=R.length;D<O;D++){const W=R[D],B=W.shadow;if(B===void 0){Kt("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const st=B.getFrameExtents();s.multiply(st),a.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/st.x),s.x=a.x*st.x,B.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/st.y),s.y=a.y*st.y,B.mapSize.y=a.y));const K=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=K,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ns){if(W.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Gi(s.x,s.y,{format:zn,type:Vi,minFilter:pi,magFilter:pi,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new us(s.x,s.y,Ni),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=Mn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=si,B.map.depthTexture.magFilter=si}else W.isPointLight?(B.map=new ml(s.x),B.map.depthTexture=new Uh(s.x,Hi)):(B.map=new Gi(s.x,s.y),B.map.depthTexture=new us(s.x,s.y,Hi)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=Mn,this.type===Fa?(B.map.depthTexture.compareFunction=K?_h:xh,B.map.depthTexture.minFilter=pi,B.map.depthTexture.magFilter=pi):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=si,B.map.depthTexture.magFilter=si);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,b);const it=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Rt=0;Rt<tt;Rt++){const Ut=B.getCamera(Rt);if(W.isPointLight){const Y=B.camera,ct=B.matrix,kt=W.distance||Y.far;kt!==Y.far&&(Y.far=kt,Y.updateProjectionMatrix()),ks.setFromMatrixPosition(W.matrixWorld),Y.position.copy(ks),jr.copy(Y.position),jr.add(ev[Rt]),Y.up.copy(iv[Rt]),Y.lookAt(jr),Y.updateMatrixWorld(),ct.makeTranslation(-ks.x,-ks.y,-ks.z),Wc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Wc,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Rt),n.clear();else{Rt===0&&(n.setRenderTarget(B.map),n.clear());const Y=B.getViewport(Rt);r.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),N.viewport(r)}i=B.getFrustum(Rt),_(y,b,Ut,W,it,this.type)}B.isPointLightShadow!==!0&&this.type===Ns&&x(B,b),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(L,A,k)};function x(R,y){const b=t.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new Gi(s.x,s.y,{format:zn,type:Vi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(y,null,b,u,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(y,null,b,f,v,null)}function w(R,y,b,L){let A=null;const k=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)A=k;else if(A=b.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const N=A.uuid,F=y.uuid;let D=l[N];D===void 0&&(D={},l[N]=D);let O=D[F];O===void 0&&(O=A.clone(),D[F]=O,y.addEventListener("dispose",T)),A=O}if(A.visible=y.visible,A.wireframe=y.wireframe,L===Ns?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:d[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=n.properties.get(A);N.light=b}return A}function _(R,y,b,L,A,k){if(R.visible===!1)return;if(R.layers.test(A)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&k===Ns)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);const D=t.update(R),O=R.material;if(Array.isArray(O)){const W=D.groups;for(let B=0,st=W.length;B<st;B++){const K=W[B],tt=O[K.materialIndex];if(tt&&tt.visible){const it=w(R,tt,L,k);R.onBeforeShadow(n,R,y,b,D,it,K),n.renderBufferDirect(b,null,D,it,R,K),R.onAfterShadow(n,R,y,b,D,it,K)}}}else if(O.visible){const W=w(R,O,L,k);R.onBeforeShadow(n,R,y,b,D,W,null),n.renderBufferDirect(b,null,D,W,R,null),R.onAfterShadow(n,R,y,b,D,W,null)}}const F=R.children;for(let D=0,O=F.length;D<O;D++)_(F[D],y,b,L,A,k)}function T(R){R.target.removeEventListener("dispose",T);for(const b in l){const L=l[b],A=R.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function sv(n,t){function e(){let I=!1;const j=new Ne;let Z=null;const gt=new Ne(0,0,0,0);return{setMask:function(ht){Z!==ht&&!I&&(n.colorMask(ht,ht,ht,ht),Z=ht)},setLocked:function(ht){I=ht},setClear:function(ht,ft,Ot,te,ot){ot===!0&&(ht*=te,ft*=te,Ot*=te),j.set(ht,ft,Ot,te),gt.equals(j)===!1&&(n.clearColor(ht,ft,Ot,te),gt.copy(j))},reset:function(){I=!1,Z=null,gt.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,Z=null,gt=null,ht=null;return{setReversed:function(ft){if(j!==ft){const Ot=t.get("EXT_clip_control");ft?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),j=ft;const te=ht;ht=null,this.setClear(te)}},getReversed:function(){return j},setTest:function(ft){ft?Et(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(ft){Z!==ft&&!I&&(n.depthMask(ft),Z=ft)},setFunc:function(ft){if(j&&(ft=ou[ft]),gt!==ft){switch(ft){case io:n.depthFunc(n.NEVER);break;case no:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case ao:n.depthFunc(n.EQUAL);break;case ro:n.depthFunc(n.GEQUAL);break;case oo:n.depthFunc(n.GREATER);break;case lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=ft}},setLocked:function(ft){I=ft},setClear:function(ft){ht!==ft&&(ht=ft,j&&(ft=1-ft),n.clearDepth(ft))},reset:function(){I=!1,Z=null,gt=null,ht=null,j=!1}}}function s(){let I=!1,j=null,Z=null,gt=null,ht=null,ft=null,Ot=null,te=null,ot=null;return{setTest:function(Bt){I||(Bt?Et(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(Bt){j!==Bt&&!I&&(n.stencilMask(Bt),j=Bt)},setFunc:function(Bt,jt,Tt){(Z!==Bt||gt!==jt||ht!==Tt)&&(n.stencilFunc(Bt,jt,Tt),Z=Bt,gt=jt,ht=Tt)},setOp:function(Bt,jt,Tt){(ft!==Bt||Ot!==jt||te!==Tt)&&(n.stencilOp(Bt,jt,Tt),ft=Bt,Ot=jt,te=Tt)},setLocked:function(Bt){I=Bt},setClear:function(Bt){ot!==Bt&&(n.clearStencil(Bt),ot=Bt)},reset:function(){I=!1,j=null,Z=null,gt=null,ht=null,ft=null,Ot=null,te=null,ot=null}}}const a=new e,r=new i,o=new s;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,w=null,_=null,T=null,R=null,y=null,b=new Nt(0,0,0),L=0,A=!1,k=null,N=null,F=null,D=null,O=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,st=0;const K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(K)[1]),B=st>=1):K.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),B=st>=2);let tt=null,it={};const Rt=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),Y=new Ne().fromArray(Rt),ct=new Ne().fromArray(Ut);function kt(I,j,Z,gt){const ht=new Uint8Array(4),ft=n.createTexture();n.bindTexture(I,ft),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<Z;Ot++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(j+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return ft}const Ht={};Ht[n.TEXTURE_2D]=kt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ht[n.TEXTURE_CUBE_MAP]=kt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[n.TEXTURE_2D_ARRAY]=kt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ht[n.TEXTURE_3D]=kt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Et(n.DEPTH_TEST),r.setFunc(Vs),Pt(!1),St(Nl),Et(n.CULL_FACE),pt(os);function Et(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Vt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Ce(I,j){return u[I]!==j?(n.bindFramebuffer(I,j),u[I]=j,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=j),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=j),!0):!1}function qt(I,j){let Z=p,gt=!1;if(I){Z=f.get(j),Z===void 0&&(Z=[],f.set(j,Z));const ht=I.textures;if(Z.length!==ht.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Ot=ht.length;ft<Ot;ft++)Z[ft]=n.COLOR_ATTACHMENT0+ft;Z.length=ht.length,gt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,gt=!0);gt&&n.drawBuffers(Z)}function ie(I){return v!==I?(n.useProgram(I),v=I,!0):!1}const se={[rs]:n.FUNC_ADD,[kd]:n.FUNC_SUBTRACT,[Pd]:n.FUNC_REVERSE_SUBTRACT};se[Dd]=n.MIN,se[Ld]=n.MAX;const nt={[Id]:n.ZERO,[Nd]:n.ONE,[Ud]:n.SRC_COLOR,[nh]:n.SRC_ALPHA,[Hd]:n.SRC_ALPHA_SATURATE,[Bd]:n.DST_COLOR,[Fd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[sh]:n.ONE_MINUS_SRC_ALPHA,[Gd]:n.ONE_MINUS_DST_COLOR,[Od]:n.ONE_MINUS_DST_ALPHA,[Vd]:n.CONSTANT_COLOR,[Wd]:n.ONE_MINUS_CONSTANT_COLOR,[qd]:n.CONSTANT_ALPHA,[Xd]:n.ONE_MINUS_CONSTANT_ALPHA};function pt(I,j,Z,gt,ht,ft,Ot,te,ot,Bt){if(I===os){m===!0&&(Vt(n.BLEND),m=!1);return}if(m===!1&&(Et(n.BLEND),m=!0),I!==Cd){if(I!==g||Bt!==A){if((x!==rs||T!==rs)&&(n.blendEquation(n.FUNC_ADD),x=rs,T=rs),Bt)switch(I){case Fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cs:n.blendFunc(n.ONE,n.ONE);break;case Ul:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:me("WebGLState: Invalid blending: ",I);break}else switch(I){case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ul:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",I);break}w=null,_=null,R=null,y=null,b.set(0,0,0),L=0,g=I,A=Bt}return}ht=ht||j,ft=ft||Z,Ot=Ot||gt,(j!==x||ht!==T)&&(n.blendEquationSeparate(se[j],se[ht]),x=j,T=ht),(Z!==w||gt!==_||ft!==R||Ot!==y)&&(n.blendFuncSeparate(nt[Z],nt[gt],nt[ft],nt[Ot]),w=Z,_=gt,R=ft,y=Ot),(te.equals(b)===!1||ot!==L)&&(n.blendColor(te.r,te.g,te.b,ot),b.copy(te),L=ot),g=I,A=!1}function dt(I,j){I.side===ni?Vt(n.CULL_FACE):Et(n.CULL_FACE);let Z=I.side===fi;j&&(Z=!Z),Pt(Z),I.blending===Fs&&I.transparent===!1?pt(os):pt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const gt=I.stencilWrite;o.setTest(gt),gt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(I){k!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),k=I)}function St(I){I!==Ad?(Et(n.CULL_FACE),I!==N&&(I===Nl?n.cullFace(n.BACK):I===Rd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),N=I}function $t(I){I!==F&&(B&&n.lineWidth(I),F=I)}function Ft(I,j,Z){I?(Et(n.POLYGON_OFFSET_FILL),(D!==j||O!==Z)&&(D=j,O=Z,r.getReversed()&&(j=-j,Z=-Z),n.polygonOffset(j,Z))):Vt(n.POLYGON_OFFSET_FILL)}function ae(I){I?Et(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function oe(I){I===void 0&&(I=n.TEXTURE0+W-1),tt!==I&&(n.activeTexture(I),tt=I)}function ge(I,j,Z){Z===void 0&&(tt===null?Z=n.TEXTURE0+W-1:Z=tt);let gt=it[Z];gt===void 0&&(gt={type:void 0,texture:void 0},it[Z]=gt),(gt.type!==I||gt.texture!==j)&&(tt!==Z&&(n.activeTexture(Z),tt=Z),n.bindTexture(I,j||Ht[I]),gt.type=I,gt.texture=j)}function z(){const I=it[tt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function He(){try{n.compressedTexImage2D(...arguments)}catch(I){me("WebGLState:",I)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(I){me("WebGLState:",I)}}function Ee(){try{n.texSubImage2D(...arguments)}catch(I){me("WebGLState:",I)}}function _t(){try{n.texSubImage3D(...arguments)}catch(I){me("WebGLState:",I)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(I){me("WebGLState:",I)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){me("WebGLState:",I)}}function Yt(){try{n.texStorage2D(...arguments)}catch(I){me("WebGLState:",I)}}function C(){try{n.texStorage3D(...arguments)}catch(I){me("WebGLState:",I)}}function S(){try{n.texImage2D(...arguments)}catch(I){me("WebGLState:",I)}}function V(){try{n.texImage3D(...arguments)}catch(I){me("WebGLState:",I)}}function rt(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function et(I,j){d[I]!==j&&(n.pixelStorei(I,j),d[I]=j)}function ut(I){Y.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function bt(I){ct.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ct.copy(I))}function J(I,j){let Z=l.get(j);Z===void 0&&(Z=new WeakMap,l.set(j,Z));let gt=Z.get(I);gt===void 0&&(gt=n.getUniformBlockIndex(j,I.name),n.uniformBlockBinding(j,gt,gt),Z.set(I,gt))}function $(I,j,Z){const ht=l.get(j).get(I);c[ht]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ht,Z),c[ht]=Z)}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,it={},u={},c={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,w=null,_=null,T=null,R=null,y=null,b=new Nt(0,0,0),L=0,A=!1,k=null,N=null,F=null,D=null,O=null,Y.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Et,disable:Vt,bindFramebuffer:Ce,drawBuffers:qt,useProgram:ie,setBlending:pt,setMaterial:dt,setFlipSided:Pt,setCullFace:St,setLineWidth:$t,setPolygonOffset:Ft,setScissorTest:ae,activeTexture:oe,bindTexture:ge,unbindTexture:z,compressedTexImage2D:He,compressedTexImage3D:ne,texImage2D:S,texImage3D:V,pixelStorei:et,getParameter:rt,updateUBOMapping:J,uniformBlockBinding:$,texStorage2D:Yt,texStorage3D:C,texSubImage2D:Ee,texSubImage3D:_t,compressedTexSubImage2D:ze,compressedTexSubImage3D:Wt,scissor:ut,viewport:bt,reset:mt}}function av(n,t,e,i,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return m?new OffscreenCanvas(C,S):Za("canvas")}function x(C,S,V){let rt=1;const et=Yt(C);if((et.width>V||et.height>V)&&(rt=V/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ut=Math.floor(rt*et.width),bt=Math.floor(rt*et.height);u===void 0&&(u=g(ut,bt));const J=S?g(ut,bt):u;return J.width=ut,J.height=bt,J.getContext("2d").drawImage(C,0,0,ut,bt),Kt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+bt+")."),J}else return"data"in C&&Kt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function w(C){return C.generateMipmaps}function _(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(C,S,V,rt,et,ut=!1){if(C!==null){if(n[C]!==void 0)return n[C];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;rt&&(bt=t.get("EXT_texture_norm16"),bt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===n.RED&&(V===n.FLOAT&&(J=n.R32F),V===n.HALF_FLOAT&&(J=n.R16F),V===n.UNSIGNED_BYTE&&(J=n.R8),V===n.UNSIGNED_SHORT&&bt&&(J=bt.R16_EXT),V===n.SHORT&&bt&&(J=bt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.R8UI),V===n.UNSIGNED_SHORT&&(J=n.R16UI),V===n.UNSIGNED_INT&&(J=n.R32UI),V===n.BYTE&&(J=n.R8I),V===n.SHORT&&(J=n.R16I),V===n.INT&&(J=n.R32I)),S===n.RG&&(V===n.FLOAT&&(J=n.RG32F),V===n.HALF_FLOAT&&(J=n.RG16F),V===n.UNSIGNED_BYTE&&(J=n.RG8),V===n.UNSIGNED_SHORT&&bt&&(J=bt.RG16_EXT),V===n.SHORT&&bt&&(J=bt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RG8UI),V===n.UNSIGNED_SHORT&&(J=n.RG16UI),V===n.UNSIGNED_INT&&(J=n.RG32UI),V===n.BYTE&&(J=n.RG8I),V===n.SHORT&&(J=n.RG16I),V===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGB8UI),V===n.UNSIGNED_SHORT&&(J=n.RGB16UI),V===n.UNSIGNED_INT&&(J=n.RGB32UI),V===n.BYTE&&(J=n.RGB8I),V===n.SHORT&&(J=n.RGB16I),V===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),V===n.UNSIGNED_INT&&(J=n.RGBA32UI),V===n.BYTE&&(J=n.RGBA8I),V===n.SHORT&&(J=n.RGBA16I),V===n.INT&&(J=n.RGBA32I)),S===n.RGB&&(V===n.UNSIGNED_SHORT&&bt&&(J=bt.RGB16_EXT),V===n.SHORT&&bt&&(J=bt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),S===n.RGBA){const $=ut?Ya:ue.getTransfer(et);V===n.FLOAT&&(J=n.RGBA32F),V===n.HALF_FLOAT&&(J=n.RGBA16F),V===n.UNSIGNED_BYTE&&(J=$===be?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&bt&&(J=bt.RGBA16_EXT),V===n.SHORT&&bt&&(J=bt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(C,S){let V;return C?S===null||S===Hi||S===ds?V=n.DEPTH24_STENCIL8:S===Ni?V=n.DEPTH32F_STENCIL8:S===qs&&(V=n.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hi||S===ds?V=n.DEPTH_COMPONENT24:S===Ni?V=n.DEPTH_COMPONENT32F:S===qs&&(V=n.DEPTH_COMPONENT16),V}function b(C,S){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==si&&C.minFilter!==pi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function L(C){const S=new WeakRef(C);i.get(C).__ref=S,p.add(S),v.register(C,S,S)}function A(C){const S=i.get(C).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function k(C){F(C.target)}function N(C){D(C.target)}function F(C){C.removeEventListener("dispose",k),A(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function D(C){C.removeEventListener("dispose",N),A(C),st(C)}function O(){for(const C of p){const S=C.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):F(S))}p.clear(),d.clear()}function W(C){const S=i.get(C);if(S.__webglInit===void 0)return;const V=C.source,rt=f.get(V);if(rt){const et=rt[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(C),Object.keys(rt).length===0&&f.delete(V)}i.remove(C)}function B(C){const S=i.get(C);n.deleteTexture(S.__webglTexture);const V=C.source,rt=f.get(V);delete rt[S.__cacheKey],r.memory.textures--}function st(C){const S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();const V=C.depthTexture;if(V&&V.renderTarget===C&&F(V),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let ut=0;ut<S.__webglFramebuffer[et].length;ut++)n.deleteFramebuffer(S.__webglFramebuffer[et][ut]);else n.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)n.deleteFramebuffer(S.__webglFramebuffer[et]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const rt=C.textures;for(let et=0,ut=rt.length;et<ut;et++){const bt=i.get(rt[et]);bt.__webglTexture&&(n.deleteTexture(bt.__webglTexture),r.memory.textures--),i.remove(rt[et])}i.remove(C)}let K=0;function tt(){K=0}function it(){return K}function Rt(C){K=C}function Ut(){const C=K;return C>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,C}function Y(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ct(C,S){const V=i.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const rt=C.image;if(rt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(V,C,S);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function kt(C,S){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){dt(V,C,S);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function Ht(C,S){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){dt(V,C,S);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function Et(C,S){const V=i.get(C);if(C.version>0&&V.__version!==C.version){Pt(V,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}const Vt={[_n]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[co]:n.MIRRORED_REPEAT},Ce={[si]:n.NEAREST,[Zd]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[pi]:n.LINEAR,[Mr]:n.LINEAR_MIPMAP_NEAREST,[vn]:n.LINEAR_MIPMAP_LINEAR},qt={[jd]:n.NEVER,[bh]:n.ALWAYS,[tu]:n.LESS,[xh]:n.LEQUAL,[eu]:n.EQUAL,[_h]:n.GEQUAL,[iu]:n.GREATER,[nu]:n.NOTEQUAL};function ie(C,S){if(S.type===Ni&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===pi||S.magFilter===Mr||S.magFilter===sa||S.magFilter===vn||S.minFilter===pi||S.minFilter===Mr||S.minFilter===sa||S.minFilter===vn)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Vt[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Vt[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Vt[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ce[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ce[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,qt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===si||S.minFilter!==sa&&S.minFilter!==vn||S.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function se(C,S){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",k),L(S));const rt=S.source;let et=f.get(rt);et===void 0&&(et={},f.set(rt,et));const ut=Y(S);if(ut!==C.__cacheKey){et[ut]===void 0&&(et[ut]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,V=!0),et[ut].usedTimes++;const bt=et[C.__cacheKey];bt!==void 0&&(et[C.__cacheKey].usedTimes--,bt.usedTimes===0&&B(S)),C.__cacheKey=ut,C.__webglTexture=et[ut].texture}return V}function nt(C,S,V){return Math.floor(Math.floor(C/V)/S)}function pt(C,S,V,rt){const ut=C.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,V,rt,S.data);else{ut.sort((I,j)=>I.start-j.start);let bt=0;for(let I=1;I<ut.length;I++){const j=ut[bt],Z=ut[I],gt=j.start+j.count,ht=nt(Z.start,S.width,4),ft=nt(j.start,S.width,4);Z.start<=gt+1&&ht===ft&&nt(Z.start+Z.count-1,S.width,4)===ht?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++bt,ut[bt]=Z)}ut.length=bt+1;const J=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let I=0,j=ut.length;I<j;I++){const Z=ut[I],gt=Math.floor(Z.start/4),ht=Math.ceil(Z.count/4),ft=gt%S.width,Ot=Math.floor(gt/S.width),te=ht,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(n.TEXTURE_2D,0,ft,Ot,te,ot,V,rt,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function dt(C,S,V){let rt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=n.TEXTURE_3D);const et=se(C,S),ut=S.source;e.bindTexture(rt,C.__webglTexture,n.TEXTURE0+V);const bt=i.get(ut);if(ut.version!==bt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const ot=ue.getPrimaries(ue.workingColorSpace),Bt=S.colorSpace===gn?null:ue.getPrimaries(S.colorSpace),jt=S.colorSpace===gn||ot===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let $=x(S.image,!1,s.maxTextureSize);$=Wt(S,$);const mt=a.convert(S.format,S.colorSpace),I=a.convert(S.type);let j=R(S.internalFormat,mt,I,S.normalized,S.colorSpace,S.isVideoTexture);ie(rt,S);let Z;const gt=S.mipmaps,ht=S.isVideoTexture!==!0,ft=bt.__version===void 0||et===!0,Ot=ut.dataReady,te=b(S,$);if(S.isDepthTexture)j=y(S.format===yn,S.type),ft&&(ht?e.texStorage2D(n.TEXTURE_2D,1,j,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,j,$.width,$.height,0,mt,I,null));else if(S.isDataTexture)if(gt.length>0){ht&&ft&&e.texStorage2D(n.TEXTURE_2D,te,j,gt[0].width,gt[0].height);for(let ot=0,Bt=gt.length;ot<Bt;ot++)Z=gt[ot],ht?Ot&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Z.width,Z.height,mt,I,Z.data):e.texImage2D(n.TEXTURE_2D,ot,j,Z.width,Z.height,0,mt,I,Z.data);S.generateMipmaps=!1}else ht?(ft&&e.texStorage2D(n.TEXTURE_2D,te,j,$.width,$.height),Ot&&pt(S,$,mt,I)):e.texImage2D(n.TEXTURE_2D,0,j,$.width,$.height,0,mt,I,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,j,gt[0].width,gt[0].height,$.depth);for(let ot=0,Bt=gt.length;ot<Bt;ot++)if(Z=gt[ot],S.format!==Bi)if(mt!==null)if(ht){if(Ot)if(S.layerUpdates.size>0){const jt=Sc(Z.width,Z.height,S.format,S.type);for(const Tt of S.layerUpdates){const _e=Z.data.subarray(Tt*jt/Z.data.BYTES_PER_ELEMENT,(Tt+1)*jt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Tt,Z.width,Z.height,1,mt,_e)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,$.depth,mt,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,j,Z.width,Z.height,$.depth,0,Z.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,$.depth,mt,I,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,j,Z.width,Z.height,$.depth,0,mt,I,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&ft&&e.texStorage2D(n.TEXTURE_2D,te,j,gt[0].width,gt[0].height);for(let ot=0,Bt=gt.length;ot<Bt;ot++)Z=gt[ot],S.format!==Bi?mt!==null?ht?Ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,Z.width,Z.height,mt,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,j,Z.width,Z.height,0,Z.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Ot&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Z.width,Z.height,mt,I,Z.data):e.texImage2D(n.TEXTURE_2D,ot,j,Z.width,Z.height,0,mt,I,Z.data)}else if(S.isDataArrayTexture)if(ht){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,j,$.width,$.height,$.depth),Ot)if(S.layerUpdates.size>0){const ot=Sc($.width,$.height,S.format,S.type);for(const Bt of S.layerUpdates){const jt=$.data.subarray(Bt*ot/$.data.BYTES_PER_ELEMENT,(Bt+1)*ot/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Bt,$.width,$.height,1,mt,I,jt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,mt,I,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,j,$.width,$.height,$.depth,0,mt,I,$.data);else if(S.isData3DTexture)ht?(ft&&e.texStorage3D(n.TEXTURE_3D,te,j,$.width,$.height,$.depth),Ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,mt,I,$.data)):e.texImage3D(n.TEXTURE_3D,0,j,$.width,$.height,$.depth,0,mt,I,$.data);else if(S.isFramebufferTexture){if(ft)if(ht)e.texStorage2D(n.TEXTURE_2D,te,j,$.width,$.height);else{let ot=$.width,Bt=$.height;for(let jt=0;jt<te;jt++)e.texImage2D(n.TEXTURE_2D,jt,j,ot,Bt,0,mt,I,null),ot>>=1,Bt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const ot=n.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),$.parentNode!==ot){ot.appendChild($),d.add(S),ot.onpaint=Bt=>{const jt=Bt.changedElements;for(const Tt of d)jt.includes(Tt.image)&&(Tt.needsUpdate=!0)},ot.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,$);else{const jt=n.RGBA,Tt=n.RGBA,_e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,jt,Tt,_e,$)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ht&&ft){const ot=Yt(gt[0]);e.texStorage2D(n.TEXTURE_2D,te,j,ot.width,ot.height)}for(let ot=0,Bt=gt.length;ot<Bt;ot++)Z=gt[ot],ht?Ot&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,mt,I,Z):e.texImage2D(n.TEXTURE_2D,ot,j,mt,I,Z);S.generateMipmaps=!1}else if(ht){if(ft){const ot=Yt($);e.texStorage2D(n.TEXTURE_2D,te,j,ot.width,ot.height)}Ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,I,$)}else e.texImage2D(n.TEXTURE_2D,0,j,mt,I,$);w(S)&&S.mipmapsAutoUpdate===!0&&_(rt),bt.__version=ut.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Pt(C,S,V){if(S.image.length!==6)return;const rt=se(C,S),et=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);const ut=i.get(et);if(et.version!==ut.__version||rt===!0){e.activeTexture(n.TEXTURE0+V);const bt=ue.getPrimaries(ue.workingColorSpace),J=S.colorSpace===gn?null:ue.getPrimaries(S.colorSpace),$=S.colorSpace===gn||bt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const mt=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,j=[];for(let Tt=0;Tt<6;Tt++)!mt&&!I?j[Tt]=x(S.image[Tt],!0,s.maxCubemapSize):j[Tt]=I?S.image[Tt].image:S.image[Tt],j[Tt]=Wt(S,j[Tt]);const Z=j[0],gt=a.convert(S.format,S.colorSpace),ht=a.convert(S.type);let ft=R(S.internalFormat,gt,ht,S.normalized,S.colorSpace);const Ot=S.isVideoTexture!==!0,te=ut.__version===void 0||rt===!0,ot=et.dataReady;let Bt=b(S,Z);ie(n.TEXTURE_CUBE_MAP,S);let jt;if(S.isDepthTexture){if(ft=y(S.format===yn,S.type),te)if(Ot)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ft,Z.width,Z.height,0,gt,ht,null)}else if(mt){Ot&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,ft,Z.width,Z.height);for(let Tt=0;Tt<6;Tt++){jt=j[Tt].mipmaps;for(let _e=0;_e<jt.length;_e++){const Je=jt[_e];S.format!==Bi?gt!==null?Ot?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e,0,0,Je.width,Je.height,gt,Je.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e,ft,Je.width,Je.height,0,Je.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e,0,0,Je.width,Je.height,gt,ht,Je.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e,ft,Je.width,Je.height,0,gt,ht,Je.data)}}}else{if(jt=S.mipmaps,Ot&&te){jt.length>0&&Bt++;const Tt=Yt(j[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,ft,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(I){Ot?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,j[Tt].width,j[Tt].height,gt,ht,j[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ft,j[Tt].width,j[Tt].height,0,gt,ht,j[Tt].data);for(let _e=0;_e<jt.length;_e++){const on=jt[_e].image[Tt].image;Ot?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e+1,0,0,on.width,on.height,gt,ht,on.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e+1,ft,on.width,on.height,0,gt,ht,on.data)}}else{Ot?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,gt,ht,j[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ft,gt,ht,j[Tt]);for(let _e=0;_e<jt.length;_e++){const Je=jt[_e];Ot?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e+1,0,0,gt,ht,Je.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e+1,ft,gt,ht,Je.image[Tt])}}}w(S)&&S.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ut.__version=et.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function St(C,S,V,rt,et,ut){const bt=a.convert(V.format,V.colorSpace),J=a.convert(V.type),$=R(V.internalFormat,bt,J,V.normalized,V.colorSpace),mt=i.get(S),I=i.get(V);if(I.__renderTarget=S,!mt.__hasExternalTextures){const j=Math.max(1,S.width>>ut),Z=Math.max(1,S.height>>ut);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,$,j,Z,S.depth,0,bt,J,null):e.texImage2D(et,ut,$,j,Z,0,bt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),_t(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,et,I.__webglTexture,0,Ee(S)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,et,I.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(C,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){const rt=S.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ut=y(S.stencilBuffer,et),bt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(S),ut,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(S),ut,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ut,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,C)}else{const rt=S.textures;for(let et=0;et<rt.length;et++){const ut=rt[et],bt=a.convert(ut.format,ut.colorSpace),J=a.convert(ut.type),$=R(ut.internalFormat,bt,J,ut.normalized,ut.colorSpace);_t(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(S),$,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(S),$,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,$,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(C,S,V){const rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=i.get(S.depthTexture);et.__renderTarget=S;const ut=rt?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||ut.width!==S.width||ut.height!==S.height)&&(ut.width=S.width,ut.height=S.height,S.depthTexture.needsUpdate=!0),rt?Et(S.depthTexture,0):ct(S.depthTexture,0);const bt=et.__webglTexture,J=Ee(S),$=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,mt=S.depthTexture.format===yn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Mn)_t(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,$,bt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,mt,$,bt,0);else if(S.depthTexture.format===yn)_t(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,$,bt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,mt,$,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(C){const S=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const rt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){const et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=rt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let rt=0;rt<6;rt++)Ft(S.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?Ft(S.__webglFramebuffer[0],C,0):Ft(S.__webglFramebuffer,C,0);else if(V){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=n.createRenderbuffer(),$t(S.__webglDepthbuffer[rt],C,!1);else{const et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),$t(S.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(C,S,V){const rt=i.get(C);S!==void 0&&St(rt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ae(C)}function ge(C){const S=C.texture,V=i.get(C),rt=i.get(S);C.addEventListener("dispose",N),L(C);const et=C.textures,ut=C.isWebGLCubeRenderTarget===!0,bt=et.length>1;if(bt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=S.version,r.memory.textures++),ut){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let $=0;$<S.mipmaps.length;$++)V.__webglFramebuffer[J][$]=n.createFramebuffer()}else V.__webglFramebuffer[J]=n.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)V.__webglFramebuffer[J]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(bt)for(let J=0,$=et.length;J<$;J++){const mt=i.get(et[J]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&_t(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){const $=et[J];V.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[J]);const mt=a.convert($.format,$.colorSpace),I=a.convert($.type),j=R($.internalFormat,mt,I,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),Z=Ee(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,j,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,V.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),ie(n.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)St(V.__webglFramebuffer[J][$],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else St(V.__webglFramebuffer[J],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(S)?_(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let J=0,$=et.length;J<$;J++){const mt=et[J],I=i.get(mt);let j=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,I.__webglTexture),ie(j,mt),St(V.__webglFramebuffer,C,mt,n.COLOR_ATTACHMENT0+J,j,0),w(mt)&&_(j)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),ie(J,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)St(V.__webglFramebuffer[$],C,S,n.COLOR_ATTACHMENT0,J,$);else St(V.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,J,0);w(S)?_(J):S.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ae(C)}function z(C){const S=C.textures;for(let V=0,rt=S.length;V<rt;V++){const et=S[V];if(w(et)&&et.mipmapsAutoUpdate===!0){const ut=T(C),bt=i.get(et).__webglTexture;e.bindTexture(ut,bt),_(ut),e.unbindTexture()}}}const He=[];function ne(C){if(C.samples>0){if(_t(C)===!1){const S=C.textures,V=C.width,rt=C.height;let et=n.COLOR_BUFFER_BIT;const ut=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(C),J=S.length>1;if(J)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[mt]);const I=i.get(S[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,V,rt,0,0,V,rt,et,n.NEAREST),c===!0&&(He.length=0,He.push(n.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&He.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[mt]);const I=i.get(S[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,I,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ee(C){return Math.min(s.maxSamples,C.samples)}function _t(C){const S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ze(C){const S=r.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Wt(C,S){const V=C.colorSpace,rt=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Ka&&V!==gn&&(ue.getTransfer(V)===be?(rt!==Bi||et!==yi)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",V)),S}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=tt,this.getTextureUnits=it,this.setTextureUnits=Rt,this.setTexture2D=ct,this.setTexture2DArray=kt,this.setTexture3D=Ht,this.setTextureCube=Et,this.rebindTextures=oe,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=St,this.useMultisampledRTT=_t,this.dispose=O}function rv(n,t){function e(i,s=gn){let a;const r=ue.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===el)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fh)return n.BYTE;if(i===ph)return n.SHORT;if(i===qs)return n.UNSIGNED_SHORT;if(i===jo)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===Vi)return n.HALF_FLOAT;if(i===vh)return n.ALPHA;if(i===yh)return n.RGB;if(i===Bi)return n.RGBA;if(i===Mn)return n.DEPTH_COMPONENT;if(i===yn)return n.DEPTH_STENCIL;if(i===il)return n.RED;if(i===nl)return n.RED_INTEGER;if(i===zn)return n.RG;if(i===sl)return n.RG_INTEGER;if(i===al)return n.RGBA_INTEGER;if(i===Oa||i===Ba||i===Ga||i===Ha)if(r===be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Oa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Oa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ho||i===uo||i===fo||i===po)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ho)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===po)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mo||i===go||i===vo||i===yo||i===xo||i===qa||i===_o)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===mo||i===go)return r===be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===vo)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===yo)return a.COMPRESSED_R11_EAC;if(i===xo)return a.COMPRESSED_SIGNED_R11_EAC;if(i===qa)return a.COMPRESSED_RG11_EAC;if(i===_o)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bo||i===Mo||i===So||i===wo||i===Eo||i===To||i===Ao||i===Ro||i===Co||i===ko||i===Po||i===Do||i===Lo||i===Io)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===bo)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mo)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===So)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wo)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eo)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===To)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ao)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ro)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Co)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ko)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Po)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Do)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lo)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Io)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===No||i===Uo||i===zo)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===No)return r===be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fo||i===Oo||i===Xa||i===Bo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Fo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Oo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xa)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lv=`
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

}`;class cv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new zh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Sn({vertexShader:ov,fragmentShader:lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Q(new Be(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hv extends On{constructor(t,e){super();const i=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",m=new cv,g={},x=e.getContextAttributes();let w=null,_=null;const T=[],R=[],y=new at;let b=null,L=null;const A=new vi;A.viewport=new Ne;const k=new vi;k.viewport=new Ne;const N=[A,k],F=new Mf;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ct=T[Y];return ct===void 0&&(ct=new Pr,T[Y]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Y){let ct=T[Y];return ct===void 0&&(ct=new Pr,T[Y]=ct),ct.getGripSpace()},this.getHand=function(Y){let ct=T[Y];return ct===void 0&&(ct=new Pr,T[Y]=ct),ct.getHandSpace()};function W(Y){const ct=R.indexOf(Y.inputSource);if(ct===-1)return;const kt=T[ct];kt!==void 0&&(kt.update(Y.inputSource,Y.frame,l||r),kt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",st);for(let Y=0;Y<T.length;Y++){const ct=R[Y];ct!==null&&(R[Y]=null,T[Y].disconnect(ct))}D=null,O=null,m.reset();for(const Y in g)delete g[Y];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,_=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),L!==null){const Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",st),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,Ht=null,Et=null;x.depth&&(Et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=x.stencil?yn:Mn,Ht=x.stencil?ds:Hi);const Vt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Gi(u.textureWidth,u.textureHeight,{format:Bi,type:yi,depthTexture:new us(u.textureWidth,u.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const kt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Gi(f.framebufferWidth,f.framebufferHeight,{format:Bi,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(Y){for(let ct=0;ct<Y.removed.length;ct++){const kt=Y.removed[ct],Ht=R.indexOf(kt);Ht>=0&&(R[Ht]=null,T[Ht].disconnect(kt))}for(let ct=0;ct<Y.added.length;ct++){const kt=Y.added[ct];let Ht=R.indexOf(kt);if(Ht===-1){for(let Vt=0;Vt<T.length;Vt++)if(Vt>=R.length){R.push(kt),Ht=Vt;break}else if(R[Vt]===null){R[Vt]=kt,Ht=Vt;break}if(Ht===-1)break}const Et=T[Ht];Et&&Et.connect(kt)}}function K(Y,ct){ct===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ct.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ct=Y.near,kt=Y.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(kt=m.depthFar)),F.near=k.near=A.near=ct,F.far=k.far=A.far=kt,(D!==F.near||O!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,O=F.far),F.layers.mask=Y.layers.mask|6,A.layers.mask=F.layers.mask&-5,k.layers.mask=F.layers.mask&-3;const Ht=Y.parent,Et=F.cameras;K(F,Ht);for(let Vt=0;Vt<Et.length;Vt++)K(Et[Vt],Ht);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,F,Ht)};function tt(Y,ct,kt){kt===null?Y.matrix.copy(ct.matrixWorld):(Y.matrix.copy(kt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ct.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ct.projectionMatrix),Y.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ho*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Y){return g[Y]};let it=null;function Rt(Y,ct){if(h=ct.getViewerPose(l||r),p=ct,h!==null){const kt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ht=!1;kt.length!==F.cameras.length&&(F.cameras.length=0,Ht=!0);for(let qt=0;qt<kt.length;qt++){const ie=kt[qt];let se=null;if(f!==null)se=f.getViewport(ie);else{const pt=d.getViewSubImage(u,ie);se=pt.viewport,qt===0&&(t.setRenderTargetTextures(_,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(_))}let nt=N[qt];nt===void 0&&(nt=new vi,nt.layers.enable(qt),nt.viewport=new Ne,N[qt]=nt),nt.matrix.fromArray(ie.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ie.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(se.x,se.y,se.width,se.height),qt===0&&(F.matrix.copy(nt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ht===!0&&F.cameras.push(nt)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const qt=d.getDepthInformation(kt[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,s.renderState)}if(Et&&Et.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let qt=0;qt<kt.length;qt++){const ie=kt[qt].camera;if(ie){let se=g[ie];se||(se=new zh,g[ie]=se);const nt=d.getCameraImage(ie);se.sourceTexture=nt}}}}for(let kt=0;kt<T.length;kt++){const Ht=R[kt],Et=T[kt];Ht!==null&&Et!==void 0&&Et.update(Ht,ct,l||r)}it&&it(Y,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),p=null}const Ut=new Qh;Ut.setAnimationLoop(Rt),this.setAnimationLoop=function(Y){it=Y},this.dispose=function(){}}}const dv=new xe,ld=new Zt;ld.set(-1,0,0,0,1,0,0,0,1);function uv(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Kh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,w,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),d(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),v(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,x,w):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),w=x.envMap,_=x.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ld),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fv(n,t,e,i){let s={},a={};function r(x,w){const _=w.program;i.uniformBlockBinding(x,_,s[x.id])}function o(x,w){let _=s[x.id];_===void 0&&(p(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",m));const T=w.program;i.updateUBOMapping(x,T);const R=t.render.frame;a[x.id]!==R&&(l(x),a[x.id]=R)}function c(x){const w=n.createBuffer(),_=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(x){const w=s[x.id],_=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let R=0,y=_.length;R<y;R++){const b=_[R];if(Array.isArray(b))for(let L=0,A=b.length;L<A;L++)h(b[L],R,L,T);else h(b,R,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,w,_,T){if(u(x,w,_,T)===!0){const R=x.__offset,y=x.value;if(Array.isArray(y)){let b=0;for(let L=0;L<y.length;L++){const A=y[L],k=v(A,!0);d(A,x.__data,b),b+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,x.__data)}}function d(x,w,_){typeof x=="number"||typeof x=="boolean"?w[_]=x:x.isMatrix3?(w[_]=x.elements[0],w[_+1]=x.elements[1],w[_+2]=x.elements[2],w[_+3]=0,w[_+4]=x.elements[3],w[_+5]=x.elements[4],w[_+6]=x.elements[5],w[_+7]=0,w[_+8]=x.elements[6],w[_+9]=x.elements[7],w[_+10]=x.elements[8],w[_+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-_),_):x.toArray(w,_)}function u(x,w,_,T){const R=x.value,y=w+"_"+_;if(Array.isArray(R)){T[y]===void 0&&(T[y]=[]);const b=T[y];let L=!1;for(let A=0;A<R.length;A++)f(R[A],b,A)===!0&&(L=!0);return L}return f(R,T,y)}function f(x,w,_){if(w[_]===void 0)return typeof x=="number"||typeof x=="boolean"?w[_]=x:ArrayBuffer.isView(x)?w[_]=x.slice():w[_]=x.clone(),!0;{const T=w[_];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return w[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){const w=x.uniforms;let _=0;const T=16;for(let y=0,b=w.length;y<b;y++){const L=Array.isArray(w[y])?w[y]:[w[y]];for(let A=0,k=L.length;A<k;A++){const N=L[A],F=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(w[y])||Array.isArray(N.value);let O=_;for(let B=0,st=F.length;B<st;B++){const K=F[B],tt=v(K,D),it=_%T,Rt=it%tt.boundary,Ut=it+Rt;_+=Rt,Ut!==0&&T-Ut<tt.storage&&(_+=T-Ut),B===0&&(O=_),_+=tt.storage}const W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((_-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}const R=_%T;return R>0&&(_+=T-R),x.__size=_,x.__cache={},this}function v(x,w){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){const w=x.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function g(){for(const x in s)n.deleteBuffer(s[x]);s={},a={}}return{bind:r,update:o,dispose:g}}const pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function mv(){return Fi===null&&(Fi=new Lh(pv,16,16,zn,Vi),Fi.name="DFG_LUT",Fi.minFilter=pi,Fi.magFilter=pi,Fi.wrapS=Ii,Fi.wrapT=Ii,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class gv{constructor(t={}){const{canvas:e=au(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=yi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const v=f,m=new Set([al,sl,nl]),g=new Set([yi,Hi,qs,ds,tl,el]),x=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let T=null,R=null;const y=[],b=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=en,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let k=!1,N=null,F=null,D=null,O=null;this._outputColorSpace=ti;let W=0,B=0,st=null,K=-1,tt=null;const it=new Ne,Rt=new Ne;let Ut=null;const Y=new Nt(0);let ct=0,kt=e.width,Ht=e.height,Et=1,Vt=null,Ce=null;const qt=new Ne(0,0,kt,Ht),ie=new Ne(0,0,kt,Ht);let se=!1;const nt=new Ks,pt=new cl;let dt=!1,Pt=!1;const St=new xe,$t=new P,Ft=new Ne,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function ge(){return st===null?Et:1}let z=i;function He(E,U){return e.getContext(E,U)}let ne,Ee,_t,ze,Wt,Yt,C,S,V,rt,et,ut,bt,J,$,mt,I,j,Z,gt,ht,ft,Ot;try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$o}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),z===null){const U="webgl2";if(z=He(U,E),z===null)throw He(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(E){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),me("WebGLRenderer: "+E.message),E}function te(){ne=new xm(z),ne.init(),ht=new rv(z,ne),Ee=new lm(z,ne,t,ht),_t=new sv(z,ne),Ee.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),F=z.createFramebuffer(),D=z.createFramebuffer(),O=z.createFramebuffer(),ze=new Mm(z),Wt=new Wg,Yt=new av(z,ne,_t,Wt,Ee,ht,ze),C=new ym(A),S=new wf(z),ft=new rm(z,S),V=new _m(z,S,ze,ft),rt=new wm(z,V,S,ft,ze),j=new Sm(z,Ee,Yt),$=new cm(Wt),et=new Vg(A,C,ne,Ee,ft,$),ut=new uv(A,Wt),bt=new Xg,J=new Qg(ne),I=new am(A,C,_t,rt,p,c),mt=new nv(A,rt,Ee),Ot=new fv(z,ze,Ee,_t),Z=new om(z,ne,ze),gt=new bm(z,ne,ze),ze.programs=et.programs,A.capabilities=Ee,A.extensions=ne,A.properties=Wt,A.renderLists=bt,A.shadowMap=mt,A.state=_t,A.info=ze}v!==yi&&(L=new Tm(v,e.width,e.height,o,s,a));const ot=new hv(A,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(E){E!==void 0&&(Et=E,this.setSize(kt,Ht,!1))},this.getSize=function(E){return E.set(kt,Ht)},this.setSize=function(E,U,X=!0){if(ot.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=E,Ht=U,e.width=Math.floor(E*Et),e.height=Math.floor(U*Et),X===!0&&(e.style.width=E+"px",e.style.height=U+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(kt*Et,Ht*Et).floor()},this.setDrawingBufferSize=function(E,U,X){kt=E,Ht=U,Et=X,e.width=Math.floor(E*X),e.height=Math.floor(U*X),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(v===yi){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(it)},this.getViewport=function(E){return E.copy(qt)},this.setViewport=function(E,U,X,H){E.isVector4?qt.set(E.x,E.y,E.z,E.w):qt.set(E,U,X,H),_t.viewport(it.copy(qt).multiplyScalar(ge()).round())},this.getScissor=function(E){return E.copy(ie)},this.setScissor=function(E,U,X,H){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,U,X,H),_t.scissor(Rt.copy(ie).multiplyScalar(ge()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){_t.setScissorTest(se=E)},this.setOpaqueSort=function(E){Vt=E},this.setTransparentSort=function(E){Ce=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,X=!0){let H=0;if(E){let q=!1;if(st!==null){const Mt=st.texture.format;q=m.has(Mt)}if(q){const Mt=st.texture.type,Dt=g.has(Mt),vt=I.getClearColor(),Ct=I.getClearAlpha(),zt=vt.r,Jt=vt.g,le=vt.b;Dt?(x[0]=zt,x[1]=Jt,x[2]=le,x[3]=Ct,z.clearBufferuiv(z.COLOR,0,x)):(w[0]=zt,w[1]=Jt,w[2]=le,w[3]=Ct,z.clearBufferiv(z.COLOR,0,w))}else H|=z.COLOR_BUFFER_BIT}U&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),I.dispose(),bt.dispose(),J.dispose(),Yt.dispose(),Wt.dispose(),C.dispose(),rt.dispose(),V.dispose(),ft.dispose(),Ot.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",El),ot.removeEventListener("sessionend",Tl),An.stop()};function Bt(E){E.preventDefault(),Ja("WebGLRenderer: Context Lost."),k=!0}function jt(){Ja("WebGLRenderer: Context Restored."),k=!1;const E=ze.autoReset,U=mt.enabled,X=mt.autoUpdate,H=mt.needsUpdate,q=mt.type;te(),ze.autoReset=E,mt.enabled=U,mt.autoUpdate=X,mt.needsUpdate=H,mt.type=q}function Tt(E){me("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function _e(E){const U=E.target;U.removeEventListener("dispose",_e),Je(U)}function Je(E){on(E),Wt.remove(E)}function on(E){const U=Wt.get(E).programs;U!==void 0&&(U.forEach(function(X){et.releaseProgram(X)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,X,H,q,Mt){U===null&&(U=ae);const Dt=q.isMesh&&q.matrixWorld.determinantAffine()<0,vt=wd(E,U,X,H,q);_t.setMaterial(H,Dt);let Ct=X.index,zt=1;if(H.wireframe===!0){if(Ct=V.getWireframeAttribute(X),Ct===void 0)return;zt=2}const Jt=X.drawRange,le=X.attributes.position;let Lt=Jt.start*zt,ce=(Jt.start+Jt.count)*zt;Mt!==null&&(Lt=Math.max(Lt,Mt.start*zt),ce=Math.min(ce,(Mt.start+Mt.count)*zt)),Ct!==null?(Lt=Math.max(Lt,0),ce=Math.min(ce,Ct.count)):le!=null&&(Lt=Math.max(Lt,0),ce=Math.min(ce,le.count));const Ve=ce-Lt;if(Ve<0||Ve===1/0)return;ft.setup(q,H,vt,X,Ct);let Re,Te=Z;if(Ct!==null&&(Re=S.get(Ct),Te=gt,Te.setIndex(Re)),q.isMesh)H.wireframe===!0?(_t.setLineWidth(H.wireframeLinewidth*ge()),Te.setMode(z.LINES)):Te.setMode(z.TRIANGLES);else if(q.isLine){let ai=H.linewidth;ai===void 0&&(ai=1),_t.setLineWidth(ai*ge()),q.isLineSegments?Te.setMode(z.LINES):q.isLineLoop?Te.setMode(z.LINE_LOOP):Te.setMode(z.LINE_STRIP)}else q.isPoints?Te.setMode(z.POINTS):q.isSprite&&Te.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Te.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const ai=q._multiDrawStarts,It=q._multiDrawCounts,hi=q._multiDrawCount,ve=Ct?S.get(Ct).bytesPerElement:1,Rn=Wt.get(H).currentProgram.getUniforms();for(let ri=0;ri<hi;ri++)Rn.setValue(z,"_gl_DrawID",ri),Te.render(ai[ri]/ve,It[ri])}else if(q.isInstancedMesh)Te.renderInstances(Lt,Ve,q.count);else if(X.isInstancedBufferGeometry){const ai=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,It=Math.min(X.instanceCount,ai);Te.renderInstances(Lt,Ve,It)}else Te.render(Lt,Ve)};function wl(E,U,X,H){N!==null&&E.isNodeMaterial&&N.setObject(H,E),dt===!0&&$.setState(E,X,!1),E.transparent===!0&&E.side===ni&&E.forceSinglePass===!1?(E.side=fi,E.needsUpdate=!0,xs(E,U,H),E.side=Un,E.needsUpdate=!0,xs(E,U,H),E.side=ni):xs(E,U,H)}this.compile=function(E,U,X=null){X===null&&(X=E),N!==null&&N.renderStart(E,U,X),R=J.get(X),R.init(U),b.push(R),X.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(R.pushLight(q),q.castShadow&&R.pushShadow(q))}),E!==X&&E.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(R.pushLight(q),q.castShadow&&R.pushShadow(q))}),R.setupLights(),N!==null&&N.updateLights(R.state.lightsArray),Pt=this.localClippingEnabled,dt=$.init(this.clippingPlanes,Pt),dt===!0&&$.setGlobalState(this.clippingPlanes,U),N!==null&&mt.render(R.state.shadowsArray,X,U);const H=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){const vt=Mt[Dt];wl(vt,X,U,q),H.add(vt)}else wl(Mt,X,U,q),H.add(Mt)}),R=b.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(E,U,X=null){const H=this.compile(E,U,X);return new Promise(q=>{function Mt(){if(H.forEach(function(Dt){const Ct=Wt.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&H.delete(Dt)}),H.size===0){q(E);return}setTimeout(Mt,10)}ne.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let yr=null;function Md(E){yr&&yr(E)}function El(){An.stop()}function Tl(){An.start()}const An=new Qh;An.setAnimationLoop(Md),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(E){yr=E,ot.setAnimationLoop(E),E===null?An.stop():An.start()},ot.addEventListener("sessionstart",El),ot.addEventListener("sessionend",Tl),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;N!==null&&N.renderStart(E,U);const X=ot.enabled===!0&&ot.isPresenting===!0,H=L!==null&&(st===null||X)&&L.begin(A,st);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,U,st),R=J.get(E,b.length),R.init(U),R.state.textureUnits=Yt.getTextureUnits(),b.push(R),St.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pt.setFromArrayCamera(U):nt.setFromProjectionMatrix(St,Ui,U.reversedDepth),Pt=this.localClippingEnabled,dt=$.init(this.clippingPlanes,Pt),T=bt.get(E,y.length),T.init(),y.push(T),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){const Dt=A.xr.getDepthSensingMesh();Dt!==null&&xr(Dt,U,-1/0,A.sortObjects)}xr(E,U,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(R.state.lightsArray),A.sortObjects===!0&&T.sort(Vt,Ce),oe=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,oe&&I.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),dt===!0&&$.beginShadows();const q=R.state.shadowsArray;if(mt.render(q,E,U),dt===!0&&$.endShadows(),(H&&L.hasRenderPass())===!1){const Dt=T.opaque,vt=T.transmissive;if(R.setupLights(),U.isArrayCamera){const Ct=U.cameras;if(vt.length>0)for(let zt=0,Jt=Ct.length;zt<Jt;zt++){const le=Ct[zt];Rl(Dt,vt,E,le)}oe&&I.render(E);for(let zt=0,Jt=Ct.length;zt<Jt;zt++){const le=Ct[zt];Al(T,E,le,le.viewport)}}else vt.length>0&&Rl(Dt,vt,E,U),oe&&I.render(E),Al(T,E,U)}st!==null&&B===0&&(Yt.updateMultisampleRenderTarget(st),Yt.updateRenderTargetMipmap(st)),H&&L.end(A),E.isScene===!0&&E.onAfterRender(A,E,U),ft.resetDefaultState(),K=-1,tt=null,b.pop(),b.length>0?(R=b[b.length-1],Yt.setTextureUnits(R.state.textureUnits),dt===!0&&$.setGlobalState(A.clippingPlanes,R.state.camera)):R=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,N!==null&&N.renderEnd()};function xr(E,U,X,H){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)R.pushLight(E),E.castShadow&&R.pushShadow(E);else if(E.isSprite){const Dt=U.isArrayCamera?pt:nt;if(!E.frustumCulled||E.intersectsFrustum(Dt)){H&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);const vt=rt.update(E),Ct=E.material;Ct.visible&&T.push(E,vt,Ct,X,Ft.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){const Dt=U.isArrayCamera?pt:nt;if(!E.frustumCulled||E.intersectsFrustum(Dt)){const vt=rt.update(E),Ct=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ft.copy(vt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(Ct)){const zt=vt.groups;for(let Jt=0,le=zt.length;Jt<le;Jt++){const Lt=zt[Jt],ce=Ct[Lt.materialIndex];ce&&ce.visible&&T.push(E,vt,ce,X,Ft.z,Lt,U)}}else Ct.visible&&T.push(E,vt,Ct,X,Ft.z,null,U)}}}const Mt=E.children;for(let Dt=0,vt=Mt.length;Dt<vt;Dt++)xr(Mt[Dt],U,X,H)}function Al(E,U,X,H){const{opaque:q,transmissive:Mt,transparent:Dt}=E;R.setupLightsView(X),dt===!0&&$.setGlobalState(A.clippingPlanes,X),H&&_t.viewport(it.copy(H)),q.length>0&&ia(q,U,X),Mt.length>0&&ia(Mt,U,X),Dt.length>0&&ia(Dt,U,X),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Rl(E,U,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[H.id]===void 0){const Lt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[H.id]=new Gi(1,1,{generateMipmaps:!0,type:Lt?Vi:yi,minFilter:vn,samples:Math.max(4,Ee.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}const Mt=R.state.transmissionRenderTarget[H.id],Dt=H.viewport||it;Mt.setSize(Dt.z*A.transmissionResolutionScale,Dt.w*A.transmissionResolutionScale);const vt=A.getRenderTarget(),Ct=A.getActiveCubeFace(),zt=A.getActiveMipmapLevel();A.setRenderTarget(Mt),A.getClearColor(Y),ct=A.getClearAlpha(),ct<1&&A.setClearColor(16777215,.5),A.clear(),oe&&I.render(X);const Jt=A.toneMapping;A.toneMapping=en;const le=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),R.setupLightsView(H),dt===!0&&$.setGlobalState(A.clippingPlanes,H),ia(E,X,H),Yt.updateMultisampleRenderTarget(Mt),Yt.updateRenderTargetMipmap(Mt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ce=0,Ve=U.length;ce<Ve;ce++){const Re=U[ce],{object:Te,geometry:ai,material:It,group:hi}=Re;if(It.side===ni&&Te.layers.test(H.layers)){const ve=It.side;It.side=fi,It.needsUpdate=!0,Cl(Te,X,H,ai,It,hi),It.side=ve,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(Yt.updateMultisampleRenderTarget(Mt),Yt.updateRenderTargetMipmap(Mt))}A.setRenderTarget(vt,Ct,zt),A.setClearColor(Y,ct),le!==void 0&&(H.viewport=le),A.toneMapping=Jt}function ia(E,U,X){const H=U.isScene===!0?U.overrideMaterial:null;for(let q=0,Mt=E.length;q<Mt;q++){const Dt=E[q],{object:vt,geometry:Ct,group:zt}=Dt;let Jt=Dt.material;Jt.allowOverride===!0&&H!==null&&(Jt=H),vt.layers.test(X.layers)&&Cl(vt,U,X,Ct,Jt,zt)}}function Cl(E,U,X,H,q,Mt){N!==null&&q.isNodeMaterial&&N.setObject(E,q),E.onBeforeRender(A,U,X,H,q,Mt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(A,U,X,H,E,Mt),q.transparent===!0&&q.side===ni&&q.forceSinglePass===!1?(q.side=fi,q.needsUpdate=!0,A.renderBufferDirect(X,U,H,q,E,Mt),q.side=Un,q.needsUpdate=!0,A.renderBufferDirect(X,U,H,q,E,Mt),q.side=ni):A.renderBufferDirect(X,U,H,q,E,Mt),E.onAfterRender(A,U,X,H,q,Mt)}function kl(E){let U=0;for(const X of E)X.texture!==null&&U++;return U}function xs(E,U,X){U.isScene!==!0&&(U=ae);const H=Wt.get(E),q=R.state.lights,Mt=R.state.shadowsArray,Dt=q.state.version,vt=et.getParameters(E,q.state,Mt,U,X,R.state.lightProbeGridArray),Ct=et.getProgramCacheKey(vt);let zt=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const Jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=C.get(E.envMap||H.environment,Jt),H.envMapRotation=H.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",_e),zt=new Map,H.programs=zt,H.programVariants=new Map);let le=zt.get(Ct);if(le!==void 0){if(H.currentProgram===le&&H.lightsStateVersion===Dt)return Dl(E,vt),le}else vt.uniforms=et.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,X,vt),E.onBeforeCompile(vt,A),le=et.acquireProgram(vt,Ct),zt.set(Ct,le),H.uniforms=vt.uniforms;const Lt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=$.uniform),Dl(E,vt),H.needsLights=Td(E),H.lightsStateVersion=Dt,H.needsLights&&(Lt.ambientLightColor.value=q.state.ambient,Lt.lightProbe.value=q.state.probe,Lt.sunLights.value=q.state.sun,Lt.sunLightShadows.value=q.state.sunShadow,Lt.directionalLights.value=q.state.directional,Lt.directionalLightShadows.value=q.state.directionalShadow,Lt.spotLights.value=q.state.spot,Lt.spotLightShadows.value=q.state.spotShadow,Lt.rectAreaLights.value=q.state.rectArea,Lt.ltc_1.value=q.state.rectAreaLTC1,Lt.ltc_2.value=q.state.rectAreaLTC2,Lt.pointLights.value=q.state.point,Lt.pointLightShadows.value=q.state.pointShadow,Lt.hemisphereLights.value=q.state.hemi,Lt.sunShadowMatrix.value=q.state.sunShadowMatrix,Lt.sunShadowCascade.value=q.state.sunShadowCascade,Lt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Lt.spotLightMatrix.value=q.state.spotLightMatrix,Lt.spotLightMap.value=q.state.spotLightMap,Lt.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=kl(R.state.lightProbeGridArray),H.currentProgram=le,H.uniformsList=null,le}function Sd(E,U,X,H,q){const Mt=Wt.get(E),Dt=Mt.currentProgram.id+","+H+","+q;let vt=Mt.programVariants.get(Dt);return vt===void 0?(vt=xs(E,U,X),Mt.programVariants.set(Dt,vt)):(Mt.currentProgram=vt,Mt.uniformsList=null,Mt.outputColorSpace=H,Mt.toneMapping=q),vt}function Pl(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Wa.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Dl(E,U){const X=Wt.get(E);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function wd(E,U,X,H,q){U.isScene!==!0&&(U=ae),Yt.resetTextureUnits();const Mt=U.fog,Dt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,vt=st===null?A.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ue.workingColorSpace,Ct=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,zt=C.get(H.envMap||Dt,Ct),Jt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,le=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,Ve=!!X.morphAttributes.color;let Re=en;H.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Re=A.toneMapping);const Te=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ai=Te!==void 0?Te.length:0,It=Wt.get(H),hi=R.state.lights;if(dt===!0&&(Pt===!0||E!==tt)){const Le=E===tt&&H.id===K;$.setState(H,E,Le)}let ve=!1,Rn=!1;H.version===It.__version?It.needsLights&&It.lightsStateVersion!==hi.state.version||q.isBatchedMesh&&It.batching===!1||!q.isBatchedMesh&&It.batching===!0||q.isBatchedMesh&&It.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&It.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&It.instancing===!1||!q.isInstancedMesh&&It.instancing===!0||q.isSkinnedMesh&&It.skinning===!1||!q.isSkinnedMesh&&It.skinning===!0||q.isInstancedMesh&&It.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&It.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&It.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&It.instancingMorph===!1&&q.morphTexture!==null||It.envMap!==zt||H.fog===!0&&It.fog!==Mt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==$.numPlanes||It.numIntersection!==$.numIntersection)||It.vertexAlphas!==Jt||It.vertexTangents!==le||It.morphTargets!==Lt||It.morphNormals!==ce||It.morphColors!==Ve||It.morphTargetsCount!==ai||It.numLightProbeGrids!==kl(R.state.lightProbeGridArray)?ve=!0:(It.outputColorSpace!==vt||It.toneMapping!==Re)&&(Rn=!0):(ve=!0,It.__version=H.version);let ri=It.currentProgram;(ve===!0||Rn===!0)&&(ri=Rn===!0?Sd(H,U,q,vt,Re):xs(H,U,q),N&&H.isNodeMaterial&&N.onUpdateProgram(H,ri,It));let na=!1,ln=!1,Cn=!1;const fe=ri.getUniforms(),ei=It.uniforms;if(_t.useProgram(ri.program)&&(na=!0,ln=!0,Cn=!0),H.id!==K&&(K=H.id,ln=!0),na||tt!==E){_t.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),fe.setValue(z,"projectionMatrix",E.projectionMatrix),fe.setValue(z,"viewMatrix",E.matrixWorldInverse);const $e=fe.map.cameraPosition;$e!==void 0&&$e.setValue(z,$t.setFromMatrixPosition(E.matrixWorld)),Ee.logarithmicDepthBuffer&&fe.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&fe.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,ln=!0,Cn=!0)}if(It.needsLights&&(hi.state.sunShadowMap.length>0&&fe.setValue(z,"sunShadowMap",hi.state.sunShadowMap,Yt),hi.state.directionalShadowMap.length>0&&fe.setValue(z,"directionalShadowMap",hi.state.directionalShadowMap,Yt),hi.state.spotShadowMap.length>0&&fe.setValue(z,"spotShadowMap",hi.state.spotShadowMap,Yt),hi.state.pointShadowMap.length>0&&fe.setValue(z,"pointShadowMap",hi.state.pointShadowMap,Yt)),q.isSkinnedMesh){fe.setOptional(z,q,"bindMatrix"),fe.setOptional(z,q,"bindMatrixInverse");const Le=q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),fe.setValue(z,"boneTexture",Le.boneTexture,Yt))}q.isBatchedMesh&&(fe.setOptional(z,q,"batchingTexture"),fe.setValue(z,"batchingTexture",q._matricesTexture,Yt),fe.setOptional(z,q,"batchingIdTexture"),fe.setValue(z,"batchingIdTexture",q._indirectTexture,Yt),fe.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&fe.setValue(z,"batchingColorTexture",q._colorsTexture,Yt));const Ai=X.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&j.update(q,X,ri),(ln||It.receiveShadow!==q.receiveShadow)&&(It.receiveShadow=q.receiveShadow,fe.setValue(z,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(ei.envMapIntensity.value=U.environmentIntensity),ei.dfgLUT!==void 0&&(ei.dfgLUT.value=mv()),ln){if(fe.setValue(z,"toneMappingExposure",A.toneMappingExposure),It.needsLights&&Ed(ei,Cn),Mt&&H.fog===!0&&ut.refreshFogUniforms(ei,Mt),ut.refreshMaterialUniforms(ei,H,Et,Ht,R.state.transmissionRenderTarget[E.id]),It.needsLights&&It.numLightProbeGrids>0){const Le=_;let $e=0;for(const qi of R.state.lightProbeGridArray)qi.texture!==null&&(Le.textures[$e]=qi.texture,Le.min[$e]=qi.boundingBox.min,Le.max[$e]=qi.boundingBox.max,Le.resolution[$e]=qi.resolution,$e++);for(const qi in Le)Le[qi].length=$e;ei.probesSH.value=Le.textures,ei.probesMin.value=Le.min,ei.probesMax.value=Le.max,ei.probesResolution.value=Le.resolution}Wa.upload(z,Pl(It),ei,Yt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Wa.upload(z,Pl(It),ei,Yt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&fe.setValue(z,"center",q.center),fe.setValue(z,"modelViewMatrix",q.modelViewMatrix),fe.setValue(z,"normalMatrix",q.normalMatrix),fe.setValue(z,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){const Le=H.uniformsGroups;for(let $e=0,qi=Le.length;$e<qi;$e++){const Il=Le[$e];Ot.update(Il,ri),Ot.bind(Il,ri)}}return ri}function Ed(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Td(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(E,U,X){const H=Wt.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=U,Wt.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){const X=Wt.get(E);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,X=0){st=E,W=U,B=X;let H=null,q=!1,Mt=!1;if(E){const vt=Wt.get(E);if(vt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(z.FRAMEBUFFER,vt.__webglFramebuffer),it.copy(E.viewport),Rt.copy(E.scissor),Ut=E.scissorTest,_t.viewport(it),_t.scissor(Rt),_t.setScissorTest(Ut),K=-1;return}else if(vt.__webglFramebuffer===void 0)Yt.setupRenderTarget(E);else if(vt.__hasExternalTextures)Yt.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Jt=E.depthTexture;if(vt.__boundDepthTexture!==Jt){if(Jt!==null&&Wt.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(E)}}const Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Mt=!0);const zt=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?H=zt[U][X]:H=zt[U],q=!0):E.samples>0&&Yt.useMultisampledRTT(E)===!1?H=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?H=zt[X]:H=zt,it.copy(E.viewport),Rt.copy(E.scissor),Ut=E.scissorTest}else it.copy(qt).multiplyScalar(Et).floor(),Rt.copy(ie).multiplyScalar(Et).floor(),Ut=se;if(X!==0&&(H=F),_t.bindFramebuffer(z.FRAMEBUFFER,H)&&_t.drawBuffers(E,H),_t.viewport(it),_t.scissor(Rt),_t.setScissorTest(Ut),q){const vt=Wt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,X)}else if(Mt){const vt=U;for(let Ct=0;Ct<E.textures.length;Ct++){const zt=Wt.get(E.textures[Ct]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ct,zt.__webglTexture,X,vt)}}else if(E!==null&&X!==0){const vt=Wt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,X)}K=-1};function Ll(E){const U=Wt.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Ee.textureFormatReadable(E.format),U.__typeReadable=Ee.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,X,H,q,Mt,Dt,vt=0){if(!(E&&E.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){_t.bindFramebuffer(z.FRAMEBUFFER,Ct);try{const zt=E.textures[vt],Jt=zt.format,le=zt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+vt);const Lt=Ll(zt);if(Lt.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-H&&X>=0&&X<=E.height-q&&z.readPixels(U,X,H,q,ht.convert(Jt),ht.convert(le),Mt)}finally{const zt=st!==null?Wt.get(st).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,U,X,H,q,Mt,Dt,vt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(U>=0&&U<=E.width-H&&X>=0&&X<=E.height-q){_t.bindFramebuffer(z.FRAMEBUFFER,Ct);const zt=E.textures[vt],Jt=zt.format,le=zt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+vt);const Lt=Ll(zt);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ce),z.bufferData(z.PIXEL_PACK_BUFFER,Mt.byteLength,z.STREAM_READ),z.readPixels(U,X,H,q,ht.convert(Jt),ht.convert(le),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Ve=st!==null?Wt.get(st).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,Ve);const Re=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ru(z,Re,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ce),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ce),z.deleteSync(Re),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,X=0){const H=Math.pow(2,-X),q=Math.floor(E.image.width*H),Mt=Math.floor(E.image.height*H),Dt=U!==null?U.x:0,vt=U!==null?U.y:0;Yt.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,Dt,vt,q,Mt),_t.unbindTexture()},this.copyTextureToTexture=function(E,U,X=null,H=null,q=0,Mt=0){let Dt,vt,Ct,zt,Jt,le,Lt,ce,Ve;const Re=E.isCompressedTexture?E.mipmaps[Mt]:E.image;if(X!==null)Dt=X.max.x-X.min.x,vt=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,zt=X.min.x,Jt=X.min.y,le=X.isBox3?X.min.z:0;else{const fe=Math.pow(2,-q);Dt=Math.floor(Re.width*fe),vt=Math.floor(Re.height*fe),E.isDataArrayTexture?Ct=Re.depth:E.isData3DTexture?Ct=Math.floor(Re.depth*fe):Ct=1,zt=0,Jt=0,le=0}H!==null?(Lt=H.x,ce=H.y,Ve=H.z):(Lt=0,ce=0,Ve=0);const Te=ht.convert(U.format),ai=ht.convert(U.type);let It;U.isData3DTexture?(Yt.setTexture3D(U,0),It=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Yt.setTexture2DArray(U,0),It=z.TEXTURE_2D_ARRAY):(Yt.setTexture2D(U,0),It=z.TEXTURE_2D),_t.activeTexture(z.TEXTURE0),_t.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),_t.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_t.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);const hi=_t.getParameter(z.UNPACK_ROW_LENGTH),ve=_t.getParameter(z.UNPACK_IMAGE_HEIGHT),Rn=_t.getParameter(z.UNPACK_SKIP_PIXELS),ri=_t.getParameter(z.UNPACK_SKIP_ROWS),na=_t.getParameter(z.UNPACK_SKIP_IMAGES);_t.pixelStorei(z.UNPACK_ROW_LENGTH,Re.width),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Re.height),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,zt),_t.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,le);const ln=E.isDataArrayTexture||E.isData3DTexture,Cn=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const fe=Wt.get(E),ei=Wt.get(U),Ai=Wt.get(fe.__renderTarget),Le=Wt.get(ei.__renderTarget);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Ai.__webglFramebuffer),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let $e=0;$e<Ct;$e++)ln&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,q,le+$e),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(U).__webglTexture,Mt,Ve+$e)),z.blitFramebuffer(zt,Jt,zt+Dt,Jt+vt,Lt,ce,Lt+Dt,ce+vt,z.DEPTH_BUFFER_BIT,z.NEAREST);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Wt.has(E)){const fe=Wt.get(E),ei=Wt.get(U);_t.bindFramebuffer(z.READ_FRAMEBUFFER,D),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let Ai=0;Ai<Ct;Ai++)ln?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fe.__webglTexture,q,le+Ai):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fe.__webglTexture,q),Cn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ei.__webglTexture,Mt,Ve+Ai):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ei.__webglTexture,Mt),q!==0?z.blitFramebuffer(zt,Jt,zt+Dt,Jt+vt,Lt,ce,Lt+Dt,ce+vt,z.COLOR_BUFFER_BIT,z.NEAREST):Cn?z.copyTexSubImage3D(It,Mt,Lt,ce,Ve+Ai,zt,Jt,Dt,vt):z.copyTexSubImage2D(It,Mt,Lt,ce,zt,Jt,Dt,vt);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Cn?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(It,Mt,Lt,ce,Ve,Dt,vt,Ct,Te,ai,Re.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(It,Mt,Lt,ce,Ve,Dt,vt,Ct,Te,Re.data):z.texSubImage3D(It,Mt,Lt,ce,Ve,Dt,vt,Ct,Te,ai,Re):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Mt,Lt,ce,Dt,vt,Te,ai,Re.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Mt,Lt,ce,Re.width,Re.height,Te,Re.data):z.texSubImage2D(z.TEXTURE_2D,Mt,Lt,ce,Dt,vt,Te,ai,Re);_t.pixelStorei(z.UNPACK_ROW_LENGTH,hi),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,Rn),_t.pixelStorei(z.UNPACK_SKIP_ROWS,ri),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,na),Mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(It),_t.unbindTexture()},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&Yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Yt.setTextureCube(E,0):E.isData3DTexture?Yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Yt.setTexture2DArray(E,0):Yt.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){W=0,B=0,st=null,_t.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Se={eski_pala:{name:"Eski Pala",type:"weapon",icon:"sword",weight:2.1,value:38,damage:22,durability:78,desc:"Babasından kalan, ağzı birkaç kez bilenmiş ağır bir pala. Sapı ter ve kömür kokuyor."},demir_kilic:{name:"Demir Kılıç",type:"weapon",icon:"sword",weight:2.6,value:120,damage:31,durability:100,desc:"Demirhisar ustalarının dövdüğü dengeli bir kılıç. İyi bakılırsa uzun yıllar taşınır."},avci_bicagi:{name:"Avcı Bıçağı",type:"weapon",icon:"dagger",weight:.9,value:26,damage:14,durability:65,desc:"Kısa, eğri ve sessiz. Deri yüzmek için de, boğaz kesmek için de kullanılır."},savas_baltasi:{name:"Savaş Baltası",type:"weapon",icon:"axe",weight:3.8,value:85,damage:36,durability:72,desc:"Kara Pençe’nin baltası. Ağır, kaba ve acımasız."},yolcu_yayi:{name:"Yolcu Yayı",type:"bow",icon:"bow",weight:1.1,value:60,damage:18,durability:85,desc:"Kısa menzilli, esnek bir av yayı. Islak havada teli gevşer."},ok:{name:"Ok",type:"ammo",icon:"arrow",weight:.05,value:2,desc:"Ucu demir, tüyü kaz kanadından."},yolcu_yelegi:{name:"Yolcu Yeleği",type:"armor",icon:"armor",weight:4.2,value:45,defense:7,durability:68,desc:"Kalın keçe ve deriyle takviye edilmiş yelek. Kesilmeyi yavaşlatır, durdurmaz."},deri_zirh:{name:"Deri Zırh",type:"armor",icon:"armor",weight:7.4,value:130,defense:14,durability:88,desc:"Kaynatılmış deri plakalar. Omuzları ve kaburgaları sarar."},zincir_zirh:{name:"Zincir Zırh",type:"armor",icon:"armor",weight:12.5,value:320,defense:25,durability:100,desc:"Binlerce halka, onlarca saatlik iş. Ağır ama hayat kurtarır."},ekmek:{name:"Kara Ekmek",type:"food",icon:"bread",weight:.3,value:2,heal:10,desc:"Sert, tuzlu ve bir günlük. Açlığı bastırır."},peynir:{name:"Koyun Peyniri",type:"food",icon:"cheese",weight:.35,value:4,heal:16,desc:"Tuzlu, yağlı, keskin kokulu. Han sofralarının vazgeçilmezi."},elma:{name:"Elma",type:"food",icon:"apple",weight:.2,value:1,heal:6,desc:"Cebinde taşınacak kadar küçük, susuzluğu da alır."},corba:{name:"Sıcak Çorba",type:"food",icon:"bowl",weight:.5,value:5,heal:28,desc:"Ala Geyik’in mercimek çorbası. İçeni bir süre ayakta tutar."},bira:{name:"Arpa Birası",type:"food",icon:"mug",weight:.6,value:3,heal:8,desc:"Ilık, bulutlu ve hafif ekşi. Cesaret verir, isabet vermez."},sargi_bezi:{name:"Sargı Bezi",type:"potion",icon:"bandage",weight:.2,value:8,heal:32,desc:"Temiz keten şeritler. Kanamayı durdurur, yarayı kapatır."},merhem:{name:"Şifalı Merhem",type:"potion",icon:"potion",weight:.25,value:18,heal:55,desc:"Nurbanu’nun balmumu, adaçayı ve kırlangıç otu karışımı. Yanar, sonra iyileştirir."},mesale:{name:"Meşale",type:"misc",icon:"torch",weight:1,value:4,desc:"Katranlı bez sarılı bir çubuk. Gece yolculuklarının tek dostu."},maymuncuk:{name:"Maymuncuk",type:"misc",icon:"lockpick",weight:.1,value:12,desc:"Eğilmiş iki ince demir. Kilitlerin sırrını çözer, sabrı da sınar."},adacayi:{name:"Adaçayı",type:"material",icon:"herb",weight:.1,value:3,desc:"Gölgeli yamaçlarda yetişen, acı ve keskin kokulu bir şifa otu."},geyik_eti:{name:"Geyik Eti",type:"material",icon:"meat",weight:1.2,value:7,desc:"Taze av eti. İyi pişirilirse kışı çıkarır."},kurt_postu:{name:"Geyik Postu",type:"material",icon:"pelt",weight:1.4,value:15,desc:"Kalın, kahverengi post. Kışlık yelek ya da yatak olur."},gumus_yuzuk:{name:"Gümüş Yüzük",type:"valuable",icon:"ring",weight:.05,value:40,desc:"İç yüzüğünde silinmiş bir isim var. Kimin boynuna takıldığını artık kimse hatırlamıyor."},altin_kupa:{name:"Altın Kupa",type:"valuable",icon:"cup",weight:.4,value:90,desc:"Ağır, gösterişli ve çalıntı olduğu her halinden belli."},babasinin_cekici:{name:"Yusuf’un Çekici",type:"quest",icon:"hammer",weight:3,value:0,desc:"Sapına Bilal’in çocukluk işareti kazınmış. Demirci Yusuf’un son çekici."},hasan_mektubu:{name:"Hasan Ağa’nın Mektubu",type:"quest",icon:"letter",weight:.05,value:0,desc:"Mumla mühürlenmiş, kibirli bir el yazısıyla dolu mektup. Kara Pençe’ye ödeme emri veriyor."},elif_mendili:{name:"Elif’in Mendili",type:"quest",icon:"cloth",weight:.05,value:0,desc:"Köşesine kırmızı iplikle E harfi işlenmiş ince bir mendil."},balaban_kilici:{name:"Balaban’ın Kılıcı",type:"quest",icon:"sword",weight:2.4,value:0,desc:"Kabzasında yıpranmış bir aslan başı var. Şövalyenin gençlik gururu."}},Li={kuller:{title:"Karaağaç’ın Külleri",giver:"Aysel",stages:[{obj:"Annen Aysel ile konuş.",hint:"Karaağaç Köyü’ndeki evinde."},{obj:"Demirci ocağındaki kül yığınını incele.",hint:"Köyün batısındaki harabe dükkân."},{obj:"Kanlı bezi Şifacı Nurbanu’ya göster.",hint:"Şifacı kulübesi, köyün kuzeybatısı."},{obj:"Handa Süleyman’a Kara Pençe’yi sor.",hint:"Ala Geyik Hanı, köy meydanının güneyi."},{obj:"Karaçam Ormanı’ndaki kampı bul ve Doğan’ı öldür.",hint:"Köyden orman yolunu takip et."},{obj:"Yusuf’un çekicini ve mektubu Muhtar Bekir’e götür.",hint:"Muhtarın evi, köy meydanının kuzeyi."},{obj:"Hasan Ağa’yı Demirhisar’da bul ve yüzleş.",hint:"Pazar yerinde ya da kalede."},{obj:"Lord Orhan’a mektubu sun.",hint:"Demirhisar Kalesi’nin avlusu."}]},elif:{title:"Kayıp Kuzu",giver:"İsmail",stages:[{obj:"Çiftçi İsmail ile konuş.",hint:"Hayat Çiftliği, köyün güneyindeki buğday tarlaları."},{obj:"Elif’i Kara Pençe Kampı’nda bul.",hint:"Ormanın derinliklerindeki kamp."},{obj:"Elif’i babasına götür.",hint:"Hayat Çiftliği."}]},otlar:{title:"Şifacının Bahçesi",giver:"Nurbanu",stages:[{obj:"Şifacı Nurbanu için 3 adaçayı topla.",hint:"Göl ve orman kıyısındaki yamaçlar."},{obj:"Otları Nurbanu’ya götür.",hint:"Şifacı kulübesi."}]},balaban:{title:"Sarhoş Şövalye",giver:"Balaban",stages:[{obj:"Şövalye Balaban ile konuş.",hint:"Ala Geyik Hanı’nın önündeki masa."},{obj:"Balaban’ın kılıcını bul.",hint:"Köy meydanındaki dilenci Kemal’e sor."},{obj:"Kılıcı Balaban’a geri ver.",hint:"Ala Geyik Hanı."}]},av:{title:"Avcının Karnı",giver:"Ozan",stages:[{obj:"Avcı Ozan ile konuş.",hint:"Karaçam Ormanı’nın kıyısı."},{obj:"Ozan için 2 geyik eti getir.",hint:"Ormanda geyik avla."},{obj:"Eti Ozan’a götür.",hint:"Orman kıyısı."}]}},qe=[{from:0,to:6.5,at:"home"},{from:6.5,to:12,at:"work"},{from:12,to:13,at:"home"},{from:13,to:18.5,at:"work"},{from:18.5,to:22,at:"evening"},{from:22,to:24,at:"home"}],vv=[{id:"aysel",name:"Aysel",title:"Bilal’in Annesi",faction:"village",style:{gender:"f",age:"old",hair:"grey",dress:6969923,apron:14207921,scarf:9060152,build:.94},home:[-62,61],work:[-59,49],evening:[-62,61],schedule:qe,speed:.8},{id:"bekir",name:"Muhtar Bekir",title:"Karaağaç Muhtarı",faction:"village",style:{gender:"m",age:"old",hair:"grey",beard:"full",coat:3753518,hat:"fur",build:1.02},home:[-44,59],work:[-52,40],evening:[-46,36],schedule:qe,speed:.85},{id:"suleyman",name:"Süleyman",title:"Ala Geyik’in Sahibi",faction:"village",style:{gender:"m",age:"mid",hair:"bald",beard:"mustache",apron:9403483,tunic:5978666,build:1.12,belly:!0},home:[-46,36],work:[-43,37],evening:[-43,37],schedule:qe,speed:.7},{id:"nurbanu",name:"Nurbanu",title:"Şifacı",faction:"village",style:{gender:"f",age:"mid",hair:"dark",dress:4150592,shawl:8153674,build:.95},home:[-80,58],work:[-77,60],evening:[-80,58],schedule:qe,speed:.85},{id:"kerim",name:"Kerim",title:"Demirci Çırağı",faction:"village",style:{gender:"m",age:"young",hair:"dark",tunic:4864556,apron:2892829,soot:!0,build:.98},home:[-71,41],work:[-69,41],evening:[-47,36],schedule:qe,speed:.95},{id:"peder",name:"Peder Anton",title:"Köy Papazı",faction:"clergy",style:{gender:"m",age:"old",hair:"grey",robe:2959910,cross:!0,build:.98},home:[-67,74],work:[-67,74],evening:[-67,74],schedule:qe,speed:.7},{id:"cem",name:"Cem",title:"Seyis Çırağı",faction:"village",style:{gender:"m",age:"young",hair:"blond",tunic:7035962,cap:5913900,build:.9},home:[-35,45],work:[-33,44],evening:[-46,36],schedule:qe,speed:1.05},{id:"kemal",name:"Kemal",title:"Dilenci",faction:"village",style:{gender:"m",age:"mid",hair:"dark",beard:"scruffy",tunic:4932662,hood:5984576,build:.9,dirt:!0},home:[-59,49],work:[-59,49],evening:[-48,34],schedule:qe,speed:.6},{id:"balaban",name:"Balaban",title:"Sarhoş Şövalye",faction:"village",style:{gender:"m",age:"mid",hair:"brown",beard:"mustache",armor:"rusty",tabard:7285290,build:1.06},home:[-49,34],work:[-49,34],evening:[-49,34],schedule:qe,speed:.5},{id:"lutfi",name:"Lutfi",title:"Hancı Ozanı",faction:"village",style:{gender:"m",age:"young",hair:"brown",tunic:8084277,cap:4020843,lute:!0,build:.94},home:[-43,35],work:[-43,35],evening:[-43,35],schedule:qe,speed:.7},{id:"hatice",name:"Hatice",title:"Köylü",faction:"village",style:{gender:"f",age:"mid",hair:"brown",dress:7162682,scarf:10193511,build:.96},home:[-56,48],work:[-54,46],evening:[-49,38],schedule:qe,speed:.8},{id:"osman",name:"Osman",title:"Köylü",faction:"village",style:{gender:"m",age:"mid",hair:"dark",beard:"full",tunic:5984822,hat:"straw",build:1},home:[-63,48],work:[-61,44],evening:[-46,35],schedule:qe,speed:.9},{id:"zeynep",name:"Zeynep",title:"Kuyu Başı",faction:"village",style:{gender:"f",age:"young",hair:"dark",dress:6048355,scarf:8073016,build:.92},home:[-56,47],work:[-57,44],evening:[-52,38],schedule:qe,speed:.9},{id:"veli",name:"Veli",title:"Köylü",faction:"village",style:{gender:"m",age:"old",hair:"grey",beard:"scruffy",tunic:4608060,hat:"straw",build:.97},home:[-52,49],work:[-53,45],evening:[-46,36],schedule:qe,speed:.65},{id:"ismail",name:"İsmail",title:"Çiftçi",faction:"village",style:{gender:"m",age:"mid",hair:"brown",beard:"full",tunic:7035706,hat:"straw",build:1},home:[-21,126],work:[-30,101],evening:[-22,126],schedule:qe,speed:.85},{id:"ozan",name:"Ozan",title:"Avcı",faction:"village",style:{gender:"m",age:"mid",hair:"dark",beard:"mustache",tunic:4082484,cloak:4930346,bow:!0,build:1},home:[-90,18],work:[-100,10],evening:[-90,18],schedule:qe,speed:.95},{id:"tomas",name:"Tomas",title:"Pazar Tüccarı",faction:"city",style:{gender:"m",age:"mid",hair:"brown",beard:"mustache",coat:3820646,cap:6109740,purse:!0,build:1},home:[88,-70],work:[86,-69],evening:[88,-70],schedule:qe,speed:.8},{id:"hasan",name:"Hasan Ağa",title:"Şehir Meclisi Üyesi",faction:"city",style:{gender:"m",age:"mid",hair:"dark",beard:"goatee",coat:3091002,fur:!0,chain:!0,hat:"noble",build:1.04},home:[100,-76],work:[100,-76],evening:[112,-99],schedule:qe,speed:.75},{id:"orhan",name:"Lord Orhan",title:"Demirhisar Beyi",faction:"city",style:{gender:"m",age:"old",hair:"grey",beard:"goatee",coat:4860715,fur:!0,chain:!0,hat:"noble",build:1.02},home:[114,-96],work:[114,-96],evening:[114,-96],schedule:qe,speed:.6},{id:"bahadir",name:"Bahadır",title:"Kapı Muhafızı",faction:"guard",style:{gender:"m",age:"mid",hair:"dark",beard:"full",armor:"guard",tabard:3099243,helmet:"kettle",shield:!0,sword:!0,build:1.08},home:[95,-24],work:[95,-24],evening:[95,-24],patrol:[[95,-24],[89,-31],[95,-34],[101,-31]],speed:.8},{id:"guard1",name:"Muhafız",title:"Demirhisar Muhafızı",faction:"guard",style:{gender:"m",age:"young",hair:"brown",armor:"guard",tabard:3099243,helmet:"kettle",spear:!0,build:1.02},home:[91,-33],work:[91,-33],evening:[91,-33],patrol:[[91,-33],[91,-48],[88,-60],[91,-48]],speed:.75},{id:"guard2",name:"Muhafız",title:"Demirhisar Muhafızı",faction:"guard",style:{gender:"m",age:"mid",hair:"dark",armor:"guard",tabard:3099243,helmet:"kettle",shield:!0,sword:!0,build:1.03},home:[99,-33],work:[99,-33],evening:[99,-33],patrol:[[99,-33],[99,-50],[102,-65],[99,-50]],speed:.75},{id:"guard3",name:"Muhafız",title:"Kale Muhafızı",faction:"guard",style:{gender:"m",age:"mid",hair:"brown",armor:"guard",tabard:3099243,helmet:"kettle",spear:!0,build:1.05},home:[108,-94],work:[108,-94],evening:[108,-94],patrol:[[108,-94],[116,-88],[126,-94],[116,-88]],speed:.75},{id:"elif",name:"Elif",title:"Kayıp Kız",faction:"village",style:{gender:"f",age:"young",hair:"brown",dress:6969968,scarf:9060152,build:.84},home:[-143.5,-79.5],work:[-143.5,-79.5],evening:[-143.5,-79.5],schedule:[],speed:.8,captive:!0},{id:"dogan",name:"Doğan",title:"Kara Pençe Reisi",faction:"bandit",style:{gender:"m",age:"mid",hair:"dark",beard:"full",armor:"bandit",fur:!0,axe:!0,scar:!0,build:1.16},home:[-135,-86],enemy:!0,health:180,damage:18,speed:1.35,aggro:17},{id:"bandit1",name:"Kara Pençe",title:"Haydut",faction:"bandit",style:{gender:"m",age:"mid",hair:"dark",beard:"scruffy",armor:"bandit",axe:!0,build:1},home:[-129,-80],enemy:!0,health:62,damage:10,speed:1.2,aggro:15},{id:"bandit2",name:"Kara Pençe",title:"Haydut",faction:"bandit",style:{gender:"m",age:"young",hair:"brown",armor:"bandit",sword:!0,build:.96},home:[-141,-90],enemy:!0,health:58,damage:9,speed:1.25,aggro:15},{id:"bandit3",name:"Kara Pençe",title:"Haydut",faction:"bandit",style:{gender:"m",age:"mid",hair:"dark",beard:"mustache",armor:"bandit",spear:!0,build:1.03},home:[-132,-96],enemy:!0,health:60,damage:10,speed:1.15,aggro:15},{id:"bandit4",name:"Kara Pençe",title:"Haydut",faction:"bandit",style:{gender:"m",age:"young",hair:"blond",armor:"bandit",bow:!0,build:.94},home:[-142,-80],enemy:!0,health:50,damage:8,speed:1.1,aggro:20,archer:!0},{id:"bandit5",name:"Kara Pençe",title:"Haydut",faction:"bandit",style:{gender:"m",age:"mid",hair:"dark",armor:"bandit",axe:!0,build:1},home:[-126,-92],enemy:!0,health:64,damage:11,speed:1.2,aggro:15}],yv={id:"karabatak",name:"Karabatak",title:"Kestane At",faction:"village",home:[-37,46],speed:6.4},ye=(n,t,e)=>Math.max(t,Math.min(e,n)),ji=(n,t,e)=>n+(t-n)*e,xn=(n,t,e)=>{const i=ye((e-n)/(t-n),0,1);return i*i*(3-2*i)},Xt=(n=0,t=1)=>n+Math.random()*(t-n),to=(n,t)=>Math.floor(Xt(n,t+1)),Nn=n=>n[Math.floor(Math.random()*n.length)],Ps=n=>Math.random()<n,qc=Math.PI*2;function xv(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Ua=(n,t)=>{let e=n*374761393+t*668265263;return e=(e^e>>13)*1274126177,e=e^e>>16,(e>>>0)%1e5/1e5};function _v(n,t){const e=Math.floor(n),i=Math.floor(t),s=n-e,a=t-i,r=s*s*(3-2*s),o=a*a*(3-2*a),c=Ua(e,i),l=Ua(e+1,i),h=Ua(e,i+1),d=Ua(e+1,i+1);return ji(ji(c,l,r),ji(h,d,r),o)}function Yo(n,t,e=4,i=2,s=.5){let a=.5,r=1,o=0,c=0;for(let l=0;l<e;l++)o+=_v(n*r,t*r)*a,c+=a,a*=s,r*=i;return o/c}function ii(n,t,e,i){return ji(n,t,1-Math.exp(-e*i))}function bv(n,t){let e=t-n;for(;e>Math.PI;)e-=qc;for(;e<-Math.PI;)e+=qc;return e}function gl(n,t,e,i){return n+bv(n,t)*(1-Math.exp(-e*i))}function Si(n){return new Intl.NumberFormat("tr-TR").format(Math.round(n))}function Xc(n){const t=Math.floor(n)%24,e=Math.floor(n%1*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function eo(n){return n.toFixed(1).replace(".",",")}function Mv(n,t,e,i=0){const s=n-e.x,a=t-e.z,r=Math.cos(-e.rot||0),o=Math.sin(-e.rot||0),c=s*r-a*o,l=s*o+a*r;return Math.abs(c)<e.hw+i&&Math.abs(l)<e.hd+i}const Di=512;function Fe(n=Di){const t=document.createElement("canvas");return t.width=t.height=n,t}function Oe(n,{repeat:t=[1,1],srgb:e=!0,aniso:i=8}={}){const s=new $s(n);return s.wrapS=s.wrapT=_n,s.repeat.set(t[0],t[1]),e&&(s.colorSpace=ti),s.anisotropy=i,s}function _i(n,t,e=12,i=.16){const s=n.getImageData(0,0,t,t),a=s.data;for(let r=0;r<a.length;r+=4){const o=(Math.random()-.5)*e;a[r]=ye(a[r]+o,0,255),a[r+1]=ye(a[r+1]+o,0,255),a[r+2]=ye(a[r+2]+o,0,255)}n.putImageData(s,0,0)}function as(n,t,e,i=220,s=2,a=26){for(let r=0;r<i;r++){const o=Math.random()*t,c=Math.random()*t,l=s+Math.random()*(a-s),h=n.createRadialGradient(o,c,0,o,c,l),d=e[Math.floor(Math.random()*e.length)];h.addColorStop(0,d),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.fillRect(o-l,c-l,l*2,l*2)}}function Ds(n,t,e=2.2){const i=Fe(n),s=i.getContext("2d"),a=s.createImageData(n,n),r=a.data,o=(c,l)=>t((c+n)%n,(l+n)%n);for(let c=0;c<n;c++)for(let l=0;l<n;l++){const h=(o(l+1,c)-o(l-1,c))*e,d=(o(l,c+1)-o(l,c-1))*e;let u=-h,f=-d,p=1;const v=Math.hypot(u,f,p);u/=v,f/=v,p/=v;const m=(c*n+l)*4;r[m]=(u*.5+.5)*255,r[m+1]=(f*.5+.5)*255,r[m+2]=(p*.5+.5)*255,r[m+3]=255}return s.putImageData(a,0,0),Oe(i,{srgb:!1})}const yt={};function Sv(n){const t=n.capabilities.getMaxAnisotropy(),e=Math.min(8,t);{const i=Di,s=Fe(i),a=s.getContext("2d");a.fillStyle="#55602f",a.fillRect(0,0,i,i),as(a,i,["#3d4a24","#66723a","#4c5a2b","#76814a","#3a4520"],380,4,40);for(let r=0;r<4200;r++){const o=Math.random()*i,c=Math.random()*i,l=2+Math.random()*9,h=Math.random()*Math.PI;a.strokeStyle=["#33401c","#72804a","#5d6b34","#8a9659","#465428"][Math.floor(Math.random()*5)],a.globalAlpha=.25+Math.random()*.55,a.lineWidth=.6+Math.random()*1.2,a.beginPath(),a.moveTo(o,c),a.lineTo(o+Math.cos(h)*l,c-l),a.stroke()}a.globalAlpha=1,_i(a,i,16,.1),yt.grass=Oe(s,{repeat:[26,26],aniso:e})}{const i=Di,s=Fe(i),a=s.getContext("2d");a.fillStyle="#6c5b3f",a.fillRect(0,0,i,i),as(a,i,["#57472f","#7b694a","#4a3c29","#867452","#63533a"],500,3,32);for(let r=0;r<1300;r++){const o=Math.random()*i,c=Math.random()*i,l=.5+Math.random()*2.6;a.fillStyle=["#8f8062","#3b3124","#a0957a","#594a35"][Math.floor(Math.random()*4)],a.globalAlpha=.25+Math.random()*.5,a.beginPath(),a.ellipse(o,c,l,l*(.6+Math.random()*.5),Math.random()*3,0,Math.PI*2),a.fill()}for(let r=0;r<14;r++){const o=Math.random()*i;a.strokeStyle="rgba(58,47,33,0.35)",a.lineWidth=1+Math.random()*3,a.beginPath(),a.moveTo(0,o),a.bezierCurveTo(i*.3,o+8,i*.7,o-8,i,o+3),a.stroke()}a.globalAlpha=1,_i(a,i,18,.14),yt.dirt=Oe(s,{repeat:[12,12],aniso:e})}{const i=Di,s=Fe(i),a=s.getContext("2d");a.fillStyle="#c9bda1",a.fillRect(0,0,i,i),as(a,i,["#b8aa8c","#d6cbb1","#a99b7f","#e0d6bd","#9c8f75"],420,4,44),a.strokeStyle="rgba(70,58,42,0.35)";for(let r=0;r<20;r++){let o=Math.random()*i,c=Math.random()*i;a.lineWidth=.6+Math.random(),a.beginPath(),a.moveTo(o,c);for(let l=0;l<5;l++)o+=(Math.random()-.5)*30,c+=Math.random()*24,a.lineTo(o,c);a.stroke()}for(let r=0;r<9;r++){const o=Math.random()*i,c=Math.random()*i;a.fillStyle="rgba(108,88,62,0.55)",a.beginPath(),a.ellipse(o,c,6+Math.random()*16,4+Math.random()*12,Math.random()*3,0,Math.PI*2),a.fill()}_i(a,i,12,.12),yt.plaster=Oe(s,{repeat:[1.4,1.4],aniso:e}),yt.plasterN=Ds(256,(r,o)=>Math.sin(r*.35)*.3+Math.sin(o*.21)*.3+Math.random()*.05,1.2)}{const i=Di,s=Fe(i),a=s.getContext("2d");a.fillStyle="#5c432a",a.fillRect(0,0,i,i);const r=6,o=i/r;for(let c=0;c<r;c++){const l=c*o,h=["#63482c","#553d25","#6c5132","#4d3721","#715635"][c%5];a.fillStyle=h,a.fillRect(l,0,o-2,i);for(let d=0;d<38;d++){const u=Math.random()*i;a.strokeStyle=Math.random()>.5?"rgba(38,25,14,0.4)":"rgba(133,104,66,0.28)",a.lineWidth=.5+Math.random()*1.6,a.beginPath();const f=(Math.random()-.5)*8;a.moveTo(l+2,u),a.bezierCurveTo(l+o*.3,u+f,l+o*.7,u-f,l+o-3,u+f*.4),a.stroke()}if(Math.random()>.4){const d=l+6+Math.random()*(o-12),u=Math.random()*i;for(let f=8;f>1;f-=2)a.strokeStyle=`rgba(40,27,15,${.25+(8-f)*.05})`,a.lineWidth=1.2,a.beginPath(),a.ellipse(d,u,f,f*.5,0,0,Math.PI*2),a.stroke()}a.fillStyle="rgba(35,32,28,0.8)",a.beginPath(),a.arc(l+4,20+Math.random()*40,1.6,0,Math.PI*2),a.fill(),a.beginPath(),a.arc(l+4,i-24,1.6,0,Math.PI*2),a.fill()}a.strokeStyle="rgba(24,15,8,0.65)",a.lineWidth=2;for(let c=1;c<r;c++)a.beginPath(),a.moveTo(c*o,0),a.lineTo(c*o,i),a.stroke();_i(a,i,14,.1),yt.wood=Oe(s,{repeat:[1,1],aniso:e}),yt.woodN=Ds(256,(c,l)=>Math.sin(l*.07+Math.sin(c*.02)*3)*.5+Math.sin(l*.6)*.08,1.5)}{const i=Di,s=Fe(i),a=s.getContext("2d");a.fillStyle="#5c584f",a.fillRect(0,0,i,i);const r=7,o=i/r;for(let c=0;c<r;c++){const l=4+c%2,h=i/l;for(let d=-1;d<l+1;d++){const u=d*h+(c%2?h*.5:0),f=c*o,p=96+Math.random()*42;a.fillStyle=`rgb(${p},${p-4},${p-12})`,a.fillRect(u+2,f+2,h-4,o-4);const v=a.createLinearGradient(u,f,u,f+o);v.addColorStop(0,"rgba(255,255,255,0.07)"),v.addColorStop(.5,"rgba(0,0,0,0)"),v.addColorStop(1,"rgba(0,0,0,0.22)"),a.fillStyle=v,a.fillRect(u+2,f+2,h-4,o-4);for(let m=0;m<12;m++)a.fillStyle=`rgba(${40+Math.random()*40},${38+Math.random()*40},${30+Math.random()*30},0.3)`,a.beginPath(),a.arc(u+4+Math.random()*(h-8),f+4+Math.random()*(o-8),.6+Math.random()*2.6,0,Math.PI*2),a.fill()}}_i(a,i,16,.12),yt.stone=Oe(s,{repeat:[1.6,1.6],aniso:e}),yt.stoneN=Ds(256,(c,l)=>(Math.sin(c*.12)+Math.sin(l*.16))*.3+Math.random()*.12,1.8)}{const i=Di,s=Fe(i),a=s.getContext("2d");a.fillStyle="#57534a",a.fillRect(0,0,i,i);for(let r=0;r<90;r++){const o=Math.random()*i,c=Math.random()*i,l=24+Math.random()*70,h=18+Math.random()*55,d=88+Math.random()*40;a.fillStyle=`rgb(${d},${d-3},${d-10})`,a.beginPath(),a.ellipse(o,c,l/2,h/2,Math.random()*.5,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(30,28,24,0.55)",a.lineWidth=2,a.stroke()}_i(a,i,14,.12),yt.stoneFloor=Oe(s,{repeat:[5,5],aniso:e})}{const i=Di,s=Fe(i),a=s.getContext("2d");a.fillStyle="#8b7139",a.fillRect(0,0,i,i);for(let r=0;r<2600;r++){const o=Math.random()*i,c=Math.random()*i,l=6+Math.random()*26;a.strokeStyle=["#a8894a","#75602f","#c0a05a","#5f4c24","#9b7f3e"][Math.floor(Math.random()*5)],a.globalAlpha=.35+Math.random()*.5,a.lineWidth=.7+Math.random()*1.6,a.beginPath(),a.moveTo(o,c),a.lineTo(o+(Math.random()-.5)*5,c+l),a.stroke()}for(let r=0;r<i;r+=34)a.globalAlpha=.5,a.fillStyle="rgba(54,43,20,0.55)",a.fillRect(0,r,i,2),a.fillStyle="rgba(210,180,110,0.18)",a.fillRect(0,r+2,i,5);a.globalAlpha=1,_i(a,i,16,.12),yt.thatch=Oe(s,{repeat:[2,2],aniso:e})}{const i=Di,s=Fe(i),a=s.getContext("2d");a.fillStyle="#4b3b30",a.fillRect(0,0,i,i);const r=12,o=i/r;for(let c=0;c<r;c++){const h=i/9;for(let d=-1;d<10;d++){const u=d*h+(c%2?h*.5:0),f=c*o,p=74+Math.random()*38;a.fillStyle=`rgb(${p+10},${p-2},${p-12})`,a.beginPath(),a.moveTo(u+1,f+1),a.lineTo(u+h-1,f+1),a.lineTo(u+h-1,f+o-3),a.quadraticCurveTo(u+h*.5,f+o+3,u+1,f+o-3),a.closePath(),a.fill(),a.strokeStyle="rgba(28,21,16,0.55)",a.lineWidth=1.2,a.stroke()}}_i(a,i,12,.1),yt.shingle=Oe(s,{repeat:[2,2],aniso:e})}{const i=Di,s=Fe(i),a=s.getContext("2d");a.fillStyle="#4a3a29",a.fillRect(0,0,i,i);for(let r=0;r<1500;r++){const o=Math.random()*i,c=Math.random()*i,l=8+Math.random()*34;a.strokeStyle=["#33271a","#5d4932","#6b5439","#2a2015"][Math.floor(Math.random()*4)],a.globalAlpha=.3+Math.random()*.5,a.lineWidth=.8+Math.random()*2.4,a.beginPath(),a.moveTo(o,c),a.lineTo(o+(Math.random()-.5)*6,c+l),a.stroke()}a.globalAlpha=1,_i(a,i,18,.14),yt.bark=Oe(s,{repeat:[2,3],aniso:e})}{const i=Di,s=Fe(i),a=s.getContext("2d");a.fillStyle="#6b6e72",a.fillRect(0,0,i,i),as(a,i,["#565a5f","#7d8287","#4a4d51","#8d9298"],280,4,34);for(let r=0;r<500;r++){const o=Math.random()*i,c=Math.random()*i;a.strokeStyle=Math.random()>.4?"rgba(220,225,230,0.22)":"rgba(30,30,32,0.35)",a.lineWidth=.5+Math.random()*1.2,a.beginPath(),a.moveTo(o,c),a.lineTo(o+(Math.random()-.5)*40,c+(Math.random()-.5)*8),a.stroke()}as(a,i,["rgba(122,64,30,0.5)","rgba(88,47,24,0.4)"],24,8,30),_i(a,i,10,.1),yt.metal=Oe(s,{repeat:[1,1],aniso:e})}{const s=Fe(256),a=s.getContext("2d");a.fillStyle="#3d4146",a.fillRect(0,0,256,256);const r=8;for(let o=0;o<256+r;o+=r*1.35)for(let c=0;c<256+r;c+=r*1.6){const l=Math.floor(o/(r*1.35))%2*r*.8;a.strokeStyle="#8b9096",a.lineWidth=2,a.beginPath(),a.ellipse(c+l,o,r*.7,r*.9,0,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(20,22,24,0.8)",a.lineWidth=1,a.beginPath(),a.ellipse(c+l,o+1,r*.7,r*.9,0,0,Math.PI*2),a.stroke()}yt.chain=Oe(s,{repeat:[3,3],aniso:e})}{const s=Fe(256),a=s.getContext("2d");a.fillStyle="#b0a58f",a.fillRect(0,0,256,256);for(let r=0;r<256;r+=3)a.strokeStyle=r%6===0?"rgba(70,62,48,0.16)":"rgba(255,255,255,0.06)",a.lineWidth=1,a.beginPath(),a.moveTo(0,r),a.lineTo(256,r),a.stroke();for(let r=0;r<256;r+=3)a.strokeStyle=r%6===0?"rgba(70,62,48,0.13)":"rgba(255,255,255,0.05)",a.lineWidth=1,a.beginPath(),a.moveTo(r,0),a.lineTo(r,256),a.stroke();_i(a,256,8,.06),yt.cloth=Oe(s,{repeat:[2,2],aniso:e})}{const s=Fe(256),a=s.getContext("2d");a.fillStyle="#5a4128",a.fillRect(0,0,256,256),as(a,256,["#4a3420","#6b4d2e","#3c2a18","#7a5a38"],200,3,20);for(let r=0;r<500;r++)a.fillStyle=`rgba(30,20,10,${.08+Math.random()*.16})`,a.beginPath(),a.arc(Math.random()*256,Math.random()*256,.5+Math.random()*1.6,0,Math.PI*2),a.fill();_i(a,256,10,.1),yt.leather=Oe(s,{repeat:[2,2],aniso:e})}{const s=Fe(256),a=s.getContext("2d");a.fillStyle="#7c1f21",a.fillRect(0,0,256,256);const r=a.createLinearGradient(0,0,0,256);r.addColorStop(0,"rgba(255,220,180,0.18)"),r.addColorStop(1,"rgba(0,0,0,0.35)"),a.fillStyle=r,a.fillRect(0,0,256,256),a.translate(256/2,256/2),a.fillStyle="#c9a45c",a.beginPath(),a.moveTo(0,-70),a.lineTo(16,-30),a.lineTo(58,-46),a.lineTo(40,-8),a.lineTo(66,12),a.lineTo(30,22),a.lineTo(24,62),a.lineTo(0,38),a.lineTo(-24,62),a.lineTo(-30,22),a.lineTo(-66,12),a.lineTo(-40,-8),a.lineTo(-58,-46),a.lineTo(-16,-30),a.closePath(),a.fill(),a.fillStyle="#7c1f21",a.beginPath(),a.arc(0,-8,13,0,Math.PI*2),a.fill(),a.strokeStyle="#c9a45c",a.lineWidth=5,a.strokeRect(-118,-118,236,236),yt.banner=Oe(s,{repeat:[1,1],aniso:e})}{const s=Fe(128),a=s.getContext("2d"),r=a.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);r.addColorStop(0,"rgba(255,246,190,1)"),r.addColorStop(.25,"rgba(255,190,70,0.95)"),r.addColorStop(.55,"rgba(230,90,20,0.55)"),r.addColorStop(1,"rgba(80,20,0,0)"),a.fillStyle=r,a.fillRect(0,0,128,128),yt.flame=Oe(s,{repeat:[1,1],aniso:e})}{const s=Fe(256),a=s.getContext("2d");for(let r=0;r<26;r++){const o=64+Math.random()*256*.5,c=256*.3+Math.random()*256*.45,l=22+Math.random()*55,h=a.createRadialGradient(o,c,0,o,c,l);h.addColorStop(0,"rgba(255,255,255,0.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=h,a.fillRect(o-l,c-l,l*2,l*2)}yt.cloud=Oe(s,{repeat:[1,1],aniso:e})}{const s=Fe(128),a=s.getContext("2d");a.clearRect(0,0,128,128);for(let r=0;r<26;r++){const o=18+Math.random()*92,c=40+Math.random()*78,l=(Math.random()-.5)*26,h=a.createLinearGradient(o,128,o,128-c);h.addColorStop(0,"rgba(44,54,24,0.95)"),h.addColorStop(1,"rgba(120,132,66,0.9)"),a.strokeStyle=h,a.lineWidth=1.5+Math.random()*2.5,a.beginPath(),a.moveTo(o,128),a.quadraticCurveTo(o+l*.4,128-c*.55,o+l,128-c),a.stroke()}yt.grassBlade=Oe(s,{repeat:[1,1],aniso:e}),yt.grassBlade.wrapS=yt.grassBlade.wrapT=Ii}{const s=Fe(256),a=s.getContext("2d");a.clearRect(0,0,256,256);const r=a.createRadialGradient(256/2,256/2,4,256/2,256/2,80);r.addColorStop(0,"rgba(90,10,8,0.95)"),r.addColorStop(.6,"rgba(70,6,5,0.7)"),r.addColorStop(1,"rgba(50,4,3,0)"),a.fillStyle=r,a.fillRect(0,0,256,256);for(let o=0;o<30;o++){const c=Math.random()*Math.PI*2,l=30+Math.random()*90,h=1+Math.random()*7;a.fillStyle=`rgba(${60+Math.random()*40},${4+Math.random()*10},${3+Math.random()*8},${.4+Math.random()*.5})`,a.beginPath(),a.ellipse(256/2+Math.cos(c)*l,256/2+Math.sin(c)*l,h,h*(.5+Math.random()),c,0,Math.PI*2),a.fill()}yt.blood=Oe(s,{repeat:[1,1],aniso:e}),yt.blood.wrapS=yt.blood.wrapT=Ii}{const s=Fe(128),a=s.getContext("2d"),r=a.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);r.addColorStop(0,"rgba(190,190,190,0.55)"),r.addColorStop(.5,"rgba(120,120,120,0.25)"),r.addColorStop(1,"rgba(80,80,80,0)"),a.fillStyle=r,a.fillRect(0,0,128,128),yt.smoke=Oe(s,{repeat:[1,1],aniso:e})}{const s=Fe(256),a=s.getContext("2d");a.fillStyle="#2d4b48",a.fillRect(0,0,256,256);for(let r=0;r<90;r++){const o=Math.random()*256,c=Math.random()*256,l=10+Math.random()*70;a.strokeStyle=`rgba(160,190,180,${.05+Math.random()*.16})`,a.lineWidth=1+Math.random()*2,a.beginPath(),a.ellipse(c,o,l,2+Math.random()*5,0,0,Math.PI*2),a.stroke()}for(let r=0;r<40;r++){a.strokeStyle="rgba(10,20,20,0.18)",a.lineWidth=2;const o=Math.random()*256;a.beginPath(),a.moveTo(0,o),a.bezierCurveTo(256*.3,o+12,256*.7,o-12,256,o+4),a.stroke()}yt.water=Oe(s,{repeat:[4,4],aniso:e})}yt.grassN=Ds(256,(i,s)=>Math.sin(i*.7)*.2+Math.sin(s*.9)*.2+Math.sin((i+s)*.25)*.3,1),yt.dirtN=Ds(256,(i,s)=>Math.sin(i*.3)*.3+Math.sin(s*.4)*.3+Math.sin(i*.13+s*.17)*.5,1.4),yt.woodN.wrapS=yt.woodN.wrapT=_n,yt.stoneN.wrapS=yt.stoneN.wrapT=_n,yt.plasterN.wrapS=yt.plasterN.wrapT=_n}const M={};function je(n,t,e){const i=n.clone();return i.needsUpdate=!0,i.wrapS=i.wrapT=_n,i.repeat.set(t,e),i}function Qt(n){return new ke(n)}function wv(){M.grass=Qt({map:je(yt.grass,30,30),normalMap:je(yt.grassN,30,30),normalScale:new at(.45,.45),roughness:.97,metalness:0,vertexColors:!0}),M.dirt=Qt({map:je(yt.dirt,7,7),normalMap:je(yt.dirtN,7,7),normalScale:new at(.4,.4),roughness:.98,color:16777215}),M.road=Qt({map:je(yt.dirt,3,18),normalMap:je(yt.dirtN,3,18),normalScale:new at(.5,.5),roughness:1,color:11905423}),M.plaster=Qt({map:yt.plaster,normalMap:yt.plasterN,normalScale:new at(.55,.55),roughness:.94,color:15919314}),M.plasterWarm=Qt({map:yt.plaster,normalMap:yt.plasterN,normalScale:new at(.55,.55),roughness:.94,color:14272422}),M.plasterGrey=Qt({map:yt.plaster,normalMap:yt.plasterN,normalScale:new at(.55,.55),roughness:.95,color:12366754}),M.wood=Qt({map:yt.wood,normalMap:yt.woodN,normalScale:new at(.7,.7),roughness:.86,metalness:.02,color:14205602}),M.woodDark=Qt({map:yt.wood,normalMap:yt.woodN,normalScale:new at(.7,.7),roughness:.9,color:7033144}),M.woodBeam=Qt({map:yt.wood,normalMap:yt.woodN,normalScale:new at(.8,.8),roughness:.92,color:4929060}),M.stone=Qt({map:je(yt.stone,2.4,2.4),normalMap:je(yt.stoneN,2.4,2.4),normalScale:new at(.8,.8),roughness:.96,color:13617594}),M.stoneDark=Qt({map:je(yt.stone,2.4,2.4),normalMap:je(yt.stoneN,2.4,2.4),roughness:.97,color:9341052}),M.stoneFloor=Qt({map:je(yt.stoneFloor,7,7),normalMap:je(yt.stoneN,7,7),normalScale:new at(.6,.6),roughness:.95,color:12169891}),M.thatch=Qt({map:je(yt.thatch,3,2),roughness:1,color:14073996}),M.thatchDark=Qt({map:je(yt.thatch,3,2),roughness:1,color:10389081}),M.shingle=Qt({map:je(yt.shingle,3,3),roughness:.9,color:11902342}),M.bark=Qt({map:je(yt.bark,1,2),roughness:.98,color:11575436}),M.metal=Qt({map:yt.metal,roughness:.42,metalness:.82,color:12830925}),M.ironDark=Qt({map:yt.metal,roughness:.55,metalness:.75,color:6448747}),M.chain=Qt({map:je(yt.chain,3,3),roughness:.48,metalness:.85,color:10331048}),M.leather=Qt({map:yt.leather,roughness:.82,metalness:.02,color:11045480}),M.leatherDark=Qt({map:yt.leather,roughness:.84,color:6112560}),M.cloth=Qt({map:yt.cloth,roughness:.96,color:12891027}),M.clothRed=Qt({map:yt.cloth,roughness:.95,color:8203302}),M.clothBlue=Qt({map:yt.cloth,roughness:.95,color:3492712}),M.clothGreen=Qt({map:yt.cloth,roughness:.95,color:5069879}),M.clothOchre=Qt({map:yt.cloth,roughness:.95,color:10124092}),M.banner=Qt({map:yt.banner,roughness:.92,side:ni}),M.bannerBlue=Qt({map:yt.banner,roughness:.92,side:ni,color:8362944}),M.glass=Qt({color:1580061,roughness:.22,metalness:.15,transparent:!0,opacity:.82}),M.windowLit=Qt({color:2366738,emissive:16751933,emissiveIntensity:.15,roughness:.35,metalness:.05}),M.water=Qt({map:je(yt.water,4,4),color:6258034,roughness:.12,metalness:.32,transparent:!0,opacity:.86,side:ni}),M.gold=Qt({color:13214812,roughness:.3,metalness:.9}),M.skin=Qt({color:12159592,roughness:.72}),M.skinPale=Qt({color:13081724,roughness:.72}),M.hair=Qt({color:3023128,roughness:.88}),M.hairGrey=Qt({color:9275261,roughness:.9}),M.hairBlond=Qt({color:9137474,roughness:.86}),M.eyes=Qt({color:1380621,roughness:.3}),M.flame=new bn({map:yt.flame,color:16760938,transparent:!0,depthWrite:!1,blending:cs}),M.smoke=new bn({map:yt.smoke,color:9078656,transparent:!0,opacity:.3,depthWrite:!1}),M.cloud=new bn({map:yt.cloud,color:16777215,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),M.grassBlade=Qt({map:yt.grassBlade,transparent:!0,alphaTest:.32,side:ni,roughness:1,color:10134636}),M.wheat=Qt({map:yt.grassBlade,transparent:!0,alphaTest:.32,side:ni,roughness:1,color:14267231}),M.blood=new ll({map:yt.blood,transparent:!0,depthWrite:!1,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-2}),M.flowerWhite=Qt({color:14999503,roughness:.8}),M.flowerYellow=Qt({color:14268746,roughness:.8}),M.flowerPurple=Qt({color:9136794,roughness:.8})}function Ev(n,t,e,i,s=0,a=0,r=0,o=0,c=!0){const l=new Q(new Me(n,t,e),i);return l.position.set(s,a,r),l.rotation.y=o,l.castShadow=c,l.receiveShadow=!0,l}function Tv(n,t,e,i,s,a=0,r=0,o=0,c=!0){const l=new Q(new we(n,t,e,i),s);return l.position.set(a,r,o),l.castShadow=c,l.receiveShadow=!0,l}function G(n,t,e,i,s,a,r,o,c=0,l=!0){const h=Ev(t,e,i,s,a,r,o,c,l);return n.add(h),h}function Ge(n,t,e,i,s,a,r,o,c,l=!0){const h=Tv(t,e,i,s,a,r,o,c,l);return n.add(h),h}function Av(n,{w:t=512,h:e=128,bg:i="#2a1d12",fg:s="#d9b978",font:a="bold 56px Georgia"}={}){const r=document.createElement("canvas");r.width=t,r.height=e;const o=r.getContext("2d");o.fillStyle=i,o.fillRect(0,0,t,e),o.strokeStyle=s,o.lineWidth=5,o.strokeRect(8,8,t-16,e-16),o.fillStyle=s,o.font=a,o.textAlign="center",o.textBaseline="middle",o.fillText(n,t/2,e/2+2);const c=new $s(r);return c.colorSpace=ti,new ke({map:c,roughness:.85})}const Kc=640,Gt={village:{x:-60,z:45,r:50,name:"Karaağaç Köyü"},city:{x:95,z:-78,r:62,name:"Demirhisar"},camp:{x:-135,z:-85,r:25,name:"Kara Pençe Kampı"},farm:{x:-20,z:120,r:32,name:"Hayat Çiftliği"},forest:{x:-130,z:-15,r:105,name:"Karaçam Ormanı"},pond:{x:-98,z:6,r:17,name:"Sazlı Göl"}},Rv=[{name:"ana yol",width:4.6,points:[[-57,47],[-42,40],[-24,29],[-4,16],[22,2],[48,-11],[72,-20],[91,-25]]},{name:"çiftlik yolu",width:3.4,points:[[-56,50],[-50,67],[-44,84],[-34,99],[-26,111],[-21,121]]},{name:"orman yolu",width:3.2,points:[[-64,42],[-80,28],[-94,9],[-104,-13],[-116,-38],[-126,-61],[-134,-80]]},{name:"şehir içi",width:5,points:[[94,-26],[94,-45],[94,-64],[98,-84],[108,-99],[117,-108]]},{name:"çiftlik içi",width:2.6,points:[[-21,121],[-10,118],[2,112],[8,101]]},{name:"göl patikası",width:2.2,points:[[-66,42],[-76,30],[-86,20],[-94,13],[-99,7]]}];function xt(n,t){let e=(Yo(n*.0065+11.3,t*.0065+7.9,4)-.48)*18+(Yo(n*.021+3.1,t*.021+5.4,3)-.5)*2.6,i=0;const s=[[Gt.village.x,Gt.village.z,48,84],[Gt.city.x,Gt.city.z,68,104],[Gt.camp.x,Gt.camp.z,26,46],[Gt.farm.x,Gt.farm.z,38,62]];for(const[o,c,l,h]of s){const d=Math.hypot(n-o,t-c);i=Math.max(i,1-xn(l,h,d))}e*=1-i*.94;const a=Math.hypot(n-Gt.pond.x,t-Gt.pond.z);a<26&&(e-=(1-xn(5,25,a))*2.6);const r=Math.max(Math.abs(n),Math.abs(t));return e+=xn(270,340,r)*7,e}const mn=-.62;function Cv(n,t,e){let i=1e9;for(const s of e){const a=(s.x-n)*(s.x-n)+(s.z-t)*(s.z-t);a<i&&(i=a)}return Math.sqrt(i)}function kv(n,t){const e=new lt;e.name="arazi",n.add(e);const i=170,s=new Be(Kc,Kc,i,i);s.rotateX(-Math.PI/2);const a=s.attributes.position,r=new Float32Array(a.count*3),o=new Nt(9083482),c=new Nt(11576682),l=new Nt(5596474),h=new Nt(9140828),d=new Nt;for(let _=0;_<a.count;_++){const T=a.getX(_),R=a.getZ(_),y=xt(T,R);a.setY(_,y);const b=Yo(T*.03+2,R*.03+9,3);d.copy(o).lerp(c,xn(.42,.78,b)),d.lerp(l,xn(.55,.28,b)*.6);const L=Math.hypot(T-Gt.pond.x,R-Gt.pond.z);d.lerp(h,(1-xn(12,28,L))*.65);const A=Math.hypot(T-Gt.city.x,R-Gt.city.z);d.lerp(h,(1-xn(25,58,A))*.22),r[_*3]=d.r,r[_*3+1]=d.g,r[_*3+2]=d.b}s.setAttribute("color",new Ei(r,3)),s.computeVertexNormals();const u=new Q(s,M.grass);u.receiveShadow=!0,u.name="toprak",e.add(u);const f=[];for(const _ of Rv){const T=_.points.map(([W,B])=>new P(W,0,B)),R=new fs(T,!1,"catmullrom",.25),y=110,b=[],L=[],A=[];let k=0,N=null;const F=[];for(let W=0;W<=y;W++){const B=W/y,st=R.getPoint(B),K=R.getTangent(B),tt=-K.z,it=K.x,Rt=Math.hypot(tt,it)||1,Ut=_.width/2,Y=xt(st.x,st.z)+.055;N&&(k+=st.distanceTo(N)),N=st.clone();const ct=.18*Math.sin(B*23+_.width);if(b.push(st.x+tt/Rt*(Ut+ct),Y,st.z+it/Rt*(Ut+ct)),b.push(st.x-tt/Rt*(Ut-ct),Y,st.z-it/Rt*(Ut-ct)),L.push(0,k/4,1,k/4),W<y){const kt=W*2;A.push(kt,kt+1,kt+2,kt+1,kt+3,kt+2)}F.push({x:st.x,z:st.z})}const D=new De;D.setAttribute("position",new de(b,3)),D.setAttribute("uv",new de(L,2)),D.setIndex(A),D.computeVertexNormals();const O=new Q(D,M.road);O.receiveShadow=!0,O.name=_.name,e.add(O),f.push(...F)}const p=new Q(new an(11,32),M.dirt);p.rotation.x=-Math.PI/2,p.position.set(Gt.village.x,xt(Gt.village.x,Gt.village.z)+.045,Gt.village.z),p.receiveShadow=!0,e.add(p);const v=new Q(new an(15,40),M.stoneFloor);v.rotation.x=-Math.PI/2,v.position.set(95,xt(95,-72)+.05,-72),v.receiveShadow=!0,e.add(v);const m=new an(18.5,48),g=new Q(m,M.water);g.rotation.x=-Math.PI/2,g.position.set(Gt.pond.x,mn,Gt.pond.z),g.receiveShadow=!0,g.name="göl suyu",e.add(g);const x=new ke({color:6911362,roughness:1,flatShading:!0}),w=new ke({color:5858930,roughness:1,flatShading:!0});for(let _=0;_<26;_++){const T=_/26*Math.PI*2+.17,R=330+Math.sin(_*7.3)*45,y=45+Math.sin(_*2.7+1.2)*34+_%3*12,b=55+Math.sin(_*5.1)*25,L=new Q(new Pe(b,y,6+_%3,2),_%2?x:w);L.position.set(Math.cos(T)*R,y/2-8,Math.sin(T)*R),L.rotation.y=_*1.7,L.scale.set(1,.75+_%4*.1,1),L.receiveShadow=!0,e.add(L)}return{group:e,roadSamples:f,terrainMesh:u,water:g,roadPointDistance:(_,T)=>Cv(_,T,f)}}function Pv(n,t){let e=null,i=1e9;for(const s of Object.keys(Gt)){if(s==="forest")continue;const a=Gt[s],r=Math.hypot(n-a.x,t-a.z);r<a.r*1.25&&r<i&&(e={key:s,...a,d:r},i=r)}return e||(n<-55&&t<25?{key:"forest",...Gt.forest,d:0}:{key:"wild",name:"Kefaret Vadisi",d:999})}function Hs(n,t){return n>44&&n<146&&t>-130&&t<-27}function Dv(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),a={},r={},o=n[0].morphTargetsRelative,c=new De;c.morphTargetsRelative=o;let l=0;for(let h=0;h<n.length;++h){const d=n[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const d=[];for(let u=0;u<n.length;++u){const f=n[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=n[u].attributes.position.count}c.setIndex(d)}for(const h in a){const d=Yc(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][u]);const p=Yc(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Yc(n){let t,e,i,s=-1,a=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new Ei(r,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){const v=h.getComponent(u,p);o.setComponent(u+d,p,v)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Zc(n,t,e){return!!(Math.hypot(n-Gt.village.x,t-Gt.village.z)<58||Math.hypot(n-Gt.farm.x,t-Gt.farm.z)<38||Math.hypot(n-Gt.camp.x,t-Gt.camp.z)<28||Hs(n,t)||n>35&&n<155&&t>-140&&t<-18||Math.hypot(n-Gt.pond.x,t-Gt.pond.z)<20||e<4.5||Math.abs(n)>305||Math.abs(t)>305)}function Lv(n){const t=xv(94217),e=n.roadPointDistance,i=[],s=[];let a=0;for(;i.length+s.length<330&&a++<5e3;){const r=(t()-.5)*600,o=(t()-.5)*600;if(Zc(r,o,e(r,o))||!(r<-70||o<10||o>160||r>170||o<-150)&&t()>.18)continue;const l=xt(r,o);if(l<mn+.25)continue;const h=(r<-60||o<-40)&&t()>.28,d=.75+t()*.75,u={x:r,y:l,z:o,scale:d,rot:t()*Math.PI*2,color:t()};h?s.push(u):i.push(u),n.addCollider({type:"circle",x:r,z:o,r:.38*d})}if(i.length){const r=new we(.22,.42,3.4,7);r.translate(0,1.7,0);const o=M.bark.clone();o.color=new Nt(10259058);const c=new $i(r,o,i.length);c.castShadow=!0,c.receiveShadow=!0;const l=new Gs(1,1),h=new ke({color:16777215,roughness:.98,flatShading:!0}),d=new $i(l,h,i.length*4);d.castShadow=!0,d.receiveShadow=!0;const u=new Ae,f=new Nt;i.forEach((p,v)=>{u.position.set(p.x,p.y,p.z),u.rotation.set(0,p.rot,0),u.scale.set(p.scale,p.scale,p.scale),u.updateMatrix(),c.setMatrixAt(v,u.matrix);for(let m=0;m<4;m++){const g=p.rot+m*1.7,x=m===0?0:.75+m%2*.5,w=p.x+Math.cos(g)*x*p.scale,_=p.z+Math.sin(g)*x*p.scale,T=p.y+(3.1+(m===0?.7:.15))*p.scale;u.position.set(w,T,_),u.rotation.set(t()*3,t()*3,t()*3);const R=(m===0?1.6:1.05+t()*.5)*p.scale;u.scale.set(R,R*(.75+t()*.3),R),u.updateMatrix();const y=v*4+m;d.setMatrixAt(y,u.matrix),f.setHSL(.23+p.color*.05,.34+t()*.12,.18+t()*.1),d.setColorAt(y,f)}}),c.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),n.group.add(c,d)}if(s.length){const r=new we(.18,.35,4.2,6);r.translate(0,2.1,0);const o=M.bark.clone();o.color=new Nt(9074528);const c=new $i(r,o,s.length);c.castShadow=!0;const l=new Pe(1,1,7),h=new ke({color:16777215,roughness:.97,flatShading:!0}),d=new $i(l,h,s.length*3);d.castShadow=!0,d.receiveShadow=!0;const u=new Ae,f=new Nt;s.forEach((p,v)=>{u.position.set(p.x,p.y,p.z),u.rotation.set(0,p.rot,0),u.scale.set(p.scale,p.scale,p.scale),u.updateMatrix(),c.setMatrixAt(v,u.matrix);for(let m=0;m<3;m++){const g=(1.55-m*.38)*p.scale,x=(2.5-m*.35)*p.scale;u.position.set(p.x,p.y+(2.9+m*1.25)*p.scale,p.z),u.rotation.set(0,p.rot+m*.7,0),u.scale.set(g,x,g),u.updateMatrix();const w=v*3+m;d.setMatrixAt(w,u.matrix),f.setHSL(.3+p.color*.04,.32,.13+m*.018+t()*.03),d.setColorAt(w,f)}}),c.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),n.group.add(c,d)}{const r=new Gs(1,1),o=new ke({color:16777215,roughness:1,flatShading:!0}),c=240,l=new $i(r,o,c);l.castShadow=!0,l.receiveShadow=!0;const h=new Ae,d=new Nt;let u=0,f=0;for(;u<c&&f++<3e3;){const p=(t()-.5)*520,v=(t()-.5)*520;if(Zc(p,v,e(p,v))&&t()>.25||Hs(p,v)||Math.hypot(p-Gt.village.x,v-Gt.village.z)<28)continue;const m=xt(p,v);if(m<mn+.2)continue;h.position.set(p,m+.25,v),h.rotation.set(0,t()*6,0);const g=.45+t()*.85;h.scale.set(g*(.8+t()*.4),g*(.5+t()*.4),g*(.8+t()*.4)),h.updateMatrix(),l.setMatrixAt(u,h.matrix),d.setHSL(.24+t()*.06,.35,.15+t()*.08),l.setColorAt(u,d),u++}l.count=u,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),n.group.add(l)}{const r=new Be(1,1),o=r.clone();o.rotateY(Math.PI/2);const c=Dv([r,o]),l=M.grassBlade.clone();l.color=new Nt(10792304);const h=4200,d=new $i(c,l,h);d.receiveShadow=!0;const u=new Ae,f=new Nt;let p=0,v=0;for(;p<h&&v++<12e3;){const m=t()>.5?Gt.village:t()>.5?Gt.city:Gt.farm,g=t()*Math.PI*2,x=Math.sqrt(t())*(m===Gt.city?75:55),w=m.x+Math.cos(g)*x,_=m.z+Math.sin(g)*x;if(Hs(w,_)&&t()>.25||e(w,_)<1.4)continue;const T=xt(w,_);if(T<mn+.1)continue;const R=.45+t()*.95;u.position.set(w,T+R*.5,_),u.rotation.set(0,t()*Math.PI,0),u.scale.set(R*(.8+t()*.5),R,R*(.8+t()*.5)),u.updateMatrix(),d.setMatrixAt(p,u.matrix),f.setHSL(.19+t()*.08,.3+t()*.2,.32+t()*.16),d.setColorAt(p,f),p++}d.count=p,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),n.group.add(d)}{const r=new Gs(.05,0),o=new ke({color:16777215,roughness:.8}),c=650,l=new $i(r,o,c),h=new Ae,d=new Nt,u=[15262150,14202186,10255280,13728627,15789280];let f=0,p=0;for(;f<c&&p++<4e3;){const v=t()*Math.PI*2,m=Math.sqrt(t())*70,g=Gt.village.x+Math.cos(v)*m,x=Gt.village.z+Math.sin(v)*m;if(e(g,x)<1.2||Math.hypot(g-Gt.village.x,x-Gt.village.z)<14)continue;const w=xt(g,x);h.position.set(g,w+.25+t()*.2,x),h.scale.setScalar(.7+t()*.8),h.updateMatrix(),l.setMatrixAt(f,h.matrix),d.setHex(u[Math.floor(t()*u.length)]),l.setColorAt(f,d),f++}l.count=f,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),n.group.add(l)}{const r=new cr(1,0),o=M.stone.clone();o.color=new Nt(10130568);const c=130,l=new $i(r,o,c);l.castShadow=!0,l.receiveShadow=!0;const h=new Ae;let d=0,u=0;for(;d<c&&u++<2e3;){const f=(t()-.5)*540,p=(t()-.5)*540;if(Hs(f,p)||Math.hypot(f-Gt.village.x,p-Gt.village.z)<30||e(f,p)<3)continue;const v=xt(f,p);if(v<mn)continue;const m=.25+t()*1.4;h.position.set(f,v+m*.3,p),h.rotation.set(t()*3,t()*3,t()*3),h.scale.set(m,m*(.5+t()*.4),m*(.8+t()*.5)),h.updateMatrix(),l.setMatrixAt(d,h.matrix),m>.8&&n.addCollider({type:"circle",x:f,z:p,r:m*.55}),d++}l.count=d,l.instanceMatrix.needsUpdate=!0,n.group.add(l)}{const r=new Pe(.06,1.4,4);r.translate(0,.7,0);const o=M.clothGreen.clone();o.color=new Nt(7174716);const c=220,l=new $i(r,o,c),h=new Ae;let d=0,u=0;for(;d<c&&u++<2e3;){const f=t()*Math.PI*2,p=15.5+t()*4.5,v=Gt.pond.x+Math.cos(f)*p,m=Gt.pond.z+Math.sin(f)*p,g=xt(v,m);g<mn-.2||(h.position.set(v,g,m),h.rotation.set(Xt(-.2,.2),t()*3,Xt(-.2,.2)),h.scale.set(.8+t(),.7+t()*.8,.8+t()),h.updateMatrix(),l.setMatrixAt(d,h.matrix),d++)}l.count=d,l.instanceMatrix.needsUpdate=!0,n.group.add(l)}{const r=new an(.45,9,.2,Math.PI*2-.4),o=new ke({color:5006392,roughness:.85,side:ni});for(let c=0;c<18;c++){const l=t()*Math.PI*2,h=t()*13,d=new Q(r,o);d.rotation.x=-Math.PI/2,d.rotation.z=t()*6,d.position.set(Gt.pond.x+Math.cos(l)*h,mn+.025,Gt.pond.z+Math.sin(l)*h),d.receiveShadow=!0,n.group.add(d)}}for(let r=0;r<14;r++){const o=new lt,c=new Q(new Pe(.12,.6,4),new ke({color:2762272,roughness:.9}));c.rotation.x=Math.PI/2,o.add(c);for(const u of[-1,1]){const f=new Q(new Be(.75,.25),new ke({color:3157029,side:ni,roughness:.9}));f.position.set(u*.4,0,0),f.rotation.z=u*.3,o.add(f)}const l=t()*Math.PI*2,h=60+t()*100,d=28+t()*28;o.position.set(Gt.village.x+Math.cos(l)*h,d,Gt.village.z+Math.sin(l)*h),n.group.add(o),n.birds.push({obj:o,a:l,r:h,h:d,speed:.03+t()*.05,phase:t()*6,cx:Gt.village.x,cz:Gt.village.z})}}const za=[{h:0,top:132106,bottom:66e4,sun:1713984,sunI:0,hemiSky:1713984,hemiGround:460550,hemiI:.22,fog:659737,fogD:.0052,night:1,exposure:.86},{h:4.4,top:264212,bottom:1055274,sun:2372692,sunI:0,hemiSky:1779776,hemiGround:591878,hemiI:.24,fog:791582,fogD:.005,night:.92,exposure:.88},{h:5.7,top:1846085,bottom:11561544,sun:16751194,sunI:.55,hemiSky:5464954,hemiGround:2826520,hemiI:.5,fog:7166802,fogD:.0043,night:.35,exposure:.95},{h:7,top:5077162,bottom:14010542,sun:16766624,sunI:1.9,hemiSky:10335436,hemiGround:4932399,hemiI:.8,fog:12104868,fogD:.0036,night:.04,exposure:1.02},{h:12,top:4158130,bottom:13951718,sun:16773583,sunI:2.9,hemiSky:11980770,hemiGround:6050616,hemiI:.95,fog:12833236,fogD:.0031,night:0,exposure:1.05},{h:16.3,top:4880300,bottom:14141865,sun:16768942,sunI:2.4,hemiSky:11583947,hemiGround:5983285,hemiI:.85,fog:12763306,fogD:.0034,night:.02,exposure:1.04},{h:18.3,top:4018295,bottom:13861454,sun:16751184,sunI:1.35,hemiSky:8291728,hemiGround:4995108,hemiI:.62,fog:11108450,fogD:.0039,night:.18,exposure:1},{h:19.6,top:1977157,bottom:9262654,sun:16740408,sunI:.35,hemiSky:5067880,hemiGround:2760728,hemiI:.4,fog:7032900,fogD:.0044,night:.6,exposure:.94},{h:21,top:527642,bottom:1450292,sun:2372434,sunI:0,hemiSky:1845570,hemiGround:526086,hemiI:.26,fog:1055269,fogD:.0049,night:.9,exposure:.88},{h:24,top:132106,bottom:66e4,sun:1713984,sunI:0,hemiSky:1713984,hemiGround:460550,hemiI:.22,fog:659737,fogD:.0052,night:1,exposure:.86}];function In(n,t,e,i){return n.setHex(t).lerp(new Nt(e),i),n}function Iv(n="#fff4d0"){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(64,64,2,64,64,64);i.addColorStop(0,n),i.addColorStop(.18,n),i.addColorStop(.45,"rgba(255,220,160,0.35)"),i.addColorStop(1,"rgba(255,180,80,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const s=new $s(t);return s.colorSpace=ti,s}function Nv(n,t){const e={topColor:{value:new Nt(4158130)},bottomColor:{value:new Nt(13951718)},sunColor:{value:new Nt(16773583)},sunDir:{value:new P(0,1,0)},moonDir:{value:new P(0,-1,0)},night:{value:0}},i=new Sn({uniforms:e,side:fi,depthWrite:!1,fog:!1,vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 bottomColor;
      uniform vec3 sunColor;
      uniform vec3 sunDir;
      uniform vec3 moonDir;
      uniform float night;
      varying vec3 vWorld;
      void main() {
        vec3 dir = normalize(vWorld - cameraPosition);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(bottomColor, topColor, pow(h, 0.72));
        float sunDot = max(dot(dir, normalize(sunDir)), 0.0);
        float sunDisc = pow(sunDot, 1400.0);
        float sunGlow = pow(sunDot, 14.0) * 0.24;
        col += sunColor * (sunDisc * 2.2 + sunGlow) * (1.0 - night * 0.75);
        float moonDot = max(dot(dir, normalize(moonDir)), 0.0);
        col += vec3(0.75, 0.82, 1.0) * pow(moonDot, 1800.0) * night * 2.0;
        col += vec3(0.5, 0.6, 0.9) * pow(moonDot, 30.0) * night * 0.06;
        float horizon = smoothstep(0.13, -0.06, dir.y);
        col = mix(col, bottomColor * 1.03, horizon * 0.55);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),s=new Q(new Ti(780,32,20),i);s.renderOrder=-20,s.frustumCulled=!1,n.add(s);const a=Iv("#fff7dd"),r=new sn(new bn({map:a,color:16773312,transparent:!0,depthWrite:!1,depthTest:!1,blending:cs,fog:!1}));r.scale.set(130,130,1),r.renderOrder=-10,n.add(r);const o=new sn(new bn({map:a,color:13621744,transparent:!0,depthWrite:!1,depthTest:!1,blending:cs,fog:!1}));o.scale.set(54,54,1),o.renderOrder=-10,n.add(o);const c=new De,l=[];for(let x=0;x<1500;x++){const w=Math.random()*Math.PI*2,_=Math.random()*.9+.05,T=Math.sqrt(1-_*_);l.push(Math.cos(w)*T*720,_*720,Math.sin(w)*T*720)}c.setAttribute("position",new de(l,3));const h=new Ih(c,new dl({color:15265535,size:1.8,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));h.frustumCulled=!1,n.add(h);const d=[];for(let x=0;x<16;x++){const w=M.cloud.clone();w.opacity=.3+Math.random()*.25;const _=new sn(w),T=Math.random()*Math.PI*2,R=130+Math.random()*260;_.position.set(Math.cos(T)*R,75+Math.random()*65,Math.sin(T)*R);const y=70+Math.random()*110;_.scale.set(y,y*(.35+Math.random()*.2),1),_.userData.speed=.6+Math.random()*1.2,n.add(_),d.push(_)}const u=new Yh(11980770,6050616,.95);n.add(u);const f=new bf(16777215,.06);n.add(f);const p=new er(16773583,2.9);p.castShadow=!0,p.shadow.mapSize.set(window.innerWidth<800?1024:2048,window.innerWidth<800?1024:2048),p.shadow.camera.left=-72,p.shadow.camera.right=72,p.shadow.camera.top=72,p.shadow.camera.bottom=-72,p.shadow.camera.near=1,p.shadow.camera.far=280,p.shadow.bias=-6e-4,p.shadow.normalBias=.025,n.add(p),n.add(p.target);const v=new er(10335452,.35);n.add(v),n.add(v.target),n.fog=new rr(12833236,.0032);const m={uniforms:e,hemi:u,sun:p,moon:v,ambient:f,stars:h,clouds:d,sunSprite:r,moonSprite:o,sky:s,night:0,hour:9,sunDir:new P};new Nt,new Nt;function g(x,w,_,T){x=(x%24+24)%24,m.hour=x;let R=0;for(;R<za.length-2&&x>za[R+1].h;)R++;const y=za[R],b=za[R+1],L=ye((x-y.h)/(b.h-y.h),0,1),A=ji(y.night,b.night,L);m.night=A,In(e.topColor.value,y.top,b.top,L),In(e.bottomColor.value,y.bottom,b.bottom,L),In(e.sunColor.value,y.sun,b.sun,L),e.night.value=A,In(u.color,y.hemiSky,b.hemiSky,L),In(u.groundColor,y.hemiGround,b.hemiGround,L),u.intensity=ji(y.hemiI,b.hemiI,L),In(p.color,y.sun,b.sun,L),p.intensity=ji(y.sunI,b.sunI,L),In(n.fog.color,y.fog,b.fog,L),n.fog.density=ji(y.fogD,b.fogD,L),t.toneMappingExposure=ji(y.exposure,b.exposure,L),M.windowLit.emissiveIntensity=.12+A*1.9,M.windowLit.emissive.setHex(16751933);const k=(x-6)/12*Math.PI,N=new P(Math.cos(k),Math.sin(k),.26).normalize();m.sunDir.copy(N),e.sunDir.value.copy(N),e.moonDir.value.copy(N).multiplyScalar(-1);const F=_||new P,D=N.y>.02;D?(p.position.copy(F).addScaledVector(N,120),p.target.position.copy(F),p.position.y=Math.max(p.position.y,F.y+16)):(p.position.copy(F).add(new P(0,80,20)),p.target.position.copy(F)),p.castShadow=D&&p.intensity>.12,p.target.updateMatrixWorld();const O=N.clone().multiplyScalar(-1);if(v.position.copy(F).addScaledVector(O,100),v.target.position.copy(F),v.intensity=.35*A,v.target.updateMatrixWorld(),T){s.position.copy(T.position),r.position.copy(T.position).addScaledVector(N,680),o.position.copy(T.position).addScaledVector(O,680);const W=xn(-.08,.05,N.y);r.material.opacity=.9*W,r.scale.setScalar(120+30*(1-ye(Math.abs(N.y),0,1))),o.material.opacity=A*.9,h.position.copy(T.position),h.rotation.y=w*.003}h.material.opacity=A*.95;for(const W of d){W.position.x+=W.userData.speed*.015,W.position.x>380&&(W.position.x=-380);const B=W.material.color;B.copy(e.bottomColor.value).lerp(new Nt(16777215),.55),B.multiplyScalar(.75+(1-A)*.35),W.material.opacity=.18+(1-A)*.3}return m}return{state:m,update:g,uniforms:e,sun:p,moon:v,hemi:u}}function wn(n=M.wood){const t=new lt;Ge(t,.34,.3,.86,12,n,0,.43,0).scale.set(1,1,1);for(const i of[.18,.43,.68]){const s=Ge(t,.355,.355,.055,12,M.ironDark,0,i,0,!1);s.castShadow=!1}return Ge(t,.28,.28,.04,12,M.woodDark,0,.87,0,!1),t}function mr(n=.7){const t=new lt;G(t,n,n,n,M.wood,0,n/2,0);const e=.055;for(const i of[-1,1])G(t,e,n+.02,e,M.woodDark,i*n/2,n/2,n/2,0,!1),G(t,e,n+.02,e,M.woodDark,i*n/2,n/2,-n/2,0,!1);return t}function cd(){const n=new lt;return Ge(n,.15,1.25,1.5,12,M.thatch,0,.75,0),Ge(n,.6,.95,.6,12,M.thatchDark,0,1.65,0),n}function vl(n=6,t=M.wood){const e=new lt,i=Math.max(2,Math.round(n/1.7));for(let s=0;s<=i;s++){const a=-n/2+n/i*s;G(e,.13,1.15,.13,t,a,.58,0),G(e,.15,.06,.15,M.woodDark,a,1.17,0,0,!1)}for(const s of[.42,.9])G(e,n,.1,.07,M.woodDark,0,s,0,0,!1);return e}function ea(){const n=new lt;G(n,2.5,.16,1.35,M.wood,0,.62,0);for(const e of[-.62,.62])G(n,2.5,.5,.09,M.woodDark,0,.86,e,0,!1);for(const e of[-1.2,1.2])G(n,.09,.42,1.3,M.woodDark,e,.86,0,0,!1);for(const e of[-.85,.85])for(const i of[-.7,.7]){const s=new Q(new js(.48,.07,8,16),M.woodDark);s.rotation.y=Math.PI/2,s.position.set(e,.5,i),s.castShadow=!0,n.add(s);const a=Ge(n,.035,.035,.9,6,M.wood,e,.5,i,!1);a.rotation.z=Math.PI/2}const t=G(n,1.8,.1,.1,M.woodDark,2,.55,0,0,!1);return t.rotation.z=-.08,n}function yl(){const n=new lt;Ge(n,1.15,1.3,.9,16,M.stone,0,.45,0),Ge(n,.98,.98,.16,16,M.stoneDark,0,.87,0);const t=new Q(new an(.85,20),M.water);t.rotation.x=-Math.PI/2,t.position.y=.8,n.add(t);for(const s of[-.95,.95])G(n,.16,2.3,.16,M.woodDark,s,1.9,0);G(n,2.35,.14,.2,M.woodDark,0,3.05,0);const e=G(n,2.7,.12,1.5,M.thatch,0,3.4,0,0,!1);e.rotation.x=.18;const i=Ge(n,.018,.018,1.1,5,M.cloth,0,2.45,0,!1);return i.position.y=2.45,Ge(n,.24,.2,.3,10,M.woodDark,0,1.86,0,!1),n}function hd(){const n=new lt;G(n,1.8,.09,.42,M.wood,0,.48,0);for(const t of[-.72,.72])G(n,.12,.48,.12,M.woodDark,t,.24,.14),G(n,.12,.48,.12,M.woodDark,t,.24,-.14);return n}function dd(){const n=new lt;G(n,1.8,.1,.9,M.wood,0,.74,0);for(const t of[-.72,.72])for(const e of[-.32,.32])G(n,.11,.74,.11,M.woodDark,t,.37,e);return Ge(n,.12,.1,.18,10,M.cloth,-.35,.88,.1,!1),G(n,.22,.07,.22,M.woodDark,.35,.82,-.08,0,!1),n}function Zo(n=M.clothRed){const t=new lt;for(const i of[-1.5,1.5])for(const s of[-1,1])G(t,.12,2.5,.12,M.woodDark,i,1.25,s);G(t,3.2,.1,2.2,M.wood,0,1,0);const e=new Q(new Me(3.5,.08,2.5),n);e.position.set(0,2.55,0),e.rotation.x=-.1,e.castShadow=!0,t.add(e),G(t,3,.5,.9,M.wood,0,.25,.55,0,!1);for(let i=0;i<8;i++){const s=new Q(new Ti(.09,7,6),i%3===0?M.clothGreen:M.clothRed);s.position.set(-1.1+i%4*.5,1.1,-.2+Math.floor(i/4)*.35),s.castShadow=!0,t.add(s)}return t}function ud(n=!0){const t=new lt;Ge(t,.07,.09,2.3,7,M.woodDark,0,1.15,0),Ge(t,.17,.1,.3,8,M.ironDark,0,2.3,0);const e=new sn(M.flame.clone());e.scale.set(.75,1.15,1),e.position.y=2.65,t.add(e);let i=null;return n&&(i=new ur(16751429,12,13,2),i.position.y=2.6,t.add(i)),t.userData.flame=e,t.userData.light=i,t}function fd(){const n=new lt;Ge(n,.015,.015,1.2,4,M.ironDark,0,.6,0,!1),G(n,.24,.3,.24,M.ironDark,0,1.28,0,0,!1);const t=new sn(M.flame.clone());t.scale.set(.45,.55,1),t.position.y=1.28,n.add(t);const e=new ur(16757086,7,9,2);return e.position.y=1.3,n.add(e),n.userData.flame=t,n.userData.light=e,n}function pd(){const n=new lt;for(const e of[-1.4,1.4])G(n,.22,4.2,.22,M.woodDark,e,2.1,0);G(n,3.1,.22,.24,M.woodDark,0,4.1,0),G(n,.06,1.1,.06,M.leatherDark,0,3.5,0,0,!1);const t=new Q(new js(.17,.025,5,12),M.leatherDark);return t.position.set(0,2.9,0),t.rotation.x=Math.PI/2,n.add(t),G(n,3.4,.3,1.6,M.wood,0,.15,0),n}function xl(n=M.banner){const t=new lt;G(t,.1,5.2,.1,M.woodDark,0,2.6,0),G(t,1.35,.08,.08,M.woodDark,.62,4.9,0,0,!1);const e=new Q(new Be(1.2,2.2,1,4),n);e.position.set(.62,3.75,0),e.castShadow=!0,t.add(e);const i=Ge(t,.01,.06,.3,6,M.gold,0,5.35,0,!1);return i.castShadow=!1,t}function md(){const n=new lt;G(n,1.8,.1,.1,M.woodDark,0,1.6,0),G(n,1.8,.1,.1,M.woodDark,0,.45,0);for(const t of[-.8,.8])G(n,.1,1.7,.1,M.woodDark,t,.85,0);for(let t=0;t<4;t++){const e=G(n,.05,1.1,.02,M.metal,-.6+t*.4,1.05,.08,0,!1);e.rotation.z=.1-t*.06,G(n,.22,.05,.05,M.ironDark,-.6+t*.4,1.55,.08,0,!1)}return n}function Uv(){const n=new lt;return G(n,.65,.55,.4,M.woodDark,0,.28,0),G(n,.85,.22,.32,M.ironDark,0,.68,0),G(n,.3,.18,.2,M.ironDark,.28,.88,0),n}function zv(){const n=new lt;G(n,2.2,1,1.3,M.stone,0,.5,0),G(n,1.2,.22,.8,M.stoneDark,.1,1.05,0,0,!1);const t=new Q(new Me(1,.08,.62),new ke({color:4198664,emissive:16731402,emissiveIntensity:2.2,roughness:.9}));t.position.set(.1,1.1,0),n.add(t);const e=new ur(16734751,16,8,2);return e.position.set(.1,1.5,0),n.add(e),G(n,1.2,3.2,1,M.stoneDark,0,2.6,-.45),n.userData.glow=e,n.userData.coals=t,n}function gd(n=!1){const t=new lt;G(t,1,.55,.58,M.wood,0,.28,0);const e=new Q(new we(.29,.29,1,12,1,!1,0,Math.PI),M.woodDark);e.rotation.z=Math.PI/2,e.position.set(0,.55,0),e.castShadow=!0,t.add(e);for(const i of[-.38,.38])G(t,.07,.6,.62,M.ironDark,i,.3,0,0,!1);return G(t,.14,.18,.06,M.gold,0,.38,.31,0,!1),n&&G(t,.12,.22,.08,M.ironDark,0,.38,.35,0,!1),t.userData.lid=e,t}function vd(){const n=new lt;return G(n,.9,.12,1.9,M.cloth,0,.06,0,0,!1),G(n,.55,.14,.35,M.clothRed,0,.16,-.72,0,!1),G(n,.85,.06,.5,M.clothBlue,0,.1,.35,0,!1),n}function yd(){const n=new lt;for(const t of[-1,1])G(n,.13,2.5,.13,M.woodDark,t,1.25,0);G(n,2.2,1.3,.1,M.wood,0,1.75,0),G(n,2.4,.1,.4,M.woodDark,0,2.45,0);for(let t=0;t<4;t++){const e=new Q(new Be(.42,.55),M.cloth);e.position.set(-.7+t*.46,1.8+t%2*.05,.06),e.rotation.z=(t-1.5)*.03,n.add(e)}return n}function Fv(n=M.metal){const t=new lt;return G(t,.045,.85,.012,n,0,.45,0,0,!1),G(t,.24,.035,.035,M.ironDark,0,.05,0,0,!1),G(t,.045,.2,.045,M.leatherDark,0,-.08,0,0,!1),t}function Ov(n=7309898){const t=new lt,e=new ke({color:n,roughness:.9,side:ni});for(let i=0;i<7;i++){const s=new Q(new Be(.16,.34),e);s.position.set(Math.cos(i*1.7)*.12,.18+i%3*.06,Math.sin(i*1.7)*.12),s.rotation.set(.6+Math.random()*.4,i*1.7,.2),t.add(s)}for(let i=0;i<3;i++){const s=Ge(t,.008,.012,.4,4,M.clothGreen,Math.cos(i*2.1)*.06,.2,Math.sin(i*2.1)*.06,!1);s.castShadow=!1}return t}function Bv(){const n=new lt;for(let t=0;t<7;t++){const e=Ge(n,.07,.08,.8,6,M.bark,t%3*.15,.08+Math.floor(t/3)*.14,0,!1);e.rotation.z=Math.PI/2,e.rotation.y=Xt(-.1,.1)}return n}function Qi(n,t,e,i,s=0,a=!0,r=!0,o=1){const c=new lt;c.position.set(t,e,i),c.rotation.y=s;const l=new Q(new Me(.62*o,.72*o,.06),a?M.windowLit:M.glass);l.position.z=.02,c.add(l),G(c,.78*o,.88*o,.07,M.woodDark,0,0,-.01,0,!1);const h=l.clone();if(h.position.z=.04,c.add(h),G(c,.05*o,.86*o,.09,M.woodDark,0,0,.02,0,!1),G(c,.76*o,.05*o,.09,M.woodDark,0,0,.02,0,!1),r)for(const d of[-1,1]){const u=G(c,.28*o,.8*o,.05,M.woodDark,d*(.49*o),0,.04,0,!1);u.rotation.y=d*.35}return n.add(c),c}function gr(n,t,e,i,s=M.woodDark){const a=new lt;a.position.set(0,.6+e/2,i),G(a,t,e,.14,s,0,0,0);for(let r=0;r<4;r++)G(a,.05,e-.1,.03,M.wood,-t/2+.16+r*((t-.32)/3),0,.09,0,!1);for(const r of[-t/2-.08,t/2+.08])G(a,.14,e+.2,.18,M.woodBeam,r,.02,.02);return G(a,t+.36,.15,.2,M.woodBeam,0,e/2+.08,.02),G(a,.1,.1,.1,M.ironDark,t*.3,0,.1,0,!1),G(a,t+.5,.12,.5,M.stoneDark,0,-e/2+.02,.2,0,!1),n.add(a),a}function xd(n,t,e,i,s,a=0){const r=new lt;r.position.set(e,i,s),r.rotation.y=a,G(r,.08,.08,1,M.ironDark,0,.5,-.45,0,!1),G(r,.05,.6,.05,M.ironDark,0,.22,-.9,0,!1);const o=Av(t,{w:512,h:128,font:"bold 50px Georgia"}),c=new Q(new Me(1.55,.48,.07),[M.woodDark,M.woodDark,M.woodDark,M.woodDark,o,o]);return c.position.set(0,-.1,-.9),c.castShadow=!0,r.add(c),n.add(r),r}function Mi(n,t={}){const{x:e,z:i,rot:s=0,w:a=7,d:r=8.5,levels:o=1,roof:c="thatch",wall:l="plaster",sign:h=null,lit:d=!0,chimney:u=!0,clutter:f=!0,door:p=!0,porch:v=!1}=t,m=new lt,g=xt(e,i);m.position.set(e,g,i),m.rotation.y=s,n.group.add(m);const x=l==="grey"?M.plasterGrey:l==="warm"?M.plasterWarm:M.plaster,w=c==="shingle"?M.shingle:c==="dark"?M.thatchDark:M.thatch,_=2.65,T=o>1?2.35:0,R=_+T,y=Math.max(1.6,r*.28);G(m,a+.5,.7,r+.5,M.stone,0,.3,0),G(m,a,_,r,x,0,.65+_/2,0),o>1&&(G(m,a+.32,T,r+.32,x,0,.65+_+T/2,0),G(m,a+.5,.14,r+.5,M.woodBeam,0,.65+_,0,0,!1));const b=.13,L=.65+R;for(const F of[r/2+.03,-r/2-.03]){G(m,a+.1,b,b,M.woodBeam,0,.72,F,0,!1),G(m,a+.1,b,b,M.woodBeam,0,L-.08,F,0,!1);const D=Math.max(2,Math.round(a/2.4));for(let O=0;O<=D;O++){const W=-a/2+a/D*O;G(m,b,R,b,M.woodBeam,W,.65+R/2,F,0,!1)}for(const O of[-1,1]){const W=G(m,b*.9,1.6,b*.8,M.woodBeam,O*(a/2-.5),1.55,F,0,!1);W.rotation.z=O*.6;const B=G(m,b*.9,1.5,b*.8,M.woodBeam,O*(a/2-.5),L-.85,F,0,!1);B.rotation.z=-O*.6}}for(const F of[a/2+.03,-a/2-.03]){G(m,b,R,b,M.woodBeam,F,.65+R/2,r/2,0,!1),G(m,b,R,b,M.woodBeam,F,.65+R/2,-r/2,0,!1),G(m,b,b,r+.1,M.woodBeam,F,L-.08,0,0,!1),G(m,b,b,r+.1,M.woodBeam,F,.72,0,0,!1);const D=Math.max(2,Math.round(r/2.6));for(let O=0;O<=D;O++){const W=-r/2+r/D*O;G(m,b,R,b,M.woodBeam,F,.65+R/2,W,0,!1)}}o>1&&(G(m,a+.15,b,b,M.woodBeam,0,.65+_+.05,r/2+.19,0,!1),G(m,a+.15,b,b,M.woodBeam,0,.65+_+.05,-r/2-.19,0,!1)),p&&gr(m,1.12,2.1,r/2+.08),Qi(m,-a*.3,1.85,r/2+.07,0,d,!0,1),Qi(m,a*.3,1.85,r/2+.07,0,d,!0,1),o>1&&(Qi(m,-a*.26,_+1.55,r/2+.22,0,d,!0,.9),Qi(m,a*.26,_+1.55,r/2+.22,0,d,!0,.9)),Qi(m,a/2+.07,1.8,0,Math.PI/2,d,!0,.9),Qi(m,-a/2-.07,1.8,0,-Math.PI/2,d,!0,.9),Qi(m,0,1.85,-r/2-.07,Math.PI,d,!0,1);const A=new Qs;A.moveTo(-r/2,0),A.lineTo(r/2,0),A.lineTo(0,y),A.closePath();for(const F of[-1,1]){const D=new Q(new hr(A),x);D.rotation.y=F*Math.PI/2,D.position.set(F*(a/2+(o>1?.16:0)),L,0),D.castShadow=!0,D.receiveShadow=!0,m.add(D)}const k=Math.atan2(y,r/2+.55),N=Math.hypot(r/2+.55,y);for(const F of[1,-1]){const D=G(m,a+1,.16,N,w,0,L+y/2,F*((r/2+.55)/2),0);D.rotation.x=F*k,D.receiveShadow=!0}if(G(m,a+1.05,.2,.22,M.woodBeam,0,L+y+.02,0,0,!1),u&&(G(m,.7,y+1.4,.7,M.stone,a*.27,L+y*.45,.3),G(m,.9,.18,.9,M.stoneDark,a*.27,L+y+1.15,.3,0,!1),n.addSmoke(new P(e+Math.cos(s)*a*.27,g+L+y+1.3,i-Math.sin(s)*a*.27),.65)),h&&xd(m,h,0,2.9,r/2+.35),v){for(const O of[-1,1])G(m,.16,2.5,.16,M.woodDark,O*(a/2-.4),1.25,r/2+1.8);G(m,a-.5,.14,2.3,M.thatch,0,2.55,r/2+.95,0,!1);const F=dd();F.position.set(0,0,r/2+1.2),m.add(F);const D=hd();D.position.set(0,0,r/2+1.95),m.add(D)}if(f){const F=wn();F.position.set(-a/2+.6,0,r/2+.5),m.add(F);const D=mr(.55);if(D.position.set(-a/2+1.4,0,r/2+.35),D.rotation.y=.3,m.add(D),Math.random()>.4){const O=wn();O.position.set(a/2-.6,0,-r/2-.4),m.add(O)}}return n.addCollider({x:e,z:i,hw:a/2+.2,hd:r/2+.2,rot:s}),m}function Gv(n,t,e,i=0){const s=new lt,a=xt(t,e);s.position.set(t,a,e),s.rotation.y=i,n.group.add(s);const r=9,o=7,c=3.2;G(s,r+.5,.55,o+.5,M.stone,0,.27,0),G(s,r,c,.5,M.woodDark,0,.55+c/2,-o/2+.25),G(s,.5,c,o,M.woodDark,-r/2+.25,.55+c/2,0),G(s,.5,c,o*.6,M.woodDark,r/2-.25,.55+c/2,-o*.2);for(const _ of[-r/2+.3,-r/6,r/6,r/2-.3])G(s,.22,c+.4,.22,M.woodBeam,_,.55+(c+.4)/2,o/2-.2);const l=2.3,h=Math.atan2(l,o/2+.7),d=Math.hypot(o/2+.7,l);for(const _ of[1,-1]){const T=G(s,r+1.1,.18,d,M.thatchDark,0,.55+c+l/2,_*((o/2+.7)/2),0);T.rotation.x=_*h}G(s,r+1.1,.2,.2,M.woodBeam,0,.55+c+l+.03,0,0,!1);const u=new Qs;u.moveTo(-o/2,0),u.lineTo(o/2,0),u.lineTo(0,l),u.closePath();for(const _ of[-1,1]){const T=new Q(new hr(u),M.woodDark);T.rotation.y=_*Math.PI/2,T.position.set(_*r/2,.55+c,0),s.add(T)}const f=zv();f.position.set(-r/2+1.6,.55,-o/2+1.2),f.rotation.y=.2,s.add(f),n.forges.push(f);const p=Uv();p.position.set(.2,.55,-.3),s.add(p);const v=md();v.position.set(r/2-1.1,.55,-o/2+.8),v.rotation.y=-.4,s.add(v),G(s,2,.14,.8,M.wood,1.8,1.4,-o/2+1),G(s,.12,1,.12,M.woodDark,1,.9,-o/2+1),G(s,.12,1,.12,M.woodDark,2.6,.9,-o/2+1);const m=wn();m.position.set(r/2-.8,.55,.5),s.add(m);const g=wn(M.woodDark);g.position.set(r/2-1.5,.55,.9),s.add(g);for(let _=0;_<3;_++){const T=G(s,.2,2.8,.2,new ke({color:2169364,roughness:1}),-r/2+1+_*1.3,1.95,o/2-.9);T.rotation.z=Xt(-.35,.35)}const x=new lt,w=new ke({color:3025444,roughness:1});for(let _=0;_<9;_++){const T=new Q(new cr(Xt(.12,.3),0),_%3?w:M.woodDark);T.position.set(Xt(-.7,.7),Xt(.08,.35),Xt(-.5,.5)),T.rotation.set(Xt(0,3),Xt(0,3),Xt(0,3)),T.castShadow=!0,x.add(T)}return x.position.set(-2.7,.58,1.7),s.add(x),n.registerInteract(x,{type:"clue",label:"Kül yığınını incele",id:"kul"}),xd(s,"YUSUF USTA",0,3,o/2+.2),n.addCollider({x:t,z:e,hw:r/2,hd:.4,rot:i,ox:0,oz:-o/2+.25}),n.addCollider({x:t,z:e,hw:.4,hd:o/2,rot:i,ox:-r/2+.25,oz:0}),n.addCollider({x:t,z:e,hw:1.2,hd:.8,rot:i,ox:-r/2+1.6,oz:-o/2+1.2}),s}function Hv(n,t,e,i=0){const s=Mi(n,{x:t,z:e,rot:i,w:10,d:9,levels:2,roof:"shingle",wall:"warm",sign:"ALA GEYİK HANI",porch:!0,clutter:!1}),a=fd();a.position.set(-4.2,0,5.1),s.add(a),n.lanterns.push(a);for(let l=0;l<3;l++){const h=wn();h.position.set(4.1,0,4.2-l*.9),s.add(h)}const r=dd();r.position.set(-2.4,0,6.1),s.add(r);const o=hd();o.position.set(-2.4,0,6.9),s.add(o);const c=vl(5);return c.position.set(4.5,0,6),c.rotation.y=Math.PI/2,s.add(c),s}function Vv(n,t,e,i=0){const s=new lt,a=xt(t,e);s.position.set(t,a,e),s.rotation.y=i,n.group.add(s);const r=7,o=12,c=6;G(s,r+.6,.7,o+.6,M.stone,0,.35,0),G(s,r,c,o,M.stone,0,.7+c/2,0);for(const p of[-1,1])for(const v of[-3.5,0,3.5])G(s,.55,c*.85,1,M.stoneDark,p*(r/2+.2),.7+c*.42,v);const l=new lt;l.position.set(0,0,o/2+1),G(l,3.6,10,3.6,M.stone,0,5,0),G(l,4.1,.5,4.1,M.stoneDark,0,10.2,0);for(let p=0;p<4;p++)G(l,.7,.7,.7,M.stone,-1.6+p*1.07,10.75,1.85),G(l,.7,.7,.7,M.stone,-1.6+p*1.07,10.75,-1.85);G(l,.25,2,.25,M.ironDark,0,12,0),G(l,1,.2,.2,M.ironDark,0,12.6,0);const h=new Q(new Pe(.42,.6,10,1,!0),M.ironDark);h.position.set(0,9.3,1.9),h.rotation.x=Math.PI,l.add(h),s.add(l);const d=2.6,u=Math.atan2(d,r/2+.5),f=Math.hypot(r/2+.5,d);for(const p of[1,-1]){const v=G(s,f,.16,o+1,M.shingle,p*((r/2+.5)/2),.7+c+d/2,0,0);v.rotation.z=-p*u}for(const p of[-1,1])for(const v of[-3.5,0,3.5]){const m=new ke({color:2568778,emissive:4020876,emissiveIntensity:.4,roughness:.35}),g=new Q(new Be(.7,1.8),m);g.position.set(p*(r/2+.02),3.7,v),g.rotation.y=p*Math.PI/2,s.add(g),G(s,.08,2,.9,M.woodDark,p*(r/2+.04),3.7,v,0,!1)}gr(s,1.3,2.5,o/2+.05);for(let p=0;p<14;p++){const v=-8+Xt(0,16),m=Xt(3,12)*(p%2?1:-1),g=new lt,x=new ke({color:4932664,roughness:.9});G(g,.16,1.1,.16,x,0,.55,0,0,!1),G(g,.7,.15,.15,x,0,.85,0,0,!1),g.position.set(v,0,m),g.rotation.z=Xt(-.1,.1),s.add(g)}return n.addCollider({x:t,z:e,hw:r/2+.2,hd:o/2+.2,rot:i}),n.addCollider({x:t+Math.sin(i)*(o/2+1),z:e+Math.cos(i)*(o/2+1),hw:1.8,hd:1.8,rot:i}),s}function Wv(n,t,e,i=0){const s=new lt,a=xt(t,e);s.position.set(t,a,e),s.rotation.y=i,n.group.add(s);const r=9,o=6,c=2.8;G(s,r+.4,.4,o+.4,M.stoneFloor,0,.2,0),G(s,r,c,.4,M.woodDark,0,.4+c/2,-o/2+.2);for(let g=0;g<=4;g++)G(s,.22,c+.6,.22,M.woodBeam,-r/2+r/4*g,.4+(c+.6)/2,o/2-.2);const l=1.9,h=Math.atan2(l,o/2+.6),d=Math.hypot(o/2+.6,l);for(const g of[1,-1]){const x=G(s,r+.8,.16,d,M.thatch,0,.4+c+l/2,g*((o/2+.6)/2),0);x.rotation.x=g*h}for(const g of[-1,1])G(s,.15,1.6,o*.8,M.woodDark,g*r*.22,.9,0,0,!1),G(s,.12,.6,o*.8,M.wood,g*r*.22,.35,0,0,!1);const u=cd();u.position.set(-3.1,0,-1.6),u.scale.set(.7,.8,.7),s.add(u);const f=G(s,2.4,.4,.7,M.woodDark,2.2,.5,1.8);f.castShadow=!0;const p=new Q(new Be(2.2,.5),M.water);p.rotation.x=-Math.PI/2,p.position.set(2.2,.72,1.8),s.add(p);const v=ea();v.position.set(2,0,-1.8),v.rotation.y=.2,s.add(v);const m=vd();return m.position.set(-3,0,1.6),m.rotation.y=.2,s.add(m),n.registerInteract(m,{type:"bed",label:"Saman yatağında uyu",id:"stable_bed"}),n.addCollider({x:t,z:e,hw:r/2,hd:.3,rot:i,ox:0,oz:-o/2+.2}),s}function qv(n){const o=[[45,-28,88,-28],[102,-28,145,-28],[45,-128,145,-128],[45,-28,45,-128],[145,-28,145,-128]];for(const[u,f,p,v]of o){const m=p-u,g=v-f,x=Math.hypot(m,g),w=Math.atan2(-g,m),_=(u+p)/2,T=(f+v)/2,R=xt(_,T),y=new lt;y.position.set(_,R,T),y.rotation.y=w,n.group.add(y),G(y,x,7.4,2.2,M.stone,0,7.4/2,0),G(y,x,.5,2.2+.5,M.stoneDark,0,7.4+.1,0);const b=Math.floor(x/2.4);for(let L=0;L<=b;L++){const A=-x/2+x/b*L;G(y,.9,.9,2.2+.1,M.stone,A,7.4+.7,0,0,!1)}for(let L=0;L<Math.floor(x/10);L++)G(y,.18,1,.1,M.stoneDark,-x/2+5+L*10,4,2.2/2+.01,0,!1);n.addCollider({x:_,z:T,hw:x/2,hd:2.2/2,rot:w})}for(const[u,f]of[[45,-28],[145,-28],[45,-128],[145,-128],[88,-28],[102,-28]])Xv(n,u,f,5.2,11,!0);const c=95,l=-28,h=xt(c,l);G(n.group,7.4,1.8,2.6,M.stone,c,h+6.2,l),G(n.group,7.4,.4,2.8,M.stoneDark,c,h+7.2,l);for(let u=0;u<7;u++)G(n.group,.1,4.2,.1,M.ironDark,c-3+u,h+3.4,l+.5,0,!1);for(let u=0;u<4;u++)G(n.group,7,.08,.08,M.ironDark,c,h+1.6+u*1.1,l+.5,0,!1);for(const u of[-1,1]){const f=xl(M.banner);f.position.set(c+u*3.8,h+6,l+.4),f.scale.set(.8,.8,.8),n.group.add(f)}for(const u of[-1,1]){const f=fd();f.position.set(c+u*4,h+3,l+1),f.scale.set(1.2,1.2,1.2),n.group.add(f),n.lanterns.push(f)}const d=pd();d.position.set(c-9,xt(c-9,l+6),l+6),d.rotation.y=.3,n.group.add(d)}function Xv(n,t,e,i=5,s=10,a=!0){const r=new lt,o=xt(t,e);if(r.position.set(t,o,e),n.group.add(r),G(r,i,s,i,M.stone,0,s/2,0),G(r,i+.6,.5,i+.6,M.stoneDark,0,s+.2,0),a)for(let l=0;l<3;l++){const h=-i/2+i/2*l;G(r,.8,.8,.8,M.stone,h,s+.9,i/2,0,!1),G(r,.8,.8,.8,M.stone,h,s+.9,-i/2,0,!1),G(r,.8,.8,.8,M.stone,i/2,s+.9,h,0,!1),G(r,.8,.8,.8,M.stone,-i/2,s+.9,h,0,!1)}for(const c of[-1,1])G(r,.16,1.2,.1,M.stoneDark,c*(i/2+.01),s*.6,0,0,!1);return n.addCollider({x:t,z:e,hw:i/2,hd:i/2,rot:0}),r}function Kv(n,t,e,i=0){const s=new lt,a=xt(t,e);s.position.set(t,a,e),s.rotation.y=i,n.group.add(s);const r=17,o=14,c=12;G(s,r+1,.8,o+1,M.stone,0,.4,0),G(s,r,c,o,M.stone,0,c/2,0);const l=7;for(let d=0;d<=l;d++){const u=-r/2+r/l*d;G(s,.9,.9,.9,M.stone,u,c+.9,o/2,0,!1),G(s,.9,.9,.9,M.stone,u,c+.9,-o/2,0,!1)}for(let d=0;d<=5;d++){const u=-o/2+o/5*d;G(s,.9,.9,.9,M.stone,r/2,c+.9,u,0,!1),G(s,.9,.9,.9,M.stone,-r/2,c+.9,u,0,!1)}const h=new lt;h.position.set(r/2-1.5,0,o/2-1.5),G(h,6,18,6,M.stone,0,9,0),G(h,6.8,.6,6.8,M.stoneDark,0,18.2,0);for(let d=0;d<3;d++)for(const[u,f]of[[-2.4,2.9],[0,2.9],[2.4,2.9],[-2.4,-2.9],[0,-2.9],[2.4,-2.9]])G(h,.8,.8,.8,M.stone,u,18.9,f,0,!1);s.add(h);for(const d of[-3,0,3])for(let u=0;u<2;u++)Qi(s,-r/2-.02,4+u*4,d,-Math.PI/2,u===1,!1,.8),Qi(s,r/2+.02,4+u*4,d,Math.PI/2,!1,!1,.8);gr(s,1.6,2.8,o/2+.08),G(s,2.4,.2,1.2,M.woodDark,0,1.4,o/2+.7,0,!1);for(const d of[-1,1]){const u=xl(M.banner);u.position.set(d*(r/2-1),c-1,o/2+.5),u.scale.set(1.1,1.1,1.1),s.add(u)}return n.addCollider({x:t,z:e,hw:r/2,hd:o/2,rot:i}),n.addCollider({x:t+Math.cos(i)*(r/2-1.5),z:e-Math.sin(i)*(r/2-1.5),hw:3,hd:3,rot:i}),s}function Yv(n,t,e,i=0){const s=new lt,a=xt(t,e);s.position.set(t,a,e),s.rotation.y=i,n.group.add(s);const r=9,o=17,c=8;G(s,r+.8,.7,o+.8,M.stone,0,.35,0),G(s,r,c,o,M.stone,0,.7+c/2,0);for(const v of[-1,1])for(const m of[-6,-2,2,6])G(s,.7,c*.9,1.2,M.stoneDark,v*(r/2+.3),.7+c*.45,m);const l=3.2,h=Math.atan2(l,r/2+.5),d=Math.hypot(r/2+.5,l);for(const v of[1,-1]){const m=G(s,d,.18,o+1.2,M.shingle,v*((r/2+.5)/2),.7+c+l/2,0,0);m.rotation.z=-v*h}const u=new lt;u.position.set(0,0,o/2+1.4),G(u,5,14,5,M.stone,0,7,0),G(u,5.8,.6,5.8,M.stoneDark,0,14.2,0);for(let v=0;v<3;v++)G(u,.9,.9,.9,M.stone,-2.4+v*2.4,14.9,2.4,0,!1),G(u,.9,.9,.9,M.stone,-2.4+v*2.4,14.9,-2.4,0,!1);const f=new Q(new Pe(3.4,7,8),M.shingle);f.position.y=18.2,f.castShadow=!0,u.add(f),G(u,.2,2.2,.2,M.ironDark,0,22,0),G(u,1.1,.2,.2,M.ironDark,0,22.8,0);const p=[4020876,8138552,4090703];for(const v of[-1,1])for(const m of[-6,-2,2,6]){const g=new ke({color:1844528,emissive:p[(m+8)%3],emissiveIntensity:.55,roughness:.3}),x=new Q(new Be(1.1,3),g);x.position.set(v*(r/2+.02),4.5,m),x.rotation.y=v*Math.PI/2,s.add(x),G(s,.12,3.4,1.4,M.stoneDark,v*(r/2+.04),4.5,m,0,!1)}return gr(s,1.8,3.2,o/2+.08),n.addCollider({x:t,z:e,hw:r/2+.2,hd:o/2+.2,rot:i}),n.addCollider({x:t+Math.sin(i)*(o/2+1.4),z:e+Math.cos(i)*(o/2+1.4),hw:2.5,hd:2.5,rot:i}),s}function Zv(n,t,e){const i=new lt,s=xt(t,e);i.position.set(t,s,e),n.group.add(i),Ge(i,2.6,3.4,2.4,12,M.stone,0,1.2,0),Ge(i,2.3,2.7,5,12,M.plasterWarm,0,4.6,0),Ge(i,2.7,2.5,.3,12,M.woodDark,0,7.2,0);const a=new Q(new Pe(2.9,2.6,12),M.thatchDark);a.position.y=8.6,a.castShadow=!0,i.add(a);const r=new lt;r.position.set(0,8.1,2.9);for(let o=0;o<4;o++){const c=new lt;c.rotation.z=o/4*Math.PI*2,G(c,.25,5.2,.12,M.woodDark,0,2.8,0),G(c,.9,4.6,.05,M.cloth,.4,2.9,.06,0,!1),r.add(c)}return i.add(r),n.windmills.push(r),n.addCollider({x:t,z:e,hw:3.2,hd:3.2,rot:0}),i}function Jv(n,t,e,i=0){const s=new lt,a=xt(t,e);s.position.set(t,a,e),s.rotation.y=i,n.group.add(s);const r=12,o=9,c=4.4;G(s,r+.5,.4,o+.5,M.stoneFloor,0,.2,0),G(s,r,c,.4,M.woodDark,0,c/2,-o/2+.2),G(s,.4,c,o,M.woodDark,-r/2+.2,c/2,0),G(s,.4,c,o,M.woodDark,r/2-.2,c/2,0);for(let f=0;f<=6;f++)G(s,.24,c+.5,.24,M.woodBeam,-r/2+r/6*f,(c+.5)/2,o/2-.2);const l=2.8,h=Math.atan2(l,o/2+.6),d=Math.hypot(o/2+.6,l);for(const f of[1,-1]){const p=G(s,r+1,.18,d,M.thatchDark,0,c+l/2,f*((o/2+.6)/2),0);p.rotation.x=f*h}for(let f=0;f<4;f++){const p=cd();p.position.set(-4.4+f*1.6,0,-2.4),p.scale.set(.75,.9,.75),s.add(p)}const u=ea();return u.position.set(3.2,0,2.2),u.rotation.y=.4,s.add(u),n.addCollider({x:t,z:e,hw:r/2,hd:.3,rot:i,ox:0,oz:-o/2+.2}),n.addCollider({x:t,z:e,hw:.3,hd:o/2,rot:i,ox:-r/2+.2,oz:0}),n.addCollider({x:t,z:e,hw:.3,hd:o/2,rot:i,ox:r/2-.2,oz:0}),s}function $v(n){Gv(n,-72,37,.12),Hv(n,-46,30,-.05),Mi(n,{x:-63,z:57,rot:.05,w:7.2,d:8,levels:1,roof:"thatch",wall:"plaster",clutter:!0}),Mi(n,{x:-44,z:55,rot:-.1,w:8,d:9,levels:2,roof:"shingle",wall:"warm",sign:"MUHTAR BEKİR"}),Mi(n,{x:-80,z:55,rot:.12,w:6.2,d:6.6,levels:1,roof:"thatch",wall:"grey",clutter:!0}),Vv(n,-67,70,.02),Wv(n,-35,42,-.25),Mi(n,{x:-84,z:39,rot:-.2,w:7,d:8,levels:1,roof:"thatch",wall:"plaster"}),Mi(n,{x:-30,z:60,rot:.25,w:6.6,d:7.4,levels:1,roof:"thatch",wall:"warm"}),Mi(n,{x:-79,z:69,rot:.1,w:6,d:7,levels:1,roof:"thatch",wall:"grey"}),Mi(n,{x:-38,z:72,rot:-.2,w:7,d:8,levels:2,roof:"shingle",wall:"plaster"}),Mi(n,{x:-23,z:46,rot:.3,w:6.4,d:7.2,levels:1,roof:"thatch",wall:"warm"}),Mi(n,{x:-50,z:79,rot:.05,w:6.2,d:7,levels:1,roof:"thatch",wall:"plaster"});const t=yl();t.position.set(-57,xt(-57,43),43),n.group.add(t),n.addCollider({x:-57,z:43,hw:1.2,hd:1.2,rot:0}),n.registerInteract(t,{type:"well",label:"Kuyudan su iç",id:"kuyu"});const e=yd();e.position.set(-52.5,xt(-52.5,37.5),37.5),e.rotation.y=-.3,n.group.add(e),n.registerInteract(e,{type:"notice",label:"İlan tahtasını oku",id:"ilan"});const i=makeSignpost(["DEMİRHİSAR","HAYAT ÇİFTLİĞİ","KARAÇAM"]);i.position.set(-60,xt(-60,34),34),i.rotation.y=.2,n.group.add(i),n.registerInteract(i,{type:"signpost",label:"Yol işaretlerini oku",id:"sign_village"});const s=Zo(M.clothRed);s.position.set(-49,xt(-49,45),45),s.rotation.y=-.4,n.group.add(s);const a=Zo(M.clothBlue);a.position.set(-65,xt(-65,44),44),a.rotation.y=.5,n.group.add(a);for(const[f,p,v]of[[-61,38,0],[-54,48,Math.PI/2],[-63,49,.3],[-40,39,Math.PI/2]]){const m=ud(f>-60);m.position.set(f,xt(f,p),p),m.rotation.y=v,n.group.add(m),n.torches.push(m)}for(const[f,p]of[[-75,49],[-44,49],[-58,59]]){const v=vl(4);v.position.set(f,xt(f,p),p),v.rotation.y=(f+p)*.1,n.group.add(v)}for(let f=0;f<5;f++){const p=wn(),v=-50+Xt(-12,12),m=42+Xt(-8,8);p.position.set(v,xt(v,m),m),n.group.add(p)}const r=ea();r.position.set(-61,xt(-61,47),47),r.rotation.y=.7,n.group.add(r),n.addCollider({x:-61,z:47,hw:1.3,hd:.8,rot:.7});const o=new lt;G(o,.15,2,.15,M.woodDark,0,1,0),G(o,1.1,.15,.15,M.woodDark,0,1.55,0);const c=new Q(new we(.28,.34,.9,9),M.clothOchre);c.position.y=1.35,c.castShadow=!0,o.add(c);const l=new Q(new Ti(.2,8,7),M.cloth);l.position.y=1.95,l.castShadow=!0,o.add(l),o.position.set(-30,xt(-30,36),36),o.rotation.y=.4,n.group.add(o),n.registerInteract(o,{type:"dummy",label:"Talim kuklası",id:"dummy"});const h=new lt;G(h,1.3,1.3,.16,M.wood,0,1.4,0),[1,.75,.5,.25].forEach((f,p)=>{const v=new Q(new an(f,24),p%2?M.clothRed:M.cloth);v.position.set(0,1.4,.09+p*.002),h.add(v)});for(const f of[-.7,.7])G(h,.12,1.6,.12,M.woodDark,f,.8,0);h.position.set(-24,xt(-24,52),52),h.rotation.y=-.5,n.group.add(h),n.registerInteract(h,{type:"target",label:"Nişan tahtası",id:"target"});const u=new lt;G(u,1.2,.4,1.2,M.stone,0,.2,0),G(u,.9,1,.9,M.stoneDark,0,.9,0),G(u,.15,1.2,.15,M.woodDark,0,2,0),G(u,.6,.15,.15,M.woodDark,0,2.3,0),u.position.set(-67,xt(-67,32),32),n.group.add(u)}function Qv(n){qv(n),Kv(n,119,-110,.05),Yv(n,73,-100,0);const t=[[-1,.1,7,8,2,"shingle","plaster",null],[1,-.15,8,9,2,"shingle","warm",null],[-1,.05,6.5,7.5,1,"thatch","grey",null],[1,.2,7,8,2,"shingle","plaster",null],[-1,-.2,8,8.5,1,"thatch","warm",null],[1,.1,6.8,7.2,2,"shingle","grey",null],[-1,.25,7.5,8,1,"thatch","plaster",null],[1,-.1,7,9,2,"shingle","warm",null]];[[66,-50],[121,-51],[63,-70],[128,-70],[63,-88],[130,-90],[68,-120],[133,-119]].forEach(([l,h],d)=>{const[,u,f,p,v,m,g,x]=t[d];Mi(n,{x:l,z:h,rot:u,w:f,d:p,levels:v,roof:m,wall:g,sign:x,clutter:!0})});const i=yl();i.position.set(95,xt(95,-72),-72),i.scale.set(1.2,1.2,1.2),n.group.add(i),n.addCollider({x:95,z:-72,hw:1.4,hd:1.4,rot:0});const s=[M.clothRed,M.clothBlue,M.clothOchre,M.clothGreen];for(let l=0;l<4;l++){const h=l/4*Math.PI*2+.4,d=95+Math.cos(h)*7.5,u=-72+Math.sin(h)*7.5,f=Zo(s[l]);f.position.set(d,xt(d,u),u),f.rotation.y=-h+Math.PI/2,n.group.add(f),n.addCollider({x:d,z:u,hw:1.6,hd:1.1,rot:-h+Math.PI/2})}const a=yd();a.position.set(88,xt(88,-63),-63),a.rotation.y=.4,n.group.add(a),n.registerInteract(a,{type:"notice",label:"Şehir ilanlarını oku",id:"ilan_city"});const r=makeSignpost(["KALE","PAZAR","KİLİSE"]);r.position.set(94,xt(94,-36),-36),r.rotation.y=-.15,n.group.add(r),n.registerInteract(r,{type:"signpost",label:"Yol işaretlerini oku",id:"sign_city"});for(const[l,h]of[[84,-55],[106,-55],[84,-86],[106,-86],[95,-102],[95,-40],[70,-72],[120,-72]]){const d=ud(!0);d.position.set(l,xt(l,h),h),n.group.add(d),n.torches.push(d)}for(let l=0;l<10;l++){const h=55+Xt(0,80),d=-120+Xt(0,84),u=Math.random()>.5?wn():mr(.6);u.position.set(h,xt(h,d),d),u.rotation.y=Xt(0,3),n.group.add(u)}const o=pd();o.position.set(80,xt(80,-35),-35),o.rotation.y=.2,n.group.add(o);const c=new lt;G(c,1.6,.5,1.6,M.stone,0,.25,0),G(c,.8,2.8,.8,M.stone,0,1.8,0),G(c,.18,1,.18,M.ironDark,0,3.6,0),G(c,.9,.18,.18,M.ironDark,0,3.9,0),c.position.set(95,xt(95,-72),-72),c.position.x=95,n.group.add(c)}function jv(n){Mi(n,{x:-22,z:127,rot:.1,w:9,d:8,levels:1,roof:"thatch",wall:"warm",sign:null}),Jv(n,-8,116,-.2),Zv(n,-55,105);const t=new lt;for(let r=0;r<14;r++)for(let o=0;o<30;o++){const c=-38+o*1.15,l=88+r*1.4;if(c>-24&&l>104)continue;const h=new Q(new Be(.42,1.2),M.wheat);h.position.set(c+Xt(-.2,.2),xt(c,l)+.55,l+Xt(-.2,.2)),h.rotation.y=Xt(0,Math.PI),t.add(h)}n.group.add(t),n.wheatField=t;const e=makeScarecrow();e.position.set(-26,xt(-26,96),96),e.rotation.y=.5,n.group.add(e);for(const[r,o,c,l]of[[-36,100,0,8],[-36,100,Math.PI/2,16],[-20,100,0,8],[-20,100,Math.PI/2,16],[-36,116,0,8]]){const h=vl(l);h.position.set(r,xt(r,o),o),h.rotation.y=c,n.group.add(h)}const i=ea();i.position.set(-14,xt(-14,124),124),i.rotation.y=.8,n.group.add(i);const s=yl();s.position.set(-19,xt(-19,119),119),n.group.add(s),n.addCollider({x:-19,z:119,hw:1.2,hd:1.2,rot:0});const a=makeSignpost(["KARAAĞAÇ","DEMİRHİSAR"]);a.position.set(-21,xt(-21,132),132),a.rotation.y=.1,n.group.add(a),n.registerInteract(a,{type:"signpost",label:"Yol işaretlerini oku",id:"sign_farm"}),n.registerInteract(s,{type:"well",label:"Kuyudan su iç",id:"kuyu_farm"})}function ty(n){const i=xt(-135,-85),s=new lt;s.position.set(-135,i,-85),n.group.add(s);const a=new Q(new an(19,32),M.dirt);a.rotation.x=-Math.PI/2,a.position.y=.05,a.receiveShadow=!0,s.add(a);const r=18.5;for(let v=0;v<62;v++){const m=v/62*Math.PI*2;if(Math.abs(m-Math.PI/2)<.2)continue;const g=Math.cos(m)*r,x=Math.sin(m)*r,w=Ge(s,.16,.2,2.8+Xt(-.3,.4),6,M.woodDark,g,1.4,x,!1);w.rotation.z=Xt(-.06,.06);const _=new Q(new Pe(.18,.4,6),M.woodDark);_.position.set(g,2.9,x),s.add(_)}for(const v of[1,2])for(let m=0;m<20;m++){const g=m/20*Math.PI*2,x=(m+1)/20*Math.PI*2;if(Math.abs(g-Math.PI/2)<.2)continue;const w=Math.cos(g)*r,_=Math.sin(g)*r,T=Math.cos(x)*r,R=Math.sin(x)*r,y=Math.hypot(T-w,R-_),b=G(s,y,.1,.08,M.woodDark,(w+T)/2,v,(_+R)/2,0,!1);b.rotation.y=-Math.atan2(R-_,T-w)}const o=[[5,3,.4,!1],[-5,4,-.2,!1],[7,-5,.8,!1],[-7,-4,-.7,!1],[0,-8,0,!0]];for(const[v,m,g,x]of o){const w=makeTent(x);w.position.set(v,.05,m),w.rotation.y=g,s.add(w),n.addCollider({x:-135+v,z:-85+m,hw:x?2.2:1.4,hd:x?1.9:1.2,rot:g})}const c=makeCampfire();c.position.set(0,.05,0),s.add(c),n.campfires.push(c);const l=makeCage();l.position.set(-8.5,.05,5.5),l.rotation.y=.3,s.add(l),n.addCollider({x:-135-8.5,z:-85+5.5,hw:1.1,hd:1.1,rot:.3}),n.registerInteract(l,{type:"cage",label:"Kafesi incele",id:"kafes"});const h=gd(!0);h.position.set(7,.05,-7.6),h.rotation.y=-.4,s.add(h),n.registerInteract(h,{type:"chest",label:"Kilidi aç",id:"bandit_chest",locked:!0,loot:"bandit"});const d=md();d.position.set(-3.5,.05,-6),d.rotation.y=.5,s.add(d);const u=xl(M.banner);u.position.set(3,.05,-8),u.scale.set(1.2,1.2,1.2),s.add(u);const f=new lt;for(const[v,m]of[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]])G(f,.2,4.5,.2,M.woodDark,v,2.25,m);G(f,3.6,.2,3.6,M.wood,0,4.4,0),G(f,3.9,.15,3.9,M.thatchDark,0,5.4,0);for(let v=0;v<6;v++)G(f,.1,.5,.1,M.woodDark,-1.7+v*.68,5,1.8,0,!1);f.position.set(10,.05,8),f.rotation.y=-.4,s.add(f);for(let v=0;v<4;v++){const m=mr(.55+Xt(0,.2));m.position.set(Xt(-12,12),.05,Xt(-10,10)),m.rotation.y=Xt(0,3),s.add(m)}const p=ea();return p.position.set(-11,.05,-8),p.rotation.y=1,s.add(p),s}const nr=[{id:"village",name:"Karaağaç Köyü",x:-58,z:44,desc:"Dumanı tüten bacalar, tanıdık yüzler."},{id:"tavern",name:"Ala Geyik Hanı",x:-46,z:36,desc:"Sıcak çorba ve daha sıcak dedikodular."},{id:"citygate",name:"Demirhisar Kapısı",x:95,z:-21,desc:"Muhafızların gölgesinde bir giriş."},{id:"market",name:"Demirhisar Pazarı",x:95,z:-72,desc:"Para ve kanın aynı kaldırımda dolaştığı yer."},{id:"keep",name:"Demirhisar Kalesi",x:119,z:-100,desc:"Lord Orhan’ın taştan yumruğu."},{id:"pond",name:"Sazlı Göl",x:-95,z:10,desc:"Sazların arasında saklanan sular."},{id:"farm",name:"Hayat Çiftliği",x:-21,z:122,desc:"Buğday, inek ve yorgun sırtlar."},{id:"camp",name:"Kara Pençe Kampı",x:-135,z:-78,desc:"Kanunun ulaşmadığı bir orman yarası."}];function ey(n,t){wv();const e={group:new lt,colliders:[],interactables:[],torches:[],lanterns:[],forges:[],campfires:[],windmills:[],smokes:[],birds:[],fireflies:null,time:9,scene:n,renderer:t,locationsSeen:new Set,addCollider(c){if(c.type==="circle"){e.colliders.push(c);return}const l=c.rot||0,h=c.ox||0,d=c.oz||0,u=Math.cos(l),f=Math.sin(l),p=c.x+h*u+d*f,v=c.z-h*f+d*u;e.colliders.push({type:"box",x:p,z:v,hw:c.hw,hd:c.hd,rot:l})},registerInteract(c,l){const h=new P;c.getWorldPosition(h),e.interactables.push({object:c,data:l,position:h})},addSmoke(c,l=1){const h=M.smoke.clone();h.opacity=.22;const d=new sn(h);d.position.copy(c),d.scale.set(1.5*l,1.5*l,1),n.add(d),e.smokes.push({sprite:d,base:c.clone(),phase:Math.random()*10,scale:l})}};n.add(e.group),e.group.name="dünya";const i=kv(n,e.colliders);e.terrainInfo=i,e.water=i.water,e.roadSamples=i.roadSamples,e.roadPointDistance=i.roadPointDistance,Lv(e),$v(e),Qv(e),jv(e),ty(e),[[-87,22],[-104,13],[-92,2],[-108,-5],[-85,32],[-116,-30],[-76,24],[-125,-50]].forEach(([c,l],h)=>{const d=Ov(h%2?7506506:8689242);d.position.set(c,xt(c,l),l),d.scale.setScalar(1+h%3*.15),e.group.add(d),e.registerInteract(d,{type:"herb",label:"Adaçayı topla",id:"herb_"+h})});const a=[{x:58,z:-47,rot:.4,loot:"city",locked:!1},{x:-16,z:130,rot:-.3,loot:"farm",locked:!1},{x:-87,z:60,rot:.6,loot:"house",locked:!0},{x:138,z:-116,rot:-.4,loot:"keep",locked:!0}];for(const c of a){const l=gd(c.locked);l.position.set(c.x,xt(c.x,c.z),c.z),l.rotation.y=c.rot,e.group.add(l),e.registerInteract(l,{type:"chest",label:c.locked?"Kilidi aç":"Sandığı aç",id:"chest_"+c.loot,locked:c.locked,loot:c.loot})}for(const[c,l]of[[-30,24],[15,4],[48,-10],[-88,26],[-112,-18],[62,-18]]){const h=Bv();h.position.set(c,xt(c,l),l),h.rotation.y=Xt(0,3),e.group.add(h)}for(let c=0;c<14;c++){const l=-70+Xt(-35,35),h=30+Xt(-20,20);if(Math.hypot(l+60,h-45)<16)continue;const d=Math.random()>.4?wn():mr(.55);d.position.set(l,xt(l,h),h),d.rotation.y=Xt(0,3),e.group.add(d)}const r=vd();r.position.set(101,xt(101,-59),-59),r.rotation.y=.4,e.group.add(r),e.registerInteract(r,{type:"bed",label:"Yatakta dinlen",id:"city_bed"});{const l=new De,h=new Float32Array(270);for(let f=0;f<90;f++){const p=Math.random()*Math.PI*2,v=Math.sqrt(Math.random())*30;h[f*3]=Gt.pond.x+Math.cos(p)*v,h[f*3+1]=xt(h[f*3],Gt.pond.z+Math.sin(p)*v)+.5+Math.random()*2.2,h[f*3+2]=Gt.pond.z+Math.sin(p)*v}l.setAttribute("position",new Ei(h,3));const d=new dl({color:14147706,size:.16,transparent:!0,opacity:0,depthWrite:!1,blending:cs,sizeAttenuation:!0}),u=new Ih(l,d);u.name="ateşböcekleri",n.add(u),e.fireflies=u}const o=Nv(n,t);return e.sky=o,e.addSmoke(new P(-46,xt(-46,30)+7.4,30),1.2),e.addSmoke(new P(119,xt(119,-110)+15,-110),1.6),e.addSmoke(new P(-8,xt(-8,116)+8,116),1.2),e.collides=(c,l,h=.35)=>{if(Math.abs(c)>305||Math.abs(l)>305)return!0;for(const d of e.colliders)if(d.type==="circle"){const u=c-d.x,f=l-d.z;if(u*u+f*f<(h+d.r)*(h+d.r))return!0}else if(Mv(c,l,d,h))return!0;return!1},e.getLocation=(c,l)=>Pv(c,l),e.isInsideCity=Hs,e.fastTravelPoints=nr,e.terrainHeight=xt,e.update=(c,l,h,d,u)=>{o.update(h,l,d,u);const f=o.state.night;M.water.map&&(M.water.map.offset.x+=c*.008,M.water.map.offset.y+=c*.004);for(const p of e.torches){const v=p.userData.flame;if(v){const m=.8+Math.sin(l*9+p.position.x)*.12+Math.random()*.08;v.scale.set(.62*m,1*m,1)}p.userData.light&&(p.userData.light.intensity=(6+f*10)*(.85+Math.random()*.25))}for(const p of e.lanterns)p.userData.light&&(p.userData.light.intensity=(3+f*8)*(.9+Math.random()*.18)),p.userData.flame&&p.userData.flame.scale.setScalar(.38+f*.14);for(const p of e.forges)p.userData.glow&&(p.userData.glow.intensity=10+Math.sin(l*5)*3+Math.random()*3),p.userData.coals&&(p.userData.coals.material.emissiveIntensity=1.7+Math.sin(l*7)*.4);for(const p of e.campfires)p.userData.light&&(p.userData.light.intensity=16+Math.sin(l*8)*5+Math.random()*5),p.userData.flames?.forEach((v,m)=>{v.scale.set(.45+Math.sin(l*6+m)*.12,.85+Math.sin(l*7+m*1.3)*.18,1)});for(const p of e.windmills)p.rotation.z+=c*.35;for(const p of e.birds){p.a+=p.speed*c;const v=p.cx+Math.cos(p.a)*p.r,m=p.cz+Math.sin(p.a)*p.r;p.obj.position.set(v,p.h+Math.sin(l*.7+p.phase)*1.6,m),p.obj.rotation.y=-p.a+Math.PI/2;const g=Math.sin(l*7+p.phase)*.35;p.obj.children.forEach((x,w)=>{w>0&&(x.rotation.z=(w===1?1:-1)*(.3+g))})}for(const p of e.smokes){p.phase+=c;const v=p.phase%9/9;p.sprite.position.set(p.base.x+v*2.4+Math.sin(p.phase*.8)*.5,p.base.y+v*9,p.base.z+Math.cos(p.phase*.6)*.8),p.sprite.scale.setScalar((1.2+v*5.5)*p.scale),p.sprite.material.opacity=(1-v)*.2}e.fireflies&&(e.fireflies.material.opacity=f*.85,e.fireflies.rotation.y=l*.02),e.terrainInfo.water&&(e.terrainInfo.water.position.y=mn+Math.sin(l*.6)*.02),M.windowLit.emissiveIntensity=.12+f*1.9},e}const Jc={sword:'<path d="M14.5 3.5h6v6L10 20l-6-6L14.5 3.5Z"/><path d="m5 17 2 2M13 6l5 5"/>',dagger:'<path d="M15 4h5v5L9 20l-5-5L15 4Z"/><path d="m4 15 5 5"/>',axe:'<path d="M13 3v18"/><path d="M13 5c4 0 7 2 7 5s-3 5-7 5V5Z"/><path d="M13 8 6 3v18l7-5"/>',bow:'<path d="M5 3c8 4 12 9 12 18"/><path d="M5 3l1 18"/><path d="M5 12h14"/><path d="m17 9 3 3-3 3"/>',arrow:'<path d="M3 21 21 3"/><path d="M14 3h7v7"/><path d="m4 15 5 5"/>',armor:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="M9 9h6M12 6v6"/>',bread:'<path d="M4 12c0-4 3.5-7 8-7s8 3 8 7c0 3-2 4-2 6 0 2-2 3-6 3s-6-1-6-3c0-2-2-3-2-6Z"/><path d="m9 9 1 4M13 8l1 4"/>',cheese:'<path d="M3 19 17 5l4 4v10H3Z"/><circle cx="9" cy="15" r="1"/><circle cx="14" cy="12" r="1"/>',apple:'<path d="M12 7c-2-3-7-2-7 3 0 5 4 10 7 10s7-5 7-10c0-5-5-6-7-3Z"/><path d="M12 7V4c0-1 1-2 2-2"/>',bowl:'<path d="M3 11h18c0 5-4 9-9 9s-9-4-9-9Z"/><path d="M8 7c0-2 1-3 2-4M13 7c0-2 1-3 2-4"/>',mug:'<path d="M5 5h11v15H5z"/><path d="M16 8h3v6h-3"/><path d="M8 3v2M12 3v2"/>',bandage:'<rect x="4" y="9" width="16" height="6" rx="3"/><path d="m9 9 2 6M14 9l-2 6"/>',potion:'<path d="M9 3h6v3l3 5v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8l3-5V3Z"/><path d="M7 14h10"/>',torch:'<path d="M10 22 8 9h8l-2 13"/><path d="M12 9c-3-2-2-6 0-7 1 3 4 3 3 7"/>',lockpick:'<path d="M4 20 14 10"/><path d="m13 9 3-3 3 3-3 3"/><path d="m7 17 3 3"/>',herb:'<path d="M12 22V9"/><path d="M12 14C7 14 4 11 4 6c5 0 8 3 8 8Z"/><path d="M12 10c5 0 8-3 8-8-5 0-8 3-8 8Z"/>',meat:'<path d="M8 16c-3 3-5 1-4-2 1-3 4-4 6-2l5-5c-1-3 2-5 5-4 3 1 3 4 1 6-2 2-5 2-6 1l-5 5c1 2 0 4-2 1Z"/>',pelt:'<path d="M6 3c4 2 8 2 12 0l-2 7 4 4-6 7H8l-4-7 4-4-2-7Z"/>',ring:'<circle cx="12" cy="14" r="6"/><path d="m9 6 3-3 3 3-3 3-3-3Z"/>',cup:'<path d="M6 4h12v5c0 4-2 7-6 7s-6-3-6-7V4Z"/><path d="M18 6h3v4h-3M9 20h6"/>',hammer:'<path d="m4 20 9-9"/><path d="M10 4h8l3 5-3 3-4-4-4 1V4Z"/>',letter:'<rect x="3" y="5" width="18" height="14"/><path d="m3 7 9 7 9-7"/>',cloth:'<path d="M4 6h16v5c-2 1-3 4-3 7H7c0-3-1-6-3-7V6Z"/><path d="M9 6v3M15 6v3"/>',coin:'<circle cx="12" cy="12" r="8"/><path d="M9 9h6M9 15h6M12 7v10"/>',weight:'<path d="M5 21h14l2-13H3l2 13Z"/><circle cx="12" cy="6" r="3"/>',eye:'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',heart:'<path d="M12 21S3 15 3 9c0-4 5-6 9-2 4-4 9-2 9 2 0 6-9 12-9 12Z"/>',bolt:'<path d="m13 2-8 12h6l-1 8 8-12h-6l1-8Z"/>',quest:'<path d="M6 3h12v18l-6-4-6 4V3Z"/><path d="M9 8h6M9 12h4"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/>',bag:'<path d="M5 8h14l2 13H3L5 8Z"/><path d="M9 8V5a3 3 0 0 1 6 0v3"/>',shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/>',horse:'<path d="M5 21v-5l3-4 1-5 3-4 2 3 4 2 2 5-2 2v6"/><path d="M6 12h7"/><path d="M16 5h1"/>',skull:'<path d="M5 11a7 7 0 1 1 14 0c0 3-2 4-2 6H7c0-2-2-3-2-6Z"/><path d="M9 11h.01M15 11h.01M9 20v2M15 20v2"/>',hand:'<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V15c0 4-3 7-7 7s-6-3-6-7v-3a1.5 1.5 0 0 1 3 0v3"/>',fire:'<path d="M12 22c-4 0-7-3-7-7 0-5 5-7 4-12 4 2 7 6 7 10 0-1 1-3 2-4 1 2 2 4 2 6 0 4-3 7-8 7Z"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',save:'<path d="M4 4h13l3 3v13H4V4Z"/><path d="M8 4v6h8V4M8 20v-6h8v6"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',chevron:'<path d="m9 5 7 7-7 7"/>'};function Xe(n,t="ico"){const e=Jc[n]||Jc.ring;return'<svg class="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+e+"</svg>"}const iy={weapon:"Silah",bow:"Yay",ammo:"Cephane",armor:"Zırh",food:"Yiyecek",potion:"İlaç",misc:"Eşya",material:"Malzeme",valuable:"Değerli",quest:"Görev"},ny=[{id:"village",name:"Karaağaç Köyü",desc:"Köylülerin sözü, ekmeğin tuzu kadar değerlidir."},{id:"city",name:"Demirhisar",desc:"Şehir meclisi ve tüccarlar arasındaki itibarın."},{id:"guard",name:"Muhafızlar",desc:"Kanunu temsil eden demir yumruk."},{id:"clergy",name:"Kilise",desc:"Peder Anton ve cemaatin gözündeki yerin."},{id:"bandit",name:"Kara Pençe",desc:"Haydutların arasında korkuyla karışık saygınlık."}];class sy{constructor(t){this.game=t,this.el={},this.selectedItem=null,this.pauseTab="inventory",this.compassHeading=0,this.toastTimers=[],this.build(),this.bind(),this.buildCompass()}build(){const t=document.getElementById("app");t.innerHTML=`
      <div id="loading">
        <div class="loading-mark">Bilal'in Krallığı</div>
        <div class="loading-title">Kefaret Vadisi</div>
        <div class="loading-sub">Tarih, toprak ve kan üzerine kurulmuş bir dünya</div>
        <div class="loading-bar"><i id="loading-fill"></i></div>
        <div class="loading-tip" id="loading-tip">Vadi uyanıyor; ocaklar yakılıyor, kılıçlar bileniyor...</div>
      </div>

      <div id="start-screen" class="hidden">
        <div class="start-vignette"></div>
        <div class="start-top">Anno Domini MCCCLXXXVI · Kefaret Vadisi</div>
        <div class="start-main">
          <div class="start-eyebrow">Birinci Şahıs Ortaçağ Aksiyon-RPG</div>
          <h1 class="start-title">Bilal'in<span>Krallığı</span><span class="small">Kefaret Vadisi</span></h1>
          <div class="ornament"><i></i></div>
          <div class="start-menu">
            <button class="menu-btn" id="btn-new">Yeni Oyun<span class="hint">Kaderi yeniden yaz</span></button>
            <button class="menu-btn" id="btn-continue">Devam Et<span class="hint">Son kayda dön</span></button>
            <button class="menu-btn" id="btn-help">Yardım ve Kontroller</button>
            <button class="menu-btn" id="btn-start-settings">Ayarlar</button>
          </div>
        </div>
        <div class="start-footer">Toprak kanla, ekmek terle, itibar sözle kazanılır. <b>Bilal'in Krallığı</b> · tarayıcıda oynanır</div>
      </div>

      <div id="hud" class="hidden">
        <div class="hud-top-left">
          <div class="hud-name">Bilal · Kefaret Vadisi</div>
          <div class="stat">
            <div class="stat-row"><span>Can</span><span id="health-text">100</span></div>
            <div class="stat-bar health"><i id="health-bar"></i></div>
          </div>
          <div class="stat">
            <div class="stat-row"><span>Nefes</span><span id="stamina-text">100</span></div>
            <div class="stat-bar stamina"><i id="stamina-bar"></i></div>
          </div>
          <div class="stat" id="bleed-stat" style="display:none">
            <div class="stat-row"><span>Kanama</span><span id="bleed-text">0</span></div>
            <div class="stat-bar bleed"><i id="bleed-bar"></i></div>
          </div>
        </div>
        <div class="hud-top-right">
          <div class="hud-clock" id="hud-clock">09:00</div>
          <div class="hud-location" id="hud-location">Karaağaç Köyü</div>
          <div class="hud-line">${Xe("coin")}<span id="hud-gold">24</span> akçe</div>
          <div class="hud-line">${Xe("weight")}<span id="hud-weight">0 / 34</span></div>
          <div class="wanted hidden" id="hud-wanted">ARANIYOR · <span id="hud-bounty">0</span></div>
        </div>
        <div class="compass">
          <div class="compass-inner" id="compass-inner"></div>
          <div class="compass-center"></div>
        </div>
        <div class="quest-tracker hidden" id="quest-tracker">
          <div class="q-label">Görev</div>
          <div class="q-title" id="q-title"></div>
          <div class="q-obj" id="q-obj"></div>
          <div class="q-hint" id="q-hint"></div>
        </div>
        <div class="interact-prompt" id="interact-prompt">
          <span class="interact-key" id="interact-key">E</span>
          <span id="interact-label">Konuş</span>
        </div>
        <div class="crosshair" id="crosshair"></div>
        <div class="stealth-eye" id="stealth-eye">${Xe("eye")} GİZLİ</div>
        <div class="toast-stack" id="toast-stack"></div>
        <div class="quest-banner" id="quest-banner">
          <div class="qb-kicker" id="qb-kicker">Yeni Görev</div>
          <div class="qb-title" id="qb-title"></div>
          <div class="qb-obj" id="qb-obj"></div>
        </div>
        <div class="damage-vignette" id="damage-vignette"></div>
        <div class="hit-flash" id="hit-flash"></div>
        <div class="hit-marker" id="hit-marker"></div>
        <div class="controls-hint" id="controls-hint">
          <b>WASD</b> yürü · <b>Shift</b> koş · <b>Sol tık</b> vur · <b>Sağ tık</b> savun · <b>Boşluk</b> atıl ·
          <b>E</b> etkileşim · <b>C</b> çömel · <b>Q</b> yay · <b>F</b> meşale · <b>Tab</b> envanter · <b>M</b> harita · <b>J</b> günlük
        </div>
        <button class="menu-btn-hud" id="btn-hud-menu" style="pointer-events:auto">Menü</button>
      </div>

      <div id="dialogue" class="hidden">
        <div class="dialogue-panel">
          <button class="dialogue-close" id="dialogue-close" aria-label="Kapat">×</button>
          <div class="dialogue-head">
            <div class="portrait" id="dialogue-portrait">?</div>
            <div>
              <div class="dialogue-name" id="dialogue-name"></div>
              <div class="dialogue-title" id="dialogue-title"></div>
            </div>
          </div>
          <div class="dialogue-text" id="dialogue-text"></div>
          <div class="dialogue-options" id="dialogue-options"></div>
        </div>
      </div>

      <div id="pause" class="overlay hidden">
        <div class="overlay-panel">
          <div class="panel-head">
            <div>
              <div class="panel-title" id="panel-title">Duraklatıldı</div>
              <div class="panel-sub" id="panel-sub">Kefaret Vadisi · Bilal'in Krallığı</div>
            </div>
            <button class="panel-close" id="btn-pause-close" aria-label="Kapat">×</button>
          </div>
          <div class="pause-body">
            <nav class="pause-nav">
              <button class="nav-btn active" data-tab="inventory">Envanter</button>
              <button class="nav-btn" data-tab="map">Harita</button>
              <button class="nav-btn" data-tab="journal">Günlük</button>
              <button class="nav-btn" data-tab="reputation">Ün ve Kanun</button>
              <button class="nav-btn" data-tab="settings">Ayarlar</button>
              <div class="spacer"></div>
              <button class="nav-btn small-btn" id="btn-save">Oyunu Kaydet</button>
              <button class="nav-btn small-btn" id="btn-load">Kaydı Yükle</button>
              <button class="nav-btn small-btn" id="btn-quit">Ana Menü</button>
            </nav>
            <div class="pause-content" id="pause-content"></div>
          </div>
        </div>
      </div>

      <div id="modal" class="overlay hidden">
        <div class="overlay-panel modal-panel">
          <div class="panel-head">
            <div>
              <div class="panel-title" id="modal-title">Sandık</div>
              <div class="panel-sub" id="modal-sub"></div>
            </div>
            <button class="panel-close" id="modal-close" aria-label="Kapat">×</button>
          </div>
          <div id="modal-content" style="padding:18px 24px 22px;overflow:auto"></div>
        </div>
      </div>

      <div id="death-screen" class="hidden">
        <div class="death-inner">
          <div class="death-kicker">KEFARET SENİ BULDU</div>
          <div class="death-title">ÖLDÜN</div>
          <div class="death-text" id="death-text">Kefaret Vadisi acımasızdır. Toprağa karışan her hikâye, bir başkasının borcudur.</div>
          <div class="death-actions">
            <button class="btn primary" id="btn-respawn">Köyde Uyan</button>
            <button class="btn" id="btn-death-load">Son Kayda Dön</button>
          </div>
        </div>
      </div>

      <div id="ending-screen" class="hidden">
        <div class="ending-inner">
          <div class="ending-kicker">KARA AĞACIN KÜLLERİ</div>
          <div class="ending-title">Kefaret Ödendi</div>
          <div class="ending-text" id="ending-text"></div>
          <div class="ending-stats" id="ending-stats"></div>
          <div class="death-actions">
            <button class="btn primary" id="btn-ending-continue">Krallıkta Kal</button>
            <button class="btn" id="btn-ending-new">Yeni Oyun</button>
          </div>
        </div>
      </div>

      <div id="mobile-controls">
        <div class="joystick" id="joystick"><div class="joystick-knob" id="joystick-knob"></div></div>
        <div class="look-zone" id="look-zone"></div>
        <div class="mobile-buttons">
          <button class="mbtn attack" data-act="attack">${Xe("sword")}<span>VUR</span></button>
          <button class="mbtn heavy" data-act="heavy">${Xe("axe")}<span>AĞIR</span></button>
          <button class="mbtn block" data-act="block">${Xe("shield")}<span>TUT</span></button>
          <button class="mbtn dodge" data-act="dodge">${Xe("bolt")}<span>ATIL</span></button>
          <button class="mbtn interact" data-act="interact">${Xe("hand")}<span>E</span></button>
          <button class="mbtn crouch" data-act="crouch">${Xe("eye")}<span>ÇÖM</span></button>
          <button class="mbtn bow" data-act="bow">${Xe("bow")}<span>YAY</span></button>
          <button class="mbtn bag" data-act="bag">${Xe("bag")}<span>ÇANTA</span></button>
          <button class="mbtn map" data-act="map">${Xe("map")}<span>HARİTA</span></button>
          <button class="mbtn menu" data-act="menu">${Xe("menu")}</button>
        </div>
        <div class="mobile-hint">SOL: YÜRÜ · SAĞ: BAK</div>
      </div>

      <div id="sr-live" class="sr-only" aria-live="polite"></div>
    `;const e=["loading","loading-fill","loading-tip","start-screen","hud","health-bar","health-text","stamina-bar","stamina-text","bleed-stat","bleed-bar","bleed-text","hud-clock","hud-location","hud-gold","hud-weight","hud-wanted","hud-bounty","compass-inner","quest-tracker","q-title","q-obj","q-hint","interact-prompt","interact-key","interact-label","crosshair","stealth-eye","toast-stack","quest-banner","qb-kicker","qb-title","qb-obj","damage-vignette","hit-flash","hit-marker","controls-hint","dialogue","dialogue-close","dialogue-portrait","dialogue-name","dialogue-title","dialogue-text","dialogue-options","pause","panel-title","panel-sub","pause-content","modal","modal-title","modal-sub","modal-content","modal-close","death-screen","death-text","ending-screen","ending-text","ending-stats","mobile-controls","joystick","joystick-knob","look-zone","sr-live"];for(const i of e)this.el[i]=document.getElementById(i);this.el.startNew=document.getElementById("btn-new"),this.el.startContinue=document.getElementById("btn-continue"),this.el.startHelp=document.getElementById("btn-help"),this.el.startSettings=document.getElementById("btn-start-settings"),this.el.hudMenu=document.getElementById("btn-hud-menu"),this.el.pauseClose=document.getElementById("btn-pause-close"),this.el.save=document.getElementById("btn-save"),this.el.load=document.getElementById("btn-load"),this.el.quit=document.getElementById("btn-quit"),this.el.respawn=document.getElementById("btn-respawn"),this.el.deathLoad=document.getElementById("btn-death-load"),this.el.endingContinue=document.getElementById("btn-ending-continue"),this.el.endingNew=document.getElementById("btn-ending-new"),this.el.nav=[...document.querySelectorAll(".nav-btn[data-tab]")]}bind(){const t=this.game;this.el.startNew.addEventListener("click",()=>t.startNewGame()),this.el.startContinue.addEventListener("click",()=>t.continueGame()),this.el.startHelp.addEventListener("click",()=>this.showHelp()),this.el.startSettings.addEventListener("click",()=>t.openStartSettings()),this.el.hudMenu.addEventListener("click",()=>t.openPause("inventory")),this.el.pauseClose.addEventListener("click",()=>t.closePause()),this.el.save.addEventListener("click",()=>t.saveGame(!0)),this.el.load.addEventListener("click",()=>t.loadGame()),this.el.quit.addEventListener("click",()=>t.quitToMenu()),this.el.dialogueClose.addEventListener("click",()=>t.closeDialogue()),this.el.modalClose.addEventListener("click",()=>this.closeModal()),this.el.respawn.addEventListener("click",()=>t.respawn()),this.el.deathLoad.addEventListener("click",()=>t.loadGame()),this.el.endingContinue.addEventListener("click",()=>this.hideEnding()),this.el.endingNew.addEventListener("click",()=>t.startNewGame());for(const e of this.el.nav)e.addEventListener("click",()=>{this.pauseTab=e.dataset.tab;for(const i of this.el.nav)i.classList.toggle("active",i===e);this.refreshPause()});this.el.pauseContent.addEventListener("click",e=>{const i=e.target.closest("[data-action]");i&&t.uiAction(i.dataset.action,i.dataset.id,i.dataset.arg)}),this.el.pauseContent.addEventListener("input",e=>{const i=e.target.closest("[data-setting]");if(!i)return;t.changeSetting(i.dataset.setting,i.type==="range"?parseFloat(i.value):i.checked);const s=i.parentElement.querySelector(".val");s&&i.type==="range"&&(s.textContent=i.dataset.suffix==="%"?Math.round(i.value*100)+"%":parseFloat(i.value).toFixed(2))}),this.el.modalContent.addEventListener("click",e=>{const i=e.target.closest("[data-action]");i&&t.uiAction(i.dataset.action,i.dataset.id,i.dataset.arg)}),this.el.modalContent.addEventListener("input",e=>{const i=e.target.closest("[data-setting]");if(!i)return;t.changeSetting(i.dataset.setting,i.type==="range"?parseFloat(i.value):i.checked);const s=i.parentElement.querySelector(".val");s&&i.type==="range"&&(s.textContent=i.dataset.suffix==="%"?Math.round(i.value*100)+"%":parseFloat(i.value).toFixed(2))}),document.addEventListener("keydown",e=>{t.dialogueOpen&&/^[1-9]$/.test(e.key)&&this.selectDialogueOption(parseInt(e.key,10)-1),t.dialogueOpen&&e.key==="Escape"&&t.closeDialogue()})}buildCompass(){const t=this.el["compass-inner"],e=[[0,"K",!0],[45,"KD",!1],[90,"D",!0],[135,"GD",!1],[180,"G",!0],[225,"GB",!1],[270,"B",!0],[315,"KB",!1]];let i="";for(let s=0;s<360;s+=15){const a=s%45===0;i+='<span class="compass-tick'+(a?" major":"")+'" style="left:'+s*2+'px"></span>'}for(const[s,a,r]of e)i+='<span class="compass-label'+(r?"":" minor")+'" style="left:'+s*2+'px">'+a+"</span>";t.innerHTML=i,t.style.width="720px"}setProgress(t,e){this.el["loading-fill"]&&(this.el["loading-fill"].style.width=t+"%"),e&&this.el["loading-tip"]&&(this.el["loading-tip"].textContent=e)}hideLoading(){this.el.loading.classList.add("done"),setTimeout(()=>this.el.loading.classList.add("hidden"),800)}showStart(t){this.el["start-screen"].classList.remove("hidden"),this.el["start-screen"].classList.remove("fade"),this.el.startContinue.disabled=!t,this.el.startContinue.querySelector(".hint").textContent=t?"Son kayda dön":"Kayıt bulunamadı"}hideStart(){this.el["start-screen"].classList.add("fade"),setTimeout(()=>this.el["start-screen"].classList.add("hidden"),800)}showHUD(){this.el.hud.classList.remove("hidden"),(this.game.isTouch||window.matchMedia("(pointer: coarse)").matches||window.innerWidth<820)&&this.el["mobile-controls"].classList.add("show"),this.el["controls-hint"].style.display=this.game.settings.hints?"":"none"}hideHUD(){this.el.hud.classList.add("hidden"),this.el["mobile-controls"].classList.remove("show")}toast(t,e="info",i=3400){if(!t)return;const s=this.el["toast-stack"];if(!s)return;for(;s.children.length>=5;)s.firstElementChild.remove();const a=document.createElement("div");a.className="toast "+e,a.textContent=t,s.appendChild(a),this.el["sr-live"].textContent=t;const r=setTimeout(()=>{a.classList.add("out"),setTimeout(()=>a.remove(),420)},i);this.toastTimers.push(r)}questBanner(t,e,i){const s=this.el["quest-banner"];this.el["qb-kicker"].textContent=t,this.el["qb-title"].textContent=e,this.el["qb-obj"].textContent=i||"",s.classList.add("show"),clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>s.classList.remove("show"),5200)}damageFlash(t,e){const i=this.el["hit-flash"];i.classList.remove("flash"),i.offsetWidth,i.classList.add("flash");const s=this.el["damage-vignette"];s.classList.remove("low"),s.style.opacity=e?"0.3":Math.min(.95,.35+t/90),clearTimeout(this.vignetteTimer),this.vignetteTimer=setTimeout(()=>{s.style.opacity="",this.game.player&&this.game.player.health<32&&s.classList.add("low")},420)}hitMarker(){const t=this.el["hit-marker"];t.classList.remove("show"),t.offsetWidth,t.classList.add("show")}setCrouch(t){this.el["stealth-eye"].classList.toggle("show",!!t),this.el.crosshair.style.transform=t?"scale(0.8)":""}setWeaponMode(t){this.el.crosshair.classList.toggle("bow",t==="bow")}showInteract(t,e="E"){this.el["interact-label"].textContent=t,this.el["interact-key"].textContent=e,this.el["interact-prompt"].classList.add("show")}hideInteract(){this.el["interact-prompt"].classList.remove("show")}updateHUD(){const t=this.game,e=t.player;if(!e)return;const i=Math.max(0,e.health/e.maxHealth),s=Math.max(0,e.stamina/e.maxStamina);this.el["health-bar"].style.width=(i*100).toFixed(1)+"%",this.el["stamina-bar"].style.width=(s*100).toFixed(1)+"%",this.el["health-text"].textContent=Math.ceil(e.health),this.el["stamina-text"].textContent=Math.ceil(e.stamina);const a=e.bleed||0;this.el["bleed-stat"].style.display=a>.02?"":"none",a>.02&&(this.el["bleed-bar"].style.width=Math.min(100,a*16)+"%",this.el["bleed-text"].textContent=a.toFixed(1));const r=t.world.getLocation(e.position.x,e.position.z);this.el["hud-clock"].textContent=Xc(t.world.time)+(t.stats.days>1?" · "+t.stats.days+". gün":""),this.el["hud-location"].textContent=r?r.name:"Kefaret Vadisi",this.el["hud-gold"].textContent=Si(t.gold);const o=t.inventoryWeight();this.el["hud-weight"].textContent=eo(o)+" / "+t.weightLimit,this.el["hud-weight"].style.color=o>t.weightLimit?"#d99a8c":"";const c=t.crime.bounty>.5;this.el["hud-wanted"].classList.toggle("hidden",!c),c&&(this.el["hud-bounty"].textContent=Si(t.crime.bounty));const l=(-e.yaw*180/Math.PI%360+360)%360;this.el["compass-inner"].style.transform="translateX("+-l*2+"px)";const h=t.activeQuestInfo();h?(this.el["quest-tracker"].classList.remove("hidden"),this.el["q-title"].textContent=h.title,this.el["q-obj"].textContent=h.obj,this.el["q-hint"].textContent=h.hint||""):this.el["quest-tracker"].classList.add("hidden"),this.el["damage-vignette"].classList.toggle("low",e.health<32),this.el["controls-hint"].style.display=t.settings.hints?"":"none"}openDialogue(t,e,i){const s=this.game;s.dialogueOpen=!0,this.el.dialogue.classList.remove("hidden"),this.el["dialogue-portrait"].textContent=(t.name||"?").charAt(0).toUpperCase(),this.el["dialogue-name"].textContent=t.name||"Bilinmeyen",this.el["dialogue-title"].textContent=t.title||"",this.el["dialogue-text"].textContent=e;const a=this.el["dialogue-options"];a.innerHTML="";const r=i&&i.length?i:[{label:"Hoşça kal.",action:()=>s.closeDialogue()}];r.forEach((o,c)=>{const l=document.createElement("button");l.className="dialogue-option"+(o.disabled?" disabled":""),l.innerHTML='<span class="num">'+(c+1)+"</span>"+o.label+(o.req?'<span class="req">'+o.req+"</span>":""),o.disabled||l.addEventListener("click",()=>{s.audio?.uiClick(),o.action()}),a.appendChild(l)}),this.dialogueOptions=r}selectDialogueOption(t){const e=this.dialogueOptions?.[t];!e||e.disabled||(this.game.audio?.uiClick(),e.action())}closeDialogue(){this.game.dialogueOpen=!1,this.el.dialogue.classList.add("hidden"),this.dialogueOptions=null,this.game.requestLock()}openPause(t="inventory"){const e=this.game;e.dialogueOpen&&e.closeDialogue(),e.isPaused=!0,e.exitLock(),this.pauseTab=t;for(const i of this.el.nav)i.classList.toggle("active",i.dataset.tab===t);this.el.pause.classList.remove("hidden"),this.refreshPause()}closePause(){this.game.isPaused=!1,this.el.pause.classList.add("hidden"),this.game.requestLock()}refreshPause(){const t=this.game;if(!this.el.pause.classList.contains("hidden")){const e={inventory:"Envanter ve Kuşam",map:"Kefaret Vadisi Haritası",journal:"Günlük ve Görevler",reputation:"Ün, İtibar ve Kanun",settings:"Ayarlar"};this.el["panel-title"].textContent=e[this.pauseTab]||"Duraklatıldı",this.el["panel-sub"].textContent=Xc(t.world.time)+" · "+t.world.getLocation(t.player.position.x,t.player.position.z).name+" · "+Si(t.gold)+" akçe"}this.pauseTab==="inventory"?this.el["pause-content"].innerHTML=this.inventoryHTML():this.pauseTab==="map"?this.el["pause-content"].innerHTML=this.mapHTML():this.pauseTab==="journal"?this.el["pause-content"].innerHTML=this.journalHTML():this.pauseTab==="reputation"?this.el["pause-content"].innerHTML=this.reputationHTML():this.pauseTab==="settings"&&(this.el["pause-content"].innerHTML=this.settingsHTML())}itemMeta(t){const e=Se[t],i=this.game.inventory[t];return{item:e,inv:i}}inventoryHTML(){const t=this.game,i=t.player.equipped,s=(l,h)=>{const d=i[l],u=d?Se[d]:null;return'<div class="equip-slot"><div class="slot-ico">'+Xe(u?u.icon:"hand")+'</div><div class="slot-name">'+(u?u.name:"Boş")+'</div><div class="slot-stat">'+h+(u?" · "+(u.damage?"Hasar "+u.damage:u.defense?"Savunma "+u.defense:""):"")+"</div></div>"};let a="";const r=Object.keys(t.inventory).filter(l=>t.inventory[l]&&t.inventory[l].qty>0);r.sort((l,h)=>{const d=Se[l]?.type||"zz",u=Se[h]?.type||"zz";return d!==u?d.localeCompare(u):(Se[l]?.name||l).localeCompare(Se[h]?.name||h,"tr")});for(const l of r){const h=Se[l],d=t.inventory[l];if(!h)continue;const u=this.game.selectedItem===l?" selected":"",f=d.stolen?'<span class="stolen-tag">Çalıntı</span>':"";a+='<button class="inv-item'+u+'" data-action="select" data-id="'+l+'"><span class="inv-ico">'+Xe(h.icon)+'</span><span class="inv-meta"><span class="inv-name">'+h.name+'</span><span class="inv-sub">'+(iy[h.type]||"Eşya")+" · "+eo(h.weight*d.qty)+" okka "+f+'</span></span><span class="inv-qty">'+(d.qty>1?"×"+d.qty:"")+"</span></button>"}a||(a='<div class="settings-note">Çantan boş. Köylülerden, sandıklardan ya da cesetlerden eşya topla.</div>');const o=this.game.selectedItem&&Se[this.game.selectedItem]?this.game.selectedItem:r[0];let c="";if(o&&Se[o]){const l=Se[o],h=t.inventory[o],d=i.weapon===o||i.armor===o||i.bow===o,u=[];l.damage&&u.push("Hasar "+l.damage),l.defense&&u.push("Savunma "+l.defense),l.heal&&u.push("İyileşme "+l.heal),l.durability&&u.push("Dayanıklılık "+(h?.durability??l.durability)+"/"+l.durability),u.push("Değer "+l.value+" akçe");let f="";["weapon","armor","bow"].includes(l.type)&&(f+='<button class="btn" data-action="equip" data-id="'+o+'">'+(d?"Kuşanıldı":"Kuşan")+"</button>"),["food","potion"].includes(l.type)&&(f+='<button class="btn primary" data-action="use" data-id="'+o+'">Kullan</button>'),f+='<button class="btn danger" data-action="drop" data-id="'+o+'">Bırak</button>',c='<div class="inv-detail"><div class="inv-ico">'+Xe(l.icon)+'</div><div class="detail-body"><div class="detail-name">'+l.name+' <span class="inv-qty">×'+(h?.qty||0)+'</span></div><div class="detail-desc">'+l.desc+'</div><div class="detail-stats">'+u.map(p=>"<span>"+p+"</span>").join("")+'</div><div class="inv-actions">'+f+"</div></div></div>"}return'<div class="inv-top"><div class="equip-grid">'+s("weapon","Sağ el")+s("armor","Gövde")+s("bow","Sırt")+'</div><div class="inv-summary"><div class="big">'+Si(t.gold)+' akçe</div><div class="row">'+Xe("weight")+" "+eo(t.inventoryWeight())+" / "+t.weightLimit+' okka</div><div class="row">'+Xe("quest")+" "+t.activeQuestCount()+' aktif görev</div><div class="row">'+Xe("skull")+" "+t.stats.kills+' düşman</div></div></div><div class="section-title">Çanta</div><div class="inv-list">'+a+"</div>"+c}mapHTML(){const t=this.game,e=t.player,i=(e.position.x+180)/350*100,s=(e.position.z+165)/320*100,a=(-e.yaw*180/Math.PI%360+360)%360;let r="";for(const c of nr){const l=t.discovered.has(c.id),h=Math.hypot(e.position.x-c.x,e.position.z-c.z)<14,d=(c.x+180)/350*100,u=(c.z+165)/320*100;r+='<button class="map-marker '+(l?"discovered":"undiscovered")+(h?" current":"")+'" style="left:'+d+"%;top:"+u+'%" data-action="travel" data-id="'+c.id+'"><span class="pin"></span><span class="label">'+(l?c.name:"Bilinmeyen Yer")+"</span></button>"}return'<div class="map-wrap">'+'<svg class="map-svg" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="mg" cx="45%" cy="42%" r="70%"><stop offset="0" stop-color="#3b3020"/><stop offset="1" stop-color="#1a140e"/></radialGradient><linearGradient id="river" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f5860"/><stop offset="1" stop-color="#273b43"/></linearGradient></defs><rect width="1000" height="700" fill="url(#mg)"/><path d="M120 40 C 170 160, 90 260, 150 370 C 205 470, 130 590, 180 690" stroke="url(#river)" stroke-width="34" fill="none" opacity="0.75"/><path d="M120 40 C 170 160, 90 260, 150 370 C 205 470, 130 590, 180 690" stroke="#6d858a" stroke-width="2" fill="none" opacity="0.35"/><ellipse cx="235" cy="430" rx="70" ry="38" fill="#2c4a4a" opacity="0.7" stroke="#5f7c78" stroke-width="1.5"/><path d="M640 660 C 620 540, 720 500, 760 420 C 800 330, 750 270, 820 180" stroke="#5c4a30" stroke-width="15" fill="none" opacity="0.9"/><path d="M270 390 C 390 320, 500 290, 610 300 C 720 310, 790 260, 830 200" stroke="#6b5638" stroke-width="10" fill="none" opacity="0.85"/><path d="M280 395 C 280 470, 300 540, 330 610" stroke="#5c4a30" stroke-width="7" fill="none" opacity="0.7"/><path d="M280 395 C 230 360, 200 310, 205 265" stroke="#5c4a30" stroke-width="6" fill="none" opacity="0.7"/><g opacity="0.55" fill="#26331f"><circle cx="185" cy="150" r="16"/><circle cx="225" cy="180" r="20"/><circle cx="170" cy="210" r="14"/><circle cx="250" cy="140" r="12"/><circle cx="120" cy="300" r="18"/><circle cx="170" cy="330" r="15"/><circle cx="105" cy="360" r="12"/><circle cx="145" cy="265" r="11"/><circle cx="230" cy="540" r="19"/><circle cx="270" cy="570" r="13"/><circle cx="195" cy="600" r="15"/><circle cx="255" cy="620" r="10"/></g><g opacity="0.7" fill="#4a3a26" stroke="#2a2015" stroke-width="1.5"><rect x="292" y="345" width="26" height="20"/><rect x="330" y="360" width="30" height="22"/><rect x="300" y="385" width="22" height="18"/><rect x="345" y="330" width="20" height="18"/><rect x="270" y="365" width="18" height="22"/></g><g opacity="0.8" fill="#3f3324" stroke="#241b11" stroke-width="2"><rect x="760" y="200" width="95" height="85"/><rect x="775" y="215" width="25" height="22"/><rect x="815" y="220" width="22" height="20"/><rect x="785" y="252" width="20" height="18"/><rect x="825" y="248" width="18" height="24"/></g><path d="M748 190 L 812 150 L 870 190" stroke="#4a3a26" stroke-width="6" fill="none"/><g opacity="0.65" fill="#5b4a2c" stroke="#2d2316" stroke-width="1.5"><rect x="292" y="575" width="34" height="24"/><rect x="338" y="590" width="26" height="20"/><rect x="315" y="608" width="30" height="18"/></g><text x="640" y="640" fill="#c9a45c" opacity="0.35" font-family="Georgia" font-size="20" letter-spacing="6">KARAAĞAÇ ORMANI</text><text x="770" y="150" fill="#c9a45c" opacity="0.35" font-family="Georgia" font-size="18" letter-spacing="4">DEMİRHİSAR</text><text x="210" y="680" fill="#c9a45c" opacity="0.3" font-family="Georgia" font-size="16" letter-spacing="4">HAYAT ÇİFTLİĞİ</text><text x="80" y="420" fill="#c9a45c" opacity="0.3" font-family="Georgia" font-size="15" letter-spacing="3">SAZLI GÖL</text></svg>'+r+'<div class="map-player" style="left:'+i+"%;top:"+s+"%;transform:rotate("+a+'deg)"></div></div><div class="map-legend"><span><i></i> Keşfedilmiş</span><span><i class="red"></i> Bilinmeyen</span><span><i class="green"></i> Buradasın</span></div><div class="map-travel-note">Altın işaretli yerlere tıklayarak hızlı seyahat edebilirsin. Yol, birkaç saatini alır; yaralıyken ve çatışma sırasında seyahat edemezsin.</div>'}journalHTML(){const t=this.game;let e="";for(const s of Object.keys(Li)){const a=Li[s],r=t.questState[s];if(!r||!r.active&&!r.done)continue;const o=a.stages[Math.min(r.stage,a.stages.length-1)];e+='<div class="quest-card '+(r.done?"done":"active")+'"><div class="qc-title">'+a.title+(r.done?" · Tamamlandı":"")+'</div><div class="qc-giver">'+a.giver+" · "+(r.done?"Kefaret ödendi":"Aşama "+Math.min(r.stage+1,a.stages.length)+"/"+a.stages.length)+'</div><div class="qc-obj">'+(r.done?"Bu hikâye kapandı.":o.obj)+'</div><div class="qc-hint">'+(r.done?"":o.hint)+"</div></div>"}e||(e='<div class="settings-note">Henüz bir görev üstlenmedin. Köylülerle konuş; herkesin bir derdi var.</div>');const i=[["Düşman",t.stats.kills],["Çalınan eşya",t.stats.stolen],["Ödenen kefaret",Si(t.stats.fines||0)],["Yürünen yol",Math.round(t.stats.distance)+" adım"],["Geçen gün",t.stats.days],["Kazanılan akçe",Si(t.stats.earned||0)]];return'<div class="section-title">Görevler</div><div class="journal-list">'+e+'</div><div class="section-title">Kayıtlar</div>'+i.map(([s,a])=>'<div class="record-row"><span>'+s+"</span><span>"+a+"</span></div>").join("")+'<div class="settings-note" style="margin-top:12px">İpucu: Görevler günlüğünde ilerler. Bir görev sahibiyle konuşmadan önce çevreyi araştır.</div>'}reputationHTML(){const t=this.game;let e="";for(const s of ny){const a=t.reputation[s.id]||0,r=Math.max(0,Math.min(100,(a+100)/2)),o=a>=45?"Saygın":a>=12?"Tanınıyor":a>-12?"Nötr":a>-45?"Şüpheli":"Düşman";e+='<div class="rep-card"><div class="rc-name"><span>'+s.name+'</span><span class="rc-value">'+a+" · "+o+'</span></div><div class="rep-bar'+(a<0?" negative":"")+'"><i style="width:'+r+'%"></i></div><div class="rc-desc">'+s.desc+"</div></div>"}const i=t.crime.bounty;return'<div class="rep-grid">'+e+'</div><div class="bounty-box"><div class="bb-title">KANUN VE KEFARET</div><div class="bb-amount">'+Si(i)+' akçe</div><div class="bb-desc">'+(i>.5?"Muhafızlar seni arıyor. Bir muhafızla konuşup cezanı ödeyebilir ya da şehirden uzak durarak izini kaybettirebilirsin.":"Üzerinde açık bir suç yok. Yine de karanlıkta yaptığın her şey bir gün ortaya çıkar.")+'</div></div><div class="section-title">Son Olaylar</div>'+(t.crime.log.length?t.crime.log.slice(-6).reverse().map(s=>'<div class="record-row"><span>'+s.text+'</span><span class="sev">'+s.sev+"</span></div>").join(""):'<div class="settings-note">Temiz bir sicil. Şimdilik.</div>')}settingsHTML(){const t=this.game.settings,e=(s,a,r,o="")=>'<div class="setting-row"><span>'+a+'</span><span style="display:flex;align-items:center;gap:10px"><input type="range" min="0" max="1" step="0.05" value="'+r+'" data-setting="'+s+'" data-suffix="'+o+'"><span class="val">'+(o==="%"?Math.round(r*100)+"%":r.toFixed(2))+"</span></span></div>",i=(s,a,r)=>'<div class="setting-row"><span>'+a+'</span><button class="toggle '+(r?"on":"")+'" data-action="toggle" data-id="'+s+'"><i></i></button></div>';return'<div class="settings-grid">'+e("sensitivity","Fare hassasiyeti",t.sensitivity)+e("music","Müzik sesi",t.music,"%")+e("sfx","Efekt sesi",t.sfx,"%")+i("invertY","Dikey ekseni ters çevir",t.invertY)+i("hints","Kontrol ipuçlarını göster",t.hints)+i("autoSave","Yatakta otomatik kaydet",t.autoSave)+i("godMode","Ölümsüzlük (test)",this.game.godMode)+'<div class="setting-row"><span>Grafik kalitesi</span><span style="display:flex;gap:6px">'+["low","medium","high"].map(s=>'<button class="btn '+(t.quality===s?"primary":"")+'" data-action="quality" data-id="'+s+'">'+{low:"Düşük",medium:"Orta",high:"Yüksek"}[s]+"</button>").join("")+'</span></div><div class="settings-actions"><button class="btn primary" data-action="save" data-id="settings">Ayarları Kaydet</button><button class="btn" data-action="resetSettings" data-id="settings">Varsayılana Dön</button></div><div class="settings-note">Ayarlar bu tarayıcıda saklanır. Düşük kalite, zayıf cihazlarda gölgeleri ve çözünürlüğü azaltır.</div></div>'}showHelp(){this.openModal("Yardım ve Kontroller","Kefaret Vadisi seni bekliyor",`
      <div class="settings-grid">
        <div class="section-title" style="margin-top:0">Masaüstü</div>
        <div class="record-row"><span>Yürüme</span><span>W A S D</span></div>
        <div class="record-row"><span>Koşma</span><span>Shift</span></div>
        <div class="record-row"><span>Hafif / ağır saldırı</span><span>Sol tık / Sol tık basılı</span></div>
        <div class="record-row"><span>Savunma / savuşturma</span><span>Sağ tık</span></div>
        <div class="record-row"><span>Atılma</span><span>Boşluk</span></div>
        <div class="record-row"><span>Çömelme / gizlilik</span><span>C</span></div>
        <div class="record-row"><span>Etkileşim</span><span>E</span></div>
        <div class="record-row"><span>Yay / meşale</span><span>Q / F</span></div>
        <div class="record-row"><span>Envanter / harita / günlük</span><span>Tab / M / J</span></div>
        <div class="record-row"><span>Duraklat</span><span>Esc</span></div>
        <div class="section-title">Mobil</div>
        <div class="record-row"><span>Yürüme</span><span>Sol joystick</span></div>
        <div class="record-row"><span>Bakma</span><span>Sağ ekranı sürükle</span></div>
        <div class="record-row"><span>Saldırı / savunma</span><span>Sağ alt düğmeler</span></div>
        <div class="section-title">Hayatta Kalma</div>
        <div class="settings-note">Nefesin tükenirse vuramaz ve savunamazsın. Yemek ve ilaç canını yeniler; yatakta uyumak yaralarını sarar ve oyunu kaydeder. Suç işlersen muhafızlar peşine düşer, itibarın düşer. Herkesin bir görevi, her görevin bir bedeli var.</div>
      </div>
      <div class="settings-actions" style="margin-top:14px"><button class="btn primary" data-action="closeModal">Anladım</button></div>`)}openModal(t,e,i){this.game.isPaused=!0,this.game.exitLock(),this.el.modal.style.zIndex="85",this.el.modal.classList.remove("hidden"),this.el["modal-title"].textContent=t,this.el["modal-sub"].textContent=e||"",this.el["modal-content"].innerHTML=i}closeModal(){this.el.modal.classList.add("hidden"),this.game.isPaused=!1,this.game.requestLock()}showDeath(t){this.game.exitLock(),this.el["death-text"].textContent=t,this.el["death-screen"].classList.remove("hidden")}hideDeath(){this.el["death-screen"].classList.add("hidden")}showEnding(t,e){this.game.exitLock(),this.el["ending-text"].textContent=t,this.el["ending-stats"].innerHTML=e.map(([i,s])=>"<div><b>"+s+"</b>"+i+"</div>").join(""),this.el["ending-screen"].classList.remove("hidden")}hideEnding(){this.el["ending-screen"].classList.add("hidden"),this.game.isPaused=!1,this.game.requestLock()}}const Ls=new P;function bi(n,t,e,i,s,a){const r=2*Math.PI*s/4,o=Math.max(a-2*s,0),c=Math.PI/4;Ls.copy(t),Ls[i]=0,Ls.normalize();const l=.5*r/(r+o),h=1-Ls.angleTo(n)/c;return Math.sign(Ls[e])===1?h*l:o/(r+o)+l+l*(1-h)}class vr extends Me{constructor(t=1,e=1,i=1,s=2,a=.1){const r=s*2+1;if(a=Math.min(t/2,e/2,i/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:a},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new P,l=new P,h=new P(t,e,i).divideScalar(2).subScalar(a),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,v=new P,m=.5/r;for(let g=0,x=0;g<d.length;g+=3,x+=2)switch(c.fromArray(d,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[g+0]=h.x*Math.sign(c.x)+l.x*a,d[g+1]=h.y*Math.sign(c.y)+l.y*a,d[g+2]=h.z*Math.sign(c.z)+l.z*a,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/p)){case 0:v.set(1,0,0),f[x+0]=bi(v,l,"z","y",a,i),f[x+1]=1-bi(v,l,"y","z",a,e);break;case 1:v.set(-1,0,0),f[x+0]=1-bi(v,l,"z","y",a,i),f[x+1]=1-bi(v,l,"y","z",a,e);break;case 2:v.set(0,1,0),f[x+0]=1-bi(v,l,"x","z",a,t),f[x+1]=bi(v,l,"z","x",a,i);break;case 3:v.set(0,-1,0),f[x+0]=1-bi(v,l,"x","z",a,t),f[x+1]=1-bi(v,l,"z","x",a,i);break;case 4:v.set(0,0,1),f[x+0]=1-bi(v,l,"x","y",a,t),f[x+1]=1-bi(v,l,"y","x",a,e);break;case 5:v.set(0,0,-1),f[x+0]=bi(v,l,"x","y",a,t),f[x+1]=1-bi(v,l,"y","x",a,e);break}}static fromJSON(t){return new vr(t.width,t.height,t.depth,t.segments,t.radius)}}function Ie(n,t,e,i,s=.02){const a=new Q(new vr(n,t,e,2,Math.min(s,n/3,t/3,e/3)),i);return a.castShadow=!1,a.receiveShadow=!1,a}class ay{constructor(t,e){this.game=t,this.camera=e,e.rotation.order="YXZ",this.position=new P(-56.5,xt(-56.5,51),51),this.yaw=2.55,this.pitch=-.04,this.velocity=new P,this.radius=.38,this.eyeHeight=1.68,this.health=100,this.maxHealth=100,this.stamina=100,this.maxStamina=100,this.bleed=0,this.staminaDelay=0,this.crouched=!1,this.mounted=!1,this.blocking=!1,this.blockTimer=0,this.invulnerable=0,this.dodgeTime=0,this.dodgeDir=new P,this.attackTimer=0,this.attackType=null,this.attackDidHit=!1,this.combo=0,this.comboTimer=0,this.bowMode=!1,this.drawing=!1,this.drawTime=0,this.torchOn=!1,this.walkPhase=0,this.stepTimer=0,this.bob=0,this.roll=0,this.shake=0,this.equipped={weapon:"eski_pala",armor:"yolcu_yelegi",bow:"yolcu_yayi"},this.vmScene=new Ch,this.vmCamera=new vi(68,window.innerWidth/window.innerHeight,.01,10),this.vmRoot=new lt,this.vmScene.add(this.vmRoot),this.buildViewmodel(),this.mountedView=this.buildMountedView(),this.mountedView.visible=!1,this.vmRoot.add(this.mountedView),this.aimFov=68,this.game.timeScale=1,this.updateCamera(0)}buildViewmodel(){const t=M.skin.clone();t.color.setHex(12158563);const e=new ke({map:M.cloth.map,color:9402972,roughness:.96}),i=new ke({map:M.cloth.map,color:5982776,roughness:.96}),s=M.leather.clone();s.color.setHex(6965806);const a=M.metal.clone();a.color.setHex(12107202),a.roughness=.32,this.vmMats={skin:t,sleeve:e,sleeveDark:i,leather:s,metal:a};const r=new lt;r.position.set(.34,-.36,-.22),this.vmRoot.add(r);const o=Ie(.13,.13,.34,e,.04);o.position.set(-.02,.03,-.17),o.rotation.x=.1,r.add(o);const c=Ie(.12,.12,.2,s,.03);c.position.set(-.035,.01,-.4),r.add(c);const l=Ie(.105,.1,.14,t,.03);l.position.set(-.04,-.01,-.55),r.add(l);for(let Y=0;Y<4;Y++){const ct=Ie(.022,.028,.08,t,.008);ct.position.set(-.07+Y*.022,-.015,-.63),r.add(ct)}const h=Ie(.028,.035,.07,t,.01);h.position.set(.005,-.01,-.58),h.rotation.y=-.4,r.add(h);const d=new lt;d.position.set(-.04,0,-.57),d.rotation.set(-.25,.1,-.2),r.add(d);const u=Ie(.055,.92,.014,a,.006);u.position.y=.52,d.add(u);const f=new Q(new Pe(.032,.16,4),a);f.position.y=1.04,d.add(f);const p=Ie(.012,.78,.017,new ke({color:9278361,roughness:.35,metalness:.8}),.003);p.position.set(0,.5,.002),d.add(p);const v=Ie(.26,.045,.045,M.ironDark,.01);v.position.y=.04,d.add(v);const m=Ie(.045,.22,.05,s,.012);m.position.y=-.09,d.add(m);const g=new Q(new Ti(.055,8,6),M.gold);g.position.y=-.22,d.add(g),this.vmSword=d;const x=new lt;x.position.set(-.34,-.4,-.2),this.vmRoot.add(x);const w=Ie(.13,.13,.34,e,.04);w.position.set(.02,.02,-.17),x.add(w);const _=Ie(.12,.12,.2,s,.03);_.position.set(.035,.01,-.4),x.add(_);const T=Ie(.105,.1,.14,t,.03);T.position.set(.04,-.01,-.55),x.add(T);for(let Y=0;Y<4;Y++){const ct=Ie(.022,.028,.08,t,.008);ct.position.set(.02+Y*.022,-.015,-.63),x.add(ct)}const R=Ie(.028,.035,.07,t,.01);R.position.set(-.005,-.01,-.58),R.rotation.y=.4,x.add(R),this.vmLeft=x;const y=new lt;y.position.set(.04,.05,-.6),x.add(y);const b=Ie(.045,.62,.045,M.woodDark,.01);b.position.y=.12,y.add(b);const L=Ie(.11,.14,.11,M.cloth,.02);L.position.y=.46,y.add(L);const A=new sn(M.flame.clone());A.scale.set(.34,.5,1),A.position.y=.6,y.add(A);const k=new ur(16752714,4.5,8,2);k.position.set(0,.6,0),y.add(k),y.visible=!1,this.vmTorch=y,this.vmTorchLight=k;const N=new lt;N.position.set(.04,.04,-.62),N.rotation.z=.1,x.add(N);const F=new fs([new P(0,.5,0),new P(-.15,.2,.02),new P(-.18,-.1,.02),new P(-.1,-.42,0),new P(.02,-.6,0)]),D=new Q(new ms(F,14,.018,5,!1),M.woodDark);N.add(D);const O=new De().setFromPoints([new P(0,.5,0),new P(0,-.6,0)]),W=new hl(O,new or({color:14209208,transparent:!0,opacity:.9}));N.add(W),N.visible=!1,this.vmBow=N,this.vmBowString=W;const B=new lt;B.position.set(-.04,-.01,-.56),r.add(B);const st=Ie(.014,.014,.72,M.wood,.004);st.position.z=-.2,B.add(st);const K=new Q(new Pe(.022,.1,4),a);K.rotation.x=-Math.PI/2,K.position.z=-.58,B.add(K);const tt=Ie(.07,.01,.12,M.clothRed,.003);tt.position.z=.1,B.add(tt),B.visible=!1,this.vmArrow=B,this.vmRoot.position.set(0,0,0),this.vmBase={right:r.position.clone(),left:x.position.clone()},this.vmRight=r,this.vmSwordBase=d.rotation.clone();const it=new Yh(16773848,3813412,1.1);this.vmScene.add(it);const Rt=new er(16770751,1.7);Rt.position.set(.6,1.2,.8),this.vmScene.add(Rt);const Ut=new er(9413824,.5);Ut.position.set(-1,.2,.4),this.vmScene.add(Ut)}buildMountedView(){const t=new lt,e=new ke({map:M.leather.map,color:5913382,roughness:.92}),i=new ke({map:M.leather.map,color:3482650,roughness:.94}),s=new lt;s.position.set(0,-.62,-.55),s.rotation.x=-.65,t.add(s);const a=Ie(.38,.7,.5,e,.12);a.position.set(0,.25,-.3),s.add(a);const r=new lt;r.position.set(0,.55,-.58),s.add(r);const o=Ie(.28,.32,.55,e,.1);o.position.z=-.16,r.add(o);const c=Ie(.2,.22,.34,i,.08);c.position.set(0,-.06,-.5),r.add(c);for(const d of[-1,1]){const u=new Q(new Pe(.06,.18,5),e);u.position.set(d*.1,.23,.02),u.rotation.z=d*.18,r.add(u);const f=new Q(new Ti(.025,6,5),M.eyes);f.position.set(d*.14,.02,-.12),r.add(f)}const l=Ie(.08,.7,.18,i,.03);l.position.set(0,.38,.08),s.add(l);const h=M.leatherDark;for(const d of[-1,1]){const u=new Q(new ms(new fs([new P(d*.16,.05,-.5),new P(d*.3,-.45,-.1),new P(d*.42,-.62,.3)]),8,.015,4,!1),h);t.add(u);const f=Ie(.11,.1,.15,this.vmMats.leather,.03);f.position.set(d*.42,-.62,.3),t.add(f)}return t}updateCamera(t){const e=xt(this.position.x,this.position.z);let i=this.mounted?2.42:this.crouched?1.06:1.68;Math.hypot(this.velocity.x,this.velocity.z)>.5?(this.walkPhase+=t*(this.mounted?7:this.crouched?6:9),this.bob=Math.sin(this.walkPhase)*(this.mounted?.045:this.crouched?.02:.035)):(this.bob=ii(this.bob,0,6,t),this.walkPhase+=t*1.2);const a=this.stamina<25?Math.sin(performance.now()*.012)*.008:0,r=this.shake>0?(Math.random()-.5)*this.shake:0;this.shake=Math.max(0,this.shake-t*2.2),this.camera.position.set(this.position.x,e+i+this.bob,this.position.z),this.camera.rotation.set(this.pitch+a+r*.25,this.yaw+r*.2,this.roll+a,"YXZ")}updateViewmodel(t,e){const i=Math.hypot(this.velocity.x,this.velocity.z),s=Math.sin(this.walkPhase*.5)*(i>.5?.012:.003),a=Math.abs(Math.cos(this.walkPhase))*(i>.5?.012:.002);if(this.vmRoot.position.x=ii(this.vmRoot.position.x,s,8,t),this.vmRoot.position.y=ii(this.vmRoot.position.y,-a,8,t),this.vmRoot.rotation.z=ii(this.vmRoot.rotation.z,s*.6,8,t),this.vmRoot.rotation.x=ii(this.vmRoot.rotation.x,this.pitch*.12,8,t),this.mountedView.visible=this.mounted,this.vmSword.visible=!this.bowMode&&!this.mounted,this.vmBow.visible=this.bowMode&&!this.mounted,this.vmTorch.visible=this.torchOn&&!this.bowMode&&!this.mounted,this.vmArrow.visible=this.bowMode&&this.drawing&&!this.mounted,this.mounted){this.mountedView.position.y=Math.sin(this.walkPhase)*.02,this.mountedView.rotation.x=-.02+Math.sin(this.walkPhase)*.01;return}const r=this.vmRight,o=this.vmLeft;let c=0,l=0,h=0,d=0,u=0,f=0;if(this.bowMode){d=-.12,u=.2,f=.05;const v=this.drawing?Math.min(1,this.drawTime/.8):0;c=-.05+v*.15,l=.3+v*.25,h=-.1}else if(this.blocking)c=-.55,l=-.55,h=.65,d=-.15,u=.35,f=-.35;else if(this.attackTimer>0&&this.attackType){const v=this.attackType==="heavy"?.7:.42,m=1-this.attackTimer/v;if(this.attackType==="light")if(m<.35){const g=m/.35;c=-.15-g*.9,l=-.2-g*.9,h=-.2-g*.6}else{const g=(m-.35)/.65;c=-1.05+g*1.25,l=-1.1+g*1.35,h=-.8+g*1.15}else if(m<.5){const g=m/.5;c=-.2-g*1.5,l=-g*.7,h=-g*.5}else{const g=(m-.5)/.5;c=-1.7+g*2.1,l=-.7+g*.8,h=-.5+g*.8}}else if(this.dodgeTime>0)h=.2,c=.1;else{const v=Math.sin(e*1.5)*.012;c=-.05+v,l=.06,h=-.04,d=.03-v,u=-.05,f=.02}r.rotation.x=ii(r.rotation.x,c,14,t),r.rotation.y=ii(r.rotation.y,l,14,t),r.rotation.z=ii(r.rotation.z,h,14,t),o.rotation.x=ii(o.rotation.x,d,12,t),o.rotation.y=ii(o.rotation.y,u,12,t),o.rotation.z=ii(o.rotation.z,f,12,t);const p=this.blocking?new rn(-.2,.2,-1.35):this.vmSwordBase;if(this.vmSword.rotation.x=ii(this.vmSword.rotation.x,p.x,12,t),this.vmSword.rotation.y=ii(this.vmSword.rotation.y,p.y,12,t),this.vmSword.rotation.z=ii(this.vmSword.rotation.z,p.z,12,t),this.vmTorch.visible&&(this.vmTorchLight.intensity=3.5+Math.random()*1.5),this.bowMode&&this.drawing){const v=Math.min(1,this.drawTime/.8);this.vmBowString.position.z=-v*.14,this.vmArrow.position.z=-.56+v*.06}}update(t,e,i){if(this.game.isPaused||this.game.dialogueOpen){this.updateCamera(t),this.updateViewmodel(t,i);return}const s=(this.game.settings.sensitivity||1)*.0022;this.yaw-=e.lookDX*s,this.pitch-=e.lookDY*s,this.pitch=ye(this.pitch,-1.35,1.2),this.invulnerable=Math.max(0,this.invulnerable-t),this.staminaDelay=Math.max(0,this.staminaDelay-t),this.shake=Math.max(0,this.shake-t*2.5),this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&(this.combo=0),this.staminaDelay<=0&&(this.stamina=Math.min(this.maxStamina,this.stamina+(this.crouched?22:16)*t)),this.blocking&&(this.stamina=Math.max(0,this.stamina-3.5*t),this.stamina<=0&&(this.blocking=!1,this.game.ui.toast("Nefesin tükendi, savunman düştü.","warn"))),this.bleed>0&&(this.bleed=Math.max(0,this.bleed-t*.55),this.health=Math.max(.5,this.health-this.bleed*t),this.health<=.6&&this.game.onPlayerDeath());const a=this.mounted?8.4:this.crouched?1.9:3.7,r=e.sprint&&!this.crouched&&!this.mounted&&this.stamina>8&&e.moveMag>.1,o=a*(r?1.65:1)*(this.game.inventoryWeight()>this.game.weightLimit?.62:1);r&&(this.stamina=Math.max(0,this.stamina-13*t),this.staminaDelay=.8);let c=e.moveX,l=e.moveZ;const h=Math.hypot(c,l);h>1&&(c/=h,l/=h);const d=Math.sin(this.yaw),u=Math.cos(this.yaw),f=-d,p=-u,v=u,m=-d,g=(v*c-f*l)*o,x=(m*c-p*l)*o,w=this.mounted?4:12;this.velocity.x=ii(this.velocity.x,g,w,t),this.velocity.z=ii(this.velocity.z,x,w,t),this.dodgeTime>0&&(this.dodgeTime-=t,this.velocity.x+=this.dodgeDir.x*8*t*4,this.velocity.z+=this.dodgeDir.z*8*t*4);const _=this.position.x+this.velocity.x*t,T=this.position.z+this.velocity.z*t,R=this.game.world;R.collides(_,T,this.radius)?R.collides(_,this.position.z,this.radius)?R.collides(this.position.x,T,this.radius)?(this.velocity.x*=.1,this.velocity.z*=.1):(this.position.z=T,this.velocity.x*=.2):(this.position.x=_,this.velocity.z*=.2):(this.position.x=_,this.position.z=T),this.position.y=xt(this.position.x,this.position.z),Math.hypot(this.velocity.x,this.velocity.z)>1.2&&(this.stepTimer-=t*(r?1.8:this.mounted?2.6:1),this.stepTimer<=0&&(this.stepTimer=.48,this.game.audio?.footstep(this.mounted,this.crouched))),this.attackTimer>0&&(this.attackTimer-=t,!this.attackDidHit&&this.attackTimer<=(this.attackType==="heavy"?.34:.2)&&(this.attackDidHit=!0,this.game.playerAttack(this.attackType)),this.attackTimer<=0&&(this.attackType=null,this.attackDidHit=!1)),this.drawing&&(this.drawTime=Math.min(1.2,this.drawTime+t)),this.blocking?this.blockTimer+=t:this.blockTimer=0,this.updateCamera(t),this.updateViewmodel(t,i),this.aimFov=ii(this.aimFov,this.bowMode&&this.drawing?58:68,8,t),Math.abs(this.camera.fov-this.aimFov)>.05&&(this.camera.fov=this.aimFov,this.camera.updateProjectionMatrix())}lightAttack(){if(!(this.game.dialogueOpen||this.game.isPaused||this.mounted)){if(this.bowMode){this.startDraw();return}if(this.attackTimer>0||this.stamina<10){this.stamina<10&&this.game.ui.toast("Nefesin yetmiyor.","warn");return}this.attackTimer=.42,this.attackType="light",this.attackDidHit=!1,this.stamina-=10,this.staminaDelay=.55,this.combo=(this.combo+1)%3,this.comboTimer=1.2,this.game.audio?.whoosh(.25,.7)}}heavyAttack(){if(!(this.game.dialogueOpen||this.game.isPaused||this.mounted||this.bowMode)){if(this.attackTimer>0||this.stamina<22){this.stamina<22&&this.game.ui.toast("Ağır vuruş için nefesin yetmiyor.","warn");return}this.attackTimer=.7,this.attackType="heavy",this.attackDidHit=!1,this.stamina-=22,this.staminaDelay=.8,this.game.audio?.whoosh(.4,.5)}}startBlock(){this.bowMode||this.mounted||(this.blocking=!0,this.blockTimer=0)}stopBlock(){this.blocking=!1}dodge(){if(this.game.dialogueOpen||this.game.isPaused||this.mounted||this.stamina<16||this.dodgeTime>0)return;this.stamina-=16,this.staminaDelay=.7,this.dodgeTime=.3,this.invulnerable=.36;const t=this.yaw,e=this.game.input;let i=-Math.sin(t)*-e.moveZ+Math.cos(t)*e.moveX,s=-Math.cos(t)*-e.moveZ-Math.sin(t)*e.moveX;Math.hypot(i,s)<.1&&(i=Math.sin(t),s=Math.cos(t));const a=Math.hypot(i,s);this.dodgeDir.set(i/a,0,s/a),this.game.audio?.whoosh(.2,1.5)}toggleCrouch(){this.mounted||(this.crouched=!this.crouched,this.game.ui.setCrouch(this.crouched))}toggleTorch(){if(!this.game.hasItem("mesale")&&!this.torchOn){this.game.ui.toast("Elinde meşale yok.","warn");return}this.torchOn=!this.torchOn,this.torchOn&&(this.game.removeItem("mesale",1,!0),this.game.hasItem("mesale")===!1&&(this.torchOn=!0)),this.game.audio?.torch()}toggleBow(){this.bowMode=!this.bowMode,this.bowMode&&(this.torchOn=!1,this.blocking=!1,this.game.ui.toast("Yay kuşandın. Basılı tut, çek ve bırak.","info")),this.game.ui.setWeaponMode(this.bowMode?"bow":"melee")}startDraw(){if(this.bowMode){if(!this.game.hasItem("ok")){this.game.ui.toast("Okun kalmadı.","warn");return}this.drawing=!0,this.drawTime=0,this.staminaDelay=.4}}releaseDraw(){if(!this.drawing)return;const t=ye(this.drawTime/.8,.2,1);this.drawing=!1,this.drawTime=0,this.stamina=Math.max(0,this.stamina-6),this.game.playerShoot(t)}takeDamage(t,e){if(this.invulnerable>0||this.game.godMode)return;let i=t,s=!1;if(this.blocking){const o=e?.pos?e.pos.x-this.position.x:0,c=e?.pos?e.pos.z-this.position.z:0,l=-Math.sin(this.yaw),h=-Math.cos(this.yaw),d=Math.hypot(o,c)||1;if(o/d*l+c/d*h>-.1){if(s=!0,this.blockTimer<.3&&this.stamina>8){i=0,this.stamina=Math.max(0,this.stamina-8),e&&e.stagger!==void 0&&(e.stagger=1.1),this.game.ui.toast("Mükemmel savuşturma!","good"),this.game.audio?.parry(),this.game.camShake(.12);return}i*=.25,this.stamina=Math.max(0,this.stamina-12),this.game.audio?.block()}}const r=Se[this.equipped.armor]?.defense||0;i=Math.max(1,i-r*.55),this.health-=i,i>13&&!s&&(this.bleed=Math.min(6,this.bleed+1.2)),this.shake=Math.min(.5,.18+i*.012),this.game.ui.damageFlash(i,s),this.game.audio?.hurt(),this.health<=0&&(this.health=0,this.game.onPlayerDeath())}heal(t){this.health=Math.min(this.maxHealth,this.health+t)}staminaCost(t){this.stamina=Math.max(0,this.stamina-t),this.staminaDelay=.5}}function he(n,t,e,i,s){const a=new Q(new vr(n,t,e,2,Math.min(i,n*.24,t*.24,e*.24)),s);return a.castShadow=!0,a.receiveShadow=!0,a}function Ke(n,t,e=1,i=1,s=1){const a=new Q(new Ti(n,12,10),t);return a.scale.set(e,i,s),a.castShadow=!0,a.receiveShadow=!0,a}function pe(n,t=null,e=.9,i=0){return new ke({color:n,map:t,roughness:e,metalness:i})}function ry(n=0){const t=M.skin.clone();return t.color.setHSL(.055+n*.01,.32-n*.03,.42+n*.08),t}function oy(n,t=1){const e=new lt,i=new Q(new Me(.045*t,.82*t,.012*t),M.metal);i.position.y=-.52*t,i.castShadow=!0,e.add(i);const s=new Q(new Pe(.028*t,.12*t,4),M.metal);s.rotation.x=Math.PI,s.position.y=-.98*t,e.add(s);const a=new Q(new Me(.24*t,.035*t,.035*t),M.ironDark);a.position.y=-.09*t,a.castShadow=!0,e.add(a);const r=new Q(new we(.022*t,.025*t,.22*t,6),M.leatherDark);r.position.y=.035*t,e.add(r);const o=Ke(.045*t,M.gold);return o.position.y=.16*t,e.add(o),n.add(e),e}function ly(n,t=1){const e=new lt,i=new Q(new we(.028*t,.032*t,.95*t,6),M.woodDark);i.position.y=-.36*t,i.castShadow=!0,e.add(i);const s=new Q(new Me(.32*t,.2*t,.035*t),M.ironDark);s.position.set(.12*t,-.78*t,0),s.rotation.z=.18,s.castShadow=!0,e.add(s);const a=new Q(new Pe(.04*t,.24*t,5),M.metal);return a.rotation.z=-Math.PI/2,a.position.set(.32*t,-.76*t,0),e.add(a),n.add(e),e}function cy(n,t=1){const e=new lt,i=new Q(new we(.025*t,.03*t,2.2*t,6),M.wood);i.position.y=-.75*t,i.castShadow=!0,e.add(i);const s=new Q(new Pe(.055*t,.28*t,4),M.metal);return s.position.y=-1.96*t,e.add(s),n.add(e),e}function hy(n,t=1){const e=new lt,i=new fs([new P(0,.55,0),new P(.22,.2,0),new P(.3,-.1,0),new P(.18,-.5,0),new P(0,-.7,0)]),s=new Q(new ms(i,12,.022*t,5,!1),M.woodDark);s.castShadow=!0,e.add(s);const a=new hl(new De().setFromPoints([new P(0,.55,0),new P(0,-.7,0)]),new or({color:14209208}));return e.add(a),n.add(e),e}function dy(n,t=3099243){const e=new lt,i=new Qs;i.moveTo(-.24,.34),i.lineTo(.24,.34),i.lineTo(.22,-.1),i.quadraticCurveTo(.1,-.32,0,-.42),i.quadraticCurveTo(-.1,-.32,-.22,-.1),i.closePath();const s=new pl(i,{depth:.05,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1}),a=new Q(s,pe(t,null,.85));a.castShadow=!0,e.add(a);const r=Ke(.07,M.metal,1,1,.5);r.position.z=.08,e.add(r);const o=new Q(s.clone(),M.ironDark);return o.scale.set(1.03,1.03,.6),o.position.z=-.03,e.add(o),n.add(e),e}function uy(n){const t=new lt,e=Ke(.18,M.wood,1,1.35,.45);e.position.set(0,-.35,.02),t.add(e);const i=new Q(new Me(.05,.55,.03),M.woodDark);return i.position.y=.15,t.add(i),t.rotation.z=.4,t.position.set(-.18,-.1,.08),n.add(t),t}function Jo(n,t,e=!1){const i=document.createElement("canvas");i.width=512,i.height=128;const s=i.getContext("2d");s.clearRect(0,0,512,128),s.textAlign="center",s.font="600 42px Georgia, serif",s.fillStyle="rgba(0,0,0,0.55)",s.fillText(n,258,55),s.fillStyle=e?"#e8b0a0":"#eadfc4",s.fillText(n,256,52),s.font="italic 24px Georgia, serif",s.fillStyle="rgba(220,200,160,0.75)",s.fillText(t,256,88);const a=new $s(i);a.colorSpace=ti;const r=new sn(new bn({map:a,transparent:!0,depthWrite:!1,depthTest:!0}));return r.scale.set(2.2,.55,1),r}function fy(){const n=document.createElement("canvas");n.width=256,n.height=32;const t=new $s(n);t.colorSpace=ti;const e=new sn(new bn({map:t,transparent:!0,depthWrite:!1,depthTest:!1}));e.scale.set(1.4,.17,1),e.visible=!1;const i=s=>{const a=n.getContext("2d");a.clearRect(0,0,256,32),a.fillStyle="rgba(10,8,6,0.8)",a.fillRect(0,0,256,32),a.fillStyle="#3a1b18",a.fillRect(4,4,248,24),a.fillStyle=s>.5?"#8a2a22":s>.25?"#9d3a20":"#b8482a",a.fillRect(4,4,248*ye(s,0,1),24),a.strokeStyle="rgba(220,200,160,0.7)",a.lineWidth=2,a.strokeRect(2,2,252,28),t.needsUpdate=!0};return i(1),{sprite:e,draw:i}}function py(n={}){const t=new lt,e={},i=n.gender==="f",s=n.build||1,a=ry(n.tone||0),r=n.hair==="grey"?10130312:n.hair==="blond"?10189383:n.hair==="brown"?4862756:2365970,o=pe(r,null,.9),c=n.tunic??n.dress??7166527,l=pe(c,M.cloth.map,.92),h=pe(n.pants??4866099,M.cloth.map,.95),d=M.leatherDark,u=M.leatherDark,f=new lt;f.position.y=.92,t.add(f);const p=new lt;p.position.y=.38,f.add(p);const v=he(.42*s,.62,.27*s,.09,l);if(v.position.y=.27,p.add(v),n.belly){const A=Ke(.24,l,1,.9,.75);A.position.set(0,.12,.06),p.add(A)}const m=new Q(new we(.22*s,.31*s,.5,9,1,!0),l);m.position.y=-.18,m.castShadow=!0,p.add(m);const g=new Q(new we(.225*s,.235*s,.09,10),u);g.position.y=.02,g.castShadow=!0,p.add(g);const x=new Q(new Me(.09,.08,.02),M.gold);x.position.set(0,.02,.235),p.add(x);const w=he(.15,.16,.08,.03,M.leather);w.position.set(.2,-.12,.1),p.add(w);for(const A of[-1,1]){const k=Ke(.105*s,l,1.1,.9,1);k.position.set(A*.235*s,.53,0),p.add(k)}const _=new Q(new we(.06,.075,.11,8),a);_.position.y=.62,p.add(_);const T=new lt;T.position.y=.79,p.add(T),e.head=T;const R=Ke(.135,a,.9,1.05,.92);R.position.y=.02,T.add(R);const y=he(.15,.1,.14,.04,a);y.position.set(0,-.09,.02),T.add(y);const b=new Q(new Pe(.025,.07,5),a);b.rotation.x=Math.PI/2,b.position.set(0,-.01,.135),T.add(b);for(const A of[-1,1]){const k=Ke(.016,M.eyes,1,1,.6);k.position.set(A*.048,.025,.122),T.add(k);const N=new Q(new Me(.055,.012,.02),o);N.position.set(A*.05,.058,.128),N.rotation.z=A*.08,T.add(N);const F=Ke(.03,a,.6,1,.8);F.position.set(A*.125,0,0),T.add(F)}if(n.hair!=="bald"){const A=new Q(new Ti(.142,12,8,0,Math.PI*2,0,Math.PI*.55),o);if(A.position.y=.035,A.castShadow=!0,T.add(A),i){const k=he(.24,.3,.1,.04,o);k.position.set(0,-.08,-.09),T.add(k);for(const N of[-1,1]){const F=he(.05,.26,.1,.02,o);F.position.set(N*.12,-.08,-.02),T.add(F)}}}if(n.beard==="full"||n.beard==="scruffy"||n.beard==="goatee"){const A=new Q(new Pe(n.beard==="goatee"?.05:.1,n.beard==="full"?.2:.13,7),o);if(A.rotation.x=Math.PI,A.position.set(0,n.beard==="goatee"?-.15:-.14,.075),A.castShadow=!0,T.add(A),n.beard!=="goatee"){const k=new Q(new Me(.1,.025,.03),o);k.position.set(0,-.06,.135),T.add(k)}}else if(n.beard==="mustache"){const A=new Q(new Me(.1,.025,.03),o);A.position.set(0,-.06,.135),T.add(A)}if(n.hat==="straw"){const A=new Q(new we(.31,.33,.025,14),M.thatch);A.position.y=.14,A.castShadow=!0,T.add(A);const k=new Q(new we(.14,.17,.16,10),M.thatch);k.position.y=.22,k.castShadow=!0,T.add(k)}else if(n.hat==="fur"){const A=new Q(new we(.18,.19,.16,12),pe(3878692,M.leather.map,1));A.position.y=.14,A.castShadow=!0,T.add(A)}else if(n.hat==="noble"){const A=new Q(new we(.2,.2,.05,12),pe(2761248,M.leather.map,.85));A.position.y=.13,T.add(A);const k=new Q(new we(.12,.15,.13,10),pe(2761248,M.leather.map,.85));k.position.y=.2,T.add(k);const N=new Q(new Be(.05,.3),pe(13214812,null,.8));N.position.set(.13,.22,0),N.rotation.z=-.5,T.add(N)}else if(n.helmet==="kettle"){const A=new Q(new Ti(.16,12,8,0,Math.PI*2,0,Math.PI*.55),M.ironDark);A.position.y=.06,A.castShadow=!0,T.add(A);const k=new Q(new we(.24,.25,.03,12),M.ironDark);k.position.y=.05,T.add(k);const N=new Q(new Me(.04,.14,.03),M.ironDark);N.position.set(0,-.03,.145),T.add(N)}else if(n.hood){const A=new Q(new Ti(.19,10,8,0,Math.PI*2,0,Math.PI*.72),pe(n.hood,M.cloth.map,.95));A.position.y=.03,A.castShadow=!0,T.add(A)}if(n.scarf){const A=new Q(new we(.15,.17,.1,10,1,!0),pe(n.scarf,M.cloth.map,.95));A.position.y=-.07,T.add(A)}if(n.cross){const A=new Q(new Me(.025,.13,.02),M.gold);A.position.set(0,.27,.14),p.add(A);const k=new Q(new Me(.08,.025,.02),M.gold);k.position.set(0,.3,.14),p.add(k)}const L=n.robe?pe(n.robe,M.cloth.map,.95):l;for(const A of[-1,1]){const k=new lt;k.position.set(A*.27*s,.52,0),p.add(k);const N=he(.115,.34,.125,.04,L);N.position.y=-.17,k.add(N);const F=new lt;F.position.y=-.34,k.add(F);const D=he(.1,.32,.11,.035,a);D.position.y=-.16,F.add(D);const O=new Q(new we(.065,.075,.08,8),L);O.position.y=-.02,F.add(O);const W=he(.085,.11,.09,.03,a);W.position.y=-.37,F.add(W),A===-1?(e.leftArm=k,e.leftFore=F,e.leftHand=W):(e.rightArm=k,e.rightFore=F,e.rightHand=W)}for(const A of[-1,1]){const k=new lt;k.position.set(A*.115*s,.92,0),t.add(k);const N=he(.15,.4,.16,.045,h);N.position.y=-.2,k.add(N);const F=new lt;F.position.y=-.42,k.add(F);const D=he(.13,.38,.14,.04,h);D.position.y=-.19,F.add(D);const O=he(.15,.2,.25,.04,d);O.position.set(0,-.4,.04),F.add(O),A===-1?e.leftLeg=k:e.rightLeg=k}if(n.apron){const A=new Q(new Be(.34,.55),pe(n.apron,M.cloth.map,.95));A.position.set(0,.88,.155),t.add(A)}if(n.cloak){const A=new Q(new Be(.62,1.05,1,3),pe(n.cloak,M.cloth.map,.96));A.position.set(0,1.1,-.18),A.rotation.x=-.12,A.castShadow=!0,t.add(A)}if(n.fur){const A=new Q(new we(.3,.36,.22,10,1,!0),pe(3944485,M.leather.map,1));A.position.y=1.45,A.castShadow=!0,t.add(A)}if(n.armor==="guard"||n.armor==="rusty"||n.armor==="bandit"){const A=n.armor==="bandit"?pe(3813414,M.leather.map,.9):M.chain,k=he(.44*s,.55,.29*s,.08,A);if(k.position.y=1.29,t.add(k),n.armor==="guard"){const N=new Q(new Be(.3,.58),pe(n.tabard||3099243,M.cloth.map,.9));N.position.set(0,1.2,.155),t.add(N);const F=new Q(new Me(.08,.16,.01),M.gold);F.position.set(0,1.25,.17),t.add(F);for(const D of[-1,1]){const O=he(.18,.14,.24,.05,M.ironDark);O.position.set(D*.27,1.5,0),t.add(O)}}else if(n.armor==="rusty"){for(const F of[-1,1]){const D=he(.17,.15,.22,.05,M.ironDark);D.position.set(F*.27,1.5,0),t.add(D)}const N=new Q(new Me(.1,.06,.01),M.metal);N.position.set(-.08,1.34,.16),N.rotation.z=.3,t.add(N)}else if(n.armor==="bandit"){const N=new Q(new Me(.08,.55,.02),M.leatherDark);N.position.set(.08,1.3,.155),N.rotation.z=-.35,t.add(N)}}if(n.soot){const A=new Q(new Be(.14,.1),pe(1709586,null,1));A.position.set(.05,1.66,.125),A.rotation.z=.3,t.add(A)}if(n.dirt){const A=new Q(new Be(.16,.12),pe(4864811,null,1));A.position.set(-.04,1.64,.125),A.rotation.z=-.2,t.add(A)}if(n.scar){const A=new Q(new Be(.02,.11),pe(9067082,null,1));A.position.set(.05,1.78,.128),A.rotation.z=.4,t.add(A)}if(n.sword&&oy(e.rightHand,.92),n.axe&&ly(e.rightHand,1.05),n.spear&&cy(e.rightHand,1),n.bow&&hy(e.leftHand,1),n.shield){const A=dy(e.leftFore,n.tabard||3099243);A.position.set(-.12,-.16,.03),A.rotation.y=Math.PI/2,A.rotation.z=.2}if(n.lute){const A=uy(p);e.lute=A}if(n.purse){const A=he(.13,.16,.08,.03,M.leather);A.position.set(-.21,1,.09),t.add(A)}return t.scale.setScalar(.98*s),e.torso=p,e.hips=f,e.root=t,{root:t,rig:e}}class $c{constructor(t,e){this.game=t,this.def=e,this.id=e.id,this.name=e.name,this.title=e.title,this.faction=e.faction,this.isEnemy=!!e.enemy,this.isGuard=e.faction==="guard",this.health=e.health||100,this.maxHealth=this.health,this.damage=e.damage||8,this.speed=e.speed||.9,this.aggroRange=e.aggro||14,this.home=e.home||[0,0],this.root=new lt;const i=py(e.style);this.model=i.root,this.rig=i.rig,this.root.add(this.model),this.root.userData.entity=this,this.pos=new P(e.home[0],xt(e.home[0],e.home[1]),e.home[1]),this.root.position.copy(this.pos),this.baseY=this.pos.y,this.phase=Math.random()*10,this.state="idle",this.hostile=!1,this.aggroed=!1,this.dead=!1,this.deathT=0,this.stagger=0,this.attackCd=Xt(.5,1.5),this.windup=0,this.hitFlash=0,this.captive=!!e.captive,this.freed=!1,this.patrolIndex=0,this.waitTimer=0,this.talkTimer=0,this.lastTarget=new P().copy(this.pos),this.nameSprite=Jo(e.name,e.title,this.isEnemy),this.nameSprite.position.y=2.3,this.root.add(this.nameSprite),this.healthBar=fy(),this.healthBar.sprite.position.y=2.25,this.root.add(this.healthBar.sprite),this.loot=null,this.archerCd=1,t.scene.add(this.root),t.entities.push(this)}targetForHour(t){const e=this.def;if(this.captive&&!this.freed)return this.home;if(e.patrol&&e.patrol.length)return e.patrol[this.patrolIndex%e.patrol.length];if(!e.schedule||!e.schedule.length)return this.home;let i=e.schedule.find(s=>t>=s.from&&t<s.to);return i||(i=e.schedule[e.schedule.length-1]),e[i.at]||this.home}faceTowards(t,e,i,s=6){const a=Math.atan2(t-this.pos.x,e-this.pos.z);this.root.rotation.y=gl(this.root.rotation.y,a,s,i)}moveToward(t,e,i,s=this.speed){const a=t-this.pos.x,r=e-this.pos.z,o=Math.hypot(a,r);if(o<.55)return!1;const c=Math.min(s*i,o),l=this.pos.x+a/o*c,h=this.pos.z+r/o*c,d=this.game.world;if(!d.collides(l,h,.32))this.pos.x=l,this.pos.z=h;else if(!d.collides(l,this.pos.z,.32))this.pos.x=l;else if(!d.collides(this.pos.x,h,.32))this.pos.z=h;else return!1;return this.pos.y=xt(this.pos.x,this.pos.z),this.faceTowards(t,e,i,8),!0}animateWalk(t,e,i=1){const s=this.rig;this.phase+=e*(t?4.8*i:1.3);const a=t?Math.sin(this.phase)*.5:Math.sin(this.phase)*.02;s.leftLeg&&(s.leftLeg.rotation.x=a),s.rightLeg&&(s.rightLeg.rotation.x=-a),s.leftArm&&(s.leftArm.rotation.x=-a*.75+(s.leftArm.userData.baseX||0)),s.rightArm&&(s.rightArm.rotation.x=a*.75+(s.rightArm.userData.baseX||0)),s.head&&(s.head.rotation.z=t?Math.sin(this.phase*2)*.02:Math.sin(this.phase*.7)*.01);const r=t?Math.abs(Math.sin(this.phase*2))*.025:Math.sin(this.phase*.7)*.006;this.root.position.y=this.baseY+r}lookAtPlayer(t,e){const i=t.x-this.pos.x,s=t.z-this.pos.z;Math.hypot(i,s)<4.5&&!this.isEnemy&&this.faceTowards(t.x,t.z,e,3)}update(t,e,i,s){if(this.dead){this.deathT+=t;const d=Math.min(1,this.deathT/.7);this.model.rotation.z=d*Math.PI*.48,this.root.position.y=this.baseY-d*.55,this.nameSprite.visible=!1,this.healthBar.sprite.visible=!1;return}this.hitFlash=Math.max(0,this.hitFlash-t),this.stagger=Math.max(0,this.stagger-t);const a=this.pos.distanceTo(s);if(this.nameSprite.visible=a<22&&!this.isEnemy&&!this.captive,this.isEnemy){this.nameSprite.visible=!1;const d=this.hostile||this.aggroed||this.health<this.maxHealth;this.healthBar.sprite.visible=d&&a<26}if(this.isEnemy){this.updateEnemy(t,e,s,a);return}if(this.isGuard&&this.game.crime.wanted>0&&this.game.crime.bounty>0&&a<12&&(this.hostile=!0,this.aggroed=!0),this.hostile){this.updateEnemy(t,e,s,a);return}if(this.captive&&!this.freed){this.animateWalk(!1,t),this.lookAtPlayer(s,t);return}this.lookAtPlayer(s,t);let r=this.targetForHour(i);this.def.patrol&&this.def.patrol.length&&(r=this.def.patrol[this.patrolIndex%this.def.patrol.length],Math.hypot(this.pos.x-r[0],this.pos.z-r[1])<1.2&&(this.waitTimer+=t,this.waitTimer>2.5&&(this.waitTimer=0,this.patrolIndex++)));const o=r[0]-this.pos.x,c=r[1]-this.pos.z,h=Math.hypot(o,c)>.6&&this.stagger<=0;h&&this.moveToward(r[0],r[1],t),this.animateWalk(h,t,this.speed)}updateEnemy(t,e,i,s){if(this.attackCd=Math.max(0,this.attackCd-t),this.archerCd=Math.max(0,this.archerCd-t),this.stagger>0){this.animateWalk(!1,t);return}if(s<this.aggroRange&&(this.aggroed=!0,this.hostile=!0),!this.aggroed){this.animateWalk(!1,t);return}if(s>36){this.aggroed=!1,this.hostile=!1,this.windup=0;return}if(this.faceTowards(i.x,i.z,t,5),this.def.archer){if(s<5){const a=this.pos.x-i.x,r=this.pos.z-i.z,o=Math.hypot(a,r)||1,c=this.pos.x+a/o*t*2.2,l=this.pos.z+r/o*t*2.2;this.game.world.collides(c,l,.3)||(this.pos.x=c,this.pos.z=l,this.pos.y=xt(c,l))}this.archerCd<=0&&s<24&&(this.archerCd=2.2,this.rig.rightArm.rotation.x=-1.5,this.game.enemyShoot(this,i),setTimeout(()=>{this.dead||(this.rig.rightArm.rotation.x=0)},300)),this.animateWalk(s<5,t,.6);return}if(this.windup>0){this.windup-=t;const a=1-this.windup/.55;this.rig.rightArm.rotation.x=-1.2-a*1.1,this.windup<=0&&(this.rig.rightArm.rotation.x=.55,s<2.7&&!this.game.player.invulnerable?this.game.player.takeDamage(this.damage,this):this.game.audio?.whoosh(.2,.5),this.attackCd=Xt(1.2,1.9),setTimeout(()=>{this.dead||(this.rig.rightArm.rotation.x=0)},220));return}s>1.9?(this.moveToward(i.x,i.z,t,this.speed*1.15),this.animateWalk(!0,t,this.speed)):(this.animateWalk(!1,t),this.attackCd<=0&&(this.windup=.55,this.game.audio?.enemyTelegraph()))}takeDamage(t,e="player"){if(!this.dead){if(this.health-=t,this.hitFlash=.25,this.stagger=.3,this.aggroed=!0,this.hostile=!0,this.healthBar.draw(this.health/this.maxHealth),this.healthBar.sprite.visible=!0,this.game.spawnBlood(this.pos.clone().add(new P(0,1.3,0)),12),this.game.audio?.fleshHit(),this.health<=0)this.die();else if(e==="player"){const i=this.pos.x-this.game.player.position.x,s=this.pos.z-this.game.player.position.z,a=Math.hypot(i,s)||1,r=this.pos.x+i/a*.35,o=this.pos.z+s/a*.35;this.game.world.collides(r,o,.32)||(this.pos.x=r,this.pos.z=o)}}}die(){this.dead=!0,this.hostile=!1,this.healthBar.sprite.visible=!1,this.game.onEntityDeath(this)}getInteractData(){return this.dead?{type:"corpse",label:"Cesedi yağmala",id:"corpse_"+this.id,entity:this}:this.captive&&!this.freed?{type:"captive",label:"Elif ile konuş",id:"elif_captive",entity:this}:this.isEnemy||this.hostile?null:{type:"npc",label:this.name+" ile konuş",id:"npc_"+this.id,entity:this}}setFreed(){this.freed=!0,this.captive=!1,this.def.schedule=[{from:0,to:24,at:"home"}],this.home=[-21,128],this.name="Elif",this.def.name="Elif",this.nameSprite.visible=!1;const t=this.nameSprite;this.root.remove(t),this.nameSprite=Jo("Elif","İsmail’in Kızı"),this.nameSprite.position.y=2.3,this.root.add(this.nameSprite)}}class my{constructor(t,e=yv){this.game=t,this.def=e,this.id=e.id,this.name=e.name,this.root=new lt,this.build(),this.root.userData.entity=this,this.pos=new P(e.home[0],xt(e.home[0],e.home[1]),e.home[1]),this.root.position.copy(this.pos),this.root.rotation.y=1.2,this.home=e.home,this.phase=Math.random()*10,this.mounted=!1,this.wanderTimer=0,this.target=new P().copy(this.pos),this.nameSprite=Jo(e.name,e.title),this.nameSprite.position.y=2.6,this.root.add(this.nameSprite),t.scene.add(this.root),t.entities.push(this)}build(){const t=this.root,e=pe(5913382,M.leather.map,.92),i=pe(4139290,M.leather.map,.94),s=he(.72,.72,1.75,.2,e);s.position.y=1.32,t.add(s);const a=Ke(.42,e,1,1.1,.85);a.position.set(0,1.38,.68),t.add(a);const r=Ke(.4,e,1,1,.9);r.position.set(0,1.32,-.82),t.add(r);const o=new lt;o.position.set(0,1.6,.8),o.rotation.x=-.55,t.add(o);const c=he(.3,.72,.42,.12,e);c.position.y=.25,o.add(c);const l=new lt;l.position.set(0,.62,.12),o.add(l);const h=he(.24,.28,.52,.1,e);h.position.z=.15,l.add(h);const d=he(.18,.18,.3,.08,i);d.position.set(0,-.05,.42),l.add(d);for(const _ of[-1,1]){const T=new Q(new Pe(.05,.16,5),e);T.position.set(_*.09,.2,-.02),T.rotation.z=_*.2,l.add(T);const R=Ke(.022,M.eyes,1,1,.5);R.position.set(_*.12,.04,.12),l.add(R)}const u=new Q(new Me(.06,.7,.16),i);u.position.set(0,.35,-.05),o.add(u);const f=new Q(new Me(.12,.18,.05),i);f.position.set(0,.2,.18),l.add(f);const p=new Q(new Me(.85,.08,.9),M.clothRed);p.position.set(0,1.71,.1),t.add(p);const v=he(.55,.16,.6,.08,M.leather);v.position.set(0,1.8,.1),t.add(v);const m=new Q(new we(.05,.06,.18,6),M.leatherDark);m.position.set(0,1.92,.32),t.add(m);for(const _ of[-1,1]){const T=new Q(new Me(.03,.55,.04),M.leatherDark);T.position.set(_*.4,1.5,.1),t.add(T);const R=new Q(new js(.07,.015,5,8),M.ironDark);R.position.set(_*.4,1.2,.1),R.rotation.y=Math.PI/2,t.add(R)}this.legs=[];for(const[_,T]of[[-.28,.62],[.28,.62],[-.28,-.7],[.28,-.7]]){const R=new lt;R.position.set(_,1.05,T),t.add(R);const y=he(.16,.55,.18,.05,e);y.position.y=-.27,R.add(y);const b=new lt;b.position.y=-.55,R.add(b);const L=he(.12,.48,.13,.04,i);L.position.y=-.24,b.add(L);const A=he(.14,.12,.18,.03,pe(1906708,null,.8));A.position.set(0,-.48,.02),b.add(A),this.legs.push(R)}const g=new lt;g.position.set(0,1.5,-.95),g.rotation.x=.5,t.add(g);const x=new Q(new we(.05,.1,.8,6),i);x.position.y=-.35,g.add(x),this.tail=g;const w=new Q(new ms(new fs([new P(0,2.1,.7),new P(.25,1.9,1.2),new P(0,1.8,1.45)]),8,.015,4,!1),M.leatherDark);t.add(w)}update(t,e,i){if(this.phase+=t*1.2,this.tail.rotation.z=Math.sin(this.phase*1.4)*.22,this.mounted)return;if(this.wanderTimer-=t,this.wanderTimer<=0){this.wanderTimer=5+Math.random()*6;const o=Math.random()*Math.PI*2,c=Math.random()*4;this.target.set(this.home[0]+Math.cos(o)*c,0,this.home[1]+Math.sin(o)*c)}const s=this.target.x-this.pos.x,a=this.target.z-this.pos.z,r=Math.hypot(s,a);if(r>1){const o=Math.min(t*.8,r),c=this.pos.x+s/r*o,l=this.pos.z+a/r*o;if(!this.game.world.collides(c,l,.55)){this.pos.x=c,this.pos.z=l,this.pos.y=xt(c,l),this.root.rotation.y=gl(this.root.rotation.y,Math.atan2(s,a),3,t);const h=Math.sin(this.phase*4)*.25;this.legs.forEach((d,u)=>d.rotation.x=u%2?h:-h)}}this.root.position.copy(this.pos),this.nameSprite.visible=this.pos.distanceTo(i)<16}getInteractData(){return{type:"horse",label:"Karabatak’a bin",id:"horse",entity:this}}}class Pi{constructor(t,e,i,s,a={}){this.game=t,this.kind=e,this.id=e+"_"+Math.random().toString(36).slice(2,7),this.root=new lt,this.health=a.health||(e==="deer"?34:18),this.maxHealth=this.health,this.dead=!1,this.deathT=0,this.fleeing=!1,this.speed=e==="rabbit"?4.2:e==="deer"?3.6:.7,this.phase=Math.random()*10,this.pos=new P(i,xt(i,s),s),this.home=[i,s],this.target=new P().copy(this.pos),this.wanderTimer=Math.random()*4,this.build(e),this.root.position.copy(this.pos),t.scene.add(this.root),t.entities.push(this),this.name=e==="deer"?"Geyik":e==="rabbit"?"Tavşan":e==="cow"?"İnek":e==="sheep"?"Koyun":e==="dog"?"Çomar":"Tavuk"}build(t){const e=this.root;if(t==="deer"){const i=pe(7031856,M.leather.map,.95),s=pe(4863009,M.leather.map,.95),a=he(.55,.55,1.2,.18,i);a.position.y=1.05,e.add(a);const r=Ke(.3,i,1,1,.8);r.position.set(0,1.1,.5),e.add(r);const o=new lt;o.position.set(0,1.28,.55),o.rotation.x=-.45,e.add(o);const c=he(.22,.55,.3,.08,i);c.position.y=.2,o.add(c);const l=new lt;l.position.set(0,.5,.1),o.add(l);const h=he(.18,.2,.38,.07,i);h.position.z=.12,l.add(h);for(const u of[-1,1]){const f=new Q(new Pe(.055,.18,5),i);f.position.set(u*.11,.14,-.02),f.rotation.z=u*.5,l.add(f);const p=Ke(.02,M.eyes,1,1,.5);p.position.set(u*.09,.03,.12),l.add(p);const v=new lt,m=new Q(new we(.018,.025,.4,4),s);m.position.set(u*.06,.35,0),m.rotation.z=u*.3,v.add(m);for(let g=0;g<3;g++){const x=new Q(new we(.012,.018,.22,4),s);x.position.set(u*(.12+g*.05),.42+g*.08,0),x.rotation.z=u*(.8+g*.2),v.add(x)}l.add(v)}this.legs=[];for(const[u,f]of[[-.2,.4],[.2,.4],[-.2,-.42],[.2,-.42]]){const p=new lt;p.position.set(u,.85,f),e.add(p);const v=he(.1,.8,.11,.03,s);v.position.y=-.4,p.add(v),this.legs.push(p)}const d=new Q(new Pe(.07,.22,5),M.cloth);d.position.set(0,1.15,-.65),d.rotation.x=.4,e.add(d),this.loot=[{id:"geyik_eti",qty:2},{id:"kurt_postu",qty:1}]}else if(t==="rabbit"){const i=pe(9075298,M.leather.map,.95),s=Ke(.18,i,1,.9,1.3);s.position.y=.18,e.add(s);const a=Ke(.11,i,1,1,.9);a.position.set(0,.3,.18),e.add(a);for(const r of[-1,1]){const o=new Q(new Pe(.04,.24,5),i);o.position.set(r*.05,.46,.15),o.rotation.z=r*.15,e.add(o)}this.loot=[{id:"geyik_eti",qty:1}]}else if(t==="cow"){const i=pe(4863526,M.leather.map,.96),s=pe(12892580,M.leather.map,.96),a=he(.85,.9,1.7,.25,i);a.position.y=1.15,e.add(a);const r=Ke(.35,s,1.2,.7,.8);r.position.set(.25,1.3,.2),e.add(r);const o=he(.32,.4,.5,.1,i);o.position.set(0,1.25,1.05),e.add(o);const c=he(.25,.2,.2,.06,s);c.position.set(0,1.1,1.3),e.add(c),this.legs=[];for(const[l,h]of[[-.3,.55],[.3,.55],[-.3,-.55],[.3,-.55]]){const d=he(.17,.8,.18,.04,i);d.position.set(l,.4,h),e.add(d),this.legs.push(d)}this.loot=null}else if(t==="sheep"){const i=pe(13616818,M.cloth.map,1),s=Ke(.42,i,1,.8,1.3);s.position.y=.65,e.add(s);const a=he(.2,.24,.32,.06,pe(3813416,M.leather.map,.95));a.position.set(0,.72,.55),e.add(a),this.legs=[];for(const[r,o]of[[-.18,.25],[.18,.25],[-.18,-.25],[.18,-.25]]){const c=he(.08,.45,.08,.02,pe(2893086,null,.9));c.position.set(r,.23,o),e.add(c),this.legs.push(c)}this.loot=null}else if(t==="dog"){const i=pe(5916210,M.leather.map,.96),s=he(.3,.3,.7,.1,i);s.position.y=.42,e.add(s);const a=he(.22,.24,.3,.06,i);a.position.set(0,.55,.42),e.add(a);const r=new Q(new Pe(.05,.14,4),i);r.position.set(.08,.72,.36),e.add(r),this.legs=[];for(const[c,l]of[[-.1,.25],[.1,.25],[-.1,-.25],[.1,-.25]]){const h=he(.06,.35,.06,.02,i);h.position.set(c,.2,l),e.add(h),this.legs.push(h)}const o=new Q(new Pe(.04,.3,4),i);o.position.set(0,.52,-.4),o.rotation.x=-.6,e.add(o),this.loot=null}else{const i=Ke(.16,pe(13221283,M.cloth.map,1),1,.9,1.2);i.position.y=.22,e.add(i);const s=Ke(.09,pe(13616818,M.cloth.map,1),1,1,1);s.position.set(0,.38,.12),e.add(s);const a=new Q(new Pe(.03,.09,4),M.gold);a.rotation.x=Math.PI/2,a.position.set(0,.38,.2),e.add(a),this.loot=null}}update(t,e,i,s){if(this.dead){this.deathT+=t;const r=Math.min(1,this.deathT/.6);this.root.rotation.z=r*Math.PI*.5,this.root.position.y=this.pos.y-r*.3;return}this.phase+=t*1.5;const a=this.pos.distanceTo(s);if((this.kind==="deer"||this.kind==="rabbit")&&a<13&&(this.fleeing=!0),this.fleeing){const r=this.pos.x-s.x,o=this.pos.z-s.z,c=Math.hypot(r,o)||1,l=this.pos.x+r/c*this.speed*t,h=this.pos.z+o/c*this.speed*t;if(!this.game.world.collides(l,h,.3)){this.pos.x=l,this.pos.z=h,this.pos.y=xt(l,h),this.root.rotation.y=Math.atan2(r,o);const d=Math.sin(this.phase*9)*.55;this.legs?.forEach((u,f)=>u.rotation.x=f%2?d:-d)}a>28&&(this.fleeing=!1)}else{if(this.wanderTimer-=t,this.wanderTimer<=0){this.wanderTimer=3+Math.random()*6;const l=Math.random()*Math.PI*2,h=Math.random()*(this.kind==="deer"?8:4);this.target.set(this.home[0]+Math.cos(l)*h,0,this.home[1]+Math.sin(l)*h)}const r=this.target.x-this.pos.x,o=this.target.z-this.pos.z,c=Math.hypot(r,o);if(c>.7){const l=Math.min(t*this.speed*.35,c),h=this.pos.x+r/c*l,d=this.pos.z+o/c*l;if(!this.game.world.collides(h,d,.25)){this.pos.x=h,this.pos.z=d,this.pos.y=xt(h,d),this.root.rotation.y=gl(this.root.rotation.y,Math.atan2(r,o),3,t);const u=Math.sin(this.phase*5)*.3;this.legs?.forEach((f,p)=>f.rotation.x=p%2?u:-u)}}}this.root.position.copy(this.pos)}takeDamage(t){this.dead||(this.health-=t,this.fleeing=!0,this.game.spawnBlood(this.pos.clone().add(new P(0,this.kind==="deer"?1:.3,0)),8),this.game.audio?.fleshHit(),this.health<=0&&(this.dead=!0,this.game.onEntityDeath(this)))}getInteractData(){return!this.dead||!this.loot?null:{type:"corpse",label:this.name+" leşini yağmala",id:"corpse_"+this.id,entity:this}}}function gy(n,t){const e=[];for(const a of t)if(a.enemy){const r=new $c(n,a);r.hostile=!0,e.push(r)}else e.push(new $c(n,a));const i=new my(n),s=[];s.push(new Pi(n,"dog",-57,51)),s.push(new Pi(n,"cow",-12,122)),s.push(new Pi(n,"cow",-16,118)),s.push(new Pi(n,"sheep",-30,114)),s.push(new Pi(n,"sheep",-33,116)),s.push(new Pi(n,"sheep",-27,118)),s.push(new Pi(n,"chicken",-22,132)),s.push(new Pi(n,"chicken",-20,134)),s.push(new Pi(n,"chicken",-24,130));for(let a=0;a<7;a++)s.push(new Pi(n,"deer",-110+Xt(-30,30),-20+Xt(-30,30)));for(let a=0;a<8;a++)s.push(new Pi(n,"rabbit",-90+Xt(-40,40),20+Xt(-30,30)));return{npcs:e,horse:i,animals:s}}class vy{constructor(){this.ctx=null,this.master=null,this.musicBus=null,this.sfxBus=null,this.ambientBus=null,this.delay=null,this.enabled=!0,this.musicVolume=.55,this.sfxVolume=.8,this.musicTimer=2,this.birdTimer=4,this.cricketTimer=3,this.night=0,this.combat=!1,this.phrase=0,this.windGain=null,this.ready=!1}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.75,this.master.connect(this.ctx.destination),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=this.musicVolume*.35,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=this.sfxVolume,this.sfxBus.connect(this.master),this.ambientBus=this.ctx.createGain(),this.ambientBus.gain.value=.5,this.ambientBus.connect(this.master),this.delay=this.ctx.createDelay(2),this.delay.delayTime.value=.34;const e=this.ctx.createGain();e.gain.value=.28;const i=this.ctx.createGain();i.gain.value=.35,this.delay.connect(e),e.connect(this.delay),this.delay.connect(i),i.connect(this.musicBus),this.ready=!0,this.startWind(),this.startMusic(),this.ctx.state==="suspended"&&this.ctx.resume()}noiseBuffer(t=2){const e=Math.floor(this.ctx.sampleRate*t),i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=i.getChannelData(0);for(let a=0;a<e;a++)s[a]=Math.random()*2-1;return i}startWind(){const t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer(4),t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=380,e.Q.value=.6;const i=this.ctx.createGain();i.gain.value=.05,t.connect(e),e.connect(i),i.connect(this.ambientBus),t.start(),this.windGain=i,this.windFilter=e}startMusic(){this.musicTimer=1.2}tone(t,e,{type:i="sine",gain:s=.1,attack:a=.01,release:r=.2,slide:o=0,bus:c=this.sfxBus,when:l=0,detune:h=0}={}){if(!this.ctx)return;const d=this.ctx.currentTime+l,u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type=i,u.frequency.setValueAtTime(t,d),o&&u.frequency.exponentialRampToValueAtTime(Math.max(20,t+o),d+e),u.detune.value=h,f.gain.setValueAtTime(1e-4,d),f.gain.linearRampToValueAtTime(s,d+a),f.gain.exponentialRampToValueAtTime(1e-4,d+e+r),u.connect(f),f.connect(c),u.start(d),u.stop(d+e+r+.05)}noise(t,{gain:e=.1,freq:i=800,q:s=1,type:a="bandpass",slide:r=0,bus:o=this.sfxBus,when:c=0,attack:l=.005}={}){if(!this.ctx)return;const h=this.ctx.currentTime+c,d=this.ctx.createBufferSource();d.buffer=this.noiseBuffer(Math.max(.15,t+.1));const u=this.ctx.createBiquadFilter();u.type=a,u.frequency.setValueAtTime(i,h),r&&u.frequency.exponentialRampToValueAtTime(Math.max(40,i+r),h+t),u.Q.value=s;const f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(e,h+l),f.gain.exponentialRampToValueAtTime(1e-4,h+t),d.connect(u),u.connect(f),f.connect(o),d.start(h),d.stop(h+t+.12)}pluck(t,e=0,i=.07,s=.7){this.tone(t,s,{type:"triangle",gain:i,attack:.005,release:.5,bus:this.musicBus,when:e}),this.tone(t*2,s*.5,{type:"sine",gain:i*.35,attack:.005,release:.3,bus:this.musicBus,when:e})}pad(t,e=0,i=5,s=.035){for(const a of t)this.tone(a,i,{type:"sine",gain:s,attack:1.4,release:2.2,bus:this.musicBus,when:e,detune:Xt(-6,6)}),this.tone(a*1.005,i,{type:"triangle",gain:s*.35,attack:1.8,release:2.4,bus:this.musicBus,when:e})}scheduleMusic(){const t=[[146.83,174.61,196,220,246.94,293.66,329.63],[130.81,155.56,174.61,196,220,261.63,293.66],[164.81,196,220,246.94,293.66,329.63,392]],e=t[this.phrase%t.length],i=e[0];if(this.night>.6)this.pad([i/2,i*.75,i*1.5],0,7,.03),Math.random()<.75&&this.pluck(Nn(e)/2,.6+Math.random()*2,.035,1.4);else if(this.combat){this.pad([i,i*1.2,i*1.5],0,3,.03);for(let s=0;s<6;s++)this.tone(60,.18,{type:"sine",gain:.16,slide:-25,when:s*.38}),this.noise(.08,{gain:.05,freq:220,when:s*.38})}else{this.pad([i,i*1.5,i*2],0,6.5,.032);const s=Math.random()<.4?3:2;for(let a=0;a<s;a++)this.pluck(Nn(e)*(Math.random()<.3?2:1),.8+a*1.3+Math.random()*.5,.05,1.1);this.phrase%3===0&&this.tone(i*4,.4,{type:"sine",gain:.02,attack:.05,release:1.2,bus:this.musicBus,when:2.2})}this.phrase++,this.musicTimer=this.night>.6?11:7.5}update(t,{night:e=0,combat:i=!1,paused:s=!1}={}){if(this.ctx){if(this.night=e,this.combat=i,s){this.musicBus.gain.value+=(this.musicVolume*.12-this.musicBus.gain.value)*.05;return}this.musicBus.gain.value+=(this.musicVolume*.35-this.musicBus.gain.value)*.02,this.windGain&&(this.windGain.gain.value=.035+Math.sin(performance.now()*4e-4)*.02),this.musicTimer-=t,this.musicTimer<=0&&this.scheduleMusic(),this.birdTimer-=t,this.birdTimer<=0&&(this.birdTimer=this.night>.5?14:3+Math.random()*7,this.night<.5&&this.bird()),this.cricketTimer-=t,this.cricketTimer<=0&&(this.cricketTimer=1.2+Math.random()*2.5,this.night>.4&&this.cricket())}}bird(){const t=1800+Math.random()*1400,e=2+Math.floor(Math.random()*3);for(let i=0;i<e;i++)this.tone(t+Math.random()*400,.05,{type:"sine",gain:.02,slide:Xt(-300,400),when:i*.11,attack:.005,release:.08})}cricket(){const t=4200+Math.random()*800;for(let e=0;e<3;e++)this.tone(t,.03,{type:"sine",gain:.008,when:e*.07,attack:.003,release:.04})}footstep(t=!1,e=!1){if(t){this.tone(95,.08,{type:"sine",gain:.11,slide:-30}),this.noise(.08,{gain:.05,freq:500});return}this.noise(e?.07:.1,{gain:e?.02:.045,freq:600+Math.random()*500,q:.8}),this.tone(110+Math.random()*30,.05,{type:"sine",gain:.03,slide:-30})}whoosh(t=.2,e=1){this.noise(.18,{gain:t,freq:500*e,q:1.2,slide:1600*e})}fleshHit(){this.tone(90,.12,{type:"sine",gain:.18,slide:-40}),this.noise(.12,{gain:.14,freq:900,q:.8,type:"lowpass"})}hurt(){this.tone(160,.16,{type:"sawtooth",gain:.06,slide:-50}),this.noise(.1,{gain:.06,freq:500})}block(){this.tone(720,.12,{type:"square",gain:.05,slide:-120}),this.noise(.08,{gain:.08,freq:2500,q:2})}parry(){this.tone(1300,.2,{type:"sine",gain:.09,slide:-200}),this.tone(1900,.16,{type:"sine",gain:.05,slide:-300}),this.noise(.1,{gain:.05,freq:3500,q:3})}coin(){this.tone(1200,.06,{type:"sine",gain:.07}),this.tone(1700,.08,{type:"sine",gain:.05,when:.06})}pickup(){this.tone(600,.08,{type:"sine",gain:.05}),this.tone(900,.1,{type:"sine",gain:.04,when:.07})}quest(){this.tone(523.25,.3,{type:"sine",gain:.06,attack:.02,release:.5}),this.tone(659.25,.3,{type:"sine",gain:.05,when:.12,release:.5}),this.tone(783.99,.5,{type:"sine",gain:.05,when:.24,release:.8})}uiClick(){this.tone(320,.05,{type:"sine",gain:.03})}door(){this.noise(.5,{gain:.06,freq:240,q:2,slide:-80}),this.tone(80,.3,{type:"sine",gain:.05,slide:-20})}bow(){this.tone(240,.18,{type:"triangle",gain:.06,slide:-120}),this.noise(.12,{gain:.05,freq:1200,slide:800})}arrow(){this.noise(.22,{gain:.04,freq:1800,q:2,slide:-1e3})}horse(){this.tone(95,.08,{type:"sine",gain:.1,slide:-30}),this.noise(.08,{gain:.05,freq:400})}drink(){this.noise(.25,{gain:.04,freq:600,q:1.5}),this.tone(200,.15,{type:"sine",gain:.04,slide:80})}eat(){this.noise(.18,{gain:.05,freq:1e3,q:1.2}),this.noise(.12,{gain:.03,freq:500,q:1.2})}torch(){this.noise(.35,{gain:.05,freq:900,q:.8,slide:-300})}enemyTelegraph(){this.noise(.28,{gain:.03,freq:700,q:2,slide:500}),this.tone(130,.3,{type:"sawtooth",gain:.025,slide:40})}death(){this.tone(110,1.2,{type:"sine",gain:.08,slide:-50}),this.tone(146.83,1.4,{type:"sine",gain:.05,slide:-40})}levelUp(){[523.25,659.25,783.99,1046.5].forEach((e,i)=>this.tone(e,.4,{type:"sine",gain:.05,when:i*.1,release:.6}))}setVolumes(t,e){this.musicVolume=t,this.sfxVolume=e,this.musicBus&&(this.musicBus.gain.value=t*.35),this.sfxBus&&(this.sfxBus.gain.value=e)}}const Is="bilal-kralligi-save-v1",Qc="bilal-kralligi-settings-v1",jc={sensitivity:1,music:.55,sfx:.8,invertY:!1,hints:!0,autoSave:!0,quality:"high",godMode:!1};class _d{constructor(){this.scene=null,this.camera=null,this.renderer=null,this.world=null,this.player=null,this.ui=null,this.audio=new vy,this.entities=[],this.npcs=[],this.animals=[],this.horse=null,this.entityInfo=null,this.projectiles=[],this.particles=[],this.tracers=[],this.bloodGeo=null,this.bloodMat=null,this.arrowGeo=null,this.arrowMat=null,this.input={moveX:0,moveZ:0,moveMag:0,sprint:!1,lookDX:0,lookDY:0},this.touchInput={x:0,y:0,mag:0},this.keys=new Set,this.settings=this.loadSettings(),this.godMode=!!this.settings.godMode,this.isTouch=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.started=!1,this.everStarted=!1,this.isPaused=!1,this.dialogueOpen=!1,this.dead=!1,this.endingShown=!1,this.locked=!1,this.inCombat=!1,this.menuAngle=0,this.elapsed=0,this.lastFrame=0,this.autosaveTimer=0,this.discoveryTimer=0,this.currentInteract=null,this.inventory={},this.gold=0,this.questState={},this.discovered=new Set,this.seenPlaces=new Set,this.stats={kills:0,stolen:0,fines:0,distance:0,days:1,earned:0},this.reputation={},this.crime={wanted:0,bounty:0,decay:0,log:[]},this.flags={},this.currentLoot=null,this.shopNpc=null,this.selectedItem=null,this.resetStateData(),this.loop=this.loop.bind(this),this.onResize=this.onResize.bind(this),this.onMouseMove=this.onMouseMove.bind(this),window.addEventListener("resize",this.onResize),window.addEventListener("orientationchange",this.onResize),window.addEventListener("mousemove",this.onMouseMove),window.addEventListener("mouseup",t=>this.onMouseUp(t)),window.addEventListener("keydown",t=>this.onKeyDown(t)),window.addEventListener("keyup",t=>this.onKeyUp(t))}loadSettings(){try{const t=localStorage.getItem(Qc);if(t)return{...jc,...JSON.parse(t)}}catch{}return{...jc}}saveSettings(){try{localStorage.setItem(Qc,JSON.stringify(this.settings))}catch{}}resetStateData(){this.inventory={},this.gold=0,this.questState={};for(const t of Object.keys(Li))this.questState[t]={stage:0,active:!1,done:!1};this.reputation={village:12,city:0,clergy:6,guard:0,bandit:-45},this.crime={wanted:0,bounty:0,decay:0,log:[]},this.stats={kills:0,stolen:0,fines:0,distance:0,days:1,earned:0},this.discovered=new Set(["village","tavern","citygate"]),this.seenPlaces=new Set(["village"]),this.flags={},this.currentLoot=null,this.shopNpc=null,this.selectedItem=null}async boot(){this.ui=new sy(this),window.__bilal=this,this.ui.setProgress(6,"Toprak ve taş işleniyor..."),await this.frame(),this.setupRenderer(),this.ui.setProgress(18,"Kumaş, deri ve demir dokunuyor..."),await this.frame(),Sv(this.renderer),this.ui.setProgress(34,"Vadiye hayat veriliyor..."),await this.frame(),this.scene=new Ch,this.scene.background=new Nt(659222),this.scene.fog=new rr(12104868,.0036),this.camera=new vi(68,window.innerWidth/window.innerHeight,.06,900),this.camera.rotation.order="YXZ",this.world=ey(this.scene,this.renderer),this.world.time=9,this.ui.setProgress(66,"Köyler, yollar ve kaleler kuruluyor..."),await this.frame(),this.player=new ay(this,this.camera),this.entities=[],this.entityInfo=gy(this,vv),this.npcs=this.entityInfo.npcs,this.horse=this.entityInfo.horse,this.animals=this.entityInfo.animals,this.ui.setProgress(84,"İnsanlar, hayvanlar ve hikâyeler yerleşiyor..."),await this.frame(),this.setupCustomInteractables(),this.setupParticles(),this.setupTouchControls(),this.applySettings(),this.ui.setProgress(100,"Kefaret Vadisi hazır."),await new Promise(t=>setTimeout(t,420)),this.ui.hideLoading(),this.ui.showStart(!!localStorage.getItem(Is)),this.loop(),sessionStorage.getItem("bilal-autostart")==="1"&&(sessionStorage.removeItem("bilal-autostart"),this.startNewGame())}frame(){return new Promise(t=>requestAnimationFrame(()=>t()))}setupRenderer(){const t=document.getElementById("app");this.renderer=new gv({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ih,this.renderer.toneMapping=Qo,this.renderer.toneMappingExposure=1.05,this.renderer.outputColorSpace=ti,this.renderer.autoClear=!1,this.renderer.setClearColor(659222,1),this.renderer.domElement.setAttribute("aria-label","Kefaret Vadisi oyun alanı"),t.appendChild(this.renderer.domElement),this.renderer.domElement.addEventListener("mousedown",e=>this.onMouseDown(e)),this.renderer.domElement.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.renderer.domElement})}setupParticles(){this.bloodGeo=new Ti(.055,5,4),this.bloodMat=new ll({color:6557964,transparent:!0,opacity:.92}),this.arrowGeo=new we(.014,.02,.72,4),this.arrowMat=new ke({color:7031852,roughness:.9})}applySettings(){this.settings.sensitivity=ye(Number(this.settings.sensitivity)||1,.15,2.5),this.settings.music=ye(Number(this.settings.music)??.55,0,1),this.settings.sfx=ye(Number(this.settings.sfx)??.8,0,1),this.godMode=!!this.settings.godMode,this.audio.setVolumes(this.settings.music,this.settings.sfx),this.applyQuality(this.settings.quality)}applyQuality(t){if(!this.renderer)return;const e=t==="low"?1:t==="medium"?Math.min(window.devicePixelRatio||1,1.4):Math.min(window.devicePixelRatio||1,1.9);this.renderer.setPixelRatio(e),this.renderer.shadowMap.enabled=t!=="low",this.world?.sky?.sun&&(this.world.sky.sun.castShadow=t!=="low"),this.renderer.setSize(window.innerWidth,window.innerHeight)}startNewGame(){if(this.everStarted){sessionStorage.setItem("bilal-autostart","1"),location.reload();return}this.everStarted=!0,this.audio.init(),this.resetStateData(),this.questState.kuller.active=!0,this.resetPlayer(),this.gold=24,this.inventory={eski_pala:{qty:1,durability:78},yolcu_yelegi:{qty:1,durability:68},yolcu_yayi:{qty:1,durability:85},ok:{qty:12,durability:100},ekmek:{qty:3,durability:100},peynir:{qty:1,durability:100},sargi_bezi:{qty:2,durability:100},mesale:{qty:2,durability:100},maymuncuk:{qty:1,durability:100},corba:{qty:1,durability:100}},this.world.time=9,this.stats.days=1,this.ui.hideStart(),this.ui.hideDeath(),this.ui.hideEnding(),this.ui.showHUD(),this.ui.toast("Karaağaç Köyü'nde uyandın. Annen Aysel seni bekliyor.","quest",4800),this.ui.questBanner("Ana Görev",Li.kuller.title,Li.kuller.stages[0].obj),this.isPaused=!1,this.dialogueOpen=!1,this.dead=!1,this.endingShown=!1,this.started=!0,this.requestLock()}resetPlayer(){const t=this.player;t&&(t.position.set(-56.5,xt(-56.5,51),51),t.yaw=2.55,t.pitch=-.04,t.velocity.set(0,0,0),t.health=t.maxHealth,t.stamina=t.maxStamina,t.bleed=0,t.crouched=!1,t.mounted=!1,t.blocking=!1,t.torchOn=!1,t.bowMode=!1,t.drawing=!1,t.attackTimer=0,t.dodgeTime=0,t.equipped={weapon:"eski_pala",armor:"yolcu_yelegi",bow:"yolcu_yayi"},this.horse&&(this.horse.mounted=!1,this.horse.root.visible=!0,this.horse.pos.set(this.horse.home[0],xt(this.horse.home[0],this.horse.home[1]),this.horse.home[1]),this.horse.root.position.copy(this.horse.pos)),this.ui.setCrouch(!1),this.ui.setWeaponMode("melee"))}continueGame(){if(!localStorage.getItem(Is)){this.ui.toast("Kayıt bulunamadı. Yeni bir oyun başlat.","warn");return}this.everStarted=!0,this.audio.init(),this.started=!0,this.loadGame(!0)}quitToMenu(){this.started=!1,this.isPaused=!0,this.dialogueOpen=!1,this.exitLock(),this.ui.hideHUD(),this.ui.el.pause.classList.add("hidden"),this.ui.el.modal.classList.add("hidden"),this.ui.el.dialogue.classList.add("hidden"),this.ui.hideDeath(),this.ui.hideEnding(),this.ui.showStart(!!localStorage.getItem(Is)),this.menuAngle=0}openPause(t="inventory"){this.started&&this.ui.openPause(t)}closePause(){this.ui.closePause()}openStartSettings(){this.ui.openModal("Ayarlar","Tercihlerin bu tarayıcıda saklanır",this.ui.settingsHTML())}requestLock(){if(!(!this.started||this.isPaused||this.dialogueOpen||this.dead||this.endingShown||this.isTouch)&&!(!this.renderer||document.pointerLockElement===this.renderer.domElement))try{const t=this.renderer.domElement.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}exitLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}}onResize(){if(!this.renderer||!this.camera)return;const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.player?.vmCamera&&(this.player.vmCamera.aspect=t/e,this.player.vmCamera.updateProjectionMatrix()),this.renderer.setSize(t,e)}onMouseDown(t){if(!(!this.started||this.isPaused||this.dialogueOpen||this.dead||this.endingShown)){if(!this.locked&&!this.isTouch){this.requestLock();return}t.button===0?this.player.bowMode?this.player.startDraw():this.player.lightAttack():t.button===2&&this.player.startBlock()}}onMouseUp(t){!this.started||!this.player||(t.button===0&&this.player.bowMode&&this.player.releaseDraw(),t.button===2&&this.player.stopBlock())}onMouseMove(t){!this.started||this.isPaused||this.dialogueOpen||this.dead||this.endingShown||this.locked&&(this.input.lookDX+=ye(t.movementX||0,-160,160),this.input.lookDY+=ye(t.movementY||0,-160,160)*(this.settings.invertY?-1:1))}onKeyDown(t){if(!this.started)return;const e=(t.target?.tagName||"").toLowerCase();if(!["input","select","textarea"].includes(e)){if(t.code==="Escape"){if(this.dialogueOpen){this.closeDialogue();return}if(!this.ui.el.modal.classList.contains("hidden")){this.ui.closeModal();return}this.isPaused?this.closePause():this.openPause("inventory");return}this.isPaused||this.dialogueOpen||this.dead||this.endingShown||(this.keys.add(t.code),["Tab","Space","KeyE","KeyC","KeyF","KeyQ","KeyX","KeyM","KeyJ"].includes(t.code)&&t.preventDefault(),t.code==="Tab"?this.openPause("inventory"):t.code==="KeyM"?this.openPause("map"):t.code==="KeyJ"?this.openPause("journal"):t.code==="KeyE"?this.performInteract():t.code==="KeyC"?this.player.toggleCrouch():t.code==="KeyF"?this.player.toggleTorch():t.code==="KeyQ"?this.player.toggleBow():t.code==="KeyX"?this.player.heavyAttack():t.code==="Space"&&this.player.dodge())}}onKeyUp(t){this.keys.delete(t.code)}updateKeyboardInput(){const t=this.keys;let e=(t.has("KeyD")?1:0)-(t.has("KeyA")?1:0),i=(t.has("KeyS")?1:0)-(t.has("KeyW")?1:0),s=Math.hypot(e,i);this.touchInput.mag>.08&&(e=this.touchInput.x,i=this.touchInput.y,s=Math.min(1,this.touchInput.mag)),s>1&&(e/=s,i/=s,s=1),this.input.moveX=e,this.input.moveZ=i,this.input.moveMag=s,this.input.sprint=t.has("ShiftLeft")||t.has("ShiftRight")||this.touchInput.mag>.93}loop(t){requestAnimationFrame(this.loop),this.lastFrame||(this.lastFrame=t);const e=Math.min(.05,Math.max(0,(t-this.lastFrame)/1e3));this.lastFrame=t,this.elapsed+=e,this.update(e,this.elapsed)}update(t,e){if(!this.started){this.updateMenu(t,e);return}if(!this.isPaused&&!this.dialogueOpen&&!this.dead&&!this.endingShown){this.updateTime(t),this.updateKeyboardInput(),this.player.update(t,this.input,e),this.updateEntities(t,e),this.updateProjectiles(t),this.updateParticles(t),this.updateTracers(t),this.updateInteraction(),this.updateCrime(t),this.updateDiscovery(t);const i=Math.hypot(this.player.velocity.x,this.player.velocity.z);this.stats.distance+=i*t,this.autosaveTimer+=t,this.settings.autoSave&&this.autosaveTimer>200&&(this.autosaveTimer=0,this.saveGame(!1))}else this.input.moveX=0,this.input.moveZ=0,this.input.moveMag=0,this.player.update(t,this.input,e);this.input.lookDX=0,this.input.lookDY=0,this.world.update(t,e,this.world.time,this.player.position,this.camera),this.audio.update(t,{night:this.world.sky.state.night,combat:this.inCombat,paused:this.isPaused}),this.ui.updateHUD(),this.render()}updateMenu(t,e){this.menuAngle+=t*.055;const i=-60,s=45,a=31,r=xt(i,s);this.camera.position.set(i+Math.cos(this.menuAngle)*a,r+9.5+Math.sin(this.menuAngle*.7)*1.2,s+Math.sin(this.menuAngle)*a),this.camera.lookAt(i+Math.cos(this.menuAngle+1.7)*8,r+3.2,s+Math.sin(this.menuAngle+1.7)*8),this.player&&this.updateEntities(t,e),this.world.update(t,e,9.15,this.player?this.player.position:this.camera.position,this.camera),this.audio.update(t,{night:0,combat:!1,paused:!0}),this.render()}render(){!this.renderer||!this.scene||!this.camera||(this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.started&&this.player&&(this.renderer.clearDepth(),this.renderer.render(this.player.vmScene,this.player.vmCamera)))}updateTime(t){const e=this.world.time;this.world.time+=t*.02,this.world.time>=24&&(this.world.time-=24,this.stats.days++),this.world.time<e&&e>23.5&&this.stats.days++}updateEntities(t,e){for(const i of this.entities)i.update&&i.update(t,e,this.world.time,this.player.position);this.horse&&(this.player.mounted?(this.horse.root.visible=!1,this.horse.pos.copy(this.player.position)):this.horse.root.visible=!0),this.inCombat=this.npcs.some(i=>!i.dead&&i.hostile&&i.pos.distanceTo(this.player.position)<24)}updateInteraction(){if(!this.player||this.isPaused||this.dialogueOpen)return;const t=this.player.position;let e=null,i=3.4;for(const s of this.world.interactables){if(!s.object.visible)continue;const a=Math.hypot(s.position.x-t.x,s.position.z-t.z);a<i&&Math.abs(s.position.y-t.y)<4&&(i=a,e={kind:"world",ref:s,data:s.data})}for(const s of this.entities){if(!s.pos||!s.getInteractData||s.looted||this.player.mounted&&s===this.horse)continue;const a=Math.hypot(s.pos.x-t.x,s.pos.z-t.z);if(a<i){const r=s.getInteractData();if(!r)continue;i=a,e={kind:"entity",ref:s,data:r}}}this.currentInteract=e,e?this.ui.showInteract(e.data.label):this.ui.hideInteract()}performInteract(){if(!this.currentInteract||this.isPaused||this.dialogueOpen)return;const{kind:t,ref:e,data:i}=this.currentInteract;if(this.ui.hideInteract(),t==="entity"){const s=e;i.type==="npc"?this.openNpcDialogue(s):i.type==="horse"?this.player.mounted?this.dismountHorse():this.mountHorse(s):i.type==="corpse"?this.openLootEntity(s):i.type==="captive"&&this.openElifDialogue(s);return}this.handleInteractable(e,i)}playerAttack(t){if(!this.started)return;const e=this.player,s=Se[e.equipped.weapon]?.damage||10,a=t==="heavy"?1.65:1,r=t==="heavy"?3.15:2.55,o=-Math.sin(e.yaw),c=-Math.cos(e.yaw);let l=null,h=r;for(const f of this.entities){if(!f.pos||f.dead||!f.takeDamage)continue;const p=f.pos.x-e.position.x,v=f.pos.z-e.position.z,m=Math.hypot(p,v);m>r||m<.01||p/m*o+v/m*c<.32||m<h&&(h=m,l=f)}if(!l)return;const d=s*a*Xt(.85,1.18),u=!!l.isEnemy;l.takeDamage(d,"player"),this.ui.hitMarker(),this.camShake(t==="heavy"?.16:.08),this.damageWeapon(t==="heavy"?2:1),l.def&&!l.isEnemy&&!u&&!l.crimeReported&&(l.crimeReported=!0,this.commitCrime(3,"Bir köylüye saldırdın"),this.reputation.village=Math.max(-100,this.reputation.village-6))}playerShoot(t){if(!this.started)return;if(!this.hasItem("ok")){this.ui.toast("Okun kalmadı.","warn");return}this.removeItem("ok",1,!0);const e=this.camera.position.clone(),i=new P;this.camera.getWorldDirection(i);let s=null,a=90;for(const o of this.entities){if(!o.pos||o.dead||!o.takeDamage)continue;const c=o.pos.clone();c.y+=o.isEnemy||o.def?1.2:.55;const h=c.clone().sub(e).dot(i);if(h<.5||h>90)continue;e.clone().addScaledVector(i,h).distanceTo(c)<.72&&h<a&&(a=h,s=o)}const r=e.clone().addScaledVector(i,s?a:55);if(this.spawnTracer(e,r,15127208),this.audio.bow(),s){const c=(Se[this.player.equipped.bow]?.damage||18)*(.55+t*.85)*Xt(.9,1.15),l=!!s.isEnemy;s.takeDamage(c,"player"),this.ui.hitMarker(),s.def&&!s.isEnemy&&!l&&!s.crimeReported&&(s.crimeReported=!0,this.commitCrime(3,"Bir köylüyü vurdun"))}}enemyShoot(t,e){const i=t.pos.clone();i.y+=1.35;const s=e.clone();s.y+=1.15,s.x+=Xt(-.45,.45),s.z+=Xt(-.45,.45);const a=s.sub(i).normalize(),r=new Q(this.arrowGeo,this.arrowMat);r.position.copy(i),r.quaternion.setFromUnitVectors(new P(0,1,0),a),r.castShadow=!1,this.scene.add(r),this.projectiles.push({mesh:r,vel:a.multiplyScalar(31),life:1.8,damage:t.damage*.85,origin:i.clone()}),this.audio.arrow()}updateProjectiles(t){for(let e=this.projectiles.length-1;e>=0;e--){const i=this.projectiles[e];i.mesh.position.addScaledVector(i.vel,t),i.life-=t;const s=this.player.position.clone();if(s.y+=1.15,i.mesh.position.distanceTo(s)<.95){this.player.takeDamage(i.damage,{pos:i.origin}),this.scene.remove(i.mesh),this.projectiles.splice(e,1);continue}(i.life<=0||i.mesh.position.y<xt(i.mesh.position.x,i.mesh.position.z)+.05)&&(this.scene.remove(i.mesh),this.projectiles.splice(e,1))}}spawnBlood(t,e=8){if(this.bloodGeo)for(let i=0;i<e;i++){const s=new Q(this.bloodGeo,this.bloodMat);s.position.copy(t),s.scale.setScalar(Xt(.6,1.5)),this.scene.add(s),this.particles.push({mesh:s,vel:new P(Xt(-2.2,2.2),Xt(1.2,4.2),Xt(-2.2,2.2)),life:Xt(.45,.9),maxLife:.9})}}updateParticles(t){for(let e=this.particles.length-1;e>=0;e--){const i=this.particles[e];i.vel.y-=13*t,i.mesh.position.addScaledVector(i.vel,t),i.life-=t,i.mesh.scale.multiplyScalar(1-t*1.2),i.life<=0&&(this.scene.remove(i.mesh),this.particles.splice(e,1))}}spawnTracer(t,e,i=16777215){const s=new De().setFromPoints([t.clone(),e.clone()]),a=new or({color:i,transparent:!0,opacity:.8}),r=new hl(s,a);this.scene.add(r),this.tracers.push({line:r,life:.16,maxLife:.16})}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life-=t,i.line.material.opacity=Math.max(0,i.life/i.maxLife)*.8,i.life<=0&&(this.scene.remove(i.line),i.line.geometry.dispose(),i.line.material.dispose(),this.tracers.splice(e,1))}}camShake(t){this.player&&(this.player.shake=Math.max(this.player.shake,t))}mountHorse(t){!t||this.player.mounted||(this.player.mounted=!0,this.player.crouched=!1,t.mounted=!0,t.root.visible=!1,this.player.position.copy(t.pos),this.player.position.y=xt(t.pos.x,t.pos.z),this.ui.setCrouch(!1),this.audio.horse(),this.ui.toast("Karabatak'a bindin. Açık arazide dörtnala gidebilirsin.","good"),this.ui.hideInteract())}dismountHorse(){if(!this.player.mounted)return;const t=this.horse;this.player.mounted=!1,t.mounted=!1,t.root.visible=!0;const e=1.6;t.pos.set(this.player.position.x+Math.cos(this.player.yaw)*e,xt(this.player.position.x+Math.cos(this.player.yaw)*e,this.player.position.z-Math.sin(this.player.yaw)*e),this.player.position.z-Math.sin(this.player.yaw)*e),t.root.position.copy(t.pos),this.audio.horse(),this.ui.toast("Attan indin. Karabatak seni bekleyecek.","info")}onPlayerDeath(){this.dead||this.godMode||(this.dead=!0,this.isPaused=!0,this.exitLock(),this.audio.death(),this.ui.showDeath("Kefaret Vadisi acımasızdır. Toprağa karışan her hikâye, bir başkasının borcudur."))}respawn(){const t=this.player;this.dead=!1,this.isPaused=!1,this.endingShown=!1,this.ui.hideDeath(),this.ui.hideEnding();const e=Math.floor(this.gold*.12);this.gold=Math.max(0,this.gold-e),this.crime.wanted=0,this.crime.bounty=0,this.crime.decay=0,t.position.set(-56.5,xt(-56.5,51),51),t.yaw=2.55,t.health=60,t.stamina=t.maxStamina,t.bleed=0,t.mounted=!1,t.velocity.set(0,0,0),this.horse&&(this.horse.mounted=!1,this.horse.root.visible=!0),this.ui.toast("Köyde uyandın. "+(e>0?e+" akçe kaybettin. ":"")+"Yaraların sarıldı.","warn",4600),this.requestLock()}showEnding(){if(this.endingShown)return;this.endingShown=!0,this.isPaused=!0,this.exitLock(),this.ui.showEnding("Karaağaç'ın külü savruldu. Hasan Ağa'nın mührü Lord Orhan'ın masasında, Yusuf'un çekici yeniden ocağın yanında. Köylüler artık adını fısıldarken korkuyla değil, umutla anıyor. Ama Kefaret Vadisi'nde hiçbir zafer masum değildir: verdiğin her karar, birinin ekmeğinden ya da birinin kanından çıktı.",[["Düşman",this.stats.kills],["Akçe",this.gold],["İtibar",this.reputation.village],["Gün",this.stats.days],["Suç",this.crime.log.length]]),this.audio.levelUp()}saveGame(t=!1){if(!this.started||!this.player)return;const e=this.player,i={version:1,time:this.world.time,pos:[e.position.x,e.position.z],yaw:e.yaw,pitch:e.pitch,health:e.health,stamina:e.stamina,equipped:{...e.equipped},inventory:this.inventory,gold:this.gold,questState:this.questState,discovered:[...this.discovered],seenPlaces:[...this.seenPlaces],stats:this.stats,reputation:this.reputation,crime:this.crime,flags:this.flags,horse:this.horse?{pos:[this.horse.pos.x,this.horse.pos.z],mounted:this.horse.mounted}:null,settings:this.settings};try{localStorage.setItem(Is,JSON.stringify(i)),t?this.ui.toast("Oyun kaydedildi.","good"):this.ui.toast("Otomatik kayıt alındı.","info",2200)}catch{this.ui.toast("Kayıt yazılamadı. Tarayıcı depolaması dolu olabilir.","warn")}}loadGame(t=!1){let e=null;try{const s=localStorage.getItem(Is);s&&(e=JSON.parse(s))}catch{e=null}if(!e)return this.ui.toast("Kayıt bulunamadı.","warn"),!1;if(!this.player)return!1;this.started||(this.started=!0,this.ui.hideStart(),this.ui.showHUD()),this.resetStateData(),this.questState=e.questState||this.questState,this.inventory=e.inventory||{},this.gold=e.gold||0,this.discovered=new Set(e.discovered||["village","tavern","citygate"]),this.seenPlaces=new Set(e.seenPlaces||["village"]),this.stats={...this.stats,...e.stats||{}},this.reputation={...this.reputation,...e.reputation||{}},this.crime={wanted:0,bounty:0,decay:0,log:[],...e.crime||{}},this.flags=e.flags||{},e.settings&&(this.settings={...this.settings,...e.settings},this.saveSettings(),this.applySettings());const i=this.player;return i.position.set(e.pos[0],xt(e.pos[0],e.pos[1]),e.pos[1]),i.yaw=e.yaw||0,i.pitch=e.pitch||0,i.health=ye(e.health??100,1,i.maxHealth),i.stamina=ye(e.stamina??100,0,i.maxStamina),i.bleed=0,i.mounted=!1,i.velocity.set(0,0,0),i.equipped=e.equipped||{weapon:"eski_pala",armor:"yolcu_yelegi",bow:"yolcu_yayi"},this.world.time=e.time??9,this.stats.days=this.stats.days||1,this.horse&&e.horse&&(this.horse.mounted=!1,this.horse.root.visible=!0,this.horse.pos.set(e.horse.pos[0],xt(e.horse.pos[0],e.horse.pos[1]),e.horse.pos[1]),this.horse.root.position.copy(this.horse.pos)),this.ui.hideDeath(),this.ui.hideEnding(),this.ui.el.modal.classList.add("hidden"),this.ui.el.pause.classList.add("hidden"),this.dead=!1,this.endingShown=!1,this.isPaused=!1,this.dialogueOpen=!1,t||this.ui.toast("Kayıt yüklendi.","good"),this.requestLock(),!0}}const th={city:{items:[["gumus_yuzuk",1],["ekmek",1],["maymuncuk",1]],gold:14},farm:{items:[["ekmek",2],["peynir",1],["sargi_bezi",1]],gold:6},house:{items:[["altin_kupa",1],["gumus_yuzuk",1],["corba",1]],gold:22},keep:{items:[["demir_kilic",1],["zincir_zirh",1],["merhem",1]],gold:45},bandit:{items:[["savas_baltasi",1],["altin_kupa",1],["bira",1]],gold:30}},eh={suleyman:["corba","bira","ekmek","peynir","sargi_bezi","mesale"],nurbanu:["merhem","sargi_bezi","adacayi","maymuncuk"],tomas:["demir_kilic","avci_bicagi","savas_baltasi","yolcu_yayi","ok","deri_zirh","zincir_zirh","merhem","sargi_bezi","mesale"],kerim:["demir_kilic","ok","sargi_bezi"]},yy={get weightLimit(){return 34},closeDialogue(){this.ui.closeDialogue()},hasItem(n){return(this.inventory[n]?.qty||0)>0},addItem(n,t=1,e={}){const i=Se[n];return i?(this.inventory[n]||(this.inventory[n]={qty:0,durability:i.durability??100,stolen:!1}),this.inventory[n].qty+=t,e.stolen&&(this.inventory[n].stolen=!0),this.inventory[n]):null},removeItem(n,t=1,e=!1){const i=this.inventory[n];return!i||i.qty<=0?!1:(i.qty-=t,i.qty<=0&&delete this.inventory[n],e||this.ui.refreshPause(),!0)},inventoryWeight(){let n=0;for(const[t,e]of Object.entries(this.inventory)){const i=Se[t];i&&e?.qty&&(n+=i.weight*e.qty)}return n},damageWeapon(n){const t=this.player.equipped.weapon,e=this.inventory[t];!e||e.durability===void 0||(e.durability=Math.max(0,e.durability-n),e.durability<=0&&!this.flags.brokenWeaponWarned&&(this.flags.brokenWeaponWarned=!0,this.ui.toast("Silahının ağzı köreldi. Demirci Kerim biley taşıyla onarabilir.","warn",4600)))},equipItem(n){const t=Se[n];if(!(!t||!this.hasItem(n))){if(t.type==="weapon")this.player.equipped.weapon=n;else if(t.type==="bow")this.player.equipped.bow=n;else if(t.type==="armor")this.player.equipped.armor=n;else return;this.audio.uiClick(),this.ui.toast(t.name+" kuşandın.","good")}},useItem(n){const t=Se[n];if(!t||!this.hasItem(n))return;if(!["food","potion"].includes(t.type)){this.ui.toast("Bu eşya doğrudan kullanılamaz.","warn");return}this.removeItem(n,1,!0);const e=t.heal||0;this.player.heal(e),t.type==="food"?this.audio.eat():this.audio.drink(),this.ui.toast(t.name+" kullandın. +"+e+" can.","good"),this.ui.refreshPause()},dropItem(n){this.hasItem(n)&&(this.removeItem(n,1,!0),this.ui.toast(Se[n]?.name+" bıraktın.","info"),this.selectedItem===n&&!this.hasItem(n)&&(this.selectedItem=null),this.ui.refreshPause())},startQuest(n,t=0){const e=Li[n],i=this.questState[n];if(!e||!i||i.done)return;i.active=!0,i.stage=Math.max(i.stage,t);const s=e.stages[Math.min(i.stage,e.stages.length-1)];this.ui.questBanner("Yeni Görev",e.title,s.obj),this.audio.quest()},advanceQuest(n,t){const e=Li[n],i=this.questState[n];if(!e||!i||i.done)return;if(i.active=!0,i.stage=Math.max(i.stage,t),i.stage>=e.stages.length){this.completeQuest(n);return}const s=e.stages[i.stage];this.ui.questBanner("Görev Güncellendi",e.title,s.obj),this.audio.quest()},completeQuest(n){const t=Li[n],e=this.questState[n];if(!t||!e||e.done)return;e.done=!0,e.active=!1;const s={kuller:{gold:150,rep:{village:15,city:10,guard:8,clergy:6}},elif:{gold:50,rep:{village:12,clergy:3}},otlar:{gold:25,rep:{village:3,clergy:7}},balaban:{gold:40,rep:{village:6,guard:2}},av:{gold:30,rep:{village:5}}}[n]||{gold:0,rep:{}};this.gold+=s.gold,this.stats.earned=(this.stats.earned||0)+s.gold;for(const[a,r]of Object.entries(s.rep))this.reputation[a]=ye((this.reputation[a]||0)+r,-100,100);this.ui.questBanner("Görev Tamamlandı",t.title,"+"+s.gold+" akçe · İtibar kazandın"),this.ui.toast("Görev tamamlandı: "+t.title,"quest",5200),this.audio.levelUp(),n==="kuller"&&setTimeout(()=>this.showEnding(),1600)},activeQuestInfo(){for(const n of Object.keys(Li)){const t=this.questState[n];if(!t||!t.active||t.done)continue;const e=Li[n],i=e.stages[Math.min(t.stage,e.stages.length-1)];return{id:n,title:e.title,obj:i.obj,hint:i.hint}}return null},activeQuestCount(){return Object.values(this.questState).filter(n=>n.active&&!n.done).length},commitCrime(n,t){this.crime.wanted=Math.min(8,(this.crime.wanted||0)+n),this.crime.bounty+=n*14,this.crime.decay=55,this.reputation.guard=ye((this.reputation.guard||0)-n*3,-100,100),this.reputation.village=ye((this.reputation.village||0)-n*1.2,-100,100),this.reputation.city=ye((this.reputation.city||0)-n*1.6,-100,100),this.crime.log.push({text:t,sev:n>=3?"AĞIR":"HAFİF",time:this.world.time}),this.crime.log.length>40&&this.crime.log.shift(),this.ui.toast(t+" Muhafızlar haberdar oldu.","warn",4200)},updateCrime(n){this.crime.bounty<=.01&&this.crime.wanted<=0||(this.crime.decay-=n,!(this.crime.decay>0)&&(this.crime.decay=50,this.crime.wanted=Math.max(0,(this.crime.wanted||0)-1),this.crime.bounty=Math.max(0,(this.crime.bounty||0)-6),this.crime.wanted<=0&&(this.crime.bounty=0,this.ui.toast("Muhafızlar izini kaybetti. Artık aranmıyorsun.","good",4200))))},payFine(){const n=Math.ceil(this.crime.bounty||0);if(!(n<=0)){if(this.gold<n){this.ui.toast("Kefaleti ödeyecek kadar akçen yok. ("+Si(n)+" akçe gerekli)","warn");return}this.gold-=n,this.stats.fines=(this.stats.fines||0)+n,this.crime.wanted=0,this.crime.bounty=0,this.reputation.guard=ye((this.reputation.guard||0)+2,-100,100);for(const t of this.npcs)t.isGuard&&(t.hostile=!1,t.aggroed=!1,t.health=t.maxHealth);this.audio.coin(),this.ui.toast("Kefaleti ödedin. Muhafızlar artık peşinde değil.","good",4200),this.closeDialogue()}},updateDiscovery(n){if(this.discoveryTimer=(this.discoveryTimer||0)-n,this.discoveryTimer>0)return;this.discoveryTimer=.7;const t=this.player.position,e=this.world.getLocation(t.x,t.z);e&&e.key!=="wild"&&!this.seenPlaces.has(e.key)&&(this.seenPlaces.add(e.key),this.ui.toast("Yeni bölge keşfedildi: "+e.name,"quest",4200));for(const i of nr)this.discovered.has(i.id)||Math.hypot(t.x-i.x,t.z-i.z)<17&&(this.discovered.add(i.id),this.ui.toast("Hızlı seyahat noktası: "+i.name,"good",3600))},fastTravel(n){const t=nr.find(s=>s.id===n);if(!t)return;if(!this.discovered.has(n)){this.ui.toast("Bu yeri henüz keşfetmedin.","warn");return}if(this.inCombat){this.ui.toast("Çatışma sırasında seyahat edemezsin. Önce kurtul.","warn");return}if(this.player.health<25){this.ui.toast("Bu kadar yaralıyken yola çıkmak intihardır. Önce iyileş.","warn");return}const e=Math.hypot(this.player.position.x-t.x,this.player.position.z-t.z);let i=ye(e/75,.3,3);for(this.world.time+=i;this.world.time>=24;)this.world.time-=24,this.stats.days++;this.player.position.set(t.x,xt(t.x,t.z),t.z),this.player.velocity.set(0,0,0),this.player.yaw=Math.atan2(-(t.x-95),-(t.z+70)),this.player.mounted=!1,this.horse&&(this.horse.mounted=!1,this.horse.root.visible=!0,this.horse.pos.set(t.x+2.2,xt(t.x+2.2,t.z+1.2),t.z+1.2),this.horse.root.position.copy(this.horse.pos)),this.audio.horse(),this.ui.closePause(),this.ui.toast("Yol "+i.toFixed(1).replace(".",",")+" saat sürdü. "+t.name+"'a vardın.","good",4200)},setupCustomInteractables(){const n=Fv(),t=-56.6,e=55.4;n.position.set(t,xt(t,e)+.08,e),n.rotation.set(.08,.5,.16),n.scale.setScalar(1.15),this.world.group.add(n),this.world.registerInteract(n,{type:"pickup",item:"balaban_kilici",label:"Balaban'ın kılıcını al",id:"balaban_sword"}),this.customSword=n},handleInteractable(n,t){if(t)switch(t.type){case"herb":if(t.taken)return;t.taken=!0,n.object.visible=!1,this.addItem("adacayi",1),this.audio.pickup();{const e=this.questState.otlar,i=this.inventory.adacayi?.qty||0;e.active&&!e.done&&e.stage===0?i>=3?this.advanceQuest("otlar",1):this.ui.toast("Adaçayı topladın. ("+i+"/3)","good"):this.ui.toast("Adaçayı topladın. Şifacı Nurbanu bunu iyi parayla alır.","good")}break;case"chest":this.openChest(t,n);break;case"bed":this.restMenu();break;case"well":this.player.heal(5),this.player.stamina=Math.min(this.player.maxStamina,this.player.stamina+6),this.audio.drink(),this.ui.toast("Buz gibi kuyu suyu içtin. Biraz can ve nefes kazandın.","good");break;case"notice":this.readNotice(t.id);break;case"signpost":this.readSign(t.id);break;case"dummy":this.trainDummy();break;case"target":this.useTarget();break;case"clue":this.handleClue();break;case"cage":this.handleCage();break;case"pickup":if(t.taken)return;if(t.taken=!0,n.object.visible=!1,this.addItem(t.item,1),this.audio.pickup(),t.item==="balaban_kilici"){this.ui.toast("Balaban'ın kılıcını buldun. Hanın önündeki şövalyeye götür.","quest",4600);const e=this.questState.balaban;e.active&&!e.done&&e.stage===1&&this.advanceQuest("balaban",2)}break;default:this.ui.toast("Bunu şimdi kullanamazsın.","info")}},openChest(n,t){if(n.opened){this.ui.toast("Sandık boş.","info");return}if(n.locked&&!n.unlocked){if(!this.hasItem("maymuncuk")){this.ui.toast("Sandık kilitli. Maymuncuk gerekiyor.","warn");return}if(!Ps(.62+(this.player.crouched?.1:0))){this.ui.toast("Kilit açılmadı. Maymuncuk eğildi, sabrın tükendi.","warn"),Ps(.35)&&this.removeItem("maymuncuk",1,!0),this.commitCrime(1,"Bir kilidi zorladın"),this.audio.block();return}n.unlocked=!0,this.commitCrime(1,"Bir sandığın kilidini açtın"),this.audio.door()}if(!n.lootItems){const e=th[n.loot]||th.house;n.lootItems=e.items.map(([i,s])=>({id:i,qty:s})),n.lootGold=e.gold}this.openLoot({title:"Sandık",sub:n.locked?"Kilitli sandık · "+(n.loot||"eşya"):"Ahşap sandık · "+(n.loot||"eşya"),items:n.lootItems,gold:n.lootGold,chest:n})},openLootEntity(n){if(!n||n.looted){this.ui.toast("Bu ceset zaten yağmalandı.","info");return}if(!n.lootData){const t=n.loot||[];n.lootData={items:t.map(e=>({id:e.id,qty:e.qty||1})),gold:0}}if(!n.lootData.items.length&&!n.lootData.gold){this.ui.toast("Cesette değerli bir şey yok.","info"),n.looted=!0;return}this.openLoot({title:n.name+" · Ceset",sub:n.title||"Soğumuş bir beden",items:n.lootData.items,gold:n.lootData.gold,entity:n})},openLoot({title:n,sub:t,items:e,gold:i,entity:s,chest:a}){this.currentLoot={title:n,sub:t,items:e,gold:i,entity:s,chest:a},this.ui.openModal(n,t,""),this.renderLootModal()},renderLootModal(){const n=this.currentLoot;if(!n)return;this.ui.el["modal-title"].textContent=n.title,this.ui.el["modal-sub"].textContent=n.sub||"";let t="";n.items.forEach((e,i)=>{const s=Se[e.id];s&&(t+='<div class="loot-row"><span class="inv-ico">'+this.itemIcon(s.icon)+'</span><span class="loot-name">'+s.name+'<span class="loot-sub"> · '+(s.weight*e.qty).toFixed(1).replace(".",",")+' okka</span></span><span class="loot-qty">×'+e.qty+'</span><button class="btn" data-action="takeLoot" data-id="'+i+'">Al</button></div>')}),!t&&!n.gold&&(t='<div class="settings-note">İçinde değerli bir şey kalmadı.</div>'),this.ui.el["modal-content"].innerHTML='<div class="loot-list">'+t+'</div><div class="loot-foot"><span class="shop-coin">'+this.itemIcon("coin")+" "+Si(n.gold||0)+' akçe</span><span style="display:flex;gap:8px"><button class="btn primary" data-action="takeAllLoot"'+(!n.items.length&&!n.gold?" disabled":"")+'>Hepsini Al</button><button class="btn" data-action="closeModal">Kapat</button></span></div><div class="settings-note" style="margin-top:10px">Çalıntı eşya satılırken daha az eder ve dikkat çeker. Ceset yağmalamak kanun önünde her zaman temiz değildir.</div>'},markLootSource(){const n=this.currentLoot;n&&!n.items.length&&!n.gold&&(n.entity&&(n.entity.looted=!0,n.entity.lootData=null),n.chest&&(n.chest.opened=!0))},takeLoot(n){const t=this.currentLoot;if(!t)return;const e=t.items[n];e&&(this.addItem(e.id,e.qty,{stolen:!!t.chest}),this.stats.stolen=(this.stats.stolen||0)+e.qty,t.items.splice(n,1),this.audio.pickup(),this.markLootSource(),this.renderLootModal())},takeAllLoot(){const n=this.currentLoot;if(n){for(const t of n.items)this.addItem(t.id,t.qty,{stolen:!!n.chest});this.stats.stolen=(this.stats.stolen||0)+n.items.reduce((t,e)=>t+e.qty,0),n.gold&&(this.gold+=n.gold,this.stats.earned=(this.stats.earned||0)+n.gold,this.audio.coin()),n.items.length=0,n.gold=0,this.markLootSource(),this.renderLootModal(),this.ui.toast("Sandıktaki her şeyi aldın.","good")}},itemIcon(n){return'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+({sword:'<path d="M14.5 3.5h6v6L10 20l-6-6L14.5 3.5Z"/>',coin:'<circle cx="12" cy="12" r="8"/><path d="M9 9h6M9 15h6M12 7v10"/>',bread:'<path d="M4 12c0-4 3.5-7 8-7s8 3 8 7c0 3-2 4-2 6 0 2-2 3-6 3s-6-1-6-3c0-2-2-3-2-6Z"/>',armor:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/>'}[n]||'<circle cx="12" cy="12" r="7"/>')+"</svg>"},restMenu(){this.ui.openModal("Dinlen","Yaralarını sar, zaman geçir ve kaydet",`
      <div style="max-width:560px">
        <p style="font-style:italic;color:#b7a57f;line-height:1.5">Sıcak bir yatak, kapalı bir kapı ve birkaç saatlik unutuluş. Kefaret Vadisi uyurken bile nefes alır.</p>
        <div class="settings-actions" style="margin-top:18px">
          <button class="btn primary" data-action="rest" data-id="8">Sabaha kadar uyu</button>
          <button class="btn" data-action="rest" data-id="4">Dört saat dinlen</button>
          <button class="btn" data-action="rest" data-id="1">Bir saat dinlen</button>
          <button class="btn" data-action="closeModal">Vazgeç</button>
        </div>
        <div class="settings-note" style="margin-top:12px">Uyumak canını ve nefesini yeniler. Otomatik kayıt açıksa oyun burada kaydedilir.</div>
      </div>`)},rest(n){const t=Number(n)||1;if(t>=8)this.world.time=7,this.stats.days++;else for(this.world.time+=t;this.world.time>=24;)this.world.time-=24,this.stats.days++;this.player.health=Math.min(this.player.maxHealth,this.player.health+25+t*8),this.player.stamina=this.player.maxStamina,this.player.bleed=0,this.settings.autoSave&&this.saveGame(!1),this.ui.closeModal(),this.ui.toast("Dinlendin. Canın yenilendi, nefesin tazelendi.","good",3800)},readNotice(n){const t=n==="ilan_city",e=t?'<p>Demirhisar Meclisi’nin fermanı: Pazar yerinde silah taşımak yasaktır. Hasan Ağa’nın tahıl vergisi bu ay iki katına çıkarılmıştır. Kara Pençe’ye yardım edenler, Lord Orhan’ın adaletiyle yüzleşecektir.</p><p style="margin-top:12px;color:#9d8d70;font-style:italic">Altında silinmiş bir not: “Kervan yolu üç gün kapalı. Keresteler kuzeye, vergisiz gidecek.”</p>':'<p>Karaağaç İlanları: Demirci Yusuf’un dükkânı yangında kül oldu. Muhtar Bekir, olayla ilgili bilgi verene 20 akçe vaat ediyor. Kara Pençe haydutları orman yolunda görüldü; yolcuların kalabalık gitmesi rica olunur.</p><p style="margin-top:12px;color:#9d8d70;font-style:italic">Köşeye çiviyle tutturulmuş başka bir kâğıt: “Elif’i gören var mı? İsmail — Hayat Çiftliği.”</p>';this.ui.openModal(t?"Şehir İlanları":"Köy İlanları","Mumla kararmış, yağmurla yıkanmış kâğıtlar",e+'<div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Kapat</button></div>')},readSign(n){const t={sign_village:"Kuzeybatı: Karaçam Ormanı ve Sazlı Göl. Doğu: Demirhisar. Güney: Hayat Çiftliği. Yolcular, karanlık bastırmadan hanı bulsun.",sign_city:"Demirhisar Kapısı. Pazar yeri doğuda, kale kuzeyde. Silahlarınızı muhafızlara bildirin.",sign_farm:"Hayat Çiftliği — İsmail’in toprağı. Buğday ambarlarına izinsiz girmek hırsızlıktır."};this.ui.openModal("Yol İşareti","Yıpranmış ahşap, solmuş boya",'<p style="line-height:1.6">'+(t[n]||t.sign_village)+'</p><div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Kapat</button></div>')},trainDummy(){this.audio.whoosh(.35,.7),this.player.stamina=Math.min(this.player.maxStamina,this.player.stamina+8);const n=["Talim kuklasını dövdün. Kılıç kolun biraz daha alıştı.","Nefesini tutup savurdun. Kukla sallandı, sen durmadın.","Birkaç vuruş daha. Ter, çelikten daha iyi öğretir."];this.ui.toast(Nn(n),"good")},useTarget(){if(!this.hasItem("yolcu_yayi")&&!this.hasItem("demir_kilic")){this.ui.toast("Nişan tahtasına bakıyorsun. Elinde bir şey yok.","info");return}this.audio.arrow(),Ps(.55)?(this.addItem("ok",1),this.ui.toast("Tahtadaki oklardan birini geri aldın. (+1 ok)","good")):this.ui.toast("Ok tahtaya saplandı, ucu kırıldı. İyi atış, kötü şans.","info")},handleClue(){const n=this.questState.kuller;n.active&&!n.done&&n.stage===1?(this.advanceQuest("kuller",2),this.ui.openModal("Kül Yığını","Demirci Yusuf’un yıkılmış ocağı",'<p>Külün arasında yanmamış bir bez parçası var. Üzerinde koyu lekeler ve taze kan kokusu. Bez, Kara Pençe’nin kamp ateşlerinde kullanılan katranlı çuval bezine benziyor.</p><p style="margin-top:12px;color:#9d8d70;font-style:italic">Bu bir kaza değil. Biri ocağı kasten yakmış, biri de burada yaralanmış.</p><div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Bezi al ve Nurbanu’ya götür</button></div>'),this.audio.quest()):!n.active||n.stage===0?this.ui.openModal("Kül Yığını","Demirci Yusuf’un yıkılmış ocağı",'<p>Kül hâlâ ılık. Ama buraya bakmadan önce annenle konuşmalısın; o, bu yangının ardındaki hikâyeyi biliyor gibi.</p><div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Geri çekil</button></div>'):this.ui.openModal("Kül Yığını","Demirci Yusuf’un yıkılmış ocağı",'<p>Kül, kömür ve erimiş demir. Burada artık öğrenecek yeni bir şey yok. Nurbanu bezi incelemeyi bekliyor.</p><div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Kapat</button></div>')},handleCage(){const n=this.questState.elif;if(n.active&&!n.done&&n.stage===1){const t=this.npcs.find(e=>e.id==="elif");if(t&&!t.freed){this.freeElif(t);return}}this.ui.openModal("Kafes","Kara Pençe Kampı",'<p>Ahşap kafesin kilidi paslı ama sağlam. İçeride biri varmış gibi saman ezilmiş, küçük bir mendil parçası kalmış. Kafesi zorlamak gürültü çıkarır; kampın ortasında bu iyi bir fikir değil.</p><div class="settings-actions" style="margin-top:16px"><button class="btn primary" data-action="closeModal">Uzaklaş</button></div>')},tryPickpocket(n){if(!n||n.dead)return;if(!this.player.crouched){this.ui.toast("Yankesicilik için çömelmelisin. (C)","warn");return}const t=.48+(this.player.crouched?.16:0)+(this.reputation.bandit||0)/700;if(Ps(ye(t,.25,.86))){const e=to(4,18);this.gold+=e,this.stats.stolen=(this.stats.stolen||0)+1,this.reputation.bandit=ye((this.reputation.bandit||0)+1,-100,100),this.audio.coin(),this.ui.toast("Kesesinden "+e+" akçe yürüttün. Kimse fark etmedi.","good",4e3),this.closeDialogue()}else this.commitCrime(2,"Yankesicilik yaparken yakalandın"),n.hostile=!0,n.aggroed=!0,this.closeDialogue(),this.ui.toast(n.name+" seni yakaladı! Bağırıyor.","warn",4200)},openShop(n){this.shopNpc=n,this.dialogueOpen&&(this.dialogueOpen=!1,this.ui.el.dialogue.classList.add("hidden")),this.ui.openModal(n.name+" · Ticaret",n.title||"Alışveriş",""),this.renderShopModal()},shopRep(n){return n.faction==="city"?this.reputation.city||0:n.faction==="clergy"?this.reputation.clergy||0:this.reputation.village||0},renderShopModal(){const n=this.shopNpc;if(!n)return;const t=eh[n.id]||eh.suleyman,e=this.shopRep(n),i=1.45-e/320,s=.42+e/650;let a="";for(const c of t){const l=Se[c];if(!l)continue;const h=Math.max(1,Math.round(l.value*i));a+='<div class="shop-row"><span class="inv-ico">'+this.itemIcon(l.icon)+'</span><span class="shop-name">'+l.name+'</span><span class="shop-price">'+Si(h)+' akçe</span><button class="btn" data-action="buy" data-id="'+c+'"'+(this.gold<h?" disabled":"")+">Al</button></div>"}let r="";const o=Object.keys(this.inventory).filter(c=>this.hasItem(c)&&Se[c]);o.sort((c,l)=>(Se[c]?.name||"").localeCompare(Se[l]?.name||"","tr"));for(const c of o){const l=Se[c],h=this.inventory[c],d=Math.max(1,Math.round(l.value*s*(h.stolen?.6:1))),u=this.player.equipped.weapon===c||this.player.equipped.armor===c||this.player.equipped.bow===c;r+='<div class="shop-row"><span class="inv-ico">'+this.itemIcon(l.icon)+'</span><span class="shop-name">'+l.name+(h.stolen?' <span class="stolen-tag">Çalıntı</span>':"")+'</span><span class="shop-price">'+Si(d)+' akçe</span><button class="btn" data-action="sell" data-id="'+c+'"'+(u?' disabled title="Kuşanılmış eşya satılamaz"':"")+">Sat</button></div>"}r||(r='<div class="settings-note">Satacak bir şeyin yok.</div>'),this.ui.el["modal-title"].textContent=n.name+" · Ticaret",this.ui.el["modal-sub"].textContent=n.title||"Alışveriş",this.ui.el["modal-content"].innerHTML='<div class="shop-coin" style="margin-bottom:12px">'+this.itemIcon("coin")+" Kesende "+Si(this.gold)+' akçe</div><div class="shop-columns"><div><div class="shop-col-title">SATIN AL</div>'+a+'</div><div><div class="shop-col-title">SAT</div>'+r+'</div></div><div class="settings-note" style="margin-top:12px">İtibarın fiyatları etkiler. Çalıntı eşya daha az eder; kuşanılmış eşya satılamaz.</div><div class="settings-actions" style="margin-top:12px"><button class="btn" data-action="closeModal">Kapat</button></div>'},buyItem(n){const t=Se[n];if(!t||!this.shopNpc)return;const e=Math.max(1,Math.round(t.value*(1.45-this.shopRep(this.shopNpc)/320)));if(this.gold<e){this.ui.toast("Yeterli akçen yok.","warn");return}this.gold-=e,this.addItem(n,1),this.audio.coin(),this.ui.toast(t.name+" satın aldın. (−"+e+" akçe)","good"),this.renderShopModal()},sellItem(n){const t=Se[n];if(!t||!this.shopNpc||!this.hasItem(n))return;if(this.player.equipped.weapon===n||this.player.equipped.armor===n||this.player.equipped.bow===n){this.ui.toast("Kuşandığın eşyayı satamazsın.","warn");return}const e=this.inventory[n],i=Math.max(1,Math.round(t.value*(.42+this.shopRep(this.shopNpc)/650)*(e.stolen?.6:1)));this.removeItem(n,1,!0),this.gold+=i,this.stats.earned=(this.stats.earned||0)+i,this.audio.coin(),this.ui.toast(t.name+" sattın. (+"+i+" akçe)","good"),this.renderShopModal()},changeSetting(n,t){this.settings[n]=t,(n==="music"||n==="sfx")&&this.audio.setVolumes(this.settings.music,this.settings.sfx),n==="godMode"&&(this.godMode=!!t),n==="quality"&&this.applyQuality(t),n==="hints"&&(this.ui.el["controls-hint"].style.display=t?"":"none"),this.saveSettings()},toggleSetting(n){this.changeSetting(n,!this.settings[n]),this.ui.refreshPause()},setQuality(n){this.changeSetting("quality",n),this.ui.refreshPause()},resetSettings(){this.settings={sensitivity:1,music:.55,sfx:.8,invertY:!1,hints:!0,autoSave:!0,quality:"high",godMode:!1},this.godMode=!1,this.saveSettings(),this.applySettings(),this.ui.refreshPause(),this.ui.toast("Ayarlar varsayılana döndü.","good")},uiAction(n,t,e){switch(n){case"select":this.selectedItem=t,this.ui.refreshPause();break;case"equip":this.equipItem(t),this.selectedItem=t,this.ui.refreshPause();break;case"use":this.useItem(t),this.ui.refreshPause();break;case"drop":this.dropItem(t);break;case"travel":this.fastTravel(t);break;case"toggle":this.toggleSetting(t);break;case"quality":this.setQuality(t);break;case"save":this.saveSettings(),this.ui.toast("Ayarlar kaydedildi.","good");break;case"resetSettings":this.resetSettings();break;case"closeModal":this.ui.closeModal();break;case"buy":this.buyItem(t);break;case"sell":this.sellItem(t);break;case"takeLoot":this.takeLoot(parseInt(t,10));break;case"takeAllLoot":this.takeAllLoot();break;case"rest":this.rest(parseFloat(t));break;case"payFine":this.payFine();break}},onEntityDeath(n){if(n){if(n.def){const t=n;t.id==="dogan"?(this.stats.kills=(this.stats.kills||0)+1,this.questState.kuller.active&&!this.questState.kuller.done&&this.advanceQuest("kuller",5),this.addItem("babasinin_cekici",1),this.addItem("hasan_mektubu",1),this.gold+=40,this.stats.earned=(this.stats.earned||0)+40,t.lootData={items:[{id:"savas_baltasi",qty:1},{id:"altin_kupa",qty:1}],gold:35},t.looted=!1,this.ui.questBanner("Görev Güncellendi",Li.kuller.title,"Yusuf’un çekicini ve mektubu Muhtar Bekir’e götür."),this.ui.toast("Doğan düştü. Yusuf’un çekici ve mühürlü mektup artık sende.","quest",5e3),this.audio.quest()):t.isEnemy?(this.stats.kills=(this.stats.kills||0)+1,this.reputation.village=ye((this.reputation.village||0)+1,-100,100),t.lootData={items:[{id:Nn(["savas_baltasi","avci_bicagi","demir_kilic"]),qty:1},{id:Nn(["bira","ekmek","sargi_bezi"]),qty:1}],gold:to(3,16)},t.looted=!1,this.ui.toast("Kara Pençe üyesi öldü. Cesedi yağmalayabilirsin.","good")):(this.stats.kills=(this.stats.kills||0)+1,this.commitCrime(5,"Masum birini öldürdün"),this.reputation.village=ye((this.reputation.village||0)-20,-100,100),this.reputation.clergy=ye((this.reputation.clergy||0)-10,-100,100),t.lootData={items:[{id:Nn(["ekmek","peynir","corba","sargi_bezi"]),qty:1},{id:"gumus_yuzuk",qty:Ps(.3)?1:0}].filter(e=>e.qty>0),gold:to(2,12)},t.looted=!1,this.ui.toast("Bir can aldın. Bu vadide unutulmaz.","warn",4600)),t.faction==="guard"&&this.commitCrime(6,"Bir muhafızı öldürdün"),this.audio.death();return}n.loot&&(n.lootData={items:n.loot.map(t=>({id:t.id,qty:t.qty||1})),gold:0},n.looted=!1),this.audio.death()}}},wt=n=>({label:"Hoşça kal.",action:()=>n.closeDialogue()}),xy=["Kara Pençe eskiden sadece kervan keserdi. Şimdi köyleri yakıyor. Bu işin arkasında parası olan biri var.","Demirhisar’da buğday fiyatı iki katına çıktı. Ambarlar dolu ama halk aç. Hasan Ağa’ya sorarsan “tanrının takdiri” dermiş.","Karaçam’da bir kız kayboldu derler. İsmail’in kızı Elif. Çiftlikte kimse konuşmuyor ama gözler her şeyi söylüyor.","Peder Anton, günahların bedelini akçeyle ölçüyor. Ama kilisenin kapısı aç kalanlara da açık.","Kalede bir şövalye var; Balaban derler. Kılıcını kaybetmiş, kendini de. Handa sabahlara kadar içiyor.","Yusuf’un ocağı yanmadan önce iki yabancı görmüşler. Biri topallıyormuş. Küllerin arasında iz kalmıştır belki.","Sazlı Göl’ün kıyısında adaçayı bol. Şifacı Nurbanu iyi para veriyor; ama gece orada yalnız kalma.","Muhafızlar rüşvet alıyor. Kefaleti ödemek, bazen adaletten daha hızlıdır.","Ozan’ın yayı var ama oku yok. Ormanda geyik avlayan adamın gözleri, karnından daha aç."],_y={openNpcDialogue(n){if(!n||n.dead)return;this.currentNpc=n,this.audio.uiClick();const t=n.id;t==="aysel"?this.ayselDialogue(n):t==="bekir"?this.bekirDialogue(n):t==="suleyman"?this.suleymanDialogue(n):t==="nurbanu"?this.nurbanuDialogue(n):t==="kerim"?this.kerimDialogue(n):t==="peder"?this.pederDialogue(n):t==="kemal"?this.kemalDialogue(n):t==="balaban"?this.balabanDialogue(n):t==="ozan"?this.ozanDialogue(n):t==="ismail"?this.ismailDialogue(n):t==="hasan"?this.hasanDialogue(n):t==="orhan"?this.orhanDialogue(n):t==="lutfi"?this.lutfiDialogue(n):n.isGuard?this.guardDialogue(n):t==="elif"?this.openElifDialogue(n):this.genericDialogue(n)},say(n,t,e){this.ui.openDialogue(n,t,e)},genericDialogue(n){const t=this.world.time,e=t<6?"Bu saatte ayakta mısın? Karanlıkta dolaşmak iyi sonuç vermez.":t<12?"Günaydın, yolcu. İşin gücün rast gitsin.":t<18?"Gün batmadan işini bitir. Yollar akşam olunca değişir.":"Akşam oldu. Ocağımız sıcak, ama kapımız herkese açık değil.",i=[{label:"Vadide ne var ne yok?",action:()=>this.say(n,Nn(xy),[{label:"Başka bir şey sor.",action:()=>this.genericDialogue(n)},wt(this)])},{label:"Yankesicilik yap.",action:()=>this.tryPickpocket(n),disabled:!this.player.crouched,req:this.player.crouched?"":"Çömel (C)"},wt(this)];this.say(n,e,i)},ayselDialogue(n){const t=this.questState.kuller;if(t.done){this.say(n,"Küller savruldu, oğlum. Ama sen hâlâ aynı ateşin içindesin. Yusuf’un çekici yerinde; adın köyde saygıyla anılıyor. Yine de her gece kapıyı iki kez kilitliyorum.",[{label:"Korkma anne. Artık buradayım.",action:()=>this.say(n,"Biliyorum. Ama krallıklar bile bir gecede yıkılır. Sen sadece kendi ateşini koru.",[wt(this)])},wt(this)]);return}t.stage===0?this.say(n,"Bilal... Sonunda. Ocağın külü hâlâ sıcak. Yusuf’un dükkânı yandı, çekici kayıp. Muhtar Bekir kapıları kapattı, kimseyle konuşmuyor. Ben bu işin kaza olduğuna inanmıyorum.",[{label:"Anne, dün gece ne oldu?",action:()=>this.say(n,"Gece yarısı at sesleri duydum. Sonra bir çığlık, sonra duman. Sabah olduğunda Yusuf’un ocağı közden ibaretti. Kapısında kanlı bir bez vardı; aldım, sakladım. Korktum, oğlum.",[{label:"Kül yığınını inceleyeceğim.",action:()=>{this.advanceQuest("kuller",1),this.closeDialogue(),this.ui.toast("Demirci ocağındaki kül yığınını incele. Köyün batısında.","quest",4600)}},{label:"Babama ne oldu?",action:()=>this.say(n,"Baban bu köyde herkesin çekicini tamir etti. Bazı borçları vardı, bazı sırları da. Yusuf öldüğünde onunla birlikte bir defter de yandı. O defteri bulursan, belki babanın kimlere borçlu olduğunu öğrenirsin.",[{label:"Külü inceleyeceğim.",action:()=>{this.advanceQuest("kuller",1),this.closeDialogue()}},wt(this)])}])},{label:"Sana yardım edeceğim.",action:()=>{this.advanceQuest("kuller",1),this.closeDialogue(),this.ui.toast("Demirci ocağındaki kül yığınını incele.","quest",4200)}},wt(this)]):t.stage===1?this.say(n,"Ocağın külüne bak. Ama dikkatli ol; orada bir şey saklı olabilir. Küller bazen hatırlar.",[wt(this)]):t.stage===2?this.say(n,"Bez mi? Nurbanu’ya götür. O, kanı ve otu bizden iyi tanır. Şifacı kulübesi köyün kuzeybatısında.",[wt(this)]):t.stage===3?this.say(n,"Handa Süleyman’a sor. O, herkesin borcunu bilir; kendi borcunu da saklar. Ama karnını doyurmadan konuşmaz.",[wt(this)]):t.stage===4?this.say(n,"Karaçam Ormanı’ndaki kampı bul. Doğan’ı bulursan... onu bana getirme. Adaleti kendi elinle tut. Ama önce hayatta kal.",[wt(this)]):this.say(n,"Bekir’e git. Yusuf’un çekici ve mektup sende. Muhtar, bu köyün gerçeğini senden duymalı.",[wt(this)])},bekirDialogue(n){const t=this.questState.kuller;t.active&&!t.done&&t.stage===5?this.say(n,"Demek Doğan öldü. Kara Pençe’nin reisi... Bu köy için büyük bir gün. Çekici ve mektubu getirdin mi?",[{label:"Çekici ve mektubu getirdim.",action:()=>{this.gold+=80,this.stats.earned=(this.stats.earned||0)+80,this.reputation.village=ye((this.reputation.village||0)+10,-100,100),this.advanceQuest("kuller",6),this.say(n,"Yusuf’un çekici... Babanın elinden çıkmış son iş. Ve bu mektup... Hasan Ağa’nın mührü. Demek şehirdeki o kibirli adam, haydutlara ödeme yapıyor. Demirhisar’a git. Mektubu ona göster, sonra Lord Orhan’a sun. Bu köyün kefareti senin elinde.",[{label:"Hasan Ağa’yı bulacağım.",action:()=>{this.closeDialogue(),this.ui.toast("Demirhisar’da Hasan Ağa’yı bul. Pazar yerinde ya da kalede.","quest",4800)}},wt(this)])}},{label:"Biraz daha anlat.",action:()=>this.say(n,"Doğan, Kara Pençe’yi demirle besliyordu. Hasan Ağa tahıl ambarlarını kontrol ediyor; haydutlar da yolları. Bir el diğerini yıkıyor. Bu mektup, ikisini de asacak kadar ağır.",[wt(this)])},wt(this)]):t.stage===6?this.say(n,"Hasan Ağa’yı Demirhisar’da bul. Pazar yerinde ya da kalede. Mektubu göstermeden önce etrafını kolla; o adamın kesesi kadar dili de uzundur.",[wt(this)]):t.stage>=7?this.say(n,"Lord Orhan’a git. Bu köyün adını temizleyecek olan sensin. Ben burada kalıp ocakları yakacağım. Döndüğünde bir tabak sıcak çorba hazır olacak.",[wt(this)]):this.say(n,"Karaağaç’ın kapısı herkese açık, ama derdi olan herkese değil. Senin derdin ne, Bilal?",[{label:"Yusuf’un ölümü hakkında ne biliyorsun?",action:()=>this.say(n,"Yusuf iyi bir demirciydi, kötü bir iş adamı. Borçlarını kapatmak için kuzeye kereste taşıdığını söylerlerdi. Ama son kervanı hiç dönmedi. Gerisini bilmiyorum; bilenler de konuşmuyor.",[wt(this)])},{label:"Köyde iş var mı?",action:()=>this.say(n,"Herkesin bir işi var. Senin işin, bu köyün küllerini temizlemek. Annenle konuş; o, bu işin nereden başladığını biliyor.",[wt(this)])},wt(this)])},suleymanDialogue(n){const t=this.questState.kuller;if(t.active&&!t.done&&t.stage===3){this.say(n,"Kara Pençe mi? Bu vadide herkes onlardan korkar. Ama korkunun da bir fiyatı var. Doğan’ın kampı Karaçam Ormanı’nın derinliklerinde; eski avcı patikasını takip et. Yalnız gidersen dönmezsin.",[{label:"Kampın yerini söyle, gerisini bana bırak.",action:()=>{this.advanceQuest("kuller",4),this.say(n,"Köyden çık, orman yolunu batıya doğru takip et. Sazlı Göl’ü geçtikten sonra kuzeye sap. Duman görürsen ateşe değil, gölgelere bak. Doğan pusu kurmayı sever. Yanında en az iki ok ve sağlam bir kalkan olsun.",[{label:"Bir şeyler satın al.",action:()=>this.openShop(n)},wt(this)])}},{label:"Bir şeyler satın al.",action:()=>this.openShop(n)},wt(this)]);return}this.say(n,"Ala Geyik’e hoş geldin. Sıcak çorba, arpa birası ve daha sıcak dedikodular. Ne arzu edersin?",[{label:"Bir şeyler satın al.",action:()=>this.openShop(n)},{label:"Kara Pençe hakkında ne biliyorsun?",action:()=>this.say(n,"Doğan’ın adamları köyleri yakmaz, sadece korkutur. Ama Yusuf’un ocağı farklıydı; orada bir şey arıyorlardı. Belki bir defter, belki bir mühür. Sen annene sor, o daha iyi bilir.",[wt(this)])},{label:"Balaban nerede?",action:()=>this.say(n,"Şövalye mi? Şu köşede, kendi kadehinin dibinde. Kılıcını kaybettiğini söylüyor. Bence kılıcı değil, kendini kaybetti. Yine de iyi bir hikâye anlatır.",[wt(this)])},wt(this)])},nurbanuDialogue(n){const t=this.questState.kuller;if(t.active&&!t.done&&t.stage===2){this.say(n,"Kanlı bez mi? Ver bakayım. ... Bu katran ve çuval bezi. Kara Pençe’nin kamp ateşlerinde kullanılır. Kan taze; yaralı biri buradan geçmiş. Yusuf’un ocağını yakan, kendi de yanmış.",[{label:"Demek Kara Pençe yaptı.",action:()=>{this.advanceQuest("kuller",3),this.say(n,"Öyle görünüyor. Ama bir haydut neden bir demirci ocağını yaksın? Yusuf bir şey saklıyordu. Handa Süleyman’a sor; o, herkesin borcunu bilir. Karşılığında bir kase çorba ister, eminim.",[{label:"Sağ ol, Nurbanu.",action:()=>this.closeDialogue()},wt(this)])}},{label:"Yarayı sen sarabilir misin?",action:()=>this.healService(n)},wt(this)]);return}const e=this.questState.otlar,i=[];!e.done&&!e.active?i.push({label:"Şifacının bahçesi için ot toplayabilirim.",action:()=>{this.startQuest("otlar",0),this.say(n,"Adaçayı lazım. Göl ve orman kıyısındaki yamaçlarda yetişir. Üç demet yeter. Ama gece toplarsan, kökleriyle birlikte sök; sabah toplarsan yapraklarını. Acele etme, ot da insan gibidir: aceleyle toplanan çabuk solar.",[{label:"Üç demet getireceğim.",action:()=>this.closeDialogue()},wt(this)])}}):e.active&&!e.done&&((this.inventory.adacayi?.qty||0)>=3?i.push({label:"Üç demet adaçayı getirdim.",action:()=>{this.removeItem("adacayi",3,!0),this.completeQuest("otlar"),this.addItem("merhem",1),this.closeDialogue()}}):i.push({label:"Otları toplamaya devam edeceğim.",action:()=>this.closeDialogue()})),i.push({label:"Yaralarımı sar.",action:()=>this.healService(n)}),i.push({label:"İlaç ve malzeme satın al.",action:()=>this.openShop(n)}),i.push(wt(this)),this.say(n,e.done?"Bahçem artık dolu. Adaçayının kokusu bile yaraları iyileştirir. Başka bir derdin var mı?":"Kefaret Vadisi’nin otları acıdır ama dürüsttür. Ne arıyorsun, yolcu?",i)},healService(n){if(this.player.health>=this.player.maxHealth-1&&this.player.bleed<=0){this.ui.toast("Yaraların zaten kapalı. Nurbanu gülümsüyor.","info"),this.closeDialogue();return}const t=12;if(this.gold<t){this.ui.toast("İyileşmek için "+t+" akçe gerekiyor.","warn");return}this.gold-=t,this.player.heal(70),this.player.bleed=0,this.audio.drink(),this.ui.toast("Nurbanu yaralarını sardı. (−"+t+" akçe)","good"),this.closeDialogue()},kerimDialogue(n){const t=this.equipmentDamage(),e=Math.max(2,Math.round(t*.7)),i=[];t>0&&i.push({label:"Ekipmanımı bile ("+e+" akçe).",action:()=>{if(this.gold<e){this.ui.toast("Yeterli akçen yok.","warn");return}this.gold-=e;for(const s of[this.player.equipped.weapon,this.player.equipped.armor,this.player.equipped.bow]){const a=this.inventory[s],r=Se[s];a&&r?.durability&&(a.durability=r.durability)}this.audio.hammer?.(),this.audio.uiClick(),this.ui.toast("Kerim ekipmanını biledi. Çelik yeniden konuşuyor.","good"),this.closeDialogue()},disabled:this.gold<e,req:this.gold<e?e+" akçe gerekli":""}),i.push({label:"Ocak hakkında konuş.",action:()=>this.say(n,"Yusuf’un ocağı benim ikinci evimdi. Yangından sonra körüğü tamir ettim ama kimse dükkâna gelmiyor. Korkuyorlar. Sen de korkmalısın belki. Ama korku, iyi bir kılıç gibi bilenmeli.",[wt(this)])}),i.push(wt(this)),this.say(n,t>0?"Ekipmanın yıpranmış. Biley taşı ve biraz akçeyle yeni gibi olur.":"Ocağım sönük ama çekicim sağlam. Bir işin varsa söyle.",i)},equipmentDamage(){let n=0;for(const t of[this.player.equipped.weapon,this.player.equipped.armor,this.player.equipped.bow]){const e=Se[t],i=this.inventory[t];e?.durability&&i?.durability!==void 0&&(n+=Math.max(0,e.durability-i.durability))}return n},pederDialogue(n){this.say(n,"Tanrı’nın evi herkese açıktır, ama günahların bedeli vardır. Ne arıyorsun, evlat?",[{label:"Beni kutsa. (5 akçe bağış)",action:()=>{if(this.gold<5){this.ui.toast("Bağış için 5 akçe gerekiyor.","warn");return}this.gold-=5,this.player.heal(15),this.reputation.clergy=ye((this.reputation.clergy||0)+2,-100,100),this.audio.uiClick(),this.ui.toast("Peder Anton seni kutsadı. İçin biraz daha hafif.","good"),this.closeDialogue()}},{label:"Köyde olanlar hakkında ne düşünüyorsun?",action:()=>this.say(n,"İnsanlar ateşi gördüğünde şeytan sanır. Ama ateşi yakan bir el vardır. O eli bulmak, onu affetmekten daha zordur. Sen affedebilir misin, Bilal?",[wt(this)])},{label:"Kara Pençe’yi affedebilir misin?",action:()=>this.say(n,"Affetmek, unutmak değildir. Ben onların günahını taşımam; sadece kapımı açık tutarım. Gerisini adalet ve kılıç halleder. Sen hangisini seçeceksin?",[wt(this)])},wt(this)])},kemalDialogue(n){const t=this.questState.balaban,e=[];t.active&&!t.done&&t.stage===1&&e.push({label:"Balaban’ın kılıcını gördün mü?",action:()=>{this.advanceQuest("balaban",2),this.say(n,"Kılıç mı? Şövalyenin kılıcı... Onu kuyunun arkasında, çalıların arasında görmüştüm. Ama ben oraya gitmem. Kuyu başında bir hayalet dolaşır derler. Sen git, ben burada dua ederim.",[{label:"Kılıcı alacağım.",action:()=>this.closeDialogue()},wt(this)])}}),e.push({label:"Yankesicilik yap.",action:()=>this.tryPickpocket(n),disabled:!this.player.crouched,req:this.player.crouched?"":"Çömel (C)"}),e.push({label:"Neden dileniyorsun?",action:()=>this.say(n,"Çünkü krallık ekmek vermiyor, sadece dua ediyor. Babam bir keresteciydi; Kara Pençe kervanını soydu, o da beni burada bıraktı. Şimdi ben de insanların artıklarını topluyorum.",[wt(this)])}),e.push(wt(this)),this.say(n,"Bir akçe, bir parça ekmek, bir yudum su... Tanrı dağıtır, ben toplarım.",e)},balabanDialogue(n){const t=this.questState.balaban;if(t.done){this.say(n,"Şövalye Balaban, kılıcına kavuştu. Ama içtiğim şarap hâlâ aynı. Belki kılıç değil, insan kırılmıştır. Yine de senin sağlığına içerim, Bilal!",[{label:"Bir gün seninle dövüşmek isterim.",action:()=>this.say(n,"O gün geldiğinde beni ayık bulma. Sarhoş bir şövalye, ölü bir şövalyeden daha tehlikelidir. Ama söz veriyorum: seni öldürmem.",[wt(this)])},wt(this)]);return}if(!t.active){this.say(n,"Sen... sen de mi kılıcımı arıyorsun? Herkes kılıcımı soruyor, kimse adımı sormuyor. Balaban. Bir zamanlar Demirhisar’ın en iyi şövalyesiydim. Şimdi hanın en iyi müşterisiyim.",[{label:"Kılıcını bulmana yardım edebilirim.",action:()=>{this.startQuest("balaban",1),this.say(n,"Kılıcımı kaybettim. Belki handa, belki kuyunun başında. Dilenci Kemal bir şeyler biliyor olabilir. Ona sor. Ama karşılığında bir şey ister; dilencilerin de gururu var.",[{label:"Kemal’e soracağım.",action:()=>this.closeDialogue()},wt(this)])}},{label:"Neden içiyorsun?",action:()=>this.say(n,"Çünkü ayıkken hatırlıyorum. Bir kuşatmayı, kaybettiğim adamları, kırılan sözümü. Şarap hafızayı bulanıklaştırır, ama kalbi temizlemez.",[wt(this)])},wt(this)]);return}this.hasItem("balaban_kilici")?this.say(n,"Bu... bu benim kılıcım! Kabzasındaki aslan başı hâlâ orada. Nereden buldun?",[{label:"Kılıcını geri getirdim.",action:()=>{this.removeItem("balaban_kilici",1,!0),this.completeQuest("balaban"),this.closeDialogue()}},wt(this)]):this.say(n,"Kemal’e sordun mu? Kılıcım olmadan kendimi çıplak hissediyorum. Bir şövalye için kılıç, sadece demir değildir.",[wt(this)])},ozanDialogue(n){const t=this.questState.av;if(t.done){this.say(n,"Et kurudu, tuzlandı, tütsülendi. Kışın ortasında bile bu vadide taze et kokusu olacak. Sen iyi bir avcı olabilirsin, Bilal. Ama avcı olmak, öldürmekten çok beklemeyi bilmektir.",[wt(this)]);return}if(!t.active){this.say(n,"Karnım aç, yayım kırık, sabrım tükendi. Ormanda geyik var ama ben artık onları göremiyorum. Gözlerim yaşlı, oğlum.",[{label:"Senin için geyik avlayabilirim.",action:()=>{this.startQuest("av",1),this.say(n,"İki parça geyik eti yeter. Ormanın derinliklerinde, gölgeliklerde ara. Rüzgâra karşı yürü, sesini değil kokunu sakla. Ve yavrulu geyiğe ok atma; orman bunu unutmaz.",[{label:"İki parça et getireceğim.",action:()=>this.closeDialogue()},wt(this)])}},{label:"Ormanda neler var?",action:()=>this.say(n,"Geyik, tavşan, tilki... Ve Kara Pençe. Hayvanlar senden korkar, haydutlar korkmaz. İkisi de aynı derecede tehlikelidir.",[wt(this)])},wt(this)]);return}(this.inventory.geyik_eti?.qty||0)>=2?this.say(n,"Et mi getirdin? Kokusu bile beni gençleştirdi.",[{label:"İki parça geyik eti getirdim.",action:()=>{this.removeItem("geyik_eti",2,!0),this.completeQuest("av"),this.addItem("ok",10),this.closeDialogue()}},wt(this)]):this.say(n,"İki parça geyik eti lazım. Ormanın batısında, gölgeliklerde dolaş. Acele etme; iyi avcı, avından önce nefesini saklar.",[wt(this)])},ismailDialogue(n){const t=this.questState.elif;if(t.done){this.say(n,"Elif evde. Her sabah uyanıp onu görüyorum ve her seferinde yeniden inanıyorum. Sen bu çiftliğin borcunu ödedin, Bilal. Buğdayımız, kapımız, soframız senin.",[wt(this)]);return}if(!t.active){this.say(n,"Kızım Elif... İki gün önce ormana gitti, dönmedi. Muhafızlar “kaçtı” diyor. Ama Elif kaçmaz. O, bu çiftliğin en cesur insanıydı. Kara Pençe Kampı’nda olduğunu söylüyorlar.",[{label:"Elif’i bulacağım.",action:()=>{this.startQuest("elif",1),this.say(n,"Kara Pençe Kampı Karaçam Ormanı’nın derinliklerinde. Doğan’ın adamları orada. Yalnız gitme, silahsız gitme. Elif’i bulursan... ona babasının onu beklediğini söyle.",[{label:"Onu bulacağım.",action:()=>this.closeDialogue()},wt(this)])}},{label:"Elif nasıl bir kız?",action:()=>this.say(n,"İnadı babasından, cesareti annesinden. Küçükken kuyuya düşen kuzuyu kurtarmak için kendini kuyuya indirmişti. O kız korkmaz; sadece korktuğunu göstermez.",[wt(this)])},wt(this)]);return}t.stage>=2?this.say(n,"Elif! Elif’im! Nerede? Onu gördün mü?",[{label:"Elif güvende. Onu kurtardım.",action:()=>{this.completeQuest("elif"),this.closeDialogue(),this.ui.toast("Elif babasına kavuştu. Hayat Çiftliği yeniden nefes alıyor.","quest",4800)}},wt(this)]):this.say(n,"Kamp ormanın derinliklerinde. Doğan’ın adamları kalabalık. Elif’i bul, ama önce kendini öldürme. Bir baba iki ceset kaldıramaz.",[wt(this)])},hasanDialogue(n){const t=this.questState.kuller;t.active&&!t.done&&t.stage===6?this.say(n,"Sen de kimsin? Karaağaç’tan bir köylü... Buraya kadar gelmişsin. Cesaret mi, aptallık mı? Mektubu nereden buldun?",[{label:"Yusuf’u sen öldürttün. İtiraf et.",action:()=>this.say(n,"Yusuf borcunu ödeyemedi. Kara Pençe’ye verdiğim para, kereste vergisinin karşılığıydı. Ocağı yakmak benim emrim değildi; Doğan işi fazla ileri götürdü. Ama şimdi ikimiz de aynı yalanın içindeyiz. Bana mektubu ver, 120 akçe al, git.",[{label:"Rüşveti al ve mektubu ver.",action:()=>{this.gold+=120,this.stats.earned=(this.stats.earned||0)+120,this.reputation.city=ye((this.reputation.city||0)+8,-100,100),this.flags.bribed=!0,this.audio.coin(),this.ui.toast("Hasan Ağa’nın kesesinden 120 akçe aldın. Mektup hâlâ sende.","warn",4600),this.closeDialogue()}},{label:"Rüşveti reddet. Mektubu Lord Orhan’a götüreceğim.",action:()=>{this.advanceQuest("kuller",7),this.say(n,"Aptal! Lord Orhan bu mektubu gördüğünde beni asmaz; önce seni bulur. Ama madem bu kadar cesursun, kalenin kapısında görüşürüz.",[{label:"Kalede görüşürüz.",action:()=>this.closeDialogue()},wt(this)])}}])},{label:"Sadece seni uyarmaya geldim.",action:()=>this.closeDialogue()},wt(this)]):t.stage>=7?this.say(n,"Lord Orhan beni bekliyor, değil mi? Git. Ama unutma: bu şehirde adalet, kimin masasındaysa oradadır.",[wt(this)]):this.say(n,"Demirhisar’ın pazarı bereketlidir, ama her bereketin bir vergisi vardır. Sen kimsin, ne satıyorsun?",[{label:"Karaağaç’tan geliyorum.",action:()=>this.say(n,"Karaağaç... Küçük, inatçı bir köy. Yusuf’un ocağı yandı diyorlar. Üzücü. Ama ticaret durmaz, değil mi?",[wt(this)])},wt(this)])},orhanDialogue(n){const t=this.questState.kuller;t.active&&!t.done&&t.stage>=7?this.say(n,"Karaağaç’tan bir elçi. Elinde mühürlü bir mektup var, öyle mi? Ver bakalım.",[{label:"Hasan Ağa’nın mektubunu sun.",action:()=>{this.completeQuest("kuller"),this.closeDialogue()}},{label:"Önce bir şey sormak istiyorum.",action:()=>this.say(n,"Sor bakalım. Ama sarayda soruların da bir bedeli vardır.",[wt(this)])},wt(this)]):t.done?this.say(n,"Kefaret Vadisi’nin adı artık temiz. Hasan Ağa zincire vuruldu, Kara Pençe dağıldı. Ama sen hâlâ buradasın. Bir insan neden kazandığı savaşta kalır, Bilal?",[{label:"Çünkü burada bir hayat var.",action:()=>this.say(n,"Belki. Ya da belki kılıcın kınına sığmıyor. Krallığımda sana her zaman bir yer var; ama önce kendi vadinde bir ev kur.",[wt(this)])},wt(this)]):this.say(n,"Demirhisar Kalesi’ne hoş geldin. Bu taşlar, bu vadinin bütün sırlarını bilir. Sen ne bilmek istersin?",[{label:"Hasan Ağa hakkında ne düşünüyorsun?",action:()=>this.say(n,"Hasan Ağa zengin bir adam. Zengin adamlar faydalıdır, ta ki faydası bitene kadar. Ama sadakatsizlik, en pahalı vergidir.",[wt(this)])},{label:"Kara Pençe’yi neden durdurmuyorsun?",action:()=>this.say(n,"Askerlerim sınırda. Bu vadide kanun, birkaç yorgun muhafız ve birkaç mühürlü mektuptan ibaret. Belki de bu yüzden sana ihtiyacım var.",[wt(this)])},wt(this)])},lutfiDialogue(n){this.say(n,"Ala Geyik’in ocağında şarkılar hiç bitmez. Bir akçe at, bir hikâye dinle. Ya da sadece otur; hanın ateşi seni de ısıtır.",[{label:"Bir şarkı söyle. (2 akçe)",action:()=>{if(this.gold<2){this.ui.toast("Şarkı için 2 akçe gerekiyor.","warn");return}this.gold-=2,this.audio.pluck(220,0,.08,1.4),this.audio.pluck(277,.3,.06,1.2),this.audio.pluck(330,.6,.05,1.6),this.ui.toast("Lutfi bir ağıt tutturdu. Han bir anlığına sustu.","good",4200),this.closeDialogue()}},{label:"Kara Pençe hakkında bir şarkı biliyor musun?",action:()=>this.say(n,"Kara Pençe’nin şarkısı yok. Onların sadece çığlıkları var. Ama Doğan için bir ağıt yaktım; dinlemek istersen bir akçe daha.",[wt(this)])},wt(this)])},guardDialogue(n){const t=Math.ceil(this.crime.bounty||0);if(t>.5){this.say(n,"Dur! Aranıyorsun. Kaçacak yerin yok; bu şehirde her kapıda bir muhafız var. Kefaletini öde ya da kılıcını çek.",[{label:"Cezamı ödeyeceğim. ("+t+" akçe)",action:()=>this.payFine(),disabled:this.gold<t,req:this.gold<t?"Yetersiz akçe":""},{label:"Beni yakalayamazsın.",action:()=>{n.hostile=!0,n.aggroed=!0,this.commitCrime(2,"Bir muhafıza meydan okudun"),this.closeDialogue()}},{label:"Geri çekil.",action:()=>this.closeDialogue()}]);return}this.say(n,"Demirhisar sokaklarında kanun geçerlidir. Silahını kınında tut, dilini de. Ne arıyorsun?",[{label:"Pazar yeri nerede?",action:()=>this.say(n,"Doğuya git. Tezgâhların olduğu yerde Tomas’ı bulursun. Fiyatları pazarlıkla düşürebilirsin; ama muhafızlarla pazarlık olmaz.",[wt(this)])},{label:"Kale nerede?",action:()=>this.say(n,"Kuzeydeki büyük kapıdan geç. Lord Orhan’ın avlusuna silahsız gir. Kılıcını kapıda bırak; biz de bırakırız.",[wt(this)])},{label:"Hasan Ağa’yı nerede bulurum?",action:()=>this.say(n,"Pazar yerinde ya da kalede. Ama dikkat et; Hasan Ağa’nın dostları da vardır. Bazıları üniforma giyer.",[wt(this)])},wt(this)])},openElifDialogue(n){if(n.freed){this.say(n,"Bilal! Babam nasıl? Onu gördün mü? Beni buradan çıkardığın için... sana borçluyum. Bu mendil benim; köşesinde E harfi var. Babama götür, benim güvende olduğumu söyle.",[{label:"Seni babana götüreceğim.",action:()=>this.say(n,"Önce şu kampı ateşe veresim var. Ama intikam, babamın yüzünü görmek kadar tatlı değil. Haydi, buradan gidelim.",[wt(this)])},wt(this)]);return}const t=this.questState.elif;this.say(n,"Sus... sesini duyarlar. Ben Elif. İsmail’in kızı. Beni iki gün önce buraya getirdiler. Doğan, babamın borcunu istiyor; babamın böyle bir borcu yok. Lütfen beni buradan çıkar.",[{label:"Seni çıkaracağım. Kilit nerede?",action:()=>{this.npcs.some(e=>e.isEnemy&&!e.dead&&e.pos.distanceTo(this.player.position)<12)?this.say(n,"Kamp kalabalık. Önce Doğan’ı ve adamlarını uzaklaştır, yoksa ikimizi de öldürürler. Ben bekleyebilirim. Sen sağ kal.",[wt(this)]):this.freeElif(n)}},{label:"Önce kampa bakacağım.",action:()=>this.closeDialogue()},wt(this)]),t.active&&!t.done&&this.audio.enemyTelegraph()},freeElif(n){if(!n||n.freed)return;n.setFreed(),this.addItem("elif_mendili",1);const t=this.questState.elif;t.active&&!t.done&&t.stage<=1&&this.advanceQuest("elif",2),this.reputation.village=ye((this.reputation.village||0)+6,-100,100),this.audio.quest(),this.closeDialogue(),this.ui.toast("Elif’i kurtardın. Mendilini sana verdi; onu babasına götür.","quest",5e3)}};Object.assign(_d.prototype,yy,_y);const bd=new _d;window.__bilal=bd;bd.boot().catch(n=>{console.error("Kefaret Vadisi başlatılamadı:",n);const t=document.getElementById("app");t&&(t.innerHTML='<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;background:#0c0a07;color:#d9c6a3;font-family:Georgia,serif;text-align:center;padding:24px"><div style="font-size:12px;letter-spacing:.4em;color:#c9a45c">KEFARET VADİSİ</div><div style="font-size:28px">Vadi yüklenemedi</div><div style="font-size:14px;color:#a89472;max-width:560px;line-height:1.5">Tarayıcı WebGL sahnesini oluşturamadı. Sayfayı yenileyip tekrar dene. Hata konsolda görüntülenebilir.</div><button onclick="location.reload()" style="margin-top:8px;padding:10px 22px;background:rgba(201,164,92,.18);border:1px solid #c9a45c;color:#f0dfb4;cursor:pointer">Yeniden Dene</button></div>')});
