// Each test: id (unique), title, refLabel (what the page note is called), questions.
// Question: q = text, o = choices, a = index of the correct choice (0 = A), p = reference, note = optional explanation.
window.TESTS = [
{
"id": "pipefitters-handbook",
"title": "Pipefitter's Handbook",
"refLabel": "Handbook page",
"questions": [
{
"q": "Jimmy Joe would like to pump ammonium chloride through 316 stainless steel pipe. The use of the pipe for ammonium chloride up to 140°F is ___________.",
"o": [
"Unsatisfactory",
"Limited",
"Risky at best",
"Satisfactory"
],
"a": 3,
"p": "3-42",
"note": ""
},
{
"q": "___________ is not a method for joining PVC pipe.",
"o": [
"Solvent welding",
"Push-on",
"Threading",
"Hot welding"
],
"a": 1,
"p": "3-23",
"note": ""
},
{
"q": "The flange used to seal off the end of a pipe is the ___________.",
"o": [
"Blind flange",
"Blank flange",
"End stop",
"Butt flange"
],
"a": 0,
"p": "5-87",
"note": ""
},
{
"q": "The operating temperature is 140°F. Waylon is using schedule 80 polyvinyl chloride pipe 4 inches in diameter. The recommended support spacing is ___________ feet.",
"o": [
"5.9",
"5.2",
"5.6",
"6.3"
],
"a": 2,
"p": "3-35",
"note": ""
},
{
"q": "For steam service, the valve recognized as the best is the ___________ valve.",
"o": [
"Gate",
"Ball",
"Globe",
"Solid wedge gate"
],
"a": 3,
"p": "5-6",
"note": ""
},
{
"q": "A ___________ reducer produces a center discharge.",
"o": [
"Butt weld",
"Concentric",
"Eccentric",
"Funnel"
],
"a": 1,
"p": "2-48",
"note": ""
},
{
"q": "The ___________ gate valve can be installed in any position without danger of the disc jamming.",
"o": [
"Double disc hemlock jammer",
"Solid wedge",
"Cross-over connection plate disc",
"Stop-valve connector"
],
"a": 1,
"p": "5-6",
"note": ""
},
{
"q": "A flange curved to fit a boiler or tank and attached to a threaded pipe is a ___________ flange.",
"o": [
"Saddle",
"Weld-neck",
"Slip-on",
"Outlet"
],
"a": 0,
"p": "5-92",
"note": ""
},
{
"q": "A ___________ pipe is made by welding along a scarfed longitudinal seam in which one part is lapped by the other.",
"o": [
"Spiral weld",
"Resistance weld",
"Lap weld",
"Longitudinal seam"
],
"a": 2,
"p": "5-90",
"note": ""
},
{
"q": "A pipe weld where one pipe is expanded on the end to allow the entrance of the end of the other pipe is a ___________ weld.",
"o": [
"Slip",
"Butt",
"Flange",
"Cup"
],
"a": 3,
"p": "5-89",
"note": ""
},
{
"q": "A tee made in which the branch is larger than the run is a ___________.",
"o": [
"Bull head",
"Straight",
"Reducing",
"Lateral"
],
"a": 0,
"p": "5-87",
"note": ""
},
{
"q": "A fitting, either cast or wrought, having one side outlet at any angle other than 90 degrees is a ___________.",
"o": [
"Branch tee",
"Rolling offset",
"Manifold",
"Wye"
],
"a": 3,
"p": "5-94",
"note": ""
},
{
"q": "A tee made with easy (long radius) curves between body and branch is a ___________ tee.",
"o": [
"Long radius",
"Standard",
"Double sweep",
"Straight"
],
"a": 2,
"p": "5-89",
"note": ""
},
{
"q": "A valve with a short section of a cone through which a hole is cut so that fluid can flow through when the hole lines up with the inlet and outlet, but when rotated 90 degrees, flow is blocked is a/an ___________.",
"o": [
"Ball",
"Plug",
"Gate",
"Globe"
],
"a": 1,
"p": "5-91",
"note": ""
},
{
"q": "A joint for connecting a pipe under pressure to a rotating machine is a/an ___________ joint.",
"o": [
"Rotary pressure",
"Ball",
"Swivel",
"U"
],
"a": 0,
"p": "5-92",
"note": ""
},
{
"q": "Brazing is ___________.",
"o": [
"Soldering",
"Soft soldering",
"Joining metals using brass",
"Fine soldering"
],
"a": 2,
"p": "3-2",
"note": ""
},
{
"q": "The maximum support spacing for a 2-inch schedule 80 PVC pipe should be ___________.",
"o": [
"4.5",
"5.1",
"5.8",
"7.7"
],
"a": 3,
"p": "3-35",
"note": ""
},
{
"q": "The weight of 30 feet long 3-inch steel pipe, schedule 40 when full of water is ___________ pounds.",
"o": [
"96",
"227",
"300",
"323"
],
"a": 3,
"p": "5-11, 5-17",
"note": "Pipe 3.201 lb/ft (p. 5-11) + water 7.58 lb/ft (p. 5-17) = 10.781 lb/ft × 30 ft = 323.43 lb."
},
{
"q": "The actual inside diameter of a Type K copper tube with a nominal diameter of 1 inch is ___________.",
"o": [
"0.652",
"0.995",
"1.125",
"7.583"
],
"a": 1,
"p": "5-13",
"note": ""
},
{
"q": "The type of heat necessary for hard soldering or brazing is ___________.",
"o": [
"White",
"Yellow",
"Red",
"Blue"
],
"a": 2,
"p": "3-2",
"note": ""
},
{
"q": "The tank diameter is 7 feet. The tank is 12 feet tall. ___________ gallons of water are required to fill the tank.",
"o": [
"Less than 3,000",
"Between 3,000 and 3,500",
"Between 3,500 and 4,000",
"More than 4,000"
],
"a": 1,
"p": "5-26, 5-51",
"note": "3.14 × 3.5 × 3.5 × 12 × 7.48 = 3,452.6 gal. Or use the chart on p. 5-51."
},
{
"q": "The number of horsepower equivalent to 33,000-foot pounds per minute is ___________.",
"o": [
"1",
"2",
"2 ½",
"5"
],
"a": 0,
"p": "5-56",
"note": ""
},
{
"q": "The tank diameter is 5 feet. The tank is 18 feet tall. The number of gallons of water required to fill the tank is ___________ gallons.",
"o": [
"Less than 2,500",
"Between 2,500 and 2,600",
"Between 2,600 and 2,700",
"More than 2,700"
],
"a": 2,
"p": "5-26, 5-51",
"note": "3.14 × 2.5 × 2.5 × 18 × 7.48 = 2,642.3 gal. Or use the table on p. 5-26."
},
{
"q": "Polyethylene pipe is joined by means of ___________.",
"o": [
"Threading and stainless steel clamps",
"Plastic fittings and clamps",
"Stainless steel fittings and clamps",
"Plastic fittings and stainless steel clamps"
],
"a": 3,
"p": "3-28",
"note": ""
},
{
"q": "At 72°F, a type 2 polyvinyl chloride thermoplastic has a ___________ chemical resistance to wet chlorine.",
"o": [
"Limited",
"Unlimited",
"Satisfactory",
"Unsatisfactory"
],
"a": 0,
"p": "3-41",
"note": ""
},
{
"q": "Stainless steel 316 with a fluid temperature up to 140°F has a ___________ chemical resistance to ammonium chloride.",
"o": [
"Limited",
"Unlimited",
"Satisfactory",
"Unsatisfactory"
],
"a": 2,
"p": "3-42",
"note": ""
},
{
"q": "Given a pressure of 175 pounds per square inch, a 2-inch nominal size cast iron double disc flanged gate valve has a laying length of ___________ inches.",
"o": [
"7",
"7 ¼",
"7 ½",
"8"
],
"a": 1,
"p": "4-100",
"note": ""
},
{
"q": "A piping system is colored yellow or orange to indicate its contents are classified ___________ materials.",
"o": [
"Extra valuable",
"Dangerous",
"Safe",
"Protective"
],
"a": 1,
"p": "5-22",
"note": ""
},
{
"q": "A 7-foot diameter water tank is 12 feet high. The tank will hold ___________ gallons of water when full.",
"o": [
"Less than 3,000",
"Between 3,000 and 3,200",
"Between 3,200 and 3,400",
"More than 3,400"
],
"a": 3,
"p": "5-26, 5-51",
"note": "3.14 × 3.5 × 3.5 × 12 × 7.48 = 3,452.6 gal. Or use the table on p. 5-51."
},
{
"q": "Raymond is installing Schedule 80 polyvinyl chloride pipe. The pipe will be carrying water at a temperature of 140°F. The 2-inch pipe will require support every ___________ feet.",
"o": [
"3.5",
"3.7",
"4.2",
"4.5"
],
"a": 3,
"p": "3-35",
"note": ""
},
{
"q": "The tank is 7 feet long and 12 feet in diameter. The tank holds ___________ gallons.",
"o": [
"5,922",
"6,768",
"5,687",
"9,306"
],
"a": 0,
"p": "5-27, 5-51",
"note": "3.14 × 6 × 6 × 7 × 7.48 = 5,918.7 gal (closest answer is 5,922). Or use the table on p. 5-51."
},
{
"q": "The temperature of the wrought iron pipe at installation was 80°F. The pipe was filled with a liquid with a temperature of 300°F. The pipe is 250 feet long. The expansion of the pipe after the liquid is turned on is ___________ inches.",
"o": [
"1.572",
"6.202",
"4.465",
"4.63"
],
"a": 3,
"p": "5-25",
"note": "Table values: 80°F = 0.629, 300°F = 2.481. 2.481 − 0.629 = 1.852. 1.852 ÷ 100 × 250 = 4.63 in."
},
{
"q": "___________ are the only current methods for joining polyethylene pipe.",
"o": [
"Gorilla glue 1M and polyethylene cleaner",
"Plastic fittings and stainless steel clamps",
"Pressed bonding and impact clamps",
"Compression fittings and stainless steel screw clamps"
],
"a": 1,
"p": "3-28",
"note": ""
},
{
"q": "The laying length for a 2-inch cast iron flanged wedge gate valve at 175 psi is ___________ inches.",
"o": [
"6",
"7",
"7 ¼",
"8"
],
"a": 2,
"p": "4-99",
"note": ""
},
{
"q": "Oxygen piping should be identified with the color ___________.",
"o": [
"Purple",
"Chartreuse",
"Green",
"Yellow"
],
"a": 3,
"p": "5-24",
"note": ""
},
{
"q": "A cylindrical tank 20 feet in diameter and 13 feet long can hold ___________ U.S. gallons.",
"o": [
"10,529",
"5,758",
"7,521",
"30,550"
],
"a": 3,
"p": "5-28, 5-51",
"note": "3.14 × 10 × 10 × 13 × 7.48 = 30,533 gal. Or use the table on p. 5-51."
},
{
"q": "The laying length of a 2-inch cast iron flanged gate valve with a pressure of 175 psi is ___________ inches.",
"o": [
"7",
"7 ¼",
"8",
"9"
],
"a": 1,
"p": "4-99",
"note": ""
},
{
"q": "Polyethylene pipe is joined by means of ___________.",
"o": [
"Adhesives and plastic fittings",
"Friction rings, plastic fittings and stainless steel clamps",
"Plastic fittings and stainless steel clamps",
"Adhesives, plastic fittings and corrosion resistant clamps"
],
"a": 2,
"p": "3-28",
"note": ""
},
{
"q": "At 120°F, stainless steel (316), has a ___________ chemical resistance to ammonium chloride.",
"o": [
"High",
"Low",
"Satisfactory",
"Unsatisfactory"
],
"a": 2,
"p": "3-42",
"note": ""
},
{
"q": "Water piped through a Type L copper pipe with a 1 ½-inch nominal diameter weighs ___________ pounds per lineal foot (of piping).",
"o": [
"1.3419",
".7731",
".5450",
".3794"
],
"a": 1,
"p": "5-11",
"note": ""
},
{
"q": "A 620-foot wrought iron pipe was installed during 80-degree weather. The computed expansion of the line when 360-degree steam is turned on in the line is ___________ inches.",
"o": [
"14.81",
"13.77",
"11.93",
"10.16"
],
"a": 0,
"p": "5-25",
"note": ""
},
{
"q": "At 72°F, \"Type II\" polyvinyl chloride has a ___________ chemical resistance to hydrochloric acid.",
"o": [
"High",
"Low",
"Satisfactory",
"Unsatisfactory"
],
"a": 2,
"p": "3-41",
"note": ""
},
{
"q": "Given an absolute pressure in pounds per square inch of 0.2562 and a vacuum of 29.40 expressed in inches of mercury, the temperature of saturated steam will be ___________°F.",
"o": [
"60",
"80",
"100",
"101.83"
],
"a": 0,
"p": "5-5",
"note": ""
},
{
"q": "Piping systems that transport oxygen are ___________ in color.",
"o": [
"Yellow",
"Green",
"White",
"Red"
],
"a": 0,
"p": "5-24",
"note": ""
},
{
"q": "A 580-foot copper pipe was installed during 40-degree weather. The computed expansion of the line when 220-degree steam is turned on in the line is ___________ inches.",
"o": [
"14.81",
"13.77",
"11.93",
"10.16"
],
"a": 2,
"p": "5-25",
"note": "Table values: 40°F = 0.444, 220°F = 2.501. (2.501 − 0.444) ÷ 100 × 580 = 11.93 in."
},
{
"q": "Willy has 250 feet of steel pipe passing through a room that has a temperature of 80°F. The pipe will carry hot liquid at a temperature of 300 degrees F. Carrying the liquid the expansion of the pipe will be ___________ inches.",
"o": [
"4.53",
"4.73",
"4.43",
"4.63"
],
"a": 2,
"p": "5-25",
"note": "Table values: 80°F = 0.601, 300°F = 2.376. (2.376 − 0.601) ÷ 100 × 250 = 4.43 in."
},
{
"q": "A flange used to seal off the end of a pipe is a/an ___________ flange.",
"o": [
"Cap",
"Blind",
"Block",
"Braze"
],
"a": 1,
"p": "5-87",
"note": ""
},
{
"q": "Dangerous piping should be identified with ___________.",
"o": [
"Red with white lettering",
"Yellow marking with red lettering",
"Orange with black lettering",
"Bright blue with white lettering"
],
"a": 2,
"p": "5-22",
"note": ""
},
{
"q": "The travel is 11.31 feet. There will be a 45-degree angle. The offset distance is ___________.",
"o": [
"8",
"4.68",
"9.24",
"3.31"
],
"a": 0,
"p": "4-2",
"note": "At 45°: Offset × 1.414 = Travel, so Offset = Travel ÷ 1.414 = 11.31 ÷ 1.414 = 7.9986 ≈ 8."
},
{
"q": "Wastewater piping is identified by the color ___________.",
"o": [
"Purple",
"Blue",
"Red",
"Green"
],
"a": 3,
"p": "5-24",
"note": ""
},
{
"q": "___________ is suitable for use with hydrochloric acid piping.",
"o": [
"Cast iron",
"Aluminum",
"Stainless steel",
"Type 2 PVC"
],
"a": 3,
"p": "3-41, 3-42",
"note": ""
},
{
"q": "Storage space requires a tank be 10 feet in diameter and contain at least 8,225 gallons. The minimum length of the tank will be ___________ feet.",
"o": [
"3 ½",
"7",
"14",
"28"
],
"a": 2,
"p": "5-27",
"note": ""
},
{
"q": "The total weight of one foot of 1 ½-inch Type \"L\" copper pipe filled with water is ___________ pounds.",
"o": [
"1.14",
".7731",
"1.913",
"2.133"
],
"a": 2,
"p": "5-11, 5-14",
"note": ""
}
]
},
{
"id": "energy-systems-smacna",
"title": "SMACNA Energy Systems Analysis & Management, 2nd Ed.",
"refLabel": "Manual page",
"questions": [
{
"q": "The usual temperature-rise ratings for dry-type transformers are ___________.",
"o": [
"80°F (176°C), 115°F (239°C) and 150°F (302°C)",
"150°, 115°, 80°",
"176°F (80°C), 239°F (115°C) and 302°F (150°C)",
"170°, 240°, 302°"
],
"a": 2,
"p": "4.10 (Sec. 4.3.2)",
"note": ""
},
{
"q": "The theoretical maximum effectiveness of the counter-flow device (air-to-air) is ___________ percent.",
"o": [
"98",
"99",
"95",
"100"
],
"a": 3,
"p": "11.4 (Sec. 11.5.3)",
"note": ""
},
{
"q": "The efficiency of most dry-type transformers ranges from ___________ percent efficient.",
"o": [
"92 to 97",
"93 to 98",
"90 to 93",
"91 to 94"
],
"a": 1,
"p": "4.10 (Sec. 4.3.2)",
"note": ""
},
{
"q": "The transfer of __________ is associated directly with the addition (evaporation) or removal (condensation) of water vapor from moist heat.",
"o": [
"Sensible heat",
"Latent heat",
"Total heat",
"Enthalpy"
],
"a": 1,
"p": "11.22 (Sec. 11.9)",
"note": ""
},
{
"q": "In general, 80% of occupants will find the environment acceptable if ___________.",
"o": [
"DB should be between 68° and 77°F when warm outside, DB should be between 75° and 82°F when cool outside, RH should be between 30% and 60%, and air motion should be not exceed 40 fpm.",
"DB should be between 73° and 77°F when warm outside, DB should be between 75° and 82°F when cool outside, RH should be between 60 and 78%, and air motion should be between 10 to 45 fpm.",
"DB should be between 77° and 85°F, RH should be between 75 and 35%, and air motion should be between 5 to 10 fpm.",
"WB should be between 73° and 77°F, DB should be between 60 and 75%, and air motion should be under 10 fpm."
],
"a": 0,
"p": "1.4 (Sec. 1.3)",
"note": ""
},
{
"q": "Adjusting the thermostat control points up or down to suit space needs during sleeping hours or when buildings are unoccupied can reduce heating and cooling ___________.",
"o": [
"10% in homes and 60% in commercial buildings",
"16% in homes and 30% in commercial buildings",
"2% in homes and 5% in commercial buildings",
"75% in both homes and commercial buildings"
],
"a": 1,
"p": "1.4 (Sec. 1.4)",
"note": ""
},
{
"q": "The two air system categories are ___________.",
"o": [
"Multi-path and amorphous",
"Parallel and series",
"Single-path and dual path",
"Passive and active"
],
"a": 2,
"p": "2.1 (Sec. 2.1)",
"note": ""
},
{
"q": "VAV stands for ___________.",
"o": [
"Variable air volume",
"Very active valve",
"Vapor active vane",
"Vacuum air valve"
],
"a": 0,
"p": "2.4 (Sec. 2.5.3)",
"note": ""
},
{
"q": "Which of the following procedures reduces the system operating costs for summer and intermediate weather appreciably?",
"o": [
"Dual duct systems (high velocity)",
"Variable volume reheat systems",
"Dual duct systems (low velocity)",
"Dual duct variable air volume systems"
],
"a": 1,
"p": "2.6 (Sec. 2.5.4)",
"note": ""
},
{
"q": "In commercial buildings about ___________ percent of all electrical energy generated is used for lighting.",
"o": [
"10",
"15",
"20",
"30"
],
"a": 3,
"p": "4.1 (Sec. 4.1.1)",
"note": ""
},
{
"q": "According to General Services Administration (GSA), ___________ footcandles are mandated for work areas.",
"o": [
"20",
"30",
"40",
"50"
],
"a": 1,
"p": "4.1 (Sec. 4.1.2)",
"note": ""
},
{
"q": "The suggested lighting power density level for courtrooms is __________ inches.",
"o": [
"0.72",
"1.24",
"1.72",
"1.81"
],
"a": 2,
"p": "4.2 (Table 4-1, Lighting Power Density Levels)",
"note": ""
},
{
"q": "A low power factor has the tendency for ___________.",
"o": [
"Increase in the losses in electrical distribution and utilization equipment such as wiring, motors, and transformers, and reduces the load handling capability and voltage regulation of the building electrical system.",
"Decrease in the losses in electrical distribution and utilization equipment such as wiring, motors, and transformers, and reduces the load handling capability and voltage regulation of the building electrical system.",
"Decrease in the losses in electrical distribution and utilization equipment such as wiring, motors, and transformers, and increases the load handling capability and voltage regulation of the building electrical system",
"Increase in the losses in electrical distribution and utilization equipment such as wiring, motors, and transformers, and increases the load handling capability and voltage regulation of the building electrical system."
],
"a": 0,
"p": "4.8 (Sec. 4.2.4)",
"note": ""
},
{
"q": "Approximately ___________ percent of annual energy is consumed in heating domestic hot water in commercial buildings.",
"o": [
"1",
"4",
"10",
"20"
],
"a": 1,
"p": "3.1 (Sec. 3.1)",
"note": ""
},
{
"q": "Hot water storage tanks should be covered with a minimum thickness of ___________ inch(es) of insulation.",
"o": [
"1",
"3",
"5",
"5"
],
"a": 1,
"p": "3.3 (Sec. 3.4)",
"note": ""
},
{
"q": "One-watt equals ___________ Btuhs.",
"o": [
".0134",
"3.412",
"13.4",
"26.78"
],
"a": 1,
"p": "18.1 (Sec. 18.1.2)",
"note": ""
},
{
"q": "The chemical compound and name for the replacement of R-22 in commercial, residential AC, and commercial refrigeration is ___________.",
"o": [
"HFC, R-404a",
"HCFC, R-123",
"HFC, R-407c",
"CFC, R-134a"
],
"a": 2,
"p": "10.3 (Table 10-2, Common Refrigerants Used Today)",
"note": ""
},
{
"q": "The Capital Recovery Factor (CRF) is ___________.",
"o": [
"Energy savings/cost of retrofit work",
"Energy savings/Number of years depreciated",
"Cost of retro fit work x energy savings/number of years depreciated",
"Cost to date/cost to complete"
],
"a": 0,
"p": "8.7 (Sec. 8.2.1, Eq. 8-4)",
"note": ""
},
{
"q": "Air at 96°F and 48% RH enters cooling coil at an air flow rate of 10,000 cfm. If the air is cooled to a condition of 75°F DB and 50% RH, the cooling load would be ___________ BTU or ___________ tons of refrigeration.",
"o": [
"598,500, 49.9",
"12,532, 1.04",
"325,544, 27.13",
"754,388, 62.87"
],
"a": 0,
"p": "18.19 (Sec. 8.4.4, Eq. 18-8) and 18.10 (Fig. 18-8)",
"note": "On the psychrometric chart, the entering air (point A) has about 41.6 Btu/lb of dry air and the leaving air (point B) about 28.3 Btu/lb, so Δh = 41.6 − 28.3 = 13.3. Q = 4.5 × cfm × Δh = 4.5 × 10,000 × 13.3 = 598,500 Btuh. Tons = 598,500 ÷ 12,000 = 49.9."
}
]
},
{
"id": "refrigeration-ac-tech-10",
"title": "Refrigeration & Air Conditioning Technology, 10th Ed.",
"refLabel": "Textbook page",
"questions": [
{
"q": "The symptoms of an inefficient condenser are all of the following except_______________.",
"o": [
"low head pressure",
"high head pressure",
"high compression ratio",
"normal to high condenser subcooling"
],
"a": 0,
"p": "764",
"note": ""
},
{
"q": "High efficiency forced or induced draft cooling towers will cool the condenser water to a point __________.",
"o": [
"within 7 degrees of the prevailing dry bulb temperature",
"10 degrees below boiling",
"10 degrees above boiling",
"within 7 degrees of the prevailing wet bulb temperature"
],
"a": 3,
"p": "519",
"note": ""
},
{
"q": "An advantage of a belt drive system is ____________.",
"o": [
"reliability",
"efficiency",
"versatility",
"compact size"
],
"a": 2,
"p": "448",
"note": ""
},
{
"q": "When testing a system for leaks, use an electronic leak detector for a minimum of ____ minutes or until a leak is sensed.",
"o": [
"5",
"10",
"15",
"20"
],
"a": 1,
"p": "182",
"note": ""
},
{
"q": "The superheat setting comfort cooling is _______ °F.",
"o": [
"10 to 16",
"approximately 8 to 11",
"12",
"approximately 12 to 15"
],
"a": 0,
"p": "580",
"note": ""
},
{
"q": "A(n) _____________ meters the refrigerant to the evaporator by using a thermal sensing element to monitor the superheat.",
"o": [
"automatic expansion valve",
"fixed bore valve",
"thermostatic expansion valve",
"capillary piston valve"
],
"a": 2,
"p": "580",
"note": ""
},
{
"q": "In a chilled water system, the colder the water, the ___________ the terminal equipment can be.",
"o": [
"smaller",
"larger",
"more accessible",
"lower maintenance"
],
"a": 0,
"p": "1447",
"note": ""
},
{
"q": "In an air conditioning system, the component that rejects the heat from the system is the _____________.",
"o": [
"thermal expansion valve",
"condenser",
"compressor",
"discharge line"
],
"a": 1,
"p": "1068",
"note": ""
},
{
"q": "A motor operating where water may fall on the motor should be a(n) __________ motor.",
"o": [
"enclosed",
"open",
"explosion-proof",
"drip proof"
],
"a": 3,
"p": "443",
"note": ""
},
{
"q": "Condensing temperatures can be reduced by _________________.",
"o": [
"increasing the refrigerant pressure",
"decreasing the refrigerant pressure",
"increasing the condenser surface area",
"increasing the ambient air temperature"
],
"a": 2,
"p": "526",
"note": ""
},
{
"q": "Leaks that can be tested when the system is off are _________ leaks.",
"o": [
"standing",
"pressure",
"temperature",
"vibration"
],
"a": 0,
"p": "181",
"note": ""
},
{
"q": "Which of the following is not a reason to use low voltage?",
"o": [
"economy",
"safety",
"precision",
"reliability"
],
"a": 3,
"p": "329",
"note": ""
},
{
"q": "A compressor is considered a vapor pump because ______% vapor refrigerant enters and leaves the compressor.",
"o": [
"100",
"99",
"98",
"95"
],
"a": 0,
"p": "49",
"note": ""
},
{
"q": "Resistance to air flow is called ________________.",
"o": [
"air resistance",
"friction loss",
"negative flow",
"pressure loss"
],
"a": 1,
"p": "1108",
"note": ""
},
{
"q": "Use thermometers according to _______________.",
"o": [
"minimum industry standards",
"common sense",
"manufacturer's instructions",
"all of the above"
],
"a": 2,
"p": "121",
"note": ""
},
{
"q": "_________ starting torque motors are less expensive and more reliable.",
"o": [
"Low",
"High",
"Mid-range",
"Hard"
],
"a": 0,
"p": "1070",
"note": ""
},
{
"q": "When testing for leaks, test pressure should be __________.",
"o": [
"150 psig",
"125 psig or the leak test pressure specified by local code",
"130 psig",
"None of the above"
],
"a": 3,
"p": "184",
"note": ""
},
{
"q": "The types of cooling towers are all of the following except __________.",
"o": [
"natural draft",
"forced draft",
"super draft",
"evaporative"
],
"a": 2,
"p": "520",
"note": ""
},
{
"q": "A controller producing a modulated control signal is a/an __________ controller.",
"o": [
"Two-Position",
"On-Off",
"Proportional",
"Pneumatic"
],
"a": 2,
"p": "381",
"note": ""
},
{
"q": "__________ can replace R-22.",
"o": [
"R-417A",
"R-422A",
"R-422C",
"R507"
],
"a": 0,
"p": "58",
"note": ""
},
{
"q": "Refrigerant 134A having a 158.5 psig has a temperature of __________ °F.",
"o": [
"85",
"95",
"105",
"115"
],
"a": 3,
"p": "46",
"note": ""
},
{
"q": "The pressure of the liquid/vapor mixture is called the _____________.",
"o": [
"liquid pressure vapor",
"vapor pressure",
"saturation temperature",
"saturation pressure"
],
"a": 3,
"p": "47",
"note": ""
},
{
"q": "The heat transfer surface that absorbs heat into the system is called the ___________.",
"o": [
"evaporator",
"condenser",
"cooling coil",
"thermal expansion valve"
],
"a": 0,
"p": "47",
"note": ""
},
{
"q": "A ________ suction line indicates the unit has enough charge.",
"o": [
"high pressure",
"low pressure",
"hot",
"cold"
],
"a": 3,
"p": "1224",
"note": ""
},
{
"q": "High efficiency systems often have ________ evaporators.",
"o": [
"oversized",
"undersized",
"high pressure",
"low pressure"
],
"a": 0,
"p": "1220",
"note": ""
},
{
"q": "When adjusting the TXV, the superheat spring adjustment should be turned counterclockwise _____ turn at a time.",
"o": [
"1/8",
"1/4",
"1/2",
"3/4"
],
"a": 2,
"p": "580",
"note": ""
},
{
"q": "ACR tubing is sized by its ________.",
"o": [
"O.D.",
"I.D.",
"radius",
"cross sectional area"
],
"a": 0,
"p": "148",
"note": ""
},
{
"q": "Three phase motors normally have ______ motor terminals.",
"o": [
"2",
"3",
"4",
"6"
],
"a": 1,
"p": "422",
"note": ""
},
{
"q": "______________ is not a type of bearing used in HVAC equipment.",
"o": [
"compound",
"sleeve",
"ball",
"roller"
],
"a": 0,
"p": "444",
"note": ""
},
{
"q": "The most popular method for determining heat gain is the Manual ____.",
"o": [
"J",
"K",
"L",
"M"
],
"a": 0,
"p": "1246",
"note": ""
},
{
"q": "The relationship between the medium giving up the heat and the heat exchange surface is the ________.",
"o": [
"heat ratio",
"pressure gradient",
"film factor",
"heat factor"
],
"a": 2,
"p": "490",
"note": ""
},
{
"q": "Which of the following is not a condenser style?",
"o": [
"double tube",
"single tube",
"shell and coil",
"shell and tube"
],
"a": 1,
"p": "510",
"note": ""
},
{
"q": "The refrigerant in an air-cooled condenser will condense at _____ °F higher than the air passing over it.",
"o": [
"20",
"30",
"40",
"50"
],
"a": 1,
"p": "525",
"note": ""
},
{
"q": "A common condenser set up for 134a may call for the fan to cut off when the head pressure falls to _____ psig and restart when the head pressure reaches_____ psig.",
"o": [
"130:150",
"145:155",
"135:140",
"135:190"
],
"a": 3,
"p": "530",
"note": ""
},
{
"q": "A two-valve gauge manifold set up has all of the following ports except ___________.",
"o": [
"high pressure",
"low pressure",
"bleeder",
"center"
],
"a": 2,
"p": "117",
"note": ""
},
{
"q": "Removing air and water vapor from a system is called ______________.",
"o": [
"evacuation",
"degassing",
"dehydration",
"capturing"
],
"a": 0,
"p": "192",
"note": ""
},
{
"q": "Symptoms of a shortage of refrigerant, include all of the following except __________.",
"o": [
"a starved evaporator",
"low superheat",
"low capacity",
"high superheat"
],
"a": 1,
"p": "760",
"note": ""
},
{
"q": "All of the following are motor mounting styles except __________.",
"o": [
"cradle",
"rigid base",
"end",
"semi rigid"
],
"a": 3,
"p": "447",
"note": ""
},
{
"q": "The recommended superheat setting for low temperature evaporators is ____ °F.",
"o": [
"5 to 8",
"6 to 9",
"2 to 5",
"12 to 15"
],
"a": 2,
"p": "580",
"note": ""
},
{
"q": "The __________________ of the thermal expansion valve fastens the valve to the refrigerant piping.",
"o": [
"valve body",
"diaphragm",
"seat",
"spring"
],
"a": 0,
"p": "581",
"note": ""
},
{
"q": "Encapsulation and electroporation are methods of controlling ____________.",
"o": [
"particles",
"scale",
"bacteria",
"corrosion"
],
"a": 2,
"p": "1516",
"note": ""
},
{
"q": "Halide leak detectors are capable of detecting a leak as small as about __________ per year.",
"o": [
"1 pint",
"1 gallon",
"1 micron",
"1 ounce"
],
"a": 3,
"p": "187",
"note": ""
},
{
"q": "A fan that is desirable for moving air through a duct system is a ______________.",
"o": [
"squirrel cage",
"forward curved centrifugal",
"blower wheel",
"all of the above"
],
"a": 3,
"p": "1083",
"note": ""
},
{
"q": "The difference in the suction pressure and the oil pump outlet pressure is the __________.",
"o": [
"gross oil pressure",
"net oil pressure",
"basic oil pressure",
"oil pressure"
],
"a": 1,
"p": "347",
"note": ""
},
{
"q": "When a change of state is occurring, the refrigerant is said to be __________.",
"o": [
"saturated",
"unstable",
"stable",
"balanced"
],
"a": 0,
"p": "47",
"note": ""
},
{
"q": "Flooded chillers introduce refrigerant at the __________ of the chiller barrel.",
"o": [
"top",
"bottom",
"mid point",
"top third"
],
"a": 1,
"p": "1457",
"note": ""
},
{
"q": "R-22 at 80°F will exert a gauge pressure of __________.",
"o": [
"89",
"86.8",
"143.6",
"174.5"
],
"a": 2,
"p": "46",
"note": ""
},
{
"q": "A/an ______________ is not one of the four components of the refrigeration cycle.",
"o": [
"condenser",
"evaporator",
"compressor",
"heat pump"
],
"a": 3,
"p": "47",
"note": ""
},
{
"q": "The temperature drop across an evaporator coil is about ____ degrees when it is operating in typical conditions.",
"o": [
"10",
"20",
"30",
"40"
],
"a": 1,
"p": "1222",
"note": ""
},
{
"q": "Saturated refrigerant-407C having a 125 psig, will have a gas temperature of ______°F.",
"o": [
"70",
"80",
"90",
"100"
],
"a": 3,
"p": "46",
"note": ""
},
{
"q": "The friction loss is .25 inches of water per 100 feet. The velocity is 3,200 feet per minute. The cubic feet of air per minute is _________.",
"o": [
"30,000",
"32,000",
"35,000",
"40,000"
],
"a": 1,
"p": "1114",
"note": ""
},
{
"q": "Comfort involves all of the following except ___________.",
"o": [
"humidity",
"temperature",
"air movement",
"heat index"
],
"a": 3,
"p": "1030",
"note": ""
},
{
"q": "__________ is/are not one of the practical methods to maintain the correct workable head pressure.",
"o": [
"Relays",
"Dampers",
"Fan cycling",
"Condenser flooding"
],
"a": 0,
"p": "529",
"note": ""
},
{
"q": "Air cooled condenser dampers or shutters can be placed at the condenser ______________.",
"o": [
"inlet or outlet",
"outlet only",
"inlet only",
"bottom"
],
"a": 0,
"p": "532",
"note": ""
},
{
"q": "A substance that can be changed readily to a vapor by boiling it and changed back to a liquid by condensing it without altering its characteristics is a ______________.",
"o": [
"flexible compound",
"temperature dependent on vapor/liquid",
"stabilizer",
"refrigerant"
],
"a": 3,
"p": "45",
"note": ""
},
{
"q": "__________ is the volume occupied by one pound of a fluid.",
"o": [
"Relative Humidity",
"Humidity ratio",
"Vapor pressure",
"Specific volume"
],
"a": 3,
"p": "1655",
"note": ""
},
{
"q": "The net refrigeration effect (NRE) is expressed in _______________.",
"o": [
"Btu/lb",
"Btu/sq ft",
"Btu/sq in",
"Btu/cu ft"
],
"a": 0,
"p": "67",
"note": ""
},
{
"q": "The condenser performs 3 main functions. Which of the following is not one?",
"o": [
"condensing vapors to fluids",
"subcooling the liquid",
"converting fluids to vapors",
"desuperheating the vapors"
],
"a": 2,
"p": "509",
"note": ""
},
{
"q": "A ______ °F temperature difference between from the inside to the outside of the duct is considered the maximum.",
"o": [
"5",
"10",
"15",
"20"
],
"a": 2,
"p": "1105",
"note": ""
},
{
"q": "ASHRAE Standard _____ prescribes ventilation and other measures to ensure air quality.",
"o": [
"102",
"305",
"22",
"62"
],
"a": 3,
"p": "1012",
"note": ""
},
{
"q": "The centrifugal compressor has all of the following except ____________.",
"o": [
"magnetic bearings",
"variable speeds",
"analog electronic technology",
"high efficiency"
],
"a": 2,
"p": "571",
"note": ""
},
{
"q": "The latent heat is heat energy absorbed or rejected when a substance is changing state and there is no change in _____________.",
"o": [
"temperature",
"humidity",
"enthalpy",
"atmospheric pressure"
],
"a": 0,
"p": "22 and 1637",
"note": ""
},
{
"q": "The amount of heat required to melt one ton of ice in 24-hour period is known as __________.",
"o": [
"1 ton of refrigeration",
"1 ton of heating",
"2000 lb equivalent refrigeration",
"None of the above"
],
"a": 0,
"p": "42",
"note": ""
},
{
"q": "Absorption chillers must be observed for proper operation more regularly than compression cycle chillers because ______________.",
"o": [
"the higher heat of condensation",
"the lower sensible heat created",
"they can be more intricate",
"the higher heat of dilution"
],
"a": 2,
"p": "1538",
"note": ""
},
{
"q": "A motor starter differs from a contactor because ___________.",
"o": [
"a motor starter does not have motor overload protection built in",
"a contactor has overload protection built in",
"a motor starter has motor overload protection built in",
"None of the above"
],
"a": 2,
"p": "458",
"note": ""
},
{
"q": "Inrush current for a motor can be as much as ____ times the full load current.",
"o": [
"2",
"3",
"4",
"5"
],
"a": 3,
"p": "1485",
"note": ""
},
{
"q": "Transistors are made up of _____pieces of semiconductor material sandwiched together.",
"o": [
"2",
"3",
"4",
"5"
],
"a": 1,
"p": "309",
"note": ""
},
{
"q": "Specific Gravity is a unitless number that relates the density of a substance in relation to __________.",
"o": [
"air",
"water",
"hydrogen",
"R12 refrigerant"
],
"a": 1,
"p": "31",
"note": ""
},
{
"q": "The volume of gas being inversely related to its pressure provided the temperature remains constant is ____________.",
"o": [
"the Venturi Principle",
"Boyle's law",
"the Faraday effect",
"None of the above"
],
"a": 1,
"p": "33",
"note": ""
},
{
"q": "The heat content of natural gas is about _________ BTUs per cubic foot.",
"o": [
"1000",
"100",
"10",
"1"
],
"a": 0,
"p": "37",
"note": ""
},
{
"q": "Water boils at 212°F at _______ absolute pressure psi.",
"o": [
"9.3",
"10.5",
"14.7",
"21.2"
],
"a": 2,
"p": "44",
"note": ""
},
{
"q": "Which is not a function of the evaporator?",
"o": [
"Absorbs heat from the medium being cooled",
"Allows the heat to boil off the liquid refrigerant in its tubing bundle",
"Allows the heat to superheat the refrigerant vapor in its tubing bundle",
"Prevents the heat to superheat the refrigerant vapor in its tubing bundle"
],
"a": 3,
"p": "49",
"note": ""
},
{
"q": "The __________ compressor is the most commonly used compressor in newly manufactured residential and light commercial air conditioning equipment.",
"o": [
"scroll",
"centrifugal",
"kinetic displacement",
"screw"
],
"a": 0,
"p": "50",
"note": ""
},
{
"q": "The hot gas line is referred to as the ______________.",
"o": [
"pressure line",
"hot vapor line",
"discharge line",
"all of the above"
],
"a": 2,
"p": "52",
"note": ""
},
{
"q": "Condensers are designed to ______________________.",
"o": [
"superheat, condense, and subcool refrigerant",
"subcool refrigerant, condense, and superheat refrigerant",
"desuperheat, condense, and subcool refrigerant",
"desuperheat, condense, and subsuperheat refrigerant"
],
"a": 2,
"p": "53",
"note": ""
},
{
"q": "A typical household air-conditioning and refrigeration systems hold only a few _________ of refrigerant.",
"o": [
"pounds",
"gallons",
"cubic inches",
"ounces"
],
"a": 3,
"p": "59",
"note": ""
},
{
"q": "R-407A should be in a(n) ___________ cylinder.",
"o": [
"bright green",
"coral red",
"purple",
"orange"
],
"a": 0,
"p": "61",
"note": ""
},
{
"q": "Brazing requires __________________.",
"o": [
"lower heat than soldering",
"higher heat than soldering",
"5 to 15% silver alloys",
"None of the above"
],
"a": 1,
"p": "154",
"note": ""
},
{
"q": "The pumps that produce the lowest vacuum are ___________.",
"o": [
"three stage rotary",
"two stage in line",
"two stage rotary",
"one stage in line"
],
"a": 2,
"p": "197",
"note": ""
},
{
"q": "HFC refrigerants contain no ___________.",
"o": [
"hydrogen",
"fluorine",
"carbon",
"chlorine"
],
"a": 3,
"p": "220",
"note": ""
},
{
"q": "Refrigerants in the A3 safety group are ___________.",
"o": [
"highly toxic",
"highly flammable",
"ozone depleting",
"unnatural"
],
"a": 1,
"p": "222-223",
"note": ""
},
{
"q": "A molecule of HCFC-123 has ______ carbon atoms.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"p": "228",
"note": ""
},
{
"q": "When the system is operating, refrigerant must be added to the __________ side of the system.",
"o": [
"low pressure",
"high pressure",
"upper",
"lower"
],
"a": 0,
"p": "256",
"note": ""
},
{
"q": "When a system is out of refrigerant, liquid refrigerant can be added to the _______ valve.",
"o": [
"POA",
"King",
"Queen",
"POV"
],
"a": 1,
"p": "257",
"note": ""
},
{
"q": "A technician is working on a system using R-404A. The condensing temperature is 104°F. The condenser outlet temperature is 90°F. The condenser subcooling is ___________.",
"o": [
"14°C",
"194°F",
"24°C",
"14°F"
],
"a": 3,
"p": "269",
"note": "Subcooling = condensing temperature − condenser outlet temperature = 104°F − 90°F = 14°F."
},
{
"q": "Transformers produce voltage in a secondary circuit through electromatic __________.",
"o": [
"Transference",
"Conduction",
"Resistance",
"Induction"
],
"a": 3,
"p": "295",
"note": ""
},
{
"q": "The _________ device is the most common device used to detect thermal change.",
"o": [
"Rod and tube",
"Bimetal",
"Thermostatic",
"Snap-disc"
],
"a": 1,
"p": "316",
"note": ""
},
{
"q": "The thermocouple uses ____________ principles.",
"o": [
"electrical",
"physical",
"temperature",
"expansion"
],
"a": 0,
"p": "321",
"note": ""
},
{
"q": "The three tube-within-a-tube condensers are referred to as _____________.",
"o": [
"tube, double tube, and tri-axial",
"tube, triple tube, and co-axial",
"tube, double tube, and co-axial",
"triple tube, double tube, and co-axial"
],
"a": 2,
"p": "510",
"note": ""
},
{
"q": "Variable speed fan motors can create more consistent operation of the ______________.",
"o": [
"TXV",
"evaporator",
"condenser",
"compressor"
],
"a": 0,
"p": "530-531",
"note": ""
},
{
"q": "Condenser flooding requires a large refrigerant charge and oversized ______________.",
"o": [
"evaporator",
"compressor",
"liquid receiver",
"vapor receiver"
],
"a": 2,
"p": "532",
"note": ""
},
{
"q": "The high side absolute pressure divided by the low side absolute pressure is the ______________.",
"o": [
"compressor differential ratio",
"TXV ratio",
"compressor ratio",
"absolute ratio"
],
"a": 2,
"p": "543",
"note": ""
},
{
"q": "A dirty evaporator will cause the ____________ pressure to drop.",
"o": [
"head",
"evaporator",
"compressor",
"suction"
],
"a": 3,
"p": "574",
"note": ""
},
{
"q": "The TXV maintains a constant ____________ in the evaporator.",
"o": [
"Subcooling",
"Superheat",
"Temperature",
"Pressure"
],
"a": 1,
"p": "580",
"note": ""
},
{
"q": "In air conditioning, an external equalizer is required when the pressure drop in the evaporator exceeds ________ psi.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 2,
"p": "592",
"note": ""
},
{
"q": "The AXV maintains a constant________ in the evaporator.",
"o": [
"subcooling",
"superheat",
"temperature",
"pressure"
],
"a": 3,
"p": "599",
"note": ""
},
{
"q": "The CPR valve is installed in the ____________ line.",
"o": [
"suction",
"liquid",
"pressure",
"hot gas"
],
"a": 0,
"p": "611",
"note": ""
},
{
"q": "The oil separator allows the _____ to return to the crankcase soon after it leaves the compressor.",
"o": [
"vapor",
"refrigerant",
"oil",
"water"
],
"a": 2,
"p": "613",
"note": ""
},
{
"q": "Smaller refrigeration systems rely on a _________ lubrication system.",
"o": [
"splash-type",
"pump",
"gravity",
"temperature gradient"
],
"a": 0,
"p": "616",
"note": ""
},
{
"q": "Net oil pressures usually range from _____ to _____ psi.",
"o": [
"20;40",
"40;60",
"60;80",
"80;100"
],
"a": 0,
"p": "626",
"note": ""
}
]
},
{
"id": "smacna-hvac-duct-4",
"title": "SMACNA HVAC Duct Construction Standards, Metal & Flexible, 4th Ed.",
"refLabel": "Standards page",
"questions": [
{
"q": "SMACNA suggests a 36\" duct be supported by vertical supports fabricated with 1\"x1\"x1/8\" angle at ______ foot intervals maximum.",
"o": [
"6",
"10",
"12",
"15"
],
"a": 2,
"p": "5.18, Figure 5-9 Supports From Wall (Note #1)",
"note": ""
},
{
"q": "A 24 inch by 16-inch rectangular duct with a 1 ½-inch flexible liner will have exterior dimensions of __________.",
"o": [
"24.5 inches by 16.5 inches",
"25.5 inches by 17.5 inches",
"26.5 inches by 18.5 inches",
"27 inches by 19 inches"
],
"a": 3,
"p": "7.14",
"note": "24 + 1.5 + 1.5 = 27. 16 + 1.5 + 1.5 = 19."
},
{
"q": "The minimum aluminum equivalent required to replace 22-gauge galvanized steel is __________.",
"o": [
".027",
".034",
".043",
".052"
],
"a": 2,
"p": "2.124, Table 2-50 Thickness Adjustments",
"note": ""
},
{
"q": "Metal nosing shall be used on upstream edges of liners at every transverse joint when velocities exceed __________ fpm.",
"o": [
"1,400",
"2,400",
"4,000",
"5,000"
],
"a": 2,
"p": "7.14",
"note": ""
},
{
"q": "Collars to which flexible duct is attached shall be a minimum of __________ inches in length.",
"o": [
"2",
"3",
"4",
"8"
],
"a": 0,
"p": "3.48",
"note": ""
},
{
"q": "Sleeves used for joining two sections of flexible duct shall be a minimum of __________ inches in length.",
"o": [
"2",
"4",
"5",
"3"
],
"a": 1,
"p": "3.48",
"note": ""
},
{
"q": "Metallic flexible duct shall be attached with __________.",
"o": [
"Less than three #8 sheet metal screws",
"Less than four # 8 sheet metal screws",
"At least five #8 sheet metal screws",
"At least three #8 sheet metal screws"
],
"a": 3,
"p": "3.48",
"note": ""
},
{
"q": "Flat oval duct construction shall be capable of with standing a pressure __________ percent greater than that of the assigned pressure class without structural failure or permanent deformation.",
"o": [
"50",
"45",
"40",
"60"
],
"a": 0,
"p": "3.27",
"note": ""
},
{
"q": "Duct joints are normally strong enough to permit maximum hanger spacing at __________ foot intervals.",
"o": [
"6 to 8",
"8 to 12",
"8 to 10",
"6 to 10"
],
"a": 2,
"p": "5.2",
"note": ""
},
{
"q": "Each layer of rectangular duct using flexible liner shall be attached with __________ coverage of adhesive at the liner contact surface area.",
"o": [
"70%",
"75%",
"80%",
"Adequate"
],
"a": 3,
"p": "7.14",
"note": ""
},
{
"q": "A joint running 90 degrees parallel or perpendicular to the airflow is a __________ joint.",
"o": [
"Transverse",
"Longitudinal",
"Vertical",
"Horizontal"
],
"a": 0,
"p": "2.112, Figure 2-9 Unreinforced Duct",
"note": ""
},
{
"q": "Air duct designed for a duct pressure class of ½-inch (w.g.) has an operating pressure up to __________ inch (w.g.).",
"o": [
"Up to ½",
"½ up to 1",
"1 up to 2",
"2 up to 3"
],
"a": 0,
"p": "1.18, Table 1-3 Static Pressure",
"note": ""
},
{
"q": "For a Type L-1, metal duct __________ seam, the pocket depth varies from 1/4 inch to 5/8 inch, depending on the gauge of metal and the roll form equipment.",
"o": [
"Grooved",
"Pittsburgh lock",
"Standing",
"Slide lock"
],
"a": 1,
"p": "2.10, Figure 2-2 Rectangular Duct/Longitudinal Seams",
"note": ""
},
{
"q": "The rectangular elbow is 40 inches. The radius centerline is __________ inch(es).",
"o": [
"40",
"54",
"60",
"72"
],
"a": 2,
"p": "4.3, Figure 4-2 Rectangular Elbows",
"note": "3 × 40 ÷ 2 = 60 inches."
},
{
"q": "When using a button punch snap lock for metal duct work, the seam may be used for __________ inch w.g. static or less.",
"o": [
"2",
"3",
"4",
"6"
],
"a": 2,
"p": "2.10, Figure 2-2 Rectangular Duct/Longitudinal Seams",
"note": ""
},
{
"q": "The T-1 flat drive is not suitable for use as reinforcement for 26 gage metal when the duct wall static pressure is __________ inch water gage.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 3,
"p": "2.110, Table 2-48 T-1 Flat Drive Accepted as Reinforcement",
"note": ""
},
{
"q": "Flexible liners for rectangular ducts must be installed with mechanical fastening devices that are as corrosion resistant as __________.",
"o": [
"Possible, without being cost prohibitive",
"Galvanized metal",
"G60 coated galvanized steel",
"Stainless steel"
],
"a": 2,
"p": "7.14",
"note": ""
},
{
"q": "The rectangular elbow is 54 inches. The centerline radius is __________ inches.",
"o": [
"40",
"54",
"60",
"81"
],
"a": 3,
"p": "2.3",
"note": "3 × 54 ÷ 2 = 81. (Or: 54 + 50% = 81.)"
},
{
"q": "For a metal duct Joint T-1, drive slip, use gauge not less than two gauges less than duct gauge, with __________ gauge minimum.",
"o": [
"16",
"20",
"22",
"24"
],
"a": 3,
"p": "2.6, Figure 2-1 Rectangular Duct/Transverse Joints",
"note": ""
},
{
"q": "For a Type L-1, metal duct Pittsburgh lock seam, the most common pocket sizes are __________.",
"o": [
"¼ inch to 5/8 inch",
"¼ inch to 3/8 inch",
"5/16 inch to 5/8 inch",
"5/16 inch to 3/8 inch"
],
"a": 0,
"p": "2.10, Figure 2-2 Rectangular Duct/Longitudinal Seams",
"note": ""
},
{
"q": "Type L-4 metal duct standing seams used on duct-interiors should be fastened together at the ends and at __________ inch intervals.",
"o": [
"5",
"6",
"7",
"8"
],
"a": 3,
"p": "2.10, Figure 2-2 Rectangular Duct/Longitudinal Seams",
"note": ""
},
{
"q": "When installing rectangular ducts using flexible liner, ducts with interior widths of __________ require mechanical fasteners in addition to adhesive.",
"o": [
"8 inches or more",
"8 inches or less",
"More than 8 inches",
"At least 8 inches"
],
"a": 2,
"p": "7.14",
"note": ""
},
{
"q": "The 4 x 8 sheets cost $6.50 per square foot to install. The material cost $3.00 per square foot. There are 8 sheets of 26 gage black iron to fabricate. The material cost is __________.",
"o": [
"Less than $700",
"Between $700 and $1,000",
"Between $1,000 and $1,300",
"More than $1,300"
],
"a": 1,
"p": "A.2",
"note": "8 sheets × 32 sq ft × $3.00 = $768."
},
{
"q": "Zinc coated steel costs $58 per 4 x 8 sheet. There are 14 sheets of 22 gage zinc coated steel to fabricate. The total weight of the coated steel is __________.",
"o": [
"Less than 700 pounds",
"Between 700 and 800 pounds",
"Between 800 and 900 pounds",
"More than 900 pounds"
],
"a": 0,
"p": "A.1",
"note": "14 sheets × 32 sq ft × 1.406 lb/sq ft = 629.8 pounds."
},
{
"q": "The pounds of steel required to construct the piping from elevation 24.2 to elevation 51.2 is __________. (Drawing: 30-inch diameter, 10 gage uncoated steel round duct, from EL 24.2 up to EL 51.2.)",
"o": [
"Less than 1,000",
"Between 1,000 and 1,200",
"Between 1,200 and 1,400",
"More than 1,400"
],
"a": 1,
"p": "A.2, A.10",
"note": "30 inches ÷ 12 = 2.5 feet. 3.14 × D × L × WPF = pounds: 3.14 × 2.5 × (51.2 − 24.2) × 5.625 = 1,192.2 pounds."
},
{
"q": "The equivalent aluminum to match galvanized steel 24 gage is __________.",
"o": [
".028",
".034",
".032",
".023"
],
"a": 1,
"p": "2.124, Table 2-50 Thickness Adjustments",
"note": ""
},
{
"q": "The maximum duct width for a T-1 flat drive 24 gage reinforcement with ½-inch water gage is __________ inches.",
"o": [
"10",
"18",
"20",
"14"
],
"a": 2,
"p": "2.110, Table 2-48 T-1 Flat Drive Accepted as Reinforcement",
"note": ""
},
{
"q": "The discharge position is identified by all except __________.",
"o": [
"CCWUBD",
"CCWTHD",
"CCWBGD",
"CCWBADD"
],
"a": 2,
"p": "A.18",
"note": ""
},
{
"q": "Slips and drives must not be less than __________ gage(s) lighter than the duct wall.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"p": "2.108",
"note": ""
},
{
"q": "The minimum gage for slips and drives is __________.",
"o": [
"20",
"22",
"24",
"26"
],
"a": 2,
"p": "2.108",
"note": ""
},
{
"q": "When installing rectangular ducts using flexible lining, which is not correct?",
"o": [
"The liner surface designated to be exposed shall face the air stream",
"The duct dimensions shall be decreased as necessary to compensate for liner thickness",
"Each layer of duct shall be attached with adequate coverage of adhesive at the liner contact surface area",
"Longitudinal joints in liners shall be coated with adhesive when velocities over 2,500 fpm are anticipated"
],
"a": 1,
"p": "7.14",
"note": ""
},
{
"q": "The minimum thickness of a 72\" access door is _______ gage.",
"o": [
"16",
"20",
"22",
"24"
],
"a": 1,
"p": "9.22, Table 9-2 Plenum and Casing Access Doors, 2 in. wg",
"note": ""
},
{
"q": "The duct is 32 inches. Using a Double \"S\" slip joint, the minimum gage allowed is __________.",
"o": [
"24",
"22",
"20",
"18"
],
"a": 1,
"p": "2.7, Figure 2-1 Rectangular Duct/Transverse Joints",
"note": ""
},
{
"q": "Tom is installing negative 10-inch water gage round duct. The longitudinal seam duct is 34 inches in diameter. The smallest angle he can use is __________.",
"o": [
"1\" x 1\"x 1/8\"",
"1 ¼\" x 1 ¼\" x 3/16\"",
"1 ½\" x 1 ½\" x 3/16\"",
"2\" x 2\" x 3/16\""
],
"a": 3,
"p": "3.6, Table 3-4 Companion Flange Joints Used as Reinforcement",
"note": ""
},
{
"q": "Given an operating pressure over one-half inch up to one-inch water gage, the duct pressure class is __________ inch water gage.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 0,
"p": "1.18, Table 1-3 Static Pressure",
"note": ""
},
{
"q": "The Pittsburgh seam is a Type L-__________ longitudinal seam used on rectangular ductwork.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 0,
"p": "2.10, Figure 2-2 Rectangular Duct/Longitudinal Seams",
"note": ""
},
{
"q": "The Type L-3 longitudinal duct seam refers to all of the following except __________.",
"o": [
"Pipe lock",
"Snap lock",
"Flat lock",
"Grooved seam"
],
"a": 1,
"p": "2.10, Figure 2-2 Rectangular Duct/Longitudinal Seams",
"note": ""
},
{
"q": "The flat drive slip T-1 is suitable for use as reinforcement for a __________.",
"o": [
"26 gage duct wall 20 inches wide, with a maximum reinforcement spacing of 12 feet and a 1-inch water gage static",
"26 gage duct wall 22 inches wide, with a maximum reinforcement spacing of 10 feet and a ½-inch water gage static",
"24 gage duct wall 22 inches wide with a 1-inch water gage static pressure",
"24 gage duct wall 20 inches wide with a ½-inch water gage static pressure"
],
"a": 3,
"p": "2.110, Table 2-48 T-1 Flat Drive Accepted as Reinforcement",
"note": ""
},
{
"q": "Screws can be spaced no more than __________ inches apart on duct access panels.",
"o": [
"12",
"10",
"8",
"6"
],
"a": 2,
"p": "7.2, Figure 7-2 Duct Access Doors and Panels",
"note": ""
},
{
"q": "The installation of dampers, turning vane assemblies or other devices placed inside lined ducts or fittings __________.",
"o": [
"Must not damage the liner or cause erosion of the liner",
"Must be accompanied by appropriate buildouts",
"Is strongly discouraged",
"Is prohibited as of January 1, 2006"
],
"a": 0,
"p": "7.14",
"note": ""
},
{
"q": "Unless otherwise specified, steel sheet and strip used for duct and connectors must be __________ coated galvanized steel of lock-forming grade conforming to ASTM A653 and A924 standards.",
"o": [
"G-22",
"G-24",
"G-55",
"G-60"
],
"a": 3,
"p": "1.2",
"note": ""
},
{
"q": "The Type L-2 longitudinal duct seam may be used for __________ inch water gage static or less.",
"o": [
"6",
"5",
"4",
"3"
],
"a": 2,
"p": "2.10, Figure 2-2 Rectangular Duct/Longitudinal Seams",
"note": ""
},
{
"q": "Fasten longitudinal standing seams on ducts at the ends and at __________ inch intervals.",
"o": [
"10",
"8",
"6",
"4"
],
"a": 1,
"p": "2.10, Figure 2-2 Rectangular Duct/Longitudinal Seams",
"note": ""
},
{
"q": "Duct access panels must be __________.",
"o": [
"At least equal to the duct gage",
"26 gage",
"24 gage",
"22 gage"
],
"a": 0,
"p": "7.2, Figure 7-2 Duct Access Doors and Panels",
"note": ""
},
{
"q": "Ducts with interior widths of __________ inches or less do not require mechanical fasteners in addition to adhesive.",
"o": [
"6",
"8",
"10",
"12"
],
"a": 1,
"p": "7.14",
"note": ""
},
{
"q": "A 48-inch width coil or sheet stock of manufacturers standard 10 gage uncoated steel weighs __________ pounds per square foot.",
"o": [
"2.500",
"3.125",
"4.375",
"5.625"
],
"a": 3,
"p": "A.2",
"note": ""
},
{
"q": "Four sheets of 36 inch by 120-inch 28 gage galvanized sheet metal weighs __________ pounds.",
"o": [
"93.72",
"76.4",
"105.7",
"1.884"
],
"a": 0,
"p": "A.1",
"note": "36 ÷ 12 = 3 feet and 120 ÷ 12 = 10 feet. Sheets × L × W × WPF = pounds: 4 × 10 × 3 × .781 = 93.72 pounds."
},
{
"q": "The 60 x 18-inch rectangular duct is paired at 5-foot spacing. The minimum size of the strap hangers is 1 inch by __________ gage.",
"o": [
"22",
"20",
"18",
"16"
],
"a": 1,
"p": "5.7, Table 5-1 Rectangular Duct Hangers Minimum Size",
"note": ""
},
{
"q": "The 12-inch round duct requires a __________-inch rod.",
"o": [
"¼",
"3/8",
"½",
"5/8"
],
"a": 0,
"p": "5.9, Table 5-2 Minimum Hanger Sizes for Round Duct",
"note": ""
},
{
"q": "The type lock used for straight duct and fittings is the __________.",
"o": [
"Pittsburgh lock",
"Button punch snap lock",
"L-4 Standing seam",
"Flat lock"
],
"a": 0,
"p": "2.10, Figure 2-2 Rectangular Duct/Longitudinal Seams",
"note": ""
},
{
"q": "Rectangular ducts with flexible liners with an interior width of 6 inches __________.",
"o": [
"Require mechanical fasteners in addition to adhesive",
"Do not Require mechanical fasteners in addition to adhesive",
"Shall be coated with adhesive when velocities are over 2,000 FPM",
"Shall have metal nosings used on the downstream edges of the liner"
],
"a": 1,
"p": "7.14",
"note": ""
},
{
"q": "Belt guards shall conform to the regulations of __________.",
"o": [
"The building official",
"DBPR",
"SMACNA",
"OSHA"
],
"a": 3,
"p": "A.19",
"note": ""
},
{
"q": "The drawing below is representative of a/an __________. (The drawing is in the original PDF and isn't shown here: it shows a rectangular duct with a branch connection.)",
"o": [
"Volume damper",
"Wye junction",
"Smoke damper",
"Standard junction"
],
"a": 1,
"p": "1.21, Figure 1-3M Symbols for HVAC Systems (SI)",
"note": ""
},
{
"q": "The operating pressure required for one-inch wg. is __________.",
"o": [
"Up to ½-inch wg.",
"Over ½-inch up to 1-inch wg.",
"Over 1-inch up to 2-inch wg.",
"Over 1-inch wg."
],
"a": 1,
"p": "1.18, Table 1-3 Static Pressure",
"note": ""
},
{
"q": "Reinforcement for flat sides of oval duct shall be __________.",
"o": [
"Aluminum .043 or greater",
"Galvanized 24 gage or better",
"Of a size equal to or greater and spaced at intervals specified for flat oval duct",
"Of the same size and spacing interval as specified for rectangular duct"
],
"a": 3,
"p": "3.27",
"note": ""
},
{
"q": "The maximum sag between flexible duct supports is __________ inch(es).",
"o": [
"½",
"1",
"2",
"2 ½"
],
"a": 2,
"p": "3.52, Figure 3-10 Flexible Duct Supports",
"note": ""
},
{
"q": "Class C used for transverse joints only is applicable for static pressure construction class up to __________ wg.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"p": "1.11, Table 1-1 Standard Duct Sealing Requirements",
"note": ""
},
{
"q": "The centerline radius for the centerline radius drawing is __________ inches. (Drawing: a 24 x 36 rectangular elbow showing its centerline radius.)",
"o": [
"24",
"36",
"48",
"60"
],
"a": 1,
"p": "4.3",
"note": ""
},
{
"q": "The Pittsburgh lock is good to __________ water gage.",
"o": [
"Plus 10",
"Minus 10",
"Plus or minus 8",
"Plus or minus 10"
],
"a": 3,
"p": "2.10",
"note": ""
},
{
"q": "A 28-inch 20 gage round spiral seam duct 100 feet long weighs __________ pounds.",
"o": [
"12.9",
"129",
"1,290",
"680"
],
"a": 2,
"p": "A.9",
"note": ""
},
{
"q": "A ¼-inch single hanger rod for rectangular duct should have a maximum allowable load of __________ pounds.",
"o": [
"80",
"120",
"160",
"270"
],
"a": 3,
"p": "5.7, Table 5-1 Rectangular Duct Hangers Minimum Size",
"note": ""
},
{
"q": "The number of mitered pieces required for a mitered elbow ay 90 degrees when the velocity is less than 1,000 feet per minute is __________.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 2,
"p": "3.1, Table 3-1 Mitered Elbows",
"note": ""
},
{
"q": "Discharge fan Number 2 is a/an __________. (The fan drawing is in the original PDF and isn't shown here.)",
"o": [
"CWUBD",
"CCWDBD",
"CCWTADD",
"CCWUBD"
],
"a": 3,
"p": "A.18",
"note": ""
}
]
},
{
"id": "smacna-fibrous-glass",
"title": "SMACNA Fibrous Glass Duct Construction, 7th & 8th Ed.",
"refLabel": "Standards section",
"questions": [
{
"q": "The maximum temperature inside fibrous glass duct with continuous operation is __________°F.",
"o": [
"250",
"200",
"225",
"275"
],
"a": 0,
"p": "2.1",
"note": ""
},
{
"q": "When staple flaps are not present to hold seams and joints in position prior to application of the closure system __________ should be used.",
"o": [
"Hot seal tape",
"Pressure seal tape",
"Overlapping tabs",
"Crosstabs"
],
"a": 3,
"p": "3.3",
"note": ""
},
{
"q": "All sheet metal screws penetrating duct board shall be __________.",
"o": [
"7/8 inches longer than the board thickness",
"0.5 inch (12.7 mm) longer than the board thickness",
"1 inch longer than the board thickness",
"No less than 1.25 inches long"
],
"a": 1,
"p": "3.1",
"note": ""
},
{
"q": "When staple flaps are not present, cross tabs are to be equally spaced on each side of the joint and made from __________ inch minimum lengths of closure tape.",
"o": [
"4",
"6",
"8",
"10"
],
"a": 2,
"p": "3.3",
"note": ""
},
{
"q": "The maximum hanger spacing for duct 48 inches or greater is __________ feet.",
"o": [
"4",
"5",
"6",
"7"
],
"a": 0,
"p": "6.2",
"note": ""
},
{
"q": "For fibrous duct board, 22 gage, 2\" x 1.5\" hangers may substitute for 3 inches duct hangers with widths not over __________ inches.",
"o": [
"24",
"36",
"48",
"52"
],
"a": 2,
"p": "6.3",
"note": ""
},
{
"q": "All heat seal tapes shall be a minimum width of __________ inch(es).",
"o": [
"1",
"2",
"4",
"3"
],
"a": 3,
"p": "3.1",
"note": ""
},
{
"q": "A __________ closure system is not suitable for use with rigid fibrous glass duct systems and does not comply with UL 181 or UL 181A.",
"o": [
"Pressure-sensitive aluminum foil tapes",
"Mastic-pressured glycol tape",
"Heat activated aluminum foil/scrim tapes.",
"Mastic and glass fabric tape system (GFM)"
],
"a": 1,
"p": "3.3",
"note": ""
},
{
"q": "For seams and joints without staple flaps you should use __________.",
"o": [
"Cross tabs made from 8-inch lengths of closure tape and space them equally on each side of the joint and on 12-inch centers with at least one cross tab per ductside",
"Cross tabs made from 8-inch minimum lengths of closure tape and space them equally on each side of the joint and on 12-inch centers with at least one cross tab per duct side",
"Cross tabs made from 10-inch lengths of closure tape and space them equally on each side of the joint and on 12-inch centers with at least one cross tab per duct side",
"Cross tabs made from 8-inch lengths of closure tape and space them equally on each side of the joint and on 6-inch centers with at least one cross tab per duct side"
],
"a": 1,
"p": "3.3",
"note": ""
},
{
"q": "Z-framing around the opening of a flange on opening requires __________ screws 6 inches on center.",
"o": [
"#8 x 1.25 inch galvanized",
"#10 x 1. 25 inch galvanized",
"#6 x 1.25 inch sheet metal",
"#10 x 1.25 inch sheet metal"
],
"a": 3,
"p": "4.9",
"note": ""
},
{
"q": "The fibrous glass duct is 36 inches by 64 inches. The maximum allowable spacing for the straight duct is __________ feet.",
"o": [
"4",
"6",
"8",
"10"
],
"a": 0,
"p": "6.1",
"note": ""
},
{
"q": "The water gage is 1 inch. The contractor is installing Type 475 Board. The inside duct dimension is 22. The tie rod reinforcement is __________ inches.",
"o": [
"24",
"16",
"48",
"Not required"
],
"a": 3,
"p": "5.2",
"note": ""
},
{
"q": "The fibrous glass duct is 44 inches by 56 inches. The maximum allowable spacing for the straight duct is __________ feet.",
"o": [
"4",
"6",
"8",
"10"
],
"a": 0,
"p": "6.1",
"note": ""
},
{
"q": "When staple flaps are not used to join seams and joints, cross tabs must be equally spaced on each side of the joint and on __________ inch maximum centers.",
"o": [
"2",
"6",
"10",
"12"
],
"a": 3,
"p": "3.4",
"note": ""
},
{
"q": "A piece of fibrous glass duct is straight with a three-inch-wide channel. It is 36 inches high and 60 inches wide inside. The maximum allowable hanger spacing for this ductwork is __________ feet.",
"o": [
"10",
"8",
"6",
"4"
],
"a": 3,
"p": "6.1",
"note": ""
},
{
"q": "A 45-degree fibrous glass duct elbow requires a minimum of __________ pieces.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"p": "4.3",
"note": ""
},
{
"q": "Cross tabs used to hold seams and joints in place prior to the application of a closure system must be made from lengths of closure tape at least __________ inches long.",
"o": [
"10",
"8",
"6",
"4"
],
"a": 1,
"p": "3.4",
"note": ""
},
{
"q": "When staple flaps are not used to join seams and joints, there must be at least __________ cross tab per duct side.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 0,
"p": "3.4",
"note": ""
},
{
"q": "A 90-degree fibrous glass duct elbow requires a minimum of __________ pieces.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 2,
"p": "4.3",
"note": ""
},
{
"q": "The access door width interferes with reinforcement. The installer should install the tie rods __________ inches from each side of the door opening.",
"o": [
"4",
"6",
"8",
"12"
],
"a": 0,
"p": "5.17",
"note": ""
},
{
"q": "When staple flaps are not used __________ should be used.",
"o": [
"Cross tabs",
"Adhesive",
"Snap ties",
"Gum"
],
"a": 0,
"p": "3.3",
"note": ""
},
{
"q": "All pressure sensitive tape shall be a minimum width of __________ inches.",
"o": [
"2",
"2.5",
"3",
"6"
],
"a": 1,
"p": "3.1",
"note": ""
},
{
"q": "The minimum overhang for a seam without staple flaps when using pressure sensitive tape is __________ inch(es).",
"o": [
"2.5",
"2",
"1.25",
"1"
],
"a": 2,
"p": "3.1 (#16), Figure 3-1B Tape Closure Joint, Without Staple Flap",
"note": ""
},
{
"q": "Closure tape should be centered over edge of stapling flap __________ inch(es) minimum overlap.",
"o": [
"1",
"2",
"4",
"8"
],
"a": 0,
"p": "3.4, Figure 3-1 Closures",
"note": ""
},
{
"q": "The contractor is installing a flanged or slip-in electric heater in the duct. The heater is 12 inches wide and is being installed in a fibrous glass duct 12 inches by 18 inches. The contractor will need __________.",
"o": [
"10 square feet of 20 gage sheet metal",
"12 square feet of 22 gage sheet metal",
"9 square feet of 18 gage sheet metal",
"10 square feet of 22 gage sheet metal"
],
"a": 3,
"p": "6.7, Figure 6-6",
"note": "Figure 6-6 calls for 22 gage sheet metal, which eliminates A and C. The sleeve extends at least 6 inches past each end of the 12-inch heater, so the sheet is 24 inches wide. The inside perimeter of the duct is 12 + 18 + 12 + 18 = 60 inches, which is the sheet length. 24 × 60 = 1,440 sq in ÷ 144 = 10 square feet."
},
{
"q": "A fibrous glass duct 24 inches by 24 inches using 3-inch-wide channel requires hanger spacing at no more than __________ feet maximum.",
"o": [
"4",
"6",
"8",
"12"
],
"a": 1,
"p": "6.1",
"note": ""
},
{
"q": "Volume dampers in fibrous glass duct require __________.",
"o": [
"Metal sleeves",
"20 gage galvanized steel to prevent cutting into the duct board",
"Mounting brackets attached with number 10 screws every 8 inches on all four sides",
"Damper operator mounting flange minimum 8 inches wide"
],
"a": 0,
"p": "6.8",
"note": ""
},
{
"q": "UL181 A requires listed enclosures be any of the following except __________.",
"o": [
"Pressure sensitive aluminum foil tapes",
"Heat activated aluminum scrim tapes",
"Mastic and glass metal tape systems",
"Heat activated aluminum foil tapes"
],
"a": 2,
"p": "3.3",
"note": ""
},
{
"q": "Pressure sensitive tape shall be a minimum width of __________ inches.",
"o": [
"2",
"2.5",
"3",
"4"
],
"a": 1,
"p": "3.1",
"note": ""
},
{
"q": "Sheet metal sleeves used inside ductboard for heater applications shall extend __________ inches beyond each side of the heater.",
"o": [
"12",
"6",
"4",
"18"
],
"a": 1,
"p": "6.7",
"note": ""
},
{
"q": "All screws penetrating ductboard shall be no more than __________ inches longer than the ductboard.",
"o": [
"2",
"1",
".5",
".25"
],
"a": 2,
"p": "3.1",
"note": ""
},
{
"q": "Fibrous glass duct board may be used for __________.",
"o": [
"Supply air ductwork subject to 2-inch WG static pressure",
"Return air ductwork only",
"Low pressure fume exhaust systems",
"Kitchen range hood ducts"
],
"a": 0,
"p": "2.1(b), 2.1(m)",
"note": ""
},
{
"q": "The length of duct board (1-inch thick) required to fabricate a duct 40 inches wide x 16 inches high is __________ feet. Assume a flap width of 1-3/8 inches is included. (Field knowledge question)",
"o": [
"4",
"6",
"8",
"10"
],
"a": 3,
"p": "Field knowledge",
"note": "(2 × width) + (2 × height) = (40 × 2) + (16 × 2) = 112 inches. Add about 8 inches for the staple flap: 112 + 8 = 120 inches = 10 feet."
},
{
"q": "A 44\" x 40\" fibrous glass duct operating at ½-inch WG static pressure may be reinforced with a 22 gage __________.",
"o": [
"1\" x 1\" tee",
"1\" x 1\" channel",
"1.25\" x 1.25\" tee",
"1\" x 3\" channel"
],
"a": 3,
"p": "5.6, Table 5-2 Channel System Reinforcement Schedule",
"note": ""
},
{
"q": "The collar of a 20\" by 12\" diffuser connection shall be supported by a bearing plate inside the duct approximately __________ inches wide.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 2,
"p": "4.12, Figure 4-12 Register and Grille Attachment",
"note": ""
},
{
"q": "A duct constructed of 1-inch thick fibrous glass duct board that is 60 inches wide shall be supported by hangers a maximum of __________ feet on center.",
"o": [
"1",
"2",
"4",
"6"
],
"a": 2,
"p": "6.2, Table 6-1 Maximum Hanger Spacing by Duct Size ID",
"note": ""
},
{
"q": "20\" x 12\"' diffuser connections in fibrous glass ductwork are to be supported by a bearing plate of __________ gage sheet metal.",
"o": [
"18",
"20",
"22",
"24"
],
"a": 3,
"p": "4.12, Figure 4-12 Register and Grille Attachment",
"note": ""
},
{
"q": "A 30\" x 30\" fibrous glass duct shall be supported by hangers a maximum of __________ feet on center.",
"o": [
"1",
"2",
"4",
"6"
],
"a": 3,
"p": "6.2, Table 6-1 Maximum Hanger Spacing by Duct Size ID",
"note": ""
},
{
"q": "It is recommended that fibrous glass duct systems (when used in air conditioning systems) not exceed __________ inches W.G.",
"o": [
"1",
"1.5",
"2",
"2.5"
],
"a": 2,
"p": "2.1(b)",
"note": ""
},
{
"q": "A 48\" x 48\" duct constructed of 1-inch thick duct board shall be supported by hangers a maximum of __________ feet on center.",
"o": [
"2",
"4",
"6",
"8"
],
"a": 1,
"p": "6.2, Table 6-1 Maximum Hanger Spacing by Duct Size ID",
"note": ""
},
{
"q": "The minimum size hanger wire for fibrous glass duct is __________ gage.",
"o": [
"10",
"12",
"16",
"18"
],
"a": 1,
"p": "6.2, Figure 6-1 Allowable Hanger Spacing, Straight Duct, 3 IN. Wide Channel",
"note": ""
},
{
"q": "Fibrous glass duct may be used for __________.",
"o": [
"Conveying air at 40°F to 250°F",
"Kitchen exhaust air at 1,500 fpm",
"Underground supply air ductwork",
"A chemical hood exhaust duct"
],
"a": 0,
"p": "2.1(h)",
"note": ""
}
]
},
{
"id": "energy-efficient-building-fl",
"title": "Energy Efficient Building Construction in Florida, 11th Ed.",
"refLabel": "Book page",
"questions": [
{
"q": "The __________ activates the pump on a thermosiphon solar hot water heating system.",
"o": [
"Holding tank sensor",
"Collector sensor",
"The difference between the two sensors in A & B",
"No pump required"
],
"a": 3,
"p": "220, 221",
"note": ""
},
{
"q": "The dew point of air depends on its __________.",
"o": [
"Temperature",
"Relative humidity",
"Wet bulb temperature",
"Both A and B"
],
"a": 3,
"p": "49",
"note": ""
},
{
"q": "A tinted 1/4 inch single-glazed window has a shading coefficient of __________.",
"o": [
"0.82",
"0.68",
"0.78",
"0.70"
],
"a": 2,
"p": "146 (Table 7-5)",
"note": ""
},
{
"q": "A SEER of 13 means __________.",
"o": [
"That the unit provides 13 btu's per watt-hour of electricity",
"That the unit provides 13 btu's per watt of electricity",
"The average btu per watt of electricity",
"How many units of heating or cooling are delivered for every unit of electricity used in a heat pump or air conditioner"
],
"a": 0,
"p": "270",
"note": ""
},
{
"q": "The cooling efficiency of a heat pump or air conditioner is rated by its __________.",
"o": [
"HSPF",
"COP",
"SEER",
"AFUE"
],
"a": 2,
"p": "172",
"note": ""
},
{
"q": "To increase winter performance in a solar hot water heating system on flat or low-sloping roofs, it is recommended to tilt the collector __________.",
"o": [
"The latitude",
"15 degrees greater than latitude",
"15 degrees less than latitude",
"30 degrees toward south"
],
"a": 1,
"p": "222",
"note": ""
},
{
"q": "AFUE stands for __________.",
"o": [
"Annual fuel usage effectiveness",
"Annual fuel utilization efficiency",
"Annual fuel utility expense",
"Average fuel use expense"
],
"a": 1,
"p": "167",
"note": ""
},
{
"q": "The temperature at which water condenses is known as __________.",
"o": [
"Dew point",
"Dry bulb",
"Wet bulb",
"Relative humidity"
],
"a": 0,
"p": "49",
"note": ""
},
{
"q": "People are most comfortable at __________% relative humidity.",
"o": [
"20 - 30",
"25 - 35",
"35 - 40",
"30 – 50"
],
"a": 3,
"p": "49",
"note": ""
},
{
"q": "A rigid insulation board, expanded polystyrene is often known as __________.",
"o": [
"Beaver board",
"Beadboard",
"Insulation board",
"Cardboard"
],
"a": 1,
"p": "96, 271",
"note": ""
},
{
"q": "According to the energy efficiency code, one-watt equals __________ horsepower.",
"o": [
"0.01340",
"0.00013",
"0.01134",
"0.00134"
],
"a": 3,
"p": "269",
"note": "1 horsepower ÷ 746 watts = 0.00134."
},
{
"q": "According to the energy efficiency code, the maximum allowable air infiltration for a residential sliding door is __________ cfm/sq. ft.",
"o": [
"0.1",
"0.5",
"0.2",
"0.3"
],
"a": 3,
"p": "137",
"note": ""
},
{
"q": "Air leakage rates of no more than __________ cfm/sq. ft. are considered acceptable around window assemblies.",
"o": [
"0.1",
"0.3",
"0.5",
"0.8"
],
"a": 1,
"p": "137",
"note": ""
},
{
"q": "__________ is not one of the ways heat transfers through windows and skylights.",
"o": [
"Air leakage",
"Solar radiant energy",
"Convection of air",
"Condensation"
],
"a": 3,
"p": "134",
"note": ""
},
{
"q": "In low-e windows, __________ coating reflects radiant energy back, rather than absorbing and reemitting it?",
"o": [
"Pryolytic",
"Metal oxide",
"Borosilicate",
"None of the above"
],
"a": 1,
"p": "135",
"note": ""
},
{
"q": "Low-e windows designed for hot climates are called __________.",
"o": [
"High Solar Gain",
"Specialty Resistance",
"Low Solar Gain",
"Mid Solar Gain"
],
"a": 2,
"p": "138",
"note": ""
},
{
"q": "The fenestration rating for a single pane glazed window with a metal clad frame is __________.",
"o": [
"0.55",
"0.65",
"0.95",
"1.75"
],
"a": 2,
"p": "140 (Table 7-1)",
"note": ""
},
{
"q": "__________ measures how much light passes through a window.",
"o": [
"U-factor",
"Solar transmitted",
"Spectral factor",
"Visible transmittance"
],
"a": 3,
"p": "137",
"note": ""
},
{
"q": "A 1/8-inch single-glazed clear glass window has a shading coefficient of __________.",
"o": [
"0.2",
"0.5",
"0.8",
"1"
],
"a": 3,
"p": "146 (Table 7-5)",
"note": ""
},
{
"q": "A 1/8-inch double-glazed window has an approximate solar heat gain coefficient of __________.",
"o": [
"0.87",
"0.68",
"0.76",
"0.70"
],
"a": 2,
"p": "146 (Table 7-5)",
"note": ""
},
{
"q": "In commercial buildings, skylights may not exceed __________% of the total roof area.",
"o": [
"2",
"3",
"5",
"10"
],
"a": 1,
"p": "147",
"note": ""
},
{
"q": "Reflective or low-e films can block up to __________% of incoming sunlight.",
"o": [
"50",
"65",
"75",
"85"
],
"a": 3,
"p": "150",
"note": ""
},
{
"q": "In warm climates, windows with a solar heat gain coefficient of less than __________ should be selected.",
"o": [
"0.25",
"0.45",
"0.60",
"0.80"
],
"a": 0,
"p": "145",
"note": ""
},
{
"q": "__________ measures how the solar gain of the glazing system compares to that transmitted through clear, single-pane glass.",
"o": [
"Solar heat gain coefficient",
"Shading Coefficient",
"U-factor",
"R-factor"
],
"a": 1,
"p": "145",
"note": ""
},
{
"q": "A/an __________ separates inside and outside pieces of the window frame with an insulating material which improves U-factors.",
"o": [
"Metal clad",
"Thermal break",
"Weather-stripping",
"Air seal"
],
"a": 1,
"p": "136",
"note": ""
},
{
"q": "Low-e windows designed for cold climates are called __________.",
"o": [
"High Solar Gain",
"Specialty Resistance",
"Low Solar Gain",
"Mid Solar Gain"
],
"a": 0,
"p": "138",
"note": ""
},
{
"q": "Windows with low solar heat gain coefficients are good at preventing heat gain caused by __________.",
"o": [
"Solar radiation",
"Conduction",
"Convection",
"None of the above"
],
"a": 0,
"p": "145",
"note": ""
},
{
"q": "A 1/4 inch single-glazed window has an approximate solar heat gain coefficient of __________.",
"o": [
"0.82",
"0.68",
"0.76",
"0.70"
],
"a": 0,
"p": "146 (Table 7-5)",
"note": ""
},
{
"q": "__________ is not a form in which sunlight reaches a building.",
"o": [
"Diffuse",
"Direct",
"Deflected",
"Ground Reflected"
],
"a": 2,
"p": "150",
"note": ""
}
]
},
{
"id": "nfpa-90a-2024",
"title": "NFPA 90A, 2024",
"refLabel": "Code section",
"questions": [
{
"q": "Service openings in air ducts must be identified with letters to __________.",
"o": [
"Identify them as service openings",
"Indicate the location of the fire protection device(s) within",
"Indicate compliance with safety standards outlined in the ASHRAE Handbook",
"Indicate compliance with safety standards outlined in ASTM C411"
],
"a": 1,
"p": "6.5.2",
"note": ""
},
{
"q": "Service openings in air ducts must be identified with letters having a minimum height of __________ inch.",
"o": [
"½",
"¾",
"7/8",
"1"
],
"a": 0,
"p": "6.5.2",
"note": ""
},
{
"q": "Outside air intakes shall be located to minimize the introduction, or fire into the building from combustible buildings and hazardous facilities, or the intakes shall be equipped with an approved __________.",
"o": [
"Smoke damper",
"Fire damper",
"Smoke detector",
"Both A and/or B"
],
"a": 3,
"p": "4.2.1.2.1",
"note": ""
},
{
"q": "Air ducts shall be permitted to be __________ and shall be constructed of materials and sealed to satisfying use requirements for the air duct system.",
"o": [
"Rigid or flexible",
"Suitable for continuous exposure to temperature",
"Constructed to withstand positive and negative pressures of the system",
"Flexible only"
],
"a": 0,
"p": "6.1.1.2",
"note": ""
},
{
"q": "The clearance from metal air ducts to assemblies constructed of combustible materials, including plaster on wood lath, shall not be __________ inch.",
"o": [
"Less than ¼",
"Less than ½",
"More than ½",
"More than ¼"
],
"a": 1,
"p": "6.7.1.1",
"note": ""
},
{
"q": "Class 0 or Class 1 rigid or flexible air ducts shall not be used as vertical air ducts that are more than __________ stories in height.",
"o": [
"5",
"3",
"4",
"2"
],
"a": 3,
"p": "6.1.1.2",
"note": ""
},
{
"q": "Air connectors shall not pass through any wall, partition, or enclosure of a vertical shaft required having a fire resistance rating of __________ hour(s) or more.",
"o": [
"2",
"1",
"3",
"1 ½"
],
"a": 1,
"p": "6.3.1.4",
"note": ""
},
{
"q": "Outside air intakes shall be located so as to minimize the introduction of __________ into the building.",
"o": [
"Air filters",
"Divergent sources",
"Carbon based sources",
"Fire"
],
"a": 3,
"p": "4.2.1.2",
"note": ""
},
{
"q": "Air connectors shall not pass through __________.",
"o": [
"Walls",
"Any partition",
"Floors",
"Ceilings"
],
"a": 2,
"p": "6.3.1.5",
"note": ""
},
{
"q": "Outside air intakes shall be located to minimize drawing in __________.",
"o": [
"Fire or smoke",
"Noxious odors",
"High humid air",
"Moisture particulates"
],
"a": 0,
"p": "4.2.1.2",
"note": ""
},
{
"q": "Where electrical, fossil fuel, or solar energy collection heat sources are installed in air ducts, the installation shall avoid the creation of __________.",
"o": [
"Moisture",
"Dampness",
"A fire hazard",
"Dust particles"
],
"a": 2,
"p": "6.6.3",
"note": ""
},
{
"q": "In no case shall a smoke damper be installed more than __________ feet from the smoke barrier, or after the first air duct inlet or outlet, whichever is closer to the smoke barrier.",
"o": [
"2",
"3",
"3 ½",
"4"
],
"a": 0,
"p": "9.9.1",
"note": ""
},
{
"q": "Supplementary materials for air distribution systems shall be tested with adhesives applied, or the adhesives used shall have a maximum flame spread index of __________ and a maximum smoke developed index of __________ when in the final dry state.",
"o": [
"20, 50",
"25, 50",
"25, 55",
"50, 25"
],
"a": 1,
"p": "6.4.1",
"note": ""
},
{
"q": "The system normally operates at 184°F. The fusible links shall have a temperature rating of __________°F.",
"o": [
"184",
"200",
"209",
"234"
],
"a": 3,
"p": "9.5.1",
"note": ""
},
{
"q": "Air filters should be replaced __________.",
"o": [
"Once a month",
"When the resistance to airflow has increased to two times the original resistance",
"When the air becomes humid",
"When ventilation flow is restricted"
],
"a": 1,
"p": "B.3.1",
"note": ""
},
{
"q": "Class 0 or Class 1 duct materials shall not be used as a vertical duct which is more than __________ story(ies) in height in accordance with ANSI/UL 181.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"p": "6.1.1.2",
"note": ""
},
{
"q": "Liquid adhesive coating used on air filters shall have a minimum flash point of __________°F.",
"o": [
"212",
"250",
"300",
"325"
],
"a": 3,
"p": "4.2.2.3",
"note": ""
},
{
"q": "Fusible links shall have a temperature rating of approximately __________°F above the maximum temperature that normally is encountered when the system is in operation or shut down.",
"o": [
"250",
"200",
"150",
"50"
],
"a": 3,
"p": "9.5.1",
"note": ""
},
{
"q": "NFPA 90A applies to all systems for the movement of environmental air in structures which serve spaces of over __________ cubic feet in volume.",
"o": [
"10,000",
"15,000",
"20,000",
"25,000"
],
"a": 3,
"p": "1.3(1)",
"note": ""
},
{
"q": "Air conditioning duct system outlets and inlets shall be located at least __________ inch(es) above the floor.",
"o": [
"½",
"1",
"2",
"3"
],
"a": 3,
"p": "7.2.3.1",
"note": ""
},
{
"q": "Smoke detectors approved for duct installation in single story buildings shall be installed to shut down fans in systems having a capacity greater than __________ liters per second.",
"o": [
"944",
"7,080",
"9,000",
"12,000"
],
"a": 0,
"p": "11.4.2.1(1)",
"note": ""
}
]
},
{
"id": "nfpa-90b-2027",
"title": "NFPA 90B, 2027",
"refLabel": "Code section",
"questions": [
{
"q": "Connectors are more restricted and are generally limited to __________ feet.",
"o": [
"14",
"16",
"8",
"10"
],
"a": 0,
"p": "5.1.2.3",
"note": ""
},
{
"q": "Where a hand-fired, solid fuel-burning furnace is equipped with a fan to circulate the air, it shall be equipped with fan controls as required for __________.",
"o": [
"Smoker-fired furnaces",
"Stoker-fired furnaces",
"Hand-fired fuel burning furnaces are no longer allowed",
"Other fuel burning furnaces"
],
"a": 1,
"p": "7.3.2",
"note": ""
},
{
"q": "A central warm air heating system through which air is circulated by gravity is called a __________ system.",
"o": [
"Standard",
"Forced air",
"Gravity",
"Self-perpetuating air"
],
"a": 2,
"p": "3.3.3.2",
"note": ""
},
{
"q": "A central warm air heating system that is equipped with a fan or blower that provides the primary means for circulation of air is called a __________ system.",
"o": [
"Standard",
"Forced air",
"Gravity",
"Blowing air"
],
"a": 1,
"p": "3.3.3.1",
"note": ""
},
{
"q": "An unlisted automatically fired system with a temperature limit control that cannot be set higher than 250°F burns gas fuel and is installed in a room that is large in comparison with the size of the appliance. For safety reasons, this system must have a minimum clearance of __________ inches in front.",
"o": [
"18",
"20",
"22",
"24"
],
"a": 0,
"p": "Table 6.1.2.1",
"note": ""
},
{
"q": "The official NFPA definition of a(n) __________ system is a central warm air heating system through which air is circulated by gravity.",
"o": [
"Energy efficient",
"Forced air",
"Gravity",
"Standard"
],
"a": 2,
"p": "3.3.3.2",
"note": ""
},
{
"q": "A forced air system burning gas fuel with a 250°F temperature limit control must have a minimum frontal clearance from all combustible material of __________ inches, when installed in a room considered large as compared to the size of the appliance.",
"o": [
"6",
"18",
"24",
"48"
],
"a": 1,
"p": "Table 6.1.2.1",
"note": ""
},
{
"q": "The official NFPA definition of \"accessible\" is that a system __________.",
"o": [
"Has a way of approach",
"Has a way of approach and can be readily repaired or removed",
"Is not permanently closed in by the structure or finish of a building",
"Is capable of being removed or exposed without damaging the building structure or finish. The system is not permanently closed in by the structure or finish of a building"
],
"a": 3,
"p": "3.3.1",
"note": ""
},
{
"q": "The official NFPA definition of __________ material is a material capable of undergoing combustion.",
"o": [
"Combustible",
"Dangerous",
"Explosive",
"Hazardous"
],
"a": 0,
"p": "3.3.4",
"note": ""
},
{
"q": "Temperature limit controls shall be located no more than __________ from the heat exchanger.",
"o": [
"2 feet upstream",
"2 feet downstream",
"3 feet upstream",
"3 feet downstream"
],
"a": 1,
"p": "7.3.1.3",
"note": ""
},
{
"q": "A flammable or combustible heat transfer fluid from a solar energy system shall not be used in a __________.",
"o": [
"Hot weather climates",
"Cold weather climates",
"Heat exchanger located outdoors",
"Heat exchanger located in a duct system"
],
"a": 3,
"p": "7.1.8.2",
"note": ""
},
{
"q": "Solar systems shall be controlled so that the temperature in the supply system shall not exceed __________°F.",
"o": [
"190",
"250",
"212",
"121"
],
"a": 1,
"p": "7.1.8.1",
"note": ""
},
{
"q": "For exposed rectangular ducts over 14 inches the minimum galvanized sheet metal thickness is __________ inches.",
"o": [
".026",
".019",
".024",
".013"
],
"a": 1,
"p": "Table 5.1.1.1",
"note": ""
},
{
"q": "A heating system consisting of a heat exchanger with an outer casing or jacket, or an electric heating unit, connected to a supply system and a return system is defined as a/an __________.",
"o": [
"Industrial furnace",
"Duct heater",
"Unit heater",
"Central warm air heating system"
],
"a": 3,
"p": "3.3.3",
"note": ""
},
{
"q": "Electric furnace systems shall have at least one register without a closeable shutter, and the duct leading thereto shall be without a damper, except where dampers and shutters cannot shut off more than __________ percent of the duct area.",
"o": [
"50",
"60",
"70",
"80"
],
"a": 3,
"p": "5.3.5.3.2",
"note": ""
},
{
"q": "Furnace plenums shall be located a minimum of __________ inches from the heat exchanger measured along the centerline of airflow.",
"o": [
"24",
"36",
"40",
"48"
],
"a": 1,
"p": "5.1.3.2",
"note": ""
},
{
"q": "A floor space used as a heated air supply plenum shall be restricted to __________-story portions of single-family dwellings.",
"o": [
"One",
"Two",
"Three",
"Four"
],
"a": 0,
"p": "5.1.4(1)",
"note": ""
}
]
},
{
"id": "nfpa-96-2024",
"title": "NFPA 96, 2024",
"refLabel": "Code section",
"questions": [
{
"q": "Commercial cooking hoods designed for collecting cooking vapors and residues shall be constructed of and be supported by steel not less than __________ inches in thickness.",
"o": [
"0.041",
"0.040",
"0.045",
"0.048"
],
"a": 3,
"p": "5.1.1",
"note": ""
},
{
"q": "All seams, joints, penetrations and duct-to-hood collar connections for exhaust duct systems shall have __________.",
"o": [
"Butt welding",
"Solid heat welded seams",
"Liquid-tight continuous external welds",
"Welded and riveted seams"
],
"a": 2,
"p": "7.5.2.1",
"note": ""
},
{
"q": "Filters for exhaust duct systems shall be __________ feet above the appliance cooking surface.",
"o": [
"3",
"4",
"3 ½",
"2"
],
"a": 1,
"p": "15.5.3",
"note": ""
},
{
"q": "Rooftop terminations shall be arranged with or provided with a minimum of 10 feet of clearance from the outlet to adjacent buildings, property lines and air intakes. A vertical separation shall be permitted where space limitations absolutely prevent a 10-foot horizontal separation from an air intake, with the exhaust outlet being a minimum of __________ feet above any air intake located within 10 feet horizontally.",
"o": [
"3",
"2",
"4",
"5"
],
"a": 0,
"p": "7.8.2.1(3)",
"note": ""
},
{
"q": "The air velocity through any duct shall be not less than __________ feet per minute.",
"o": [
"500",
"1,000",
"1,200",
"1,500"
],
"a": 0,
"p": "8.2.1.1",
"note": ""
},
{
"q": "Except where enclosures are required, hoods, grease removal devices, exhaust fans and ducts shall have a clearance of at least __________.",
"o": [
"18 inches to combustible material, 3 inches to limited-combustible material, and 0 inches to noncombustible",
"3 inches to limited combustible material, 0 inches to noncombustible and 18 inches to combustible material",
"0 inches to limited combustible, 18 inches to noncombustible material and 3 inches to combustible material",
"18 inches to limited combustible material, 3 inches to combustible material and 0 inches to noncombustible material"
],
"a": 0,
"p": "4.2.1",
"note": ""
},
{
"q": "Where the distance is less than 18 inches between a grease removal device and the appliance flue outlet, a steel or stainless steel baffle plate shall be installed and located not less than __________ inches from the grease removal devices.",
"o": [
"5",
"6",
"4",
"8"
],
"a": 1,
"p": "6.2.2.4",
"note": ""
},
{
"q": "The replacement air quantity in exhaust fan systems shall be adequate to prevent negative pressures in the commercial cooking area(s) from exceeding __________-inch water column.",
"o": [
"0.03",
"0.2",
"0.02",
"0.002"
],
"a": 2,
"p": "8.3.1",
"note": ""
},
{
"q": "A duct system for the removal of cooking vapors (passing through six floors of a multi-story building) shall be installed in an enclosure having a fire resistance rating of not less than __________ hours.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"p": "Figure A.4.2(c)",
"note": ""
},
{
"q": "Roofing terminations shall be arranged with or provided with the exhaust flow directed up and away from the surface of the roof and a minimum of __________ inches above the roof surface.",
"o": [
"35",
"30",
"45",
"40"
],
"a": 3,
"p": "7.8.2.1(8)(b)",
"note": ""
},
{
"q": "A solid-fuel cooking device shall not be permitted within __________ feet of any deep fat frying unit.",
"o": [
"3",
"6",
"5",
"4"
],
"a": 0,
"p": "15.9.4.5",
"note": ""
},
{
"q": "Grease filters shall be installed at an angle not less than __________ degrees from the horizontal.",
"o": [
"30",
"45",
"60",
"90"
],
"a": 1,
"p": "6.2.3.6",
"note": ""
},
{
"q": "Deep fat fryers in commercial establishments must have a separate high-limit control to shut off fuel or energy when the fat temperature reaches __________ below the surface.",
"o": [
"475 degrees Fahrenheit at 1 inch",
"475 degrees Fahrenheit at 2 inches",
"245 degrees Celsius at 1 inch",
"245 degrees Celsius at 2 inches"
],
"a": 0,
"p": "13.2",
"note": ""
},
{
"q": "Duct leaving the hood shall be not less than __________.",
"o": [
"18 gage stainless steel",
"16 gage stainless steel",
"18 gage carbon steel",
".032 aluminum"
],
"a": 0,
"p": "7.5.1.1",
"note": ""
},
{
"q": "All deep-fat fryers must be installed with at least a _________ inch space between the fryer and surface flames from adjacent cooking equipment.",
"o": [
"16",
"18",
"20",
"22"
],
"a": 0,
"p": "13.1.2.4",
"note": ""
},
{
"q": "Replacement air quantity must be adequate to prevent negative pressures in the commercial cooking area(s) from exceeding __________ Pa.",
"o": [
"3.98",
"4.98",
"5.98",
"6.98"
],
"a": 1,
"p": "8.3.1",
"note": ""
},
{
"q": "Deep-fat fryers shall be equipped with __________ to shut off fuel or energy when the temperature reaches 475°F at one inch below the surface.",
"o": [
"Mechanisms",
"Alarms to alert personnel",
"Automated thermostats",
"Separate high-limit controls"
],
"a": 3,
"p": "13.2",
"note": ""
},
{
"q": "No solid fuel cooking device of any type shall be permitted for deep-fat frying involving more than __________ of liquid shortening.",
"o": [
"3 gallons",
".95 quarts",
"1 quart",
"1 gallon"
],
"a": 2,
"p": "15.9.4.5",
"note": ""
},
{
"q": "A range hood exhaust duct passing through all six floors of a high-rise apartment building, shall be installed in an enclosure having a fire resistance rating of not less than __________ hour(s).",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"p": "Figure A.4.2(c)",
"note": ""
},
{
"q": "Hoods with dampers in the exhaust require an access panel to be located within __________ inches of the damper.",
"o": [
"18",
"24",
"36",
"12"
],
"a": 0,
"p": "7.3.4",
"note": ""
},
{
"q": "A building 10 feet tall with a roof top mount exhaust system should have a velocity pressure of __________.",
"o": [
"500",
"1,000",
"2,500",
"4,000"
],
"a": 0,
"p": "8.2.1.1",
"note": ""
},
{
"q": "Wall terminations through a noncombustible wall shall have a clearance of __________ feet from the outlet to adjacent buildings.",
"o": [
"3",
"5",
"10",
"20"
],
"a": 2,
"p": "7.8.3(1)",
"note": ""
},
{
"q": "All deep fat fryers shall be installed with at least a __________ inches space between the fryer and surface flames.",
"o": [
"18",
"16",
"24",
"12"
],
"a": 1,
"p": "13.1.2.4",
"note": ""
},
{
"q": "The closest point of any air intake above the plane of the exhaust termination shall be a minimum of __________ feet.",
"o": [
"3",
"5",
"10",
"20"
],
"a": 2,
"p": "7.8.3(2)",
"note": ""
},
{
"q": "Replacement air shall always be adequate to prevent __________ pressures in commercial cooking from exceeding 4.98 Pa.",
"o": [
"Negative",
"Positive",
"Neutral",
"Active"
],
"a": 0,
"p": "8.3.1",
"note": ""
},
{
"q": "Clearance from the duct to the interior surface of a limited combustible shall be not less than __________ inches.",
"o": [
"6",
"8",
"12",
"18"
],
"a": 0,
"p": "7.7.2.2.2",
"note": ""
},
{
"q": "The minimum clearance between a duct conveying grease and an outside air intake shall be __________ feet.",
"o": [
"1",
"2",
"4",
"10"
],
"a": 3,
"p": "7.8.2.1, 7.8.3(2), Figure 7.8.3",
"note": ""
}
]
},
{
"id": "fbc-mechanical-2026",
"title": "Florida Building Code, Mechanical, 2026",
"refLabel": "Code section",
"questions": [
{
"q": "__________ shall be equipped with expansion tanks.",
"o": [
"Steam heating systems",
"Liquid single-phase solar energy systems",
"Carbon based energy systems",
"Fossil fuel energy systems"
],
"a": 1,
"p": "1402.5.4",
"note": ""
},
{
"q": "In a dining room that seats 200 people, the minimum flow rate of outdoor air that a ventilation system must be capable of supplying during operation is __________ cfm.",
"o": [
"200",
"400",
"1,000",
"1,500"
],
"a": 3,
"p": "403.3.1.3 and Table 403.3.1.1",
"note": "7.5 cfm per person × 200 people = 1,500 cfm."
},
{
"q": "Cuts, notches and holes bored in trusses, structural composite lumber, structural glue laminated members and I-joists are ____________.",
"o": [
"Limited to ¼ of the member depth",
"Permitted only in the middle third of the span",
"Prohibited except where permitted by the manufacturer's recommendations or specifically considered in the design by a registered design professional",
"Permitted where the member is reinforced with a steel plate"
],
"a": 2,
"p": "302.3.1",
"note": ""
},
{
"q": "The door or access opening into an equipment room containing a furnace shall not be less than __________ inches wide.",
"o": [
"24",
"30",
"32",
"36"
],
"a": 3,
"p": "306.2",
"note": ""
},
{
"q": "Fire dampers are not required at penetrations of shafts where steel exhaust subducts extend not less than __________ inches vertically in exhaust shafts provided that there is a continuous flow to the outdoors.",
"o": [
"22",
"1.83",
"2",
"10"
],
"a": 0,
"p": "607.5.5 Exception 1.1",
"note": ""
},
{
"q": "The design temperature of air to be conveyed in flexible air connectors shall be less than __________°F.",
"o": [
"150",
"175",
"200",
"250"
],
"a": 3,
"p": "603.6.3",
"note": ""
},
{
"q": "A/an __________ shall be installed on all modular boilers.",
"o": [
"Shutoff valve",
"Oil temperature control",
"Wind box pressure gauge",
"Low gas pressure control"
],
"a": 0,
"p": "1005.1",
"note": ""
},
{
"q": "Additional ventilation air shall be supplied to machinery rooms to prevent room temperature exceeding __________°F above ambient temperature.",
"o": [
"12",
"14",
"16",
"18"
],
"a": 3,
"p": "1105.6.3.1(2)",
"note": ""
},
{
"q": "The flash point of heat transfer liquids utilized in a solar system shall be not less than __________°F above the design maximum nonoperating (no-flow) temperature of the fluid attained in the collector.",
"o": [
"30",
"40",
"60",
"50"
],
"a": 3,
"p": "1403.1",
"note": ""
},
{
"q": "Chimneys installed for use with heat producing appliances shall extend at least __________ feet horizontally from any portion of the roof structure.",
"o": [
"1",
"2",
"3",
"6"
],
"a": 2,
"p": "804.3.5(3)",
"note": ""
},
{
"q": "Chlorotrifluoromethane is designated as refrigerant __________.",
"o": [
"R-13",
"R-12",
"R-134a",
"R-218"
],
"a": 0,
"p": "Table 1103.1",
"note": ""
},
{
"q": "Type L vents shall terminate not less than ________ feet above the highest point of the roof penetration.",
"o": [
"2",
"3",
"3 ½",
"2 ½"
],
"a": 0,
"p": "802.5",
"note": ""
},
{
"q": "Vents shall terminate not less than __________ feet vertically above any forced air inlet located within 10 feet horizontally.",
"o": [
"3",
"5",
"10",
"20"
],
"a": 0,
"p": "804.3.5(2)",
"note": ""
},
{
"q": "The thickness in inches for a 12-inch round high heat chimney connector is __________.",
"o": [
"0.0575",
"0.105",
"0.0598",
"0.135"
],
"a": 0,
"p": "Table 803.9(2)",
"note": ""
},
{
"q": "An oil Type L vent connector for a medium domestic heat oil fired appliance shall be installed a minimum distance of __________ inches from combustible material.",
"o": [
"9",
"24",
"30",
"36"
],
"a": 0,
"p": "Table 803.10.6",
"note": ""
},
{
"q": "Chimney connectors used on heat producing appliances shall be installed to maintain a rise of at least __________ percent slope.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"p": "803.10.5",
"note": ""
},
{
"q": "Grease ducts serving Type I hoods shall be constructed of not less than No. __________ gauge sheet steel.",
"o": [
"14",
"16",
"18",
"20"
],
"a": 1,
"p": "506.3.1",
"note": ""
},
{
"q": "Duct systems shall be designed and installed in a manner to provide not less than __________ inches clearance to earth (except where such ducts comply with Section 603.8).",
"o": [
"4",
"6",
"12",
"18"
],
"a": 0,
"p": "603.14",
"note": ""
},
{
"q": "Grease duct systems serving Type I hoods shall be designed and provide an air velocity within the duct system of not less than __________ feet per minute.",
"o": [
"1,000",
"500",
"300",
"250"
],
"a": 1,
"p": "506.3.4",
"note": ""
},
{
"q": "Exhaust outlets for ducts that convey noxious gases, flammable vapors and corrosive vapor and ducts serving commercial food equipment, shall be located a minimum of __________ feet from the property line.",
"o": [
"24",
"30",
"36",
"40"
],
"a": 1,
"p": "501.3.1(1)",
"note": ""
},
{
"q": "Manual dampers shall not be installed in __________.",
"o": [
"Solid fuel chimneys",
"Connectors (except chimney connectors serving solid fuel-burning appliances)",
"Masonry chimneys",
"Factory built chimneys"
],
"a": 1,
"p": "803.5",
"note": ""
},
{
"q": "Appliance passageway access in the attic should not be more than __________ feet in length measured along the centerline of the passageway from the opening of the appliance.",
"o": [
"3",
"6",
"10",
"20"
],
"a": 3,
"p": "306.3",
"note": ""
},
{
"q": "A Type L vent shall terminate not less than __________ feet higher than any portion of a building located within 10 feet.",
"o": [
"2",
"3",
"4",
"5"
],
"a": 0,
"p": "802.5",
"note": ""
},
{
"q": "Connectors shall connect to a chimney flue at a point not less than __________ inches above the lowest portion of the interior of the chimney flue.",
"o": [
"6",
"12",
"18",
"24"
],
"a": 1,
"p": "801.12",
"note": ""
},
{
"q": "Ammonia is classified as a/an __________ refrigerant.",
"o": [
"A-1",
"B-2L",
"A-3",
"A-2"
],
"a": 1,
"p": "Table 1103.1",
"note": ""
},
{
"q": "Refrigerants shall be classified according to __________.",
"o": [
"ARI 700",
"ASHRAE 34",
"UL 1995",
"Table 1103.1"
],
"a": 1,
"p": "1103.1",
"note": ""
},
{
"q": "__________ is acceptable to use for testing refrigeration systems.",
"o": [
"Oxygen",
"Air",
"Oxygen-free nitrogen",
"Natural gas"
],
"a": 2,
"p": "1110.3",
"note": ""
},
{
"q": "The use of gypsum boards to form air ducts shall be limited to return air systems where the air temperatures do not exceed __________°F and the gypsum board surface temperature is maintained above the airstream dew-point temperature.",
"o": [
"125",
"150",
"200",
"250"
],
"a": 0,
"p": "603.5.1",
"note": ""
},
{
"q": "The lining of supply air duct shall be interrupted not less than __________ inches downstream from an electric duct heater.",
"o": [
"12",
"10",
"6",
"4"
],
"a": 2,
"p": "604.8",
"note": ""
},
{
"q": "Electric resistance duct heaters installed upstream in air distribution systems with acoustical duct lining shall be interrupted a minimum __________ inches from the duct lining.",
"o": [
"186",
"12",
"10",
"6"
],
"a": 3,
"p": "604.8",
"note": ""
},
{
"q": "Which is not required by Code when embedding ducts in or under concrete slabs ________?",
"o": [
"PVC ducts shall have a stiffness of 12 PSI",
"Ducts shall be properly sealed and secured prior to pouring the concrete encasement",
"Ducts shall slope for drainage of condensate to a point of access",
"Metallic ducts not having an approved protective coating shall be completely encased in not less than 2 inches of concrete"
],
"a": 0,
"p": "603.8, 603.8.1, 603.8.2, 603.8.3",
"note": ""
},
{
"q": "When appliances are located 16 feet or more above grade, ladders shall have a toe spacing of not less than __________ inches deep.",
"o": [
"24",
"18",
"12",
"7"
],
"a": 3,
"p": "306.5 and 306.5(3)",
"note": ""
},
{
"q": "Ventilated air from swimming pool areas must have a relative humidity of __________ percent or less to be re-circulated.",
"o": [
"30",
"40",
"50",
"60"
],
"a": 3,
"p": "403.2.1(2)",
"note": ""
},
{
"q": "All machinery rooms shall be provided with a minimum of __________ break-glass switches.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 0,
"p": "1106.6.1",
"note": ""
},
{
"q": "A __________ is required for systems containing 100 pounds of refrigerant.",
"o": [
"Flow meter",
"Capture system",
"Building official approval",
"Certificate of test"
],
"a": 3,
"p": "1110.7",
"note": ""
},
{
"q": "Restaurant fresh air intake screen openings shall not be more than __________ inch(es).",
"o": [
"¼",
"½",
"1",
"2"
],
"a": 2,
"p": "Table 401.5",
"note": ""
},
{
"q": "A condensate drainpipe for a 2-ton roof top may terminate __________.",
"o": [
"In a rain gutter",
"Into a street",
"On a sidewalk",
"Into a parking lot"
],
"a": 0,
"p": "307.2.1",
"note": ""
},
{
"q": "__________ pipe shall not be used for condensate drains.",
"o": [
"Black steel",
"Type \"K\" copper",
"Galvanized steel",
"PVC plastic"
],
"a": 0,
"p": "307.2.2",
"note": ""
},
{
"q": "The amount of commercial kitchen make-up air shall be __________.",
"o": [
"Fresh",
"Recirculated",
"Equal to the exhausted air",
"Plus or minus 5 percent of the required air"
],
"a": 2,
"p": "508.1",
"note": ""
},
{
"q": "Cooling towers shall be provided with a direct connection to a water supply through an individual float control valve. The plume discharge shall not be less than __________ feet away from ventilation inlets.",
"o": [
"20",
"3",
"4",
"5"
],
"a": 0,
"p": "908.3",
"note": ""
},
{
"q": "Steam piping shall not have __________ that reduce the capacity of the steam piping.",
"o": [
"Drip pockets",
"Arrestors",
"Shutoffs",
"Backflow preventers"
],
"a": 0,
"p": "1206.8",
"note": ""
},
{
"q": "A return line from a burner or pump to a supply tank shall enter the tank at the __________.",
"o": [
"Bottom",
"Top",
"Side",
"Left side only"
],
"a": 1,
"p": "1305.4",
"note": ""
},
{
"q": "A burner is connected to an outside above ground fuel oil supply tank at a point above the liquid level. A __________ valve is necessary as close as practicable to the shell of the tank.",
"o": [
"Steel",
"Shutoff",
"Antisiphon",
"Check"
],
"a": 2,
"p": "1301.4",
"note": ""
},
{
"q": "Which of the following is NOT a permitted joint for copper or copper-alloy tubing in a refrigeration system?",
"o": [
"Brazed",
"Flared",
"Threaded",
"Soldered"
],
"a": 2,
"p": "1108.6",
"note": ""
},
{
"q": "All systems containing more than 6.6 pounds of refrigerant in systems using positive-displacement compressors shall have __________ valves installed.",
"o": [
"Shutoff",
"Stop",
"Compression",
"Ball"
],
"a": 1,
"p": "1109.6.1",
"note": ""
},
{
"q": "Condensate waste and drain line shall not be less than __________ inch pipe size.",
"o": [
"½",
"¾",
"1",
"1 ½"
],
"a": 1,
"p": "307.2.2",
"note": ""
},
{
"q": "__________ or any hydrocarbon having a flash point of not less than 100°F is defined as a fuel oil.",
"o": [
"Kerosene",
"Oxygen",
"Ammonia",
"Caustic"
],
"a": 0,
"p": "202, see \"Fuel Oil\"",
"note": ""
},
{
"q": "Exhaust outlets that terminate above the roof, shall have the discharge opening located not less than __________ inches above the roof surface.",
"o": [
"18",
"36",
"40",
"48"
],
"a": 2,
"p": "506.3.13.1",
"note": ""
},
{
"q": "A device used for the transfer of heat from one medium to another is called a __________.",
"o": [
"Space heater",
"Heat exchanger",
"Central heating system",
"Generator"
],
"a": 1,
"p": "202, see \"Heat Exchanger\"",
"note": ""
},
{
"q": "A vent listed and labeled for use with oil-burning appliances that are listed for use with it, and gas-fired appliances that are listed for use with Type B vents, is a Type ____________ vent.",
"o": [
"B",
"BW",
"L",
"LW"
],
"a": 2,
"p": "202, see \"Vent: Type L vent\"",
"note": ""
},
{
"q": "A pipe connecting an approved fuel-fired appliance to a chimney or vent is a __________.",
"o": [
"Plenum",
"Vent",
"Vent connector",
"Pipe duct"
],
"a": 2,
"p": "202, see \"Vent Connector\"",
"note": ""
},
{
"q": "Factory-built appliance chimneys for medium-heat appliances producing flue gases having temperatures above __________°F measured at the entrance to the chimney shall comply with UL 959.",
"o": [
"350",
"500",
"1,000",
"1,400"
],
"a": 2,
"p": "805.5",
"note": ""
},
{
"q": "Where a combination potable water-heating and space-heating system requires water for space heating at temperatures higher than __________°F a temperature-actuated mixing valve that conforms to ASSE 1017 shall be provided.",
"o": [
"100",
"140",
"212",
"500"
],
"a": 1,
"p": "1002.2.2",
"note": ""
},
{
"q": "__________ air is air removed from conditioned space.",
"o": [
"Return",
"Exhaust",
"Re-circulated",
"Stale"
],
"a": 0,
"p": "202, see \"Return Air\"",
"note": ""
},
{
"q": "A product included in a list published by an organization acceptable to the code official whose listing states either that the product meets identified standards or has been tested and found suitable for a specified purpose is referred to as __________.",
"o": [
"Grade \"A\" quality",
"Safe",
"Listed",
"Good"
],
"a": 2,
"p": "202, see \"Listed\"",
"note": ""
},
{
"q": "An occupied warehouse measuring 40 feet by 50 feet by 12 feet high can store __________ pounds of R-22 at any one time.",
"o": [
"312",
"200",
"225",
"300"
],
"a": 0,
"p": "Table 1103.1",
"note": "40 × 50 × 12 = 24,000 cubic feet. 24,000 ÷ 1,000 = 24. 24 × 13 = 312 pounds."
},
{
"q": "Ammonia room ventilation is not required when __________.",
"o": [
"The room is equipped with a vapor detector that will automatically start the ventilation system",
"Refrigerant detectors are used",
"The room is equipped with multi-speed fans",
"None of the above"
],
"a": 0,
"p": "1106.3 Exception 1",
"note": ""
},
{
"q": "10-foot lengths of cast iron pipe shall have a maximum horizontal pipe support spacing of __________ feet.",
"o": [
"5",
"10",
"15",
"20"
],
"a": 1,
"p": "Table 305.4, see footnote b",
"note": ""
},
{
"q": "Ducts used to convey hazardous exhaust gases with temperatures less than 100°F shall have a minimum __________ inch(es) clearance to combustibles.",
"o": [
"1",
"6",
"12",
"18"
],
"a": 0,
"p": "Table 510.9.2",
"note": ""
},
{
"q": "The listed appliance requires 12-inch clearance. A 3.5-inch brick wall spaced one inch from the combustible wall will be installed. The closest a horizontal assembly may be located beneath the heat source is __________ inches.",
"o": [
"6",
"8",
"10",
"12"
],
"a": 0,
"p": "Table 308.4.2",
"note": ""
},
{
"q": "A gas-tight joint obtained by the joining of metal parts with metallic mixtures of alloys which melt at between 400°F (204°C) and 1,000°F (538°C) is a __________ joint.",
"o": [
"Brazed",
"Soldered",
"Welded",
"Glued"
],
"a": 1,
"p": "202, see \"Joint, Soldered\"",
"note": ""
},
{
"q": "Auxiliary drain pans shall have a minimum depth of 1 1/2 inches (38 mm) and shall not be less than __________ inches larger than unit or coil dimensions in width and length.",
"o": [
"3",
"4",
"2",
"5"
],
"a": 0,
"p": "307.2.3(1)",
"note": ""
},
{
"q": "Exhaust systems in bathrooms shall have the capacity to continuously exhaust a minimum of __________ cubic feet per minute.",
"o": [
"25",
"40",
"50",
"60"
],
"a": 0,
"p": "Table 403.3.2.3",
"note": ""
},
{
"q": "In office spaces, the minimum outdoor airflow rate in a breathing zone is __________ CFM per person.",
"o": [
"3",
"5",
"60",
"15"
],
"a": 1,
"p": "Table 403.3.1.1",
"note": ""
},
{
"q": "Equipment installed at grade level shall be supported on a level concrete slab or other approved material extending not less than __________ inches above adjoining grade.",
"o": [
"3",
"6",
"12",
"18"
],
"a": 0,
"p": "304.10",
"note": ""
},
{
"q": "Class 0 and Class 1 flexible air duct connectors shall not be used in duct systems containing air at temperatures in excess of __________°F.",
"o": [
"150°F",
"100°F",
"200°F",
"250°F"
],
"a": 3,
"p": "603.6.3",
"note": ""
},
{
"q": "Mechanical and gravity outside air intake openings shall be located not less than __________ feet from any hazardous contaminant.",
"o": [
"6",
"8",
"10",
"25"
],
"a": 2,
"p": "401.4(2)",
"note": ""
},
{
"q": "Opening sizes in louvres, grilles, and screens protecting air intake openings shall be __________.",
"o": [
"Not < 1/4 inch and not < 1/2 inch",
"Not < 1/4 inch and not > 1/2 inch",
"Not > 1/4 inch and not > 1/2 inch",
"Not > 1/4 inch and not < 1/2 inch"
],
"a": 1,
"p": "Table 401.5",
"note": ""
},
{
"q": "Air intake opening in louvres, grilles, and screens shall be __________.",
"o": [
"Large enough to accommodate 15 percent of the required fresh air",
"Protected against local weather conditions",
"Through the use of mechanical goose neck vents",
"Vented above 25 feet"
],
"a": 1,
"p": "401.5",
"note": ""
},
{
"q": "A 4-foot by 10-foot Type I hood double island canopy is used for extra-heavy-duty cooking. The minimum cfm's required of a fan to properly service the hood is __________.",
"o": [
"550",
"1,100",
"5,500",
"11,000"
],
"a": 3,
"p": "507.2.10.1",
"note": "10 linear feet × 550 cfm × 2 = 11,000 cfm."
},
{
"q": "The only time oxygen is allowed to be used as a test gas is __________.",
"o": [
"In the event of a medical evacuation",
"As directed in the NFPA",
"Never",
"When diluted with oil free dry nitrogen"
],
"a": 2,
"p": "1110.3.1",
"note": ""
},
{
"q": "Where ductwork is large enough to allow entry of personnel not less than __________.",
"o": [
"One approved opening having dimensions of not less than 20 inches by 20 inches shall be provided in the horizontal section and 2 in the top of vertical risers",
"One approved or listed opening having dimensions of not less than 22 inches by 20 inches shall be provided in the horizontal sections and in the top of vertical risers",
"Two approved opening having dimensions of not less than 22 inches by 20 inches shall be provided in the horizontal section and in the top of vertical risers",
"One approved opening having dimensions of not less than 30 inches by 20 inches shall be provided in the horizontal section and in the top of vertical risers"
],
"a": 1,
"p": "506.3.8.1",
"note": ""
},
{
"q": "The minimum duration of hydrostatic testing for hydronic piping systems is __________ minutes.",
"o": [
"5",
"15",
"30",
"20"
],
"a": 1,
"p": "1208.1",
"note": ""
},
{
"q": "Water is classified as refrigerant __________.",
"o": [
"Water is not a refrigerant",
"R-717",
"R-718",
"R-1250"
],
"a": 2,
"p": "Table 1103.1",
"note": ""
},
{
"q": "The fire damper rating required for a 2-hour fire-resistance-rated assembly is __________ hour(s).",
"o": [
"1",
"1.5",
"2",
"3"
],
"a": 1,
"p": "Table 607.3.2.1",
"note": ""
},
{
"q": "Which is correct for fuel oil piping ________?",
"o": [
"Return piping shall connect to the top of the fuel oil tank and valves shall be installed on return piping",
"Return piping shall connect to the bottom of the fuel oil tank and valves shall not be installed on return piping",
"Return piping shall connect to the top of the fuel oil tank and valves shall not be installed on inlet piping",
"Return piping shall connect to the top of the fuel oil tank and valves shall not be installed on return piping"
],
"a": 3,
"p": "1305.4",
"note": ""
},
{
"q": "__________ piping is not allowed for fuel oil piping.",
"o": [
"Clay",
"Brass",
"Copper",
"Steel"
],
"a": 0,
"p": "Table 1302.3",
"note": ""
},
{
"q": "Every steam boiler shall be equipped with a/an __________.",
"o": [
"Emergency cut-off switch",
"Boiler plate",
"Steam siphon valve",
"Bottom blowoff valve"
],
"a": 3,
"p": "1008.1",
"note": ""
},
{
"q": "R-410B is classified as a/an __________.",
"o": [
"Zeotrope",
"Azeotrope",
"Diatrope",
"Isotope"
],
"a": 0,
"p": "Table 1103.1",
"note": ""
},
{
"q": "Steam piping shall be installed to drain to the __________.",
"o": [
"Outside",
"Inside lowest level",
"Boiler or steam trap",
"Relief valve"
],
"a": 2,
"p": "1206.8",
"note": ""
},
{
"q": "Propane refrigerant is identified as __________.",
"o": [
"R-23",
"R-170",
"R-290",
"R-403B"
],
"a": 2,
"p": "Table 1103.1",
"note": ""
},
{
"q": "Piping to be embedded in concrete must be __________ prior to pouring concrete.",
"o": [
"Inspected",
"Pressure tested",
"Cleaned",
"Greased"
],
"a": 1,
"p": "1209.2",
"note": ""
},
{
"q": "An 18-inch diameter connector requires a minimum nominal galvanized thickness of __________ gage.",
"o": [
"16",
".043",
"24",
"26"
],
"a": 0,
"p": "Table 803.9(1)",
"note": ""
},
{
"q": "Condensate from all cooling coils and evaporators shall be conveyed from the drain pan outlet __________.",
"o": [
"To a sanitary sewer drain, storm sewer drain or French drain",
"Onto rooftops, so long as the unit is equipped with an auxiliary drain pan",
"To an approved place of disposal",
"Anywhere, so long as it does not create a public nuisance"
],
"a": 2,
"p": "307.2.1",
"note": ""
},
{
"q": "Aluminum tubing may not be used with __________.",
"o": [
"Most refrigerants",
"Fluorinated hydrocarbons",
"Methyl-chloride",
"Air"
],
"a": 2,
"p": "1107.3",
"note": ""
},
{
"q": "No __________ may be installed on fuel oil return piping.",
"o": [
"Fittings",
"Valves",
"Gauges",
"Lines"
],
"a": 1,
"p": "1305.4",
"note": ""
},
{
"q": "Rooms containing appliances requiring access shall be provided with a door and an unobstructed passageway measuring not less than __________ inches wide.",
"o": [
"24",
"30",
"32",
"36"
],
"a": 3,
"p": "306.2",
"note": ""
},
{
"q": "Exhaust outlets serving Type I hoods shall __________.",
"o": [
"Terminate not less than 40 inches above the roof surface",
"Have a lining thickness of at least 4 inches laid on a 1/2-inch bed.",
"Be at least 8 feet away from any combustible construction",
"Have a wall thickness of at least 0.518 inches"
],
"a": 0,
"p": "506.3.13.1",
"note": ""
},
{
"q": "Pressure relief devices, fusible plugs and purge systems located within the machinery room shall terminate outside the structure at a location not less than __________ feet above the adjoining grade level.",
"o": [
"12",
"15",
"18",
"20"
],
"a": 1,
"p": "1105.7",
"note": ""
},
{
"q": "Attics containing appliances requiring access must be provided with an opening and an unobstructed passageway __________.",
"o": [
"At least 30 inches high, 24 inches wide and not more than 22 feet in length measured along the centerline of the passageway from the opening to the appliance",
"At least 33 inches high, 22 inches wide and not more than 20 feet in length measured along the centerline of the passageway from the opening to the appliance",
"Large enough to allow an \"average\" adult access",
"Large enough to allow removal of the largest appliance"
],
"a": 3,
"p": "306.3",
"note": ""
},
{
"q": "Ordinarily, exhaust outlets cannot be located less than __________ feet horizontally from parts of the same or contiguous buildings, adjacent property lines and air intake openings into any building.",
"o": [
"8",
"9",
"10",
"11"
],
"a": 2,
"p": "506.3.13.3",
"note": ""
},
{
"q": "A single-wall metal chimney serving appliances which operate at temperatures between 1500°F and 1800°F should terminate __________ feet above the roof opening.",
"o": [
"3",
"10",
"18",
"20"
],
"a": 1,
"p": "Table 511.2",
"note": ""
},
{
"q": "Liquid adhesive coatings used on filters must have a flash point not lower than __________°F.",
"o": [
"325",
"335",
"345",
"355"
],
"a": 0,
"p": "605.1",
"note": ""
},
{
"q": "Makeup air shall be supplied during the operation of commercial kitchen exhaust systems that are provided for commercial cooking appliances. The amount of makeup air supplied to the building from all sources shall always be approximately equal to the amount of __________.",
"o": [
"Air required for the cooking operation",
"Air required for the cooking operation plus 5 percent",
"Air so as to not require a negative air flow",
"Exhaust air for all exhaust systems of the building"
],
"a": 3,
"p": "508.1",
"note": ""
},
{
"q": "A certificate of test must be provided for all systems containing __________ pounds or more of refrigerant.",
"o": [
"50",
"55",
"70",
"75"
],
"a": 1,
"p": "1110.7",
"note": ""
},
{
"q": "Plastic pipe or tubing used to pipe heating panels must be rated __________.",
"o": [
"100 psi at 180°F",
"110 psi at 180°F",
"100 psi at 190°F",
"110 psi at 190°F"
],
"a": 0,
"p": "1209.1",
"note": ""
},
{
"q": "Return piping must connect to the __________ of the fuel oil tank.",
"o": [
"Outside",
"Inside",
"Top",
"Bottom"
],
"a": 2,
"p": "1305.4",
"note": ""
},
{
"q": "The Type I medium duty single island canopy hood is 3 feet by 8 feet. The minimum air flow required when deep-fat frying is __________ CFMs.",
"o": [
"4,000",
"2,500",
"3,000",
"3,500"
],
"a": 0,
"p": "507.2.10.3",
"note": "500 cfm × 8 linear feet = 4,000 cfm."
},
{
"q": "Hydronic piping systems must be tested __________ times the maximum system design pressure, but not less than 100 psi.",
"o": [
"Hydrometrically at one and three-quarters",
"Hydrometrically at one and one-half",
"Hydrostatically at one and three-quarters",
"Hydrostatically at one and one-half"
],
"a": 3,
"p": "1208.1",
"note": ""
},
{
"q": "The minimum clearance to combustibles for the Type I Hood is __________ inches.",
"o": [
"12",
"18",
"24",
"36"
],
"a": 1,
"p": "507.2.6",
"note": ""
},
{
"q": "Exhaust outlets that terminate above the roof shall have a discharge opening located not less than __________ inches above the roof surface.",
"o": [
"18",
"24",
"40",
"60"
],
"a": 2,
"p": "506.3.13.1",
"note": ""
},
{
"q": "Where equipment requiring access is installed on a roof at a height exceeding __________ feet, such access shall be provided by an interior or exterior means of access.",
"o": [
"6",
"10",
"16",
"20"
],
"a": 2,
"p": "306.5",
"note": ""
},
{
"q": "Smoke detectors listed for use in air distribution systems shall be located downstream of the air filters and ahead of any branch connections in air supply systems having the capacity greater than __________ cubic feet per minute.",
"o": [
"2,000",
"2,500",
"3,000",
"3,500"
],
"a": 0,
"p": "606.2.1",
"note": ""
},
{
"q": "Condensate from __________ ton air conditioning units must discharge to an approved location.",
"o": [
"3",
"4",
"5",
"All"
],
"a": 3,
"p": "307.2.1",
"note": ""
},
{
"q": "Inside or above-ground tanks are permitted to have shutoff valves installed __________.",
"o": [
"At the tank",
"On the fuel-oil supply line at the exit of the building",
"All of the above",
"None of the above"
],
"a": 0,
"p": "1307.1",
"note": ""
},
{
"q": "Truss members and components shall not be cut, drilled, notched, spliced or otherwise altered in any way without the written concurrence and approval of ____________.",
"o": [
"The building official",
"The truss manufacturer",
"A registered design professional",
"The general contractor"
],
"a": 2,
"p": "[BS] 302.4",
"note": ""
},
{
"q": "When using a(n) __________ tank, valves cannot be installed on return piping.",
"o": [
"Fuel oil",
"Above-ground",
"Below-ground",
"Inside"
],
"a": 0,
"p": "1305.4",
"note": ""
},
{
"q": "The 4 foot by 10-foot heavy duty single island hood requires a minimum airflow of __________ CFM's.",
"o": [
"Less than 4,500",
"Between 4,500 and 5,000",
"Between 5,000 and 5,500",
"More than 5,500"
],
"a": 3,
"p": "507.2.10.2",
"note": "10 linear feet × 600 cfm = 6,000 cfm."
},
{
"q": "Supply piping shall connect to the __________ of the fuel oil tank.",
"o": [
"Top",
"Middle",
"Bottom",
"Side"
],
"a": 0,
"p": "1305.3",
"note": ""
},
{
"q": "All horizontal sections of condensate receiver drain piping shall be installed at a slope of __________ percent.",
"o": [
"25",
"10",
"5",
"1"
],
"a": 3,
"p": "307.2.1",
"note": ""
},
{
"q": "Where a damper is installed within a duct, a smoke detector shall be installed within __________ feet of the damper.",
"o": [
"1.5",
"2",
"3",
"5"
],
"a": 3,
"p": "607.3.3.2(1)",
"note": ""
},
{
"q": "Hydronic piping systems shall be tested at not less than __________ psi.",
"o": [
"100",
"150",
"200",
"250"
],
"a": 0,
"p": "1208.1",
"note": ""
},
{
"q": "Ordinarily, exhaust outlets cannot be located less than __________ feet from property lines when conveying fumes.",
"o": [
"10",
"15",
"30",
"40"
],
"a": 2,
"p": "501.3.1(1)",
"note": ""
},
{
"q": "A single-wall metal chimney serving high-heat appliances must __________.",
"o": [
"Terminate 10 feet above the roof opening",
"Have a lining thickness of at least 4 ½-inches laid on a 4 ½-inch bed",
"Be at least four feet away from any combustible construction",
"Have a wall thickness of at least 0.217 inches"
],
"a": 1,
"p": "Table 511.2",
"note": ""
},
{
"q": "Exhaust from mechanical ventilation systems must terminate outside the structure at a location at least __________ feet from a property line.",
"o": [
"10",
"12",
"15",
"20"
],
"a": 3,
"p": "1105.6.1",
"note": ""
},
{
"q": "A refueling operation in a private garage requires two permanent openings that shall communicate directly with the outdoors and shall have a minimum free area of __________ square foot per 1,000 cubic feet of garage volume.",
"o": [
"¼",
"½",
"¾",
"1"
],
"a": 1,
"p": "304.5.1.1",
"note": ""
},
{
"q": "The water-gauge glass shall be installed so that the __________ is at the normal boiler water level.",
"o": [
"Sight glass",
"Top point",
"Midpoint",
"Low point"
],
"a": 2,
"p": "1010.2.1",
"note": ""
},
{
"q": "ABS pipe shall have a maximum vertical pipe support spacing of __________ feet.",
"o": [
"5",
"10",
"15",
"20"
],
"a": 1,
"p": "Table 305.4",
"note": ""
},
{
"q": "Refrigeration units and systems shall be provided with approved emergency __________ in accordance with the Florida Fire Prevention Code.",
"o": [
"Labels",
"Charts",
"Signs",
"All of the above"
],
"a": 3,
"p": "1106.7",
"note": ""
},
{
"q": "The OEL for R-134a is __________.",
"o": [
"1,000",
"2,500",
"300",
"50"
],
"a": 0,
"p": "Table 1103.1",
"note": ""
}
]
},
{
"id": "fbc-energy-2026",
"title": "Florida Building Code, Energy Conservation, 2026",
"refLabel": "Code section",
"questions": [
{
"q": "A steam type heating system has a fluid design operating temperature of 275°F and a nominal pipe diameter of one inch. The minimum pipe insulation shall be ___________ inches.",
"o": [
"2.0",
"3.0",
"4.0",
"5.0"
],
"a": 2,
"p": "Table C403.2.10",
"note": ""
},
{
"q": "A steam type heating system has a fluid design operating temperature of 275°F and a nominal pipe diameter of one- and one-half inches. The minimum pipe insulation should be ___________ inches.",
"o": [
"1.5",
"2.5",
"3.5",
"4.5"
],
"a": 3,
"p": "Table C403.2.10",
"note": ""
},
{
"q": "Residential sliding glass doors shall have an air infiltration rate of no more than ___________ cfm per square foot.",
"o": [
"0.2",
"0.3",
"0.4",
"0.5"
],
"a": 1,
"p": "R402.4.3",
"note": ""
},
{
"q": "The estimated total cooling of a central air conditioner in Btu's during its normal usage period for cooling (not to exceed 12 months) divided by the total electric energy input in watt-hours during the same period is called the ___________ Energy Efficiency Ratio.",
"o": [
"Average",
"Estimated",
"Real",
"Seasonal"
],
"a": 3,
"p": "Trade knowledge (see Commercial Index, \"Seasonal Energy Efficiency Ratio (SEER)\")",
"note": ""
},
{
"q": "The outer jacket of a flexible duct section ___________ be interposed between the flange of the duct collar fitting and the flexible duct.",
"o": [
"Shall not",
"Shall",
"Requires flame protection to",
"And a snap lock must"
],
"a": 0,
"p": "Table C403.2.9.2 (\"Duct outer jacket to duct collar fitting\")",
"note": ""
},
{
"q": "The maximum air leakage in CFM's for a 3 ft. by 7 ft. commercial glazed swinging entrance door is ___________.",
"o": [
".4",
"21",
".6",
"6.3"
],
"a": 1,
"p": "Table C402.5.2",
"note": "Door area: 3 ft × 7 ft = 21 sq ft. 21 sq ft × 1.00 maximum rate per sq ft = 21 cfm."
},
{
"q": "Opaque swinging doors require a U-value of ___________ when installed in a climate zone 3, group R.",
"o": [
"U-0.71",
"U-0.61",
"U-0.51",
"U-0.41"
],
"a": 1,
"p": "Table C402.1.4",
"note": ""
},
{
"q": "Supply and return ducts in attics shall be insulated to a minimum of ___________ where 3 inches in diameter and greater.",
"o": [
"R-6",
"R-8",
"R-4",
"R-4.2"
],
"a": 1,
"p": "R403.3.1",
"note": ""
},
{
"q": "Energy compliance is made part of the plans and requires certification by the ___________.",
"o": [
"Contractor",
"Engineer",
"Building's Owner",
"Code Official"
],
"a": 3,
"p": "C103.2 and R103.2",
"note": ""
},
{
"q": "Mass common walls require a minimum R-value of ___________.",
"o": [
"30",
"19",
"11",
"6"
],
"a": 3,
"p": "R402.2.14",
"note": ""
},
{
"q": "When using R-value in thermal resistance designations, the term R-value means ___________.",
"o": [
"The reverse of the time rate of heat flow through a body from one of its bounding surfaces to the other surface for a unit temperature difference between the two surfaces under steady state conditions per unit area",
"The inverse of the time rate flow through a body from one of its bounding surfaces to the other surface for a unit temperature difference between the two surfaces under steady state conditions per unit area",
"The inverse of the time rate of heat flow through a body from one of its bounding surfaces to the other surface for a unit temperature difference between the two surfaces, under steady state conditions per unit area",
"The reverse of time rate of heat flow through a body from one of its bounding surfaces to the other surface for a unit temperature difference between the two surfaces under steady state conditions per unit area"
],
"a": 2,
"p": "C202 and R202, \"R-Value (thermal resistance)\"",
"note": ""
},
{
"q": "___________ does not require code compliance by license or registration.",
"o": [
"Condominiums",
"Apartments",
"Single family residential",
"Commercial buildings"
],
"a": 2,
"p": "R103.1.1.1.1",
"note": ""
},
{
"q": "Duval County is in moisture regime ___________.",
"o": [
"2A",
"1A",
"3D",
"4F"
],
"a": 0,
"p": "Table C301.1 and Table R301.1",
"note": ""
},
{
"q": "A wood house built in climate zone 3 will require exterior wood frame walls to have an R-value of ___________.",
"o": [
"11",
"13",
"16",
"20"
],
"a": 3,
"p": "Table R402.1.2",
"note": ""
},
{
"q": "The coefficient of heat transmission (air to air) through a building component or assembly, equal to the time rate of heat flow per unit area and unit temperature difference between the warm side and cold side air films is referred to as ___________.",
"o": [
"Thermal conductance",
"Thermal efficiency",
"U-factor",
"Thermal resistance"
],
"a": 2,
"p": "C202 and R202, \"U-Factor (Thermal Transmittance)\"",
"note": ""
},
{
"q": "___________ shall not contain electrical, plumbing or mechanical systems which have been designed to accommodate the future installation of heating or cooling equipment.",
"o": [
"A Shell",
"Temporary structures",
"Residential residences",
"Low energy buildings"
],
"a": 3,
"p": "C101.4.2.3 and R101.4.2.4",
"note": ""
},
{
"q": "___________ is defined as, the basement walls, exterior walls, floor, roof, and any other building elements that enclose conditioned space. This boundary also includes the boundary between conditioned space and exempt or unconditioned space.",
"o": [
"Low energy building",
"Building thermal envelope",
"Shell",
"None of the above"
],
"a": 1,
"p": "C202 and R202, \"Building Thermal Envelope\"",
"note": ""
},
{
"q": "___________ is the ratio of the solar heat gain entering the space through the fenestration assembly to the incident solar radiation. Solar heat gain includes directly transmitted solar heat and absorbed solar radiation which is then reradiated, conducted or convected into the space.",
"o": [
"Thermal conduction",
"Solar heat gain coefficiency",
"SEER ratio",
"None of the above"
],
"a": 1,
"p": "C202 and R202, \"Solar Heat Gain Coefficient (SHGC)\"",
"note": ""
},
{
"q": "The U Factor for an uninsulated metal door is ___________.",
"o": [
".7 0",
"1.10",
".50",
"1.20"
],
"a": 3,
"p": "Table C303.1.3(2) and Table R303.1.3(2)",
"note": ""
},
{
"q": "Broward County is in the ___________ designation for climate zone, moisture regime and warm humid designation.",
"o": [
"2A warm-humid",
"1A warm-humid",
"1A humid",
"1A"
],
"a": 1,
"p": "Table C301.1 and Table R301.1",
"note": ""
},
{
"q": "The default glazed fenestration U-factor for a double pane metal skylight is ___________.",
"o": [
"1.10",
"1.30",
"1.75",
"2.00"
],
"a": 1,
"p": "Table C303.1.3(1) and R303.1.3(1)",
"note": ""
},
{
"q": "The thickness of blown-in or sprayed roof/ceiling insulation (fiberglass or cellulose) shall be written on markers that are installed at least one for every ___________ square feet throughout the attic space.",
"o": [
"30",
"100",
"300",
"1000"
],
"a": 2,
"p": "C303.1.1.1 and R303.1.1.2.1",
"note": ""
},
{
"q": "___________ is energy from renewable energy resources harvested at the building site.",
"o": [
"On-site renewable energy",
"Recycled energy",
"Reciprocating energy",
"Low energy consumption"
],
"a": 0,
"p": "C202, \"On-Site Renewable Energy\"",
"note": ""
},
{
"q": "Mechanical system piping in residential homes capable of carrying fluids above 105°F or below 55°F shall be insulated to a minimum of ___________.",
"o": [
"R-2",
"R-3",
"R-6",
"R-8"
],
"a": 1,
"p": "R403.4",
"note": ""
},
{
"q": "The skylight area in commercial buildings shall not be greater than ___________ percent of the gross roof area.",
"o": [
"3",
"4",
"5",
"6"
],
"a": 0,
"p": "C402.4.1",
"note": ""
},
{
"q": "HVAC systems serving zones that are over ___________ square feet or that span more than one floor shall be divided into isolation areas.",
"o": [
"10,000",
"15,000",
"20,000",
"25,000"
],
"a": 3,
"p": "C403.2.4.4",
"note": ""
},
{
"q": "When crawl space is not vented to the outside, the wall shall be permitted to be insulated and all joints of the vapor retarder shall overlap by ___________ inches and be sealed or taped.",
"o": [
"2",
"4",
"6",
"8"
],
"a": 2,
"p": "R402.2.11.1",
"note": ""
},
{
"q": "The R-value of R-11 insulation compressed 60% of its original thickness shall be ___________.",
"o": [
"10",
"9",
"8",
"7"
],
"a": 2,
"p": "Table R303.2.1.1",
"note": ""
},
{
"q": "Air-handling units shall NOT be allowed in attics if ___________.",
"o": [
"The service panel of the equipment is located within 6 ft of an attic access",
"A device is installed to alert the owner or shut down the unit when the condensation drain is not working properly",
"The attic access opening is of sufficient size to replace the air handler",
"The total leakage is greater than or equal to 4 cubic feet per minute per 100 square feet"
],
"a": 3,
"p": "R403.3.6",
"note": ""
},
{
"q": "When installing two layers of bulk or board insulation, ___________.",
"o": [
"The larger R-value shall be the total R-value",
"The R-values of each material shall be added together and divided by two (2) for a total R-value",
"The R-values of each material shall be added together for a total R-value",
"The R-values of each material shall be divided by their respective thicknesses and added together for a total R-value"
],
"a": 2,
"p": "R303.1.1.1.2",
"note": ""
}
]
},
{
"id": "osha-29cfr1926",
"title": "OSHA Construction, 29 CFR 1926",
"refLabel": "Section",
"questions": [
{
"q": "The minimum distance between side rails for all portable ladders shall not be less than ____________ inches.",
"o": [
"11 ½",
"12",
"14",
"16"
],
"a": 0,
"p": "1926.1053 (a)(4)(ii)",
"note": ""
},
{
"q": "A stairway, ladder, ramp or other safe means of egress shall be located in trench excavations that are ____________ feet or more in depth so as to require no more than ____________ feet of lateral travel for employees.",
"o": [
"4; 30",
"5; 30",
"4; 25",
"5; 25"
],
"a": 2,
"p": "1926.651 (c)(2)",
"note": ""
},
{
"q": "Stairways that will not be a permanent part of the structure on which construction work is being performed shall have landings of not less than ____________ inches in the direction of travel.",
"o": [
"22",
"30",
"36",
"24"
],
"a": 1,
"p": "1926.1052 (a)(1)",
"note": ""
},
{
"q": "Toeboards, when used as falling object protection, shall be a minimum of __________ inches in vertical height.",
"o": [
"3 ½",
"4",
"6",
"8"
],
"a": 0,
"p": "1926.502 (j)(3)",
"note": ""
},
{
"q": "Scaffold fabricated planks and platforms shall be designed for a working load of __________ pounds per square foot (psf), if considered light duty.",
"o": [
"15",
"20",
"25",
"50"
],
"a": 2,
"p": "Subpart L, Appendix A 1(c)",
"note": ""
},
{
"q": "A scaffold designed for 75 pounds per square foot (psf) is classified as __________.",
"o": [
"Light-duty",
"Medium-duty",
"Heavy-duty",
"One-person"
],
"a": 2,
"p": "Subpart L, Appendix A 1(c)",
"note": ""
},
{
"q": "An extra-heavy-duty type 1A metal or plastic ladder shall sustain at least __________ times the maximum intended load.",
"o": [
"2",
"2.5",
"4",
"3.3"
],
"a": 3,
"p": "1926.1053 (a)(1)(i)",
"note": ""
},
{
"q": "A bricklayer's square scaffold load shall not exceed __________ pounds per square feet.",
"o": [
"25",
"50",
"75",
"100"
],
"a": 1,
"p": "Subpart L, Appendix A 2(e)",
"note": ""
},
{
"q": "OSHA requires an employer to provide a \"training program\" for each employee __________.",
"o": [
"Using ladders and stairways",
"Working with toxic substances",
"Working in excavations",
"Using scaffolding"
],
"a": 0,
"p": "1926.1060 (a)",
"note": ""
},
{
"q": "Cord sets and receptacles which are fixed and not exposed to damage shall be tested at intervals not exceeding __________ months.",
"o": [
"2",
"3",
"4",
"6"
],
"a": 3,
"p": "1926.404 (b)(1)(iii)(E)(4)",
"note": ""
},
{
"q": "When portable ladders are used for access to an upper landing surface, the ladder side rails shall extend at least __________ feet above the upper landing surface to which the ladder is used to gain access.",
"o": [
"3",
"4",
"5",
"6"
],
"a": 0,
"p": "1926.1053 (b)(1)",
"note": ""
},
{
"q": "Personnel hoistway doors or gates shall be not less than __________ high.",
"o": [
"4 feet 6 inches",
"6 feet 6 inches",
"8 feet 6 inches",
"None of the above"
],
"a": 1,
"p": "1926.552 (c)(4)",
"note": ""
},
{
"q": "The minimum illumination for indoor corridors during construction shall be __________ foot-candles.",
"o": [
"3",
"5",
"10",
"30"
],
"a": 1,
"p": "1926.56, Table D-3",
"note": ""
},
{
"q": "The span between hangers for plank-type platforms shall not exceed __________ feet.",
"o": [
"6",
"8",
"10",
"12"
],
"a": 2,
"p": "Subpart L, Appendix A 2(p)(4)",
"note": ""
},
{
"q": "Bricklayers square scaffolds shall not exceed __________ tiers in height.",
"o": [
"2",
"3",
"4",
"5"
],
"a": 1,
"p": "1926.452 (e)(4)",
"note": ""
},
{
"q": "Where toeboards are used for falling object protection, the toeboard shall be capable of withstanding, without failure, a force of at least __________ pounds applied in any downward or horizontal direction.",
"o": [
"15",
"25",
"50",
"100"
],
"a": 2,
"p": "1926.451(h)(4)(i)",
"note": ""
},
{
"q": "Fixed ladders without cages or wells shall have a clear width to the nearest permanent object of at least __________ inches on each side of the centerline of the ladder.",
"o": [
"7",
"12",
"15",
"18"
],
"a": 2,
"p": "1926.1053 (a)(17)",
"note": ""
},
{
"q": "Rungs, cleats and steps of portable ladders (except for special applications such as stepstools) shall be spaced not less than __________ inches apart, nor more than __________ inches.",
"o": [
"8; 11",
"9; 14",
"10; 14",
"12; 16"
],
"a": 2,
"p": "1926.1053 (a)(3)(i)",
"note": ""
},
{
"q": "Wire rope shall not be used for material handling if in any length of __________ diameter(s) the total number of visible broken wires exceeds 10% of the total number of wires.",
"o": [
"12",
"18",
"10",
"8"
],
"a": 3,
"p": "1926.251 (c)(4)(iv)",
"note": ""
},
{
"q": "The minimum illumination of general construction area lighting is __________ foot-candles.",
"o": [
"3",
"5",
"10",
"30"
],
"a": 1,
"p": "1926.56, Table D-3",
"note": ""
},
{
"q": "All new safety nets shall meet accepted performance standards of __________.",
"o": [
"17,500 foot-pounds minimum impact resistance",
"24,000 foot-pounds minimum impact resistance",
"Withstand five 200-pound sacks dropped simultaneously from a height of 25 feet",
"10,000-pound rope tensile strength"
],
"a": 0,
"p": "1926.105 (d)",
"note": ""
},
{
"q": "The contents of the first aid kit shall be placed in a weatherproof container with individual sealed packages for each type of item, and shall be checked by the employer before being sent out on each job and at least __________ on each job to ensure that the expended items are replaced.",
"o": [
"Daily",
"Weekly",
"Monthly",
"Annually"
],
"a": 1,
"p": "1926.50 (d)(2)",
"note": ""
},
{
"q": "If the personnel hoist wire rope speed is 300 feet per minute, the minimum rope safety factor must be __________.",
"o": [
"9.20",
"9.50",
"9.75",
"10.00"
],
"a": 0,
"p": "1926.552 (c)(14)(iii)",
"note": ""
},
{
"q": "The use of non-self-supporting ladders shall be at such an angle that the horizontal distance from the top support to the foot of the ladder is approximately __________ of the working length of the ladder.",
"o": [
"One-half",
"One-quarter",
"Three quarters",
"Seven eighths"
],
"a": 1,
"p": "1926.1053 (b)(5)(i)",
"note": ""
},
{
"q": "Stairs shall be installed between __________ and __________ degrees horizontal.",
"o": [
"20; 40",
"20; 50",
"20; 30",
"30; 50"
],
"a": 3,
"p": "1926.1052 (a)(2)",
"note": ""
},
{
"q": "Each employee on walking/working surfaces shall be protected from falling through holes, including skylights, by covers capable of supporting, without failure __________ that may be imposed on the cover at any one time.",
"o": [
"At least twice the weight of employees, equipment and materials",
"An 800-pound load",
"A force of at least 200 pounds",
"A force of at least 150 pounds"
],
"a": 0,
"p": "1926.501 (b)(4)(ii) & 1926.502(i)(2)",
"note": ""
},
{
"q": "Class II hazardous locations are those that are hazardous because of the presence of __________.",
"o": [
"Combustible dust",
"Ignitable fibers",
"Flammable liquids",
"Explosives"
],
"a": 0,
"p": "1926.449",
"note": ""
},
{
"q": "Combustible materials shall be piled with regard to the stability of the piles and in no case shall be higher than __________ feet.",
"o": [
"12",
"14",
"16",
"20"
],
"a": 3,
"p": "1926.151 (c)(1)",
"note": ""
},
{
"q": "OSHA requires that for a structural steel assembly, at no time shall there be more than __________ feet or __________ floors, whichever is less, of unfinished bolting or welding above the foundation.",
"o": [
"20; 2",
"24; 2",
"30; 3",
"48; 4"
],
"a": 3,
"p": "1926.754 (b)(2)",
"note": ""
},
{
"q": "The term \"ROPS\" means __________.",
"o": [
"Regional Operating Standards",
"Required Operating Steps",
"Rollover Protective Structures",
"None of the above"
],
"a": 2,
"p": "1926.1002",
"note": ""
},
{
"q": "The maximum allowable slope for Type A soil for a simple slope in an excavation of 20 feet or less in depth is __________.",
"o": [
"1: 1",
"2: 1",
"½: 1",
"¾: 1"
],
"a": 3,
"p": "Subpart P, Appendix B, Table B-1 Maximum Allowable Slopes",
"note": ""
},
{
"q": "When employees are required to be in trenches of __________ feet or more, an adequate means of egress such as a ladder, stairway or ramp shall be provided.",
"o": [
"3",
"4",
"5",
"6"
],
"a": 1,
"p": "1926.651 (c)(2)",
"note": ""
},
{
"q": "Openings are defined as a gap or void __________ through which employees can fall to a lower level.",
"o": [
"12 inches or less in its least dimension in a floor",
"30 inches or more high and 18 inches or more wide in a wall or partition",
"Less than 12 inches but more than 1 inch in its least dimension in a floor",
"12 inches or more in its greatest dimension in a floor"
],
"a": 1,
"p": "See \"Opening\" in Glossary or 1926.500(b)",
"note": ""
},
{
"q": "The top edge height of top rails, or equivalent guardrail system members, shall be __________ inches.",
"o": [
"30",
"36",
"42",
"48"
],
"a": 2,
"p": "1926.502 (b)(1)",
"note": ""
},
{
"q": "The use of spiral stairways that will not be a permanent part of the structure on which construction work is being performed is __________.",
"o": [
"Permitted",
"Prohibited",
"Prohibited except with the permission of the building official",
"Permitted if the stairway is at least 7 feet in diameter"
],
"a": 1,
"p": "1926.1051 (a)(1)",
"note": ""
},
{
"q": "One toilet shall be provided at the construction jobsite for a maximum of __________ employees.",
"o": [
"5",
"10",
"15",
"20"
],
"a": 3,
"p": "1926.51, Table D-1",
"note": ""
},
{
"q": "A Class C fire is a fire caused by __________.",
"o": [
"Combustible metal",
"Flammable liquid",
"Trash",
"Electrical equipment"
],
"a": 3,
"p": "Subpart F, Table F-1 Fire Extinguishers Data",
"note": ""
},
{
"q": "When materials are dropped more than __________ feet outside the exterior walls of a building, an enclosed chute shall be used.",
"o": [
"10",
"15",
"20",
"25"
],
"a": 2,
"p": "1926.252 (a)",
"note": ""
},
{
"q": "Material shall not be stored indoors within __________ inches of a fire door opening.",
"o": [
"24",
"30",
"36",
"48"
],
"a": 2,
"p": "1926.151 (d)(7)",
"note": ""
},
{
"q": "Scaffold planking that is nominal two inches thick shall be used for a __________ psf workload at a maximum span of __________ feet.",
"o": [
"25; 10",
"50; 8",
"75; 6",
"25; 8"
],
"a": 3,
"p": "Subpart L, Appendix A, Scaffold Specifications, (1)(b)(i), Table",
"note": ""
},
{
"q": "OSHA requires that a safety factor based on load and speed be used in hoist cables. The safety factor for a cable with a speed of 200 feet per minute is __________.",
"o": [
"7.00",
"6.65",
"7.65",
"8.60"
],
"a": 3,
"p": "1926.552 (c)(14)(iii)",
"note": ""
},
{
"q": "Safety belt lanyards used for employee safeguarding shall have a minimum breaking strength of __________ pounds.",
"o": [
"1,000",
"4,000",
"5,000",
"5,400"
],
"a": 3,
"p": "1926.104 (d)",
"note": ""
},
{
"q": "The proper maintenance for a carbon dioxide type fire extinguisher is to __________.",
"o": [
"Discharge annually and recharge",
"Check pressure gauge monthly",
"Check pressure gauge annually",
"Weigh semi-annually"
],
"a": 3,
"p": "Subpart F, Table F-1 Fire Extinguishers Data",
"note": ""
},
{
"q": "No more than __________ gallons of flammable or combustible liquids shall be stored in a room outside of an approved storage cabinet.",
"o": [
"10",
"15",
"20",
"25"
],
"a": 3,
"p": "1926.152 (b)(1)",
"note": ""
},
{
"q": "Exposure to impulsive or impact noise shall not exceed __________ dBA peak sound pressure level.",
"o": [
"92",
"110",
"140",
"188"
],
"a": 2,
"p": "1926.52 (e)",
"note": ""
},
{
"q": "Simple slope-short-term excavations in Type A soil with a maximum depth of 12 feet shall have a maximum allowable slope of __________.",
"o": [
"1: 1",
"2: 1",
"¾: 1",
"½: 1"
],
"a": 3,
"p": "Subpart P, Appendix B, Table B-1; Figure B-1 Slope Configurations; Figure B-1.1 Excavations made in Type A Soil",
"note": ""
},
{
"q": "The ratio of the ultimate breaking strength of a piece of material or equipment to the actual working stress when in use is known as the __________.",
"o": [
"Occupational hazard",
"Unstructibility",
"Condition of protection",
"Safety factor"
],
"a": 3,
"p": "See \"Safety Factor\" in Glossary or 1926.32(n)",
"note": ""
},
{
"q": "Wire, synthetic or fiber rope used for scaffold suspension shall be capable of supporting at least __________ times the rated load.",
"o": [
"6",
"4",
"3",
"2"
],
"a": 0,
"p": "1926.451 (a)(4)",
"note": ""
},
{
"q": "The proper maintenance for a multi-purpose ABC dry chemical stored pressure fire extinguisher is to __________.",
"o": [
"Check pressure gauge monthly",
"Discharge annually and recharge",
"Weigh semi-annually",
"Check pressure gauge and condition of dry chemical annually"
],
"a": 3,
"p": "Subpart F, Table F-1 Fire Extinguishers Data",
"note": ""
},
{
"q": "Metal tubular frame scaffolds, including components such as braces, brackets, trusses, screws legs, ladders, etc. shall be designed, constructed and erected to safely support its own weight and at least __________ times the maximum intended load applied.",
"o": [
"6",
"2",
"3",
"4"
],
"a": 3,
"p": "1926.451 (a)(1)",
"note": ""
},
{
"q": "The maximum span of 2\" x 10\" undressed lumber on a scaffold when loaded with 50 psf shall be __________ feet.",
"o": [
"5",
"6",
"10",
"8"
],
"a": 3,
"p": "Subpart L, Appendix A (1)(b)(i), Table",
"note": ""
},
{
"q": "On construction sites, a fire extinguisher rated not less than 2A shall be provided for each __________ square feet of the protected building area, or major fraction thereof.",
"o": [
"1,000",
"2,000",
"3,000",
"4,000"
],
"a": 2,
"p": "1926.150 (c)(1)(i)",
"note": ""
},
{
"q": "Potable drinking water, per OSHA, requires that __________.",
"o": [
"If a container is used it shall be equipped with a tap",
"A common drinking cup is allowed if washed",
"Single serving cups do not have to be provided",
"Open containers can be used if single serving cups are provided"
],
"a": 0,
"p": "1926.51 (a)(2)",
"note": ""
},
{
"q": "A safety belt lanyard shall provide for a fall not greater than __________ feet.",
"o": [
"3",
"6",
"12",
"15"
],
"a": 1,
"p": "1926.104 (d)",
"note": ""
},
{
"q": "The maximum allowable height of a horse scaffold shall be two tiers or __________ feet.",
"o": [
"4",
"8",
"12",
"10"
],
"a": 3,
"p": "1926.452 (f)(1)",
"note": ""
},
{
"q": "When using carpenters' bracket scaffolds, the __________.",
"o": [
"Brackets shall be spaced a maximum of 8 feet",
"Bolts used to attach shall be not less than 5/8 inches in diameter",
"Tools and materials shall not exceed 75 pounds",
"All of the above"
],
"a": 3,
"p": "Subpart L, Appendix A, Scaffold Specifications, Paragraph (2)(g)(2), (2)(g)(3), and (2)(g)(4)",
"note": ""
},
{
"q": "When a material hoist tower is not enclosed, the hoist platform shall __________.",
"o": [
"Be caged on all sides",
"Have ½-inch mesh number 16 U.S. gage wire covering",
"Have a five-foot enclosure at ground level",
"All of the above"
],
"a": 0,
"p": "1926.552 (b)(5)(ii)",
"note": ""
},
{
"q": "Employees cannot be subjected to noise levels higher than __________ dBA for more than four hours per day.",
"o": [
"95",
"97",
"102",
"105"
],
"a": 0,
"p": "1926.52, Table D-2",
"note": ""
},
{
"q": "The range of maximum intended working loads for light to heavy-duty Independent Wood Pole Scaffolds shall be __________ pounds per square foot (psf).",
"o": [
"20 – 75",
"25 – 70",
"25 – 75",
"25 – 50"
],
"a": 2,
"p": "Subpart L, Appendix A, Scaffold Specifications, 2(a) Pole Scaffolds, Table: Independent Wood Pole Scaffolds",
"note": ""
},
{
"q": "Safety nets shall be provided when workplaces are more than __________ feet above the ground or water surface.",
"o": [
"6",
"8",
"10",
"25"
],
"a": 3,
"p": "1926.105 (a)",
"note": ""
},
{
"q": "No more than __________ employee(s) shall occupy any given eight feet of a form scaffold at any one time.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"p": "Subpart L, Appendix A, Scaffold Specifications, 2(g)(4)",
"note": ""
},
{
"q": "Given the following: 1 ½ hours noise exposure at 90 dBA; ½ hour noise exposure at 100 dBA; ¼ hour noise exposure at 110 dBA. If your employees are exposed to all of the above noise levels each workday, the \"Equivalent Noise Exposure Factor\" __________.",
"o": [
"Exceeds unity, therefore the noise exposure is within permissible levels",
"Exceeds unity, therefore the noise exposure is not within permissible levels",
"Does not exceed unity, therefore the noise exposure is within permissible limits",
"Does not exceed unity, therefore the noise exposure is not within permissible limits"
],
"a": 2,
"p": "1926.52 (d)(2)(iii)",
"note": "Fe = (T1 ÷ L1) + (T2 ÷ L2) + (Tn ÷ Ln) = (1.5 ÷ 8) + (0.5 ÷ 2) + (0.25 ÷ 0.5) per the key's table values = 0.188 + 0.25 + 0.5 = 0.938. That is under 1.0 (unity), so the exposure is within permissible limits."
},
{
"q": "A fire breaks out in a main electrical junction box at a construction site, an electrician is close by and asks you to get a fire extinguisher. According to OSHA, you should bring back a __________ extinguisher.",
"o": [
"Soda acid",
"Foam",
"Stored pressure (water type)",
"CO2"
],
"a": 3,
"p": "Subpart F, Table F-1 Fire Extinguishers Data",
"note": ""
},
{
"q": "Oxygen cylinders, regulators and hoses shall be __________.",
"o": [
"Stored only in approved containers",
"Prohibited in areas where fuel gasses other than acetylene are used",
"Unpainted",
"Kept away from oil or grease"
],
"a": 3,
"p": "1926.350 (i)",
"note": ""
},
{
"q": "A female employee complains that there are not separate toilets for the 20 women working on the site. She further states that all 160 employees use the same toilet. She said that the contractor is not complying with OSHA. According to the text, the employee __________.",
"o": [
"Does not have a valid complaint since OSHA has no specific instructions as to male and female toilets. The project is only required to have four toilets and four urinals",
"Does not have a valid complaint since OSHA has no specific instructions as to male and female toilets. The project is only required to have five toilets and five urinals",
"Has a valid complaint since OSHA specifies that five toilets and five urinals for men and a separate toilet for women are required on a project of that size",
"Has a valid complaint since OSHA specifics four toilets and four urinals for men and a separate toilet for women are required on a project of that size"
],
"a": 0,
"p": "1926.51, Table D-1",
"note": ""
},
{
"q": "Employees shall not be exposed to noise levels exceeding __________ dBA for more than eight hours a day.",
"o": [
"90",
"95",
"102",
"105"
],
"a": 0,
"p": "1926.52 (d)(1), Table D-2",
"note": ""
},
{
"q": "A Class A fire consists of burning __________.",
"o": [
"Wood",
"Oil",
"Electrical equipment",
"Metals"
],
"a": 0,
"p": "Subpart F, Table F-1 Fire Extinguishers Data",
"note": ""
},
{
"q": "Portable electric lighting used in wet and/or other conductive locations shall be operated at __________ volts or less.",
"o": [
"12",
"32",
"110",
"220"
],
"a": 0,
"p": "1926.405 (a)(2)(ii)(G)",
"note": ""
},
{
"q": "__________ shall not be used if the rope shows other signs of excessive wear, corrosion, or defect.",
"o": [
"Alloy steel chains",
"Synthetic fiber rope",
"Natural rope",
"Wire rope"
],
"a": 3,
"p": "1926.251 (c)(4)(iv)",
"note": ""
},
{
"q": "According to OSHA, a sign lettered in legible red letters, not less than 6 inches high on a white field is used only as a/an __________ sign.",
"o": [
"Danger",
"Exit",
"Caution",
"Safety Instructional"
],
"a": 1,
"p": "1926.200 (d)",
"note": ""
},
{
"q": "Material stored inside building under construction shall not be placed within __________ feet of any hoistway opening or inside floor openings.",
"o": [
"4",
"5",
"6",
"10"
],
"a": 2,
"p": "1926.250 (b)(1)",
"note": ""
},
{
"q": "Scaffold planks shall extend over the centerline of its supports at least __________ inches and not more than __________ inches.",
"o": [
"6; 12",
"8; 12",
"9; 12",
"10; 16"
],
"a": 0,
"p": "1926.451 (b)(4) & (5)",
"note": ""
},
{
"q": "A gap or void 2 inches or more in its least dimension in a floor, roof, or other walking/working surface is a __________.",
"o": [
"Toeboard",
"Hole",
"Breech",
"Opening"
],
"a": 1,
"p": "See \"Hole\" in Glossary or 1926.500(b)",
"note": ""
},
{
"q": "Safety and health regulation for construction, the minimum diameter wire ropes used in personnel hoists shall be __________ inch.",
"o": [
"½",
"5/8",
"¾",
"7/8"
],
"a": 0,
"p": "1926.552 (c)(14)(ii)",
"note": ""
},
{
"q": "An electric power circular saw shall be __________.",
"o": [
"Equipped with constant pressure switch",
"Equipped with a momentary on/off switch that may have a lock on control",
"Equipped with a positive on/off control",
"None of the above"
],
"a": 0,
"p": "1926.300 (d)(3)",
"note": ""
},
{
"q": "For general cleaning operations, the compressed air shall be reduced to less than __________ psi.",
"o": [
"100",
"20",
"25",
"30"
],
"a": 3,
"p": "1926.302 (b)(4)",
"note": ""
},
{
"q": "For powder-actuated tools, fasteners shall be allowed to be driven into __________.",
"o": [
"Face brick",
"Surface-hardened steel",
"Cast iron",
"None of the above"
],
"a": 3,
"p": "1926.302 (e)(7)",
"note": ""
},
{
"q": "Sloping or benching for excavation more than __________ feet deep shall be designed by a registered professional engineer.",
"o": [
"10",
"15",
"20",
"25"
],
"a": 2,
"p": "Subpart P, Appendix B, Table B-1 Maximum Allowable Slopes (Note 3)",
"note": ""
},
{
"q": "Stairway railings shall be capable of withstanding a minimum force of __________ pounds applied in any downward or outward direction at any point along the top edge.",
"o": [
"100",
"150",
"200",
"250"
],
"a": 2,
"p": "1926.1052 (c)(5)",
"note": ""
},
{
"q": "Forms and shores in concrete shall not be removed until __________.",
"o": [
"Directed by the architect or engineer",
"The removal time stated in the specifications has elapsed",
"The concrete has attained the specified compressive strength",
"The concrete has gained sufficient strength to support its weight and superimposed loads"
],
"a": 3,
"p": "1926.703 (e)(2)",
"note": ""
},
{
"q": "When ropes are used to define controlled access zones, the rope shall have a minimum breaking strength of __________ pounds.",
"o": [
"75",
"100",
"200",
"300"
],
"a": 2,
"p": "1926.502 (g)(3)(iii)",
"note": ""
},
{
"q": "Excavations 8' or less in depth in Type A soil that have unsupported, vertically sided lower portions, shall have a maximum vertical side of __________ feet.",
"o": [
"3",
"3.5",
"4",
"5"
],
"a": 1,
"p": "1926.652, Subpart P Appendix B, Figure B-1 Slope Configurations; B-1.1 Excavations made in Type A soil",
"note": ""
},
{
"q": "All the following are true concerning OSHA regulations about employees working over or near water except __________.",
"o": [
"Ring buoys with at least 90 feet of line shall be provided and readily available",
"At least one lifesaving skiff shall be immediately available",
"Where the danger of drowning exists, provide employees with life jackets or buoyant work vests",
"At least one person certified in lifesaving swimming courses shall be employed at all times"
],
"a": 3,
"p": "1926.106",
"note": ""
},
{
"q": "__________ shall be located and determined prior to opening an excavation.",
"o": [
"Dump site",
"Site entrances",
"Underground installations",
"Adjacent property elevations"
],
"a": 2,
"p": "1926.651(b)(1)",
"note": ""
},
{
"q": "The maximum intended load for a frame scaffold including its components is 1,000 pounds. The scaffold as described shall be designed to support a minimum of __________ ton(s).",
"o": [
"1.0",
"1.5",
"2.0",
"4.0"
],
"a": 2,
"p": "1926.451(a)(1)",
"note": "The scaffold must support at least 4 times the maximum intended load: 1,000 × 4 = 4,000 lb ÷ 2,000 = 2 tons."
},
{
"q": "Storing masonry blocks in stacks higher than 6 feet shall be permissible provided that __________.",
"o": [
"Bracing is installed at the 6-foot level",
"Containment is provided every 4-foot",
"The stack is tapered back one-half block per tier above the 6-foot level",
"The stack is on a concrete floor"
],
"a": 2,
"p": "1926.250(b)(7)",
"note": ""
},
{
"q": "When hazardous waste cleanup and removal operations at any site take longer than __________ months to complete, the employer shall provide showers and changing rooms for employees exposed to such conditions.",
"o": [
"3",
"6",
"9",
"12"
],
"a": 1,
"p": "1926.65 (n)(7)",
"note": ""
},
{
"q": "No employee shall be exposed to lead at concentrations greater than __________ micrograms per cubic meter of air in an 8-hour period.",
"o": [
"30",
"40",
"50",
"60"
],
"a": 2,
"p": "1926.62 (c)(1)",
"note": ""
},
{
"q": "Training for Class II asbestos removal work requires hands-on training and shall take at least __________ hours.",
"o": [
"2",
"8",
"12",
"16"
],
"a": 1,
"p": "1926.1101 (k)(9)(iv)(A)",
"note": ""
},
{
"q": "Where oxygen deficiency (atmospheres containing less than 19.5 percent oxygen) or a hazardous atmosphere exists or could reasonably be expected to exist, such as in excavations in landfill areas or excavations in areas where hazardous substances are stored nearby, excavations deeper than __________ feet shall be tested before employees are allowed enter the excavation site.",
"o": [
"3",
"4",
"5",
"6"
],
"a": 1,
"p": "1926.651(g)(1)(i)",
"note": ""
},
{
"q": "Whenever a masonry wall is being constructed, a limited access zone shall be established. The access zone shall run the entire length of the wall, on the side of the wall that is not scaffolded and extend to the height of the wall to be __________.",
"o": [
"Reconstructed",
"Reconstructed plus two feet",
"Reconstructed plus four feet",
"Reconstructed plus six feet"
],
"a": 2,
"p": "1926.706(a)(2)",
"note": ""
},
{
"q": "An employer shall ensure that no employee is exposed to an airborne concentration of asbestos in excess of __________ fiber(s) per cubic centimeter of air as averaged over a 30-minute sampling period.",
"o": [
"1.0",
"2.0",
"10.0",
"20.0"
],
"a": 0,
"p": "1926.1101(c)(2)",
"note": ""
},
{
"q": "A wire core manila rope is used as a lifeline where it may be subjected to cutting or abrasion. The required minimum size of the rope shall be __________ inch.",
"o": [
"1/2",
"3/4",
"7/8",
"1"
],
"a": 2,
"p": "1926.104(c)",
"note": ""
},
{
"q": "Routine inspection of open excavations shall be conducted by a competent person __________.",
"o": [
"Daily",
"Weekly",
"Every two days",
"Every three days"
],
"a": 0,
"p": "1926.651(k)(1)",
"note": ""
},
{
"q": "Haulage vehicles, whose payload is loaded by means of cranes, power shovels, loaders, or similar equipment, shall have __________.",
"o": [
"Pneumatic tires capable of supporting 1-1/2 times the payload capacity",
"Automatic dumping mechanisms capable of payload leveling",
"An automatic transmission and a cab shield on the load side of the operator station",
"A cab shield and/or canopy adequate to protect the operator from shifting or falling materials"
],
"a": 3,
"p": "1926.601(b)(6)",
"note": ""
},
{
"q": "When removing hazardous waste materials, personal protection equipment is divided into four categories based upon protection required. __________ has the highest level of respiratory protection but a lesser level of skin protection.",
"o": [
"Level A",
"Level B",
"Level C",
"Level D"
],
"a": 1,
"p": "1926.65 Appendix B, Part A, II",
"note": ""
},
{
"q": "Fuel gas and oxygen manifolds shall NOT be placed __________.",
"o": [
"Indirect sunlight",
"No closer than 15' of main electric",
"Elevated at least 6' off of a dirt floor",
"They shall not be located within enclosed areas"
],
"a": 3,
"p": "1926.350(e)(2)",
"note": ""
},
{
"q": "The term \"point of operation\" refers to the __________.",
"o": [
"Starting point of a project",
"Specific operation of a project being performed",
"Area of a project where work is underway",
"Area on a machine where work is actually performed"
],
"a": 3,
"p": "1926.300(b)(4)(i)",
"note": ""
},
{
"q": "For excavation made in Type C soil, the minimum, above the top of the vertical side, that the support shield systems at the vertically sided lower portion of an excavation be shielded or supported shall be __________ inches.",
"o": [
"20",
"18",
"16",
"14"
],
"a": 1,
"p": "1926.652 Subpart P Appendix B, Figure B-1 Slope Configurations; Figure B-1.3 Excavations Made in Type C Soil",
"note": ""
},
{
"q": "The highest stack allowed when bricks are being stored shall be __________ feet.",
"o": [
"5",
"7",
"9",
"10"
],
"a": 1,
"p": "1926.250(b)(6)",
"note": ""
},
{
"q": "Employees shall be provided with anti-laser eye protection devices when working in areas in which a potential exposure to reflected laser light is greater than __________ milliwatts.",
"o": [
"5",
"4",
"3",
"2"
],
"a": 0,
"p": "1926.54(c)",
"note": ""
},
{
"q": "The minimum illumination required for first aid stations shall be __________ foot-candles.",
"o": [
"30",
"20",
"5",
"3"
],
"a": 0,
"p": "1926.56, Table D-3 Minimum Illumination Intensities in Foot-Candles",
"note": ""
},
{
"q": "A job site having 90 employees with temporary restrooms shall have a minimum of __________ toilets and urinals.",
"o": [
"One toilet and one urinal",
"Two toilets and two urinals",
"Three toilets and three urinals",
"Four toilets and four urinals"
],
"a": 2,
"p": "1926.51, Table D-1",
"note": ""
},
{
"q": "Employees shall be protected from excavated or other materials or equipment that could pose a hazard by falling or rolling into excavations. The minimum distance required from the edge of excavations for placing and keeping such materials or equipment is __________ feet.",
"o": [
"2",
"3",
"4",
"5"
],
"a": 0,
"p": "1926.651(j)(2)",
"note": ""
},
{
"q": "Not more than __________ gallons of Category 4 flammable liquids shall be stored in any one storage cabinet.",
"o": [
"25",
"60",
"80",
"120"
],
"a": 3,
"p": "1926.152(b)(3)",
"note": ""
},
{
"q": "A hand-held grinder with a 2-1/8\" diameter wheel shall be equipped with only a __________.",
"o": [
"Constant pressure switch",
"Momentary contact on/off switch",
"Positive percussion switch",
"Positive on/off switch"
],
"a": 1,
"p": "1926.300(d)(2)",
"note": ""
},
{
"q": "Each end of a scaffold platform, unless cleated or otherwise restrained, shall extend over the centerline of its support at least __________ inches.",
"o": [
"2",
"4",
"6",
"12"
],
"a": 2,
"p": "1926.451(b)(4)",
"note": ""
},
{
"q": "Where scaffold platforms are overlapped to create a long platform, platforms shall be secured from movement or overlapped at least __________ inches unless the platforms are nailed together or otherwise restrained to prevent movement.",
"o": [
"2",
"4",
"6",
"12"
],
"a": 3,
"p": "1926.451(b)(7)",
"note": ""
},
{
"q": "When lifting concrete slabs, operation of jacks shall be synchronized in such a manner as to insure even and uniform lifting of the slab. All points of the slab support shall be kept level within __________ inches.",
"o": [
"1/2",
"1",
"1-1/2",
"2"
],
"a": 0,
"p": "1926.705(g)",
"note": ""
},
{
"q": "A \"Controlled Access Zone\" is implemented to protect employees from access to an area where the erection of precast concrete members is being performed. The control lines in a \"Controlled Access Zone\" shall be erected not more than __________ feet from the unprotected or leading edge or half of the length of the member being erected, whichever is less.",
"o": [
"6",
"15",
"25",
"60"
],
"a": 3,
"p": "1926.502(g)(1)(ii)",
"note": ""
},
{
"q": "Shoring for concrete shall be designed by a __________.",
"o": [
"Contractor",
"Carpenter",
"Qualified designer",
"Lumber supplier"
],
"a": 2,
"p": "1926.703 (b)(8)(i)",
"note": ""
},
{
"q": "All masonry walls over __________ feet in height shall be adequately braced to prevent overturning and to prevent collapse unless the wall is adequately supported so that it will not overturn or collapse.",
"o": [
"8",
"12",
"16",
"20"
],
"a": 0,
"p": "1926.706(b)",
"note": ""
},
{
"q": "Self-supporting portable ladders shall be capable of supporting without failure at least __________ times the maximum intended load.",
"o": [
"3",
"4",
"5",
"6"
],
"a": 1,
"p": "1926.1053(a)(1)(i)",
"note": ""
},
{
"q": "A non-self-supporting ladder has a working length of 20'. According to OSHA, the horizontal distance from the top support to the foot of the ladder is approximately __________ foot/feet.",
"o": [
"1/4 of a",
"4",
"5",
"6"
],
"a": 2,
"p": "1926.1053(b)(5)(i)",
"note": "The horizontal distance is about one-quarter of the working length: 20 feet ÷ 4 = 5 feet."
},
{
"q": "During asbestos removal, the asbestos disposal contractor shall erect __________ rooms in the decontamination area.",
"o": [
"2",
"3",
"4",
"5"
],
"a": 1,
"p": "1926.1101(j)(1)(i)",
"note": ""
},
{
"q": "All pneumatic nailers, staplers and other similar equipment provided with automatic fastener feed shall have a safety device to prevent the tool from ejecting fasteners when operation pressures exceed __________ psi.",
"o": [
"75",
"100",
"125",
"150"
],
"a": 1,
"p": "1926.302(b)(3)",
"note": ""
},
{
"q": "A portable ladder that is NOT self-supporting must be capable of supports at least __________ times the maximum intended load.",
"o": [
"2",
"4",
"6",
"8"
],
"a": 1,
"p": "1926.1053(a)(1)(ii)",
"note": ""
},
{
"q": "The common drinking cup is __________.",
"o": [
"Prohibited",
"Not prohibited",
"Prohibited in areas where more than 3 workmen will use the cup",
"Prohibited in hazardous areas"
],
"a": 0,
"p": "1926.51(a)(4)",
"note": ""
},
{
"q": "Eye protection near dangerous working conditions __________.",
"o": [
"Is required at the employee's cost",
"Is required at the employer's cost",
"Can only be required by union regulations",
"Is not required"
],
"a": 1,
"p": "1926.102(a)(1)",
"note": ""
},
{
"q": "During construction, the minimum illumination required for an indoor warehouse shall be __________ foot-candles.",
"o": [
"3",
"5",
"10",
"30"
],
"a": 1,
"p": "1926.56, Table D-3 Minimum Illumination Intensities in Foot-Candles",
"note": ""
},
{
"q": "When safety nets are required to be provided, such nets shall extend __________ feet beyond the edge of the work's surface.",
"o": [
"4",
"6",
"8",
"10"
],
"a": 2,
"p": "1926.105(c)(1)",
"note": ""
},
{
"q": "The mesh size of safety nets shall not exceed __________.",
"o": [
"12\" x 12\"",
"10\" x 10\"",
"8\" x 8\"",
"6\" x 6\""
],
"a": 3,
"p": "1926.105(d)",
"note": ""
},
{
"q": "When masonry blocks are stacked higher than __________ feet, the stack shall be tapered back one-half block per tier above the six-foot level.",
"o": [
"4",
"6",
"8",
"10"
],
"a": 1,
"p": "1926.250(b)(7)",
"note": ""
},
{
"q": "Lumber that is handled manually shall not be stacked more than __________ feet high.",
"o": [
"14",
"16",
"18",
"20"
],
"a": 1,
"p": "1926.250(b)(8)(iv)",
"note": ""
},
{
"q": "The components of a scaffold loaded with 500 pounds shall be capable of supporting its own weight and a load of at least __________ ton(s) without failure.",
"o": [
"1",
"2",
"2.5",
"4"
],
"a": 0,
"p": "1926.451(a)(1)",
"note": "500 × 4 = 2,000 lb = 1 ton."
},
{
"q": "All site clearing equipment shall be equipped with an overhead and rear canopy guard of at least 1/8\" steel plate or __________ inch woven wire mesh with openings no greater than one inch, or equivalent.",
"o": [
"1/8",
"1/4",
"3/8",
"1/2"
],
"a": 1,
"p": "1926.604(a)(2)(i)",
"note": ""
},
{
"q": "Where doors or gates open directly on a stairway, a platform shall be provided, and the swing of the door shall not reduce the effective width of the platform to less than __________ inches.",
"o": [
"16",
"18",
"20",
"24"
],
"a": 2,
"p": "1926.1052(a)(4)",
"note": ""
},
{
"q": "Cohesive soil packed with an unconfined compressive strength of less than 1.5 tons per square foot but greater than .5 tons per square foot is defined as __________.",
"o": [
"Type A",
"Type B",
"Type C",
"Type D"
],
"a": 1,
"p": "1926.652, Subpart P Appendix A (b)",
"note": ""
},
{
"q": "A six-foot deep trench excavated in Type C soil shall have the sides sloped at a maximum of __________.",
"o": [
"¾:1",
"1:1",
"1 ½ : 1",
"1 ½: 1 ½"
],
"a": 2,
"p": "1926.652, Subpart P Appendix B, Table B-1 Maximum Allowable Slopes",
"note": ""
},
{
"q": "A simple slope excavation with a depth of 10 feet and which will be open for 20 hours shall have a maximum allowable slope of __________ in Type A soil.",
"o": [
"1: ¾",
"¾ : 1",
"1: ½",
"½ : 1"
],
"a": 3,
"p": "1926.652, Subpart P Appendix B, Figure B-1.1 Excavations made in Type A soil",
"note": ""
},
{
"q": "When Type C soil is excavated over Type A soil, Type A soil shall be excavated to a maximum slope of __________ in layered soils.",
"o": [
"1: ¾",
"1:1",
"¾ : 1",
"1 ½ : 1"
],
"a": 2,
"p": "1926.652, Subpart P Appendix B, Figure B-1.4 Excavations Made in Layered Soils",
"note": ""
},
{
"q": "Lifting inserts that are embedded, or otherwise attached to precast concrete members, other than the tilt-up members, shall be capable of supporting at least __________ times the intended maximum load.",
"o": [
"2",
"3",
"4",
"5"
],
"a": 2,
"p": "1926.704(c)",
"note": ""
},
{
"q": "The maximum number of manually controlled jacks allowed for lift-slab construction operations shall be limited to __________ on one slab.",
"o": [
"8",
"10",
"12",
"14"
],
"a": 3,
"p": "1926.705(j)",
"note": ""
},
{
"q": "The approximate angle of repose for sloping the sides of an excavation, less than 20' deep, in sand shall be __________.",
"o": [
"90°",
"53°",
"45°",
"34°"
],
"a": 3,
"p": "1926.652 Subpart P Appendix A (b)",
"note": "Sand is classified as Type C soil. See Appendix B, Table B-1 Maximum Allowable Slopes."
},
{
"q": "When excavating in the proximity of adjoining buildings, a general contractor shall __________ for the safety and protection of workers.",
"o": [
"Remove all loose soils and rocks",
"Compact adjacent soils and slope walls",
"Provide adequate shoring and bracing systems",
"Request a variance to move excavation farther away"
],
"a": 2,
"p": "1926.651(i)(1)",
"note": ""
},
{
"q": "When single post shores are tiered, they shall __________.",
"o": [
"Never be spliced",
"Be vertically aligned",
"Be designed by a licensed engineer",
"Be adequately braced at top and bottom"
],
"a": 1,
"p": "1926.703(b)(8)(ii)",
"note": ""
},
{
"q": "When erecting systems-engineered metal buildings, during placing of rigid frame members, the load is not to be released from the hoisting equipment until __________.",
"o": [
"The crane operator signals that is safe to proceed",
"All bolts have been installed and tightened to the specified torque",
"The members are secured with not less than 50% of the required bolts at each connection",
"Drift pins have driven into at least two bolt holes at each connection for the member"
],
"a": 2,
"p": "1926.758(c)",
"note": ""
},
{
"q": "Prior to site layout, the contractor shall __________.",
"o": [
"Obtain a certificate of occupancy and provide proof of occupancy",
"Alert subcontractors to the requirements of their scope",
"Start erecting structural steel and roof support members",
"Locate surface encumbrances that may pose a hazard to employees"
],
"a": 3,
"p": "1926.651(a)",
"note": ""
},
{
"q": "Drawings or plans, including all revisions, for concrete formwork (including shoring equipment) shall be available at the __________.",
"o": [
"Jobsite",
"Owner's office",
"Contractor's main office",
"Building department's office"
],
"a": 0,
"p": "1926.703(a)(2)",
"note": ""
},
{
"q": "Shoring for supported concrete slabs shall be removed only when the contractor __________.",
"o": [
"Has had it inspected by the building inspector",
"Makes sure the concrete is dry to the touch",
"Determines that the concrete has gained sufficient strength to support its weight and superimposed loads",
"Has been told by the concrete supervisor that it is safe to strip the shoring"
],
"a": 2,
"p": "1926.703(e)(1)",
"note": ""
},
{
"q": "Where electrical transmission lines are energized and rated at least 50 kV or less, a minimum clearance distance of ___________ feet shall be maintained.",
"o": [
"5",
"8",
"10",
"12"
],
"a": 2,
"p": "1926.1408, Table A",
"note": ""
},
{
"q": "When debris is dropped through a hole in the floor without the use of chute, the drop area shall be enclosed with barricades measuring a minimum of __________ inches.",
"o": [
"30",
"36",
"42",
"48"
],
"a": 2,
"p": "1926.252 (b)",
"note": ""
},
{
"q": "__________ require \"point of operation guarding.\"",
"o": [
"Hand chisels",
"Guillotine cutters",
"Powder-actuated tools",
"1 ½ inch abrasive wheel grinder"
],
"a": 1,
"p": "1926.300(b)(4)(iv)(a)",
"note": ""
},
{
"q": "A __________ scaffold has an adjustable platform mounted on an independent support frame and is equipped with a means to permit platform raising or lowering.",
"o": [
"Multi-point adjustable suspension",
"Single-point adjustable suspension",
"Two-point adjustable suspension",
"Masons' adjustable supported"
],
"a": 3,
"p": "1926.450(b), see \"Self-contained Adjustable Scaffold\"",
"note": ""
},
{
"q": "At more than __________ feet above a lower level, the tubular welded frame scaffolding shall have approved guardrails and toe boards at all open sides and ends.",
"o": [
"4",
"6",
"10",
"12"
],
"a": 2,
"p": "1926.451(g)(1)",
"note": ""
},
{
"q": "A minimum of __________ bolts shall be in place at each structural steel beam connection during final placing of solid web members before the load is released.",
"o": [
"One",
"Two",
"Three",
"Four"
],
"a": 1,
"p": "1926.756(a)(1)",
"note": ""
},
{
"q": "The maximum allowable height, without being retrained from tipping, for a free-standing mobile scaffold tower that has a base width of 4 feet is __________ feet.",
"o": [
"12",
"16",
"20",
"24"
],
"a": 1,
"p": "1926.451(c)(1)",
"note": "The height cannot be more than 4 times the base width: 4 × 4 feet = 16 feet."
},
{
"q": "The minimum plywood thickness required for an overhead protective covering above a material or personnel hoist cage is __________ inch(es).",
"o": [
"5/8",
"¾",
"7/8",
"½"
],
"a": 1,
"p": "1926.552(b)(3), 1926.552(c)(7)",
"note": ""
},
{
"q": "The maximum permissible span for a 2\" x 9\" full thickness undressed lumber scaffold plank, when used for a light duty rated load is __________ feet.",
"o": [
"6",
"8",
"9",
"10"
],
"a": 3,
"p": "1926.454, Subpart L Appendix A, Scaffold Specifications, General Guidelines and Tables, 1.(b)(i) and 1.(c) Tables",
"note": ""
},
{
"q": "The maximum intended load on a float or ship scaffold shall be __________ lbs.",
"o": [
"250",
"500",
"750",
"1,000"
],
"a": 2,
"p": "1926.454, Subpart L Appendix A, Scaffold Specifications, 2. General Guidelines and Tables (s)(1)",
"note": ""
},
{
"q": "Which of the following is true about electric power-operated tools furnished by the contractor?",
"o": [
"Each tool shall be cleaned daily after use",
"Each tool shall be checked daily before use",
"Each tool shall be tested daily before use",
"Each tool shall be double insulated or grounded"
],
"a": 3,
"p": "1926.302(a)(1)",
"note": ""
},
{
"q": "A __________ is an accidental failure of a cross brace in an excavation.",
"o": [
"Kickout",
"Slip-in",
"Workout",
"Cave-in"
],
"a": 0,
"p": "See \"Kickout\" in Glossary",
"note": ""
},
{
"q": "The maximum permissible span for 1 ¼ x 9-inch full thickness wood plank having a maximum intended load of 50 pounds per square foot is __________ feet.",
"o": [
"4",
"6",
"8",
"10"
],
"a": 0,
"p": "1926.454, Subpart L Appendix A, 1.(b)(ii)",
"note": ""
},
{
"q": "The minimum breaking strength for vertical lifelines used for fall protection shall be __________ pounds.",
"o": [
"3,000",
"4,000",
"5,000",
"5,400"
],
"a": 2,
"p": "1926.502(d)(9)",
"note": ""
},
{
"q": "__________ gauge U.S. standard wire is used for the screen between the toe boards and top rails of an approved guardrail system.",
"o": [
"No. 12",
"No. 14",
"No. 16",
"No. 18"
],
"a": 3,
"p": "1926.454, Subpart L Appendix A, 1.(f)",
"note": ""
},
{
"q": "A ground fault circuit interrupter, GFCI, which is not a part of the permanent wiring of the building on a construction site, protects the __________.",
"o": [
"Cord sets",
"Power tools",
"Personnel",
"Wiring"
],
"a": 2,
"p": "1926.404(b)(1)(ii)",
"note": ""
},
{
"q": "The maximum opening size permitted in the ¼\" woven wire mesh, used as a rear canopy guard on rider-operated equipment, when used for site clearing shall be __________ inch.",
"o": [
"1",
"¾",
"½",
"¼"
],
"a": 0,
"p": "1926.604(2)(ii)",
"note": ""
},
{
"q": "When a contractor discovers a piece of machinery on site which is not in compliance with OSHA requirements the contractor should __________.",
"o": [
"Physically remove the machinery from the site",
"Identify the problem and inform anyone who operates it",
"Only operate the machinery on weekend or holidays",
"Schedule service to remedy the problem within 48 hours"
],
"a": 0,
"p": "1926.20(b)(3)",
"note": ""
},
{
"q": "A general contractor is building an apartment building with two exterior balconies. The general contractor and the carpentry subcontractor sign an agreement where the carpentry subcontractors will provide all temporary railings. There are 3 other subcontractors and their employees working on the site, using the balconies, when an OSHA inspector arrived and found the railing to be inadequate and unsafe. Which of the following represents the most likely outcome of this inspection visit?",
"o": [
"The general contractor and all subcontractors on site will be fined the full amount",
"Only the carpentry subcontractor will be fined the full amount",
"Only the general contractor can be fined on the project",
"Only the general and the carpentry subcontractor will be fined"
],
"a": 0,
"p": "1926.16(a) - (d)",
"note": ""
},
{
"q": "Of the following, which is not a true statement per OSHA regulations?",
"o": [
"Jobsite first-aid kits shall be checked by the employer daily",
"Common drinking cups are prohibited for potable water",
"A jobsite with 50 employees must have 2 toilets and 2 urinals",
"The maximum duration of exposure to a sound level of 92 dba is 6 hours"
],
"a": 0,
"p": "1926.50(d)(2), 1926.51(a)(4), 1926.51(c)(1), 1926.52 Table D-2",
"note": ""
},
{
"q": "According to OSHA, a hazardous atmosphere containing less than __________ percent oxygen may exist in deep excavations.",
"o": [
"100",
"75",
"50",
"19.5"
],
"a": 3,
"p": "1926.651(g)(1)(i)",
"note": ""
},
{
"q": "Which of the following is a true statement concerning OSHA regulations?",
"o": [
"Manually stacked lumber piles shall not be more than 16 feet in height",
"Material stored inside building may not be placed within 2 feet of doors",
"Brick stacks shall not be more than 6 feet in height",
"Masonry blocks shall not be stacked more than 7 feet in height"
],
"a": 0,
"p": "1926.250(b)(1), (b)(6), (b)(7), (b)(8)(iv)",
"note": ""
},
{
"q": "Employers shall not issue or permit the use of unsafe hand tools. Which of the following tools is considered unsafe?",
"o": [
"A drift pin with a mushroomed head",
"A splintered wooden handled shovel",
"A pipe wrench with a sprung jaw",
"All of the above are unsafe tools"
],
"a": 3,
"p": "1926.301(b) - (d)",
"note": ""
},
{
"q": "Powder-actuated tools shall be tested __________ to insure proper working condition.",
"o": [
"Every hour of each day in use",
"Each day before loading",
"One per week",
"After a malfunction occurs"
],
"a": 1,
"p": "1926.302(e)(2)",
"note": ""
},
{
"q": "\"Asbestos containing material\" is any material that contains __________ asbestos.",
"o": [
"Up to one percent",
"More than one percent",
"Two percent or less",
"Between five and seven percent"
],
"a": 1,
"p": "1926.1101(b), see \"Asbestos-containing material\" (ACM)",
"note": ""
},
{
"q": "Guarding for use with belts, gears, shafts, pulleys, drums, fly wheels or other power operated tools with reciprocating, rotating or moving parts should meet the requirements of __________.",
"o": [
"OSHA Regulations",
"American National Standards Institute",
"Florida Building Code",
"U.S. Department of Labor"
],
"a": 1,
"p": "1926.300(b)(2)",
"note": ""
},
{
"q": "In excavations where a trench shield system is installed, the maximum depth of earth material that can be excavated below the bottom of the shield is __________ inches.",
"o": [
"Zero",
"Not more than 6",
"Not more than 12",
"Not more than 24"
],
"a": 3,
"p": "1926.652(e)(2) or 1926.652(g)(2)",
"note": ""
},
{
"q": "In accordance with OSHA, the __________ has the responsibility of being safe, conducting activities safely and in accordance with all applicable laws and rules.",
"o": [
"Individual",
"Employer",
"Building official",
"Foreman"
],
"a": 1,
"p": "1926.21(b)(1)",
"note": ""
},
{
"q": "The minimum number of sanitation facilities (chemical toilets) required for a 10-person mobile crew having transportation readily available to nearby toilet facilities is __________.",
"o": [
"Not less than 1 toilet",
"2",
"3",
"Zero"
],
"a": 3,
"p": "1926.51(c)(4)",
"note": ""
},
{
"q": "__________ soil, which looks and feels damp, can easily be shaped into a ball and rolled into small diameter threads before crumbling.",
"o": [
"Cohesive",
"Fissured",
"Moist",
"Granular"
],
"a": 2,
"p": "1926.652, Subpart P Appendix A, (b), see \"Moist Soil\"",
"note": ""
},
{
"q": "Inspections of alloy steel chains when used for rigging equipment for material handling shall occur __________.",
"o": [
"Daily",
"Weekly",
"Monthly",
"Annually"
],
"a": 3,
"p": "1926.251(b)(6)(i)(D)",
"note": ""
},
{
"q": "Concrete mixers with __________ or larger loading skips shall be equipped with guardrails installed on each side of the skip.",
"o": [
"One cubic foot",
"Ten cubic feet",
"One cubic yard",
"Ten cubic yards"
],
"a": 2,
"p": "1926.702(b)",
"note": ""
},
{
"q": "A dry chemical, sodium or potassium bicarbonate-based fire extinguisher operated by cartridge is ranked as a type __________ extinguisher.",
"o": [
"A",
"B",
"C",
"B and C only"
],
"a": 3,
"p": "1926.150, Table F-1 Fire Extinguishers Data",
"note": ""
},
{
"q": "When using control lines to demarcate controlled decking zones, non-mandatory guidelines require that each line be rigged and supported in such a way that its highest point is not more than __________ inches from the working surface.",
"o": [
"39",
"40",
"42",
"45"
],
"a": 3,
"p": "Subpart R Appendix D, (2)(i)",
"note": ""
},
{
"q": "A powder-operated tool shall be tested __________.",
"o": [
"Each day before loading",
"Once a week",
"Once a month",
"At least semi-annually"
],
"a": 0,
"p": "1926.302(e)(2)",
"note": ""
},
{
"q": "A room used for storage of more than 60 gallons of flammable or combustible liquids shall have at least one portable fire extinguisher, having a rating of not less than 20-B units, shall be located outside of, but nor more than __________ feet from the door opening into the room.",
"o": [
"5",
"7",
"10",
"12"
],
"a": 2,
"p": "1926.152(d)(1)",
"note": ""
},
{
"q": "The maximum number of people that can use a ladder jack scaffold at the same time is __________.",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"p": "1926.454, Subpart L Appendix A, 2.(k)",
"note": ""
},
{
"q": "Guardrail systems shall be designed capable of withstanding a force of at least __________ pounds.",
"o": [
"100",
"150",
"200",
"250"
],
"a": 2,
"p": "1926.502(b)(3)",
"note": ""
},
{
"q": "Toeboards are required on scaffolding more than __________ feet in height.",
"o": [
"6",
"8",
"10",
"3"
],
"a": 2,
"p": "1926.451(h)(2)(ii)",
"note": ""
},
{
"q": "All pneumatically driven nailers provided with automatic fastener feed, which operate at more than 100 psi pressure at the tool shall have a __________.",
"o": [
"Slight angle to the decking",
"Safety device installed at the muzzle",
"Regulated pressure to not exceed 110 psi",
"Regulated pressure not to have less than 90 psi"
],
"a": 1,
"p": "1926.302(b)(3)",
"note": ""
},
{
"q": "When using a hand-tool that is not grounded, the user should make sure the tool is __________.",
"o": [
"Double insulated",
"Dust free",
"Newly painted",
"Serviced by a three-prong adapter"
],
"a": 0,
"p": "1926.302(a)",
"note": ""
},
{
"q": "Each employee on a scaffold more than __________ feet above a lower level must be protected from falling to that lower level.",
"o": [
"6",
"8",
"10",
"12"
],
"a": 2,
"p": "1926.451(g)",
"note": ""
},
{
"q": "Scaffolding cannot be moved with employees still on it unless the surface on which it is moving is within __________ degrees of level.",
"o": [
"2",
"3",
"4",
"5"
],
"a": 1,
"p": "1926.452(w)(6)(i)",
"note": ""
},
{
"q": "Material chutes at an angle of more than 45° from the horizontal shall have openings not to exceed __________ inches in height.",
"o": [
"24",
"48",
"60",
"72"
],
"a": 1,
"p": "1926.852(b)",
"note": ""
},
{
"q": "When it is not practical to use nails to secure roof bracket scaffolds, brackets shall be secured in place with first-grade manila rope of at least __________ inch(es).",
"o": [
"½",
"¾",
"1",
"1 ½"
],
"a": 1,
"p": "1926.452(h)(2)",
"note": ""
},
{
"q": "The warning line erected around all sides of the roof work area shall not be less than __________ feet from the roof edge when mechanical equipment is not being used.",
"o": [
"3",
"4",
"5",
"6"
],
"a": 3,
"p": "1926.502(f)(1)(i)",
"note": ""
},
{
"q": "On low-sloped roofs of __________ feet or less in width, the use of a safety monitoring system alone as a means of providing fall protection during roofing operation is permitted.",
"o": [
"40",
"45",
"50",
"60"
],
"a": 2,
"p": "1926.503, Subpart M Appendix A, (1)",
"note": ""
}
]
}
];
