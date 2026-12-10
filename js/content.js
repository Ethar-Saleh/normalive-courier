window.SHOWCASE_CONTENT = {
  shippingMethods: [
    { label: 'Door to Door', from: 'door', to: 'door', intake: 'Pickup from door', intakeDescription: 'The shipment enters through a door pickup.', destination: 'Delivery to customer location', destinationDescription: 'The shipment continues to the customer location.' },
    { label: 'Door to Counter', from: 'door', to: 'counter', intake: 'Pickup from door', intakeDescription: 'The shipment enters through a door pickup.', destination: 'Delivery to counter', destinationDescription: 'The shipment continues to the destination counter.' },
    { label: 'Counter to Counter', from: 'counter', to: 'counter', intake: 'Counter receipt', intakeDescription: 'The shipment is handed in at an originating counter.', destination: 'Delivery to counter', destinationDescription: 'The shipment continues to the destination counter.' },
    { label: 'Counter to Door', from: 'counter', to: 'door', intake: 'Counter receipt', intakeDescription: 'The shipment is handed in at an originating counter.', destination: 'Delivery to customer location', destinationDescription: 'The shipment continues to the customer location.' }
  ],
  components: [
    {
      id: 'merchant-operations',
      title: 'Merchant Operations',
      subtitle: 'Merchant journey & services',
      color: '#E9822B',
      icon: 'merchant',
    },
    {
      id: 'courier-operations',
      title: 'Courier Operations',
      subtitle: 'First Mile · Middle Mile · Last Mile',
      color: '#1769E0',
      icon: 'courier',
    },
    {
      id: 'shipment-lifecycle',
      title: 'Shipment Lifecycle',
      subtitle: 'Delivery Cycle · Return Cycle',
      color: '#0E9F9A',
      icon: 'lifecycle',
    },
    {
      id: 'financial-management',
      title: 'Financial Management',
      subtitle: 'Courier · Hub · Merchant Settlements',
      color: '#6C5CE7',
      icon: 'finance',
    },
    {
      id: 'resource-management',
      title: 'Resource Management',
      subtitle: 'Staff · Vehicles · Hubs',
      color: '#2C9C68',
      icon: 'control',
    }
  ],
  merchantWorkflow: {
    title: 'Merchant Operations',
    subtitle: 'From registration to the first pickup request',
    phases: [
      { id: 'onboarding', label: 'Merchant Onboarding', step: 'Phase 1' },
      { id: 'readiness', label: 'Operational Readiness', step: 'Phase 2' }
    ],
    stages: [
      {
        id: 'register',
        phase: 'onboarding',
        number: '01',
        title: 'Register',
        short: 'Merchant registers on NormaLive.',
        description: 'The merchant creates an account request with business identity, contact and account details.',
        capabilities: ['Merchant account request', 'Business category and country', 'User credentials'],
        evidence: 'register'
      },
      {
        id: 'approve',
        phase: 'onboarding',
        number: '02',
        title: 'Approve',
        short: 'Administrator reviews and approves the merchant.',
        description: 'An administrator reviews the merchant record and changes its status before operational access is granted.',
        capabilities: ['Merchant list and search', 'Status review', 'Approve, reject or change status'],
        evidence: 'approve'
      },
      {
        id: 'configure',
        phase: 'readiness',
        number: '03',
        title: 'Configure',
        short: 'Merchant prepares branches, prices and payments.',
        description: 'After approval, the merchant workspace is prepared for service delivery through three operating settings.',
        capabilities: ['Branches', 'Price Lists', 'Payment Settings'],
        evidence: 'configure',
        tools: [
          { id: 'branches', title: 'Branches', detail: 'Create branches and assign their operating coverage.', icon: 'branch' },
          { id: 'prices', title: 'Price Lists', detail: 'Maintain the price structure used for shipments.', icon: 'prices' },
          { id: 'payments', title: 'Payment Settings', detail: 'Set payment type and settlement-related details.', icon: 'payments' }
        ]
      },
      {
        id: 'go-live',
        phase: 'readiness',
        number: '04',
        title: 'Go Live',
        short: 'Merchant starts operations by requesting pickup.',
        description: 'The merchant can enter operational service by creating a new order or requesting a pickup, which transitions into First Mile.',
        capabilities: ['New order entry', 'Pickup request', 'Transition to First Mile'],
        evidence: 'go-live',
        next: { id: 'courier-operations', label: 'Open First Mile' }
      }
    ]
  },
  courierOperations: {
    title: 'Courier Operations',
    subtitle: 'First Mile · Middle Mile · Last Mile',
    intro: 'From merchant pickup through hub-to-hub shuttling to final delivery.',
    cycles: [
      {
        id: 'first-mile',
        number: '01',
        title: 'First Mile',
        short: 'Pickup Cycle',
        icon: 'pickup',
        description: 'The shipment moves from the merchant or pickup point into the courier network.',
        outcome: 'Shipments are collected and received at the originating hub.',
        sourceLink: { id: 'merchant-operations', label: 'Back to Merchant Operations' },
        next: { id: 'middle-mile', label: 'Next: Middle Mile' },
        stages: [
          {
            id: 'pickup-request',
            number: '01',
            title: 'Pickup Request',
            short: 'A pickup is requested for the merchant shipment.',
            description: 'A merchant shipment enters the pickup queue through a pickup request.',
            capabilities: ['Pickup request', 'Merchant and location details', 'Package quantity'],
            evidence: 'pickup-request'
          },
          {
            id: 'pickup-planning',
            number: '02',
            title: 'Pickup Planning',
            short: 'The pickup is prepared for a runner and time window.',
            description: 'The pickup queue supports date-based planning and runner assignment for collection.',
            capabilities: ['Pickup date', 'Runner assignment', 'Pickup queue'],
            evidence: 'pickup-planning'
          },
          {
            id: 'collection',
            number: '03',
            title: 'Collection',
            short: 'A runner collects the shipment from the pickup point.',
            description: 'The assigned runner handles the collection and package handover into courier operations.',
            capabilities: ['Runner pickup', 'Collection handling', 'Package scan'],
            evidence: 'collection'
          },
          {
            id: 'first-mile-hub-receipt',
            number: '04',
            title: 'Hub Receipt',
            short: 'The collected shipment is received at the originating hub.',
            description: 'The hub records receipt so the shipment can continue through the appropriate downstream cycle.',
            capabilities: ['Receive in hub', 'Package receipt', 'Cycle handoff'],
            evidence: 'first-mile-hub-receipt'
          }
        ]
      },
      {
        id: 'middle-mile',
        number: '02',
        title: 'Middle Mile',
        short: 'Shuttling Cycle',
        icon: 'shuttle',
        description: 'The shipment is consolidated into a master bag and moved between hubs.',
        outcome: 'The master bag reaches the receiving hub and is released for the next handling step.',
        previous: { id: 'first-mile', label: 'Previous: First Mile' },
        next: { id: 'last-mile', label: 'Next: Last Mile' },
        stages: [
          {
            id: 'master-bag-creation',
            number: '01',
            title: 'Master Bag Creation',
            short: 'Packages are grouped into a master bag for transfer.',
            description: 'The operation creates a master bag, selects the route hubs and associates packages for movement.',
            capabilities: ['Origin hub', 'Destination hub', 'Package scanning'],
            evidence: 'master-bag-creation'
          },
          {
            id: 'shuttle-planning',
            number: '02',
            title: 'Shuttle Planning',
            short: 'The master bag is prepared for a hub-to-hub trip.',
            description: 'The master bag is connected to a planned trip for transportation between hubs.',
            capabilities: ['Trip planning', 'Master bag assignment', 'Route hubs'],
            evidence: 'shuttle-planning'
          },
          {
            id: 'transportation',
            number: '03',
            title: 'Transportation',
            short: 'The master bag moves between the planned hubs.',
            description: 'The planned shuttle transports the consolidated shipment toward its receiving hub.',
            capabilities: ['Trip execution', 'Master bag movement', 'Hub-to-hub transfer'],
            evidence: 'transportation'
          },
          {
            id: 'middle-mile-hub-receipt',
            number: '04',
            title: 'Hub Receipt',
            short: 'The receiving hub records the master bag arrival.',
            description: 'The receiving hub scans and records the arriving master bag before the next handling decision.',
            capabilities: ['Receive master bag', 'Receiving hub', 'Contained packages'],
            evidence: 'middle-mile-hub-receipt',
            condition: 'At the receiving hub'
          },
          {
            id: 'release',
            number: '05',
            title: 'Release',
            short: 'The master bag is released for the next handling step.',
            description: 'The master bag is released from the hub so its packages can proceed to delivery or another supported cycle.',
            capabilities: ['Release master bag', 'Package handoff', 'Next cycle readiness'],
            evidence: 'release',
            condition: 'After receiving review'
          }
        ]
      },
      {
        id: 'last-mile',
        number: '03',
        title: 'Last Mile',
        short: 'Delivery Cycle',
        icon: 'delivery',
        description: 'The shipment is prepared, dispatched and delivered at the final destination.',
        outcome: 'The shipment reaches the customer location or counter.',
        previous: { id: 'middle-mile', label: 'Previous: Middle Mile' },
        stages: [
          {
            id: 'delivery-planning',
            number: '01',
            title: 'Delivery Planning',
            short: 'Ready shipments are prepared for final delivery.',
            description: 'The delivery queue organizes shipments for the final delivery operation.',
            capabilities: ['Ready shipments', 'Delivery destination', 'Delivery queue'],
            evidence: 'delivery-planning'
          },
          {
            id: 'dispatch',
            number: '02',
            title: 'Dispatch',
            short: 'A delivery trip and runner are assigned.',
            description: 'The shipment is dispatched into a delivery trip for the assigned courier resource.',
            capabilities: ['Trip assignment', 'Runner assignment', 'Dispatch action'],
            evidence: 'dispatch'
          },
          {
            id: 'delivery',
            number: '03',
            title: 'Delivery',
            short: 'The shipment reaches its final destination.',
            description: 'The courier completes delivery to either a customer location or a counter, according to the shipment method.',
            capabilities: ['Customer location or counter', 'Delivery handling', 'Delivery record'],
            evidence: 'delivery'
          }
        ]
      }
    ]
  },
  shipmentLifecycle: {
    title: 'Shipment Lifecycle',
    subtitle: 'Delivery Cycle · Return Cycle',
    intro: 'See how shipping methods and hub arrangements shape the shipment journey.',
    components: [
      { id: 'delivery-cycle', title: 'Delivery Cycle', short: 'Forward movement to the final destination.', icon: 'delivery' },
      { id: 'return-cycle', title: 'Return Cycle', short: 'Reverse movement back through the network.', icon: 'lifecycle' }
    ],
    hubArrangements: [
      { id: 'same-hub', title: 'Same Hub', short: 'Without shuttling', description: 'Origin and destination are served through the same hub arrangement.', icon: 'hub' },
      { id: 'different-hubs', title: 'Different Hubs', short: 'With shuttling', description: 'The shipment moves between hubs through the shuttling cycle.', icon: 'shuttle' }
    ],
    returnEntries: [
      { id: 'customer-request', title: 'Customer return request', short: 'A return is requested for the shipment.', icon: 'delivery' },
      { id: 'merchant-request', title: 'Merchant return request', short: 'The merchant initiates the return journey.', icon: 'merchant' }
    ],
    returnStages: [
      { id: 'return-request', number: '01', title: 'Return Request', short: 'The return journey is opened.', description: 'A customer or merchant request starts the reverse logistics journey.', icon: 'lifecycle' },
      { id: 'return-intake', number: '02', title: 'Collection or Receipt', short: 'The shipment enters return handling.', description: 'The shipment is collected or received into the courier network.', icon: 'pickup' },
      { id: 'return-movement', number: '03', title: 'Return Movement', short: 'The shipment moves toward its return destination.', description: 'The return shipment progresses through the supported return movement.', icon: 'shuttle' },
      { id: 'return-completion', number: '04', title: 'Return Completion', short: 'The shipment reaches the return destination.', description: 'The reverse journey ends when the shipment reaches the return destination.', icon: 'hub' }
    ]
  },
  financialManagement: {
    title: 'Financial Management',
    subtitle: 'Courier · Hub · Merchant Settlements',
    intro: 'Settlement views organize operational collections across couriers, hubs and merchants.',
    cards: [
      {
        id: 'courier-settlement',
        title: 'Courier Settlement',
        short: 'Review courier collections and complete debriefing.',
        icon: 'courier',
        kicker: 'Courier responsibility',
        description: 'The courier settlement view brings together courier trips, package collections, planned and actual payment amounts, and debrief status.',
        capabilities: ['Courier / runner view', 'Cash and card collections', 'Debrief status'],
        evidence: 'courier'
      },
      {
        id: 'hub-settlement',
        title: 'Hub Settlement',
        short: 'Settle eligible package collections for a hub.',
        icon: 'hub',
        kicker: 'Hub responsibility',
        description: 'The hub settlement view focuses on package collections associated with a selected hub and records the settlement action.',
        capabilities: ['Hub selection', 'Package collection amounts', 'Settlement status'],
        evidence: 'hub'
      },
      {
        id: 'merchant-settlement',
        title: 'Merchant Settlement',
        short: 'Settle merchant amounts with transfer reference.',
        icon: 'merchant',
        kicker: 'Merchant responsibility',
        description: 'The merchant settlement view organizes merchant package amounts and records the transfer reference when the settlement is completed.',
        capabilities: ['Merchant and branch view', 'Settlement amount', 'Transfer reference'],
        evidence: 'merchant'
      }
    ]
  },
  resourceManagement: {
    title: 'Resource Management',
    subtitle: 'Staff · Vehicles · Hubs',
    intro: 'The operational resources that support courier service delivery.',
    cards: [
      {
        id: 'staff',
        title: 'Staff',
        short: 'Manage staff records, including drivers and hub assignment.',
        icon: 'staff',
        kicker: 'People and driver records',
        description: 'Staff management brings together people records, staff types and driver-related operational information, with hub association where supported.',
        capabilities: ['Staff records', 'Driver information', 'Hub assignment'],
        evidence: 'staff'
      },
      {
        id: 'vehicles',
        title: 'Vehicles',
        short: 'Maintain vehicle records and operational assignment.',
        icon: 'vehicle',
        kicker: 'Fleet records',
        description: 'Vehicle management maintains the fleet records used by courier operations, including vehicle identity, type and associated hub information.',
        capabilities: ['Vehicle records', 'Vehicle type and identity', 'Hub association'],
        evidence: 'vehicles'
      },
      {
        id: 'hubs',
        title: 'Hubs',
        short: 'Configure hubs and their serving zones.',
        icon: 'hub',
        kicker: 'Network locations and coverage',
        description: 'Hub management defines the operational locations in the network and the city, zone and subzone coverage used to serve shipments.',
        capabilities: ['Hub records', 'Serving zone coverage', 'Branch and resource allocation'],
        evidence: 'hubs'
      }
    ]
  }
};
