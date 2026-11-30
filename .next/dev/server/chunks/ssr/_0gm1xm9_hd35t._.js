module.exports = [
"[project]/components/layout/section.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Section",
    ()=>Section
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/container.tsx [app-ssr] (ecmascript)");
;
;
const SPACING = {
    none: '',
    sm: 'py-12',
    md: 'py-16 md:py-20',
    lg: 'py-20 md:py-24'
};
function Section({ id, labelledBy, spacing = 'md', contained = true, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: id,
        "aria-labelledby": labelledBy,
        className: "scroll-mt-20",
        children: contained ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Container"], {
            className: SPACING[spacing],
            children: children
        }, void 0, false, {
            fileName: "[project]/components/layout/section.tsx",
            lineNumber: 33,
            columnNumber: 20
        }, this) : children
    }, void 0, false, {
        fileName: "[project]/components/layout/section.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/playground/baseline-panel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BaselinePanel",
    ()=>BaselinePanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vader$2f$trigger$2d$list$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vader/trigger-list.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vader$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vader.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/playground/panel-parts.tsx [app-ssr] (ecmascript)");
;
;
;
;
function BaselinePanel({ result }) {
    const vader = result.status === 'matched' ? result.entry.vaderBaseline : result.status === 'unmatched' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vader$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["scoreVader"])(result.text) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PanelShell"], {
        id: "baseline-heading",
        eyebrow: "Baseline",
        title: "VADER (rule-based baseline)",
        children: vader === null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-slate-600",
            children: "Pick a preset or type any sports post, then press Compare to see how VADER scores it."
        }, void 0, false, {
            fileName: "[project]/components/playground/baseline-panel.tsx",
            lineNumber: 18,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
            className: "flex flex-col gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                    label: "VADER label",
                    children: vader.label
                }, void 0, false, {
                    fileName: "[project]/components/playground/baseline-panel.tsx",
                    lineNumber: 23,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                    label: "Compound score",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vader$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatCompound"])(vader.compound)
                        }, void 0, false, {
                            fileName: "[project]/components/playground/baseline-panel.tsx",
                            lineNumber: 25,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "mt-1 block text-xs text-slate-600",
                            children: [
                                "Scale from -1 to +1. Positive at +",
                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vader$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VADER_THRESHOLD"],
                                " or above, negative at -",
                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vader$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VADER_THRESHOLD"],
                                " or below, neutral in between."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/playground/baseline-panel.tsx",
                            lineNumber: 26,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/playground/baseline-panel.tsx",
                    lineNumber: 24,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                    label: "Trigger words",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vader$2f$trigger$2d$list$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TriggerList"], {
                        triggers: vader.triggers
                    }, void 0, false, {
                        fileName: "[project]/components/playground/baseline-panel.tsx",
                        lineNumber: 32,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/playground/baseline-panel.tsx",
                    lineNumber: 31,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/playground/baseline-panel.tsx",
            lineNumber: 22,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/playground/baseline-panel.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/playground/design-note.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DesignNote",
    ()=>DesignNote
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/playground/panel-parts.tsx [app-ssr] (ecmascript)");
;
;
function DesignNote() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-labelledby": "design-note-heading",
        className: "grid border border-slate-300 bg-white md:grid-cols-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-slate-300 p-4 md:border-b-0 md:border-r",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LABEL"],
                        children: "About this view"
                    }, void 0, false, {
                        fileName: "[project]/components/playground/design-note.tsx",
                        lineNumber: 8,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "design-note-heading",
                        className: "mt-1 text-base font-bold text-slate-900",
                        children: "Test how VADER reads a sports post"
                    }, void 0, false, {
                        fileName: "[project]/components/playground/design-note.tsx",
                        lineNumber: 9,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm leading-relaxed text-slate-800",
                        children: "VADER is a standard rule-based sentiment tool that scores text using a dictionary of words with preset valences. Type any sports post, or pick a preset, to see its label, its compound score from -1 to +1, and the dictionary words that produced it."
                    }, void 0, false, {
                        fileName: "[project]/components/playground/design-note.tsx",
                        lineNumber: 12,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm leading-relaxed text-slate-800",
                        children: "Then compare that baseline with how fans actually interpret the post. For annotated corpus posts, the right side shows the community reading and why VADER misses it. For any other post, the community reading is Planned, so check the VADER score against your own read as a fan."
                    }, void 0, false, {
                        fileName: "[project]/components/playground/design-note.tsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/playground/design-note.tsx",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LABEL"],
                        children: "Open design question"
                    }, void 0, false, {
                        fileName: "[project]/components/playground/design-note.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "mt-1 text-base font-bold text-slate-900",
                        children: "How far can a small slang lexicon go?"
                    }, void 0, false, {
                        fileName: "[project]/components/playground/design-note.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm leading-relaxed text-slate-800",
                        children: "Automated community and pragmatic decoding is Planned. How far could a hand-curated sports slang lexicon of about 35 to 50 domain terms go in supporting reliable side-by-side comparisons on posts that people type themselves?"
                    }, void 0, false, {
                        fileName: "[project]/components/playground/design-note.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm leading-relaxed text-slate-800",
                        children: "A lexicon can flag candidate terms and list the readings each one can have. It cannot choose the right reading alone, because that depends on who the post is about, what is happening in the game, and which community is speaking. Where that broader game and pragmatic context is still required is part of what this view is meant to show."
                    }, void 0, false, {
                        fileName: "[project]/components/playground/design-note.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/playground/design-note.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/playground/design-note.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/playground/example-list.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExampleList",
    ()=>ExampleList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$corpus$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/corpus.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/playground/panel-parts.tsx [app-ssr] (ecmascript)");
;
;
;
const ORDER = [
    'Soccer/Futbol',
    'NBA',
    'NFL'
];
function ExampleList({ onPick, activeId }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "border border-slate-300 bg-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-slate-300 px-4 py-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-base font-bold text-slate-900",
                        children: "Preset posts"
                    }, void 0, false, {
                        fileName: "[project]/components/playground/example-list.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-xs text-slate-600",
                        children: [
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$corpus$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SPORTSTWT_CORPUS"].length,
                            " annotated posts from the corpus."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/playground/example-list.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/playground/example-list.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-h-[70vh] overflow-y-auto",
                children: ORDER.map((community)=>{
                    const entries = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$corpus$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SPORTSTWT_CORPUS"].filter((e)=>e.community === community);
                    if (entries.length === 0) return null;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        "aria-label": community,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LABEL"]} sticky top-0 border-b border-slate-300 bg-white px-4 py-2`,
                                children: [
                                    community,
                                    " (",
                                    entries.length,
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/playground/example-list.tsx",
                                lineNumber: 30,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                children: entries.map((entry)=>{
                                    const active = entry.id === activeId;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "border-b border-slate-300 last:border-b-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>onPick(entry),
                                            "aria-pressed": active,
                                            className: `flex w-full flex-col gap-1 px-4 py-3 text-left hover:bg-slate-100 ${active ? 'border-l-4 border-l-[#0E1E5B]' : 'border-l-4 border-l-transparent'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "line-clamp-2 text-sm text-slate-900",
                                                    children: entry.tweetText
                                                }, void 0, false, {
                                                    fileName: "[project]/components/playground/example-list.tsx",
                                                    lineNumber: 46,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono text-[11px] uppercase tracking-wider text-slate-500",
                                                    children: entry.targetExpression
                                                }, void 0, false, {
                                                    fileName: "[project]/components/playground/example-list.tsx",
                                                    lineNumber: 49,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/playground/example-list.tsx",
                                            lineNumber: 38,
                                            columnNumber: 23
                                        }, this)
                                    }, entry.id, false, {
                                        fileName: "[project]/components/playground/example-list.tsx",
                                        lineNumber: 37,
                                        columnNumber: 21
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/components/playground/example-list.tsx",
                                lineNumber: 33,
                                columnNumber: 15
                            }, this)
                        ]
                    }, community, true, {
                        fileName: "[project]/components/playground/example-list.tsx",
                        lineNumber: 29,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/components/playground/example-list.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/playground/example-list.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/playground/panel-parts.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Field",
    ()=>Field,
    "LABEL",
    ()=>LABEL,
    "PanelShell",
    ()=>PanelShell,
    "PlannedTag",
    ()=>PlannedTag
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
const LABEL = 'font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500';
function PlannedTag() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "border border-slate-400 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600",
        children: "Planned"
    }, void 0, false, {
        fileName: "[project]/components/playground/panel-parts.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
function Field({ label, planned = false, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "border-t border-slate-300 pt-3 first:border-t-0 first:pt-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                className: "flex items-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: LABEL,
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/components/playground/panel-parts.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    planned && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PlannedTag, {}, void 0, false, {
                        fileName: "[project]/components/playground/panel-parts.tsx",
                        lineNumber: 29,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/playground/panel-parts.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                className: "mt-1.5 text-sm leading-relaxed text-slate-900",
                children: children
            }, void 0, false, {
                fileName: "[project]/components/playground/panel-parts.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/playground/panel-parts.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
function PanelShell({ id, eyebrow, title, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-labelledby": id,
        className: "flex flex-col border border-slate-300 bg-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "border-b border-slate-300 px-4 py-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: LABEL,
                        children: eyebrow
                    }, void 0, false, {
                        fileName: "[project]/components/playground/panel-parts.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        id: id,
                        className: "mt-1 text-base font-bold text-slate-900",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/components/playground/panel-parts.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/playground/panel-parts.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4",
                children: children
            }, void 0, false, {
                fileName: "[project]/components/playground/panel-parts.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/playground/panel-parts.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/playground/playground-workspace.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PlaygroundWorkspace",
    ()=>PlaygroundWorkspace
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$section$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/section.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$corpus$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/corpus.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$baseline$2d$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/playground/baseline-panel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$design$2d$note$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/playground/design-note.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$example$2d$list$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/playground/example-list.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$sociolect$2d$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/playground/sociolect-panel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$tweet$2d$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/playground/tweet-input.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
const normalize = (s)=>s.trim().toLowerCase().replace(/\s+/g, ' ');
function PlaygroundWorkspace() {
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [lens, setLens] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('All');
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        status: 'idle'
    });
    function compare() {
        const q = normalize(text);
        if (!q) {
            setResult({
                status: 'idle'
            });
            return;
        }
        const entry = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$corpus$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SPORTSTWT_CORPUS"].find((e)=>normalize(e.tweetText) === q);
        setResult(entry ? {
            status: 'matched',
            entry
        } : {
            status: 'unmatched',
            text
        });
    }
    function pick(entry) {
        setText(entry.tweetText);
        setLens(entry.community);
        setResult({
            status: 'matched',
            entry
        });
    }
    function clear() {
        setText('');
        setResult({
            status: 'idle'
        });
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$section$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Section"], {
        id: "playground",
        spacing: "sm",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid gap-6 lg:grid-cols-[1fr_380px]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$design$2d$note$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DesignNote"], {}, void 0, false, {
                            fileName: "[project]/components/playground/playground-workspace.tsx",
                            lineNumber: 50,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$tweet$2d$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TweetInput"], {
                            value: text,
                            onChange: setText,
                            lens: lens,
                            onLensChange: setLens,
                            onSubmit: compare,
                            onClear: clear
                        }, void 0, false, {
                            fileName: "[project]/components/playground/playground-workspace.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "aria-live": "polite",
                            className: "grid gap-4 md:grid-cols-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$baseline$2d$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BaselinePanel"], {
                                    result: result
                                }, void 0, false, {
                                    fileName: "[project]/components/playground/playground-workspace.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$sociolect$2d$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SociolectPanel"], {
                                    result: result,
                                    lens: lens
                                }, void 0, false, {
                                    fileName: "[project]/components/playground/playground-workspace.tsx",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/playground/playground-workspace.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/playground/playground-workspace.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                    className: "lg:sticky lg:top-20 lg:self-start",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$example$2d$list$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ExampleList"], {
                        onPick: pick,
                        activeId: result.status === 'matched' ? result.entry.id : null
                    }, void 0, false, {
                        fileName: "[project]/components/playground/playground-workspace.tsx",
                        lineNumber: 68,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/playground/playground-workspace.tsx",
                    lineNumber: 67,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/playground/playground-workspace.tsx",
            lineNumber: 48,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/playground/playground-workspace.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/playground/sociolect-panel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SociolectPanel",
    ()=>SociolectPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/playground/panel-parts.tsx [app-ssr] (ecmascript)");
;
;
function SociolectPanel({ result, lens }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PanelShell"], {
        id: "sociolect-heading",
        eyebrow: "Sociolect",
        title: "Community reading",
        children: [
            result.status === 'idle' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-slate-600",
                children: "For annotated corpus posts, this side shows the community, the pragmatic mechanism, what fans mean, and why VADER misreads it."
            }, void 0, false, {
                fileName: "[project]/components/playground/sociolect-panel.tsx",
                lineNumber: 15,
                columnNumber: 9
            }, this),
            result.status === 'matched' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                className: "flex flex-col gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                        label: "Community",
                        children: result.entry.community
                    }, void 0, false, {
                        fileName: "[project]/components/playground/sociolect-panel.tsx",
                        lineNumber: 23,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                        label: "Actual intent",
                        children: result.entry.nlpComparison.actualIntent
                    }, void 0, false, {
                        fileName: "[project]/components/playground/sociolect-panel.tsx",
                        lineNumber: 24,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                        label: "Category",
                        children: result.entry.category
                    }, void 0, false, {
                        fileName: "[project]/components/playground/sociolect-panel.tsx",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                        label: "Pragmatic mechanism",
                        children: [
                            result.entry.pragmatics.primaryMechanism,
                            result.entry.pragmatics.secondaryMechanisms && result.entry.pragmatics.secondaryMechanisms.length > 0 && ` (also: ${result.entry.pragmatics.secondaryMechanisms.join(', ')})`
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/playground/sociolect-panel.tsx",
                        lineNumber: 26,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                        label: "Meaning in the community",
                        children: result.entry.sociolectMeaning
                    }, void 0, false, {
                        fileName: "[project]/components/playground/sociolect-panel.tsx",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                        label: "Why VADER misreads it",
                        children: result.entry.nlpComparison.whyNLPFails
                    }, void 0, false, {
                        fileName: "[project]/components/playground/sociolect-panel.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-slate-300 pt-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                    className: "cursor-pointer text-sm font-medium text-[#0E1E5B]",
                                    children: "Full pragmatic analysis"
                                }, void 0, false, {
                                    fileName: "[project]/components/playground/sociolect-panel.tsx",
                                    lineNumber: 36,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm leading-relaxed text-slate-800",
                                    children: result.entry.pragmatics.analysis
                                }, void 0, false, {
                                    fileName: "[project]/components/playground/sociolect-panel.tsx",
                                    lineNumber: 39,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/playground/sociolect-panel.tsx",
                            lineNumber: 35,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/playground/sociolect-panel.tsx",
                        lineNumber: 34,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/playground/sociolect-panel.tsx",
                lineNumber: 22,
                columnNumber: 9
            }, this),
            result.status === 'unmatched' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                className: "flex flex-col gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                        label: "Community lens",
                        children: lens === 'All' ? 'None selected (all three communities)' : lens
                    }, void 0, false, {
                        fileName: "[project]/components/playground/sociolect-panel.tsx",
                        lineNumber: 49,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                        label: "Community reading",
                        planned: true,
                        children: "This post is not in the annotated corpus. Automated community reading is a planned extension. For now, compare the VADER score on the left with your own read as a fan."
                    }, void 0, false, {
                        fileName: "[project]/components/playground/sociolect-panel.tsx",
                        lineNumber: 52,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Field"], {
                        label: "Pragmatic mechanism",
                        planned: true,
                        children: "Automated detection of the pragmatic mechanism (for example banter, implicature, or in-group signaling) is planned. It is not part of the current tool."
                    }, void 0, false, {
                        fileName: "[project]/components/playground/sociolect-panel.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/playground/sociolect-panel.tsx",
                lineNumber: 48,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/playground/sociolect-panel.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/playground/tweet-input.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TweetInput",
    ()=>TweetInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/playground/panel-parts.tsx [app-ssr] (ecmascript)");
;
;
const LENSES = [
    {
        value: 'All',
        label: 'All communities'
    },
    {
        value: 'Soccer/Futbol',
        label: 'Soccer / Fútbol'
    },
    {
        value: 'NBA',
        label: 'NBA'
    },
    {
        value: 'NFL',
        label: 'NFL'
    }
];
const FIELD = 'border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0E1E5B] focus:outline-none focus:ring-1 focus:ring-[#0E1E5B]';
function TweetInput({ value, onChange, lens, onLensChange, onSubmit, onClear }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        className: "flex flex-col gap-3 border border-slate-300 bg-white p-4",
        onSubmit: (e)=>{
            e.preventDefault();
            onSubmit();
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: "playground-post",
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LABEL"],
                children: "Sports post"
            }, void 0, false, {
                fileName: "[project]/components/playground/tweet-input.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                id: "playground-post",
                value: value,
                onChange: (e)=>onChange(e.target.value),
                placeholder: "Type or paste a post, or choose a preset from the list.",
                className: `${FIELD} min-h-32 w-full`
            }, void 0, false, {
                fileName: "[project]/components/playground/tweet-input.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-end gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$playground$2f$panel$2d$parts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LABEL"]} mb-1.5 block`,
                                children: "Community lens"
                            }, void 0, false, {
                                fileName: "[project]/components/playground/tweet-input.tsx",
                                lineNumber: 51,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                className: FIELD,
                                value: lens,
                                onChange: (e)=>onLensChange(e.target.value),
                                children: LENSES.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: l.value,
                                        children: l.label
                                    }, l.value, false, {
                                        fileName: "[project]/components/playground/tweet-input.tsx",
                                        lineNumber: 58,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/playground/tweet-input.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/playground/tweet-input.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2 sm:ml-auto",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onClear,
                                className: "border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100",
                                children: "Clear"
                            }, void 0, false, {
                                fileName: "[project]/components/playground/tweet-input.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "submit",
                                disabled: value.trim().length === 0,
                                className: "border border-[#0E1E5B] bg-[#0E1E5B] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50",
                                children: "Compare"
                            }, void 0, false, {
                                fileName: "[project]/components/playground/tweet-input.tsx",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/playground/tweet-input.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/playground/tweet-input.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/playground/tweet-input.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/vader/trigger-list.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TriggerList",
    ()=>TriggerList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function TriggerList({ triggers }) {
    if (triggers.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "block border border-slate-200 bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                    className: "font-semibold text-slate-800",
                    children: "No lexicon matches found:"
                }, void 0, false, {
                    fileName: "[project]/components/vader/trigger-list.tsx",
                    lineNumber: 8,
                    columnNumber: 9
                }, this),
                " ",
                "None of the words in this post appear in VADER's general-English dictionary, so the baseline defaults to a neutral ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-mono",
                    children: "0.000"
                }, void 0, false, {
                    fileName: "[project]/components/vader/trigger-list.tsx",
                    lineNumber: 10,
                    columnNumber: 47
                }, this),
                " score."
            ]
        }, void 0, true, {
            fileName: "[project]/components/vader/trigger-list.tsx",
            lineNumber: 7,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "flex flex-wrap gap-2",
                children: triggers.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "border border-slate-300 px-2 py-0.5 font-mono text-xs",
                        children: [
                            t.word,
                            ' ',
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-slate-600",
                                children: [
                                    t.valence > 0 ? '+' : '',
                                    t.valence.toFixed(1)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vader/trigger-list.tsx",
                                lineNumber: 21,
                                columnNumber: 13
                            }, this)
                        ]
                    }, t.word, true, {
                        fileName: "[project]/components/vader/trigger-list.tsx",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/vader/trigger-list.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "mt-2 block text-xs text-slate-600",
                children: "Base lexicon valence, before VADER's negation, booster, capitalization and punctuation rules."
            }, void 0, false, {
                fileName: "[project]/components/vader/trigger-list.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vader/trigger-list.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/corpus.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SPORTSTWT_CORPUS",
    ()=>SPORTSTWT_CORPUS,
    "TARGET_ENTRIES",
    ()=>TARGET_ENTRIES
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vader$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vader.ts [app-ssr] (ecmascript)");
;
const TARGET_ENTRIES = 30;
const CORPUS_INPUT = [
    // ================= SOCCER / FUTBOL (3 Active) =================
    {
        id: "soc-01",
        community: "Soccer/Futbol",
        tweetText: "wearing my barça rain jacket and someone said visca barça to me",
        targetExpression: "visca barça",
        context: "Posted by an FC Barcelona supporter (@simpleculer) recounting a real-life fan greeting while wearing a Barça rain jacket, with replies referencing the 'Visca Catalunya' call-and-response and praising the use of the cedilla (ç) in 'Barça'.",
        tweetURL: "https://x.com/simpleculer/status/2123418270791524631?a=2HwgOjuylTpL7H_8GDk&s=46",
        category: "Lexical Ambiguity (Polysemy)",
        literalMeaning: "Wearing rainwear bearing the name of a soccer club and receiving a greeting in Catalan.",
        sociolectMeaning: "A celebratory Catalan rally cry ('Long live Barça!') used as an in-group greeting among FC Barcelona fans, where spelling 'Barça' with 'ç' preserves the soft /s/ sound and signals respect for Catalan identity rather than spelling 'Barca' (which shifts to a hard /k/ sound meaning 'boat').",
        pragmatics: {
            primaryMechanism: "In-group signaling",
            secondaryMechanisms: [
                "Speech Act",
                "Conversational Implicature"
            ],
            analysis: "Code-switching from English into Catalan ('visca barça', alongside reply references to 'Visca Catalunya' and handles like 'culer') works as a warm greeting speech act and in-group identity marker among Barça supporters. " + "The cedilla in 'Barça' also carries real cultural weight: dropping 'ç' to 'c' changes the pronunciation from a soft /s/ to a hard /k/ (meaning 'boat' in Catalan and Spanish), so spelling it properly signals awareness of the club's Catalan roots."
        },
        nlpComparison: {
            actualIntent: "Positive",
            whyNLPFails: "Standard sentiment models often read a short everyday narrative as neutral and ASCII-normalization pipelines frequently strip diacritics like 'ç', missing the code-switched fan greeting, cultural identity cues, and warm positive intent."
        }
    },
    {
        id: "soc-02",
        community: "Soccer/Futbol",
        tweetText: "CITY washed\n" + "Bayern injury crisis\n" + "PSG injury crisis\n" + "Barca are bottlers\n" + "Arsenal's attack is trash..",
        targetExpression: "CITY washed / ... Barca are bottlers",
        context: "Posted by a Real Madrid supporter (@annxsrmfc) with a reaction GIF and trailing ellipsis dismissing major Champions League rivals to imply Real Madrid is set to win again, sparking replies from a fellow Madrid fan ('This could only mean one thing…'), a Barcelona fan ('cry vardrid dog'), and a City fan ('Just don't let arsenal win').",
        category: "Lexical Ambiguity (Polysemy)",
        literalMeaning: "Listing rival clubs as having been cleaned/rinsed, suffering medical injuries, bottling/pouring liquids, or having literal garbage in their attack.",
        sociolectMeaning: "Dismissing major Champions League rivals as past their prime ('washed'), injury-hampered, choke artists ('bottlers'), or lacking firepower to push the narrative that Real Madrid will claim the trophy.",
        pragmatics: {
            primaryMechanism: "Conversational Implicature",
            secondaryMechanisms: [
                "In-group signaling",
                "Banter / Face-threat"
            ],
            analysis: "The tweet relies heavily on conversational implicature: it never names Real Madrid directly, leaving the conclusion ('...so Real Madrid is winning the Champions League') unstated via a trailing ellipsis and GIF while signaling allegiance through the handle ('rmfc') and bio. " + "Compact Football Twitter slang ('washed', 'bottlers') and reply insults like 'Vardrid' (a blend of VAR and Madrid) act as tribal shorthand, while replies from other fanbases turn the thread into layered rival banter—including a City fan hoping anyone but Arsenal wins."
        },
        nlpComparison: {
            actualIntent: "Sarcastic/Banter",
            whyNLPFails: "Standard sentiment tools latch onto words like 'washed', 'injury crisis', 'bottlers', and 'trash' as negative and miss the unstated Real Madrid agenda-pushing implicature, handle/bio cues, and Football Twitter banter."
        }
    },
    {
        id: "soc-03",
        community: "Soccer/Futbol",
        tweetText: "Cubarsí giving us an early trailer of what's going to happen in UCL KOs",
        targetExpression: "early trailer of what's going to happen in UCL KOs",
        context: "Posted by an FC Barcelona supporter (@AdiiiFCB) reacting to a defensive mistake by young center-back Pau Cubarsí during an international match, framing it as a preview of future UEFA Champions League knockout heartbreak alongside replies mocking Lamine Yamal ('ballon dor winner') and calling out 'bozo defenders'.",
        tweetURL: "https://x.com/adiiifcb/status/2122065380915249561",
        category: "Multi-Word Expression",
        literalMeaning: "A short promotional preview clip of a film showing scenes from upcoming UEFA Champions League knockout games.",
        sociolectMeaning: "A defensive blunder seen as an early warning sign of another calamitous Barcelona exit in the Champions League knockouts.",
        pragmatics: {
            primaryMechanism: "Conversational Implicature",
            secondaryMechanisms: [
                "Banter / Face-threat",
                "In-group signaling"
            ],
            analysis: "Framing a defensive error as an 'early trailer' uses Football Twitter's recurring 'scripted movie' metaphor to implicate that Barcelona's Champions League knockout troubles are already foreshadowed. " + "Even though the poster supports Barça, fans routinely roast their own side with dark humor after costly mistakes, while replies amplify the banter through sarcastic hype ('ballon dor winner lamine'), 'bozo defender' slander for big-game brain fades, and follow-up 'movie' jokes."
        },
        nlpComparison: {
            actualIntent: "Sarcastic/Banter",
            whyNLPFails: "Standard sentiment models treat 'early trailer' as literal media/event commentary—and miss the sarcasm in phrases like 'ballon dor winner'—overlooking the self-deprecating Champions League joke and rival banter."
        }
    },
    // ================= NBA (3 Active) =================
    {
        id: "nba-01",
        community: "NBA",
        tweetText: "Silver glazing us nonstop 😭😭😭",
        targetExpression: "glazing",
        context: "Subtweeting a viral Victor Wembanyama highlight play by mentioning NBA Commissioner Adam Silver.",
        tweetURL: "https://x.com/seeqent/status/2123879240303059014?a=rmZbOh6-pcsNeuU0XZo&s=46",
        category: "Lexical Ambiguity (Polysemy)",
        literalMeaning: "Applying a glossy liquid coating (such as sugar icing or ceramic glaze) to a surface.",
        sociolectMeaning: "praising a person or team excessively, or dramaticially that it comes across as over the top and bias",
        pragmatics: {
            primaryMechanism: "Speech Act",
            secondaryMechanisms: [
                "In-group signaling",
                "Conversational Implicature",
                "Banter / Face-threat"
            ],
            analysis: "Referring to NBA Commissioner Adam Silver, the tweet signals NBA twitter lore" + "(the running joke/theory that the league is constantly marketing and force-feeding Wembanyama highlights to make him the face of the leauge)" + "Using 'us' operates on two layers of NBA Twitter fan discourse: literally signaling collective solidarity with Wembanyama's fanbase (treating a star's stan community like its own franchise), " + "while playfully blurring the line between supporter and athlete as if the poster is physically on the court. "
        },
        nlpComparison: {
            actualIntent: "Positive",
            whyNLPFails: "Standard sentiment tools read 'glazing' by its literal dictionary sense—putting a glossy coating on a surface—and" + "miss how the pronoun 'us' plus the Adam Silver reference turns a mock accusation into genuine hype for Wembanyama."
        }
    },
    {
        id: "nba-02",
        community: "NBA",
        tweetText: 'Coworker FC just called LeBron “bronze” to my face\n' + "Time to get an HR meeting",
        targetExpression: "bronze",
        context: "Posted by a LeBron James fan using a made-up workplace story and a reaction video clip to joke about casual fans calling LeBron 'bronze' (short for 'LeBronze').",
        tweetURL: "https://x.com/brongotit/status/2122750773956120858",
        category: "Morphological Blend",
        secondaryCategories: [
            "Lexical Ambiguity (Polysemy)"
        ],
        literalMeaning: "A brownish metal alloy made of copper and tin, or the third-place medal in a competition.",
        sociolectMeaning: "A clipped form of the slander nickname 'LeBronze,' mocking LeBron James as a third-place finisher rather than the GOAT.",
        pragmatics: {
            primaryMechanism: "Banter / Face-threat",
            secondaryMechanisms: [
                "Conversational Implicature",
                "In-group signaling"
            ],
            analysis: "The poster is making up a fictional scenario—a common NBA Twitter storytelling format used to set up a reaction video—where a casual coworker uses 'bronze' (a clipped version of 'LeBronze') to provoke a LeBron fan. " + "Instead of taking the slander seriously, the poster leans into hyperbolic banter by joking that it warrants an HR meeting. " + "Labeling the fictional coworker 'Coworker FC' also borrows 'FC' from soccer (Football Club), where NBA and NFL Twitter have shifted it to mean 'Fan Club' to playfully group casual fans together as their own mock fanbase."
        },
        nlpComparison: {
            actualIntent: "Sarcastic/Banter",
            whyNLPFails: "Standard sentiment tools read 'bronze' as a neutral noun and take the made-up 'HR meeting' complaint at face value, missing the 'LeBronze' slander, the hyperbolic joke, and the soccer-borrowed 'FC' ('Fan Club') label."
        }
    },
    {
        id: "nba-03",
        community: "NBA",
        tweetText: "Lebron MVP chants in Orlando at 42. This fuckery is forever.",
        targetExpression: "This fuckery is forever",
        context: "Posted after a 42-year-old LeBron James received 'MVP' chants during a road game in Orlando, flipping a famous 2015 tweet that predicted his decline at age 30.",
        tweetURL: "https://x.com/tayoshi222/status/2123244080109133871",
        category: "Valence Inversion",
        secondaryCategories: [
            "Multi-Word Expression"
        ],
        literalMeaning: "Foolishness, irritating nonsense, or unfair behavior that will never end.",
        sociolectMeaning: "LeBron James's unreals and seemingly permanent dominace and longetivity in the NBA, despite being 42 years old.",
        pragmatics: {
            primaryMechanism: "In-group signaling",
            secondaryMechanisms: [
                "Presupposition",
                "Speech Act"
            ],
            analysis: "To catch the full meaning here, you have to know the viral 2015 NBA Twitter post that said, 'LeBron is 30, this fuckery won't go on for much longer, thank god.' " + "By flipping that quote into 'This fuckery is forever' at age 42, the poster is performing a celebratory speech act of praise while signaling insider NBA Twitter knowledge. " + "The profanity 'fuckery' undergoes valence inversion—instead of complaining about annoying behavior, it expresses amazement at how long LeBron has stayed at an MVP level."
        },
        nlpComparison: {
            actualIntent: "Positive",
            whyNLPFails: "Standard sentiment models immediately flag the profanity 'fuckery' as negative and miss both the valence inversion and the callback to the 2015 LeBron tweet."
        }
    },
    // ================= NFL (3 Active) =================
    {
        id: "nfl-01",
        community: "NFL",
        tweetText: "Jalen just threw a Wawa Hoagiefest what the fuck",
        targetExpression: "threw a Wawa Hoagiefest",
        context: "Posted by a Philadelphia Eagles fan reacting to quarterback Jalen Hurts throwing an interception, adapting the common NFL joke about a QB throwing a sandwich or sub instead of a pass with a local Philly reference.",
        tweetURL: "https://x.com/icyvert/status/2104762360497868896?a=zs7sTCFSdzg12azJIIc&s=46",
        category: "Multi-Word Expression",
        literalMeaning: "Tossing a sandwich promotion or sub event from Wawa instead of throwing a football.",
        sociolectMeaning: "Throwing an awful, off-target pass or interception, playfully swapping in a beloved Philly hoagie staple.",
        pragmatics: {
            primaryMechanism: "Conversational Implicature",
            secondaryMechanisms: [
                "In-group signaling",
                "Banter / Face-threat"
            ],
            analysis: "On NFL Twitter, whenever a quarterback throws a bad pick or wild pass, fans joke that they threw a sandwich, sub, or burger instead of a football. " + "Swapping in 'Wawa Hoagiefest' takes that running joke and brings in a staple that Philly fans know and love, signaling shared fan culture while implicating that Hurts's pass was way off target. " + "Even with 'what the fuck' right after, the poster is venting frustration through exaggerated sports humor rather than making a literal claim."
        },
        nlpComparison: {
            actualIntent: "Sarcastic/Banter",
            whyNLPFails: "Standard sentiment tools get tripped up by 'what the fuck' and take 'threw a Wawa Hoagiefest' literally, missing the recurring NFL 'thrown sandwich' joke and the Philly local reference."
        }
    },
    {
        id: "nfl-02",
        community: "NFL",
        tweetText: "226 bookmarks bears fc getting ready to blitz someone whose a fan of a team that has red40 liquid iv mckinstry as cb1",
        targetExpression: "red40 liquid iv mckinstry as cb1 / bears fc / blitz",
        context: "Posted by a Saints fan (@AlexTopsAll2) reacting to another Saints fan (@CHR1S0LAVE) predicting the defense would hold the Bears under 25 points—and Bears fans bookmarking the post to hold receipts if that prediction blows up.",
        category: "Lexical Ambiguity (Polysemy)",
        literalMeaning: "A football club making a defensive rush toward a quarterback, paired with a cornerback named McKinstry and references to food coloring and hydration packets.",
        sociolectMeaning: "Bears fans saving a bold prediction to pile on a Saints fan who's overconfident with Kool-Aid McKinstry as their #1 cornerback.",
        pragmatics: {
            primaryMechanism: "Banter / Face-threat",
            secondaryMechanisms: [
                "In-group signaling",
                "Conversational Implicature"
            ],
            analysis: "Here, a Saints fan is basically roasting their own fanbase's confidence after someone claimed New Orleans would hold Chicago under 25. " + "'226 bookmarks' points to Bears fans saving the post to pull receipts later if the Bears run up the score, while 'bears fc getting ready to blitz someone' uses 'FC' (borrowed from soccer's Football Club to mean Fan Club) and 'blitz' to frame Bears fans as a coordinated pack ready to jump into the replies. " + "Calling out 'red40 liquid iv mckinstry as cb1' riffs on Kool-Aid McKinstry's nickname by swapping in artificial red dye and a hydration packet, making the punchline that New Orleans shouldn't talk big with him as CB1."
        },
        nlpComparison: {
            actualIntent: "Sarcastic/Banter",
            whyNLPFails: "Standard sentiment tools read 'blitz', 'red40', 'liquid iv', and '226 bookmarks' as neutral or literal details and miss the receipt-bookmarking setup, 'FC' fan-club shift, and the Kool-Aid McKinstry nickname riff."
        }
    },
    {
        id: "nfl-03",
        community: "NFL",
        tweetText: 'The NFL "suspending" Puka Nacua while he\'s on IR',
        targetExpression: '"suspending" ... while he\'s on IR',
        context: "Reacting to the NFL's three-game personal conduct suspension of Rams wide receiver Puka Nacua while he is already on Injured Reserve (and likely out for the season following knee surgery), paired with a video of someone pretending to help lift an item for trash and then high-fiving the person actually carrying it.",
        tweetURL: "https://x.com/42cyc/status/2123516961804206314?a=5aorgMqYcj0a8zyctJs&s=46",
        category: "Lexical Ambiguity (Polysemy)",
        literalMeaning: "Barring a player from participating in games as a disciplinary penalty.",
        sociolectMeaning: "Applying a game suspension when the player is already injured and unable to play anyway, making the on-field penalty feel like a freebie.",
        pragmatics: {
            primaryMechanism: "Conversational Implicature",
            secondaryMechanisms: [
                "Banter / Face-threat",
                "In-group signaling"
            ],
            analysis: "Putting 'suspending' in quotes flags the catch here: Nacua is already out on Injured Reserve, so serving three games of a suspension while hurt doesn't cost him extra active snaps. " + "The video makes that point visual—the NFL is like the person faking a lift while others carry something out, then high-fiving like they put in real work. " + "Even though he still forfeits roughly $961,000 in game checks and faces a warning about future violations or his diversion program, fans are calling out the timing because on the surface it looks like a convenient way to knock out the ban while he's sidelined anyway."
        },
        nlpComparison: {
            actualIntent: "Sarcastic/Banter",
            whyNLPFails: "Standard sentiment tools read 'suspending' as a straightforward disciplinary news update and miss both the scare-quote irony around an IR suspension and the visual joke of faking effort for a high-five."
        }
    }
];
const SPORTSTWT_CORPUS = CORPUS_INPUT.map((entry)=>({
        ...entry,
        vaderBaseline: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vader$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["scoreVader"])(entry.tweetText)
    }));
}),
"[project]/lib/vader.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VADER_THRESHOLD",
    ()=>VADER_THRESHOLD,
    "formatCompound",
    ()=>formatCompound,
    "scoreVader",
    ()=>scoreVader,
    "vaderLabel",
    ()=>vaderLabel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$vader$2d$sentiment$2f$build$2f$vaderSentiment$2e$bundle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/vader-sentiment/build/vaderSentiment.bundle.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$vader$2d$sentiment$2f$src$2f$vader_lexicon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/vader-sentiment/src/vader_lexicon.js [app-ssr] (ecmascript)");
;
;
const VADER_THRESHOLD = 0.05;
function vaderLabel(compound) {
    if (compound >= VADER_THRESHOLD) return 'Positive';
    if (compound <= -VADER_THRESHOLD) return 'Negative';
    return 'Neutral';
}
const EDGE_PUNCTUATION = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;
/*
 * Finds lexicon words in the post. These are base lexicon valences. VADER's final
 * score also applies negation, booster words, capitalization, and punctuation rules,
 * so a word's valence here is not its exact contribution to the compound score.
 */ function findTriggers(text) {
    const seen = new Set();
    const found = [];
    for (const raw of text.toLowerCase().split(/\s+/)){
        if (!raw) continue;
        // Try the raw token first (the lexicon includes emoticons), then with edge punctuation removed.
        const candidates = [
            raw,
            raw.replace(EDGE_PUNCTUATION, '')
        ];
        for (const word of candidates){
            if (word && Object.prototype.hasOwnProperty.call(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$vader$2d$sentiment$2f$src$2f$vader_lexicon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lexicon"], word)) {
                if (!seen.has(word)) {
                    seen.add(word);
                    found.push({
                        word,
                        valence: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$vader$2d$sentiment$2f$src$2f$vader_lexicon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lexicon"][word]
                    });
                }
                break;
            }
        }
    }
    return found;
}
function scoreVader(text) {
    const scores = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$vader$2d$sentiment$2f$build$2f$vaderSentiment$2e$bundle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SentimentIntensityAnalyzer"].polarity_scores(text);
    return {
        compound: scores.compound,
        label: vaderLabel(scores.compound),
        pos: scores.pos,
        neu: scores.neu,
        neg: scores.neg,
        triggers: findTriggers(text)
    };
}
function formatCompound(compound) {
    return (compound > 0 ? '+' : '') + compound.toFixed(3);
}
}),
];

//# sourceMappingURL=_0gm1xm9_hd35t._.js.map