(function () {
'use strict';
var HM_DEBUG = location.search.indexOf('hmdebug=1') !== -1;
function hmLog() { if (HM_DEBUG && window.console && console.log) console.log.apply(console, arguments); }
window.hmVersion = '2.3';

var HM_CSS = '@import url("https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500&family=Manrope:wght@400;500;600;700&display=swap");' +
'.hm-widget-wrapper{font-family:Manrope,"Segoe UI",Tahoma,Geneva,Verdana,sans-serif;background-color:#F7F3EC;color:#241F1B;margin:0 auto;padding:48px 20px;display:flex;flex-direction:column;align-items:center;min-height:80vh;width:100%;box-sizing:border-box}' +
'.hm-widget-wrapper a{color:#241F1B}' +
'.hm-widget-wrapper h1,.hm-widget-wrapper h2,.hm-order-title,.hm-gallery-section h3,.hm-widget-wrapper p.subtitle{font-family:Raleway,Manrope,sans-serif;line-height:1.15}' +
'.hm-steps{display:flex;gap:16px;width:100%;margin-bottom:28px;flex-wrap:wrap}' +
'.hm-step{flex:1;min-width:220px;display:flex;gap:14px;align-items:flex-start;background:#fff;border:1px solid rgba(36,31,27,.12);border-radius:0;padding:18px 20px;box-shadow:none}' +
'.hm-step-num{flex-shrink:0;width:32px;height:32px;border-radius:0;background:#2E2A26;color:#fff;font-weight:600;font-size:15px;display:flex;align-items:center;justify-content:center;font-family:Raleway,sans-serif}' +
'.hm-step-text{font-size:14px;color:#6B645C;line-height:1.6}' +
'.hm-step-text b{color:#241F1B;font-size:15px;font-weight:600}' +
'.hm-reminder{display:none;width:100%;margin-bottom:20px;background:#F0E9DD;border:1px solid rgba(36,31,27,.25);border-radius:0;padding:14px 18px;font-size:15px;color:#241F1B;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;box-sizing:border-box;line-height:1.6}' +
'.hm-reminder.show{display:flex}' +
'.hm-reminder-btns{display:flex;gap:8px}' +
'.hm-reminder-btns button{padding:9px 16px;border-radius:0;border:none;cursor:pointer;font-size:13px;font-weight:600;font-family:Manrope,sans-serif}' +
'#reminderGo{background:#2E2A26;color:#fff}#reminderGo:hover{background:#1A1714}' +
'#reminderClose{background:transparent;color:#6B645C;text-decoration:underline}' +
'.hm-scale-wrap{transform-origin:top center;width:100%;max-width:1000px}' +
'.hm-fullwidth{width:100%;margin-top:12px}' +
'.main-wrapper{display:flex;gap:50px;align-items:flex-start;background:#fff;border:1px solid rgba(36,31,27,.12);border-radius:0;padding:44px;box-shadow:none;max-width:1000px;width:100%;box-sizing:border-box}' +
'.left-column{flex:0 0 320px;display:flex;flex-direction:column;gap:16px}' +
'.hm-widget-wrapper p.subtitle{color:#241F1B;margin:0 0 20px 0;font-size:22px;font-weight:300;letter-spacing:.01em;text-align:left}' +
'.frames-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}' +
'.frame-cell{display:flex;flex-direction:column;gap:8px}' +
'.frame-price{font-size:14px;color:#241F1B;font-weight:600;text-align:center;min-height:18px}' +
'.frame-thumb{width:100%;aspect-ratio:1;object-fit:cover;cursor:pointer;border:2px solid transparent;border-radius:0;transition:.25s;box-shadow:none;background:#EFE9DF}' +
'.frame-thumb:hover{transform:scale(1.03)}' +
'.frame-thumb.active{border-color:#241F1B;box-shadow:0 0 0 1px #241F1B}' +
'.hm-gallery-section{display:none;flex-direction:column;gap:14px;width:100%;margin-top:36px;background:#fff;border:1px solid rgba(36,31,27,.12);border-radius:0;padding:28px 32px;box-shadow:none;box-sizing:border-box}' +
'.hm-gallery-section.always{display:flex}' +
'.gallery-header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;position:relative;z-index:60}' +
'.hm-gallery-section h3{font-size:22px;margin:0;color:#241F1B;font-weight:400}' +
'.hm-gallery-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;position:relative;z-index:61}' +
'.hm-tools-sep{width:1px;height:22px;background:rgba(36,31,27,.15);margin:0 4px}' +
'.filter-btn{background:#fff;border:1px solid rgba(36,31,27,.25);border-radius:0;padding:8px 16px;font-size:13px;cursor:pointer;color:#241F1B;font-weight:600;transition:.2s;font-family:Manrope,sans-serif;position:relative;z-index:62}' +
'.filter-btn:hover{background:#2E2A26;color:#fff;border-color:#2E2A26}' +
'.filter-btn.active{background:#2E2A26;color:#fff;border-color:#2E2A26}' +
'[data-tip]{position:relative}' +
'[data-tip]:hover::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);background:#241F1B;color:#fff;font-size:11px;font-weight:400;line-height:1.3;padding:6px 10px;white-space:nowrap;z-index:90;pointer-events:none;letter-spacing:.02em}' +
'[data-tip]:hover::before{content:"";position:absolute;bottom:calc(100% + 2px);left:50%;transform:translateX(-50%);border:4px solid transparent;border-top-color:#241F1B;z-index:90;pointer-events:none}' +
'.hm-gallery-empty{padding:24px;border:1px dashed rgba(36,31,27,.3);border-radius:0;background:#FCFAF6;color:#6B645C;font-size:15px;text-align:center;line-height:1.6}' +
'.saved-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px;padding:6px 0 10px;width:100%}' +
'.saved-item{background:#fff;border:1px solid #E3DED6;padding:10px;display:flex;flex-direction:column;gap:8px;cursor:pointer;position:relative;transition:border-color .2s,box-shadow .2s;user-select:none}' +
'.saved-item:hover{border-color:#B9B2A6}' +
'.saved-item:focus-visible{outline:2px solid #241F1B;outline-offset:2px}' +
'.saved-item.dragging{opacity:.4}' +
'.saved-item.drag-over{border-color:#241F1B;box-shadow:0 0 0 2px rgba(36,31,27,.15)}' +
'.saved-item.selected{border-color:#241F1B;background:#FCFAF6}' +
'.saved-thumb{position:relative;aspect-ratio:1;background:#EFE9DF;border:1px solid #E3DED6;overflow:hidden}' +
'.saved-thumb img.thumb{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}' +
'.saved-caption{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#241F1B;text-align:center}' +
'.saved-caption.unknown{color:#B26A00}' +
'.saved-controls{display:flex;gap:6px;justify-content:center;align-items:center;flex-wrap:wrap}' +
'.sq-btn{width:26px;height:26px;border:1px solid #E3DED6;background:#fff;color:#241F1B;border-radius:0;cursor:pointer;font-size:14px;font-weight:700;line-height:1;display:flex;align-items:center;justify-content:center;transition:.15s;font-family:Manrope,sans-serif;padding:0}' +
'.sq-btn:hover{background:#2E2A26;color:#fff;border-color:#2E2A26}' +
'.sq-btn.on{background:#fff;color:#241F1B;border-color:#241F1B}' +
'.sq-btn.on:hover{background:#241F1B;color:#fff}' +
'.sq-btn.fav-on{background:#fff;color:#E0245E;border-color:#E0245E}' +
'.sq-btn.fav-on:hover{background:#E0245E;color:#fff;border-color:#E0245E}' +
'.hm-calc-section{display:flex;gap:32px;align-items:flex-start;width:100%;margin-top:26px;background:#fff;border:1px solid rgba(36,31,27,.12);border-radius:0;padding:28px 32px;box-shadow:none;box-sizing:border-box}' +
'.hm-calc-left{flex:1;min-width:0}' +
'.hm-calc-right{flex:0 0 300px;display:flex;flex-direction:column;gap:10px;position:sticky;top:20px;z-index:5}' +
'.hm-order-title{margin:0 0 10px 0;font-size:38px;font-weight:400;color:#241F1B;letter-spacing:.01em}' +
'.hm-order-instruction{color:#6B645C;font-size:15px;margin-bottom:14px;line-height:1.6;background:#FCFAF6;padding:12px 14px;border-radius:0;border-left:3px solid #2E2A26}' +
'.hm-order-empty{padding:16px;background:#FCFAF6;border:1px dashed rgba(36,31,27,.3);border-radius:0;color:#6B645C;font-size:14px;text-align:center;line-height:1.6}' +
'.hm-warn-row{padding:12px 14px;background:#F6E8D4;border:1px dashed #B26A00;border-radius:0;color:#8A5200;font-size:14px;line-height:1.6;margin-bottom:12px}' +
'.hm-group-head{margin:16px 0 4px;padding:8px 12px;background:#F0EAE0;border-radius:0;display:flex;justify-content:space-between;font-size:14px;font-weight:600;color:#241F1B}' +
'.hm-sheet-name-label{font-size:14px;color:#6B645C;display:block;margin-bottom:6px;line-height:1.6}' +
'.hm-sheet-name-input{width:100%;padding:10px 12px;border:1px solid rgba(36,31,27,.25);border-radius:0;font-size:15px;box-sizing:border-box;font-family:Manrope,sans-serif;color:#241F1B;margin-bottom:12px;background:#fff}' +
'.hm-sheet-name-input:focus{outline:2px solid rgba(36,31,27,.25);border-color:#241F1B}' +
'.hm-order-item{margin:10px 0;padding:14px;background:#FCFAF6;border-radius:0;display:flex;align-items:center;gap:14px;border-left:3px solid #2E2A26}' +
'.hm-order-item.outofstock{opacity:.75;border-left-color:#B26A00}' +
'.hm-order-item-frame-img{flex-shrink:0;width:48px;height:48px;border-radius:0;object-fit:cover;border:1px solid rgba(36,31,27,.15);background:#fff}' +
'.hm-order-item-info{flex:1;text-align:left;min-width:0}' +
'.hm-order-item-name{font-weight:600;color:#241F1B;font-size:15px}' +
'.hm-order-item-frame{color:#6B645C;font-size:13px;margin-top:2px}' +
'.hm-order-item-price{color:#241F1B;font-weight:700;font-size:15px;margin-top:2px}' +
'.hm-order-item-price.na{color:#B26A00;font-weight:600}' +
'.hm-order-item-status{font-size:13px;color:#6B645C;margin-top:4px;line-height:1.4}' +
'.hm-order-item-status.ok{color:#3F6B3A;font-weight:600}' +
'.hm-order-item-status.fail{color:#B26A00;font-weight:600}' +
'.hm-manual-btn{padding:8px 12px;background:#2E2A26;color:#fff;border:none;border-radius:0;font-size:12px;font-weight:600;cursor:pointer;font-family:Manrope,sans-serif;display:none;flex-shrink:0}' +
'.hm-manual-btn:hover{background:#1A1714}' +
'.hm-order-total{margin-top:16px;padding-top:14px;border-top:1px solid rgba(36,31,27,.15);display:flex;justify-content:space-between;align-items:center;font-size:16px}' +
'.hm-order-total strong{color:#241F1B;font-size:26px;font-weight:700;font-family:Raleway,sans-serif}' +
'.hm-savings{display:none;margin-top:10px;padding:10px 14px;background:#E8F0E3;border-radius:0;color:#3F6B3A;font-size:14px;font-weight:600;line-height:1.5}' +
'.hm-savings.show{display:block}' +
'.hm-order-auto,.btn-primary,.btn-secondary,.hm-mobile-bar button,.hm-product-popup-confirm{border-radius:0;font-family:Manrope,sans-serif;font-weight:600;cursor:pointer;transition:.2s;border:none}' +
'.hm-order-auto{width:100%;padding:15px;background:#2E2A26;color:#fff;font-size:15px}' +
'.hm-order-auto:hover{background:#1A1714}' +
'.hm-order-auto:disabled{background:rgba(36,31,27,.3);cursor:not-allowed}' +
'.hm-auto-hint{font-size:12px;color:#6B645C;text-align:center;line-height:1.4;margin-top:-2px}' +
'.action-buttons .btn-primary,.action-buttons .btn-secondary{font-family:Raleway,Manrope,sans-serif;font-weight:400;letter-spacing:.02em}' +
'.btn-mode{padding:13px 24px;border:1px solid rgba(36,31,27,.35);border-radius:0;cursor:pointer;font-size:14px;background:#fff;color:#241F1B;transition:.2s;font-family:Manrope,sans-serif;font-weight:600}' +
'.btn-mode:hover{background:#2E2A26;color:#fff;border-color:#2E2A26}' +
'.hm-calc-right .btn-mode{width:100%;box-sizing:border-box}' +
'.selected-count{font-size:14px;color:#6B645C;font-weight:400;margin-bottom:8px;line-height:1.6}' +
'.selected-count strong{color:#241F1B;font-weight:700}' +
'.hm-center-notice{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) scale(.96);background:#FCFAF6;color:#241F1B;border:1px solid #241F1B;padding:24px 32px;font-size:15px;line-height:1.6;text-align:center;z-index:99999999;opacity:0;pointer-events:none;transition:.25s;max-width:440px;box-shadow:0 12px 40px rgba(36,31,27,.25);font-family:Manrope,sans-serif}' +
'.hm-center-notice.show{opacity:1;transform:translate(-50%,-50%) scale(1)}' +
'.hm-center-notice b{font-family:Raleway,sans-serif;font-weight:500;display:block;margin-bottom:6px;font-size:16px}' +
'.hm-mobile-bar{display:none;position:fixed;bottom:0;left:0;right:0;z-index:99998;background:#fff;border-top:1px solid rgba(36,31,27,.15);padding:12px 16px;align-items:center;justify-content:space-between;gap:12px}' +
'.hm-mobile-bar.show{display:flex}' +
'.hm-mobile-bar-info{display:flex;flex-direction:column}' +
'.hm-mobile-bar-info strong{font-size:18px;color:#241F1B;font-family:Raleway,sans-serif}' +
'.hm-mobile-bar-info span{font-size:13px;color:#6B645C}' +
'.hm-mobile-bar button{padding:12px 22px;background:#2E2A26;color:#fff;font-size:14px}' +
'.hm-mobile-bar button:hover{background:#1A1714}' +
'.right-column{flex:1;display:flex;flex-direction:column;align-items:center;gap:16px}' +
'.editor-col{width:400px;max-width:100%;margin:0 auto;display:flex;flex-direction:column;gap:14px;align-items:stretch}' +
'.controls-top{display:none;flex-direction:column;gap:10px;width:320px;max-width:100%;margin:0 auto}' +
'.controls-row{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:nowrap;width:100%}' +
'.ctl-label{font-size:12px;color:#6B645C;flex-shrink:0}' +
'.zoom-container{flex:0 1 220px;display:flex;align-items:center;gap:6px;background:transparent;border:none;padding:0;font-size:13px;color:#6B645C;min-width:0;justify-content:center}' +
'.zoom-container input[type=range]{-webkit-appearance:none;appearance:none;flex:1;min-width:40px;height:2px;background:rgba(36,31,27,.22);border-radius:0;outline:none;cursor:pointer}' +
'.zoom-container input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:14px;height:14px;border-radius:50%;background:#241F1B;border:none;cursor:pointer}' +
'.zoom-container input[type=range]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#241F1B;border:none;cursor:pointer}' +
'.zoom-container input[type=range]::-moz-range-track{height:2px;background:rgba(36,31,27,.22)}' +
'.zoom-step,.rotate-btn,.reset-btn{border:none;background:transparent;color:#6B645C;transition:color .15s;cursor:pointer;font-family:Manrope,sans-serif;flex-shrink:0}' +
'.zoom-step:hover,.rotate-btn:hover,.reset-btn:hover{color:#241F1B}' +
'.zoom-step{width:32px;height:32px;font-size:20px;line-height:1;padding:0;font-weight:600}' +
'.zoom-input-wrapper{display:flex;align-items:center;gap:2px;background:transparent;border:none;padding:0;flex-shrink:0}' +
'.zoom-input-wrapper input{width:34px;border:none;text-align:right;font-size:13px;font-weight:700;color:#241F1B;outline:none;background:transparent;font-family:Manrope,sans-serif}' +
'.reset-btn{padding:5px 6px;font-size:11px;font-weight:600}' +
'.rotate-container{display:flex;align-items:center;gap:4px;background:transparent;border:none;padding:0;font-size:12px;color:#6B645C;flex-shrink:0}' +
'.rotate-btn{width:28px;height:28px;font-size:16px;display:flex;align-items:center;justify-content:center;padding:0}' +
'.preview-wrapper{display:flex;justify-content:center;align-items:center;width:100%}' +
'.rotation-container{transition:transform .4s cubic-bezier(.4,0,.2,1);transform-origin:center center;width:400px;height:400px;position:relative}' +
'.preview-area{position:relative;width:100%;height:100%;cursor:grab;touch-action:none}' +
'.preview-area:active{cursor:grabbing}' +
'.preview-area.hm-dragover{outline:2px dashed #241F1B;outline-offset:-8px;background:#F0E9DD}' +
'.photo-layer{position:absolute;z-index:1;overflow:hidden;background-color:#EFE9DF;border-radius:0;display:flex;justify-content:center;align-items:center}' +
'.light-overlay,.light-glare{position:absolute;inset:0;pointer-events:none;z-index:1;display:none}' +
'.placeholder-text{position:absolute;color:#6B645C;font-size:15px;font-weight:300;cursor:pointer;z-index:5;transition:opacity .3s;text-align:center;padding:10px 18px;border:1px dashed rgba(36,31,27,.4);border-radius:0;background-color:rgba(255,255,255,.85);line-height:1.6;font-family:Raleway,Manrope,sans-serif}' +
'.placeholder-text:hover{color:#241F1B;border-color:#241F1B;background-color:#fff}' +
'.user-photo{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) scale(1);pointer-events:none;min-width:0;min-height:0;max-width:none;max-height:none;transition:transform .05s ease-out;z-index:1;display:none}' +
'.frame-bg{width:100%;height:100%;position:absolute;top:0;left:0;z-index:2;pointer-events:none;object-fit:contain}' +
'.mode-hint{font-size:14px;color:#6B645C;text-align:center;margin:0;line-height:1.6;width:100%}' +
'.action-buttons{width:100%;display:none;flex-direction:column;gap:10px}' +
'.btn-primary,.btn-secondary{padding:13px 24px;border-radius:0;font-size:15px;transition:.2s;text-align:center;width:100%;box-sizing:border-box}' +
'.btn-primary{background-color:#2E2A26;color:#fff}' +
'.btn-primary:hover{background-color:#1A1714}' +
'.btn-secondary{background-color:#fff;color:#241F1B;border:1px solid rgba(36,31,27,.35);display:flex;align-items:center;justify-content:center}' +
'.btn-secondary:hover{background-color:#2E2A26;color:#fff;border-color:#2E2A26}' +
'.hm-file-input{display:none}' +
'.hm-lightbox{display:none;position:fixed;inset:0;background:rgba(36,31,27,.8);z-index:99999;justify-content:center;align-items:center;padding:20px}' +
'.hm-lightbox.open{display:flex}' +
'.lb-content{background:#fff;border-radius:0;padding:24px;max-width:620px;width:100%;display:flex;flex-direction:column;align-items:center;gap:16px;position:relative;border:1px solid rgba(36,31,27,.15)}' +
'.lb-content img{max-width:100%;max-height:60vh;border-radius:0;border:1px solid rgba(36,31,27,.12)}' +
'.lb-buttons{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}' +
'.lb-buttons button{width:auto}' +
'.lb-close{position:absolute;top:10px;right:14px;background:none;border:none;font-size:26px;cursor:pointer;color:#6B645C}' +
'.lb-close:hover{color:#241F1B}' +
'.hm-product-popup{display:none;position:fixed;inset:0;background:rgba(36,31,27,.85);z-index:9999999;justify-content:center;align-items:center;padding:20px}' +
'.hm-product-popup.open{display:flex}' +
'.hm-product-popup-content{background:#fff;border-radius:0;width:90%;max-width:900px;height:85vh;position:relative;overflow:hidden;display:flex;flex-direction:column;border:1px solid rgba(36,31,27,.15)}' +
'.hm-product-popup-header{padding:15px 20px;background:#FCFAF6;border-bottom:1px solid rgba(36,31,27,.12);display:flex;justify-content:space-between;align-items:center}' +
'.hm-product-popup-title{font-weight:600;color:#241F1B;font-size:16px;font-family:Raleway,sans-serif}' +
'.hm-product-popup-close{background:none;border:none;font-size:24px;cursor:pointer;color:#6B645C;padding:0;width:30px;height:30px;display:flex;align-items:center;justify-content:center}' +
'.hm-product-popup-close:hover{color:#241F1B}' +
'.hm-product-popup iframe{width:100%;flex:1;border:none}' +
'.hm-product-popup-footer{padding:15px 20px;background:#FCFAF6;border-top:1px solid rgba(36,31,27,.12);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}' +
'.hm-product-popup-hint{font-size:13px;color:#6B645C;flex:1 1 240px}' +
'.hm-product-popup-confirm{padding:11px 20px;background:#2E2A26;color:#fff;font-size:14px}' +
'.hm-product-popup-confirm:hover{background:#1A1714}' +
'.hm-sheet-preview{display:none;position:fixed;inset:0;background:rgba(36,31,27,.88);z-index:99999999;justify-content:center;align-items:center;padding:20px}' +
'.hm-sheet-preview.open{display:flex}' +
'.hm-sheet-preview-content{background:#fff;border-radius:0;padding:28px;max-width:800px;width:100%;max-height:90vh;overflow-y:auto;position:relative;border:1px solid rgba(36,31,27,.15)}' +
'.hm-sheet-preview-content img{width:100%;border-radius:0;border:1px solid rgba(36,31,27,.12);display:block;margin-bottom:12px}' +
'.hm-sheet-preview-content h2{margin:0 0 16px;font-size:26px;color:#241F1B;font-family:Raleway,sans-serif;font-weight:500;line-height:1.15}' +
'.hm-order-close-btn{position:absolute;top:14px;right:18px;background:none;border:none;font-size:24px;cursor:pointer;color:#6B645C}' +
'.hm-order-close-btn:hover{color:#241F1B}' +
'.hm-toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(20px);background:#241F1B;color:#fff;padding:13px 24px;border-radius:0;font-size:14px;z-index:999999999;opacity:0;pointer-events:none;transition:.3s;font-family:Manrope,sans-serif;box-shadow:0 6px 24px rgba(36,31,27,.35);max-width:90%;text-align:center;line-height:1.5}' +
'.hm-toast.show{opacity:1;transform:translateX(-50%) translateY(0)}' +
'.hm-toast.success{background:#3F6B3A}' +
'.hm-toast.warn{background:#B26A00}' +
'@media(max-width:900px){.hm-calc-section{flex-direction:column}.hm-calc-right{flex:1;width:100%;position:static}}' +
'@media(max-width:768px){.hm-order-title{font-size:26px}.hm-widget-wrapper p.subtitle{font-size:18px}.hm-gallery-section h3{font-size:18px}.hm-order-instruction,.hm-step-text{font-size:16px}.mode-hint,.selected-count,.hm-sheet-name-label,.hm-order-item-status,.frame-price{font-size:13px}.main-wrapper{flex-direction:column;padding:22px;gap:30px}.left-column{flex:1;width:100%}.right-column{width:100%}.editor-col{width:300px}.controls-top{width:300px}.controls-row{flex-wrap:wrap}.rotation-container{width:300px;height:300px}.saved-list{grid-template-columns:repeat(2,1fr)}.hm-gallery-section,.hm-calc-section{padding:20px}.hm-product-popup-content{width:95%;height:90vh}.hm-widget-wrapper{padding-bottom:90px}}';

var HM_HTML =
'<div class="hm-steps">' +
'<div class="hm-step"><div class="hm-step-num">1</div><div class="hm-step-text"><b>Загрузите фото</b><br>с устройства или перетащите файл прямо в окно рамки</div></div>' +
'<div class="hm-step"><div class="hm-step-num">2</div><div class="hm-step-text"><b>Соберите макеты</b><br>выберите рамку, настройте кадр, сохраните макеты и отметьте нужные</div></div>' +
'<div class="hm-step"><div class="hm-step-num">3</div><div class="hm-step-text"><b>Заказ в один клик</b><br>калькулятор сделает подборку товаров, лист с макетами и оригиналами прикрепится автоматически</div></div>' +
'</div>' +
'<div class="hm-reminder" id="reminderBanner"><span id="reminderText"></span><div class="hm-reminder-btns"><button id="reminderGo">Вернуться к заказу</button><button id="reminderClose">Скрыть</button></div></div>' +
'<div class="hm-scale-wrap" id="scaleWrap"><div class="main-wrapper" id="mainWrapper">' +
'<div class="left-column">' +
'<p class="subtitle">Выберите рамку для вашего фото</p>' +
'<div class="frames-grid" id="framesList">' +
'<div class="frame-cell"><img src="https://static.tildacdn.com/tila6332-3861-4439-b064-613464346239/frame1.png" class="frame-thumb active" data-frame="https://static.tildacdn.com/tila6332-3861-4439-b064-613464346239/frame1.png" data-left="12" data-top="24" data-width="76" data-height="49" alt="Рамка Luxurious"><div class="frame-price" id="framePrice_AM"></div></div>' +
'<div class="frame-cell"><img src="https://static.tildacdn.com/tila6263-6662-4139-b039-343836396263/frame2.png" class="frame-thumb" data-frame="https://static.tildacdn.com/tila6263-6662-4139-b039-343836396263/frame2.png" data-left="12" data-top="23" data-width="76" data-height="49" alt="Рамка Film"><div class="frame-price" id="framePrice_film"></div></div>' +
'<div class="frame-cell"><img src="https://static.tildacdn.com/tila3733-6564-4864-b035-656666663666/frame3.png" class="frame-thumb" data-frame="https://static.tildacdn.com/tila3733-6564-4864-b035-656666663666/frame3.png" data-left="13" data-top="22" data-width="74" data-height="50" alt="Рамка White"><div class="frame-price" id="framePrice_white"></div></div>' +
'<div class="frame-cell"><img src="https://static.tildacdn.com/tila6563-3336-4737-b537-636234646462/frame4.png" class="frame-thumb" data-frame="https://static.tildacdn.com/tila6563-3336-4737-b537-636234646462/frame4.png" data-left="13" data-top="24" data-width="74" data-height="42" alt="Рамка Instagram"><div class="frame-price" id="framePrice_ins"></div></div>' +
'</div>' +
'</div>' +
'<div class="right-column">' +
'<div class="editor-col">' +
'<div class="controls-top" id="controlsTop">' +
'<div class="controls-row"><div class="zoom-container"><span class="ctl-label">Масштаб:</span><button class="zoom-step" id="zoomMinus" title="Уменьшить на 1%" aria-label="Уменьшить масштаб">−</button><input type="range" id="zoomSlider" min="5" max="2000" value="100" aria-label="Масштаб фото"><button class="zoom-step" id="zoomPlus" title="Увеличить на 1%" aria-label="Увеличить масштаб">+</button><div class="zoom-input-wrapper"><input type="number" id="zoomInput" min="5" max="2000" value="100" aria-label="Масштаб фото в процентах"><span>%</span></div></div></div>' +
'<div class="controls-row"><div class="rotate-container"><span class="ctl-label">Фото:</span><button class="rotate-btn" id="photoRotLeft" title="Повернуть фото против часовой">↺</button><button class="rotate-btn" id="photoRotRight" title="Повернуть фото по часовой">↻</button></div><div class="rotate-container"><span class="ctl-label">Рамка:</span><button class="rotate-btn" id="frameRotLeft" title="Повернуть рамку против часовой">↺</button><button class="rotate-btn" id="frameRotRight" title="Повернуть рамку по часовой">↻</button></div><button class="reset-btn" id="resetBtn">Сброс</button></div>' +
'</div>' +
'<div class="preview-wrapper"><div class="rotation-container" id="rotationContainer"><div class="preview-area" id="previewArea"><div class="photo-layer" id="photoLayer"><label for="photoInput" class="placeholder-text" id="placeholderText">Ваше фото<br>загрузите или перетащите файл</label><img src="" id="userPhoto" class="user-photo" alt=""><div class="light-overlay" id="lightOverlay"></div><div class="light-glare" id="lightGlare"></div></div><img src="https://static.tildacdn.com/tila6332-3861-4439-b064-613464346239/frame1.png" id="frameBg" class="frame-bg" alt="Frame"></div></div></div>' +
'<p class="mode-hint">Двигайте, увеличивайте и уменьшайте фото, чтобы выбрать нужный кадр.</p>' +
'<div class="action-buttons" id="actionButtons"><button class="btn-primary" id="saveBtn">Сохранить в галерею</button><label for="photoInput" class="btn-secondary">Выбрать другое фото</label></div>' +
'</div>' +
'<input type="file" id="photoInput" class="hm-file-input" accept="image/*">' +
'</div>' +
'</div></div>' +
'<div class="hm-fullwidth">' +
'<div class="hm-gallery-section always" id="savedGallery">' +
'<div class="gallery-header"><h3>Галерея:</h3><div class="hm-gallery-tools" id="galleryTools">' +
'<button type="button" class="filter-btn" id="thumbMinus" title="Уменьшить миниатюры">−</button>' +
'<button type="button" class="filter-btn" id="thumbPlus" title="Увеличить миниатюры">+</button>' +
'<span class="hm-tools-sep"></span>' +
'<button type="button" class="filter-btn" id="selectAllBtn" data-tip="Выделить все макеты">Выбрать все</button>' +
'<button type="button" class="filter-btn" id="deselectAllBtn" data-tip="Снять выделение">Снять всё</button>' +
'<button type="button" class="filter-btn" id="filterBtn" data-tip="Оставить в галерее только избранное" aria-pressed="false">Только избранное</button>' +
'<span class="hm-tools-sep"></span>' +
'<button type="button" class="filter-btn" id="exportBtn" data-tip="Скачать макеты одним JSON файлом">Скачать копию</button>' +
'<button type="button" class="filter-btn" id="importBtn" data-tip="Восстановить макеты из файла копии">Восстановить</button>' +
'<button type="button" class="filter-btn" id="clearAllBtn" data-tip="Удалить все макеты">Очистить все</button>' +
'</div></div>' +
'<div class="saved-list" id="savedList"></div>' +
'<p class="mode-hint" style="text-align:left">Меняйте порядок макетов перетаскиванием. Чтобы добавить макет в калькулятор заказа, выделите его галочкой.</p>' +
'<input type="file" id="importInput" accept=".json,application/json" style="display:none">' +
'</div>' +
'<div class="hm-calc-section" id="orderSection">' +
'<div class="hm-calc-left">' +
'<h2 class="hm-order-title">Калькулятор заказа</h2>' +
'<div class="selected-count" id="selectedCount">Выбрано макетов: <strong>0</strong></div>' +
'<div class="hm-order-instruction">Отмечайте макеты в галерее выше — товары с нужными рамками и актуальными ценами появятся здесь автоматически.</div>' +
'<label class="hm-sheet-name-label" for="sheetNameInput">Название листа (имя PDF-файла в заказе):</label>' +
'<input type="text" id="sheetNameInput" class="hm-sheet-name-input" placeholder="Например: Заказ Ивановой, 5 слайдов">' +
'<div id="orderItemsList"></div>' +
'<div class="hm-order-total"><span>Итого:</span><strong id="orderTotalPrice">0 ₽</strong></div>' +
'<div class="hm-savings" id="savingsNote"></div>' +
'</div>' +
'<div class="hm-calc-right">' +
'<button class="hm-order-auto" id="autoAddBtn" type="button">Добавить слайды в корзину</button>' +
'<div class="hm-auto-hint">Лист заказа с макетами прикрепится автоматически</div>' +
'<button class="btn-mode" id="previewSheetBtn" type="button">Предпросмотр PDF-листа</button>' +
'<button class="btn-mode" id="refreshPricesBtn" type="button">Обновить цены и наличие</button>' +
'</div>' +
'</div>' +
'</div>' +
'<div class="hm-center-notice" id="centerNotice"><b>Пожалуйста, ожидайте</b>Идёт загрузка товаров и листа заказа с вашими макетами в корзину.</div>' +
'<div class="hm-mobile-bar" id="mobileBar"><div class="hm-mobile-bar-info"><strong id="mobileBarTotal">0 ₽</strong><span id="mobileBarCount">Выбрано макетов: 0</span></div><button id="mobileBarBtn" type="button">К оформлению</button></div>' +
'<div class="hm-sheet-preview" id="sheetPreview"><div class="hm-sheet-preview-content"><button class="hm-order-close-btn" id="sheetPreviewClose">×</button><h2>PDF-лист: сводка заказа и макеты с оригиналами</h2><div id="sheetPreviewPages"></div><p class="mode-hint">Первая страница — сводка заказа, далее по одной странице на каждый слайд.</p></div></div>' +
'<div class="hm-product-popup" id="productPopup"><div class="hm-product-popup-content"><div class="hm-product-popup-header"><div class="hm-product-popup-title" id="productPopupTitle">Товар</div><button class="hm-product-popup-close" id="productPopupClose">×</button></div><iframe id="productIframe" src="" title="Страница товара"></iframe><div class="hm-product-popup-footer"><div class="hm-product-popup-hint">Выберите рамку и нажмите «В корзину» на странице товара</div><button class="btn-mode" id="productPopupNewTab" type="button">Открыть в новой вкладке</button><button class="hm-product-popup-confirm" id="productPopupConfirm">Готово, добавлено</button></div></div></div>' +
'<div class="hm-lightbox" id="lightbox"><div class="lb-content"><button class="lb-close" id="lbClose">×</button><img id="lbImage" src="" alt="Просмотр макета"><div class="lb-buttons"><button class="btn-primary" id="lbDownload">Скачать</button><button class="btn-secondary" id="lbEdit">Открыть в редакторе</button><button class="btn-mode" id="lbHeart">В избранное</button></div></div></div>';

function boot() {
    if (document.querySelector('#hmWidgetMount .hm-widget-wrapper')) return;
    var mount = document.getElementById('hmWidgetMount');
    if (!mount) {
        mount = document.createElement('div');
        mount.id = 'hmWidgetMount';
        (document.querySelector('.t-records') || document.body).appendChild(mount);
    }
    if (!document.getElementById('hmWidgetStyles')) {
        var styleEl = document.createElement('style');
        styleEl.id = 'hmWidgetStyles';
        styleEl.textContent = HM_CSS;
        document.head.appendChild(styleEl);
    }
    var wrapper = document.createElement('div');
    wrapper.className = 'hm-widget-wrapper';
    wrapper.innerHTML = HM_HTML;
    mount.appendChild(wrapper);
    MAIN();
}

function MAIN() {
    var CONFIG = {
        storeMaxW: 1600, thumbSize: 400, designW: 1000,
        maxScale: 1.5, minScale: 0.55, priceTTL: 60 * 60 * 1000,
        sheet: { W: 1190, H: 1684, mock: 480 },
        pdfQuality: { normal: 0.82, big: 0.65, huge: 0.5, bigAt: 25, hugeAt: 40 },
        thumbMin: 100, thumbStep: 30,
        catalogUrl: 'https://verhozik.github.io/hm-widget/products.json',
        frames: {
            AM:   { name: 'LUXURIOS',  variant: 'LUXURIOS',  slug: 'am',    img: 'https://static.tildacdn.com/tila6332-3861-4439-b064-613464346239/frame1.png', file: 'frame1' },
            film: { name: 'FILM',      variant: 'FILM',      slug: 'film',  img: 'https://static.tildacdn.com/tila6263-6662-4139-b039-343836396263/frame2.png', file: 'frame2' },
            white:{ name: 'WHITE',     variant: 'WHITE',     slug: 'white', img: 'https://static.tildacdn.com/tila3733-6564-4864-b035-656666663666/frame3.png', file: 'frame3' },
            ins:  { name: 'INS-STYLE', variant: 'Ins Stile', slug: 'ins',   img: 'https://static.tildacdn.com/tila6563-3336-4737-b537-636234646462/frame4.png', file: 'frame4' }
        },
        legacyProducts: {
            1: { name: '1 слайд', url: 'https://happy-moments-gifts.tilda.ws/slides/tproduct/812488086143-1-slaid' },
            3: { name: 'Три счастливых момента', url: 'https://happy-moments-gifts.tilda.ws/slides/tproduct/584940897953-tri-schastlivih-momenta' },
            5: { name: 'История любви', url: 'https://happy-moments-gifts.tilda.ws/slides/tproduct/618651871033-istoriya-lyubvi' },
            8: { name: 'Целая жизнь', url: 'https://happy-moments-gifts.tilda.ws/slides/tproduct/333736709813-tselaya-zhizn' }
        }
    };
    var FILM = { filter: 'brightness(1.06) contrast(1.05) saturate(1.12)', overlay: { color: '255,255,255', alpha: 0.07, op: 'screen' }, glare: 0.08 };

    var frameNames = {}, frameVariantLabels = {}, frameSlugs = {}, frameImages = {};
    Object.keys(CONFIG.frames).forEach(function(k) { frameNames[k] = CONFIG.frames[k].name; frameVariantLabels[k] = CONFIG.frames[k].variant; frameSlugs[k] = CONFIG.frames[k].slug; frameImages[k] = CONFIG.frames[k].img; });

    var isDragging = false, sClientX = 0, sClientY = 0, sLocalX = 0, sLocalY = 0;
    var currentX = 0, currentY = 0, scalePercent = 100, coverZoom = 100;
    var photoRotation = 0, frameRotation = 0;
    var win = { left: 12, top: 24, width: 76, height: 49 };
    var showFavoritesOnly = false;
    var currentLightboxDesign = null;
    var cachedSheetFile = null;
    var currentAttachBase = 'happy-moments-list';
    var autoScale = 1;
    var designsStore = [];
    var designIdSeq = 0;
    var currentProducts = [];
    var priceCache = {};
    var priceFails = {};
    var catalogItems = [];
    var catalogJson = null;
    var liveMode = false;
    var thumbSize = 150;

    var $ = function(id) { return document.getElementById(id); };
    var scaleWrap = $('scaleWrap'), mainWrapper = $('mainWrapper');
    var previewArea = $('previewArea'), userPhoto = $('userPhoto');
    var placeholderText = $('placeholderText'), photoLayer = $('photoLayer');
    var lightOverlay = $('lightOverlay'), lightGlare = $('lightGlare');
    var zoomSlider = $('zoomSlider'), zoomInput = $('zoomInput');
    var rotationContainer = $('rotationContainer');
    var savedGallery = $('savedGallery'), savedList = $('savedList');
    var selectedCountEl = $('selectedCount'), sheetNameInput = $('sheetNameInput');
    var savingsNote = $('savingsNote');
    var mobileBar = $('mobileBar'), mobileBarTotal = $('mobileBarTotal'), mobileBarCount = $('mobileBarCount');
    var centerNotice = $('centerNotice');
    var currentFrameSrc = CONFIG.frames.AM.img;

    try { var ts0 = parseInt(localStorage.getItem('hmThumbSize') || '', 10); if (ts0 >= CONFIG.thumbMin) thumbSize = ts0; } catch (e) {}

    function track(name, payload) {
        try {
            if (window.dataLayer) window.dataLayer.push(Object.assign({ event: 'hm_' + name }, payload || {}));
            if (window.ga) window.ga('send', 'event', 'HappyMoments', name);
            if (window.ym && window.hmYaCounterId) window.ym(window.hmYaCounterId, 'reachGoal', 'hm_' + name);
        } catch (e) {}
        hmLog('HM track:', name, payload || '');
    }

    function applyFilm() {
        userPhoto.style.filter = FILM.filter;
        lightOverlay.style.display = 'block';
        lightOverlay.style.mixBlendMode = FILM.overlay.op;
        lightOverlay.style.background = 'rgba(' + FILM.overlay.color + ',' + FILM.overlay.alpha + ')';
        lightGlare.style.display = 'block';
        lightGlare.style.background = 'linear-gradient(115deg, rgba(255,255,255,' + FILM.glare + ') 0%, rgba(255,255,255,0) 55%)';
    }

    function showCenterNotice() { centerNotice.classList.add('show'); }
    function hideCenterNotice() { centerNotice.classList.remove('show'); }

    function dbOpen() {
        return new Promise(function(res, rej) {
            if (!window.indexedDB) return rej(new Error('no idb'));
            var rq = indexedDB.open('happyMomentsDB', 1);
            rq.onupgradeneeded = function(e) { var db = e.target.result; if (!db.objectStoreNames.contains('designs')) db.createObjectStore('designs', { keyPath: 'id' }); };
            rq.onsuccess = function() { res(rq.result); };
            rq.onerror = function() { rej(rq.error); };
        });
    }
    function dbGetAll() {
        return dbOpen().then(function(db) {
            return new Promise(function(res) {
                var rq = db.transaction('designs', 'readonly').objectStore('designs').getAll();
                rq.onsuccess = function() { res(rq.result || []); };
                rq.onerror = function() { res([]); };
            });
        });
    }
    function dbPutAll(list) {
        return dbOpen().then(function(db) {
            return new Promise(function(res, rej) {
                var tx = db.transaction('designs', 'readwrite');
                var st = tx.objectStore('designs');
                st.clear();
                list.forEach(function(d) { st.put(d); });
                tx.oncomplete = res;
                tx.onerror = function() { rej(tx.error); };
            });
        });
    }
    function persistStore() { dbPutAll(designsStore).catch(function() { try { localStorage.setItem('happyMomentsDesigns', JSON.stringify(designsStore)); } catch (e) {} }); }
    function initStore() {
        return dbGetAll().then(function(list) {
            if (list && list.length) { designsStore = list.sort(function(a, b) { return a.id - b.id; }); }
            else {
                var legacy = null;
                try { legacy = JSON.parse(localStorage.getItem('happyMomentsDesigns') || 'null'); } catch (e) {}
                if (legacy && legacy.length) {
                    designsStore = legacy;
                    dbPutAll(designsStore).then(function() { try { localStorage.removeItem('happyMomentsDesigns'); } catch (e) {} }).catch(function() {});
                }
            }
        }).catch(function() {
            try { designsStore = JSON.parse(localStorage.getItem('happyMomentsDesigns') || '[]'); } catch (e) { designsStore = []; }
        });
    }

    (function loadPriceCache() {
        try {
            var raw = JSON.parse(localStorage.getItem('hmPriceCache') || '{}');
            var now = Date.now();
            Object.keys(raw).forEach(function(k) { if (raw[k] && typeof raw[k].price === 'number' && now - raw[k].ts < CONFIG.priceTTL) priceCache[k] = raw[k].price; });
        } catch (e) {}
    })();
    function savePriceCache(key, price) {
        priceCache[key] = price;
        try {
            var raw = JSON.parse(localStorage.getItem('hmPriceCache') || '{}');
            raw[key] = { price: price, ts: Date.now() };
            localStorage.setItem('hmPriceCache', JSON.stringify(raw));
        } catch (e) {}
    }

    function loadCatalogJson() {
        if (!window.fetch) return Promise.resolve(null);
        return fetch(CONFIG.catalogUrl + '?t=' + Date.now(), { cache: 'no-store' }).then(function(r) {
            if (!r.ok) return null;
            return r.json();
        }).then(function(json) {
            if (json && json.items && json.items.length) {
                catalogJson = json;
                json.items.forEach(function(it) {
                    var vs = it.variants || {};
                    Object.keys(vs).forEach(function(fk) {
                        var v = vs[fk];
                        if (typeof v.price === 'number' && v.price > 0) priceCache[it.size + '_' + fk] = v.price;
                    });
                });
                hmLog('HM catalog source: products.json (обновлён ' + (json.exportedAt || 'н/д') + ')');
            } else {
                catalogJson = null;
                hmLog('HM catalog source: products.json не найден, будет DOM-скан');
            }
            return catalogJson;
        }).catch(function() { catalogJson = null; return null; });
    }
    function jsonItems() {
        return catalogJson.items.map(function(it) {
            var variants = {};
            Object.keys(it.variants || {}).forEach(function(fk) { variants[fk] = true; });
            return { size: it.size, url: it.url, name: it.name, variants: variants };
        });
    }

    function applyAutoScale() {
        var vw = window.innerWidth;
        if (vw < 768) { autoScale = 1; scaleWrap.style.transform = 'none'; scaleWrap.style.height = 'auto'; return; }
        var avail = scaleWrap.parentElement.clientWidth - 40;
        var s = avail / CONFIG.designW;
        if (s > CONFIG.maxScale) s = CONFIG.maxScale;
        if (s < CONFIG.minScale) s = CONFIG.minScale;
        autoScale = s;
        scaleWrap.style.transform = 'scale(' + s + ')';
        syncScaleHeight();
    }
    function syncScaleHeight() {
        if (autoScale === 1) { scaleWrap.style.height = 'auto'; return; }
        scaleWrap.style.height = (mainWrapper.offsetHeight * autoScale) + 'px';
    }
    var scaleResizeTimer = null;
    window.addEventListener('resize', function() { clearTimeout(scaleResizeTimer); scaleResizeTimer = setTimeout(applyAutoScale, 150); });
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(syncScaleHeight).observe(mainWrapper);

    var hideDepth = 0;
    function pushHide() {
        hideDepth++;
        if (!document.getElementById('hmAutoHideStyle')) {
            var st = document.createElement('style');
            st.id = 'hmAutoHideStyle';
            st.textContent = '.t-popup,[class*="prod-popup"],[class*="cart-popup"],[class*="popup_show"]{top:-10000px!important;left:-10000px!important;opacity:0!important;pointer-events:none!important}';
            document.head.appendChild(st);
        }
    }
    function unlockScroll() {
        try {
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.documentElement.style.overflow = '';
        } catch (e) {}
    }
    function popHide() {
        hideDepth = Math.max(0, hideDepth - 1);
        if (hideDepth === 0) {
            var st = document.getElementById('hmAutoHideStyle');
            if (st) st.remove();
            unlockScroll();
        }
    }
    var autoChain = Promise.resolve();
    function runExclusive(task) { var p = autoChain.then(task, task); autoChain = p.catch(function() {}); return p; }

    function getFrameKey(src) {
        if (!src) return null;
        var s = String(src).toLowerCase();
        var keys = Object.keys(CONFIG.frames);
        for (var i = 0; i < keys.length; i++) if (s.indexOf(CONFIG.frames[keys[i]].file) !== -1) return keys[i];
        return null;
    }
    function sleep(ms) { return new Promise(function(r) { setTimeout(r, ms); }); }
    function isElVisible(el) {
        if (!el) return false;
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return false;
        var cs = getComputedStyle(el);
        return cs.display !== 'none' && cs.visibility !== 'hidden';
    }

    // Универсальный поиск цены: «590 ₽», «590 р.», «1 290 руб»
    var PRICE_RE = /(\d[\d\s\u00a0]*)\s*(₽|р\.|руб\.|руб)/i;
    function priceValue(text) {
        var m = (text || '').match(PRICE_RE);
        if (!m) return null;
        var v = parseInt(m[1].replace(/[\s\u00a0]/g, ''), 10);
        return isNaN(v) ? null : v;
    }

    // ================= КАТАЛОГ =================
    function matcherForFrame(frameKey) {
        var label = frameVariantLabels[frameKey].toLowerCase();
        return function(t) { if (!t) return false; if (t === label || t === 'рамка: ' + label || t.indexOf('рамка: ' + label) !== -1) return true; if (t.length <= 30 && t.indexOf(label) !== -1) return true; return false; };
    }
    function findTextLeaf(root, matcher) {
        var all = root.querySelectorAll('*');
        for (var i = 0; i < all.length; i++) {
            var el = all[i];
            var t = (el.textContent || '').trim().toLowerCase();
            if (matcher(t)) {
                var child = false;
                for (var j = 0; j < el.children.length; j++) if (matcher((el.children[j].textContent || '').trim().toLowerCase())) { child = true; break; }
                if (!child) return el;
            }
        }
        return null;
    }
    function detectSize(text) {
        var m = text.match(/(\d+)\s*слайд/i);
        if (m) return parseInt(m[1], 10);
        if (/три\s+счастливых/i.test(text)) return 3;
        if (/история\s+любви/i.test(text)) return 5;
        if (/целая\s+жизнь/i.test(text)) return 8;
        var words = { 'один': 1, 'два': 2, 'три': 3, 'четыре': 4, 'пять': 5, 'шесть': 6, 'семь': 7, 'восемь': 8, 'девять': 9, 'десять': 10, 'двенадцать': 12 };
        for (var w in words) { if (new RegExp(w + '\\s+слайд', 'i').test(text)) return words[w]; }
        return null;
    }
    function scanCatalog() {
        var items = [];
        var seen = {};
        var anchors = document.querySelectorAll('a[href*="/tproduct/"]');
        for (var i = 0; i < anchors.length; i++) {
            var a = anchors[i];
            var href = a.getAttribute('href') || '';
            var slugPart = href.split('/tproduct/')[1];
            if (slugPart) {
                var key = slugPart.toLowerCase().split('?')[0];
                if (!seen[key]) {
                    var node = a.parentElement, card = null;
                    for (var up = 0; up < 8 && node; up++) {
                        if (node.querySelector && node.querySelector('[class*="price"]')) { card = node; break; }
                        node = node.parentElement;
                    }
                    if (card && isElVisible(card)) {
                        var text = card.textContent || '';
                        var size = detectSize(text);
                        if (!size) {
                            for (var lk in CONFIG.legacyProducts) {
                                var lslug = (CONFIG.legacyProducts[lk].url.split('/tproduct/')[1] || '@').toLowerCase();
                                if (key.indexOf(lslug) !== -1 || lslug.indexOf(key) !== -1) { size = parseInt(lk, 10); break; }
                            }
                        }
                        if (size) {
                            seen[key] = true;
                            var variants = {};
                            Object.keys(frameVariantLabels).forEach(function(fk) { if (findTextLeaf(card, matcherForFrame(fk))) variants[fk] = true; });
                            var nameEl = card.querySelector('[class*="title"],[class*="name"],h3,h4');
                            var name = nameEl ? (nameEl.textContent || '').trim() : '';
                            if (!name || name.length > 60) name = (CONFIG.legacyProducts[size] ? CONFIG.legacyProducts[size].name : 'Набор ' + size);
                            var url = href.indexOf('http') === 0 ? href : (location.origin + (href.charAt(0) === '/' ? '' : '/') + href);
                            items.push({ size: size, url: url, name: name, variants: variants });
                        }
                    }
                }
            }
        }
        if (!items.length) {
            Object.keys(CONFIG.legacyProducts).forEach(function(s) {
                var variants = {};
                Object.keys(frameVariantLabels).forEach(function(fk) { variants[fk] = true; });
                items.push({ size: parseInt(s, 10), url: CONFIG.legacyProducts[s].url, name: CONFIG.legacyProducts[s].name, variants: variants });
            });
        }
        return items;
    }
    function catalogEntry(size, frameKey) {
        for (var i = 0; i < catalogItems.length; i++) if (catalogItems[i].size === size && (!frameKey || catalogItems[i].variants[frameKey])) return catalogItems[i];
        for (var j = 0; j < catalogItems.length; j++) if (catalogItems[j].size === size) return catalogItems[j];
        return null;
    }
    function sizesForFrame(frameKey) {
        var out = [];
        catalogItems.forEach(function(it) { if (it.variants[frameKey] && out.indexOf(it.size) === -1) out.push(it.size); });
        return out;
    }
    function productName(size) { var e = catalogEntry(size); return e ? e.name : ('Набор ' + size); }
    function productUrl(size, frameKey) { var e = catalogEntry(size, frameKey); return e ? e.url : null; }

    // ================= КОНСТРУКТОР =================
    function applyWindow(w) { win = w; photoLayer.style.left = w.left + '%'; photoLayer.style.top = w.top + '%'; photoLayer.style.width = w.width + '%'; photoLayer.style.height = w.height + '%'; }
    applyWindow(win);
    function updatePhotoTransform() {
        var s = scalePercent / 100;
        userPhoto.style.transition = isDragging ? 'none' : 'transform 0.05s ease-out';
        userPhoto.style.transform = 'translate(calc(-50% + ' + currentX + 'px), calc(-50% + ' + currentY + 'px)) scale(' + s + ') rotate(' + photoRotation + 'deg)';
    }
    function updateFrameTransform() { rotationContainer.style.transform = 'rotate(' + frameRotation + 'deg)'; }

    document.querySelectorAll('.frame-thumb').forEach(function(thumb) {
        thumb.setAttribute('tabindex', '0');
        thumb.setAttribute('role', 'button');
        thumb.addEventListener('keydown', function(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); } });
        thumb.addEventListener('click', function() {
            document.querySelectorAll('.frame-thumb').forEach(function(i) { i.classList.remove('active'); });
            this.classList.add('active');
            currentFrameSrc = this.getAttribute('data-frame');
            $('frameBg').src = currentFrameSrc;
            applyWindow({ left: +this.getAttribute('data-left'), top: +this.getAttribute('data-top'), width: +this.getAttribute('data-width'), height: +this.getAttribute('data-height') });
        });
    });

    var photoInput = $('photoInput');
    if (!photoInput) { photoInput = document.createElement('input'); photoInput.type = 'file'; photoInput.id = 'photoInput'; photoInput.className = 'hm-file-input'; photoInput.accept = 'image/*'; document.body.appendChild(photoInput); }

    function loadPhotoFile(file) {
        if (!file) return;
        if (!file.type || file.type.indexOf('image/') !== 0) { alert('Можно загрузить только файл изображения (JPG, PNG и т.п.).'); return; }
        if (file.size && file.size > 25 * 1024 * 1024) { alert('Файл больше 25 МБ. Загрузите фото меньшего размера.'); return; }
        var reader = new FileReader();
        reader.onload = function(ev) {
            var img = new Image();
            img.onerror = function() { alert('Не удалось прочитать изображение. Попробуйте JPG или PNG.'); };
            img.onload = function() {
                userPhoto.src = img.src;
                userPhoto.style.display = 'block';
                placeholderText.style.opacity = '0'; placeholderText.style.pointerEvents = 'none';
                $('controlsTop').style.display = 'flex'; $('actionButtons').style.display = 'flex';
                applyFilm();
                var containerPx = rotationContainer.offsetWidth || 400;
                var winW = win.width / 100 * containerPx, winH = win.height / 100 * containerPx;
                var cover = Math.max(winW / img.naturalWidth, winH / img.naturalHeight) * 100;
                cover = Math.min(2000, Math.max(5, Math.round(cover)));
                currentX = 0; currentY = 0; photoRotation = 0; frameRotation = 0;
                coverZoom = cover;
                setZoom(cover);
                updateFrameTransform(); updatePhotoTransform();
                showToast('Фото загружено в конструктор', 'success');
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    }
    photoInput.addEventListener('change', function(e) { loadPhotoFile(e.target.files[0]); });
    previewArea.addEventListener('dragenter', function(e) { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') !== -1) { e.preventDefault(); previewArea.classList.add('hm-dragover'); } });
    previewArea.addEventListener('dragover', function(e) { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') !== -1) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; previewArea.classList.add('hm-dragover'); } });
    previewArea.addEventListener('dragleave', function() { previewArea.classList.remove('hm-dragover'); });
    previewArea.addEventListener('drop', function(e) { previewArea.classList.remove('hm-dragover'); if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); e.stopPropagation(); loadPhotoFile(e.dataTransfer.files[0]); } });

    function setZoom(v) {
        if (isNaN(v)) v = scalePercent;
        v = Math.max(5, Math.min(2000, Math.round(v)));
        scalePercent = v; zoomSlider.value = v; zoomInput.value = v;
        updatePhotoTransform();
    }
    $('zoomMinus').addEventListener('click', function() { setZoom(scalePercent - 1); });
    $('zoomPlus').addEventListener('click', function() { setZoom(scalePercent + 1); });
    $('resetBtn').addEventListener('click', function() { currentX = 0; currentY = 0; photoRotation = 0; frameRotation = 0; setZoom(coverZoom); updateFrameTransform(); updatePhotoTransform(); });
    $('photoRotLeft').addEventListener('click', function() { photoRotation -= 90; updatePhotoTransform(); });
    $('photoRotRight').addEventListener('click', function() { photoRotation += 90; updatePhotoTransform(); });
    $('frameRotLeft').addEventListener('click', function() { frameRotation -= 90; updateFrameTransform(); });
    $('frameRotRight').addEventListener('click', function() { frameRotation += 90; updateFrameTransform(); });

    previewArea.addEventListener('mousedown', startDrag);
    previewArea.addEventListener('touchstart', startDrag, { passive: true });
    window.addEventListener('mousemove', drag);
    window.addEventListener('touchmove', drag, { passive: false });
    window.addEventListener('mouseup', endDrag);
    window.addEventListener('touchend', endDrag);
    function startDrag(e) {
        if (userPhoto.style.display === 'none' || e.target === placeholderText) return;
        isDragging = true;
        sClientX = e.touches ? e.touches[0].clientX : e.clientX;
        sClientY = e.touches ? e.touches[0].clientY : e.clientY;
        sLocalX = currentX; sLocalY = currentY;
        previewArea.style.cursor = 'grabbing'; userPhoto.style.transition = 'none';
    }
    function drag(e) {
        if (!isDragging) return;
        e.preventDefault();
        var cx = e.touches ? e.touches[0].clientX : e.clientX, cy = e.touches ? e.touches[0].clientY : e.clientY;
        var dx = (cx - sClientX) / autoScale, dy = (cy - sClientY) / autoScale;
        var rad = -frameRotation * Math.PI / 180;
        var cos = Math.cos(rad), sin = Math.sin(rad);
        currentX = sLocalX + dx * cos - dy * sin;
        currentY = sLocalY + dx * sin + dy * cos;
        updatePhotoTransform();
    }
    function endDrag() { if (!isDragging) return; isDragging = false; previewArea.style.cursor = 'grab'; userPhoto.style.transition = 'transform 0.05s ease-out'; }

    zoomSlider.addEventListener('input', function(e) { setZoom(parseInt(e.target.value)); });
    zoomInput.addEventListener('change', function(e) { setZoom(parseInt(e.target.value)); });
    previewArea.addEventListener('wheel', function(e) {
        if (userPhoto.style.display === 'none') return;
        e.preventDefault();
        setZoom(scalePercent + (e.deltaY < 0 ? 5 : -5));
    }, { passive: false });

    function loadImage(src) { return new Promise(function(res, rej) { var i = new Image(); i.crossOrigin = 'Anonymous'; i.onload = function() { res(i); }; i.onerror = function() { rej(new Error('Ошибка: ' + src)); }; i.src = src; }); }
    function compressImageToDataURL(imgSrc, maxWidth, quality) {
        return new Promise(function(resolve, reject) {
            var img = new Image();
            img.onload = function() {
                var c = document.createElement('canvas');
                var w = img.width, h = img.height;
                if (w > maxWidth) { h = Math.round(h * maxWidth / w); w = maxWidth; }
                c.width = w; c.height = h;
                c.getContext('2d').drawImage(img, 0, 0, w, h);
                resolve(c.toDataURL('image/jpeg', quality));
            };
            img.onerror = reject;
            img.src = imgSrc;
        });
    }

    function renderFinal(size, d) {
        var canvas = document.createElement('canvas');
        canvas.width = size; canvas.height = size;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, size, size);
        return loadImage(d.frame).then(function(frameImg) {
            return loadImage(d.image).then(function(photoImg) {
                var w = d.win || win;
                if (typeof w.left !== 'number' || typeof w.width !== 'number') w = win;
                var containerPx = d.containerPx || rotationContainer.offsetWidth || 400;
                var ratio = size / containerPx;
                var dx = typeof d.x === 'number' ? d.x : 0;
                var dy = typeof d.y === 'number' ? d.y : 0;
                var sc = typeof d.scale === 'number' ? d.scale : 100;
                var pr = d.photoRotation || 0;
                var fr = d.frameRotation || 0;
                ctx.save();
                ctx.translate(size / 2, size / 2); ctx.rotate(fr * Math.PI / 180); ctx.translate(-size / 2, -size / 2);
                var winX = w.left / 100 * size, winY = w.top / 100 * size, winW = w.width / 100 * size, winH = w.height / 100 * size;
                ctx.beginPath(); ctx.rect(winX, winY, winW, winH); ctx.clip();
                ctx.fillStyle = '#EFE9DF'; ctx.fillRect(winX, winY, winW, winH);
                ctx.save();
                ctx.translate(winX + winW / 2 + dx * ratio, winY + winH / 2 + dy * ratio);
                ctx.rotate(pr * Math.PI / 180);
                var s = sc / 100 * ratio;
                if (typeof ctx.filter !== 'undefined') ctx.filter = FILM.filter;
                ctx.drawImage(photoImg, -photoImg.width * s / 2, -photoImg.height * s / 2, photoImg.width * s, photoImg.height * s);
                if (typeof ctx.filter !== 'undefined') ctx.filter = 'none';
                ctx.restore();
                if (FILM.overlay) {
                    ctx.save();
                    ctx.globalCompositeOperation = FILM.overlay.op;
                    ctx.globalAlpha = FILM.overlay.alpha;
                    ctx.fillStyle = 'rgb(' + FILM.overlay.color + ')';
                    ctx.fillRect(winX, winY, winW, winH);
                    ctx.restore();
                }
                if (FILM.glare > 0) {
                    ctx.save();
                    var g = ctx.createLinearGradient(winX, winY, winX + winW * 0.7, winY + winH);
                    g.addColorStop(0, 'rgba(255,255,255,' + FILM.glare + ')');
                    g.addColorStop(0.55, 'rgba(255,255,255,0)');
                    ctx.fillStyle = g;
                    ctx.fillRect(winX, winY, winW, winH);
                    ctx.restore();
                }
                ctx.restore();
                ctx.save();
                ctx.translate(size / 2, size / 2); ctx.rotate(fr * Math.PI / 180);
                ctx.drawImage(frameImg, -size / 2, -size / 2, size, size);
                ctx.restore();
                return canvas;
            });
        });
    }

    function renderSheetPage(d, idx, total, sheetName) {
        var W = CONFIG.sheet.W, H = CONFIG.sheet.H;
        var canvas = document.createElement('canvas');
        canvas.width = W; canvas.height = H;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#241F1B'; ctx.font = '500 42px Raleway, Manrope, Arial, sans-serif';
        ctx.fillText(sheetName.length > 60 ? sheetName.slice(0, 57) + '…' : sheetName, 60, 82);
        ctx.fillStyle = '#6B645C'; ctx.font = '400 26px Manrope, Arial, sans-serif';
        ctx.fillText('Страница ' + (idx + 2) + ' из ' + (total + 1) + '  •  ' + new Date().toLocaleDateString('ru-RU'), 60, 122);
        ctx.strokeStyle = '#E4DDD2'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(60, 150); ctx.lineTo(W - 60, 150); ctx.stroke();
        var frameName = frameNames[getFrameKey(d.frame)] || '—';
        ctx.fillStyle = '#241F1B'; ctx.font = '600 36px Manrope, Arial, sans-serif';
        ctx.fillText('Макет № ' + (idx + 1) + '  —  рамка ' + frameName, 60, 210);
        var mockS = CONFIG.sheet.mock;
        return renderFinal(mockS, d).then(function(mock) {
            ctx.drawImage(mock, 60, 240, mockS, mockS);
            ctx.strokeStyle = '#E4DDD2'; ctx.strokeRect(61, 241, mockS - 2, mockS - 2);
            ctx.fillStyle = '#6B645C'; ctx.font = '600 32px Manrope, Arial, sans-serif';
            ctx.fillText('Оригинал для печати:', 60, 790);
            return loadImage(d.image);
        }).then(function(img) {
            var ax = 60, ay = 820, aw = W - 120, ah = 800;
            ctx.strokeStyle = '#E4DDD2'; ctx.strokeRect(ax, ay, aw, ah);
            var sc = Math.min(aw / img.width, ah / img.height);
            ctx.drawImage(img, ax + (aw - img.width * sc) / 2, ay + (ah - img.height * sc) / 2, img.width * sc, img.height * sc);
            ctx.fillStyle = '#6B645C'; ctx.font = '400 22px Manrope, Arial, sans-serif';
            ctx.fillText('Happy Moments • макет и оригинал для печати на плёнке', 60, 1664);
            return canvas;
        });
    }

    function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
        var words = String(text).split(/\s+/);
        var line = '';
        var lines = 0;
        for (var i = 0; i < words.length; i++) {
            var test = line ? line + ' ' + words[i] : words[i];
            if (ctx.measureText(test).width > maxWidth && line) {
                ctx.fillText(line, x, y + lines * lineHeight);
                lines++;
                line = words[i];
            } else line = test;
        }
        if (line) { ctx.fillText(line, x, y + lines * lineHeight); lines++; }
        return lines;
    }

    function renderCoverPage(products, total, sheetName, savings) {
        var W = CONFIG.sheet.W, H = CONFIG.sheet.H;
        var canvas = document.createElement('canvas');
        canvas.width = W; canvas.height = H;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#241F1B'; ctx.font = '400 52px Raleway, Manrope, Arial, sans-serif';
        ctx.fillText(sheetName.length > 60 ? sheetName.slice(0, 57) + '…' : sheetName, 60, 110);
        ctx.fillStyle = '#6B645C'; ctx.font = '400 28px Manrope, Arial, sans-serif';
        ctx.fillText('Сводка заказа • ' + new Date().toLocaleDateString('ru-RU'), 60, 155);
        ctx.strokeStyle = '#E4DDD2'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(60, 190); ctx.lineTo(W - 60, 190); ctx.stroke();
        var y = 270;
        ctx.fillStyle = '#241F1B'; ctx.font = '600 36px Manrope, Arial, sans-serif';
        ctx.fillText('Состав заказа:', 60, y); y += 60;
        ctx.font = '400 30px Manrope, Arial, sans-serif';
        var drawn = 0;
        for (var pi = 0; pi < products.length; pi++) {
            if (y > H - 340) break;
            var p = products[pi];
            ctx.fillStyle = '#241F1B';
            var label = (pi + 1) + '. ' + p.name + '  —  рамка ' + p.frame + '  —  ' + (p.priceKnown ? p.price + ' ₽' : (p.inStock ? 'цена уточняется' : 'нет в наличии'));
            var used = wrapText(ctx, label, 80, y, W - 160, 38);
            y += used * 38 + 12;
            drawn++;
        }
        if (drawn < products.length) {
            ctx.fillStyle = '#6B645C';
            ctx.font = '400 24px Manrope, Arial, sans-serif';
            ctx.fillText('… и ещё ' + (products.length - drawn) + ' позиций (полный список — в корзине)', 80, y);
            y += 40;
        }
        y += 20;
        ctx.strokeStyle = '#E4DDD2';
        ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(W - 60, y); ctx.stroke();
        y += 70;
        ctx.font = '700 44px Manrope, Arial, sans-serif';
        ctx.fillStyle = '#241F1B';
        ctx.fillText('Итого: ' + total + ' ₽', 60, y);
        if (savings > 0) { y += 55; ctx.fillStyle = '#3F6B3A'; ctx.font = '600 32px Manrope, Arial, sans-serif'; ctx.fillText('Экономия за счёт наборов: ' + savings + ' ₽', 60, y); }
        y += 80;
        ctx.fillStyle = '#6B645C'; ctx.font = '400 26px Manrope, Arial, sans-serif';
        ctx.fillText('На следующих страницах — макеты и оригиналы фото,', 60, y);
        ctx.fillText('по одному слайду на страницу, в порядке галереи.', 60, y + 40);
        return Promise.resolve(canvas);
    }

    function jpegDataUrlToBytes(dataUrl) {
        var bin = atob(dataUrl.split(',')[1]);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return bytes;
    }
    function buildPdf(pages) {
        var enc = new TextEncoder();
        var parts = [], pos = 0, offsets = {};
        var write = function(d) { var b = (typeof d === 'string') ? enc.encode(d) : d; parts.push(b); pos += b.length; };
        var obj = function(n) { offsets[n] = pos; write(n + ' 0 obj\n'); };
        var end = function() { write('endobj\n'); };
        write('%PDF-1.4\n');
        var n = pages.length;
        var pageObj = [], contObj = [], imgObj = [];
        for (var i = 0; i < n; i++) { pageObj.push(3 + i * 3); contObj.push(4 + i * 3); imgObj.push(5 + i * 3); }
        var totalObjs = 2 + 3 * n;
        obj(1); write('<< /Type /Catalog /Pages 2 0 R >>\n'); end();
        obj(2); write('<< /Type /Pages /Kids [' + pageObj.map(function(x) { return x + ' 0 R'; }).join(' ') + '] /Count ' + n + ' >>\n'); end();
        for (var j = 0; j < n; j++) {
            var p = pages[j];
            obj(pageObj[j]);
            write('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im' + j + ' ' + imgObj[j] + ' 0 R >> /ProcSet [/PDF /ImageC] >> /Contents ' + contObj[j] + ' 0 R >>\n');
            end();
            var stream = 'q\n595 0 0 842 0 0 cm\n/Im' + j + ' Do\nQ\n';
            obj(contObj[j]); write('<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream\n'); end();
            obj(imgObj[j]);
            write('<< /Type /XObject /Subtype /Image /Width ' + p.widthPx + ' /Height ' + p.heightPx + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.bytes.length + ' >>\nstream\n');
            write(p.bytes); write('\nendstream\n'); end();
        }
        var xrefPos = pos;
        var xref = 'xref\n0 ' + (totalObjs + 1) + '\n0000000000 65535 f \n';
        for (var k = 1; k <= totalObjs; k++) xref += String(offsets[k]).padStart(10, '0') + ' 00000 n \n';
        write(xref);
        write('trailer\n<< /Size ' + (totalObjs + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF');
        var total = parts.reduce(function(s, p) { return s + p.length; }, 0);
        var out = new Uint8Array(total), o = 0;
        for (var m = 0; m < parts.length; m++) { out.set(parts[m], o); o += parts[m].length; }
        return new Blob([out], { type: 'application/pdf' });
    }

    function sanitizeSheetName(name) { var s = (name || '').trim().replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '-').slice(0, 80); return s || 'happy-moments-list'; }
    function hashIds(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
    function sheetBase(designs, sheetName) {
        var ids = designs.map(function(d) { return d.id; }).join(',');
        var prices = currentProducts.map(function(p) { return p.size + '_' + p.frameKey + '_' + (p.priceKnown ? p.price : 'na'); }).sort().join(',');
        return sanitizeSheetName(sheetName) + '-' + designs.length + '-slaydov-' + hashIds(ids) + (prices ? '-p' + hashIds(prices) : '');
    }
    function defaultSheetName() {
        var stored = localStorage.getItem('happyMomentsSheetName');
        if (stored) return stored;
        var now = new Date();
        return 'Заказ от ' + now.toLocaleDateString('ru-RU') + ' ' + now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    }

    function currentDesignData() { return { image: userPhoto.src, frame: currentFrameSrc, win: win, scale: scalePercent, x: currentX, y: currentY, photoRotation: photoRotation, frameRotation: frameRotation, containerPx: rotationContainer.offsetWidth || 400 }; }

    function saveCurrentDesign(markSelected) {
        if (!userPhoto.src || userPhoto.style.display === 'none') { alert('Сначала загрузите фото.'); return Promise.resolve(false); }
        var data = currentDesignData();
        var designData = null;
        var origW = userPhoto.naturalWidth || CONFIG.storeMaxW;
        var k = Math.min(1, CONFIG.storeMaxW / origW);
        return renderFinal(CONFIG.thumbSize, data).then(function(canvas) {
            var thumbnail = canvas.toDataURL('image/jpeg', 0.78);
            return compressImageToDataURL(userPhoto.src, CONFIG.storeMaxW, 0.8).then(function(compressedPhoto) {
                designData = Object.assign({ id: Date.now() * 1000 + (designIdSeq++ % 1000), favorite: false, selected: !!markSelected, thumbnail: thumbnail, thumbV2: 1 }, data);
                designData.image = compressedPhoto;
                designData.scale = scalePercent / k;
                designsStore.push(designData);
                persistStore();
                renderSavedDesigns();
                track('design_save', { selected: !!markSelected });
                showToast(markSelected ? 'Макет сохранен и добавлен в заказ' : 'Макет сохранен в галерею', 'success');
                return true;
            });
        }).catch(function(err) {
            console.error(err);
            if (designData) {
                designsStore = designsStore.filter(function(d) { return d !== designData; });
                persistStore();
            }
            alert('Не удалось сохранить макет.');
            return false;
        });
    }
    $('saveBtn').addEventListener('click', function() {
        if (this.disabled) return;
        var b = this;
        b.disabled = true;
        saveCurrentDesign(false).then(function() { b.disabled = false; });
    });

    function upgradeThumbnails() {
        var need = designsStore.filter(function(d) { return !d.thumbV2 && d.image; });
        if (!need.length) return Promise.resolve(0);
        return (function loop(i) {
            if (i >= need.length) { persistStore(); renderSavedDesigns(); return Promise.resolve(need.length); }
            var d = need[i];
            return renderFinal(CONFIG.thumbSize, d).then(function(c) {
                d.thumbnail = c.toDataURL('image/jpeg', 0.78);
                d.thumbV2 = 1;
                return loop(i + 1);
            }).catch(function() { return loop(i + 1); });
        })(0);
    }

    // ================= ГАЛЕРЕЯ =================
    var runGuard = {};
    function runOnce(key, fn) { var now = Date.now(); if (runGuard[key] && now - runGuard[key] < 400) return; runGuard[key] = now; fn(); }
    function actSelectAll() {
        runOnce('sel', function() {
            if (!designsStore.length) { showToast('Пока нет макетов — сохраните хотя бы один.', 'warn'); return; }
            designsStore.forEach(function(d) { d.selected = true; });
            persistStore(); renderSavedDesigns(); track('select_all');
        });
    }
    function actDeselectAll() {
        runOnce('des', function() { designsStore.forEach(function(d) { d.selected = false; }); persistStore(); renderSavedDesigns(); track('deselect_all'); });
    }
    function actToggleFav() {
        runOnce('fav', function() {
            showFavoritesOnly = !showFavoritesOnly;
            var b = $('filterBtn');
            if (b) { b.classList.toggle('active', showFavoritesOnly); b.setAttribute('aria-pressed', showFavoritesOnly ? 'true' : 'false'); }
            renderSavedDesigns();
        });
    }
    function actClearAll() {
        runOnce('clr', function() {
            if (confirm('Удалить ВСЕ сохранённые макеты? Совет: сначала скачайте копию (кнопка «Скачать копию»).')) { designsStore = []; persistStore(); renderSavedDesigns(); track('clear_all'); }
        });
    }
    function maxThumb() {
        var w = savedList.clientWidth || 800;
        return Math.max(120, Math.floor((w - 48) / 4));
    }
    function setThumbSize(v) {
        v = Math.max(CONFIG.thumbMin, Math.min(maxThumb(), Math.round(v)));
        thumbSize = v;
        savedList.style.gridTemplateColumns = 'repeat(auto-fill,minmax(' + v + 'px,1fr))';
        try { localStorage.setItem('hmThumbSize', String(v)); } catch (e) {}
    }
    $('thumbMinus').addEventListener('click', function() { setThumbSize(thumbSize - CONFIG.thumbStep); });
    $('thumbPlus').addEventListener('click', function() { setThumbSize(thumbSize + CONFIG.thumbStep); });

    function exportBackup() {
        try {
            var data = { app: 'happy-moments-widget', version: window.hmVersion, exportedAt: new Date().toISOString(), designs: designsStore };
            var blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'happy-moments-backup-' + new Date().toISOString().slice(0, 10) + '.json';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(function() { URL.revokeObjectURL(a.href); }, 30000);
            showToast('Резервная копия скачана (' + designsStore.length + ' макетов)', 'success');
            track('backup_export', { count: designsStore.length });
        } catch (e) { alert('Не удалось создать резервную копию.'); }
    }
    function importBackup(file) {
        var reader = new FileReader();
        reader.onload = function(ev) {
            try {
                var json = JSON.parse(ev.target.result);
                var arr = Array.isArray(json) ? json : (json.designs || []);
                if (!Array.isArray(arr) || !arr.length) { alert('В файле нет макетов.'); return; }
                var ids = {};
                designsStore.forEach(function(d) { ids[d.id] = true; });
                var added = 0;
                arr.forEach(function(d) {
                    if (!d || !d.id || !d.image || !d.frame || ids[d.id]) return;
                    if (!/^data:image\//i.test(d.image)) return;
                    if (!/^https:\/\/(?:[a-z0-9-]+\.)*tildacdn\.com\//i.test(d.frame) && !/^data:image\//i.test(d.frame)) return;
                    designsStore.push(d); added++; ids[d.id] = true;
                });
                designsStore.sort(function(a, b) { return a.id - b.id; });
                persistStore(); renderSavedDesigns();
                showToast('Восстановлено макетов: ' + added, 'success');
                track('backup_import', { added: added });
            } catch (e) { alert('Файл повреждён или не является резервной копией макетов.'); }
        };
        reader.readAsText(file);
    }

    window.hmGa = { selectAll: actSelectAll, deselectAll: actDeselectAll, toggleFav: actToggleFav, clearAll: actClearAll };
    document.addEventListener('click', function(e) {
        var t = e.target && e.target.closest ? e.target.closest('#selectAllBtn,#deselectAllBtn,#filterBtn,#clearAllBtn') : null;
        if (!t) return;
        e.preventDefault();
        if (t.id === 'selectAllBtn') actSelectAll();
        else if (t.id === 'deselectAllBtn') actDeselectAll();
        else if (t.id === 'filterBtn') actToggleFav();
        else if (t.id === 'clearAllBtn') actClearAll();
    }, true);
    $('exportBtn').addEventListener('click', exportBackup);
    $('importBtn').addEventListener('click', function() { $('importInput').click(); });
    $('importInput').addEventListener('change', function(e) { if (e.target.files[0]) importBackup(e.target.files[0]); e.target.value = ''; });

    var recalcTimer = null;
    function updateSelectedCount() {
        var count = selectedValidDesigns().length;
        var broken = selectedBrokenDesigns().length;
        selectedCountEl.innerHTML = 'Выбрано макетов: <strong>' + count + '</strong>' + (broken ? ' <span style="color:#B26A00">(+' + broken + ' без рамки — не учитываются)</span>' : '');
        mobileBarCount.textContent = 'Выбрано макетов: ' + count;
        mobileBar.classList.toggle('show', count > 0 && window.innerWidth < 768);
        scheduleOrderRecalc();
    }
    function scheduleOrderRecalc() { clearTimeout(recalcTimer); recalcTimer = setTimeout(function() { runExclusive(recalcOrderProducts); }, 300); }

    function selectedValidDesigns() { return designsStore.filter(function(d) { return d.selected && getFrameKey(d.frame); }); }
    function selectedBrokenDesigns() { return designsStore.filter(function(d) { return d.selected && !getFrameKey(d.frame); }); }

    function renderSavedDesigns() {
        savedGallery.classList.add('always');
        setThumbSize(thumbSize);
        var list = designsStore.slice();
        if (showFavoritesOnly) list = list.filter(function(d) { return d.favorite; });
        savedList.innerHTML = '';
        if (!list.length) {
            savedList.innerHTML = showFavoritesOnly
                ? '<div class="hm-gallery-empty">В избранном пока нет макетов.<br>Отметьте макет сердечком, чтобы он появился здесь.</div>'
                : '<div class="hm-gallery-empty">Здесь появятся ваши макеты.<br>Создайте первый: загрузите фото в конструкторе выше и нажмите «Сохранить в галерею».</div>';
            updateSelectedCount(); return;
        }
        list.forEach(function(d, idx) {
            var fk = getFrameKey(d.frame);
            var item = document.createElement('div');
            item.className = 'saved-item' + (d.selected ? ' selected' : '');
            item.draggable = true; item.dataset.id = d.id;
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'group');
            item.setAttribute('aria-label', 'Макет ' + (idx + 1) + ', рамка ' + (fk ? frameNames[fk] : 'не распознана') + (d.selected ? ', в заказе' : '') + '.');
            var thumbWrap = document.createElement('div');
            thumbWrap.className = 'saved-thumb';
            var img = document.createElement('img'); img.className = 'thumb'; img.src = d.thumbnail; img.alt = 'Макет в рамке ' + (fk ? frameNames[fk] : '');
            thumbWrap.appendChild(img);
            thumbWrap.addEventListener('click', function() { openLightbox(d); });
            var caption = document.createElement('div');
            caption.className = 'saved-caption' + (fk ? '' : ' unknown');
            caption.textContent = fk ? frameNames[fk] : 'рамка не распознана';
            var controls = document.createElement('div');
            controls.className = 'saved-controls';
            var selBtn = document.createElement('button');
            selBtn.type = 'button'; selBtn.className = 'sq-btn' + (d.selected ? ' on' : '');
            selBtn.textContent = d.selected ? '✓' : '';
            selBtn.title = d.selected ? 'Убрать из заказа' : 'Добавить в заказ';
            selBtn.setAttribute('aria-pressed', d.selected ? 'true' : 'false');
            selBtn.setAttribute('aria-label', d.selected ? 'Убрать из заказа' : 'Добавить в заказ');
            selBtn.addEventListener('click', function(e) { e.stopPropagation(); toggleSelected(d.id); });
            var favBtn = document.createElement('button');
            favBtn.type = 'button'; favBtn.className = 'sq-btn' + (d.favorite ? ' fav-on' : '');
            favBtn.textContent = '♥';
            favBtn.title = d.favorite ? 'Убрать из избранного' : 'В избранное';
            favBtn.setAttribute('aria-pressed', d.favorite ? 'true' : 'false');
            favBtn.addEventListener('click', function(e) { e.stopPropagation(); toggleFavorite(d.id); });
            var dlBtn = document.createElement('button');
            dlBtn.type = 'button'; dlBtn.className = 'sq-btn';
            dlBtn.textContent = '⤓';
            dlBtn.title = 'Скачать макет';
            dlBtn.addEventListener('click', function(e) { e.stopPropagation(); downloadDesign(d); });
            var upBtn = document.createElement('button');
            upBtn.type = 'button'; upBtn.className = 'sq-btn'; upBtn.textContent = '↑'; upBtn.title = 'Выше';
            upBtn.addEventListener('click', function(e) { e.stopPropagation(); moveDesign(d.id, -1); });
            var downBtn = document.createElement('button');
            downBtn.type = 'button'; downBtn.className = 'sq-btn'; downBtn.textContent = '↓'; downBtn.title = 'Ниже';
            downBtn.addEventListener('click', function(e) { e.stopPropagation(); moveDesign(d.id, 1); });
            var delBtn = document.createElement('button');
            delBtn.type = 'button'; delBtn.className = 'sq-btn';
            delBtn.textContent = '×';
            delBtn.title = 'Удалить макет';
            delBtn.addEventListener('click', function(e) { e.stopPropagation(); deleteDesign(d.id); });
            controls.appendChild(selBtn); controls.appendChild(favBtn); controls.appendChild(upBtn); controls.appendChild(downBtn); controls.appendChild(dlBtn); controls.appendChild(delBtn);
            item.appendChild(thumbWrap); item.appendChild(caption); item.appendChild(controls);
            savedList.appendChild(item);
            item.addEventListener('dragstart', handleDragStart);
            item.addEventListener('dragend', handleDragEnd);
            item.addEventListener('dragover', handleDragOver);
            item.addEventListener('dragenter', handleDragEnter);
            item.addEventListener('dragleave', handleDragLeave);
            item.addEventListener('drop', handleDrop);
            item.addEventListener('keydown', function(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(d); } });
        });
        updateSelectedCount();
    }

    var dragSrcEl = null;
    function handleDragStart(e) { dragSrcEl = this; this.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', this.dataset.id); }
    function handleDragEnd() { this.classList.remove('dragging'); document.querySelectorAll('.saved-item').forEach(function(i) { i.classList.remove('drag-over'); }); }
    function handleDragOver(e) { if (e.preventDefault) e.preventDefault(); e.dataTransfer.dropEffect = 'move'; return false; }
    function handleDragEnter() { this.classList.add('drag-over'); }
    function handleDragLeave() { this.classList.remove('drag-over'); }
    function handleDrop(e) { if (e.stopPropagation) e.stopPropagation(); if (dragSrcEl !== this) reorderDesigns(parseInt(dragSrcEl.dataset.id), parseInt(this.dataset.id)); return false; }

    function moveDesign(id, dir) {
        var i = designsStore.findIndex(function(d) { return d.id === id; });
        var j = i + dir;
        if (i < 0 || j < 0 || j >= designsStore.length) return;
        var t = designsStore[i]; designsStore[i] = designsStore[j]; designsStore[j] = t;
        persistStore(); renderSavedDesigns();
    }
    function reorderDesigns(draggedId, targetId) {
        var from = designsStore.findIndex(function(d) { return d.id === draggedId; });
        var to = designsStore.findIndex(function(d) { return d.id === targetId; });
        if (from === -1 || to === -1) return;
        var m = designsStore.splice(from, 1)[0];
        designsStore.splice(to, 0, m);
        persistStore(); renderSavedDesigns();
    }
    function toggleSelected(id) {
        var d = designsStore.find(function(x) { return x.id === id; });
        if (d) { d.selected = !d.selected; track(d.selected ? 'select_on' : 'select_off'); }
        persistStore(); renderSavedDesigns();
    }
    function toggleFavorite(id) {
        var d = designsStore.find(function(x) { return x.id === id; });
        if (d) d.favorite = !d.favorite;
        persistStore(); renderSavedDesigns();
        if (currentLightboxDesign && currentLightboxDesign.id === id) { currentLightboxDesign.favorite = d.favorite; updateLightboxHeart(d); }
    }
    function deleteDesign(id) {
        if (!window.confirm('Удалить этот макет?')) return;
        designsStore = designsStore.filter(function(d) { return d.id !== id; });
        persistStore(); renderSavedDesigns();
    }

    function downloadDesign(d) {
        return renderFinal(1200, d).then(function(canvas) {
            var link = document.createElement('a');
            link.download = 'happy-moments-' + d.id + '.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        }).catch(function() { alert('Не удалось скачать файл.'); });
    }

    var lightbox = $('lightbox'), lbImage = $('lbImage'), lbHeart = $('lbHeart');
    function openLightbox(d) {
        currentLightboxDesign = d;
        renderFinal(600, d).then(function(c) { lbImage.src = c.toDataURL('image/png'); }).catch(function() { lbImage.src = d.thumbnail; });
        updateLightboxHeart(d);
        lightbox.classList.add('open');
    }
    function updateLightboxHeart(d) { lbHeart.innerText = d.favorite ? 'В избранном' : 'В избранное'; lbHeart.classList.toggle('active', !!d.favorite); }
    $('lbClose').addEventListener('click', function() { lightbox.classList.remove('open'); });
    lightbox.addEventListener('click', function(e) { if (e.target === lightbox) lightbox.classList.remove('open'); });
    $('lbDownload').addEventListener('click', function() { if (currentLightboxDesign) downloadDesign(currentLightboxDesign); });
    lbHeart.addEventListener('click', function() { if (currentLightboxDesign) toggleFavorite(currentLightboxDesign.id); });
    $('lbEdit').addEventListener('click', function() { if (currentLightboxDesign) loadDesign(currentLightboxDesign); lightbox.classList.remove('open'); });

    document.addEventListener('keydown', function(e) { if (e.key === 'Escape') { lightbox.classList.remove('open'); $('sheetPreview').classList.remove('open'); $('productPopup').classList.remove('open'); } });

    function loadDesign(d) {
        userPhoto.src = d.image; userPhoto.style.display = 'block';
        placeholderText.style.opacity = '0'; placeholderText.style.pointerEvents = 'none';
        currentFrameSrc = d.frame; $('frameBg').src = d.frame;
        var wantedKey = getFrameKey(d.frame);
        document.querySelectorAll('.frame-thumb').forEach(function(i) { i.classList.remove('active'); if (getFrameKey(i.getAttribute('data-frame')) === wantedKey) i.classList.add('active'); });
        var w = d.win;
        if (!w) {
            document.querySelectorAll('.frame-thumb').forEach(function(th) {
                if (getFrameKey(th.getAttribute('data-frame')) === wantedKey) {
                    w = { left: +th.getAttribute('data-left'), top: +th.getAttribute('data-top'), width: +th.getAttribute('data-width'), height: +th.getAttribute('data-height') };
                }
            });
        }
        applyWindow(w || win);
        currentX = typeof d.x === 'number' ? d.x : 0;
        currentY = typeof d.y === 'number' ? d.y : 0;
        scalePercent = Math.max(5, Math.min(2000, typeof d.scale === 'number' ? d.scale : 100));
        coverZoom = scalePercent;
        photoRotation = d.photoRotation || 0; frameRotation = d.frameRotation || 0;
        applyFilm();
        zoomSlider.value = scalePercent; zoomInput.value = scalePercent;
        updateFrameTransform(); updatePhotoTransform();
        $('controlsTop').style.display = 'flex'; $('actionButtons').style.display = 'flex';
        document.querySelector('.preview-wrapper').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // ================= СЛУЖЕБНЫЕ =================
    function openTildaCart() {
        var cartIcon = document.querySelector('.t-store__cart-icon,.t-cart__icon,[class*="cart"]');
        if (cartIcon) { cartIcon.click(); return true; }
        if (typeof jQuery !== 'undefined') { jQuery(document).trigger('showcart'); return true; }
        document.dispatchEvent(new CustomEvent('showcart'));
        if (window.location.hash !== '#order') { window.location.hash = 'order'; return true; }
        return false;
    }
    function showToast(text, type) {
        var toast = document.getElementById('hmToast');
        if (!toast) { toast = document.createElement('div'); toast.id = 'hmToast'; toast.className = 'hm-toast'; document.body.appendChild(toast); }
        toast.textContent = text;
        toast.className = 'hm-toast show ' + (type || '');
        clearTimeout(toast._t);
        toast._t = setTimeout(function() { toast.classList.remove('show'); }, 9000);
    }
    function fileAttachedInDOM() {
        try {
            var inputs = document.querySelectorAll('input[type="file"]');
            for (var i = 0; i < inputs.length; i++) {
                var files = inputs[i].files;
                if (!files) continue;
                for (var j = 0; j < files.length; j++) {
                    if ((files[j].name || '').toLowerCase().indexOf(currentAttachBase) !== -1) return true;
                }
            }
            return document.body.innerText.toLowerCase().indexOf(currentAttachBase) !== -1;
        } catch (e) { return false; }
    }
    function waitForAttached(ms) {
        var s = Date.now();
        return (function tick() {
            if (Date.now() - s >= ms) return Promise.resolve(false);
            if (fileAttachedInDOM()) return Promise.resolve(true);
            return sleep(400).then(tick);
        })();
    }
    function waitForFn(fn, ms) {
        var s = Date.now();
        return (function tick() {
            if (Date.now() - s >= ms) return Promise.resolve(null);
            var v = fn();
            if (v) return Promise.resolve(v);
            return sleep(300).then(tick);
        })();
    }

    var uploadTriggerCache = { el: null, ts: 0 };
    function findUploadTrigger() {
        if (uploadTriggerCache.el && Date.now() - uploadTriggerCache.ts < 2000 && document.body.contains(uploadTriggerCache.el)) return uploadTriggerCache.el;
        var wanted = ['загрузить файлы', 'загрузить файл', 'add files', 'add more files', 'добавить файлы', 'добавить файл', 'attach files', 'прикрепить файлы'];
        var all = document.querySelectorAll('body *');
        for (var i = 0; i < all.length; i++) {
            var el = all[i];
            var skip = el.closest && el.closest('#hmCartAttachWrap');
            if (!skip) {
                var own = '';
                for (var j = 0; j < el.childNodes.length; j++) if (el.childNodes[j].nodeType === 3) own += el.childNodes[j].textContent;
                own = own.replace(/\s+/g, ' ').trim().toLowerCase();
                if (wanted.indexOf(own) !== -1) { uploadTriggerCache.el = el; uploadTriggerCache.ts = Date.now(); return el; }
            }
        }
        return null;
    }
    function waitForUploadTrigger(ms) { return waitForFn(findUploadTrigger, ms); }

    function captureDynamicFileInput(triggerBtn) {
        return new Promise(function(resolve) {
            var captured = null;
            var origClick = HTMLInputElement.prototype.click;
            var origShowPicker = HTMLInputElement.prototype.showPicker;
            HTMLInputElement.prototype.click = function() { if (this.type === 'file' && this.id !== 'photoInput') { captured = this; return; } return origClick.call(this); };
            if (origShowPicker) HTMLInputElement.prototype.showPicker = function() { if (this.type === 'file' && this.id !== 'photoInput') { captured = this; return; } return origShowPicker.call(this); };
            var obs = new MutationObserver(function(muts) {
                for (var i = 0; i < muts.length; i++) {
                    var m = muts[i];
                    for (var j = 0; j < m.addedNodes.length; j++) {
                        var nd = m.addedNodes[j];
                        if (nd.nodeType === 1) {
                            if (nd.tagName === 'INPUT' && nd.type === 'file' && nd.id !== 'photoInput') captured = captured || nd;
                            if (nd.querySelectorAll) nd.querySelectorAll('input[type="file"]').forEach(function(el) { if (el.id !== 'photoInput') captured = captured || el; });
                        }
                    }
                }
            });
            obs.observe(document.body, { childList: true, subtree: true });
            try { triggerBtn.click(); } catch (e) {}
            setTimeout(function() {
                HTMLInputElement.prototype.click = origClick;
                if (origShowPicker) HTMLInputElement.prototype.showPicker = origShowPicker;
                obs.disconnect(); resolve(captured);
            }, 2500);
        });
    }
    function putFileIntoInput(input, file) {
        var dt = new DataTransfer();
        dt.items.add(file);
        input.files = dt.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    function classOf(el) { return ((el.getAttribute && el.getAttribute('class')) || el.className || '').toString().toLowerCase(); }
    function isDeleteish(el) {
        var txt = (el.textContent || '').trim();
        var cls = classOf(el);
        if (txt === '×' || txt === '✕' || txt === 'x' || txt === 'X') return true;
        if (/close|del|remove|cross|cancel|clear/.test(cls)) return true;
        var aria = (el.getAttribute && el.getAttribute('aria-label')) || '';
        if (/удал|delete|remove/i.test(aria)) return true;
        var title = (el.getAttribute && el.getAttribute('title')) || '';
        if (/удал|delete|remove/i.test(title)) return true;
        if (/удал|delete|remove/i.test(txt)) return true;
        if (el.querySelector && el.querySelector('svg') && txt.length <= 3) return true;
        return false;
    }
    function insidePriceRow(el) {
        var n = el;
        for (var i = 0; i < 8 && n; i++) {
            var t = (n.textContent || '');
            if (t.length <= 300 && priceValue(t) !== null) return true;
            n = n.parentElement;
        }
        return false;
    }
    function findFileZone() {
        var trigger = findUploadTrigger();
        if (!trigger) return null;
        var zone = trigger.parentElement;
        for (var i = 0; i < 8 && zone; i++) { var t = (zone.textContent || '').toLowerCase(); if (/\.(pdf|jpg|jpeg|png)/.test(t)) return zone; zone = zone.parentElement; }
        return zone;
    }
    function removeFileRows(zone) {
        if (!zone) return Promise.resolve(0);
        var rows = [];
        zone.querySelectorAll('div,li,p,span,a').forEach(function(el) {
            var t = (el.textContent || '').trim();
            if (/\.pdf/i.test(t) && /slaydov|happy-moments/i.test(t) && t.length <= 200) {
                var inner = true;
                for (var i = 0; i < el.children.length; i++) if ((el.children[i].textContent || '').trim() === t) { inner = false; break; }
                if (inner) rows.push(el);
            }
        });
        if (!rows.length) return Promise.resolve(0);
        var removed = 0;
        return (function loop(i) {
            if (i >= rows.length) { hmLog('HM clear: удалено строк с файлами:', removed, 'из', rows.length); return Promise.resolve(removed); }
            var row = rows[i];
            var rowName = (row.textContent || '').trim().toLowerCase();
            if (!rowName) return loop(i + 1);
            var container = row.closest('[class*="item"]') || row.parentElement;
            if (!container) return loop(i + 1);
            var cands = [];
            container.querySelectorAll('button,a,i,span,div,svg,[role="button"]').forEach(function(el) {
                if (el === row || el.closest('#hmCartAttachWrap')) return;
                if (el.tagName === 'INPUT') return;
                var txt = (el.textContent || '').trim();
                if (/загруз|добав|add|upload|attach|прикреп|оформить|купить|оплат|достав|имя|email|телефон/i.test(txt)) return;
                var cls = classOf(el);
                if (/quantity|qty|count|amount|plus|minus|submit|btn-primary|t-submit/i.test(cls)) return;
                if (el.tagName === 'BUTTON' && el.type === 'submit') return;
                var delClass = /remove|delete|close|cross|del/i.test(cls);
                var delAria = /удал|delete|remove/i.test((el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('title') || ''));
                var delText = /^(×|✕|x|X)$/.test(txt) || (/удал|delete|remove/i.test(txt) && txt.length <= 12);
                if (delClass || delAria || delText) cands.push(el);
            });
            return (function tryCands(j) {
                if (j >= cands.length) return loop(i + 1);
                try { cands[j].click(); } catch (e) {}
                return sleep(450).then(function() {
                    if ((zone.textContent || '').toLowerCase().indexOf(rowName) === -1) { removed++; return loop(i + 1); }
                    return tryCands(j + 1);
                });
            })(0);
        })(0);
    }

    function visiblePopups() {
        var out = [];
        var cands = document.querySelectorAll('.t-popup,[class*="prod-popup"],[class*="popup_show"],[class*="modal"]');
        for (var i = 0; i < cands.length; i++) {
            var el = cands[i];
            if (!isElVisible(el)) continue;
            var cs = getComputedStyle(el);
            if ((cs.position === 'fixed' || cs.position === 'absolute') && el.getBoundingClientRect().height > 150) out.push(el);
        }
        return out;
    }
    function findCartScopes() {
        var out = [];
        var pops = visiblePopups();
        for (var i = 0; i < pops.length; i++) if (/корзин|cart/i.test(pops[i].textContent || '')) out.push(pops[i]);
        var trigger = findUploadTrigger();
        if (trigger) {
            var n = trigger;
            for (var up = 0; up < 10 && n; up++) {
                n = n.parentElement;
                if (n && /ваш заказ|click to order|оформить заказ/i.test(n.textContent || '')) { out.push(n); break; }
            }
            if (!out.length) out.push(trigger.closest('form') || trigger.parentElement.parentElement);
        }
        return out;
    }
    function findConfirmModalButton() {
        var pops = visiblePopups();
        for (var i = 0; i < pops.length; i++) {
            var btns = pops[i].querySelectorAll('button,a,[role="button"]');
            for (var j = 0; j < btns.length; j++) {
                var t = (btns[j].textContent || '').trim().toLowerCase();
                if (/^(да|удалить|подтвердить|yes|delete|confirm|ок|okay)$/.test(t) || (/удалить/.test(t) && t.length <= 20)) return btns[j];
            }
        }
        return null;
    }
    function findItemDeleteButtons(scope) {
        var out = [];
        scope.querySelectorAll('button,a,i,svg,span,div,[role="button"],[class*="remove"],[class*="delete"],[class*="close"],[class*="cross"]').forEach(function(el) {
            if (out.indexOf(el) !== -1) return;
            if (el.closest('#hmCartAttachWrap') || el.closest('#hmCartChecklist')) return;
            if (el.tagName === 'INPUT') return;
            var txt = (el.textContent || '').trim();
            if (/оформить|продолжить|загруз|добавить файл|прикреп|пересчитать|очистить корзину|оплат|доставк|имя|email|телефон/i.test(txt) && txt.length > 2) return;
            if (!insidePriceRow(el)) return;
            var cls = classOf(el);
            if (/quantity|qty|count|amount|plus|minus|submit|btn-primary|t-submit/i.test(cls)) return;
            if (el.tagName === 'BUTTON' && el.type === 'submit') return;
            var byClass = /remove|delete|close|cross/.test(cls) && txt.length <= 12;
            var byText = /^(×|✕|x|X)$/.test(txt) || (/удал|delete|remove/i.test(txt) && txt.length <= 12) || (/удал|delete|remove/i.test((el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('title') || '')) && txt.length <= 12);
            if (byClass || byText) out.push(el);
        });
        return out;
    }
    function cartHasItems(scopes) {
        for (var i = 0; i < scopes.length; i++) {
            var els = scopes[i].querySelectorAll('*');
            for (var j = 0; j < els.length; j++) {
                var el = els[j];
                var t = (el.textContent || '').trim();
                if (t.length <= 60 && !/достав|shipping|delivery|скидк|discount|итог|total|sum|оплат/i.test(t)) {
                    var v = priceValue(t);
                    if (v !== null && v > 0) {
                        var cls = ((el.className || '').toString() + ' ' + ((el.parentElement && el.parentElement.className) || '').toString()).toLowerCase();
                        if (!/total|sum|итог/.test(cls)) return true;
                    }
                }
            }
        }
        return false;
    }
    function clearTildaCartItems(scopes) {
        var guard = 0;
        var retries = 0;
        var oldConfirm = window.confirm;
        var confirmRestored = false;
        function restoreConfirm() { if (!confirmRestored) { confirmRestored = true; window.confirm = oldConfirm; } }
        window.confirm = function() { return true; };
        function anyDelete() {
            for (var i = 0; i < scopes.length; i++) {
                var b = findItemDeleteButtons(scopes[i]);
                if (b.length) return b;
            }
            return [];
        }
        function finish(n, clean) { restoreConfirm(); unlockScroll(); return Promise.resolve({ removed: n, clean: clean }); }
        return (function step() {
            var conf = findConfirmModalButton();
            if (conf) {
                guard++;
                try { conf.click(); } catch (e) {}
                return sleep(500).then(step);
            }
            var hasItems = cartHasItems(scopes);
            if (!hasItems) return finish(guard, true);
            var clearAll = null;
            for (var s = 0; s < scopes.length && !clearAll; s++) {
                var allBtns = scopes[s].querySelectorAll('button,a,[role="button"]');
                for (var j = 0; j < allBtns.length; j++) {
                    var t = (allBtns[j].textContent || '').trim().toLowerCase();
                    if (/очистить корзину|clear cart|удалить всё|удалить все товары|опустошить/.test(t)) { clearAll = allBtns[j]; break; }
                }
            }
            if (clearAll && guard === 0) {
                guard++;
                try { clearAll.click(); } catch (e) {}
                return sleep(900).then(step);
            }
            var btns = anyDelete();
            if (btns.length) {
                if (guard > 80) return finish(guard, false);
                guard++;
                try { btns[0].click(); } catch (e) {}
                return sleep(650).then(step);
            }
            if (hasItems && retries < 6) {
                retries++;
                return sleep(800).then(step);
            }
            return finish(guard, false);
        })().catch(function(e) { restoreConfirm(); throw e; });
    }
    function lastResortCartReset() {
        var keys = [];
        try {
            for (var i = 0; i < localStorage.length; i++) {
                var k = localStorage.key(i);
                if (k && /tilda|t-cart|cart/i.test(k) && !/hmPriceCache|happyMoments/i.test(k)) keys.push(k);
            }
        } catch (e) {}
        hmLog('HM cart: аварийный сброс хранилища корзины, ключи:', keys);
        if (!window.confirm('Не удалось очистить корзину автоматически. Сбросить сохранённую корзину и перезагрузить страницу?')) {
            showToast('Корзина не очищена. Очистите её вручную и повторите.', 'warn');
            return;
        }
        try { keys.forEach(function(k) { localStorage.removeItem(k); }); } catch (e) {}
        sessionStorage.setItem('hmCartReset', '1');
        showToast('Сбрасываем корзину: страница перезагрузится.', 'warn');
        setTimeout(function() { location.reload(); }, 1600);
    }

    function attachViaCaptured(file) {
        var zone = findFileZone();
        return (zone ? removeFileRows(zone) : Promise.resolve(0)).then(function() { return sleep(600); }).then(function() {
            return waitForUploadTrigger(12000);
        }).then(function(trigger) {
            if (!trigger) return false;
            return captureDynamicFileInput(trigger).then(function(captured) {
                if (!captured) return false;
                try {
                    putFileIntoInput(captured, file);
                    return waitForAttached(10000).then(function(ok) {
                        return ok;
                    });
                } catch (e) { return false; }
            });
        });
    }
    function downloadSheetFallback(blob, fileName) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = fileName;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function() { URL.revokeObjectURL(a.href); }, 30000);
    }
    function injectCartAttachButton() {
        if (document.getElementById('hmCartAttachWrap')) return;
        var trigger = findUploadTrigger();
        if (!trigger) return;
        var wrap = document.createElement('div');
        wrap.id = 'hmCartAttachWrap'; wrap.style.cssText = 'margin:14px 0;';
        var btn = document.createElement('button');
        btn.type = 'button'; btn.textContent = 'Прикрепить лист заказа (PDF)';
        btn.style.cssText = 'padding:14px 22px;background:#2E2A26;color:#fff;border:none;border-radius:0;font-size:15px;font-weight:600;cursor:pointer;font-family:Manrope,sans-serif;';
        btn.addEventListener('click', function() {
            var selected = selectedValidDesigns();
            if (!selected.length) { showToast('Нет отмеченных макетов.', 'warn'); return; }
            btn.disabled = true; btn.textContent = 'Собираем лист...';
            var sheetName = sheetNameInput.value || defaultSheetName();
            var hidden = false;
            buildSheetBundle(selected, sheetName).then(function(blob) {
                var base = sheetBase(selected, sheetName);
                cachedSheetFile = new File([blob], base + '.pdf', { type: 'application/pdf' });
                currentAttachBase = base.toLowerCase();
                btn.textContent = 'Прикрепляем...';
                pushHide(); hidden = true;
                return attachViaCaptured(cachedSheetFile).then(function(ok) {
                    popHide();
                    if (ok) { wrap.remove(); injectCartChecklist(); showToast('PDF-лист прикреплен к заказу', 'success'); }
                    else { btn.disabled = false; btn.textContent = 'Прикрепить лист заказа (повторить)'; showToast('Не получилось. Приложите скачанный PDF через «Загрузить файлы».', 'warn'); }
                });
            }).catch(function(e) { if (hidden) popHide(); console.error(e); btn.disabled = false; btn.textContent = 'Прикрепить лист заказа (повторить)'; showToast('Не удалось собрать PDF.', 'warn'); });
        });
        wrap.appendChild(btn);
        var host = (trigger.closest && trigger.closest('button, label')) || trigger.parentElement || trigger;
        if (host.insertAdjacentElement) host.insertAdjacentElement('afterend', wrap);
        else (host.parentElement || host).appendChild(wrap);
    }
    function injectCartChecklist() {
        if (document.getElementById('hmCartChecklist')) return;
        var trigger = findUploadTrigger();
        var host = trigger ? (trigger.closest('form') || trigger.parentElement.parentElement) : null;
        if (!host) return;
        var div = document.createElement('div');
        div.id = 'hmCartChecklist';
        div.style.cssText = 'margin:14px 0;padding:12px 16px;background:#F0E9DD;border:1px solid #2E2A26;border-radius:0;font-size:14px;color:#241F1B;line-height:1.6;';
        div.innerHTML = '<b>Осталось три шага:</b><br>1. Проверьте состав корзины и прикреплённый лист<br>2. Заполните контакты и доставку<br>3. Нажмите «Оформить заказ»';
        host.appendChild(div);
    }

    // ================= ДИАГНОСТИКА КОРЗИНЫ (?hmcartdebug=1) =================
    function installCartDebug() {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'Диагностика корзины';
        btn.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:999999999;padding:10px 14px;background:#B26A00;color:#fff;border:none;cursor:pointer;font:600 13px Manrope,sans-serif;';
        document.body.appendChild(btn);
        btn.addEventListener('click', function() {
            btn.disabled = true;
            openTildaCart();
            sleep(2500).then(function() {
                var scopes = findCartScopes();
                var data = { url: location.href, at: new Date().toISOString(), version: window.hmVersion, scopes: [] };
                scopes.forEach(function(s) {
                    var clicks = [];
                    s.querySelectorAll('button,a,i,svg,span,div,[role="button"]').forEach(function(el) {
                        var txt = (el.textContent || '').trim();
                        var cls = (el.className && el.className.toString) ? el.className.toString() : '';
                        var interesting = (txt.length <= 30) || isDeleteish(el) || /close|remove|delete|cross|item|cart/i.test(cls);
                        if (!interesting) return;
                        clicks.push({ tag: el.tagName, cls: cls.slice(0, 140), txt: txt.slice(0, 80), del: isDeleteish(el), priceRow: insidePriceRow(el) });
                    });
                    data.scopes.push({
                        tag: s.tagName,
                        cls: ((s.className && s.className.toString) ? s.className.toString() : '').slice(0, 200),
                        hasItems: cartHasItems([s]),
                        text: (s.textContent || '').replace(/\s+/g, ' ').slice(0, 800),
                        html: s.outerHTML.slice(0, 30000),
                        clickables: clicks.slice(0, 500)
                    });
                });
                data.lsKeys = [];
                try {
                    for (var i = 0; i < localStorage.length; i++) {
                        var k = localStorage.key(i);
                        if (k && /cart|store|tilda/i.test(k)) data.lsKeys.push({ key: k, val: (localStorage.getItem(k) || '').slice(0, 800) });
                    }
                } catch (e) {}
                var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'cart-debug.json';
                document.body.appendChild(a); a.click(); a.remove();
                setTimeout(function() { URL.revokeObjectURL(a.href); }, 30000);
                btn.disabled = false;
                alert('Файл cart-debug.json скачан. Пришлите его мне — по нему я настрою точную очистку корзины.');
            });
        });
    }

    // ================= КАТАЛОГ: ЦЕНЫ/НАЛИЧИЕ =================
    function findCatalogButton(size, frameKey) {
        var url = productUrl(size, frameKey);
        if (!url) return null;
        var slug = (url.split('/tproduct/')[1] || '').toLowerCase();
        var links = document.querySelectorAll('a[href*="tproduct"]');
        var fallback = null;
        for (var i = 0; i < links.length; i++) {
            var a = links[i];
            if ((a.getAttribute('href') || '').toLowerCase().indexOf(slug) !== -1) {
                if (a.classList.contains('js-catalog-prod-btn') || (a.className || '').indexOf('catalog__card__btn') !== -1) return a;
                fallback = fallback || a;
            }
        }
        return fallback;
    }
    function findCatalogCard(size, frameKey) {
        var btn = findCatalogButton(size, frameKey);
        if (!btn || !isElVisible(btn)) return null;
        var entry = catalogEntry(size, frameKey);
        var title = entry ? entry.name.toLowerCase() : productName(size).toLowerCase();
        var node = btn.parentElement;
        for (var i = 0; i < 8 && node; i++) { if ((node.textContent || '').toLowerCase().indexOf(title) !== -1) return isElVisible(node) ? node : null; node = node.parentElement; }
        return null;
    }
    function variantState(card, frameKey) {
        if (!card) return 'nocard';
        var matcher = matcherForFrame(frameKey);
        var leaf = findTextLeaf(card, matcher);
        if (leaf) {
            var node = leaf;
            while (node && node !== card.parentElement) {
                if (node.hasAttribute && (node.hasAttribute('disabled') || node.getAttribute('aria-disabled') === 'true')) return 'disabled';
                var cls = (node.className || '').toString().toLowerCase();
                if (/disabl|off|soldout|sold-out|outofstock|out-of-stock|neakti|hidden|unavail/.test(cls)) return 'disabled';
                node = node.parentElement;
            }
            return 'ok';
        }
        var listsOthers = Object.keys(frameVariantLabels).some(function(k) { return k !== frameKey && findTextLeaf(card, matcherForFrame(k)); });
        if (listsOthers) return 'absent';
        return 'unknown';
    }
    function parsePriceFromScope(scope) {
        if (!scope) return null;
        var els = scope.querySelectorAll('[class*="price"]');
        for (var i = 0; i < els.length; i++) {
            var isOld = (els[i].className || '').toString().toLowerCase().indexOf('old') !== -1;
            if (!isOld) { var v = priceValue(els[i].textContent); if (v !== null) return v; }
        }
        for (var j = 0; j < els.length; j++) { var v2 = priceValue(els[j].textContent); if (v2 !== null) return v2; }
        return priceValue(scope.textContent);
    }
    function findVisibleTildaPopup() {
        var cands = document.querySelectorAll('.t-popup,[class*="prod-popup"],[class*="popup_show"]');
        for (var i = 0; i < cands.length; i++) {
            var p = cands[i];
            var mine = p.id && ['productPopup', 'orderSection', 'sheetPreview', 'lightbox', 'centerNotice'].indexOf(p.id) !== -1;
            if (!mine) {
                var cs = getComputedStyle(p);
                if (cs.display !== 'none' && cs.visibility !== 'hidden' && p.getBoundingClientRect().height > 100) return p;
            }
        }
        return null;
    }
    function closeTildaPopup(popup) { if (!popup) return; var c = popup.querySelector('[class*="close"]'); if (c) try { c.click(); } catch (e) {} unlockScroll(); }
    function ensureNoOpenPopup() {
        var g = 0;
        return (function tick() {
            var p = findVisibleTildaPopup();
            if (!p || g >= 3) return Promise.resolve();
            closeTildaPopup(p); g++;
            return sleep(400).then(tick);
        })();
    }

    function findAttrMatch(root, frameKey) {
        var label = frameVariantLabels[frameKey].toLowerCase(), slug = frameSlugs[frameKey];
        var all = root.querySelectorAll('*');
        for (var i = 0; i < all.length; i++) {
            var el = all[i];
            if (el.attributes) {
                for (var j = 0; j < el.attributes.length; j++) {
                    var v = (el.attributes[j].value || '').toLowerCase();
                    if (v) {
                        if (v.indexOf('-' + slug) !== -1 || v === label || v.indexOf('рамка: ' + label) !== -1 || (v.length <= 40 && v.indexOf(label) !== -1)) return el;
                    }
                }
            }
        }
        return null;
    }
    function selectVariantInPopup(popup, frameKey) {
        var slug = frameSlugs[frameKey], matcher = matcherForFrame(frameKey);
        return waitForFn(function() {
            if (popup.querySelectorAll('input[type="radio"]').length) return 'radios';
            if (popup.querySelectorAll('select').length) return 'select';
            if (findTextLeaf(popup, matcher)) return 'text';
            if (findAttrMatch(popup, frameKey)) return 'attr';
            return null;
        }, 7000).then(function(ready) {
            if (!ready) return false;
            var done = false;
            var radios = popup.querySelectorAll('input[type="radio"]');
            for (var i = 0; i < radios.length; i++) {
                var r = radios[i];
                var v = (r.value || '').toLowerCase();
                if (v && slug && v.indexOf('-' + slug) !== -1) {
                    if (r.disabled) continue;
                    var lab = r.closest('label') || (r.id ? popup.querySelector('label[for="' + r.id + '"]') : null);
                    if (lab) try { lab.click(); } catch (e) {}
                    r.checked = true;
                    r.dispatchEvent(new Event('change', { bubbles: true }));
                    r.dispatchEvent(new Event('input', { bubbles: true }));
                    done = true; break;
                }
            }
            if (!done) {
                var selects = popup.querySelectorAll('select');
                for (var j = 0; j < selects.length; j++) {
                    var sel = selects[j];
                    var hit = false;
                    for (var k = 0; k < sel.options.length; k++) {
                        var opt = sel.options[k];
                        var t = (opt.text || opt.value || '').toLowerCase();
                        if (matcher(t) || t.indexOf('-' + slug) !== -1) {
                            if (opt.disabled) continue;
                            sel.value = opt.value; sel.dispatchEvent(new Event('change', { bubbles: true })); done = true; hit = true; break;
                        }
                    }
                    if (hit) break;
                }
            }
            if (!done) {
                var leaf = findTextLeaf(popup, matcher);
                if (leaf) {
                    var target = leaf.closest('label') || leaf.closest('[class*="option"]') || leaf.closest('button') || leaf;
                    try { target.click(); } catch (e) {}
                    var box = leaf.closest('label,div');
                    if (box) { var r2 = box.querySelector('input[type="radio"]'); if (r2) { if (r2.disabled) return false; r2.checked = true; r2.dispatchEvent(new Event('change', { bubbles: true })); } }
                    done = true;
                }
            }
            if (!done) {
                var el = findAttrMatch(popup, frameKey);
                if (el) {
                    var target2 = el.closest('label,button,[class*="option"]') || el;
                    try { target2.click(); } catch (e) {}
                    done = true;
                }
            }
            return sleep(500).then(function() { return done; });
        });
    }
    function probeVariantPrice(size, frameKey) {
        var key = size + '_' + frameKey;
        if (typeof priceCache[key] === 'number') return Promise.resolve(priceCache[key]);
        return (function attempt(n) {
            if (n > 2) { priceFails[key] = (priceFails[key] || 0) + 1; return Promise.resolve(null); }
            return ensureNoOpenPopup().then(function() {
                var btn = findCatalogButton(size, frameKey);
                if (!btn || !isElVisible(btn)) return null;
                btn.click();
                return waitForFn(findVisibleTildaPopup, 6000);
            }).then(function(popup) {
                if (!popup) return sleep(500).then(function() { return attempt(n + 1); });
                return sleep(800).then(function() {
                    return selectVariantInPopup(popup, frameKey);
                }).then(function(ok) {
                    return sleep(600).then(function() {
                        var price = null;
                        if (ok) { price = parsePriceFromScope(popup); }
                        closeTildaPopup(popup);
                        return waitForFn(function() { return !findVisibleTildaPopup(); }, 3000).then(function() {
                            unlockScroll();
                            if (price) { savePriceCache(key, price); priceFails[key] = 0; return price; }
                            return attempt(n + 1);
                        });
                    });
                });
            });
        })(1);
    }
    function findBuyButton(popup) {
        var cands = popup.querySelectorAll('button,a,.t-btn');
        for (var i = 0; i < cands.length; i++) if ((cands[i].textContent || '').trim().toLowerCase().indexOf('в корзину') !== -1) return cands[i];
        for (var j = 0; j < cands.length; j++) { var t = (cands[j].textContent || '').trim().toLowerCase(); if (t.indexOf('купить') !== -1 || t.indexOf('добавить') !== -1) return cands[j]; }
        return null;
    }
    function autoAddProduct(product) {
        return ensureNoOpenPopup().then(function() {
            var btn = findCatalogButton(product.size, product.frameKey);
            if (!btn || !isElVisible(btn)) return { ok: false, reason: 'nocard' };
            btn.click();
            return waitForFn(findVisibleTildaPopup, 6000);
        }).then(function(popup) {
            if (!popup) return { ok: false, reason: 'nopopup' };
            return sleep(1000).then(function() {
                return selectVariantInPopup(popup, product.frameKey).then(function(variantOk) {
                    if (!variantOk) { closeTildaPopup(popup); return sleep(500).then(function() { return { ok: false, reason: 'novariant' }; }); }
                    return sleep(600).then(function() {
                        var livePrice = parsePriceFromScope(popup);
                        if (livePrice) savePriceCache(product.size + '_' + product.frameKey, livePrice);
                        var buy = findBuyButton(popup);
                        if (!buy) { closeTildaPopup(popup); return { ok: false, reason: 'nobuy', price: livePrice }; }
                        buy.click();
                        return sleep(1500).then(function() {
                            var still = findVisibleTildaPopup();
                            if (still) closeTildaPopup(still);
                            return waitForFn(function() { return !findVisibleTildaPopup(); }, 3000).then(function() {
                                unlockScroll();
                                var scopes = findCartScopes();
                                var added = scopes.length ? cartHasItems(scopes) : true;
                                return { ok: added, price: livePrice };
                            });
                        });
                    });
                });
            });
        }).catch(function() { return { ok: false, reason: 'error' }; });
    }

    // ================= КАЛЬКУЛЯТОР =================
    var orderItemsList = $('orderItemsList'), orderTotalPrice = $('orderTotalPrice');
    var currentSavings = 0;

    sheetNameInput.addEventListener('input', function() { localStorage.setItem('happyMomentsSheetName', this.value); });

    function recalcTotal() {
        var total = currentProducts.reduce(function(s, p) { return s + (p.inStock && p.priceKnown ? p.price : 0); }, 0);
        orderTotalPrice.textContent = total + ' ₽';
        mobileBarTotal.textContent = total + ' ₽';
        if (currentSavings > 0) { savingsNote.textContent = 'Вы экономите ' + currentSavings + ' ₽ за счёт наборов (по сравнению с одиночными слайдами)'; savingsNote.classList.add('show'); }
        else savingsNote.classList.remove('show');
        return total;
    }

    function escapeHtml(v) {
        return String(v == null ? '' : v).replace(/[&<>"']/g, function(c) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
        });
    }

    function renderOrderItems() {
        orderItemsList.innerHTML = '';
        var broken = selectedBrokenDesigns();
        if (broken.length) {
            var warn = document.createElement('div');
            warn.className = 'hm-warn-row';
            warn.innerHTML = 'Не вошли в заказ и в PDF-лист: <b>' + broken.length + '</b> макет(ов) с нераспознанной рамкой. Откройте каждый кликом и пересохраните кнопкой «Сохранить в галерею», затем отметьте галочкой.';
            orderItemsList.appendChild(warn);
            console.warn('HM: макеты без рамки:', broken.map(function(d) { return d.id; }));
        }
        if (!currentProducts.length) {
            var empty = document.createElement('div');
            empty.className = 'hm-order-empty';
            empty.innerHTML = 'Отметьте макеты в галерее —<br>товары и цены появятся здесь автоматически.';
            orderItemsList.appendChild(empty);
            recalcTotal(); return;
        }
        var grouped = currentProducts.length > 6;
        var lastFrame = null;
        currentProducts.forEach(function(product, index) {
            if (grouped && product.frameKey !== lastFrame) {
                lastFrame = product.frameKey;
                var inGroup = currentProducts.filter(function(p) { return p.frameKey === lastFrame; });
                var slides = inGroup.reduce(function(s, p) { return s + p.size; }, 0);
                var sum = inGroup.reduce(function(s, p) { return s + (p.inStock && p.priceKnown ? p.price : 0); }, 0);
                var head = document.createElement('div');
                head.className = 'hm-group-head';
                head.innerHTML = '<span>Рамка ' + escapeHtml(product.frame) + ' • слайдов: ' + slides + '</span><span>' + (sum ? sum + ' ₽' : '—') + '</span>';
                orderItemsList.appendChild(head);
            }
            var item = document.createElement('div');
            item.className = 'hm-order-item' + (product.inStock ? '' : ' outofstock');
            var priceHtml = !product.inStock ? 'нет в наличии' : (product.priceKnown ? product.price + ' ₽' : '—');
            var statusText = !product.inStock ? 'нет в наличии — будет пропущен' : (product.priceKnown ? 'ещё не добавлен' : 'цена уточнится при добавлении');
            var safeName = escapeHtml(product.name), safeFrame = escapeHtml(product.frame);
            item.innerHTML = '<img src="' + product.frameImg + '" class="hm-order-item-frame-img" alt="Рамка ' + safeFrame + '">' +
                '<div class="hm-order-item-info"><div class="hm-order-item-name">' + (index + 1) + '. ' + safeName + '</div>' +
                '<div class="hm-order-item-frame">Рамка: <strong>' + safeFrame + '</strong></div>' +
                '<div class="hm-order-item-price ' + (product.inStock ? '' : 'na') + '" id="price_' + index + '">' + priceHtml + '</div>' +
                '<div class="hm-order-item-status" id="status_' + index + '">' + statusText + '</div></div>' +
                (product.inStock ? '<button class="hm-manual-btn" id="manual_' + index + '">Добавить вручную</button>' : '');
            orderItemsList.appendChild(item);
            var mb = $('manual_' + index);
            if (mb) mb.addEventListener('click', function() {
                openProductPopup(product.url, product.name + ' — Рамка: ' + product.frame);
                this.style.display = 'none';
                var st = $('status_' + index);
                st.textContent = 'добавлен (вручную)'; st.className = 'hm-order-item-status ok';
                product.added = true;
            });
        });
        recalcTotal();
    }

    function groupSelected(designs) {
        var g = {};
        designs.forEach(function(d) { var k = getFrameKey(d.frame); if (k) g[k] = (g[k] || 0) + 1; });
        return g;
    }
    function bestPackages(count, frameKey, allowedSizes) {
        var sizes = (allowedSizes && allowedSizes.length) ? allowedSizes.slice() : sizesForFrame(frameKey);
        if (!sizes.length) sizes = [1, 3, 5, 8];
        sizes = sizes.slice().sort(function(a, b) { return b - a; });
        var minUnit = null, maxUnit = null;
        sizesForFrame(frameKey).forEach(function(s) {
            var p = priceCache[s + '_' + frameKey];
            if (typeof p === 'number' && p > 0) {
                var u = p / s;
                if (minUnit == null || u < minUnit) minUnit = u;
                if (maxUnit == null || u > maxUnit) maxUnit = u;
            }
        });
        if (minUnit == null) minUnit = 100;
        if (maxUnit == null) maxUnit = minUnit;
        function cost(s) {
            var p = priceCache[s + '_' + frameKey];
            if (typeof p === 'number' && p > 0) return p;
            return s * maxUnit * 1.15;
        }
        var dp = new Array(count + 1);
        dp[0] = { c: 0, combo: [] };
        for (var n = 1; n <= count; n++) {
            var best = null;
            for (var i = 0; i < sizes.length; i++) {
                var s = sizes[i];
                if (s <= n) {
                    var prev = dp[n - s];
                    if (prev) {
                        var c = prev.c + cost(s);
                        if (!best || c < best.c) best = { c: c, combo: prev.combo.concat([s]) };
                    }
                }
            }
            dp[n] = best;
        }
        return dp[count] ? dp[count].combo : [];
    }
    function buildProductList(grouped, stockFn) {
        var products = [];
        Object.keys(grouped).forEach(function(fk) {
            var allSizes = sizesForFrame(fk);
            if (!allSizes.length) allSizes = [1, 3, 5, 8];
            var allowed = allSizes.filter(function(s) { return stockFn(s, fk); });
            var combo = bestPackages(grouped[fk], fk, allowed.length ? allowed : allSizes);
            if (!combo.length) combo = bestPackages(grouped[fk], fk, allSizes);
            if (!combo.length) combo = [1];
            combo.forEach(function(size) {
                products.push({ size: size, frame: frameNames[fk], frameKey: fk, frameImg: frameImages[fk], url: productUrl(size, fk), name: productName(size), price: 0, priceKnown: false, inStock: stockFn(size, fk), added: false });
            });
        });
        return products;
    }

    function prelimStock(size, fk) {
        var key = size + '_' + fk;
        if (catalogJson && !liveMode) {
            var src = null;
            for (var i = 0; i < catalogJson.items.length; i++) if (catalogJson.items[i].size === size) { src = catalogJson.items[i]; break; }
            if (!src || !src.variants || !src.variants[fk]) return false;
            var v = src.variants[fk];
            if (typeof v.inStock === 'boolean') return v.inStock;
            if (v.price == null) return true;
            return false;
        }
        var card = findCatalogCard(size, fk);
        if (!card) return false;
        var st = variantState(card, fk);
        if (st === 'disabled') return false;
        return true;
    }
    function finalStock(key, prelim) {
        if (catalogJson && !liveMode) {
            var size = parseInt(key.split('_')[0], 10);
            var fk = key.split('_')[1];
            var src = null;
            for (var i = 0; i < catalogJson.items.length; i++) if (catalogJson.items[i].size === size) { src = catalogJson.items[i]; break; }
            if (src && src.variants) return !!(src.variants[fk] && src.variants[fk].inStock);
        }
        if (typeof priceCache[key] === 'number' && priceCache[key] > 0) return true;
        if ((priceFails[key] || 0) >= 1) return false;
        return prelim;
    }

    function recalcOrderProducts() {
        if (catalogJson && !liveMode) {
            catalogItems = jsonItems();
            hmLog('HM catalog: источник products.json, товаров:', catalogItems.length);
        } else {
            catalogItems = scanCatalog();
            hmLog('HM catalog: источник DOM-скан, товаров:', catalogItems.length);
        }
        var selected = selectedValidDesigns();
        var grouped = groupSelected(selected);

        var prelimMap = {};
        function prelimFn(size, fk) {
            var k = size + '_' + fk;
            if (!(k in prelimMap)) prelimMap[k] = prelimStock(size, fk);
            return prelimMap[k];
        }
        var products = buildProductList(grouped, prelimFn);

        var missing = [];
        products.forEach(function(p) {
            var k = p.size + '_' + p.frameKey;
            if (typeof priceCache[k] !== 'number' && (priceFails[k] || 0) < 3) missing.push(p);
        });
        Object.keys(grouped).forEach(function(fk) {
            var k = '1_' + fk;
            if (typeof priceCache[k] !== 'number' && (priceFails[k] || 0) < 3 && !missing.some(function(p) { return p.size + '_' + p.frameKey === k; })) {
                if (prelimFn(1, fk)) missing.push({ size: 1, frameKey: fk });
            }
        });
        var probePromise = missing.length ? (function() {
            pushHide();
            return (function loop(i) {
                if (i >= missing.length) { popHide(); return Promise.resolve(); }
                return probeVariantPrice(missing[i].size, missing[i].frameKey).then(function() { return loop(i + 1); });
            })(0);
        })() : Promise.resolve();

        return probePromise.then(function() {
            var finalMap = {};
            function finalFn(size, fk) {
                var k = size + '_' + fk;
                if (!(k in finalMap)) finalMap[k] = finalStock(k, prelimFn(size, fk));
                return finalMap[k];
            }
            products = buildProductList(grouped, finalFn);
            products.forEach(function(p) {
                var price = priceCache[p.size + '_' + p.frameKey];
                if (typeof price === 'number' && price > 0 && p.inStock) { p.price = price; p.priceKnown = true; }
                else { p.price = 0; p.priceKnown = false; }
            });

            currentSavings = 0;
            Object.keys(grouped).forEach(function(fk) {
                var count = grouped[fk];
                var p1 = priceCache['1_' + fk];
                var pkgs = products.filter(function(p) { return p.frameKey === fk && p.inStock && p.priceKnown; });
                if (typeof p1 === 'number' && pkgs.length) {
                    var singles = count * p1, pkgSum = pkgs.reduce(function(s, p) { return s + p.price; }, 0);
                    if (singles > pkgSum) currentSavings += singles - pkgSum;
                }
            });

            currentProducts = products;
            renderOrderItems();
            refreshFramePrices();
        });
    }

    function refreshFramePrices() {
        Object.keys(CONFIG.frames).forEach(function(k) {
            var el = $('framePrice_' + k);
            if (!el) return;
            var prices = sizesForFrame(k).map(function(s) { return priceCache[s + '_' + k]; }).filter(function(p) { return typeof p === 'number' && p > 0; });
            el.textContent = prices.length ? 'от ' + Math.min.apply(null, prices) + ' ₽' : '';
        });
    }

    function runAttachFlow() {
        var selected = selectedValidDesigns();
        openTildaCart();
        track('cart_open');
        if (selected.length) return attachOrderSheet(selected, sheetNameInput.value || defaultSheetName());
        return Promise.resolve();
    }

    $('autoAddBtn').addEventListener('click', function() {
        if (!currentProducts.length) { alert('Сначала отметьте хотя бы один макет в галерее.'); return; }
        var btn = this;
        sessionStorage.removeItem('hmOrderDone');
        runExclusive(function() {
            btn.disabled = true; btn.textContent = 'Готовим заказ...';
            showCenterNotice();
            track('autoadd_start', { items: currentProducts.length });
            pushHide();
            openTildaCart();
            return sleep(1500).then(function() {
                var scopes = findCartScopes();
                hmLog('HM cart: зоны корзины найдены:', scopes.length);
                if (!scopes.length) return Promise.resolve({ removed: 0, clean: true });
                return clearTildaCartItems(scopes);
            }).then(function(res) {
                hmLog('HM cart: удалено позиций:', res.removed, '| корзина пуста:', res.clean);
                if (!res.clean) {
                    var cp = findVisibleTildaPopup();
                    if (cp) closeTildaPopup(cp);
                    popHide();
                    hideCenterNotice();
                    btn.disabled = false; btn.textContent = 'Добавить слайды в корзину';
                    track('cart_clear_fail');
                    lastResortCartReset();
                    return Promise.reject(new Error('cart reset'));
                }
                var cp2 = findVisibleTildaPopup();
                if (cp2) closeTildaPopup(cp2);
                return waitForFn(function() { return !findVisibleTildaPopup(); }, 2500);
            }).then(function() {
                var failures = 0;
                return (function loop(i) {
                    if (i >= currentProducts.length) return Promise.resolve(failures);
                    var product = currentProducts[i];
                    var st = $('status_' + i);
                    if (!st) { failures++; return loop(i + 1); }
                    if (!product.inStock) { failures++; st.textContent = 'нет в наличии — пропущен'; st.className = 'hm-order-item-status fail'; return loop(i + 1); }
                    st.textContent = 'добавляем...';
                    return autoAddProduct(product).then(function(resAdd) {
                        if (resAdd.ok) {
                            product.added = true;
                            if (resAdd.price) { product.price = resAdd.price; product.priceKnown = true; savePriceCache(product.size + '_' + product.frameKey, resAdd.price); var pe = $('price_' + i); if (pe) pe.textContent = resAdd.price + ' ₽'; recalcTotal(); }
                            st.textContent = 'в корзине (' + product.frame + (product.priceKnown ? ', ' + product.price + ' ₽' : '') + ')';
                            st.className = 'hm-order-item-status ok';
                        } else {
                            failures++;
                            st.textContent = 'не удалось автоматически'; st.className = 'hm-order-item-status fail';
                            var mb = $('manual_' + i); if (mb) mb.style.display = 'inline-block';
                        }
                        return sleep(400).then(function() { return loop(i + 1); });
                    });
                })(0);
            }).then(function(failures) {
                btn.disabled = false; btn.textContent = 'Добавить слайды в корзину';
                refreshFramePrices();
                track(failures ? 'autoadd_partial' : 'autoadd_done', { failures: failures });
                if (failures === 0) {
                    return sleep(500).then(function() { return runAttachFlow(); }).then(function() { popHide(); hideCenterNotice(); showToast('Готово: товары в корзине, лист прикреплен', 'success'); });
                }
                popHide();
                hideCenterNotice();
                showToast('Добавлено не всё. Нажмите «Добавить вручную» у оставшихся, затем повторите оформление.', 'warn');
                return Promise.resolve();
            }).catch(function(e) {
                if (e && e.message === 'cart reset') return;
                console.error(e);
                popHide();
                hideCenterNotice();
                btn.disabled = false; btn.textContent = 'Добавить слайды в корзину';
                showToast('Ошибка оформления. Попробуйте ещё раз.', 'warn');
            });
        });
    });

    $('refreshPricesBtn').addEventListener('click', function() {
        hmLog('HM: клик Обновить цены и наличие (живой режим)');
        liveMode = true;
        catalogJson = null;
        try { localStorage.removeItem('hmPriceCache'); } catch (e) {}
        Object.keys(priceCache).forEach(function(k) { delete priceCache[k]; });
        Object.keys(priceFails).forEach(function(k) { delete priceFails[k]; });
        showToast('Обновляем цены и наличие из каталога вживую...', '');
        runExclusive(function() {
            return recalcOrderProducts().then(function() {
                unlockScroll();
                showToast('Цены и наличие обновлены', 'success');
            });
        });
    });

    $('mobileBarBtn').addEventListener('click', function() { $('orderSection').scrollIntoView({ behavior: 'smooth', block: 'start' }); });

    // ================= ЭКСПОРТ КАТАЛОГА =================
    function exportCatalog() {
        pushHide();
        showToast('Сканирую каталог и опрашиваю все варианты... это займёт минуту', '');
        liveMode = true;
        catalogJson = null;
        var items = scanCatalog();
        var outItems = [];
        var total = items.length * Object.keys(CONFIG.frames).length;
        var done = 0;
        return (function loopItems(i) {
            if (i >= items.length) return Promise.resolve();
            var it = items[i];
            var variantsOut = {};
            var fkeys = Object.keys(CONFIG.frames);
            return (function loopFrames(j) {
                if (j >= fkeys.length) {
                    outItems.push({ size: it.size, url: it.url, name: it.name, variants: variantsOut });
                    return loopItems(i + 1);
                }
                var fk = fkeys[j];
                done++;
                if (done % 4 === 0) showToast('Опрашиваю вариант ' + done + ' из ' + total + '...', '');
                var card = findCatalogCard(it.size, fk);
                var st = card ? variantState(card, fk) : 'nocard';
                if (st === 'disabled' || st === 'nocard') {
                    variantsOut[fk] = { price: null, inStock: false };
                    return loopFrames(j + 1);
                }
                return probeVariantPrice(it.size, fk).then(function(price) {
                    var inStock = (price != null) ? true : (st === 'ok');
                    variantsOut[fk] = { price: typeof price === 'number' ? price : null, inStock: inStock };
                    return loopFrames(j + 1);
                });
            })(0);
        })(0).then(function() {
            popHide();
            var payload = { app: 'happy-moments-catalog', version: window.hmVersion, exportedAt: new Date().toISOString(), items: outItems };
            window.hmCatalogJson = payload;
            var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'products.json';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(function() { URL.revokeObjectURL(a.href); }, 30000);
            alert('Файл products.json скачан.\nЗагрузите его в репозиторий hm-widget на GitHub (Add file → Upload files, заменив старый).');
            hmLog('HM export: товаров', outItems.length);
        }).catch(function(e) {
            popHide();
            console.error(e);
            alert('Не удалось экспортировать каталог: ' + e.message);
        });
    }

    // ================= PDF =================
    function ensureFonts() {
        if (!document.fonts || !document.fonts.load) return Promise.resolve();
        return Promise.race([
            Promise.all([
                document.fonts.load('500 42px Raleway'),
                document.fonts.load('400 26px Manrope'),
                document.fonts.load('600 36px Manrope'),
                document.fonts.load('700 44px Manrope')
            ]).catch(function() {}),
            sleep(1800)
        ]);
    }

    function sheetProductsFor(designs) {
        if (currentProducts.length) return currentProducts;
        return buildProductList(groupSelected(designs), function(size, fk) {
            return finalStock(size + '_' + fk, false);
        }).map(function(p) {
            var price = priceCache[p.size + '_' + p.frameKey];
            if (typeof price === 'number') { p.price = price; p.priceKnown = true; }
            return p;
        });
    }

    function renderSheetPages(designs, sheetName, prods) {
        var total = prods.reduce(function(s, p) { return s + (p.priceKnown ? p.price : 0); }, 0);
        var pages = [];
        return ensureFonts().then(function() {
            return renderCoverPage(prods, total, sheetName, currentSavings).then(function(cover) {
                pages.push(cover);
                return (function loop(i) {
                    if (i >= designs.length) return Promise.resolve(pages);
                    return renderSheetPage(designs[i], i, designs.length, sheetName).then(function(pc) {
                        pages.push(pc);
                        return loop(i + 1);
                    });
                })(0);
            });
        });
    }

    function buildSheetBundle(designs, sheetName) {
        var prods = sheetProductsFor(designs);
        var pageCount = designs.length + 1;
        var q = CONFIG.pdfQuality.normal;
        if (pageCount > CONFIG.pdfQuality.hugeAt) q = CONFIG.pdfQuality.huge;
        else if (pageCount > CONFIG.pdfQuality.bigAt) q = CONFIG.pdfQuality.big;
        if (pageCount > CONFIG.pdfQuality.bigAt) showToast('Лист большой (' + pageCount + ' стр.) — сжимаю для надёжной загрузки', 'warn');
        return renderSheetPages(designs, sheetName, prods).then(function(pages) {
            return buildPdf(pages.map(function(pc, idx) {
                return { bytes: jpegDataUrlToBytes(pc.toDataURL('image/jpeg', idx === 0 ? 0.85 : q)), widthPx: pc.width, heightPx: pc.height };
            }));
        });
    }

    function attachOrderSheet(designs, sheetName) {
        var base = sheetBase(designs, sheetName);
        var fileName = base + '.pdf';
        currentAttachBase = base.toLowerCase();
        var zone = findFileZone();
        var rows = [];
        if (zone) {
            zone.querySelectorAll('div,li,p,span,a').forEach(function(el) {
                var t = (el.textContent || '').trim();
                if (/\.pdf/i.test(t) && /slaydov|happy-moments/i.test(t) && t.length <= 200) {
                    var inner = true;
                    for (var i = 0; i < el.children.length; i++) if ((el.children[i].textContent || '').trim() === t) { inner = false; break; }
                    if (inner) rows.push(t.toLowerCase());
                }
            });
            var unique = {};
            rows = rows.filter(function(r) { if (unique[r]) return false; unique[r] = true; return true; });
        }
        var onlyOurCurrent = rows.length > 0 && rows.every(function(r) { return r.indexOf(currentAttachBase) !== -1; });

        if (rows.length > 0 && !onlyOurCurrent) {
            if (!sessionStorage.getItem('hmFreshReload')) {
                sessionStorage.setItem('hmPendingAttach', sheetName);
                sessionStorage.setItem('hmFreshReload', '1');
                showToast('Очищаем форму: страница перезагрузится и лист прикрепится сам', '');
                setTimeout(function() { location.reload(); }, 1200);
                return Promise.resolve('reload');
            }
            if (zone) return removeFileRows(zone).then(function() { return sleep(600); }).then(function() { return doAttach(designs, sheetName, fileName); });
        }
        if (onlyOurCurrent) { showToast('Лист «' + sheetName + '» уже прикреплен к заказу', 'success'); injectCartChecklist(); return Promise.resolve(true); }
        return doAttach(designs, sheetName, fileName);
    }
    function doAttach(designs, sheetName, fileName) {
        var blob;
        return buildSheetBundle(designs, sheetName).then(function(b) {
            blob = b;
            cachedSheetFile = new File([blob], fileName, { type: 'application/pdf' });
            return sleep(800);
        }).then(function() {
            return attachViaCaptured(cachedSheetFile);
        }).then(function(ok) {
            if (ok) {
                sessionStorage.removeItem('hmFreshReload');
                sessionStorage.removeItem('hmPendingAttach');
                sessionStorage.setItem('hmOrderDone', '1');
                try { localStorage.removeItem('hmPendingOrder'); } catch (e) {}
                track('sheet_attach_ok');
                injectCartChecklist();
                return true;
            }
            var zone = findFileZone();
            var existing = zone ? zone.querySelectorAll('input[type="file"]') : document.querySelectorAll('input[type="file"]');
            return (function loop(i) {
                if (i >= existing.length) {
                    sessionStorage.removeItem('hmFreshReload');
                    sessionStorage.removeItem('hmPendingAttach');
                    track('sheet_attach_fail');
                    injectCartAttachButton();
                    downloadSheetFallback(blob, fileName);
                    showToast('Нажмите кнопку «Прикрепить лист заказа» в форме корзины.', 'warn');
                    return false;
                }
                var input = existing[i];
                if (input.id === 'photoInput') return loop(i + 1);
                try { putFileIntoInput(input, cachedSheetFile); } catch (e) { return loop(i + 1); }
                return waitForAttached(6000).then(function(att) {
                    if (att) {
                        sessionStorage.removeItem('hmFreshReload');
                        sessionStorage.removeItem('hmPendingAttach');
                        sessionStorage.setItem('hmOrderDone', '1');
                        try { localStorage.removeItem('hmPendingOrder'); } catch (e) {}
                        track('sheet_attach_ok');
                        injectCartChecklist();
                        return true;
                    }
                    return loop(i + 1);
                });
            })(0);
        }).catch(function(e) {
            console.error(e);
            sessionStorage.removeItem('hmPendingAttach');
            showToast('Не удалось построить PDF-лист.', 'warn');
            return false;
        });
    }

    // ================= ПРЕДПРОСМОТР =================
    var sheetPreview = $('sheetPreview');
    $('sheetPreviewClose').addEventListener('click', function() { sheetPreview.classList.remove('open'); });
    sheetPreview.addEventListener('click', function(e) { if (e.target === sheetPreview) sheetPreview.classList.remove('open'); });
    $('previewSheetBtn').addEventListener('click', function() {
        var btn = this;
        var selected = selectedValidDesigns();
        if (!selected.length) { alert('Нет выбранных макетов с распознанной рамкой.'); return; }
        btn.textContent = 'Готовим страницы...';
        var sheetName = sheetNameInput.value || defaultSheetName();
        var prods = sheetProductsFor(selected);
        renderSheetPages(selected, sheetName, prods).then(function(pages) {
            var blob = buildPdf(pages.map(function(pc, idx) {
                return { bytes: jpegDataUrlToBytes(pc.toDataURL('image/jpeg', idx === 0 ? 0.85 : 0.75)), widthPx: pc.width, heightPx: pc.height };
            }));
            var url = URL.createObjectURL(blob);
            var holder = $('sheetPreviewPages');
            holder.innerHTML = '';
            var note = document.createElement('p');
            note.className = 'mode-hint';
            note.innerHTML = 'Готовый PDF (' + (blob.size / 1024 / 1024).toFixed(1) + ' МБ, страниц: ' + (selected.length + 1) + '): <a href="' + url + '" target="_blank" rel="noopener">открыть в новой вкладке</a>';
            holder.appendChild(note);
            for (var i = 0; i < Math.min(pages.length, 4); i++) {
                var img = document.createElement('img');
                img.src = pages[i].toDataURL('image/jpeg', 0.7);
                holder.appendChild(img);
            }
            sheetPreview.classList.add('open');
            btn.textContent = 'Предпросмотр PDF-листа';
        }).catch(function(e) { console.error(e); alert('Не удалось построить лист.'); btn.textContent = 'Предпросмотр PDF-листа'; });
    });

    // ================= РУЧНОЙ ПОПАП =================
    var productPopup = $('productPopup'), productIframe = $('productIframe'), productPopupTitle = $('productPopupTitle');
    $('productPopupClose').addEventListener('click', function() { productPopup.classList.remove('open'); productIframe.src = ''; });
    productPopup.addEventListener('click', function(e) { if (e.target === productPopup) { productPopup.classList.remove('open'); productIframe.src = ''; } });
    $('productPopupConfirm').addEventListener('click', function() { productPopup.classList.remove('open'); productIframe.src = ''; });
    $('productPopupNewTab').addEventListener('click', function() { if (productIframe.src) window.open(productIframe.src, '_blank', 'noopener'); });
    function openProductPopup(url, title) {
        var allowed = /^https:\/\/happy-moments-gifts\.tilda\.ws\//i.test(url || '') || (url && (url.indexOf(location.origin) === 0 || (url.charAt(0) === '/' && url.charAt(1) !== '/')));
        if (!allowed) { showToast('Ссылка на товар недоступна. Откройте каталог вручную.', 'warn'); return; }
        productPopupTitle.textContent = title;
        productIframe.src = url;
        productPopup.classList.add('open');
    }

    // ================= НАПОМИНАНИЕ =================
    window.addEventListener('pagehide', function() {
        var sel = selectedValidDesigns().length;
        if (sel > 0 && !sessionStorage.getItem('hmOrderDone')) {
            try { localStorage.setItem('hmPendingOrder', JSON.stringify({ count: sel, date: Date.now() })); } catch (e) {}
        }
    });
    function resumePendingAttach() {
        try {
            var pending = sessionStorage.getItem('hmPendingAttach');
            if (!pending) return;
            var selected = selectedValidDesigns();
            if (!selected.length) return;
            sessionStorage.removeItem('hmPendingAttach');
            showToast('Продолжаем прикрепление листа заказа...', '');
            openTildaCart();
            setTimeout(function() {
                attachOrderSheet(selected, pending).then(function(res) { if (res !== 'reload') sessionStorage.removeItem('hmFreshReload'); }).catch(function() {});
            }, 1500);
        } catch (e) {}
    }

    function maybeReminder() {
        try {
            var pend = JSON.parse(localStorage.getItem('hmPendingOrder') || 'null');
            var sel = selectedValidDesigns().length;
            if (!pend || !sel || Date.now() - pend.date > 7 * 24 * 3600 * 1000) return;
            $('reminderText').textContent = 'Вы собирали заказ из ' + pend.count + ' макетов — продолжить оформление?';
            $('reminderBanner').classList.add('show');
            $('reminderGo').addEventListener('click', function() { $('reminderBanner').classList.remove('show'); $('orderSection').scrollIntoView({ behavior: 'smooth' }); });
            $('reminderClose').addEventListener('click', function() { $('reminderBanner').classList.remove('show'); localStorage.removeItem('hmPendingOrder'); });
        } catch (e) {}
    }

    // ================= САМОТЕСТ =================
    function runSelfTest() {
        var report = [];
        var ok = function(name, cond) { report.push((cond ? 'PASS ' : 'FAIL ') + name); };
        var c = document.createElement('canvas'); c.width = c.height = 64;
        c.getContext('2d').fillStyle = '#888'; c.getContext('2d').fillRect(0, 0, 64, 64);
        var testDesign = { image: c.toDataURL('image/jpeg', 0.7), frame: CONFIG.frames.AM.img, win: win, scale: 100, x: 0, y: 0, photoRotation: 0, frameRotation: 0, containerPx: 400 };
        renderFinal(200, testDesign).then(function(mock) {
            ok('рендер макета', mock.width === 200);
            var pdf = buildPdf([{ bytes: jpegDataUrlToBytes(mock.toDataURL('image/jpeg', 0.7)), widthPx: 200, heightPx: 200 }]);
            ok('сборка PDF', pdf.type === 'application/pdf' && pdf.size > 500);
            ok('каталог загружен', catalogItems.length > 0);
            ok('распознавание цены р.', priceValue('590 р.') === 590);
            ok('распознавание цены ₽', priceValue('1 290 ₽') === 1290);
            ok('центральное уведомление', !!$('centerNotice'));
            ok('версия виджета', window.hmVersion === '2.3');
            dbPutAll(designsStore).then(function() { ok('IndexedDB запись', true); finish(); }).catch(function() { ok('IndexedDB запись', false); finish(); });
            function finish() {
                console.group('HM САМОТЕСТ v' + window.hmVersion);
                report.forEach(function(r) { console.log(r); });
                console.groupEnd();
                alert('САМОТЕСТ HM v' + window.hmVersion + ':\n' + report.join('\n'));
            }
        }).catch(function(e) { report.push('FAIL исключение: ' + e.message); alert('САМОТЕСТ HM:\n' + report.join('\n')); });
    }

    hmLog('HM widget v' + window.hmVersion + ' загружен (внешний файл)');
    sheetNameInput.value = defaultSheetName();
    applyAutoScale();
    applyFilm();
    if (sessionStorage.getItem('hmCartReset')) {
        sessionStorage.removeItem('hmCartReset');
        setTimeout(function() { showToast('Корзина сброшена. Отметьте макеты и нажмите «Добавить слайды в корзину».', 'success'); }, 800);
    }
    initStore().then(function() {
        return loadCatalogJson();
    }).then(function() {
        renderSavedDesigns();
        return runExclusive(function() { return upgradeThumbnails(); });
    }).then(function() {
        return runExclusive(recalcOrderProducts);
    }).then(function() {
        maybeReminder();
        resumePendingAttach();
        if (location.search.indexOf('hmcartdebug=1') !== -1) installCartDebug();
        if (location.search.indexOf('hmexport=1') !== -1) return runExclusive(exportCatalog);
        if (location.search.indexOf('hmtest=1') !== -1) runSelfTest();
        return Promise.resolve();
    }).catch(function(err) {
        console.error('HM init error:', err);
        showToast('Ошибка инициализации виджета: ' + err.message, 'warn');
    });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
})();
