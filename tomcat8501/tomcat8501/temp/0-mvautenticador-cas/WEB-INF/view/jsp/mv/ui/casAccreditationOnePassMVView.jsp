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

<style>

.title {

	text-align: center;
	height: 22px;
	line-height: 20px;
	font-size:18;
}
.title2 {
	text-align: center;
	height: 22px;
	line-height: 22px;
	font-size:14;
}
div.message-wrapper {
    margin: auto 10px auto 10px;
    display: flex;
    justify-content: center;
    width: 90%;
    background-color: #ffffff;
}
.errors{
	width: 350px;
}

a.accredit div {
    display: table-cell;
    vertical-align: middle;
    text-align: center;
    padding: 20px;
    padding-bottom: 0px;
    font-size: 16px;
    text-align: center;
}


</style>


<%@ page pageEncoding="UTF-8"%>
<%@ page contentType="text/html; charset=UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="spring" uri="http://www.springframework.org/tags"%>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions"%>

<html lang="en">
<head>
<meta charset="UTF-8" />
<meta http-equiv="X-UA-Compatible" content="IE=9" />
<meta http-equiv="cache-control" content="max-age=0" />
<meta http-equiv="cache-control" content="no-cache" />
<meta http-equiv="expires" content="0" />
<meta http-equiv="expires" content="Tue, 01 Jan 1980 1:00:00 GMT" />
<meta http-equiv="pragma" content="no-cache" />
<title><spring:message code="screen.welcome.login.title" /></title>
<spring:theme code="standard.custom.css.file" var="customCssFile" />

<link rel="stylesheet" href="<c:url value="css/default-mv.css" />" />
<!--<link rel="stylesheet"
	href="<c:url value="css/default-mv-portlet.css" />"
	media="screen and (max-width: 500px)" />-->
<link rel="icon" href="<c:url value="/favicon.ico" />"
	type="image/x-icon" />
<!--[if lte IE 9]>
    <script type="text/javascript"
	src="<c:url value="/js/lib/html5shiv/3.6.1/html5shiv.js" />"></script>
	<script type="text/javascript"
	src="<c:url value="js/lib/respond/respond.js" />"></script>
  <![endif]-->
<!--<script src="https://cdn.jsdelivr.net/npm/js-cookie@2/src/js.cookie.min.js"></script>-->
<script type="text/javascript" src="webjars/requirejs/2.1.5/require.js"></script>
<script type="text/javascript">
var base_url = '<c:out value="${pageContext.servletContext.contextPath}" />';

var version = '<spring:eval expression="@versionProperties.getProperty('system.version')" />';
require.config({
		baseUrl:base_url +'/js/app'
		,urlArgs : "v='"+version + "'"
		,paths:{
		'jquery':base_url+'/webjars/jquery/1.12.0/jquery.min'
		,'deployJava':base_url+ '/js/lib/deployjava/deployJava'
		}
});
</script>
</head>
<body>
    <div class="blue-stripe"></div>
	<div id="principal" style=" height: 390px !important">
		<header id="logo_mvsso" class="logomvsso">
		    <div>
		        <img src="images/marca_MV.svg" style="height:75px" alt="MV">
		    </div>
			<!--<p><span class="mv">mv</span><span class="sso">sso</span></p>-->
		</header>
		<div id="content">

<div id="title" class="title">
<spring:message code="screen.welcome.accreditation.instructions"/>
</div>
 <div class="div.message-wrapper">
                <a class="accredit light" >
                    <div><spring:message code="screen.welcome.accreditation.instructions.senha"/></div>
                </a>
 </div>

<form:form method="post" id="ACCREDITATION_ONEPASSMVForm" enctype="application/x-www-form-urlencoded"
	commandName="${commandName}" htmlEscape="true" autocomplete="off" style="height:2rem !important">
	<div id="context_login" class="content_from">

		<section class="input_dimension" itemtype="accreditationOnePassMv" itemprop="username">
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

		<section class="input_dimension" itemtype="accreditationOnePassMv" itemprop="password">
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


		<section class="row btn-row" itemtype="accreditationOnePassMv" itemprop="button">
			<input
				type="hidden"
				name="execution"
				value="${flowExecutionKey}" />
			<input
				type="hidden"
				name="_eventId"
				value="submit" />
			<input id="btnAccreditation"
			    class="btn-submit"
				name="submit"
				accesskey="l"
				value="<spring:message code="screen.welcome.accreditation.instructions.btn" />"
				tabindex="4" type="submit" />
		</section>
		<div id="scriptExecution" style="display: none;" class="erros">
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

<jsp:directive.include file="includes/bottom.jsp" />
