import{i as e}from"./index-DYSMevgl.js";var t=new URL(`bg-fjord-Co7Y7mh1.webp`,import.meta.url).href,n=new URL(`bg-lagoon-D85wOULY.webp`,import.meta.url).href,r=new URL(`bg-mangrove-qZmOI3ce.webp`,import.meta.url).href,i=new URL(`bg-ocean-DCWPsDso.webp`,import.meta.url).href,a=new URL(`bg-pond-BQ_zQsW3.webp`,import.meta.url).href,o=new URL(`bg-river-C_Ki_Slw.webp`,import.meta.url).href,s=new URL(`bow0--kScoC5r.webp`,import.meta.url).href,c=new URL(`bow1-A2zrljos.webp`,import.meta.url).href,l=new URL(`bow2-BATYviNX.webp`,import.meta.url).href,u=new URL(`bow3-Dmps2cmO.webp`,import.meta.url).href,d=new URL(`bow4-1S7eaa9F.webp`,import.meta.url).href,f,p,m,h,g,_,v,y,b,x=1e3,S=1001,C=1002,w=1003,T=1004,E=1005,D=1006,O=1007,ee=1008,k=1009,A=1010,j=1011,M=1012,N=1013,te=1014,ne=1015,re=1016,ie=1017,ae=1018,oe=1020,P=35902,se=35899,ce=1021,le=1022,ue=1023,de=1026,F=1027,fe=1028,pe=1029,me=1030,he=1031,ge=1033,_e=33776,et=33777,tt=33778,nt=33779,rt=35840,it=35841,at=35842,ot=35843,st=36196,ct=37492,lt=37496,ut=37488,dt=37489,ft=37490,pt=37491,mt=37808,ht=37809,I=37810,gt=37811,_t=37812,en=37813,L=37814,tn=37815,R=37816,z=37817,nn=37818,rn=37819,an=37820,on=37821,sn=36492,cn=36494,ln=36495,un=36283,dn=36284,fn=36285,pn=36286,mn=2300,hn=2301,gn=2302,_n=2303,er=2400,tr=2401,nr=2402,rr=3200,ir=3201,ar=`srgb`,or=`srgb-linear`,sr=`linear`,cr=`srgb`,lr=7680,ur=35044,dr=35048,fr=2e3;function pr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function mr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function hr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function gr(){let e=hr(`canvas`);return e.style.display=`block`,e}var _r={};function ei(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ti(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=ti(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=ti(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ni(...e){let t=e.join(` `);t in _r||(_r[t]=!0,B(...e))}function ri(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ii={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},oi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),si=Math.PI/180,ci=180/Math.PI;function li(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(oi[e&255]+oi[e>>8&255]+oi[e>>16&255]+oi[e>>24&255]+`-`+oi[t&255]+oi[t>>8&255]+`-`+oi[t>>16&15|64]+oi[t>>24&255]+`-`+oi[n&63|128]+oi[n>>8&255]+`-`+oi[n>>16&255]+oi[n>>24&255]+oi[r&255]+oi[r>>8&255]+oi[r>>16&255]+oi[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function ui(e,t){return(e%t+t)%t}function di(e,t,n){return(1-n)*e+n*t}function fi(e){return 2**Math.floor(Math.log2(e))}function pi(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}v=Symbol.iterator;var U=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[v](){yield this.x,yield this.y}};f=U,f.prototype.isVector2=!0;var gi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};y=Symbol.iterator;var W=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ea.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ea.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _i.copy(this).projectOnVector(e),this.sub(_i)}reflect(e){return this.sub(_i.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[y](){yield this.x,yield this.y,yield this.z}};p=W,p.prototype.isVector3=!0;var _i=new W,ea=new gi,G=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ni(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ta.makeScale(e,t)),this}rotate(e){return ni(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ta.makeRotation(-e)),this}translate(e,t){return ni(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};m=G,m.prototype.isMatrix3=!0;var ta=new G,na=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ra=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ia=function(){let e={enabled:!0,workingColorSpace:or,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=aa(e.r),e.g=aa(e.g),e.b=aa(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=oa(e.r),e.g=oa(e.g),e.b=oa(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?sr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[or]:{primaries:t,whitePoint:r,transfer:sr,toXYZ:na,fromXYZ:ra,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ar},outputColorSpaceConfig:{drawingBufferColorSpace:ar}},[ar]:{primaries:t,whitePoint:r,transfer:cr,toXYZ:na,fromXYZ:ra,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ar}}}),e}();function aa(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function oa(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var sa,ca=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sa===void 0&&(sa=hr(`canvas`)),sa.width=e.width,sa.height=e.height;let t=sa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=sa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=hr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=aa(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(aa(t[e]/255)*255):t[e]=aa(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},la=0,ua=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:la++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(da(r[t].image)):e.push(da(r[t]))}else e=da(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function da(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ca.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var fa=0,pa=new W,ma=class e extends ai{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=S,i=S,a=D,o=ee,s=ue,c=k,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fa++}),this.uuid=li(),this.name=``,this.source=new ua(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pa).x}get height(){return this.source.getSize(pa).y}get depth(){return this.source.getSize(pa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case x:e.x-=Math.floor(e.x);break;case S:e.x=e.x<0?0:1;break;case C:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case x:e.y-=Math.floor(e.y);break;case S:e.y=e.y<0?0:1;break;case C:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ma.DEFAULT_IMAGE=null,ma.DEFAULT_MAPPING=300,ma.DEFAULT_ANISOTROPY=1,b=Symbol.iterator;var ha=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[b](){yield this.x,yield this.y,yield this.z,yield this.w}};h=ha,h.prototype.isVector4=!0;var ga=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:D,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ha(0,0,e,t),this.scissorTest=!1,this.viewport=new ha(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ma({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:D,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ua(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},_a=class extends ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends ma{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=w,this.minFilter=w,this.wrapR=S,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},to=class extends ma{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=w,this.minFilter=w,this.wrapR=S,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},no=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ro.setFromMatrixColumn(e,0).length(),i=1/ro.setFromMatrixColumn(e,1).length(),a=1/ro.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ao,e,oo)}lookAt(e,t,n){let r=this.elements;return lo.subVectors(e,t),lo.lengthSq()===0&&(lo.z=1),lo.normalize(),so.crossVectors(n,lo),so.lengthSq()===0&&(Math.abs(n.z)===1?lo.x+=1e-4:lo.z+=1e-4,lo.normalize(),so.crossVectors(n,lo)),so.normalize(),co.crossVectors(lo,so),r[0]=so.x,r[4]=co.x,r[8]=lo.x,r[1]=so.y,r[5]=co.y,r[9]=lo.y,r[2]=so.z,r[6]=co.z,r[10]=lo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],j=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*ee+c*M,i[4]=a*S+o*E+s*k+c*N,i[8]=a*C+o*D+s*A+c*te,i[12]=a*w+o*O+s*j+c*ne,i[1]=l*x+u*T+d*ee+f*M,i[5]=l*S+u*E+d*k+f*N,i[9]=l*C+u*D+d*A+f*te,i[13]=l*w+u*O+d*j+f*ne,i[2]=p*x+m*T+h*ee+g*M,i[6]=p*S+m*E+h*k+g*N,i[10]=p*C+m*D+h*A+g*te,i[14]=p*w+m*O+h*j+g*ne,i[3]=_*x+v*T+y*ee+b*M,i[7]=_*S+v*E+y*k+b*N,i[11]=_*C+v*D+y*A+b*te,i[15]=_*w+v*O+y*j+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ro.set(r[0],r[1],r[2]).length(),o=ro.set(r[4],r[5],r[6]).length(),s=ro.set(r[8],r[9],r[10]).length();i<0&&(a=-a),io.copy(this);let c=1/a,l=1/o,u=1/s;return io.elements[0]*=c,io.elements[1]*=c,io.elements[2]*=c,io.elements[4]*=l,io.elements[5]*=l,io.elements[6]*=l,io.elements[8]*=u,io.elements[9]*=u,io.elements[10]*=u,t.setFromRotationMatrix(io),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=fr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=fr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};g=no,g.prototype.isMatrix4=!0;var ro=new W,io=new no,ao=new W(0,0,0),oo=new W(1,1,1),so=new W,co=new W,lo=new W,uo=new no,fo=new gi,po=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fo.setFromEuler(this),this.setFromQuaternion(fo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};po.DEFAULT_ORDER=`XYZ`;var mo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ho=0,go=new W,_o=new gi,es=new no,ts=new W,ns=new W,rs=new W,is=new gi,as=new W(1,0,0),os=new W(0,1,0),ss=new W(0,0,1),cs={type:`added`},ls={type:`removed`},us={type:`childadded`,child:null},ds={type:`childremoved`,child:null},fs=!0,ps=!0,ms=class e extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=li(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new po,r=new gi,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new no},normalMatrix:{value:new G}}),this.matrix=new no,this.matrixWorld=new no,this.matrixAutoUpdate=fs,this.matrixWorldAutoUpdate=ps,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.multiply(_o),this}rotateOnWorldAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.premultiply(_o),this}rotateX(e){return this.rotateOnAxis(as,e)}rotateY(e){return this.rotateOnAxis(os,e)}rotateZ(e){return this.rotateOnAxis(ss,e)}translateOnAxis(e,t){return go.copy(e).applyQuaternion(this.quaternion),this.position.add(go.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(as,e)}translateY(e){return this.translateOnAxis(os,e)}translateZ(e){return this.translateOnAxis(ss,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ts.copy(e):ts.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(ns,ts,this.up):es.lookAt(ts,ns,this.up),this.quaternion.setFromRotationMatrix(es),r&&(es.extractRotation(r.matrixWorld),_o.setFromRotationMatrix(es),this.quaternion.premultiply(_o.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cs),us.child=e,this.dispatchEvent(us),us.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ls),ds.child=e,this.dispatchEvent(ds),ds.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cs),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,rs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,is,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fs}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fs=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ps}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ps=e}};ms.DEFAULT_UP=new W(0,1,0);var hs=class extends ms{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gs={type:`move`},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gs)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ec={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},tc={h:0,s:0,l:0},nc={h:0,s:0,l:0};function rc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ar){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ia.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ia.workingColorSpace){return this.r=e,this.g=t,this.b=n,ia.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ia.workingColorSpace){if(e=ui(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=rc(i,r,e+1/3),this.g=rc(i,r,e),this.b=rc(i,r,e-1/3)}return ia.colorSpaceToWorking(this,r),this}setStyle(e,t=ar){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ar){let n=ec[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ar){return ia.workingToColorSpace(ic.copy(this),e),Math.round(H(ic.r*255,0,255))*65536+Math.round(H(ic.g*255,0,255))*256+Math.round(H(ic.b*255,0,255))}getHexString(e=ar){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ia.workingColorSpace){ia.workingToColorSpace(ic.copy(this),t);let n=ic.r,r=ic.g,i=ic.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ia.workingColorSpace){return ia.workingToColorSpace(ic.copy(this),t),e.r=ic.r,e.g=ic.g,e.b=ic.b,e}getStyle(e=ar){ia.workingToColorSpace(ic.copy(this),e);let t=ic.r,n=ic.g,r=ic.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(tc),this.setHSL(tc.h+e,tc.s+t,tc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(tc),e.getHSL(nc),tc.s===0&&(tc.h=nc.h),nc.s===0&&(nc.h=tc.h);let n=di(tc.h,nc.h,t),r=di(tc.s,nc.s,t),i=di(tc.l,nc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ic=new K;K.NAMES=ec;var ac=class extends ms{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new po,this.environmentIntensity=1,this.environmentRotation=new po,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oc=new W,sc=new W,cc=new W,lc=new W,uc=new W,dc=new W,fc=new W,pc=new W,mc=new W,hc=new W,gc=new ha,_c=new ha,el=new ha,tl=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),oc.subVectors(e,t),r.cross(oc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){oc.subVectors(r,t),sc.subVectors(n,t),cc.subVectors(e,t);let a=oc.dot(oc),o=oc.dot(sc),s=oc.dot(cc),c=sc.dot(sc),l=sc.dot(cc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,lc)!==null&&lc.x>=0&&lc.y>=0&&lc.x+lc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,lc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,lc.x),s.addScaledVector(a,lc.y),s.addScaledVector(o,lc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return gc.setScalar(0),_c.setScalar(0),el.setScalar(0),gc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),el.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gc,i.x),a.addScaledVector(_c,i.y),a.addScaledVector(el,i.z),a}static isFrontFacing(e,t,n,r){return oc.subVectors(n,t),sc.subVectors(e,t),oc.cross(sc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oc.subVectors(this.c,this.b),sc.subVectors(this.a,this.b),oc.cross(sc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;uc.subVectors(r,n),dc.subVectors(i,n),pc.subVectors(e,n);let s=uc.dot(pc),c=dc.dot(pc);if(s<=0&&c<=0)return t.copy(n);mc.subVectors(e,r);let l=uc.dot(mc),u=dc.dot(mc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(uc,a);hc.subVectors(e,i);let f=uc.dot(hc),p=dc.dot(hc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(dc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(uc,a).addScaledVector(dc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nl=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(il.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(il.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=il.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,il):il.fromBufferAttribute(r,t),il.applyMatrix4(e.matrixWorld),this.expandByPoint(il);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),al.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,il),il.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fl),pl.subVectors(this.max,fl),ol.subVectors(e.a,fl),sl.subVectors(e.b,fl),cl.subVectors(e.c,fl),!_l(gl,ol,sl,cl,pl)))return!1;ll.subVectors(sl,ol),ul.subVectors(cl,sl),dl.subVectors(ol,cl);let t=[0,-ll.z,ll.y,0,-ul.z,ul.y,0,-dl.z,dl.y,ll.z,0,-ll.x,ul.z,0,-ul.x,dl.z,0,-dl.x,-ll.y,ll.x,0,-ul.y,ul.x,0,-dl.y,dl.x,0];return _l(t,ol,sl,cl,pl)?(ml.crossVectors(ll,ul),t=[ml.x,ml.y,ml.z],_l(t,ol,sl,cl,pl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,il).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(il).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(rl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rl)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rl=[new W,new W,new W,new W,new W,new W,new W,new W],il=new W,al=new nl,ol=new W,sl=new W,cl=new W,ll=new W,ul=new W,dl=new W,fl=new W,pl=new W,ml=new W,hl=new W,gl=[1,0,0,0,1,0,0,0,1];function _l(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hl.fromArray(e,a);let o=i.x*Math.abs(hl.x)+i.y*Math.abs(hl.y)+i.z*Math.abs(hl.z),s=t.dot(hl),c=n.dot(hl),l=r.dot(hl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eu=new W,tu=new U,nu=0,ru=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ur,this.updateRanges=[],this.gpuType=ne,this.version=0,this._normalizationScale=e===void 0?void 0:pi(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tu.fromBufferAttribute(this,t),tu.applyMatrix3(e),this.setXY(t,tu.x,tu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)eu.fromBufferAttribute(this,t),eu.applyMatrix3(e),this.setXYZ(t,eu.x,eu.y,eu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)eu.fromBufferAttribute(this,t),eu.applyMatrix4(e),this.setXYZ(t,eu.x,eu.y,eu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eu.fromBufferAttribute(this,t),eu.applyNormalMatrix(e),this.setXYZ(t,eu.x,eu.y,eu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eu.fromBufferAttribute(this,t),eu.transformDirection(e),this.setXYZ(t,eu.x,eu.y,eu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mi(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hi(e,this.array):Math.round(e*t)}},iu=class extends ru{constructor(e,t,n){super(new Uint16Array(e),t,n)}},au=class extends ru{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ou=class extends ru{constructor(e,t,n){super(new Float32Array(e),t,n)}},su=new nl,cu=new W,lu=new W,uu=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?su.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cu.subVectors(e,this.center);let t=cu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cu.copy(e.center).add(lu)),this.expandByPoint(cu.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},du=0,fu=new no,pu=new ms,mu=new W,hu=new nl,gu=new nl,_u=new W,ed=new W,td=new W,nd=class e extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=li(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(pr(e)?au:iu)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fu.makeRotationFromQuaternion(e),this.applyMatrix4(fu),this}rotateX(e){return fu.makeRotationX(e),this.applyMatrix4(fu),this}rotateY(e){return fu.makeRotationY(e),this.applyMatrix4(fu),this}rotateZ(e){return fu.makeRotationZ(e),this.applyMatrix4(fu),this}translate(e,t,n){return fu.makeTranslation(e,t,n),this.applyMatrix4(fu),this}scale(e,t,n){return fu.makeScale(e,t,n),this.applyMatrix4(fu),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mu).negate(),this.translate(mu.x,mu.y,mu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ou(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hu.setFromBufferAttribute(n),this.morphTargetsRelative?(ed.addVectors(this.boundingBox.min,hu.min),td.addVectors(this.boundingBox.max,hu.max),this.boundingBox.expandByPoint(ed),this.boundingBox.expandByPoint(td)):(this.boundingBox.expandByPoint(hu.min),this.boundingBox.expandByPoint(hu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(hu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gu.setFromBufferAttribute(n),this.morphTargetsRelative?(ed.addVectors(hu.min,gu.min),td.addVectors(hu.max,gu.max),hu.expandByPoint(ed),hu.expandByPoint(td)):(hu.expandByPoint(gu.min),hu.expandByPoint(gu.max))}hu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_u.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_u));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_u.fromBufferAttribute(a,t),o&&(mu.fromBufferAttribute(e,t),_u.add(mu)),r=Math.max(r,n.distanceToSquared(_u))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ru(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ru(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_u.fromBufferAttribute(e,t),_u.normalize(),e.setXYZ(t,_u.x,_u.y,_u.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ru(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},rd=new W,id=new W,ad=new G,od=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rd.subVectors(n,t).cross(id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rd),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ad.getNormalMatrix(e),r=this.coplanarPoint(rd).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sd=0,cd=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=li(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new od().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ld=new W,ud=new W,dd=new W,fd=new W,pd=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ld)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ld.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ld.copy(this.origin).addScaledVector(this.direction,t),ld.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ud.copy(e).add(t).multiplyScalar(.5),dd.copy(t).sub(e).normalize(),fd.copy(this.origin).sub(ud);let i=e.distanceTo(t)*.5,a=-this.direction.dot(dd),o=fd.dot(this.direction),s=-fd.dot(dd),c=fd.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ud).addScaledVector(dd,d),f}intersectSphere(e,t){if(e.radius<0)return null;ld.subVectors(e.center,this.origin);let n=ld.dot(this.direction),r=ld.dot(ld)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ld)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,j,M;if(y>=b&&y>=x?(w=s,D=u,k=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,j=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,j=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,j=v)):(w=l,D=f,k=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,j=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,j=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,ie=E-te*D,ae=O-N*k,oe=ee-te*k,P=A-N*M,se=j-te*M,ce=P*oe-se*ae,le=re*se-ie*P,ue=ae*ie-oe*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let F=ne*(ce*D+le*k+ue*M);return(de>0?F<0:F>0)?null:this.at(F/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},md=class extends cd{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new po,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hd=new no,gd=new pd,_d=new uu,ef=new W,tf=new W,nf=new W,rf=new W,af=new W,of=new W,sf=new W,cf=new U,lf=new U,uf=new U,df=new ha,ff=new ha,pf=new W,mf=new W,hf=class extends ms{constructor(e=new nd,t=new md){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ff.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(df.fromBufferAttribute(a[e],t),o?ff.addScaledVector(df,r):ff.addScaledVector(df.sub(n),r))}n.add(ff)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_d.copy(n.boundingSphere),_d.applyMatrix4(i),gd.copy(e.ray).recast(e.near),_d.containsPoint(gd.origin)===!1&&(gd.intersectSphere(_d,ef)===null||gd.origin.distanceToSquared(ef)>(e.far-e.near)**2)||(hd.copy(i).invert(),gd.copy(e.ray).applyMatrix4(hd),(n.boundingBox===null||gd.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gd)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_f(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_f(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_f(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_f(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gf(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;mf.copy(s),mf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mf);return c<n.near||c>n.far?null:{distance:c,point:mf.clone(),object:e}}function _f(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,tf),e.getVertexAttribute(`position`,c,nf),e.getVertexAttribute(`position`,l,rf);let u=gf(e,t,n,r,tf,nf,rf,pf);if(u){let t=new W;tl.getBarycoord(pf,tf,nf,rf,t),i&&(e.getVertexAttribute(`uv`,s,cf),e.getVertexAttribute(`uv`,c,lf),e.getVertexAttribute(`uv`,l,uf),u.uv=new U().addScaledVector(cf,t.x).addScaledVector(lf,t.y).addScaledVector(uf,t.z)),a&&(e.getVertexAttribute(`uv1`,s,cf),e.getVertexAttribute(`uv1`,c,lf),e.getVertexAttribute(`uv1`,l,uf),u.uv1=new U().addScaledVector(cf,t.x).addScaledVector(lf,t.y).addScaledVector(uf,t.z)),o&&(e.getVertexAttribute(`normal`,s,af),e.getVertexAttribute(`normal`,c,of),e.getVertexAttribute(`normal`,l,sf),u.normal=new W().addScaledVector(af,t.x).addScaledVector(of,t.y).addScaledVector(sf,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};tl.getNormal(tf,nf,rf,n.normal),u.face=n,u.barycoord=t}return u}var ep=class extends ma{constructor(e=null,t=1,n=1,r,i,a,o,s,c=w,l=w,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tp=class extends ru{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},np=new no,rp=new no,ip=[],ap=new nl,op=new no,sp=new hf,cp=new uu,lp=class extends hf{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tp(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,op)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nl),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,np),ap.copy(e.boundingBox).applyMatrix4(np),this.boundingBox.union(ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,np),cp.copy(e.boundingSphere).applyMatrix4(np),this.boundingSphere.union(cp)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(sp.geometry=this.geometry,sp.material=this.material,sp.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cp.copy(this.boundingSphere),cp.applyMatrix4(n),e.ray.intersectsSphere(cp)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,np),rp.multiplyMatrices(n,np),sp.matrixWorld=rp,sp.raycast(e,ip);for(let e=0,n=ip.length;e<n;e++){let n=ip[e];n.instanceId=i,n.object=this,t.push(n)}ip.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ep(new Float32Array(r*this.count),r,this.count,fe,ne));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},up=new uu,dp=new U(.5,.5),fp=new W,pp=class{constructor(e=new od,t=new od,n=new od,r=new od,i=new od,a=new od){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),up.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),up.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(up)}intersectsSprite(e){return up.center.set(0,0,0),up.radius=.7071067811865476+dp.distanceTo(e.center),up.applyMatrix4(e.matrixWorld),this.intersectsSphere(up)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fp.x=r.normal.x>0?e.max.x:e.min.x,fp.y=r.normal.y>0?e.max.y:e.min.y,fp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mp=new no,hp=class e{constructor(){this.coordinateSystem=fr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];mp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pp),n[e].setFromProjectionMatrix(mp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pp),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gp=class extends ma{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_p=class extends ma{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},em=class extends ma{constructor(e,t,n=te,r,i,a,o=w,s=w,c,l=de,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tm=class extends em{constructor(e,t=te,n=301,r,i,a=w,o=w,s,c=de){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nm=class extends ma{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rm=class e extends nd{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ou(c,3)),this.setAttribute(`normal`,new ou(l,3)),this.setAttribute(`uv`,new ou(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},im=class e extends nd{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new W,g=new W;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ou(o,3)),this.setAttribute(`normal`,new ou(s,3)),this.setAttribute(`uv`,new ou(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},am=class e extends nd{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ou(a,3)),this.setAttribute(`normal`,new ou(o,3)),this.setAttribute(`uv`,new ou(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},om=class e extends nd{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ou(u,3)),this.setAttribute(`normal`,new ou(d,3)),this.setAttribute(`uv`,new ou(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sm=class e extends nd{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=H(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new ou(a,3)),this.setAttribute(`uv`,new ou(o,2)),this.setAttribute(`normal`,new ou(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},cm=class e extends nd{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ou(p,3)),this.setAttribute(`normal`,new ou(m,3)),this.setAttribute(`uv`,new ou(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},lm=class e extends nd{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ou(p,3)),this.setAttribute(`normal`,new ou(m,3)),this.setAttribute(`uv`,new ou(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},um=class e extends nd{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ou(c,3)),this.setAttribute(`normal`,new ou(l,3)),this.setAttribute(`uv`,new ou(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function dm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(pm(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(pm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fm(e){let t={};for(let n=0;n<e.length;n++){let r=dm(e[n]);for(let e in r)t[e]=r[e]}return t}function pm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function mm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function hm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ia.workingColorSpace}var gm={clone:dm,merge:fm},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,th=class extends cd{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dm(e.uniforms),this.uniformsGroups=mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ha().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new no().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nh=class extends th{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},rh=class extends cd{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new po,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ih=class extends cd{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=rr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ah=class extends cd{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ch=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lh=class extends ch{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:er,endingEnd:er}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tr:i=e,o=2*t-n;break;case nr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case tr:a=e,s=2*n-t;break;case nr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},uh=class extends ch{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dh=class extends ch{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fh=class extends ch{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hh(n,t,g,y,r);i[p]=ph(x,o,_,b,m)}return i}};function ph(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mh(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ph(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mh(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=oh(t,this.TimeBufferType),this.values=oh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oh(e.times,Array),values:oh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sh(e.settings)&&(n.settings={inTangents:oh(e.settings.inTangents,Array),outTangents:oh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mn:t=this.InterpolantFactoryMethodDiscrete;break;case hn:t=this.InterpolantFactoryMethodLinear;break;case gn:t=this.InterpolantFactoryMethodSmooth;break;case _n:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mn;case this.InterpolantFactoryMethodLinear:return hn;case this.InterpolantFactoryMethodSmooth:return gn;case this.InterpolantFactoryMethodBezier:return _n}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sh(this.settings)&&(_h(this.settings.inTangents,e),_h(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sh(this.settings)&&(eg(this.settings.inTangents,e),eg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&mr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===gn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _h(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function eg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gh.prototype.ValueTypeName=``,gh.prototype.TimeBufferType=Float32Array,gh.prototype.ValueBufferType=Float32Array,gh.prototype.DefaultInterpolation=hn;var tg=class extends gh{constructor(e,t,n){super(e,t,n)}};tg.prototype.ValueTypeName=`bool`,tg.prototype.ValueBufferType=Array,tg.prototype.DefaultInterpolation=mn,tg.prototype.InterpolantFactoryMethodLinear=void 0,tg.prototype.InterpolantFactoryMethodSmooth=void 0;var ng=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}};ng.prototype.ValueTypeName=`color`;var rg=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}};rg.prototype.ValueTypeName=`number`;var ig=class extends ch{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gi.slerpFlat(i,0,a,c-o,a,c,s);return i}},ag=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ig(this.times,this.values,this.getValueSize(),e)}};ag.prototype.ValueTypeName=`quaternion`,ag.prototype.InterpolantFactoryMethodSmooth=void 0;var og=class extends gh{constructor(e,t,n){super(e,t,n)}};og.prototype.ValueTypeName=`string`,og.prototype.ValueBufferType=Array,og.prototype.DefaultInterpolation=mn,og.prototype.InterpolantFactoryMethodLinear=void 0,og.prototype.InterpolantFactoryMethodSmooth=void 0;var sg=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}};sg.prototype.ValueTypeName=`vector`;var cg={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(lg(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!lg(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function lg(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ug=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dg=class{constructor(e){this.manager=e===void 0?ug:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dg.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var fg=new WeakMap,pg=class extends dg{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=cg.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=fg.get(a);e===void 0&&(e=[],fg.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=hr(`img`);function s(){l(),t&&t(this);let n=fg.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}fg.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),cg.remove(`image:${e}`);let n=fg.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}fg.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cg.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},mg=class extends dg{constructor(e){super(e)}load(e,t,n,r){let i=new ma,a=new pg(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},hg=class extends ms{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},gg=class extends hg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ms.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_g=new no,e_=new W,t_=new W,n_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=k,this.map=null,this.mapPass=null,this.matrix=new no,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pp,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new ha(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;e_.setFromMatrixPosition(e.matrixWorld),t.position.copy(e_),t_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(t_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){_g.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_g,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_g)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},r_=new W,i_=new gi,a_=new W,o_=class extends ms{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new no,this.projectionMatrix=new no,this.projectionMatrixInverse=new no,this.coordinateSystem=fr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(r_,i_,a_),a_.x===1&&a_.y===1&&a_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(r_,i_,a_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(r_,i_,a_),a_.x===1&&a_.y===1&&a_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(r_,i_,a_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},s_=new W,c_=new U,l_=new U,u_=class extends o_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ci*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(si*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ci*2*Math.atan(Math.tan(si*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){s_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(s_.x,s_.y).multiplyScalar(-e/s_.z),s_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(s_.x,s_.y).multiplyScalar(-e/s_.z)}getViewSize(e,t){return this.getViewBounds(e,c_,l_),t.subVectors(l_,c_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(si*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},d_=class extends o_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},f_=class extends n_{constructor(){super(new d_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},p_=class extends hg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ms.DEFAULT_UP),this.updateMatrix(),this.target=new ms,this.shadow=new f_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},m_=class extends nd{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},h_=-90,g_=1,__=class extends ms{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new u_(h_,g_,e,t);r.layers=this.layers,this.add(r);let i=new u_(h_,g_,e,t);i.layers=this.layers,this.add(i);let a=new u_(h_,g_,e,t);a.layers=this.layers,this.add(a);let o=new u_(h_,g_,e,t);o.layers=this.layers,this.add(o);let s=new u_(h_,g_,e,t);s.layers=this.layers,this.add(s);let c=new u_(h_,g_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},e1=class extends u_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},t1=RegExp(`[\\[\\]\\.:\\/]`,`g`),n1=`[^\\[\\]\\.:\\/]`,r1=`((?:WC+[\\/:])*)`.replace(`WC`,n1),i1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,n1),a1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,n1),o1=RegExp(`^`+r1+`([^\\[\\]:\\/]+)?`+i1+a1+`$`),s1=[`material`,`materials`,`bones`,`map`],c1=[`__proto__`,`constructor`,`prototype`],l1=class{constructor(e,t,n){let r=n||u1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},u1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(t1,``)}static parseTrackName(e){let t=o1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);s1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(c1.includes(r)||c1.includes(n.objectIndex)||c1.includes(i)||c1.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};u1.Composite=l1,u1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},u1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},u1.prototype.GetterByBindingType=[u1.prototype._getValue_direct,u1.prototype._getValue_array,u1.prototype._getValue_arrayElement,u1.prototype._getValue_toArray],u1.prototype.SetterByBindingTypeAndVersioning=[[u1.prototype._setValue_direct,u1.prototype._setValue_direct_setNeedsUpdate,u1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[u1.prototype._setValue_array,u1.prototype._setValue_array_setNeedsUpdate,u1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[u1.prototype._setValue_arrayElement,u1.prototype._setValue_arrayElement_setNeedsUpdate,u1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[u1.prototype._setValue_fromArray,u1.prototype._setValue_fromArray_setNeedsUpdate,u1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],_=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},_.prototype.isMatrix2=!0;function d1(e,t,n,r){let i=f1(r);switch(n){case ce:return e*t;case fe:case pe:return e*t/i.components*i.byteLength;case me:case he:return e*t*2/i.components*i.byteLength;case le:return e*t*3/i.components*i.byteLength;case ue:case ge:return e*t*4/i.components*i.byteLength;case _e:case et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tt:case nt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case it:case ot:return Math.max(e,16)*Math.max(t,8)/4;case rt:case at:return Math.max(e,8)*Math.max(t,8)/2;case st:case ct:case ut:case dt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case lt:case ft:case pt:case mt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ht:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case I:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _t:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case en:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case L:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case R:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case z:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case an:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case on:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case sn:case cn:case ln:return Math.ceil(e/4)*Math.ceil(t/4)*16;case un:case dn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fn:case pn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function f1(e){switch(e){case k:case A:return{byteLength:1,components:1};case M:case j:case re:return{byteLength:2,components:1};case ie:case ae:return{byteLength:2,components:4};case te:case N:case ne:return{byteLength:4,components:1};case P:case se:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function p1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function m1(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},h1=class extends _a{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rm(5,5,5),i=new th({name:`CubemapFromEquirect`,uniforms:dm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hf(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=D),new __(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},g1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new __(1,10,null),this._boxMesh=new hf(new rm(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=n0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _1(e,t,n){return new h1(e,{minFilter:ee,generateMipmaps:t,type:re,colorSpace:or,depthBuffer:n})}function e0(e,t,n){return new th({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function t0(e){return e0(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function n0(e){return e0(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r0=256,i0=256,a0=512,o0=class{constructor(e){this._cubeMapGenerator=new g1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fi(6/i),16),r0),o=Math.min(2*a,i0),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_1(a,!1,!1),n.texture.minFilter=D);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=s0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fi(n),i0),a0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function s0(){return e0(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},c0={basic:{uniforms:fm([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:fm([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:fm([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:fm([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:fm([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:fm([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:fm([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:fm([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:fm([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:fm([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:fm([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:fm([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:fm([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};c0.physical={uniforms:fm([c0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var l0={r:0,b:0,g:0},u0=new no,d0=new G;d0.set(-1,0,0,0,1,0,0,0,1);function f0(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new o0(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(l0,hm(e)),n.buffers.color.setClear(l0.r,l0.g,l0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new hf(new rm(1,1,1),new th({name:`BackgroundCubeMaterial`,uniforms:dm(c0.backgroundCube.uniforms),vertexShader:c0.backgroundCube.vertexShader,fragmentShader:c0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(d0),l.material.toneMapped=ia.getTransfer(i.colorSpace)!==cr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new hf(new cm(2,2),new th({name:`BackgroundMaterial`,uniforms:dm(c0.background.uniforms),vertexShader:c0.background.vertexShader,fragmentShader:c0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ia.getTransfer(i.colorSpace)!==cr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function p0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function m0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function h0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function g0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new od,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _0=256,ev=3,tv=20,nv=256,rv=16,iv=3,av=new W,ov=new K,sv=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new g1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=av}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ov));let h=new __(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_0,fi(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_1(e,!1,!1),n=Math.log2(e)-ev;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cv(),this._integrationMaterial=lv());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/rv);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-iv)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(nv*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uv());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function cv(){return e0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nv}u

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
	`)}function lv(){return e0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rv}},`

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
	`)}function uv(){return e0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tv}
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
	`)}function dv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new h1(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new sv(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new sv(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ni(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?au:iu)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function mv(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function gv(e,t,n){let r=new WeakMap,i=new ha;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new eo(h,p,m,u);g.type=ne,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _v(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ey={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ty(e,t,n,r,i,a){let o=new _a(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new nd;u.setAttribute(`position`,new ou([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ou([0,2,0,0,2,0],2));let d=new nh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new hf(u,d),p=new d_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new _a(t,n,{type:re,depthBuffer:!1,stencilBuffer:!1}),c=new _a(t,n,{type:re,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new em(t,n),a===!0&&(l.format=F,l.type=oe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ia.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ey[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ny=new ma,ry=new em(1,1),iy=new tm(1),ay=new eo,oy=new to,sy=new gp,cy=[],ly=[],uy=new Float32Array(16),dy=new Float32Array(9),fy=new Float32Array(4);function py(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cy[i];if(a===void 0&&(a=new Float32Array(i),cy[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function my(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hy(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gy(e,t){let n=ly[t];n===void 0&&(n=new Int32Array(t),ly[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _y(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function e2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(my(n,t))return;e.uniform2fv(this.addr,t),hy(n,t)}}function t2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(my(n,t))return;e.uniform3fv(this.addr,t),hy(n,t)}}function n2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(my(n,t))return;e.uniform4fv(this.addr,t),hy(n,t)}}function r2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(my(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hy(n,t)}else{if(my(n,r))return;fy.set(r),e.uniformMatrix2fv(this.addr,!1,fy),hy(n,r)}}function i2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(my(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hy(n,t)}else{if(my(n,r))return;dy.set(r),e.uniformMatrix3fv(this.addr,!1,dy),hy(n,r)}}function a2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(my(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hy(n,t)}else{if(my(n,r))return;uy.set(r),e.uniformMatrix4fv(this.addr,!1,uy),hy(n,r)}}function o2(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function s2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(my(n,t))return;e.uniform2iv(this.addr,t),hy(n,t)}}function c2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(my(n,t))return;e.uniform3iv(this.addr,t),hy(n,t)}}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(my(n,t))return;e.uniform4iv(this.addr,t),hy(n,t)}}function u2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function d2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(my(n,t))return;e.uniform2uiv(this.addr,t),hy(n,t)}}function f2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(my(n,t))return;e.uniform3uiv(this.addr,t),hy(n,t)}}function p2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(my(n,t))return;e.uniform4uiv(this.addr,t),hy(n,t)}}function m2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function h2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?m2(ry):ny,n.setTexture2D(t||a,i)}function g2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||oy,i)}function _2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?m2(iy):sy,n.setTextureCube(t||a,i)}function e4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ay,i)}function t4(e){switch(e){case 5126:return _y;case 35664:return e2;case 35665:return t2;case 35666:return n2;case 35674:return r2;case 35675:return i2;case 35676:return a2;case 5124:case 35670:return o2;case 35667:case 35671:return s2;case 35668:case 35672:return c2;case 35669:case 35673:return l2;case 5125:return u2;case 36294:return d2;case 36295:return f2;case 36296:return p2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return g2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return e4}}function n4(e,t){e.uniform1fv(this.addr,t)}function r4(e,t){let n=py(t,this.size,2);e.uniform2fv(this.addr,n)}function i4(e,t){let n=py(t,this.size,3);e.uniform3fv(this.addr,n)}function a4(e,t){let n=py(t,this.size,4);e.uniform4fv(this.addr,n)}function o4(e,t){let n=py(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function s4(e,t){let n=py(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function c4(e,t){let n=py(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function l4(e,t){e.uniform1iv(this.addr,t)}function u4(e,t){e.uniform2iv(this.addr,t)}function d4(e,t){e.uniform3iv(this.addr,t)}function f4(e,t){e.uniform4iv(this.addr,t)}function p4(e,t){e.uniform1uiv(this.addr,t)}function m4(e,t){e.uniform2uiv(this.addr,t)}function h4(e,t){e.uniform3uiv(this.addr,t)}function g4(e,t){e.uniform4uiv(this.addr,t)}function _4(e,t,n){let r=this.cache,i=t.length,a=gy(n,i),o;my(r,a)||(e.uniform1iv(this.addr,a),hy(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?m2(ry):ny;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e3(e,t,n){let r=this.cache,i=t.length,a=gy(n,i);my(r,a)||(e.uniform1iv(this.addr,a),hy(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||oy,a[e])}function t3(e,t,n){let r=this.cache,i=t.length,a=gy(n,i),o;my(r,a)||(e.uniform1iv(this.addr,a),hy(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?m2(iy):sy;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function n3(e,t,n){let r=this.cache,i=t.length,a=gy(n,i);my(r,a)||(e.uniform1iv(this.addr,a),hy(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ay,a[e])}function r3(e){switch(e){case 5126:return n4;case 35664:return r4;case 35665:return i4;case 35666:return a4;case 35674:return o4;case 35675:return s4;case 35676:return c4;case 5124:case 35670:return l4;case 35667:case 35671:return u4;case 35668:case 35672:return d4;case 35669:case 35673:return f4;case 5125:return p4;case 36294:return m4;case 36295:return h4;case 36296:return g4;case 35678:case 36198:case 36298:case 36306:case 35682:return _4;case 35679:case 36299:case 36307:return e3;case 35680:case 36300:case 36308:case 36293:return t3;case 36289:case 36303:case 36311:case 36292:return n3}}var i3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t4(t.type)}},a3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r3(t.type)}},o3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},s3=/(\w+)(\])?(\[|\.)?/g;function c3(e,t){e.seq.push(t),e.map[t.id]=t}function l3(e,t,n){let r=e.name,i=r.length;for(s3.lastIndex=0;;){let a=s3.exec(r),o=s3.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c3(n,l===void 0?new i3(s,e,t):new a3(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new o3(s),c3(n,e)),n=e}}}var u3=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l3(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function d3(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var f3=37297,p3=0;function m3(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var h3=new G;function g3(e){ia._getMatrix(h3,ia.workingColorSpace,e);let t=`mat3( ${h3.elements.map(e=>e.toFixed(4))} )`;switch(ia.getTransfer(e)){case sr:return[t,`LinearTransferOETF`];case cr:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+m3(e.getShaderSource(t),r)}return i}var e6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t6=new W;function n6(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function r6(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function i6(e){return e!==``}function a6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function o6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s6=/^[ \t]*#include +<([\w\d./]+)>/gm;function c6(e){return e.replace(s6,l6)}function l6(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return c6(n)}var u6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d6(e){return e.replace(u6,f6)}function f6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function p6(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var m6={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},h6={302:`ENVMAP_MODE_REFRACTION`},g6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _6(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return m6[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:h6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:g6[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(i6).join(`
`),p=n6(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i6).join(`
`)).length>0&&(g+=`
`)):(h=[p6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(i6).join(`
`),g=[p6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e6[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=g3(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ia.getLuminanceCoefficients(t6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t6.x.toFixed(4)}, ${t6.y.toFixed(4)}, ${t6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(i6).join(`
`)),o=c6(o),o=a6(o,n),o=o6(o,n),s=c6(s),s=a6(s,n),s=o6(s,n),o=d6(o),s=d6(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=d3(i,i.VERTEX_SHADER,v),x=d3(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_3(i,b,`vertex`),n=_3(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new u3(i,m),w=r6(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,f3)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var eb=0,tb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nb(e),t.set(e,n)),n}},nb=class{constructor(e){this.id=eb++,this.code=e,this.usedTimes=0}};function rb(e,t,n,r,i,a){let o=new mo,s=new tb,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=c0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,P=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,F=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,et=i.transmission>0,tt=F&&!!i.anisotropyMap,nt=fe&&!!i.clearcoatMap,rt=fe&&!!i.clearcoatNormalMap,it=fe&&!!i.clearcoatRoughnessMap,at=pe&&!!i.diffuseRoughnessMap,ot=ge&&!!i.iridescenceMap,st=ge&&!!i.iridescenceThicknessMap,ct=_e&&!!i.sheenColorMap,lt=_e&&!!i.sheenRoughnessMap,ut=!!i.specularMap,dt=!!i.specularColorMap,ft=!!i.specularIntensityMap,pt=et&&!!i.transmissionMap,mt=et&&!!i.thicknessMap,ht=!!i.gradientMap,I=!!i.alphaMap,gt=i.alphaTest>0,_t=!!i.alphaHash,en=!!i.extensions,L=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(L=e.toneMapping);let tn=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,R={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ia.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?tn.length-1:null,envMapSize:ie?tn[0].width:null,aoMap:ae,lightMap:oe,bumpMap:P,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:F,anisotropyMap:tt,clearcoat:fe,clearcoatMap:nt,clearcoatNormalMap:rt,clearcoatRoughnessMap:it,diffuseRoughness:pe,diffuseRoughnessMap:at,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:ot,iridescenceThicknessMap:st,sheen:_e,sheenColorMap:ct,sheenRoughnessMap:lt,specularMap:ut,specularColorMap:dt,specularIntensityMap:ft,transmission:et,transmissionMap:pt,thicknessMap:mt,gradientMap:ht,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:gt,alphaHash:_t,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:P&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:tt&&p(i.anisotropyMap.channel),clearcoatMapUv:nt&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:rt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:st&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:lt&&p(i.sheenRoughnessMap.channel),specularMapUv:ut&&p(i.specularMap.channel),specularColorMapUv:dt&&p(i.specularColorMap.channel),specularIntensityMapUv:ft&&p(i.specularIntensityMap.channel),transmissionMapUv:pt&&p(i.transmissionMap.channel),thicknessMapUv:mt&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||F),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&ia.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&ia.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:en&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(en&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return R.vertexUv1s=c.has(1),R.vertexUv2s=c.has(2),R.vertexUv3s=c.has(3),c.clear(),R},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=c0[t];n=gm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _6(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ib(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ab(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ob(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sb(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ab),r.length>1&&r.sort(t||ob),i.length>1&&i.sort(t||ob)}}}function cb(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new sb,e.set(t,[i])):n>=r.length?(i=new sb,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function lb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new K};break;case`SpotLight`:n={position:new W,direction:new W,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function ub(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var db=0;function fb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pb(e){let t=new lb,n=ub(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new no,o=new no;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(fb);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=db++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function mb(e){let t=new pb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function hb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mb(e),t.set(n,[a])):r>=i.length?(a=new mb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_b=`uniform sampler2D shadow_pass;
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
}`,e8=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],t8=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],n8=new no,r8=new W,i8=new W;function a8(e,t,n){let r=new pp,i=new U,a=new U,o=new ha,s=new ih,c=new ah,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new th({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:gb,fragmentShader:_b}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new nd;m.setAttribute(`position`,new ru(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new hf(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new _a(i.x,i.y,{format:me,type:re,minFilter:D,magFilter:D,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new em(i.x,i.y,ne),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=de,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=w,d.map.depthTexture.magFilter=w}else l.isPointLight?(d.map=new h1(i.x),d.map.depthTexture=new tm(i.x,te)):(d.map=new _a(i.x,i.y),d.map.depthTexture=new em(i.x,i.y,te)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=de,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=D,d.map.depthTexture.magFilter=D):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=w,d.map.depthTexture.magFilter=w);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),r8.setFromMatrixPosition(l.matrixWorld),e.position.copy(r8),i8.copy(e.position),i8.add(e8[t]),e.up.copy(t8[t]),e.lookAt(i8),e.updateMatrixWorld(),n.makeTranslation(-r8.x,-r8.y,-r8.z),n8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(n8,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new _a(i.x,i.y,{format:me,type:re}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function o8(e,t){let n=new function(){let t=!1,n=new ha,r=null,i=new ha(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ii[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new ha().fromArray(te),ie=new ha().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),de(!1),F(1),P(e.CULL_FACE),ue(0);function P(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(P(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function F(t){t===0?se(e.CULL_FACE):(P(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(P(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:P,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:F,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?P(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+ee-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function s8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):hr(`canvas`)}function v(e,t,n){let r=1,i=dt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?sr:ia.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),oe(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),te(e),se(e)}function oe(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function se(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{tt(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?nt(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[x]:e.REPEAT,[S]:e.CLAMP_TO_EDGE,[C]:e.MIRRORED_REPEAT},pe={[w]:e.NEAREST,[T]:e.NEAREST_MIPMAP_NEAREST,[E]:e.NEAREST_MIPMAP_LINEAR,[D]:e.LINEAR,[O]:e.LINEAR_MIPMAP_NEAREST,[ee]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ni(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=w,s=s!==1003&&s!==1006&&a.mipmaps.length>0?T:w),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),N(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=le(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function et(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function tt(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ia.getPrimaries(ia.workingColorSpace),r=o.colorSpace===``?null:ia.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ut(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=A(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,S=f.__version===void 0||l===!0,C=u.dataReady,w=M(o,r);if(o.isDepthTexture)h=j(o.format===F,o.type),S&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&S&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(S&&n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height),C&&et(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(C){if(o.layerUpdates.size>0){let r=d1(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&S&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,r.width,r.height,r.depth),C){if(o.layerUpdates.size>0){let t=d1(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(S&&n.texStorage3D(e.TEXTURE_3D,w,h,r.width,r.height,r.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(S){if(x)n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<w;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(S||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&S){let t=dt(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(S){let t=dt(r);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function nt(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ia.getPrimaries(ia.workingColorSpace),r=o.colorSpace===``?null:ia.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ut(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=A(o.internalFormat,g,_,o.normalized,o.colorSpace),S=o.isVideoTexture!==!0,C=u.__version===void 0||c===!0,w=l.dataReady,T=M(o,h),E;if(he(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=j(o.format===F,o.type),C){if(S)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){S&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,x,h.width,h.height);for(let t=0;t<6;t++){E=m[t].mipmaps;for(let r=0;r<E.length;r++){let i=E[r];o.format===1023?S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(E=o.mipmaps,S&&C){E.length>0&&T++;let t=dt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,T,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<E.length;r++){let i=E[r].image[t].image;S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<E.length;r++){let i=E[r];S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function rt(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=A(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),lt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ct(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function it(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;lt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=A(o.internalFormat,c,l,o.normalized,o.colorSpace);lt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function at(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?de(i.depthTexture,0):ue(i.depthTexture,0);let u=c.__webglTexture,d=ct(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)lt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)lt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ot(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)at(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?at(i.__webglFramebuffer[0],t,0):at(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),it(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),it(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let st=[];function ct(e){return Math.min(i.maxSamples,e.samples)}function lt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ut(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ia.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function dt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ce;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?tt(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?tt(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=de,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&rt(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ot(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),N(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&lt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ct(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),it(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)rt(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else rt(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),he(c,a),rt(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)rt(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else rt(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ot(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(lt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(st.length=0,st.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&st.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,st))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=lt,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}m.clear(),d.clear()}}function c8(e,t){return{convert:function(n,r=``){let i,a=ia.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var l8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u8=`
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

}`,d8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new th({vertexShader:l8,fragmentShader:u8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hf(new cm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f8=class extends ai{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new d8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new u_;T.viewport=new ha;let E=new u_;E.viewport=new ha;let D=[T,E],O=new e1,ee=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new _s,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new _s,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new _s,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}ee=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?F:de,a=_.stencil?oe:te);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new _a(d.textureWidth,d.textureHeight,{format:ue,type:k,depthTexture:new em(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _a(f.framebufferWidth,f.framebufferHeight,{format:ue,type:k,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(ee!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),ee=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ne(O,i);for(let e=0;e<a.length;e++)ne(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),re(e,O,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ci*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ie=null,ae=new p1;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new u_,o.layers.enable(n),o.viewport=new ha,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new nm,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},p8=new no,m8=new G;m8.set(-1,0,0,0,1,0,0,0,1);function h8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(p8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(m8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,hm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function g8(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ex=null;function tx(){return ex===null&&(ex=new ep(_8,16,16,me,re),ex.name=`DFG_LUT`,ex.minFilter=D,ex.magFilter=D,ex.wrapS=S,ex.wrapT=S,ex.generateMipmaps=!1,ex.needsUpdate=!0),ex}var nx=class{constructor(e={}){let{canvas:t=gr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=k}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ge,he,pe]),g=new Set([k,te,M,oe,ie,ae]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,A=null,j=null;this._outputColorSpace=ar;let N=0,ne=0,P=null,se=-1,ce=null,le=new ha,ue=new ha,de=null,F=new K(0),fe=0,me=t.width,_e=t.height,et=1,tt=null,nt=null,rt=new ha(0,0,me,_e),it=new ha(0,0,me,_e),at=!1,ot=new pp,st=new hp,ct=!1,lt=!1,ut=new no,dt=new W,ft=new ha,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function ht(){return P===null?et:1}let I=n;function gt(e,n){return t.getContext(e,n)}let _t,en,L,tn,R,z,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,er,tr;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ir,!1),t.addEventListener(`webglcontextrestored`,or,!1),t.addEventListener(`webglcontextcreationerror`,sr,!1),I===null){let t=`webgl2`;if((I=gt(t,e))===null)throw gt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nr()}catch(e){throw t.removeEventListener(`webglcontextlost`,ir,!1),t.removeEventListener(`webglcontextrestored`,or,!1),t.removeEventListener(`webglcontextcreationerror`,sr,!1),V(`WebGLRenderer: `+e.message),e}function nr(){_t=new fv(I),_t.init(),_n=new c8(I,_t),en=new h0(I,_t,e,_n),L=new o8(I,_t),en.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),A=I.createFramebuffer(),j=I.createFramebuffer(),tn=new hv(I),R=new ib,z=new s8(I,_t,L,R,en,_n,tn),nn=new dv(T),rn=new m1(I),er=new p0(I,rn),an=new pv(I,rn,tn,er),on=new _v(I,an,rn,er,tn),mn=new gv(I,en,z),dn=new g0(R),sn=new rb(T,nn,_t,en,er,dn),cn=new h8(T,R),ln=new cb,un=new hb(_t),pn=new f0(T,nn,L,on,p,s),fn=new a8(T,on,en),tr=new g8(I,tn,en,L),hn=new m0(I,_t,tn),gn=new mv(I,_t,tn),tn.programs=sn.programs,T.capabilities=en,T.extensions=_t,T.properties=R,T.renderLists=ln,T.shadowMap=fn,T.state=L,T.info=tn}m!==1009&&(w=new ty(m,t.width,t.height,o,r,i));let rr=new f8(T,I);this.xr=rr,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(e){e!==void 0&&e!==et&&(et=e,this.setSize(me,_e,!1))},this.getSize=function(e){return e.set(me,_e)},this.setSize=function(e,n,r=!0){rr.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,_e=n,t.width=Math.floor(e*et),t.height=Math.floor(n*et),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*et,_e*et).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,_e=n,et=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(rt)},this.setViewport=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),L.viewport(le.copy(rt).multiplyScalar(ht()).round())},this.getScissor=function(e){return e.copy(it)},this.setScissor=function(e,t,n,r){e.isVector4?it.set(e.x,e.y,e.z,e.w):it.set(e,t,n,r),L.scissor(ue.copy(it).multiplyScalar(ht()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(e){L.setScissorTest(at=e)},this.setOpaqueSort=function(e){tt=e},this.setTransparentSort=function(e){nt=e},this.getClearColor=function(e){return e.copy(pn.getClearColor())},this.setClearColor=function(){pn.setClearColor(...arguments)},this.getClearAlpha=function(){return pn.getClearAlpha()},this.setClearAlpha=function(){pn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=pn.getClearColor(),r=pn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ir,!1),t.removeEventListener(`webglcontextrestored`,or,!1),t.removeEventListener(`webglcontextcreationerror`,sr,!1),w!==null&&w.dispose(),pn.dispose(),ln.dispose(),un.dispose(),z.dispose(),R.dispose(),nn.dispose(),on.dispose(),an.dispose(),er.dispose(),tr.dispose(),sn.dispose(),rr.dispose(),rr.removeEventListener(`sessionstart`,dr),rr.removeEventListener(`sessionend`,pr),mr.stop()};function ir(e){e.preventDefault(),ei(`WebGLRenderer: Context Lost.`),E=!0}function or(){ei(`WebGLRenderer: Context Restored.`),E=!1;let e=tn.autoReset,t=fn.enabled,n=fn.autoUpdate,r=fn.needsUpdate,i=fn.type;nr(),tn.autoReset=e,fn.enabled=t,fn.autoUpdate=n,fn.needsUpdate=r,fn.type=i}function sr(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function cr(e){let t=e.target;t.removeEventListener(`dispose`,cr),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){sn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&sn.releaseShaderCache(e)})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=H(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=an.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;er.setup(i,r,s,n,c);let h,g=hn;if(c!==null&&(h=rn.get(c),(g=gn).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ht()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ht()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(_t.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rn.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function lr(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ct===!0&&dn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,oi(e,t,r),e.side=0,e.needsUpdate=!0,oi(e,t,r),e.side=2):oi(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=un.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),lt=this.localClippingEnabled,(ct=dn.init(this.clippingPlanes,lt))===!0&&dn.setGlobalState(this.clippingPlanes,t),D!==null&&fn.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lr(o,n,t,e),r.add(o)}else lr(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_t.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ur=null;function dr(){mr.stop()}function pr(){mr.start()}let mr=new p1;mr.setAnimationLoop(function(e){ur&&ur(e)}),typeof self<`u`&&mr.setContext(self),this.setAnimationLoop=function(e){ur=e,rr.setAnimationLoop(e),e===null?mr.stop():mr.start()},rr.addEventListener(`sessionstart`,dr),rr.addEventListener(`sessionend`,pr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=rr.enabled===!0&&rr.isPresenting===!0,r=w!==null&&(P===null||n)&&w.begin(T,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rr.enabled===!0&&rr.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(rr.cameraAutoUpdate===!0&&rr.updateCamera(t),t=rr.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,P),x=un.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),ut.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?st.setFromArrayCamera(t):ot.setFromProjectionMatrix(ut,fr,t.reversedDepth),lt=this.localClippingEnabled,ct=dn.init(this.clippingPlanes,lt),b=ln.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,rr.enabled===!0&&rr.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&hr(e,t,-1/0,T.sortObjects)}hr(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(tt,nt),(mt=rr.enabled===!1||rr.isPresenting===!1||rr.hasDepthSensing()===!1)&&pn.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ct===!0&&dn.beginShadows();let i=x.state.shadowsArray;if(fn.render(i,e,t),ct===!0&&dn.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ti(n,r,e,i[t]);mt&&pn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_r(b,e,n,n.viewport)}}else r.length>0&&ti(n,r,e,t),mt&&pn.render(e),_r(b,e,t)}P!==null&&ne===0&&(z.updateMultisampleRenderTarget(P),z.updateRenderTargetMipmap(P)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),er.resetDefaultState(),se=-1,ce=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),ct===!0&&dn.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function hr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?st:ot;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ft.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ut);let i=on.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ft.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?st:ot;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=on.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ft.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ft.copy(e.boundingSphere.center)),ft.applyMatrix4(e.matrixWorld).applyMatrix4(ut)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ft.z,s,t)}}else a.visible&&b.push(e,i,a,n,ft.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hr(i[e],t,n,r)}function _r(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ct===!0&&dn.setGlobalState(T.clippingPlanes,n),r&&L.viewport(le.copy(r)),i.length>0&&ni(i,t,n),a.length>0&&ni(a,t,n),o.length>0&&ni(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function ti(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=_t.has(`EXT_color_buffer_half_float`)||_t.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new _a(1,1,{generateMipmaps:!0,type:e?re:k,minFilter:ee,samples:Math.max(4,en.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ia.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(F),(fe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),mt&&pn.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ct===!0&&dn.setGlobalState(T.clippingPlanes,r),ni(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),_t.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ii(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(F,fe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ni(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ii(o,t,n,s,l,c)}}function ii(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ai(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function oi(e,t,n){t.isScene!==!0&&(t=pt);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=sn.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=sn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,cr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return li(e,s),d}else s.uniforms=sn.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=sn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=dn.uniform),li(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ai(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function si(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=oi(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ci(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=u3.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function li(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function H(e,t,n,r,i){t.isScene!==!0&&(t=pt),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?T.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ia.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(ct===!0&&(lt===!0||e!==ce)){let t=e===ce&&r.id===se;dn.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==dn.numPlanes||v.numIntersection!==dn.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ai(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?si(r,t,i,s,h):oi(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,ee=!1,k=w.getUniforms(),A=v.uniforms;if(L.useProgram(w.program)&&(ee=O=E=!0),r.id!==se&&(se=r.id,O=!0),E||ce!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(I,`projectionMatrix`,e.projectionMatrix),k.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(I,dt.setFromMatrixPosition(e.matrixWorld)),en.logarithmicDepthBuffer&&k.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,ee=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&k.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&k.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&k.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){k.setOptional(I,i,`bindMatrix`),k.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(k.setOptional(I,i,`batchingTexture`),k.setValue(I,`batchingTexture`,i._matricesTexture,z),k.setOptional(I,i,`batchingIdTexture`),k.setValue(I,`batchingIdTexture`,i._indirectTexture,z),k.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&mn.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=tx()),O){if(k.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ui(A,ee),a&&r.fog===!0&&cn.refreshFogUniforms(A,a),cn.refreshMaterialUniforms(A,r,et,_e,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}u3.upload(I,ci(v),A,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(u3.upload(I,ci(v),A,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(I,`center`,i.center),k.setValue(I,`modelViewMatrix`,i.modelViewMatrix),k.setValue(I,`normalMatrix`,i.normalMatrix),k.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tr.update(n,w),tr.bind(n,w)}}return w}function ui(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,N=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,L.viewport(le),L.scissor(ue),L.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(rt).multiplyScalar(et).round(),ue.copy(it).multiplyScalar(et).round(),de=at;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(le),L.scissor(ue),L.setScissorTest(de),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}se=-1};function di(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=en.textureFormatReadable(e.format),t.__typeReadable=en.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=di(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,_n.convert(c),_n.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=di(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,_n.convert(u),_n.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ri(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=_n.convert(t.format),_=_n.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,A),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,j);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){N=0,ne=0,P=null,L.reset(),er.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ia._getDrawingBufferColorSpace(e),t.unpackColorSpace=ia._getUnpackColorSpace()}},rx={d1:{x:0,y:320,w:240,h:96},tail:{x:240,y:320,w:176,h:96},eye:{x:416,y:320,w:96,h:96},d2:{x:0,y:416,w:112,h:96},anal:{x:112,y:416,w:144,h:96},pect:{x:256,y:416,w:120,h:96},pelv:{x:376,y:416,w:112,h:96},white:{x:488,y:416,w:24,h:96}},ix=[0,.04,.1,.2,.32,.45,.6,.75,.88,1].map(Math.sqrt),ax=200;function ox(e){let t=ix.length,n=[],r=[];for(let r=0;r<t-1;r++)n.push((e[r+1]-e[r])/(ix[r+1]-ix[r]));for(let e=0;e<t;e++)r.push(e===0?n[0]:e===t-1?n[t-2]:n[e-1]*n[e]<=0?0:2*n[e-1]*n[e]/(n[e-1]+n[e]));let i=new Float32Array(202);for(let n=0,a=0;n<=ax;n++){let o=n/ax;for(;a<t-2&&o>ix[a+1];)a++;let s=ix[a+1]-ix[a],c=(o-ix[a])/s,l=c*c,u=l*c;i[n]=((2*u-3*l+1)*e[a]+(u-2*l+c)*s*r[a]+(3*l-2*u)*e[a+1]+(u-l)*s*r[a+1])/100}return i[201]=i[ax],i}var sx=(e,t)=>{let n=Math.min(ax,Math.max(0,t*ax)),r=n|0;return e[r]+(e[r+1]-e[r])*(n-r)},cx=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},lx=(e,t)=>{let n=t*(e.length-1),r=Math.min(e.length-2,Math.max(0,n|0)),i=n-r;return e.length<2?e[0]:e[r]+(e[r+1]-e[r])*(i*i*(3-2*i))},ux=class{constructor(e){this.L=e,this.top=ox(e.top),this.bot=ox(e.bot),this.wid=ox(e.wid)}dims(e){let t=Math.sqrt(Math.max(0,e));return{top:sx(this.top,t),bot:sx(this.bot,t),w:sx(this.wid,t)}}girth(e){let t=this.dims(e),n=(t.top-t.bot)/2;return Math.PI*Math.sqrt((n*n+t.w*t.w)/2)}gill(e){let t=(e-.52)/.46;return this.L.gill*(1-.34*t*t*(t>0?1.15:.8))}at(e,t,n,r){var i;e=Math.min(1,Math.max(0,e));let a=e*e,o=sx(this.top,e),s=sx(this.bot,e),c=(o-s)/2,l=sx(this.wid,e),u=this.gill(t),d=Math.min(.72,Math.max(0,1-l/c)),f=Math.cos(t*Math.PI)*(1-d)+(1-2*t)*d,p=Math.sqrt(Math.max(0,1-f*f))*(t<0||t>1?-1:1),m=1+.05*cx(u-.1,u-.02,a)*(1-cx(u-.01,u+.03,a))*p;return r[0]=n*l*m*Math.sign(p)*Math.abs(p)**+((i=this.L.pw)==null?.88:i),r[1]=(o+s)/2+c*f,r[2]=-a,r}normal(e,t,n,r){let i=.006,a=[0,0,0],o=[0,0,0],s=[0,0,0],c=[0,0,0];this.at(Math.max(0,e-i),t,n,a),this.at(e+i,t,n,o),this.at(e,t-i,n,s),this.at(e,t+i,n,c);let l=a[0]-o[0],u=a[1]-o[1],d=a[2]-o[2],f=s[0]-c[0],p=s[1]-c[1],m=s[2]-c[2],h=u*m-d*p,g=d*f-l*m,_=l*p-u*f,v=(h*n*Math.sin(t*Math.PI)+g*Math.cos(t*Math.PI)<0?-1:1)/(Math.hypot(h,g,_)||1);if(r[0]=h*v,r[1]=g*v,r[2]=_*v,e<i){r[0]*=.3,r[1]*=.3,r[2]=1;let e=Math.hypot(...r);r[0]/=e,r[1]/=e,r[2]/=e}return r}},dx=new K,fx=new Map,px=e=>{let t=fx.get(e);return t||(dx.set(e),fx.set(e,t=[dx.r,dx.g,dx.b])),t},mx=[1,1,1],hx=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],gx=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],_x=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},e5=[(rx.white.x+rx.white.w/2)/512,(rx.white.y+rx.white.h/2)/512],t5=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.a=[],this.i=[]}v(e,t,n,r,i=mx,a=0,o=0,s=0,c=0){return this.p.push(e[0],e[1],e[2]),this.n.push(t[0],t[1],t[2]),this.uv.push(n,r),this.c.push(i[0],i[1],i[2]),this.a.push(a,o,s,c),this.p.length/3-1}t(e,t,n){let r=this.p,i=this.n,a=e*3,o=t*3,s=n*3,c=r[o]-r[a],l=r[o+1]-r[a+1],u=r[o+2]-r[a+2],d=r[s]-r[a],f=r[s+1]-r[a+1],p=r[s+2]-r[a+2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d;m*m+h*h+g*g<1e-16||(m*(i[a]+i[o]+i[s])+h*(i[a+1]+i[o+1]+i[s+1])+g*(i[a+2]+i[o+2]+i[s+2])>=0?this.i.push(e,t,n):this.i.push(e,n,t))}grid(e){for(let t=0;t+1<e.length;t++)for(let n=0;n+1<e[t].length;n++){let r=e[t],i=e[t+1];this.t(r[n],i[n],i[n+1]),this.t(r[n],i[n+1],r[n+1])}}tube(e,t,n,r,i=0,a=0,o=0){let s=[],c=[0,1,0];e.forEach((l,u)=>{let d=_x(hx(e[Math.min(e.length-1,u+1)],e[Math.max(0,u-1)],-1));Math.abs(d[1])>.9&&(c=[1,0,0]);let f=_x(gx(d,c)),p=gx(f,d),m=u/(e.length-1),h=[];for(let e=0;e<=r;e++){let s=e/r*Math.PI*2,c=hx([f[0]*Math.cos(s),f[1]*Math.cos(s),f[2]*Math.cos(s)],p,Math.sin(s));h.push(this.v(hx(l,c,t(m)),c,e5[0],e5[1],n(m),a*m,o*m*m,i))}s.push(h)}),this.grid(s)}},n5=(e,t,n)=>[(e.x+3+t*(e.w-6))/512,(e.y+3+n*(e.h-6))/512];function r5(e,t,n,r,i,a,o,s){for(let c of[1,-1]){let l=[],u=[];for(let e=0;e<t;e++){u.push([]);for(let r=0;r<=n;r++)u[e].push(i(e/(t-1),r/n))}for(let i=0;i<t;i++){let d=[],f=i/(t-1);for(let l=0;l<=n;l++){let p=l/n,m=u[Math.min(t-1,i+1)][l],h=u[Math.max(0,i-1)][l],g=u[i][Math.min(n,l+1)],_=u[i][Math.max(0,l-1)],v=_x(hx(m,h,-1)),y=_x(gx(hx(m,h,-1),hx(g,_,-1)));y[0]*a[0]+y[1]*a[1]+y[2]*a[2]<0&&(y=[-y[0],-y[1],-y[2]]),(!isFinite(y[0])||Math.hypot(...y)<.5)&&(y=a);let b=(i%2?.42:-.42)*(.35+.65*p),x=_x(hx(hx([y[0]*c,y[1]*c,y[2]*c],v,b),[0,1,0],.22)),S=n5(r,f,p),C=s(f,p);d.push(e.v(hx(u[i][l],y,c*o*(1-p)*(1-p)+c*7e-4),x,S[0],S[1],mx,C[0],C[1],0,.35+.65*p))}l.push(d)}e.grid(l)}}var i5=Math.PI/180;function a5(e,t,n,r){var i;let a=n.at===`top`,o=a?1:-1,s=(r?Math.ceil(n.n/2):n.n)*2+1,c=(i=n.curl)==null?.05:i;r5(e,s,r?2:3,rx[n.cell],(e,r)=>{let i=n.a+(n.b-n.a)*e,l=t.dims(Math.min(1,i)),u=Math.round(e*(s-1))%2==0,d=lx(n.h,e)/100*r;u||(d*=1-n.spiky*r*r);let f=(n.lean[0]+(n.lean[1]-n.lean[0])*e+14*r)*i5,p=(a?l.top:l.bot)-o*.012;return[c*d*Math.sin(e*5+.6)*r,p+o*(.012*r+d*Math.cos(f)),-i-d*Math.sin(f)]},[1,0,0],Math.min(.012,t.dims((n.a+n.b)/2).w*.5),(e,t)=>{var r;return[0,t*t*(lx(n.h,e)/100)*((r=n.wave)==null?.25:r)]})}function o5(e,t,n,r,i,a,o,s,c,l,u,d){var f;let p=(l?Math.max(4,Math.ceil(o.n/2)):o.n)*2+1,m=_x(gx(r,i)),h=(f=o.notch)==null?.04:f;r5(e,p,l?2:3,t,(e,t)=>{var c;let l=e*2-1,u=Math.round(e*(p-1))%2==0,d=o.len*o.out(l)*t*(u?1:1-h*t*t),f=l*o.spread*i5*(1-((c=o.curve)==null?0:c)*t);return hx(hx(hx(hx(n,i,l*s),a,4*t*(1-t*.75)*o.len),r,d*Math.cos(f)),i,d*Math.sin(f))},m,c,(e,t)=>[u*t*o.len,d*t*t*o.len])}function s5(e,t){var n,r,i;let a=new ux(e),o=new t5,s=e.mouth,c=t?20:40,l=t?5:8,u=t?4:6,d=e=>e<s.t?s.v[0]+(s.v[1]-s.v[0])*(e/s.t):s.v[1],f=a.at(Math.sqrt(s.t),s.v[1],1,[0,0,0]).slice(),p=Array.from({length:c},(e,t)=>t/(c-1)),m=Math.sqrt(s.t),h=1;p.forEach((e,t)=>{Math.abs(e-m)<Math.abs(p[h]-m)&&(h=t)}),h=Math.max(2,h);for(let e=0;e<c;e++)p[e]=e<=h?m*e/h:m+(1-m)*(e-h)/(c-1-h);let g=(e,t)=>{var n;let r=t*t;if(r>=s.t)return e;let i=s.open*(1-(r/s.t)**2),a=e[1]-f[1],o=(e[2]-f[2])*(1+((n=s.under)==null?0:n)*(1-r/s.t));return e[1]=f[1]+a*Math.cos(i)-o*Math.sin(i),e[2]=f[2]+o*Math.cos(i)+a*Math.sin(i),e},_=[[],[]],v=[[],[]],y=e.blind?px(e.blind):null;[1,-1].forEach((e,t)=>{let n=[],r=[];p.forEach((i,s)=>{let c=[],f=[],p=d(i*i);for(let n=0;n<=l+u+1;n++){let r=n>l,d=r?p+(1-p)*(n-l-1)/u:p*n/l,m=a.at(i,d,e,[0,0,0]),b=a.normal(i,d,e,[0,0,0]);r&&g(m,i),n===l&&s<=h&&_[t].push(m),n===l+1&&s<=h&&v[t].push(m);let x=y&&e<0&&d>.03&&d<.97?o.v(m,b,e5[0],e5[1],y):o.v(m,b,i*i,(1+d*318)/512);(r?f:c).push(x)}n.push(c),r.push(f)}),o.grid(n),o.grid(r)});let b=px((n=s.inside)==null?`#8e2f35`:n);[_,v].forEach((e,t)=>{let n=[0,t?1:-1,.2],r=[];for(let i=0;i<=h;i++){let a=.12+.88*(1-i/h)**1.3,s=[b[0]*a,b[1]*a,b[2]*a],c=e[0][i],l=e[1][i],u=[0,(c[1]+l[1])/2+(t?-.004:.006)*(1-i/h),c[2]];r.push([...[c,u,l].map(e=>o.v(e,n,e5[0],e5[1],s,0,0,.2,.8))])}o.grid(r)});let x=(e,t,n)=>{let r=[],i=[0,0,1],s=[],c=0,l=[];for(let r of[1,-1])for(let i=0;i<=4;i++){let o=r>0?e+(t-e)*i/4:t-(t-e)*i/4,u=a.at(0,o,r,[0,0,0]);s.push(o),n&&g(u,0),l.push(u),c+=u[1]/10}let u=e=>(1+e*318)/512,d=o.v([0,c,l[0][2]],i,.004,u((e+t)/2));l.forEach((e,t)=>r.push(o.v(e,i,.004,u(s[t]))));for(let e=0;e<10;e++)o.t(d,r[e],r[(e+1)%10])};x(0,s.v[0],!1),x(s.v[0],1,!0);let S=a.dims(1),C=o.v([0,(S.top+S.bot)/2,-1.012],[0,0,-1],.998,.3),w=[];for(let e=0;e<14;e++){let t=e<7?e/7:2-e/7;w.push(o.v(a.at(1,t,e<7?1:-1,[0,0,0]),[0,0,-1],.998,.3))}for(let e=0;e<14;e++)o.t(C,w[e],w[(e+1)%14]);let T=px(s.lipC),E=[T[0]*.8,T[1]*.75,T[2]*.75];if([_,v].forEach((e,n)=>{let r=s.lip/100*(n?.68:.72),i=[...e[0].slice(0,h+1).reverse(),...e[1].slice(1,h+1)].map(([e,t,i])=>[e*.94,t+(n?-.12:.2)*r,i-r*.35]).filter((e,n,r)=>!t||n%2==0||n===r.length-1);o.tube(i,e=>r*(.45+.55*Math.sin(e*Math.PI)**.5),()=>n?E:T,t?4:7,.5)}),s.teeth&&!t){let[e,t]=s.teeth,n=px(`#fff8e2`);for(let r of[_,v])for(let i of[0,1])for(let a=0;a<e;a++){let s=(a+.5)/e*h*.85,c=s|0,l=hx([...r[i][c]],hx(r[i][c+1],r[i][c],-1),s-c),u=t/100*(a===1?1.5:.8+.3*(a*7%3)/2),d=r===_?-1:1;o.tube([l,[l[0],l[1]+d*u*.5,l[2]],[l[0]*.97,l[1]+d*u,l[2]-u*.15]],e=>u*.24*(1-e)+4e-4,()=>n,4,.8)}}let D=(n,r,i,s)=>{let c=Math.sqrt(n),l=a.at(c,r,i,[0,0,0]),u=a.normal(c,r,i,[0,0,0]),d=_x([u[0],u[1]*.55,u[2]*.6+.04]),f=_x(gx(d,[0,1,0])),p=gx(f,d),m=f[2]<0?[-f[0],-f[1],-f[2]]:f,h=p[1]<0?[-p[0],-p[1],-p[2]]:p,g=hx(l,d,-s*.18),_=rx.eye,v=[],y=t?10:20,b=t?3:6;for(let e=0;e<=b;e++){let t=e/b*Math.PI*.5,n=[];for(let e=0;e<=y;e++){let r=e/y*Math.PI*2,i=Math.sin(r),a=Math.cos(r),c=Math.sin(t),l=hx(hx(hx(g,d,Math.cos(t)*s*.62),h,i*c*s),m,a*c*s),u=_x(hx(hx([d[0]*Math.cos(t),d[1]*Math.cos(t),d[2]*Math.cos(t)],h,i*c),m,a*c));n.push(o.v(l,u,(_.x+48+a*c*45)/512,(_.y+48-i*c*45)/512,mx,0,0,1))}v.push(n)}if(o.grid(v),t)return;let x=px(e.eye.lid),S=[];for(let e=0;e<=20;e++){let t=e/20*Math.PI*2;S.push(hx(hx(hx(g,d,s*.13),h,Math.sin(t)*s*1.03),m,Math.cos(t)*s*1.03))}o.tube(S,()=>s*.13,()=>x,5,.3)};D(e.eye.t,e.eye.v,1,e.eye.r/100),e.blind?D(e.eye.t+.045,e.eye.v-.24,1,e.eye.r/100*.95):D(e.eye.t,e.eye.v,-1,e.eye.r/100),e.fins.forEach(e=>a5(o,a,e,t));let O=a.dims(1),ee=e.tail;o5(o,rx.tail,[0,(O.top+O.bot)/2,-.985],[0,0,-1],[0,1,0],[(r=ee.sway)==null?.012:r,0,0],ee,(O.top-O.bot)/2+.001,O.w*.95,t,0,.12);let k=(n,r,i)=>{for(let l of e.blind&&i?[1]:[1,-1]){var s,c;let e=Math.sqrt(n.t),u=a.at(e,n.v,l,[0,0,0]),d=a.normal(e,n.v,l,[0,0,0]),f=_x([l*n.away,-Math.sin(n.ang*i5),-Math.cos(n.ang*i5)]),p=_x(gx(f,_x(hx(d,[l*.6,0,0],1)))),m=p[1]<0?[-p[0],-p[1],-p[2]]:p,h=(s=n.bow)==null?.05:s;o5(o,r,hx(u,d,-.004),f,m,[d[0]*h,d[1]*h,d[2]*h],n,(c=n.root)==null?.022:c,.007,t,l*(i?.35:1),0)}};if(e.pect&&k(e.pect,rx.pect,!1),e.pelv&&k(e.pelv,rx.pelv,!0),e.finlets){var A;let t=e.finlets,n=px(t.c),r=px((A=t.tip)==null?t.c:A);for(let e of[1,-1])for(let i=0;i<t.n;i++){let s=t.a+(t.b-t.a)*i/(t.n-1),c=a.dims(s),l=e>0?c.top:c.bot,u=t.h/100*(1-.35*i/t.n);for(let t of[[.9,.4,0],[-.9,.4,0]]){let i=t[0]*.003,a=o.v([i,l-e*.004,-s],t,e5[0],e5[1],n),c=o.v([i,l-e*.004,-s-u*.8],t,e5[0],e5[1],n),d=o.v([0,l+e*u*.75,-s-u*1.5],t,e5[0],e5[1],r);o.t(a,c,d)}}}for(let n of(i=e.threads)==null?[]:i)for(let e of n.single?[1]:[1,-1]){var j,M,N,te;let r=Math.sqrt(n.t),i=n.top==null?a.at(r,n.v,e,[0,0,0]):[0,a.dims(n.t).top+n.top/100,-n.t-((j=n.back)==null?0:j)/100];n.v>s.v[0]&&n.t<s.t&&n.top==null&&g(i,r);let c=_x([n.dir[0]*e,n.dir[1],n.dir[2]]),l=n.len/100,u=n.bulb?18:t?5:10,d=[];for(let t=0;t<=u;t++){let r=t/u;d.push(hx(hx(i,c,l*r),[n.curl[0]*e,n.curl[1],n.curl[2]],l*r*r))}let f=px(n.c),p=px((M=n.tip)==null?n.c:M),m=((N=n.r)==null?.6:N)/100;o.tube(d,e=>m*(n.bulb&&e>.86?2.6*Math.sin((e-.86)/.14*2.4+.5):1-.8*e),e=>[f[0]+(p[0]-f[0])*e,f[1]+(p[1]-f[1])*e,f[2]+(p[2]-f[2])*e],t?3:n.bulb?8:5,.3,0,(te=n.wave)==null?.03:te)}if(e.bill){var ne;let n=e.bill,r=px(n.c),i=px((ne=n.tip)==null?n.c:ne),s=a.dims(.012),c=[],l=s.top*.75+(s.top+s.bot)*.125;for(let e=0;e<=8;e++){var re;let t=(e/8)**1.3;c.push([0,l*(1-t*.3)+((re=n.rise)==null?0:re)*t*t,-.075+t*(n.len/100+.075)])}o.tube(c,e=>n.r/100*(1-e**1.3)**.9*(.45+.55*Math.min(1,e*3.2))+.0012,e=>[r[0]+(i[0]-r[0])*e,r[1]+(i[1]-r[1])*e,r[2]+(i[2]-r[2])*e],t?5:9,.3)}let ie=1e9,ae=-1e9,oe=1e9,P=-1e9;for(let e=0;e<o.p.length;e+=3)ie=Math.min(ie,o.p[e+2]),ae=Math.max(ae,o.p[e+2]);for(let e=0;e<=1;e+=.05){let t=a.dims(e);oe=Math.min(oe,t.bot),P=Math.max(P,t.top)}let se=1/(ae-ie),ce=(ie+ae)/2,le=(oe+P)/2;for(let e=0;e<o.p.length;e+=3)o.p[e]*=se,o.p[e+1]=(o.p[e+1]-le)*se,o.p[e+2]=(o.p[e+2]-ce)*se;for(let e=0;e<o.a.length;e+=4)o.a[e]*=se,o.a[e+1]*=se;let ue=new nd;ue.setAttribute(`position`,new ou(o.p,3)),ue.setAttribute(`normal`,new ou(o.n,3)),ue.setAttribute(`uv`,new ou(o.uv,2)),ue.setAttribute(`color`,new ou(o.c,3)),ue.setAttribute(`aux`,new ou(o.a,4)),ue.setIndex(o.i),ue.boundingSphere=new uu(new W,.62);let de=_[0][0],F=v[0][0];return{geo:ue,shape:a,mouth:new W(0,((de[1]+F[1])/2-le)*se,((de[2]+F[2])/2-ce)*se)}}var c5=Math.PI*2,l5=class e{constructor(t,n,r){this.look=t,this.scale=r,this.light=null,this.rnd=()=>(this.seed=this.seed*48271%0x7fffffff,this.seed/0x7fffffff),this.sx=5.12,this.seed=n||1,this.shape=new ux(t),this.sy=new Float32Array(65);for(let e=0;e<=64;e++)this.sy[e]=320/Math.max(2,this.shape.girth(e/64)*100);this.c=this.g=e.ctx(r),t.glow&&(this.light=e.ctx(.5),this.light.fillStyle=`#000`,this.light.fillRect(0,0,512,512))}static ctx(e){let t=document.createElement(`canvas`);t.width=t.height=512*e;let n=t.getContext(`2d`,{willReadFrequently:!0});return n.scale(e,e),n.lineCap=n.lineJoin=`round`,n}y(e){return this.sy[Math.min(64,Math.max(0,Math.round(e*64)))]}lit(e,t=1){e(),this.light&&(this.g=this.light,this.g.globalAlpha=t,e(),this.g.globalAlpha=1,this.g=this.c)}halo(e){this.light&&(this.g=this.light,e(),this.g=this.c)}blob(e,t,n,r,i,a=1,o=0){let s=this.g,c=n*this.sx,l=r*this.y(e);s.save(),s.translate(e*512,t*320),s.scale(c,l);let u=s.createRadialGradient(0,0,o,0,0,1);u.addColorStop(0,d5(i,a)),u.addColorStop(1,d5(i,0)),s.fillStyle=u,s.beginPath(),s.arc(0,0,1,0,c5),s.fill(),s.restore()}dot(e,t,n,r,i=1,a=1){let o=this.g;o.fillStyle=d5(r,i),o.beginPath(),o.ellipse(e*512,t*320,n*this.sx,n*a*this.y(e),0,0,c5),o.fill()}mottle(e,t,n,r,i={}){var a,o;let[s,c]=(a=i.t)==null?[0,1]:a,[l,u]=(o=i.v)==null?[0,1]:o;for(let i=0;i<e;i++)this.blob(s+(c-s)*this.rnd(),l+(u-l)*this.rnd(),t*(.5+this.rnd()),t*(.4+.6*this.rnd()),n[i%n.length],r*(.5+.5*this.rnd()),.25)}spots(e,t,n,r={}){var i,a,o;let[s,c]=(i=r.t)==null?[.03,.98]:i,[l,u]=(a=r.v)==null?[.03,.75]:a,d=(o=r.jit)==null?.5:o,f=e*.86*this.y(.35)/320,p=e/100,m=0;for(let e=l+f/2;e<u;e+=f,m++)for(let i=s+(m%2?p/2:0);i<c;i+=p){var h,g,_,v;let a=i+(this.rnd()-.5)*p*d,o=e+(this.rnd()-.5)*f*d,s=t*(1+(this.rnd()-.5)*((h=r.vary)==null?.5:h)),c=this.y(.35)/this.y(i);if(!(this.rnd()<((g=r.skip)==null?0:g)||c<.62&&m%2||c<.36&&m%4)){if(r.shape===`x`){var y;let e=this.g,t=s*this.sx,i=s*this.y(a);e.strokeStyle=d5(n,(y=r.a)==null?1:y),e.lineWidth=s*2.6,e.beginPath(),e.moveTo(a*512-t,o*320-i),e.lineTo(a*512+t,o*320+i),e.moveTo(a*512+t,o*320-i),e.lineTo(a*512-t,o*320+i),e.stroke()}else r.ring&&this.dot(a,o,s*1.5,r.ring,((_=r.a)==null?1:_)*.8),this.dot(a,o,s,n,(v=r.a)==null?1:v)}}}bar(e,t,n,r,i,a=1,o={}){let s=this.g,c=this.rnd()*9;for(let l of o.hard?[1]:[1.5,1.15,.8]){s.fillStyle=d5(i,o.hard?a:a*.45),s.beginPath();let u=(i,a)=>{var s,u,d;let f=i/9;return[(e+((s=o.slant)==null?0:s)/100*f+((u=o.wob)==null?0:u)/100*Math.sin(c+f*7)+a*(r*l/200*(1-(1-((d=o.tip)==null?.5:d))*f)*(i===0||i===9?.6:1)))*512,(t+(n-t)*f)*320]};for(let e=0;e<=9;e++){let t=u(e,-1);e?s.lineTo(t[0],t[1]):s.moveTo(t[0],t[1])}for(let e=9;e>=0;e--){let t=u(e,1);s.lineTo(t[0],t[1])}s.closePath(),s.fill()}}line(e,t,n,r=1,i=!1){let a=this.g,o=this.y(e[e.length>>1][0]),s=e.map(([e,t])=>[e*100,t*320/o]);a.save(),a.scale(this.sx,o);for(let e of i?[1]:[1.7,1.2,.75]){a.strokeStyle=d5(n,i?r:r*.45),a.lineWidth=t*e,a.beginPath(),a.moveTo(s[0][0],s[0][1]);for(let e=1;e<s.length;e++){let t=s[e-1],n=s[e];e>1?a.quadraticCurveTo(t[0],t[1],(t[0]+n[0])/2,(t[1]+n[1])/2):s.length>2&&a.lineTo((t[0]+n[0])/2,(t[1]+n[1])/2),e===s.length-1&&a.lineTo(n[0],n[1])}a.stroke()}a.restore()}scales(e,t={}){var n,r,i,a;let o=e*(e>=2?1.22:1),s=this.g,c=o*this.sx,l=o*.95*this.y(.4),[u,d]=(n=t.v)==null?[.02,.97]:n,f=(r=t.dark)==null?`#000`:r,p=(i=t.light)==null?`#fff`:i,m=(a=t.a)==null?.35:a,h=new Path2D,g=new Path2D,_=[new Path2D,new Path2D,new Path2D],v=new Path2D,y=0;for(let e=u*320;e<d*320;e+=l/2,y++){var b;let n=(this.shape.gill(e/320)+((b=t.from)==null?.015:b))*512;for(let r=n-n%c+c+(y%2?c/2:0);r<512+c;r+=c){var x;h.moveTo(r-c*.12,e-l/2),h.ellipse(r-c*.12,e,c*.6,l/2,0,-Math.PI/2,Math.PI/2),g.moveTo(r-c*.2+c*.5*.5,e-l*.37),g.ellipse(r-c*.2,e,c*.5,l*.42,0,-1.05,.5);let n=this.rnd();if(n<((x=t.spark)==null?.35:x)){let t=_[(n*997|0)%3];t.moveTo(r+c*.3,e),t.ellipse(r,e,c*.4,l*.4,0,0,c5)}else n>.8&&(v.moveTo(r+c*.4,e),v.ellipse(r,e,c*.45,l*.45,0,0,c5))}}s.fillStyle=d5(f,m*.3),s.fill(v),_.forEach((e,n)=>{var r;s.fillStyle=d5((r=t.sparkC)==null?p:r,m*(.3+.3*n)),s.fill(e)}),s.lineWidth=Math.max(.9,c*.13),s.strokeStyle=d5(f,m),s.stroke(h),s.lineWidth=Math.max(.7,c*.1),s.strokeStyle=d5(p,m*.9),s.stroke(g)}gillLine(e,t=0,n=.2,r=.97){let i=this.g;i.beginPath();for(let a=0;a<=14;a++){let o=n+(r-n)*a/14,s=this.shape.gill(o)*e*512+t;a?i.lineTo(s,o*320):i.moveTo(s,o*320)}}head(){let e=this.look,t=this.g,n=e.eye,r=`#1a0d14`,i=e.gill*512;for(let[e,n,a]of[[i*.05,i*.09,.12],[i*.03,i*.045,.18]])this.gillLine(1,e),t.strokeStyle=d5(r,a),t.lineWidth=n,t.stroke();this.gillLine(1),t.strokeStyle=d5(r,.5),t.lineWidth=Math.max(1.2,i*.014),t.stroke(),this.gillLine(1,-i*.03),t.strokeStyle=`rgba(255,255,255,.42)`,t.lineWidth=Math.max(1.4,i*.022),t.stroke(),this.gillLine(.74,0,.5,.93),t.strokeStyle=d5(r,.22),t.lineWidth=Math.max(1,i*.014),t.stroke(),this.gillLine(.74,-i*.022,.5,.93),t.strokeStyle=`rgba(255,255,255,.2)`,t.lineWidth=Math.max(1,i*.016),t.stroke(),this.blob(e.gill*.62,.62,e.gill*20,e.gill*15,`#fff`,.2),this.blob(n.t,n.v,n.r*1.75,n.r*1.75,r,.42,.45);let a=Math.max(.012,n.t-n.r/100-(n.t-n.r/100)*.42),o=n.v-.035;this.dot(a,o,n.r*.13,r,.65),this.dot(a+n.r*.0045,o-.012,n.r*.1,r,.5);let s=e.mouth;this.blob(s.t,s.v[1],1.6,1.2,r,.35)}fin(e,t,n){let{x:r,y:i,w:a,h:o}=rx[e],s=this.g;s.save(),s.beginPath(),s.rect(r,i,a,o),s.clip();let c=s.createLinearGradient(0,i,0,i+o);c.addColorStop(0,t.a),c.addColorStop(.25,t.a),c.addColorStop(.95,t.b),s.fillStyle=c,s.fillRect(r,i,a,o);let l=e=>r+3+e*(a-6);if(t.bars)for(let e=0;e<t.bars.n;e++){var u;let n=i+(e+.6)/t.bars.n*o;s.strokeStyle=d5(t.bars.c,(u=t.bars.a)==null?.7:u),s.lineWidth=o/t.bars.n*.42,s.beginPath();for(let t=0;t<=12;t++)s.lineTo(r+t/12*a,n+Math.sin(t*2.1+e)*2.5);s.stroke()}if(t.dots){let e=t.dots.n;for(let n=0;n<e;n++)for(let c=0;c<Math.round(e*o/a)+1;c++){var d;s.fillStyle=d5(t.dots.c,(d=t.dots.a)==null?.85:d),s.beginPath(),s.arc(r+(n+.5+c%2*.5+this.rnd()*.3)/e*a,i+(c+.7+this.rnd()*.3)/(e*o/a)*o,t.dots.r*(.8+.4*this.rnd()),0,c5),s.fill()}}for(let e=0;e<=n;e++){var f;let r=l(e/n),c=(a-6)/n,u=s.createLinearGradient(r,0,r+c,0);u.addColorStop(0,`rgba(60,10,0,0)`),u.addColorStop(.5,`rgba(60,10,0,.16)`),u.addColorStop(1,`rgba(60,10,0,0)`),s.fillStyle=u,s.fillRect(r,i+8,c,o);let d=Math.max(1,c*.17);s.strokeStyle=`rgba(40,8,0,.3)`,s.lineWidth=d,s.beginPath(),s.moveTo(r+d,i),s.lineTo(r+d,i+o),s.stroke(),s.strokeStyle=d5((f=t.ray)==null?`#fff`:f,.55),s.lineWidth=d*1.1,s.beginPath(),s.moveTo(r,i),s.lineTo(r,i+o),s.moveTo(r,i+o*.5),s.lineTo(r+c*.3,i+o),s.moveTo(r,i+o*.5),s.lineTo(r-c*.3,i+o),s.stroke()}if(t.edge){var p;let e=((p=t.ew)==null?.14:p)*o,n=s.createLinearGradient(0,i+o-e*1.5,0,i+o-e*.6);n.addColorStop(0,d5(t.edge,0)),n.addColorStop(1,d5(t.edge,1)),s.fillStyle=n,s.fillRect(r,i+o-e*1.5,a,e*1.5)}let m=s.createLinearGradient(0,i,0,i+o*.3);m.addColorStop(0,`rgba(50,10,0,.22)`),m.addColorStop(1,`rgba(50,10,0,0)`),s.fillStyle=m,s.fillRect(r,i,a,o*.3),s.restore()}finDot(e,t,n,r,i,a=1,o=r){let s=rx[e];this.g.save(),this.g.beginPath(),this.g.rect(s.x,s.y,s.w,s.h),this.g.clip(),this.g.fillStyle=d5(i,a),this.g.beginPath(),this.g.ellipse(s.x+3+t*(s.w-6),s.y+3+n*(s.h-6),r,o,0,0,c5),this.g.fill(),this.g.restore()}finBand(e,t,n,r,i,a,o=1){let s=rx[e];this.g.fillStyle=d5(a,o),this.g.fillRect(s.x+t*s.w,s.y+r*s.h,(n-t)*s.w,(i-r)*s.h)}eye(){var e;let t=this.look.eye,n=rx.eye,r=n.x+48,i=n.y+48,a=this.g,o=(e=t.pupil)==null?.52:e;a.fillStyle=`#180d12`,a.fillRect(n.x,n.y,n.w,n.h);let s=a.createRadialGradient(r,i+5,46*o*.8,r,i,42);s.addColorStop(0,t.iris[0]),s.addColorStop(.55,t.iris[0]),s.addColorStop(1,t.iris[1]),a.fillStyle=s,a.beginPath(),a.arc(r,i,41,0,c5),a.fill(),a.strokeStyle=`rgba(255,255,255,.28)`,a.lineWidth=1,a.beginPath();for(let e=0;e<30;e++){let t=e/30*c5;a.moveTo(r+Math.cos(t)*46*o,i+Math.sin(t)*46*o),a.lineTo(r+Math.cos(t)*37,i+Math.sin(t)*37)}a.stroke();let c=a.createLinearGradient(0,i-42,0,i+6);c.addColorStop(0,`rgba(40,10,0,.5)`),c.addColorStop(1,`rgba(40,10,0,0)`),a.fillStyle=c,a.beginPath(),a.arc(r,i,41,0,c5),a.fill(),t.glow&&this.halo(()=>{this.g.fillStyle=t.iris[0],this.g.beginPath(),this.g.arc(r,i,40,0,c5),this.g.fill()});for(let e of[this.c,this.light])e&&(e.fillStyle=`#0a0608`,e.beginPath(),e.arc(r,i,46*o,0,c5),e.fill());a.fillStyle=`rgba(120,170,220,.35)`,a.beginPath(),a.arc(r,i+46*o*.25,46*o*.62,.3,Math.PI-.3),a.fill(),a.fillStyle=`#fff`,a.beginPath(),a.ellipse(r+11,i-14,9.5,8,-.5,0,c5),a.fill(),a.globalAlpha=.75,a.beginPath(),a.arc(r-10,i+13,3.8,0,c5),a.fill(),a.globalAlpha=1}run(){var e,t;let n=this.look,r=this.c,i=rx.white,a=r.createLinearGradient(0,0,0,320);n.skin.forEach(([e,t])=>a.addColorStop(e,t)),r.fillStyle=a,r.fillRect(0,0,512,320);let o=e=>{var t,r,i,a;return(t=e===`tail`?n.tail.n:e===`pect`?(r=n.pect)==null?void 0:r.n:e===`pelv`?(i=n.pelv)==null?void 0:i.n:(a=n.fins.find(t=>t.cell===e))==null?void 0:a.n)==null?8:t};for(let t of[`d1`,`d2`,`anal`,`tail`,`pect`,`pelv`])this.fin(t,(e=n.finC[t])==null?n.finC.all:e,o(t));r.save(),n.paint(this),r.restore();let s=r.createLinearGradient(476.16,0,512,0),c=((t=n.finC.tail)==null?n.finC.all:t).a;s.addColorStop(0,d5(c,0)),s.addColorStop(1,d5(c,.92)),r.fillStyle=s,r.fillRect(476.16,0,512,320),this.head(),this.eye();let l=r.createLinearGradient(0,32,0,140.8);return l.addColorStop(0,`rgba(255,255,255,0)`),l.addColorStop(.55,`rgba(255,255,255,.27)`),l.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=l,r.fillRect(0,0,512,320),r.fillStyle=`#fff`,r.fillRect(i.x,i.y,i.w,i.h),this}gild(){let e=this.c,t=(t,n)=>{e.globalCompositeOperation=t,e.fillStyle=n,e.fillRect(0,0,512,512)};e.save(),e.beginPath(),e.rect(0,0,512,320),e.rect(0,320,rx.eye.x,96),e.rect(0,416,rx.white.x,96),e.clip(),t(`color`,`rgba(255,206,24,.92)`),t(`overlay`,`rgba(215,165,40,.5)`),t(`multiply`,`#fff0a4`),t(`lighten`,`#7a4200`),e.restore()}},u5=new Map;function d5(e,t){if(t>=1)return e;let n=u5.get(e);if(!n){let t=e.length===4?e.replace(/#(.)(.)(.)/,`#$1$1$2$2$3$3`):e;n=`rgba(${parseInt(t.slice(1,3),16)},${parseInt(t.slice(3,5),16)},${parseInt(t.slice(5,7),16)},`,u5.set(e,n)}return n+Math.max(0,t).toFixed(3)+`)`}var Y=([e,t,n,r,i])=>({a:e,b:t,ray:n,edge:r,ew:i}),X=(e,t,n,r,i,a,o=.06,s={})=>({at:`top`,cell:e,a:t,b:n,h:r,lean:i,n:a,spiky:o,...s}),Z=(e,t,n,r,i,a=.05,o={})=>({at:`bot`,cell:`anal`,a:e,b:t,h:n,lean:r,n:i,spiky:a,...o}),f5=(e,t=4)=>X(`d2`,e,e+.045,[t*.7,t,t*.8],[48,62],4,0,{curl:0}),p5=(e,t,n,r=1.3,i=17,a=.12)=>({len:e/100,spread:t,n:i,out:e=>(n+(1-n)*Math.abs(e)**r)*(Math.abs(e)>.97?.97:1),curve:a}),m5=(e,t,n=.24,r=3.2,i=.3)=>({len:e/100,spread:t,n:19,out:e=>n+(1-n)*Math.abs(e)**r,curve:i,notch:.02}),h5=(e,t=42,n=14)=>({len:e/100,spread:t,n,out:e=>1-.2*e*e-.1*e**6,curve:.3,notch:.05}),g5=(e,t=34,n=.06,r=15)=>({len:e/100,spread:t,n:r,out:e=>1-n+(n+.06)*e*e,curve:.1,notch:.04}),Q=(e,t,n,r=.45,i=22,a=.55,o=26,s={})=>({t:e,v:t,len:n/100,ang:i,away:a,spread:o,n:9,notch:.05,bow:.04,root:.022,out:e=>{let t=(1-e)/2;return(1-r*t**.8)*(.86+.14*Math.min(1,t*5))*(1-.12*(1-r)*e*e)},curve:r*.25,...s}),$=(e,t,n=.5,r=48,i=.22,a={})=>({...Q(e,.9,t,n,r,i,20),n:6,root:.014,bow:0,...a}),_5=(e,t,n,r,i,a,o={})=>({t:e,v:t,len:n,dir:r,curl:i,c:a,...o}),e7=[`#ffd21f`,`#e07a10`],t7=[`#f3f1d8`,`#9aa7a0`],n7=e=>({top:[1,3,5.4,8.6,10.6*e,10.4*e,8.4*e,5.4*e,2.6,1.6],bot:[-1,-2.6,-4.6,-7,-8.8*e,-9*e,-7.6*e,-4.8*e,-2.4,-1.6],wid:[.8,2.2,3.6,5.2,6.4*e,6.4*e,5.2*e,3.2*e,1.8,1.3]}),r7={rabbitfish:{top:[.5,6,11.5,18,21.5,21.5,18.5,11.5,4.6,3.4],bot:[-1.5,-5.5,-9.5,-15,-18.5,-19,-16.5,-10.5,-4.4,-3.4],wid:[1,3.6,5.8,7.6,8.4,8,6.4,4,1.9,1.2],mouth:{t:.045,v:[.6,.72],open:.32,lip:1.15,lipC:`#e6cf8a`},eye:{t:.125,v:.37,r:3.7,iris:[`#ffe27a`,`#b98a28`],lid:`#a4a04a`},gill:.235,fins:[X(`d1`,.23,.93,[5,9,9,8.5,9.5,8,3],[18,48],17,.22),Z(.5,.93,[6,8.5,9,7.5,3],[25,50],11,.18)],tail:p5(23,36,.62,1.4),pect:Q(.25,.6,15,.45),pelv:$(.31,12),finC:{all:Y([`#c9b24a`,`#f0dc7a`,`#fff3b8`,`#8d7a2c`,.08]),pect:Y([`#e8cf5c`,`#fff0a0`,`#fffbe0`])},skin:[[0,`#5d7d3f`],[.2,`#86a048`],[.45,`#bfc065`],[.72,`#ecdfa0`],[1,`#fdf6df`]],paint:e=>{e.mottle(12,9,[`#54713a`,`#d6c968`],.35,{v:[.05,.6]}),e.scales(1.7,{a:.14,spark:.2}),e.spots(4.1,.95,`#d9f4ff`,{v:[.06,.86],t:[.2,.97],jit:.5,a:.92}),e.blob(.27,.27,3.6,3,`#3a4d26`,.65),e.line([[.03,.72],[.09,.62],[.16,.62]],.8,`#bfe6ff`,.7)}},emperor:{top:[2.2,8.1,14,20.5,23,22,17.5,11,6,5],bot:[-3.5,-7,-9.5,-12.5,-15,-15.5,-13,-8.5,-5.4,-5],wid:[1.4,4,6.4,8.4,9.4,9,7.2,4.6,2.6,1.7],mouth:{t:.1,v:[.66,.76],open:.26,lip:1.7,lipC:`#e8a878`,inside:`#d03a28`},eye:{t:.2,v:.33,r:4,iris:e7,lid:`#a88a3c`},gill:.315,fins:[X(`d1`,.29,.85,[6,11,11,9.5,9,9,4],[14,46],15,.2),Z(.62,.85,[8,9,7.5,4],[28,50],8,.12)],tail:p5(24,37,.55,1.2),pect:Q(.33,.62,23,.6),pelv:$(.36,15),finC:{all:Y([`#e6cf7e`,`#a9d2ea`,`#fff6cf`,`#e2604a`,.1]),pect:Y([`#ffe08a`,`#ffeebc`,`#ffffff`]),tail:Y([`#cdb45c`,`#b9d2d8`,`#fff3c4`,`#d86a50`,.08])},skin:[[0,`#8c7a34`],[.22,`#c0a245`],[.48,`#e6cd76`],[.75,`#f8ecc4`],[1,`#fffaf0`]],paint:e=>{for(let t of[.42,.56,.7,.84])e.bar(t,.02,.7,5,`#7a5a20`,.18);e.scales(3.1,{dark:`#6e5418`,a:.36,spark:.25}),e.spots(3.1,.82,`#4fc3f5`,{t:[.31,.98],v:[.08,.72],jit:.18,a:.95,vary:.4});for(let t of[0,.05,.1])e.line([[.06+t*.8,.6+t*.6],[.12+t*.6,.52+t*.8],[.18+t*.3,.44+t*.9]],.75,`#3fb2ee`,.85)}},parrotfish:{top:[3,9,13.5,18.5,21,20.5,17.5,12,7.8,7],bot:[-3,-8,-11.5,-15.5,-18,-18,-15.5,-10.5,-7.2,-6.8],wid:[2,5.4,7.6,9.6,10.4,10,8,5.4,3.2,2.2],mouth:{t:.042,v:[.53,.58],open:.34,lip:2.5,lipC:`#eafff6`,inside:`#2a6f78`},eye:{t:.19,v:.33,r:3.3,iris:[`#ffb03a`,`#e0452e`],lid:`#22a7a0`},gill:.3,fins:[X(`d1`,.27,.9,[6,8,8,8,8.5,9,6],[16,46],16,.05),Z(.56,.9,[6,8,8.5,6],[28,48],10,.05)],tail:{...g5(23,34,.2,15),out:e=>.74+.3*Math.abs(e)**2.6},pect:Q(.31,.58,18,.4),pelv:$(.35,13),finC:{all:{...Y([`#ff7fae`,`#ffa24d`,`#ffe3b0`,`#20c6d6`,.24])},tail:{...Y([`#16b9b0`,`#ff86a8`,`#d8fff4`,`#1fb4e8`,.18])},pect:Y([`#ff9a5c`,`#35cfd2`,`#fff`,`#1c9fe0`,.12])},skin:[[0,`#0f9a9c`],[.25,`#18bfae`],[.5,`#37d8b4`],[.75,`#8fe9b8`],[1,`#f3ffd0`]],paint:e=>{e.scales(5,{dark:`#ff5f93`,light:`#d8fff0`,a:.62,spark:.45,sparkC:`#5ff0e6`}),e.blob(.12,.62,9,9,`#ffb45c`,.55);for(let[t,n]of[[.42,.36],[.3,.27],[.55,.42]])e.line([[.05,t+.08],[.14,n+.06],[.27,n]],1.1,`#ff5c94`,.85);e.line([[.02,.74],[.12,.75],[.25,.68]],1.3,`#1d9fe6`,.8),e.blob(.94,.5,10,9,`#20a4e6`,.45)}},redSnapper:{top:[2.7,8.7,14,21,24,23,18.5,11.8,6.6,5.6],bot:[-3,-7,-10,-13.5,-16,-16.4,-14,-9.2,-5.6,-5.2],wid:[1.6,4.4,6.8,9,10,9.6,7.6,4.9,2.8,1.9],mouth:{t:.115,v:[.6,.74],open:.34,lip:1.7,lipC:`#ff8f7c`,inside:`#a83238`},eye:{t:.185,v:.34,r:4.3,iris:e7,lid:`#c63b3b`},gill:.32,fins:[X(`d1`,.27,.86,[7,13,14,12.5,11,11.5,5],[12,46],15,.24),Z(.61,.86,[9,11.5,9.5,4.5],[26,50],9,.16)],tail:p5(26,36,.62,1.2),pect:Q(.33,.62,22,.5),pelv:$(.36,17),finC:{all:Y([`#f0583c`,`#ffb02e`,`#ffe08a`,`#ff7a2a`,.08]),tail:Y([`#ef4a40`,`#ff7348`,`#ffc09a`,`#d92a2a`,.08]),pect:Y([`#ff9a3c`,`#ffd050`,`#fff0b0`])},skin:[[0,`#c02848`],[.2,`#e63c42`],[.45,`#ff6a50`],[.68,`#ffa988`],[.85,`#ffe3d2`],[1,`#fff6ee`]],paint:e=>{e.mottle(16,7,[`#ff9f3c`,`#c2264c`,`#ff8748`],.42,{t:[.3,1],v:[.1,.72]}),e.scales(3,{dark:`#8e1230`,light:`#ffe2c4`,a:.5,spark:.5,sparkC:`#ffd9b0`}),e.blob(.2,.62,9,8,`#ff8a70`,.4)}},hamour:{top:[2.7,8.1,12,16.5,19.5,19.2,16.5,11.8,7.8,7],bot:[-4,-8.5,-11.5,-14.5,-16,-16,-14,-10,-7.2,-6.6],wid:[1.8,5.4,8.2,10.4,11.2,10.6,8.6,5.8,3.6,2.6],mouth:{t:.155,v:[.5,.74],open:.36,under:.08,lip:1.8,lipC:`#cc9d74`,inside:`#b3504a`},eye:{t:.18,v:.27,r:3.5,iris:[`#ffc048`,`#b05a18`],lid:`#7c5536`},gill:.37,fins:[X(`d1`,.33,.9,[6,9.5,9,8.5,10.5,10.5,5],[14,40],16,.18),Z(.64,.88,[7,10,9.5,5],[22,44],8,.06)],tail:h5(22,44),pect:Q(.38,.64,20,.2,18,.6,38),pelv:$(.39,14,.4),finC:{all:{...Y([`#a87d58`,`#8a5f42`,`#e5c39a`,`#f0d7b0`,.05]),dots:{c:`#d9641c`,r:4,n:9}},pect:{...Y([`#c4946a`,`#d9a86c`,`#ffe6c0`]),dots:{c:`#d9641c`,r:3.4,n:7}}},skin:[[0,`#6e4a34`],[.25,`#9a7050`],[.5,`#c09a74`],[.75,`#e2c8a4`],[1,`#f8ecda`]],paint:e=>{for(let[t,n]of[[.36,-6],[.52,5],[.68,5],[.84,4],[.97,0]])e.bar(t,0,.72,8,`#4c2e20`,.36,{slant:n,wob:1.4});e.scales(1.7,{a:.13,spark:.2}),e.spots(4.3,1.08,`#e0661a`,{v:[.04,.9],jit:.55,ring:`#8a3c14`,a:.95})}},barracuda:{top:[1.2,2.8,4.2,5.8,7,7.4,6.9,5.4,4,3.6],bot:[-1.6,-3.4,-4.6,-5.8,-6.8,-7.2,-6.8,-5.4,-3.9,-3.5],wid:[.9,2.2,3.2,4.3,5.2,5.5,5,3.8,2.4,1.7],mouth:{t:.125,v:[.47,.62],open:.2,under:.16,lip:.55,lipC:`#7f919b`,inside:`#7a4a50`,teeth:[8,1.9]},eye:{t:.165,v:.3,r:1.95,iris:t7,lid:`#56707c`},gill:.27,fins:[X(`d1`,.42,.5,[8,7,2.5],[18,48],5,.25),X(`d2`,.73,.84,[8.5,6,3.2,2.6],[28,54],8,.05),Z(.74,.85,[8.5,6,3.2,2.6],[28,54],8)],tail:p5(17,40,.42,1.1),pect:Q(.285,.55,9,.4,14),pelv:$(.38,7.5),finC:{all:Y([`#4d6470`,`#2e3f4b`,`#a9c2cc`,`#e8f3f5`,.07]),tail:Y([`#40545f`,`#27343d`,`#94aeb8`,`#dfeef2`,.08]),pect:Y([`#8fa8b0`,`#c9dadd`,`#fff`])},skin:[[0,`#2f4f5e`],[.22,`#56808f`],[.42,`#a9c7d0`],[.6,`#e6f1f3`],[1,`#ffffff`]],paint:e=>{for(let t=0;t<17;t++)e.bar(.3+t*.041,.02,.44,1.5,`#1d3a48`,.6,{slant:1.2,tip:.35});e.scales(1.25,{a:.2,spark:.4}),e.line([[.28,.42],[.6,.46],[1,.5]],.35,`#25414e`,.6);for(let[t,n,r]of[[.55,.68,1.1],[.66,.74,.9],[.72,.64,1],[.8,.72,1.2],[.86,.62,.9],[.92,.68,.8]])e.dot(t,n,r,`#1a2a33`,.85,.8)},metal:.25},giantTrevally:{top:[2.7,10.4,16.1,21.5,23.8,22.2,17,9.5,3.6,2.2],bot:[-3.5,-7,-10,-14,-17,-17.6,-14.5,-8.2,-3.2,-2.2],wid:[1.6,4.4,6.6,8.6,9.6,9.2,7.2,4.4,2.4,2],mouth:{t:.115,v:[.62,.72],open:.28,under:.04,lip:1.3,lipC:`#8b9da4`,inside:`#6e4248`},eye:{t:.165,v:.4,r:3.6,iris:[`#ffe68a`,`#8c8a5a`],lid:`#5a6c74`},gill:.305,fins:[X(`d1`,.33,.45,[6,7.5,5,2],[20,50],7,.25),X(`d2`,.5,.93,[16,9,5.5,4,3.4,3,2],[40,62],16,.04),Z(.55,.93,[13.5,8,5,4,3.2,2],[40,62],14,.04)],tail:m5(29,42,.34,1.9,.18),pect:Q(.32,.6,32,.8,24,.4,20),pelv:$(.33,11),finC:{all:Y([`#3d4a52`,`#232d34`,`#8fa3ab`]),pect:Y([`#c9b45e`,`#8a8a5c`,`#fff2b8`]),pelv:Y([`#8b989c`,`#c5cdce`,`#fff`])},skin:[[0,`#2d3c46`],[.2,`#566a76`],[.45,`#a4b6bf`],[.7,`#dfe9ec`],[1,`#fbfdfd`]],paint:e=>{e.mottle(10,9,[`#34454f`,`#c7d5db`],.28,{v:[.05,.6]}),e.spots(3.6,.32,`#1c262c`,{v:[.05,.62],t:[.3,.95],a:.6,jit:.9}),e.scales(1.4,{a:.12,spark:.35}),e.line([[.31,.3],[.42,.28],[.56,.42],[.64,.5],[1,.5]],.5,`#2a3942`,.7);for(let t=0;t<17;t++)e.bar(.63+t*.022,.5-.035-t*.004,.535+t*.004,1.5,`#2b3840`,.85,{hard:!0,tip:1});e.blob(.32,.36,1.8,1.6,`#131a1f`,.8)},metal:.25,flex:.75},sunscaleSultan:{top:[3.2,10.4,16.6,24,27,26,21,13.5,8,7],bot:[-3,-8.5,-12.5,-17.5,-20.5,-21,-17.5,-11.5,-7.4,-6.8],wid:[1.8,5,7.6,10,11.4,11,8.8,5.8,3.4,2.4],mouth:{t:.1,v:[.6,.72],open:.32,lip:1.9,lipC:`#ffd36a`,inside:`#8e1f2c`},eye:{t:.18,v:.37,r:4.3,iris:[`#7ff6ff`,`#1288c8`],lid:`#ffcf4a`,glow:!0},gill:.31,fins:[X(`d1`,.2,.88,[16,24,21,19,17,18,9],[2,50],13,.42),Z(.52,.9,[12,19,18,9],[22,52],10,.3)],tail:{...p5(38,46,.6,1.5,17,.25),notch:.16},pect:Q(.33,.68,28,.4,36,.6,30,{notch:.18}),pelv:$(.36,26,.6,52,.25,{notch:.15}),finC:{all:Y([`#c41432`,`#ff8a1e`,`#ffe27a`,`#fff0a0`,.12]),pect:Y([`#e0302e`,`#ffb22e`,`#fff0a8`,`#fff3b0`,.12])},skin:[[0,`#8c0f2e`],[.2,`#d42a2c`],[.42,`#ff7a1c`],[.65,`#ffc12e`],[.85,`#ffeb9a`],[1,`#fff9dc`]],paint:e=>{e.scales(4.4,{dark:`#8a1420`,light:`#fff6c0`,a:.6,spark:.65,sparkC:`#ffe04a`});let t=.6,n=.36,r=e.y(t)/320;e.blob(t,n,14,14,`#c21a10`,.75,.3),e.lit(()=>{for(let i=0;i<12;i++){let a=i/12*Math.PI*2,o=i%2?9:11.5,s=Math.cos(a),c=Math.sin(a);e.line([[t+s*.066,n+c*6.6*r],[t+s*o*.01,n+c*o*r]],1.1,`#ffe45c`,1,!0)}e.dot(t,n,5.4,`#ffe45c`),e.blob(t,n,4.6,4.6,`#fffbd0`,1,.4)},.8),e.lit(()=>{for(let[t,n,r]of[[.4,.2,1.7],[.42,.42,1.8],[.78,.34,1.6],[.76,.58,1.6],[.88,.46,1.5],[.56,.68,1.7],[.67,.7,1.3]])e.dot(t,n,r*1.25,`#d8301a`,.8),e.dot(t,n,r*.85,`#fff0a0`)},.7),e.line([[.05,.55],[.13,.5],[.26,.36]],1.2,`#ffe06a`,.8),e.blob(.2,.68,9,7,`#ffd24a`,.6),e.halo(()=>{e.finBand(`d1`,0,1,.84,1,`#ffb030`,.5),e.finBand(`tail`,0,1,.84,1,`#ffb030`,.5)})},glow:.8,sheen:`#ffd070`,metal:.2},tilapia:{top:[2.7,8.7,14,20.5,24,23.5,19.5,13,7.6,6.8],bot:[-2.5,-7,-10.5,-15,-18,-18.4,-15.8,-10.6,-6.9,-6.4],wid:[1.8,5,7.4,9.4,10.2,9.6,7.6,5,3,2.2],mouth:{t:.075,v:[.56,.68],open:.28,lip:1.7,lipC:`#c4b39a`},eye:{t:.175,v:.36,r:3.6,iris:[`#ffb84a`,`#a8501e`],lid:`#6f7f74`},gill:.32,fins:[X(`d1`,.29,.88,[6,9,9.5,10,11,14,8],[14,52],16,.16),Z(.62,.86,[7,10,13,7],[26,54],9,.08)],tail:g5(23,32,.03),pect:Q(.33,.6,26,.6),pelv:$(.36,17),finC:{all:{...Y([`#75877f`,`#8d9c90`,`#dfe8dc`,`#f0505a`,.14])},tail:{...Y([`#8a9a90`,`#b98f8c`,`#f2ece0`,`#ec4c58`,.12]),bars:{c:`#4c5a55`,n:7,a:.5}},pect:Y([`#d9c6b4`,`#f3dcd0`,`#fff`])},skin:[[0,`#3c5a56`],[.22,`#5f8c82`],[.48,`#9cc0ac`],[.72,`#f0d8c8`],[1,`#fff2ea`]],paint:e=>{for(let t=0;t<7;t++)e.bar(.36+t*.095,.03,.82,4,`#2f4039`,.32);e.scales(3.4,{dark:`#26352f`,light:`#f4fff0`,a:.4,spark:.4}),e.blob(.36,.78,12,6,`#ff8d86`,.4),e.blob(.13,.76,7,6,`#ff9a90`,.35),e.dot(.325,.4,1.7,`#22302b`,.85,1.1)}},carp:{top:[1.7,6.4,10.4,16,20.5,20.5,16.6,11.4,7.4,6.8],bot:[-2.5,-6.5,-9,-12,-14.4,-15,-13.2,-9.2,-6.4,-6],wid:[1.8,5,7.6,10,11.2,10.8,8.8,6,3.6,2.6],mouth:{t:.065,v:[.68,.78],open:.34,lip:1.8,lipC:`#e8b070`},eye:{t:.155,v:.37,r:2.8,iris:[`#ffcf52`,`#a8641c`],lid:`#93702c`},gill:.285,fins:[X(`d1`,.42,.85,[12.5,11,8.5,7.5,7,5],[22,48],16,.05),Z(.74,.86,[11,8.5,5],[30,54],7)],tail:p5(25,37,.5,1.2),pect:Q(.29,.76,17,.35,28),pelv:$(.47,14,.4),finC:{all:Y([`#9a6a2c`,`#7f5226`,`#f0cf8c`]),tail:Y([`#b87a30`,`#c4602a`,`#ffdc9c`,`#7a4420`,.08]),anal:Y([`#d8772c`,`#e8662c`,`#ffdba0`]),pelv:Y([`#e08a34`,`#ea6c2c`,`#ffe0a8`]),pect:Y([`#d08c3c`,`#d87a34`,`#ffe4b0`])},skin:[[0,`#6b4c1c`],[.2,`#a67524`],[.45,`#dba23a`],[.7,`#f6d27e`],[1,`#fff3d2`]],paint:e=>{e.scales(4,{dark:`#5a3608`,light:`#fff2bc`,a:.52,spark:.45,sparkC:`#ffe08a`}),e.blob(.2,.55,9,9,`#f0b850`,.45),e.line([[.29,.42],[.6,.5],[1,.5]],.4,`#6a420c`,.4)},threads:[_5(.05,.64,5.5,[.5,-.7,.2],[.1,-.3,-.4],`#e8b060`,{r:.55}),_5(.028,.58,3,[.6,-.5,.4],[.1,-.4,0],`#e8b060`,{r:.4})]},walkingCatfish:{top:[1.5,4.4,6.2,7.8,8.6,8.4,7.4,6,4.6,3.6],bot:[-1.5,-3.6,-5.4,-8,-9.2,-8.8,-7.4,-5.8,-4.4,-3.6],wid:[4.5,8.2,9.6,9.8,8.8,7.4,5.8,4,2.4,1.5],pw:.7,mouth:{t:.045,v:[.52,.56],open:.22,lip:1.3,lipC:`#94867e`},eye:{t:.085,v:.3,r:1.7,iris:[`#ffd87a`,`#8a6a34`],lid:`#4b453f`,pupil:.6},gill:.225,fins:[X(`d1`,.31,.985,[4,6,6.2,6.2,6,5.5,3.5],[16,40],26,.05,{wave:.5}),Z(.52,.985,[4,5.4,5.4,5.2,3.4],[16,40],18,.05,{wave:.5})],tail:h5(13,46,12),pect:Q(.235,.72,12,.35,12,1),pelv:$(.47,8,.3),finC:{all:Y([`#4e4a46`,`#6a5f58`,`#a89a8e`,`#c0624e`,.1]),pect:Y([`#5e5650`,`#8a6e62`,`#c4b0a0`])},skin:[[0,`#2f2f33`],[.3,`#4d4b4c`],[.55,`#75706c`],[.75,`#b8aca0`],[1,`#efe5d8`]],paint:e=>{e.mottle(22,6,[`#262629`,`#6b6660`],.45,{v:[0,.65]});for(let t=0;t<11;t++)for(let n=0;n<4;n++)e.dot(.32+t*.058,.3+n*.09+t%2*.02,.42,`#e8eef0`,(t+n)%3?0:.6);e.line([[.24,.42],[1,.48]],.35,`#c8c4bc`,.4)},threads:[_5(.03,.5,20,[.75,.2,.35],[.3,-.5,-.9],`#4c4642`,{r:.75,tip:`#8a7c72`}),_5(.012,.3,13,[.6,.6,.55],[.2,-.1,-.7],`#4c4642`,{r:.55,tip:`#8a7c72`}),_5(.045,.8,12,[.6,-.55,.3],[.1,-.4,-.6],`#a08e80`,{r:.55}),_5(.03,.88,9,[.3,-.75,.3],[0,-.3,-.6],`#b8a594`,{r:.5})],sheen:`#b8c8e8`,gloss:.2,flex:1.35},snakehead:{top:[1.8,4.2,6,7.8,8.8,8.8,8.2,7.2,6,5.2],bot:[-1.8,-4.2,-6,-7.8,-8.8,-8.8,-8.2,-7,-5.8,-5],wid:[2.6,6,7.8,8.6,8.6,8.2,7.2,5.6,3.8,2.6],pw:.78,mouth:{t:.125,v:[.46,.62],open:.26,under:.1,lip:1.1,lipC:`#a08a5c`,inside:`#a05a4c`,teeth:[5,1.1]},eye:{t:.095,v:.27,r:1.9,iris:[`#ffb238`,`#a04a14`],lid:`#5a4a2c`},gill:.3,fins:[X(`d1`,.34,.95,[5,7,7.2,7.4,7.4,7.6,5],[18,48],24,.05,{wave:.45}),Z(.55,.95,[4.6,6,6.2,6.2,4.4],[18,48],16,.05,{wave:.45})],tail:h5(17,46),pect:Q(.31,.62,12.5,.15,14,.7,40),pelv:$(.36,8,.4),finC:{all:{...Y([`#5c5030`,`#7d6b3c`,`#c8b478`]),bars:{c:`#3a3018`,n:5,a:.5}},pect:{...Y([`#9a8248`,`#c8a85c`,`#f6e4a8`]),bars:{c:`#5a4620`,n:5,a:.45}}},skin:[[0,`#3e3a22`],[.25,`#5e562e`],[.48,`#8c7c42`],[.66,`#d8c68a`],[1,`#fff6dc`]],paint:e=>{for(let t=0;t<12;t++){let n=.33+t*.058;e.bar(n,.34,.72,2.6,`#2a2612`,.75,{slant:-3.6,tip:.6}),e.bar(n-.02,.02,.36,2.4,`#2a2612`,.55,{slant:3})}e.scales(2,{dark:`#1f1a08`,light:`#fff0b8`,a:.32,spark:.3}),e.line([[.1,.36],[.2,.42],[.29,.46]],1.2,`#241f0e`,.6),e.mottle(10,3,[`#2a2612`],.4,{t:[.03,.28],v:[.05,.4]})},flex:1.2},gourami:{top:[2.7,10.4,16.6,24,28,28,24.5,18,11.4,8.4],bot:[-2.5,-9,-14,-20,-24,-24.6,-22,-16.6,-10.6,-8],wid:[1.8,5,7.2,9.2,10,9.6,8,5.6,3.2,2],mouth:{t:.055,v:[.47,.62],open:.26,under:.06,lip:2.3,lipC:`#f2b296`},eye:{t:.15,v:.4,r:3.3,iris:[`#ffc84c`,`#c05a28`],lid:`#a8905c`},gill:.3,fins:[X(`d1`,.38,.95,[4,7,9,12,16,17,9],[18,58],15,.12),Z(.36,.97,[4,6.5,8.5,11,14.5,15,9],[18,56],18,.08)],tail:h5(23,48),pect:Q(.31,.58,22,.35),pelv:$(.31,8,.6),finC:{all:Y([`#b98f5c`,`#dca06c`,`#ffe6bc`,`#f08a72`,.12]),pect:Y([`#f0c890`,`#ffe0b4`,`#fff`])},skin:[[0,`#80602e`],[.22,`#bc8e44`],[.48,`#eabc6c`],[.72,`#f5dcb0`],[1,`#fff3de`]],paint:e=>{for(let t=0;t<8;t++)e.bar(.34+t*.083,.04,.85,2.6,`#6e4c34`,.32,{slant:2});e.scales(3.5,{dark:`#6a4420`,light:`#fffbe6`,a:.46,spark:.45,sparkC:`#fff0cc`}),e.blob(.13,.62,9,9,`#ffb39a`,.5),e.dot(.95,.56,2,`#5a4030`,.6),e.blob(.11,.18,8,6,`#c08a68`,.5)},threads:[_5(.32,.95,52,[.1,-.62,-.72],[.05,.12,-.35],`#f4bc8e`,{r:.55,tip:`#ffe6c8`,wave:.12})]},largemouthBass:{top:[2.7,7,10,14.4,17.4,17.6,15,10.6,7,6.2],bot:[-3.5,-8,-10.6,-13,-14.6,-14.8,-12.8,-9,-6.4,-5.8],wid:[1.8,5.4,7.8,9.8,10.6,10.2,8.2,5.4,3.3,2.4],mouth:{t:.195,v:[.47,.7],open:.46,under:.1,lip:1.5,lipC:`#b8c08c`,inside:`#e8d2c4`},eye:{t:.165,v:.3,r:3,iris:[`#ffc23a`,`#8c3c14`],lid:`#5a6e34`},gill:.345,fins:[X(`d1`,.36,.6,[5,8.5,8,6,3.4],[14,44],9,.26),X(`d2`,.62,.82,[9,12,11,6.5],[18,48],10,.05),Z(.66,.83,[6.5,10.5,10,6],[22,48],9)],tail:p5(21,36,.76,1.6),pect:Q(.35,.63,15,.25,18,.6,32),pelv:$(.37,12.5,.4),finC:{all:Y([`#6a7a40`,`#8c944e`,`#dce2a8`]),pect:Y([`#b0a860`,`#d6cc86`,`#fff8cc`]),pelv:Y([`#b0a860`,`#d6cc86`,`#fff8cc`])},skin:[[0,`#2f4a1c`],[.22,`#54782a`],[.42,`#8ea844`],[.6,`#cdd592`],[.78,`#f4f4d8`],[1,`#ffffff`]],paint:e=>{e.mottle(24,4.5,[`#26401a`,`#3a5a20`],.5,{t:[.05,1],v:[.02,.32]}),e.scales(2.2,{dark:`#1c2c0c`,light:`#fbffd8`,a:.36,spark:.35});for(let t=0;t<13;t++){let n=.35+t*.053;e.blob(n,.465+Math.sin(t*1.7)*.012,3.6+t%3*.7,3.1+t*5%4*.5,`#15240c`,.88,.45)}e.line([[.2,.36],[.33,.44]],1.5,`#1c2c10`,.55),e.line([[.18,.52],[.31,.6]],1.1,`#1c2c10`,.45)}},toman:{top:[1.6,4.6,6.6,8.6,9.8,10,9.2,7.8,6.2,5.4],bot:[-2,-4.8,-6.6,-8.6,-9.8,-10,-9,-7.4,-6,-5.2],wid:[2.6,6,7.8,9,9.4,9,7.8,5.8,3.9,2.7],pw:.78,mouth:{t:.15,v:[.46,.64],open:.34,under:.12,lip:1.2,lipC:`#5e6d80`,inside:`#a84a54`,teeth:[6,1.7]},eye:{t:.105,v:.28,r:2.1,iris:[`#ff8a34`,`#a3220e`],lid:`#26303e`},gill:.3,fins:[X(`d1`,.32,.95,[5,7.4,7.8,8,8,8,5],[18,48],24,.05,{wave:.45}),Z(.55,.95,[4.6,6.4,6.8,6.6,4.4],[18,48],16,.05,{wave:.45})],tail:h5(17.5,46),pect:Q(.31,.63,13,.15,14,.7,40),pelv:$(.36,8,.4),finC:{all:Y([`#1f2a3a`,`#2c4058`,`#7f9cba`,`#c8dcec`,.06]),pect:Y([`#4a5c70`,`#8aa0b4`,`#dfeaf2`])},skin:[[0,`#1b2836`],[.28,`#2c3f54`],[.5,`#4f6a84`],[.68,`#c3d3de`],[1,`#ffffff`]],paint:e=>{e.line([[.28,.42],[.5,.43],[.75,.45],[1,.5]],7.5,`#0a1018`,1);for(let t=0;t<14;t++){let n=.31+t*.05,r=t%2?.2:.17;e.blob(n,r+e.rnd()*.04,2.3,2.2,`#dcecf6`,.92,.35),e.blob(n+.02,.62+e.rnd()*.03,2.1,2.2,`#f4fafc`,.95,.35),t%3==0&&e.blob(n,.44,1.5,1.2,`#9fc4de`,.7,.2)}e.scales(1.9,{dark:`#050a10`,light:`#dff0ff`,a:.36,spark:.3}),e.line([[.12,.4],[.28,.48]],1.6,`#0a1018`,.8),e.spots(3,.4,`#a9c4d8`,{t:[.04,.28],v:[.08,.7],a:.6})},flex:1.2,gloss:.26},lanternCarp:{top:[1.7,7,11.4,18,23,23,18.6,12.8,8,7.2],bot:[-3,-7.5,-10.5,-14,-17,-17.6,-15,-10.2,-7,-6.4],wid:[2,5.6,8.2,10.6,12,11.4,9.2,6.2,3.8,2.7],mouth:{t:.065,v:[.66,.77],open:.36,lip:1.9,lipC:`#ff9a50`,inside:`#ff7a2a`},eye:{t:.16,v:.37,r:3.4,iris:[`#ffe27a`,`#ff7a14`],lid:`#4a3a86`,glow:!0},gill:.29,fins:[X(`d1`,.34,.86,[18,19,16,14,13,9],[14,56],14,.22),Z(.7,.87,[15,17,9],[30,58],8,.14)],tail:{...p5(42,44,.62,1.4,17,.35),notch:.12,sway:.03},pect:Q(.3,.74,28,.35,24,.7,34,{notch:.12}),pelv:$(.47,22,.4,46,.3,{notch:.12}),finC:{all:Y([`#33307e`,`#ff7a28`,`#ffc46a`,`#ffe08a`,.1]),tail:Y([`#2c2a72`,`#ff6a24`,`#ffc46a`,`#ffe08a`,.1])},skin:[[0,`#14143c`],[.22,`#26266a`],[.48,`#3f3f9c`],[.72,`#7a5cae`],[.88,`#f0a070`],[1,`#ffdcae`]],paint:e=>{e.scales(4.3,{dark:`#0a0a2c`,light:`#a9b0ff`,a:.55,spark:.4,sparkC:`#6a78e8`});let t=[[.35,.34,2.6],[.45,.46,3.1],[.56,.33,2.8],[.66,.46,2.7],[.76,.35,2.2],[.85,.47,1.9],[.94,.42,1.4],[.4,.62,2.1],[.55,.63,2.2],[.7,.62,1.8]];for(let[n,r,i]of t)e.blob(n,r,i*2.3,i*2.3,`#ff7a1c`,.75,.2),e.dot(n,r,i*1.12,`#7a2408`,.8),e.dot(n,r,i*.95,`#ffb02e`),e.blob(n,r,i*.85,i*.85,`#fff6c0`,1,.3);e.halo(()=>{for(let[n,r,i]of t)e.blob(n,r,i*2.5,i*2.5,`#e0500c`,.55),e.blob(n,r,i*1.1,i*1.1,`#ffb038`,1,.6);e.finBand(`d1`,0,1,.75,1,`#c84a10`,.55),e.finBand(`tail`,0,1,.75,1,`#c84a10`,.55)}),e.line([[.04,.6],[.12,.52],[.22,.52]],.9,`#ffb04a`,.7)},threads:[_5(.05,.62,13,[.55,-.5,.45],[.1,-.6,-.5],`#ff9440`,{r:.65,tip:`#fff0a0`,bulb:!0}),_5(.028,.56,7,[.6,-.3,.6],[.1,-.6,-.1],`#ff9440`,{r:.5,tip:`#fff0a0`,bulb:!0})],glow:.95,sheen:`#a08cff`},hampala:{top:[2.2,6.3,9.4,13.4,16.4,16.6,13.6,9.4,6,5.2],bot:[-2.4,-5.6,-7.8,-10.6,-12.6,-13,-11.4,-8,-5.4,-4.8],wid:[1.4,4,5.8,7.6,8.6,8.4,6.8,4.6,2.7,1.9],mouth:{t:.1,v:[.56,.68],open:.26,lip:1.1,lipC:`#c8b8a0`},eye:{t:.15,v:.36,r:2.9,iris:[`#ffd98a`,`#b88a4c`],lid:`#8a8a72`},gill:.265,fins:[X(`d1`,.45,.6,[14.5,11,7,4.5],[24,52],9),Z(.72,.83,[10,8,4.5],[32,54],7)],tail:p5(27,36,.36,1.05),pect:Q(.275,.72,15,.5,26),pelv:$(.47,13),finC:{all:Y([`#e8a08a`,`#f0644e`,`#ffe0cc`]),d1:Y([`#b89c84`,`#e0604c`,`#ffe2cc`,`#3a2824`,.12]),tail:Y([`#f08060`,`#ee3a30`,`#ffc8a8`]),pect:Y([`#f4c8a4`,`#ffdcc0`,`#fff`])},skin:[[0,`#5c6248`],[.2,`#8e9674`],[.45,`#cdd0ae`],[.68,`#f0efdc`],[1,`#ffffff`]],paint:e=>{e.scales(3.9,{dark:`#4c4c30`,light:`#ffffff`,a:.42,spark:.45}),e.bar(.5,.05,.72,5.2,`#14160f`,.95,{slant:1.5,tip:.42}),e.blob(.19,.6,8,8,`#ffd9b0`,.4),e.finBand(`tail`,.02,.12,.1,1,`#241414`,.85),e.finBand(`tail`,.88,.98,.1,1,`#241414`,.85)},metal:.15},mahseer:{top:[1.7,6,9.4,14,17,16.8,13.6,9.4,6.2,5.6],bot:[-2.6,-6,-8.2,-11,-13,-13.2,-11.4,-8,-5.6,-5.2],wid:[1.8,4.8,6.8,8.8,9.8,9.4,7.6,5.2,3.1,2.3],mouth:{t:.085,v:[.68,.76],open:.28,lip:2.1,lipC:`#e8a060`},eye:{t:.16,v:.35,r:2.7,iris:[`#ffcf60`,`#b06a24`],lid:`#6e7a3c`},gill:.28,fins:[X(`d1`,.44,.6,[15,11,7,4.8],[22,50],9),Z(.74,.84,[12,9,5],[30,54],7)],tail:p5(28,37,.38,1.1),pect:Q(.29,.74,17,.5,26),pelv:$(.48,14),finC:{all:Y([`#e88a34`,`#f8663a`,`#ffe0a8`]),d1:Y([`#8a8a48`,`#e09040`,`#fbe6ae`]),tail:Y([`#d08a38`,`#f4602e`,`#ffdca0`,`#c83c1c`,.08])},skin:[[0,`#3c5628`],[.18,`#62803a`],[.38,`#b2a848`],[.58,`#eac85c`],[.78,`#fbe9b0`],[1,`#fff9e8`]],paint:e=>{e.scales(5.6,{dark:`#4a4a10`,light:`#fffbd0`,a:.62,spark:.5,sparkC:`#ffe68a`}),e.blob(.19,.6,9,8,`#f8c05c`,.5),e.line([[.27,.44],[.6,.48],[1,.5]],1.8,`#ff9a4a`,.3)},threads:[_5(.075,.72,7,[.45,-.7,0],[.1,-.2,-.6],`#e8a45c`,{r:.6}),_5(.02,.6,6,[.6,-.6,.3],[0,-.4,-.4],`#e8a45c`,{r:.5})]},patin:{top:[.5,4.2,7.4,11.6,14.2,13.4,11,8.2,5.4,4.6],bot:[-2.4,-5,-7.4,-11,-14,-14,-11,-7.6,-5,-4.4],wid:[2.8,6.2,8.2,9.6,9.8,8.8,6.8,4.6,2.7,1.9],pw:.8,mouth:{t:.06,v:[.62,.68],open:.22,lip:1.3,lipC:`#b8c2cc`},eye:{t:.115,v:.52,r:2.8,iris:[`#fff0b0`,`#9c9468`],lid:`#6d8290`},gill:.235,fins:[X(`d1`,.32,.4,[15,11,5],[22,50],6,.05),f5(.8,3.6),Z(.56,.86,[8.5,9.6,8,6.4,4],[28,52],18,.04,{wave:.4})],tail:p5(26,38,.36,1.1),pect:Q(.235,.74,15.5,.6,14,.8),pelv:$(.49,10),finC:{all:Y([`#7c8e9c`,`#4c5c6c`,`#cfdce6`,`#e9f2f7`,.06]),anal:Y([`#d6e0e6`,`#8a9aa8`,`#fff`,`#5c6c7a`,.12]),pect:Y([`#8c9caa`,`#5a6a7a`,`#dfe9f0`])},skin:[[0,`#2e4658`],[.22,`#4c6c84`],[.42,`#8cabbe`],[.6,`#dbe7ec`],[1,`#ffffff`]],paint:e=>{e.line([[.24,.3],[.6,.36],[1,.42]],2.4,`#294458`,.5),e.line([[.24,.52],[.6,.52],[1,.52]],1.8,`#5c8098`,.45),e.line([[.24,.41],[.6,.44],[1,.47]],.7,`#e4f6ff`,.6),e.blob(.5,.4,30,5,`#9cf0ea`,.3),e.blob(.7,.3,20,4,`#c0a8ff`,.25)},threads:[_5(.03,.56,10,[.7,-.35,.25],[.1,-.2,-.8],`#6a7c8a`,{r:.55}),_5(.055,.86,6,[.4,-.8,.1],[0,-.1,-.6],`#b8c4cc`,{r:.45})],gloss:.2,metal:.15,sheen:`#a8f0ff`},peacockBass:{top:[2.7,8.8,13.5,18.6,21,20.2,16.8,11.6,7.4,6.6],bot:[-3,-7.6,-10.6,-13.8,-15.6,-15.6,-13.6,-9.6,-6.8,-6.2],wid:[1.8,5,7.4,9.4,10.2,9.8,7.8,5.2,3.2,2.3],mouth:{t:.145,v:[.52,.7],open:.36,under:.08,lip:1.6,lipC:`#e8b440`,inside:`#c85a40`},eye:{t:.18,v:.31,r:3.5,iris:[`#ff5230`,`#a80c0c`],lid:`#7c8a24`},gill:.335,fins:[X(`d1`,.34,.63,[5,10,10,8,5],[14,42],10,.24),X(`d2`,.64,.87,[10,13,12,6.5],[20,52],10,.05),Z(.68,.87,[7,10.5,10,5.5],[24,52],9)],tail:h5(22,40),pect:Q(.345,.62,20,.45),pelv:$(.36,15),finC:{all:Y([`#4e8a78`,`#2f6e78`,`#bfe8d0`]),d2:{...Y([`#4e8a78`,`#35707a`,`#bfe8d0`]),dots:{c:`#e8fff0`,r:2.4,n:8,a:.7}},anal:Y([`#e85a30`,`#d8321e`,`#ffc88a`]),pelv:Y([`#f06a30`,`#dc3a20`,`#ffd094`]),tail:{...Y([`#c0a838`,`#d8462a`,`#ffe6a0`]),dots:{c:`#f4ffe0`,r:2.6,n:9,a:.6}},pect:Y([`#f0c850`,`#ffe48a`,`#fff6cc`])},skin:[[0,`#3c5c1c`],[.2,`#7a8c20`],[.42,`#d4b424`],[.62,`#ffd242`],[.8,`#ffc270`],[1,`#fff0d0`]],paint:e=>{e.scales(2,{dark:`#4a4a08`,light:`#fffcd0`,a:.3,spark:.35});for(let[t,n]of[[.42,7],[.59,6.4],[.76,5.6]])e.bar(t,0,.6,n,`#161c0c`,.9,{tip:.18,wob:.8});e.blob(.14,.78,14,7,`#ff7a30`,.7),e.mottle(9,1.6,[`#14180a`],.85,{t:[.2,.32],v:[.42,.62]}),e.dot(.965,.38,3,`#ffe45c`),e.dot(.965,.38,2.1,`#10120a`)}},goldenDorado:{top:[1,6,10,14.6,17,16.8,13.8,9.6,6.2,5.6],bot:[-3.4,-7.6,-9.6,-12,-13.6,-13.6,-11.8,-8.2,-5.8,-5.4],wid:[1.7,4.8,6.8,8.8,9.6,9.2,7.4,5,3,2.2],mouth:{t:.155,v:[.5,.67],open:.36,under:.06,lip:1.3,lipC:`#f0a83c`,inside:`#a84030`,teeth:[7,1.5]},eye:{t:.15,v:.31,r:2.7,iris:[`#fff2a0`,`#d08a1c`],lid:`#b87c14`},gill:.3,fins:[X(`d1`,.46,.57,[13,10,5.5],[22,48],8),f5(.84,4),Z(.68,.86,[12,9,6,4.4],[30,54],11)],tail:p5(25,38,.58,1.2),pect:Q(.3,.72,15.5,.5,26),pelv:$(.49,13.5),finC:{all:Y([`#ffa21e`,`#ff5a1e`,`#fff0a0`,`#e0300e`,.1])},skin:[[0,`#a86a08`],[.18,`#e09c10`],[.42,`#ffc51e`],[.66,`#ffe066`],[.86,`#fff3b8`],[1,`#fffbe4`]],paint:e=>{e.scales(2.5,{dark:`#8a4c00`,light:`#fffce0`,a:.36,spark:.4,sparkC:`#fff6b0`});for(let t=0;t<7;t++)e.line([[.31,.14+t*.085],[.65,.2+t*.073],[.99,.26+t*.066]],.55,`#7a3c00`,.5);e.spots(2.5,.42,`#5a2600`,{t:[.32,.98],v:[.1,.68],jit:.12,a:.7}),e.blob(.99,.5,6,4,`#2a1400`,.8),e.finBand(`tail`,.44,.56,0,1,`#2c1200`,.8),e.blob(.2,.62,8,8,`#ff9a2c`,.45)},metal:.25,sheen:`#ffe890`},tapah:{top:[1.5,4.6,6.6,9,10.2,9.8,8,5.8,3.8,3],bot:[-2.8,-6.4,-8.4,-11,-11.8,-9.8,-7.2,-5,-3.4,-2.8],wid:[3.8,7.2,8.6,9,8.2,6.2,4.6,3.2,1.9,1.3],pw:.74,mouth:{t:.15,v:[.36,.5],open:.42,under:.12,lip:1,lipC:`#a4aaa4`,inside:`#c8707a`,teeth:[9,.7]},eye:{t:.125,v:.27,r:1.7,iris:[`#fff0a8`,`#908a5c`],lid:`#4c5a58`},gill:.25,fins:[X(`d1`,.3,.335,[9,7.5,4],[18,38],4,.05),Z(.38,.975,[6,9.4,9,8,7,6,3.6],[22,46],28,.04,{wave:.6})],tail:p5(17,42,.58,1.2,14),pect:Q(.245,.62,13,.4,14,.8),pelv:$(.36,6,.4),finC:{all:Y([`#76837e`,`#58645f`,`#c8d4cc`,`#e6ece4`,.05]),anal:Y([`#b9bfb4`,`#6c7872`,`#eef4ea`,`#3c4642`,.1])},skin:[[0,`#3a4a48`],[.25,`#62756f`],[.48,`#9cac9f`],[.7,`#dcdfd0`],[1,`#fdfaf0`]],paint:e=>{e.mottle(24,6,[`#34443f`,`#8c9c86`,`#4c5c50`],.42,{v:[0,.55]}),e.line([[.25,.34],[.55,.42],[1,.48]],.5,`#2c3a36`,.55),e.blob(.45,.42,26,4,`#dfffe8`,.25)},threads:[_5(.035,.34,34,[.65,.12,.2],[.05,-.32,-1],`#5a6864`,{r:.6,tip:`#aab4a8`,wave:.1}),_5(.03,.9,7,[.35,-.8,.2],[0,-.2,-.5],`#b8beb0`,{r:.4})],gloss:.2,metal:.12,flex:1.35},arapaima:{top:[.8,2.8,4.6,7,8.6,9,8.6,7.2,4.8,3.2],bot:[-2.6,-5,-6.6,-8.2,-9.2,-9.6,-9,-7.2,-4.6,-3.2],wid:[2.2,5,6.4,7.8,8.6,8.6,7.6,5.4,3,1.8],pw:.76,mouth:{t:.085,v:[.34,.54],open:.26,under:.1,lip:1.2,lipC:`#8e9c84`,inside:`#a85a50`},eye:{t:.105,v:.34,r:1.65,iris:[`#ffc45c`,`#a85a24`],lid:`#4e6050`},gill:.225,fins:[X(`d1`,.71,.96,[4.5,6.8,7.2,7,5],[24,54],14,.04),Z(.74,.96,[4.5,6.6,7,5],[24,54],12)],tail:h5(9.5,50,12),pect:Q(.235,.82,11,.5,24),pelv:$(.56,8),finC:{all:Y([`#3e4a48`,`#6a3230`,`#c8a49a`,`#d83c34`,.12]),pect:Y([`#5c6a60`,`#7c6a5c`,`#d0d4c4`])},skin:[[0,`#2f4440`],[.25,`#4c6a5e`],[.5,`#7d9484`],[.75,`#c8ccb4`],[1,`#f4ecd8`]],paint:e=>{e.scales(3.5,{dark:`#142420`,light:`#e4fff0`,a:.55,spark:.4});let t=e.c,n=3.5*e.sx,r=3.5*.95*e.y(.4),i=0;for(let e=6;e<304;e+=r/2,i++)for(let a=215-215%n+n+(i%2?n/2:0);a<530;a+=n){let i=Math.min(1,Math.max(0,(a/512-.42)/.4));i<=0||(t.strokeStyle=`rgba(232,34,40,${(i*.95).toFixed(2)})`,t.lineWidth=n*(.1+.2*i),t.beginPath(),t.ellipse(a-n*.14,e,n*.52,r*.42,0,-1.2,1.2),t.stroke())}e.mottle(16,2,[`#2a3c38`,`#9cb09c`],.5,{t:[.02,.2],v:[.05,.8]})},flex:1.25},emeraldThunderjaw:{top:[2,7.6,11.6,16,18.4,17.6,14,9.8,6.4,5.8],bot:[-4.4,-10.4,-13,-14.8,-15.4,-14.8,-12.4,-8.6,-6,-5.6],wid:[2.4,6.4,8.6,10.4,10.8,10,7.8,5.2,3.2,2.3],mouth:{t:.21,v:[.42,.62],open:.52,under:.2,lip:1.5,lipC:`#0f6a48`,inside:`#5a1450`,teeth:[7,3]},eye:{t:.165,v:.25,r:2.9,iris:[`#fff85a`,`#a8e01c`],lid:`#0a5238`,glow:!0,pupil:.4},gill:.35,fins:[X(`d1`,.34,.84,[10,17,15,14,12,10,5],[22,58],12,.5),Z(.66,.87,[12,14,6],[32,58],7,.35)],tail:{...p5(28,42,.44,1.2,15),notch:.18},pect:Q(.36,.64,21,.5,20,.7,30,{notch:.2}),pelv:$(.4,15,.5,48,.25,{notch:.15}),finC:{all:Y([`#0c6a48`,`#22d884`,`#d8ff8a`,`#f4ff7a`,.1])},skin:[[0,`#04301f`],[.22,`#08603c`],[.45,`#0fa060`],[.68,`#3cd884`],[.86,`#b4f5a8`],[1,`#f2ffd8`]],paint:e=>{e.scales(3.4,{dark:`#02281a`,light:`#b8ffcc`,a:.55,spark:.45,sparkC:`#3cf09a`});let t=(e,t,n)=>[[e,t],[e+.035*n,t+.1*n],[e+.005*n,t+.12*n],[e+.05*n,t+.26*n],[e+.02*n,t+.27*n],[e+.055*n,t+.42*n]],n=(t,n,r,i)=>{for(let a=1;a<t.length;a++)e.line([t[a-1],t[a]],n*(1-a*.12),r,i,!0)},r=[[.39,.12,1.15],[.53,.14,1.05],[.66,.18,.9],[.78,.23,.75],[.89,.3,.55]].map(([e,n,r])=>t(e,n,r));r.forEach(e=>{n(e,3.6,`#023a26`,.5),n(e,2.2,`#c8ff4a`,1),n(e,.9,`#fffff0`,1)}),e.halo(()=>r.forEach(e=>{n(e,3.4,`#3a9a10`,.5),n(e,1.8,`#d0ff50`,1)})),e.blob(.12,.8,14,6,`#d8ffa0`,.5)},glow:.9,sheen:`#a0ffb0`},mullet:{top:[1.8,5,7.4,10.4,12.4,12.8,11.4,8.8,6,5.2],bot:[-1.6,-4.8,-7,-9.8,-11.8,-12.4,-11.4,-8.6,-5.6,-4.8],wid:[2.6,5.6,7.2,8.8,9.4,9.2,7.6,5.4,3.2,2.2],pw:.8,mouth:{t:.045,v:[.5,.58],open:.22,lip:1,lipC:`#c2ccc8`},eye:{t:.115,v:.38,r:2.7,iris:[`#ffe9a0`,`#a48c48`],lid:`#76868a`},gill:.245,fins:[X(`d1`,.44,.52,[11,9,4],[20,46],4,.3),X(`d2`,.7,.8,[9,7,4],[26,52],7),Z(.67,.8,[9.5,7,4],[28,52],8)],tail:p5(23,36,.5,1.15),pect:Q(.25,.44,14,.4,10),pelv:$(.36,11),finC:{all:Y([`#90a0a0`,`#b4bfb8`,`#eef4ee`]),tail:Y([`#7f908f`,`#5f7072`,`#dce8e4`,`#3c4a4c`,.1])},skin:[[0,`#3f5458`],[.22,`#6d868a`],[.45,`#b6c6c4`],[.68,`#eef2ec`],[1,`#ffffff`]],paint:e=>{e.scales(3,{dark:`#2f4044`,light:`#fff`,a:.36,spark:.45});for(let t=0;t<7;t++)e.line([[.25,.14+t*.074],[.6,.16+t*.073],[.99,.2+t*.066]],.85,`#3a4f55`,.55);e.blob(.27,.42,2.6,2.4,`#31587a`,.6),e.blob(.18,.55,6,6,`#ffe9b0`,.35)},metal:.2},mangroveJack:{top:[2.2,7,10.8,16,19,18.8,15.6,10.8,7,6.2],bot:[-3,-6.8,-9.2,-12.2,-14.2,-14.6,-12.8,-9,-6.2,-5.8],wid:[1.6,4.6,6.8,9,10,9.6,7.6,5,3,2.1],mouth:{t:.14,v:[.56,.72],open:.36,lip:1.5,lipC:`#c87a58`,inside:`#a8443c`,teeth:[5,1.5]},eye:{t:.185,v:.31,r:3.3,iris:[`#ffcf3c`,`#c0581c`],lid:`#8c3020`},gill:.325,fins:[X(`d1`,.31,.87,[6,10,10.5,9,9.5,10.5,5],[12,44],15,.24),Z(.65,.86,[8.5,10,9,5],[24,48],8,.12)],tail:g5(22,34,.07),pect:Q(.335,.62,21,.5),pelv:$(.36,15),finC:{all:Y([`#8c2e20`,`#6a1e1c`,`#e89a70`,`#f4d8c0`,.05]),pect:Y([`#d8784a`,`#f0a070`,`#ffe0c0`]),pelv:Y([`#b84a30`,`#8c2c22`,`#f4b48c`,`#fff`,.06])},skin:[[0,`#4a1a16`],[.2,`#862e20`],[.45,`#c05a34`],[.7,`#e8a274`],[1,`#fbe2c8`]],paint:e=>{for(let t=0;t<6;t++)e.bar(.38+t*.105,.02,.7,3.4,`#eaa070`,.26);e.scales(3,{dark:`#3a0c0a`,light:`#ffd8b0`,a:.52,spark:.35,sparkC:`#ffc090`}),e.line([[.07,.6],[.14,.52],[.22,.48]],.7,`#5cc8f0`,.75)}},barramundi:{top:[.5,3.6,6,11.4,17,18,15,10.4,7,6.4],bot:[-3,-7,-9.4,-12,-13.6,-13.8,-12.2,-8.8,-6.4,-6],wid:[1.6,4.4,6.2,8.2,9.4,9.2,7.4,5,3,2.2],mouth:{t:.14,v:[.44,.62],open:.32,under:.1,lip:1.3,lipC:`#c4bc9c`,inside:`#d8b0a0`},eye:{t:.145,v:.33,r:2.6,iris:[`#ff8a5c`,`#d8301c`],lid:`#8c8c6c`},gill:.31,fins:[X(`d1`,.38,.58,[6,13,11,7.5,3.4],[14,46],7,.32),X(`d2`,.62,.82,[9,11.5,10,5.5],[20,50],10),Z(.68,.83,[8,10.5,9.5,5],[24,50],8)],tail:h5(21,44),pect:Q(.325,.66,14.5,.3),pelv:$(.36,13.5),finC:{all:Y([`#7c7c58`,`#5c5a40`,`#d8d4a8`]),tail:Y([`#94885a`,`#5e5238`,`#e8dcac`,`#d8c05c`,.06]),pect:Y([`#c8bc88`,`#e2d8ac`,`#fff`])},skin:[[0,`#465a58`],[.2,`#7c8f84`],[.44,`#dccf9c`],[.68,`#f0ecd8`],[1,`#ffffff`]],paint:e=>{e.scales(3,{dark:`#3c4028`,light:`#fffef0`,a:.42,spark:.5,sparkC:`#fff6cc`}),e.blob(.5,.42,34,5,`#f8dc8c`,.35),e.line([[.3,.32],[.55,.4],[1,.5]],.45,`#5a5c40`,.5),e.blob(.12,.18,10,6,`#6e7850`,.5)},metal:.22},snook:{top:[.5,3,5,9,12.6,13.2,11.4,8.6,6,5.4],bot:[-2.6,-5.4,-7,-9.4,-11,-11.2,-9.8,-7.2,-5.2,-4.8],wid:[1.4,3.8,5.2,7,8.2,8,6.6,4.6,2.8,2],mouth:{t:.13,v:[.42,.58],open:.28,under:.16,lip:1,lipC:`#c8b878`,inside:`#c89084`},eye:{t:.15,v:.33,r:2.3,iris:[`#ffe05c`,`#a87c1c`],lid:`#8c8850`},gill:.3,fins:[X(`d1`,.37,.54,[7,12,9.5,6,2.6],[16,48],7,.3),X(`d2`,.62,.77,[11,9,5.5,4],[24,50],9),Z(.69,.77,[10.5,8.5,4.5],[28,50],6)],tail:p5(23,37,.55,1.2),pect:Q(.31,.64,13,.4),pelv:$(.36,12.5),finC:{all:Y([`#d8b83c`,`#f8d83c`,`#fff6b0`]),d1:Y([`#8c8648`,`#b8a848`,`#f0e8a8`])},skin:[[0,`#5a5c2c`],[.2,`#948c40`],[.42,`#d2c47c`],[.62,`#f2ecd0`],[1,`#ffffff`]],paint:e=>{e.scales(2,{dark:`#4a4414`,light:`#fffde0`,a:.32,spark:.4}),e.line([[.29,.36],[.45,.4],[.7,.47],[1,.5]],1.25,`#0c0c08`,1),e.finBand(`tail`,.44,.56,0,1,`#0f0f0a`,.85)},metal:.18},threadfin:{top:[2.4,6,8.8,12.6,15,15,12.8,9.6,6.8,6],bot:[-.6,-5.4,-8,-11,-13,-13,-11.4,-8.4,-6,-5.4],wid:[2,4.8,6.4,8,9,8.8,7,4.8,3,2.1],mouth:{t:.14,v:[.78,.74],open:.26,under:-.22,lip:.95,lipC:`#e0c890`,inside:`#c87868`},eye:{t:.075,v:.36,r:2.7,iris:[`#fff0a0`,`#b8a04c`],lid:`#b0a468`},gill:.285,fins:[X(`d1`,.35,.47,[12,10,6,3],[20,48],7,.25),X(`d2`,.63,.78,[13,9,5.5,4],[30,54],10),Z(.66,.78,[12,8,4.4],[32,54],8)],tail:p5(31,38,.34,1.05),pect:Q(.3,.7,18,.55,14),pelv:$(.4,11),finC:{all:Y([`#a89c64`,`#7c7450`,`#efe6b4`]),pect:Y([`#f8c83c`,`#ffdf60`,`#fff6b8`]),tail:Y([`#b0a060`,`#6c6648`,`#efe6b4`,`#4c4834`,.08])},skin:[[0,`#56746c`],[.2,`#8ca488`],[.44,`#ecd68c`],[.68,`#f8f0d4`],[1,`#ffffff`]],paint:e=>{e.scales(2.3,{dark:`#55552c`,light:`#fff`,a:.34,spark:.45,sparkC:`#fff4c0`}),e.blob(.5,.45,40,6,`#ffdf80`,.4),e.line([[.28,.36],[.6,.43],[1,.5]],.45,`#5c5c38`,.5)},threads:[0,1,2,3].map(e=>_5(.3-e*.012,.84+e*.022,25-e*4,[.4-e*.06,-.62-e*.1,-.55],[0,.1,-.5],`#f8d878`,{r:.42,tip:`#fff4cc`,wave:.08})),metal:.18},duskyKob:{top:[2.7,6.5,9.4,13,15.6,15.6,13,9.4,5.8,4.8],bot:[-3,-6.8,-9,-11.4,-12.8,-12.8,-11,-7.8,-5,-4.4],wid:[1.8,5,7,9,9.8,9.4,7.6,5.2,3,2],mouth:{t:.125,v:[.56,.7],open:.32,lip:1.4,lipC:`#caa48c`,inside:`#e8c060`},eye:{t:.155,v:.32,r:2.8,iris:[`#ffd070`,`#a8683c`],lid:`#8a6c58`},gill:.31,fins:[X(`d1`,.31,.51,[8,12,9.5,6,2.4],[16,48],9,.24),X(`d2`,.52,.88,[6,7.4,7,6.6,6,4],[20,50],20),Z(.71,.8,[9.5,8.5,4.5],[28,50],6)],tail:{...h5(19,34,14),out:e=>1-.24*Math.abs(e)**1.3},pect:Q(.325,.64,18,.45),pelv:$(.35,14),finC:{all:Y([`#94705c`,`#6e4c44`,`#e4c4ac`,`#4a302c`,.08]),pect:Y([`#c89c80`,`#e2bc9c`,`#fff0e0`]),pelv:Y([`#c8806c`,`#dc7c64`,`#ffe0d0`])},skin:[[0,`#5c3a34`],[.2,`#a06a54`],[.42,`#d8a27c`],[.66,`#f6dcc0`],[1,`#fffaf4`]],paint:e=>{e.blob(.6,.3,40,8,`#c4805c`,.4),e.scales(2.4,{dark:`#3c241c`,light:`#fff`,a:.36,spark:.45,sparkC:`#fbe6d8`});for(let t=0;t<15;t++)e.dot(.325+t*.044,.33+.17*Math.min(1,t/9),.8,`#ffffff`,.95);e.blob(.325,.5,2.2,2,`#1e1210`,.8)},metal:.2,sheen:`#ffc8a8`},tarpon:{top:[.6,4,6.8,10.8,13.6,14,11.8,8.4,5.6,5],bot:[-3.2,-7.6,-9.6,-12,-13.8,-14,-12,-8,-5.2,-4.8],wid:[1.3,3.8,5.4,7.2,8.2,8,6.4,4.2,2.6,1.9],mouth:{t:.125,v:[.24,.5],open:.3,under:.14,lip:1.1,lipC:`#b8c8cc`,inside:`#a8b0b0`},eye:{t:.125,v:.36,r:3.3,iris:[`#fffbe0`,`#a4a890`],lid:`#6c8488`,pupil:.56},gill:.27,fins:[X(`d1`,.46,.57,[14.5,10.5,6,4.5],[22,46],9),Z(.68,.84,[12.5,7.5,4.6,3.6],[32,56],11)],tail:p5(30,41,.3,1.05,17,.08),pect:Q(.275,.82,16,.6,26),pelv:$(.5,11),finC:{all:Y([`#6a7e84`,`#47585e`,`#cfe0e2`]),pect:Y([`#a8b8bc`,`#cbd6d8`,`#fff`])},skin:[[0,`#214a5c`],[.16,`#3c7284`],[.32,`#9cbcc6`],[.55,`#e6f0f2`],[1,`#ffffff`]],paint:e=>{e.scales(5.4,{dark:`#3a5a68`,light:`#ffffff`,a:.62,spark:.65,sparkC:`#ffffff`}),e.blob(.6,.45,34,6,`#c8f0ff`,.35)},threads:[_5(.565,0,19,[0,.02,-1],[0,-.28,0],`#5a6e74`,{r:.42,single:!0,top:4,back:3,wave:.12,tip:`#a8bcc0`})],metal:.45,gloss:.24},moonrootPhantom:{top:[.5,4.6,8,13.4,17.6,17.6,14,9.6,6.2,5.4],bot:[-3,-7.4,-10,-13,-15,-15,-12.6,-8.6,-5.8,-5],wid:[1.7,4.6,6.6,8.6,9.6,9.2,7.2,4.8,2.9,2],mouth:{t:.125,v:[.46,.62],open:.32,under:.08,lip:1.3,lipC:`#c8d8ff`,inside:`#5a4ab8`},eye:{t:.15,v:.34,r:3.5,iris:[`#9cfff4`,`#2c9cf0`],lid:`#8c9ce8`,glow:!0,pupil:.36},gill:.3,fins:[X(`d1`,.3,.88,[10,20,19,17,17,18,10],[22,66],13,.34,{wave:.7}),Z(.5,.9,[10,17,18,10],[30,66],10,.3,{wave:.7})],tail:{...p5(46,38,.5,1.2,15,.45),notch:.24,sway:.03},pect:Q(.32,.64,30,.6,24,.7,28,{notch:.2}),pelv:$(.36,27,.6,46,.25,{notch:.2}),finC:{all:Y([`#aab8f4`,`#8c7cf0`,`#f0f4ff`,`#a8fff4`,.14])},skin:[[0,`#7c8cd8`],[.2,`#a8b8f0`],[.45,`#d8e2ff`],[.72,`#f2f5ff`],[1,`#ffffff`]],paint:e=>{e.scales(2.8,{dark:`#6a78c8`,light:`#ffffff`,a:.34,spark:.5});let t=[[[.31,.46],[.44,.44],[.6,.5],[.78,.47],[.98,.5]],[[.4,.45],[.46,.32],[.52,.2],[.6,.12]],[[.47,.3],[.55,.3],[.62,.24]],[[.56,.48],[.64,.36],[.7,.24],[.77,.18]],[[.67,.31],[.74,.33],[.8,.29]],[[.75,.47],[.82,.38],[.89,.32]],[[.36,.45],[.42,.6],[.5,.72],[.58,.78]],[[.44,.63],[.52,.62],[.58,.66]],[[.63,.49],[.69,.62],[.77,.7]],[[.7,.62],[.77,.6],[.82,.62]]],n=(n,r,i)=>t.forEach((t,a)=>e.line(t,n*(a?.62:1),r,i));n(2.6,`#5a6cf0`,.55),n(1.15,`#2ce0ea`,1),n(.4,`#f0ffff`,1);let r=()=>{for(let t=0;t<=14;t++){let n=-1.9+t/14*3.8,r=.215+Math.cos(n)*.026,i=.58+Math.sin(n)*2.6*e.y(.22)/320;e.dot(r,i,.15+.62*Math.cos((t/14-.5)*3),`#4ce8f0`)}};r(),e.halo(()=>{n(3.2,`#2050c0`,.5),n(1.2,`#50f8f0`,1),r(),e.finBand(`d1`,0,1,.8,1,`#3cb8c8`,.7),e.finBand(`tail`,0,1,.8,1,`#3cb8c8`,.7),e.finBand(`anal`,0,1,.8,1,`#3cb8c8`,.7)})},threads:[_5(.06,.82,14,[.35,-.7,.1],[.1,0,-.9],`#a8b8ff`,{r:.5,tip:`#a0fff4`,wave:.1}),_5(.09,.9,10,[.2,-.8,0],[0,0,-.8],`#a8b8ff`,{r:.45,tip:`#a0fff4`,wave:.1})],glow:.85,sheen:`#a0c0ff`,flex:1.15},skipjack:{top:[.8,5,8.2,11.8,13.6,13.4,10.6,6,2.2,1.3],bot:[-1.6,-5,-7.8,-11,-13,-13,-10.4,-5.8,-2,-1.3],wid:[1.4,4.6,6.8,9.2,10.4,10,7.6,4.4,2,1.5],mouth:{t:.095,v:[.5,.6],open:.26,lip:.9,lipC:`#7c8ca4`},eye:{t:.14,v:.42,r:2.7,iris:[`#fff4c0`,`#8c8c74`],lid:`#4c5c80`},gill:.285,fins:[X(`d1`,.34,.56,[11,8,4.4,2.4,1.2],[24,54],10,.18),X(`d2`,.62,.69,[7.5,4.5,2],[36,60],5),Z(.66,.73,[7.5,4.5,2],[36,60],5)],tail:m5(20,58,.2),pect:Q(.3,.52,13.5,.6,12),pelv:$(.34,8),finlets:{a:.74,b:.96,n:7,h:2.2,c:`#4c5c7c`},finC:{all:Y([`#5a6a8c`,`#34446a`,`#c4d0e4`]),pelv:Y([`#b0bccc`,`#dce4ec`,`#fff`])},skin:[[0,`#1c2c68`],[.2,`#30509c`],[.38,`#7c98cc`],[.52,`#dfe8f2`],[1,`#ffffff`]],paint:e=>{for(let t=0;t<5;t++)e.line([[.3+t*.012,.55+t*.085],[.5,.56+t*.082],[.72,.55+t*.08],[.93-t*.05,.53+t*.07]],.82,`#28325c`,.88);e.blob(.5,.24,36,4,`#7c5cd8`,.35)},metal:.35,gloss:.2,flex:.6},kingfish:{top:[.6,3,4.8,7.6,9.6,10,8.4,5.4,2.4,1.4],bot:[-1,-3.4,-5.2,-7.8,-9.6,-10,-8.4,-5.4,-2.3,-1.4],wid:[.9,2.8,4,5.4,6.4,6.4,5.2,3.4,1.8,1.4],mouth:{t:.115,v:[.48,.62],open:.24,lip:.75,lipC:`#8c9ca8`,teeth:[7,.8]},eye:{t:.125,v:.38,r:2.1,iris:[`#fff4b8`,`#94906c`],lid:`#5c7484`},gill:.235,fins:[X(`d1`,.27,.52,[5,7,6.4,5,2.6],[22,50],13,.16),X(`d2`,.55,.65,[9,6,3,2],[34,60],8),Z(.59,.68,[9,6,3,2],[34,60],8)],tail:m5(22,54,.2),pect:Q(.245,.5,12.5,.55,12),pelv:$(.28,6),finlets:{a:.68,b:.96,n:9,h:2,c:`#4c6070`,tip:`#a8bcc4`},finC:{all:Y([`#546c7c`,`#33485a`,`#c0d0da`]),d1:Y([`#2c4464`,`#1c2c4c`,`#9cb4cc`]),anal:Y([`#c8d4d8`,`#a8b8c0`,`#fff`])},skin:[[0,`#24506a`],[.18,`#44809c`],[.36,`#a4c4d2`],[.55,`#e8f0f4`],[1,`#ffffff`]],paint:e=>{for(let t=0;t<25;t++)e.bar(.26+t*.0285,.16+.03*Math.sin(t),.8-.1*(t*7%3)/2-Math.max(0,t-17)*.02,.85,`#24465c`,.85,{wob:.7,tip:.8});e.line([[.24,.34],[.55,.38],[.66,.5],[1,.5]],.35,`#2c4c5c`,.6)},metal:.35,gloss:.22,flex:.8},mahiMahi:{top:[2.6,13,16.6,18,17.6,15.6,12,8,4.6,3.2],bot:[-2,-6.6,-8.8,-10.8,-11.4,-10.8,-8.8,-6.2,-3.8,-3],wid:[1.8,4.2,5.4,6.6,7,6.4,5,3.4,2,1.4],mouth:{t:.09,v:[.7,.74],open:.28,lip:1.1,lipC:`#e8dc5c`,inside:`#c86a50`},eye:{t:.105,v:.58,r:2.6,iris:[`#fff0a0`,`#d08c1c`],lid:`#8cb82c`},gill:.225,fins:[X(`d1`,.07,.95,[5,13,14.5,13,11.5,10,8.5,6.5,3.4],[18,56],28,.08,{wave:.35}),Z(.52,.95,[5.4,6,5.4,4.6,2.8],[26,56],16,.08)],tail:p5(29,44,.24,1.15,17,.1),pect:Q(.235,.64,16,.65,12),pelv:$(.25,15,.6,32),finC:{all:Y([`#1c5cc8`,`#1ca0e8`,`#8ce8ff`,`#58f0d8`,.08]),tail:Y([`#d8c82c`,`#e8dc3c`,`#fffcb8`,`#50b85c`,.08]),anal:Y([`#e0d85c`,`#58c8b0`,`#fff`]),pect:Y([`#4cc0d8`,`#2c7cd8`,`#e0ffff`]),pelv:Y([`#e8d83c`,`#3c98c8`,`#ffffc0`])},skin:[[0,`#0c5cb4`],[.16,`#0c98b8`],[.32,`#28c878`],[.5,`#a8e03c`],[.7,`#ffe22e`],[.88,`#fff28c`],[1,`#fffbe0`]],paint:e=>{e.scales(1.3,{a:.1,spark:.35,light:`#f8ffc0`}),e.spots(3.6,.55,`#0a50d0`,{t:[.12,.98],v:[.22,.85],jit:.95,a:.9,vary:1}),e.spots(6.2,.45,`#5cf4ff`,{t:[.06,.95],v:[.08,.6],jit:1,a:.9}),e.blob(.1,.35,9,12,`#38c890`,.45)},sheen:`#80ffe0`,gloss:.24},wahoo:{top:[.5,2.4,4,6.2,7.8,8.2,7.2,5,2.4,1.4],bot:[-.9,-2.8,-4.2,-6.2,-7.8,-8.2,-7.2,-5,-2.3,-1.4],wid:[.7,2.1,3.1,4.5,5.6,5.8,4.9,3.3,1.8,1.4],mouth:{t:.13,v:[.48,.58],open:.2,lip:.6,lipC:`#5c80a4`,teeth:[8,.6]},eye:{t:.145,v:.38,r:1.8,iris:[`#fff4c0`,`#8494a0`],lid:`#2c5484`},gill:.25,fins:[X(`d1`,.26,.6,[4.6,5.6,5.2,5,5.2,3.6],[24,46],22,.2),X(`d2`,.63,.7,[5.6,4,2],[36,60],6),Z(.65,.72,[5.6,4,2],[36,60],6)],tail:m5(16,56,.42,2),pect:Q(.262,.5,9.5,.55,12),pelv:$(.29,6),finlets:{a:.73,b:.96,n:9,h:1.7,c:`#1c3c74`},finC:{all:Y([`#24508c`,`#142c60`,`#8cb8e8`]),tail:Y([`#1c3c74`,`#101c44`,`#7ca4d8`])},skin:[[0,`#0c2c78`],[.2,`#1858b0`],[.4,`#5ca4d8`],[.6,`#d0e6f2`],[1,`#ffffff`]],paint:e=>{for(let t=0;t<22;t++)e.bar(.265+t*.033,.04,.78-t%3*.05,1.75,`#0c40b8`,.82,{slant:.7,wob:.35,tip:.55});e.blob(.5,.3,40,4,`#60e8ff`,.4)},metal:.35,gloss:.2,sheen:`#70c8ff`,flex:.85},yellowfinTuna:{top:[.8,5,8.6,12.4,14.2,13.6,10.4,5.8,2.1,1.2],bot:[-1.8,-5.4,-8.4,-11.6,-13.2,-12.8,-10,-5.6,-2,-1.2],wid:[1.4,4.8,7.2,9.6,10.8,10.2,7.6,4.2,2,1.6],mouth:{t:.1,v:[.52,.62],open:.28,lip:.95,lipC:`#7c8c9c`},eye:{t:.14,v:.43,r:2.7,iris:[`#fff2b0`,`#8c8468`],lid:`#3c4c70`},gill:.29,fins:[X(`d1`,.33,.5,[10,8,5.4,3,1.2],[24,54],9,.15),X(`d2`,.535,.62,[25,12,5,2.4],[46,62],8,0),Z(.58,.665,[25,12,5,2.4],[46,62],8,0)],tail:m5(25,60,.16,3.6),pect:Q(.3,.52,27,.75,12,.35,14),pelv:$(.33,9),finlets:{a:.67,b:.96,n:8,h:2.8,c:`#ffd81c`,tip:`#ffb000`},finC:{all:Y([`#f0c018`,`#ffe02c`,`#fff8a0`]),d1:Y([`#c8a828`,`#ffe048`,`#fff8b0`]),tail:Y([`#4c5468`,`#c0a02c`,`#e8d480`]),pect:Y([`#34446c`,`#50586c`,`#b0bcd0`]),pelv:Y([`#d0c890`,`#f0e080`,`#fff`])},skin:[[0,`#101c54`],[.18,`#1c3c8c`],[.33,`#3c68b0`],[.42,`#e8c84c`],[.5,`#e4eaee`],[.75,`#f8fafb`],[1,`#ffffff`]],paint:e=>{e.line([[.28,.4],[.6,.41],[.98,.47]],2.4,`#ffcf24`,.95);for(let t=0;t<13;t++)e.bar(.42+t*.038,.6,.92,.9,`#a8b8c8`,.55,{slant:2});e.blob(.5,.24,34,4,`#4c9cf0`,.45)},metal:.35,gloss:.2,flex:.55},sailfish:{...n7(.82),mouth:{t:.115,v:[.58,.64],open:.22,under:.02,lip:.6,lipC:`#3c5488`},eye:{t:.125,v:.44,r:2.2,iris:[`#cfe4f4`,`#4c74a4`],lid:`#24407c`},gill:.23,fins:[X(`d1`,.17,.79,[13,20,26,30,31,29,23,13,4],[4,44],30,.07,{wave:.22,curl:.08}),X(`d2`,.85,.9,[4.6,3.4,1.8],[40,60],5),Z(.66,.77,[8.5,5.4,2.6],[34,60],8),Z(.85,.9,[4.2,3,1.6],[40,60],5)],tail:m5(27,56,.14,3.4),pect:Q(.25,.72,17,.75,20,.35,14),pelv:$(.27,26,.75,34,.12,{spread:4,root:.008}),finC:{all:Y([`#1c3474`,`#0f1c4c`,`#7c9cd8`]),d1:{...Y([`#2444a4`,`#3c6cdc`,`#9cc4ff`,`#142c78`,.05]),dots:{c:`#0c1850`,r:3.1,n:20}}},skin:[[0,`#0c1c54`],[.2,`#1c3c90`],[.38,`#4c70b8`],[.55,`#c8d8e8`],[.8,`#f8fafc`],[1,`#ffffff`]],paint:e=>{for(let t=0;t<16;t++){let n=.27+t*.044;for(let t=0;t<6;t++)e.dot(n,.17+t*.095,.5,`#a4dcff`,.9,1.2)}e.blob(.5,.32,34,4,`#8c6c4c`,.3)},bill:{len:24,r:1.7,c:`#4a74cc`,tip:`#1c2c5c`,rise:.01},metal:.25,gloss:.22,flex:.75},blueMarlin:{...n7(1.24),top:[1.2,4,7.4,13.6,14.4,12.8,10,6.4,3,1.8],mouth:{t:.115,v:[.6,.66],open:.22,lip:.7,lipC:`#34508c`},eye:{t:.13,v:.47,r:2.1,iris:[`#cfe8ff`,`#3c70b0`],lid:`#1c3c80`},gill:.245,fins:[X(`d1`,.19,.76,[15,14,7,4.6,4,3.6,3.4,3,1.6],[28,56],26,.06),X(`d2`,.84,.89,[4.2,3,1.6],[40,60],5),Z(.62,.74,[13,7.5,3],[34,60],9),Z(.85,.9,[3.8,2.8,1.5],[40,60],5)],tail:m5(29,56,.15,3.4),pect:Q(.26,.74,22,.78,18,.45,14),pelv:$(.28,14,.75,34,.12,{spread:5,root:.008}),finC:{all:Y([`#1a3c8c`,`#0c1e58`,`#7ca4e8`])},skin:[[0,`#081c64`],[.2,`#0f44ac`],[.4,`#2c7cd4`],[.54,`#a8cce8`],[.7,`#f0f5f9`],[1,`#ffffff`]],paint:e=>{for(let t=0;t<14;t++)e.bar(.29+t*.05,.08,.62,1.5,`#7cd8ff`,.6,{slant:1,tip:.7});e.blob(.45,.3,36,5,`#2ca4ff`,.4)},bill:{len:24,r:2.4,c:`#3a7ae0`,tip:`#16306c`,rise:.012},metal:.25,gloss:.22,flex:.75,sheen:`#60b8ff`},stormcrownMarlin:{...n7(1.28),top:[1.4,4.6,8.4,14.4,15.4,13.6,10.4,6.6,3.2,2],mouth:{t:.115,v:[.6,.66],open:.24,lip:.8,lipC:`#5c48b0`,inside:`#3c2c8c`},eye:{t:.13,v:.46,r:2.5,iris:[`#fff6a0`,`#ffb81c`],lid:`#2c1c6c`,glow:!0,pupil:.38},gill:.245,fins:[X(`d1`,.15,.77,[22,33,27,30,22,23,15,13,5],[4,56],9,.62,{curl:.04}),X(`d2`,.83,.9,[8,6,2.4],[40,62],4,.3),Z(.6,.75,[18,11,4],[34,60],7,.35)],tail:{...m5(35,56,.18,3),notch:.1},pect:Q(.26,.74,28,.75,16,.5,18),pelv:$(.28,20,.75,34,.14,{spread:6,root:.008}),finC:{all:Y([`#2c1c78`,`#5a3cd0`,`#c4b8ff`,`#fff08c`,.12]),d1:Y([`#281a70`,`#6a48e0`,`#d8d0ff`,`#fff08c`,.14])},skin:[[0,`#100a38`],[.2,`#24186c`],[.42,`#4838a8`],[.58,`#8c84d8`],[.74,`#dcdcf8`],[1,`#ffffff`]],paint:e=>{e.mottle(22,9,[`#0c0830`,`#5a4cc0`,`#8878e0`],.5,{v:[.02,.55]});let t=[[[.29,.3],[.37,.42],[.41,.33],[.5,.47],[.55,.37],[.65,.5],[.7,.42],[.8,.52],[.86,.45],[.98,.5]],[[.41,.33],[.46,.2],[.51,.22],[.57,.1]],[[.55,.37],[.61,.24],[.66,.26],[.72,.16]],[[.5,.47],[.54,.6],[.59,.61],[.63,.7]],[[.37,.42],[.39,.56],[.44,.58],[.46,.68]]],n=(n,r,i)=>t.forEach((t,a)=>{for(let o=1;o<t.length;o++)e.line([t[o-1],t[o]],n*(a?.6:1),r,i,!0)});n(3.2,`#6a50e8`,.55),n(1.5,`#ffe45c`,1),n(.6,`#fffff4`,1),e.halo(()=>{n(3.4,`#5030b0`,.7),n(1.4,`#ffe060`,1),e.finBand(`d1`,0,1,.82,1,`#c89030`,.8),e.finBand(`tail`,0,1,.84,1,`#c89030`,.7)})},bill:{len:27,r:2.7,c:`#5c48c0`,tip:`#fff0a0`,rise:.015},metal:.2,gloss:.22,glow:.9,sheen:`#a890ff`,flex:.75},herring:{top:[.6,3.8,6,8.8,10.6,10.6,8.8,6.2,4,3.4],bot:[-1.6,-5,-7.4,-10.6,-12.6,-12.4,-10,-6.6,-4,-3.4],wid:[.9,2.8,4,5.2,5.8,5.6,4.6,3.2,1.9,1.4],pw:1,mouth:{t:.075,v:[.38,.54],open:.26,under:.14,lip:.8,lipC:`#a8bcc8`},eye:{t:.115,v:.4,r:3.1,iris:[`#f8f4d8`,`#a0a898`],lid:`#6c8ca0`},gill:.24,fins:[X(`d1`,.45,.58,[9.5,8,5,3.4],[24,52],9),Z(.76,.88,[4.4,3.6,2.4],[32,54],9)],tail:p5(21,38,.36,1.05),pect:Q(.255,.82,11.5,.5,26),pelv:$(.53,7),finC:{all:Y([`#94a8b4`,`#6c8494`,`#e4eef2`]),pect:Y([`#d0dce0`,`#eef4f6`,`#fff`])},skin:[[0,`#1c4c74`],[.18,`#2c7c9c`],[.3,`#58b0b8`],[.42,`#cfe2ea`],[.7,`#f6fafc`],[1,`#ffffff`]],paint:e=>{e.scales(2.5,{dark:`#5c7c90`,light:`#ffffff`,a:.4,spark:.55}),e.blob(.55,.36,40,3,`#e8c8ff`,.4),e.blob(.55,.5,40,4,`#c0f4ff`,.4),e.blob(.16,.55,6,7,`#ffe8a8`,.4)},metal:.4,gloss:.24,sheen:`#c8e0ff`},mackerel:{top:[.5,3.6,5.8,8.6,10,10,8.2,5,2.3,1.5],bot:[-1,-3.8,-5.8,-8.4,-10,-10,-8.2,-5,-2.2,-1.5],wid:[.9,3.4,5,7,8,7.8,6,3.6,1.8,1.4],mouth:{t:.095,v:[.48,.6],open:.26,lip:.75,lipC:`#94a8a8`},eye:{t:.125,v:.38,r:2.6,iris:[`#fff6c8`,`#8c9478`],lid:`#3c7474`},gill:.26,fins:[X(`d1`,.31,.46,[8,6.4,4,1.6],[22,52],9,.18),X(`d2`,.62,.72,[5.4,4,2.2],[32,56],8),Z(.62,.72,[5.4,4,2.2],[32,56],8)],tail:p5(18,46,.3,1.2),pect:Q(.27,.46,10.5,.4,10),pelv:$(.3,7.5),finlets:{a:.76,b:.95,n:5,h:2,c:`#4c7c84`},finC:{all:Y([`#5c8488`,`#3c6068`,`#cfe4e0`]),pelv:Y([`#e0e8e8`,`#fff`,`#fff`])},skin:[[0,`#0c5c64`],[.2,`#18948c`],[.36,`#48c4a8`],[.47,`#d4ecec`],[.7,`#fafdfd`],[1,`#ffffff`]],paint:e=>{for(let t=0;t<24;t++){let n=.2+t*.033,r=t%2?.012:-.008;e.line([[n,0],[n+.02,.1],[n-.006+r,.2],[n+.024,.29],[n+.008+r,.42]],.78,`#062c34`,.92)}e.mottle(9,1.5,[`#062c34`],.8,{t:[.05,.2],v:[.02,.24]}),e.blob(.55,.52,36,3.4,`#ffc8dc`,.35)},metal:.35,gloss:.2,sheen:`#80ffe8`},pollock:{top:[.8,4.4,7,10.4,12.8,12.8,10.2,6.8,4,3.4],bot:[-2.2,-5.4,-7.6,-10.4,-12.2,-12,-9.4,-6.2,-3.8,-3.2],wid:[1.6,4.2,6,7.8,8.6,8.2,6.2,4,2.4,1.7],mouth:{t:.105,v:[.46,.6],open:.28,under:.1,lip:.95,lipC:`#8ca094`},eye:{t:.14,v:.35,r:2.9,iris:[`#fff0b0`,`#9c8c50`],lid:`#4c6454`},gill:.27,fins:[X(`d1`,.29,.42,[8,9.5,6,2.4],[18,48],9,.08),X(`d2`,.46,.68,[9,8,5,3],[24,52],13),X(`d2`,.73,.89,[6.5,5.6,3],[24,52],10),Z(.42,.68,[8.5,7.5,5,2.8],[24,52],13),Z(.73,.89,[6,5,2.8],[24,52],10)],tail:p5(20,38,.52,1.2),pect:Q(.285,.52,13,.4,12),pelv:$(.27,6.5,.5),finC:{all:Y([`#4c6458`,`#3c5048`,`#b4c8b8`])},skin:[[0,`#1c3c34`],[.2,`#33604c`],[.4,`#6c9078`],[.56,`#c0ccb8`],[.76,`#f0f2e8`],[1,`#ffffff`]],paint:e=>{e.scales(1.5,{a:.16,spark:.35}),e.line([[.26,.4],[.5,.43],[1,.49]],1.05,`#f4fff4`,1),e.blob(.5,.54,36,4,`#dfe8b0`,.35)},metal:.18,gloss:.26},arcticChar:{top:[.8,4.6,7.4,11,13.4,13.4,10.8,7.6,5,4.4],bot:[-2.2,-5.6,-7.8,-10.6,-12.4,-12.4,-10.2,-7,-4.6,-4.2],wid:[1.5,4.2,6,7.8,8.6,8.2,6.4,4.4,2.6,1.8],mouth:{t:.125,v:[.52,.64],open:.3,lip:1,lipC:`#e08c50`,inside:`#c85040`},eye:{t:.12,v:.34,r:2.5,iris:[`#ffe28a`,`#a8743c`],lid:`#4c6464`},gill:.255,fins:[X(`d1`,.43,.56,[11.5,10,6.4,4.4],[20,48],10),f5(.83,4.2),Z(.69,.79,[10,8,4.4],[28,52],8)],tail:p5(20,36,.66,1.3),pect:Q(.27,.78,14,.4,26),pelv:$(.51,11.5),finC:{all:Y([`#f0602c`,`#e83c1c`,`#ffc48c`,`#ffffff`,.16]),d1:Y([`#4c6c70`,`#5c7470`,`#c4d8d0`]),d2:Y([`#587478`,`#d87040`,`#c4d8d0`]),tail:Y([`#5c706c`,`#c85c38`,`#e8d0b0`,`#fff`,.05])},skin:[[0,`#1c4450`],[.2,`#2f6a74`],[.4,`#6c8c84`],[.54,`#e8904c`],[.72,`#ff6426`],[.9,`#ff5024`],[1,`#ffa070`]],paint:e=>{e.scales(1.4,{a:.12,spark:.25}),e.spots(4.2,.72,`#ffd8b8`,{t:[.24,.98],v:[.12,.62],jit:.7,a:.95,vary:.8}),e.blob(.12,.8,10,6,`#ffb080`,.5)}},cod:{top:[2.2,6.3,8.7,12,14.4,14,11,7.4,4.6,3.8],bot:[-3,-7,-9.4,-12.4,-14.2,-13.4,-10,-6.4,-4.2,-3.6],wid:[2.2,5.8,8,9.8,10.4,9.6,7,4.6,2.7,1.8],pw:.8,mouth:{t:.115,v:[.6,.7],open:.32,under:-.08,lip:1.3,lipC:`#d8c08c`,inside:`#e8c8b8`},eye:{t:.145,v:.33,r:3.2,iris:[`#ffd87a`,`#8c7434`],lid:`#7c6c3c`},gill:.295,fins:[X(`d1`,.3,.43,[9,11.5,8.4,3.4],[16,46],9,.06),X(`d2`,.46,.66,[10.5,9.8,6.6,3.4],[20,50],12),X(`d2`,.69,.86,[8.6,7.8,4],[20,50],10),Z(.49,.67,[9,8.6,6,3.2],[22,50],12),Z(.7,.86,[7.6,6.8,3.6],[22,50],10)],tail:g5(17,34,.02),pect:Q(.31,.56,14,.25,12,.6,32),pelv:$(.265,9.5,.6),finC:{all:{...Y([`#8c8048`,`#7c6c3c`,`#e0d4a0`]),dots:{c:`#5c4a20`,r:3,n:9,a:.55}}},skin:[[0,`#5a5428`],[.22,`#867838`],[.45,`#b8a45c`],[.66,`#ead9a8`],[.84,`#fdf7e6`],[1,`#ffffff`]],paint:e=>{e.scales(1.3,{a:.1,spark:.2}),e.spots(3,.95,`#5c3e10`,{t:[.04,.99],v:[.03,.6],jit:.9,a:.62,vary:1}),e.mottle(16,4,[`#f0dc94`,`#6a5620`],.4,{v:[.05,.62]}),e.line([[.27,.27],[.45,.3],[.6,.42],[.72,.49],[1,.5]],1.25,`#fffbe4`,1)},threads:[_5(.04,.97,6.5,[0,-.85,.1],[0,0,-.6],`#f0dcac`,{r:.7,single:!0})]},salmon:{top:[.6,4,6.8,10.4,13,13.2,10.8,7.6,5,4.6],bot:[-2,-5.4,-7.6,-10.4,-12.2,-12.2,-10.2,-7,-4.8,-4.4],wid:[1.4,4,5.8,7.6,8.6,8.2,6.4,4.4,2.6,1.9],mouth:{t:.13,v:[.52,.64],open:.3,under:.04,lip:1,lipC:`#a8b4b8`,inside:`#c88c84`},eye:{t:.125,v:.35,r:2.4,iris:[`#fff0b0`,`#9c8c58`],lid:`#5c7884`},gill:.255,fins:[X(`d1`,.44,.57,[11,9.6,6,4],[22,50],11),f5(.84,4),Z(.71,.8,[9,7.4,4],[30,54],8)],tail:p5(21,36,.68,1.4),pect:Q(.27,.78,13,.45,26),pelv:$(.52,9.5),finC:{all:Y([`#7c929c`,`#56707c`,`#d4e2e6`]),tail:Y([`#64808c`,`#3c545f`,`#c4d6dc`]),pect:Y([`#a8b8bc`,`#7c949c`,`#fff`])},skin:[[0,`#1c4458`],[.18,`#346c84`],[.34,`#84aebc`],[.52,`#e0ecf0`],[1,`#ffffff`]],paint:e=>{e.scales(1.9,{dark:`#4c6c7c`,a:.3,spark:.5}),e.spots(4.4,.62,`#0c1c28`,{t:[.24,.94],v:[.07,.44],jit:.85,a:.95,shape:`x`,skip:.1}),e.spots(4,.55,`#0c1c28`,{t:[.1,.24],v:[.12,.5],jit:.8,a:.85,skip:.3}),e.blob(.5,.42,36,4,`#f4c8e8`,.35)},metal:.35,gloss:.24,sheen:`#c0d8ff`},halibut:{top:[1,6,9.4,14.4,19.4,22,19.4,12,5.4,4.2],bot:[-3,-8,-11.4,-16.4,-20.6,-22.4,-19.4,-12,-5.4,-4.2],wid:[1.2,3,4,4.8,5.2,5,4.2,3,1.9,1.3],pw:.7,mouth:{t:.095,v:[.58,.68],open:.28,under:.08,lip:1.2,lipC:`#9c9468`,inside:`#e0c0b0`},eye:{t:.105,v:.46,r:2.5,iris:[`#ffd45c`,`#9c7424`],lid:`#6e6a3c`},gill:.27,blind:`#f6f2e8`,fins:[X(`d1`,.12,.93,[2.4,4,6,9.5,9.8,7,4.6,2.4],[20,50],32,.07,{wave:.4}),Z(.27,.93,[2.8,6,9.5,9.6,7,4.4,2.4],[20,50],26,.07,{wave:.4})],tail:{...g5(18,38,.12),out:e=>.82+.2*Math.abs(e)**1.6},pect:Q(.285,.52,12,.4,8,.4),pelv:$(.24,5,.4,40,.1),finC:{all:{...Y([`#6c6a40`,`#585432`,`#c8c494`,`#e8e0b8`,.05]),dots:{c:`#3a3a20`,r:3.2,n:12,a:.5}}},skin:[[0,`#545430`],[.3,`#6e6c3e`],[.55,`#7c7844`],[.8,`#6e6c3e`],[1,`#6a6840`]],paint:e=>{e.mottle(34,6,[`#3c3c20`,`#a09a60`,`#4c4c2a`],.55),e.scales(1.3,{a:.12,spark:.2}),e.spots(6,1.3,`#dcd8a4`,{v:[.06,.94],t:[.2,.97],jit:1,a:.6,vary:1.1}),e.spots(5,.8,`#2c2c16`,{v:[.05,.95],jit:1,a:.5,vary:1}),e.line([[.27,.42],[.33,.3],[.42,.34],[.5,.48],[1,.5]],.8,`#d0cc98`,.75)},gloss:.34},frostbeardHalibut:{top:[1.2,7,11,17,22.6,25,21.6,13.4,6.2,5],bot:[-3.4,-9,-13,-19,-23.8,-25.4,-21.6,-13.4,-6.2,-5],wid:[1.4,3.4,4.6,5.6,6,5.8,4.8,3.4,2.1,1.5],pw:.7,mouth:{t:.11,v:[.56,.67],open:.36,under:.12,lip:1.5,lipC:`#7cb4e0`,inside:`#2c5ca8`},eye:{t:.115,v:.45,r:2.9,iris:[`#9cf4ff`,`#1c8cf0`],lid:`#4c84c0`,glow:!0,pupil:.34},gill:.29,blind:`#e8f4ff`,fins:[X(`d1`,.1,.93,[6,10,12,16,17,13,9,4],[14,54],15,.5,{wave:.3}),Z(.29,.93,[6,11,16,16,12,8,4],[18,54],13,.5,{wave:.3})],tail:{...g5(26,44,.1,11),notch:.3},pect:Q(.31,.52,18,.4,8,.5,30,{notch:.25}),pelv:$(.26,8,.4,40,.1),finC:{all:Y([`#3c74b8`,`#a4e4ff`,`#ffffff`,`#ffffff`,.2])},skin:[[0,`#2c5c9c`],[.3,`#4c8cc8`],[.55,`#78b8e4`],[.8,`#5c9cd4`],[1,`#4c84c0`]],paint:e=>{e.mottle(26,7,[`#2c5494`,`#b4e4fc`,`#3c78b8`],.5),e.scales(2.6,{dark:`#1c3c78`,light:`#ffffff`,a:.36,spark:.45,sparkC:`#d8f8ff`});let t=[[.42,.34,6.5],[.58,.58,7],[.72,.38,5],[.42,.7,5],[.86,.52,3.6],[.6,.2,4]],n=(n,r,i)=>{for(let[a,o,s]of t)for(let t=0;t<6;t++){let c=t/6*Math.PI*2+a*9,l=Math.cos(c)*s*.01,u=Math.sin(c)*s*e.y(a)/320;e.line([[a,o],[a+l,o+u]],n,r,i,!0);for(let t of[-.5,.5]){let d=c+t;e.line([[a+l*.55,o+u*.55],[a+l*.55+Math.cos(d)*s*.0035,o+u*.55+Math.sin(d)*s*.35*e.y(a)/320]],n*.8,r,i,!0)}}};n(1.5,`#2464b0`,.4),n(.75,`#f4ffff`,1),e.halo(()=>{for(let[n,r,i]of t)e.blob(n,r,i,i,`#1c60b0`,.6);n(.8,`#90f0ff`,1),e.finBand(`d1`,0,1,.8,1,`#4c90c0`,.6),e.finBand(`anal`,0,1,.8,1,`#4c90c0`,.6)})},threads:[0,1,2,3,4,5].map(e=>_5(.012+e*.022,.9+e%2*.05,[8,14,11,16,9,12][e],[.2+e%2*.12,-.95,.12-e*.07],[0,-.1,-.2-e*.03],`#8cd4ff`,{r:1.05,tip:`#ffffff`,wave:.02})),glow:.8,gloss:.2,sheen:`#c0f0ff`}},i7=new Map,a7=new Map,o7=e=>{let t=7;for(let n of e)t=(t*31+n.charCodeAt(0))%0x7fffffff;return t};function s7(e,t){let n=e+(t?`-`:`+`),r=i7.get(n);return r||(r=s5(r7[e],t),i7.set(n,r)),r}function c7(e){let t=new _p(e.canvas);return t.flipY=!1,t.colorSpace=ar,t.anisotropy=4,t}var l7=1.5;function u7(e,t){let n=e+(t?`*`:``),r=a7.get(n);if(!r){let i=new l5(r7[e],o7(e),l7).run();t&&i.gild(),r={map:c7(i.c),glow:i.light&&c7(i.light)},a7.set(n,r)}return r}function d7(e,t={}){s7(e,t.detail===`low`),u7(e,!!t.golden)}function f7(e=[]){let t=t=>e.includes(t.replace(/[-+*]$/,``));i7.forEach((e,n)=>{t(n)||(e.geo.dispose(),i7.delete(n))}),a7.forEach((e,n)=>{if(!t(n)){var r;e.map.dispose(),(r=e.glow)==null||r.dispose(),a7.delete(n)}})}var p7=`
attribute vec4 aux;
uniform vec4 uSwim; uniform float uGold; // phase, amplitude, curl, waves along the body
varying float vGloss; varying float vThin;
// Bends a point and its normal around the moving spine: first the swimming wave, then the curl.
void fishBend(inout vec3 p, inout vec3 n) {
  float s = sin(uSwim.x * 0.42);
  p.x += aux.x * s * 0.3; p.y += abs(aux.x) * s * 0.12;
  p.x += aux.y * sin(uSwim.x * 0.8 + p.z * 16.0) * 0.5;
  float f = 0.5 - p.z, ph = uSwim.x - f * uSwim.w, A = uSwim.y * (0.012 + 0.095 * f * f), dA = uSwim.y * 0.19 * f;
  float c = A * sin(ph), d = -(dA * sin(ph) - A * uSwim.w * cos(ph)), l = inversesqrt(1.0 + d * d);
  p = vec3(c + p.x * l, p.y, p.z - p.x * d * l);
  n = vec3((n.x + d * n.z) * l, n.y, (n.z - d * n.x) * l);
  float k = abs(uSwim.z) < 0.001 ? 0.001 : uSwim.z, a = k * p.z, ca = cos(a), sa = sin(a);
  p = vec3((1.0 - ca) / k + p.x * ca, p.y, sa / k - p.x * sa);
  n = vec3(n.x * ca + n.z * sa, n.y, n.z * ca - n.x * sa);
}`,m7=2.1;function h7(e,t,n,r){var i,a,o;let s=new rh({map:t.map,vertexColors:!0,roughness:n?.24:(i=e.gloss)==null?.32:i,metalness:n?.5:(a=e.metal)==null?.05:a});if(t.glow){var c;s.emissiveMap=t.glow,s.emissive.set(0xffffff),s.emissiveIntensity=(c=e.glow)==null?1:c}let l=new K(n?`#ffd860`:(o=e.sheen)==null?`#8fd0ff`:o);return s.onBeforeCompile=e=>{e.uniforms.uSwim={value:r},e.uniforms.uSheen={value:l},e.uniforms.uGold={value:+!!n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>`+p7).replace(`#include <beginnormal_vertex>`,`vec3 fp = position; vec3 objectNormal = normal; fishBend(fp, objectNormal); vGloss = aux.z; vThin = aux.w;`).replace(`#include <begin_vertex>`,`vec3 transformed = fp;`).replace(`#include <color_vertex>`,`#include <color_vertex>
if (uGold > 0.0 && min(vColor.r, min(vColor.g, vColor.b)) < 0.98) vColor.rgb = vec3(1.0, 0.6, 0.07) * (0.25 + 1.1 * dot(vColor.rgb, vec3(0.3, 0.5, 0.2)));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vGloss; varying float vThin; uniform vec3 uSheen;`).replace(`#include <map_fragment>`,`#include <map_fragment>
vec3 sk = sqrt(diffuseColor.rgb); sk = mix(sk, sk * sk * (3.0 - 2.0 * sk), 0.55 * (1.0 - vGloss)); diffuseColor.rgb = sk * sk;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(roughness + vThin * 0.12, 0.06, vGloss);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
totalEmissiveRadiance += diffuseColor.rgb * (0.08 + vThin * 0.16) + uSheen * (1.0 - vThin) * (1.0 - vGloss) * rim * rim * rim * 0.22;`)},s.customProgramCacheKey=()=>`fish3`,s}var g7=e=>{let t=new ih({depthPacking:ir});return t.onBeforeCompile=t=>{t.uniforms.uSwim={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>`+p7).replace(`#include <begin_vertex>`,`vec3 transformed = position; vec3 fn = vec3(0.0, 1.0, 0.0); fishBend(transformed, fn);`)},t.customProgramCacheKey=()=>`fishd1`,t};function _7(e,t={}){var n;let r=r7[e],i=!!t.golden,{geo:a,mouth:o}=s7(e,t.detail===`low`),s=u7(e,i),c=new ha(0,0,0,5.2),l=h7(r,s,i,c),u=g7(c),d=new hf(a,l);d.castShadow=!0,d.customDepthMaterial=u;let f=new hs;f.add(d),f.name=e;let p=o.clone(),m=(n=r.flex)==null?1:n;return{group:f,mouth:p,flat:!!r.blind,swim(e,t,n){c.set(e*8%(Math.PI*200),t*m,n*m7,5.2),r.glow&&(l.emissiveIntensity=r.glow*(.82+.18*Math.sin(e*2.4)));let i=.5-o.z,a=c.y*(.012+.095*i*i),s=Math.abs(c.z)<.001?.001:c.z,u=a*Math.sin(c.x-i*5.2),d=s*o.z;p.set((1-Math.cos(d))/s+u*Math.cos(d),o.y,Math.sin(d)/s-u*Math.sin(d))},dispose(){l.dispose(),u.dispose(),f.clear()}}}var e9=class{constructor(e=260){this.max=e,this.time=0,this.n=0,this.dirty=!1,this.geo=new m_,this.until=0,this.p=new Float32Array(e*4),this.v=new Float32Array(e*4),this.s=new Float32Array(e*4),this.p.fill(-99),this.geo.setAttribute(`position`,new ou([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),this.geo.setIndex([0,1,2,2,1,3]),this.geo.instanceCount=e,this.at=[this.p,this.v,this.s].map((e,t)=>{let n=new tp(e,4).setUsage(dr);return this.geo.setAttribute([`p`,`v`,`s`][t],n),n}),this.mat=new th({uniforms:{uT:{value:0},uC:{value:new W(.36,.8,.95)}},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 p, v, s; uniform float uT; varying vec2 vP; varying vec3 vK;
        void main() { float t = uT - p.w, k = t / v.w; vP = position.xy; vK = vec3(k, s.y, s.z);
          if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
          vec3 g = vec3(0.0, -s.w, 0.0), at = p.xyz + v.xyz * t + 0.5 * g * t * t, sp = v.xyz + g * t; vec4 c = viewMatrix * vec4(at, 1.0); float size = s.x;
          if (s.y < 0.5) { vec2 d = (viewMatrix * vec4(sp, 0.0)).xy; float l = length(d); d = l > 0.01 ? d / l : vec2(0.0, 1.0); float st = 1.0 + min(l * 0.07, 0.55); if (at.y < 0.0) size = 0.0; c.xy += (d * position.y * st + vec2(-d.y, d.x) * position.x * 0.8) * size * (1.0 - 0.5 * k * k); }
          else if (s.y < 1.5) { vec4 b = viewMatrix * vec4(p.xyz + v.xyz * vec3(0.12, 0.0, 0.12), 1.0); float h = max(at.y, 0.0); vec4 q = viewMatrix * vec4(p.x + v.x * (0.12 + t * 0.6), h, p.z + v.z * (0.12 + t * 0.6), 1.0); vec2 d = q.xy - b.xy; float l = max(length(d), 0.001); vec2 e = vec2(-d.y, d.x) / l; c = mix(b, q, position.y * 0.5 + 0.5); c.xy += e * position.x * size * (1.0 - 0.35 * k); if (h < 0.01) c.xy = b.xy; }
          else if (s.y < 2.5) c.xy += position.xy * size * (0.6 + k * 1.3);
          else if (s.y < 3.5) { float a = s.z * 6.28 + t * 2.0, q = size * (1.0 - k) * (0.7 + 0.3 * sin(t * 17.0 + s.z * 40.0)); c.xy += mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * q; }
          else { c.x += sin(t * 3.0 + s.z * 20.0) * size; c.xy += position.xy * size; }
          gl_Position = projectionMatrix * c; }`,fragmentShader:`precision highp float; varying vec2 vP; varying vec3 vK; uniform vec3 uC;
        void main() { vec4 c;
          if (vK.y < 0.5) { // teardrop with a dark rim and a highlight
            float w = 0.92 * sqrt(max(0.0, 1.0 - vP.y * vP.y)) * mix(0.16, 1.0, smoothstep(-1.0, 0.35, vP.y)); float e = abs(vP.x) / max(w, 0.001), a = smoothstep(1.0, 0.84, e) * step(abs(vP.y), 0.97);
            c = vec4(mix(mix(vec3(1.0), uC, 0.18), uC * 0.92, smoothstep(0.5, 0.95, e) * 0.8), a); c.rgb = mix(c.rgb, vec3(1.0), smoothstep(0.34, 0.2, length((vP - vec2(-0.12, 0.25)) * vec2(1.3, 0.7))));
          } else if (vK.y < 1.5) { // tongue of thrown water: wide torn foot, round tip
            float y = vP.y * 0.5 + 0.5, X = vP.x + (y * y - 0.3) * 0.32 * (vK.z - 0.5) * 2.0, w = mix(0.9, 0.2, pow(y, 0.55)) + 0.07 * sin(y * 9.0 + vK.z * 30.0) * (1.0 - y) + 0.2 * smoothstep(0.7, 0.88, y), e = abs(X) / max(w * sqrt(max(0.0, 1.0 - pow(y, 9.0))), 0.001);
            float a = smoothstep(1.0, 0.86, e); vec3 b = mix(vec3(1.0), mix(uC, vec3(1.0), 0.3), smoothstep(-0.25, 0.75, X / max(w, 0.05) + sin(y * 7.0 + vK.z * 20.0) * 0.3) * 0.85);
            c = vec4(mix(b, vec3(1.0), smoothstep(0.28, 0.0, y) * 0.8), a * smoothstep(1.0, 0.7, vK.x) * smoothstep(0.02, 0.3, y));
          } else if (vK.y < 2.5) { float r = length(vP); c = vec4(vec3(0.95, 1.0, 1.0), smoothstep(1.0, 0.0, r) * 0.42 * (1.0 - vK.x)); }
          else if (vK.y < 3.5) { vec2 q = abs(vP); float st = smoothstep(0.09, 0.0, q.x * q.y * 1.6) * smoothstep(1.0, 0.3, max(q.x, q.y)), g = smoothstep(0.7, 0.0, length(vP)); c = vec4(mix(vec3(1.0, 0.83, 0.25), vec3(1.0, 1.0, 0.9), max(g * 0.8, st * 0.6)), max(st, g * 0.55)); }
          else { float r = length(vP), rim = smoothstep(0.62, 0.9, r) * smoothstep(1.0, 0.92, r); c = vec4(vec3(0.88, 1.0, 1.0), rim * 0.75 + smoothstep(0.95, 0.9, r) * 0.13 + smoothstep(0.24, 0.12, length(vP - vec2(-0.35, 0.38))) * 0.85); }
          if (c.a < 0.01) discard; gl_FragColor = c; }`}),this.mesh=new hf(this.geo,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.visible=!1}add(e,t,n,r,i,a,o,s,c,l=9.8,u=0){let d=this.n*4;this.n=(this.n+1)%this.max;let f=this.p,p=this.v,m=this.s;f[d]=e,f[d+1]=t,f[d+2]=n,f[d+3]=this.time+u,p[d]=r,p[d+1]=i,p[d+2]=a,p[d+3]=o,m[d]=s,m[d+1]=c,m[d+2]=Math.random(),m[d+3]=l,this.until=Math.max(this.until,this.time+u+o),this.dirty=!0}crown(e,t,n,r){let i=Math.round((9+7*Math.min(n,1.6))*r),a=3.1+n*2.3,o=.22+.42*n;for(let r=0;r<i;r++){let s=r/i*6.283+Math.random()*.4,c=.45+Math.random()*.8,l=Math.cos(s),u=Math.sin(s);this.add(e+l*o,0,t+u*o,l*(.8+n*.9)*c,a*.8*c,u*(.8+n*.9)*c,.62+n*.16,(.13+.15*n)*(.7+Math.random()*.7),1,9.8,Math.random()*.1)}for(let r=0;r<i*3;r++){let r=Math.random()*6.283,i=.45+Math.random()*.85,s=Math.cos(r),c=Math.sin(r);this.add(e+s*o,.05,t+c*o,s*(1+n*1.25)*i,a*1.25*i,c*(1+n*1.25)*i,1.5,(.035+.15*Math.random()*Math.random()*Math.random()+.02*n)*(.75+n*.45),0,9.8,Math.random()*.08)}for(let i=0;i<3*r;i++)this.add(e+(Math.random()-.5)*o*2,.25*n,t,(Math.random()-.5)*1.2,.7,0,.9,.55+n*.6,2,0)}update(e){if(this.time+=e,this.mat.uniforms.uT.value=this.time,this.mesh.visible=this.time<this.until,this.dirty){this.dirty=!1;for(let e=0;e<3;e++)this.at[e].needsUpdate=!0}}dispose(){this.geo.dispose(),this.mat.dispose()}},t9=class{constructor(){this.mat=new th({uniforms:{uT:{value:0},uA:{value:0},uR:{value:0},uC:{value:new W(1,.85,.35)}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`precision highp float; varying vec2 vP; uniform float uT, uA, uR; uniform vec3 uC;
        void main() { float r = length(vP), a = atan(vP.y, vP.x); float w = 0.5 + 0.5 * sin(a * 11.0 + uT * 0.5), w2 = 0.5 + 0.5 * sin(a * 7.0 - uT * 0.35);
          float ray = smoothstep(0.42, 0.62, w) * 0.6 + smoothstep(0.5, 0.75, w2) * 0.4; float fall = smoothstep(1.0, 0.15, r);
          float al = (ray * fall * uR + exp(-r * r * 6.0) * (0.35 + 0.45 * uR)) * uA; gl_FragColor = vec4(mix(uC, vec3(1.0), 0.38 + exp(-r * r * 9.0) * 0.5), clamp(al, 0.0, 0.66) * smoothstep(-0.72, -0.3, vP.y)); }`}),this.mesh=new hf(new cm(2,2),this.mat),this.mesh.renderOrder=6,this.mesh.visible=!1,this.mesh.frustumCulled=!1}set(e,t,n,r){let i=this.mat.uniforms;this.mesh.visible=t>.01,i.uT.value=e,i.uA.value=t,i.uR.value=n,i.uC.value.set((r>>16&255)/255,(r>>8&255)/255,(r&255)/255)}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}};function n9(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function r9(){let e=n9(7),t=new Float32Array(36),n=new Float32Array(36),r=new Uint8Array(262144);for(let r=0;r<36;r++)t[r]=.15+e()*.7,n[r]=.15+e()*.7;let i=t=>{let n=new Float32Array(t*t);for(let t=0;t<n.length;t++)n[t]=e();return(e,r)=>{let i=e*t,a=r*t,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s;c=c*c*(3-2*c),l=l*l*(3-2*l);let u=o%t,d=(o+1)%t,f=s%t*t,p=(s+1)%t*t;return(n[u+f]*(1-c)+n[d+f]*c)*(1-l)+(n[u+p]*(1-c)+n[d+p]*c)*l}},a=i(4),o=i(8),s=i(16),c=i(32),l=i(7),u=i(13),d=i(64),f=e=>e-Math.floor(e);for(let e=0;e<256;e++)for(let i=0;i<256;i++){let p=i/256,m=e/256,h=f(p+(o(p,m)-.5)*.07)*6,g=f(m+(l(p,m)-.5)*.07)*6,_=Math.floor(h),v=Math.floor(g),y=9,b=9;for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let i=(_+r+6)%6+(v+e+6)%6*6,a=_+r+t[i]-h,o=v+e+n[i]-g,s=Math.sqrt(a*a+o*o);s<y?(b=y,y=s):s<b&&(b=s)}let x=b-y,S=.05+.13*u(p,m),C=Math.exp(-(x*x)/(S*S)),w=Math.exp(-x/.22)*.35,T=(e*256+i)*4,E=d(p,m);r[T]=Math.min(255,(C*.75+w)*255),r[T+1]=(a(p,m)*.5+o(p,m)*.3+s(p,m)*.2)*255,r[T+2]=(s(p,m)*.55+c(p,m)*.45)*255,r[T+3]=Math.max(0,E-.72)*3.5*255}let p=new ep(r,256,256,ue);return p.wrapS=p.wrapT=x,p.minFilter=ee,p.magFilter=D,p.generateMipmaps=!0,p.needsUpdate=!0,p}var i9=(e,t=new W)=>t.set((e>>16&255)/255,(e>>8&255)/255,(e&255)/255),a9=1.9,o9=4.4;function s9(e){return{uT:{value:0},uTex:{value:e},uBg:{value:null},uBgSize:{value:new U(145,90)},uCam:{value:new W(0,o9,7)},uNear:{value:new W},uMid:{value:new W},uFar:{value:new W},uNet:{value:new W},uHaze:{value:new W},uSun:{value:new W},uShade:{value:new W},uP:{value:new ha},uQ:{value:new ha},uLite:{value:0}}}function c9(e,t){i9(t.near,e.uNear.value),i9(t.mid,e.uMid.value),i9(t.far,e.uFar.value),i9(t.net,e.uNet.value),i9(t.haze,e.uHaze.value),i9(t.sun,e.uSun.value),i9(t.shadow,e.uShade.value),e.uP.value.set(t.netPower,t.mirror,t.glitter,t.swell),e.uQ.value.set(t.sunU,t.hazePower,0,0)}var l9=`
  uniform sampler2D uTex; uniform float uT, uLite;
  float net(vec2 w, out float cloud) {
    vec2 p = vec2(w.x, w.y / ${a9.toFixed(2)}) * 0.135;
    vec4 a = texture2D(uTex, p * 0.31 + vec2(uT * 0.008, -uT * 0.006)); cloud = a.g;
    vec2 q = (a.gb - 0.5) * 0.16;
    float c1 = texture2D(uTex, p + q + vec2(uT * 0.012, uT * 0.009)).r;
    if (uLite > 0.5) return c1 * 0.8;
    float c2 = texture2D(uTex, mat2(0.8, 0.6, -0.6, 0.8) * p * 0.83 - q * 1.2 + vec2(-uT * 0.011, uT * 0.013)).r;
    return max(c1, c2) * 0.34 + c1 * c2 * 1.25;
  }`;function u9(e){let t=new cm(700,375,1,16);t.rotateX(-Math.PI/2),t.translate(0,0,-174.5);let n=new hf(t,new th({uniforms:e,vertexShader:`varying highp vec2 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; varying highp vec2 vW; ${l9}
      uniform sampler2D uBg; uniform vec2 uBgSize; uniform vec3 uCam, uNear, uMid, uFar, uNet, uHaze, uSun; uniform vec4 uP, uQ;
      void main() {
        vec2 w = vec2(vW.x, -vW.y), k = vec2(w.x, uCam.z - vW.y);
        float d = length(k), far = clamp(d / ${150 .toFixed(1)}, 0.0, 1.0);
        float cloud; float n = net(w, cloud);
        // Strokes keep about the same size on screen at any distance: their second axis is the logarithm of it.
        vec2 s = vec2(k.x / d, log(d));
        vec4 r1 = texture2D(uTex, s * vec2(0.95, 1.9) + vec2(uT * 0.006, uT * 0.022) + (cloud - 0.5) * 0.05);
        vec3 c = mix(uNear, uMid, smoothstep(9.0, 24.0, d + (cloud - 0.5) * 9.0));
        c = mix(c, uFar, smoothstep(24.0, 130.0, d + (cloud - 0.5) * 24.0));
        c *= 0.93 + 0.17 * cloud;
        // Swell: broad slow bands, strongest on the ocean.
        float sw = sin(w.y * 0.62 + sin(w.x * 0.21 + uT * 0.23) * 1.7 + uT * 0.9 + cloud * 2.5);
        c *= 1.0 + sw * 0.075 * uP.w * smoothstep(90.0, 20.0, d);
        c += uNet * smoothstep(0.75, 1.0, sw) * uP.w * 0.07 * smoothstep(80.0, 18.0, d);
        float close = smoothstep(44.0, 11.0, d);
        c = mix(c, uNet, clamp(n * uP.x, 0.0, 0.9) * (0.1 + 0.62 * close));
        // Painted ripple strokes: dark troughs and light crests, mostly from the middle distance on.
        float amp = 0.35 + 0.65 * smoothstep(10.0, 26.0, d);
        c *= 1.0 - smoothstep(0.47, 0.3, r1.g) * 0.17 * amp;
        // The far water mirrors the painting, broken up by the strokes.
        float up = (uCam.y / d) * ${150 .toFixed(1)} * 0.62;
        vec2 b = vec2(0.5 + atan(k.x, k.y) * ${150 .toFixed(1)} / uBgSize.x + (r1.b - 0.5) * 0.045, up / uBgSize.y + (r1.g - 0.5) * 0.09 + 0.012);
        vec3 sky = texture2D(uBg, b, 1.5).rgb;
        c = mix(c, sky, uP.y * smoothstep(9.0, 70.0, d) * (0.6 + 0.4 * smoothstep(0.35, 0.65, r1.g)));
        c = mix(c, mix(uNet, sky, 0.4), smoothstep(0.58, 0.72, r1.g) * 0.26 * amp);
        // Sun glitter: hard little flashes in a path under the sun.
        float path = exp(-pow((b.x - uQ.x) / (0.05 + 0.10 * (1.0 - far)), 2.0));
        float sp = texture2D(uTex, s * vec2(3.1, 5.3) + vec2(uT * 0.013, uT * 0.05)).a * texture2D(uTex, s * vec2(2.3, 4.1) - vec2(uT * 0.021, 0.0)).b;
        c += uSun * smoothstep(0.12, 0.24, sp) * (path * 1.1 + 0.12) * uP.z * smoothstep(12.0, 34.0, d);
        c = mix(c, uSun, path * uP.z * 0.22 * smoothstep(14.0, 110.0, d));
        // Thin foam and haze where the water meets the painting.
        float edge = smoothstep(0.86, 0.985, far + (r1.b - 0.5) * 0.12);
        c = mix(c, uHaze, edge * uQ.y);
        gl_FragColor = vec4(c, 1.0);
      }`}));return n.frustumCulled=!1,n.renderOrder=-5,n}function d9(e){let t=[],n=[],r=[];for(let e=0;e<=24;e++){let i=-1.5+3*e/24;for(let e=0;e<2;e++)t.push(Math.sin(i)*150,e?110:0,7-Math.cos(i)*150),n.push(i*150,e?110:0);if(e<24){let t=e*2;r.push(t,t+2,t+1,t+1,t+2,t+3)}}let i=new nd;i.setAttribute(`position`,new ou(t,3)),i.setAttribute(`uv`,new ou(n,2)),i.setIndex(r);let a=new hf(i,new th({uniforms:{...e,uFade:{value:0},uIn:{value:1}},transparent:!0,side:2,vertexShader:`uniform vec2 uBgSize; varying vec2 vU; void main() { vU = vec2(uv.x / uBgSize.x + 0.5, uv.y / uBgSize.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`precision highp float; uniform sampler2D uBg; uniform vec3 uHaze; uniform vec4 uQ; uniform float uFade; varying vec2 vU;
      void main() { vec3 c = texture2D(uBg, vec2(vU.x, min(vU.y, 0.998))).rgb; c = mix(c, uHaze, uQ.y * 0.55 * smoothstep(0.05, 0.0, vU.y)); gl_FragColor = vec4(c, uFade > 0.0 ? smoothstep(0.0, uFade, vU.y) : 1.0); }`}));return a.frustumCulled=!1,a.renderOrder=-4,a}var f9=class{constructor(e,t,n){this.max=e,this.geo=new m_,this.geo.setAttribute(`position`,new ou([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),this.geo.setIndex([0,1,2,2,1,3]),this.a=new Float32Array(e*4),this.b=new Float32Array(e*4),this.ga=new tp(this.a,4).setUsage(dr),this.gb=new tp(this.b,4).setUsage(dr),this.geo.setAttribute(`a`,this.ga),this.geo.setAttribute(`b`,this.gb),this.geo.instanceCount=0,this.mesh=new hf(this.geo,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n,this.mesh.visible=!1}put(e,t,n,r,i,a,o,s,c){let l=e*4,u=this.a,d=this.b;u[l]=t,u[l+1]=n,u[l+2]=r,u[l+3]=i,d[l]=a,d[l+1]=o,d[l+2]=s,d[l+3]=c}done(e){this.geo.instanceCount=e,this.mesh.visible=e>0,this.ga.needsUpdate=this.gb.needsUpdate=!0}dispose(){this.geo.dispose(),this.mesh.material.dispose()}},p9=class{constructor(e){this.group=new hs,this.floor=new f9(26,new th({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 a, b; varying vec2 vP, vW; varying vec4 vB; void main() { vP = position.xy; vB = b; float c = cos(a.w), s = sin(a.w); vec2 o = mat2(c, s, -s, c) * (position.xy * a.z); vW = a.xy + vec2(o.x, o.y * ${a9.toFixed(2)}); gl_Position = projectionMatrix * viewMatrix * vec4(vW.x, 0.006, -vW.y, 1.0); }`,fragmentShader:`precision highp float; varying vec2 vP, vW; varying vec4 vB; uniform vec3 uShade, uNear, uNet; ${l9}
        void main() { float cl, n = net(vW, cl); vec2 q = vP + (vec2(cl, texture2D(uTex, vW * 0.05).g) - 0.5) * 0.12;
          vec4 t = texture2D(uTex, vP * 0.24 + vB.y); float r = length(q) + (t.g - 0.5) * 1.0; float m = smoothstep(0.82, 0.5, r); vec3 c;
          float l = smoothstep(0.35, 0.65, t.b + (q.y * 0.35));
          if (vB.x < 0.5) { vec3 tone = vB.z < 0.34 ? vec3(1.0, 0.36, 0.5) : vB.z < 0.67 ? vec3(1.0, 0.5, 0.22) : vec3(0.66, 0.36, 0.95); c = mix(tone * 0.55, tone, l); // brain and table corals: the cells of the net texture as bumps
            float g = texture2D(uTex, vP * 0.85 + vB.y + (t.gb - 0.5) * 0.12).r, bump = smoothstep(0.75, 0.1, g); m = smoothstep(0.0, 0.12, 0.8 - r - (t.b - 0.5) * 0.7 - g * 0.18) * (0.75 + 0.25 * bump); c = mix(tone * 0.5, mix(tone, vec3(1.0, 0.95, 0.85), 0.12), bump * (0.6 + 0.4 * smoothstep(-0.5, 0.5, q.y - q.x))); }
          else c = mix(uShade, uShade * 1.6 + 0.06, l); // stones and weed
          c = mix(c, uNear, (vB.x < 0.5 ? 0.34 : 0.4) + vB.w * 0.35); c = mix(c, uNet, clamp(n * 0.45, 0.0, 0.6)); gl_FragColor = vec4(c, m * (0.85 - vB.w * 0.35)); }`}),1),this.top=new f9(60,new th({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 a, b; varying vec2 vP; varying vec4 vB; uniform float uT; void main() { vP = position.xy; vB = b; float k = b.y * 6.28;
          vec2 at = a.xy + vec2(sin(uT * 0.4 + k) * 0.06, cos(uT * 0.33 + k) * 0.05); if (b.w > 0.0) at.x = mod(at.x + uT * b.w + 14.0, 28.0) - 14.0;
          float an = a.w + sin(uT * 0.3 + k) * 0.12 + b.w * uT * 0.5, c = cos(an), s = sin(an); vec4 w;
          if (b.x > 1.5 && b.x < 2.5) w = vec4(at.x + position.x * a.z, a.z * 0.55 + position.y * a.z, -at.y, 1.0); else { vec2 o = mat2(c, s, -s, c) * (position.xy * a.z); w = vec4(at.x + o.x, 0.02, -(at.y + o.y * 1.25), 1.0); }
          gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; varying vec2 vP; varying vec4 vB; uniform sampler2D uTex; uniform vec3 uShade;
        void main() { float r = length(vP), an = atan(vP.y, vP.x); vec4 c = vec4(0.0);
          if (vB.x < 1.5) { float notch = smoothstep(0.0, 0.05, abs(an) - 0.2 + r * 0.05), d = smoothstep(0.86, 0.83, r) * notch; float v = smoothstep(0.86, 1.0, abs(cos(an * 5.5))) * smoothstep(0.1, 0.3, r) * 0.13; float t = texture2D(uTex, vP * 0.2 + vB.y).g;
            vec3 g = mix(vec3(0.24, 0.56, 0.22), vec3(0.52, 0.78, 0.3), smoothstep(0.2, 0.8, t + (vP.y + vP.x) * 0.3)); g += v; g = mix(g, vec3(0.78, 0.9, 0.48), smoothstep(0.7, 0.8, r) * 0.55); g = mix(g, vec3(0.2, 0.42, 0.2), smoothstep(0.8, 0.86, r) * 0.6);
            float sh = smoothstep(1.0, 0.75, length(vP + vec2(-0.04, 0.09))) * 0.4; c = vec4(mix(uShade, g, d), max(d, sh)); }
          else if (vB.x < 2.5) { // three rows of petals
            vec2 p = vec2(vP.x, vP.y + 0.55); for (int k = 0; k < 3; k++) { float fk = float(k); for (int i = -2; i <= 2; i++) { if (k == 2 && (i == 2 || i == -2)) continue; float A = float(i) * (0.52 - fk * 0.1) + (k == 1 ? 0.14 : 0.0), H = 1.02 - fk * 0.13 - abs(float(i)) * 0.07; vec2 e = vec2(cos(A) * p.x - sin(A) * p.y, sin(A) * p.x + cos(A) * p.y); float y = e.y / H, w = 0.27 * sin(clamp(y, 0.0, 1.0) * 2.75 + 0.2) * (1.0 - y * 0.35), m = smoothstep(0.03, 0.0, abs(e.x) - w) * step(0.0, y) * step(y, 1.0);
              vec3 q = mix(vec3(1.0, 0.94, 0.92), mix(vec3(0.98, 0.5, 0.62), vec3(1.0, 0.68, 0.74), fk * 0.5), smoothstep(0.1, 1.0, y)); q *= 1.0 - smoothstep(w * 0.45, w, abs(e.x)) * 0.16; c = mix(c, vec4(q, 1.0), m); } } }
          else if (vB.x < 3.5) { float w = 0.42 * sin((vP.y * 0.5 + 0.5) * 2.9 + 0.1), m = smoothstep(0.06, 0.0, abs(vP.x) - w); c = vec4(mix(vec3(1.0, 0.72, 0.8), vec3(1.0, 0.93, 0.93), vP.y * 0.5 + 0.5), m); }
          else { float w = 0.36 * sin((vP.y * 0.5 + 0.5) * 3.0 + 0.08), m = smoothstep(0.06, 0.0, abs(vP.x) - w); vec3 g = vB.z < 0.5 ? vec3(0.62, 0.78, 0.24) : vB.z < 0.8 ? vec3(0.95, 0.72, 0.25) : vec3(0.88, 0.48, 0.22); g *= 0.86 + 0.24 * step(0.0, vP.x); g = mix(g, g * 0.65, smoothstep(0.05, 0.0, abs(vP.x))); float sh = smoothstep(0.34, 0.0, length((vP + vec2(-0.1, 0.12)) * vec2(1.0, 0.45)) - 0.12) * 0.35; c = vec4(mix(uShade, g, m), max(m, sh)); }
          if (c.a < 0.01) discard; gl_FragColor = c; }`}),3),this.airU={uT:e.uT},this.air=new f9(70,new th({uniforms:this.airU,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 a, b; varying vec2 vP; varying vec4 vB; varying float vF; uniform float uT; void main() { vP = position.xy; vB = b; float k = b.y * 6.283, t = uT; vec3 at = a.xyz; vec2 o = position.xy * a.w; vF = 1.0;
          if (b.x < 0.5) { at += vec3(sin(t * 0.5 * b.z + k) * 1.2, sin(t * 0.8 * b.z + k * 3.0) * 0.5, cos(t * 0.37 + k) * 0.8); vF = pow(0.5 + 0.5 * sin(t * 1.7 * b.z + k * 5.0), 2.0); }
          else if (b.x < 1.5) { float q = t * 0.05 * b.z + b.y; at.x = (fract(q) * 2.0 - 1.0) * a.x; at.y += sin(t * 0.4 + k) * 1.5; vF = sin(t * (5.0 + b.z) + k) * smoothstep(-0.3, 0.5, sin(t * 0.6 + k)) + 0.25; }
          else { at.y = mod(a.y - t * b.z, 9.0); at.x += sin(t * 0.6 + k) * 0.7; if (b.x > 2.5) { float n = t * 1.3 + k; o = mat2(cos(n), sin(n), -sin(n), cos(n)) * (o * vec2(0.55 + 0.45 * sin(t * 2.0 + k), 1.0)); } }
          vec4 c = viewMatrix * vec4(at, 1.0); c.xy += o; gl_Position = projectionMatrix * c; }`,fragmentShader:`precision highp float; varying vec2 vP; varying vec4 vB; varying float vF; void main() { float r = length(vP); vec4 c;
          if (vB.x < 0.5) c = vec4(mix(vec3(1.0, 0.85, 0.3), vec3(1.0, 1.0, 0.85), smoothstep(0.35, 0.08, r)), (smoothstep(0.26, 0.12, r) + exp(-r * r * 6.0) * 0.5) * vF * smoothstep(1.0, 0.8, r));
          else if (vB.x < 1.5) { float x = abs(vP.x), lift = vF * 0.5, y = vP.y - (x < 0.42 ? x * lift * 1.7 : 0.42 * lift * 1.7 - (x - 0.42) * lift * 0.7) - 0.02, w = 0.13 * (1.0 - x) * smoothstep(1.0, 0.9, x) + 0.012; float m = smoothstep(0.035, 0.0, abs(y) - w), bd = smoothstep(0.04, 0.0, length(vec2(vP.x * 1.7, vP.y + 0.03)) - 0.13); vec3 q = mix(vec3(1.0), vec3(0.62, 0.72, 0.85), smoothstep(0.0, -w, y) * 0.8); q = mix(q, vec3(0.25, 0.3, 0.38), smoothstep(0.78, 0.86, x)); c = vec4(mix(q, vec3(1.0), bd), max(m, bd)); }
          else if (vB.x < 2.5) c = vec4(1.0, 1.0, 1.0, smoothstep(1.0, 0.25, r) * 0.9);
          else { float w = 0.45 * sin((vP.y * 0.5 + 0.5) * 2.9 + 0.1), m = smoothstep(0.08, 0.0, abs(vP.x) - w); c = vec4(mix(vec3(1.0, 0.66, 0.76), vec3(1.0, 0.92, 0.93), vP.y * 0.5 + 0.5), m); }
          if (c.a < 0.01) discard; gl_FragColor = c; }`}),5),this.group.add(this.floor.mesh,this.top.mesh,this.air.mesh)}set(e,t){let n=n9(e.length*977+e.charCodeAt(0)),r=(e,t)=>e+n()*(t-e),i=0,a=0,o=0,s=t?.55:1,c=(e,t,a,o)=>{for(let c=0;c<e*s;c++){let e=r(1,17),s=r(-1,1)*(4+e*.45);this.floor.put(i++,s,e,r(a,o),r(0,6.28),t,n(),n(),Math.min(1,e/20))}},l=e=>{for(let t=0;t<e;t++){let e=r(3,30),i=(t%2?1:-1)*(1.7+e*.17+r(0,1)*(1+e*.13)),o=r(.42,.82)*(1+e*.02);this.top.put(a++,i,e,o,r(0,6.28),1,n(),n(),0),t%4==0&&this.top.put(a++,i+o*.5,e-.1,o*.62,0,2,n(),0,0)}},u=(e,t,i,o)=>{for(let c=0;c<e*s;c++)this.top.put(a++,r(-14,14),r(3,26),r(.7,1.3)*i,r(0,6.28),t,n(),n(),r(.5,1.2)*o)},d=(e,t,i,a,c)=>{for(let l=0;l<e*s;l++){let e=c();this.air.put(o++,e[0],e[1],e[2],r(.7,1.3)*i,t,n(),a(),0)}};e===`lagoon`?(c(14,0,.45,1),c(6,1,.6,1.4),d(2,1,1.6,()=>r(.5,.9),()=>[32,r(15,20),-62])):e===`pond`?(c(9,1,.6,1.5),l(20),u(14,3,.15,.09),d(14,3,.09,()=>r(.35,.6),()=>[r(-4,4),r(0,9),r(-9,0)])):e===`river`?(c(15,1,.7,1.7),u(24,4,.36,.42)):e===`mangrove`?(c(8,1,.8,1.8),u(5,4,.15,.1),d(36,0,.2,()=>r(.6,1.4),()=>[r(-6,6),r(.6,5.5),r(-16,0)])):e===`ocean`?d(6,1,1.9,()=>(n()<.5?-1:1)*r(.4,.9),()=>[r(28,40),r(9,22),r(-75,-45)]):(c(8,1,.8,1.7),d(64,2,.06,()=>r(.35,.8),()=>[r(-6,6),r(0,9),r(-13,2)])),this.floor.done(i),this.top.done(a),this.air.done(o)}dispose(){this.floor.dispose(),this.top.dispose(),this.air.dispose()}},m9={lagoon:{near:3134411,mid:0xfb0cf,far:2077670,net:0xd9fff2,netPower:1,haze:9429234,hazePower:.25,mirror:.2,sunU:.6,sun:0xffffff,glitter:.55,swell:.25,rock:.8,shadow:413806,key:0xfff1d6,keyPower:2.6,keyDir:[-.5,1,.75],sky:0xbfe9ff,ground:4175797,tint:0xffffff},pond:{near:6080410,mid:5093276,far:0x9fd8c0,net:0xeaffd0,netPower:.55,haze:0xe9f4cf,hazePower:.4,mirror:.5,sunU:.7,sun:0xfffbe0,glitter:.35,swell:.08,rock:.5,shadow:1200191,key:0xfff0c4,keyPower:2.5,keyDir:[.6,1,.6],sky:0xe2f6ea,ground:8826264,tint:0xfffaf0},river:{near:4179110,mid:2794901,far:9425862,net:0xf0ffd8,netPower:.75,haze:0xf2fbe6,hazePower:.45,mirror:.42,sunU:.32,sun:0xfff6cf,glitter:.4,swell:.15,rock:.7,shadow:805445,key:0xfff0c0,keyPower:2.6,keyDir:[-.7,1,.5],sky:0xdcf4ea,ground:8366476,tint:0xfffbf0},mangrove:{near:2981775,mid:0x9a7391,far:0xf5a071,net:0xffd9a0,netPower:.5,haze:0xffd9a8,hazePower:.45,mirror:.6,sunU:.51,sun:0xfff0b0,glitter:1,swell:.12,rock:.6,shadow:2371663,key:0xffe6c0,keyPower:2.5,keyDir:[.1,.9,.5],sky:0xffe2cc,ground:8024200,tint:0xffe6d2},ocean:{near:1416157,mid:751821,far:1484520,net:0xc4f1ff,netPower:.5,haze:0xb4e5fb,hazePower:.25,mirror:.16,sunU:.45,sun:0xffffff,glitter:.7,swell:1,rock:1.8,shadow:342648,key:0xfff4de,keyPower:2.7,keyDir:[.5,1,.7],sky:0xbfe0ff,ground:3117008,tint:0xffffff},fjord:{near:2398644,mid:3111348,far:8357577,net:0xbff5ff,netPower:.45,haze:0xb7a9dc,hazePower:.4,mirror:.62,sunU:.55,sun:0xbfffe8,glitter:.5,swell:.15,rock:.7,shadow:1060959,key:0xffe0dc,keyPower:2.4,keyDir:[-.5,1,.6],sky:0xb9c8ff,ground:4161454,tint:0xeef0ff}},h9=[{blank:2569583,grip:0xd6a066,wrap:0xc48a50,band:0xffc21a,guide:0xe8a90c},{blank:0xfa3a3,grip:0xe0b17c,wrap:0xcd9860,band:0xfff1dc,guide:0xf3e2c4},{blank:0xc92f3a,grip:4860464,wrap:3479839,band:0xe9eef6,guide:0xc3ccd8},{blank:0xdde1ef,grip:6967238,wrap:5388968,band:0xa98bff,guide:8018912},{blank:1447454,grip:3485759,wrap:2170153,band:0xffb92e,guide:0xffc94a}],g9=[{body:2240618,rim:0xf5a40a,knob:1713752,spool:0xf3e3bd},{body:823188,rim:0xfff1dc,knob:0xff7a4d,spool:0xe9fbf6},{body:0xb3262f,rim:0xdfe5ee,knob:2764604,spool:0xf4f6fa},{body:6965714,rim:0xffffff,knob:0xff8fc6,spool:0xe5dcff},{body:1776420,rim:0xf0a01a,knob:0xf5ac20,spool:0xf2d489}],_9=[0xffffff,0xf4ffb0,0xb8ffe6,0xffc9f0,0xffe27a],eS=[{top:0xffc21a,mid:0xffffff,low:2240618},{top:0xff6a3d,mid:0xffffff,low:1220768},{top:0xe0303a,mid:0xffffff,low:0xdfe5ee},{top:9135103,mid:0xffffff,low:0xff8fc6},{top:0xffc02e,mid:0xfff3c4,low:1776420}],tS=30,nS=14,rS=new K;function iS(e,t){rS.set(t);let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)r[e*3]=rS.r,r[e*3+1]=rS.g,r[e*3+2]=rS.b;return e.setAttribute(`color`,new ru(r,3)),e}function aS(e){let t=[],n=[],r=[],i=[],a=0;for(let o of e){let e=o.attributes.position,s=o.attributes.normal,c=o.attributes.color;for(let i=0;i<e.count;i++)t.push(e.getX(i),e.getY(i),e.getZ(i)),n.push(s.getX(i),s.getY(i),s.getZ(i)),r.push(c.getX(i),c.getY(i),c.getZ(i));let l=o.index;if(l)for(let e=0;e<l.count;e++)i.push(l.getX(e)+a);else for(let t=0;t<e.count;t++)i.push(t+a);a+=e.count,o.dispose()}let o=new nd;return o.setAttribute(`position`,new ou(t,3)),o.setAttribute(`normal`,new ou(n,3)),o.setAttribute(`color`,new ou(r,3)),o.setIndex(i),o}var oS=(e=.32)=>new rh({vertexColors:!0,roughness:e,metalness:0}),sS=.04,cS=.0075,lS=.235,uS=e=>sS*.56*(1-e)**.85+cS,dS=[];{let e=(e,t,n,r,i,a,o=n)=>dS.push([e-t,n,i],[e-t,n*r*.93,`band`],[e-t*.6,n*r,`band`],[e+t*.6,n*r,`band`],[e+t,n*r*.93,`band`],[e+t,o,a]),t=(e,t)=>{let n=Math.round((t-e)/.0105);for(let r=0;r<n;r++){let i=e+(t-e)*r/n,a=(t-e)/n,o=sS*(1-.13*Math.sin(Math.min(1,Math.max(0,(i-.03)/.16))*Math.PI)),s=r%2?`wrap`:`grip`;dS.push([i+a*.04,o*.955,s],[i+a*.28,o,s],[i+a*.72,o,s],[i+a*.96,o*.955,s])}};t(0,.05),e(.06,.007,sS,1.12,`grip`,`grip`,sS*.94),t(.068,.138),e(.147,.007,sS,1.1,`grip`,`grip`,sS*.94),t(.155,.22299999999999998),e(lS,.01,sS*.96,1.1,`grip`,`blank`,uS(lS));for(let t of[.4,.55,.68,.79,.885])dS.push([t-.06,uS(t-.06),`blank`]),e(t,.0075,uS(t),1.28,`blank`,`blank`);dS.push([.93,uS(.93),`blank`],[.965,uS(.965),`blank`]),e(.992,.007,uS(.992),1.5,`blank`,`blank`)}var fS=[.4,.55,.68,.79,.885,.992],pS=new W,mS=new W,hS=new W,gS=new no,_S=new gi;function eC(e,t,n,r,i){let a=i>.018?2:1,o=i/a;for(let i=0;i<a;i++)e.v+=((t-e.x)*n-e.v*r)*o,e.x+=e.v*o;return e.x}var tC=class{constructor(){this.group=new hs,this.tip=new W,this.reelAt=new W,this.guides=fS.map(()=>new W),this.pos=new Float32Array(93),this.dir=new Float32Array(93),this.geo=new nd,this.mat=oS(.3),this.ringMat=new rh({roughness:.28}),this.reel=new hs,this.crank=new hs,this.spin=0,this.turn=0,this.look=``;let e=dS.length,t=[];this.P=new ru(new Float32Array(e*nS*3),3).setUsage(dr),this.N=new ru(new Float32Array(e*nS*3),3).setUsage(dr),this.C=new ru(new Float32Array(e*nS*3),3);for(let n=0;n<e-1;n++)for(let e=0;e<nS;e++){let r=n*nS+e,i=n*nS+(e+1)%nS;t.push(r,r+nS,i,i,r+nS,i+nS)}this.geo.setAttribute(`position`,this.P),this.geo.setAttribute(`normal`,this.N),this.geo.setAttribute(`color`,this.C),this.geo.setIndex(t);let n=new hf(this.geo,this.mat);n.frustumCulled=!1,this.group.add(n);let r=new um(1,.2,6,16);this.ringMesh=new lp(r,this.ringMat,fS.length),this.ringMesh.frustumCulled=!1,this.group.add(this.ringMesh,this.reel),this.reel.add(this.crank),this.reel.scale.setScalar(.58)}setLook(e){var t,n;let r=`${e.rod}/${e.reel}/${e.line}`;if(r===this.look)return;this.look=r;let i=h9[e.rod],a=g9[e.reel];this.mat.metalness=this.ringMat.metalness=e.rod===4?.35:e.rod===2?.2:0,this.mat.roughness=e.rod===4?.22:.3,dS.forEach((e,t)=>{rS.set(i[e[2]]);for(let e=0;e<nS;e++)this.C.setXYZ(t*nS+e,rS.r,rS.g,rS.b)}),this.C.needsUpdate=!0,this.ringMat.color.set(i.guide);let o=(e,t,n,r,i=e)=>iS(new om(e,i,t,26,1).rotateZ(Math.PI/2).translate(n,0,0),r),s=(e,t,n,r)=>iS(new um(e,t,8,28).rotateY(Math.PI/2).translate(n,0,0),r);(t=this.reelMesh)==null||t.geometry.dispose(),(n=this.crankMesh)==null||n.geometry.dispose();let c=(e,t)=>iS(new sm([[0,.03],[.03,.029],[.037,.022],[.052,.021],[.062,.015],[.068,.006],[.069,-.006],[0,-.006]].map(([e,t])=>new U(e,t)).reverse(),30).rotateZ(-t*Math.PI/2).translate(e,0,0),a.body),l=[0,1,2,3,4].map(e=>iS(new lm(.0058,8,6).translate(-.062,Math.cos(e*1.2566)*.05,Math.sin(e*1.2566)*.05),a.rim)),u=aS([c(.045,1),c(-.045,-1),...l,s(.069,.0075,.036,a.rim),s(.069,.0075,-.036,a.rim),o(.05,.07,0,_9[e.line]===0xffffff?a.spool:_9[e.line]),o(.027,.012,-.076,a.rim,.022),iS(new im(.02,.05,4,10).rotateZ(Math.PI/2).translate(0,.072,0),a.body)]),d=aS([iS(new im(.0105,.105,4,10).scale(.7,1,1.15).translate(-.086,.032,0),a.rim),o(.017,.03,-.084,a.rim),iS(new im(.0225,.034,6,14).rotateZ(Math.PI/2).translate(-.126,0,0),a.knob),s(.021,.0045,-.09,a.rim)].map((e,t)=>t>1?e.translate(0,.082,0):e));!this.reelMesh||!this.crankMesh?(this.reelMesh=new hf(u,this.mat),this.crankMesh=new hf(d,this.mat),this.reel.add(this.reelMesh),this.crank.add(this.crankMesh),this.reelMesh.frustumCulled=this.crankMesh.frustumCulled=!1):(this.reelMesh.geometry=u,this.crankMesh.geometry=d)}update(e,t,n,r,i,a){let o=pS.copy(t).sub(e).length(),s=o/tS;pS.divideScalar(o),mS.copy(n).sub(t).normalize();let c=this.pos,l=this.dir,u=e.x,d=e.y,f=e.z,p=Math.max(-.95,Math.min(.9999,pS.dot(mS))),m=Math.acos(p),h=Math.sin(m);for(let e=0;e<=tS;e++){let t=e/tS,n=Math.min(1,r*(.06*t+1.1*t*t*Math.sqrt(t))),i=Math.sin((1-n)*m)/h,a=Math.sin(n*m)/h,o=pS.x*i+mS.x*a,p=pS.y*i+mS.y*a,g=pS.z*i+mS.z*a,_=e*3;c[_]=u,c[_+1]=d,c[_+2]=f,l[_]=o,l[_+1]=p,l[_+2]=g,u+=o*s,d+=p*s,f+=g*s}let g=this.P.array,_=this.N.array;for(let e=0;e<dS.length;e++){let[t,n]=dS[e];this.at(t,pS,mS),hS.set(0,0,1).cross(mS).normalize();let r=hS.x,i=hS.y,a=hS.z;hS.cross(mS);let o=hS.x,s=hS.y,c=hS.z;for(let t=0;t<nS;t++){let l=t/nS*6.28318,u=Math.cos(l),d=Math.sin(l),f=r*u+o*d,p=i*u+s*d,m=a*u+c*d,h=(e*nS+t)*3;_[h]=f,_[h+1]=p,_[h+2]=m,g[h]=pS.x+f*n,g[h+1]=pS.y+p*n,g[h+2]=pS.z+m*n}}this.P.needsUpdate=this.N.needsUpdate=!0;for(let e=0;e<fS.length;e++){let t=fS[e];this.at(t,pS,mS);let n=uS(t),r=n*.55+.011;hS.set(0,0,1).cross(mS).normalize().multiplyScalar(e===fS.length-1?0:n*1.25+r),hS.x>0&&hS.negate(),pS.add(hS),this.guides[e].copy(pS),_S.setFromUnitVectors(hS.set(0,.45,.9).normalize(),mS),gS.compose(pS,_S,hS.setScalar(r)),this.ringMesh.setMatrixAt(e,gS)}this.ringMesh.instanceMatrix.needsUpdate=!0,this.at(1,this.tip,mS),this.at(.1,pS,mS),_S.setFromUnitVectors(hS.set(0,1,0),mS),this.reel.position.copy(pS),this.reel.quaternion.copy(_S),this.reel.translateX(-.026),this.reel.translateZ(.052),this.reel.rotateY(.62),this.turn+=(i-this.turn)*Math.min(1,a*9),this.spin+=this.turn*a*6.283,this.crank.rotation.x=this.spin,this.reelAt.copy(this.reel.position),this.reelAt.addScaledVector(mS,.05)}at(e,t,n){let r=Math.max(0,Math.min(1,e))*tS,i=Math.min(29,r|0),a=r-i,o=i*3,s=this.pos,c=this.dir;t.set(s[o]+(s[o+3]-s[o])*a,s[o+1]+(s[o+4]-s[o+1])*a,s[o+2]+(s[o+5]-s[o+2])*a),n.set(c[o]+(c[o+3]-c[o])*a,c[o+1]+(c[o+4]-c[o+1])*a,c[o+2]+(c[o+5]-c[o+2])*a).normalize()}dispose(){var e,t;this.geo.dispose(),this.mat.dispose(),this.ringMat.dispose(),this.ringMesh.geometry.dispose(),this.ringMesh.dispose(),(e=this.reelMesh)==null||e.geometry.dispose(),(t=this.crankMesh)==null||t.geometry.dispose()}},nC=class{constructor(e=40){this.max=e,this.n=0,this.geo=new nd,this.pts=new Float32Array(e*3),this.P=new ru(new Float32Array(e*2*4),4).setUsage(dr);let t=[];for(let n=0;n<e-1;n++)t.push(n*2,n*2+1,n*2+2,n*2+2,n*2+1,n*2+3);this.geo.setAttribute(`p`,this.P),this.geo.setIndex(t),this.geo.setDrawRange(0,0),this.mat=new th({uniforms:{uC:{value:new ha(1,1,1,1)}},transparent:!0,depthTest:!1,depthWrite:!1,side:2,vertexShader:`attribute vec4 p; varying vec2 v; void main() { v = p.zw; gl_Position = vec4(p.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float; varying vec2 v; uniform vec4 uC; void main() { float d = abs(v.x) * v.y, a = clamp(v.y - d, 0.0, 1.0); gl_FragColor = vec4(uC.rgb, uC.a * a); }`}),this.mesh=new hf(this.geo,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9}start(){this.n=0}add(e,t,n){if(this.n>=this.max)return;let r=this.n++*3;this.pts[r]=e,this.pts[r+1]=t,this.pts[r+2]=n}color(e,t){this.mat.uniforms.uC.value.set((e>>16&255)/255,(e>>8&255)/255*(1-t*.55),(e&255)/255*(1-t*.62),.96)}finish(e,t,n,r){let i=e.elements,a=this.P.array,o=this.pts,s=this.n,c=0,l=0;for(let e=0;e<s;e++){let t=o[e*3],n=o[e*3+1],r=o[e*3+2],s=1/Math.max(.01,i[3]*t+i[7]*n+i[11]*r+i[15]);a[e*8]=(i[0]*t+i[4]*n+i[8]*r+i[12])*s,a[e*8+1]=(i[1]*t+i[5]*n+i[9]*r+i[13])*s}let u=0,d=1;for(let e=0;e<s;e++){let i=e*8,o=a[i],f=a[i+1],p=0,m=0;e>0&&(p=(o-c)*t,m=(f-l)*n),e<s-1&&(p+=(a[i+8]-o)*t,m+=(a[i+9]-f)*n);let h=Math.hypot(p,m);h>.001&&(u=-m/h,d=p/h),c=o,l=f;let g=(r+.5)*2,_=u*g/t,v=d*g/n;a[i+4]=o+_,a[i+5]=f+v,a[i+6]=1,a[i+7]=r+.5,a[i]=o-_,a[i+1]=f-v,a[i+2]=-1,a[i+3]=r+.5}this.P.needsUpdate=!0,this.geo.setDrawRange(0,Math.max(0,s-1)*6),this.mesh.visible=s>1}dispose(){this.geo.dispose(),this.mat.dispose()}},rC=class{constructor(){this.tier=-1,this.mat=oS(.25),this.mesh=new hf(new nd,this.mat),this.mesh.visible=!1}setTier(e){if(e===this.tier)return;this.tier=e;let t=eS[e],n=(e,t,n,r)=>iS(new lm(n,24,8,0,6.2832,e,t-e),r);this.mesh.geometry.dispose(),this.mesh.geometry=aS([n(0,1.32,.34,t.top),n(1.3,1.84,.355,t.mid),n(1.82,Math.PI,.34,t.low),iS(new om(.045,.06,.42,10).translate(0,.5,0),t.low),iS(new lm(.085,12,8).translate(0,.73,0),t.top),iS(new om(.06,.02,.4,8).translate(0,-.5,0),t.low)])}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}},iC=class{constructor(e,t){this.scene=new ac,this.rockMat=oS(.85),this.uT={value:0},this.swim=[],this.queue=[],this.bubbles=new e9(60),this.next=0,this.halfW=1.6,this.key=``,this.cam=e;let n={value:t};this.bg=new th({uniforms:{uT:this.uT,uTex:n},depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:`precision highp float; varying vec2 vP; uniform sampler2D uTex; uniform float uT;
        void main() { float y = vP.y * 0.5 + 0.5; vec3 c = mix(vec3(0.05, 0.36, 0.6), vec3(0.09, 0.62, 0.78), smoothstep(0.1, 0.62, y)); c = mix(c, vec3(0.55, 0.95, 0.94), smoothstep(0.6, 1.08, y) * 0.75);
          // far reef: three soft layers
          float h1 = texture2D(uTex, vec2(vP.x * 0.16 + 0.1, 0.3)).g, h2 = texture2D(uTex, vec2(vP.x * 0.22 + 0.55, 0.7)).g, k1 = texture2D(uTex, vec2(vP.x, vP.y) * 0.3).b;
          c = mix(c, vec3(0.08, 0.5, 0.68), smoothstep(0.015, -0.015, y - 0.2 - h1 * 0.42 - (k1 - 0.5) * 0.05) * 0.75); c = mix(c, vec3(0.05, 0.4, 0.58), smoothstep(0.015, -0.015, y - 0.1 - h2 * 0.38 - (k1 - 0.5) * 0.06) * 0.8);
          vec2 q = vec2(vP.x * 0.5 - 0.12, (y - 1.55)); float a = atan(q.x, -q.y); float s = texture2D(uTex, vec2(a * 0.62 + uT * 0.004, uT * 0.006)).g * 0.6 + texture2D(uTex, vec2(a * 1.7 - uT * 0.006, 0.4)).g * 0.4;
          c += vec3(0.75, 1.0, 0.92) * smoothstep(0.5, 0.72, s) * smoothstep(0.1, 0.95, y) * 0.34; gl_FragColor = vec4(c, 1.0); }`});let r=new hf(new cm(2,2),this.bg);r.frustumCulled=!1,r.renderOrder=-10,this.scene.add(r),this.sand=new th({uniforms:{uT:this.uT,uTex:n},transparent:!0,vertexShader:`varying vec3 vW; uniform sampler2D uTex; void main() { vec3 p = position; p.y += sin(p.x * 1.3 + p.z * 0.6) * 0.1 + sin(p.x * 0.6 - p.z * 1.1) * 0.09; vW = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:`precision highp float; varying vec3 vW; uniform sampler2D uTex; uniform float uT;
        void main() { vec2 p = vW.xz; float r = texture2D(uTex, vec2(p.x * 0.05, p.y * 0.4)).g, g = texture2D(uTex, p * 0.9).b; vec3 c = mix(vec3(0.8, 0.68, 0.46), vec3(1.0, 0.9, 0.66), smoothstep(0.3, 0.7, r) * 0.7 + (g - 0.5) * 0.35 + 0.15);
          vec2 q = p * 0.19; vec2 w = (texture2D(uTex, q * 0.4 + uT * 0.008).gb - 0.5) * 0.16; float n = texture2D(uTex, q + w + uT * 0.012).r * texture2D(uTex, q.yx * 0.9 - w - uT * 0.01).r; c += vec3(0.55, 0.62, 0.5) * smoothstep(0.05, 0.6, n) * 0.42;
          float f = smoothstep(1.2, -4.2, vW.z); c = mix(c, vec3(0.1, 0.55, 0.7), f * 0.85); gl_FragColor = vec4(c, smoothstep(-4.6, -3.0, vW.z)); }`});let i=new hf(new cm(14,8,28,14).rotateX(-Math.PI/2).translate(0,-1.95,-1),this.sand);i.frustumCulled=!1,i.renderOrder=-9,this.scene.add(i);let a=n9(11),o=[],s=(e,t,n,r,i,a,s)=>{let c=new lm(1,26,18),l=c.attributes.position;for(let e=0;e<l.count;e++){let t=l.getX(e),n=l.getY(e),a=l.getZ(e),o=1+.14*Math.sin(t*3.1+s)*Math.cos(n*2.7+s*2)+.09*Math.sin(a*5.3+t*2+s);l.setXYZ(e,t*o*r,n*o*r*i,a*o*r)}c.computeVertexNormals(),c.translate(e,t,n),iS(c,a);let u=c.attributes.color,d=c.attributes.normal;for(let e=0;e<u.count;e++){let t=.62+.38*Math.max(0,d.getY(e));u.setXYZ(e,u.getX(e)*t,u.getY(e)*t,u.getZ(e)*(t*.9+.1))}o.push(c)};s(-1.75,-1.75,-1.6,.85,.8,8359848,1),s(-1.1,-1.9,-.9,.4,.7,9675704,2),s(1.8,-1.8,-1.9,1,.75,7636639,3),s(1.25,-1.9,-.7,.32,.7,0x9aa9bc,4),s(.1,-2.05,-2.6,.7,.6,7047332,5);let c=(e,t,n,r)=>{for(let i=0;i<7;i++){let s=i*.9+a()*.4,c=n*(.6+a()*.6),l=.2+a()*.35,u=new im(n*.12,c,4,8);u.translate(0,c/2,0),u.rotateZ(Math.cos(s)*l*1.4),u.rotateX(Math.sin(s)*l),u.translate(e+Math.cos(s)*n*.14,-1.9,t+Math.sin(s)*n*.14),o.push(iS(u,r))}};c(-1.55,-.5,.42,0xff7f8f),c(1.65,-.8,.5,0xffa24d),c(.65,-1.9,.4,0xb58cff),c(-.45,-2,.34,0xffd257);let l=new hf(aS(o.map(e=>(e.index||e.setIndex(Array.from({length:e.attributes.position.count},(e,t)=>t)),e))),this.rockMat);l.frustumCulled=!1,this.scene.add(l);let u=new cm(1,1,1,10).translate(0,.5,0),d=new m_;d.index=u.index,d.setAttribute(`position`,u.attributes.position);let f=new Float32Array(216),p=new Float32Array(216),m=[[-1.75,-1],[1.8,-1.35],[-.9,-2.3],[.95,-2.5],[-2.1,.2],[2.1,.1]];for(let e=0;e<54;e++){let[t,n]=m[e%m.length];f.set([t+(a()-.5)*.75,n+(a()-.5)*.4,.9+a()*1.5,.09+a()*.08],e*4),p.set([a(),+(e%m.length===1||e%m.length===2),a(),a()],e*4)}d.setAttribute(`a`,new tp(f,4)),d.setAttribute(`b`,new tp(p,4)),d.instanceCount=54,this.plant=new th({uniforms:{uT:this.uT},side:2,vertexShader:`attribute vec4 a, b; uniform float uT; varying vec3 vC; varying vec2 vP; void main() { float h = position.y, w = position.x * a.w * (1.0 - pow(h, 3.0)) * (0.75 + 0.25 * sin(h * 16.0 + b.x * 9.0)); float s = sin(uT * 0.9 + b.x * 6.28 + h * 2.6) * 0.2 * h * h + (b.z - 0.5) * 0.9 * h * h;
          vec3 p = vec3(a.x + s + w, -1.98 + h * a.z, a.y + (b.w - 0.5) * 0.3 * h); vP = vec2(position.x, h); vec3 lo = b.y > 0.5 ? vec3(0.62, 0.16, 0.4) : vec3(0.06, 0.4, 0.3), hi = b.y > 0.5 ? vec3(1.0, 0.55, 0.6) : vec3(0.62, 0.9, 0.36); vC = mix(mix(lo, hi, h * 0.85 + b.w * 0.15), vec3(0.1, 0.5, 0.66), smoothstep(-0.6, -3.2, a.y) * 0.7); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:`precision highp float; varying vec3 vC; varying vec2 vP; void main() { gl_FragColor = vec4(vC * (1.0 + 0.2 * step(0.0, vP.x)) , 1.0); }`});let h=new hf(d,this.plant);h.frustumCulled=!1,this.scene.add(h,this.bubbles.mesh);let g=new p_(0xe8fff6,2.4);g.position.set(-.4,1,.7),this.scene.add(g,new gg(0xc8f6ff,4165544,1.7))}setFish(e){let t=e.map(e=>`${e.species}${e.length.toFixed(2)}${e.golden}`).join();if(t!==this.key){this.key=t;for(let e of this.swim)this.scene.remove(e.fish.group),e.fish.dispose();this.swim.length=0,this.queue=e.slice(0,20)}}layout(e){this.halfW=Math.min(2.2,3.05*e*.92)}born(e){let t=_7(e.species,{golden:e.golden,detail:`low`}),n=this.swim.length,r=Math.log2(Math.max(.2,e.length)/.2)/4.7,i=this.halfW,a=n%2?1:-1,o={fish:t,size:.66+1.2*Math.min(1,r),x:(Math.random()*2-1)*i*.8,y:-1.2+n*.618%1*3.4,z:-1.9+n*.38%1*3.2,vx:a*.25,vy:0,vz:0,tx:a*i,ty:0,tz:-1,wait:0,phase:Math.random()*9,speed:.3+Math.random()*.26,bend:0,grow:0,lane:0};o.lane=o.ty=o.y,o.tz=o.z,this.swim.push(o),this.scene.add(t.group)}frame(e,t){this.uT.value+=e,this.queue.length&&this.born(this.queue.shift());let n=this.halfW,r=this.swim;for(let t=0;t<r.length;t++){let i=r[t];i.wait-=e,i.grow=Math.min(1,i.grow+e*2.5);let a=i.tx-i.x,o=i.ty-i.y,s=i.tz-i.z,c=Math.hypot(a,o,s);if(c<.35||i.wait<0){i.wait=5+Math.random()*7;let e=0;do e=(Math.random()*2-1)*n*1.1;while(Math.abs(e-i.x)<n*.5);i.tx=e,i.ty=i.lane+(Math.random()-.5)*.7,i.tz=Math.max(-2.2,Math.min(1.4,i.z+(Math.random()-.5)*2.4))}let l=a/(c+.01)*i.speed-i.vx,u=o/(c+.01)*i.speed*.6-i.vy,d=s/(c+.01)*i.speed-i.vz;for(let e=0;e<r.length;e++)if(e!==t){let t=r[e],n=i.x-t.x,a=i.y-t.y,o=i.z-t.z,s=n*n+a*a*2.2+o*o,c=(i.size+t.size)*.45;if(s<c*c){let e=.35/(s+.05);l+=n*e*.5,u+=a*e*1.3,d+=o*e}}let f=Math.atan2(i.vx,i.vz);i.vx+=l*e*.9,i.vy+=u*e*.9,i.vz+=d*e*.9;let p=Math.hypot(i.vx,i.vy,i.vz);i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.y=Math.max(-1.55,Math.min(2.5,i.y));let m=Math.atan2(i.vx,i.vz),h=m-f;h-=Math.round(h/6.28318)*6.28318,i.bend+=(Math.max(-1,Math.min(1,h/Math.max(e,.001)*.8))-i.bend)*Math.min(1,e*4);let g=i.fish.group;g.position.set(i.x,i.y,i.z),g.rotation.set(-Math.asin(Math.max(-.5,Math.min(.5,i.vy/(p+.02)))),m,i.fish.flat?.75:0,`YXZ`),g.scale.setScalar(i.size*i.grow),i.phase+=e*(.8+p*3.2)/Math.sqrt(i.size),i.fish.swim(i.phase,.35+p*.8,i.bend)}if(this.next-=e,this.next<0){this.next=.25+Math.random()*.5;let e=Math.random()<.6?1.25:-1.1,t=1+(Math.random()*3|0);for(let n=0;n<t;n++)this.bubbles.add(e+Math.random()*.1,-1.85,-.75,0,.75+Math.random()*.3,0,4.6,.02+Math.random()*.035,4,0,n*.14)}this.bubbles.update(e);let i=this.cam,a=this.uT.value*+!t;i.position.set(Math.sin(a*.17)*.12,.1+Math.sin(a*.23)*.05,5.6),i.rotation.set(0,0,0),i.updateMatrixWorld()}get count(){return this.swim.length}dispose(){this.setFish([]),this.bubbles.dispose(),this.scene.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),t.material.dispose())})}},aC=Object.assign({"../art/bg-fjord.webp":t,"../art/bg-lagoon.webp":n,"../art/bg-mangrove.webp":r,"../art/bg-ocean.webp":i,"../art/bg-pond.webp":a,"../art/bg-river.webp":o}),oC=Object.assign({"../art/bow0.webp":s,"../art/bow1.webp":c,"../art/bow2.webp":l,"../art/bow3.webp":u,"../art/bow4.webp":d}),sC=.8,cC=o9*sC/150,lC=[2,1.5,1.15],uC={play:{shore:.3,bow:.655},home:{shore:.45,bow:.76}},dC=[0,0,1,1,2,2,3,4],fC=[0xffffff,0x9ff5c0,8373503,0xd59bff,0xffd257],pC=t=>{for(let n in e){let r=e[n].indexOf(t);if(r>=0)return dC[r]}return 0},mC={calm:.55,run:.12,dive:.15,leap:.5,rest:.95,sulk:.7},hC=(e,t,n)=>e<t?t:e>n?n:e,gC=(e,t)=>1-Math.exp(-e*t),_C=(e,t,n)=>{let r=hC((n-e)/(t-e),0,1);return r*r*(3-2*r)},ew=(e,t)=>{let n=t-e;return n-Math.round(n/6.283185)*6.283185},tw=1536,nw=774,rw=13;function iw(t,n={}){var r,i,a;let o=new nx({canvas:t,antialias:!0,alpha:!1,powerPreference:`high-performance`,stencil:!1});o.toneMapping=7,o.toneMappingExposure=1.02,o.info.autoReset=!1,o.setClearColor(5879782);let s=new ac,c=new u_(60,1,.3,400);c.rotation.order=`YXZ`,c.position.set(0,o9,7),s.add(c);let l=(r=n.reducedMotion)==null?typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches:r,u=l?.25:1,d=r9(),f=s9(d),p=u9(f),m=d9(f),h=function(e){return new f9(16,new th({uniforms:e,transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 a, b; varying vec2 vP, vW; varying vec4 vB; varying float vS;
      void main() { vP = position.xy * vec2(0.62, 0.36); vB = b; vS = clamp(sin(a.z) * 2.2, -1.0, 1.0);
        vec2 f = vec2(sin(a.z), cos(a.z)), r = vec2(-f.y, f.x); // r = the fish's left: away from the player when it swims right
        vec2 o = (f * vP.x + r * vP.y) * a.w; vW = a.xy + vec2(o.x, o.y * ${a9.toFixed(2)});
        gl_Position = projectionMatrix * viewMatrix * vec4(vW.x, 0.012, -vW.y, 1.0); }`,fragmentShader:`precision highp float; varying vec2 vP, vW; varying vec4 vB; varying float vS; uniform vec3 uShade, uNet; ${l9}
      void main() {
        float t = 0.5 - vP.x; // 0 nose .. 1 tail tip
        float y = vP.y + sin(t * 5.0 - vB.x) * 0.055 * t * t; // the wiggle grows towards the tail
        float s = clamp(t / 0.8, 0.0, 1.0), body = 0.155 * pow(s, 0.55) * pow(1.0 - s, 0.62) * 1.75 + 0.012;
        float up = y * vS; // >0 on the back when seen from the side
        float fin = smoothstep(0.2, 0.42, t) * smoothstep(0.7, 0.5, t) * 0.055, belly = smoothstep(0.45, 0.5, t) * smoothstep(0.62, 0.53, t) * 0.05;
        float side = abs(vS); float h = body + mix(0.035 * smoothstep(0.24, 0.32, t) * smoothstep(0.48, 0.36, t), up > 0.0 ? fin : belly, side);
        float tail = (t - 0.74) / 0.26; float th = 0.02 + 0.135 * clamp(tail, 0.0, 1.0), notch = clamp(tail - 0.55, 0.0, 1.0) * 0.16;
        float soft = mix(0.05, 0.014, vB.y);
        float m = max(smoothstep(soft, -soft, abs(y) - h) * step(t, 0.82) * smoothstep(-0.02 - soft, soft * 0.6, t), smoothstep(soft, -soft, max(abs(y) - th, notch - abs(y))) * smoothstep(0.72, 0.8, t) * smoothstep(1.0 + soft, 1.0 - soft, t));
        float cl; float n = net(vW, cl);
        vec3 c = mix(uShade, uShade * 1.5, clamp(-up * 4.0, 0.0, 1.0));
        float al = m * mix(0.62, 0.84, vB.y) * (1.0 - n * 0.4) * vB.w;
        if (vB.z > 0.5) { float sh = smoothstep(0.72, 1.0, sin((vP.x * 9.0 + vP.y * 14.0) - uT * 4.0)); c = mix(vec3(0.98, 0.66, 0.08), vec3(1.0, 0.97, 0.7), sh); al = m * 0.9 * vB.w; }
        gl_FragColor = vec4(c, al);
      }`}),2)}(f),g=function(e){return new f9(40,new th({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 a, b; varying vec2 vP; varying vec4 vB; varying float vA;
      void main() { vP = position.xy * 1.15; vB = b; vA = a.w; vec2 o = vP * a.z; gl_Position = projectionMatrix * viewMatrix * vec4(a.x + o.x, 0.03, -(a.y + o.y * 1.35), 1.0); }`,fragmentShader:`precision highp float; varying vec2 vP; varying vec4 vB; varying float vA; uniform sampler2D uTex; uniform float uT; uniform vec3 uShade;
      void main() {
        float r = length(vP), an = atan(vP.y, vP.x) * 0.15915; vec4 col = vec4(1.0);
        if (vB.x < 0.5) { // three broken rings running outwards
          float q = texture2D(uTex, vec2(an + vB.y, r * 0.16 + vB.y - vA * 0.1)).g, o = texture2D(uTex, vP * 0.35 + vB.y).b, w = 0.0;
          for (int i = 0; i < 3; i++) { float fi = float(i), R = (1.0 - pow(1.0 - vA, 1.7)) * (0.97 - fi * 0.24); if (R > 0.05) { float th = (0.085 - fi * 0.013) * (1.0 - vA * 0.55); w = max(w, smoothstep(th, th * 0.45, abs(r - R + (q - 0.5) * 0.16)) * smoothstep(0.34 + vA * 0.3, 0.46 + vA * 0.3, texture2D(uTex, vec2(an * 2.0 + fi * 0.37 + vB.y, vB.y * 0.7 + fi * 0.21)).g + 0.06)); } }
          float in0 = smoothstep(0.55, 0.1, vA) * smoothstep(0.42, 0.12, r + (o - 0.5) * 0.35);
          col = vec4(mix(vec3(0.72, 0.94, 1.0), vec3(1.0), smoothstep(0.3, 0.7, o)), max(w, in0 * 0.9) * smoothstep(1.0, 0.55, vA) * vB.z);
        } else if (vB.x < 1.5) { // a torn puff of foam
          float q = texture2D(uTex, vP * 0.21 + vB.y).b, e = r + (q - 0.5) * 1.1;
          col = vec4(vec3(0.93, 0.99, 1.0), smoothstep(0.8, 0.55, e + vA * 0.55) * (1.0 - vA) * vB.z);
        } else if (vB.x < 2.5) { // aim ring: white band, yellow inside, red when the spot is not allowed
          vec3 in1 = mix(vec3(0.96, 0.2, 0.16), vec3(1.0, 0.8, 0.1), vB.z); float s = 0.03;
          float band = smoothstep(s, 0.0, abs(r - 0.84) - 0.085), inner = smoothstep(s, 0.0, abs(r - 0.66) - 0.07);
          float tick = smoothstep(0.03, 0.0, abs(fract(an * 4.0 + uT * 0.12) - 0.5) - 0.13);
          float dot0 = smoothstep(s, 0.0, r - 0.13), dotE = smoothstep(s, 0.0, r - 0.2);
          float dark = smoothstep(0.1, 0.0, abs(r - 0.76) - 0.2) * 0.35; vec3 c = uShade; float al = dark;
          c = mix(c, mix(vec3(1.0, 0.42, 0.36), vec3(1.0), vB.z), max(band, dotE)); al = max(al, max(band, dotE)); c = mix(c, in1, max(inner * tick, dot0)); al = max(al, inner * tick);
          al = max(al, 0.16 * smoothstep(0.6, 0.5, r)); col = vec4(c, al);
        } else col = vec4(uShade, smoothstep(1.0, 0.0, r) * 0.4 * vB.z);
        gl_FragColor = col;
      }`}),4)}(f),_=new p9(f),v=new e9,y=new t9,b=new tC,x=new nC,S=new rC,w=new p_(0xffffff,2.5),T=new gg(0xffffff,8947848,1.2),E=new md({transparent:!0,depthWrite:!1,toneMapped:!1}),D=new hf(new cm(1,1),E);D.renderOrder=5,D.frustumCulled=!1,D.visible=!1;let O=new lp(new am(1,14),new md({color:0xffffff,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,toneMapped:!1}),16);O.renderOrder=7,O.frustumCulled=!1,O.visible=!1,s.add(m,p,h.mesh,g.mesh,_.group,v.mesh,x.mesh,S.mesh,O,w,w.target,T),c.add(b.group,D,y.mesh);let ee=null;function k(e){let t=new Float32Array(8192),n=new K().setHex(e.sky),r=new K().setHex(e.ground),i=new K().setHex(e.key);for(let e=0;e<32;e++)for(let a=0;a<64;a++){let o=e/31,s=_C(.42,.58,o),c=(e*64+a)*4,l=a/64,u=_C(.62,.66,o)*(1-_C(.9,.94,o))*(_C(.12,.16,l)*(1-_C(.32,.36,l))*4.5+_C(.6,.63,l)*(1-_C(.7,.73,l))*2.6);t[c]=(r.r+(n.r-r.r)*s)*.8+u*i.r,t[c+1]=(r.g+(n.g-r.g)*s)*.8+u*i.g,t[c+2]=(r.b+(n.b-r.b)*s)*.8+u*i.b,t[c+3]=1}let a=new ep(t,64,32,ue,ne);a.mapping=303,a.needsUpdate=!0;let c=new sv(o),l=ee;ee=c.fromEquirectangular(a),s.environment=ee.texture,s.environmentIntensity=.75,l==null||l.dispose(),c.dispose(),a.dispose(),pr()}let A=(i=n.place)==null?`lagoon`:i,j=m9[A],M=`home`,N=null,te=[],re=1,ie=1,ae=.46,oe=(a=n.quality)==null?0:a,P=n.quality===void 0,se=!1,ce=!1,le=!1,de=!1,F=0,fe=uC.home.shore,pe=uC.home.bow,me=1,he=0,ge=0,_e=0,et={x:0,v:0},tt={rod:0,reel:0,line:0,lure:0,boat:0},nt=-1,rt={x:.7,v:0},it={x:.2,v:0},at={x:2.3,v:0},ot={x:0,v:0},st={x:0,v:0},ct=new W,lt=new W,ut=new W,dt=new W,ft=new W,pt=new W,mt=new W,ht=new no,I=new no,gt=new gi,_t=new po(0,0,0,`YXZ`),en=null,L=``,tn=0,R=0,z=0,nn=0,rn=0,an=0,on=0,sn=1,cn=0,ln=0,un=0,dn=0,fn=0,pn=0,mn=0,hn=0,gn=!1,_n=0,er=new W,tr=new Float32Array(192),nr=0,rr=new Map,ir=0,or=2.2,sr=-1,cr=0,lr=0,ur=1,dr=[],fr=0;function pr(){N&&ee&&(N.scene.environment=ee.texture,N.scene.environmentIntensity=.6)}function mr(e,t,n,r,i,a){let o=nr*8;nr=(nr+1)%24,tr[o]=e,tr[o+1]=t,tr[o+2]=n,tr[o+3]=F,tr[o+4]=r,tr[o+5]=i,tr[o+6]=Math.random()*7,tr[o+7]=a}let hr=()=>(oe===0?1:oe===1?.75:.5)*(l?.6:1);function gr(e,t,n){let r=1+Math.max(0,t)*.035;v.crown(e,-t,n*r,hr()),mr(e,t,(1.1+n*1.7)*r,1.5+n*.7,0,1),n>.45&&mr(e,t,(.8+n*.9)*r,1.1,1,.9)}let _r=(e,t)=>(.135+.115*hC((Math.log2(e)+1.6)/4.4,0,1))*Math.min(1,ae/.46)*t/sC,ei=new mg,ti=new Map;async function B(e){let t=ti.get(e);if(t)return t;let n=await ei.loadAsync(aC[`../art/bg-${e}.webp`]);n.wrapS=C,n.colorSpace=``,n.anisotropy=2,ti.set(e,n);for(let[t,n]of ti)ti.size>2&&t!==e&&t!==A&&(n.dispose(),ti.delete(t));return n}async function V(e){var t;if(e===nt)return;nt=e;let n=await ei.loadAsync(oC[`../art/bow${e}.webp`]);if(de||nt!==e){n.dispose();return}n.colorSpace=ar,n.anisotropy=4;let r=!E.map;(t=E.map)==null||t.dispose(),E.map=n,r&&(E.needsUpdate=!0),D.visible=!0}function ni(){j=m9[A],c9(f,j),k(j),_.set(A,oe>0),w.color.setHex(j.key),w.intensity=j.keyPower,w.position.set(j.keyDir[0],j.keyDir[1],j.keyDir[2]).multiplyScalar(20),T.color.setHex(j.sky),T.groundColor.setHex(j.ground),T.intensity=1.35,E.color.setHex(j.tint),m.material.uniforms.uFade.value=A===`lagoon`||A===`ocean`?.022:.002}let ri=0;function ii(){let e=Math.max(1,t.clientWidth||innerWidth),n=Math.max(1,t.clientHeight||innerHeight);re=e,ie=n,ae=e/n,o.setPixelRatio(Math.min(window.devicePixelRatio||1,lC[oe])),o.setSize(e,n,!1),ai(),N==null||N.layout(ae)}function ai(){let e=c.projectionMatrix.elements,t=M===`tank`,n=sC*(t?1.12:me),r=c.near,i=c.far,a=t?.5:fe-cC;e.fill(0),e[0]=2*n/ae,e[5]=2*n,e[9]=-(1-2*a),e[10]=-(i+r)/(i-r),e[11]=-1,e[14]=-2*i*r/(i-r),c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}let oi=(e,t,n,r)=>r.set((e-.5)*ae*n/sC,(fe-cC-t)*n/sC,-n);function si(){if(en){var e;(e=en.group.parent)==null||e.remove(en.group),en.dispose(),en=null}L=``,hn=0,mn=0,gn=!1}function ci(e,t,n,r){let i=e+t;return en&&i===L||(si(),L=i,en=_7(e,{golden:t,detail:`high`}),pn=pC(e),s.add(en.group),tn=cn=n,R=ln=r,un=dn=0,z=Math.atan2(n,r),nn=rn=on=0),en}function li(e,t,n,r,i,a,o,s){let c=e.group;c.position.set(t,n,-r),c.rotation.set(-a,Math.PI-i,o+(e.flat?1.35:0),`YXZ`),c.scale.setScalar(s),c.updateMatrix()}function H(e,t){let n=e.fight,r=ci(n.species,n.golden,n.x,n.z),i=gC(t,10);if(tn+=(n.x-tn)*i,R+=(n.z-R)*i,t>0){let e=gC(t,5);un+=((tn-cn)/t-un)*e,dn+=((R-ln)/t-dn)*e}cn=tn,ln=R;let a=sn=_r(n.length,Math.hypot(tn,R+7)),o=n.move===`leap`&&n.depth<.02,s=Math.atan2(-tn,-(R+1)),c=Math.atan2((n.pull||.15)*1.3+un*.4,.35+dn*.3),l=o?Math.sign(n.pull||-tn||1)*1.45:c+ew(c,s)*mC[n.move];z+=ew(z,l)*gC(t,o?7:3.2);let d=Math.max(0,-n.depth);if(o){mn+=t;let e=hC(mn/1.7,0,1);nn+=(1.15-2.1*_C(.3,.95,e)-nn)*gC(t,9),on+=(Math.sin(e*9.5)*(1-e*.4)-on)*gC(t,12),rn=Math.sin(e*5)*.35}else mn=0,nn+=((n.move===`dive`?-.5:.06)-nn)*gC(t,4),on+=(hC(un*.14,-.6,.6)-on)*gC(t,4),rn*=1-gC(t,6);let f=d>0?d*1.15+a*.24*_C(0,.5,d)-a*.05:-a*(.01+.36*_C(.1,.9,n.depth));r.group.visible=n.depth<.95;let p=n.move===`run`?1.35:n.move===`leap`?1.5:n.move===`rest`?.35:.8;an+=t*(.7+p),r.swim(an,p,on),li(r,tn,f,R,z,nn,rn,a);let m=d>.12;m!==gn&&(gr(tn,R,m?.85:1.15),m||(et.v+=.5*u),gn=m);let h=Math.hypot(un,dn);if((fn-=t*(1+h*1.4))<0&&n.depth<1&&!m&&t>0){fn=.3;let e=1-n.depth*.5;if(mr(tn-Math.sin(z)*a*.3+(Math.random()-.5)*.3,R-Math.cos(z)*a*.3,a*(.26+Math.min(.34,h*.14)),.95,1,e*.9),Math.random()<.4&&mr(tn,R,a*.62,1.4,0,.55*e),n.move===`run`)for(let e=0;e<3*hr();e++)v.add(tn,.02,-R,(Math.random()-.5)*2,1.6+Math.random()*1.6,(Math.random()-.5)*2,.8,.06+Math.random()*.05,0)}ft.copy(r.mouth).applyMatrix4(r.group.matrix),ft.y<0&&(ft.y=.02),r.group.visible||ft.set(tn,.02,-R)}function ui(e,t){let n=e.caught,r=ci(n.species,n.golden,0,4);hn===0&&(er.set(tn,0,-R),gr(tn,R,1),sn=_r(n.length,Math.hypot(tn,R+7))),hn+=t;let i=_C(0,.85,hn),a=2.5,o=Math.max(pn,n.golden?3:0);r.group.visible=!0;let s=Math.min(ae,.56),l=(.74+.08*hC(Math.log2(n.length)/3,-.5,1))*s*a/sC,d=Math.sin(hn*.9)*.62*_C(.6,1.6,hn),f=r.group;oi(.47,.35+Math.sin(hn*1.7)*.004*u,a,pt).applyMatrix4(c.matrixWorld),mt.copy(er).lerp(pt,i),mt.y+=Math.sin(i*Math.PI)*1.3,f.position.copy(mt),f.scale.setScalar(sn+(l-sn)*i),an+=t*(.5+1.6*Math.exp(-hn*1.4)),on=Math.sin(hn*7)*.5*Math.exp(-hn*1.5)+.1,r.swim(an,.35+Math.exp(-hn*1.1),on);let p=r.flat?-1:1;if(_t.set(0,p*Math.PI/2+d*(r.flat?.5:1)+c.rotation.y,0,`YXZ`),f.quaternion.setFromEuler(_t),pt.set(0,0,1),gt.setFromAxisAngle(pt,p*.42+Math.sin(hn*1.3)*.03),f.quaternion.premultiply(gt),f.updateMatrix(),ft.copy(r.mouth).applyMatrix4(f.matrix),y.mesh.position.copy(oi(.5,.345,3.2,pt)),y.mesh.scale.setScalar((.62+o*.05)*s*3.2*1.45/sC),y.set(F,_C(.35,1.1,hn)*(.5+o*.11),o>1?.45+o*.15:.12,n.golden?0xffd257:fC[o]),_n-=t,o>1&&_n<0&&hn>.5){_n=.16/o;let e=Math.random()*6.283,t=s*(.25+Math.random()*.3);oi(.5+Math.cos(e)*t/ae,.345+Math.sin(e)*t*.75,2.2,pt).applyMatrix4(c.matrixWorld),v.add(pt.x,pt.y,pt.z,0,.08,0,.9+Math.random()*.6,.05+Math.random()*.06,3,0)}hn<1.1&&t>0&&Math.random()<.5&&v.add(mt.x+(Math.random()-.5)*.5,mt.y-.1,mt.z,0,-.2,0,.7,.03,0,6)}function di(t){if(sr<0){if((or-=t)>0){en&&(en.group.visible=!1);return}sr=0,ur=Math.random()<.5?-1:1,lr=8+Math.random()*5,cr=-ur*(.4+Math.random()*.9),ci(e[A][Math.random()*6|0],!1,cr,lr),gr(cr,lr,.75)}let n=en,r=(sr+=t)/1.25;if(!n){sr=-1;return}if(r>=1){gr(cr+ur*1.9,lr,1),sr=-1,or=4.5+Math.random()*5,n.group.visible=!1;return}let i=_r(.9,lr+7),a=4*r*(1-r);n.group.visible=!0,an+=t*1.6,n.swim(an,1.2,Math.sin(r*7)*.6),li(n,cr+ur*r*1.9,a*i*1.15-i*.2,lr,ur*1.45,1.1-2.2*r,.25,i)}function fi(e,t){ir++;let n=0,r=e.shadows;for(let i=0;i<r.length&&n<14;i++){let a=r[i],o=rr.get(a.id);o||(o={h:a.heading,x:a.x,z:a.z,alpha:0,phase:a.id*2.1,seen:0},rr.set(a.id,o));let s=t>0?Math.min(4,Math.hypot(a.x-o.x,a.z-o.z)/t):0;o.x=a.x,o.z=a.z,o.h+=ew(o.h,a.heading)*gC(t,8),o.alpha+=((e.phase===`fight`?.4:1)-o.alpha)*gC(t,1.8),o.seen=ir,o.phase+=t*(2.6+s*3.4),h.put(n++,a.x,a.z,o.h,1.25+.62*a.length,o.phase,a.keen?1:.62,+!!a.golden,o.alpha)}if(ir%120==0)for(let[e,t]of rr)t.seen<ir-60&&rr.delete(e);if(e.phase===`fight`&&e.fight&&e.fight.depth>-.6){let t=e.fight,r=hC(t.depth,0,3);h.put(n++,tn,R-.15,z,sn*(1.08-r*.06),an*8,1-r*.28,+!!t.golden,(.95-r*.14)*(t.depth<0?1+t.depth:1))}h.done(n),n=0;for(let e=0;e<24;e++){let t=e*8,r=(F-tr[t+3])/tr[t+4];tr[t+4]>0&&r<1&&g.put(n++,tr[t],tr[t+1],tr[t+2],r,tr[t+5],tr[t+6],tr[t+7],0)}if(e.aim&&(e.phase===`aim`||e.phase===`cast`)){let t=e.aim,r=.075*(t.z+7)*(1+Math.sin(F*5)*.03*u);g.put(n++,t.x,t.z,e.phase===`cast`?r*.8:r,0,2,0,+!!t.ok,0)}e.float&&e.float.y>.3&&g.put(n++,e.float.x,e.float.z,.3,0,3,0,.8,0),g.done(n)}let pi=0;function mi(e,t){let n=e.float,r=S.mesh;if(r.visible=!!n&&M===`play`&&e.phase!==`fight`,!n||!r.visible)return;let i=.05*(n.z+7)/sC,a=e.phase===`cast`,o=a?0:Math.sin(F*2.3)*.05;r.scale.setScalar(i),r.position.set(n.x,Math.max(n.y,0)+(o-n.dip*1.15+.1)*i,-n.z),a?r.rotation.set(F*9,0,F*5):r.rotation.set(.1+Math.sin(F*1.9)*.07+n.dip*.5,0,Math.sin(F*1.6)*.09-.12),ft.set(n.x,r.position.y+i*.72,-n.z),a||(ft.y<.02&&(ft.y=.02),(pi-=t)<0&&(pi=1.4,mr(n.x,n.z,i*1.9,1.6,0,.4)))}function hi(e){if(O.visible=e.phase===`aim`&&!!e.aim&&e.aim.ok,!O.visible)return;let t=e.aim;gt.copy(c.quaternion);for(let e=0;e<16;e++){let n=(e+F*1.4%1)/16*.98;pt.set(dt.x+(t.x-dt.x)*n,dt.y*(1-n)+2.2*n*(1-n),dt.z+(-t.z-dt.z)*n);let r=pt.distanceTo(c.position);ht.compose(pt,gt,mt.setScalar((.0028+.0022*n)*r/sC)),O.setMatrixAt(e,ht)}O.instanceMatrix.needsUpdate=!0}function U(e,t){var n;let r=e.phase===`fight`?e.fight:null,i=.74,a=.15,s=2.35,l=.05,d=0,f=.25;if(M===`home`)i=.8,a=.3,l=.06;else if(e.phase===`aim`)i=.9,a=.17,s=1.75;else if(e.phase===`cast`)i=.56,a=.27,s=2.9,l=.16*Math.exp(-e.t*5),f=.1;else if(e.phase===`wait`){var p,m;let t=(p=(m=e.float)==null?void 0:m.dip)==null?0:p;i=.72,a=.18,l=.08+t*.5,f=.13-t*.12}else if(e.phase===`bite`)i=.7,a=.17,l=.42+Math.sin(F*40)*.03*u,f=0;else if(r){let e=r.tension;i=.735+r.steer*.15,a=.045+Math.abs(r.steer)*.03,l=.34+.6*e,f=hC((.2-e)*2.2,0,.45),d=r.reeling?2.4:e>.6?-.9:0,e>r.red&&(l+=Math.sin(F*46)*.02*u)}else e.phase===`landed`&&(i=.93,a=-.06,s=2.4,l=.5,f=0,d=hn<.7?3:0);let h=eC(rt,i,90,13,t),g=eC(it,a,90,13,t),_=eC(at,s,70,14,t),v=hC(eC(st,l,130,12,t),0,1),y=Math.min(ae,.6);oi(1-(.026-eC(ot,r||e.phase===`landed`?.046:0,60,14,t))/ae,1.03,1.02,ct),ct.x+=Math.sin(F*1.1)*.004*u,oi(1-(1-h)*y/ae,g+Math.sin(F*1.3)*.004*u,_,lt);let C=M===`play`&&(!!r||e.phase===`landed`||!!e.float);C?ut.copy(ft).applyMatrix4(c.matrixWorldInverse):oi(.4,.8,3,ut),b.update(ct,lt,ut,v,d,t),dt.copy(b.tip).applyMatrix4(c.matrixWorld),x.start(),pt.copy(b.reelAt).applyMatrix4(c.matrixWorld),x.add(pt.x,pt.y,pt.z);for(let e=0;e<b.guides.length;e++)pt.copy(b.guides[e]).applyMatrix4(c.matrixWorld),x.add(pt.x,pt.y,pt.z);let w=(n=r==null?void 0:r.tension)==null?0:n,T=r&&w>r.red?1:0;if(C){let e=ft.x-dt.x,t=ft.y-dt.y,n=ft.z-dt.z,r=Math.hypot(e,t,n),i=f*r*.22,a=hC((w-.45)*2,0,1)*.0015*u*r,o=ft.y<.05?.02:-9;for(let r=1;r<=18;r++){let s=r/18,c=4*s*(1-s),l=Math.sin(s*19+F*70)*a*c;x.add(dt.x+e*s+l,Math.max(o,dt.y+t*s-i*c),dt.z+n*s)}}else{let t=Math.sin(F*1.4)*.03;for(let e=1;e<=5;e++)x.add(dt.x+t*e*.2,dt.y-e*.026,dt.z);if(M===`play`&&e.phase!==`lost`){let e=S.mesh;e.visible=!0,e.scale.setScalar(.13),e.position.set(dt.x+t,dt.y-.225,dt.z),e.rotation.set(0,0,t*2)}}x.color(_9[tt.line],T*(.6+.4*Math.sin(F*24))),I.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);let E=o.getPixelRatio();x.finish(I,re*E,ie*E,.85*E)}function _i(e,t){var n,r,i,a;let o=M===`home`?uC.home:uC.play,s=gC(t,3.2),l=e.phase===`fight`?e.fight:null,d=!!l&&l.depth<-.05;fe+=(o.shore-fe)*s,pe+=(o.bow-pe)*s;let f=l||e.phase===`landed`?tn:(n=(r=e.float)==null?void 0:r.x)==null?0:n,p=l?R:(i=(a=e.float)==null?void 0:a.z)==null?8:i;e.phase!==`aim`&&(he+=(hC(-Math.atan2(f,p+7)*.62,-.24,.24)-he)*gC(t,2.4)),me+=((d?1.09:e.phase===`bite`?1.03:1)-me)*gC(t,d?5:3),ge+=((d?-.9:0)-ge)*gC(t,4);let m=l&&l.tension>l.red?1-l.grace*.5:0;_e+=(m-_e)*gC(t,8);let h=eC(et,0,60,7,t),g=j.rock*u,_=_e*.006*u;c.position.set(Math.sin(F*.43)*.1*u,o9+Math.sin(F*.9)*.05*g-h*.25,7+ge),c.rotation.set(Math.sin(F*.7)*.0025*g-h*.05+Math.sin(F*61)*_,he+Math.sin(F*47)*_,Math.sin(F*.6)*.004*g),ai(),c.updateMatrixWorld(),c.matrixWorldInverse.copy(c.matrixWorld).invert();let v=3.2,y=Math.max(.62,ae*.72),b=y*v/sC;oi(.5,pe-rw/nw*y+y/2,v,D.position),D.position.y+=Math.sin(F*.9+.8)*.018*g-h*.12,D.position.x+=Math.sin(F*.55)*.012*g+he*.25,D.rotation.z=Math.sin(F*.6+.5)*.008*g,D.scale.set(b*tw/nw,b,1)}function ea(e){for(let t=0;t<e.length;t++){let n=e[t];switch(n.type){case`splash`:gr(n.x,n.z,n.size);break;case`castStart`:rt.v-=1.5;break;case`nibble`:it.v+=.35;break;case`bite`:it.v+=.9,et.v+=.5*u;break;case`hooked`:et.v+=(n.quality===`perfect`?2:1.3)*u,it.v-=1.6,st.v+=3;break;case`leap`:et.v-=.4*u;break;case`landed`:et.v+=u;break;case`lost`:st.v-=5,--it.v,et.v+=.6*u}}}let G=0,ta=0,na=0,ra=40;function ia(){let e=performance.now(),t=e-G;if(G=e,!P||oe>=2||t>250||document.hidden)return;if(ra>0){ra--;return}if(ta+=t,++na<75)return;let n=ta/na;ta=na=0,n>21.5&&(aa(oe+1),ra=30)}function aa(e){oe=hC(Math.round(e),0,2),f.uLite.value=+(oe>0),le&&_.set(A,oe>0),ii()}let oa=e=>{e.preventDefault(),ce=!0},sa=()=>{ce=!1,o.setClearColor(5879782),ra=60,le&&(ee=null,k(j))};return t.addEventListener(`webglcontextlost`,oa),t.addEventListener(`webglcontextrestored`,sa),b.setLook(tt),S.setTier(0),f.uLite.value=+(oe>0),ii(),c.updateMatrixWorld(),c.matrixWorldInverse.copy(c.matrixWorld).invert(),{setPlace:async function(t){let n=++ri;if(le&&t===A)return;let[r]=await Promise.all([B(t),V(tt.boat)]);if(de||n!==ri)return;A=t,f.uBg.value=r;let i=r.image;if(f.uBgSize.value.set(145,145*i.height/i.width),ni(),si(),rr.clear(),sr=-1,or=1.8,f7([...e[t],...te.map(e=>e.species)]),dr=[...e[t]],fr=.8,le)return;let a=_7(e[t][0]);s.add(a.group);let l=[g.mesh,v.mesh,O,S.mesh,h.mesh,y.mesh];l.forEach(e=>e.visible=!0);try{await o.compileAsync(s,c)}catch{}l.forEach(e=>e.visible=!1),s.remove(a.group),a.dispose(),de||(le=!0)},setGear(e){tt={...e},b.setLook(tt),S.setTier(e.lure),V(e.boat)},setScene(e){if(e===M)return;let t=M;M=e,e===`tank`?(N!=null||(N=new iC(c,d)),pr(),N.setFish(te),N.layout(ae)):t===`tank`&&(he=0,me=1),si(),sr=-1,or=1.6,ai()},setTank(e){te=e.slice(0,20),M===`tank`&&(N==null||N.setFish(te))},pick:function(e,n){let r=t.getBoundingClientRect();if(pt.set((e-r.left)/r.width*2-1,1-(n-r.top)/r.height*2,.5).applyMatrix4(c.projectionMatrixInverse).applyMatrix4(c.matrixWorld).sub(c.position),pt.y>-1e-4)return null;let i=-c.position.y/pt.y,a=c.position.x+pt.x*i,o=c.position.z+pt.z*i;return Math.hypot(a,o-7)>150?null:{x:a,z:-o}},project:function(e,n,r){let i=t.getBoundingClientRect();return pt.set(e,n,-r).applyMatrix4(c.matrixWorldInverse).applyMatrix4(c.projectionMatrix),{x:i.left+(pt.x*.5+.5)*i.width,y:i.top+(.5-pt.y*.5)*i.height}},frame:function(e,t,n){if(se||ce||!le||de)return;let r=hC(e,0,.05);ia(),F+=r,f.uT.value=F,o.info.reset(),M===`tank`&&N?(N.frame(r,l),ai(),o.render(N.scene,c)):(ea(n),_i(t,r),y.mesh.visible=!1,M===`home`?di(r):t.phase===`fight`&&t.fight?(hn=0,H(t,r)):t.phase===`landed`&&t.caught?ui(t,r):en&&si(),fi(t,r),mi(t,r),U(t,r),hi(t),v.update(r),dr.length&&(fr-=r)<0&&(M===`home`||t.phase===`idle`||t.phase===`landed`||t.phase===`wait`&&t.t<1)&&(fr=.55,d7(dr.shift())),o.render(s,c))},pause(e){se=e,e||(G=performance.now(),ra=Math.max(ra,10))},resize:ii,get quality(){return oe},set quality(e){P=!1,aa(e)},info:()=>({calls:o.info.render.calls,triangles:o.info.render.triangles,quality:oe}),dispose(){var e;de=!0,t.removeEventListener(`webglcontextlost`,oa),t.removeEventListener(`webglcontextrestored`,sa),si(),N==null||N.dispose(),b.dispose(),x.dispose(),S.dispose(),_.dispose(),v.dispose(),y.dispose(),h.dispose(),g.dispose(),f7();for(let e of[p,m,D,O])e.geometry.dispose(),e.material.dispose();(e=E.map)==null||e.dispose(),ti.forEach(e=>e.dispose()),d.dispose(),ee==null||ee.dispose(),o.dispose()}}}export{iw as createView};