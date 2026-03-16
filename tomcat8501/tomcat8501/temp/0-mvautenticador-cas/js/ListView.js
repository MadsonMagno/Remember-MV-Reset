/**
 * config equal object
 * 
 * config = {
 * 		renderTo:Element 		
 *      items:[
 *      { 
 *      	html:Element
 *      }]      
 * }
 * 
*/

function ApplicationModel(){	
		this.description;
		this.urlImage;
		this.urlProduct;		
}

function ListView(config) {
	var _cssDefaultListView = '';
	
	var _domcontext;	
	var _config = config;
		  
	function constructor(){
		_domcontext = $("<div/>").addClass(_cssDefaultListView);		
		
		_config.renderTo.append(_domcontext);
		
	};
	
	constructor();
	
	function addItem(item){
		_config.items[_config.items.length] = item;
	}

	function getMaxHeightItem(){
		var maxHeightItem = 0; 
		$.each(_config.items,function (index, item){
			if ($(item.html).height() > maxHeightItem){
				maxHeightItem = $(item.html).height();
			}
			
		});
		return maxHeightItem;
	}

	
	function getMaxWidthItem(){
		var maxWidthItem = 0; 
		$.each(_config.items,function (index, item){
			if ($(item.html).width() > maxWidthItem){
				maxWidthItem = $(item.html).width();
			}
			
		});
		return maxWidthItem;
	}
	
	
	return {
		
	};
	
};