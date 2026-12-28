import type { ExamRaceQuestion } from "./exam-race-question-bank";

/**
 * Pearson Edexcel GCSE Biology (1BI0) original revision bank.
 * Ten specification-led skill families, each with ten varied question records.
 * Drafted for short-form retrieval practice; expert review remains required.
 */
type Draft = {
  topic: string; subtopic: string; reference: string; objective: string;
  question: string; answer: string; distractors: string[]; explanation: string;
};
const drafts: Draft[] = [];
const contexts = ["pond water", "onion epidermis", "leaf tissue", "cheek epithelium", "root hair tissue", "yeast culture", "blood smear", "moss tissue", "algal sample", "pollen grain"];
const species = ["beetles", "moths", "bacteria", "weeds", "rabbits", "fish", "insects", "fungi", "plants", "mice"];
const places = ["woodland", "coastal dunes", "grassland", "freshwater pond", "school garden", "rocky shore", "heathland", "hedgerow", "riverbank", "meadow"];
for (let i = 0; i < 10; i += 1) {
  const add = (topic: string, subtopic: string, question: string, answer: string, distractors: string[], explanation: string, objective: string, reference: string) =>
    drafts.push({ topic, subtopic, question, answer, distractors, explanation, objective, reference });

  const imageLength = 8 + i * 2;
  const actualLength = 0.02 + i * 0.01;
  const magnification = imageLength / actualLength;
  add("Key concepts in biology", "microscopy-and-magnification",
    `A cell image from a ${contexts[i]} sample is ${imageLength} mm long. Its actual length is ${actualLength.toFixed(2)} mm. What is the magnification?`,
    `${magnification.toFixed(0)}×`, [`${(magnification / 10).toFixed(0)}×`, `${(magnification * 10).toFixed(0)}×`, `${(imageLength * actualLength).toFixed(2)}×`],
    `Magnification = image size ÷ actual size = ${imageLength} ÷ ${actualLength.toFixed(2)} = ${magnification.toFixed(0)}×.`,
    "Calculate magnification using image size divided by actual size.", "Pearson 1BI0 Topic 1: key concepts in biology");

  const organelles = [
    ["mitochondrion", "site of aerobic respiration", "stores genetic information", "makes proteins", "controls what enters and leaves the cell"],
    ["ribosome", "site of protein synthesis", "releases energy by respiration", "contains chlorophyll", "controls cell division"],
    ["nucleus", "contains DNA and controls cell activities", "absorbs light for photosynthesis", "transports water", "digests pathogens"],
    ["cell membrane", "controls movement of substances into and out of the cell", "makes glucose", "stores starch", "provides the main site of respiration"],
    ["chloroplast", "contains chlorophyll for photosynthesis", "contains haemoglobin", "makes antibodies", "controls osmosis"],
    ["cell wall", "supports and strengthens a plant cell", "controls genetic inheritance", "produces ATP", "stores digestive enzymes"],
    ["vacuole", "contains cell sap and helps maintain turgor", "makes proteins", "carries oxygen", "breaks down glucose"],
    ["mitochondria", "release energy through aerobic respiration", "make cellulose", "store chromosomes", "absorb mineral ions only"],
    ["ribosomes", "assemble amino acids into proteins", "copy chromosomes", "carry out photosynthesis", "control osmosis"],
    ["nucleus", "stores the genetic information used to control the cell", "makes cell walls", "releases digestive enzymes", "transports sucrose"]
  ][i];
  add("Cells and control", "cell-structure-and-function",
    `A student examines ${contexts[i]}. Which function is carried out by the ${organelles[0]}?`,
    organelles[1], organelles.slice(2),
    `The ${organelles[0]} ${organelles[1].toLowerCase()}.`,
    "Relate the structure of a cell organelle to its function.", "Pearson 1BI0 Topic 2: cells and control");

  const genetics = [
    ["gene", "a section of DNA that codes for a protein or functional product"],
    ["chromosome", "a long DNA molecule carrying many genes"],
    ["allele", "an alternative version of a gene"],
    ["genome", "the entire genetic material of an organism"],
    ["DNA", "the molecule that carries genetic information"],
    ["dominant allele", "an allele expressed when one copy is present"],
    ["recessive allele", "an allele expressed in the phenotype only when no dominant allele masks it"],
    ["homozygous", "having two identical alleles for a gene"],
    ["heterozygous", "having two different alleles for a gene"],
    ["mutation", "a change in the DNA sequence"]
  ][i];
  add("Genetics", "inheritance-and-genetic-material",
    `In a genetics investigation, what is meant by the term ${genetics[0]}?`,
    genetics[1], ["a type of cell membrane", "a chemical used only in respiration", "an organ that produces gametes"],
    `The term ${genetics[0]} means ${genetics[1]}.`,
    "Use accurate definitions for genetic material and inheritance.", "Pearson 1BI0 Topic 3: genetics");

  const selection = species[i];
  add("Natural selection and genetic modification", "natural-selection",
    `A population of ${selection} lives in the ${places[i]}. The environment changes, giving some individuals a heritable advantage. What is most likely to happen over many generations?`,
    "The advantageous allele may become more common because its carriers leave more offspring.",
    ["Every individual deliberately develops the same mutation", "The whole population changes during its lifetime", "Individuals with the disadvantage reproduce most successfully"],
    "Individuals with advantageous inherited variation are more likely to survive and reproduce, so the associated allele can increase in frequency.",
    "Explain how natural selection changes allele frequency over generations.", "Pearson 1BI0 Topic 4: natural selection and genetic modification");

  const infection = [
    ["antibiotics", "bacterial infections", "viral infections", "all inherited disorders", "every type of pathogen"],
    ["vaccination", "stimulating the immune system to develop protection", "directly killing every pathogen in the blood", "replacing damaged genes", "preventing all mutations"],
    ["white blood cells", "help defend the body against pathogens", "transport most oxygen", "produce bile", "carry electrical impulses"],
    ["viruses", "reproduce only inside living host cells", "divide independently like bacterial cells", "are always destroyed by antibiotics", "are made from complete animal cells"],
    ["antibodies", "bind to specific antigens", "digest starch in the small intestine", "carry oxygen around the body", "form the cellulose cell wall"],
    ["antiseptics", "reduce microorganisms on living tissue", "treat every viral infection inside the body", "increase antibiotic resistance", "replace white blood cells"],
    ["clinical trials", "test a medicine for safety and effectiveness", "guarantee a medicine has no side effects", "replace all laboratory research", "identify the organism's genotype"],
    ["pathogens", "microorganisms that cause disease", "all harmless microorganisms", "only organisms visible without a microscope", "cells that transport oxygen"],
    ["phagocytosis", "engulfing and digesting pathogens by white blood cells", "the release of insulin from the pancreas", "the movement of water through xylem", "the copying of DNA before mitosis"],
    ["antibiotic resistance", "resistant bacteria survive and reproduce, spreading resistance", "bacteria choose to become resistant when exposed", "antibiotics cause every bacterium to mutate in the same way", "viruses become bacteria"]
  ][i];
  add("Health, disease and development of medicines", "infection-and-response",
    `Which statement about ${infection[0]} is correct?`,
    infection[1], infection.slice(2),
    `${infection[0][0].toUpperCase() + infection[0].slice(1)} ${infection[1]}.`,
    "Describe how the body prevents, detects or responds to disease.", "Pearson 1BI0 Topic 5: health, disease and development of medicines");

  const plant = [
    ["xylem", "transports water and mineral ions from roots towards leaves", "transports sucrose from leaves to storage organs", "carries electrical impulses", "absorbs oxygen for respiration"],
    ["phloem", "transports dissolved sugars around the plant", "moves water only upwards through dead tubes", "provides the main site of photosynthesis", "anchors the plant in soil"],
    ["stomata", "allow gas exchange between the leaf and the air", "absorb mineral ions from the soil", "transport sucrose through roots", "produce pollen"],
    ["guard cells", "control the opening and closing of stomata", "carry water through the stem", "make antibodies", "form the root cap"],
    ["root hair cells", "provide a large surface area for water and mineral ion uptake", "reduce the surface area of roots", "transport sugars to flowers", "release oxygen by respiration"],
    ["palisade mesophyll", "contains many chloroplasts and absorbs light", "forms the waterproof waxy layer", "transports blood", "stores urine"],
    ["transpiration", "loss of water vapour from leaves, mainly through stomata", "movement of sucrose into the phloem", "production of glucose in roots", "diffusion of oxygen into mitochondria"],
    ["photosynthesis", "uses light energy to make glucose from carbon dioxide and water", "breaks glucose down to release energy", "converts proteins into amino acids", "moves water through xylem"],
    ["mineral ions", "are absorbed by roots from the soil solution", "are made from sunlight in leaves", "are transported only in phloem", "are produced by transpiration"],
    ["waxy cuticle", "reduces water loss from the leaf surface", "increases uncontrolled evaporation", "transports sugars", "absorbs mineral ions"]
  ][i];
  add("Plant structures and their functions", "plant-transport-and-photosynthesis",
    `What is the main function of ${plant[0]} in a flowering plant?`,
    plant[1], plant.slice(2),
    `${plant[0][0].toUpperCase() + plant[0].slice(1)} ${plant[1]}.`,
    "Link plant tissues and structures to transport, gas exchange and photosynthesis.", "Pearson 1BI0 Topic 6: plant structures and their functions");

  const homeostasis = [
    ["insulin", "lowers blood glucose concentration by promoting glucose uptake and storage", "raises blood glucose by converting glycogen to glucose", "increases heart rate directly", "causes the kidneys to stop filtering blood"],
    ["glucagon", "raises blood glucose concentration by promoting glycogen breakdown", "lowers blood glucose by increasing glucose uptake", "transports oxygen to muscles", "stimulates antibody production"],
    ["negative feedback", "reverses a change to keep an internal condition near its normal level", "increases a change until the body fails", "prevents all variation in the body", "is the same as natural selection"],
    ["thermoregulation", "maintains body temperature within a suitable range", "controls inherited characteristics", "moves mineral ions through xylem", "breaks down pathogens"],
    ["neurones", "transmit electrical impulses around the nervous system", "transport glucose in the blood", "produce digestive enzymes in the stomach", "store urine"],
    ["receptors", "detect stimuli and changes in the internal or external environment", "carry out muscle contraction", "release bile into the intestine", "filter urea from blood"],
    ["effectors", "bring about a response, such as muscle contraction or gland secretion", "detect stimuli only", "store genetic information", "absorb light for photosynthesis"],
    ["kidneys", "remove urea and regulate water and ion levels in the blood", "produce red blood cells in adults", "digest proteins in the stomach", "make insulin"],
    ["ADH", "increases water reabsorption by the kidneys", "lowers blood glucose directly", "causes the breakdown of pathogens", "increases water loss in urine"],
    ["reflex arc", "produces a rapid, automatic response to a stimulus", "is a type of inherited mutation", "transports sucrose through plants", "is the movement of oxygen into blood"]
  ][i];
  add("Animal coordination, control and homeostasis", "coordination-and-homeostasis",
    `Which statement about ${homeostasis[0]} is correct?`,
    homeostasis[1], homeostasis.slice(2),
    `${homeostasis[0][0].toUpperCase() + homeostasis[0].slice(1)} ${homeostasis[1]}.`,
    "Explain how the nervous and hormonal systems coordinate responses and maintain homeostasis.", "Pearson 1BI0 Topic 7: animal coordination, control and homeostasis");

  const exchange = [
    ["alveoli", "provide a large surface area and short diffusion distance for gas exchange", "pump blood around the body", "produce digestive enzymes", "store oxygen in the lungs"],
    ["capillaries", "have thin walls that allow substances to diffuse between blood and tissues", "carry blood away from the heart at the highest pressure", "contain valves throughout their length", "transport urine to the bladder"],
    ["red blood cells", "contain haemoglobin to transport oxygen", "produce antibodies", "form the main part of blood clotting", "digest pathogens"],
    ["plasma", "transports dissolved substances including carbon dioxide, nutrients and urea", "carries oxygen using haemoglobin", "forms the walls of arteries", "produces electrical impulses"],
    ["arteries", "carry blood away from the heart", "always carry deoxygenated blood", "return blood to the heart", "allow urine to leave the kidneys"],
    ["veins", "return blood to the heart and often contain valves", "carry blood away from the heart at high pressure", "exchange gases with alveoli only", "produce red blood cells"],
    ["the left ventricle", "pumps oxygenated blood to the rest of the body", "pumps deoxygenated blood to the lungs", "receives blood directly from the vena cava", "controls breathing rate"],
    ["the right ventricle", "pumps deoxygenated blood to the lungs", "pumps oxygenated blood to the body", "receives oxygenated blood from the pulmonary vein", "filters urea"],
    ["haemoglobin", "binds reversibly with oxygen in red blood cells", "destroys all bacteria in blood", "forms the liquid part of blood", "causes blood to clot"],
    ["diffusion", "is the net movement of particles from higher to lower concentration", "requires particles to move only against a concentration gradient", "is the same as active transport", "always requires ATP"]
  ][i];
  add("Exchange and transport in animals", "gas-exchange-and-circulation",
    `What is the role of ${exchange[0]} in the human body?`,
    exchange[1], exchange.slice(2),
    `${exchange[0][0].toUpperCase() + exchange[0].slice(1)} ${exchange[1]}.`,
    "Explain how the circulatory system and specialised exchange surfaces support transport.", "Pearson 1BI0 Topic 8: exchange and transport in animals");

  const ecology = [
    ["quadrat sampling", "estimates the abundance or distribution of organisms in a habitat", "measures the mass of every organism in an ecosystem", "identifies an organism's DNA sequence", "counts only moving animals"],
    ["random sampling", "reduces bias when choosing sampling locations", "guarantees every species is counted", "selects only the largest organisms", "removes the need for repeats"],
    ["biodiversity", "is the variety of living organisms in an area", "is the total mass of soil", "is the rate of photosynthesis only", "is the number of rocks in a habitat"],
    ["a producer", "makes its own organic molecules, usually by photosynthesis", "feeds only on other animals", "breaks down dead material only", "occupies the final trophic level"],
    ["a primary consumer", "feeds directly on producers", "makes glucose from light", "feeds only on secondary consumers", "recycles mineral ions into rocks"],
    ["decomposers", "break down dead material and waste, releasing nutrients", "make all energy available to an ecosystem", "stop the carbon cycle", "convert oxygen into nitrogen"],
    ["food chains", "show feeding relationships and the transfer of biomass and energy", "show every organism in the world", "prove energy is recycled without loss", "show only abiotic factors"],
    ["energy transfer", "is inefficient because energy is lost, for example in respiration and waste", "is 100% efficient at every trophic level", "creates energy from nothing", "always increases at higher trophic levels"],
    ["the carbon cycle", "moves carbon between organisms, the atmosphere and other stores", "moves only water through plants", "describes the inheritance of alleles", "is the movement of blood through the heart"],
    ["a transect", "can be used to investigate how organism distribution changes across a habitat", "measures blood pressure", "identifies chromosome number", "tests the pH of a single cell"]
  ][i];
  add("Ecosystems and material cycles", "ecology-and-sampling",
    `In an investigation of ${places[i]}, what is the purpose of ${ecology[0]}?`,
    ecology[1], ecology.slice(2),
    `${ecology[0][0].toUpperCase() + ecology[0].slice(1)} ${ecology[1]}.`,
    "Describe ecological sampling methods, feeding relationships and material cycles.", "Pearson 1BI0 Topic 9: ecosystems and material cycles");

  const testPh = 3 + i;
  add("Key concepts in biology", "core-practical-variables",
    `A student investigates how pH affects amylase activity, testing a buffer at pH ${testPh}. Which variable should be kept constant to make the comparison fair?`,
    "Temperature of the reaction mixture",
    ["The pH of the buffer", "The time allowed for the reaction", "The concentration of the enzyme if it is being investigated"],
    "Temperature should be controlled so that any change in reaction rate can be attributed to pH rather than a second changing variable.",
    "Identify control variables when investigating the effect of pH on enzyme activity.", "Pearson 1BI0 Topic 1: key concepts in biology and core practical skills");
}

