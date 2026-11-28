(()=>{var r=class{_plugins=new Set;addPlugin(e){this._plugins.add(e),e.run()}removePlugin(e){this._plugins.delete(e)&&e.end()}};function i(){return{dtMilli:0,timeMilli:0,dtSeconds:0,timeSeconds:0}}var g=i();function s(){let t={isDown:{},justPressed:{},justReleased:{}};return globalThis.onkeydown=e=>{!t.isDown[e.key]&&(t.justPressed[e.key]=!0),t.isDown[e.key]=!0},globalThis.onkeyup=e=>{t.isDown[e.key]=!1,t.justReleased[e.key]=!0},t}var T=s();function a(){let t={x:[],y:[],pressX:[],pressY:[],isDown:[],justPressed:[],justReleased:[]};return globalThis.onpointerdown=e=>{e.target==document.querySelector("canvas")&&(t.x[e.pointerId]=e.x,t.y[e.pointerId]=e.y,t.isDown[e.pointerId]=!0,t.justPressed[e.pointerId]=!0,t.pressX[e.pointerId]=e.x,t.pressY[e.pointerId]=e.y)},globalThis.onpointerup=e=>{t.x[e.pointerId]=e.x,t.y[e.pointerId]=e.y,t.isDown[e.pointerId]=!1,t.justReleased[e.pointerId]=!0},globalThis.onpointermove=e=>{t.x[e.pointerId]=e.x,t.y[e.pointerId]=e.y},t}var U=a();function f(){let t=document.createElement("style");t.innerHTML=`
		html,
		body {
			color: white;
			margin: 0px;
			padding: 0px;
			overflow: hidden;
			width: 90%;
			height: 90%;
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
		`,document.head.appendChild(t)}function c(t,e){t.appendChild(e),t.onresize=t.onload=()=>{t.clientWidth/t.clientHeight<e.width/e.height?(e.style.width="100%",e.style.height=""):(e.style.width="",e.style.height="100%")}}function h(){return document.querySelector("canvas")??document.createElement("canvas")}function d(t=document.body){f();let e=h();return c(t,e),e}var o=class{run(){d()}end(){}};var n=class{_frame=-1;_update(){this._frame=requestAnimationFrame(this._update)}run(){document.body.style.outline="1px solid green"}end(){cancelAnimationFrame(this._frame)}};var u=new r;u.addPlugin(new o);u.addPlugin(new n);})();
