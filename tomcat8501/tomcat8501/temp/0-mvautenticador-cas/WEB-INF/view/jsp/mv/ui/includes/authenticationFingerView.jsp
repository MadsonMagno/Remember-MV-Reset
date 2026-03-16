<style>
<!--
ul{
padding-left: 0px;
}

a.startFingerLink:visited {
	color: blue;
}

section[itemprop=username][itemtype=auhenticationFinger] {
	width: 190px;
	height: auto;
	float: left;
	margin-top: 0px;
}

section[itemprop=finger][itemtype=auhenticationFinger] {
	float: right;
	height: auto;
}

section[itemprop=username][itemtype=auhenticationFinger] input {
	width: 190px;
	height: 22px;
	text-transform: uppercase;
}

section[itemprop=company][itemtype=auhenticationFinger] {
	width: 190px;
	height: auto;
	float: left;
	margin-top: 0px;
}

section[itemprop=company][itemtype=auhenticationFinger] select {
	width: 190px;
	height: 22px;
}
-->
</style>

<script id="AUTHENTICATION_FINGER" type="text/x-jquery-tmpl">
<form:form method="post" id="AUTHENTICATION_FINGERForm"
	commandName="${commandName}" htmlEscape="true" autocomplete="off">
	<div id="context_login" class="content_from">
		<h2 itemtype="auhenticationFinger" itemprop="subtitle">
			<spring:message code="screen.welcome.finger.instructions" />
		</h2>
		<section itemprop="finger" itemtype="auhenticationFinger">
			<img id="fingerImage"  height="120" width="100" border="1"/>
		</section>
		<section class="input_dimension" itemtype="auhenticationFinger" itemprop="username">
			<label class="label_login"
				   for="username">
						<spring:message code="screen.welcome.label.netid" />
			</label>
			<spring:message code="screen.welcome.label.netid.accesskey"
				var="userNameAccessKey" />
			<form:input cssClass="required" cssErrorClass="required"
				id="username" size="25" tabindex="1"
				accesskey="${userNameAccessKey}" path="username" autocomplete="off"
				htmlEscape="true" />
		</section>
		<section class="input_dimension" itemtype="auhenticationFinger" itemprop="company">
			<label class="label_login" for="company"><spring:message
					code="screen.welcome.login.label.company" /></label>
			<select
				id="companies" name="company" class="select" name="company" tabindex="2">
				<option value="">Selecione...</option>
			</select>
		</section>
		<section class="row btn-row">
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
				type="hidden" name="lt"
				value="${loginTicket}" />
			<input
				type="hidden"
				name="execution"
				value="${flowExecutionKey}" />
			<input
				id="minutia"
				type="hidden" name="password" />
			<input
				type="hidden"
				name="_eventId"
				value="submit" />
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