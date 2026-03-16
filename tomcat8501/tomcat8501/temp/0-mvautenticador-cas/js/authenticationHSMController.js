function HSMForm() {
	var template = $($('#AUTHENTICATION_HSM').html());
	var smartCard = null;
	var cpf = null;
	var idClearTimeout = -1;
	function constructor() {
		$('body').append(
				$('<div/>').attr("id", "dialog-certificationDiv").css(
						"display", "none"));

		template.on('submit', function(e) {
			try {
				var result = smartCard.authenticate(template.find('#password')
						.val(), template.find('#lt').val(),cpf);
				if (result.status == smartCard.STATUS_FAILED) {
					if (result.certificationTags.length > 0) {
						//template.find('#ler_cartao').trigger("click");
					}

					template.find('#password').hide().val(
							"$(" + result.statusInfo + ")");
				} else {
					template.find('#password').hide().val(result.userSig);
				}
			} catch (e) {
			}
			template.find('#type').val("AUTHENTICATION_HSM");
			template.find('#timezone').val(SGU.getTimezoneGMT());
			return true;
		});

		template
				.find('#username')
				.on(
						'change',
						function() {
							var username = $(this).val().toUpperCase();
							if (username.trim() == ''){
								return;
							}
							var successCpfFunction = function(result) {

								if (result.info.success) {
									Errors.removerError('smartcardCpf');
									cpf = result.data;

									var successCompanyFunction = function(
											response) {
										template.find('#companies').find(
												'option').remove();

										if (response.info.success) {
											if (response.data.length != 1) {
												template
														.find('#companies')
														.append(
																"<option value=''>"
																		+ messagens['screen.welcome.select.label']
																		+ "</option>");
											}
											$
													.each(
															response.data,
															function(index,
																	company) {
																template
																		.find(
																				'#companies')
																		.append(
																				"<option value='"
																						+ company.id
																						+ "'>"
																						+ company.description
																						+ "</option>");
															});
											if (response.data.length == 1) {
												template
														.find(
																'#companies option:eq(0)')
														.attr("selected",
																"selected");
											}
										}
									};

									var errorCompanyFunction = function(el,
											status, error) {
										template.find('#companies').find(
												'option').remove();
									};

									SGU.companyByUsername(username,
											successCompanyFunction,
											errorCompanyFunction);

								} else {
									Errors.addError('smartcardCpf',
											result.info.errorMessage);
								}

							};

							var errorCpfFunction = function(result) {
								Errors.addError('smartcardCpf',
										result.info.errorMessage);
							};

							SGU.cpfByUsername(username, successCpfFunction,
									errorCpfFunction);
						});
		
	};


	constructor();

	function loadDialog(certificationTags) {
		$('#usernameLabel').text('Certificado:');
		template.find('#username').css('display', 'none');		
		template.find('#certificationSelect').css('display', 'block');
		template.find('#certificationSelect').find('option').remove();

		$('#certificationSelect').on("change", function() {
			event.preventDefault();
			var certificatioId = $(this).val();
			smartCard.setCurrentCertificationId(certificatioId);
			template.find('#certificationSelect').css('display', 'none');
			template.find('#username').css('display', 'block');			
			template.find('#usernameLabel').text('Usuário:');			
		});
		var rows = "<option value=''>"
				+ messagens['screen.welcome.select.label'] + "</option>";
		$.each(certificationTags, function(index, certificate) {
			rows = rows + "<option value='" + $(certificate).find('ID').text()
					+ "'>" + $(certificate).find('SUBJECT').text() + ":"
					+ $(certificate).find('CPF').text() + "</option>";
		});
		$('#certificationSelect').append(rows);

		// dialogCertification.dialog("open");

	}

	
	
	function onShow() {
		eval(template.find('#scriptExecution').text());		
		setTimeout(loadCallback.bind(this),0); 
		
	};

	function loadCallback(){
		if (smartCard == null) {			
			idClearTimeout = setTimeout(refreshLoadSmartcard.bind(this),500);			
			smartCard = new SmartCard('hsm');
			smartCard.onLoad(loadSmartCard);			
		}
		template.find('#username').trigger("change");
		template.find('#password').val('');
	}
	function loadSmartCard(){
		if(typeof hsmUrl !== 'undefined' && hsmUrl != ''){
			smartCard.setRemoteHsmURL(hsmUrl);
		}
		template.find('#loadSmartcard').hide();
		if (idClearTimeout != -1){
			clearTimeout(idClearTimeout);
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
	
	return {
		title : messagens['screen.welcome.login.label.tab.hms'],
		html : template,
		onShow : onShow
	};

}

if (typeof authenticationType != 'undefined') {
	authenticationType['AUTHENTICATION_HSM'] = new HSMForm();
}
