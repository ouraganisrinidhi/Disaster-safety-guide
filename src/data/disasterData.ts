import { DisasterGuide } from '../types';

import earthquakeImg from '../assets/images/earthquake_disaster_1786340240364.jpg';
import floodImg from '../assets/images/flood_disaster_1786340250464.jpg';
import cycloneImg from '../assets/images/cyclone_disaster_1786340262922.jpg';
import fireImg from '../assets/images/fire_disaster_1786340275803.jpg';
import landslideImg from '../assets/images/landslide_disaster_1786340286076.jpg';
import tsunamiImg from '../assets/images/tsunami_disaster_1786340298389.jpg';

export const DISASTER_GUIDES: DisasterGuide[] = [
  {
    id: 'earthquake',
    title: 'Earthquake Safety',
    tagline: 'Drop, Cover, and Hold On',
    iconName: 'Activity',
    image: earthquakeImg,
    whatIsIt: 'An earthquake is an intense shaking of the Earth\'s surface caused by a sudden slip or movement on a fault line below the ground. They occur without warning and can trigger landslides, fires, or tsunamis.',
    warningSigns: [
      'Sudden vibration or shaking underfoot or rattling of light fixtures',
      'Unusual animal behavior or loud rumbling underground sound',
      'Sudden flickering of lights or tripping of electrical breakers'
    ],
    before: [
      'Identify safe spots in each room: sturdy desks, heavy tables, or interior walls away from windows.',
      'Secure heavy furniture, water heaters, TV stands, and bookcases to wall studs using brackets or straps.',
      'Prepare an emergency Go-Bag containing water, non-perishable food, flashlight, first aid, and batteries.',
      'Establish a family communications plan with an out-of-town contact person.'
    ],
    during: [
      'DROP down onto your hands and knees to prevent being knocked over.',
      'COVER your head and neck under a sturdy desk or table. If no shelter is nearby, cover your head with your arms against an interior wall.',
      'HOLD ON to your shelter until shaking stops. Be prepared to move with it.',
      'If INDOORS: Stay inside. Do NOT run outside or use elevators during shaking.',
      'If OUTDOORS: Move away from buildings, streetlights, utility wires, and trees to an open space.',
      'If DRIVING: Pull over safely to the shoulder away from overpasses, bridges, and power lines. Keep your seatbelt fastened.'
    ],
    after: [
      'Be prepared for aftershocks, which can happen minutes, hours, or days later.',
      'Check yourself and others for injuries. Administer basic first aid if trained.',
      'Check for gas leaks: If you smell gas, turn off the main valve, open windows, and leave immediately.',
      'Inspect your home for structural damage, cracked walls, or loose electrical wires.',
      'Listen to official battery-operated radio broadcasts for emergency news and updates.'
    ],
    dos: [
      'DO Drop, Cover, and Hold On during active shaking.',
      'DO protect your head and neck using cushions, pillows, or arms.',
      'DO use stairs instead of elevators if evacuating after shaking stops.',
      'DO wear sturdy shoes to protect against shattered glass and debris.'
    ],
    donts: [
      'DON\'T run outside while the building is shaking; falling masonry is dangerous.',
      'DON\'T stand in doorways unless known to be load-bearing or reinforced.',
      'DON\'T light matches, lighters, or switch on lights if gas leaks are suspected.',
      'DON\'T use elevators during or immediately after an earthquake.'
    ],
    emergencyChecklist: [
      'Flashlight & spare batteries',
      'Whistle to signal rescuers',
      'First aid kit & prescription medications',
      '3-day supply of bottled drinking water',
      'Sturdy shoes & work gloves'
    ]
  },
  {
    id: 'flood',
    title: 'Flood Safety',
    tagline: 'Turn Around, Don\'t Drown',
    iconName: 'Waves',
    image: floodImg,
    whatIsIt: 'Floods are an overflow of water onto land that is normally dry. They are caused by heavy rainfall, dam breaches, or storm surges and are among the most destructive natural disasters.',
    warningSigns: [
      'Continuous torrential rainfall over extended hours',
      'Rapid rise in nearby river, lake, or drainage canal water levels',
      'Muddy or debris-filled water rushing into low-lying areas'
    ],
    before: [
      'Know your local flood risk zone and identify high-ground evacuation routes.',
      'Elevate furnace, water heater, and electric panel above expected flood levels.',
      'Keep important family documents in waterproof, sealable plastic bags or a portable safe.',
      'Stock emergency food, water, rain gear, and charged power banks.'
    ],
    during: [
      'Evacuate immediately if instructed by local emergency authorities.',
      'Move to higher ground or upper floors of your house before water rises.',
      'Avoid walking or swimming through moving floodwaters. Just 6 inches of moving water can knock you down.',
      'Never drive into flooded roadways. 12 inches of water can float a small car; 24 inches can sweep away trucks.',
      'If trapped in a building, go to the roof only if necessary; signal for help with a flashlight or bright cloth.'
    ],
    after: [
      'Wait for official clearance before returning to flooded areas.',
      'Boil or purify all tap water before drinking or cooking; floodwater contaminates water supply.',
      'Avoid contact with floodwater—it can contain sewage, chemicals, sharp debris, and live electrical wires.',
      'Document property damage with photos before beginning cleanup for insurance or aid.'
    ],
    dos: [
      'DO move to high ground immediately when flood warnings are issued.',
      'DO disconnect main power switches if safe before floodwater enters home.',
      'DO consume only bottled, boiled, or chemically treated safe drinking water.',
      'DO keep emergency contact numbers saved offline.'
    ],
    donts: [
      'DON\'T drive or walk through floodwaters under any circumstances.',
      'DON\'T touch electrical equipment if you are wet or standing in water.',
      'DON\'T eat any food that has come into contact with floodwaters.',
      'DON\'T let children play near drainage canals or flooded streets.'
    ],
    emergencyChecklist: [
      'Waterproof flashlight & headlamp',
      'Clean bottled water (4 liters per person per day)',
      'Water purification tablets',
      'Raincoats, gumboots, and waterproof bags',
      'Power bank & battery-operated radio'
    ],
    evacuationGuidelines: [
      'Follow recommended official evacuation routes; shortcuts may be submerged.',
      'Lock your home securely and shut off main gas, water, and electricity valves.',
      'Take your pre-packed Emergency Go-Bag and essential personal medications.'
    ],
    waterSafety: [
      'Boil water vigorously for at least 1 full minute before drinking or brushing teeth.',
      'Use bleach drops or chlorine purification tablets if boiling is impossible.'
    ]
  },
  {
    id: 'cyclone',
    title: 'Cyclone & Storm Safety',
    tagline: 'Secure Shelter, Monitor Warnings',
    iconName: 'Wind',
    image: cycloneImg,
    whatIsIt: 'A cyclone (also known as a hurricane or typhoon) is a violent rotating tropical storm with fierce winds, torrential rain, and devastating storm surges.',
    warningSigns: [
      'Official meteorological advisories or coastal storm warnings',
      'Sudden drop in atmospheric barometric pressure',
      'Increasing gale-force winds and unusual ocean swell tides'
    ],
    before: [
      'Board up or cover windows with sturdy wooden shutters or tape glass panes.',
      'Trim tree branches that hang over your home or power lines.',
      'Clear gutters and outdoor drains to prevent urban waterlogging.',
      'Secure loose outdoor items like trash cans, lawn furniture, and plant pots.'
    ],
    during: [
      'Stay indoors away from windows, glass doors, and skylights.',
      'Seek shelter in an interior room, closet, or hallway on the lowest floor.',
      'Beware of the "Eye of the Cyclone": After severe winds calm down, the opposite side of the storm will hit shortly with equal force.',
      'Disconnect electrical appliances to protect against high voltage surges.'
    ],
    after: [
      'Remain indoors until local authorities declare the cyclone officially over.',
      'Watch out for fallen power lines, broken gas pipes, and weak trees.',
      'Use flashlights instead of candles to inspect home damage to avoid fire hazard.',
      'Report damaged utility lines to emergency services immediately.'
    ],
    dos: [
      'DO listen continuously to battery-powered radios for storm bulletins.',
      'DO store ample drinking water in clean covered containers before storm landfall.',
      'DO keep emergency lights and charged power banks ready.',
      'DO move livestock and pets to safe indoor shelters.'
    ],
    donts: [
      'DON\'T venture outside during the calm "eye" of the storm.',
      'DON\'T go near sea beaches, coastal piers, or riverbanks during cyclone warnings.',
      'DON\'T touch dangling wires or water pooled around electrical poles.',
      'DON\'T spread unverified rumors on social media or messaging platforms.'
    ],
    emergencyChecklist: [
      'Heavy-duty flashlight & lanterns',
      'Transistor radio with spare AA/AAA batteries',
      'Emergency food (dry fruits, canned goods, biscuits)',
      'Tarpaulins or plastic sheeting for roof repairs',
      'First aid kit & antiseptic wipes'
    ],
    evacuationGuidelines: [
      'Evacuate promptly if residing in low-lying coastal zones or mud-brick structures.',
      'Head towards designated government cyclone shelters or sturdy RCC buildings.'
    ]
  },
  {
    id: 'fire',
    title: 'Fire Safety & Prevention',
    tagline: 'Get Out, Stay Out, Call 101/112',
    iconName: 'Flame',
    image: fireImg,
    whatIsIt: 'Residential or commercial fires can spread rapidly within seconds, generating intense heat, lethal carbon monoxide, and toxic smoke.',
    warningSigns: [
      'Smell of burning rubber, wood, or electrical insulation',
      'Squealing electrical outlets or repeatedly tripping circuit breakers',
      'Visible smoke billowing from doors, vents, or electrical sockets'
    ],
    before: [
      'Install smoke detectors on every level of your home and test batteries monthly.',
      'Keep a multi-purpose ABC dry chemical fire extinguisher in kitchen and garage.',
      'Practice a home fire escape plan with two exit routes from every room.',
      'Keep flammable liquids (petrol, paint thinner) in safety containers away from heat.'
    ],
    during: [
      'Crawl low under smoke: Clean, breathable air sits near the floor.',
      'Test doors with the back of your hand before opening: If hot, do NOT open; use an alternate exit.',
      'If clothes catch fire: STOP, DROP, and ROLL back and forth to smother flames.',
      'If trapped in a room: Seal door cracks with wet towels, open window slightly, and wave a bright cloth for help.',
      'Once outside, stay outside! Never re-enter a burning building for pets or valuables.'
    ],
    after: [
      'Call emergency fire service (101 or 112) immediately once at a safe distance.',
      'Get treated by paramedics for smoke inhalation or burns, even if minor.',
      'Do not enter the premises until fire officials declare it safe.'
    ],
    dos: [
      'DO crawl on your hands and knees underneath smoke layer.',
      'DO memorize the PASS rule for fire extinguisher operation.',
      'DO close doors behind you as you escape to slow fire spread.',
      'DO establish an outside family meeting spot at a safe distance.'
    ],
    donts: [
      'DON\'T use elevators during a fire evacuation; take fire escape stairwells.',
      'DON\'T open a hot door; doing so provides oxygen and creates an explosive backdraft.',
      'DON\'T hide in closets or under beds during a fire.',
      'DON\'T re-enter a burning building under any circumstances.'
    ],
    emergencyChecklist: [
      'Fire extinguisher (ABC dry powder)',
      'Smoke masks or damp cotton bandana cloths',
      'Fire blanket',
      'Emergency whistle for calling rescuers',
      'Flashlight'
    ],
    smokeSafety: [
      'Toxic smoke is the #1 cause of fire fatalities.',
      'Cover your nose and mouth with a wet cloth or towel.',
      'Keep your body lowest to the ground where oxygen is concentrated.'
    ],
    fireExtinguisherUsage: {
      title: 'The PASS Technique for Fire Extinguishers',
      steps: [
        { step: 'P - Pull', instruction: 'Pull the safety pin out from the top of the handle.' },
        { step: 'A - Aim', instruction: 'Aim the nozzle or hose low at the base of the fire, not at the flames.' },
        { step: 'S - Squeeze', instruction: 'Squeeze the lever smoothly and evenly to release extinguisher agent.' },
        { step: 'S - Sweep', instruction: 'Sweep nozzle from side to side at the base of the fire until extinguished.' }
      ]
    }
  },
  {
    id: 'landslide',
    title: 'Landslide & Mudslide Safety',
    tagline: 'Recognize Slope Movement, Move Sideways',
    iconName: 'Mountain',
    image: landslideImg,
    whatIsIt: 'Landslides involve the downward movement of soil, rocks, and debris along a slope, often triggered by intense rain, earthquakes, or deforestation.',
    warningSigns: [
      'Doors or windows sticking or jamming for the first time',
      'Cracks appearing in indoor plaster, brickwork, or paved roads',
      'Fences, retaining walls, utility poles, or trees tilting unnaturally',
      'Faint rumbling sounds that increase in volume as the landslide approaches',
      'A sudden change from clear stream water to muddy water flow'
    ],
    before: [
      'Avoid building homes on steep slopes, near drainage valleys, or natural runoff channels.',
      'Plant deep-rooted native trees and groundcover vegetation to anchor slope soil.',
      'Inspect retaining walls and drainage channels regularly for cracks or blockages.',
      'Stay alert to weather forecasts for prolonged high-intensity rainfall in hilly areas.'
    ],
    during: [
      'If outdoors: Run perpendicular (sideways) to the path of the falling mud or debris stream.',
      'If indoors and unable to escape: Move to an upper floor, curl into a tight ball, and protect your head.',
      'Listen for unusual sounds like snapping trees or rolling boulders.',
      'Stay away from landslide hazard paths, river basins, and steep rock cliffs.'
    ],
    after: [
      'Stay away from the slide area; secondary slides may follow.',
      'Check for injured or trapped persons near the slide perimeter without entering unstable mud.',
      'Check for damaged gas lines, electrical cables, and water pipes.',
      'Report broken utility lines and road blockages to local emergency authorities.'
    ],
    dos: [
      'DO evacuate immediately if you hear snapping trees or cracking earth.',
      'DO move out of the path of debris by moving sideways, not downhill.',
      'DO assist elderly or mobility-impaired neighbors if safe.'
    ],
    donts: [
      'DON\'T cross flooded or mud-covered bridges or roads in hilly regions.',
      'DON\'T sleep in downhill ground-floor rooms during severe monsoon downpours.',
      'DON\'T re-enter slide zones until structural geologists clear the slope.'
    ],
    emergencyChecklist: [
      'High-decibel emergency whistle',
      'Sturdy hiking boots with non-slip grip',
      'Heavy work gloves & helmet',
      'Portable radio & spare batteries',
      'First aid kit'
    ]
  },
  {
    id: 'tsunami',
    title: 'Tsunami Safety',
    tagline: 'Head for High Ground Immediately',
    iconName: 'Compass',
    image: tsunamiImg,
    whatIsIt: 'A tsunami is a series of massive ocean waves caused by underwater earthquakes, volcanic eruptions, or submarine landslides. Waves can travel at speed of jet planes across ocean basins.',
    warningSigns: [
      'A strong earthquake felt in a coastal area',
      'Rapid and dramatic withdrawal of sea water exposing the ocean floor',
      'A loud roaring ocean noise similar to a freight train or jet engine'
    ],
    before: [
      'Know your coastal area\'s tsunami risk level and designated tsunami evacuation zones.',
      'Identify high ground (at least 100 feet / 30 meters above sea level) or 2 miles inland.',
      'Practice evacuation routes on foot; roads may be blocked by earthquake debris.',
      'Keep an Emergency Go-Bag near your front door.'
    ],
    during: [
      'If you feel a strong earthquake at the coast: DROP, COVER, HOLD, then IMMEDIATELY head inland to high ground.',
      'Do NOT wait for official tsunami warnings if you see sea water receding rapidly!',
      'Move on foot if possible to avoid traffic gridlocks.',
      'If caught in the water: Grab onto a floating object like a tree trunk, door, or raft.'
    ],
    after: [
      'Stay on high ground. Tsunamis are a SERIES of waves lasting for hours; the first wave is rarely the largest.',
      'Return to coastal lowlands only when emergency authorities give official all-clear signals.',
      'Avoid contact with tsunami floodwaters due to hazardous debris and contamination.',
      'Use text messaging or offline apps to communicate rather than voice calls to save network bandwidth.'
    ],
    dos: [
      'DO head inland and uphill immediately upon feeling coastal shaking or sea recession.',
      'DO stay at safe altitude for several hours until official cleared notice.',
      'DO help children and elderly reach high ground.'
    ],
    donts: [
      'DON\'T go down to the beach to watch a tsunami wave coming.',
      'DON\'T return to coastal areas after the first wave passes.',
      'DON\'T drive through coastal roads damaged by earthquake or water.'
    ],
    emergencyChecklist: [
      'Waterproof backpack Go-Bag',
      '3 days of bottled water per person',
      'Whistle and signal mirror',
      'Compact emergency thermal blanket',
      'First aid kit & waterproof flashlight'
    ],
    safeLocations: [
      'Natural hills or elevated ground at least 30 meters (100 feet) above sea level.',
      'Inland locations at least 3 kilometers (2 miles) away from shoreline.',
      'Upper floors (3rd floor or higher) of reinforced concrete vertical evacuation towers.'
    ]
  }
];
