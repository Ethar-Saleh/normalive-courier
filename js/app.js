(function () {
  'use strict';

  const content = window.SHOWCASE_CONTENT;
  const appRoot = document.querySelector('#showcase-app');
  let noticeTimer;

  const icons = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6" /></svg>',
    chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>',
    door: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 14 16 5l10 9v12H6V14Z" /><path d="M13 26v-7h6v7" /><path d="M16 5v4" /></svg>',
    counter: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 13h22M7 13v13h18V13M7 13l2-6h14l2 6M11 18h10M11 26v-5h10v5" /></svg>',
    merchant: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 12h20v15H6zM4 12l3-7h18l3 7M9 12v15M23 12v15M16 17v10" /></svg>',
    courier: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 8h14v15H5zM19 13h5l4 5v5h-9zM9 27a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM24 27a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /></svg>',
    lifecycle: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 5a11 11 0 1 1-9.4 5.3M16 5l-3 4M16 5l4 2" /></svg>',
    finance: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 9h19a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3V9ZM5 9V7a3 3 0 0 1 3-3h15v5M22 17h5" /><circle cx="22" cy="17" r="1" /></svg>',
    control: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="9" /><path d="M16 16l5-5M16 4v-2M16 30v-2M4 16H2M30 16h-2" /></svg>',
    staff: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="12" cy="10" r="4" /><path d="M4 27c.5-5 3.2-8 8-8s7.5 3 8 8M22 8a4 4 0 0 1 0 8M24 19c2.5.8 3.8 3.3 4 6" /></svg>',
    vehicle: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 8h15v15H4zM19 13h5l4 5v5H19zM8 27a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM24 27a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /></svg>',
    register: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="10" r="4" /><path d="M8 27c.6-5 3.2-8 8-8s7.4 3 8 8M24 10h6M27 7v6" /></svg>',
    approve: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 5h18v22H7zM11 11h10M11 16h5M11 22l3 3 7-7" /></svg>',
    configure: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 8h22M5 16h22M5 24h22" /><circle cx="12" cy="8" r="2.5" /><circle cx="21" cy="16" r="2.5" /><circle cx="15" cy="24" r="2.5" /></svg>',
    live: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28s9-8.2 9-15A9 9 0 1 0 7 13c0 6.8 9 15 9 15Z" /><circle cx="16" cy="13" r="3" /><path d="M25 6l3 3M28 6v3h-3" /></svg>',
    branch: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 5h18v22H7zM11 11h10M11 16h10M11 21h6" /></svg>',
    prices: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 8h20v18H6zM10 5h12M10 13h12M10 18h6" /></svg>',
    payments: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="8" width="24" height="17" rx="2" /><path d="M4 13h24M9 19h5" /></svg>',
    pickup: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 8h14v15H5zM19 13h5l4 5v5h-9zM9 27a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM24 27a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /><path d="M8 12h6M8 16h4" /></svg>',
    shuttle: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 9h19M22 5l4 4-4 4M26 23H7M10 19l-4 4 4 4" /><circle cx="9" cy="9" r="2" /><circle cx="23" cy="23" r="2" /></svg>',
    delivery: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 8h16v15H4zM20 13h5l3 4v6h-8zM8 27a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM24 27a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /><path d="M8 12h8" /></svg>',
    calendar: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="7" width="22" height="20" rx="2" /><path d="M10 4v6M22 4v6M5 13h22M10 18h4M18 18h4M10 23h4" /></svg>',
    scan: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 5H5v6M25 5h2v6M7 27H5v-6M25 27h2v-6M9 16h14M12 12v8M16 12v8M20 12v8" /></svg>',
    hub: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 27V12l11-7 11 7v15M9 27V16h14v11M13 21h6M16 5v5" /></svg>',
    bag: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 10h18v17H7zM11 10V7a5 5 0 0 1 10 0v3M10 15h12M16 15v5" /></svg>',
    route: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="7" cy="24" r="3" /><circle cx="25" cy="8" r="3" /><path d="M10 24h5a5 5 0 0 0 5-5v-6a5 5 0 0 1 5-5" /></svg>',
    dispatch: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 8h14v15H5zM19 13h5l4 5v5h-9zM9 27a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM24 27a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /><path d="M23 5v6M20 8h6" /></svg>',
    confirm: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" /><path d="m10 16 4 4 8-9" /></svg>'
  };

  function icon(name) { return icons[name] || icons.configure; }

  function showNotice(message) {
    let notice = document.querySelector('#navigation-notice');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'navigation-notice';
      notice.className = 'navigation-notice';
      notice.setAttribute('role', 'status');
      notice.setAttribute('aria-live', 'polite');
      document.body.appendChild(notice);
    }
    notice.textContent = message;
    notice.hidden = false;
    window.clearTimeout(noticeTimer);
    noticeTimer = window.setTimeout(function () { notice.hidden = true; }, 3200);
  }

  function brandHero() {
    return '<section class="hero" aria-labelledby="page-title"><div class="hero-mark" aria-hidden="true"></div><h1 id="page-title">NormaLive Courier Management</h1><p class="hero-subtitle">End-to-end courier management solution</p></section>';
  }

  function shippingMethods() {
    return '<section class="shipping-methods" aria-labelledby="shipping-title"><h2 id="shipping-title">Supported Shipping Methods</h2><div class="shipping-method-list">' + content.shippingMethods.map(function (method) {
      return '<div class="shipping-method"><div class="shipping-route"><span>' + icon(method.from) + '</span><span class="arrow">' + icons.arrow + '</span><span>' + icon(method.to) + '</span></div><div class="shipping-method-label">' + method.label + '</div></div>';
    }).join('') + '</div></section>';
  }

  function renderHome() {
    appRoot.innerHTML = brandHero() + shippingMethods() + '<div class="section-divider" aria-hidden="true"></div><section class="platform-section" aria-labelledby="platform-title"><h2 id="platform-title">Explore the Platform</h2><div id="component-grid" class="component-grid"></div></section>';
    const componentRoot = document.querySelector('#component-grid');
    componentRoot.innerHTML = content.components.map(function (component) {
      return '<button class="component-card" type="button" data-route="' + component.id + '" style="--card-color:' + component.color + '" aria-label="Open ' + component.title + '"><span class="component-icon" aria-hidden="true">' + icon(component.icon) + '</span><span class="component-arrow" aria-hidden="true">' + icons.arrow + '</span><span class="component-title">' + component.title + '</span><span class="component-subtitle">' + component.subtitle + '</span></button>';
    }).join('');
    componentRoot.addEventListener('click', function (event) {
      const card = event.target.closest('[data-route]');
      if (!card) return;
      if (card.dataset.route === 'merchant-operations' || card.dataset.route === 'courier-operations' || card.dataset.route === 'shipment-lifecycle' || card.dataset.route === 'financial-management' || card.dataset.route === 'resource-management') window.location.hash = card.dataset.route;
      else {
        window.history.replaceState({}, '', '#' + card.dataset.route);
        showNotice(card.querySelector('.component-title').textContent + ' is reserved for a future showcase area.');
      }
    });
  }

  function phaseMarkup(phase) { return '<div class="phase-label"><span>' + phase.step + '</span><strong>' + phase.label + '</strong></div>'; }

  function stageMarkup(stage, index) {
    const tools = stage.tools ? '<div class="stage-tools">' + stage.tools.map(function (tool) { return '<div class="stage-tool"><span class="stage-tool-icon" aria-hidden="true">' + icon(tool.icon) + '</span><span>' + tool.title + '</span></div>'; }).join('') + '</div>' : '';
    return '<button class="workflow-stage' + (index === 0 ? ' is-active' : '') + '" type="button" data-stage="' + stage.id + '" aria-pressed="' + (index === 0 ? 'true' : 'false') + '"><span class="stage-number">' + stage.number + '</span><span class="stage-icon" aria-hidden="true">' + icon(stage.id === 'go-live' ? 'live' : stage.id) + '</span><span class="stage-title">' + stage.title + '</span><span class="stage-short">' + stage.short + '</span>' + tools + '</button>';
  }

  function evidenceMarkup(stage) {
    function screenshotMarkup(path, alt, modifier) {
      return '<div class="evidence-photo-frame ' + modifier + '"><img class="evidence-photo" src="./' + path + '" alt="' + alt + '" /></div>';
    }
    if (stage.evidence === 'register') return screenshotMarkup('assets/merchant/register.png', 'Register new account screen', 'evidence-photo-frame--register');
    if (stage.evidence === 'approve') return screenshotMarkup('assets/merchant/merchant-list.png', 'Merchant list screen with safe showcase data', 'evidence-photo-frame--merchant-list');
    if (stage.evidence === 'configure') return screenshotMarkup('assets/merchant/update-merchant.png', 'Update merchant screen with branches and price lists', 'evidence-photo-frame--update-merchant');
    if (stage.evidence === 'go-live') return screenshotMarkup('assets/merchant/pickup-queue.png', 'Pickup Queue screen showing pickup operations', 'evidence-photo-frame--pickup-queue');
    return '<div class="ui-shot live-shot"><div class="ui-shot-bar"><span>Welcome Back</span><span>Green Basket</span></div><div class="mobile-counts"><span>Pending Requests <b>2</b></span><span>Rider On The Way <b>1</b></span></div><div class="mobile-illustration">' + icon('merchant') + '<span>Ready for pickup</span></div><div class="mobile-actions"><span>Request Order</span><span>New Order</span></div><div class="transition-chip">Pickup requested <i>→</i> First Mile</div></div>';
  }

  function detailsMarkup(stage) {
    return '<div class="workflow-detail" id="workflow-detail" aria-live="polite"><div class="detail-copy"><div class="detail-kicker">Stage ' + stage.number + '</div><h3>' + stage.title + '</h3><p>' + stage.description + '</p><ul>' + stage.capabilities.map(function (capability) { return '<li>' + capability + '</li>'; }).join('') + '</ul>' + (stage.next ? '<a class="next-stage-link" href="#courier-operations" data-future="courier-operations">' + icons.arrow + '<span>' + stage.next.label + '</span></a>' : '') + '</div><div class="detail-evidence"><div class="evidence-label"><span>Project UI screenshot</span><small>Supplied screen · showcase data</small></div>' + evidenceMarkup(stage) + '</div></div>';
  }

  function bindMerchantWorkflow() {
    const stages = content.merchantWorkflow.stages;
    const stageRoot = document.querySelector('#workflow-stages');
    const detailRoot = document.querySelector('#merchant-detail');
    function selectStage(id) {
      const stage = stages.find(function (item) { return item.id === id; }) || stages[0];
      stageRoot.querySelectorAll('[data-stage]').forEach(function (button) {
        const active = button.dataset.stage === stage.id;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      detailRoot.innerHTML = detailsMarkup(stage);
      const future = detailRoot.querySelector('[data-future]');
      if (future) future.addEventListener('click', function () { window.location.hash = 'courier-operations'; });
    }
    stageRoot.addEventListener('click', function (event) {
      const button = event.target.closest('[data-stage]');
      if (button) selectStage(button.dataset.stage);
    });
    selectStage('register');
  }

  function renderMerchant() {
    const workflow = content.merchantWorkflow;
    appRoot.innerHTML = '<section class="detail-page merchant-page" aria-labelledby="merchant-page-title"><header class="detail-header"><div class="detail-header-brand"><span class="detail-mark" aria-hidden="true">' + icon('merchant') + '</span><div><h1 id="merchant-page-title">' + workflow.title + '</h1><p>' + workflow.subtitle + '</p></div></div><nav class="detail-nav" aria-label="Showcase navigation"><button type="button" data-action="back">' + icons.chevron + '<span>Back</span></button><button type="button" data-action="home"><span>Home</span></button></nav></header><div class="workflow-intro"><span class="workflow-intro-icon">' + icon('merchant') + '</span><div><strong>Merchant journey</strong><span>Registration → approval → readiness → first pickup</span></div></div><div class="workflow-phases"><div>' + phaseMarkup(workflow.phases[0]) + '</div><div>' + phaseMarkup(workflow.phases[1]) + '</div></div><div class="workflow-stages" id="workflow-stages"></div><div id="merchant-detail"></div><p class="source-note">Capability evidence is derived from the existing NormaLive Web and Merchant Mobile UI source. The workflow is shown as a business journey for showcase navigation.</p></section>';
    document.querySelector('#workflow-stages').innerHTML = workflow.stages.map(function (stage, index) { return stageMarkup(stage, index) + (index < workflow.stages.length - 1 ? '<span class="stage-connector" aria-hidden="true">' + icons.arrow + '</span>' : ''); }).join('');
    document.querySelector('[data-action="home"]').addEventListener('click', goHome);
    document.querySelector('[data-action="back"]').addEventListener('click', goHome);
    bindMerchantWorkflow();
  }

  function courierStageMarkup(stage, index) {
    const condition = stage.condition ? '<span class="courier-stage-condition">' + stage.condition + '</span>' : '';
    return '<button class="courier-stage' + (index === 0 ? ' is-active' : '') + '" type="button" data-courier-stage="' + stage.id + '" aria-pressed="' + (index === 0 ? 'true' : 'false') + '"><span class="courier-stage-number">' + stage.number + '</span><span class="courier-stage-icon" aria-hidden="true">' + icon(stage.evidence === 'master-bag-creation' || stage.evidence === 'release' ? 'bag' : stage.evidence === 'shuttle-planning' || stage.evidence === 'transportation' ? 'shuttle' : stage.evidence === 'delivery-planning' || stage.evidence === 'delivery' ? 'delivery' : stage.evidence === 'dispatch' ? 'dispatch' : stage.evidence === 'first-mile-hub-receipt' || stage.evidence === 'middle-mile-hub-receipt' ? 'hub' : stage.evidence === 'collection' ? 'scan' : stage.evidence === 'pickup-planning' ? 'calendar' : 'pickup') + '</span><span class="courier-stage-title">' + stage.title + '</span><span class="courier-stage-short">' + stage.short + '</span>' + condition + '</button>';
  }

  function reconstructedShot(title, body) {
    return '<div class="reconstructed-shot"><div class="reconstructed-shot__bar"><strong>' + title + '</strong><span>Reconstructed UI illustration</span></div>' + body + '</div>';
  }

  function courierEvidenceMarkup(stage) {
    const safeData = '<span class="recon-pill recon-pill--blue">Showcase data</span>';
    function screenshotMarkup(path, alt, modifier) {
      return '<div class="evidence-photo-frame ' + modifier + '"><img class="evidence-photo" src="./' + path + '" alt="' + alt + '" /></div>';
    }
    switch (stage.evidence) {
      case 'pickup-request':
        return screenshotMarkup('assets/courier/pickup-create.png', 'Create Pickup screen with safe demonstration data', 'evidence-photo-frame--pickup-create');
      case 'pickup-planning':
        return screenshotMarkup('assets/courier/pickup-planned-on-trip.png', 'Plan Board screen showing a pickup planned on a trip', 'evidence-photo-frame--pickup-planned-on-trip');
      case 'collection':
        return screenshotMarkup('assets/courier/collection-trip-details.jpg', 'Trip Details screen showing collection activity', 'evidence-photo-frame--collection-trip-details');
      case 'first-mile-hub-receipt':
        return screenshotMarkup('assets/courier/hub-receipt-scan-options.jpg', 'Scan Options screen for hub receipt handling', 'evidence-photo-frame--hub-receipt-scan-options');
      case 'master-bag-creation':
        return screenshotMarkup('assets/courier/create-masterbag.png', 'Create Masterbag screen with safe demonstration data', 'evidence-photo-frame--create-masterbag');
      case 'shuttle-planning':
        return screenshotMarkup('assets/courier/plan-masterbag.png', 'Plan Board screen showing a masterbag shuttle planned on a trip', 'evidence-photo-frame--plan-masterbag');
      case 'transportation':
        return screenshotMarkup('assets/courier/transportation-trip-details.jpg', 'Trip Details screen showing transportation status', 'evidence-photo-frame--transportation-trip-details');
      case 'middle-mile-hub-receipt':
        return screenshotMarkup('assets/courier/hub-receipt-release.png', 'Master Bag Queue screen showing hub receipt handling', 'evidence-photo-frame--hub-receipt-release');
      case 'release':
        return screenshotMarkup('assets/courier/masterbag-release.png', 'Master Bag Queue screen showing release action', 'evidence-photo-frame--masterbag-release');
      case 'delivery-planning':
        return screenshotMarkup('assets/courier/delivery-plan-board.png', 'Plan Board screen showing a delivery planned on a trip', 'evidence-photo-frame--delivery-plan-board');
      case 'dispatch':
        return screenshotMarkup('assets/courier/dispatch-trip-details.jpg', 'Trip Details screen showing a planned delivery trip', 'evidence-photo-frame--dispatch-trip-details');
      case 'delivery':
        return screenshotMarkup('assets/courier/delivery-package-details.jpg', 'Package Details screen showing delivery handling', 'evidence-photo-frame--delivery-package-details');
      default:
        return reconstructedShot('Courier Operations', '<div class="recon-empty">Source-aligned operational view</div>');
    }
  }

  function courierCycleMarkup(cycle) {
    const stages = cycle.stages.map(function (stage, index) { return courierStageMarkup(stage, index) + (index < cycle.stages.length - 1 ? '<span class="courier-stage-connector" aria-hidden="true">' + icons.arrow + '</span>' : ''); }).join('');
    return '<div class="courier-cycle-summary"><div class="courier-cycle-heading"><div class="detail-kicker">Cycle ' + cycle.number + '</div><h2>' + cycle.title + '</h2><p>' + cycle.short + ' · ' + cycle.description + '</p></div><div class="courier-outcome"><span>Business outcome</span><strong>' + cycle.outcome + '</strong></div></div><div class="courier-stages" id="courier-stages">' + stages + '</div><div id="courier-stage-detail"></div>';
  }

  function courierDetailsMarkup(cycle, stage) {
    const condition = stage.condition ? '<span class="courier-condition-note">' + stage.condition + '</span>' : '';
    const sourceLink = cycle.sourceLink ? '<a class="courier-nav-link" href="#merchant-operations" data-courier-route="merchant-operations">' + icons.chevron + '<span>' + cycle.sourceLink.label + '</span></a>' : '';
    const previousLink = cycle.previous ? '<button class="courier-nav-link" type="button" data-cycle-target="' + cycle.previous.id + '">' + icons.chevron + '<span>' + cycle.previous.label + '</span></button>' : '';
    const nextLink = cycle.next ? '<button class="courier-nav-link courier-nav-link--next" type="button" data-cycle-target="' + cycle.next.id + '"><span>' + cycle.next.label + '</span>' + icons.arrow + '</button>' : '';
    const suppliedScreenshot = ['pickup-request', 'pickup-planning', 'collection', 'first-mile-hub-receipt', 'master-bag-creation', 'shuttle-planning', 'transportation', 'middle-mile-hub-receipt', 'release', 'delivery-planning', 'dispatch', 'delivery'].includes(stage.evidence);
    const evidenceTitle = suppliedScreenshot ? 'Project UI screenshot' : 'Operational UI view';
    const evidenceNote = suppliedScreenshot ? 'Supplied screen · showcase data' : 'Reconstructed UI · source-aligned';
    return '<div class="workflow-detail courier-workflow-detail" id="courier-workflow-detail" aria-live="polite"><div class="detail-copy"><div class="detail-kicker">' + cycle.title + ' · Stage ' + stage.number + '</div><h3>' + stage.title + '</h3>' + condition + '<p>' + stage.description + '</p><ul>' + stage.capabilities.map(function (capability) { return '<li>' + capability + '</li>'; }).join('') + '</ul><div class="courier-navigation-links">' + sourceLink + previousLink + nextLink + '</div></div><div class="detail-evidence"><div class="evidence-label"><span>' + evidenceTitle + '</span><small>' + evidenceNote + '</small></div>' + courierEvidenceMarkup(stage) + '</div></div>';
  }

  function bindCourierWorkflow() {
    const workflow = content.courierOperations;
    const selectorRoot = document.querySelector('#courier-cycle-selector');
    const cycleRoot = document.querySelector('#courier-cycle');

    function selectStage(cycle, id) {
      const stage = cycle.stages.find(function (item) { return item.id === id; }) || cycle.stages[0];
      const stageRoot = document.querySelector('#courier-stages');
      const detailRoot = document.querySelector('#courier-stage-detail');
      if (!stageRoot || !detailRoot) return;
      stageRoot.querySelectorAll('[data-courier-stage]').forEach(function (button) {
        const active = button.dataset.courierStage === stage.id;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      detailRoot.innerHTML = courierDetailsMarkup(cycle, stage);
    }

    function selectCycle(id) {
      const cycle = workflow.cycles.find(function (item) { return item.id === id; }) || workflow.cycles[0];
      selectorRoot.querySelectorAll('[data-courier-cycle]').forEach(function (button) {
        const active = button.dataset.courierCycle === cycle.id;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      cycleRoot.innerHTML = courierCycleMarkup(cycle);
      selectStage(cycle, cycle.stages[0].id);
    }

    selectorRoot.addEventListener('click', function (event) {
      const button = event.target.closest('[data-courier-cycle]');
      if (button) selectCycle(button.dataset.courierCycle);
    });
    cycleRoot.addEventListener('click', function (event) {
      const stageButton = event.target.closest('[data-courier-stage]');
      if (stageButton) {
        const cycle = workflow.cycles.find(function (item) { return item.stages.some(function (stage) { return stage.id === stageButton.dataset.courierStage; }); });
        if (cycle) selectStage(cycle, stageButton.dataset.courierStage);
        return;
      }
      const cycleTarget = event.target.closest('[data-cycle-target]');
      if (cycleTarget) {
        event.preventDefault();
        selectCycle(cycleTarget.dataset.cycleTarget);
        return;
      }
      const routeTarget = event.target.closest('[data-courier-route]');
      if (routeTarget) window.location.hash = routeTarget.dataset.courierRoute;
    });
    cycleRoot.innerHTML = '<div class="courier-empty-state"><span class="courier-empty-icon" aria-hidden="true">' + icon('courier') + '</span><div><strong>Select a mile to explore</strong><span>Choose First Mile, Middle Mile or Last Mile to view its connected workflow.</span></div></div>';
  }

  function renderCourier() {
    const workflow = content.courierOperations;
    appRoot.innerHTML = '<section class="detail-page courier-page" aria-labelledby="courier-page-title"><header class="detail-header"><div class="detail-header-brand"><span class="detail-mark courier-mark" aria-hidden="true">' + icon('courier') + '</span><div><h1 id="courier-page-title">' + workflow.title + '</h1><p>' + workflow.subtitle + '</p></div></div><nav class="detail-nav" aria-label="Showcase navigation"><button type="button" data-action="back">' + icons.chevron + '<span>Back</span></button><button type="button" data-action="home"><span>Home</span></button></nav></header><div class="courier-intro"><span class="courier-intro-icon" aria-hidden="true">' + icon('courier') + '</span><div><strong>Courier flow</strong><span>Merchant Operations <b>→</b> First Mile <b>→</b> Middle Mile <b>→</b> Last Mile</span></div></div><div class="courier-cycle-selector" id="courier-cycle-selector" aria-label="Courier cycles">' + workflow.cycles.map(function (cycle) { return '<button class="courier-cycle-card" type="button" data-courier-cycle="' + cycle.id + '" aria-pressed="false"><span class="courier-cycle-icon" aria-hidden="true">' + icon(cycle.icon) + '</span><span class="courier-cycle-number">' + cycle.number + '</span><strong>' + cycle.title + '</strong><span>' + cycle.short + '</span></button>'; }).join('') + '</div><div id="courier-cycle"></div><p class="source-note">Workflow stages are verified against the existing pickup, master bag, trip and order operations. Reconstructed UI illustrations are labeled where source screenshots were not available.</p></section>';
    document.querySelector('[data-action="home"]').addEventListener('click', goHome);
    document.querySelector('[data-action="back"]').addEventListener('click', goHome);
    bindCourierWorkflow();
  }

  function lifecycleComponentMarkup(component, active) {
    return '<button class="lifecycle-component-card' + (active ? ' is-active' : '') + '" type="button" data-lifecycle-component="' + component.id + '" aria-pressed="' + (active ? 'true' : 'false') + '"><span class="lifecycle-component-icon" aria-hidden="true">' + icon(component.icon) + '</span><span class="lifecycle-component-copy"><strong>' + component.title + '</strong><span>' + component.short + '</span></span><span class="lifecycle-component-arrow" aria-hidden="true">' + icons.arrow + '</span></button>';
  }

  function lifecycleControlButton(attribute, value, label, active, extraClass) {
    return '<button class="lifecycle-control-button' + (active ? ' is-active' : '') + (extraClass ? ' ' + extraClass : '') + '" type="button" data-' + attribute + '="' + value + '" aria-pressed="' + (active ? 'true' : 'false') + '">' + label + '</button>';
  }

  function lifecycleRouteLink(label) {
    return '<a class="lifecycle-route-link" href="#courier-operations" data-lifecycle-route="courier-operations">' + icons.chevron + '<span>' + label + '</span></a>';
  }

  function deliveryStages(method, hubId) {
    const stages = [
      {
        number: '01',
        title: method.intake,
        short: method.intakeDescription,
        icon: method.from === 'door' ? 'pickup' : 'counter',
        route: method.from === 'door' ? 'Open First Mile' : null
      },
      {
        number: '02',
        title: hubId === 'same-hub' ? 'Hub Handoff' : 'Origin Hub Receipt',
        short: hubId === 'same-hub' ? 'The shipment enters the shared hub flow.' : 'The shipment is received at the originating hub.',
        icon: 'hub',
        route: method.from === 'door' ? 'Review First Mile' : null
      }
    ];
    if (hubId === 'different-hubs') {
      stages.push({ number: '03', title: 'Middle Mile Shuttling', short: 'The shipment moves between different hubs.', icon: 'shuttle', route: 'Open Middle Mile' });
      stages.push({ number: '04', title: 'Destination Hub Receipt', short: 'The receiving hub prepares the shipment for delivery.', icon: 'hub', route: 'Review Middle Mile' });
    }
    stages.push({ number: hubId === 'same-hub' ? '03' : '05', title: method.destination, short: method.destinationDescription, icon: method.to === 'door' ? 'delivery' : 'counter', route: 'Open Last Mile' });
    return stages;
  }

  function lifecycleStageMarkup(stage, index, total) {
    const route = stage.route ? lifecycleRouteLink(stage.route) : '';
    return '<article class="lifecycle-stage"><span class="lifecycle-stage-number">' + stage.number + '</span><span class="lifecycle-stage-icon" aria-hidden="true">' + icon(stage.icon) + '</span><h3>' + stage.title + '</h3><p>' + stage.short + '</p>' + route + '</article>' + (index < total - 1 ? '<span class="lifecycle-stage-connector" aria-hidden="true">' + icons.arrow + '</span>' : '');
  }

  function lifecycleDeliveryMarkup(method, hubArrangement) {
    const stages = deliveryStages(method, hubArrangement.id);
    const methodButtons = content.shippingMethods.map(function (item) {
      const active = item.label === method.label;
      return lifecycleControlButton('lifecycle-method', item.label, '<span class="lifecycle-method-route"><span>' + icon(item.from) + '</span><b>' + item.label + '</b><span>' + icon(item.to) + '</span></span>', active);
    }).join('');
    const hubButtons = content.shipmentLifecycle.hubArrangements.map(function (item) {
      return lifecycleControlButton('lifecycle-hub', item.id, '<span class="lifecycle-hub-label"><span>' + icon(item.icon) + '</span><b>' + item.title + '</b><small>' + item.short + '</small></span>', item.id === hubArrangement.id);
    }).join('');
    return '<section class="lifecycle-panel lifecycle-delivery-panel" aria-labelledby="delivery-cycle-title"><div class="lifecycle-panel-head"><div><div class="detail-kicker teal-kicker">Delivery Cycle</div><h2 id="delivery-cycle-title">' + method.label + '</h2><p>Forward movement from shipment origin to final delivery.</p></div><div class="lifecycle-outcome"><span>Journey outcome</span><strong>' + method.destination + '</strong></div></div><div class="lifecycle-controls"><div class="lifecycle-control-group"><span class="lifecycle-control-label">Shipping method</span><div class="lifecycle-methods">' + methodButtons + '</div></div><div class="lifecycle-control-group"><span class="lifecycle-control-label">Hub arrangement</span><div class="lifecycle-hubs">' + hubButtons + '</div></div></div><div class="lifecycle-route-summary"><span class="lifecycle-route-summary-icon" aria-hidden="true">' + icon('lifecycle') + '</span><div><strong>' + method.label + ' · ' + hubArrangement.title + '</strong><span>' + hubArrangement.description + '</span></div><span class="lifecycle-route-tag">' + (hubArrangement.id === 'same-hub' ? 'No shuttle' : 'Shuttle included') + '</span></div><div class="lifecycle-stages" aria-label="Delivery cycle stages">' + stages.map(function (stage, index) { return lifecycleStageMarkup(stage, index, stages.length); }).join('') + '</div></section>';
  }

  function lifecycleReturnMarkup(entry) {
    const returnData = content.shipmentLifecycle;
    const entryButtons = returnData.returnEntries.map(function (item) {
      return lifecycleControlButton('lifecycle-entry', item.id, '<span class="lifecycle-entry-icon">' + icon(item.icon) + '</span><span><b>' + item.title + '</b><small>' + item.short + '</small></span>', item.id === entry.id);
    }).join('');
    const stages = returnData.returnStages;
    return '<section class="lifecycle-panel lifecycle-return-panel" aria-labelledby="return-cycle-title"><div class="lifecycle-panel-head"><div><div class="detail-kicker teal-kicker">Return Cycle</div><h2 id="return-cycle-title">Reverse logistics journey</h2><p>The same return flow can begin from either supported request origin.</p></div><div class="lifecycle-outcome"><span>Journey outcome</span><strong>Shipment reaches the return destination.</strong></div></div><div class="lifecycle-control-group lifecycle-entry-group"><span class="lifecycle-control-label">Request origin</span><div class="lifecycle-entry-list">' + entryButtons + '</div></div><div class="lifecycle-selected-entry"><span class="lifecycle-selected-entry-icon" aria-hidden="true">' + icon(entry.icon) + '</span><div><strong>' + entry.title + '</strong><span>Entry point into the shared return journey.</span></div></div><div class="lifecycle-stages lifecycle-return-stages" aria-label="Return cycle stages">' + stages.map(function (stage, index) { return lifecycleStageMarkup(stage, index, stages.length); }).join('') + '</div></section>';
  }

  function bindShipmentLifecycle() {
    const lifecycle = content.shipmentLifecycle;
    const componentRoot = document.querySelector('#lifecycle-components');
    const panelRoot = document.querySelector('#lifecycle-panel');
    let selectedComponent = null;
    let selectedMethod = content.shippingMethods[0].label;
    let selectedHub = lifecycle.hubArrangements[0].id;
    let selectedEntry = lifecycle.returnEntries[0].id;

    function selectComponent(id) {
      selectedComponent = lifecycle.components.find(function (item) { return item.id === id; }) || lifecycle.components[0];
      componentRoot.querySelectorAll('[data-lifecycle-component]').forEach(function (button) {
        const active = button.dataset.lifecycleComponent === selectedComponent.id;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (selectedComponent.id === 'delivery-cycle') {
        const method = content.shippingMethods.find(function (item) { return item.label === selectedMethod; }) || content.shippingMethods[0];
        const hub = lifecycle.hubArrangements.find(function (item) { return item.id === selectedHub; }) || lifecycle.hubArrangements[0];
        panelRoot.innerHTML = lifecycleDeliveryMarkup(method, hub);
      } else {
        const entry = lifecycle.returnEntries.find(function (item) { return item.id === selectedEntry; }) || lifecycle.returnEntries[0];
        panelRoot.innerHTML = lifecycleReturnMarkup(entry);
      }
    }

    componentRoot.addEventListener('click', function (event) {
      const button = event.target.closest('[data-lifecycle-component]');
      if (button) selectComponent(button.dataset.lifecycleComponent);
    });
    panelRoot.addEventListener('click', function (event) {
      const methodButton = event.target.closest('[data-lifecycle-method]');
      if (methodButton) { selectedMethod = methodButton.dataset.lifecycleMethod; selectComponent('delivery-cycle'); return; }
      const hubButton = event.target.closest('[data-lifecycle-hub]');
      if (hubButton) { selectedHub = hubButton.dataset.lifecycleHub; selectComponent('delivery-cycle'); return; }
      const entryButton = event.target.closest('[data-lifecycle-entry]');
      if (entryButton) { selectedEntry = entryButton.dataset.lifecycleEntry; selectComponent('return-cycle'); return; }
      const routeTarget = event.target.closest('[data-lifecycle-route]');
      if (routeTarget) window.location.hash = routeTarget.dataset.lifecycleRoute;
    });
    panelRoot.innerHTML = '<div class="lifecycle-empty-state"><span class="lifecycle-empty-icon" aria-hidden="true">' + icon('lifecycle') + '</span><div><strong>Select a lifecycle component</strong><span>Choose Delivery Cycle or Return Cycle to explore the connected journey.</span></div></div>';
  }

  function renderShipmentLifecycle() {
    const lifecycle = content.shipmentLifecycle;
    appRoot.innerHTML = '<section class="detail-page lifecycle-page" aria-labelledby="lifecycle-page-title"><header class="detail-header"><div class="detail-header-brand"><span class="detail-mark lifecycle-mark" aria-hidden="true">' + icon('lifecycle') + '</span><div><h1 id="lifecycle-page-title">' + lifecycle.title + '</h1><p>' + lifecycle.subtitle + '</p></div></div><nav class="detail-nav" aria-label="Showcase navigation"><button type="button" data-action="back">' + icons.chevron + '<span>Back</span></button><button type="button" data-action="home"><span>Home</span></button></nav></header><div class="lifecycle-intro"><span class="lifecycle-intro-icon" aria-hidden="true">' + icon('lifecycle') + '</span><div><strong>Shipment journey</strong><span>' + lifecycle.intro + '</span></div></div><div class="lifecycle-component-selector" id="lifecycle-components" aria-label="Shipment lifecycle components">' + lifecycle.components.map(function (component) { return lifecycleComponentMarkup(component, false); }).join('') + '</div><div id="lifecycle-panel"></div><p class="source-note">Shipping methods, delivery and return cycles are aligned with the source domain and order operations. The workflow is shown conceptually for business review.</p></section>';
    document.querySelector('[data-action="home"]').addEventListener('click', goHome);
    document.querySelector('[data-action="back"]').addEventListener('click', goHome);
    bindShipmentLifecycle();
  }

  function financeCardMarkup(card, active) {
    return '<button class="finance-card' + (active ? ' is-active' : '') + '" type="button" data-finance-card="' + card.id + '" aria-pressed="' + (active ? 'true' : 'false') + '"><span class="finance-card-icon" aria-hidden="true">' + icon(card.icon) + '</span><span class="finance-card-copy"><strong>' + card.title + '</strong><span>' + card.short + '</span></span><span class="finance-card-arrow" aria-hidden="true">' + icons.arrow + '</span></button>';
  }

  function financeEvidenceMarkup(evidence) {
    if (evidence === 'courier') return '<div class="finance-ui-shot"><div class="finance-ui-shot-bar"><strong>Courier Settlement</strong><span>Source-aligned UI illustration</span></div><div class="finance-ui-toolbar"><strong>Courier Debrief</strong><span class="finance-ui-pill">Showcase data</span></div><div class="finance-ui-summary"><span><small>Search results</small><b>12 packages</b></span><span><small>Total collected</small><b>1,260 SAR</b></span></div><div class="finance-ui-table"><div class="finance-ui-table-head"><span>Package</span><span>Courier</span><span>Cash</span><span>Status</span></div><div><span>NL-0042</span><span>Alex Morgan</span><span>180 SAR</span><em>Debriefed</em></div><div><span>NL-0043</span><span>Sam Lee</span><span>220 SAR</span><em>Ready</em></div><div><span>NL-0044</span><span>Alex Morgan</span><span>145 SAR</span><em>Debriefed</em></div></div><div class="finance-ui-action">Debrief selected</div></div>';
    if (evidence === 'hub') return '<div class="finance-ui-shot"><div class="finance-ui-shot-bar"><strong>Hub Settlement</strong><span>Source-aligned UI illustration</span></div><div class="finance-ui-toolbar"><strong>North Sorting Hub</strong><span class="finance-ui-pill">Showcase data</span></div><div class="finance-ui-summary"><span><small>Packages</small><b>8 selected</b></span><span><small>Calculated amount</small><b>930 SAR</b></span></div><div class="finance-ui-table"><div class="finance-ui-table-head"><span>Package</span><span>Hub</span><span>Actual cash</span><span>Status</span></div><div><span>NL-0081</span><span>North Hub</span><span>120 SAR</span><em>Eligible</em></div><div><span>NL-0082</span><span>North Hub</span><span>260 SAR</span><em>Eligible</em></div><div><span>NL-0083</span><span>North Hub</span><span>95 SAR</span><em>Settled</em></div></div><div class="finance-ui-action">Settle selected</div></div>';
    return '<div class="finance-ui-shot"><div class="finance-ui-shot-bar"><strong>Merchant Settlement</strong><span>Source-aligned UI illustration</span></div><div class="finance-ui-toolbar"><strong>Green Basket</strong><span class="finance-ui-pill">Showcase data</span></div><div class="finance-ui-summary"><span><small>Selected packages</small><b>6 packages</b></span><span><small>Settlement amount</small><b>2,450 SAR</b></span></div><div class="finance-ui-table"><div class="finance-ui-table-head"><span>Package</span><span>Branch</span><span>Amount</span><span>Status</span></div><div><span>NL-0101</span><span>Main Branch</span><span>420 SAR</span><em>Ready</em></div><div><span>NL-0102</span><span>Main Branch</span><span>610 SAR</span><em>Ready</em></div><div><span>NL-0103</span><span>West Branch</span><span>380 SAR</span><em>Settled</em></div></div><div class="finance-ui-transfer"><span>Transfer reference</span><b>TRF-2026-0042</b></div><div class="finance-ui-action">Settle selected</div></div>';
  }

  function financeDetailsMarkup(card) {
    return '<div class="workflow-detail finance-workflow-detail" aria-live="polite"><div class="detail-copy"><div class="detail-kicker finance-kicker">' + card.kicker + '</div><h3>' + card.title + '</h3><p>' + card.description + '</p><ul>' + card.capabilities.map(function (capability) { return '<li>' + capability + '</li>'; }).join('') + '</ul></div><div class="detail-evidence"><div class="evidence-label"><span>Operational UI view</span><small>Safe demonstration data</small></div>' + financeEvidenceMarkup(card.evidence) + '</div></div>';
  }

  function bindFinancialManagement() {
    const financial = content.financialManagement;
    const cardRoot = document.querySelector('#finance-cards');
    const detailRoot = document.querySelector('#finance-detail');
    cardRoot.addEventListener('click', function (event) {
      const button = event.target.closest('[data-finance-card]');
      if (!button) return;
      const card = financial.cards.find(function (item) { return item.id === button.dataset.financeCard; }) || financial.cards[0];
      cardRoot.querySelectorAll('[data-finance-card]').forEach(function (item) {
        const active = item.dataset.financeCard === card.id;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      detailRoot.innerHTML = financeDetailsMarkup(card);
    });
    detailRoot.innerHTML = '<div class="finance-empty-state"><span class="finance-empty-icon" aria-hidden="true">' + icon('finance') + '</span><div><strong>Select a settlement view</strong><span>Choose Courier, Hub or Merchant Settlement to explore the responsibility and UI evidence.</span></div></div>';
  }

  function renderFinancialManagement() {
    const financial = content.financialManagement;
    appRoot.innerHTML = '<section class="detail-page finance-page" aria-labelledby="finance-page-title"><header class="detail-header"><div class="detail-header-brand"><span class="detail-mark finance-mark" aria-hidden="true">' + icon('finance') + '</span><div><h1 id="finance-page-title">' + financial.title + '</h1><p>' + financial.subtitle + '</p></div></div><nav class="detail-nav" aria-label="Showcase navigation"><button type="button" data-action="back">' + icons.chevron + '<span>Back</span></button><button type="button" data-action="home"><span>Home</span></button></nav></header><div class="finance-intro"><span class="finance-intro-icon" aria-hidden="true">' + icon('finance') + '</span><div><strong>Settlement views</strong><span>' + financial.intro + '</span></div></div><div class="finance-card-grid" id="finance-cards" aria-label="Settlement capabilities">' + financial.cards.map(function (card) { return financeCardMarkup(card, false); }).join('') + '</div><div id="finance-detail"></div><p class="source-note">Responsibilities are aligned with the existing Courier Debrief, Hub Settlement and Merchant Settlement source views. Amounts shown are safe demonstration data.</p></section>';
    document.querySelector('[data-action="home"]').addEventListener('click', goHome);
    document.querySelector('[data-action="back"]').addEventListener('click', goHome);
    bindFinancialManagement();
  }

  function resourceCardMarkup(card, active) {
    return '<button class="resource-card' + (active ? ' is-active' : '') + '" type="button" data-resource-card="' + card.id + '" aria-pressed="' + (active ? 'true' : 'false') + '"><span class="resource-card-icon" aria-hidden="true">' + icon(card.icon) + '</span><span class="resource-card-copy"><strong>' + card.title + '</strong><span>' + card.short + '</span></span><span class="resource-card-arrow" aria-hidden="true">' + icons.arrow + '</span></button>';
  }

  function resourceEvidenceMarkup(evidence) {
    if (evidence === 'staff') return '<div class="resource-ui-shot"><div class="resource-ui-shot-bar"><strong>Staff</strong><span>Source-aligned UI illustration</span></div><div class="resource-ui-toolbar"><strong>Staff records</strong><span class="resource-ui-pill">Showcase data</span></div><div class="resource-ui-summary"><span><small>Staff records</small><b>8</b></span><span><small>Drivers</small><b>3</b></span></div><div class="resource-ui-table"><div class="resource-ui-table-head"><span>Name</span><span>Type</span><span>Hub</span><span>Status</span></div><div><span>Alex Morgan</span><span>Driver</span><span>North Hub</span><em>Available</em></div><div><span>Sam Lee</span><span>Driver</span><span>Central Hub</span><em>Assigned</em></div><div><span>Maya Chen</span><span>Operations</span><span>North Hub</span><em>Active</em></div></div><div class="resource-ui-action">Create new staff</div></div>';
    if (evidence === 'vehicles') return '<div class="resource-ui-shot"><div class="resource-ui-shot-bar"><strong>Vehicle management</strong><span>Source-aligned UI illustration</span></div><div class="resource-ui-toolbar"><strong>Vehicle records</strong><span class="resource-ui-pill">Showcase data</span></div><div class="resource-ui-summary"><span><small>Vehicles</small><b>12</b></span><span><small>Assigned hubs</small><b>4</b></span></div><div class="resource-ui-table"><div class="resource-ui-table-head"><span>Vehicle</span><span>Type</span><span>Hub</span><span>Status</span></div><div><span>NL-TR-042</span><span>Van</span><span>North Hub</span><em>Available</em></div><div><span>NL-BK-018</span><span>Bike</span><span>Central Hub</span><em>Assigned</em></div><div><span>NL-TR-027</span><span>Truck</span><span>West Hub</span><em>Active</em></div></div><div class="resource-ui-action">Create new vehicle</div></div>';
    return '<div class="resource-ui-shot"><div class="resource-ui-shot-bar"><strong>Hubs</strong><span>Source-aligned UI illustration</span></div><div class="resource-ui-toolbar"><strong>Hub coverage</strong><span class="resource-ui-pill">Showcase data</span></div><div class="resource-ui-summary"><span><small>Hubs</small><b>4</b></span><span><small>Serving zones</small><b>18</b></span></div><div class="resource-ui-zone-list"><div><span class="resource-ui-hub-icon">' + icon('hub') + '</span><span><strong>North Sorting Hub</strong><small>City North · 8 serving zones</small></span><em>Configured</em></div><div><span class="resource-ui-hub-icon">' + icon('hub') + '</span><span><strong>Central Hub</strong><small>City Center · 6 serving zones</small></span><em>Configured</em></div><div><span class="resource-ui-hub-icon">' + icon('hub') + '</span><span><strong>West Hub</strong><small>West District · 4 serving zones</small></span><em>Configured</em></div></div><div class="resource-ui-action">Configure serving zones</div></div>';
  }

  function resourceDetailsMarkup(card) {
    return '<div class="workflow-detail resource-workflow-detail" aria-live="polite"><div class="detail-copy"><div class="detail-kicker resource-kicker">' + card.kicker + '</div><h3>' + card.title + '</h3><p>' + card.description + '</p><ul>' + card.capabilities.map(function (capability) { return '<li>' + capability + '</li>'; }).join('') + '</ul></div><div class="detail-evidence"><div class="evidence-label"><span>Operational UI view</span><small>Safe demonstration data</small></div>' + resourceEvidenceMarkup(card.evidence) + '</div></div>';
  }

  function bindResourceManagement() {
    const resources = content.resourceManagement;
    const cardRoot = document.querySelector('#resource-cards');
    const detailRoot = document.querySelector('#resource-detail');
    cardRoot.addEventListener('click', function (event) {
      const button = event.target.closest('[data-resource-card]');
      if (!button) return;
      const card = resources.cards.find(function (item) { return item.id === button.dataset.resourceCard; }) || resources.cards[0];
      cardRoot.querySelectorAll('[data-resource-card]').forEach(function (item) {
        const active = item.dataset.resourceCard === card.id;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      detailRoot.innerHTML = resourceDetailsMarkup(card);
    });
    detailRoot.innerHTML = '<div class="resource-empty-state"><span class="resource-empty-icon" aria-hidden="true">' + icon('control') + '</span><div><strong>Select an operational resource</strong><span>Choose Staff, Vehicles or Hubs to explore the supported resource view.</span></div></div>';
  }

  function renderResourceManagement() {
    const resources = content.resourceManagement;
    appRoot.innerHTML = '<section class="detail-page resource-page" aria-labelledby="resource-page-title"><header class="detail-header"><div class="detail-header-brand"><span class="detail-mark resource-mark" aria-hidden="true">' + icon('control') + '</span><div><h1 id="resource-page-title">' + resources.title + '</h1><p>' + resources.subtitle + '</p></div></div><nav class="detail-nav" aria-label="Showcase navigation"><button type="button" data-action="back">' + icons.chevron + '<span>Back</span></button><button type="button" data-action="home"><span>Home</span></button></nav></header><div class="resource-intro"><span class="resource-intro-icon" aria-hidden="true">' + icon('control') + '</span><div><strong>Operational resources</strong><span>' + resources.intro + '</span></div></div><div class="resource-card-grid" id="resource-cards" aria-label="Resource capabilities">' + resources.cards.map(function (card) { return resourceCardMarkup(card, false); }).join('') + '</div><div id="resource-detail"></div><p class="source-note">Resource views are aligned with the existing Staff, Vehicle, Hub and resource-allocation source modules. Illustrations use safe demonstration data and are not live application screenshots.</p></section>';
    document.querySelector('[data-action="home"]').addEventListener('click', goHome);
    document.querySelector('[data-action="back"]').addEventListener('click', goHome);
    bindResourceManagement();
  }

  function goHome() {
    window.history.pushState({}, '', window.location.pathname + window.location.search);
    renderHome();
  }

  function render() { if (window.location.hash === '#merchant-operations') renderMerchant(); else if (window.location.hash === '#courier-operations') renderCourier(); else if (window.location.hash === '#shipment-lifecycle') renderShipmentLifecycle(); else if (window.location.hash === '#financial-management') renderFinancialManagement(); else if (window.location.hash === '#resource-management') renderResourceManagement(); else renderHome(); }
  window.addEventListener('hashchange', render);
  window.addEventListener('popstate', render);
  render();
})();
