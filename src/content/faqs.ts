/**
 * The questions on /faq. The "before you pay" and trip-shape groups come from what travellers
 * actually ask in enquiries; visa, health and safety answers cite official sources (linked in the
 * answers) checked on 31 December 2026. Re-check those quarterly.
 */
import type { FAQ } from "@/content/types";
import { tajMahal, transport, visa } from "@/content/facts";

export const faqGroups: { id: string; title: string; faqs: FAQ[] }[] = [
  {
    id: "booking",
    title: "Booking and payment",
    faqs: [
      { q: "Do I have to pay the full price in advance?", a: "No. A deposit, typically 20% of the tour price, confirms your booking and you pay the balance on arrival in India by cash or card. Tours have free cancellation up to 48 hours before the start; hotel, train or safari bookings already made for you may affect refunds inside that window." },
      { q: "Are there hidden charges for the driver, tolls or parking?", a: "Our Golden Triangle tours include tolls, parking and driver allowances. On car-only hire, the daily rate covers driver, fuel and 250 km; extra kilometres and overnight outstation halts cost extra. Monument tickets, meals and tips are listed separately on each tour page, so check what is included before you pay." },
      { q: "How quickly will I get a reply?", a: "Usually in about 15 minutes on WhatsApp between 7 AM and 11 PM India time, which covers the US morning and evening and the whole European working day. If you prefer a call, say so and give a time in your own time zone. Email works too if WhatsApp is not available." },
      { q: "Can you quote in US dollars or euros?", a: "Prices are quoted per person in US dollars by default, and the site can show euros or pounds as an indication. Your final quote depends on dates, group size and hotels, and you see it in full before you pay a deposit." },
    ],
  },
  {
    id: "car",
    title: "Your car and driver",
    faqs: [
      { q: "Which car will I get?", a: "A sedan (Swift Dzire or similar) for up to three travellers, an Innova Crysta for up to six, or a Tempo Traveller for larger groups. All are air-conditioned. Ask us for the exact model and fuel type when you book; the car and its registration are confirmed before you pay." },
      { q: "Do the same car and driver stay with us for the whole trip?", a: "Yes, on our private multi-day tours the same vehicle and driver stay with you from pickup to drop-off. The driver waits while you are inside monuments. City guides are local, so you meet a different licensed guide in Delhi, Agra and Jaipur." },
      { q: "Can we change the plan or add a stop during the day?", a: "Usually, yes, because the tour is private. Tell us the day before where possible, especially for a late evening drop. Extra hours or distance beyond the plan can cost extra, and we confirm that price with you before you agree." },
    ],
  },
  {
    id: "planning",
    title: "Planning your route",
    faqs: [
      { q: "How many days do I need for the Golden Triangle?", a: "Four days covers Delhi, Agra and Jaipur. Six days lets you add two tiger safaris in Ranthambore, and seven adds Udaipur. If you fly from the US or Europe, allow an extra day at the start to recover from the flight before the early Taj Mahal morning." },
      { q: "Can we add a tiger safari?", a: "Yes, between 1 October and 30 June; Ranthambore's core zones close for the monsoon from July to September. Our 6-day tour includes two safaris. Tickets need passport details and sell out, so book weeks ahead. A tiger sighting is never guaranteed." },
      { q: "I am travelling solo. Can I do this privately?", a: "Yes. Solo travellers get a private car, driver and guides, with no group to join. The 4-day Golden Triangle is listed from US$680 for one person, against US$420 each for two. Tell us if you want the driver and hotel details sent to family before you fly." },
      { q: "Is a private or a group tour better for the Golden Triangle?", a: "Private, for most couples and families: it controls the clock (sunrise at the Taj Mahal, your own stops) and is listed from US$420 per person for two on our 4-day tour. A group seat suits solo travellers on a budget. The [comparison guide](/guides/private-vs-group-golden-triangle-tour) prices both." },
      { q: "How long is the flight from the US or UK?", a: "About 13.5 to 16 hours nonstop from New York, 16 to 17.5 back, and about 9.5 hours from London Heathrow. Most arrivals land between late evening and 3 AM, which the first day's plan should expect. The [flights guide](/guides/flights-to-india-from-usa) covers routes and jet lag." },
      { q: "When is the best month to visit?", a: `October to March is the comfortable season. December and January mornings can be foggy, which can hide the Taj Mahal at sunrise, so keep a second chance in Agra if you can. April to June is very hot and July to September is the monsoon.` },
    ],
  },
  {
    id: "entry",
    title: "Visa and arrival",
    faqs: [
      { q: "Do Americans and Europeans need a visa for India?", a: `Yes. Apply for the e-Tourist Visa at ${visa.officialSite} at least ${visa.applyMinDaysBefore} days before arrival. For US, UK and EU passports the 30-day visa costs US$${visa.eTouristVisa30Day} from July to March and US$${visa.eTouristVisa30DayLowSeason} from April to June, plus bank charges. Avoid look-alike sites that charge more.` },
      { q: "What is the e-Arrival card?", a: `A free online arrival form that foreign visitors complete within ${visa.eArrivalHours} hours before landing, at indianvisaonline.gov.in/earrival. It replaces the paper card and is not a visa, so you still need your e-Visa.` },
      { q: "What happens if my flight lands at 1 AM?", a: "Nothing unusual: most US and European flights land in Delhi between late evening and 3 AM. Your driver waits in arrivals with a name board whatever the delay, the hotel holds the room for a night arrival, and the first morning stays slow by design." },
      { q: "Should I bring cash or cards?", a: "Both. Cards work at hotels and larger restaurants, while tips, small shops and some entry counters need rupees. Draw rupees from an airport or bank ATM, keep small notes, and tell your bank you are travelling. Foreign visitors can also load a UPI One World wallet after showing passport and visa." },
    ],
  },
  {
    id: "health",
    title: "Health and safety",
    faqs: [
      { q: "Which vaccines do I need for India?", a: "See a doctor or travel clinic four to six weeks before you fly. The US CDC recommends hepatitis A for unvaccinated travellers and typhoid for most travellers, advises malaria medicine for some areas, and warns that rabies is common in dogs. Check the [CDC India page](https://wwwnc.cdc.gov/travel/destinations/traveler/none/india) for current advice." },
      { q: "How do I avoid an upset stomach?", a: "Drink sealed bottled or filtered water, skip ice and raw salads unless you trust the kitchen, eat food served hot, and carry hand sanitiser. Pack oral rehydration salts and ask your doctor what else to bring. Our cars carry bottled water." },
      { q: "Is the Golden Triangle safe for Western travellers?", a: "It is India's busiest tourist route. The common problems are scams, overcharging and petty theft. Read your government's current advice before booking: [US State Department](https://travel.state.gov/en/international-travel/travel-advisories/destination.ind.html) or [UK FCDO](https://www.gov.uk/foreign-travel-advice/india). The UK advises against travel to certain border regions, which this route does not enter." },
    ],
  },
  {
    id: "taj",
    title: "Visiting the Taj Mahal",
    faqs: [
      { q: "Is the Taj Mahal closed on Fridays?", a: `Yes, the Taj Mahal is closed to tourists every ${tajMahal.closedDay}, though local Muslims may still enter for prayers. Plan Friday around Agra Fort, Mehtab Bagh or Fatehpur Sikri instead.` },
      { q: "What are the Taj Mahal ticket prices?", a: `Foreign visitors pay ₹${tajMahal.ticketForeigner.entry}, plus an optional ₹${tajMahal.ticketForeigner.mausoleum} to enter the main mausoleum (₹${tajMahal.ticketForeigner.total} total). Children under ${tajMahal.childFreeUnder} enter free. Book at ${tajMahal.officialTicketSite}.` },
      { q: "How far is Agra from Delhi?", a: `About ${transport.delhiAgraCar.distanceKm} km, roughly ${transport.delhiAgraCar.hours} hours by private car on the ${transport.delhiAgraCar.route}, or ${transport.gatimaanExpress.duration} on the ${transport.gatimaanExpress.train}, which does not run on Fridays.` },
      { q: "Can I bring a tripod or drone to the Taj Mahal?", a: "No. Tripods, monopods, gimbals, drones and video cameras are not allowed inside the complex. Handheld phones and cameras are fine, except inside the main mausoleum, where photography is not permitted." },
    ],
  },
];
