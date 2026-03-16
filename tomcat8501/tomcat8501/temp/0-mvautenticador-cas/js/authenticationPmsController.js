function PmsForm(){
	var template = $($('#AUTHENTICATION_PMS').html());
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


		template.find('#password').keypress(function(e) {
	        var s = String.fromCharCode( e.which );
	        var capslockEle = template.find('#capslock-on');
	        if ( s.toUpperCase() === s && s.toLowerCase() !== s && !e.shiftKey ) {
	        	capslockEle.css( "display",'block');
	        } else {
	        	capslockEle.css( "display",'none');

	        }
	    });


		template.on('submit',function(){
			template.find('#type').val("AUTHENTICATION_PMS");
			template.find('#timezone').val(SGU.getTimezoneGMT());
			return true;
		});

		if ( template.find('#username').val() != ''){
			template.find('#username').trigger('change');
		}

	}//end constructor
	constructor();

	function onShow(){
		eval(template.find('#scriptExecution').text());
		template.find('#password').val('');
		template.find('#capslock-on').hide();
	}

	return {
		title:messagens['screen.welcome.login.label.tab.username.password']
		,html:template
		,onShow:onShow
	};
}


if(typeof authenticationType != 'undefined'){
authenticationType['AUTHENTICATION_PMS'] = new PmsForm();
}
