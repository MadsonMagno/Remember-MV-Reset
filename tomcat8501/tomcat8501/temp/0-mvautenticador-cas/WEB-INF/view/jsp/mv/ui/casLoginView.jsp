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
<c:if test="${requestScope.startLas}">
<script type="text/javascript" src="webjars/requirejs/2.1.5/require.js"></script>
<script type="text/javascript" src="js/app/js/lib/reflect-metadata/0.1.10/Reflect.js"></script>
<script type="text/javascript" src="js/las/config.js"></script>
<script type="text/javascript">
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
                 console.log("las: " + las.hostname)
                $('input[name*="hostname"]' ).attr("value",las.hostname);
            })
            .catch(function(){
                console.log("fail las")
            });
        });

</script>

</c:if>





<script type="text/javascript">
	var pkgTabPanelItem = [];
<c:forEach var="authenticationType" items="${authenticationTypesAllow}">
<c:choose>
	<c:when test="${authenticationType eq 'AUTHENTICATION_SGU'}">
	pkgTabPanelItem.push('com/controller/SGUForm');
	</c:when>

	<c:when test="${authenticationType eq 'AUTHENTICATION_LDAP'}">
	pkgTabPanelItem.push('com/controller/LdapForm');
	</c:when>

	<c:when test="${authenticationType eq 'AUTHENTICATION_PMS'}">
	pkgTabPanelItem.push('com/controller/PmsForm');
	</c:when>

	<c:when test="${authenticationType eq 'AUTHENTICATION_FINGER'}">
	pkgTabPanelItem.push('com/controller/FingerForm');
	</c:when>

	<c:when test="${authenticationType eq 'AUTHENTICATION_BIOID'}">
	pkgTabPanelItem.push('com/controller/BioIdForm');
	</c:when>
	<c:when test="${authenticationType eq 'AUTHENTICATION_HSM'}">
	pkgTabPanelItem.push('com/controller/HSMForm');
	</c:when>
	<c:when test="${authenticationType eq 'AUTHENTICATION_DELEGATE'}">
	pkgTabPanelItem.push('com/controller/DelegateForm');
	</c:when>
	<c:when test="${authenticationType eq 'AUTHENTICATION_PERSONID'}">
	pkgTabPanelItem.push('com/controller/PersonidForm');
	</c:when>

</c:choose>

