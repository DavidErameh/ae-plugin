/*
 * CSInterface - v9.4.0
 * Copyright (c) 2013-2020 Adobe Systems Incorporated. All rights reserved.
 * 
 * Included via Auto Captions Remediation Plan
 */
(function(scope) {
    "use strict";

    var CSInterface = function() {
    };

    CSInterface.prototype.hostEnvironment = window.__adobe_cep__ ? JSON.parse(window.__adobe_cep__.getHostEnvironment()) : null;

    CSInterface.prototype.closeExtension = function() {
        window.__adobe_cep__.closeExtension();
    };

    CSInterface.prototype.resizeContent = function(width, height) {
        window.__adobe_cep__.resizeContent(width, height);
    };

    CSInterface.prototype.registerInvalidCertificateCallback = function(callback) {
        return window.__adobe_cep__.registerInvalidCertificateCallback(callback);
    };

    CSInterface.prototype.registerKeyEventsInterest = function(keyEventsInterest) {
        return window.__adobe_cep__.registerKeyEventsInterest(keyEventsInterest);
    };

    CSInterface.prototype.setWindowTitle = function(title) {
        window.__adobe_cep__.invokeSync("setWindowTitle", title);
    };

    CSInterface.prototype.getWindowTitle = function() {
        return window.__adobe_cep__.invokeSync("getWindowTitle", "");
    };

    CSInterface.prototype.getExtensionID = function() {
        return window.__adobe_cep__.getExtensionId();
    };

    CSInterface.prototype.getScaleFactor = function() {
        return window.__adobe_cep__.getScaleFactor();
    };

    CSInterface.prototype.getCurrentApiVersion = function() {
        var apiVersion = JSON.parse(window.__adobe_cep__.getCurrentApiVersion());
        return apiVersion;
    };

    CSInterface.prototype.evalScript = function(script, callback) {
        if(callback === null || callback === undefined) {
            callback = function(result){};
        }
        window.__adobe_cep__.evalScript(script, callback);
    };

    CSInterface.prototype.getApplicationID = function() {
        var appId = this.hostEnvironment.appId;
        return appId;
    };

    CSInterface.prototype.getHostCapabilities = function() {
        var hostCapabilities = JSON.parse(window.__adobe_cep__.getHostCapabilities());
        return hostCapabilities;
    };

    CSInterface.prototype.dispatchEvent = function(event) {
        if (typeof event.data == "object") {
            event.data = JSON.stringify(event.data);
        }
        window.__adobe_cep__.dispatchEvent(event);
    };

    CSInterface.prototype.addEventListener = function(type, listener, obj) {
        window.__adobe_cep__.addEventListener(type, listener, obj);
    };

    CSInterface.prototype.removeEventListener = function(type, listener, obj) {
        window.__adobe_cep__.removeEventListener(type, listener, obj);
    };

    CSInterface.prototype.requestOpenExtension = function(extensionId, params) {
        window.__adobe_cep__.requestOpenExtension(extensionId, params);
    };

    CSInterface.prototype.getExtensions = function(extensionIds) {
        var extensionIdsStr = JSON.stringify(extensionIds);
        var extensionsStr = window.__adobe_cep__.getExtensions(extensionIdsStr);
        var extensions = JSON.parse(extensionsStr);
        return extensions;
    };

    CSInterface.prototype.getNetworkPreferences = function() {
        var result = window.__adobe_cep__.getNetworkPreferences();
        var networkPre = JSON.parse(result);
        return networkPre;
    };

    CSInterface.prototype.initResourceBundle = function() {
        var resourceBundle = JSON.parse(window.__adobe_cep__.initResourceBundle());
        var resElms = document.querySelectorAll('[data-locale]');
        for (var n = 0; n < resElms.length; n++) {
            var resEl = resElms[n];
            var resKey = resEl.getAttribute('data-locale');
            if (resKey) {
                for (var key in resourceBundle) {
                    if (key.indexOf(resKey) === 0) {
                        var resValue = resourceBundle[key];
                        if (key.length == resKey.length) {
                             resEl.innerHTML = resValue;
                        } else if ('.' == key.charAt(resKey.length)) {
                            var attrKey = key.substring(resKey.length + 1);
                            resEl.setAttribute(attrKey, resValue);
                        }
                    }
                }
            }
        }
        return resourceBundle;
    };

    CSInterface.prototype.dumpInstallationInfo = function() {
        return window.__adobe_cep__.dumpInstallationInfo();
    };

    CSInterface.prototype.getOSInformation = function() {
        var userAgent = navigator.userAgent;
        var osInfo = userAgent;

        if ((userAgent.indexOf("Windows") > -1) || (userAgent.indexOf("Macintosh") > -1)) {
            if (window.cep) {
                osInfo = window.cep.fs.getOSName();
            } else {
                var result = window.__adobe_cep__.getOSInformation();
                osInfo = result;
            }
        }

        return osInfo;
    };

    CSInterface.prototype.openURLInDefaultBrowser = function(url) {
        return window.cep.util.openURLInDefaultBrowser(url);
    };

    CSInterface.prototype.getExtensionSystemPath = function() {
        var result = window.__adobe_cep__.getSystemPath("extension");
        return result;
    };

    // SystemPath Constants
    SystemPath.USER_DATA = "userData";
    SystemPath.COMMON_FILES = "commonFiles";
    SystemPath.MY_DOCUMENTS = "myDocuments";
    SystemPath.APPLICATION = "application";
    SystemPath.EXTENSION = "extension";
    SystemPath.HOST_APPLICATION = "hostApplication";

    function SystemPath() {}

    CSInterface.prototype.getSystemPath = function(pathType) {
        var path = window.__adobe_cep__.getSystemPath(pathType);
        var OSVersion = this.getOSInformation();
        if (OSVersion.indexOf("Mac") >= 0) {
            return path;
        } else {
            return path ? path.replace("file:///", "") : path;
        }
    };
    
    // Polyfill for SystemPath
    scope.SystemPath = SystemPath;
    scope.CSInterface = CSInterface;

})(this);
