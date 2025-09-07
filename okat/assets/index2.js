function S0(A, e) {
    for (var t = 0; t < e.length; t++) {
        var r = e[t];
        if (typeof r !== "string" && !Array.isArray(r)) {
            for (var n in r) {
                if (n !== "default" && !(n in A)) {
                    var i = Object.getOwnPropertyDescriptor(r, n);
                    if (i) {
                        Object.defineProperty(A, n, i.get ? i : {
                            enumerable: true,
                            get: function() {
                                return r[n];
                            }
                        });
                    }
                }
            }
        }
    }
    return Object.freeze(Object.defineProperty(A, Symbol.toStringTag, {
        value: "Module"
    }));
}
