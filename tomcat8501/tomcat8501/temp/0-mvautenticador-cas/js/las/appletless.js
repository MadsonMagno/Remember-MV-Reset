    var globalLas = window;
	require(["las-update", "las-soul-template"],
		function(Core, SoulTemplate) {
				var las = Core.las;
				var SoulTemplate = SoulTemplate.SoulTemplate;
				var globalLas = window;

				las.configure(function(config) {
						config
								.withDefaults()
								.withTemplate(SoulTemplate)
								.withServices()
				});

				las.start().then(function(){
					$('input[name*="hostname"]' ).attr("value",las.hostname);
				})
				.catch(function(){
					console.log("fail las")
				});



				if (typeof(globalLas) === 'undefined')
					return;

				//nome da maquina
				globalLas.getClientHostName=function getClientHostName(){
					return las.hostname;
				}



		});

//# sourceURL=app/soul/widgets/las/js/appletless.js