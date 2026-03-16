<script id="AUTHENTICATION_BIOID" type="text/x-jquery-tmpl">
<form:form method="post" id="AUTHENTICATION_BIOIDForm"
	commandName="${commandName}" htmlEscape="true" autocomplete="off">
	<div id="bioidUserPanel" class="content_from">
		<h2 itemtype="auhenticationSGU" itemprop="subtitle">
			<spring:message code="screen.welcome.bioid.instructions" />
		</h2>

		<section class="input_dimension" itemtype="auhenticationSGU" itemprop="username">
			<label class="label_login" 
				   for="username">
						<spring:message code="screen.welcome.bioid.label.username" />
			</label>
			<spring:message code="screen.welcome.label.netid.accesskey"
				var="userNameAccessKey" />
			<form:input cssClass="required" cssErrorClass="required"
				id="username" size="25" tabindex="1" style="text-transform:uppercase"
				accesskey="${userNameAccessKey}" path="username" autocomplete="off"
				htmlEscape="true" />			
		</section>
		
		<section class="input_dimension" itemtype="auhenticationSGU" itemprop="company">
			<label class="label_login" for="company"><spring:message
					code="screen.welcome.login.label.company" /></label> 
			<select
				id="companies" name="company" class="select" name="company" tabindex="3">
				<option value="">Selecione...</option>
			</select>			
		</section>
		<section class="input_dimension" itemtype="auhenticationSGU" itemprop="password">			
		</section>
		<section class="row btn-row" itemtype="auhenticationSGU" itemprop="button">			
			<form:hidden 
				id="type" 
				path="type" />
			<input type="hidden" id="timezone" name="timezone" />
			<input id="password"
				type="hidden" 
				name="password"				 						
				value="" />  
			<input
				type="hidden" 
				id="warn" 
				disabled="disabled" 
				name="warn"
				value="false" /> 
			<input 
				type="hidden" id="lt" name="lt"
				value="${loginTicket}" /> 
			<input 
				type="hidden" 
				name="execution"
				value="${flowExecutionKey}" /> 
			<input 
				type="hidden" 
				name="_eventId"
				value="submit" /> 
			<input class="btn-continue" 
				id="btnContinue"
				accesskey="l"
				value="<spring:message code="screen.welcome.bioid.button.continue" />"
				tabindex="4" type="button" />			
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
	<div id="bioidFingerPanel" class="content_from" style="display: none">
		<h2 itemtype="auhenticationSGU" itemprop="subtitle">

			<label class="label_login"><spring:message code="screen.welcome.bioid.label.username" /></label><span id="labelUser" style="margin-left:10px" class="label_login">123456789</span>
		</h2>
		<section class="input_dimension" itemtype="auhenticationSGU" itemprop="username">
			<label class="label_login"><img class="Img" style="height:120" src="<c:url value="/webjars/fwlas/js/las/manager/fingerprint/assets/img/fingerprint.png" />"></label>	
			<span style="height:120"><spring:message code="screen.welcome.bioid.label.fingerprint" /></span>		
		</section>
		<section class="input_dimension" itemtype="auhenticationSGU" itemprop="password">			
		</section>			
		<section class="input_dimension" itemtype="auhenticationSGU" itemprop="company">
		</section>
		<section class="row btn-row" itemtype="auhenticationSGU" itemprop="button">
			<input class="btn-submit"
				id="btsubmit"
				style="display: none" 				
				accesskey="l"
				value="<spring:message code="screen.welcome.button.login" />"
				tabindex="4" type="submit" />
			<input class="btn-back" 
				id="btnBack"
				accesskey="l"
				value="<spring:message code="screen.welcome.bioid.button.back" />"
				tabindex="4" type="button" />											
		</section>		
	</div>

</form:form>
</script> 
<!-- 
<script type="text/javascript">
requirejs(['com/core/i18n','com/controller/BioIdForm','com/core/AuthenticationTypeManager'],function(p_i18n, p_BioIdForm,p_authManager){	
	p_i18n.put('screen.welcome.select.label','<spring:message code="screen.welcome.select.label" />');

	$(function(){
		p_authManager.add('AUTHENTICATION_BIOID',p_BioIdForm);
	});
});
</script>
 -->

