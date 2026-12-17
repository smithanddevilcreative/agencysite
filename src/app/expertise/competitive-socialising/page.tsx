import type { Metadata } from "next";
import { EnquiryForm } from "./Form";
import styles from "./page.module.css";

const image = "https://cdn.sanity.io/images/6y2dn5q3/production/d00d8efe76332f66004fe931f8c6ecbe8de8780a-2334x1410.jpg?w=1200&h=630&fit=crop&fm=webp&q=70";
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Competitive socialising venue design and branding",
      "description": "Planning a competitive socialising venue? See how operators, landlords and councils can shape a place families, friends and local clubs use all week.",
      "serviceType": "Competitive socialising",
      "areaServed": "GB",
      "provider": {
        "@id": "https://smithanddevil.com/#organization"
      },
      "url": "https://smithanddevil.com/expertise/competitive-socialising/"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can you help a council or landlord before an operator is on board?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We can help you put together a brief for prospective operators. It should explain who already uses the town centre, when you want to attract more visitors and how a leisure venue could complement the shops, restaurants and other businesses around it."
          }
        },
        {
          "@type": "Question",
          "name": "Can we start before we’ve secured a site?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A clear concept gives you a way to compare buildings. If watching friends play is central to the idea, for instance, a row of columns between the bar and the games could change how much of the floor you can use."
          }
        },
        {
          "@type": "Question",
          "name": "Do you design the games as well as the venue?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We design themed activities, including bespoke mini golf courses, and work with specialist suppliers on equipment and fit-out. At Pop Playrooms, the idea of stepping into a music video shaped the individual holes, the look of the venue and the launch campaign."
          }
        },
        {
          "@type": "Question",
          "name": "When should we bring you in alongside our architect or contractor?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bring us in while the layout is still open to change. We can work with your architect or contractor to check sightlines, the routes groups take between activities and where people gather. If plans are already drawn, send them over with the decisions still open."
          }
        },
        {
          "@type": "Question",
          "name": "How much does competitive socialising venue design cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The fee depends on the work you need and how much has already been designed. We typically quote a fixed fee for concept and brand work. Share the site details, any existing plans and your target opening date so we can set out a proposal."
          }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://smithanddevil.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Competitive socialising",
          "item": "https://smithanddevil.com/expertise/competitive-socialising/"
        }
      ]
    }
  ]
};
export const metadata: Metadata = {
 title: "Competitive Socialising Venue Design",
 description: "Planning a competitive socialising venue? See how operators, landlords and councils can shape a place families, friends and local clubs use all week.",
 alternates: {canonical:"https://smithanddevil.com/expertise/competitive-socialising/"},
 openGraph: {title:"What fills a leisure venue on a Tuesday?",description:"A former department store in Prague. A pop video you can play golf in. See how the building and the people who use it can shape the idea.",url:"https://smithanddevil.com/expertise/competitive-socialising/",images:[{url:image,width:1200,height:630,alt:"Colourfully lit mini golf holes beside a row of high tables at Pop Playrooms."}],type:"website",locale:"en_GB",siteName:"Smith & Devil"}
};
export default function CompetitiveSocialising() {
 return <main className={styles.page}>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />
<div className="lead"><h1>Specialists in play-led hospitality.</h1><p>We create and grow competitive socialising brands and destinations. From the original concept and the design of the venue to the campaigns that fill it.</p><a href="#enquiry">Talk about your site</a></div><img src={image} width="1200" height="630" alt="Colourfully lit mini golf holes beside a row of high tables at Pop Playrooms." />
<section><h2>Where does competitive socialising go next?</h2><p>A competitive socialising venue in a market town may have to tempt people out of the house in the first place.</p><p>In a city centre, six colleagues can walk over after work. In a smaller town, one of them might have to organise lifts, settle on a price and convince the other five it’s worth the trip.</p>
<p>What can they send to the group chat that gets five yeses?</p></section>
<section><h2>What’s the brief?</h2><p>The starting point for venue design depends on what people can already do nearby.</p><div className="cards"><article><h3><strong>“Our town hasn’t got anything like this.”</strong></h3><p>An empty unit gives you a floor plan. We’d start with the local diary, looking at who’s in town after school, on market day and after the shops shut. That shapes the mix of games, food and drink you put to an operator or investor.</p><small>Related work · <a href="/work/levels/">Levels Prague</a> · <a href="/work/unit-27/">Unit 27</a></small></article><article><h3><strong>“We used to be the obvious choice.”</strong></h3><p>Where are you losing people, when they’re deciding where to go or after their first visit? We look at what’s on offer, how easy it is to book and what past customers hear from you.</p><small>Related work · <a href="/work/allstars-sports-bowl/">Allstars Sports Bowl</a> · <a href="/work/draughts/">Draughts</a></small></article><article><h3><strong>“There are already three places to play down the road.”</strong></h3><p>Give people a way to describe yours in a sentence. At Pop Playrooms, we put players on the set of a different pop video at every hole.</p><small>Related work · <a href="/work/pop-playrooms/">Pop Playrooms</a> · <a href="/work/strike/">Strike</a></small></article></div></section>
<section><h2>Designed for the whole week</h2><p>A Tuesday morning club and a Friday night crowd can share a venue if the design allows for both.</p><p><strong>The quiet hours.</strong> A local group planning a regular visit might want to see the quieter spaces, check access and speak to someone before booking. Show them how their morning could work.</p>
<p><strong>The party room.</strong> Walk the route from the last game to the birthday cake. Where do parents gather while the next party arrives?</p>
<p><strong>The bar.</strong> Give the friend sitting out a game a good view of the action. A table within cheering distance is a much better prospect for another round of drinks or a pizza to share.</p>
<p><strong>The second visit.</strong> Someone who booked a children’s party may never have seen the place after dark. What would you show them in an email about a night out with friends?</p></section>
<section><h2>What we do</h2><p>We work with leisure businesses from the first pitch for a site through to marketing an established venue.</p><p><a href="/services/value-proposition-brand-strategy/">Define the proposition</a> so an investor can see who’ll visit and why they’ll choose you.</p>
<p><a href="/services/brand-strategy-design/">Name and shape the brand</a> around an idea people can pass on.</p>
<p><a href="/services/venue-experience-design/">Design the venue</a> around how groups play, eat and spend time together.</p>
<p><a href="/services/campaigns-content/">Launch the venue</a> with film, photography and campaigns that show a night out from arrival to last orders.</p>
<p><a href="/services/crm-email-marketing/">Plan email campaigns</a> around what people booked and what they might enjoy next.</p></section>
<section><h2>Competitive socialising projects</h2><p>Players completed 13,000 rounds in the first three months on the course we designed and built at <a href="/work/levels/">Levels Prague</a>.</p><p><a href="/work/mighty-adventures/">Mighty Adventures</a> grew from a family mini golf concept to three venues in two years.</p>
<p><a href="/work/allstars-sports-bowl/">Allstars Sports Bowl</a> · We built the digital presence from scratch and now manage the multi-venue website, content, social and CRM.</p>
<p><a href="/work/unit-27/">Unit 27</a> · One design system gave Full Swing, Frames and Dart Zone their own identities under one roof.</p>
<p><a href="/work/pop-playrooms/">Pop Playrooms</a> · Pop music shaped the brand, interiors and mini golf in Wembley and Kingston.</p>
<p><a href="/work/strike/">Strike</a> · A launch film, photography and menus for a night out in Wandsworth.</p>
<p><a href="/work/fortune-favours/">Fortune Favours</a> · Brand and interior design for a multi-activity bar.</p>
<p><a href="/work/draughts/">Draughts</a> · Campaigns connecting customers’ inboxes with what they saw at the venue.</p>
<p><a href="/work/allstars-sports-bars/">Allstars Sports Bars</a> · Websites, social content and CRM for a group of sports bars.</p></section>
<section><h2>From our Thinking</h2><p>The time between games can make or break a group’s night out.</p><p><a href="/thinking/competitive-socialising-brand-strategy/">Making competitive socialising work as a night out</a></p>
<p><a href="/thinking/branding-new-hospitality-concept/">Building a brand for a new hospitality venue</a></p></section>
<section><h2>Questions about planning a venue</h2><p>You can start shaping the idea before you have a site or an operator.</p><details><summary>Can you help a council or landlord before an operator is on board?</summary><p>Yes. We can help you put together a brief for prospective operators. It should explain who already uses the town centre, when you want to attract more visitors and how a leisure venue could complement the shops, restaurants and other businesses around it.</p></details>
<details><summary>Can we start before we’ve secured a site?</summary><p>Yes. A clear concept gives you a way to compare buildings. If watching friends play is central to the idea, for instance, a row of columns between the bar and the games could change how much of the floor you can use.</p></details>
<details><summary>Do you design the games as well as the venue?</summary><p>Yes. We design themed activities, including bespoke mini golf courses, and work with specialist suppliers on equipment and fit-out. At Pop Playrooms, the idea of stepping into a music video shaped the individual holes, the look of the venue and the launch campaign.</p></details>
<details><summary>When should we bring you in alongside our architect or contractor?</summary><p>Bring us in while the layout is still open to change. We can work with your architect or contractor to check sightlines, the routes groups take between activities and where people gather. If plans are already drawn, send them over with the decisions still open.</p></details>
<details><summary>How much does competitive socialising venue design cost?</summary><p>The fee depends on the work you need and how much has already been designed. We typically quote a fixed fee for concept and brand work. Share the site details, any existing plans and your target opening date so we can set out a proposal.</p></details></section>
<section id="enquiry"><h2>Got a site that should be busier?</h2><p>Tell us about the building, the town and what you want it to become.</p><EnquiryForm service="Competitive socialising" /></section>
</main>
}
