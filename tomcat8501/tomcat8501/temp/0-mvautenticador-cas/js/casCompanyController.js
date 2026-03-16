
function CompanySguForm(){
	var template = $('#COMPANY_SGUForm');
	function constructor(){					
		loadCompany();
						
	}//end constructor
	constructor();
	
	function loadCompany(){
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
			
		var username = template.find('#username').val().toUpperCase();
		 		
		SGU.companyByUsername(username,successFunction,errorFunction);	
	}
	
	function onShow(){
		eval(template.find('#scriptExecution').text());						
	} 
	
	return {
		title:messagens['screen.welcome.login.label.tab.username.password']
		,html:template
		,onShow:onShow
	};
}


$(document).ready(function() {
		
	var companySguForm = new CompanySguForm();
	
	var errors = new Errors({
		renderTo:$('#content')
	}
	);
		
});
