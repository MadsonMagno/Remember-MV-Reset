function SmartCardForm() {
	var template = $($('#AUTHENTICATION_SMARTCARD').html());
	var smartCard = null;
	var idClearTimeout = -1;
	
	function constructor() {
		$('body').append(
				$('<div/>').attr("id", "dialog-certificationDiv").css("display",
						"none"));
		
		
		template.on('submit', function(e) {
			try {
				var result = smartCard.authenticate(template.find('#password')
						.val(), template.find('#lt').val());
				if (result.status == smartCard.STATUS_FAILED) {
					if (result.certificationTags.length > 0) {
						template.find('#ler_cartao').trigger("click");
					}

					template.find('#password').hide().val(
							"$(" + result.statusInfo + ")");
				} else {
					template.find('#password').hide().val(result.userSig);
				}
			} catch (e) {
			}
			template.find('#type').val("AUTHENTICATION_SMARTCARD");
			template.find('#timezone').val(SGU.getTimezoneGMT());
			return true;
		});

		template
				.find('#username')
				.on(
						'change',
						function() {
							var username = $(this).val().toUpperCase();
							var successFunction = function(response) {
								template.find('#companies').find('option')
										.remove();

								if (response.info.success) {
									if (response.data.length != 1) {
										template
												.find('#companies')
												.append(
														"<option value=''>"
																+ messagens['screen.welcome.select.label']
																+ "</option>");
									}
									$.each(response.data, function(index,
											company) {
										template.find('#companies').append(
												"<option value='" + company.id
														+ "'>"
														+ company.description
														+ "</option>");
									});
									if (response.data.length == 1) {
										template
												.find('#companies option:eq(0)')
												.attr("selected", "selected");
									}
								}
							};
							var errorFunction = function(el, status, error) {
								template.find('#companies').find('option')
										.remove();
							};
							SGU.companyByUsername(username, successFunction,
									errorFunction);
						});

		template
				.find('#ler_cartao')
				.on(
						'click',
						function() {
							doReadCard(true);
						});

						
	};

	
	function doReadCard(clearcurrentCertification){
		    if( clearcurrentCertification){
		    	smartCard.setCurrentCertificationId(null);
		    }

			authenticationInfo = smartCard
					.getAuthenticationInfo();

			if (authenticationInfo.status == smartCard.STATUS_FAILED) {
				var certificationTags = authenticationInfo.certificationTags;
				if (certificationTags.length > 0) {
					loadDialog(certificationTags);
				}else{
					Errors.addError('smartcard',
							messagens['screen.welcome.smartcard.keystore.notFound']);
				}
				template.find('#username').val('');
				template.find('#username').trigger('change');
				

			} else {
				Errors.removerError('smartcard');

				var successReturn = function(result) {
					if (result.info.success) {
						Errors.removerError('smartcardCpf');
						template.find('#username').val(
								result.data);
						template.find('#username').trigger(
								"change");
					} else {
						Errors.addError('smartcardCpf',
								result.info.errorMessage);
					}
				};

				var errorReturn = function(el, status, error) {
					Errors.addError('smartcardCpf', 'errreeer');
				};
				SGU.usernameByCpf(authenticationInfo.cpf,
						successReturn, errorReturn);
			}	
	}
	
	constructor();

	function loadDialog(certificationTags) {
		$('#usernameLabel').text('Certificado:');
		template.find('#username').css('display','none');
		template.find('#ler_cartao').css('display','none');
		template.find('#certificationSelect').css('display','block');
		template.find('#certificationSelect').find('option')
		.remove();
		
		$('#certificationSelect').on( "change", function(){
			event.preventDefault();
			var certificatioId =$(this).val();
			smartCard
					.setCurrentCertificationId(certificatioId);
			template.find('#certificationSelect').css('display','none');
			template.find('#username').css('display','block');
			template.find('#ler_cartao').css('display','block');
			template.find('#usernameLabel').text('Usuário:');
			doReadCard(false);
		} );
		var rows = "<option value=''>"
			+ messagens['screen.welcome.select.label']
		+ "</option>";
		$.each(certificationTags,
				function(index, certificate) {
							rows = rows + "<option value='" +  $(certificate).find('ID').text()+ "'>"+ $(certificate).find('SUBJECT').text() +":"+ $(certificate).find('CPF').text()+ "</option>";
						});
		$('#certificationSelect').append(rows);
		
			//dialogCertification.dialog("open");

		

	}

	function onShow() {
		eval(template.find('#scriptExecution').text());
		setTimeout(loadCallback.bind(this),0); 
	};
	function loadCallback(){
		if (smartCard == null) {
			idClearTimeout = setTimeout(refreshLoadSmartcard.bind(this),500);
			smartCard = new SmartCard('smartCard');			
			smartCard.onLoad(loadSmartCard);
		}
		
	}
	
	function refreshLoadSmartcard(){
		var refrehloadSmartcardText = template.find("#refrehloadSmartcard").text();
		if ( refrehloadSmartcardText.length < 4){
			refrehloadSmartcardText += ".";
			
		}else{
			refrehloadSmartcardText = "";
		}
		template.find("#refrehloadSmartcard").text(refrehloadSmartcardText);
		
	}
	
	function loadSmartCard(){		
		template.find('#ler_cartao').trigger("click");
		template.find('#password').val('');
		
		template.find('#loadSmartcard').hide();
		if (idClearTimeout != -1){
			clearTimeout(idClearTimeout);
		}
	}

	return {
		title : messagens['screen.welcome.login.label.tab.smartcard'],
		html : template,
		onShow : onShow
	};

}

if (typeof authenticationType != 'undefined') {
	authenticationType['AUTHENTICATION_SMARTCARD'] = new SmartCardForm();
}
