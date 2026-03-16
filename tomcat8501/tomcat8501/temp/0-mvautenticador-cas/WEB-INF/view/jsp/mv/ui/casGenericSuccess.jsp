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
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions"%>
<%@ taglib prefix="spring" uri="http://www.springframework.org/tags"%>
<html>
<head>
<link rel="stylesheet"
	href="<c:url value="css/mvtheme.min.css" />" />
<script type="text/javascript"
	src="<c:url value="/webjars/jquery/1.12.0/jquery.min.js" />"></script>
</head>
<body>

	<style>
.errors {
	margin: 0 auto;
	background: #fff9b2;
	background-image: url('./images/alert_warning.png');
	background-repeat: no-repeat;
	background-position: left;
	color: #3d414a;
	font-size: 11px;
	font-family: Tahoma, Arial, Helvetica, sans-serif;
	clear: both;
	overflow: hidden;
	border: solid 1px #f6e200;
	margin-top: 10px;
	background_box min-height: 30px;
	padding-left: 60px;
	padding-right: 10px;
	padding-bottom: 7px;
	padding-top: 7px;
	width: 280px;
	display: block;
}

.box {
	display: block;
	border-color: transparent;
	border-style: solid;
	border-width: 1px;
	padding-bottom: 15px;
	padding-top: 15px;
}

h2 {
	font-family: Tahoma, Arial, Helvetica, sans-serif;
	font-weight: normal;
	font-size: 13px;
	color: #9b9b9b;
	margin-top: 0;
}

<!-- /*
h3 {
	font-family: Tahoma, Arial, Helvetica, sans-serif;
	font-size: 0.9em;
	text-align: center;
}


.box {
	display: block;
	border-color: transparent;
	border-style: solid;
	border-width: 1px;
	margin: auto;
	height: 204px;
	width: 204px;
	padding: 7px;
	margin: 7px;
}

.box:HOVER {
	border-width: 1px;
	border-color: #71a3d0;
	-webkit-transition: all 0.5s ease-in-out;
	-moz-transition: all 0.5s ease-in-out;
	-o-transition: all 0.5s ease-in-out;
	transition: all 0.5s ease-in-out;
}



.col-md-3 {
	float: left;
}

.box-img {
	margin: auto;
	max-width: 128px;
	max-height: 128px;
	min-height: 64px;
	min-width: 64px;
	width: 100%;
	height: 100%;
	display: block;
}

.header-img {
	position: absolute;
	left: 50%;
	margin-left: -101px;
}

.header-logo {
	padding-top: 60px;
}

.principal {
	padding-top: 70px;
}

.title-menu {
	font-family: Tahoma, Arial, Helvetica, sans-serif;
	font-size: 0.9em;
	display: block;
	float: right;
	margin: 7px;
}
*/
.username {
	border-right-style: solid;
	border-right-width: 2px;
	padding-right: 7px;
}

.btn-logout {
	background-image: url("images/logout.png");
	background-repeat: no-repeat;
	background-position: left;
	padding-left: 21px;
	margin-right: 7px;
	margin-left: 7px;
	cursor: pointer;
	border-bottom-color: transparent;
	border-bottom-style: solid;
	border-bottom-width: 1px;
}

.btn-logout:HOVER {
	border-bottom-color: #71a3d0;
	-webkit-transition: all 0.5s ease-in-out;
	-moz-transition: all 0.5s ease-in-out;
	-o-transition: all 0.5s ease-in-out;
	transition: all 0.5s ease-in-out;
}
.box-disabled{
	display: block;
	border-color: transparent;
	border-style: solid;
	border-width: 1px;
	padding-bottom: 15px;
	padding-top: 15px;
}
.box {
	display: block;
	border-color: transparent;
	border-style: solid;
	border-width: 1px;
	padding-bottom: 15px;
	padding-top: 15px;
}

.box:HOVER {
	border-width: 1px;
	border-color: #71a3d0;
	-webkit-transition: all 0.5s ease-in-out;
	-moz-transition: all 0.5s ease-in-out;
	-o-transition: all 0.5s ease-in-out;
	transition: all 0.5s ease-in-out;
	cursor: hand;
}
-->
</style>

	<script type="text/javascript">
		$(document)
				.ready(
						function() {

							if (!window.location.origin) {
								window.location.origin = window.location.protocol
										+ "//"
										+ window.location.hostname
										+ (window.location.port ? ':'
												+ window.location.port : '');
							}

							$('#btn-logout')
									.on(
											'click',
											function(e) {
												var service = window.location.origin
														+ '<c:url value='/login'/>';
												window.location.href = '<c:url value="/logout?service=" />'
														+ service;
											});
						});

		function urlProduct(url) {
			var urlCheckAuthentication = '<c:url value="/v1/tickets" />';
			$.ajax(urlCheckAuthentication, {
				async : false,
				statusCode : {
					401 : function() {
						location.reload(true);
					}
				},
				success : function(result, status) {
					window.open(url);
				}
			});

		}
	//-->
	</script>
	<div class="container-fluid">
		<div class="row">
			<div class="col-md-12 pull-right">
				<div class="pull-right">
					<span class="username"><c:out value="${username}" /></span> <span
						id="btn-logout" class="btn-logout"> <spring:message
							code="screen.genericsuccess.exit" />
					</span>
				</div>
			</div>
		</div>
		<div class="row">
			<div class="col-xs-12 col-md-12" style="margin-top: 4%">
				<img class="img-responsive center-block"
					src="images/soul_simples.png" alt="SoulMV" />
			</div>
		</div>
		<div class="row" style="margin-top: 3%">
			<div class="container">
				<div class="row">
					<c:forEach items="${userAccountDetails.accountProducts}"
						var="accountProduct">
						<div class="clearfix visible-xs-block"></div>
						
							<c:choose>
								<c:when test="${empty accountProduct.urL}">
								<div class="col-sm-6 col-xs-12 col-md-3 col-lg-3 box-disabled">
									<img alt="" class="img-responsive center-block"
										src=".<spring:eval expression="@imageProductService.urlImageDisabledProduct(accountProduct.id)" />">
								</c:when>
								<c:otherwise>
								<div class="col-sm-6 col-xs-12 col-md-3 col-lg-3 box">
									<a onclick="urlProduct('${accountProduct.urL}')"> <img
										alt="" class="img-responsive center-block"
										src=".<spring:eval expression="@imageProductService.urlImageEnabledProduct(accountProduct.id)" />">
									</a>
								</c:otherwise>
							</c:choose>
							<h5 style="text-align: center;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;">${accountProduct.description}</h5>
						</div>
					</c:forEach>
				</div>
			</div>
		</div>
	</div>

	<c:if test="${empty userAccountDetails.accountProducts}">
		<div id="msg" class="errors">
			<h2>
				<spring:message
					code="screen.genericsuccess.notfoundproducts.heading" />
			</h2>
			<p>
				<spring:message
					code="screen.genericsuccess.notfoundproducts.message" />
			</p>
		</div>
	</c:if>
</body>
</html>
