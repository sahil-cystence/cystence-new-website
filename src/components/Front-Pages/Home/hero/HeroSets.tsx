/* eslint-disable */
// @ts-nocheck
/* Homepage hero: the four stage sets (Record, Sync, Analyze, Grow). Each set is a caption, a product
 * window and one or two callouts that overlap the window edge. Charts, rows and sparklines are drawn
 * by heroMotion.js into the empty js-* hooks; everything here is static chrome and copy. */

const Cursor = () => (
  <span className="h0-cursor" aria-hidden="true">
    <svg viewBox="0 0 16 18"><path d="M1.5 1.2v13.6l3.6-3.3 2.4 5.3 2.3-1-2.4-5.2h4.9z" /></svg>
    <i />
  </span>
);

const RAIL = [
  "M3 7.5L8 3l5 4.5V13H3z",
  "M4 2.5h5.5L12 5v8.5H4z M9.5 2.5V5H12",
  "M12.5 6A5 5 0 0 0 3.6 4.6 M3.5 2.5v2.4h2.4 M3.5 10a5 5 0 0 0 8.9 1.4 M12.5 13.5v-2.4h-2.4",
  "M3 13h10 M5 11V8 M8 11V4 M11 11V6.5",
  "M2.5 5L8 2.5 13.5 5v6L8 13.5 2.5 11z M2.5 5L8 7.5 13.5 5 M8 7.5v6",
  "M6 7.2a2.2 2.2 0 1 0 0-.1z M2.5 13c.4-2 1.8-3 3.5-3s3.1 1 3.5 3 M10.5 4.5a2 2 0 0 1 0 4 M11.5 10c1.2.3 2 1.3 2.2 3",
  "M8 5.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 1 0 0-4.8z M8 1.8v1.6 M8 12.6v1.6 M1.8 8h1.6 M12.6 8h1.6 M3.6 3.6l1.1 1.1 M11.3 11.3l1.1 1.1 M3.6 12.4l1.1-1.1 M11.3 4.7l1.1-1.1",
];
const Rail = ({ on }) => (
  <nav className="ua-rail" aria-hidden="true">
    <i className="ua-mark" />
    {RAIL.map((d, i) => (
      <svg key={i} className={i === on ? "on" : ""} viewBox="0 0 16 16"><path d={d} /></svg>
    ))}
  </nav>
);

const Bar = ({ crumbs, right }) => (
  <div className="ua-bar">
    <i className="ui-logo" />
    {crumbs.map((c, i) => (i === crumbs.length - 1 ? <b key={i}>{c}</b> : <span key={i}>{c}<em>/</em></span>))}
    <span className="ui-sp" />
    {right}
  </div>
);

const PanelHead = ({ title, children }) => (
  <header className="ua-ph"><b>{title}</b><span className="ui-sp" />{children}<i className="ua-more" /></header>
);

const Steps = ({ s }) => (
  <ol className="ua-steps js-steps">
    <li><i /><span>{s.created}</span><time>14:27:08.112</time></li>
    <li><i /><span>{s.signed}</span><time>14:27:08.164</time></li>
    <li><i /><span>{s.sentIris}</span><time>14:27:08.207</time></li>
    <li><i /><span>{s.acknowledged}</span><time>14:27:08.619</time></li>
  </ol>
);

const Qr = () => <i className="ua-qr" aria-hidden="true" />;

