/** One stylesheet for the paper on screen and for printing. Always black on white, in both site modes. */
export const paperCss = `
.paper{background:#fff;color:#16141a;font:400 14px/1.55 Calibri,"Segoe UI","Nirmala UI","Noto Sans Devanagari",Arial,sans-serif;overflow-wrap:break-word}
.paper p{margin:0 0 8px}
.paper .title{font-size:22px;line-height:1.25;font-weight:700;text-align:center;margin:0 0 4px}
.paper .head{font-size:16px;line-height:1.3;font-weight:700;margin:20px 0 6px;break-after:avoid}
.paper .sub{text-align:center;margin-bottom:16px}
.paper .small{font-size:12px}
.paper .sides{display:flex;justify-content:space-between;gap:24px;margin:0 0 14px}
.paper .sides>div{flex:1;min-width:0}
.paper table{width:100%;border-collapse:collapse;margin:4px 0 14px;table-layout:fixed}
.paper th,.paper td{border:1px solid #9a9a9a;padding:5px 6px;text-align:left;vertical-align:top;font-weight:400;white-space:pre-line}
.paper thead th{background:#ededed;font-weight:700}
.paper tr{break-inside:avoid}
.paper .strong td,.paper .strong th{font-weight:700}
.paper ul,.paper ol{margin:0 0 10px;padding-left:22px}
.paper ul{list-style:disc}.paper ol{list-style:decimal}
.paper li{margin:0 0 5px}
.paper .sign{display:flex;justify-content:space-between;gap:24px;margin-top:46px;break-inside:avoid}
.paper .sign>div:last-child{text-align:right}
.paper .gap{height:14px}
.paper .break{border-top:1px dashed #c9c9c9;margin:22px 0}
@container (max-width:640px){.paper{font-size:13px}.paper th,.paper td{padding:4px}}
@media print{@page{margin:16mm}body{margin:0}.paper{font-size:12.5px;padding:0}.paper .break{border:0;margin:0;break-after:page}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
`;
