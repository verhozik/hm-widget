
                        <!DOCTYPE html>
                        <html lang="en">
                        <head>
                            <meta charset="UTF-8">
                            <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <style>
                body {
                  background-color: white; /* Ensure the iframe has a white background */
                }

                
              </style>
                        </head>
                        <body>
                            <div id="hmWidgetMount"></div>
<script src="https://ВАШ-АДРЕС.netlify.app/widget.js"></script>


              <script>
                              (function () {
'use strict';
var HM_CSS = `
.hm-widget-wrapper{font-family:'Tilda Sans','Segoe UI',Tahoma,Geneva,Verdana,sans-serif;background-color:#f9f9f9;color:#1a1a1a;margin:0 auto;padding:40px 20px;display:flex;flex-direction:column;align-items:center;min-height:80vh;width:100%;box-sizing:border-box}
.hm-steps{display:flex;gap:15px;width:100%;margin-bottom:25px;flex-wrap:wrap}
.hm-step{flex:1;min-width:220px;display:flex;gap:12px;align-items:flex-start;background:#fff;border-radius:12px;padding:14px 16px;box-shadow:0 4px 20px rgba(0,0,0,.06)}
.hm-step-num{flex-shrink:0;width:30px;height:30px;border-radius:50%;background:#c0a080;color:#fff;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center}
.hm-step-text{font-size:13px;color:#666;line-height:1.45}
.hm-step-text b{color:#1a1a1a;font-size:14px}
.hm-reminder{display:none;width:100%;margin-bottom:20px;background:#fff8f0;border:1px solid #c0a080;border-radius:12px;padding:14px 18px;font-size:14px;color:#1a1a1a;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;box-sizing:border-box}
.hm-reminder.show{display:flex}
.hm-reminder-btns{display:flex;gap:8px}
.hm-reminder-btns button{padding:8px 14px;border-radius:8px;border:none;cursor:pointer;font-size:13px;font-weight:600;font-family:'Tilda Sans',sans-serif}
#reminderGo{background:#c0a080;color:#fff}
#reminderClose{background:transparent;color:#999}
.hm-scale-wrap{transform-origin:top center;width:100%;max-width:1000px}
.hm-fullwidth{width:100%;margin-top:10px}
.main-wrapper{display:flex;gap:50px;align-items:flex-start;background:#fff;padding:40px;border-radius:15px;box-shadow:0 10px 40px rgba(0,0,0,.08);max-width:1000px;width:100%;box-sizing:border-box}
.left-column{flex:0 0 320px;display:flex;flex-direction:column;gap:15px}
.hm-widget-wrapper p.subtitle{color:#1a1a1a;margin:0 0 20px 0;font-size:22px;font-weight:600;letter-spacing:.5px;text-align:left}
.frames-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px}
.frame-cell{display:flex;flex-direction:column;gap:6px}
.frame-price{font-size:12px;color:#4caf50;font-weight:600;text-align:center;min-height:16px}
.frame-thumb{width:100%;aspect-ratio:1;object-fit:cover;cursor:pointer;border:3px solid transparent;border-radius:8px;transition:.3s;box-shadow:0 2px 10px rgba(0,0,0,.1)}
.frame-thumb:hover{transform:scale(1.05)}
.frame-thumb.active{border-color:#c0a080;box-shadow:0 0 15px rgba(192,160,128,.4)}
.hm-gallery-section{display:none;flex-direction:column;gap:12px;width:100%;margin-top:35px;background:#fff;padding:25px 30px;border-radius:15px;box-shadow:0 10px 40px rgba(0,0,0,.08);box-sizing:border-box}
.hm-gallery-section.always{display:flex}
.gallery-header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;position:relative;z-index:60}
.hm-gallery-section h3{font-size:18px;margin:0;color:#1a1a1a;font-weight:600}
.hm-gallery-tools{display:flex;gap:8px;flex-wrap:wrap;position:relative;z-index:61}
.filter-btn{background:#fff;border:1px solid #bbb;border-radius:15px;padding:7px 16px;font-size:13px;cursor:pointer;color:#444;font-weight:600;transition:.3s;font-family:'Tilda Sans',sans-serif;position:relative;z-index:62}
.filter-btn:hover{border-color:#c0a080;color:#1a1a1a;background:#fff8f0}
.filter-btn.active{border-color:#e0245e;color:#e0245e;background:#fff0f4}
.hm-gallery-empty{padding:22px;border:2px dashed #ccc;border-radius:12px;background:#fcfcfc;color:#999;font-size:14px;text-align:center;line-height:1.6}
.saved-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:14px;padding:6px 0 10px;width:100%}
.saved-item{aspect-ratio:1;border-radius:8px;background:#eee;cursor:pointer;position:relative;border:2px solid transparent;transition:border-color .2s,transform .2s,box-shadow .2s;user-select:none}
.saved-item:hover{border-color:#c0a080}
.saved-item:focus-visible{outline:3px solid #c0a080;outline-offset:2px}
.saved-item.dragging{opacity:.4;transform:scale(.95)}
.saved-item.drag-over{border-color:#c0a080;box-shadow:0 0 0 3px rgba(192,160,128,.3);transform:scale(1.05)}
.saved-item.selected{border-color:#4caf50;box-shadow:0 0 0 2px rgba(76,175,80,.3)}
.saved-item img.thumb{width:100%;height:100%;object-fit:cover;border-radius:6px;display:block;pointer-events:none}
.frame-badge{position:absolute;top:4px;right:4px;z-index:4;background:rgba(26,26,26,.78);color:#fff;font-size:9px;font-weight:600;padding:3px 7px;border-radius:9px;pointer-events:none;letter-spacing:.4px}
.frame-badge.unknown{background:rgba(255,152,0,.9)}
.item-checkbox{position:absolute;top:5px;left:5px;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.95);border:2px solid #ccc;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;color:transparent;transition:.2s;z-index:5}
.item-checkbox:hover{border-color:#4caf50}
.item-checkbox:focus-visible{outline:2px solid #4caf50;outline-offset:2px}
.saved-item.selected .item-checkbox{background:#4caf50;border-color:#4caf50;color:#fff}
.item-checkbox::after{content:'✓';font-weight:bold}
.item-actions{position:absolute;bottom:4px;left:4px;right:4px;display:flex;justify-content:space-between;pointer-events:none}
.mini-btn{background:rgba(255,255,255,.92);border:none;border-radius:50%;width:24px;height:24px;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(0,0,0,.25);color:#1a1a1a;pointer-events:auto}
.mini-btn:hover{background:#fff}
.mini-btn:focus-visible{outline:2px solid #c0a080}
.heart-btn.favorited{color:#e0245e}
.delete-saved{position:absolute;top:-7px;right:-7px;background:rgba(0,0,0,.6);color:#fff;border:none;border-radius:50%;width:22px;height:22px;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:10}
.hm-calc-section{display:flex;gap:30px;align-items:flex-start;width:100%;margin-top:25px;background:#fff;padding:25px 30px;border-radius:15px;box-shadow:0 10px 40px rgba(0,0,0,.08);box-sizing:border-box}
.hm-calc-left{flex:1;min-width:0}
.hm-calc-right{flex:0 0 300px;display:flex;flex-direction:column;gap:10px;position:sticky;top:20px}
.hm-order-title{margin:0 0 8px 0;font-size:20px;font-weight:600;color:#1a1a1a}
.hm-order-instruction{color:#666;font-size:13px;margin-bottom:12px;line-height:1.5;background:#fff8f0;padding:10px 12px;border-radius:8px;border-left:3px solid #c0a080}
.hm-order-empty{padding:14px;background:#fcfcfc;border:1px dashed #ccc;border-radius:8px;color:#999;font-size:13px;text-align:center;line-height:1.5}
.hm-warn-row{padding:12px 14px;background:#fff4e5;border:1px dashed #ff9800;border-radius:8px;color:#b26a00;font-size:13px;line-height:1.5;margin-bottom:10px}
.hm-group-head{margin:14px 0 2px;padding:6px 10px;background:#f5f0ea;border-radius:6px;display:flex;justify-content:space-between;font-size:13px;font-weight:600;color:#1a1a1a}
.hm-sheet-name-label{font-size:13px;color:#666;display:block;margin-bottom:4px}
.hm-sheet-name-input{width:100%;padding:9px 12px;border:1px solid #ccc;border-radius:8px;font-size:14px;box-sizing:border-box;font-family:'Tilda Sans',sans-serif;color:#1a1a1a;margin-bottom:10px}
.hm-order-item{margin:10px 0;padding:12px;background:#fcfcfc;border-radius:10px;display:flex;align-items:center;gap:12px;border-left:3px solid #c0a080}
.hm-order-item.outofstock{opacity:.6;border-left-color:#999}
.hm-order-item-frame-img{flex-shrink:0;width:48px;height:48px;border-radius:6px;object-fit:cover;border:1px solid #e0e0e0;background:#fff}
.hm-order-item-info{flex:1;text-align:left;min-width:0}
.hm-order-item-name{font-weight:600;color:#1a1a1a;font-size:14px}
.hm-order-item-frame{color:#666;font-size:12px;margin-top:2px}
.hm-order-item-price{color:#4caf50;font-weight:600;font-size:14px;margin-top:2px}
.hm-order-item-price.na{color:#999}
.hm-order-item-status{font-size:12px;color:#999;margin-top:3px}
.hm-order-item-status.ok{color:#4caf50;font-weight:600}
.hm-order-item-status.fail{color:#ff9800;font-weight:600}
.hm-manual-btn{padding:7px 12px;background:#c0a080;color:#fff;border:none;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;font-family:'Tilda Sans',sans-serif;display:none;flex-shrink:0}
.hm-order-total{margin-top:14px;padding-top:12px;border-top:1px solid #eee;display:flex;justify-content:space-between;align-items:center;font-size:15px}
.hm-order-total strong{color:#1a1a1a;font-size:22px}
.hm-savings{display:none;margin-top:8px;padding:8px 12px;background:#e8f5e9;border-radius:8px;color:#2e7d32;font-size:13px;font-weight:600}
.hm-savings.show{display:block}
.hm-order-auto{width:100%;padding:14px;background:#4caf50;color:#fff;border:none;border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;transition:.3s;font-family:'Tilda Sans',sans-serif}
.hm-order-auto:hover{background:#45a049}
.hm-order-auto:disabled{background:#ccc;cursor:not-allowed}
.hm-order-close{width:100%;padding:14px;background:#1a1a1a;color:#fff;border:none;border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;transition:.3s;font-family:'Tilda Sans',sans-serif}
.hm-order-close:hover{background:#333}
.btn-mode{padding:12px 24px;border:1px solid #c0a080;border-radius:8px;cursor:pointer;font-size:14px;background:#fff;color:#c0a080;transition:.3s;font-family:'Tilda Sans',sans-serif}
.btn-mode:hover{background:#fff8f0}
.btn-mode.active{background:#c0a080;color:#fff}
.hm-calc-right .btn-mode{width:100%;box-sizing:border-box}
.selected-count{font-size:13px;color:#666;font-weight:400;margin-bottom:8px}
.selected-count strong{color:#4caf50;font-weight:600}
.hm-mobile-bar{display:none;position:fixed;bottom:0;left:0;right:0;z-index:99998;background:#fff;box-shadow:0 -4px 20px rgba(0,0,0,.15);padding:10px 16px;align-items:center;justify-content:space-between;gap:12px}
.hm-mobile-bar.show{display:flex}
.hm-mobile-bar-info{display:flex;flex-direction:column}
.hm-mobile-bar-info strong{font-size:17px;color:#1a1a1a}
.hm-mobile-bar-info span{font-size:12px;color:#666}
.hm-mobile-bar button{padding:12px 20px;background:#c0a080;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;font-family:'Tilda Sans',sans-serif}
.right-column{flex:1;display:flex;flex-direction:column;align-items:center;gap:15px}
.controls-top{display:none;flex-direction:column;gap:10px;width:100%;max-width:400px}
.controls-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.zoom-container{flex:1;display:flex;align-items:center;gap:5px;background:#f9f9f9;padding:8px 12px;border-radius:8px;font-size:13px}
.zoom-container input[type=range]{flex:1;cursor:pointer}
.zoom-step{width:26px;height:26px;border-radius:6px;border:1px solid #ccc;background:#fff;color:#1a1a1a;font-size:16px;line-height:1;cursor:pointer;flex-shrink:0;padding:0;font-family:'Tilda Sans',sans-serif}
.zoom-step:hover{background:#eee}
.zoom-input-wrapper{display:flex;align-items:center;gap:2px;background:#fff;border:1px solid #ccc;border-radius:4px;padding:2px 5px}
.zoom-input-wrapper input{width:44px;border:none;text-align:right;font-size:13px;font-weight:bold;color:#1a1a1a;outline:none}
.reset-btn{background:#fff;border:1px solid #ccc;color:#666;padding:6px 10px;border-radius:6px;cursor:pointer;font-size:12px;transition:.3s}
.reset-btn:hover{background:#eee;color:#1a1a1a}
.rotate-container{display:flex;align-items:center;gap:5px;background:#f9f9f9;padding:6px 10px;border-radius:8px;font-size:12px;color:#666}
.rotate-btn{background:#fff;border:1px solid #ddd;color:#1a1a1a;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:16px;display:flex;align-items:center;justify-content:center;transition:.3s;padding:0}
.rotate-btn:hover{background:#e0e0e0}
.preview-wrapper{display:flex;justify-content:center;align-items:center;width:100%;height:400px}
.rotation-container{transition:transform .4s cubic-bezier(.4,0,.2,1);transform-origin:center center;width:400px;height:400px;position:relative}
.preview-area{position:relative;width:100%;height:100%;cursor:grab;touch-action:none}
.preview-area:active{cursor:grabbing}
.preview-area.hm-dragover{outline:3px dashed #c0a080;outline-offset:-8px;background:#fff8f0}
.photo-layer{position:absolute;z-index:1;overflow:hidden;background-color:#f0f0f0;border-radius:4px;display:flex;justify-content:center;align-items:center}
.placeholder-text{position:absolute;color:#999;font-size:16px;font-weight:300;cursor:pointer;z-index:5;transition:opacity .3s;text-align:center;padding:8px 16px;border:1px dashed #ccc;border-radius:8px;background-color:rgba(255,255,255,.8)}
.placeholder-text:hover{color:#1a1a1a;border-color:#999;background-color:#fff}
.user-photo{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) scale(1);pointer-events:none;min-width:0;min-height:0;max-width:none;max-height:none;transition:transform .05s ease-out;z-index:1;display:none}
.frame-bg{width:100%;height:100%;position:absolute;top:0;left:0;z-index:2;pointer-events:none;object-fit:contain}
.mode-hint{font-size:12px;color:#999;text-align:center;margin:0}
.action-buttons{width:100%;max-width:400px;display:none;flex-direction:column;gap:10px}
.btn-primary,.btn-secondary{padding:12px 24px;border:none;border-radius:8px;cursor:pointer;font-size:15px;transition:.3s;text-align:center;width:100%;box-sizing:border-box;font-family:'Tilda Sans',sans-serif}
.btn-primary{background-color:#c0a080;color:#fff}
.btn-primary:hover{background-color:#a88a6d}
.btn-save-select{background-color:#4caf50;color:#fff}
.btn-save-select:hover{background-color:#45a049}
.btn-secondary{background-color:#1a1a1a;color:#fff}
.btn-secondary:hover{background-color:#333}
.hm-file-input{display:none}
.hm-lightbox{display:none;position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:99999;justify-content:center;align-items:center;padding:20px}
.hm-lightbox.open{display:flex}
.lb-content{background:#fff;border-radius:15px;padding:20px;max-width:620px;width:100%;display:flex;flex-direction:column;align-items:center;gap:15px;position:relative}
.lb-content img{max-width:100%;max-height:60vh;border-radius:8px;box-shadow:0 5px 20px rgba(0,0,0,.15)}
.lb-buttons{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.lb-buttons button{width:auto;font-family:'Tilda Sans',sans-serif}
.lb-close{position:absolute;top:10px;right:15px;background:none;border:none;font-size:26px;cursor:pointer;color:#999}
.hm-product-popup{display:none;position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:9999999;justify-content:center;align-items:center;padding:20px}
.hm-product-popup.open{display:flex}
.hm-product-popup-content{background:#fff;border-radius:15px;width:90%;max-width:900px;height:85vh;position:relative;overflow:hidden;display:flex;flex-direction:column}
.hm-product-popup-header{padding:15px 20px;background:#f9f9f9;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center}
.hm-product-popup-title{font-weight:600;color:#1a1a1a;font-size:16px}
.hm-product-popup-close{background:none;border:none;font-size:24px;cursor:pointer;color:#999;padding:0;width:30px;height:30px;display:flex;align-items:center;justify-content:center}
.hm-product-popup-close:hover{color:#1a1a1a}
.hm-product-popup iframe{width:100%;flex:1;border:none}
.hm-product-popup-footer{padding:15px 20px;background:#f9f9f9;border-top:1px solid #eee;display:flex;justify-content:space-between;align-items:center}
.hm-product-popup-hint{font-size:13px;color:#666}
.hm-product-popup-confirm{padding:10px 20px;background:#4caf50;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;font-size:14px;font-family:'Tilda Sans',sans-serif}
.hm-product-popup-confirm:hover{background:#45a049}
.hm-sheet-preview{display:none;position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:99999999;justify-content:center;align-items:center;padding:20px}
.hm-sheet-preview.open{display:flex}
.hm-sheet-preview-content{background:#fff;border-radius:15px;padding:25px;max-width:800px;width:100%;max-height:90vh;overflow-y:auto;position:relative}
.hm-sheet-preview-content img{width:100%;border-radius:8px;border:1px solid #eee;display:block;margin-bottom:10px}
.hm-sheet-preview-content h2{margin:0 0 15px;font-size:20px;color:#1a1a1a}
.hm-order-close-btn{position:absolute;top:15px;right:20px;background:none;border:none;font-size:24px;cursor:pointer;color:#999}
.hm-toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(20px);background:#1a1a1a;color:#fff;padding:12px 22px;border-radius:30px;font-size:14px;z-index:999999999;opacity:0;pointer-events:none;transition:.3s;font-family:'Tilda Sans',sans-serif;box-shadow:0 5px 20px rgba(0,0,0,.3);max-width:90%;text-align:center}
.hm-toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
.hm-toast.success{background:#4caf50}
.hm-toast.warn{background:#ff9800}
@media(max-width:900px){.hm-calc-section{flex-direction:column}.hm-calc-right{flex:1;width:100%;position:static}}
@media(max-width:768px){.main-wrapper{flex-direction:column;padding:20px;gap:30px}.left-column{flex:1;width:100%}.right-column{width:100%}.preview-wrapper{height:300px}.rotation-container{width:300px;height:300px}.controls-top,.action-buttons{max-width:100%}.saved-list{grid-template-columns:repeat(3,1fr)}.hm-gallery-section,.hm-calc-section{padding:20px}.hm-product-popup-content{width:95%;height:90vh}.hm-widget-wrapper{padding-bottom:90px}}
`;
var HM_HTML = `
<div class="hm-widget-wrapper">
<div class="hm-steps">
<div class="hm-step"><div class="hm-step-num">1</div><div class="hm-step-text"><b>Загрузите фото</b><br>с устройства или перетащите файл прямо в окно рамки</div></div>
<div class="hm-step"><div class="hm-step-num">2</div><div class="hm-step-text"><b>Соберите макеты</b><br>выберите рамку, сохраните макеты и отметьте галочкой нужные</div></div>
<div class="hm-step"><div class="hm-step-num">3</div><div class="hm-step-text"><b>Заказ в один клик</b><br>калькулятор подберёт наборы и цены, лист с оригиналами прикрепится сам</div></div>
</div>
<div class="hm-reminder" id="reminderBanner"><span id="reminderText"></span><div class="hm-reminder-btns"><button id="reminderGo">Вернуться к заказу</button><button id="reminderClose">Скрыть</button></div></div>
<div class="hm-scale-wrap" id="scaleWrap"><div class="main-wrapper" id="mainWrapper">
<div class="left-column">
<p class="subtitle">Выберите рамку для вашего фото</p>
<div class="frames-grid" id="framesList">
<div class="frame-cell"><img src="https://static.tildacdn.com/tila6332-3861-4439-b064-613464346239/frame1.png" class="frame-thumb active" data-frame="https://static.tildacdn.com/tila6332-3861-4439-b064-613464346239/frame1.png" data-left="12" data-top="24" data-width="76" data-height="49" alt="Рамка Luxurious"><div class="frame-price" id="framePrice_AM"></div></div>
<div class="frame-cell"><img src="https://static.tildacdn.com/tila6263-6662-4139-b039-343836396263/frame2.png" class="frame-thumb" data-frame="https://static.tildacdn.com/tila6263-6662-4139-b039-343836396263/frame2.png" data-left="12" data-top="23" data-width="76" data-height="49" alt="Рамка Film"><div class="frame-price" id="framePrice_film"></div></div>
<div class="frame-cell"><img src="https://static.tildacdn.com/tila3733-6564-4864-b035-656666663666/frame3.png" class="frame-thumb" data-frame="https://static.tildacdn.com/tila3733-6564-4864-b035-656666663666/frame3.png" data-left="13" data-top="22" data-width="74" data-height="50" alt="Рамка White"><div class="frame-price" id="framePrice_white"></div></div>
<div class="frame-cell"><img src="https://static.tildacdn.com/tila6563-3336-4737-b537-636234646462/frame4.png" class="frame-thumb" data-frame="https://static.tildacdn.com/tila6563-3336-4737-b537-636234646462/frame4.png" data-left="13" data-top="24" data-width="74" data-height="42" alt="Рамка Instagram"><div class="frame-price" id="framePrice_ins"></div></div>
</div>
</div>
<div class="right-column">
<div class="controls-top" id="controlsTop">
<div class="controls-row"><div class="zoom-container"><span>Масштаб:</span><button class="zoom-step" id="zoomMinus" title="Уменьшить на 1%" aria-label="Уменьшить масштаб">−</button><input type="range" id="zoomSlider" min="5" max="2000" value="100" aria-label="Масштаб фото"><button class="zoom-step" id="zoomPlus" title="Увеличить на 1%" aria-label="Увеличить масштаб">+</button><div class="zoom-input-wrapper"><input type="number" id="zoomInput" min="5" max="2000" value="100" aria-label="Масштаб фото в процентах"><span>%</span></div></div></div>
<div class="controls-row"><div class="rotate-container"><span>Фото:</span><button class="rotate-btn" id="photoRotLeft" title="Повернуть фото" aria-label="Повернуть фото против часовой">↺</button><button class="rotate-btn" id="photoRotRight" title="Повернуть фото" aria-label="Повернуть фото по часовой">↻</button></div><div class="rotate-container"><span>Рамка:</span><button class="rotate-btn" id="frameRotLeft" title="Повернуть рамку" aria-label="Повернуть рамку против часовой">↺</button><button class="rotate-btn" id="frameRotRight" title="Повернуть рамку" aria-label="Повернуть рамку по часовой">↻</button></div><button class="reset-btn" id="resetBtn">Сброс</button></div>
</div>
<div class="preview-wrapper"><div class="rotation-container" id="rotationContainer"><div class="preview-area" id="previewArea"><div class="photo-layer" id="photoLayer"><label for="photoInput" class="placeholder-text" id="placeholderText">Ваше фото<br>(или перетащите файл сюда)</label><img src="" id="userPhoto" class="user-photo" alt=""></div><img src="https://static.tildacdn.com/tila6332-3861-4439-b064-613464346239/frame1.png" id="frameBg" class="frame-bg" alt="Frame"></div></div></div>
<p class="mode-hint">Тяните фото — чтобы выбрать участок в рамке. Колесо / слайдер / кнопки «−» «+» — масштаб.</p>
<div class="action-buttons" id="actionButtons"><button class="btn-primary btn-save-select" id="saveSelectBtn">💾 Сохранить и добавить в заказ</button><button class="btn-primary" id="saveBtn">Сохранить в галерею</button><label for="photoInput" class="btn-secondary">Выбрать другое фото</label></div>
<input type="file" id="photoInput" class="hm-file-input" accept="image/*">
</div>
</div></div>
<div class="hm-fullwidth">
<div class="hm-gallery-section always" id="savedGallery">
<div class="gallery-header"><h3>Ваши макеты:</h3>
<div class="hm-gallery-tools" id="galleryTools">
<button type="button" class="filter-btn" id="selectAllBtn">✓ Выбрать все</button>
<button type="button" class="filter-btn" id="deselectAllBtn">Снять все</button>
<button type="button" class="filter-btn" id="filterBtn" aria-pressed="false">♥ Только избранные</button>
<button type="button" class="filter-btn" id="exportBtn" title="Скачать все макеты одним JSON-файлом">⬇ Бэкап</button>
<button type="button" class="filter-btn" id="importBtn" title="Восстановить макеты из файла бэкапа">⬆ Восстановить</button>
<button type="button" class="filter-btn" id="clearAllBtn">🗑 Очистить</button>
</div></div>
<div class="saved-list" id="savedList"></div>
<p class="mode-hint" style="text-align:left">Перетаскивайте макеты для смены порядка. Отметьте галочкой те, что идут в заказ — калькулятор ниже посчитает сам. Клик или Enter — просмотр.</p>
<input type="file" id="importInput" accept=".json,application/json" style="display:none">
</div>
<div class="hm-calc-section" id="orderSection">
<div class="hm-calc-left">
<h2 class="hm-order-title">🧮 Калькулятор заказа</h2>
<div class="selected-count" id="selectedCount">Выбрано макетов: <strong>0</strong></div>
<div class="hm-order-instruction">Отмечайте макеты галочкой в галерее выше — товары с нужными рамками и актуальными ценами появятся здесь автоматически. Скрытые в каталоге варианты помечаются «нет в наличии» и не добавляются.</div>
<label class="hm-sheet-name-label" for="sheetNameInput">Название листа (имя PDF-файла в заказе):</label>
<input type="text" id="sheetNameInput" class="hm-sheet-name-input" placeholder="Например: Заказ Ивановой, 5 слайдов">
<div id="orderItemsList"></div>
<div class="hm-order-total"><span>Итого:</span><strong id="orderTotalPrice">0 ₽</strong></div>
<div class="hm-savings" id="savingsNote"></div>
</div>
<div class="hm-calc-right">
<button class="hm-order-auto" id="autoAddBtn">Добавить слайды в корзину</button>
<button class="btn-mode" id="previewSheetBtn">👁 Предпросмотр PDF-листа</button>
<button class="hm-order-close" id="orderModalDone">Открыть корзину и прикрепить лист</button>
<button class="btn-mode" id="refreshPricesBtn">🔄 Обновить цены из каталога</button>
</div>
</div>
</div>
</div>
<div class="hm-mobile-bar" id="mobileBar"><div class="hm-mobile-bar-info"><strong id="mobileBarTotal">0 ₽</strong><span id="mobileBarCount">Выбрано макетов: 0</span></div><button id="mobileBarBtn">К оформлению</button></div>
<div class="hm-sheet-preview" id="sheetPreview"><div class="hm-sheet-preview-content"><button class="hm-order-close-btn" id="sheetPreviewClose">×</button><h2>📄 PDF-лист: сводка заказа + макеты с оригиналами</h2><div id="sheetPreviewPages"></div><p class="mode-hint">Первая страница — сводка заказа, далее по одной странице на каждый слайд.</p></div></div>
<div class="hm-product-popup" id="productPopup"><div class="hm-product-popup-content"><div class="hm-product-popup-header"><div class="hm-product-popup-title" id="productPopupTitle">Товар</div><button class="hm-product-popup-close" id="productPopupClose">×</button></div><iframe id="productIframe" src="" title="Страница товара"></iframe><div class="hm-product-popup-footer"><div class="hm-product-popup-hint">Выберите рамку и нажмите «В корзину» на странице товара</div><button class="hm-product-popup-confirm" id="productPopupConfirm">✓ Готово, добавлено</button></div></div></div>
<div class="hm-lightbox" id="lightbox"><div class="lb-content"><button class="lb-close" id="lbClose">×</button><img id="lbImage" src="" alt="Просмотр макета"><div class="lb-buttons"><button class="btn-primary" id="lbDownload">⬇ Скачать</button><button class="btn-secondary" id="lbEdit">✏ Открыть в редакторе</button><button class="btn-mode" id="lbHeart">♡ В избранное</button></div></div></div>
`;

function boot() {
  var mount = document.getElementById('hmWidgetMount');
  if (!mount) { console.error('HM: не найден #hmWidgetMount'); return; }
  mount.outerHTML = '<style>' + HM_CSS + '</style>' + HM_HTML;
  MAIN();
}

function MAIN() {
    window.hmVersion = '1.2';

    const CONFIG = {
        storeMaxW: 1600, thumbSize: 150, designW: 1000,
        maxScale: 1.5, minScale: 0.55,
        priceTTL: 60 * 60 * 1000,
        sheet: { W: 1190, H: 1684, mock: 480 },
        pdfQuality: { normal: 0.82, big: 0.65, huge: 0.5, bigAt: 25, hugeAt: 40 },
        frames: {
            AM:   { name: 'LUXURIOS',  variant: 'LUXURIOS',  slug: 'am',    img: 'https://static.tildacdn.com/tila6332-3861-4439-b064-613464346239/frame1.png', file: 'frame1' },
            film: { name: 'FILM',      variant: 'FILM',      slug: 'film',  img: 'https://static.tildacdn.com/tila6263-6662-4139-b039-343836396263/frame2.png', file: 'frame2' },
            white:{ name: 'WHITE',     variant: 'WHITE',     slug: 'white', img: 'https://static.tildacdn.com/tila3733-6564-4864-b035-656666663666/frame3.png', file: 'frame3' },
            ins:  { name: 'INS-STYLE', variant: 'Ins Stile', slug: 'ins',   img: 'https://static.tildacdn.com/tila6563-3336-4737-b537-636234646462/frame4.png', file: 'frame4' }
        },
        products: {
            1: { name: '1 слайд', url: 'https://happy-moments-gifts.tilda.ws/slides/tproduct/812488086143-1-slaid' },
            3: { name: 'Три счастливых момента', url: 'https://happy-moments-gifts.tilda.ws/slides/tproduct/584940897953-tri-schastlivih-momenta' },
            5: { name: 'История любви', url: 'https://happy-moments-gifts.tilda.ws/slides/tproduct/618651871033-istoriya-lyubvi' }
        }
    };
    const frameNames = {}, frameVariantLabels = {}, frameSlugs = {}, frameImages = {};
    Object.keys(CONFIG.frames).forEach(k => { frameNames[k] = CONFIG.frames[k].name; frameVariantLabels[k] = CONFIG.frames[k].variant; frameSlugs[k] = CONFIG.frames[k].slug; frameImages[k] = CONFIG.frames[k].img; });
    const productUrls = {}, productNames = {};
    Object.keys(CONFIG.products).forEach(k => { productUrls[k] = CONFIG.products[k].url; productNames[k] = CONFIG.products[k].name; });

    let isDragging = false, startX, startY;
    let currentX = 0, currentY = 0, scalePercent = 100;
    let photoRotation = 0, frameRotation = 0;
    let win = { left: 12, top: 24, width: 76, height: 49 };
    let showFavoritesOnly = false;
    let currentLightboxDesign = null;
    let cachedSheetFile = null;
    let currentAttachBase = 'happy-moments-list';
    let autoScale = 1;
    let designsStore = [];
    const priceCache = {};
    const priceFails = {};

    const $ = id => document.getElementById(id);
    const scaleWrap = $('scaleWrap'), mainWrapper = $('mainWrapper');
    const previewArea = $('previewArea'), userPhoto = $('userPhoto');
    const placeholderText = $('placeholderText'), photoLayer = $('photoLayer');
    const zoomSlider = $('zoomSlider'), zoomInput = $('zoomInput');
    const rotationContainer = $('rotationContainer');
    const savedGallery = $('savedGallery'), savedList = $('savedList');
    const selectedCountEl = $('selectedCount'), sheetNameInput = $('sheetNameInput');
    const savingsNote = $('savingsNote');
    const mobileBar = $('mobileBar'), mobileBarTotal = $('mobileBarTotal'), mobileBarCount = $('mobileBarCount');
    let currentFrameSrc = CONFIG.frames.AM.img;

    function track(name, payload) {
        try {
            if (window.dataLayer) window.dataLayer.push(Object.assign({ event: 'hm_' + name }, payload || {}));
            if (window.ga) window.ga('send', 'event', 'HappyMoments', name);
            if (window.ym && window.hmYaCounterId) window.ym(window.hmYaCounterId, 'reachGoal', 'hm_' + name);
        } catch (e) {}
        console.log('HM track:', name, payload || '');
    }

    function dbOpen() {
        return new Promise((res, rej) => {
            if (!window.indexedDB) return rej(new Error('no idb'));
            const rq = indexedDB.open('happyMomentsDB', 1);
            rq.onupgradeneeded = e => { const db = e.target.result; if (!db.objectStoreNames.contains('designs')) db.createObjectStore('designs', { keyPath: 'id' }); };
            rq.onsuccess = () => res(rq.result);
            rq.onerror = () => rej(rq.error);
        });
    }
    async function dbGetAll() {
        const db = await dbOpen();
        return new Promise(res => { const rq = db.transaction('designs', 'readonly').objectStore('designs').getAll(); rq.onsuccess = () => res(rq.result || []); rq.onerror = () => res([]); });
    }
    async function dbPutAll(list) {
        const db = await dbOpen();
        return new Promise((res, rej) => { const tx = db.transaction('designs', 'readwrite'); const st = tx.objectStore('designs'); st.clear(); list.forEach(d => st.put(d)); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    }
    function persistStore() { dbPutAll(designsStore).catch(() => { try { localStorage.setItem('happyMomentsDesigns', JSON.stringify(designsStore)); } catch (e) {} }); }
    async function initStore() {
        try {
            const list = await dbGetAll();
            if (list && list.length) designsStore = list.sort((a, b) => a.id - b.id);
            else {
                const legacy = JSON.parse(localStorage.getItem('happyMomentsDesigns') || 'null');
                if (legacy && legacy.length) { designsStore = legacy; try { await dbPutAll(designsStore); localStorage.removeItem('happyMomentsDesigns'); } catch (e) {} }
            }
        } catch (e) { try { designsStore = JSON.parse(localStorage.getItem('happyMomentsDesigns') || '[]'); } catch (e2) { designsStore = []; } }
    }

    function selectedValidDesigns() { return designsStore.filter(d => d.selected && getFrameKey(d.frame)); }
    function selectedBrokenDesigns() { return designsStore.filter(d => d.selected && !getFrameKey(d.frame)); }

    function exportBackup() {
        try {
            const data = { app: 'happy-moments-widget', version: window.hmVersion, exportedAt: new Date().toISOString(), designs: designsStore };
            const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'happy-moments-backup-' + new Date().toISOString().slice(0, 10) + '.json';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 5000);
            showToast('✓ Резервная копия скачана (' + designsStore.length + ' макетов)', 'success');
            track('backup_export', { count: designsStore.length });
        } catch (e) { alert('Не удалось создать резервную копию.'); }
    }
    function importBackup(file) {
        const reader = new FileReader();
        reader.onload = ev => {
            try {
                const json = JSON.parse(ev.target.result);
                const arr = Array.isArray(json) ? json : (json.designs || []);
                if (!Array.isArray(arr) || !arr.length) { alert('В файле нет макетов.'); return; }
                const ids = new Set(designsStore.map(d => d.id));
                let added = 0;
                arr.forEach(d => { if (d && d.id && d.image && d.frame && !ids.has(d.id)) { designsStore.push(d); added++; } });
                designsStore.sort((a, b) => a.id - b.id);
                persistStore(); renderSavedDesigns();
                showToast('✓ Восстановлено макетов: ' + added, 'success');
                track('backup_import', { added: added });
            } catch (e) { alert('Файл повреждён или не является резервной копией макетов.'); }
        };
        reader.readAsText(file);
    }

    (function loadPriceCache() {
        try {
            const raw = JSON.parse(localStorage.getItem('hmPriceCache') || '{}');
            const now = Date.now();
            Object.keys(raw).forEach(k => { if (raw[k] && typeof raw[k].price === 'number' && now - raw[k].ts < CONFIG.priceTTL) priceCache[k] = raw[k].price; });
        } catch (e) {}
    })();
    function savePriceCache(key, price) {
        priceCache[key] = price;
        try { const raw = JSON.parse(localStorage.getItem('hmPriceCache') || '{}'); raw[key] = { price: price, ts: Date.now() }; localStorage.setItem('hmPriceCache', JSON.stringify(raw)); } catch (e) {}
    }
    function refreshFramePrices() {
        Object.keys(CONFIG.frames).forEach(k => {
            const el = $('framePrice_' + k);
            if (!el) return;
            const prices = [1, 3, 5].map(s => priceCache[s + '_' + k]).filter(p => typeof p === 'number' && p > 0);
            el.textContent = prices.length ? 'от ' + Math.min.apply(null, prices) + ' ₽' : '';
        });
    }

    function applyAutoScale() {
        const vw = window.innerWidth;
        if (vw < 768) { autoScale = 1; scaleWrap.style.transform = 'none'; scaleWrap.style.height = 'auto'; return; }
        const avail = scaleWrap.parentElement.clientWidth - 40;
        let s = avail / CONFIG.designW;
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
    let scaleResizeTimer = null;
    window.addEventListener('resize', () => { clearTimeout(scaleResizeTimer); scaleResizeTimer = setTimeout(applyAutoScale, 150); });
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => syncScaleHeight()).observe(mainWrapper);

    let hideDepth = 0;
    function pushHide() {
        hideDepth++;
        if (!document.getElementById('hmAutoHideStyle')) {
            const st = document.createElement('style');
            st.id = 'hmAutoHideStyle';
            st.textContent = '.t-popup, [class*="prod-popup"], [class*="cart-popup"], [class*="popup_show"] { top: -10000px !important; left: -10000px !important; opacity: 0 !important; pointer-events: none !important; }';
            document.head.appendChild(st);
        }
    }
    function popHide() {
        hideDepth = Math.max(0, hideDepth - 1);
        if (hideDepth === 0) { const st = document.getElementById('hmAutoHideStyle'); if (st) st.remove(); }
    }
    let autoChain = Promise.resolve();
    function runExclusive(task) { const p = autoChain.then(task, task); autoChain = p.catch(() => {}); return p; }

    function getFrameKey(src) {
        if (!src) return null;
        const s = String(src).toLowerCase();
        for (const k of Object.keys(CONFIG.frames)) if (s.includes(CONFIG.frames[k].file)) return k;
        return null;
    }
    function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
    function isElVisible(el) {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return false;
        const cs = getComputedStyle(el);
        return cs.display !== 'none' && cs.visibility !== 'hidden';
    }

    function applyWindow(w) { win = w; photoLayer.style.left = w.left + '%'; photoLayer.style.top = w.top + '%'; photoLayer.style.width = w.width + '%'; photoLayer.style.height = w.height + '%'; }
    applyWindow(win);
    function updatePhotoTransform() {
        const s = scalePercent / 100;
        userPhoto.style.transition = isDragging ? 'none' : 'transform 0.05s ease-out';
        userPhoto.style.transform = 'translate(calc(-50% + ' + currentX + 'px), calc(-50% + ' + currentY + 'px)) scale(' + s + ') rotate(' + photoRotation + 'deg)';
    }
    function updateFrameTransform() { rotationContainer.style.transform = 'rotate(' + frameRotation + 'deg)'; }

    document.querySelectorAll('.frame-thumb').forEach(thumb => {
        thumb.addEventListener('click', function () {
            document.querySelectorAll('.frame-thumb').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            currentFrameSrc = this.getAttribute('data-frame');
            $('frameBg').src = currentFrameSrc;
            applyWindow({ left: +this.getAttribute('data-left'), top: +this.getAttribute('data-top'), width: +this.getAttribute('data-width'), height: +this.getAttribute('data-height') });
        });
    });

    let photoInput = $('photoInput');
    if (!photoInput) { photoInput = document.createElement('input'); photoInput.type = 'file'; photoInput.id = 'photoInput'; photoInput.className = 'hm-file-input'; photoInput.accept = 'image/*'; document.body.appendChild(photoInput); }

    function loadPhotoFile(file) {
        if (!file) return;
        if (!file.type || file.type.indexOf('image/') !== 0) { alert('Можно загрузить только файл изображения (JPG, PNG и т.п.).'); return; }
        const reader = new FileReader();
        reader.onload = ev => {
            const img = new Image();
            img.onload = () => {
                userPhoto.src = img.src;
                userPhoto.style.display = 'block';
                placeholderText.style.opacity = '0'; placeholderText.style.pointerEvents = 'none';
                $('controlsTop').style.display = 'flex'; $('actionButtons').style.display = 'flex';
                const containerPx = rotationContainer.offsetWidth || 400;
                const winW = win.width / 100 * containerPx, winH = win.height / 100 * containerPx;
                let cover = Math.max(winW / img.naturalWidth, winH / img.naturalHeight) * 100;
                cover = Math.min(2000, Math.max(5, Math.round(cover)));
                currentX = 0; currentY = 0; photoRotation = 0; frameRotation = 0;
                setZoom(cover);
                updateFrameTransform(); updatePhotoTransform();
                showToast('✓ Фото загружено в конструктор', 'success');
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    }
    photoInput.addEventListener('change', e => loadPhotoFile(e.target.files[0]));
    previewArea.addEventListener('dragenter', e => { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') !== -1) { e.preventDefault(); previewArea.classList.add('hm-dragover'); } });
    previewArea.addEventListener('dragover', e => { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') !== -1) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; previewArea.classList.add('hm-dragover'); } });
    previewArea.addEventListener('dragleave', () => previewArea.classList.remove('hm-dragover'));
    previewArea.addEventListener('drop', e => { previewArea.classList.remove('hm-dragover'); if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); e.stopPropagation(); loadPhotoFile(e.dataTransfer.files[0]); } });

    function setZoom(v) {
        if (isNaN(v)) v = scalePercent;
        v = Math.max(5, Math.min(2000, Math.round(v)));
        scalePercent = v; zoomSlider.value = v; zoomInput.value = v;
        updatePhotoTransform();
    }
    $('zoomMinus').addEventListener('click', () => setZoom(scalePercent - 1));
    $('zoomPlus').addEventListener('click', () => setZoom(scalePercent + 1));
    $('resetBtn').addEventListener('click', () => { currentX = 0; currentY = 0; photoRotation = 0; frameRotation = 0; setZoom(scalePercent); updateFrameTransform(); updatePhotoTransform(); });
    $('photoRotLeft').addEventListener('click', () => { photoRotation -= 90; updatePhotoTransform(); });
    $('photoRotRight').addEventListener('click', () => { photoRotation += 90; updatePhotoTransform(); });
    $('frameRotLeft').addEventListener('click', () => { frameRotation -= 90; updateFrameTransform(); });
    $('frameRotRight').addEventListener('click', () => { frameRotation += 90; updateFrameTransform(); });

    previewArea.addEventListener('mousedown', startDrag);
    previewArea.addEventListener('touchstart', startDrag, { passive: true });
    window.addEventListener('mousemove', drag);
    window.addEventListener('touchmove', drag, { passive: false });
    window.addEventListener('mouseup', endDrag);
    window.addEventListener('touchend', endDrag);
    function startDrag(e) {
        if (userPhoto.style.display === 'none' || e.target === placeholderText) return;
        isDragging = true;
        const cx = e.touches ? e.touches[0].clientX : e.clientX, cy = e.touches ? e.touches[0].clientY : e.clientY;
        startX = cx - currentX * autoScale; startY = cy - currentY * autoScale;
        previewArea.style.cursor = 'grabbing'; userPhoto.style.transition = 'none';
    }
    function drag(e) {
        if (!isDragging) return;
        e.preventDefault();
        const cx = e.touches ? e.touches[0].clientX : e.clientX, cy = e.touches ? e.touches[0].clientY : e.clientY;
        currentX = (cx - startX) / autoScale; currentY = (cy - startY) / autoScale;
        updatePhotoTransform();
    }
    function endDrag() { if (!isDragging) return; isDragging = false; previewArea.style.cursor = 'grab'; userPhoto.style.transition = 'transform 0.05s ease-out'; }

    zoomSlider.addEventListener('input', e => setZoom(parseInt(e.target.value)));
    zoomInput.addEventListener('change', e => setZoom(parseInt(e.target.value)));
    previewArea.addEventListener('wheel', e => {
        if (userPhoto.style.display === 'none') return;
        e.preventDefault();
        setZoom(scalePercent + (e.deltaY < 0 ? 5 : -5));
    }, { passive: false });

    function loadImage(src) { return new Promise((res, rej) => { const i = new Image(); i.crossOrigin = 'Anonymous'; i.onload = () => res(i); i.onerror = () => rej(new Error('Ошибка: ' + src)); i.src = src; }); }
    function compressImageToDataURL(imgSrc, maxWidth, quality) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                const c = document.createElement('canvas');
                let w = img.width, h = img.height;
                if (w > maxWidth) { h = Math.round(h * maxWidth / w); w = maxWidth; }
                c.width = w; c.height = h;
                c.getContext('2d').drawImage(img, 0, 0, w, h);
                resolve(c.toDataURL('image/jpeg', quality));
            };
            img.onerror = reject;
            img.src = imgSrc;
        });
    }

    async function renderFinal(size, d) {
        const canvas = document.createElement('canvas');
        canvas.width = size; canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, size, size);
        const frameImg = await loadImage(d.frame);
        const photoImg = await loadImage(d.image);
        const w = d.win || win;
        const containerPx = d.containerPx || rotationContainer.offsetWidth || 400;
        const ratio = size / containerPx;
        ctx.save();
        ctx.translate(size / 2, size / 2); ctx.rotate(d.frameRotation * Math.PI / 180); ctx.translate(-size / 2, -size / 2);
        const winX = w.left / 100 * size, winY = w.top / 100 * size, winW = w.width / 100 * size, winH = w.height / 100 * size;
        ctx.beginPath(); ctx.rect(winX, winY, winW, winH); ctx.clip();
        ctx.save();
        ctx.translate(winX + winW / 2 + d.x * ratio, winY + winH / 2 + d.y * ratio);
        ctx.rotate(d.photoRotation * Math.PI / 180);
        const s = d.scale / 100 * ratio;
        ctx.drawImage(photoImg, -photoImg.width * s / 2, -photoImg.height * s / 2, photoImg.width * s, photoImg.height * s);
        ctx.restore();
        ctx.restore();
        ctx.save();
        ctx.translate(size / 2, size / 2); ctx.rotate(d.frameRotation * Math.PI / 180);
        ctx.drawImage(frameImg, -size / 2, -size / 2, size, size);
        ctx.restore();
        return canvas;
    }

    async function renderSheetPage(d, idx, total, sheetName) {
        const W = CONFIG.sheet.W, H = CONFIG.sheet.H;
        const canvas = document.createElement('canvas');
        canvas.width = W; canvas.height = H;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#1a1a1a'; ctx.font = '600 42px "Tilda Sans", Arial, sans-serif';
        ctx.fillText(sheetName, 60, 82);
        ctx.fillStyle = '#666'; ctx.font = '26px "Tilda Sans", Arial, sans-serif';
        ctx.fillText('Страница ' + (idx + 2) + ' из ' + (total + 1) + '  •  ' + new Date().toLocaleDateString('ru-RU'), 60, 122);
        ctx.strokeStyle = '#e0e0e0'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(60, 150); ctx.lineTo(W - 60, 150); ctx.stroke();
        const frameName = frameNames[getFrameKey(d.frame)] || '—';
        ctx.fillStyle = '#1a1a1a'; ctx.font = '600 36px "Tilda Sans", Arial, sans-serif';
        ctx.fillText('Макет № ' + (idx + 1) + '  —  рамка ' + frameName, 60, 210);
        const mockS = CONFIG.sheet.mock;
        const mock = await renderFinal(mockS, d);
        ctx.drawImage(mock, 60, 240, mockS, mockS);
        ctx.strokeStyle = '#e0e0e0'; ctx.strokeRect(61, 241, mockS - 2, mockS - 2);
        ctx.fillStyle = '#999'; ctx.font = '24px "Tilda Sans", Arial, sans-serif';
        ctx.fillText('макет слайда (1/4 листа)', 60 + mockS + 40, 300);
        ctx.fillStyle = '#666'; ctx.font = '32px "Tilda Sans", Arial, sans-serif';
        ctx.fillText('Оригинал для печати:', 60, 790);
        const img = await loadImage(d.image);
        const ax = 60, ay = 820, aw = W - 120, ah = 800;
        ctx.strokeStyle = '#eeeeee'; ctx.strokeRect(ax, ay, aw, ah);
        const sc = Math.min(aw / img.width, ah / img.height);
        ctx.drawImage(img, ax + (aw - img.width * sc) / 2, ay + (ah - img.height * sc) / 2, img.width * sc, img.height * sc);
        ctx.fillStyle = '#999'; ctx.font = '22px "Tilda Sans", Arial, sans-serif';
        ctx.fillText('Happy Moments • макет и оригинал для печати на плёнке', 60, 1664);
        return canvas;
    }

    async function renderCoverPage(products, total, sheetName, savings) {
        const W = CONFIG.sheet.W, H = CONFIG.sheet.H;
        const canvas = document.createElement('canvas');
        canvas.width = W; canvas.height = H;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#1a1a1a'; ctx.font = '600 52px "Tilda Sans", Arial, sans-serif';
        ctx.fillText(sheetName, 60, 110);
        ctx.fillStyle = '#666'; ctx.font = '28px "Tilda Sans", Arial, sans-serif';
        ctx.fillText('Сводка заказа • ' + new Date().toLocaleDateString('ru-RU'), 60, 155);
        ctx.strokeStyle = '#e0e0e0'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(60, 190); ctx.lineTo(W - 60, 190); ctx.stroke();
        let y = 270;
        ctx.fillStyle = '#1a1a1a'; ctx.font = '600 36px "Tilda Sans", Arial, sans-serif';
        ctx.fillText('Состав заказа:', 60, y); y += 60;
        ctx.font = '32px "Tilda Sans", Arial, sans-serif';
        products.forEach((p, i) => {
            ctx.fillStyle = '#1a1a1a';
            ctx.fillText((i + 1) + '. ' + productNames[p.size] + '  —  рамка ' + p.frame + '  —  ' + (p.priceKnown ? p.price + ' ₽' : 'цена уточняется'), 80, y);
            y += 52;
        });
        y += 20;
        ctx.strokeStyle = '#e0e0e0';
        ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(W - 60, y); ctx.stroke();
        y += 70;
        ctx.font = '600 44px "Tilda Sans", Arial, sans-serif';
        ctx.fillStyle = '#1a1a1a';
        ctx.fillText('Итого: ' + total + ' ₽', 60, y);
        if (savings > 0) { y += 55; ctx.fillStyle = '#2e7d32'; ctx.font = '600 32px "Tilda Sans", Arial, sans-serif'; ctx.fillText('Экономия за счёт наборов: ' + savings + ' ₽', 60, y); }
        y += 80;
        ctx.fillStyle = '#666'; ctx.font = '26px "Tilda Sans", Arial, sans-serif';
        ctx.fillText('На следующих страницах — макеты и оригиналы фото,', 60, y);
        ctx.fillText('по одному слайду на страницу, в порядке галереи.', 60, y + 40);
        return canvas;
    }

    function jpegDataUrlToBytes(dataUrl) {
        const bin = atob(dataUrl.split(',')[1]);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return bytes;
    }
    function buildPdf(pages) {
        const enc = new TextEncoder();
        const parts = []; let pos = 0; const offsets = {};
        const write = d => { const b = (typeof d === 'string') ? enc.encode(d) : d; parts.push(b); pos += b.length; };
        const obj = n => { offsets[n] = pos; write(n + ' 0 obj\n'); };
        const end = () => write('endobj\n');
        write('%PDF-1.4\n');
        const n = pages.length;
        const pageObj = [], contObj = [], imgObj = [];
        for (let i = 0; i < n; i++) { pageObj.push(3 + i * 3); contObj.push(4 + i * 3); imgObj.push(5 + i * 3); }
        const totalObjs = 2 + 3 * n;
        obj(1); write('<< /Type /Catalog /Pages 2 0 R >>\n'); end();
        obj(2); write('<< /Type /Pages /Kids [' + pageObj.map(x => x + ' 0 R').join(' ') + '] /Count ' + n + ' >>\n'); end();
        for (let i = 0; i < n; i++) {
            const p = pages[i];
            obj(pageObj[i]);
            write('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im' + i + ' ' + imgObj[i] + ' 0 R >> /ProcSet [/PDF /ImageC] >> /Contents ' + contObj[i] + ' 0 R >>\n');
            end();
            const stream = 'q\n595 0 0 842 0 0 cm\n/Im' + i + ' Do\nQ\n';
            obj(contObj[i]); write('<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream\n'); end();
            obj(imgObj[i]);
            write('<< /Type /XObject /Subtype /Image /Width ' + p.widthPx + ' /Height ' + p.heightPx + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.bytes.length + ' >>\nstream\n');
            write(p.bytes); write('\nendstream\n'); end();
        }
        const xrefPos = pos;
        let xref = 'xref\n0 ' + (totalObjs + 1) + '\n0000000000 65535 f \n';
        for (let i = 1; i <= totalObjs; i++) xref += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
        write(xref);
        write('trailer\n<< /Size ' + (totalObjs + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF');
        const total = parts.reduce((s, p) => s + p.length, 0);
        const out = new Uint8Array(total); let o = 0;
        for (const p of parts) { out.set(p, o); o += p.length; }
        return new Blob([out], { type: 'application/pdf' });
    }

    function sanitizeSheetName(name) { let s = (name || '').trim().replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '-'); return s || 'happy-moments-list'; }
    function defaultSheetName() {
        const stored = localStorage.getItem('happyMomentsSheetName');
        if (stored) return stored;
        const now = new Date();
        return 'Заказ от ' + now.toLocaleDateString('ru-RU') + ' ' + now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    }

    function currentDesignData() {
        return { image: userPhoto.src, frame: currentFrameSrc, win: win, scale: scalePercent, x: currentX, y: currentY, photoRotation: photoRotation, frameRotation: frameRotation, containerPx: rotationContainer.offsetWidth || 400 };
    }

    async function saveCurrentDesign(markSelected) {
        if (!userPhoto.src || userPhoto.style.display === 'none') { alert('Сначала загрузите фото.'); return false; }
        try {
            const data = currentDesignData();
            const origW = userPhoto.naturalWidth || CONFIG.storeMaxW;
            const k = Math.min(1, CONFIG.storeMaxW / origW);
            const canvas = await renderFinal(CONFIG.thumbSize, data);
            const thumbnail = canvas.toDataURL('image/jpeg', 0.7);
            const compressedPhoto = await compressImageToDataURL(userPhoto.src, CONFIG.storeMaxW, 0.8);
            const designData = Object.assign({ id: Date.now(), favorite: false, selected: !!markSelected, thumbnail: thumbnail }, data);
            designData.image = compressedPhoto;
            designData.scale = scalePercent / k;
            designData.scaleFixed = true;
            designsStore.push(designData);
            persistStore(); renderSavedDesigns();
            track('design_save', { selected: !!markSelected });
            showToast(markSelected ? '✓ Макет сохранен и добавлен в заказ' : '✓ Макет сохранен в галерею', 'success');
            return true;
        } catch (err) {
            console.error(err);
            designsStore.pop(); persistStore();
            alert('Не удалось сохранить макет.');
            return false;
        }
    }
    $('saveBtn').addEventListener('click', () => saveCurrentDesign(false));
    $('saveSelectBtn').addEventListener('click', () => saveCurrentDesign(true));

    const runGuard = {};
    function runOnce(key, fn) { const now = Date.now(); if (runGuard[key] && now - runGuard[key] < 400) return; runGuard[key] = now; fn(); }
    function actSelectAll() {
        runOnce('sel', () => {
            const valid = designsStore.filter(d => getFrameKey(d.frame));
            if (!valid.length) { showToast('⚠ Пока нет макетов с распознанной рамкой.', 'warn'); return; }
            valid.forEach(d => { d.selected = true; });
            persistStore(); renderSavedDesigns(); track('select_all');
        });
    }
    function actDeselectAll() { runOnce('des', () => { designsStore.forEach(d => { d.selected = false; }); persistStore(); renderSavedDesigns(); track('deselect_all'); }); }
    function actToggleFav() {
        runOnce('fav', () => {
            showFavoritesOnly = !showFavoritesOnly;
            const b = $('filterBtn');
            if (b) { b.classList.toggle('active', showFavoritesOnly); b.setAttribute('aria-pressed', showFavoritesOnly ? 'true' : 'false'); }
            renderSavedDesigns();
        });
    }
    function actClearAll() {
        runOnce('clr', () => {
            if (confirm('Удалить ВСЕ сохранённые макеты? Совет: сначала скачайте резервную копию (кнопка «⬇ Бэкап»).')) { designsStore = []; persistStore(); renderSavedDesigns(); track('clear_all'); }
        });
    }
    window.hmGa = { selectAll: actSelectAll, deselectAll: actDeselectAll, toggleFav: actToggleFav, clearAll: actClearAll };
    ['selectAllBtn', 'deselectAllBtn', 'filterBtn', 'clearAllBtn'].forEach(id => {
        const el = $(id);
        if (!el) return;
        el.addEventListener('click', () => window.hmGa[{selectAllBtn:'selectAll',deselectAllBtn:'deselectAll',filterBtn:'toggleFav',clearAllBtn:'clearAll'}[id]]());
    });
    document.addEventListener('click', function (e) {
        const t = e.target && e.target.closest ? e.target.closest('#selectAllBtn, #deselectAllBtn, #filterBtn, #clearAllBtn') : null;
        if (!t) return;
        e.preventDefault();
        if (t.id === 'selectAllBtn') actSelectAll();
        else if (t.id === 'deselectAllBtn') actDeselectAll();
        else if (t.id === 'filterBtn') actToggleFav();
        else if (t.id === 'clearAllBtn') actClearAll();
    }, true);
    $('exportBtn').addEventListener('click', exportBackup);
    $('importBtn').addEventListener('click', () => $('importInput').click());
    $('importInput').addEventListener('change', e => { if (e.target.files[0]) importBackup(e.target.files[0]); e.target.value = ''; });

    function checkToolsReachable() {
        ['selectAllBtn', 'deselectAllBtn', 'filterBtn', 'clearAllBtn', 'exportBtn', 'importBtn'].forEach(id => {
            const b = $(id);
            if (!b) { console.warn('HM check: кнопка отсутствует в DOM:', id); return; }
            const r = b.getBoundingClientRect();
            if (!r.width || !r.height) { console.warn('HM check: кнопка невидима:', id); return; }
            const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            if (top !== b && !(top && b.contains(top))) console.warn('HM check: кнопка', id, 'ПЕРЕКРЫТА:', top ? (top.tagName + ' .' + top.className) : 'null');
        });
    }

    let recalcTimer = null;
    function updateSelectedCount() {
        const count = selectedValidDesigns().length;
        const broken = selectedBrokenDesigns().length;
        selectedCountEl.innerHTML = 'Выбрано макетов: <strong>' + count + '</strong>' + (broken ? ' <span style="color:#ff9800">(+' + broken + ' без рамки — не учитываются)</span>' : '');
        mobileBarCount.textContent = 'Выбрано макетов: ' + count;
        mobileBar.classList.toggle('show', count > 0 && window.innerWidth < 768);
        scheduleOrderRecalc();
    }
    function scheduleOrderRecalc() { clearTimeout(recalcTimer); recalcTimer = setTimeout(() => runExclusive(recalcOrderProducts), 300); }

    function renderSavedDesigns() {
        savedGallery.classList.add('always');
        let list = designsStore.slice();
        if (showFavoritesOnly) list = list.filter(d => d.favorite);
        savedList.innerHTML = '';
        if (!list.length) {
            savedList.innerHTML = '<div class="hm-gallery-empty" style="grid-column:1/-1;">Здесь появятся ваши макеты.<br>Создайте первый: загрузите фото в конструкторе выше ↑ и нажмите «Сохранить в галерею».</div>';
            updateSelectedCount(); return;
        }
        list.forEach((d, idx) => {
            const fk = getFrameKey(d.frame);
            const item = document.createElement('div');
            item.className = 'saved-item' + (d.selected ? ' selected' : '');
            item.draggable = true; item.dataset.id = d.id;
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', 'Макет ' + (idx + 1) + ', рамка ' + (fk ? frameNames[fk] : 'не распознана') + (d.selected ? ', выбран в заказ' : '') + '. Enter — просмотр.');
            item.addEventListener('click', e => { if (!e.target.closest('.item-checkbox') && !e.target.closest('.mini-btn') && !e.target.closest('.delete-saved')) openLightbox(d); });
            item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(d); } });
            const img = document.createElement('img'); img.className = 'thumb'; img.src = d.thumbnail; img.alt = 'Макет в рамке ' + (fk ? frameNames[fk] : '');
            const badge = document.createElement('span');
            badge.className = 'frame-badge' + (fk ? '' : ' unknown');
            badge.textContent = fk ? frameNames[fk] : 'РАМКА?';
            const checkbox = document.createElement('div');
            checkbox.className = 'item-checkbox';
            checkbox.setAttribute('role', 'checkbox');
            checkbox.setAttribute('aria-checked', d.selected ? 'true' : 'false');
            checkbox.setAttribute('tabindex', '0');
            checkbox.setAttribute('aria-label', (d.selected ? 'Убрать из заказа' : 'Добавить в заказ') + ', макет ' + (idx + 1));
            checkbox.title = d.selected ? 'Убрать из заказа' : 'Добавить в заказ';
            checkbox.addEventListener('click', e => { e.stopPropagation(); toggleSelected(d.id); });
            checkbox.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggleSelected(d.id); } });
            const del = document.createElement('button'); del.className = 'delete-saved'; del.innerText = '×';
            del.setAttribute('aria-label', 'Удалить макет ' + (idx + 1));
            del.addEventListener('click', e => { e.stopPropagation(); deleteDesign(d.id); });
            const actions = document.createElement('div'); actions.className = 'item-actions';
            const heart = document.createElement('button');
            heart.className = 'mini-btn heart-btn' + (d.favorite ? ' favorited' : '');
            heart.innerText = d.favorite ? '♥' : '♡';
            heart.setAttribute('aria-label', d.favorite ? 'Убрать из избранного' : 'В избранное');
            heart.addEventListener('click', e => { e.stopPropagation(); toggleFavorite(d.id); });
            const dl = document.createElement('button'); dl.className = 'mini-btn'; dl.innerText = '⬇';
            dl.setAttribute('aria-label', 'Скачать макет');
            dl.addEventListener('click', e => { e.stopPropagation(); downloadDesign(d); });
            actions.appendChild(heart); actions.appendChild(dl);
            item.appendChild(checkbox); item.appendChild(badge); item.appendChild(img); item.appendChild(del); item.appendChild(actions);
            savedList.appendChild(item);
            item.addEventListener('dragstart', handleDragStart);
            item.addEventListener('dragend', handleDragEnd);
            item.addEventListener('dragover', handleDragOver);
            item.addEventListener('dragenter', handleDragEnter);
            item.addEventListener('dragleave', handleDragLeave);
            item.addEventListener('drop', handleDrop);
        });
        updateSelectedCount();
    }

    let dragSrcEl = null;
    function handleDragStart(e) { dragSrcEl = this; this.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', this.dataset.id); }
    function handleDragEnd() { this.classList.remove('dragging'); document.querySelectorAll('.saved-item').forEach(i => i.classList.remove('drag-over')); }
    function handleDragOver(e) { if (e.preventDefault) e.preventDefault(); e.dataTransfer.dropEffect = 'move'; return false; }
    function handleDragEnter() { this.classList.add('drag-over'); }
    function handleDragLeave() { this.classList.remove('drag-over'); }
    function handleDrop(e) { if (e.stopPropagation) e.stopPropagation(); if (dragSrcEl !== this) reorderDesigns(parseInt(dragSrcEl.dataset.id), parseInt(this.dataset.id)); return false; }

    function reorderDesigns(draggedId, targetId) {
        const from = designsStore.findIndex(d => d.id === draggedId);
        const to = designsStore.findIndex(d => d.id === targetId);
        if (from === -1 || to === -1) return;
        const [m] = designsStore.splice(from, 1);
        designsStore.splice(to, 0, m);
        persistStore(); renderSavedDesigns();
    }
    function toggleSelected(id) {
        const d = designsStore.find(x => x.id === id);
        if (d) { d.selected = !d.selected; track(d.selected ? 'select_on' : 'select_off'); }
        persistStore(); renderSavedDesigns();
    }
    function toggleFavorite(id) {
        const d = designsStore.find(x => x.id === id);
        if (d) d.favorite = !d.favorite;
        persistStore(); renderSavedDesigns();
        if (currentLightboxDesign && currentLightboxDesign.id === id) { currentLightboxDesign.favorite = d.favorite; updateLightboxHeart(d); }
    }
    function deleteDesign(id) { designsStore = designsStore.filter(d => d.id !== id); persistStore(); renderSavedDesigns(); }

    async function downloadDesign(d) {
        try {
            const canvas = await renderFinal(1200, d);
            const link = document.createElement('a');
            link.download = 'happy-moments-' + d.id + '.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        } catch (e) { alert('Не удалось скачать файл.'); }
    }

    const lightbox = $('lightbox'), lbImage = $('lbImage'), lbHeart = $('lbHeart');
    async function openLightbox(d) {
        currentLightboxDesign = d;
        try { lbImage.src = (await renderFinal(600, d)).toDataURL('image/png'); } catch (e) { lbImage.src = d.thumbnail; }
        updateLightboxHeart(d);
        lightbox.classList.add('open');
    }
    function updateLightboxHeart(d) { lbHeart.innerText = d.favorite ? '♥ В избранном' : '♡ В избранное'; lbHeart.classList.toggle('active', !!d.favorite); }
    $('lbClose').addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('open'); });
    $('lbDownload').addEventListener('click', () => { if (currentLightboxDesign) downloadDesign(currentLightboxDesign); });
    lbHeart.addEventListener('click', () => { if (currentLightboxDesign) toggleFavorite(currentLightboxDesign.id); });
    $('lbEdit').addEventListener('click', () => { if (currentLightboxDesign) loadDesign(currentLightboxDesign); lightbox.classList.remove('open'); });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') { lightbox.classList.remove('open'); $('sheetPreview').classList.remove('open'); $('productPopup').classList.remove('open'); }
    });

    function loadDesign(d) {
        userPhoto.src = d.image; userPhoto.style.display = 'block';
        placeholderText.style.opacity = '0'; placeholderText.style.pointerEvents = 'none';
        currentFrameSrc = d.frame; $('frameBg').src = d.frame;
        const wantedKey = getFrameKey(d.frame);
        document.querySelectorAll('.frame-thumb').forEach(i => { i.classList.remove('active'); if (getFrameKey(i.getAttribute('data-frame')) === wantedKey) i.classList.add('active'); });
        applyWindow(d.win || win);
        currentX = d.x; currentY = d.y; scalePercent = d.scale;
        photoRotation = d.photoRotation || 0; frameRotation = d.frameRotation || 0;
        zoomSlider.value = scalePercent; zoomInput.value = scalePercent;
        updateFrameTransform(); updatePhotoTransform();
        $('controlsTop').style.display = 'flex'; $('actionButtons').style.display = 'flex';
        document.querySelector('.preview-wrapper').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function getOptimalPackages(count) {
        const p = []; let r = count;
        while (r > 0) { if (r >= 5) { p.push(5); r -= 5; } else if (r >= 3) { p.push(3); r -= 3; } else { p.push(1); r -= 1; } }
        return p;
    }
    function openTildaCart() {
        const cartIcon = document.querySelector('.t-store__cart-icon, .t-cart__icon, [class*="cart"]');
        if (cartIcon) { cartIcon.click(); return true; }
        if (typeof jQuery !== 'undefined') { jQuery(document).trigger('showcart'); return true; }
        document.dispatchEvent(new CustomEvent('showcart'));
        if (window.location.hash !== '#order') { window.location.hash = 'order'; return true; }
        return false;
    }
    function showToast(text, type) {
        let toast = document.getElementById('hmToast');
        if (!toast) { toast = document.createElement('div'); toast.id = 'hmToast'; toast.className = 'hm-toast'; document.body.appendChild(toast); }
        toast.textContent = text;
        toast.className = 'hm-toast show ' + (type || '');
        clearTimeout(toast._t);
        toast._t = setTimeout(() => toast.classList.remove('show'), 9000);
    }
    function fileAttachedInDOM() { try { return document.body.innerText.toLowerCase().includes(currentAttachBase); } catch (e) { return false; } }
    async function waitForAttached(ms) { const s = Date.now(); while (Date.now() - s < ms) { if (fileAttachedInDOM()) return true; await sleep(400); } return false; }
    async function waitFor(fn, ms) { const s = Date.now(); while (Date.now() - s < ms) { const v = fn(); if (v) return v; await sleep(300); } return null; }

    function findUploadTrigger() {
        const wanted = ['загрузить файлы', 'загрузить файл', 'add files', 'add more files', 'добавить файлы', 'добавить файл', 'attach files', 'прикрепить файлы'];
        const all = document.querySelectorAll('body *');
        for (const el of all) {
            if (el.closest && el.closest('#hmCartAttachWrap')) continue;
            let own = '';
            for (const node of el.childNodes) if (node.nodeType === 3) own += node.textContent;
            own = own.replace(/\s+/g, ' ').trim().toLowerCase();
            if (wanted.indexOf(own) !== -1) return el;
        }
        return null;
    }
    const waitForUploadTrigger = ms => waitFor(findUploadTrigger, ms);

    function captureDynamicFileInput(triggerBtn) {
        return new Promise(resolve => {
            let captured = null;
            const origClick = HTMLInputElement.prototype.click;
            const origShowPicker = HTMLInputElement.prototype.showPicker;
            HTMLInputElement.prototype.click = function () { if (this.type === 'file' && this.id !== 'photoInput') { captured = this; return; } return origClick.call(this); };
            if (origShowPicker) HTMLInputElement.prototype.showPicker = function () { if (this.type === 'file' && this.id !== 'photoInput') { captured = this; return; } return origShowPicker.call(this); };
            const obs = new MutationObserver(muts => {
                for (const m of muts) for (const nd of m.addedNodes) {
                    if (nd.nodeType !== 1) continue;
                    if (nd.tagName === 'INPUT' && nd.type === 'file' && nd.id !== 'photoInput') captured = captured || nd;
                    if (nd.querySelectorAll) nd.querySelectorAll('input[type="file"]').forEach(el => { if (el.id !== 'photoInput') captured = captured || el; });
                }
            });
            obs.observe(document.body, { childList: true, subtree: true });
            try { triggerBtn.click(); } catch (e) {}
            setTimeout(() => {
                HTMLInputElement.prototype.click = origClick;
                if (origShowPicker) HTMLInputElement.prototype.showPicker = origShowPicker;
                obs.disconnect(); resolve(captured);
            }, 2500);
        });
    }
    function putFileIntoInput(input, file) {
        const dt = new DataTransfer();
        dt.items.add(file);
        input.files = dt.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    function isDeleteish(el) {
        const txt = (el.textContent || '').trim();
        const cls = (el.className || '').toString().toLowerCase();
        if (txt === '×' || txt === '✕' || txt === 'x' || txt === 'X') return true;
        if (/close|del|remove|cross|cancel|clear/.test(cls)) return true;
        const aria = (el.getAttribute && (el.getAttribute('aria-label') || '')) || '';
        if (/удал|delete|remove/i.test(aria)) return true;
        const title = (el.getAttribute && (el.getAttribute('title') || '')) || '';
        if (/удал|delete|remove/i.test(title)) return true;
        if (el.querySelector && el.querySelector('svg') && txt.length <= 3) return true;
        return false;
    }
    function findFileZone() {
        const trigger = findUploadTrigger();
        if (!trigger) return null;
        let zone = trigger.parentElement;
        for (let i = 0; i < 8 && zone; i++) { const t = (zone.textContent || '').toLowerCase(); if (/\.(pdf|jpg|jpeg|png)/.test(t)) return zone; zone = zone.parentElement; }
        return zone;
    }
    async function removeFileRows(zone) {
        if (!zone) return 0;
        const rows = [];
        zone.querySelectorAll('div, li, p, span').forEach(el => {
            const t = (el.textContent || '').trim();
            if (!/\.(pdf|jpg|jpeg|png)/i.test(t) || t.length > 200) return;
            let inner = true;
            for (const c of el.children) if ((c.textContent || '').trim() === t) { inner = false; break; }
            if (inner) rows.push(el);
        });
        if (!rows.length) return 0;
        let removed = 0;
        for (const row of rows) {
            const rowName = (row.textContent || '').trim().toLowerCase();
            if (!rowName) continue;
            const container = row.closest('[class*="item"]') || row.parentElement;
            if (!container) continue;
            const cands = [];
            container.querySelectorAll('button, a, i, svg, span, div, [role="button"]').forEach(el => {
                if (el === row || el.closest('#hmCartAttachWrap')) return;
                const txt = (el.textContent || '').trim();
                if (/загруз|добав|add|upload|attach|прикреп/i.test(txt)) return;
                const tag = el.tagName.toLowerCase();
                const hasSvg = (el.querySelector && el.querySelector('svg')) || tag === 'svg';
                const bg = ((el.getAttribute && el.getAttribute('style')) || '').includes('background');
                if (txt.length <= 2 || hasSvg || bg || isDeleteish(el)) cands.push(el);
            });
            for (const c of cands) {
                try { c.click(); } catch (e) {}
                await sleep(450);
                if (!(zone.textContent || '').toLowerCase().includes(rowName)) { removed++; break; }
            }
        }
        console.log('HM clear: удалено строк с файлами:', removed, 'из', rows.length);
        return removed;
    }
    async function attachViaCaptured(file) {
        const zone = findFileZone();
        if (zone) await removeFileRows(zone);
        await sleep(600);
        const trigger = await waitForUploadTrigger(12000);
        if (!trigger) return false;
        const captured = await captureDynamicFileInput(trigger);
        if (!captured) return false;
        try {
            putFileIntoInput(captured, file);
            const ok = await waitForAttached(10000);
            if (ok) localStorage.setItem('hmLastAttachBase', currentAttachBase);
            return ok;
        } catch (e) { return false; }
    }
    function downloadSheetFallback(blob, fileName) {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = fileName;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    }
    function injectCartAttachButton() {
        if (document.getElementById('hmCartAttachWrap')) return;
        const trigger = findUploadTrigger();
        if (!trigger) return;
        const wrap = document.createElement('div');
        wrap.id = 'hmCartAttachWrap'; wrap.style.cssText = 'margin:14px 0;';
        const btn = document.createElement('button');
        btn.type = 'button'; btn.textContent = '📎 Прикрепить лист заказа (PDF)';
        btn.style.cssText = 'padding:14px 22px;background:#4caf50;color:#fff;border:none;border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;font-family:"Tilda Sans",sans-serif;';
        btn.addEventListener('click', async () => {
            if (!cachedSheetFile) { showToast('⚠ Лист не готов.', 'warn'); return; }
            btn.disabled = true; btn.textContent = '⏳ Прикрепляем...';
            pushHide(); let ok = false;
            try { ok = await attachViaCaptured(cachedSheetFile); } finally { popHide(); }
            if (ok) { wrap.remove(); injectCartChecklist(); showToast('✓ PDF-лист прикреплен к заказу', 'success'); }
            else { btn.disabled = false; btn.textContent = '📎 Прикрепить лист заказа (повторить)'; showToast('⚠ Не получилось. Приложите скачанный PDF через «Загрузить файлы».', 'warn'); }
        });
        wrap.appendChild(btn);
        (trigger.parentElement || trigger).appendChild(wrap);
    }
    function injectCartChecklist() {
        if (document.getElementById('hmCartChecklist')) return;
        const trigger = findUploadTrigger();
        const host = trigger ? (trigger.closest('form') || trigger.parentElement.parentElement) : null;
        if (!host) return;
        const div = document.createElement('div');
        div.id = 'hmCartChecklist';
        div.style.cssText = 'margin:14px 0;padding:12px 16px;background:#f4fff4;border:1px solid #4caf50;border-radius:8px;font-size:14px;color:#1a1a1a;line-height:1.6;';
        div.innerHTML = '<b>Осталось три шага:</b><br>1. Проверьте состав корзины и прикреплённый лист<br>2. Заполните контакты и доставку<br>3. Нажмите «Оформить заказ» 💛';
        host.appendChild(div);
    }

    function findCatalogButton(size) {
        const slug = (productUrls[size].split('/tproduct/')[1] || '').toLowerCase();
        if (!slug) return null;
        const links = document.querySelectorAll('a[href*="tproduct"]');
        let fallback = null;
        for (const a of links) {
            if ((a.getAttribute('href') || '').toLowerCase().includes(slug)) {
                if (a.classList.contains('js-catalog-prod-btn') || (a.className || '').includes('catalog__card__btn')) return a;
                fallback = fallback || a;
            }
        }
        return fallback;
    }
    function findCatalogCard(size) {
        const btn = findCatalogButton(size);
        if (!btn || !isElVisible(btn)) return null;
        const title = productNames[size].toLowerCase();
        let node = btn.parentElement;
        for (let i = 0; i < 8 && node; i++) { if ((node.textContent || '').toLowerCase().includes(title)) return isElVisible(node) ? node : null; node = node.parentElement; }
        return null;
    }
    function parsePriceFromScope(scope) {
        if (!scope) return null;
        const els = scope.querySelectorAll('[class*="price"]');
        for (const c of els) { if ((c.className || '').toString().toLowerCase().includes('old')) continue; const m = (c.textContent || '').replace(/\s/g, '').match(/(\d+)/); if (m) return parseInt(m[1], 10); }
        for (const c of els) { const m = (c.textContent || '').replace(/\s/g, '').match(/(\d+)/); if (m) return parseInt(m[1], 10); }
        const m = (scope.textContent || '').match(/(\d[\d\s]{2,})\s*(₽|р\.)/i);
        return m ? parseInt(m[1].replace(/\s/g, ''), 10) : null;
    }
    function variantInStock(card, frameKey) {
        if (!card) return false;
        const matcher = matcherForFrame(frameKey);
        const leaf = findTextLeaf(card, matcher);
        if (leaf) {
            let node = leaf;
            while (node && node !== card.parentElement) {
                if (node.hasAttribute && (node.hasAttribute('disabled') || node.getAttribute('aria-disabled') === 'true')) return false;
                const cls = (node.className || '').toString().toLowerCase();
                if (/disabl|off|soldout|sold-out|outofstock|out-of-stock|neakti|hidden|unavail/.test(cls)) return false;
                node = node.parentElement;
            }
            return true;
        }
        const listsOthers = Object.keys(frameVariantLabels).some(k => k !== frameKey && findTextLeaf(card, matcherForFrame(k)));
        if (listsOthers) return false;
        return null;
    }
    function findVisibleTildaPopup() {
        const cands = document.querySelectorAll('.t-popup, [class*="prod-popup"], [class*="popup_show"]');
        for (const p of cands) {
            if (p.id && ['productPopup', 'orderSection', 'sheetPreview', 'lightbox'].indexOf(p.id) !== -1) continue;
            const cs = getComputedStyle(p);
            if (cs.display !== 'none' && cs.visibility !== 'hidden' && p.getBoundingClientRect().height > 100) return p;
        }
        return null;
    }
    function closeTildaPopup(popup) { if (!popup) return; const c = popup.querySelector('[class*="close"]'); if (c) { try { c.click(); } catch (e) {} } }
    async function ensureNoOpenPopup() { let g = 0, p = findVisibleTildaPopup(); while (p && g < 3) { closeTildaPopup(p); await sleep(400); p = findVisibleTildaPopup(); g++; } }

    function matcherForFrame(frameKey) {
        const label = frameVariantLabels[frameKey].toLowerCase();
        return t => { if (!t) return false; if (t === label || t === 'рамка: ' + label || t.includes('рамка: ' + label)) return true; if (t.length <= 30 && t.includes(label)) return true; return false; };
    }
    function findTextLeaf(root, matcher) {
        const all = root.querySelectorAll('*');
        for (const el of all) {
            const t = (el.textContent || '').trim().toLowerCase();
            if (!matcher(t)) continue;
            let child = false;
            for (const c of el.children) if (matcher((c.textContent || '').trim().toLowerCase())) { child = true; break; }
            if (!child) return el;
        }
        return null;
    }
    function findAttrMatch(root, frameKey) {
        const label = frameVariantLabels[frameKey].toLowerCase(), slug = frameSlugs[frameKey];
        const all = root.querySelectorAll('*');
        for (const el of all) {
            if (!el.attributes) continue;
            for (const attr of el.attributes) {
                const v = (attr.value || '').toLowerCase();
                if (!v) continue;
                if (v.includes('-' + slug) || v === label || v.includes('рамка: ' + label) || (v.length <= 40 && v.includes(label))) return el;
            }
        }
        return null;
    }
    async function selectVariantInPopup(popup, frameKey) {
        const slug = frameSlugs[frameKey], matcher = matcherForFrame(frameKey);
        const ready = await waitFor(() => {
            if (popup.querySelectorAll('input[type="radio"]').length) return 'radios';
            if (popup.querySelectorAll('select').length) return 'select';
            if (findTextLeaf(popup, matcher)) return 'text';
            if (findAttrMatch(popup, frameKey)) return 'attr';
            return null;
        }, 7000);
        if (!ready) return false;
        let done = false;
        const radios = popup.querySelectorAll('input[type="radio"]');
        for (const r of radios) {
            const v = (r.value || '').toLowerCase();
            if (v && slug && v.includes('-' + slug)) {
                if (r.disabled) return false;
                const lab = r.closest('label') || (r.id ? popup.querySelector('label[for="' + r.id + '"]') : null);
                if (lab) { try { lab.click(); } catch (e) {} }
                r.checked = true;
                r.dispatchEvent(new Event('change', { bubbles: true }));
                r.dispatchEvent(new Event('input', { bubbles: true }));
                done = true; break;
            }
        }
        if (!done) {
            const selects = popup.querySelectorAll('select');
            for (const sel of selects) {
                let hit = false;
                for (const opt of sel.options) {
                    const t = (opt.text || opt.value || '').toLowerCase();
                    if (matcher(t) || t.includes('-' + slug)) {
                        if (opt.disabled) return false;
                        sel.value = opt.value; sel.dispatchEvent(new Event('change', { bubbles: true })); done = true; hit = true; break;
                    }
                }
                if (hit) break;
            }
        }
        if (!done) {
            const leaf = findTextLeaf(popup, matcher);
            if (leaf) {
                const target = leaf.closest('label') || leaf.closest('[class*="option"]') || leaf.closest('button') || leaf;
                try { target.click(); } catch (e) {}
                const box = leaf.closest('label, div');
                if (box) { const r = box.querySelector('input[type="radio"]'); if (r) { if (r.disabled) return false; r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); } }
                done = true;
            }
        }
        if (!done) {
            const el = findAttrMatch(popup, frameKey);
            if (el) {
                const target = el.closest('label, button, [class*="option"]') || el;
                try { target.click(); } catch (e) {}
                done = true;
            }
        }
        await sleep(500);
        return done;
    }
    async function probeVariantPrice(size, frameKey) {
        const key = size + '_' + frameKey;
        if (typeof priceCache[key] === 'number') return priceCache[key];
        for (let attempt = 1; attempt <= 2; attempt++) {
            await ensureNoOpenPopup();
            const btn = findCatalogButton(size);
            if (!btn || !isElVisible(btn)) break;
            btn.click();
            const popup = await waitFor(findVisibleTildaPopup, 6000);
            if (!popup) { await sleep(500); continue; }
            await sleep(800);
            const ok = await selectVariantInPopup(popup, frameKey);
            await sleep(600);
            let price = null;
            if (ok) { price = parsePriceFromScope(popup); if (!price) { await sleep(500); price = parsePriceFromScope(popup); } }
            closeTildaPopup(popup);
            await waitFor(() => !findVisibleTildaPopup(), 3000);
            if (price) { savePriceCache(key, price); priceFails[key] = 0; return price; }
        }
        priceFails[key] = (priceFails[key] || 0) + 1;
        return null;
    }
    function findBuyButton(popup) {
        const cands = popup.querySelectorAll('button, a, .t-btn');
        for (const c of cands) if ((c.textContent || '').trim().toLowerCase().includes('в корзину')) return c;
        for (const c of cands) { const t = (c.textContent || '').trim().toLowerCase(); if (t.includes('купить') || t.includes('добавить')) return c; }
        return null;
    }
    async function autoAddProduct(product) {
        try {
            await ensureNoOpenPopup();
            const btn = findCatalogButton(product.size);
            if (!btn || !isElVisible(btn)) return { ok: false, reason: 'nocard' };
            btn.click();
            const popup = await waitFor(findVisibleTildaPopup, 6000);
            if (!popup) return { ok: false, reason: 'nopopup' };
            await sleep(1000);
            const variantOk = await selectVariantInPopup(popup, product.frameKey);
            if (!variantOk) { closeTildaPopup(popup); await sleep(500); return { ok: false, reason: 'novariant' }; }
            await sleep(600);
            let livePrice = parsePriceFromScope(popup);
            if (!livePrice) { await sleep(500); livePrice = parsePriceFromScope(popup); }
            if (livePrice) savePriceCache(product.size + '_' + product.frameKey, livePrice);
            const buy = findBuyButton(popup);
            if (!buy) { closeTildaPopup(popup); return { ok: false, reason: 'nobuy', price: livePrice }; }
            buy.click();
            await sleep(1500);
            const still = findVisibleTildaPopup();
            if (still) closeTildaPopup(still);
            await waitFor(() => !findVisibleTildaPopup(), 3000);
            return { ok: true, price: livePrice };
        } catch (e) { return { ok: false, reason: 'error' }; }
    }

    const orderItemsList = $('orderItemsList'), orderTotalPrice = $('orderTotalPrice');
    let currentProducts = [];
    let currentSavings = 0;

    sheetNameInput.addEventListener('input', function () { localStorage.setItem('happyMomentsSheetName', this.value); });

    function recalcTotal() {
        const total = currentProducts.reduce((s, p) => s + (p.inStock && p.priceKnown ? p.price : 0), 0);
        orderTotalPrice.textContent = total + ' ₽';
        mobileBarTotal.textContent = total + ' ₽';
        if (currentSavings > 0) { savingsNote.textContent = '🎉 Вы экономите ' + currentSavings + ' ₽ за счёт наборов (по сравнению с одиночными слайдами)'; savingsNote.classList.add('show'); }
        else savingsNote.classList.remove('show');
        return total;
    }

    function renderOrderItems() {
        orderItemsList.innerHTML = '';
        const broken = selectedBrokenDesigns();
        if (broken.length) {
            const warn = document.createElement('div');
            warn.className = 'hm-warn-row';
            warn.innerHTML = '⚠ Не вошли в заказ и в PDF-лист: <b>' + broken.length + '</b> макет(ов) с нераспознанной рамкой (сохранены старой версией виджета). Откройте каждый кликом и пересохраните кнопкой «💾 Сохранить и добавить в заказ».';
            orderItemsList.appendChild(warn);
            console.warn('HM: макеты без рамки:', broken.map(d => d.id));
        }
        if (!currentProducts.length) {
            const empty = document.createElement('div');
            empty.className = 'hm-order-empty';
            empty.innerHTML = broken.length ? 'Доступных товаров пока нет.' : 'Отметьте макеты галочкой в галерее «Ваши макеты» —<br>товары и цены появятся здесь автоматически.';
            orderItemsList.appendChild(empty);
            recalcTotal(); return;
        }
        const grouped = currentProducts.length > 6;
        let lastFrame = null;
        currentProducts.forEach((product, index) => {
            if (grouped && product.frameKey !== lastFrame) {
                lastFrame = product.frameKey;
                const inGroup = currentProducts.filter(p => p.frameKey === lastFrame);
                const slides = inGroup.reduce((s, p) => s + p.size, 0);
                const sum = inGroup.reduce((s, p) => s + (p.inStock && p.priceKnown ? p.price : 0), 0);
                const head = document.createElement('div');
                head.className = 'hm-group-head';
                head.innerHTML = '<span>Рамка ' + product.frame + ' • слайдов: ' + slides + '</span><span>' + (sum ? sum + ' ₽' : '—') + '</span>';
                orderItemsList.appendChild(head);
            }
            const item = document.createElement('div');
            item.className = 'hm-order-item' + (product.inStock ? '' : ' outofstock');
            const priceHtml = !product.inStock ? 'нет в наличии' : (product.priceKnown ? product.price + ' ₽' : '—');
            const statusText = !product.inStock ? 'вариант скрыт в каталоге' : (product.priceKnown ? 'ещё не добавлен' : 'цена уточнится при добавлении');
            item.innerHTML = '<img src="' + product.frameImg + '" class="hm-order-item-frame-img" alt="Рамка ' + product.frame + '">' +
                '<div class="hm-order-item-info"><div class="hm-order-item-name">' + (index + 1) + '. ' + productNames[product.size] + '</div>' +
                '<div class="hm-order-item-frame">Рамка: <strong>' + product.frame + '</strong></div>' +
                '<div class="hm-order-item-price ' + (product.inStock ? '' : 'na') + '" id="price_' + index + '">' + priceHtml + '</div>' +
                '<div class="hm-order-item-status" id="status_' + index + '">' + statusText + '</div></div>' +
                (product.inStock ? '<button class="hm-manual-btn" id="manual_' + index + '">Добавить вручную</button>' : '');
            orderItemsList.appendChild(item);
            const mb = $('manual_' + index);
            if (mb) mb.addEventListener('click', function () {
                openProductPopup(product.url, productNames[product.size] + ' — Рамка: ' + product.frame);
                this.style.display = 'none';
                const st = $('status_' + index);
                st.textContent = '✓ добавлен (вручную)'; st.className = 'hm-order-item-status ok';
                product.added = true;
            });
        });
        recalcTotal();
    }

    function groupSelected(designs) {
        const g = {};
        designs.forEach(d => { const k = getFrameKey(d.frame); if (k) g[k] = (g[k] || 0) + 1; });
        return g;
    }
    function buildProductList(grouped) {
        const products = [];
        for (const [fk, count] of Object.entries(grouped)) {
            getOptimalPackages(count).forEach(size => {
                products.push({ size: size, frame: frameNames[fk], frameKey: fk, frameImg: frameImages[fk], url: productUrls[size], price: 0, priceKnown: false, inStock: false, added: false });
            });
        }
        return products;
    }

    async function recalcOrderProducts() {
        const selected = selectedValidDesigns();
        const grouped = groupSelected(selected);
        const products = buildProductList(grouped);
        products.forEach(p => {
            const card = findCatalogCard(p.size);
            p.variantState = card ? variantInStock(card, p.frameKey) : false;
            p.inStock = !!card && p.variantState !== false;
        });
        const missing = products.filter(p => {
            const k = p.size + '_' + p.frameKey;
            return p.inStock && typeof priceCache[k] !== 'number' && (priceFails[k] || 0) < 3;
        });
        if (missing.length) {
            pushHide();
            showToast('⏳ Уточняем цены в каталоге...', '');
            try { for (const p of missing) await probeVariantPrice(p.size, p.frameKey); } finally { popHide(); }
        }
        products.forEach(p => {
            const key = p.size + '_' + p.frameKey;
            const price = priceCache[key];
            if (typeof price === 'number' && price > 0 && p.inStock) { p.price = price; p.priceKnown = true; }
            else { p.price = 0; p.priceKnown = false; }
            if (p.inStock && p.variantState === null && typeof price !== 'number' && (priceFails[key] || 0) >= 1) p.inStock = false;
        });
        currentSavings = 0;
        for (const [fk, count] of Object.entries(grouped)) {
            const p1 = priceCache['1_' + fk];
            const pkgs = products.filter(p => p.frameKey === fk && p.inStock);
            if (typeof p1 === 'number' && pkgs.length && pkgs.every(p => p.priceKnown)) {
                const singles = count * p1, pkgSum = pkgs.reduce((s, p) => s + p.price, 0);
                if (singles > pkgSum) currentSavings += singles - pkgSum;
            }
        }
        currentProducts = products;
        renderOrderItems();
        refreshFramePrices();
    }

    async function runAttachFlow() {
        const selected = selectedValidDesigns();
        openTildaCart();
        track('cart_open');
        if (selected.length) await attachOrderSheet(selected, sheetNameInput.value || defaultSheetName());
    }

    $('autoAddBtn').addEventListener('click', function () {
        if (!currentProducts.length) { alert('Сначала отметьте галочкой хотя бы один макет в галерее.'); return; }
        runExclusive(async () => {
            const btn = this;
            btn.disabled = true; btn.textContent = '⏳ Добавляем слайды в корзину...';
            track('autoadd_start', { items: currentProducts.length });
            pushHide();
            let failures = 0, skips = 0;
            try {
                for (let i = 0; i < currentProducts.length; i++) {
                    const product = currentProducts[i];
                    const st = $('status_' + i);
                    const pe = $('price_' + i);
                    if (!st) continue;
                    if (!product.inStock) { skips++; st.textContent = '⚠ нет в наличии — пропущен'; st.className = 'hm-order-item-status fail'; continue; }
                    st.textContent = '⏳ добавляем...';
                    const res = await autoAddProduct(product);
                    if (res.ok) {
                        product.added = true;
                        if (res.price) { product.price = res.price; product.priceKnown = true; savePriceCache(product.size + '_' + product.frameKey, res.price); if (pe) pe.textContent = res.price + ' ₽'; recalcTotal(); }
                        st.textContent = '✓ в корзине (' + product.frame + (product.priceKnown ? ', ' + product.price + ' ₽' : '') + ')';
                        st.className = 'hm-order-item-status ok';
                    } else if (res.reason === 'novariant' || res.reason === 'nocard') {
                        product.inStock = false; skips++;
                        if (pe) { pe.textContent = 'нет в наличии'; pe.classList.add('na'); }
                        st.textContent = '⚠ нет в наличии — пропущен'; st.className = 'hm-order-item-status fail';
                        const mb = $('manual_' + i); if (mb) mb.style.display = 'none';
                        const row = st.closest('.hm-order-item'); if (row) row.classList.add('outofstock');
                    } else {
                        failures++;
                        st.textContent = '⚠ не удалось автоматически'; st.className = 'hm-order-item-status fail';
                        const mb = $('manual_' + i); if (mb) mb.style.display = 'inline-block';
                    }
                    await sleep(400);
                }
            } finally { if (failures > 0) popHide(); }
            btn.disabled = false; btn.textContent = 'Добавить слайды в корзину';
            refreshFramePrices();
            track(failures ? 'autoadd_partial' : 'autoadd_done', { failures: failures, skips: skips });
            if (failures === 0) {
                showToast(skips > 0 ? '⚠ Часть товаров нет в наличии — они пропущены. Остальное добавлено.' : '✓ Все товары добавлены в корзину с нужными рамками', skips > 0 ? 'warn' : 'success');
                await sleep(500);
                try { await runAttachFlow(); } finally { popHide(); }
            } else {
                popHide();
                showToast('⚠ Добавлено не всё. Нажмите «Добавить вручную» у оставшихся, затем «Открыть корзину и прикрепить лист».', 'warn');
            }
        });
    });

    $('orderModalDone').addEventListener('click', function () {
        runExclusive(async () => { pushHide(); try { await sleep(300); await runAttachFlow(); } finally { popHide(); } });
    });

    $('refreshPricesBtn').addEventListener('click', function () {
        try { localStorage.removeItem('hmPriceCache'); } catch (e) {}
        Object.keys(priceCache).forEach(k => delete priceCache[k]);
        Object.keys(priceFails).forEach(k => delete priceFails[k]);
        showToast('⏳ Обновляем цены и наличие из каталога...', '');
        runExclusive(recalcOrderProducts);
    });

    $('mobileBarBtn').addEventListener('click', () => { $('orderSection').scrollIntoView({ behavior: 'smooth', block: 'start' }); });

    async function buildSheetBundle(designs, sheetName) {
        const prods = currentProducts.length ? currentProducts : buildProductList(groupSelected(designs)).map(p => {
            const price = priceCache[p.size + '_' + p.frameKey];
            if (typeof price === 'number') { p.price = price; p.priceKnown = true; p.inStock = true; }
            return p;
        });
        const total = prods.reduce((s, p) => s + (p.priceKnown ? p.price : 0), 0);
        const pageCount = designs.length + 1;
        let q = CONFIG.pdfQuality.normal;
        if (pageCount > CONFIG.pdfQuality.hugeAt) q = CONFIG.pdfQuality.huge;
        else if (pageCount > CONFIG.pdfQuality.bigAt) q = CONFIG.pdfQuality.big;
        if (pageCount > CONFIG.pdfQuality.bigAt) showToast('📄 Лист большой (' + pageCount + ' стр.) — сжимаю для надёжной загрузки, это может занять чуть больше времени', 'warn');
        const pages = [];
        const cover = await renderCoverPage(prods, total, sheetName, currentSavings);
        pages.push({ bytes: jpegDataUrlToBytes(cover.toDataURL('image/jpeg', 0.85)), widthPx: cover.width, heightPx: cover.height });
        for (let i = 0; i < designs.length; i++) {
            const pc = await renderSheetPage(designs[i], i, designs.length, sheetName);
            pages.push({ bytes: jpegDataUrlToBytes(pc.toDataURL('image/jpeg', q)), widthPx: pc.width, heightPx: pc.height });
        }
        return buildPdf(pages);
    }

    async function attachOrderSheet(designs, sheetName) {
        const base = sanitizeSheetName(sheetName) + '-' + designs.length + '-slaydov';
        const fileName = base + '.pdf';
        currentAttachBase = base.toLowerCase();
        const zone = findFileZone();
        let rows = [];
        if (zone) {
            zone.querySelectorAll('div, li, p, span, a').forEach(el => {
                const t = (el.textContent || '').trim();
                if (/\.(pdf|jpg|jpeg|png)/i.test(t) && t.length <= 200) {
                    let inner = true;
                    for (const c of el.children) if ((c.textContent || '').trim() === t) { inner = false; break; }
                    if (inner) rows.push(t.toLowerCase());
                }
            });
            rows = Array.from(new Set(rows));
        }
        const onlyOurCurrent = rows.length > 0 && rows.every(r => r.includes(currentAttachBase));
        if (rows.length > 0 && !onlyOurCurrent) {
            if (!sessionStorage.getItem('hmFreshReload')) {
                sessionStorage.setItem('hmPendingAttach', sheetName);
                sessionStorage.setItem('hmFreshReload', '1');
                showToast('🔄 Очищаем форму: страница перезагрузится и лист прикрепится сам', '');
                setTimeout(() => location.reload(), 1200);
                return 'reload';
            }
            if (zone) await removeFileRows(zone);
            await sleep(600);
        }
        if (onlyOurCurrent) { showToast('✓ Лист «' + sheetName + '» уже прикреплен к заказу', 'success'); injectCartChecklist(); return true; }
        showToast('📎 Готовим PDF-лист («' + sheetName + '»)...', '');
        let blob;
        try { blob = await buildSheetBundle(designs, sheetName); }
        catch (e) { console.error(e); showToast('⚠ Не удалось построить PDF-лист.', 'warn'); return false; }
        const file = new File([blob], fileName, { type: 'application/pdf' });
        cachedSheetFile = file;
        await sleep(800);
        if (await attachViaCaptured(file)) {
            sessionStorage.removeItem('hmFreshReload');
            sessionStorage.setItem('hmOrderDone', '1');
            localStorage.removeItem('hmPendingOrder');
            track('sheet_attach_ok');
            injectCartChecklist();
            showToast('✓ PDF-лист «' + sheetName + '» прикреплен к заказу (единственный файл)', 'success');
            return true;
        }
        const existing = document.querySelectorAll('input[type="file"]');
        for (const input of existing) {
            if (input.id === 'photoInput') continue;
            try { putFileIntoInput(input, file); if (await waitForAttached(6000)) { sessionStorage.removeItem('hmFreshReload'); sessionStorage.setItem('hmOrderDone', '1'); localStorage.removeItem('hmPendingOrder'); track('sheet_attach_ok'); injectCartChecklist(); showToast('✓ PDF-лист прикреплен к заказу', 'success'); return true; } } catch (e) {}
        }
        sessionStorage.removeItem('hmFreshReload');
        track('sheet_attach_fail');
        injectCartAttachButton();
        downloadSheetFallback(blob, fileName);
        showToast('📎 Нажмите зелёную кнопку «Прикрепить лист заказа» в форме корзины.', 'warn');
        return false;
    }

    const sheetPreview = $('sheetPreview');
    $('sheetPreviewClose').addEventListener('click', () => sheetPreview.classList.remove('open'));
    sheetPreview.addEventListener('click', e => { if (e.target === sheetPreview) sheetPreview.classList.remove('open'); });
    $('previewSheetBtn').addEventListener('click', async function () {
        const selected = selectedValidDesigns();
        if (!selected.length) { alert('Нет выбранных макетов с распознанной рамкой.'); return; }
        this.textContent = '⏳ Готовим страницы...';
        try {
            const sheetName = sheetNameInput.value || defaultSheetName();
            const blob = await buildSheetBundle(selected, sheetName);
            const url = URL.createObjectURL(blob);
            const holder = $('sheetPreviewPages');
            holder.innerHTML = '';
            const note = document.createElement('p');
            note.className = 'mode-hint';
            note.innerHTML = 'Готовый PDF (' + (blob.size / 1024 / 1024).toFixed(1) + ' МБ, страниц: ' + (selected.length + 1) + '): <a href="' + url + '" target="_blank" rel="noopener">открыть в новой вкладке</a>';
            holder.appendChild(note);
            const cover = await renderCoverPage(currentProducts.length ? currentProducts : [], recalcTotal(), sheetName, currentSavings);
            const imgs = [cover];
            for (let i = 0; i < Math.min(selected.length, 3); i++) imgs.push(await renderSheetPage(selected[i], i, selected.length, sheetName));
            for (const c of imgs) {
                const img = document.createElement('img');
                img.src = c.toDataURL('image/jpeg', 0.7);
                holder.appendChild(img);
            }
            sheetPreview.classList.add('open');
        } catch (e) { console.error(e); alert('Не удалось построить лист.'); }
        this.textContent = '👁 Предпросмотр PDF-листа';
    });

    const productPopup = $('productPopup'), productIframe = $('productIframe'), productPopupTitle = $('productPopupTitle');
    $('productPopupClose').addEventListener('click', () => { productPopup.classList.remove('open'); productIframe.src = ''; });
    productPopup.addEventListener('click', e => { if (e.target === productPopup) { productPopup.classList.remove('open'); productIframe.src = ''; } });
    $('productPopupConfirm').addEventListener('click', () => { productPopup.classList.remove('open'); productIframe.src = ''; });
    function openProductPopup(url, title) { productPopupTitle.textContent = title; productIframe.src = url; productPopup.classList.add('open'); }

    window.addEventListener('pagehide', () => {
        const sel = selectedValidDesigns().length;
        if (sel > 0 && !sessionStorage.getItem('hmOrderDone')) localStorage.setItem('hmPendingOrder', JSON.stringify({ count: sel, date: Date.now() }));
    });
    function maybeReminder() {
        try {
            const pend = JSON.parse(localStorage.getItem('hmPendingOrder') || 'null');
            const sel = selectedValidDesigns().length;
            if (!pend || !sel || Date.now() - pend.date > 7 * 24 * 3600 * 1000) return;
            $('reminderText').textContent = 'Вы собирали заказ — сейчас отмечено макетов: ' + sel + '. Продолжить оформление?';
            $('reminderBanner').classList.add('show');
            $('reminderGo').addEventListener('click', () => { $('reminderBanner').classList.remove('show'); $('orderSection').scrollIntoView({ behavior: 'smooth' }); });
            $('reminderClose').addEventListener('click', () => { $('reminderBanner').classList.remove('show'); localStorage.removeItem('hmPendingOrder'); });
        } catch (e) {}
    }

    async function runSelfTest() {
        const report = [];
        const ok = (name, cond) => report.push((cond ? '✅ ' : '❌ ') + name);
        try {
            ok('версия виджета', window.hmVersion === '1.2');
            const c = document.createElement('canvas'); c.width = c.height = 64;
            c.getContext('2d').fillStyle = '#888'; c.getContext('2d').fillRect(0, 0, 64, 64);
            const testDesign = { image: c.toDataURL('image/jpeg', 0.7), frame: CONFIG.frames.AM.img, win: win, scale: 100, x: 0, y: 0, photoRotation: 0, frameRotation: 0, containerPx: 400 };
            const mock = await renderFinal(200, testDesign);
            ok('рендер макета', mock.width === 200);
            const pdf = buildPdf([{ bytes: jpegDataUrlToBytes(mock.toDataURL('image/jpeg', 0.7)), widthPx: 200, heightPx: 200 }]);
            ok('сборка PDF', pdf.type === 'application/pdf' && pdf.size > 500);
            ok('кнопка каталога 1 слайд', !!findCatalogButton(1));
            ok('карточка каталога видима', !!findCatalogCard(1));
            ok('цена из карточки', typeof parsePriceFromScope(findCatalogCard(1)) === 'number');
            ok('хранилище загружено', Array.isArray(designsStore));
            ok('автомасштаб применён', autoScale > 0);
            ok('кнопки галереи в DOM', !!$('selectAllBtn') && !!$('deselectAllBtn') && !!$('filterBtn') && !!$('clearAllBtn'));
            ok('бэкап кнопки в DOM', !!$('exportBtn') && !!$('importBtn'));
            ok('глобальные обработчики', typeof window.hmGa === 'object');
            ok('кнопки масштаба', !!$('zoomMinus') && !!$('zoomPlus'));
            ok('цен под рамками', !!$('framePrice_AM'));
            try { await dbPutAll(designsStore); ok('IndexedDB запись', true); } catch (e) { ok('IndexedDB запись', false); }
            const broken = selectedBrokenDesigns();
            if (broken.length) report.push('⚠ макетов с нераспознанной рамкой: ' + broken.length + ' (ids: ' + broken.map(d => d.id).join(', ') + ')');
        } catch (e) { report.push('❌ исключение: ' + e.message); }
        console.group('HM САМОТЕСТ v' + window.hmVersion);
        report.forEach(r => console.log(r));
        console.groupEnd();
        alert('САМОТЕСТ HM v' + window.hmVersion + ':\n' + report.join('\n'));
    }

    (async function init() {
        try {
            console.log('HM widget v' + window.hmVersion + ' загружен (внешний файл)');
            sheetNameInput.value = defaultSheetName();
            applyAutoScale();
            await initStore();
            renderSavedDesigns();
            refreshFramePrices();
            runExclusive(recalcOrderProducts);
            maybeReminder();
            setTimeout(checkToolsReachable, 1500);
            if (location.search.includes('hmtest=1')) runSelfTest();
        } catch (err) {
            console.error('HM init error:', err);
            showToast('⚠ Ошибка инициализации виджета: ' + err.message, 'warn');
        }
    })();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
})();


              </script>
                        </body>
                        </html>
                    