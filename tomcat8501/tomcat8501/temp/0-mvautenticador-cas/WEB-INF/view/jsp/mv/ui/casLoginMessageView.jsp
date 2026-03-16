<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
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

<div id="msg" class="background_box" itemtype="defaultMessage">
	<div class="content_from" itemtype="defaultMessage">
		<h2 itemtype="defaultMessage" itemprop="subtitle">
			<spring:message code="screen.loginmessage.heading" />
		</h2>

		<c:forEach items="${messages}" var="message">
			<p itemtype="defaultMessage" itemprop="detail">${message.text}</p>
		</c:forEach>
        <section class="row btn-row" itemprop="button">
    	    <input class="btn-continue"
    				name="submit"
    				value="<spring:message
    				code="screen.loginmessage.button.continue" />"
    				tabindex="4" type="button"  onclick="window.location.href='login?execution=${flowExecutionKey}&_eventId=proceed'"/>
    	</section>
	</div>
</div>
<jsp:directive.include file="includes/bottom.jsp" />
