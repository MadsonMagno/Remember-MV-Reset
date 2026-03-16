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
			<spring:message code="screen.change.credential.success.header" />
		</h2>
		<p itemtype="defaultMessage" itemprop="detail">
			<spring:message code="screen.change.credential.success.description" />
			<c:choose>
			 <c:when test="${requestScope.response != null}">
			    <br>
                <spring:message code="screen.change.credential.success.redirect" />
              </c:when>
             <c:otherwise>
                <br>
            	<spring:message code="screen.change.credential.success.window.close" />
            </c:otherwise>
            </c:choose>
		</p>
	</div>
</div>
</div>
	<script type="text/javascript">
		setTimeout(function() {
		<c:choose>
		 <c:when test="${requestScope.response != null}">
		    window.location.href='<c:out value="${requestScope.response.url}"/>';
         </c:when>
		 <c:otherwise>
		    window.close();
	     </c:otherwise>
	     </c:choose>
	    }, 3000);
	 </script>
</div>
