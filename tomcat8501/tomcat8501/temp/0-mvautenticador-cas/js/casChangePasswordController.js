var authenticationType = [];

$(document).ready(function() {

	var errors = new Errors({
		renderTo:$('#content')
	});
	
	$('#btnChange').on('click', function(event) {
		$("#eventId").val('submitChangePassword');
	});

	$('#btnCancel').on('click', function(event) {
		$("#eventId").val('submitCancel');

	});  
	eval($('#scriptExecution').text());
});