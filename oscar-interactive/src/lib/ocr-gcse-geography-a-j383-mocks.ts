import type { OriginalMockBlueprint } from "./exam-simulator-mock-papers";

const SPEC = "J383";
const REF = "https://www.ocr.org.uk/qualifications/gcse/geography-a-geographical-themes-j383-from-2016/specification-at-a-glance/";

const paper1Questions = [
  {id:"ocr-ggeo-a-p1-q1",title:"Landscapes of the UK",topic:"Landscapes of the UK",type:"long" as const,marks:20,prompt:"(a) Identify one physical process that shapes a river valley. (2 marks) (b) Explain how geology influences the shape of a coastline. (6 marks) (c) Using the coastal data in the Resource Booklet, analyse why rates of cliff retreat vary between the two locations. (12 marks)",guidance:"Credit a valid process such as erosion or weathering. Explain lithology, rock structure, joints and differential erosion. Location A retreats at 1.8 m/year and Location B at 0.6 m/year; analyse rock type, wave energy, exposure and coastal management using the supplied data."},
  {id:"ocr-ggeo-a-p1-q2",title:"People of the UK",topic:"People of the UK",type:"long" as const,marks:20,prompt:"(a) State one reason why people migrate to UK cities. (2 marks) (b) Explain how an ageing population may affect services in the UK. (6 marks) (c) Using the population and housing data, analyse how migration can change the character of a UK city. (12 marks)",guidance:"Credit a valid pull factor such as employment, education or services. Explain increased demand for healthcare, social care, accessible housing and pensions. Apply the city data: population rises by 8% over five years, 18% of residents were born overseas, and private rents rise by 12%; analyse demographic, cultural, economic and housing effects."},
  {id:"ocr-ggeo-a-p1-q3",title:"UK environmental challenges",topic:"UK environmental challenges",type:"long" as const,marks:20,spagMarks:3,prompt:"(a) Identify one renewable energy source. (2 marks) (b) Explain one way climate change may increase flood risk in the UK. (6 marks) (c) Evaluate the effectiveness of strategies used to manage water resources in the UK. (9 marks) (d) Spelling, punctuation and grammar. (3 marks)",guidance:"Credit a renewable source such as wind or solar. Explain heavier rainfall, saturated soils, surface runoff or sea-level rise. Evaluate reservoirs, water transfers, metering, leakage reduction, conservation and sustainable drainage. The final 3 marks assess SPaG and specialist geographical terminology."},
];

const paper2Questions = [
  {id:"ocr-ggeo-a-p2-q1",title:"Ecosystems of the planet",topic:"Ecosystems of the planet",type:"long" as const,marks:20,prompt:"(a) Identify one feature of a tropical rainforest climate. (2 marks) (b) Explain how vegetation is adapted to the climate of a hot desert. (6 marks) (c) Using the ecosystem data, analyse how human activity can affect biodiversity and ecosystem resilience. (12 marks)",guidance:"Credit high temperatures and high rainfall for tropical rainforest. Explain drought-resistant adaptations such as deep roots, small leaves, waxy surfaces and water storage. Apply the data: native species richness falls from 120 to 84, a decline of 36 species or 30%, after forest clearance; analyse habitat loss, fragmentation, pollution, invasive species and recovery."},
  {id:"ocr-ggeo-a-p2-q2",title:"People of the planet",topic:"People of the planet",type:"long" as const,marks:20,prompt:"(a) Define the term development. (2 marks) (b) Explain two factors that may cause rapid urbanisation in a low-income country. (6 marks) (c) Using the development indicators, analyse why quality of life may vary between regions within the same country. (12 marks)",guidance:"Define development as improvement in people's quality of life and opportunities. Explain rural-urban migration and natural increase. Apply data: urban life expectancy 72 years versus 61 years in rural areas; secondary-school enrolment 82% versus 54%; analyse infrastructure, income, healthcare, education and inequality."},
  {id:"ocr-ggeo-a-p2-q3",title:"Environmental threats to our planet",topic:"Environmental threats to our planet",type:"long" as const,marks:20,spagMarks:3,prompt:"(a) Identify one greenhouse gas. (2 marks) (b) Explain how deforestation can contribute to climate change. (6 marks) (c) Assess the effectiveness of international and local strategies for reducing environmental threats. (9 marks) (d) Spelling, punctuation and grammar. (3 marks)",guidance:"Credit carbon dioxide, methane or nitrous oxide. Explain reduced carbon sequestration and release of stored carbon. Assess international agreements, protected areas, reforestation, regulation, community action and changes in consumption. The final 3 marks assess SPaG and specialist geographical terminology."},
];

