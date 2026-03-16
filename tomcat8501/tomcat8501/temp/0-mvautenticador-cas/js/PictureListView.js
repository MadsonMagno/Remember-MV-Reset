/**
 * config equal object
 * config = {
 * 		renderTo:Element
 *      items:[
 *      { title:String
 *        html:Element
 *        onShow:function
 *        onHide:function
 *      }]      
 * }
 * 
*/		
function ListView(config) {
	var _cssDefaultTab = 'tabs';
	var _cssDefaulTabLink = 'tab-links';
	var _cssDefaulTabContent = 'tab-content';
	
	var _domcontext;	
	var _domContentTabs;
	var _domContent;	
	var _config = config;
		
	function constructor(){
		_domcontext = $("<div/>").addClass(_cssDefaultTab);		
				
		_domContentTabs = $("<ul/>").addClass(_cssDefaulTabLink);
		
		_domcontext.append(_domContentTabs);
		
		_domContent = $("<div/>").addClass(_cssDefaulTabContent);
		_domcontext.append(_domContent);
		$.each(_config.items,function (index, tab){
			var a = $('<a/>')
			.attr('href', 'tab'+ index)
			.text(tab.title)
			.on('click',_clickTab);
			
			_domContentTabs.append(
					$('<li/>')						
						.append(a));
			var div = $('<div/>').attr( 'id', 'tab'+ index).addClass('tab background_box').append(tab.html);
			if (typeof tab.onShow != 'undefined'){
				div.on('show',tab.onShow);
			}
			if (typeof tab.onHide != 'undefined'){
				div.on('hide',tab.onHide);
			}
			_domContent.append(div);			
		});
		_domContentTabs.find('li:first').addClass('active');
		_domContent.find(':first').addClass('active');
		
		_config.renderTo.append(_domcontext);
		
	};
	
	function _clickTab(event){
		 var currentAttrValue = $(event.target).attr('href');
		 
	        // Show/Hide Tabs
	        $('.'+_cssDefaultTab+' #' + currentAttrValue).show().siblings().hide();
	 
	        // Change/remove current tab to active
	        $(event.target).parent('li').addClass('active').siblings().removeClass('active');
	 
	        event.preventDefault();
	};
	
	constructor();
	
	function getDomContentTabs(){
		return _domContentTabs;
	}
	
	this.selectedToIndex= function (index){
		getDomContentTabs().find('a[href=tab'+index+']').trigger("click");		 
	}
	
};