</c:forEach>
	var pkgRequire = ['jquery','com/core/ErrorInterface','com/core/AuthenticationTypeManager','com/core/TabPanel','com/core/i18n'];
	pkgRequire = pkgRequire.concat(pkgTabPanelItem);
	require(pkgRequire,function($jq2,errorInterface, p_authManager,tab,p_i18n){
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
				renderTo:$('div.blue-stripe')
				,items:[]
		};

		window.errors = new errorInterface.ErrorInterface(configError);

		$(function(){

<c:forEach var="authenticationType" items="${authenticationTypesAllow}">
	<c:choose>
		<c:when test="${authenticationType eq 'AUTHENTICATION_PERSONID'}">
			var personidForm= require('com/controller/PersonidForm');
			p_i18n.put('screen.welcome.bioid.tab.name','<spring:message code="screen.welcome.bioid.tab.name" />');
			p_i18n.put('screen.welcome.select.label','<spring:message code="screen.welcome.select.label" />');
			p_i18n.put('screen.welcome.bioid.fingerprint.not.found','<spring:message code="screen.welcome.bioid.fingerprint.not.found" />');
			p_authManager.add('AUTHENTICATION_PERSONID',new personidForm.PersonidForm());
		</c:when>

		<c:when test="${authenticationType eq 'AUTHENTICATION_BIOID'}">
			var bioIdAppName = '${bioIdAppName}';
			var bioIdUrlClient = '${bioIdUrlClient}';
			var pgkBioidform= require('com/controller/BioIdForm');
			p_i18n.put('screen.welcome.bioid.tab.name','<spring:message code="screen.welcome.bioid.tab.name" />');
			p_i18n.put('screen.welcome.select.label','<spring:message code="screen.welcome.select.label" />');
			p_authManager.add('AUTHENTICATION_BIOID',new pgkBioidform.BioidForm(bioIdAppName,bioIdUrlClient));
		</c:when>

		<c:when test="${authenticationType eq 'AUTHENTICATION_SGU'}">
			var pgksguform= require('com/controller/SGUForm');
			p_i18n.put('screen.welcome.login.label.tab.username.password','<spring:message code="screen.welcome.login.label.tab.username.password" />');
			p_i18n.put('screen.welcome.select.label','<spring:message code="screen.welcome.select.label" />');
            var hostname = '${hostname}';
			p_authManager.add('AUTHENTICATION_SGU',new pgksguform.SguForm(hostname));
		</c:when>

		<c:when test="${authenticationType eq 'AUTHENTICATION_LDAP'}">
			var pgkLdapform= require('com/controller/LdapForm');

			p_i18n.put('screen.welcome.login.label.tab.ldap','<spring:message code="screen.welcome.login.label.tab.ldap" />');
			p_i18n.put('screen.welcome.select.label','<spring:message code="screen.welcome.select.label" />');
			p_i18n.put('error.smartcard.keystore.not.found','<spring:message code="error.smartcard.keystore.not.found" />');
            var hostname = '${hostname}';
			p_authManager.add('AUTHENTICATION_LDAP',new pgkLdapform.LdapForm(hostname));
		</c:when>

		<c:when test="${authenticationType eq 'AUTHENTICATION_PMS'}">
			var pgkPmsform= require('com/controller/PmsForm');
			p_i18n.put('screen.welcome.login.label.tab.username.password','<spring:message code="screen.welcome.login.label.tab.username.password" />');
			p_i18n.put('screen.welcome.select.label','<spring:message code="screen.welcome.select.label" />');
			p_authManager.add('AUTHENTICATION_PMS',new pgkPmsform.PmsForm());
		</c:when>

		<c:when test="${authenticationType eq 'AUTHENTICATION_FINGER'}">
			var pgkFingerForm= require('com/controller/FingerForm');
			p_i18n.put('screen.welcome.login.label.tab.finger','<spring:message code="screen.welcome.login.label.tab.finger" />');
			p_i18n.put('screen.welcome.finger.error.device.not.exist','<spring:message code="screen.welcome.finger.error.device.not.exist" />');
			p_i18n.put('screen.welcome.select.label','<spring:message code="screen.welcome.select.label" />');
			p_i18n.put('screen.welcome.finger.error.device.not.start.capture','<spring:message code="screen.welcome.finger.error.device.not.start.capture" />');
			p_authManager.add('AUTHENTICATION_FINGER',new pgkFingerForm.FingerForm());
		</c:when>
		<c:when test="${authenticationType eq 'AUTHENTICATION_HSM'}">
			var pgkHsmform= require('com/controller/HSMForm');
			p_i18n.put('screen.welcome.login.label.tab.hms','<spring:message code="screen.welcome.login.label.tab.hms" />');
			p_i18n.put('screen.welcome.select.label','<spring:message code="screen.welcome.select.label" />');
			p_authManager.add('AUTHENTICATION_HSM',new pgkHsmform.HsmForm());
		</c:when>
		<c:when test="${authenticationType eq 'AUTHENTICATION_DELEGATE'}">
		   	var openamClientUrl = '${OpenamClientUrl}';

		   	var onlyAutheticationDelegate = ${fn:length(authenticationTypesAllow)} == 1;

			var pgkDelegateForm= require('com/controller/DelegateForm');

			p_i18n.put('screen.welcome.login.label.tab.delegate','<spring:message code="screen.welcome.login.label.tab.delegate" />');
			p_i18n.put('screen.welcome.delegate.btn.opeam','<spring:message code="screen.welcome.delegate.btn.opeam" />');

			p_authManager.add('AUTHENTICATION_DELEGATE',new pgkDelegateForm.DelegateForm(openamClientUrl, onlyAutheticationDelegate));
	</c:when>
	</c:choose>

</c:forEach>

		var configTabPanel= {
					renderTo:$('#content')
					,items:p_authManager.values()
				};

				window.tabPanel = new tab.TabPanel(configTabPanel);
				window.tabPanel.selectedToIndex(p_authManager.indexTo($('#type').val()));
		});

	});