const paper3Questions = [
  {id:"ocr-ggeo-a-p3-q1",title:"Geographical skills · Maps and scale",topic:"Geographical skills",type:"calculation" as const,marks:8,prompt:"On the supplied OS map, the straight-line distance between points A and B is 6.4 cm. The map scale is 1:25,000. Calculate the actual ground distance in kilometres. Then state the four-figure grid reference of point C from the map extract. (8 marks)",guidance:"6.4 cm × 25,000 = 160,000 cm = 1.6 km. Actual ground distance = 6.4 cm × 25,000 = 160,000 cm = 1.6 km. Point C is in grid square 4271. Award for correct conversion, units and grid reference."},
  {id:"ocr-ggeo-a-p3-q2",title:"Geographical skills · Graphs and data",topic:"Geographical skills",type:"calculation" as const,marks:8,prompt:"The river discharge values at five sites are 2.0, 2.8, 3.4, 4.1 and 5.2 m³/s. Calculate the mean discharge and range. Show your working. (8 marks)",guidance:"Mean = (2.0 + 2.8 + 3.4 + 4.1 + 5.2) ÷ 5 = 3.5 m³/s. Range = 5.2 − 2.0 = 3.2 m³/s. Award for method, answers and units."},
  {id:"ocr-ggeo-a-p3-q3",title:"Geographical skills · Numerical analysis",topic:"Geographical skills",type:"calculation" as const,marks:10,prompt:"A town's population rises from 48,000 to 52,800 over five years. Calculate the percentage increase. Then calculate the population density if the town covers 24 km². Show your working. (10 marks)",guidance:"Percentage increase = (4,800 ÷ 48,000) × 100 = 10%. Population density = 52,800 ÷ 24 = 2,200 people per km². Award for methods, answers and units."},
  {id:"ocr-ggeo-a-p3-q4",title:"Geographical skills · Fieldwork planning",topic:"Fieldwork assessment",type:"long" as const,marks:10,prompt:"A student investigates whether environmental quality changes with distance from a town centre. Describe a suitable sampling strategy and two methods of collecting primary data. Explain how the student could improve reliability. (10 marks)",guidance:"Credit systematic or stratified sampling across distance zones; environmental quality survey, pedestrian counts, noise readings, questionnaires or structured observations; repeat measurements, standardised criteria, larger samples and consistent times."},
  {id:"ocr-ggeo-a-p3-q5",title:"Geographical skills · Fieldwork data",topic:"Fieldwork assessment",type:"long" as const,marks:12,prompt:"The fieldwork results show mean environmental-quality scores of 8.2 at the town centre, 6.1 at the inner suburb and 4.4 at the outer industrial area. Describe the pattern and explain two possible reasons for it. (12 marks)",guidance:"Describe the decline in score from 8.2 to 4.4 with distance/location. Explain land use, traffic, noise, air quality, green space, building condition and industrial activity. Use the numerical evidence."},
  {id:"ocr-ggeo-a-p3-q6",title:"Geographical skills · Evaluation",topic:"Fieldwork assessment",type:"long" as const,marks:12,prompt:"Evaluate the strengths and limitations of using questionnaires and environmental-quality surveys to investigate differences between urban areas. (12 marks)",guidance:"Evaluate quantitative comparability, standardisation, perception, response rates, sampling bias, subjectivity, timing, reliability, validity and ethics. Suggest improvements and reach a justified conclusion."},
  {id:"ocr-ggeo-a-p3-q7",title:"Section A · Synoptic geographical skills",topic:"Synoptic geographical skills",type:"long" as const,marks:10,prompt:"Using the maps, graphs and urban adaptation data in the Resource Booklet, assess two ways the town could accommodate population growth while reducing environmental impacts. (10 marks)",guidance:"Use specific evidence to assess options such as brownfield housing, public transport, cycle lanes, green space, floodable parks and recycling. Explain trade-offs and reach a supported judgement."},
  {id:"ocr-ggeo-a-p3-q8",title:"Section B · Fieldwork assessment",topic:"Fieldwork assessment",type:"long" as const,marks:10,prompt:"Using the fieldwork results and your geographical understanding, assess how far environmental quality is influenced by land use and transport in the town. (7 marks) Spelling, punctuation and grammar (3 marks)",guidance:"Use the town-centre, inner-suburb and outer-industrial scores (8.2, 6.1 and 4.4) alongside relevant fieldwork evidence. Assess traffic, industrial activity, green space and building condition; consider limitations and alternative explanations. The final 3 marks assess SPaG."},
];

