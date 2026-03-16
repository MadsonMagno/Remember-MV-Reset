var FingerListener = (function () {
    function FingerListener() {
        this.onErrorScript = 'onFingerErrorScript';
        this.onDeviceNotExist = 'onFingerDeviceNotExist';
        this.onDeviceNotStartCapture = 'onFingerDeviceNotStartCapture';
        this.onFeaturesAcquiredScript = 'onFingerFeaturesAcquired';
        this.onDevDisconnectedScript = 'onFingerDeviceDisconnected';
    }
    return FingerListener;
})();
