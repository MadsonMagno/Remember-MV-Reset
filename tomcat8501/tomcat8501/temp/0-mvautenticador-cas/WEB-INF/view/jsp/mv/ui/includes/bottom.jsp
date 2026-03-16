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


</div>
<!-- END #content -->
	<div id="session-timeout-message" class="background_box" style="display: none;" itemtype="defaultMessage">
		<div class="content_from" itemtype="defaultMessage">
		<h2 itemtype="defaultMessage" itemprop="subtitle">
			<spring:message code="web.session.timeout.heading" />
		</h2>
		<p itemtype="defaultMessage" itemprop="detail">
			<spring:message code="web.session.timeout.message" />
		</p>
		<section class="row btn-row" itemtype="defaultMessage" itemprop="button">
			<input id="btnRefresh"
					class="btn-submit" name="submit" accesskey="l"
					value="<spring:message code="web.session.timeout.button.change" />"
					tabindex="4" type="button" onclick="window.location.reload();" />
		</section>	
		</div>
	</div>
</div>
<!-- END #principal -->

<!--<footer>
    <div class="version">
	    <spring:eval expression="@versionProperties.getProperty('system.version')" />
    </div>
    <div class="logo">
        <img src="images/marca_MV.svg" alt="MV">
    </div>
</footer>-->

<footer>
    <div class="version">
	    <spring:eval expression="@versionProperties.getProperty('system.name')" /> | <spring:message code="screen.bottom.version" /> <spring:eval expression="@versionProperties.getProperty('system.version')" />
    </div>
    <!--<img src="images/marca_MV.svg" alt="MV">-->
</footer>

<script type="text/javascript">
<c:if test="${pageContext.session != null}">	
	var secondsBeforeExpire = ${pageContext.session.maxInactiveInterval};	
		setTimeout(function() {
		$('#content').empty();
		$("#session-timeout-message").show( 'drop', { direction: 'down' }, 1000 );
	}, secondsBeforeExpire * 1000);

</c:if>

</script>

</body>
</html>


