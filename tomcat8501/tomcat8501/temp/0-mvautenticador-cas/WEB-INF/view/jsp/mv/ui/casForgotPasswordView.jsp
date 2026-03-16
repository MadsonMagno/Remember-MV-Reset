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
<script type="text/javascript">
    var pkgRequire = ['jquery'];
    require(pkgRequire, function(jquery){
        window.$ = window.JQuery = jquery;

        $('#username, #email').keyup(function() {
          var textLength = $(this).val().length;
          if(textLength < 20) {
            $(this).css('font-size', '100%');
          } else if (textLength < 25 ) {
            $(this).css('font-size', '80%');
          } else {
            $(this).css('font-size', '70%');
          }
        });
    });
</script>

<c:choose>
    <c:when test="${state == 'invalid'}">
        <div class="content_from">
            <h2><spring:message code='${detail}' /></h2>
            <section class="row btn-row">
                <input class="btn-submit"
                    name="submit"
                    value="<spring:message code='screen.welcome.bioid.button.back' />"
                    type="button"
                    onclick="window.location.href = window.location.href"/>
            </section>
        </div>
    </c:when>
    <c:when test="${state == 'error'}">
        <div class="content_from">
            <h2><spring:message code='${detail}' /></h2>
            <section class="row btn-row">
                <input class="btn-submit"
                    name="submit"
                    value="<spring:message code='screen.welcome.bioid.button.back' />"
                    type="button"
                    onclick="window.location.href = window.location.href"/>
            </section>
        </div>
    </c:when>
    <c:when test="${state == 'success'}">
        <script type="text/javascript">
        (function(){
           setTimeout(function(){
             window.location = window.location.pathname.replace('forgot','login');
           },5000); /* 1000 = 1 second*/
        })();
        </script>
        <div class="content_from">
            <h2><spring:message code='${detail}' /></h2>
            <h2><spring:message code="screen.forgot.redirect"/></h2>
        </div>
    </c:when>
    <c:when test="${state == 'new'}">
        <form:form id="newPasswordForm" commandName="${commandName}" method="post" autocomplete="off">
            <div class="content_from">
                <h2 style="text-align: center;">
                    <spring:message code="screen.newPassword.title" />
                </h2>

                <section class="input_dimension">
                    <label class="label_login" for="username">
                        <spring:message code="screen.welcome.label.netid" />
                    </label>
                    <form:input cssClass="required" cssErrorClass="required"
                        id="username" size="25" tabindex="1" style="text-transform:uppercase"
                        path="username" autocomplete="off" htmlEscape="true" />
                    <input type="text" name="not-an-username" value="" style="display: none" />
                </section>

                <section class="input_dimension">
                    <label class="label_password" for="password">
                        <spring:message code="screen.changePassword.form.label.password.new" />
                    </label>
                    <form:password cssClass="required" cssErrorClass="error" id="password" size="25" tabindex="2" path="password" htmlEscape="true" autocomplete="off" />
                </section>

                <section class="input_dimension">
                    <label class="label_password" for="confirmPassword">
                        <spring:message code="screen.changePassword.form.label.password.confirm" />
                    </label>
                    <form:password cssClass="required" cssErrorClass="error" id="confirmPassword" size="25" tabindex="2" path="confirmPassword" htmlEscape="true" autocomplete="off" />
                </section>

                <section class="row btn-row">
                    <input type="hidden" name="_eventId" value="submit" />
                    <input type="hidden" name="execution" value="${flowExecutionKey}" />
                    <input class="btn-submit"
                        name="submit"
                        accesskey="l"
                        value="<spring:message code='screen.welcome.bioid.button.continue' />"
                        tabindex="3" type="submit" />
                </section>
            </div>
        </form:form>
    </c:when>
    <c:when test="${state == 'form'}">
        <form:form id="forgotPasswordForm" commandName="${commandName}" method="post" autocomplete="off">
            <div class="content_from">
                <h2 style="text-align: center;">
                    <spring:message code="screen.forgot.title" />
                </h2>

                <section class="input_dimension">
                    <label class="label_login" for="username">
                        <spring:message code="screen.welcome.label.netid" />
                    </label>
                    <form:input cssClass="required" cssErrorClass="required"
                        id="username" size="25" tabindex="1" style="text-transform:uppercase"
                        accesskey="${userNameAccessKey}" path="username" autocomplete="off" htmlEscape="true" />
                    <input type="text" name="not-an-username" value="" style="display: none" />
                </section>

                <section class="input_dimension">
                    <label class="label_email" for="email">
                        <spring:message code="screen.forgot.email" />
                    </label>
                    <form:input cssClass="required" cssErrorClass="required"
                        id="email" size="50" tabindex="2" style="text-transform:uppercase"
                        accesskey="${emailAccessKey}" path="email" autocomplete="off" htmlEscape="true" />
                    <input type="text" name="not-an-email" value="" style="display: none" />
                </section>

                <section class="row btn-row">
                    <input type="hidden" name="_eventId" value="submit" />
                    <input type="hidden" name="execution" value="${flowExecutionKey}" />
                    <input class="btn-submit"
                        name="submit"
                        accesskey="l"
                        value="<spring:message code='screen.welcome.bioid.button.continue' />"
                        tabindex="3" type="submit" />
                </section>
            </div>
        </form:form>
    </c:when>
</c:choose>

<jsp:directive.include file="includes/bottom.jsp" />
