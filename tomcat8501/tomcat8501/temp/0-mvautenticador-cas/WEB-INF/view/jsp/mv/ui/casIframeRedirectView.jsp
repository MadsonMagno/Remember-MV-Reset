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
<%@ page language="java" session="false"%>

<jsp:directive.include file="includes/top.jsp" />

<c:if test="${!requestScope.startLas}">
<script type="text/javascript">
    require(["jquery"],
        function($) {
        $(document).ready(function() {
            top.location.href = '<c:out value="${requestScope.response.url}"/>';
	    });
	});
</script>
</c:if>

<c:if test="${requestScope.startLas}">
<script type="text/javascript" src="webjars/requirejs/2.1.5/require.js"></script>
<script type="text/javascript" src="js/app/js/lib/reflect-metadata/0.1.10/Reflect.js"></script>
<script type="text/javascript" src="js/las/config.js"></script>
<script type="text/javascript">
        var globalLas = window;
        var errorMessage = '';
        require(["las-update", "las-soul-template", "jquery"],
        function(Core, SoulTemplate, $) {
            $('#msg').hide();
            $('#msgErrorToken').hide();

            var las = Core.las;
            var SoulTemplate = SoulTemplate.SoulTemplate;
            var globalLas = window;

            las.configure(function(config) {
                    config
                            .withDefaults()
                            .withTemplate(SoulTemplate)
                            .withServices()
            });

            las.start().then(function(){
                 console.log("las: " + las.hostname)
                 var session = '<c:out value="${requestScope.session}"/>';
                 var cnpj = '<c:out value="${requestScope.cnpj}"/>';
                 var username = '<c:out value="${requestScope.username}"/>';

                var url = 'authentication/api/license/'+las.hostname+'/'+session+'/'+username+'/'+cnpj;
                $.ajax({
                    cache: false,
                    url: url,
                    type: "GET",
                    dataType: "json",
                    async: false,
                    success: function(response) {
                        if(response.data == null && response.data == null && response.info.errorMessage != null){
                            document.getElementById("divError").innerHTML = response.info.errorMessage;
                             $('#msg').hide();
                             $('#msgErrorToken').show();
                        }else{
		    	             if (response.data.ok){
                                 $('#msg').show();
                                 $('#msgErrorToken').hide();

                                 setTimeout(top.location.href = '<c:out value="${requestScope.response.url}"/>', 3000);
                             }else{
                                 document.getElementById("divError").innerHTML = response.data.message;
                                 $('#msg').hide();
                                 $('#msgErrorToken').show();
                             }
                         }
                    },
                    error: function(response) {
                            if (response.data.ok){
                                $('#msg').show();
                                $('#msgErrorToken').hide();

                                setTimeout(top.location.href = '<c:out value="${requestScope.response.url}"/>', 3000);
                            }else{
                                document.getElementById("divError").innerHTML = response.data.message;
                                $('#msg').hide();
                                $('#msgErrorToken').show();
                            }
                        }
                });

            })
            .catch(function(){
                document.getElementById("divError").innerHTML = "Ocorreu um erro no License. Entre em contato com o administrador.";
                $('#msg').hide();
                $('#msgErrorToken').show();
            });
        });


</script>
</c:if>

<div id="msg" class="background_box" itemtype="defaultMessage">
    <div class="content_from" itemtype="defaultMessage">
        <h2 itemtype="defaultMessage" itemprop="subtitle">
            <spring:message code="screen.redirect.header" />
        </h2>
        <p itemtype="defaultMessage" itemprop="detail">
            <spring:message code="screen.redirect.success" />
        </p>
    </div>
</div>

<div id="msgErrorToken" class="background_box" itemtype="defaultMessage">
    <div id="divError" class="content_from" itemtype="defaultMessage">
        <p itemtype="defaultMessage" itemprop="detail">
        </p>
    </div>
</div>

<jsp:directive.include file="includes/bottom.jsp" />