</script>

<c:forEach var="authenticationType" items="${authenticationTypesAllow}">
	<c:choose>
		<c:when test="${authenticationType eq 'AUTHENTICATION_PERSONID'}">
			<jsp:directive.include file="includes/authenticationPersonidView.jsp" />
		</c:when>
		<c:when test="${authenticationType eq 'AUTHENTICATION_SGU'}">
			<jsp:directive.include file="includes/authenticationSguView.jsp" />
			<c:if test="${allowForget}">
			    <p class="forgot-password" onclick="window.location.href = window.location.pathname.replace('login','forgot');">Esqueci minha senha...</p>
			</c:if>
		</c:when>
		<c:when test="${authenticationType eq 'AUTHENTICATION_LDAP'}">
			<jsp:directive.include file="includes/authenticationLdapView.jsp" />
		</c:when>
		<c:when test="${authenticationType eq 'AUTHENTICATION_PMS'}">
			<jsp:directive.include file="includes/authenticationPmsView.jsp" />
		</c:when>
		<c:when test="${authenticationType eq 'AUTHENTICATION_FINGER'}">
			<jsp:directive.include file="includes/authenticationFingerView.jsp" />
		</c:when>
		<c:when test="${authenticationType eq 'AUTHENTICATION_BIOID'}">
			<jsp:directive.include file="includes/authenticationBioidView.jsp" />
		</c:when>
		<c:when test="${authenticationType eq 'AUTHENTICATION_HSM'}">
			<jsp:directive.include file="includes/authenticationHSMView.jsp" />
		</c:when>
		<c:when test="${authenticationType eq 'AUTHENTICATION_DELEGATE'}">
			<jsp:directive.include file="includes/authenticationDelegateView.jsp" />
		</c:when>
	</c:choose>
</c:forEach>



<c:forEach var="authenticationType" items="${authenticationTypesAllow}">
    <c:choose>
        <c:when test="${authenticationType eq 'AUTHENTICATION_GOOGLE'}">
            <a class="google-btn light" href="${Google2ClientUrl}">
                <img class="logo-dark" src="images/btn_google_dark_normal_ios.svg" alt="Google">
                <img class="logo-light" src="images/btn_google_light_normal_ios.svg" alt="Google">
                <div><spring:message code="screen.welcome.delegate.btn.google"/></div>
            </a>
            <c:if test="${fn:length(authenticationTypesAllow) eq 1}">
                <!-- Skip user interaction due to only enabled authentication type being Google OAuth -->
                <script>
                    (function(){
                        document.querySelector('#content > a.google-btn').click();
                    }());
                </script>
            </c:if>
        </c:when>

        <c:when test="${authenticationType eq 'AUTHENTICATION_ONEPASS'}">
            <div class="onepassmv-wrapper">
                <a class="onepassmv-btn light" href="${OnePassMVClientUrl}">
                    <img class="logo-light" src="images/logo_onepassmv.svg" alt="OnePassMV">
                </a>
            </div>
            <c:if test="${fn:length(authenticationTypesAllow) eq 1}">
            	<!-- Skip user interaction due to only enabled authentication type being OnePassMV OAuth -->
                <script>
                	(function(){
                    	document.querySelector('a.onepassmv-btn').click();
                    }());
                </script>
             </c:if>
         </c:when>
    </c:choose>
</c:forEach>

<jsp:directive.include file="includes/bottom.jsp" />
