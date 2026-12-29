var p;function load(e,t){if(e.widget){var n=document.createElement("style");n.innerHTML=".max{min-height: 400px;width:370px;max-height: 70vh;height: 100%;}.pdbw{width: 245px !important;height: 200px !important;min-height: unset !important;max-height: unset !important;position: fixed;opacity: 1;z-index: 999999;right: 10px !important;bottom: 10px !important;}.pdcw{position:fixed;opacity:1;border:0px;z-index:999999;right:0px;bottom:0px;}@media only screen and (max-width:767px){.pdcw{width:100%;height:85vh;max-height:inherit;}}.min{height:64px;width:126px;}",document.head.appendChild(n),document.body.insertAdjacentHTML("beforeend",e.widget);var i=document.getElementById("pro-desk-chat-widget");window.pD=function(e,t){"widget"==e&&i.contentWindow.postMessage(t+e,"*")};var s=function(e){localStorage.getItem("status")&&1==localStorage.getItem("status")?(i.classList.remove("min"),i.classList.remove("pdbw"),i.classList.add("max")):(i.classList.add("min"),i.classList.remove("max"),i.classList.remove("pdbw"))};s();const iM=(typeof window.orientation!=="undefined")||(navigator.userAgent.indexOf('Mobile')!==-1);if(iM){var hK=function(){var iO=window.visualViewport && (window.visualViewport.height < window.innerHeight - 150);if(iO){i.style.height=window.visualViewport.height+"px",i.scrollIntoView({behavior:"smooth",block:"start"})}else{i.style.removeProperty('height')}}};var a=function(e){if(getD(e.origin)!==t)return!1;"toggleChat"==(action=e.data.split("::"))[0]?(localStorage.setItem("status",action[1]),s()):"toggleBadge"==action[0]?i.classList.add('pdbw'):"setCustomer"==action[0]?localStorage.setItem("connection",action[1]):"setSession"==action[0]?localStorage.setItem("session",action[1]):"stickToTop"==action[0]?i.scrollIntoView():"attachKeyboardListener"==action[0]?window.visualViewport.addEventListener('resize',hK):"dettachKeyboardListener"==action[0]?window.visualViewport.removeEventListener('resize',hK):"setSource"==action[0]&&localStorage.setItem("source",action[1])};window.addEventListener?window.addEventListener("message",a,!1):window.attachEvent&&window.attachEvent("onmessage",a)}return!0}function getD(u){var t;return(t=u.indexOf("://")>-1?u.split("/")[2]:u.split("/")[0]).split(":")[0]}function get(e) {
	var t = 0; localStorage.getItem("session") && (t = localStorage.getItem("session"));
	var n = 0; localStorage.getItem("connection") && (n = localStorage.getItem("connection"));
	var i = 0; localStorage.getItem("status") && (i = localStorage.getItem("status"));

	var attempt = 0;
	var backoff = [2000, 5000, 12000];
	var loaded = false;

	function retry() {
		if (loaded || attempt >= backoff.length) return;
		var delay = backoff[attempt];
		attempt++;
		setTimeout(send, delay);
	}

	function send() {
		if (loaded) return;
		var s = new XMLHttpRequest();
		s.open("POST", e.src + "/load");
		s.timeout = 15000;
		s.onload = function() {
			if (loaded) return;
			var t;
			try { t = JSON.parse(s.responseText); } catch (err) { return retry(); }
			if (t && t.status) { loaded = true; return load(t, getD(e.src)); }
			console.log(t && t.error);
			retry();
		};
		s.onerror = function() { retry(); };
		s.ontimeout = function() { retry(); };
		var a = new FormData();
		a.append("ref", window.location); a.append("from", e.ref); a.append("title", document.title);
		a.append("pd_id", e.id); a.append("action", i); a.append("session", t); a.append("connection", n);
		s.send(a);
	}

	send();
}
get(p = window);