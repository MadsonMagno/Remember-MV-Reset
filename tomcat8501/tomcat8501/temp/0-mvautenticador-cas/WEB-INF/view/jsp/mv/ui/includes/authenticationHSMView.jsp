<script id="AUTHENTICATION_HSM" type="text/x-jquery-tmpl">
	<form:form 
		method="post" 
		id="AUTHENTICATION_HSMForm" 
		commandName="${commandName}"
		htmlEscape="true"
		autocomplete="off">

		<div 
			id="context_login" 
			class="content_from">
							
				<h2 itemtype="auhenticationSmartCard" itemprop="subtitle">
					<spring:message code="screen.welcome.hsm.instructions" />
				</h2>
				<section 
					class="input_dimension" itemtype="auhenticationSmartCard" itemprop="username">
					
					<label id="usernameLabel"
						class="label_login" 
						for="username">
							<spring:message
								code="screen.welcome.label.netid" />
					</label>
								
					<spring:message 
						code="screen.welcome.label.netid.accesskey"
						var="userNameAccessKey" />
					<select  id='certificationSelect' style='display:none' class="select"  >
					<form:input 
						cssClass="required" 
						cssErrorClass="required"
						id="username" 
						size="25" 
						tabindex="1"
						accesskey="${userNameAccessKey}" 
						path="username"
						autocomplete="off"
						style="text-transform:uppercase" 
						htmlEscape="true"
						readonly="false" />					
				</section>

				<section 
					class="input_dimension" itemtype="auhenticationSmartCard" itemprop="password">
				
					<label 
						id="pinLabel" 
						class="label_login" 
						for="password">
							<spring:message 
								code="screen.welcome.pin.label" />
					</label>
					<spring:message 
						code="screen.welcome.label.password.accesskey"
						var="passwordAccessKey" />

					<form:password 
						cssClass="required" 
						cssErrorClass="required"
						id="password" size="25" 
						tabindex="2" 
						path="password"
						accesskey="${passwordAccessKey}" 
						htmlEscape="true"
						autocomplete="off" />
				</section>

				<section class="input_dimension" itemtype="auhenticationSmartCard" itemprop="company">
					<label 
						class="label_login" 
						for="company">
					
							<spring:message
								code="screen.welcome.login.label.company" />
					</label>
					<select	
						id="companies" 
						name="company" 
						class="select" 
						name="company"
						tabindex="3"/>				
				</section>

				<section 
					class="row btn-row" itemtype="auhenticationSmartCard" itemprop="button">					
					<form:hidden 
						id="type" 
						path="type" />
						
						<input 
							type="hidden" 
							id="timezone" 
							name="timezone" /> 
						
						<input
							type="hidden" 
							id="warn" 
							disabled="disabled" 
							name="warn"
							value="false" /> 
						
						<input 
							type="hidden"
							id="lt" 
							name="lt"
							value="${loginTicket}" /> 

						<input 
							type="hidden"
							name="execution" 
							value="${flowExecutionKey}" /> 
					
						<input
							type="hidden" 
							name="_eventId" 
							value="submit" /> 
			
						<input
							type="submit"
							class="btn-submit" 
							name="submit" accesskey="l"
							value="<spring:message code="screen.welcome.button.login" />"
							tabindex="4" />
				</section>
				<div id="scriptExecution" style="display: none;">
					<spring:bind path="*">
					<c:forEach var="error" items="${status.errors.fieldErrors}">						
						errors.addError('${error.field}','<spring:message message="${error}" />');
					</c:forEach>
					<c:forEach var="error" items="${status.errors.globalErrors}" varStatus="loop">
						errors.addError('global${loop.index}','<spring:message message="${error}" />');
					</c:forEach>
					</spring:bind>
				</div>		
		</div>
		
	</form:form>
</script>
<!-- 
<script type="text/javascript">

var hsmUrl = '${urLEvalWSDL}';
messagens['screen.welcome.login.label.tab.hms']  = '<spring:message code="screen.welcome.login.label.tab.hms" />';
messagens['authenticationFailure.FailedLoginException']= '<spring:message code="authenticationFailure.FailedLoginException" />';
messagens['screen.welcome.select.label'] = '<spring:message code="screen.welcome.select.label" />';

</script>
<script type="text/javascript"
	src="<c:url value="/js/libs/crpto-js/3.1.2/core-min.js" />"></script>
<script type="text/javascript"
	src="<c:url value="/js/libs/crpto-js/3.1.2/enc-utf16-min.js" />"></script>
<script type="text/javascript"
	src="<c:url value="/js/libs/crpto-js/3.1.2/enc-base64-min.js" />"></script>
<script type="text/javascript"
	src="<c:url value="/js/deployJava.js" />"></script>
<script type="text/javascript"
	src="<c:url value="/js/smartCard.js" />"></script>
<script type="text/javascript"
	src="<c:url value="/js/authenticationHSMController.js" />"></script>
-->