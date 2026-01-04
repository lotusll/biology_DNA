
import { ContentSection } from './types';

export const SECTIONS: ContentSection[] = [
  {
    id: 'intro',
    title: 'Vad är DNA?',
    shortTitle: 'Introduktion',
    visualType: 'dna',
    content: `Tänk på DNA som en enorm instruktionsbok eller ett recept för hur en levande varelse ska byggas och fungera. DNA är en förkortning för deoxiribonukleinsyra. Det ser ut som en vriden repstege, en så kallad dubbelhelix. "Pinnarna" i stegen består av fyra kvävebaser som fungerar som bokstäver: A, T, C och G. Ordningen på dessa bokstäver bestämmer om du blir en människa, en ros eller en bakterie.`
  },
  {
    id: 'importance',
    title: 'Varför är DNA så viktigt?',
    shortTitle: 'Betydelse',
    visualType: 'dna',
    content: `Utan DNA skulle livet inte kunna fortsätta. Det har två huvuduppgifter: För det första är det en Ritning som talar om för cellerna vilka proteiner de ska tillverka. För det andra sköter det Arvet. När celler delar sig kopieras DNA:t så att informationen förs vidare till nästa generation.`
  },
  {
    id: 'earth',
    title: 'Livets uppkomst: Varför jorden?',
    shortTitle: 'Jorden',
    visualType: 'earth',
    content: `Det finns tre huvudsakliga anledningar till att liv kunde uppstå här: Vatten, eftersom jorden ligger i den beboeliga zonen. Atmosfär, som skyddar mot strålning och håller kvar värme. Och Energi från vulkaner, blixtar och solljus som satte igång kemiska reaktioner.`
  },
  {
    id: 'origin',
    title: 'Hur bildades den första urcellen?',
    shortTitle: 'Urcellen',
    visualType: 'cell',
    content: `I "Ursoppan" i haven slogs enkla kemiska ämnen ihop till större molekyler. Plötsligt uppstod en självkopierande molekyl, troligen RNA. Runt dessa bildades en hinna av fett – ett cellmembran. Den första urcellen var född!`
  },
  {
    id: 'evolution',
    title: 'De enkla cellerna utvecklas',
    shortTitle: 'Evolution',
    visualType: 'evolution',
    content: `De första varelserna saknade cellkärna. Men så kom fotosyntesen: blågröna bakterier började använda solljus och släppte ut syre. Detta ledde till syrerevolutionen. Mer effektiva celler med en skyddad cellkärna kunde sedan bildas genom endosymbios. Det är dessa celler du är gjord av idag!`
  }
];
