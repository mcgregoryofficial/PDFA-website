// AUTO-GENERATED DATA FILE — DO NOT HAND-EDIT STRUCTURAL FIELDS.
// Every structural field below (title, method, resolution, released, organisms,
// entities, genes, uniprot, citation) was read from the RCSB PDB REST API on
// 2026-12-11 and is reproduced as returned. The `name`, `disease`, `category`,
// `scope`, `function` and `africa` fields are editorial text written for this site.
// Regenerate with: scripts/fetch-rcsb.py

export type Scope = 'endemic' | 'global-high-burden';

export type Protein = {
  pdb: string; name: string; disease: string; category: string; scope: Scope;
  function: string; africa: string; title: string; method: string;
  resolution: number | null; released: string; organisms: string[];
  entities: string[]; genes: string[]; uniprot: string[];
  citation: { title: string | null; journal: string | null; year: number | null; doi: string | null; pubmed: string | null };
};

export const CATEGORIES: { id: string; label: string }[] = [
  { id: 'all', label: 'All diseases' },
  { id: 'malaria', label: 'Malaria' },
  { id: 'lassa', label: 'Lassa fever' },
  { id: 'tb', label: 'Tuberculosis' },
  { id: 'hiv', label: 'HIV/AIDS' },
  { id: 'hat', label: 'African trypanosomiasis' },
  { id: 'schisto', label: 'Schistosomiasis' },
  { id: 'ebola', label: 'Ebola & Marburg' },
  { id: 'ntd', label: 'Other NTDs & infections' },
  { id: 'genetic', label: 'Inherited blood disorders' },
];

