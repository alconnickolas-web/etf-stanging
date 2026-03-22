export interface Bank {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  color: string;
  hidden?: boolean; // Hidden banks only appear in search
}

import ATB_BANK from "../assets/bank-logos/t_atb-financial6051.logowik.com.webp";

import BMO_BANK from "../assets/bank-logos/BMO.png";

import CIBC_BANK from "../assets/bank-logos/cibc-bank-new-20212416.jpg";

import COASTCAPITAL_BANK from "../assets/bank-logos/Coast-Capital-Logo-Square.png";

import DESJARDINS_BANK from "../assets/bank-logos/Desjardins.png";

import LAUNRENTIAN_BANK from "../assets/bank-logos/Laurentian-Bank-of-Canada-logo.webp";

import MANULIFE_BANK from "../assets/bank-logos/Manulife-Logo.wine.png";

import NATIONAL_BANK from "../assets/bank-logos/NA.TO_BIG-38602d80.png";

import FINANCIAL_BANK from "../assets/bank-logos/financial.png";

import PEOPLETRUST_BANK from "../assets/bank-logos/peoples_trust_cad_logo.jpeg";

import ROYAL_BANK from "../assets/bank-logos/Royal_Bank_of_Canada-Logo.wine.png";

import SCOTIA_BANK from "../assets/bank-logos/Scotiabank-logo.jpg";

import TANGERINE_BANK from "../assets/bank-logos/tangerine-logo-smarter-loans-e1593706425291.png";

import TD_BANK from "../assets/bank-logos/TD.png";

import WEALTHSIMPLE_BANK from "../assets/bank-logos/wealthsimple.png";


