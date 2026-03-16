<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<jsp:directive.include file="includes/top.jsp" />
<div id="msg" class="background_box">
	<div class="content_from">
		<h2>
			<c:choose>
			    <c:when test="${reason eq 'CHANGE'}">
            					<spring:message
            						code="screen.denychangepassowrd.change.heading" />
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
		<p>
			<spring:message code="screen.denychangepassowrd.message" />
		</p>
	</div>
</div>
<jsp:directive.include file="includes/bottom.jsp" />