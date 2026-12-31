// Copyright の大きさを，どの画面でも index.html と揃える．
// viewport 指定のないページは，スマホでは幅 980px ほどで組まれてから縮小表示される．
// その縮小の逆数 --k を渡し，css/parts/copyright.css の寸法に掛ける（PC では 1）．
(() => {
    const root = document.documentElement;
    const view = window.visualViewport;
    const touch = matchMedia("(hover: none) and (pointer: coarse)");
    const landscape = matchMedia("(orientation: landscape)");
    
    // 画面の実際の幅．「見えている幅 × 倍率」は，ピンチ操作をしても変わらない
    const screenWidth = () => {
        if (view && Math.abs(view.scale - 1) > .001) return view.width * view.scale;
        if (!touch.matches) return root.clientWidth;
        return Math[landscape.matches ? "max" : "min"](screen.width, screen.height);
    };
    
    const update = () => {
        const k = root.clientWidth / screenWidth();
        if (k > 0 && Number.isFinite(k)) root.style.setProperty("--k", k.toFixed(4));
    };
    
    update();
    window.addEventListener("load", update);
    window.addEventListener("resize", update);
    view?.addEventListener("resize", update);
})();
