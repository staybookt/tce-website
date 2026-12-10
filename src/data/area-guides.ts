// Deeper, area-specific content for the towns Google has started testing the
// site on. The November 2026 report showed "electrician aurora" (190 views,
// position 33) and "electrician newmarket" (188 views, position 36) climbing,
// plus "ev charger installation in aurora", "electrical contractor aurora" and
// Stab-Lok / Federal Pioneer panel searches. Each guide answers one of those
// searches in plain words, with facts that hold for any home in that town.
//
// Keep claims general and true: no job counts, prices or promises we can't
// stand behind.

export interface AreaGuideBlock {
  title: string;
  body: string;
  link?: { label: string; href: string };
}

export interface AreaGuide {
  eyebrow: string;
  headline: string;
  intro: string;
  blocks: AreaGuideBlock[];
  faqs: { q: string; a: string }[];
}

export const areaGuides: Record<string, AreaGuide> = {
  aurora: {
    eyebrow: 'Aurora electrical guide',
    headline: 'What Aurora homeowners call us about.',
    intro:
      'Aurora runs from post-war bungalows near Yonge and Wellington to large estate homes off Bayview and in the Hills of St. Andrews. The work changes with the house, but the questions are usually the same three.',
    blocks: [
      {
        title: 'EV charger installation in Aurora',
        body:
          'A Level 2 charger needs its own 240-volt circuit, usually 40 to 60 amps. Before quoting, we check whether your panel has the room. If it does not, there are two ways forward: a panel or service upgrade, or a load management device that pauses the charger when the house is drawing heavily, which often avoids the upgrade. Every install is filed with the Electrical Safety Authority (ESA) and inspected. Aurora homes are on Alectra Utilities, and we coordinate with them when a service upgrade is needed.',
        link: { label: 'EV charger installation', href: '/services/ev-charger-installation' },
      },
      {
        title: 'Panel replacement in older Aurora homes',
        body:
          'Many 1960s and 70s homes in Aurora still have their original Federal Pioneer Stab-Lok or 100-amp panels. Insurers increasingly ask about them at renewal, and they leave little room for a charger, hot tub or heat pump. A replacement is usually done in a day, with the power off for part of it, and finishes with an ESA inspection.',
        link: { label: 'Stab-Lok and Federal Pioneer panels', href: '/federal-pioneer-stab-lok-panels' },
      },
      {
        title: 'Electrical contractor for Aurora businesses',
        body:
          'Retail, office and clinic fit-outs, restaurant kitchens and service upgrades for commercial units. We work from your drawings, pull the ESA permit and plan any shutdown with your landlord or property manager so the business keeps running.',
        link: { label: 'Commercial electrical', href: '/services/commercial-electrical' },
      },
    ],
    faqs: [
      {
        q: 'Do I need a permit for an EV charger in Aurora?',
        a: 'Yes. In Ontario, installing a Level 2 charger is electrical work that has to be filed with the Electrical Safety Authority (ESA) by a licensed electrical contractor and inspected. We file it and book the inspection as part of the job.',
      },
      {
        q: 'Will my Aurora home need a panel upgrade for an EV charger?',
        a: 'Not always. We do a load calculation first. Many homes with a 200-amp service have room. Homes with 100 amps often need an upgrade, though a load management device can sometimes avoid it. You get the options and the price in writing before any work starts.',
      },
    ],
  },
  newmarket: {
    eyebrow: 'Newmarket electrical guide',
    headline: 'Newmarket is home. Here is what we see most.',
    intro:
      'Top Choice is based in Newmarket, so this is where most calls come from. The town has every era of house, from the older streets near Main Street to the newer subdivisions in Stonehaven and Glenway, and each era has its own common problems.',
    blocks: [
      {
        title: 'Older panels and wiring',
        body:
          'Homes built in the 1960s and 70s often still have Federal Pioneer Stab-Lok panels, 100-amp services or aluminum branch wiring. These are the jobs insurers ask about. We replace the panel or make the aluminum connections safe, file it with ESA and leave you the inspection paperwork for your insurer.',
        link: { label: 'Stab-Lok and Federal Pioneer panels', href: '/federal-pioneer-stab-lok-panels' },
      },
      {
        title: 'Service upgrades with Newmarket-Tay Power',
        body:
          'Newmarket homes are on Newmarket-Tay Power Distribution. Moving from 100 to 200 amps means a new panel and new service wires, and the utility has to disconnect and reconnect the house. We handle the ESA permit and the scheduling with the utility, so you have one person to call.',
        link: { label: 'Panel upgrades', href: '/services/panel-upgrades' },
      },
      {
        title: 'Emergencies close to home',
        body:
          'Being based in town means a Newmarket call is a short drive. Burning smells, a breaker that will not reset, flickering across the house or no power to part of it: call, and Tim tells you whether it is safe to wait or whether someone should come now.',
        link: { label: 'Emergency electrician', href: '/emergency-electrician' },
      },
    ],
    faqs: [
      {
        q: 'Who is the electricity utility in Newmarket?',
        a: 'Newmarket is served by Newmarket-Tay Power Distribution. For a service upgrade they disconnect and reconnect the house, and we arrange that with them as part of the job.',
      },
      {
        q: 'Do you charge more for a quote in Newmarket?',
        a: 'No. Newmarket is where we are based. Quotes are free, and most can be given the same day.',
      },
    ],
  },
};
