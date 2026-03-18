const FALLBACK_WUJU_API_KEY = "sk-NYzHkC8j8Z4YBAqWaDj0LJJD0SmfySzWSHBsHUcXF7WXgwaF";

const APP_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Structural Assessment Console</title>
    <style>
      :root {
        --bg:#f2efe9;
        --panel:rgba(255,252,248,.9);
        --ink:#2d2823;
        --muted:#6c665f;
        --line:rgba(45,40,35,.1);
        --brand:#8a5b36;
        --brand2:#5b707a;
        --shadow:0 26px 80px rgba(45,40,35,.12);
      }
      *{box-sizing:border-box}
      body{
        margin:0;color:var(--ink);font-family:"Helvetica Neue",Arial,sans-serif;
        background:
          radial-gradient(circle at 14% 14%, rgba(138,91,54,.15), transparent 24%),
          radial-gradient(circle at 84% 18%, rgba(91,112,122,.14), transparent 22%),
          linear-gradient(180deg,#fbf9f5,var(--bg));
      }
      .page{width:min(1380px,calc(100vw - 28px));margin:0 auto;padding:24px 0 56px}
      .hero,.panel,.card{background:var(--panel);border:1px solid var(--line);box-shadow:var(--shadow);backdrop-filter:blur(14px)}
      .hero{border-radius:30px;padding:28px}
      .panel,.card{border-radius:24px;padding:20px}
      .topbar,.row,.split{display:flex;gap:14px;flex-wrap:wrap;align-items:center;justify-content:space-between}
      .brand{text-transform:uppercase;letter-spacing:.18em;font-size:.8rem;color:var(--brand)}
      .chip{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:rgba(138,91,54,.1);color:var(--brand);font-size:.86rem}
      .hero-grid{display:grid;grid-template-columns:1.06fr .94fr;gap:24px;margin-top:18px;align-items:end}
      h1{margin:12px 0;font-size:clamp(3rem,5vw,5rem);line-height:.92;letter-spacing:-.05em;max-width:11ch}
      h2,h3,h4{margin-top:0}
      .lead,.sub,.mini{color:var(--muted);line-height:1.66}
      .hero-list,.overview,.triple{display:grid;gap:12px}
      .hero-list,.overview{grid-template-columns:repeat(3,minmax(0,1fr))}
      .triple{grid-template-columns:repeat(3,minmax(0,1fr))}
      .hero-item,.metric{padding:14px;border-radius:18px;background:rgba(255,255,255,.58);border:1px solid rgba(45,40,35,.08)}
      .hero-item strong,.metric span{display:block}
      .metric strong{display:block;margin-top:8px;font-size:1.35rem}
      .statbox{padding:22px;border-radius:24px;color:#fffdf9;background:linear-gradient(180deg,rgba(45,40,35,.98),rgba(138,91,54,.94))}
      .statbox small{text-transform:uppercase;letter-spacing:.12em;color:rgba(255,255,255,.72)}
      .statbox strong{display:block;font-size:2.5rem;margin:10px 0}
      .layout{display:grid;grid-template-columns:430px minmax(0,1fr);gap:18px;margin-top:20px;align-items:start}
      form{display:grid;gap:14px}
      .grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
      label{display:grid;gap:8px;font-size:.94rem}
      input,textarea,select{width:100%;font:inherit;color:var(--ink);padding:13px 14px;border-radius:16px;border:1px solid rgba(45,40,35,.12);background:rgba(255,255,255,.9)}
      textarea{min-height:140px;resize:vertical}
      button,.ghost{appearance:none;border:0;border-radius:999px;padding:13px 18px;font:inherit;cursor:pointer}
      button{background:var(--brand);color:white}
      .ghost{background:rgba(91,112,122,.12);color:var(--brand2)}
      button[disabled]{opacity:.72;cursor:progress}
      .results,.stack{display:grid;gap:16px}
      .board{display:grid;grid-template-columns:1.05fr .95fr;gap:16px}
      .pill{display:inline-flex;padding:7px 10px;border-radius:999px;background:rgba(138,91,54,.1);border:1px solid rgba(138,91,54,.12);color:#80512d;font-size:.84rem}
      .callout,.warn{padding:14px;border-radius:18px}
      .callout{background:rgba(138,91,54,.08);border:1px solid rgba(138,91,54,.16)}
      .warn{background:rgba(91,112,122,.08);border:1px solid rgba(91,112,122,.16)}
      .campaign{padding-top:16px;margin-top:16px;border-top:1px solid rgba(45,40,35,.08)}
      .campaign:first-of-type{margin-top:0;padding-top:0;border-top:0}
      .ad-image{width:100%;display:block;margin-top:12px;border-radius:18px;border:1px solid rgba(45,40,35,.08)}
      .loading,.error{display:none}
      .loading{color:var(--brand)}
      .error{color:#a52818}
      @media (max-width:1120px){.hero-grid,.layout,.board,.grid-2,.hero-list,.overview,.triple{grid-template-columns:1fr}h1{max-width:none}}
    </style>
  </head>
  <body>
    <div class="page">
      <section class="hero">
        <div class="topbar">
          <div class="brand">Structural Assessment Console</div>
          <div class="chip">Inspection triage, severity scoring, landlord path, finance framing, media assets</div>
        </div>
        <div class="hero-grid">
          <div>
            <div class="chip">For foundation repair teams, slab specialists, basement stabilization crews, and commercial estimators</div>
            <h1>Turn a shaky lead into a confident inspection close.</h1>
            <p class="lead">This rework replaces the old foundation promo page with a structural assessment console. It turns lead intake into severity framing, homeowner or landlord talk tracks, inspection pathing, finance-safe positioning, estimate ladders, objection handling, and campaign assets a real foundation team can use.</p>
            <div class="hero-list">
              <div class="hero-item"><strong>Inspection control</strong><span class="mini">Separates cosmetic concern leads from true settlement and stabilization opportunities.</span></div>
              <div class="hero-item"><strong>Sales support</strong><span class="mini">Outputs scripts for homeowner fear reduction, landlord logic, and financing-sensitive closes.</span></div>
              <div class="hero-item"><strong>Creative support</strong><span class="mini">Generates visual concepts and short video hooks for inspection and trust-building campaigns.</span></div>
            </div>
          </div>
          <div class="statbox">
            <small>Suggested Pricing</small>
            <strong>$900/mo</strong>
            <div class="mini" style="color:rgba(255,253,249,.84)">Per metro or estimator team, plus setup for inspection scripts, severity scoring, and landlord/commercial follow-up flows.</div>
          </div>
        </div>
      </section>

      <section class="layout">
        <section class="panel">
          <h2>Build Assessment Pack</h2>
          <p class="sub">Fill this like a real inspection intake. The output is for closer control and estimate flow, not generic ad copy.</p>
          <form id="consoleForm">
            <div class="grid-2">
              <label>Company name<input name="companyName" placeholder="SolidBase Structural" required /></label>
              <label>Market<input name="market" placeholder="Dallas, TX" required /></label>
            </div>
            <div class="grid-2">
              <label>Lead type
                <select name="leadType">
                  <option>Homeowner inspection</option>
                  <option>Landlord / investor</option>
                  <option>Commercial / multi-unit</option>
                  <option>Realtor transaction lead</option>
                </select>
              </label>
              <label>Primary symptom
                <select name="symptom">
                  <option>Wall cracks / doors sticking</option>
                  <option>Slab settlement</option>
                  <option>Basement bowing / moisture</option>
                  <option>General structural concern</option>
                </select>
              </label>
            </div>
            <div class="grid-2">
              <label>Severity impression
                <select name="severity">
                  <option>Early concern</option>
                  <option>Visible movement</option>
                  <option>Urgent stabilization concern</option>
                </select>
              </label>
              <label>Finance posture
                <select name="finance">
                  <option>Monthly payment options available</option>
                  <option>Limited financing</option>
                  <option>Cash / capex buyers mostly</option>
                </select>
              </label>
            </div>
            <div class="grid-2">
              <label>Referral source
                <select name="referralSource">
                  <option>Google / direct homeowner</option>
                  <option>Realtor referral</option>
                  <option>Contractor / plumber referral</option>
                  <option>Property manager / landlord</option>
                </select>
              </label>
              <label>Inspection speed
                <select name="inspectionSpeed">
                  <option>Same week</option>
                  <option>1-2 weeks</option>
                  <option>Schedule consult first</option>
                </select>
              </label>
            </div>
            <label>Optional property image URL<input name="imageUrl" type="url" placeholder="https://..." /></label>
            <label>Business notes<textarea name="notes" placeholder="We want cleaner homeowner fear handling, stronger landlord/commercial positioning, and better estimate acceptance for real stabilization jobs without sounding alarmist." required></textarea></label>
            <div class="row">
              <button id="submitBtn" type="submit">Build Structural Console</button>
              <button id="demoBtn" type="button" class="ghost">Load demo</button>
            </div>
            <div id="loading" class="loading">Building assessment, estimate, and media assets...</div>
            <div id="error" class="error"></div>
          </form>
        </section>

        <section class="results">
          <div id="empty" class="card">
            <h2>No assessment pack yet</h2>
            <p class="sub">Generate one to get inspection framing, estimate paths, scripts, follow-up, and campaign angles.</p>
          </div>
          <div id="results" hidden></div>
        </section>
      </section>
    </div>

    <script>
      const form = document.getElementById("consoleForm");
      const submitBtn = document.getElementById("submitBtn");
      const demoBtn = document.getElementById("demoBtn");
      const loading = document.getElementById("loading");
      const error = document.getElementById("error");
      const empty = document.getElementById("empty");
      const results = document.getElementById("results");

      demoBtn.addEventListener("click", () => {
        form.companyName.value = "SolidBase Structural";
        form.market.value = "Dallas, TX";
        form.leadType.value = "Homeowner inspection";
        form.symptom.value = "Wall cracks / doors sticking";
        form.severity.value = "Visible movement";
        form.finance.value = "Monthly payment options available";
        form.referralSource.value = "Realtor referral";
        form.inspectionSpeed.value = "Same week";
        form.imageUrl.value = "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=1200&q=80";
        form.notes.value = "We want cleaner homeowner fear handling, stronger landlord/commercial positioning, and better estimate acceptance for real stabilization jobs without sounding alarmist.";
      });

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        submitBtn.disabled = true;
        loading.style.display = "block";
        error.style.display = "none";
        try {
          const payload = Object.fromEntries(new FormData(form).entries());
          const response = await fetch("/api/console", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error || "Generation failed");
          render(data);
          empty.hidden = true;
          results.hidden = false;
        } catch (err) {
          error.textContent = err.message || "Unknown error";
          error.style.display = "block";
        } finally {
          submitBtn.disabled = false;
          loading.style.display = "none";
        }
      });

      function render(data) {
        const campaigns = (data.campaigns || []).map((item) => (
          '<div class="campaign"><h4>' + e(item.name) + '</h4>' +
          '<p class="mini"><strong>Headline:</strong> ' + e(item.headline) + '</p>' +
          '<p class="mini"><strong>Angle reason:</strong> ' + e(item.angleReason) + '</p>' +
          '<p class="mini"><strong>CTA:</strong> ' + e(item.cta) + '</p>' +
          '<p class="mini"><strong>Visual prompt:</strong> ' + e(item.visualPrompt) + '</p>' +
          '<p class="mini"><strong>Video hook:</strong> ' + e(item.videoPrompt) + '</p>' +
          list(item.storyboard || []) + '</div>'
        )).join("");
        const planCards = (data.estimatePlan?.pathOptions || []).map((item) => (
          '<div class="card"><h4>' + e(item.name) + '</h4><p class="mini"><strong>Best for:</strong> ' + e(item.bestFor) + '</p><div class="mini"><strong>Includes:</strong></div>' + list(item.includes || []) + '</div>'
        )).join("");
        const heroImage = data.media?.heroImageUrl ? '<img class="ad-image" src="' + e(data.media.heroImageUrl) + '" alt="Foundation concept image" />' : '';
        const mediaStatus = data.media?.statusNote ? '<div class="' + (data.media.heroImageUrl ? 'callout' : 'warn') + '"><strong>Media status:</strong> ' + e(data.media.statusNote) + '</div>' : '';
        const trust = (data.scoreboard?.trustPoints || []).map((item) => '<span class="pill">' + e(item) + '</span>').join("");
        results.innerHTML =
          '<div class="overview">' +
            metric("Severity score", data.scoreboard?.severityScore + "/100") +
            metric("Primary path", data.summary?.recommendedPath || "") +
            metric("Upsell path", data.summary?.upsellPath || "") +
            metric("Image ready", data.media?.heroImageUrl ? "1 concept" : "No usable image") +
          '</div>' +
          '<div class="board">' +
            '<div class="stack">' +
              '<section class="card"><h3>Assessment Summary</h3>' +
              '<p class="mini"><strong>Company:</strong> ' + e(data.summary?.companyName || "") + '</p>' +
              '<p class="mini"><strong>Market:</strong> ' + e(data.summary?.market || "") + '</p>' +
              '<p class="mini"><strong>Lead story:</strong> ' + e(data.summary?.leadStory || "") + '</p>' +
              '<p class="mini"><strong>Close move:</strong> ' + e(data.summary?.closeMove || "") + '</p>' +
              '<div style="margin-top:12px">' + trust + '</div></section>' +
              '<section class="card"><h3>Inspection Narrative</h3>' +
              '<p class="mini"><strong>Inspection framing:</strong> ' + e(data.inspectionNarrative?.inspectionFraming || "") + '</p>' +
              '<p class="mini"><strong>Homeowner / buyer talk track:</strong> ' + e(data.inspectionNarrative?.buyerTalkTrack || "") + '</p>' +
              '<p class="mini"><strong>Severity wording:</strong> ' + e(data.inspectionNarrative?.severityWording || "") + '</p>' +
              '<p class="mini"><strong>Estimate transition:</strong> ' + e(data.inspectionNarrative?.estimateTransition || "") + '</p>' +
              '</section>' +
              '<section class="card"><h3>Sales Scripts</h3>' +
              '<p class="mini"><strong>Inspection opener:</strong> ' + e(data.salesAssets?.inspectionScript || "") + '</p>' +
              '<p class="mini"><strong>Referral follow-up:</strong> ' + e(data.salesAssets?.referralFollowUp || "") + '</p>' +
              '<p class="mini"><strong>SMS:</strong> ' + e(data.salesAssets?.smsFollowUp || "") + '</p>' +
              '<p class="mini"><strong>Email subject:</strong> ' + e(data.salesAssets?.emailSubject || "") + '</p>' +
              '<p class="mini"><strong>Email body:</strong> ' + e(data.salesAssets?.emailBody || "") + '</p>' +
              '<div class="mini"><strong>Objection handling:</strong></div>' + list(data.salesAssets?.objectionHandling || []) + '</section>' +
            '</div>' +
            '<div class="stack">' +
              '<section class="card"><h3>Estimate Paths</h3><div class="triple">' + planCards + '</div>' +
              '<div class="callout" style="margin-top:14px"><strong>Finance hook:</strong> ' + e(data.estimatePlan?.financeHook || "") + '</div>' +
              '<div class="warn" style="margin-top:12px"><strong>Compliance note:</strong> ' + e(data.estimatePlan?.complianceNote || "") + '</div></section>' +
              '<section class="card"><h3>Campaign Angles</h3>' + campaigns + '</section>' +
              '<section class="card"><h3>Launch Plan</h3>' +
              '<div class="mini"><strong>This week:</strong></div>' + list(data.launchPlan?.thisWeek || []) +
              '<div class="mini"><strong>Next 30 days:</strong></div>' + list(data.launchPlan?.next30Days || []) +
              '<div class="mini"><strong>KPIs:</strong></div>' + list(data.launchPlan?.kpis || []) + '</section>' +
              '<section class="card"><h3>Media Concept</h3>' +
              '<p class="mini"><strong>Primary visual prompt:</strong> ' + e(data.media?.primaryVisualPrompt || "") + '</p>' +
              '<p class="mini"><strong>Video hook:</strong> ' + e(data.media?.videoHook || "") + '</p>' +
              '<div class="mini"><strong>Storyboard:</strong></div>' + list(data.media?.storyboard || []) +
              mediaStatus + heroImage + '</section>' +
            '</div></div>';
      }
      function metric(label, value) { return '<div class="metric"><span>' + e(label) + '</span><strong>' + e(value || "") + '</strong></div>'; }
      function list(items) { if (!Array.isArray(items) || !items.length) return '<div class="mini">No items returned.</div>'; return '<ol>' + items.map((item) => '<li class="mini">' + e(item) + '</li>').join("") + '</ol>'; }
      function e(value) { return String(value ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"); }
    </script>
  </body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/") return new Response(APP_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    if (request.method === "POST" && (url.pathname === "/api/console" || url.pathname === "/api/promo-pack")) {
      try {
        const payload = await request.json();
        const notes = String(payload.notes || "").trim();
        if (!notes) return json({ error: "Business notes are required." }, 400);
        const workspace = await buildWorkspace({
          companyName: String(payload.companyName || "Foundation company").trim(),
          market: String(payload.market || "Local market").trim(),
          leadType: String(payload.leadType || "Homeowner inspection"),
          symptom: String(payload.symptom || "General structural concern"),
          severity: String(payload.severity || "Early concern"),
          finance: String(payload.finance || "Limited financing"),
          referralSource: String(payload.referralSource || "Google / direct homeowner"),
          inspectionSpeed: String(payload.inspectionSpeed || "1-2 weeks"),
          notes,
          imageUrl: String(payload.imageUrl || "").trim()
        });
        if (url.pathname === "/api/promo-pack") {
          return json({
            summary: {
              targetBuyer: workspace.summary.leadStory,
              positioning: workspace.summary.closeMove,
              bestUse: workspace.launchPlan.thisWeek.join(" ")
            },
            promos: workspace.campaigns.map((item) => ({
              name: item.name,
              headline: item.headline,
              subcopy: item.angleReason,
              cta: item.cta,
              visualPrompt: item.visualPrompt,
              editPrompt: item.editPrompt,
              videoPrompt: item.videoPrompt,
              storyboard: item.storyboard
            })),
            launchMoves: workspace.launchPlan.thisWeek,
            serviceOffer: {
              packageName: "Structural Assessment Console",
              priceIdea: "$900-$1700 monthly plus setup",
              upsell: "Add inspection forms, financing pages, commercial follow-up, and estimator scorecards."
            },
            promoCount: workspace.campaigns.length,
            imageCount: workspace.media.heroImageUrl ? 1 : 0,
            videoReadyCount: workspace.campaigns.filter((item) => item.videoPrompt).length
          });
        }
        return json(workspace);
      } catch (error) {
        return json({ error: error.message || "Failed to build structural workspace." }, 500);
      }
    }
    return new Response("Not found", { status: 404 });
  }
};

async function buildWorkspace(input) {
  const strategy = buildStrategy(input);
  const media = await buildMedia(strategy.primaryCampaign, input.imageUrl);
  return {
    summary: {
      companyName: input.companyName,
      market: input.market,
      recommendedPath: strategy.recommendedPath,
      upsellPath: strategy.upsellPath,
      leadStory: strategy.leadStory,
      closeMove: strategy.closeMove
    },
    scoreboard: strategy.scoreboard,
    inspectionNarrative: strategy.inspectionNarrative,
    salesAssets: strategy.salesAssets,
    estimatePlan: strategy.estimatePlan,
    campaigns: strategy.campaigns,
    launchPlan: strategy.launchPlan,
    media
  };
}

function buildStrategy(input) {
  const urgent = input.severity.includes("Urgent");
  const visible = input.severity.includes("Visible");
  const landlord = input.leadType.includes("Landlord") || input.referralSource.includes("Property manager");
  const commercial = input.leadType.includes("Commercial");
  const realtor = input.referralSource.includes("Realtor");
  const financeAvailable = input.finance.includes("Monthly");
  const fastInspection = input.inspectionSpeed.includes("Same week");

  const severityScore = Math.min(96, 52 + (urgent ? 18 : visible ? 10 : 3) + (landlord ? 6 : 0) + (commercial ? 8 : 0) + (financeAvailable ? 5 : 0) + (fastInspection ? 5 : 0));
  const recommendedPath = urgent ? "Lead with same-week structural assessment and movement documentation." : commercial ? "Lead with a scoped inspection and reporting path that fits asset protection and budget planning." : "Lead with a homeowner-safe inspection that reduces fear and clarifies whether repair is actually needed.";
  const upsellPath = commercial ? "Use phased stabilization and reporting as the path to higher-value close." : landlord ? "Move from inspection into durable tenant-protection / resale-stability framing." : "Use financing or staged scope only after inspection trust is earned.";
  const leadStory = landlord ? "Lead likely cares about property value, tenant issues, and preventing a small issue from becoming a large asset problem." : commercial ? "Lead cares about risk management, scope control, and documentation." : "Lead is worried about cracks, sticking doors, or settlement signs and needs calm clarity, not scare tactics.";
  const closeMove = realtor ? "Use objective wording, inspection clarity, and transaction-safe communication instead of alarmist language." : urgent ? "Use speed, documentation, and clear next steps to convert concern into inspection approval." : "Use education and scope clarity to separate real repair work from cosmetic worry.";

  const campaignOne = {
    name: "Early Warning Inspection",
    headline: "Find Out Whether Those Cracks Mean Real Movement or Not",
    angleReason: "Works because homeowners want clarity before they commit to expensive repair conversations.",
    cta: "Book Foundation Inspection",
    visualPrompt: "Foundation specialist inspecting residential cracks and settlement signs at a home exterior, trustworthy structural assessment campaign image.",
    editPrompt: "Turn this property image into a foundation inspection ad with overlay text 'Know What Your Foundation Is Telling You'.",
    videoPrompt: "Vertical ad showing cracks, inspector walkthrough, and homeowner clarity with text 'Get a Real Foundation Answer'.",
    storyboard: [
      "Shot 1: Crack concern with text 'Should You Be Worried About This?'",
      "Shot 2: Inspector reviewing signs with overlay 'Clear Structural Assessment'",
      "Shot 3: Homeowner relief with text 'Book Your Inspection'"
    ]
  };
  const campaignTwo = {
    name: urgent ? "Movement Needs Action" : "Settlement Clarity Path",
    headline: urgent ? "Stop Letting Visible Movement Turn Into Bigger Structural Costs" : "Show Homeowners the Difference Between Cosmetic Cracks and Structural Movement",
    angleReason: "Works because the buyer needs a severity framework, not just a scary diagnosis.",
    cta: "See Severity Assessment",
    visualPrompt: "Foundation repair estimator documenting slab settlement and level readings at a residential property, premium structural repair campaign image.",
    editPrompt: "Turn this job-site image into a settlement-evaluation ad with overlay text 'See the Severity Clearly'.",
    videoPrompt: "Vertical ad showing visible movement signs, level check, and a clear action path with text 'Know the Severity'.",
    storyboard: [
      "Shot 1: Visible movement sign with text 'Is This Getting Worse?'",
      "Shot 2: Measurement and assessment with overlay 'Severity Matters'",
      "Shot 3: Clear next-step plan with text 'Get a Real Evaluation'"
    ]
  };
  const campaignThree = {
    name: commercial || landlord ? "Asset Protection Stabilization" : "Finance-Friendly Structural Fix",
    headline: commercial || landlord ? "Protect the Property Value With a Clear Stabilization Plan" : "Make the Repair Decision Easier With a Clear Payment and Scope Path",
    angleReason: commercial || landlord ? "Works because asset-minded buyers care about control, documentation, and scope more than emotional urgency." : "Works because large structural repairs often die on payment anxiety before trust is established.",
    cta: commercial || landlord ? "Book Property Review" : "See Repair Options",
    visualPrompt: commercial || landlord ? "Structural repair team reviewing multi-unit or investment property foundation issues, professional asset-protection campaign image." : "Foundation repair advisor presenting clear scope and financing options to homeowners, confident consultation campaign image.",
    editPrompt: commercial || landlord ? "Turn this property image into a stabilization planning ad with overlay text 'Protect Your Property Value'." : "Turn this inspection image into a financing-first repair ad with overlay text 'Clear Repair Options'.",
    videoPrompt: commercial || landlord ? "Vertical ad showing property concern, structural planning, and stabilized confidence with text 'Protect the Asset'." : "Vertical ad showing estimate hesitation, financing clarity, and repair decision confidence with text 'Move Forward Clearly'.",
    storyboard: [
      "Shot 1: Property concern with text 'What Happens If You Wait Too Long?'",
      "Shot 2: Review and planning with overlay 'Clear Stabilization Path'",
      "Shot 3: Decision confidence with text 'See Your Repair Options'"
    ]
  };

  return {
    recommendedPath,
    upsellPath,
    leadStory,
    closeMove,
    primaryCampaign: campaignOne,
    scoreboard: {
      severityScore,
      urgencyBand: urgent ? "Urgent stabilization concern" : visible ? "Visible movement concern" : "Early-stage concern",
      trustPoints: [
        fastInspection ? "Same-week inspection speed" : "Structured consult timing",
        financeAvailable ? "Monthly payment framing" : "Scope-first estimate framing",
        commercial ? "Commercial reporting fit" : landlord ? "Landlord asset language" : "Homeowner-safe education",
        realtor ? "Transaction-safe wording" : "Severity-first assessment"
      ]
    },
    inspectionNarrative: {
      inspectionFraming: "Start by clarifying what is observed, what may be cosmetic, what suggests movement, and what the inspection will confirm.",
      buyerTalkTrack: landlord || commercial ? "Anchor on property protection, documentation, and decision control." : "Lower fear first, then explain why clarity matters more than panic.",
      severityWording: urgent ? "Use direct but measured language: visible movement and delayed action can increase repair complexity." : "Use educational wording: some signs are minor, some are structural, and the goal is to know the difference.",
      estimateTransition: financeAvailable ? "Once severity is clear, move into a phased or financed scope discussion instead of dropping a big number cold." : "Move from inspection findings into clear scope tiers, not a single overwhelming estimate."
    },
    salesAssets: {
      inspectionScript: `Thanks for contacting ${input.companyName}. The first goal is to understand whether what you are seeing is early concern, active movement, or something more serious. We can help clarify that in ${input.market} without jumping straight to worst-case assumptions.`,
      referralFollowUp: realtor ? "We will keep the wording measured, document what we observe, and give the client a clear next step without destabilizing the transaction unnecessarily." : landlord || commercial ? "We will document observed conditions, prioritize what matters first, and keep the scope clear so the property decision stays controlled." : "We will confirm what signs are present, what urgency level makes sense, and the best inspection next step.",
      smsFollowUp: `This is ${input.companyName}. Based on what you shared about ${input.symptom.toLowerCase()}, the next step is a clear structural assessment so you know whether this is early concern or a real repair issue. Want us to send inspection times?`,
      emailSubject: "Your foundation inspection and next step",
      emailBody: `Thanks for contacting ${input.companyName}. Our goal is to give you a clearer structural picture before you overreact or delay too long. We will assess the signs you described, explain what matters most, and map the right repair path if needed.`,
      objectionHandling: [
        "Maybe it is nothing: agree that not every crack is structural, then explain why the inspection exists to separate cosmetic from serious.",
        "It sounds expensive: delay price until severity and scope are clear, then use tiered options or payment framing.",
        "I need more quotes: position clarity, documentation, and scope control as the real comparison point.",
        "I am not ready yet: anchor on inspection now, decision after facts."
      ]
    },
    estimatePlan: {
      pathOptions: [
        {
          name: "Inspection Only",
          bestFor: "Early-stage or uncertain leads that need clarity before repair commitment.",
          includes: ["On-site review","Severity explanation","Photo or finding summary","Next-step recommendation"]
        },
        {
          name: "Targeted Stabilization",
          bestFor: "Leads with visible movement or limited-scope structural needs.",
          includes: ["Focused repair scope","Priority-area stabilization","Clear tiered estimate","Outcome framing"]
        },
        {
          name: commercial || landlord ? "Asset Protection Plan" : "Full Repair Path",
          bestFor: commercial || landlord ? "Properties where long-term asset stability and reporting matter." : "Leads with stronger structural needs or wider-scope movement concerns.",
          includes: ["Broader scope plan","Documentation logic","Phased or premium option set","Higher-confidence close path"]
        }
      ],
      financeHook: financeAvailable ? "Use monthly-payment framing only after the inspection makes the problem feel concrete and legitimate." : "Use scope tiers and prioritization to make cost feel manageable without leaning too hard on financing.",
      complianceNote: "Do not overstate structural danger or promise exact engineering outcomes without qualified basis."
    },
    campaigns: [campaignOne, campaignTwo, campaignThree],
    launchPlan: {
      thisWeek: [
        "Create one homeowner inspection page, one movement-severity page, and one landlord/commercial stabilization page.",
        "Train estimators to separate fear-reduction, severity framing, and price discussion into distinct stages.",
        "Launch separate follow-up for realtor, landlord, and direct-homeowner sources."
      ],
      next30Days: [
        "Track inspection-booked rate, estimate acceptance rate, and financing-assisted close rate.",
        "Collect three case stories split across cosmetic-vs-structural clarity, visible movement fixes, and landlord/commercial stabilization.",
        "Build remarketing around cracks, sticking doors, slab movement, and property-value protection."
      ],
      kpis: ["Inspection booking rate","Estimate acceptance rate","Severity-to-close rate","Referral partner response rate"]
    }
  };
}

async function buildMedia(primaryCampaign, imageUrl) {
  try {
    if (imageUrl) {
      const edited = await editImage(primaryCampaign, imageUrl);
      return { primaryVisualPrompt: primaryCampaign.visualPrompt, videoHook: primaryCampaign.videoPrompt, storyboard: primaryCampaign.storyboard, heroImageUrl: edited.imageUrl, statusNote: edited.statusNote };
    }
    const generated = await generateImage(primaryCampaign);
    return { primaryVisualPrompt: primaryCampaign.visualPrompt, videoHook: primaryCampaign.videoPrompt, storyboard: primaryCampaign.storyboard, heroImageUrl: generated.imageUrl, statusNote: generated.statusNote };
  } catch (error) {
    return { primaryVisualPrompt: primaryCampaign.visualPrompt, videoHook: primaryCampaign.videoPrompt, storyboard: primaryCampaign.storyboard, heroImageUrl: "", statusNote: `Image pipeline unavailable: ${error.message}` };
  }
}

async function editImage(campaign, imageUrl) {
  const sourceResponse = await fetch(imageUrl, { signal: AbortSignal.timeout(10000) });
  if (!sourceResponse.ok) throw new Error(`Unable to fetch source image (${sourceResponse.status})`);
  const contentType = sourceResponse.headers.get("content-type") || "image/jpeg";
  const extension = contentType.includes("png") ? "png" : "jpg";
  const imageBlob = await sourceResponse.blob();
  const form = new FormData();
  form.append("model", "grok-imagine-1.0-edit");
  form.append("prompt", campaign.editPrompt || campaign.visualPrompt);
  form.append("size", "1024x1792");
  form.append("image", new File([imageBlob], `source.${extension}`, { type: contentType }));
  const response = await fetch("https://wuju.de5.net/v1/images/edits", {
    method: "POST",
    signal: AbortSignal.timeout(18000),
    headers: { authorization: `Bearer ${FALLBACK_WUJU_API_KEY}` },
    body: form
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Edit failed (${response.status}): ${text.slice(0,220)}`);
  }
  const data = await response.json();
  const value = data?.data?.[0]?.url || data?.data?.[0]?.b64_json;
  if (!isUsableImageValue(value)) return { imageUrl: "", statusNote: "Image edit completed, but no usable image was returned." };
  return { imageUrl: normalizeImage(value), statusNote: "Used source image edit flow." };
}

async function generateImage(campaign) {
  const response = await fetch("https://wuju.de5.net/v1/images/generations", {
    method: "POST",
    signal: AbortSignal.timeout(18000),
    headers: { "content-type": "application/json", authorization: `Bearer ${FALLBACK_WUJU_API_KEY}` },
    body: JSON.stringify({ model: "grok-imagine-1.0", prompt: campaign.visualPrompt, size: "1024x1792" })
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Generation failed (${response.status}): ${text.slice(0,220)}`);
  }
  const data = await response.json();
  const value = data?.data?.[0]?.url || data?.data?.[0]?.b64_json;
  if (!isUsableImageValue(value)) return { imageUrl: "", statusNote: "Image generation completed, but no usable image was returned." };
  return { imageUrl: normalizeImage(value), statusNote: "Used text-to-image generation flow." };
}

function isUsableImageValue(value) {
  if (!value || typeof value !== "string") return false;
  const normalized = value.trim().toLowerCase();
  return normalized !== "null" && normalized !== "undefined" && normalized !== "error";
}
function normalizeImage(value) { return value.startsWith("http") ? value : `data:image/png;base64,${value}`; }
function json(data, status = 200) { return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8" } }); }