export const PROTEINS: Protein[] = [
  {
    "pdb": "3MWP",
    "name": "Lassa virus nucleoprotein",
    "disease": "Lassa fever",
    "category": "lassa",
    "scope": "endemic",
    "function": "Encapsidates the viral RNA genome and also carries an exonuclease activity that degrades double-stranded RNA, helping the virus suppress the host interferon response.",
    "africa": "Lassa fever is endemic in West Africa, with Nigeria reporting the largest confirmed outbreaks. NP is a leading target for antivirals and diagnostics.",
    "title": "Nucleoprotein structure of lassa fever virus",
    "method": "X-ray",
    "resolution": 1.795,
    "released": "2010-12-01",
    "organisms": [
      "Lassa virus Josiah"
    ],
    "entities": [
      "Nucleoprotein"
    ],
    "genes": [
      "N",
      "Nucleoprotein"
    ],
    "uniprot": [
      "P13699"
    ],
    "citation": {
      "title": "Cap binding and immune evasion revealed by Lassa nucleoprotein structure.",
      "journal": "Nature",
      "year": 2010,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "5VK2",
    "name": "Lassa virus glycoprotein complex (with neutralising antibody 37.7H)",
    "disease": "Lassa fever",
    "category": "lassa",
    "scope": "endemic",
    "function": "The GP complex is the only protein on the virion surface and the sole target of neutralising antibodies; it mediates receptor binding and membrane fusion.",
    "africa": "The prefusion GP complex is the central antigen for Lassa vaccine design \u2014 directly relevant to West African outbreak control.",
    "title": "Structural basis for antibody-mediated neutralization of Lassa virus",
    "method": "X-ray",
    "resolution": 3.201,
    "released": "2017-05-31",
    "organisms": [
      "Lassa virus Josiah",
      "Homo sapiens"
    ],
    "entities": [
      "Pre-glycoprotein polyprotein GP complex",
      "Pre-glycoprotein polyprotein GP complex",
      "Fab 37.7H heavy chain",
      "Fab 37.7H light chain"
    ],
    "genes": [
      "GPC",
      "GP-C"
    ],
    "uniprot": [
      "P08669"
    ],
    "citation": {
      "title": "Structural basis for antibody-mediated neutralization of Lassa virus.",
      "journal": "Science",
      "year": 2017,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "7PUY",
    "name": "Lassa virus spike complex (cryo-EM)",
    "disease": "Lassa fever",
    "category": "lassa",
    "scope": "endemic",
    "function": "A membrane-soluble form of the trimeric spike, resolved by cryo-electron microscopy in a C3-symmetric map.",
    "africa": "Gives the trimeric architecture that immunogen and binder design work builds on.",
    "title": "Structure of the membrane soluble spike complex from the Lassa virus in a C3-symmetric map",
    "method": "EM",
    "resolution": 3.3,
    "released": "2021-12-29",
    "organisms": [
      "Lassa virus Josiah"
    ],
    "entities": [
      "Glycoprotein G2",
      "Pre-glycoprotein polyprotein GP complex"
    ],
    "genes": [
      "GPC",
      "GP-C"
    ],
    "uniprot": [
      "P08669"
    ],
    "citation": {
      "title": "Structure and receptor recognition by the Lassa virus spike complex.",
      "journal": "Nature",
      "year": 2022,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1VSG",
    "name": "Trypanosoma brucei variant surface glycoprotein (MITat 1.2)",
    "disease": "African trypanosomiasis",
    "category": "hat",
    "scope": "endemic",
    "function": "Forms a dense coat over the parasite surface. The parasite periodically switches which VSG gene it expresses, so the host antibody response is always one step behind.",
    "africa": "Human African trypanosomiasis (sleeping sickness) is confined to sub-Saharan Africa. Antigenic variation through VSG is why no vaccine exists.",
    "title": "2.9 ANGSTROMS RESOLUTION STRUCTURE OF THE N-TERMINAL DOMAIN OF A VARIANT SURFACE GLYCOPROTEIN FROM TRYPANOSOMA BRUCEI",
    "method": "X-ray",
    "resolution": 2.9,
    "released": "1992-01-15",
    "organisms": [
      "Trypanosoma brucei brucei"
    ],
    "entities": [
      "VARIANT SURFACE GLYCOPROTEIN MITAT 1.2"
    ],
    "genes": [],
    "uniprot": [
      "P26332"
    ],
    "citation": {
      "title": "2.9 A resolution structure of the N-terminal domain of a variant surface glycoprotein from Trypanosoma brucei.",
      "journal": "J.Mol.Biol.",
      "year": 1990,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "2WOW",
    "name": "Trypanothione reductase",
    "disease": "African trypanosomiasis",
    "category": "hat",
    "scope": "endemic",
    "function": "Keeps trypanothione reduced, the parasite's substitute for the glutathione system. Humans use glutathione reductase instead, so the enzyme differs enough to be druggable.",
    "africa": "A classic selective drug target for sleeping sickness, where current treatments are toxic and hard to deliver.",
    "title": "Trypanosoma brucei trypanothione reductase with NADP and trypanothione bound",
    "method": "X-ray",
    "resolution": 2.2,
    "released": "2010-08-04",
    "organisms": [
      "Trypanosoma brucei brucei TREU927"
    ],
    "entities": [
      "TRYPANOTHIONE REDUCTASE"
    ],
    "genes": [],
    "uniprot": [
      "Q389T8"
    ],
    "citation": {
      "title": "Dihydroquinazolines as a Novel Class of Trypanosoma Brucei Trypanothione Reductase Inhibitors: Discovery, Synthesis, and Characterization of Their Binding Mode by Protein Crystallography.",
      "journal": "J.Med.Chem.",
      "year": 2011,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "2P86",
    "name": "Rhodesain (cathepsin L-like cysteine protease)",
    "disease": "African trypanosomiasis",
    "category": "hat",
    "scope": "endemic",
    "function": "The major cysteine protease of T. brucei rhodesiense; involved in nutrient acquisition and in crossing the blood-brain barrier.",
    "africa": "T. b. rhodesiense causes the acute East African form of sleeping sickness. Rhodesain inhibitors are an active drug-discovery route.",
    "title": "The high resolution crystal structure of rhodesain, the major cathepsin L protease from T. brucei rhodesiense, bound to inhibitor K11002",
    "method": "X-ray",
    "resolution": 1.16,
    "released": "2008-04-01",
    "organisms": [
      "Trypanosoma brucei rhodesiense"
    ],
    "entities": [
      "Cysteine protease"
    ],
    "genes": [
      "rhodesain"
    ],
    "uniprot": [
      "Q95PM0"
    ],
    "citation": {
      "title": "THE high resolution structure of rhodesain, the major cathepsin L protease from trypanosoma brucei rhodesiense, illustrates the basis for differences in inhibition profiles from other papain family cysteine proteases",
      "journal": "To be Published",
      "year": null,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1ENY",
    "name": "InhA \u2014 enoyl-ACP reductase",
    "disease": "Tuberculosis",
    "category": "tb",
    "scope": "global-high-burden",
    "function": "Extends fatty acids in mycolic acid synthesis, building the mycobacterial cell wall. It is the target activated by the front-line drug isoniazid.",
    "africa": "Africa carries a large share of the global TB burden, with drug resistance concentrated in high-HIV-prevalence settings.",
    "title": "CRYSTAL STRUCTURE AND FUNCTION OF THE ISONIAZID TARGET OF MYCOBACTERIUM TUBERCULOSIS",
    "method": "X-ray",
    "resolution": 2.2,
    "released": "1996-01-29",
    "organisms": [
      "Mycobacterium tuberculosis"
    ],
    "entities": [
      "ENOYL-ACYL CARRIER PROTEIN (ACP) REDUCTASE"
    ],
    "genes": [],
    "uniprot": [
      "P9WGR1"
    ],
    "citation": {
      "title": "Crystal structure and function of the isoniazid target of Mycobacterium tuberculosis.",
      "journal": "Science",
      "year": 1995,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "4TZK",
    "name": "InhA with a direct (non-isoniazid) inhibitor",
    "disease": "Tuberculosis",
    "category": "tb",
    "scope": "global-high-burden",
    "function": "Shows InhA bound to an inhibitor that does not need activation by KatG \u2014 a route around the commonest isoniazid-resistance mechanism.",
    "africa": "Directly relevant to isoniazid-resistant TB, a growing problem across the continent.",
    "title": "Crystal structure of Mycobacterium tuberculosis enoyl reductase (INHA) complexed WITH 1-CYCLOHEXYL-N-(3,5-DICHLOROPHENYL)-5-OXOPYRROLIDINE-3-CARBOXAMIDE",
    "method": "X-ray",
    "resolution": 1.62,
    "released": "2014-08-20",
    "organisms": [
      "Mycobacterium tuberculosis H37Rv"
    ],
    "entities": [
      "Enoyl-[acyl-carrier-protein] reductase [NADH]"
    ],
    "genes": [
      "inhA",
      "Rv1484",
      "MTCY277.05"
    ],
    "uniprot": [
      "P9WGR1"
    ],
    "citation": {
      "title": "Pyrrolidine carboxamides as a novel class of inhibitors of enoyl acyl carrier protein reductase from Mycobacterium tuberculosis",
      "journal": "J. Med. Chem.",
      "year": 2006,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1SJ2",
    "name": "KatG catalase-peroxidase",
    "disease": "Tuberculosis",
    "category": "tb",
    "scope": "global-high-burden",
    "function": "Converts isoniazid from a prodrug into its active form. Mutations here are the most common cause of isoniazid resistance.",
    "africa": "Explains the majority of isoniazid resistance seen in African TB isolates.",
    "title": "Crystal structure of Mycobacterium tuberculosis catalase-peroxidase",
    "method": "X-ray",
    "resolution": 2.41,
    "released": "2004-07-20",
    "organisms": [
      "Mycobacterium tuberculosis"
    ],
    "entities": [
      "Peroxidase/catalase T"
    ],
    "genes": [
      "KATG",
      "RV1908C",
      "MT1959",
      "MTCY180.10"
    ],
    "uniprot": [
      "P9WIE5"
    ],
    "citation": {
      "title": "Crystal Structure of Mycobacterium tuberculosis Catalase-Peroxidase.",
      "journal": "J.Biol.Chem.",
      "year": 2004,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "4P8C",
    "name": "DprE1 \u2014 decaprenylphosphoryl-beta-D-ribose oxidase",
    "disease": "Tuberculosis",
    "category": "tb",
    "scope": "global-high-burden",
    "function": "An essential enzyme in arabinan biosynthesis for the mycobacterial cell wall, and one of the most chemically vulnerable targets in the organism.",
    "africa": "A priority target for new TB regimens that shorten treatment.",
    "title": "Crystal structure of M. tuberculosis DprE1 in complex with the non-covalent inhibitor QN127",
    "method": "X-ray",
    "resolution": 1.95,
    "released": "2014-12-10",
    "organisms": [
      "Mycobacterium tuberculosis H37Rv"
    ],
    "entities": [
      "Probable decaprenylphosphoryl-beta-D-ribose oxidase"
    ],
    "genes": [
      "dprE1",
      "Rv3790",
      "MT3898"
    ],
    "uniprot": [
      "P9WJF1"
    ],
    "citation": {
      "title": "2-Carboxyquinoxalines Kill Mycobacterium tuberculosis through Noncovalent Inhibition of DprE1.",
      "journal": "Acs Chem.Biol.",
      "year": 2015,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1U9N",
    "name": "EthR transcriptional repressor",
    "disease": "Tuberculosis / leprosy",
    "category": "tb",
    "scope": "global-high-burden",
    "function": "Represses the activation of the second-line drug ethionamide. Blocking EthR boosts ethionamide potency.",
    "africa": "Relevant to both drug-resistant TB and leprosy, which remains present in several African countries.",
    "title": "Crystal structure of the transcriptional regulator EthR in a ligand bound conformation opens therapeutic perspectives against tuberculosis and leprosy",
    "method": "X-ray",
    "resolution": 2.3,
    "released": "2004-11-16",
    "organisms": [
      "Mycobacterium tuberculosis"
    ],
    "entities": [
      "Transcriptional repressor EthR"
    ],
    "genes": [],
    "uniprot": [
      "P9WMC1"
    ],
    "citation": {
      "title": "Structure of EthR in a Ligand Bound Conformation Reveals Therapeutic Perspectives against Tuberculosis",
      "journal": "Mol.Cell",
      "year": 2004,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1HSG",
    "name": "HIV-1 protease with indinavir",
    "disease": "HIV/AIDS",
    "category": "hiv",
    "scope": "global-high-burden",
    "function": "Cuts the viral Gag-Pol polyprotein into functional proteins. Without it, released particles are immature and non-infectious.",
    "africa": "Sub-Saharan Africa carries the largest share of the global HIV burden; protease inhibitors are a mainstay of second-line therapy.",
    "title": "CRYSTAL STRUCTURE AT 1.9 ANGSTROMS RESOLUTION OF HUMAN IMMUNODEFICIENCY VIRUS (HIV) II PROTEASE COMPLEXED WITH L-735,524, AN ORALLY BIOAVAILABLE INHIBITOR OF THE HIV PROTEASES",
    "method": "X-ray",
    "resolution": 2.0,
    "released": "1996-04-03",
    "organisms": [
      "Human immunodeficiency virus 1"
    ],
    "entities": [
      "HIV-1 PROTEASE"
    ],
    "genes": [
      "HIV-1 PROTEASE FROM THE NY5 ISOLATE"
    ],
    "uniprot": [
      "P03367"
    ],
    "citation": {
      "title": "Crystal structure at 1.9-A resolution of human immunodeficiency virus (HIV) II protease complexed with L-735,524, an orally bioavailable inhibitor of the HIV proteases.",
      "journal": "J.Biol.Chem.",
      "year": 1994,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1DLO",
    "name": "HIV-1 reverse transcriptase (unliganded)",
    "disease": "HIV/AIDS",
    "category": "hiv",
    "scope": "global-high-burden",
    "function": "Copies the viral RNA genome into DNA. It is the target of both the NRTI and NNRTI drug classes.",
    "africa": "Reverse transcriptase inhibitors form the backbone of first-line HIV therapy across Africa.",
    "title": "HUMAN IMMUNODEFICIENCY VIRUS TYPE 1",
    "method": "X-ray",
    "resolution": 2.7,
    "released": "1996-08-01",
    "organisms": [
      "Human immunodeficiency virus 1"
    ],
    "entities": [
      "HUMAN IMMUNODEFICIENCY VIRUS TYPE 1 REVERSE TRANSCRIPTASE",
      "HUMAN IMMUNODEFICIENCY VIRUS TYPE 1 REVERSE TRANSCRIPTASE"
    ],
    "genes": [],
    "uniprot": [
      "P03366"
    ],
    "citation": {
      "title": "Structure of unliganded HIV-1 reverse transcriptase at 2.7 A resolution: implications of conformational changes for polymerization and inhibition mechanisms.",
      "journal": "Structure",
      "year": 1996,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "4TVP",
    "name": "HIV-1 Env trimer (BG505 SOSIP.664) with antibodies PGT122 and 35O22",
    "disease": "HIV/AIDS",
    "category": "hiv",
    "scope": "global-high-burden",
    "function": "The prefusion-stabilised envelope trimer \u2014 the only target available to neutralising antibodies on the virion surface.",
    "africa": "The BG505 sequence came from an infant in Kenya, and the trimer underpins much current HIV vaccine design.",
    "title": "Crystal Structure of the HIV-1 BG505 SOSIP.664 Env Trimer Ectodomain, Comprising Atomic-Level Definition of Pre-Fusion gp120 and gp41, in Complex with Human Antibodies PGT122 and 35O22",
    "method": "X-ray",
    "resolution": 3.1,
    "released": "2014-10-08",
    "organisms": [
      "Human immunodeficiency virus 1",
      "Homo sapiens"
    ],
    "entities": [
      "Envelope glycoprotein gp160",
      "Envelope glycoprotein gp160",
      "PGT122 Light chain",
      "PGT122 Heavy chain",
      "35O22 Heavy chain",
      "35O22 Light chain"
    ],
    "genes": [
      "env"
    ],
    "uniprot": [
      "Q2N0S5"
    ],
    "citation": {
      "title": "Structure and immune recognition of trimeric pre-fusion HIV-1 Env.",
      "journal": "Nature",
      "year": 2014,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "5U1C",
    "name": "HIV-1 strand-transfer complex intasome",
    "disease": "HIV/AIDS",
    "category": "hiv",
    "scope": "global-high-burden",
    "function": "Integrase bound to viral and host DNA, captured mid-reaction. This is what integrase strand-transfer inhibitors such as dolutegravir block.",
    "africa": "Dolutegravir-based regimens are now first-line across much of Africa.",
    "title": "Structure of tetrameric HIV-1 Strand Transfer Complex Intasome",
    "method": "EM",
    "resolution": 3.9,
    "released": "2017-01-11",
    "organisms": [
      "Saccharolobus solfataricus",
      "Human immunodeficiency virus 1"
    ],
    "entities": [
      "HIV-1 Integrase, Sso7d chimera"
    ],
    "genes": [
      "SSOP1_2677",
      "pol"
    ],
    "uniprot": [
      "P39476"
    ],
    "citation": {
      "title": "Cryo-EM structures and atomic model of the HIV-1 strand transfer complex intasome.",
      "journal": "Science",
      "year": 2017,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "5JQ3",
    "name": "Ebola virus glycoprotein",
    "disease": "Ebola virus disease",
    "category": "ebola",
    "scope": "endemic",
    "function": "The sole surface glycoprotein, responsible for attachment and fusion, and the target of approved monoclonal antibody therapies.",
    "africa": "Ebola outbreaks have recurred in Central and West Africa; GP is the antigen in approved vaccines and antibody treatments.",
    "title": "Crystal structure of Ebola glycoprotein",
    "method": "X-ray",
    "resolution": 2.23,
    "released": "2016-06-29",
    "organisms": [
      "Ebola virus - Mayinga, Zaire, 1976"
    ],
    "entities": [
      "Envelope glycoprotein 1,Envelope glycoprotein 1,Envelope glycoprotein 1",
      "Envelope glycoprotein 2"
    ],
    "genes": [
      "GP"
    ],
    "uniprot": [
      "Q05320"
    ],
    "citation": {
      "title": "Toremifene interacts with and destabilizes the Ebola virus glycoprotein.",
      "journal": "Nature",
      "year": 2016,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "3FKE",
    "name": "Ebola VP35 interferon inhibitory domain",
    "disease": "Ebola virus disease",
    "category": "ebola",
    "scope": "endemic",
    "function": "Sequesters double-stranded RNA to block the host interferon response, a principal reason the virus replicates so rapidly early in infection.",
    "africa": "An antiviral target that aims at the virus's immune-evasion machinery rather than its entry.",
    "title": "Structure of the Ebola VP35 Interferon Inhibitory Domain",
    "method": "X-ray",
    "resolution": 1.4,
    "released": "2009-01-13",
    "organisms": [
      "Ebola virus - Mayinga, Zaire, 1976"
    ],
    "entities": [
      "Polymerase cofactor VP35"
    ],
    "genes": [
      "VP35"
    ],
    "uniprot": [
      "Q05127"
    ],
    "citation": {
      "title": "Structure of the Ebola VP35 interferon inhibitory domain.",
      "journal": "Proc.Natl.Acad.Sci.USA",
      "year": 2009,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "4LDB",
    "name": "Ebola VP40 matrix protein (dimer)",
    "disease": "Ebola virus disease",
    "category": "ebola",
    "scope": "endemic",
    "function": "Drives assembly and budding of new virions, adopting different oligomeric forms for different jobs in the life cycle.",
    "africa": "VP40 is essential for particle formation, making it a target for blocking viral spread.",
    "title": "Crystal Structure of Ebola Virus VP40 Dimer",
    "method": "X-ray",
    "resolution": 3.1,
    "released": "2013-08-21",
    "organisms": [
      "Zaire ebolavirus"
    ],
    "entities": [
      "Matrix protein VP40"
    ],
    "genes": [
      "VP40"
    ],
    "uniprot": [
      "Q05128"
    ],
    "citation": {
      "title": "Structural Rearrangement of Ebola Virus VP40 Begets Multiple Functions in the Virus Life Cycle.",
      "journal": "Cell(Cambridge,Mass.)",
      "year": 2013,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "5UQY",
    "name": "Marburg-family filovirus GP with human survivor antibody MR78",
    "disease": "Marburg virus disease",
    "category": "ebola",
    "scope": "endemic",
    "function": "Shows how an antibody from a human survivor engages the glycoprotein's receptor-binding site.",
    "africa": "Marburg outbreaks have occurred in Angola, Uganda, Ghana, Equatorial Guinea, Tanzania and Rwanda.",
    "title": "Crystal structure of Marburg virus GP in complex with the human survivor antibody MR78",
    "method": "X-ray",
    "resolution": 3.6,
    "released": "2017-03-01",
    "organisms": [
      "Ravn virus - Ravn, Kenya, 1987",
      "Homo sapiens"
    ],
    "entities": [
      "ENVELOPE GLYCOPROTEIN GP1",
      "ENVELOPE GLYCOPROTEIN GP2",
      "MR78 Fab light chain",
      "MR78 Fab heavy chain"
    ],
    "genes": [
      "GP"
    ],
    "uniprot": [
      "Q1PDC7"
    ],
    "citation": {
      "title": "Structural basis for Marburg virus neutralization by a cross-reactive human antibody.",
      "journal": "Cell",
      "year": 2015,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1Z40",
    "name": "Apical membrane antigen 1 (AMA1)",
    "disease": "Malaria",
    "category": "malaria",
    "scope": "endemic",
    "function": "Essential for the merozoite to invade red blood cells, forming part of the tight junction the parasite pulls itself through.",
    "africa": "Africa accounts for the overwhelming majority of global malaria deaths. AMA1 is a long-standing blood-stage vaccine candidate.",
    "title": "AMA1 from Plasmodium falciparum",
    "method": "X-ray",
    "resolution": 1.901,
    "released": "2005-08-16",
    "organisms": [
      "Plasmodium falciparum 3D7"
    ],
    "entities": [
      "apical membrane antigen 1 precursor"
    ],
    "genes": [
      "Plasmodium falciparum"
    ],
    "uniprot": [
      "Q7KQK5"
    ],
    "citation": {
      "title": "Structure of AMA1 from Plasmodium falciparum reveals a clustering of polymorphisms that surround a conserved hydrophobic pocket",
      "journal": "Proc.Natl.Acad.Sci.Usa",
      "year": 2005,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "4U0Q",
    "name": "PfRH5 bound to its human receptor basigin",
    "disease": "Malaria",
    "category": "malaria",
    "scope": "endemic",
    "function": "The RH5-basigin interaction is strictly required for red cell invasion and, unusually for a malaria antigen, is not very variable.",
    "africa": "Low sequence diversity makes RH5 one of the most promising blood-stage vaccine targets for African strains.",
    "title": "Plasmodium falciparum reticulocyte-binding protein homologue 5 (PfRH5) bound to basigin",
    "method": "X-ray",
    "resolution": 3.1,
    "released": "2014-08-13",
    "organisms": [
      "Plasmodium falciparum",
      "Homo sapiens"
    ],
    "entities": [
      "Reticulocyte binding protein 5",
      "Basigin"
    ],
    "genes": [
      "BSG",
      "UNQ6505/PRO21383"
    ],
    "uniprot": [
      "B2L3N7",
      "P35613"
    ],
    "citation": {
      "title": "Structure of malaria invasion protein RH5 with erythrocyte basigin and blocking antibodies.",
      "journal": "Nature",
      "year": 2014,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "4WAT",
    "name": "PfRH5 alone",
    "disease": "Malaria",
    "category": "malaria",
    "scope": "endemic",
    "function": "The unbound form of the essential invasion ligand, revealing its distinctive elongated helical fold.",
    "africa": "The free structure guides immunogen engineering for RH5-based vaccines.",
    "title": "Crystal structure of PfRh5, an essential P. falciparum ligand for invasion of human erythrocytes",
    "method": "X-ray",
    "resolution": 2.18,
    "released": "2014-10-22",
    "organisms": [
      "Plasmodium falciparum 3D7"
    ],
    "entities": [
      "PfRh5"
    ],
    "genes": [
      "pfrh5"
    ],
    "uniprot": [
      "Q8IFM5"
    ],
    "citation": {
      "title": "Crystal structure of PfRh5, an essential P. falciparum ligand for invasion of human erythrocytes.",
      "journal": "Elife",
      "year": 2014,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1J3I",
    "name": "Bifunctional DHFR-TS with WR99210",
    "disease": "Malaria",
    "category": "malaria",
    "scope": "endemic",
    "function": "Supplies the thymidine needed for DNA synthesis. It is the target of pyrimethamine, and point mutations here cause resistance.",
    "africa": "Pyrimethamine resistance is widespread in African P. falciparum, which is why this structure matters for next-generation antifolates.",
    "title": "Wild-type Plasmodium falciparum dihydrofolate reductase-thymidylate synthase (PfDHFR-TS) complexed with WR99210, NADPH, and dUMP",
    "method": "X-ray",
    "resolution": 2.33,
    "released": "2003-05-06",
    "organisms": [
      "Plasmodium falciparum"
    ],
    "entities": [
      "Bifunctional dihydrofolate reductase-thymidylate synthase",
      "Bifunctional dihydrofolate reductase-thymidylate synthase"
    ],
    "genes": [],
    "uniprot": [
      "P13922"
    ],
    "citation": {
      "title": "Insights into antifolate resistance from malarial DHFR-TS structures.",
      "journal": "NAT.STRUCT.BIOL.",
      "year": 2003,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1LDG",
    "name": "P. falciparum lactate dehydrogenase",
    "disease": "Malaria",
    "category": "malaria",
    "scope": "endemic",
    "function": "The parasite depends almost entirely on glycolysis in red cells, so its LDH is both essential and abundant.",
    "africa": "PfLDH is the antigen detected by many rapid diagnostic tests used across African clinics.",
    "title": "PLASMODIUM FALCIPARUM L-LACTATE DEHYDROGENASE COMPLEXED WITH NADH AND OXAMATE",
    "method": "X-ray",
    "resolution": 1.74,
    "released": "1997-09-17",
    "organisms": [
      "Plasmodium falciparum"
    ],
    "entities": [
      "L-LACTATE DEHYDROGENASE"
    ],
    "genes": [],
    "uniprot": [
      "Q27743"
    ],
    "citation": {
      "title": "The structure of lactate dehydrogenase from Plasmodium falciparum reveals a new target for anti-malarial design.",
      "journal": "Nat.Struct.Biol.",
      "year": 1996,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1SME",
    "name": "Plasmepsin II with pepstatin A",
    "disease": "Malaria",
    "category": "malaria",
    "scope": "endemic",
    "function": "An aspartic protease that degrades host haemoglobin in the parasite's food vacuole to supply amino acids.",
    "africa": "Haemoglobin degradation is a validated chemotherapeutic pressure point in falciparum malaria.",
    "title": "PLASMEPSIN II, A HEMOGLOBIN-DEGRADING ENZYME FROM PLASMODIUM FALCIPARUM, IN COMPLEX WITH PEPSTATIN A",
    "method": "X-ray",
    "resolution": 2.7,
    "released": "1997-01-11",
    "organisms": [
      "Plasmodium falciparum",
      "Streptomyces argenteolus subsp. toyonakensis"
    ],
    "entities": [
      "PLASMEPSIN II",
      "Pepstatin"
    ],
    "genes": [],
    "uniprot": [
      "P46925"
    ],
    "citation": {
      "title": "Structure and inhibition of plasmepsin II, a hemoglobin-degrading enzyme from Plasmodium falciparum.",
      "journal": "Proc.Natl.Acad.Sci.USA",
      "year": 1996,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "6E63",
    "name": "Pfs48/45 with transmission-blocking antibody TB31F",
    "disease": "Malaria",
    "category": "malaria",
    "scope": "endemic",
    "function": "A sexual-stage surface protein needed for fertilisation in the mosquito midgut. Antibodies against it stop transmission rather than disease.",
    "africa": "Transmission-blocking vaccines are central to malaria elimination strategies in high-transmission African settings.",
    "title": "Crystal structure of malaria transmission-blocking antigen Pfs48/45 6C in complex with antibody TB31F",
    "method": "X-ray",
    "resolution": 2.6,
    "released": "2018-11-28",
    "organisms": [
      "Plasmodium falciparum",
      "Homo sapiens"
    ],
    "entities": [
      "Pf48/45",
      "TB31F Fab heavy chain",
      "TB31F Fab light chain"
    ],
    "genes": [],
    "uniprot": [
      "Q8I6T1"
    ],
    "citation": {
      "title": "Structural delineation of potent transmission-blocking epitope I on malaria antigen Pfs48/45.",
      "journal": "Nat Commun",
      "year": 2018,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "3VDJ",
    "name": "Circumsporozoite protein alphaTSR domain (native)",
    "disease": "Malaria",
    "category": "malaria",
    "scope": "endemic",
    "function": "The dominant surface protein of the sporozoite injected by the mosquito, and the basis of the RTS,S and R21 vaccines.",
    "africa": "RTS,S/AS01 and R21/Matrix-M are being rolled out in African countries; CSP is their antigen.",
    "title": "Crystal structure of circumsporozoite protein aTSR domain, R32 native form",
    "method": "X-ray",
    "resolution": 1.698,
    "released": "2012-05-09",
    "organisms": [
      "Plasmodium falciparum 3D7"
    ],
    "entities": [
      "Circumsporozoite (CS) protein"
    ],
    "genes": [
      "PFC0210c"
    ],
    "uniprot": [
      "Q7K740"
    ],
    "citation": {
      "title": "Unexpected fold in the circumsporozoite protein target of malaria vaccines.",
      "journal": "Proc.Natl.Acad.Sci.USA",
      "year": 2012,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "6B0S",
    "name": "Circumsporozoite protein alphaTSR domain with antibody 1710",
    "disease": "Malaria",
    "category": "malaria",
    "scope": "endemic",
    "function": "Shows a human antibody engaging the conserved C-terminal domain of CSP.",
    "africa": "Informs efforts to improve on the modest and waning efficacy of current CSP-based vaccines.",
    "title": "Crystal structure of circumsporozoite protein aTSR domain in complex with 1710 antibody",
    "method": "X-ray",
    "resolution": 1.95,
    "released": "2017-11-08",
    "organisms": [
      "Homo sapiens",
      "Plasmodium falciparum"
    ],
    "entities": [
      "1710 antibody, heavy chain",
      "1710 antibody, light chain",
      "Circumsporozoite protein"
    ],
    "genes": [
      "csp"
    ],
    "uniprot": [
      "P19597"
    ],
    "citation": {
      "title": "Rare PfCSP C-terminal antibodies induced by live sporozoite vaccination are ineffective against malaria infection.",
      "journal": "J. Exp. Med.",
      "year": 2018,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "2V6O",
    "name": "Thioredoxin glutathione reductase (SmTGR)",
    "disease": "Schistosomiasis",
    "category": "schisto",
    "scope": "endemic",
    "function": "A single enzyme that replaces two separate host systems for redox defence, so the parasite cannot survive without it.",
    "africa": "Schistosomiasis affects more people in sub-Saharan Africa than anywhere else, and praziquantel is effectively the only drug \u2014 making new targets urgent.",
    "title": "Structure of Schistosoma mansoni Thioredoxin-Glutathione Reductase (SmTGR)",
    "method": "X-ray",
    "resolution": 2.2,
    "released": "2008-03-04",
    "organisms": [
      "Schistosoma mansoni"
    ],
    "entities": [
      "THIOREDOXIN GLUTATHIONE REDUCTASE"
    ],
    "genes": [],
    "uniprot": [
      "Q962Y6"
    ],
    "citation": {
      "title": "Glutathione Reductase and Thioredoxin Reductase at the Crossroad: The Structure of Schistosoma Mansoni Thioredoxin Glutathione Reductase",
      "journal": "Proteins",
      "year": 2008,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1VYF",
    "name": "Sm14 fatty acid binding protein with oleic acid",
    "disease": "Schistosomiasis",
    "category": "schisto",
    "scope": "endemic",
    "function": "The parasite cannot synthesise its own fatty acids and must capture them from the host; Sm14 does that transport job.",
    "africa": "Sm14 is one of the few schistosomiasis vaccine candidates to have reached clinical trials.",
    "title": "schistosoma mansoni fatty acid binding protein in complex with oleic acid",
    "method": "X-ray",
    "resolution": 1.85,
    "released": "2004-09-23",
    "organisms": [
      "Schistosoma mansoni"
    ],
    "entities": [
      "14 KDA FATTY ACID BINDING PROTEIN"
    ],
    "genes": [],
    "uniprot": [
      "P29498"
    ],
    "citation": {
      "title": "Schistosoma Mansoni Fatty Acid Binding Protein: Specificity and Functional Control as Revealed by Crystallographic Structure",
      "journal": "Biochemistry",
      "year": 2004,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1E7W",
    "name": "Pteridine reductase 1 (PTR1)",
    "disease": "Leishmaniasis",
    "category": "ntd",
    "scope": "endemic",
    "function": "Provides a bypass route for folate metabolism, which is why antifolates alone fail against these parasites.",
    "africa": "Visceral leishmaniasis is endemic in East Africa, especially Sudan, South Sudan, Ethiopia and Kenya.",
    "title": "One active site, two modes of reduction correlate the mechanism of leishmania pteridine reductase with pterin metabolism and antifolate drug resistance in trpanosomes",
    "method": "X-ray",
    "resolution": 1.75,
    "released": "2001-09-06",
    "organisms": [
      "Leishmania major"
    ],
    "entities": [
      "PTERIDINE REDUCTASE"
    ],
    "genes": [],
    "uniprot": [
      "Q01782"
    ],
    "citation": {
      "title": "Pteridine Reductase Mechanism Correlates Pterin Metabolism with Drug Resistance in Trypanosomatid Parasites.",
      "journal": "Nat.Struct.Biol.",
      "year": 2001,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1XTC",
    "name": "Cholera toxin",
    "disease": "Cholera",
    "category": "ntd",
    "scope": "global-high-burden",
    "function": "An AB5 toxin: the B subunits bind gut cell surfaces and deliver the A subunit, which locks adenylate cyclase on and causes massive fluid loss.",
    "africa": "Cholera outbreaks remain frequent across the continent, particularly where water and sanitation infrastructure is disrupted.",
    "title": "CHOLERA TOXIN",
    "method": "X-ray",
    "resolution": 2.4,
    "released": "1996-08-01",
    "organisms": [
      "Vibrio cholerae 569B"
    ],
    "entities": [
      "CHOLERA TOXIN",
      "CHOLERA TOXIN",
      "CHOLERA TOXIN"
    ],
    "genes": [],
    "uniprot": [
      "P01555",
      "P01556"
    ],
    "citation": {
      "title": "The three-dimensional crystal structure of cholera toxin.",
      "journal": "J.Mol.Biol.",
      "year": 1995,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "3KVD",
    "name": "Factor H binding protein (fHbp)",
    "disease": "Meningococcal meningitis",
    "category": "ntd",
    "scope": "endemic",
    "function": "Recruits human complement factor H to the bacterial surface, letting the organism evade complement killing.",
    "africa": "The African meningitis belt stretches from Senegal to Ethiopia; fHbp is a component of meningococcal B vaccines.",
    "title": "Crystal structure of the Neisseria meningitidis Factor H binding protein, fHbp (GNA1870) at 2.0 A resolution",
    "method": "X-ray",
    "resolution": 2.0,
    "released": "2010-12-29",
    "organisms": [
      "Neisseria meningitidis"
    ],
    "entities": [
      "Lipoprotein"
    ],
    "genes": [
      "gna1870"
    ],
    "uniprot": [
      "Q6QCC2"
    ],
    "citation": {
      "title": "Structure of the uncomplexed Neisseria meningitidis factor H-binding protein fHbp (rLP2086).",
      "journal": "Acta Crystallogr.,Sect.F",
      "year": 2011,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "6IW4",
    "name": "Yellow fever virus 17D envelope protein E (prefusion)",
    "disease": "Yellow fever",
    "category": "ntd",
    "scope": "endemic",
    "function": "The envelope protein mediates receptor binding and fusion, and carries the epitopes targeted by vaccine-induced immunity.",
    "africa": "Yellow fever is endemic across tropical Africa, with recurrent urban outbreaks including in Nigeria and Angola.",
    "title": "Crystal structure of YFV-17D sE in prefusion state",
    "method": "X-ray",
    "resolution": 2.801,
    "released": "2019-02-13",
    "organisms": [
      "Yellow fever virus 17D"
    ],
    "entities": [
      "Envelope protein E"
    ],
    "genes": [],
    "uniprot": [
      "P03314"
    ],
    "citation": {
      "title": "Double Lock of a Human Neutralizing and Protective Monoclonal Antibody Targeting the Yellow Fever Virus Envelope.",
      "journal": "Cell Rep",
      "year": 2019,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "3VTT",
    "name": "Dengue virus 3 envelope protein domain III",
    "disease": "Dengue",
    "category": "ntd",
    "scope": "global-high-burden",
    "function": "Domain III carries type-specific neutralising epitopes and is the part of E most often used in subunit vaccine work.",
    "africa": "Dengue is increasingly reported across African cities and is frequently misdiagnosed as malaria.",
    "title": "High Resolution crystal structure of Dengue 3 Envelope protein domain III (ED3)",
    "method": "X-ray",
    "resolution": 1.7,
    "released": "2012-12-26",
    "organisms": [
      "Dengue virus 3 Philippines/H87/1956"
    ],
    "entities": [
      "Envelope protein E"
    ],
    "genes": [],
    "uniprot": [
      "P27915"
    ],
    "citation": {
      "title": "High resolution crystal structure of dengue-3 envelope protein domain III suggests possible molecular mechanisms for serospecific antibody recognition",
      "journal": "Proteins",
      "year": 2013,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "2HBS",
    "name": "Deoxyhaemoglobin S (sickle haemoglobin)",
    "disease": "Sickle cell disease",
    "category": "genetic",
    "scope": "endemic",
    "function": "A single amino-acid change puts a hydrophobic valine on the surface, letting deoxygenated molecules polymerise into fibres that deform the red cell.",
    "africa": "Nigeria has the largest sickle cell disease population in the world; the trait persists because it confers partial protection against malaria.",
    "title": "THE HIGH RESOLUTION CRYSTAL STRUCTURE OF DEOXYHEMOGLOBIN S",
    "method": "X-ray",
    "resolution": 2.05,
    "released": "1997-07-23",
    "organisms": [
      "Homo sapiens"
    ],
    "entities": [
      "HEMOGLOBIN S (DEOXY), ALPHA CHAIN",
      "HEMOGLOBIN S (DEOXY), BETA CHAIN"
    ],
    "genes": [],
    "uniprot": [
      "P69905",
      "P68871"
    ],
    "citation": {
      "title": "The high resolution crystal structure of deoxyhemoglobin S.",
      "journal": "J.Mol.Biol.",
      "year": 1997,
      "doi": null,
      "pubmed": null
    }
  },
  {
    "pdb": "1QKI",
    "name": "Glucose-6-phosphate dehydrogenase (Canton variant)",
    "disease": "G6PD deficiency",
    "category": "genetic",
    "scope": "endemic",
    "function": "The first enzyme of the pentose phosphate pathway and the red cell's only source of NADPH for protection against oxidative stress.",
    "africa": "G6PD deficiency is common across Africa and determines who can safely receive primaquine and tafenoquine for malaria.",
    "title": "X-RAY STRUCTURE OF HUMAN GLUCOSE 6-PHOSPHATE DEHYDROGENASE (VARIANT CANTON R459L) COMPLEXED WITH STRUCTURAL NADP+",
    "method": "X-ray",
    "resolution": 3.0,
    "released": "2000-03-16",
    "organisms": [
      "Homo sapiens"
    ],
    "entities": [
      "GLUCOSE-6-PHOSPHATE 1-DEHYDROGENASE"
    ],
    "genes": [
      "G6PD"
    ],
    "uniprot": [
      "P11413"
    ],
    "citation": {
      "title": "Human Glucose-6-Phosphate Dehydrogenase: The Crystal Structure Reveals a Structural Nadp+ Molecule and Provides Insights Into Enzyme Deficiency",
      "journal": "Structure",
      "year": 2000,
      "doi": null,
      "pubmed": null
    }
  }
];
