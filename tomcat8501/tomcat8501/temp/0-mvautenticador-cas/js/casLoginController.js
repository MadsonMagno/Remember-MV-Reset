var authenticationType =[];

$(document).ready(function() {

	var items = new Array();
	{
		var index =0;

		for(_authenticationTypeIndex in authenticationType){
			items[index] = authenticationType[_authenticationTypeIndex];
			index++;
		}
	}
	var config= {
			renderTo:$('#content')
			,items:items
	};
	var tabPanel = new TabPanel(config);
	var errors = new Errors({
		renderTo:$('#content')
	});

	{
		var index =0;
		var currentIndex = -1;
		for(_authenticationTypeIndex in authenticationType){
			if (_authenticationTypeIndex == $('#type').val()){
				currentIndex = index;
			}
			index++;
		}

		tabPanel.selectedToIndex(currentIndex);
	}
});
