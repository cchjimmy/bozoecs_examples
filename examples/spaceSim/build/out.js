(()=>{var n=class{_plugins=new Set;addPlugin(e){this._plugins.add(e),e.run()}removePlugin(e){this._plugins.delete(e)&&e.end()}};function a(){return{dtMilli:0,timeMilli:0,dtSeconds:0,timeSeconds:0}}var P=a();function d(){let t={isDown:{},justPressed:{},justReleased:{}};return globalThis.onkeydown=e=>{!t.isDown[e.key]&&(t.justPressed[e.key]=!0),t.isDown[e.key]=!0},globalThis.onkeyup=e=>{t.isDown[e.key]=!1,t.justReleased[e.key]=!0},t}var k=d();function u(){let t={x:[],y:[],pressX:[],pressY:[],isDown:[],justPressed:[],justReleased:[]};return globalThis.onpointerdown=e=>{e.target==document.querySelector("canvas")&&(t.x[e.pointerId]=e.x,t.y[e.pointerId]=e.y,t.isDown[e.pointerId]=!0,t.justPressed[e.pointerId]=!0,t.pressX[e.pointerId]=e.x,t.pressY[e.pointerId]=e.y)},globalThis.onpointerup=e=>{t.x[e.pointerId]=e.x,t.y[e.pointerId]=e.y,t.isDown[e.pointerId]=!1,t.justReleased[e.pointerId]=!0},globalThis.onpointermove=e=>{t.x[e.pointerId]=e.x,t.y[e.pointerId]=e.y},t}var K=u();function h(){let t=document.createElement("style");t.innerHTML=`
		html,
		body {
			color: white;
			margin: 0px;
			padding: 0px;
			overflow: hidden;
			width: 100%;
			height: 100%;
			background-color: #181818;
			touch-action: none;
			user-select: none;
		}
		canvas {
			position: relative;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
		}
		`,document.head.appendChild(t)}function x(t,e){t.appendChild(e),t.onresize=t.onload=()=>{t.clientWidth/t.clientHeight<e.width/e.height?(e.style.width="100%",e.style.height=""):(e.style.width="",e.style.height="100%")}}function y(){return document.querySelector("canvas")??document.createElement("canvas")}function l(t=document.body){h();let e=y();return x(t,e),e}var o=class{run(){l()}end(){}};function s(t){let e=document.querySelector("canvas")?.getContext(t);if(e==null)throw new Error;return e}var i=class{_frame=-1;_update(e,r){e.fillStyle="red",e.fillRect(0,0,r.width,r.height),this._frame=requestAnimationFrame(()=>this._update(e,r))}run(){let e=s("2d"),r=e.canvas;this._update(e,r)}end(){cancelAnimationFrame(this._frame)}};var p=new n;p.addPlugin(new o);p.addPlugin(new i);})();
