define(["require", "exports", "semver"], function (require, exports, semver_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var RELEASE_REGEXP = /^((.+)\-)?(\d+\.\d+\.\d+(\-SNAPSHOT)?)$/gi;
    var Comparison;
    (function (Comparison) {
        Comparison[Comparison["GREATER"] = 1] = "GREATER";
        Comparison[Comparison["LOWER"] = -1] = "LOWER";
        Comparison[Comparison["EQUALS"] = 1] = "EQUALS";
    })(Comparison = exports.Comparison || (exports.Comparison = {}));
    var SemverUtils = /** @class */ (function () {
        function SemverUtils() {
        }
        SemverUtils.version = function (release) {
            var match = new RegExp(RELEASE_REGEXP).exec(release);
            return match ? match[3] : null;
        };
        SemverUtils.compare = function (r1, r2) {
            return semver_1.compare(SemverUtils.version(r1), SemverUtils.version(r2));
        };
        return SemverUtils;
    }());
    exports.SemverUtils = SemverUtils;
});

//# sourceMappingURL=semver-utils.js.map