// First 18 banks are visible, rest are hidden (search-only)
export const banks: Bank[] = [
  // VISIBLE BANKS (18)


    {
    id: "atb",
    name: "ATB Financial",
    shortName: "",
    logo: ATB_BANK,
    color: "#00457C"
  },

    {
    id: "bmo",
    name: "Bank of Montreal",
    shortName: "",
    logo: BMO_BANK,
    color: "#0075BE"
  },
    {
    id: "cibc",
    name: "CIBC",
    shortName: "",
    logo: CIBC_BANK,
    color: "#0075BE"
  },
  
    {
    id: "coastcapital",
    name: "Coast Capital Savings",
    shortName: "",
    logo: COASTCAPITAL_BANK,
    color: "#00205B"
  },



   {
    id: "desjardins",
    name: "Desjardins",
    shortName: "",
    logo:  DESJARDINS_BANK,
    color: "#00874E"
  },
   {
    id: "laurentian",
    name: "Laurentian",
    shortName: "",
    logo:  LAUNRENTIAN_BANK,
    color: "#00874E"
  },
  {
    id: "manulife",
    name: "Manulife Bank",
    shortName: "",
    logo: MANULIFE_BANK,
    color: "#00A650"
  },



    {
    id: "national",
    name: "National Bank of Canada",
    shortName: "",
    logo: NATIONAL_BANK,
    color: "#E31837"
  },


    {
    id: "financialbank",
    name: "Financial Bank",
    shortName: "",
    logo: FINANCIAL_BANK,
    color: "#E31837"
  },


    {
    id: "peopletrust",
    name: "PeopleTrust Bank",
    shortName: "",
    logo: PEOPLETRUST_BANK,
    color: "#E31837"
  },


    {
    id: "rbc",
    name: "Royal Bank of Canada",
    shortName: "",
    logo: ROYAL_BANK,
    color: "#0051A5"
  },


    {
    id: "scotiabank",
    name: "Scotiabank",
    shortName: "",
    logo: SCOTIA_BANK,
    color: "#EC111A"
  },


   {
    id: "tangerine",
    name: "Tangerine Bank",
    shortName: "",
    logo: TANGERINE_BANK ,
    color: "#FF6600"
  },


   {
    id: "td",
    name: "TD Canada Trust",
    shortName: "",
    logo: TD_BANK,
    color: "#00A651"
  },

   {
    id: "wealthsimple",
    name: "Wealthsimple Bank",
    shortName: "",
    logo:  WEALTHSIMPLE_BANK,
    color: "#00A651"
  },


  
  // HIDDEN BANKS (30) - Only visible through search



  {
    id: "eq",
    name: "EQ Bank",
    shortName: "EQ",
    logo: "https://logo.clearbit.com/eqbank.ca",
    color: "#FF5A1F",
        hidden: true

  },
  {
    id: "alterna",
    name: "Alterna Bank",
    shortName: "Alterna",
    logo: "https://logo.clearbit.com/alterna.ca",
    color: "#00A9E0",
        hidden: true

  },
  {
    id: "hsbc",
    name: "HSBC Canada",
    shortName: "HSBC",
    logo: "https://logo.clearbit.com/hsbc.ca",
    color: "#DB0011",
        hidden: true

  },
 
  {
    id: "meridian",
    name: "Meridian Credit Union",
    shortName: "Meridian",
    logo: "https://logo.clearbit.com/meridiancu.ca",
    color: "#003366",
        hidden: true

  },


  {
    id: "vancity",
    name: "Vancity",
    shortName: "Vancity",
    logo: "https://logo.clearbit.com/vancity.com",
    color: "#E31937",
    hidden: true

  },



  {
    id: "firstontario",
    name: "FirstOntario Credit Union",
    shortName: "FirstOntario",
    logo: "https://logo.clearbit.com/firstontario.com",
    color: "#0066B3",
    hidden: true
  },
  {
    id: "motusbank",
    name: "motusbank",
    shortName: "motus",
    logo: "https://logo.clearbit.com/motusbank.ca",
    color: "#6B2D5B",
    hidden: true
  },
  {
    id: "servus",
    name: "Servus Credit Union",
    shortName: "Servus",
    logo: "https://logo.clearbit.com/servus.ca",
    color: "#00A651",
    hidden: true
  },
  {
    id: "conexus",
    name: "Conexus Credit Union",
    shortName: "Conexus",
    logo: "https://logo.clearbit.com/conexus.ca",
    color: "#00457C",
    hidden: true
  },
  {
    id: "affinity",
    name: "Affinity Credit Union",
    shortName: "Affinity",
    logo: "https://logo.clearbit.com/affinitycu.ca",
    color: "#003366",
    hidden: true
  },
  {
    id: "steinbach",
    name: "Steinbach Credit Union",
    shortName: "Steinbach",
    logo: "https://logo.clearbit.com/scu.mb.ca",
    color: "#00874E",
    hidden: true
  },
  {
    id: "duca",
    name: "DUCA Credit Union",
    shortName: "DUCA",
    logo: "https://logo.clearbit.com/dfrcu.com",
    color: "#0051A5",
    hidden: true
  },
  {
    id: "blueshore",
    name: "BlueShore Financial",
    shortName: "BlueShore",
    logo: "https://logo.clearbit.com/blueshorefinancial.com",
    color: "#00A9E0",
    hidden: true
  },
  {
    id: "prospera",
    name: "Prospera Credit Union",
    shortName: "Prospera",
    logo: "https://logo.clearbit.com/prospera.ca",
    color: "#00874E",
    hidden: true
  },
  {
    id: "envision",
    name: "Envision Financial",
    shortName: "Envision",
    logo: "https://logo.clearbit.com/envisionfinancial.ca",
    color: "#0075BE",
    hidden: true
  },
  {
    id: "westoba",
    name: "Westoba Credit Union",
    shortName: "Westoba",
    logo: "https://logo.clearbit.com/westoba.com",
    color: "#E31837",
    hidden: true
  },
  {
    id: "assiniboine",
    name: "Assiniboine Credit Union",
    shortName: "ACU",
    logo: "https://logo.clearbit.com/acu.ca",
    color: "#00457C",
    hidden: true
  },
  {
    id: "libro",
    name: "Libro Credit Union",
    shortName: "Libro",
    logo: "https://logo.clearbit.com/libro.ca",
    color: "#FF6600",
    hidden: true
  },
  {
    id: "cambrian",
    name: "Cambrian Credit Union",
    shortName: "Cambrian",
    logo: "https://logo.clearbit.com/cambrian.mb.ca",
    color: "#0066CC",
    hidden: true
  },
  {
    id: "unisync",
    name: "UniSync Credit Union",
    shortName: "UniSync",
    logo: "https://logo.clearbit.com/unisync.com",
    color: "#003366",
    hidden: true
  },
  {
    id: "innovation",
    name: "Innovation Credit Union",
    shortName: "Innovation",
    logo: "https://logo.clearbit.com/innovationcu.ca",
    color: "#00A651",
    hidden: true
  },
  {
    id: "synergy",
    name: "Synergy Credit Union",
    shortName: "Synergy",
    logo: "https://logo.clearbit.com/synergycu.ca",
    color: "#FF5A1F",
    hidden: true
  },
  {
    id: "access",
    name: "Access Credit Union",
    shortName: "Access",
    logo: "https://logo.clearbit.com/accesscu.ca",
    color: "#0051A5",
    hidden: true
  },
  {
    id: "northern",
    name: "Northern Credit Union",
    shortName: "Northern",
    logo: "https://logo.clearbit.com/northerncu.com",
    color: "#00457C",
    hidden: true
  },
  {
    id: "alterna-savings",
    name: "Alterna Savings",
    shortName: "Alterna S",
    logo: "https://logo.clearbit.com/alterna.ca",
    color: "#00A9E0",
    hidden: true
  },
  {
    id: "caisse",
    name: "Caisse Alliance",
    shortName: "Caisse",
    logo: "https://logo.clearbit.com/caissealliance.com",
    color: "#00874E",
    hidden: true
  },
  {
    id: "crossroads",
    name: "Crossroads Credit Union",
    shortName: "Crossroads",
    logo: "https://logo.clearbit.com/crossroadscu.ca",
    color: "#E31837",
    hidden: true
  },
  {
    id: "gw",
    name: "G&F Financial Group",
    shortName: "G&F",
    logo: "https://logo.clearbit.com/gffg.com",
    color: "#0075BE",
    hidden: true
  },
  {
    id: "integris",
    name: "Integris Credit Union",
    shortName: "Integris",
    logo: "https://logo.clearbit.com/integriscu.ca",
    color: "#FF6600",
    hidden: true
  },
  {
    id: "khalsa",
    name: "Khalsa Credit Union",
    shortName: "Khalsa",
    logo: "https://logo.clearbit.com/khalsacu.com",
    color: "#0066CC",
    hidden: true
  },
  {
    id: "lakeland",
    name: "Lakeland Credit Union",
    shortName: "Lakeland",
    logo: "https://logo.clearbit.com/lakelandcu.com",
    color: "#003366",
    hidden: true
  },
  {
    id: "luminus",
    name: "Luminus Financial",
    shortName: "Luminus",
    logo: "https://logo.clearbit.com/luminusfinancial.com",
    color: "#00A651",
    hidden: true
  },
  {
    id: "mainstreet",
    name: "Mainstreet Credit Union",
    shortName: "Mainstreet",
    logo: "https://logo.clearbit.com/mainstreetcu.ca",
    color: "#FF5A1F",
    hidden: true
  },
  {
    id: "momentum",
    name: "Momentum Credit Union",
    shortName: "Momentum",
    logo: "https://logo.clearbit.com/momentumcu.ca",
    color: "#0051A5",
    hidden: true
  },
  {
    id: "sunrise",
    name: "Sunrise Credit Union",
    shortName: "Sunrise",
    logo: "https://logo.clearbit.com/sunrisecu.mb.ca",
    color: "#FF6600",
    hidden: true
  }
];

// Helper to get visible banks only
export const visibleBanks = banks.filter(bank => !bank.hidden);
