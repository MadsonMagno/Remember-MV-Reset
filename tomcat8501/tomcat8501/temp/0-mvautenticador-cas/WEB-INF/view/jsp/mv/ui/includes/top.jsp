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
	<div id="principal">
		<header id="logo_mvsso" class="logomvsso">
		    <div>
		        <img src="images/marca_MV.svg" style="height:75px" alt="MV">
		    </div>
			<!--<p><span class="mv">mv</span><span class="sso">sso</span></p>-->
		</header>
		<div id="content">
