export interface ArtifactFamilyContent {
  overview: string
  whenToUse: string[]
  keyFields: { field: string; explanation: string }[]
  howToUse: string[]
  faqs: { question: string; answer: string }[]
}

const TRAILING_SUFFIXES = [
  '-blank-pdf',
  '-blank-docx',
  '-blank-xlsx',
  '-pdf',
  '-docx',
  '-xlsx',
]

export function getArtifactFamilySlug(slug: string): string {
  for (const suffix of TRAILING_SUFFIXES) {
    if (slug.endsWith(suffix)) {
      return slug.slice(0, slug.length - suffix.length)
    }
  }
  return slug
}

export function getArtifactFamilyContent(
  slug: string,
): ArtifactFamilyContent | undefined {
  return ARTIFACT_FAMILY_CONTENT[getArtifactFamilySlug(slug)]
}

export const ARTIFACT_FAMILY_CONTENT: Record<string, ArtifactFamilyContent> =
  {
    'procurement-spend-savings-report': {
      overview:
        'A procurement spend and savings report consolidates what an organisation spent, with which suppliers and categories, and what value procurement delivered against agreed baselines. Category managers, finance business partners and procurement leadership use it to prove impact, prioritise sourcing pipelines and defend budgets. The report separates hard savings that reduce actual cost, soft savings that improve process or working capital without a direct price reduction, and cost avoidance that prevents a future increase. It supports decisions on supplier consolidation, contract renegotiation, demand management and whether savings targets are credible. A disciplined report links every claimed saving to a baseline price, a negotiated price, a volume and a finance-validated sign-off, so leadership can distinguish real margin improvement from market movements or one-off rebates.',
      whenToUse: [
        'At month-end or quarter-end when procurement must report validated savings to finance and senior leadership',
        'Before annual budgeting to identify categories with the highest addressable spend and sourcing opportunity',
        'After a major tender or renegotiation to document the baseline, the outcome and the recurring benefit',
        'When spend is fragmented across many suppliers and consolidation or preferred-supplier decisions are needed',
      ],
      keyFields: [
        {
          field: 'Baseline price and source',
          explanation:
            'Record the previous contract price, last paid price or market index used as the baseline, with its date and evidence. A vague baseline is the most common reason finance rejects a savings claim.',
        },
        {
          field: 'Negotiated price and effective date',
          explanation:
            'Enter the new contracted price and the date it takes effect. Savings should only be recognised from that date, not from the date negotiations started.',
        },
        {
          field: 'Volume or quantity basis',
          explanation:
            'State the forecast or actual volume multiplied by the price difference. Using inflated forecast volumes overstates savings, so reconcile against actual purchase order volumes where possible.',
        },
        {
          field: 'Savings type',
          explanation:
            'Classify each line as hard saving, soft saving or cost avoidance. Mixing types inflates the headline figure and undermines credibility with finance.',
        },
        {
          field: 'Category and supplier',
          explanation:
            'Tag every line to a spend category and supplier so spend can be analysed by category, supplier concentration and tail spend. Inconsistent category names make year-on-year comparison impossible.',
        },
        {
          field: 'Finance validation status',
          explanation:
            'Record whether finance has validated the claim, and by whom. Unvalidated savings should be reported separately from validated savings.',
        },
        {
          field: 'Recurring or one-off flag',
          explanation:
            'Mark whether the benefit repeats each year or occurs once, such as a rebate or settlement. Treating one-off benefits as recurring distorts future targets.',
        },
      ],
      howToUse: [
        'Extract purchase order and invoice spend for the period and clean supplier names and categories before analysis',
        'Agree baselines and savings definitions with finance before calculating, including how index-linked prices are treated',
        'Calculate savings line by line from baseline price, negotiated price and actual volume, then classify each saving by type',
        'Submit the draft to finance for validation and resolve any baseline or volume disputes with evidence',
        'Publish the validated report with category commentary, pipeline actions and forecast savings for the next period',
      ],
      faqs: [
        {
          question: 'What is the difference between hard savings, soft savings and cost avoidance?',
          answer:
            'Hard savings are measurable reductions in cost against a baseline, such as a lower unit price on the same specification. Soft savings improve efficiency or cash flow without a direct price reduction, such as extended payment terms. Cost avoidance prevents a future cost increase, such as negotiating down a supplier price rise. Report each type separately so leadership is not misled.',
        },
        {
          question: 'How should the baseline price be set?',
          answer:
            'Use the last contracted or last paid price for the same specification, documented with a contract, invoice or index reference. If specifications changed, adjust the baseline for the specification difference and record the adjustment. Finance should agree the baseline method before savings are claimed.',
        },
        {
          question: 'Why does finance sometimes reject procurement savings?',
          answer:
            'Common reasons are an undocumented baseline, forecast volumes that never materialised, double counting the same saving across periods, or counting a market price fall as a procurement saving. Linking every claim to evidence and actual volumes prevents most disputes.',
        },
      ],
    },
    'material-expediting-customs-report': {
      overview:
        'A material expediting and customs report tracks imported purchase orders from supplier confirmation through production, shipment, customs clearance and warehouse receipt. Expediters, logistics coordinators and project procurement teams use it to protect delivery dates for critical materials and equipment. The report records expediting milestones such as order acknowledgement, manufacturing progress, inspection, packing, vessel or flight booking and estimated time of arrival. It also captures customs clearance documents including the commercial invoice, packing list, bill of lading or airway bill, certificate of origin and any import permits. By making delays visible early, the report supports decisions on rescheduling installation work, arranging premium freight, splitting shipments or escalating to suppliers before a late delivery becomes a project delay. It also creates a reliable audit trail for freight, duty and demurrage costs charged to each order.',
      whenToUse: [
        'For imported orders with long lead times where production or shipment slippage would affect a project schedule',
        'When several shipments are in transit and customs brokers need accurate documents before arrival',
        'During weekly expediting meetings to review overdue milestones and agree recovery actions with suppliers',
        'When materials are subject to import permits, inspections or duty exemptions that must be arranged in advance',
      ],
      keyFields: [
        {
          field: 'Purchase order and line item',
          explanation:
            'Reference the exact PO number and line so partial shipments can be tracked. Tracking at PO level only hides which items are late.',
        },
        {
          field: 'Expediting milestone and planned date',
          explanation:
            'Record milestones such as order acknowledgement, production start, inspection, ex-works date and shipment date with planned and actual dates. Missing milestone dates make slippage invisible until it is too late.',
        },
        {
          field: 'Incoterms and delivery point',
          explanation:
            'State the agreed Incoterms 2020 rule, for example FOB, CIF or DAP, and the named place. Confusion over Incoterms causes disputes about who arranges freight, insurance and customs clearance.',
        },
        {
          field: 'Shipping documents status',
          explanation:
            'Track the commercial invoice, packing list, bill of lading or airway bill and certificate of origin. Late or inaccurate documents are a leading cause of customs delays and demurrage charges.',
        },
        {
          field: 'Customs broker and entry status',
          explanation:
            'Record the appointed broker, the customs entry number and clearance status. Without this, nobody can answer where a shipment is held or why.',
        },
        {
          field: 'Estimated and actual arrival dates',
          explanation:
            'Maintain a realistic ETA and update it when vessels or flights change. Stale ETAs cause warehouse and project teams to plan around dates that will not happen.',
        },
        {
          field: 'Delay reason and recovery action',
          explanation:
            'State the root cause of any delay and the agreed recovery action with an owner and date. Recording only a new date without a cause leads to repeated slippage.',
        },
      ],
      howToUse: [
        'Create one tracking line per PO line item and enter supplier, Incoterms, required delivery date and planned milestones',
        'Update milestone progress weekly from supplier reports, inspection certificates and freight forwarder updates',
        'Check shipping documents for accuracy against the PO before the vessel sails or the flight departs',
        'Send documents to the customs broker in advance and monitor entry filing, duty payment and clearance status',
        'Confirm warehouse receipt against the packing list and close the line only after goods receipt is posted',
      ],
      faqs: [
        {
          question: 'Which documents are normally required for customs clearance?',
          answer:
            'Typically a commercial invoice, packing list, bill of lading or airway bill, certificate of origin and, where applicable, import permits, inspection certificates or duty exemption approvals. Requirements vary by country and commodity, so confirm with the customs broker before shipment.',
        },
        {
          question: 'How do Incoterms affect expediting responsibilities?',
          answer:
            'Incoterms define who arranges and pays for main carriage, insurance and export or import clearance, and where risk transfers. Under EXW the buyer controls most of the journey, while under DDP the seller delivers cleared to the destination. Expediting effort and document responsibilities should follow the agreed rule.',
        },
        {
          question: 'What should happen when a milestone slips?',
          answer:
            'Record the cause, obtain a revised committed date from the supplier in writing, assess the impact on the required delivery date, and agree a recovery plan such as overtime production, split shipment or air freight. Escalate early rather than waiting for the shipment date to pass.',
        },
      ],
    },
    'supplier-performance-kpi-scorecard': {
      overview:
        'A supplier performance KPI scorecard measures an individual supplier against agreed service, quality, delivery and commercial targets over a defined period. Supplier relationship managers and category managers use it to run structured performance reviews, allocate future volume and decide whether to develop, retain or exit a supplier. Typical measures include on-time in-full delivery, quality defect rates, responsiveness, invoice accuracy and cost competitiveness. Each KPI is weighted to reflect its importance, scored against a target and combined into an overall rating. A well-designed scorecard supports objective decisions on contract renewal, improvement plans and new business awards, replacing anecdotal impressions with evidence gathered from goods receipt, quality inspection and accounts payable data. Over time, trend data from the scorecard shows whether corrective actions are working or whether stronger intervention is needed.',
      whenToUse: [
        'At quarterly or annual supplier business reviews to discuss performance and agree improvement actions',
        'Before contract renewal or volume reallocation between competing suppliers',
        'When delivery or quality problems are recurring and a formal improvement plan is required',
        'During supplier segmentation to decide which suppliers merit strategic relationship investment',
      ],
      keyFields: [
        {
          field: 'KPI name and definition',
          explanation:
            'Define each measure precisely, for example OTIF as orders delivered on the promised date and in the full quantity. Ambiguous definitions let each party claim a different result.',
        },
        {
          field: 'Weighting',
          explanation:
            'Assign each KPI a percentage weight so the total equals 100 percent. Weighting delivery at the same level as minor administrative measures dilutes the scorecard and hides serious failures.',
        },
        {
          field: 'Target and tolerance',
          explanation:
            'State the target and the acceptable tolerance band, such as 95 percent OTIF with amber from 90 to 94 percent. Without tolerances, small variations trigger disproportionate disputes.',
        },
        {
          field: 'Actual result and data source',
          explanation:
            'Record the measured result and its source system, such as ERP goods receipt dates or quality inspection records. Scores based on memory rather than system data will be challenged.',
        },
        {
          field: 'Score and RAG status',
          explanation:
            'Convert each result into a score and a red, amber or green status using a pre-agreed scale. Changing the scale after results are known destroys trust in the process.',
        },
        {
          field: 'Improvement action and owner',
          explanation:
            'For every red KPI, record a corrective action, an owner on both sides and a completion date. A scorecard without actions is a report, not a management tool.',
        },
      ],
      howToUse: [
        'Agree KPIs, definitions, weightings and targets with the supplier and record them in the contract or service schedule',
        'Extract performance data from ERP, quality and finance systems for the review period',
        'Calculate weighted scores and identify red KPIs that require corrective action',
        'Review the scorecard with the supplier, agree root causes and document improvement actions with dates',
        'Track actions to completion and carry unresolved red items into the next review and any renewal decision',
      ],
      faqs: [
        {
          question: 'How should KPI weightings be set?',
          answer:
            'Weight KPIs according to their impact on operations. For a production-critical supplier, delivery and quality usually carry the highest weights, while documentation and responsiveness carry less. Agree weightings with the supplier in advance and keep the total at 100 percent.',
        },
        {
          question: 'What does OTIF measure and why is it used?',
          answer:
            'OTIF means on-time in-full: the percentage of orders delivered on the agreed date and in the complete quantity ordered. It is used because a delivery that is on time but short, or complete but late, still disrupts operations, so both conditions must be met together.',
        },
        {
          question: 'What happens when a supplier scores red repeatedly?',
          answer:
            'Place the supplier on a formal improvement plan with measurable milestones and a review date. If performance does not recover, consequences can include reduced volume, withholding new awards, invoking contractual remedies or exiting the supplier through a managed transition.',
        },
      ],
    },
    'supply-chain-master-kpi-scorecard': {
      overview:
        'A supply chain master KPI scorecard gives leadership a consolidated view of end-to-end supply chain performance across procurement, inventory, logistics, warehousing and service. Supply chain directors and operations managers use it to see whether the whole chain is improving or whether gains in one function are creating problems in another. Measures typically include OTIF to customers, inventory turns, forecast accuracy, supplier OTIF, warehouse picking accuracy, transport cost per unit and perfect order rate. Each KPI has an owner, a target and a trend, so reviews focus on the few measures that are off track. The scorecard supports decisions on inventory investment, capacity planning, network changes and where management attention and capital should be directed next. Because all measures share one reporting cycle and one review forum, conflicting functional priorities can be resolved with evidence.',
      whenToUse: [
        'At monthly supply chain or operations reviews to assess overall performance against targets',
        'When setting annual supply chain objectives and cascading them to functional teams',
        'After a network, systems or process change to verify whether expected benefits materialised',
        'When service levels are falling and leadership needs to identify which link in the chain is responsible',
      ],
      keyFields: [
        {
          field: 'KPI and functional owner',
          explanation:
            'Assign every KPI a single accountable owner, even when several teams contribute. Shared ownership without a lead owner usually means nobody acts when the measure turns red.',
        },
        {
          field: 'Definition and calculation',
          explanation:
            'Document the exact formula and data source for each KPI. Inventory turns, for example, must state whether average or closing inventory is used, or trends cannot be compared.',
        },
        {
          field: 'Target and threshold',
          explanation:
            'Set a target and red and amber thresholds based on customer requirements and realistic capability. Targets copied from benchmarks without context create either complacency or impossible goals.',
        },
        {
          field: 'Actual, trend and variance commentary',
          explanation:
            'Show the current result, the trend over recent periods and a short explanation of variance. A number without commentary forces the review meeting to spend its time discovering causes.',
        },
        {
          field: 'Leading and lagging indicator flag',
          explanation:
            'Mark whether the KPI predicts future performance, such as forecast accuracy, or reports past results, such as OTIF. A scorecard of only lagging indicators explains failure after it has already happened.',
        },
        {
          field: 'Corrective action reference',
          explanation:
            'Link each red KPI to an action with an owner and date. Without this link, the same red measures reappear month after month.',
        },
      ],
      howToUse: [
        'Select a balanced set of KPIs covering service, cost, inventory, quality and responsiveness, and assign owners',
        'Agree definitions, formulas and data sources, then automate extraction where systems allow',
        'Set targets and thresholds with functional leaders and publish the scorecard on a fixed monthly cycle',
        'Review red KPIs in the operations meeting, agree root causes and assign corrective actions',
        'Track trends over at least six periods before changing targets, so seasonal effects are not mistaken for improvement',
      ],
      faqs: [
        {
          question: 'How many KPIs should a master scorecard contain?',
          answer:
            'Most effective scorecards carry between eight and fifteen KPIs. Fewer can hide important trade-offs, while more than fifteen dilutes attention and turns the review into a data-reading exercise. Each KPI should drive a decision or an action.',
        },
        {
          question: 'What is the difference between a master scorecard and a supplier scorecard?',
          answer:
            'A supplier scorecard measures one external supplier against contract targets. A master scorecard measures the performance of the whole internal supply chain, including functions such as planning, warehousing and transport, and shows how they interact.',
        },
        {
          question: 'Why do KPIs sometimes improve while customer service gets worse?',
          answer:
            'This usually happens when a KPI is optimised in isolation, for example cutting inventory so aggressively that availability falls. A balanced scorecard that pairs cost measures with service measures makes such trade-offs visible before customers are affected.',
        },
      ],
    },
    'supply-chain-risk-control-suite': {
      overview:
        'A supply chain risk and control suite is a structured set of registers and controls used to identify, assess and mitigate disruptions across suppliers, logistics routes, inventory and compliance. Risk managers, procurement leaders and supply chain directors use it to move from reacting to shortages toward anticipating them. The core tool is a risk register that scores each risk by likelihood and impact, assigns an owner and records mitigation and contingency actions. The suite also covers supplier financial health checks, single-source exposure, geographic concentration, lead-time variability and regulatory change. It supports decisions on dual sourcing, safety stock, alternate routes, contract protections and insurance, and gives leadership a clear view of residual exposure after controls are applied. The suite is reviewed after every significant disruption so lessons learned become permanent controls rather than forgotten experience.',
      whenToUse: [
        'When a critical material or service depends on a single supplier, site or country',
        'After a disruption such as a supplier failure, port closure or quality escape exposes weak controls',
        'During annual planning to prioritise resilience investment against the highest-scoring risks',
        'Before entering a new market, supplier or logistics route with unfamiliar regulatory or operational risks',
      ],
      keyFields: [
        {
          field: 'Risk description and cause',
          explanation:
            'Describe the risk event and its cause separately, for example supplier insolvency caused by customer concentration. Vague descriptions such as supply risk cannot be mitigated.',
        },
        {
          field: 'Likelihood score',
          explanation:
            'Score probability on a defined scale, such as 1 rare to 5 almost certain, using evidence like supplier financial data or route history. Guessed scores without evidence make prioritisation arbitrary.',
        },
        {
          field: 'Impact score',
          explanation:
            'Score the operational, financial and customer impact if the risk occurs. A low-likelihood event with catastrophic impact, such as loss of a sole-source plant, still requires contingency planning.',
        },
        {
          field: 'Inherent and residual risk rating',
          explanation:
            'Record the rating before controls and the residual rating after controls. Reporting only the inherent rating hides whether mitigations are actually working.',
        },
        {
          field: 'Mitigation and contingency actions',
          explanation:
            'Distinguish actions that reduce likelihood or impact now, such as dual sourcing, from contingency plans activated if the event occurs, such as alternate routing. Confusing the two leaves gaps in both.',
        },
        {
          field: 'Risk owner and review date',
          explanation:
            'Assign a named owner and a review date for every risk. Risks without owners or review dates quietly become outdated while conditions change.',
        },
        {
          field: 'Trigger or early warning indicator',
          explanation:
            'Define a measurable signal, such as supplier OTIF falling below a threshold or a credit rating downgrade, that escalates the risk before it materialises.',
        },
      ],
      howToUse: [
        'Map critical supply chains and identify single points of failure across suppliers, sites, routes and systems',
        'Score each risk for likelihood and impact with the teams who own the exposure, using evidence where available',
        'Agree mitigation actions for high-rated risks and contingency plans for high-impact risks, with owners and dates',
        'Monitor early warning indicators monthly and escalate risks whose triggers are breached',
        'Review the register quarterly, update residual ratings and report the top exposures to leadership',
      ],
      faqs: [
        {
          question: 'How are likelihood and impact scores combined?',
          answer:
            'Multiply or plot likelihood against impact on a risk matrix to produce a priority rating, commonly red, amber or green. High impact combined with even moderate likelihood should be treated as a priority, because the cost of the event occurring is severe.',
        },
        {
          question: 'What is the difference between mitigation and contingency?',
          answer:
            'Mitigation reduces the likelihood or impact of a risk before it happens, such as qualifying a second source. Contingency is the prepared response if the event happens anyway, such as switching volume to that second source under a pre-agreed plan.',
        },
        {
          question: 'How often should the risk register be reviewed?',
          answer:
            'Review high-rated risks monthly and the full register at least quarterly, and immediately after any disruption or major change such as a supplier acquisition or new trade restriction. Risk conditions change faster than annual planning cycles.',
        },
      ],
    },
    'logistics-trip-delivery-tracker': {
      overview:
        'A logistics trip and delivery tracker records each vehicle journey from dispatch to proof of delivery, linking orders, routes, drivers and customers in one place. Transport coordinators, dispatchers and customer service teams use it to control daily deliveries, answer customer queries and verify that goods arrived complete and on time. The tracker captures the trip sheet details such as vehicle, driver, route sequence, loading confirmation, departure and arrival times and any exceptions. It also records proof of delivery evidence including the receiver name, signature, time and notes on shortages or damage. The data supports decisions on route optimisation, carrier performance, detention charges and claims, and provides the delivery evidence needed when customers dispute receipt or invoice quantities. It also gives finance a dependable basis for verifying carrier invoices, waiting-time charges and delivery-related credits before payment.',
      whenToUse: [
        'For daily own-fleet or dedicated carrier operations where multiple drops must be sequenced and monitored',
        'When customers frequently query delivery status and the team needs one reliable source of trip information',
        'To investigate delivery failures, damage claims or disputes over quantities received',
        'When measuring carrier or driver performance on on-time arrival and proof of delivery compliance',
      ],
      keyFields: [
        {
          field: 'Trip number, vehicle and driver',
          explanation:
            'Assign a unique trip number and record the vehicle registration and driver name. Without a unique trip reference, delivery notes, fuel records and claims cannot be reconciled.',
        },
        {
          field: 'Route and drop sequence',
          explanation:
            'List delivery points in planned sequence with addresses and time windows. Re-sequencing without updating the tracker causes missed windows and confused customer communication.',
        },
        {
          field: 'Order and delivery note references',
          explanation:
            'Link each drop to its sales order and delivery note numbers so quantities dispatched can be matched to quantities signed for at delivery.',
        },
        {
          field: 'Departure, arrival and completion times',
          explanation:
            'Record actual times for dispatch, arrival at each drop and trip completion. Estimated times copied as actuals destroy the value of the tracker for performance analysis.',
        },
        {
          field: 'Proof of delivery details',
          explanation:
            'Capture the receiver name, signature or electronic confirmation, delivery time and any remarks. A POD without a receiver name is weak evidence in a dispute.',
        },
        {
          field: 'Exceptions and remarks',
          explanation:
            'Record shortages, damage, refusals, waiting time and failed delivery attempts with reasons. Unrecorded exceptions surface later as unexplained claims and credits.',
        },
        {
          field: 'Odometer and fuel readings',
          explanation:
            'Where own-fleet cost control matters, record start and end odometer readings and fuel issued. Missing readings make cost per trip and fuel variance impossible to verify.',
        },
      ],
      howToUse: [
        'Create the trip record at dispatch with vehicle, driver, route sequence and linked delivery notes',
        'Confirm loading quantities against delivery notes before the vehicle departs',
        'Update arrival and completion times at each drop and capture proof of delivery evidence',
        'Record exceptions immediately and notify customer service of failed or partial deliveries the same day',
        'Close the trip on return, reconcile signed delivery notes and review exceptions and waiting times weekly',
      ],
      faqs: [
        {
          question: 'What counts as valid proof of delivery?',
          answer:
            'A valid POD identifies the goods delivered, the delivery location, the date and time, and the name and signature of the receiver, with any shortages or damage noted at the time. Electronic POD with GPS and photo evidence is increasingly accepted where contracts allow it.',
        },
        {
          question: 'How does a trip tracker help with delivery disputes?',
          answer:
            'It links the order, delivery note, vehicle movement and signed POD into one record. When a customer claims non-delivery or short delivery, the team can produce timed evidence instead of relying on driver recollection.',
        },
        {
          question: 'What should be recorded when a delivery fails?',
          answer:
            'Record the arrival time, the reason for failure such as premises closed or goods refused, who was contacted, and the agreed next action. This protects against unjustified re-delivery charges and helps identify recurring address or scheduling problems.',
        },
      ],
    },
    'non-conformance-report-ncr-scar': {
      overview:
        'A non-conformance report records a product, material or service that fails to meet specification, drawing or contract requirements, and drives it through containment, root cause analysis and corrective action. Quality engineers, inspectors and supplier quality teams use NCRs for internal and incoming failures, and supplier corrective action requests, known as SCARs, when the supplier must formally investigate and respond. The document separates immediate containment, such as quarantining affected stock, from the permanent corrective action that prevents recurrence. It supports decisions on use-as-is, rework, repair, return to supplier or scrap, and creates the evidence trail required by quality management systems such as ISO 9001. Effective NCR discipline reduces repeat defects, protects production and customers, and feeds supplier performance scorecards with factual quality data.',
      whenToUse: [
        'When incoming inspection rejects material that does not meet specification or drawing requirements',
        'When a defect is found in production or by a customer and affected stock must be contained immediately',
        'When the same defect recurs and a formal supplier corrective action request is required',
        'During internal or external quality audits to demonstrate controlled handling of non-conforming output',
      ],
      keyFields: [
        {
          field: 'NCR number, date and originator',
          explanation:
            'Assign a unique sequential number and record who raised the report and when. Unnumbered reports cannot be tracked to closure or linked to supplier scorecards.',
        },
        {
          field: 'Item, batch and quantity affected',
          explanation:
            'Identify the part number, batch or serial numbers and the quantity inspected, rejected and still in stock. Without batch traceability, containment cannot be verified.',
        },
        {
          field: 'Requirement versus actual condition',
          explanation:
            'State the specification or drawing requirement and the measured actual result with evidence such as photos or test data. Descriptions such as poor quality give the supplier nothing to investigate.',
        },
        {
          field: 'Containment action',
          explanation:
            'Record immediate actions such as quarantine, sorting, stop-shipment or customer notification, with dates. Containment protects the customer while root cause work proceeds.',
        },
        {
          field: 'Root cause analysis',
          explanation:
            'Document the verified root cause using methods such as 5 Whys or fishbone analysis. Operator error is rarely a sufficient root cause because it does not explain why the process allowed the error.',
        },
        {
          field: 'Corrective and preventive action',
          explanation:
            'State the permanent fix, its owner and completion date, and how effectiveness will be verified. Actions such as retrain operator without process change usually fail effectiveness checks.',
        },
        {
          field: 'Disposition and closure verification',
          explanation:
            'Record the disposition decision, who approved it, and evidence that corrective action worked over subsequent batches before closing the NCR.',
        },
      ],
      howToUse: [
        'Raise the NCR as soon as the non-conformance is confirmed and quarantine affected stock',
        'Notify the supplier or internal process owner and agree containment within the required response time',
        'Complete root cause analysis with evidence and agree corrective actions with owners and dates',
        'Implement the corrective action and monitor subsequent batches or deliveries for recurrence',
        'Verify effectiveness, update related documents or controls and close the NCR with quality approval',
      ],
      faqs: [
        {
          question: 'What is the difference between an NCR and a SCAR?',
          answer:
            'An NCR is the internal record of a non-conformance and its disposition. A SCAR is a formal request issued to a supplier requiring investigation, root cause analysis and corrective action within a set timeframe. A supplier-related NCR often generates a SCAR.',
        },
        {
          question: 'What is the difference between containment and corrective action?',
          answer:
            'Containment is the immediate step that stops the defect reaching production or the customer, such as quarantining stock. Corrective action eliminates the root cause so the defect does not recur. Containment without corrective action guarantees repeat failures.',
        },
        {
          question: 'When can non-conforming material be used as-is?',
          answer:
            'Use-as-is requires a documented engineering and quality assessment that the deviation does not affect form, fit, function, safety or regulatory compliance, approved by authorised personnel and, where required, the customer. It should be an exception, not a routine shortcut.',
        },
      ],
    },
    'vendor-onboarding-pqq': {
      overview:
        'A vendor onboarding and pre-qualification questionnaire, or PQQ, is used to assess whether a potential supplier is capable, compliant and financially sound before it is invited to tender or added to the approved vendor list. Procurement and vendor management teams use it to screen suppliers on legal status, financial stability, capacity, quality systems, health and safety, insurance and ethical standards. The PQQ collects evidence such as trade licences, audited financials, certifications, references and policies, and scores responses against pass or fail criteria. It supports decisions on which suppliers progress to an RFQ or tender, which require conditions or audits, and which are rejected. A rigorous PQQ reduces the risk of awarding work to suppliers who cannot deliver, cannot comply or may fail mid-contract.',
      whenToUse: [
        'Before inviting new suppliers to a tender or RFQ for significant goods, works or services',
        'When adding a supplier to the approved vendor master for recurring purchases',
        'For high-risk categories such as construction, transport or outsourced services where compliance failures carry serious consequences',
        'When refreshing an approved supplier list and re-validating licences, insurance and certifications',
      ],
      keyFields: [
        {
          field: 'Legal identity and registrations',
          explanation:
            'Collect the registered company name, trade licence, tax registration and ownership details, and verify them against official records. Mismatched legal names cause contract and payment problems later.',
        },
        {
          field: 'Financial standing',
          explanation:
            'Request recent audited financial statements or bank references proportionate to contract value. Skipping financial checks risks supplier failure during delivery.',
        },
        {
          field: 'Capacity and experience',
          explanation:
            'Ask for comparable contracts, production or service capacity and key personnel. Claims of capacity should be supported by references that are actually contacted.',
        },
        {
          field: 'Quality, safety and environmental systems',
          explanation:
            'Record certifications such as ISO 9001, ISO 14001 or ISO 45001 with expiry dates, and verify scope covers the goods or services offered. Expired or out-of-scope certificates are a common oversight.',
        },
        {
          field: 'Insurance coverage',
          explanation:
            'Confirm public liability, product liability or professional indemnity cover appropriate to the risk, with limits and expiry dates. Insurance that expires mid-contract must be tracked for renewal.',
        },
        {
          field: 'Compliance declarations',
          explanation:
            'Obtain declarations on anti-bribery, sanctions, modern slavery and conflicts of interest where applicable. Unsigned or generic declarations provide little protection.',
        },
        {
          field: 'Scoring outcome and conditions',
          explanation:
            'Record the pass, conditional pass or fail outcome with reasons and any conditions such as a site audit. Undocumented decisions cannot be defended if a rejected supplier challenges the outcome.',
        },
      ],
      howToUse: [
        'Define mandatory pass or fail criteria and scored criteria proportionate to the contract value and risk',
        'Issue the PQQ with a clear deadline and a list of evidence required for each answer',
        'Verify licences, certifications and references independently rather than accepting copies at face value',
        'Score responses consistently, record the outcome and notify suppliers of the result',
        'Create the approved vendor record only for suppliers who pass, and diarise expiry dates for licences and insurance',
      ],
      faqs: [
        {
          question: 'What is the difference between a PQQ and an RFQ?',
          answer:
            'A PQQ assesses whether a supplier is qualified and capable in principle, without asking for prices for a specific requirement. An RFQ asks qualified suppliers to quote prices and terms for defined goods or services. The PQQ normally comes first so pricing is only sought from capable suppliers.',
        },
        {
          question: 'Should every supplier complete a full PQQ?',
          answer:
            'No. Apply proportionate checks based on spend and risk. Low-value, low-risk purchases may need only basic legal and bank verification, while high-value or safety-critical contracts justify full financial, technical and compliance assessment.',
        },
        {
          question: 'What happens if a supplier fails the PQQ?',
          answer:
            'Record the reasons, inform the supplier, and exclude it from the relevant tender or approved list. Where failure is remediable, such as an expired certificate, allow resubmission once corrected, but do not waive mandatory safety or legal criteria.',
        },
      ],
    },
    'service-entry-sheet-ses': {
      overview:
        'A service entry sheet, or SES, is the formal record that a contracted service has been performed, inspected and accepted, enabling payment to the service provider. It is the services equivalent of a goods receipt note and is central to the three-way match for services. Operations supervisors, project engineers and contract managers raise an SES against a service purchase order for work such as maintenance, cleaning, transport, consultancy or construction activities. The sheet confirms the quantity or milestone achieved, the period of service and acceptance by the responsible person. It supports decisions to release payment, deduct for incomplete work or withhold acceptance until defects are corrected, and it prevents payment for services that were never delivered or never verified. Used consistently, it also builds a performance history for each service provider that informs renewal and rate negotiations.',
      whenToUse: [
        'When a service purchase order requires confirmation of work performed before the supplier invoice can be paid',
        'For recurring services such as cleaning, security or maintenance billed monthly against measured performance',
        'At completion of a service milestone, such as a maintenance shutdown stage or a consultancy deliverable',
        'When quantities are variable, such as man-hours or trips, and actuals must be agreed before invoicing',
      ],
      keyFields: [
        {
          field: 'Service purchase order reference',
          explanation:
            'Link the SES to the service PO and line item so the accepted value can be matched against the ordered rate and quantity. SES documents without a PO reference bypass budget and approval controls.',
        },
        {
          field: 'Service description and period',
          explanation:
            'Describe the service performed and the exact period or milestone dates. Vague descriptions such as monthly services make later verification impossible.',
        },
        {
          field: 'Quantity or percentage complete',
          explanation:
            'Record measured quantities such as hours, trips or percentage of milestone complete, with supporting timesheets or reports. Accepting 100 percent by default overpays for incomplete work.',
        },
        {
          field: 'Rate and accepted value',
          explanation:
            'Apply the PO rate to the accepted quantity to produce the payable value. Rate differences between the SES and the invoice are a frequent cause of payment blocks.',
        },
        {
          field: 'Acceptance confirmation and signature',
          explanation:
            'The responsible supervisor confirms the service met the required standard, or records deductions and defects. Acceptance by someone who did not witness the work defeats the control.',
        },
        {
          field: 'Supporting evidence reference',
          explanation:
            'Reference timesheets, job cards, inspection reports or deliverables that prove performance. An SES without evidence cannot withstand audit or dispute.',
        },
      ],
      howToUse: [
        'Confirm the service PO, rate and measurement method before the service period begins',
        'Collect evidence of performance during the period, such as timesheets, job cards or milestone reports',
        'Prepare the SES with measured quantities, apply PO rates and record any deductions for incomplete work',
        'Obtain acceptance from the responsible supervisor and post the SES in the ERP system',
        'Match the supplier invoice against the PO and SES before releasing payment through accounts payable',
      ],
      faqs: [
        {
          question: 'What is the difference between an SES and a GRN?',
          answer:
            'A goods receipt note confirms physical goods received into stock. A service entry sheet confirms that a service was performed and accepted. Both serve as the receipt leg of the three-way match, but services cannot be counted in a warehouse, so acceptance relies on measurement and supervisor confirmation.',
        },
        {
          question: 'Can a supplier invoice be paid without an SES?',
          answer:
            'For service purchase orders, payment should wait until an SES is posted, because the SES is the evidence that the service was received. Paying on invoice alone removes the control that prevents payment for undelivered services.',
        },
        {
          question: 'How are deductions handled on an SES?',
          answer:
            'Record the measured shortfall or defect, apply the contractual deduction or reduced quantity, and state the reason on the SES. The supplier should invoice the accepted value, and any dispute is resolved against the evidence attached to the SES.',
        },
      ],
    },
    'warehouse-picking-list': {
      overview:
        'A warehouse picking list instructs warehouse staff which items, quantities and locations to pick to fulfil a customer order, production order or stock transfer. Warehouse supervisors and inventory controllers use it to organise picking work, maintain stock accuracy and meet dispatch deadlines. The list is generated from allocated stock and shows bin locations, item codes, quantities and any batch, serial or expiry requirements. Picking accuracy directly affects customer service, because a wrong pick creates a short shipment, a return or a production stoppage. A well-structured picking list supports decisions on wave planning, picker allocation and replenishment, and provides the confirmation record that updates inventory when picked quantities differ from the quantities requested. It also provides the workload data needed to balance labour across shifts and to justify automation or layout changes.',
      whenToUse: [
        'For every customer order, production issue or inter-warehouse transfer that requires stock to be picked',
        'When multiple orders are released together and picking must be organised into waves or zones',
        'For batch-controlled or expiry-sensitive stock where FEFO or specific lot selection is required',
        'When cycle counting or stock investigations need a record of what was picked, by whom and from which location',
      ],
      keyFields: [
        {
          field: 'Picking list or wave number',
          explanation:
            'Assign a unique reference so picked quantities, exceptions and the picker identity can be traced. Unreferenced lists make stock discrepancies impossible to investigate.',
        },
        {
          field: 'Item code and description',
          explanation:
            'Show both the item code and a clear description, including variant details such as size or grade. Descriptions alone cause wrong picks where items look similar.',
        },
        {
          field: 'Bin location',
          explanation:
            'State the exact storage location to pick from, sequenced in an efficient walking route. Wrong or missing locations waste time and encourage pickers to take stock from wherever they find it.',
        },
        {
          field: 'Quantity to pick and unit of measure',
          explanation:
            'State the quantity and unit clearly, distinguishing eaches from cases or pallets. Unit-of-measure confusion is a frequent cause of tenfold picking errors.',
        },
        {
          field: 'Batch, lot or expiry instruction',
          explanation:
            'Specify the required batch or earliest-expiry-first rule where applicable. Picking the newest stock first leaves older stock to expire.',
        },
        {
          field: 'Picked quantity confirmation',
          explanation:
            'Record the actual quantity picked and any shortfall with a reason. Confirming the requested quantity when less was picked corrupts inventory records and short-ships the customer silently.',
        },
        {
          field: 'Picker name and completion time',
          explanation:
            'Record who picked the list and when it was completed to support accuracy measurement and workload analysis.',
        },
      ],
      howToUse: [
        'Release orders into waves based on cut-off times, carrier collections and picking capacity',
        'Generate the picking list from allocated stock with locations sequenced for an efficient route',
        'Pick each line, scan or tick off items and record actual quantities and any shortfalls with reasons',
        'Move picked stock to the packing area and reconcile shortfalls with inventory control for replenishment or reallocation',
        'Confirm the completed list in the system so inventory is relieved and the order can proceed to packing and dispatch',
      ],
      faqs: [
        {
          question: 'What is wave picking and when is it used?',
          answer:
            'Wave picking groups several orders into a wave released at the same time, often aligned to carrier cut-offs or production schedules. It balances workload, allows batch or zone picking and ensures orders for the same departure are completed together.',
        },
        {
          question: 'How is picking accuracy measured?',
          answer:
            'Picking accuracy is the percentage of order lines picked correctly in item and quantity, measured from packing checks, customer claims and stock adjustments. High-performing warehouses typically target 99.5 percent line accuracy or better, supported by barcode scanning.',
        },
        {
          question: 'What should a picker do when stock is not in the location?',
          answer:
            'Record a short pick with the reason, do not substitute stock from another location without system direction, and alert inventory control to investigate and replenish. Quiet substitutions hide stock record errors until they cause a stock-out.',
        },
      ],
    },
    'goods-receipt-note-grn': {
      overview:
        'A goods receipt note, or GRN, is the warehouse record confirming that goods ordered on a purchase order have been physically received, counted and accepted into stock. Goods-in staff, warehouse supervisors and accounts payable teams rely on it as the receipt leg of the three-way match between purchase order, goods receipt and supplier invoice. The GRN records quantities received, quantities accepted or rejected, batch details and the delivery reference, and it triggers inventory updates and liability recognition. It supports decisions to release payment, raise a non-conformance report for damaged or incorrect goods, or return material to the supplier. Without an accurate GRN, companies pay for goods never received, stock records drift and supplier disputes cannot be resolved with evidence. Consistent GRN discipline also improves supplier delivery measurement, because receipt dates and accepted quantities are recorded once, accurately, at source.',
      whenToUse: [
        'For every delivery of goods against a purchase order before the stock is put away or used',
        'When a delivery is partial, damaged or different from the delivery note and the variance must be recorded',
        'Before accounts payable releases payment, as the receipt evidence in the three-way match',
        'When batch, serial or expiry traceability must be captured at the point of receipt',
      ],
      keyFields: [
        {
          field: 'GRN number and receipt date',
          explanation:
            'Assign a unique GRN number and record the actual date and time of receipt. Backdating receipts distorts supplier on-time delivery measurement and period-end liabilities.',
        },
        {
          field: 'Purchase order reference',
          explanation:
            'Link the receipt to the PO number and line items. Receipts without a PO reference bypass procurement controls and cannot be three-way matched.',
        },
        {
          field: 'Supplier delivery note reference',
          explanation:
            'Record the supplier delivery note number so the GRN can be traced to the physical delivery documents signed at the gate.',
        },
        {
          field: 'Quantity received, accepted and rejected',
          explanation:
            'Separate the quantity delivered from the quantity accepted into stock and any quantity rejected. Recording the delivered quantity as accepted overstates stock and authorises payment for defective goods.',
        },
        {
          field: 'Batch, serial and expiry details',
          explanation:
            'Capture lot numbers, serial numbers and expiry dates where traceability applies. Missing batch data makes recalls and warranty claims far more expensive.',
        },
        {
          field: 'Inspection status',
          explanation:
            'State whether goods are accepted, pending quality inspection or quarantined. Moving uninspected goods into available stock risks issuing defective material to production.',
        },
        {
          field: 'Receiver name and signature',
          explanation:
            'Identify who counted and accepted the goods. Anonymous receipts remove accountability when quantities are later disputed.',
        },
      ],
      howToUse: [
        'Check the delivery against the purchase order and supplier delivery note at the point of arrival',
        'Count and inspect the goods, noting damage, shortages or incorrect items on the delivery documents',
        'Create the GRN with accepted and rejected quantities, batch details and inspection status',
        'Quarantine rejected or suspect goods and raise a non-conformance report where required',
        'Post the GRN so inventory and accounts payable can complete the three-way match when the invoice arrives',
      ],
      faqs: [
        {
          question: 'What is the three-way match and where does the GRN fit?',
          answer:
            'The three-way match compares the purchase order, the goods receipt note and the supplier invoice. Payment is released only when item, quantity and price agree across all three. The GRN provides independent evidence that the goods were actually received and accepted.',
        },
        {
          question: 'What should happen if goods arrive damaged or short?',
          answer:
            'Note the damage or shortage on the delivery note before signing, photograph the condition, record accepted and rejected quantities separately on the GRN, quarantine damaged goods and notify procurement and the supplier the same day.',
        },
        {
          question: 'Can a GRN be created before the goods arrive?',
          answer:
            'No. A GRN must reflect a physical count at receipt. Creating it in advance to speed up payment removes the control the GRN exists to provide and creates liability for goods that may never arrive.',
        },
      ],
    },
    'delivery-note-packing-list': {
      overview:
        'A delivery note and packing list accompany a shipment and tell the receiver exactly what has been dispatched, in what quantities and in which packages. Despatch teams, carriers and receiving warehouses use them to verify deliveries, plan unloading and resolve quantity disputes. The delivery note is the commercial document the receiver signs as proof of delivery, referencing the order and the goods supplied. The packing list is the logistics document that details contents by carton, pallet or crate, including weights, dimensions and marks. Together they support decisions at goods-in on whether to accept a delivery, and they provide evidence for claims where cartons are missing or damaged. Accurate documents also speed customs clearance for export shipments, where packing details must match the commercial invoice.',
      whenToUse: [
        'With every outbound shipment to a customer, site or another warehouse',
        'For export shipments where customs and freight forwarders require carton-level packing details',
        'When a shipment is split across several vehicles or pallets and each unit must be identifiable',
        'When the receiver needs advance notice of weights, dimensions or handling requirements to plan unloading',
      ],
      keyFields: [
        {
          field: 'Delivery note number and order reference',
          explanation:
            'Give the delivery note a unique number and reference the customer order or purchase order. Receivers cannot match unreferenced deliveries to orders, which delays goods receipt.',
        },
        {
          field: 'Item, quantity and unit of measure',
          explanation:
            'List each item with quantity and unit, matching the order lines. Quantities that combine different items on one line make shortages impossible to prove.',
        },
        {
          field: 'Package breakdown',
          explanation:
            'On the packing list, state contents per carton, pallet or crate with package numbers and marks. Without a package breakdown, a missing carton cannot be identified at receipt.',
        },
        {
          field: 'Gross and net weight and dimensions',
          explanation:
            'Record accurate weights and dimensions per package and in total. Incorrect weights cause carrier surcharges, customs queries and handling problems.',
        },
        {
          field: 'Batch or serial numbers',
          explanation:
            'Include lot or serial references where traceability matters so the receiver can record them at goods-in without opening every package.',
        },
        {
          field: 'Receiver signature block',
          explanation:
            'Provide space for the receiver name, signature, date and remarks on condition. A delivery note without a signed receipt block loses its value as proof of delivery.',
        },
        {
          field: 'Handling and hazard information',
          explanation:
            'Flag fragile, hazardous or temperature-sensitive contents with the required marks. Missing hazard information can breach transport regulations and endanger handlers.',
        },
      ],
      howToUse: [
        'Generate the delivery note from the picked and packed order so quantities match what is physically loaded',
        'Build the packing list package by package as cartons and pallets are sealed, recording weights and marks',
        'Attach copies to the shipment and send an advance copy to the receiver or freight forwarder where required',
        'Have the driver obtain a signed, dated receipt with any shortages or damage noted at delivery',
        'File the signed delivery note against the order to support invoicing and any subsequent claim',
      ],
      faqs: [
        {
          question: 'What is the difference between a delivery note and a packing list?',
          answer:
            'A delivery note is the document the receiver signs to confirm receipt of the goods against an order. A packing list details how the goods are packed, carton by carton, with weights and dimensions. The delivery note proves delivery; the packing list proves contents.',
        },
        {
          question: 'What should the receiver write if goods are damaged?',
          answer:
            'Note the specific damage or shortage on the delivery note before signing, rather than signing clean and complaining later. A clean signature makes carrier and supplier claims much harder to sustain.',
        },
        {
          question: 'Why must the packing list match the commercial invoice on exports?',
          answer:
            'Customs authorities compare the packing list, commercial invoice and transport document. Mismatches in quantities, weights or marks trigger inspections, delays and penalties, so all three documents must be consistent before shipment.',
        },
      ],
    },
    'purchase-order-po': {
      overview:
        'A purchase order, or PO, is the buyer formal offer to purchase defined goods or services at an agreed price, quantity and delivery schedule, subject to stated terms and conditions. When the supplier accepts it, the PO becomes a binding contract. Buyers, budget holders and suppliers use it to control commitments, authorise spend and define exactly what must be delivered. The PO references the approved requisition or contract, states specifications, delivery address and required dates, and incorporates payment terms and legal conditions. It supports the three-way match with goods receipt and invoice, protects the buyer if the supplier fails to perform, and gives the supplier certainty of payment for conforming delivery. Purchasing without a PO removes these protections and is a common source of unauthorised spend and payment disputes.',
      whenToUse: [
        'For every committed purchase of goods or services above petty-cash level, before the supplier starts work or ships',
        'To call off quantities against a framework agreement or blanket contract',
        'When delivery schedule, specification or price must be contractually fixed with the supplier',
        'Before any supplier invoice can be processed, as the authority leg of the three-way match',
      ],
      keyFields: [
        {
          field: 'PO number and date',
          explanation:
            'Use a unique sequential PO number quoted on all supplier documents and correspondence. Invoices without a PO number cannot be matched and will be delayed.',
        },
        {
          field: 'Supplier legal name and address',
          explanation:
            'State the supplier registered legal entity exactly as contracted. Ordering from a trading name or wrong entity creates enforceability and payment problems.',
        },
        {
          field: 'Item specification and quantity',
          explanation:
            'Describe goods or services precisely, referencing drawings, standards or service levels, with quantity and unit of measure. Vague descriptions let suppliers deliver a lower specification legitimately.',
        },
        {
          field: 'Price, currency and tax treatment',
          explanation:
            'State the unit price, currency and whether taxes are included or excluded. Ambiguous tax treatment is a frequent cause of invoice disputes and short payments.',
        },
        {
          field: 'Delivery date, address and Incoterms',
          explanation:
            'Specify the required delivery date, delivery address and Incoterms rule where applicable. Without a firm date and place, late delivery cannot be enforced.',
        },
        {
          field: 'Payment terms',
          explanation:
            'State payment terms such as 30 days from invoice or acceptance, and any retention or milestone structure. Terms left to supplier invoices usually favour the supplier.',
        },
        {
          field: 'Terms and conditions reference',
          explanation:
            'Incorporate the buyer standard purchase terms covering quality, warranties, liability and termination. Accepting supplier terms by default can remove key protections.',
        },
        {
          field: 'Authorised approver',
          explanation:
            'Record approval in line with the delegation of authority for the PO value. Unapproved POs expose the organisation to commitments nobody authorised.',
        },
      ],
      howToUse: [
        'Raise the PO from an approved purchase requisition or contract call-off, checking price and specification',
        'Obtain approval according to the value-based delegation of authority before issuing',
        'Send the PO to the supplier and obtain written order acknowledgement confirming price and delivery date',
        'Monitor delivery against the PO date and expedite or amend formally if requirements change',
        'Close the PO after goods receipt or service acceptance and invoice matching are complete',
      ],
      faqs: [
        {
          question: 'When does a purchase order become a contract?',
          answer:
            'A PO is an offer. It becomes a binding contract when the supplier accepts it, typically by written acknowledgement or by starting performance. Buyers should obtain explicit acknowledgement so price and delivery commitments are confirmed before reliance is placed on them.',
        },
        {
          question: 'What happens if a supplier delivers without a PO?',
          answer:
            'The buyer has weak control over price, specification and terms, and accounts payable cannot complete a three-way match. Most organisations operate a no PO, no pay policy with narrow emergency exceptions that must be regularised immediately.',
        },
        {
          question: 'How should a PO be changed after issue?',
          answer:
            'Issue a formal PO amendment or revision referencing the original PO number, stating what changed and any price or date impact, and obtain supplier acknowledgement. Verbal changes and email side agreements create disputes about what was actually ordered.',
        },
      ],
    },
    'bid-comparison-statement-cs': {
      overview:
        'A bid comparison statement, often called a comparative statement or CS, summarises and evaluates competing supplier bids side by side to support a transparent award recommendation. Buyers and evaluation committees use it after an RFQ or tender to compare prices, technical compliance, delivery, payment terms and total cost on a like-for-like basis. The statement normalises bids so differences in scope, currency, taxes, freight or payment terms do not distort the ranking, and it records clarifications and exceptions. It supports decisions on award, negotiation strategy and approval within delegated authority, and it creates the audit trail that proves the award was fair and based on value rather than preference. A weak comparison that ranks raw prices without normalisation regularly produces the wrong winner.',
      whenToUse: [
        'After receiving quotations or tender bids and before recommending an award for approval',
        'When bids differ in scope, delivery terms, currency or payment terms and must be normalised to compare fairly',
        'For audit and governance purposes where the award decision must be evidenced and defensible',
        'When approval authority depends on value thresholds and the evaluated total determines the approver',
      ],
      keyFields: [
        {
          field: 'RFQ or tender reference and bid list',
          explanation:
            'Reference the enquiry number and list every supplier invited and every bid received, including no-bids. Omitting bidders from the record undermines the credibility of the competition.',
        },
        {
          field: 'Item-wise bid prices',
          explanation:
            'Enter unit and extended prices per item for each bidder exactly as quoted. Transcription errors here directly corrupt the ranking, so verify against the original quotations.',
        },
        {
          field: 'Normalisation adjustments',
          explanation:
            'Adjust bids to a common basis for freight, duties, taxes, currency conversion, scope gaps and payment term value. Comparing a delivered price with an ex-works price without adjustment is a classic evaluation error.',
        },
        {
          field: 'Technical and compliance assessment',
          explanation:
            'Record whether each bid meets the specification, with deviations and clarifications noted. Awarding to a non-compliant low bid transfers the cost into rework, delays or change orders.',
        },
        {
          field: 'Delivery and commercial terms',
          explanation:
            'Compare lead times, warranty, payment terms and validity periods alongside price. A cheap bid with unacceptable delivery or advance payment demands may be the most expensive overall.',
        },
        {
          field: 'Evaluated total and ranking',
          explanation:
            'Show the normalised evaluated total for each bidder and the resulting ranking, with the lowest compliant evaluated bid identified. Ranking on unadjusted totals misleads approvers.',
        },
        {
          field: 'Recommendation and approval block',
          explanation:
            'State the recommended supplier with justification, especially if not the lowest evaluated bid, and route for approval according to value thresholds.',
        },
      ],
      howToUse: [
        'Open bids together after the deadline and record prices and terms exactly as submitted',
        'Check bids for completeness and technical compliance, and seek written clarifications where needed',
        'Normalise all bids to a common scope, currency, tax and delivery basis and calculate evaluated totals',
        'Rank compliant bids, document the recommendation and any negotiation outcome',
        'Obtain approval at the correct authority level and issue the purchase order referencing the approved comparison',
      ],
      faqs: [
        {
          question: 'What does bid normalisation mean?',
          answer:
            'Normalisation adjusts bids to a like-for-like basis before comparison. Examples include adding freight and duties to ex-works prices, converting currencies at one rate, pricing missing scope items and valuing payment term differences. Without it, the cheapest-looking bid may not be the cheapest evaluated bid.',
        },
        {
          question: 'Can the award go to a bidder who is not the lowest price?',
          answer:
            'Yes, where the lowest bid is technically non-compliant, carries unacceptable delivery or commercial risk, or is not the lowest on an evaluated total-cost basis. The comparison statement must document the justification clearly so the decision withstands audit.',
        },
        {
          question: 'How do approval thresholds apply to a comparison statement?',
          answer:
            'The evaluated award value determines which authority level must approve, for example buyer, procurement manager or director thresholds set in the delegation of authority. Splitting an award to stay below a threshold is prohibited in most governance frameworks.',
        },
      ],
    },
    'request-for-quotation-rfq': {
      overview:
        'A request for quotation, or RFQ, invites selected suppliers to quote prices and terms for clearly defined goods or services so the buyer can compare offers and award on value. Buyers use an RFQ when the specification is fixed and price, delivery and commercial terms are the main variables. The document states quantities, specifications, delivery requirements, submission deadline and evaluation criteria, and gives every bidder the same information and the same opportunity. A disciplined RFQ supports competitive tension, defensible awards and reliable budgeting, and its responses feed directly into the bid comparison statement. Poorly specified RFQs produce incomparable bids, endless clarifications and awards based on assumptions rather than commitments. It also protects the buyer commercially, because suppliers price against a documented requirement rather than verbal descriptions that later change.',
      whenToUse: [
        'When the requirement and specification are fully defined and several capable suppliers can quote',
        'For repeat or catalogue purchases where competitive pricing must be refreshed',
        'When estimated value exceeds the threshold requiring documented competition under procurement policy',
        'Before committing budget, to establish a market price for a defined scope',
      ],
      keyFields: [
        {
          field: 'RFQ number and submission deadline',
          explanation:
            'Give the RFQ a unique number and a firm date, time and submission method. Late bids accepted informally destroy fairness and invite challenges from other bidders.',
        },
        {
          field: 'Scope and specification',
          explanation:
            'Describe items, quantities, standards, drawings and service levels precisely. Ambiguous specifications produce bids for different things that cannot be compared.',
        },
        {
          field: 'Delivery requirements',
          explanation:
            'State delivery location, required date or lead-time expectation and Incoterms where relevant. Bids priced on different delivery bases cannot be ranked without normalisation.',
        },
        {
          field: 'Pricing schedule format',
          explanation:
            'Require itemised unit prices, taxes, freight and totals in a common format. Free-format pricing forces the buyer to reconstruct bids and introduces errors.',
        },
        {
          field: 'Commercial terms to be quoted',
          explanation:
            'Ask bidders to state payment terms, warranty, validity period and any exceptions to buyer terms. Exceptions discovered after award become expensive negotiations.',
        },
        {
          field: 'Evaluation criteria',
          explanation:
            'Tell bidders how bids will be evaluated, such as lowest compliant evaluated price or a weighted price and technical score. Hidden criteria undermine trust and bid quality.',
        },
        {
          field: 'Clarification process',
          explanation:
            'Name a single contact and deadline for questions, with answers issued to all bidders. Private clarifications to one bidder compromise equal treatment.',
        },
      ],
      howToUse: [
        'Define the specification, quantities and delivery requirements with the requesting department',
        'Select capable suppliers, normally at least three, from the approved vendor list or pre-qualification process',
        'Issue the RFQ with a pricing schedule, deadline and evaluation criteria to all bidders simultaneously',
        'Answer clarifications in writing to all bidders and receive bids by the deadline',
        'Evaluate bids in a comparison statement, negotiate where policy allows and award through a purchase order',
      ],
      faqs: [
        {
          question: 'What is the difference between an RFQ, an RFP and a tender?',
          answer:
            'An RFQ seeks prices for a defined specification where price and terms decide. An RFP invites suppliers to propose solutions and methods, evaluated on technical merit as well as price. A tender is a formal, often regulated competitive process with strict submission and evaluation rules, commonly used for large or public contracts.',
        },
        {
          question: 'How are RFQ responses evaluated?',
          answer:
            'First check compliance with the specification and mandatory requirements, then compare evaluated prices after normalising freight, taxes, currency and payment terms. Where quality or delivery differences matter, apply the weighted criteria stated in the RFQ and record the outcome in a comparison statement.',
        },
        {
          question: 'How many suppliers should receive an RFQ?',
          answer:
            'Most policies require at least three quotations for competitive purchases above a set threshold. Inviting too many suppliers increases evaluation effort and reduces bidder motivation, so select a focused list of capable suppliers.',
        },
      ],
    },
    'purchase-requisition-pr': {
      overview:
        'A purchase requisition, or PR, is the internal request that authorises procurement to buy defined goods or services for a department, project or cost centre. Requesters and budget holders use it to state what is needed, why, by when and against which budget, before any commitment is made to a supplier. The PR passes through an approval workflow based on value and budget availability, then converts into a purchase order once sourcing is complete. It separates the person who needs the goods from the person who buys them, which is a fundamental procurement control. A clear PR supports decisions on specification, sourcing route and priority, and it prevents maverick buying, duplicate orders and purchases that exceed approved budgets. It also creates demand visibility that helps procurement plan sourcing capacity and consolidate similar requirements across departments.',
      whenToUse: [
        'Whenever a department needs goods or services that must be sourced through procurement',
        'To reserve budget and obtain approval before a purchase order is placed',
        'For planned requirements where specification, quantity and required date can be defined in advance',
        'When an existing stock item must be replenished or a service contract must be renewed',
      ],
      keyFields: [
        {
          field: 'PR number, requester and department',
          explanation:
            'Identify who raised the request and for which department or project. Anonymous requisitions cannot be clarified or charged correctly.',
        },
        {
          field: 'Item description and specification',
          explanation:
            'Describe the requirement in functional or technical terms with standards or drawings where needed. Brand-only descriptions without justification restrict competition and may breach policy.',
        },
        {
          field: 'Quantity and unit of measure',
          explanation:
            'State the quantity required and the correct unit. Inflated quantities tie up cash in stock, while understated quantities cause repeat emergency orders.',
        },
        {
          field: 'Required delivery date',
          explanation:
            'Give a realistic date based on operational need and known lead times. Every PR marked urgent destroys prioritisation and forces premium freight.',
        },
        {
          field: 'Cost centre and budget code',
          explanation:
            'Charge the requisition to the correct budget so funds availability can be checked at approval. Wrong cost codes distort departmental spend reporting and budget control.',
        },
        {
          field: 'Estimated value and suggested supplier',
          explanation:
            'Provide an estimated value to route approvals and a suggested supplier only as a recommendation. Treating the suggestion as an instruction bypasses competitive sourcing.',
        },
        {
          field: 'Approval status',
          explanation:
            'Record each approval step with approver and date according to the delegation of authority. Procurement should not convert an unapproved PR into a purchase order.',
        },
      ],
      howToUse: [
        'Raise the PR with a clear specification, quantity, required date and budget code',
        'Route the PR through the approval workflow so budget and need are confirmed',
        'Procurement checks stock, existing contracts and sourcing route, then obtains quotations where required',
        'Convert the approved PR into a purchase order, referencing the PR number for traceability',
        'Track delivery against the PR requirement and close the requisition when goods or services are received',
      ],
      faqs: [
        {
          question: 'How does a purchase requisition become a purchase order?',
          answer:
            'After approval, procurement validates the specification, checks stock and contracts, sources competitively where required and raises a purchase order against the PR. The PR is the internal authority; the PO is the external commitment to the supplier.',
        },
        {
          question: 'Who approves a purchase requisition?',
          answer:
            'Approval follows the delegation of authority: typically the budget holder confirms need and funds, with higher values escalating to department heads or finance. The requester should not approve their own requisition.',
        },
        {
          question: 'What makes a PR get rejected or returned?',
          answer:
            'Common reasons are missing specification, no budget cover, unclear required date, quantities unsupported by need, or a requirement already available from stock or an existing contract. Correcting these before submission speeds up conversion to a PO.',
        },
      ],
    },
  }
