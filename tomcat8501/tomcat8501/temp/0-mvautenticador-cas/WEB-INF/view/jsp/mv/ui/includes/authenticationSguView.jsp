<script id="AUTHENTICATION_SGU" type="text/x-jquery-tmpl">
<form:form method="post" id="AUTHENTICATION_SGUForm"
	commandName="${commandName}" htmlEscape="true" autocomplete="off" enctype="application/x-www-form-urlencoded" >
	<div id="context_login" class="content_from">
		<h2 itemtype="auhenticationSGU" itemprop="subtitle">
			<spring:message code="screen.welcome.instructions" />
		</h2>

		<section class="input_dimension" itemtype="auhenticationSGU" itemprop="username">
			<label class="label_login"
				   for="username">
						<spring:message code="screen.welcome.label.netid" />
			</label>
			<spring:message code="screen.welcome.label.netid.accesskey"
				var="userNameAccessKey" />
			<input type="text" name="username" value="" style="display: none" />
			<form:input cssClass="required" cssErrorClass="required"
				id="username" size="25" tabindex="1" style="text-transform:uppercase"
				accesskey="${userNameAccessKey}" path="username" autocomplete="off"
				htmlEscape="true" />
			<input type="text" name="not-an-username" value="" style="display: none" />
		</section>
		<section class="input_dimension" itemtype="auhenticationSGU" itemprop="password">
			<label
				id="passwordLabel"
				class="label_login"
				for="password">
					<spring:message
						code="screen.welcome.label.password" />
			</label>
			<spring:message
				code="screen.welcome.label.password.accesskey"
				var="passwordAccessKey" />
			<input type="text" name="password" value="" style="display: none" />
			<form:password

				cssClass="required"
				cssErrorClass="required"
				id="password"
				size="25"
				tabindex="2"
				path="password"
				accesskey="${passwordAccessKey}"
				htmlEscape="true"
				autocomplete="off" />


		</section>
        <section itemtype="auhenticationSGU" itemprop="hostname" style="display: hidden">
            <input type="hidden" name="hostname" value="${requestScope.hostname}" style="display: hidden !important" />
        </section>
		<section class="input_dimension" itemtype="auhenticationSGU" itemprop="company">
			<label class="label_login" for="company"><spring:message
					code="screen.welcome.login.label.company" /></label>
			<select
				id="companies" name="company" class="select" name="company" tabindex="3">
				<option value="">Selecione...</option>
			</select>

		</section>
		<section class="row btn-row" itemtype="auhenticationSGU" itemprop="button">
			<span id="capslock-on" style="display:none"><spring:message code="screen.capslock.on" /></span>
			<form:hidden
				id="type"
				path="type" />
			<input type="hidden" id="timezone" name="timezone" />
			<input
				type="hidden"
				id="warn"
				disabled="disabled"
				name="warn"
				value="false" />
			<input
				id="lt"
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
				name="submit"
				accesskey="l"
				value="<spring:message code="screen.welcome.button.login" />"
				tabindex="4" type="submit" />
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
requirejs(['com/core/i18n','com/controller/SGUForm','com/core/AuthenticationTypeManager'],function(p_i18n, p_SGUForm,p_authManager){
	p_i18n.put('screen.welcome.login.label.tab.username.password','<spring:message code="screen.welcome.login.label.tab.username.password" />');
	p_i18n.put('screen.welcome.select.label','<spring:message code="screen.welcome.select.label" />');

	$(function(){
		p_authManager.add('AUTHENTICATION_SGU',p_SGUForm);
	});
});
</script>
 -->