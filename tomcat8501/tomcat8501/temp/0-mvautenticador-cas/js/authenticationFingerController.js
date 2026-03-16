function FingerForm(){
	var template = $($('#AUTHENTICATION_FINGER').html());
	var fingerApplet = null;
	function constructor(){					
		template.find('#username').on('change', function() {
			var username = $(this).val().toUpperCase();
			if (username != ''){
				Errors.removerError('username');
			}
			var successFunction = function(response){
				template.find('#companies')
			    .find('option')
			    .remove();
		    	
		    	if (response.info.success){
		    		if (response.data.length != 1){
		    			template.find('#companies').append("<option value=''>"+messagens['screen.welcome.select.label']+"</option>");
		    		}
		    		$.each(response.data,function(index, company){
		    			template.find('#companies').append("<option value='"+company.id+"'>"+company.description+"</option>");
		    		});
		    		if (response.data.length == 1){
		    			template.find('#companies option:eq(0)').attr("selected", "selected"); 
		    		}
		    	}
			};			
			var errorFunction = function(el, status,error){
				template.find('#companies')
			    .find('option')
			    .remove();
				}; 		
			SGU.companyByUsername(username,successFunction,errorFunction);				
		});

		template.on('submit',function(){
			template.find('#type').val("AUTHENTICATION_FINGER");
			template.find('#timezone').val(SGU.getTimezoneGMT());
			return true;
		});

		if ( template.find('#username').val() != ''){
			template.find('#username').trigger('change');
		}
		
	}//end constructor
	constructor();
	
	function docWriteWrapper(func) {
		var  oldwrite = document.write, content = '';		
		document.write = function(text) {
			content += text;
		};
		func();		
		document.write = oldwrite;
		$('section[itemprop=finger]').append(content);
	}
	
	function createAppletFinger(){
		
		var attributes = {
				code : 'mv.biometria.BiometriaApplet.class',
				name : 'fingerApplet',
				id : 'fingerApplet',
				width : '100',
				height : '120',
				archive : 'applets/biometria-applet.jar,applets/dpotapi.jar,applets/dpotjni.jar'
			};

			var parameters = {
				codebase_lookup : 'false',
				separate_jvm : 'true',
				onErrorScript:'onFingerErrorScript',
				onDeviceNotExist:'onFingerDeviceNotExist',
				onDeviceNotStartCapture:'onFingerDeviceNotStartCapture',
				onFeaturesAcquiredScript:'onFingerFeaturesAcquired',
				onDevDisconnectedScript:'onFingerDeviceDisconnected'
			};

			var version = '1.6';
		
		docWriteWrapper(function() {
			deployJava.runApplet(attributes, parameters, version);
		});
		return $('#fingerApplet');
	}
	
	function startFinger(){
		fingerApplet.get(0).startCapture();
	}
	
	function getMinutia(){
		return fingerApplet.get(0).getFeatures();
	} 
	function onShow(){
		eval(template.find('#scriptExecution').text());
		template.find('#password').val('');
		if (fingerApplet == null){
			fingerApplet = createAppletFinger();
		}
	} 
	
	return {
		title:messagens['screen.welcome.login.label.tab.finger']
		,html:template
		,onShow:onShow
		,start:startFinger
		,getMinutia:getMinutia
	};
	
	
}

 
if(typeof authenticationType != 'undefined'){
authenticationType['AUTHENTICATION_FINGER'] = new FingerForm();
}



function onFingerDeviceDisconnected(){
	Errors.addHtmlError('FingerDeviceNotExist',messagens['screen.welcome.finger.error.device.not.exist']);
	configRestartFinger();

}


function onFingerErrorScript(){
	
}

function onFingerDeviceNotExist(){
	Errors.addHtmlError('FingerDeviceNotExist',messagens['screen.welcome.finger.error.device.not.exist']);
	configRestartFinger();
}
function onFingerDeviceNotStartCapture(){
	Errors.addHtmlError('FingerDeviceNotStartCapture',messagens['screen.welcome.finger.error.device.not.start.capture']);
	configRestartFinger();
}

function onFingerFeaturesAcquired(){
	
	setTimeout(function(){
		var minutia =  authenticationType['AUTHENTICATION_FINGER'].getMinutia();
		if(minutia != null){
			$('#minutia').val(minutia);
			$('#AUTHENTICATION_FINGERForm').submit();
		}else{
			Errors.addHtmlError('FingerDeviceNotStartCapture',messagens['screen.welcome.finger.error.device.not.start.capture']);
		}		  
	}, 1000);

	
}

function configRestartFinger(){
	$('.startFingerLink').on('click',function(e){
		Errors.removerError('FingerDeviceNotExist');
		Errors.removerError('FingerDeviceNotStartCapture');
		authenticationType['AUTHENTICATION_FINGER'].start();
	});
}