export const OCR_GCSE_GEOGRAPHY_A_MOCKS: OriginalMockBlueprint[] = [
  {
    id:"ocr-gcse-geography-j383-paper-1",title:"Geography A · Component 01: Living in the UK Today",
    qualification:"GCSE",board:"OCR",subject:"Geography",specificationCode:SPEC,
    specificationReferenceUrl:REF,paperNumber:1,tier:"Not applicable",durationMinutes:60,maximumMarks:60,calculatorAllowed:true,
    topics:["Landscapes of the UK","People of the UK","UK environmental challenges"],
    questionTypes:["Three compulsory topic questions covering all UK physical and human geography themes","Includes short, 6-mark and extended-response questions, with 3 SPaG marks"],
    sourceMaterial:[
      {title:"Landscapes of the UK · Coastal data",text:"Location A is a soft-clay coastline with an average cliff retreat rate of 1.8 m/year. Location B is a resistant limestone coastline with a retreat rate of 0.6 m/year. Location A has limited coastal protection; Location B has a sea wall and rock armour."},
      {title:"People of the UK · City profile",text:"A fictional UK city grows from 500,000 to 540,000 residents over five years. Eighteen per cent of residents were born overseas. Average private rents increase by 12% over the period, while new employment is concentrated in health, education and digital services."},
      {title:"UK environmental challenges · Water and climate",text:"A UK region experiences heavier winter rainfall and more frequent surface-water flooding. The local authority considers reservoir expansion, leakage reduction, household metering, water conservation and sustainable drainage."},
    ],
    questions:paper1Questions,
  },
  {
    id:"ocr-gcse-geography-j383-paper-2",title:"Geography A · Component 02: The World Around Us",
    qualification:"GCSE",board:"OCR",subject:"Geography",specificationCode:SPEC,
    specificationReferenceUrl:REF,paperNumber:2,tier:"Not applicable",durationMinutes:60,maximumMarks:60,calculatorAllowed:true,
    topics:["Ecosystems of the planet","People of the planet","Environmental threats to our planet"],
    questionTypes:["Three compulsory topic questions covering all global physical and human geography themes","Includes short, 6-mark and extended-response questions, with 3 SPaG marks"],
    sourceMaterial:[
      {title:"Ecosystems of the planet · Biodiversity data",text:"A fictional tropical forest survey records native plant species richness falling from 120 species to 84 after large-scale clearance. The remaining habitat is divided into smaller fragments and invasive plants are becoming more common."},
      {title:"People of the planet · Regional development",text:"A fictional country has average life expectancy of 72 years in urban areas and 61 years in rural areas. Secondary-school enrolment is 82% in urban areas and 54% in rural areas. Access to healthcare and reliable transport also varies by region."},
      {title:"Environmental threats · Climate change",text:"A fictional country records increasing carbon emissions from transport and electricity generation. A national plan combines renewable energy investment, forest protection, public transport and community energy-efficiency programmes."},
    ],
    questions:paper2Questions,
  },
  {
    id:"ocr-gcse-geography-j383-paper-3",title:"Geography A · Component 03: Geographical Skills",
    qualification:"GCSE",board:"OCR",subject:"Geography",specificationCode:SPEC,
    specificationReferenceUrl:REF,paperNumber:3,tier:"Not applicable",durationMinutes:90,maximumMarks:80,calculatorAllowed:true,
    topics:["Cartographic skills","Graphical skills","Numerical and statistical skills","Fieldwork assessment","Synoptic geographical skills"],
    questionTypes:["Compulsory unseen-resource skills assessment (80 marks)","Includes map, graph, calculation, fieldwork, evaluation and synoptic questions; 3 SPaG marks"],
    sourceMaterial:[
      {title:"Resource A · OS map and scale",text:"A fictional OS map extract uses a scale of 1:25,000. The straight-line distance between points A and B is 6.4 cm. Point C is located in grid square 4271."},
      {title:"Resource B · River discharge",text:"Measured river discharge at five sites is 2.0, 2.8, 3.4, 4.1 and 5.2 m³/s."},
      {title:"Resource C · Population data",text:"A town's population increases from 48,000 to 52,800 over five years. The town covers an area of 24 km²."},
      {title:"Resource D · Urban fieldwork",text:"Environmental-quality scores are 8.2 at the town centre, 6.1 at the inner suburb and 4.4 at the outer industrial area. Students also collect questionnaire responses, pedestrian counts and noise readings."},
      {title:"Resource E · Urban adaptation plan",text:"The town expects 8,000 additional residents over ten years. The draft plan includes 3,000 new homes on brownfield land, a bus rapid-transit route, new cycle lanes, 12 hectares of additional green space, floodable parks and improved household recycling."},
    ],
    questions:paper3Questions,
  },
];
