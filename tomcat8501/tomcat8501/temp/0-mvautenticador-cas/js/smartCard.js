function SmartCard(id) {

	this.STATUS_FAILED = 'FAILED';
	this.STATUS_SUCCESS = 'SUCCESS';
	this.currentKeystoreId = null;
	var idSmartCard = id;
	var _certificationId = null;
	var _loadKeyStoreXml = null;
	
	function docWriteWrapper(func) {
		var writeTo = document.createElement('del'), oldwrite = document.write, content = '';
		writeTo.id = "me";
		document.write = function(text) {
			content += text;
		};
		func();
		writeTo.innerHTML += content;
		document.write = oldwrite;
		document.body.appendChild(writeTo);
	}

	/*
	 * Formata a data passado por parametro para o formato do protocolo do
	 * applet <TIME>YYMMDDhhmmss</TIME>
	 * 
	 */
	function formatDate(nowDate) {		
		var day = nowDate.getDay() < 10 ? "0" + nowDate.getDay() : nowDate
				.getDay().toString();
		var month = nowDate.getMonth() + 1 < 10 ? "0"
				+ (nowDate.getMonth() + 1) : (nowDate.getMonth() + 1)
				.toString();
		var year = nowDate.getFullYear().toString().substr(2, 2);
		var hour = nowDate.getHours() < 10 ? "0" + nowDate.getHours() : nowDate
				.getHours().toString();
		var minute = nowDate.getMinutes() < 10 ? "0" + nowDate.getMinutes()
				: nowDate.getMinutes().toString();
		var second = nowDate.getSeconds() < 10 ? "0" + nowDate.getSeconds()
				: nowDate.getSeconds().toString();

		// YYMMDDhhmmss
		return year + month + day + hour + minute + second;

	}

	/*
	 * Gera um random no formato do protocolo do applet <RANDOMNONCE></RANDOMNONCE>
	 * 
	 */
	function generateRandomOnce() {
		return Math.floor((Math.random() * 10000000) + 1);
	}

	function createDoc(authenticationInfo,loginTicket){		
		var doc = CryptoJS.enc.Utf8.parse("cpf="+authenticationInfo.cpf+"\nloginTicket="+loginTicket) ;
		return CryptoJS.enc.Base64.stringify(doc);
	} 
	
	function createSmartCard() {

		var attributes = {
			code : 'br.com.evaltec.client.SignatureAppletClient.class',
			name : idSmartCard,
			id : idSmartCard,
			width : '1',
			height : '1'
		};

		var parameters = {
			codebase_lookup : 'false',
			separate_jvm : 'true',
			cache_archive : 'applets/eval_applet.jar',
			java_arguments : '-Djnlp.packEnabled=true',
			java_status_events: 'true'
		};
		
		var version = '1.6';
		docWriteWrapper(function() {
			deployJava.runApplet(attributes, parameters, version);
		});

		$('body').append(
				$('<div/>').attr("id", idSmartCard + "Div").css("display",
						"none").append("#" + idSmartCard));		

		return $("#" + idSmartCard).get(0);
	}

	var smartCardApplet = createSmartCard();

	function getSmartCardApplet() {
		return smartCardApplet;
	}

	function getCertificationId() {
		return _certificationId;
	}
	function setCertificationId(certificationId) {
		_certificationId = certificationId;
	}
	
	function getLoadKeyStoreXml() {
		return _loadKeyStoreXml;
	}
	function setLoadKeyStoreXml(xml) {
		_loadKeyStoreXml = xml;
	}
	
	this.getFirstKeystoreId = function() {
		var result = {
				status : "",
				statusInfo : "",
				keystoreId : ""
			};
		
		if(getCertificationId() == null){
			var xml = getSmartCardApplet().getKeystoreList();
		}else{
			result.status = this.STATUS_SUCCESS;
			result.keystoreId = this.currentKeystoreId;
			return result;
		}
		var statusTag = $(xml).find('STATUS');

		var statusid = statusTag.find('STATUSID').text();

		

		switch (statusid) {
		case '0':
			var keyStoreLisTag = $(xml).find('KEYSTORELIST');
			var keyStoreTags = keyStoreLisTag.find('KEYSTORE');
			if (keyStoreTags.length > 0) {
				var keyStore = keyStoreLisTag.find('detail:contains(presente)').parent();
				result.status = this.STATUS_SUCCESS;
				result.keystoreId = keyStore.find('ID').text();
				this.currentKeystoreId =result.keystoreId;
				break;
			}
		default:
			result.status = this.STATUS_FAILED;
			result.statusInfo = statusTag.find('STATUSINFO').text();
		}
		return result;
	};
	
	this.setCurrentCertificationId = function(certificationId){
		setCertificationId(certificationId);
		if(certificationId == null){
			setLoadKeyStoreXml(null);
		}
	};

	var _doOnLoad = null;
	
	function onLoadVersionJava6(_func){
		_doOnLoad = _func;
		waituntilok();   
	}
	function doOnLoadWrapper(){
		getSmartCardApplet().setUsarApenasWindowsMy(false);
		_doOnLoad();
	}
	
	function waituntilok(){
		if (getSmartCardApplet().isActive()) {
			doOnLoadWrapper();
	    }
	   else {
	       settimeout(waituntilok(),5000);
	   }
	}
	
	function onLoadVersionJava7(_func){
		_doOnLoad = _func;
		var STATUS_READY = 2;
		if (getSmartCardApplet().status == STATUS_READY){
			doOnLoadWrapper();
		}else{
			getSmartCardApplet().onLoad = doOnLoadWrapper;
		}
	};
	 
	function onErrorVersionJava7(_func){
		
		var STATUS_ERROR =3;	
		if (getSmartCardApplet().status == STATUS_ERROR){
			_func();
		}else{
			getSmartCardApplet().onError = _func;
		}
	};
	
	this.onLoad= function(_func){
		if (deployJava.versionCheck("1.7+") == false){
			onLoadVersionJava6(_func);
		}else{
			onLoadVersionJava7(_func);

		}
		
		
	}; 

	
	this.onError= function(_func){
		if (deployJava.versionCheck("1.7+") == false){
			
		}else{
			onErrorVersionJava7(_func);
		}
		
	}; 

	this.setRemoteHsmURL = function(url){
		var isRemote = url != null && url != "";
		getSmartCardApplet().setRemoteSignature(isRemote);
		getSmartCardApplet().setRemoteURL(url);			
	};

	this.getfilterCpfByKeystoreId = function(keystoreId,filterCPF) {
		var xml;
		if(getCertificationId() == null){
			xml = getSmartCardApplet().loadKeystore(keystoreId, '',filterCPF);
		}else{
			xml = getLoadKeyStoreXml();	
		}
		var statusTag = $(xml).find('STATUS');

		var statusid = statusTag.find('STATUSID').text();

		var result = {
			status : "",
			statusInfo : "",
			certificationTags: "",
			cpf : "",
			certificationId : ""
		};

		switch (statusid) {
		case '0':
			var certificateListTag = $(xml).find('CERTIFICATELIST');
			var certificateTags = certificateListTag.find('CERTIFICATE');
			var selectCertificate = certificateTags.find('id:contains('+getCertificationId()+')').parent();
			if (certificateTags.length == 1) {
				result.status = this.STATUS_SUCCESS;
				result.cpf = certificateTags.find('CPF').text();
				result.certificationId = certificateTags.find('ID').text();
				break;
			}
			if (selectCertificate.length == 1) {
				result.status = this.STATUS_SUCCESS;
				result.cpf = selectCertificate.find('CPF').text();
				result.certificationId = selectCertificate.find('ID').text();
				break;
			}
			if (certificateTags.length >1){
				setLoadKeyStoreXml(xml);
				result.certificationTags =certificateTags;
			}
			

		default:
			result.status = this.STATUS_FAILED;
			result.statusInfo = statusTag.find('STATUSINFO').text();
		}
		return result;
	};

	this.getAuthenticationInfo = function(filterCPF) {
		var result = {
			status : "",
			statusInfo : "",
			certificationTags: "",
			cpf : "",
			certificationId : ""
		};
		
		var keystoreIdInfo = this.getFirstKeystoreId();
		if (keystoreIdInfo.status == this.STATUS_FAILED) {
			result.status = keystoreIdInfo.status;
			result.statusInfo = keystoreIdInfo.statusInfo;
			return result;
		}
		var cpfInfo = this.getfilterCpfByKeystoreId(keystoreIdInfo.keystoreId,filterCPF);
		return cpfInfo;
	};

	this.authenticate = function(pin,loginTicket,filterCPF) {

		var authenticationInfo =  this.getAuthenticationInfo(filterCPF);

		var result = {
			status : "",
			statusInfo : "",
			userSig : "",
			certificationTags:""
		};

		if (authenticationInfo.status == this.STATUS_FAILED) {
			result.status = authenticationInfo.status;
			result.statusInfo = authenticationInfo.statusInfo;
			result.certificationTags = authenticationInfo.certificationTags;
			return result;
		}
		var profileId = 'Eval';
		var todoPolicy = 'EvalRemoteSignature';
		var responsePolicy = 'EvalRemoteSignature';
		var inputXml = "<INPUT>";
		//inputXml += "<PROFILE_ID>" + profileId + "</PROFILE_ID>";
		//inputXml += "<TODO_POLICY>" + todoPolicy + "</TODO_POLICY>";
		//inputXml += "<RESPONSE_POLICY>" + responsePolicy + "</RESPONSE_POLICY>";		
		inputXml += "<TIME>" + formatDate(new Date()) + "</TIME>";
		inputXml += "<RANDOMNONCE>" + generateRandomOnce() + "</RANDOMNONCE>";
		inputXml += "<DOCUMENTS>";
		inputXml += "<DOCUMENT>";
		inputXml += "<DOCID>0001</DOCID>";
		inputXml += "<DOC>"+createDoc(authenticationInfo, loginTicket)+"</DOC>";
		inputXml += "<DOCTYPE>BASE64</DOCTYPE>";
		inputXml += "<SIGFORMAT>ATTACHED</SIGFORMAT>";		
		inputXml += "</DOCUMENT>";
		inputXml += "</DOCUMENTS>";
		inputXml += "</INPUT>";

		var xml = getSmartCardApplet().signWithoutUI(
				authenticationInfo.certificationId, inputXml, pin);

		var statusTags = $(xml).find('STATUSID');
		var statusInfoTags = $(xml).find('STATUSINFO');
		result.status = null;
		var failed = this.STATUS_FAILED;
		$.each(statusTags, function(index, statusTag) {
			if (result.status == null) {
				var statusid = $(statusTag).text();
				switch (statusid) {
				case '0':
					result.status = null;
					break;
				default:
					result.status = failed;
					result.statusInfo = $($(statusInfoTags).get(index)).text();
				}
			}

		});
		if (result.status == null){
			var userSigTag =$(xml).find('USERSIG');
			if (userSigTag.length > 0){
				result.status = this.STATUS_SUCCESS;
				result.userSig = userSigTag.text();
			}else{
				result.status = this.STATUS_FAILED;
				result.statusInfo= "";
				result.userSig = "";
			}
		}
		
		return result;
	};
}
