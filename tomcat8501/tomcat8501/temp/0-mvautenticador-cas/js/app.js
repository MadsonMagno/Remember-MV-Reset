/*
requirejs.config({
		baseUrl:'js/app'
		//,urlArgs : "bust="+new Date().getTime()
		,paths:{
			//app:'../app'
      'jquery': '../lib/jquery/dist/jquery.min'
			,'cookie':'../lib/cookies-js/dist/cookies.min'
		}

});



requirejs(['jquery','cookie','com/main/main'],function($jq2,_cookie,_modmain){
	window.Cookies = _cookie;
	window.$ = window.JQuery = $jq2;

	$(function(){
			$.getScript('js/lib/deployjava/deployJava.js',function(){
					var tmpMain = _modmain.init();
			});
	});

});
;
*/