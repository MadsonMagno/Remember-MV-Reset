define(["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var EventAggregator = /** @class */ (function () {
        function EventAggregator() {
            this.subscribers = {};
        }
        EventAggregator.prototype.publish = function (event, data) {
            var subscribers = this.subscribers[event];
            var errors = [];
            if (subscribers) {
                var i = subscribers.length;
                while (i--) {
                    try {
                        subscribers[i](data);
                    }
                    catch (e) {
                        errors.push(e);
                    }
                }
            }
            return errors.length ? Promise.reject(errors) : Promise.resolve();
        };
        EventAggregator.prototype.subscribe = function (event, handler) {
            var e = event;
            var subscribers = this.subscribers[e] || (this.subscribers[e] = []);
            subscribers.push(handler);
            return {
                dispose: function () {
                    var idx = subscribers.indexOf(handler);
                    if (idx !== -1) {
                        subscribers.splice(idx, 1);
                    }
                }
            };
        };
        EventAggregator.prototype.subscribeOnce = function (event, handler) {
            var sub = this.subscribe(event, function (a) {
                sub.dispose();
                return handler(a);
            });
            return sub;
        };
        return EventAggregator;
    }());
    exports.EventAggregator = EventAggregator;
});

//# sourceMappingURL=event-aggregator.js.map
