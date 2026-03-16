<%--
  ~ Licensed to Jasig under one or more contributor license
  ~ agreements. See the NOTICE file distributed with this work
  ~ for additional information regarding copyright ownership.
  ~ Jasig licenses this file to you under the Apache License,
  ~ Version 2.0 (the "License"); you may not use this file
  ~ except in compliance with the License.  You may obtain a
  ~ copy of the License at the following location:
  ~
  ~   http://www.apache.org/licenses/LICENSE-2.0
  ~
  ~ Unless required by applicable law or agreed to in writing,
  ~ software distributed under the License is distributed on an
  ~ "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
  ~ KIND, either express or implied.  See the License for the
  ~ specific language governing permissions and limitations
  ~ under the License.
  --%>


<%@ page session="true"%>
<%@ page pageEncoding="UTF-8"%>
<%@ page contentType="text/html; charset=UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="spring" uri="http://www.springframework.org/tags"%>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions"%>

<jsp:directive.include file="includes/top.jsp" />

<script type="text/javascript">
	var messagens = new Array();
</script>

<!-- 
<style>

.content_from {
	width: 360px;
	margin: 0 auto;
	padding-top: 20px;
}

#principal {
	margin-left: -210px;
}

.input_dimension {
	width: 350px;
}

input.btn-submit {
	margin-left: 0px;
}

.title {
	background-color: #ececec;
	text-align: center;
	color: #676767;
	height: 22px;
	line-height: 22px;
}
.errors{
	width: 350px;
}


</style>
 -->

<form:form method="post" id="changePassword" commandName="${commandName}" htmlEscape="true"
	autocomplete="off">
	<div class="title" itemtype="changePasswordSGU">
		<h2 itemtype="changePasswordSGU" itemprop="subtitle">
			<c:choose>
			    <c:when test="${reason eq 'CHANGE'}">
            		<spring:message
            						code="screen.changePassword.change.heading" />
            	</c:when>
				<c:when test="${reason eq 'FORCE_CHANGE'}">
					<spring:message
						code="screen.denychangepassowrd.forcerchange.heading" />
				</c:when>
				<c:otherwise>
					<spring:message code="screen.denychangepassowrd.expired.heading" />
				</c:otherwise>
			</c:choose>
		</h2>
	</div>
	<div class="background_box " itemtype="changePasswordSGU">
		<div id="context_login" class="content_from" itemtype="changePasswordSGU">
			<section class="input_dimension" itemtype="changePasswordSGU" itemprop="username">
				<label class="label_login" for="username"> <spring:message
						code="screen.welcome.label.netid" />
				</label>
				<spring:message code="screen.welcome.label.netid.accesskey"
					var="userNameAccessKey" />
				<form:input cssClass="required" cssErrorClass="required"
					id="username" size="25" tabindex="1"
					style="text-transform:uppercase" accesskey="${userNameAccessKey}"
					path="username" autocomplete="off" htmlEscape="true"
					readonly="true" />
			</section>
			<section class="input_dimension" itemtype="changePasswordSGU" itemprop="oldPassword">
				<label id="" class="label_login" for="oldPassword"> <spring:message
						code="screen.changePassword.form.label.password.old" />
				</label>
				<spring:message
					code="screen.changePassword.form.label.password.old.accesskey"
					var="oldpasswordAccessKey" />
				<form:password cssClass="required" cssErrorClass="required"
					id="oldPassword" size="25" tabindex="2" path="oldPassword"
					accesskey="${oldpasswordAccessKey}" htmlEscape="true"
					autocomplete="off" />
			</section>
			<section class="input_dimension" itemtype="changePasswordSGU" itemprop="newPassword">
				<label id="" class="label_login" for="newPassword"> <spring:message
						code="screen.changePassword.form.label.password.new" />
				</label>
				<spring:message
					code="screen.changePassword.form.label.password.new.accesskey"
					var="newPasswordAccessKey" />
				<form:password cssClass="required" cssErrorClass="required"
					id="newPassword" size="25" tabindex="3" path="newPassword"
					accesskey="${newPasswordAccessKey}" htmlEscape="true"
					autocomplete="off" />
			</section>
			<section class="input_dimension" itemtype="changePasswordSGU" itemprop="confirmNewPassword">
				<label id="" class="label_login" for="confirmNewPassword"> <spring:message
						code="screen.changePassword.form.label.password.confirm" />
				</label>
				<spring:message
					code="screen.changePassword.form.label.password.confirm.accesskey"
					var="confirmNewPasswordAccessKey" />
				<form:password cssClass="required" cssErrorClass="required"
					id="confirmNewPassword" size="25" tabindex="4"
					path="confirmNewPassword"
					accesskey="${confirmNewPasswordAccessKey}" htmlEscape="true"
					autocomplete="off" />
			</section>
			<section class="row btn-row" itemtype="changePasswordSGU" itemprop="button">
				<input type="hidden" name="execution" value="${flowExecutionKey}" />
				<input id="eventId" type="hidden" name="_eventId" value="submit" />
				<input type="hidden" name="lt" value="${loginTicket}" />
				<c:if test="${enableButtonCancel}">
				<input
					id="btnCancel" class="btn-submit" name="submit" accesskey="l"
					value="<spring:message code="screen.changePassword.form.button.cancel" />"
					tabindex="6" type="button" />
			    </c:if>
				<input id="btnChange"
					class="btn-submit" name="submit" accesskey="l"
					value="<spring:message code="screen.changePassword.form.button.change" />"
					tabindex="5" type="submit" />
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
	</div>
</form:form>
<script type="text/javascript">
require(['jquery','com/core/ErrorInterface', 'com/controller/ChangePasswordForm'],function($jq,errorInterface){
	window.$ = window.jQuery = $jq;
	
	var configError  ={
			renderTo:$('#changePassword')
			,items:[]
	};
			
	window.errors = new errorInterface.ErrorInterface(configError);
	
	var changePasswordForm= require('com/controller/ChangePasswordForm');
	new changePasswordForm.ChangePasswordForm();
});		
</script>		

<jsp:directive.include file="includes/bottom.jsp" />