export default function HeroSets({ t }) {
  const s = t.st;
  const live = <span className="ui-chip live"><i />{s.live}</span>;
  return (
    <>
      {/* ---------------- 0 · Record ---------------- */}
      <div className="h0-set" data-i="0">
        <p className="h0-cap" style={{ left: "303px" }}><b>{t.finardsLite}</b>{t.recordsEverySale}<br />{t.andStockMove}<b>{t.asItHappens}</b></p>
        <div className="ui ui-app" style={{ left: "300px", top: "680px", width: "856px" }}>
          <Bar crumbs={[t.finardsLite, t.sales, t.invoices]} right={<><span className="ui-search">{t.searchInvoices}<kbd>{t.k}</kbd></span><span className="ui-chip">{t.today}</span>{live}</>} />
          <div className="ua-body">
            <Rail on={1} />
            <div className="ua-main">
              <section className="ua-p">
                <PanelHead title={s.salesToday}><span className="ua-lg"><i className="c1" />{s.sales}<i className="dash" />{s.target}</span><span className="ua-btn">{s.viewReport}</span></PanelHead>
                <svg className="ua-ch js-ch" data-ch="sales" width="530" height="98" />
              </section>
              <div className="ua-kpis">
                <div><span>{t.todaySSales}</span><b className="js-count" data-to="284500" data-pre="Rs ">{t.rs0}</b><em className="up">{t.n124VsYesterday}</em><svg className="js-spark" data-k="0" width="34" height="16" /></div>
                <div><span>{t.invoices}</span><b className="js-count js-inv-count" data-to="126">{t.n0}</b><em className="up">{t.n9ThisHour}</em><svg className="js-spark" data-k="1" width="34" height="16" /></div>
                <div><span>{t.syncedWithFbr2}</span><b className="js-synced">{t.n126126}</b><em className="ok">{t.allLive}</em><svg className="js-spark" data-k="2" width="34" height="16" /></div>
                <div><span>{t.avgBasket}</span><b className="js-count" data-to="2258" data-pre="Rs ">{t.rs0}</b><em className="up">{t.n31}</em><svg className="js-spark" data-k="3" width="34" height="16" /></div>
              </div>
              <section className="ua-p ua-tbl">
                <PanelHead title={s.invoicesTitle}><span className="ua-mut">{s.showing}</span><span className="ua-btn">{s.export}</span></PanelHead>
                <div className="ui-thead"><span>{t.invoice}</span><span>{t.customer}</span><span>{t.branch}</span><span>{t.items}</span><span>{t.amount}</span><span>{t.fbr}</span></div>
                <div className="ui-rows js-rows" />
              </section>
            </div>
            <aside className="ua-side js-side">
              <div className="ua-sh"><span className="ua-mono js-side-no">INV-2047</span><span className="ui-st wait js-side-st">{s.newChip}</span></div>
              <div className="ua-st2">{t.ahsanAutos}<small>{s.branchPos}</small></div>
              <div className="ua-tabs"><b>{s.overview}</b><span>{s.items}</span><span>{s.fbrTab}</span></div>
              <div className="ua-box">
                <div className="ua-f"><span>{s.subtotal}</span><b>Rs 40,847</b></div>
                <div className="ua-f"><span>{t.salesTax18}</span><b>{t.rs7353}</b></div>
                <div className="ua-f ua-tot"><span>{t.total}</span><b>{t.rs48200}</b></div>
              </div>
              <div className="ua-box">
                <div className="ua-bh">{s.fbrSync}</div>
                <Steps s={s} />
              </div>
              <div className="ua-box ua-fbr">
                <div><span>{s.fbrNo}</span><b className="ua-mono js-fbrno">1129847ZXQ2047</b></div>
                <Qr />
              </div>
            </aside>
          </div>
        </div>
        <figure className="h0-call" style={{ left: "40px", top: "862px", width: "290px", "--cd": ".22s" }}>
          <figcaption><b>{t.createAnInvoice}</b>{t.inSeconds}<br />{t.fromPosMobileOrThe}</figcaption>
          <div className="ui ui-card" data-anim="invoice">
            <div className="ui-h">{t.newInvoice}<span className="ui-k">{t.n}</span></div>
            <div className="ui-f"><span>{t.customer}</span><b className="js-type" data-text={t.ahsanAutos}></b></div>
            <div className="ui-f"><span>{t.items}</span><b>{t.n3Lines}</b></div>
            <div className="ui-f"><span>{t.salesTax18}</span><b>{t.rs7353}</b></div>
            <div className="ui-f ui-total"><span>{t.total}</span><b>{t.rs48200}</b></div>
            <div className="ui-btn js-issue"><span className="t1">{t.issueSync}</span><span className="t2">{t.syncedWithFbr}</span></div>
          </div>
        </figure>
        <figure className="h0-call h0-call--r" style={{ left: "1092px", top: "752px", width: "300px", "--cd": ".5s" }}>
          <figcaption><b>{s.stockCap1}</b>{s.stockCap2}</figcaption>
          <div className="ui ui-card ui-msg">
            <div className="um-h"><i className="um-wa" />{s.waTitle}<em>·</em><span>{s.waChan}</span></div>
            <div className="um-b">
              <i className="um-av" />
              <div>
                <div className="um-n"><b>{s.waApp}</b><span className="um-tag">{s.appTag}</span><time>{s.waTime}</time></div>
                <p className="um-t"><i />{s.waMsg}</p>
                <p className="um-s js-stock">{s.waSub}</p>
                <div className="ui-meter"><i className="js-meter" /></div>
                <div className="um-btns"><span className="um-b1">{s.createPo}</span><span>{s.snooze}</span><span>{s.openFinards}</span></div>
              </div>
            </div>
          </div>
        </figure>
        <Cursor />
      </div>

      {/* ---------------- 1 · Sync ---------------- */}
      <div className="h0-set" data-i="1">
        <p className="h0-cap" style={{ left: "536px" }}><b>{t.everyInvoice}</b>{t.syncsWith}<b>{t.fbrIris}</b><br />{t.inRealTime}<b>{t.praAndSrb}</b>{t.too}</p>
        <div className="ui ui-app" style={{ left: "536px", top: "680px", width: "856px" }}>
          <Bar crumbs={[t.finardsLite, t.taxSync]} right={<><span className="ui-chip">‹ {t.last30Minutes} ›</span>{live}</>} />
          <div className="ua-body">
            <Rail on={2} />
            <div className="ua-main">
              <div className="ua-kpis ua-kpis--s">
                <div><span>{t.fbrIris}</span><b className="js-count js-fbr" data-to="1284">{t.n0}</b><em className="ok">{t.syncedToday}</em></div>
                <div><span>{t.pra}</span><b className="js-count" data-to="212">{t.n0}</b><em className="ok">{t.syncedToday}</em></div>
                <div><span>{t.srb}</span><b className="js-count" data-to="188">{t.n0}</b><em className="ok">{t.syncedToday}</em></div>
                <div><span>{t.avgSyncTime}</span><b>{t.n041S}</b><em className="up">{t.n02S}</em></div>
              </div>
              <section className="ua-p">
                <PanelHead title={s.latency}><span className="ua-lg"><i className="c1" />p95<i className="dash a" />1 s<i className="dash r" />2 s</span><span className="ua-btn">{s.viewReport}</span></PanelHead>
                <svg className="ua-ch js-ch" data-ch="latency" width="530" height="92" />
              </section>
              <section className="ua-p">
                <PanelHead title={s.lanes}><span className="ua-lg"><i className="sq ok" />{s.ok}<i className="sq am" />{s.retried}</span></PanelHead>
                <svg className="ua-ch js-ch" data-ch="lanes" width="530" height="58" />
              </section>
              <section className="ua-p ua-tbl">
                <PanelHead title={s.syncLog}><span className="ua-mut">{t.invoicesS}</span></PanelHead>
                <div className="ui-log js-log" />
              </section>
            </div>
            <aside className="ua-side js-side">
              <div className="ua-sh"><span className="ua-mono js-side-no">INV-2041</span><span className="ui-st ok">{t.synced.replace(/"/g, "")}</span></div>
              <div className="ua-st2 ua-mono ua-req"><em>POST</em> /fbr/iris/invoices<small>{t.n200Ok412Ms}</small></div>
              <div className="ua-tabs"><b>{s.overview}</b><span>{s.request}</span><span>{s.activity}</span></div>
              <div className="ua-box">
                <div className="ua-f"><span>{s.authority}</span><b>{t.fbrIris}</b></div>
                <div className="ua-f"><span>{s.buyerNtn}</span><b className="ua-mono">4217753-1</b></div>
                <div className="ua-f"><span>{s.latencyF}</span><b className="ua-mono">412 ms</b></div>
                <div className="ua-f"><span>{s.attempts}</span><b className="ua-mono">1</b></div>
              </div>
              <div className="ua-box"><Steps s={s} /></div>
              <div className="ua-box ua-fbr">
                <div><span>{s.fbrNo}</span><b className="ua-mono">1129847ZXQ2041</b></div>
                <Qr />
              </div>
            </aside>
          </div>
          <div className="ui-menu ui-menu--in js-menu" style={{ left: "300px", top: "352px" }}>
            <div className="um-head ua-mono js-menu-no">{s.menuHead}</div>
            <div className="mi js-mi">{s.viewReceipt}</div>
            <div className="mi">{s.resend}</div>
            <div className="mi">{s.retry}</div>
          </div>
        </div>
        <figure className="h0-call" style={{ left: "40px", top: "830px", width: "520px", "--cd": ".25s" }}>
          <figcaption><b>{t.signedAndSent}</b>{t.theMoment}<br />{t.youPressIssue}</figcaption>
          <div className="ui ui-card ui-code">
            <div className="ui-h">{t.postFbrIrisInvoices}<span className="ui-st ok js-ok">{t.n200Ok412Ms}</span></div>
            <pre className="js-lines"><span><span className="k">{t.invoicenumber}</span>{t.sym2}<span className="s">{t.inv2041}</span>{t.sym3}</span><span><span className="k">{t.buyerntn}</span>{t.sym2}<span className="s">{t.n42177531}</span>{t.sym3}</span><span><span className="k">{t.items2}</span>{t.sym2}<span className="n">{t.n3}</span>{t.sym4}<span className="k">{t.totalsalevalue}</span>{t.sym2}<span className="n">{t.n40847}</span>{t.sym3}</span><span><span className="k">{t.taxcharged}</span>{t.sym2}<span className="n">{t.n7353}</span>{t.sym3}</span><span><span className="k">{t.fbrinvoicenumber}</span>{t.sym2}<span className="s">{t.n1129847zxq2041}</span>{t.sym3}</span><span><span className="k">{t.status}</span>{t.sym2}<span className="s">{t.synced}</span></span></pre>
          </div>
        </figure>
        <Cursor />
      </div>

      {/* ---------------- 2 · Analyze ---------------- */}
      <div className="h0-set" data-i="2">
        <p className="h0-cap" style={{ left: "769px" }}><b>{t.cystenceAi}</b>{t.spotsTrendsAnd}<br />{t.flagsWhat}<b>{t.needsAttention}</b></p>
        <div className="ui ui-app" style={{ left: "292px", top: "680px", width: "856px" }}>
          <Bar crumbs={[t.cystence, t.salesInsights]} right={<><span className="ui-chip">{t.allBranches}</span><span className="ui-chip">‹ {t.last30Days} ›</span></>} />
          <div className="ua-body">
            <Rail on={3} />
            <div className="ua-main">
              <section className="ua-p">
                <PanelHead title={s.grossMargin}><span className="ua-lg"><i className="c1" />{s.margin}<i className="dash a" />{s.target} 30%</span><span className="ua-btn">{s.viewReport}</span></PanelHead>
                <svg className="ua-ch js-ch" data-ch="margin" width="530" height="104" />
              </section>
              <section className="ua-p">
                <PanelHead title={s.byMargin}><span className="ua-lg"><i className="sq rd" />{s.flagged}<i className="sq gy" />{s.normal}</span><span className="ua-btn">{s.viewAll}</span></PanelHead>
                <svg className="ua-ch js-ch" data-ch="scatter" width="530" height="96" />
              </section>
              <section className="ua-p">
                <PanelHead title={s.cogs}><span className="ua-lg"><i className="sq bl" />{s.goods}<i className="sq gy" />{s.freight}</span></PanelHead>
                <svg className="ua-ch js-ch" data-ch="cogs" width="530" height="74" />
              </section>
            </div>
            <aside className="ua-side js-side">
              <div className="ua-sh"><span>{s.anomaly}</span><span className="ui-st bad">{s.high}</span></div>
              <div className="ua-st2">{s.marginDip}<small>{t.allBranches} › {t.karachi}</small></div>
              <div className="ua-tabs"><b>{s.overview}</b><span>{s.drivers}</span><span>{s.invoicesTitle}</span></div>
              <div className="ua-box"><p className="ua-desc">{s.anomalyDesc}</p></div>
              <div className="ua-box">
                <div className="ua-f"><span>{s.branch}</span><b>{t.karachi}</b></div>
                <div className="ua-f"><span>{s.detected}</span><b className="ua-mono">15 Nov · 09:12</b></div>
                <div className="ua-f"><span>{s.impact}</span><b className="ua-mono bad">−Rs 412k</b></div>
                <div className="ua-f"><span>{s.confidence}</span><b className="ua-mono">94%</b></div>
              </div>
              <div className="ua-box">
                <div className="ua-bh">{t.needsAttention2}<span className="ui-st warn">{t.n3}</span></div>
                <div className="ua-f"><span>{t.invoicesMissingBuyerNtn}</span><b>{t.n3}</b></div>
                <div className="ua-f"><span>{t.receivablesOver60Days}</span><b>{t.rs412k}</b></div>
                <div className="ua-f"><span>{t.supplierPriceChange}</span><b>{t.n41}</b></div>
              </div>
            </aside>
          </div>
        </div>
        <figure className="h0-call" style={{ left: "40px", top: "858px", width: "290px", "--cd": ".25s" }}>
          <figcaption><b>{t.askYourData}</b>{t.inPlainEnglish}<br />{t.orUrdu}</figcaption>
          <div className="ui ui-card ui-chat">
            <div className="ui-q js-q">{t.whyDidMarginDropIn}</div>
            <div className="ui-a"><b>{t.cystenceAi}</b><span className="ui-dots"><i></i><i></i><i></i></span><span className="js-type" data-text={t.fuelSurchargeFrom3Suppliers} data-speed="18"></span></div>
            <div className="ui-btn ui-btn--ghost js-after">{t.showThe3Suppliers}</div>
          </div>
        </figure>
        <figure className="h0-call h0-call--r" style={{ left: "1084px", top: "750px", width: "250px", "--cd": ".55s" }}>
          <figcaption><b>{s.aiCap1}</b>{s.aiCap2}</figcaption>
          <div className="ui ui-menu js-menu">
            <div className="um-head">{s.aboutAnomaly}</div>
            <div className="mi js-mi">{s.whyDrop}</div>
            <div className="mi">{s.showSuppliers}</div>
            <div className="mi">{s.seasonal}</div>
          </div>
        </figure>
        <Cursor />
      </div>

      {/* ---------------- 3 · Grow ---------------- */}
      <div className="h0-set" data-i="3">
        <p className="h0-cap" style={{ left: "1003px" }}>{t.measureGrowthAcrossBranches}<br />{t.with}<b>{t.liveBiDashboards}</b></p>
        <div className="ui ui-app" style={{ left: "533px", top: "680px", width: "856px" }}>
          <Bar crumbs={[t.cystence, t.branchPerformance]} right={<><span className="ui-chip">‹ {t.thisQuarter} ›</span>{live}</>} />
          <div className="ua-body">
            <Rail on={4} />
            <div className="ua-main">
              <section className="ua-p">
                <PanelHead title={s.revVsLast}><span className="ua-lg"><i className="c1" />{s.thisQ}<i className="dash g" />{s.lastQ}<i className="dash a" />{s.forecast}</span><span className="ua-btn">{s.viewReport}</span></PanelHead>
                <svg className="ua-ch js-ch" data-ch="revenue" width="530" height="108" />
              </section>
              <div className="ua-kpis">
                <div><span>{t.branches}</span><b className="js-count" data-to="6">{t.n0}</b><em className="up">{t.n1ThisYear}</em><svg className="js-spark" data-k="4" width="34" height="16" /></div>
                <div><span>{t.revenue}</span><b className="js-count" data-to="24.8" data-dec="1" data-pre="Rs " data-suf="M">{t.rs0}</b><em className="up">{t.n18}</em><svg className="js-spark" data-k="5" width="34" height="16" /></div>
                <div><span>{t.netProfit}</span><b className="js-count" data-to="3.9" data-dec="1" data-pre="Rs " data-suf="M">{t.rs0}</b><em className="up">{t.n11}</em><svg className="js-spark" data-k="6" width="34" height="16" /></div>
                <div><span>{t.stockTurns}</span><b className="js-count" data-to="7.2" data-dec="1" data-suf="×">{t.n0}</b><em className="up">{t.n06}</em><svg className="js-spark" data-k="7" width="34" height="16" /></div>
              </div>
              <section className="ua-p ua-br">
                <PanelHead title={t.revenueByBranch}><span className="ua-mut">{t.vsLastQuarter}</span></PanelHead>
                <div className="ub-h"><span>{s.branch}</span><span>{s.trend}</span><span /><span>{t.revenue}</span><span /></div>
                {[[t.hyderabad, "92%", t.rs71m, t.n22, "up"], [t.karachi, "84%", t.rs64m, t.n17, "up"], [t.lahore, "61%", t.rs46m, t.n14, "up"], [t.sukkur, "38%", t.rs29m, t.n9, "up"], [t.multan, "31%", t.rs23m, t.new, "new"]].map((r, i) => (
                  <div className="ub-r js-br" key={i} style={{ "--w": r[1], "--i": i }}>
                    <span>{r[0]}</span><svg className="js-spark" data-k={8 + i} width="58" height="14" /><i><s /></i><b>{r[2]}</b><em className={r[4]}>{r[3]}</em>
                  </div>
                ))}
              </section>
            </div>
            <aside className="ua-side js-side">
              <div className="ua-sh"><span>{t.hyderabad}</span><span className="ui-st ok">{s.topBranch}</span></div>
              <div className="ua-st2">{t.rs71m}<small>{t.n22} {t.vsLastQuarter}</small></div>
              <div className="ua-tabs"><b>{s.overview}</b><span>{s.items}</span><span>{s.activity}</span></div>
              <div className="ua-box">
                <div className="ua-f"><span>{t.netProfit}</span><b className="ua-mono">Rs 1.2M</b></div>
                <div className="ua-f"><span>{s.margin}</span><b className="ua-mono">31.8%</b></div>
                <div className="ua-f"><span>{t.stockTurns}</span><b className="ua-mono">8.1×</b></div>
              </div>
              <div className="ua-box">
                <div className="ua-bh">{s.topProducts}</div>
                <div className="ua-pb" style={{ "--w": "88%" }}><span>{s.p1}</span><b className="ua-mono">Rs 1.9M</b><i /></div>
                <div className="ua-pb" style={{ "--w": "64%" }}><span>{s.p2}</span><b className="ua-mono">Rs 1.4M</b><i /></div>
                <div className="ua-pb" style={{ "--w": "41%" }}><span>{s.p3}</span><b className="ua-mono">Rs 0.9M</b><i /></div>
              </div>
            </aside>
          </div>
        </div>
        <figure className="h0-call" style={{ left: "40px", top: "830px", width: "520px", "--cd": ".25s" }}>
          <figcaption><b>{t.planStockAndCash}</b>{t.with2}<br />{t.forecastsYouCanTrust}</figcaption>
          <div className="ui ui-card">
            <div className="ui-h">{t.forecastNext30Days}<span className="ui-st ok">{t.n92Confidence}</span></div>
            <svg className="ua-ch js-ch" data-ch="forecast" width="488" height="104" />
            <div className="ui-f"><span>{t.expectedRevenue}</span><b className="js-count" data-to="9.1" data-dec="1" data-pre="Rs " data-suf="M">{t.rs0}</b></div>
            <div className="ui-f"><span>{t.cashOnHandAtMonth}</span><b className="js-count" data-to="2.3" data-dec="1" data-pre="Rs " data-suf="M">{t.rs0}</b></div>
          </div>
        </figure>
        <Cursor />
      </div>
    </>
  );
}