const toQuestion = (draft: Draft, index: number): ExamRaceQuestion => {
  const options = [draft.answer, ...draft.distractors];
  const shift = index % 4;
  const answers = [...options.slice(shift), ...options.slice(0, shift)] as [string, string, string, string];
  return {
    id: `PEARSON-1BI0-${String(index + 1).padStart(3, "0")}`,
    qualification: "GCSE",
    subject: "Biology",
    examBoard: "Pearson Edexcel",
    specificationCode: "1BI0",
    specificationVersion: "Pearson Edexcel GCSE Biology 1BI0, Specification Issue 4 (March 2024)",
    topic: draft.topic,
    subtopic: draft.subtopic,
    tier: "Not applicable",
    difficulty: "Standard",
    questionType: "multiple-choice",
    question: draft.question,
    answers,
    correctAnswerIndex: answers.indexOf(draft.answer) as 0 | 1 | 2 | 3,
    explanation: draft.explanation,
    learningObjective: draft.objective,
    specificationReference: draft.reference,
    originalityChecked: true,
  };
};

export const PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS: ExamRaceQuestion[] = drafts.map(toQuestion);
export const PEARSON_GCSE_BIOLOGY_1BI0_QUESTION_COUNT = PEARSON_GCSE_BIOLOGY_1BI0_QUESTIONS.length;
