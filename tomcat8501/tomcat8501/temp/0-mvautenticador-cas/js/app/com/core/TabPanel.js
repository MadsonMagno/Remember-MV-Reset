define(["require", "exports"], function (require, exports) {
    "use strict";
    var TabPanel = (function () {
        function TabPanel(config) {
            this._cssDefaultTab = 'tabs';
            this._cssDefaulTabLink = 'tab-links';
            this._cssDefaulTabContent = 'tab-content';
            this._config = config;
            this._domContext = $("<div/>").addClass(this._cssDefaultTab);
            this._domContentTabs = $("<ul/>").addClass(this._cssDefaulTabLink);
            this._domContext.append(this._domContentTabs);
            this._domContent = $("<div/>").addClass(this._cssDefaulTabContent);
            this._domContext.append(this._domContent);
            this._config.items.forEach(function (value, index) {
                var a = $('<a/>').attr('href', 'tab' + index)
                    .text(value.title)
                    .on('click', this._clickTab.bind(this));
                this._domContentTabs.append($('<li/>')
                    .append(a));
                var div = $('<div/>').attr('id', 'tab' + index).addClass('tab background_box').append(value.html);
                if (typeof value.onShow != 'undefined') {
                    div.on('show', value.onShow.bind(value));
                }
                if (typeof value.onHide != 'undefined') {
                    div.on('hide', value.onHide.bind(value));
                }
                this._domContent.append(div);
            }.bind(this));
            this._domContentTabs.find('li:first').addClass('active');
            this._domContent.find(':first').addClass('active');
            this._config.renderTo.prepend(this._domContext);
        }
        TabPanel.prototype._clickTab = function (ev) {
            var currentAttrValue = $(ev.target).attr('href');
            $('.' + this._cssDefaultTab + ' #' + currentAttrValue).show().siblings().hide();
            $(ev.target).parent('li').addClass('active').siblings().removeClass('active');
            ev.preventDefault();
        };
        TabPanel.prototype.selectedToIndex = function (index) {
            if (index >= 0) {
                this._domContentTabs.find('a[href=tab' + index + ']').trigger("click");
            }
        };
        return TabPanel;
    }());
    exports.TabPanel = TabPanel;
});
