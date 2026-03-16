<script id="COMPANY_SGU" type="text/x-jquery-tmpl">

<form:form method="post" id="COMPANY_SGUForm"
	commandName="${commandName}" htmlEscape="true" autocomplete="off">
	<div id="context_login" class="content_from">
		<h2 itemtype="companySGU" itemprop="subtitle">
			<spring:message code="screen.welcome.company.instructions" />
		</h2>

		<section class="input_dimension" itemtype="companySGU" itemprop="username">
			<label class="label_login"
				   for="username">
						<spring:message code="screen.welcome.label.netid" />
			</label>
			<spring:message code="screen.welcome.label.netid.accesskey"
				var="userNameAccessKey" />				
			<form:input cssClass="required" cssErrorClass="required"
				id="username" size="25" tabindex="1" style="text-transform:uppercase; background-color: #e8e5e3 !important;"
				accesskey="${userNameAccessKey}" path="username" autocomplete="off"
				htmlEscape="true" disabled="true" />
		</section>
		<section class="input_dimension" itemtype="companySGU" itemprop="company">
			<label class="label_login" for="company"><spring:message
					code="screen.welcome.login.label.company" /></label> 
			<select id="companies" name="company" class="select" name="company">
				<option value="">Selecione...</option>
			</select>
		</section>
		<section class="row btn-row" itemtype="companySGU" itemprop="button">			
			<input 
				type="hidden" name="lt"
				value="${loginTicket}" /> 
			<input 
				type="hidden" 
				name="execution"
				value="${flowExecutionKey}" /> 
			<input 
				type="hidden" 
				name="_eventId"
				value="submit" /> 
			<input class="btn-submit"
			id="btn-company"
			    name="submit"
				accesskey="l"
				value="<spring:message code="screen.welcome.company.button.submit" />"
				tabindex="4" type="submit" />
		</section>

       	<form:input id="documentCode" style="display: none;" path="documentCode" htmlEscape="true" disabled="true"  />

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