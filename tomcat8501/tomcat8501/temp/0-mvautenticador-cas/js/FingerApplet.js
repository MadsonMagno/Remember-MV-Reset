define(["require", "exports", '../../lib/deployJava/deployJava'], function (require, exports, deployJava) {
    var FingerApplet = (function () {
        function FingerApplet(fingerListener) {
            this.fingerApplet = null;
            var attributes = {
                code: 'mv.biometria.BiometriaApplet.class',
                name: 'fingerApplet',
                id: 'fingerApplet',
                width: '100',
                height: '120',
                archive: 'applets/biometria-applet.jar,applets/dpotapi.jar,applets/dpotjni.jar'
            };
            var parameters = {
                codebase_lookup: 'false',
                separate_jvm: 'true',
                onErrorScript: fingerListener.onErrorScript,
                onDeviceNotExist: fingerListener.onDeviceNotExist,
                onDeviceNotStartCapture: fingerListener.onDeviceNotStartCapture,
                onFeaturesAcquiredScript: fingerListener.onFeaturesAcquiredScript,
                onDevDisconnectedScript: fingerListener.onDevDisconnectedScript
            };
            var version = '1.6';
            this.docWriteWrapper(function () {
                deployJava.runApplet(attributes, parameters, version);
            });
            this.fingerApplet = $('#fingerApplet');
        }
        FingerApplet.prototype.docWriteWrapper = function (handlerFn) {
            var oldwrite = document.write;
            var content = '';
            document.write = function (text) {
                content += text;
            };
            handlerFn();
            document.write = oldwrite;
            $('section[itemprop=finger]').append(content);
        };
        FingerApplet.prototype.start = function () {
            this.fingerApplet.get(0).startCapture();
        };
        FingerApplet.prototype.getMinutia = function () {
            return this.fingerApplet.get(0).getFeatures();
        };
        return FingerApplet;
    })();
    var onFingerDeviceDisconnected = function () { console.log('oi'); };
});
