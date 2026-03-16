<%--

    Licensed to Jasig under one or more contributor license
    agreements. See the NOTICE file distributed with this work
    for additional information regarding copyright ownership.
    Jasig licenses this file to you under the Apache License,
    Version 2.0 (the "License"); you may not use this file
    except in compliance with the License.  You may obtain a
    copy of the License at the following location:

      http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing,
    software distributed under the License is distributed on an
    "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
    KIND, either express or implied.  See the License for the
    specific language governing permissions and limitations
    under the License.

--%>
<jsp:directive.include file="includes/top.jsp" />
<script type="text/javascript">			
	
	var pkgRequire = ['jquery','com/core/ErrorInterface','com/core/AuthenticationTypeManager','com/core/TabPanel','com/core/i18n','com/controller/CompanyForm'];
	require(pkgRequire,function($jq2, errorInterface, p_authManager,tab,p_i18n,pck_companyForm){
		//window.Cookies = _cookie;
		window.$ = window.JQuery = $jq2;
				
		
		$.each([ 'show', 'hide' ], function(i, ev) {
			var el = $.fn[ev];
			$.fn[ev] = function() {
				this.trigger(ev);
				return el.apply(this, arguments);
			};
		});
		
		var configError  ={
				renderTo:$('#content')
				,items:[]
		};
				
		window.errors = new errorInterface.ErrorInterface(configError);
		
		
		$(function(){
			p_i18n.put('screen.welcome.login.label.tab.username.password','<spring:message code="screen.welcome.login.label.tab.username.password" />');
			p_i18n.put('screen.welcome.select.label','<spring:message code="screen.welcome.select.label" />');
			p_authManager.add('COMPANY_SGU',new pck_companyForm.CompanyForm());
			
		var configTabPanel= {
					renderTo:$('#content')
					,items:p_authManager.values()
				};
					
				window.tabPanel = new tab.TabPanel(configTabPanel);
				window.tabPanel.selectedToIndex(p_authManager.indexTo($('#type').val()));															
		});			

	});

</script>
<jsp:directive.include file="includes/companyView.jsp" />
<jsp:directive.include file="includes/bottom.jsp" />
