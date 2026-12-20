import { creativeTeam, additionalCreativeTeam } from "./credits";
const credits = [...creativeTeam, ...additionalCreativeTeam].map(({role, person}) => ({role, name: person}));
const personId = (name: string) => "https://companytheatre.ca/#person-" + name.toLowerCase().replace(/\./g, "").replace(/ +/g, "-");
import { productionDates } from "@/lib/production-dates";
// Run boundaries describe a series, never one continuous performance.
export const productionGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Play",
      "@id": "https://jackpottwins.ca/#play",
      "name": "Jackpot Twins",
      "author": {
        "@type": "Person", "@id": personId("Philip Riccio"), "name": "Philip Riccio"
      },
      "url": "https://jackpottwins.ca/"
    },
    {
      "@type": "PerformingArtsTheater",
      "@id": "https://jackpottwins.ca/#venue",
      "name": "CAA Theatre",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "651 Yonge Street",
        "addressLocality": "Toronto",
        "addressRegion": "ON",
        "postalCode": "M4Y 1Z9",
        "addressCountry": "CA"
      }
    },
    {
      "@type": "EventSeries",
      "@id": "https://jackpottwins.ca/#production",
      "name": "Jackpot Twins — Toronto run",
      "description": "A series of performances of Philip Riccio’s new comedy, March 9–28, 2027. See Mirvish for individual performance times and tickets.",
      "startDate": productionDates.start,
      "endDate": productionDates.end,
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "location": {
        "@id": "https://jackpottwins.ca/#venue"
      },
      "workPerformed": {
        "@id": "https://jackpottwins.ca/#play"
      },
      "organizer": {
        "@type": "TheaterGroup",
        "@id": "https://companytheatre.ca/#organization",
        "name": "The Company Theatre",
        "url": "https://companytheatre.ca"
      },
      "contributor": credits.map(({name, role}) => ({
        "@type": "Role", roleName: role,
        contributor: {"@type": "Person", "@id": personId(name), name}
      })),
      "performer": [
        {
          "@type": "Person", "@id": personId("Seana McKenna"), "name": "Seana McKenna"
        },
        {
          "@type": "Person", "@id": personId("Nora McLellan"), "name": "Nora McLellan"
        },
        {
          "@type": "Person", "@id": personId("Tony Nappo"), "name": "Tony Nappo"
        },
        {
          "@type": "Person", "@id": personId("Colin A. Doyle"), "name": "Colin A. Doyle"
        },
        {
          "@type": "Person", "@id": personId("Caroline Toal"), "name": "Caroline Toal"
        }
      ],
      "url": "https://jackpottwins.ca/",
      "sameAs": "https://www.mirvish.com/shows/jackpot-twins",
      "image": "https://jackpottwins.ca/images/jackpot-twins-instagram-hero-1080.webp"
    }
  ]
};
export default function ProductionData({url = "https://jackpottwins.ca/"}: {url?: string} = {}){
 const page = {"@type":"WebPage", "@id":url+"#webpage", url,
   mainEntity: {"@id": url === "https://companytheatre.ca/" ? "https://companytheatre.ca/#organization" : "https://jackpottwins.ca/#production"}};
 const data = {...productionGraph, "@graph":[...productionGraph["@graph"],page]};
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,"\\u003c")}}/>;}
