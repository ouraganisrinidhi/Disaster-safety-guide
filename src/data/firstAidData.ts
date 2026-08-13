import { FirstAidTopic } from '../types';

export const FIRST_AID_DISCLAIMER = 'This information is for basic emergency guidance only. Seek professional medical help whenever possible or dial 108/112 immediately.';

export const FIRST_AID_TOPICS: FirstAidTopic[] = [
  {
    id: 'cuts_wounds',
    title: 'Cuts & Minor Wounds',
    iconName: 'Bandage',
    situation: 'Skin break caused by sharp objects, glass, or rough surfaces. Risks include bleeding, dirt contamination, and bacterial infection.',
    immediateSteps: [
      'Wash hands thoroughly with soap and clean water before touching the wound.',
      'Apply direct gentle pressure using a clean cloth, sterile gauze, or bandage to stop minor bleeding.',
      'Rinse the wound under clean running tap water to remove dirt or debris.',
      'Apply an antiseptic ointment (e.g., povidone-iodine or neomycin) if available.',
      'Cover the wound with a sterile adhesive bandage or clean cloth dressing.',
      'Change dressing daily or whenever it becomes wet or dirty.'
    ],
    thingsToAvoid: [
      'DO NOT blow on the open wound or touch it with unwashed hands.',
      'DO NOT use dirty rags, tissues, or adhesive tape directly over an open wound.',
      'DO NOT dig around to remove deeply embedded metal or glass shards.'
    ],
    whenToSeekHelp: [
      'Bleeding does not stop after 10 minutes of direct continuous pressure.',
      'The wound is deep, gaping, or exposed muscle/fat is visible.',
      'The cut was caused by a rusty nail, animal bite, or dirty object (tetanus risk).',
      'Signs of infection develop: increasing redness, throbbing pain, warmth, or pus.'
    ],
    quickTip: 'Clean water is better for washing wounds than alcohol or hydrogen peroxide, which can damage healthy tissue.'
  },
  {
    id: 'burns',
    title: 'Burns & Scalds',
    iconName: 'Flame',
    situation: 'Tissue damage from heat, fire, hot liquid, steam, electrical current, or chemicals.',
    immediateSteps: [
      'Cool the burn immediately under cool (NOT icy) running water for at least 10–20 minutes.',
      'Remove jewelry, watches, or tight clothing around the burn before swelling starts.',
      'Cover the cooled burn loosely with a sterile non-stick bandage or clean cling film wrap.',
      'Keep the burn clean and protected from pressure or friction.',
      'Give oral fluids if the person is conscious and thirsty.'
    ],
    thingsToAvoid: [
      'DO NOT apply ice, ice water, butter, oil, toothpaste, or turmeric paste to a burn.',
      'DO NOT break or pop blisters; intact skin protects against bacterial infection.',
      'DO NOT peel away clothing that is melted or stuck directly to burned skin.'
    ],
    whenToSeekHelp: [
      'The burn covers a large area (larger than the palm of the casualty\'s hand).',
      'The burn involves the face, hands, feet, groin, major joints, or airway.',
      'The skin appears charred white, dark brown, leather-like, or numb (3rd degree burn).',
      'The burn was caused by high-voltage electricity or caustic chemicals.'
    ],
    quickTip: 'Cooling the burn with water for 20 minutes reduces tissue damage and pain significantly even up to 3 hours after injury.'
  },
  {
    id: 'fractures',
    title: 'Fractures & Bone Injuries',
    iconName: 'Bone',
    situation: 'A crack or break in a bone caused by falls, impact, or heavy structural debris.',
    immediateSteps: [
      'Keep the injured area strictly immobilized. Do not try to straighten or push back broken bones.',
      'Improvise a splint using a rolled newspaper, wooden board, or stick wrapped with cloth to support the joint above and below the break.',
      'Apply an ice pack wrapped in a towel for 15-20 minutes to reduce swelling and pain.',
      'Support an injured arm in a sling made from a triangular cloth or shirt hem.',
      'Keep the casualty calm, warm, and resting comfortably.'
    ],
    thingsToAvoid: [
      'DO NOT move a casualty with suspected spine, neck, or back injuries unless in immediate danger.',
      'DO NOT massage, rub, or force movement of an injured limb.',
      'DO NOT give anything by mouth if surgery or anesthesia might be needed.'
    ],
    whenToSeekHelp: [
      'Bone has pierced through the skin (open compound fracture).',
      'The limb appears severely deformed, bent, or cold and pale blue below the break.',
      'There is intense pain, numbness, or inability to feel fingers or toes.',
      'Suspected injury to neck, spine, skull, or pelvis.'
    ],
    quickTip: 'Always check circulation (pulse, skin color, temperature) below the splint to ensure it is not wrapped too tightly.'
  },
  {
    id: 'bleeding',
    title: 'Severe Bleeding',
    iconName: 'Droplet',
    situation: 'Rapid, heavy blood loss from arterial or venous wounds. Life-threatening emergency.',
    immediateSteps: [
      'Apply firm, DIRECT pressure over the bleeding point using a clean cloth, pad, or gloved hand.',
      'Have the casualty lie down flat to minimize shock risk.',
      'Maintain continuous direct pressure for at least 10–15 minutes without lifting the pad to check.',
      'If blood soaks through, do NOT remove the first pad; add another clean pad on top and keep pressing hard.',
      'Elevate the bleeding limb above heart level ONLY if no fracture is suspected.',
      'Secure the pad tightly with a roller bandage once bleeding slows.'
    ],
    thingsToAvoid: [
      'DO NOT lift the cloth pad repeatedly to inspect the wound; this disrupts blood clotting.',
      'DO NOT apply a tight tourniquet unless properly trained and direct pressure fails for life-threatening limb hemorrhage.',
      'DO NOT remove large impaled objects sticking out of a wound; pad around them.'
    ],
    whenToSeekHelp: [
      'Bleeding is spurting brightly or does not stop after 15 minutes of direct pressure.',
      'Casualty shows signs of shock: pale skin, cold sweat, rapid weak pulse, dizziness, or loss of consciousness.',
      'Wound contains a foreign body that cannot be safely removed.'
    ],
    quickTip: 'Direct hard pressure is the most effective way to stop almost all severe bleeding.'
  },
  {
    id: 'fainting',
    title: 'Fainting & Loss of Consciousness',
    iconName: 'UserX',
    situation: 'Temporary loss of consciousness caused by a sudden drop in blood flow to the brain.',
    immediateSteps: [
      'Lie the person flat on their back on the floor.',
      'Elevate their legs 12 inches (30 cm) off the ground to restore blood flow to the head.',
      'Loosen tight clothing around the neck, chest, and waist.',
      'Ensure plenty of fresh air around the person; ask bystanders to stand back.',
      'Check breathing and pulse. If unresponsive and not breathing, begin CPR immediately if trained.',
      'When conscious, keep them resting for 10-15 minutes before helping them stand up slowly.'
    ],
    thingsToAvoid: [
      'DO NOT splash water on their face or force them to drink liquids while unconscious.',
      'DO NOT slap their face or place pillows under their head while faint.',
      'DO NOT let them stand up immediately upon regaining consciousness.'
    ],
    whenToSeekHelp: [
      'Person remains unconscious for more than 1–2 minutes.',
      'Fainting occurs during physical exercise or while lying down.',
      'Person experiences chest pain, shortness of breath, irregular heartbeat, or numbness before fainting.',
      'Person sustained a head injury during the fall.'
    ],
    quickTip: 'If someone feels lightheaded before fainting, have them sit down and place their head between their knees or lie down.'
  },
  {
    id: 'electric_shock',
    title: 'Electric Shock',
    iconName: 'Zap',
    situation: 'Electrical current passing through the human body, causing cardiac arrest, internal organ burns, or muscle spasms.',
    immediateSteps: [
      'DO NOT touch the victim directly if they are still in contact with the live electrical source!',
      'Turn off the main electrical power supply / breaker immediately.',
      'If power cannot be turned off, use a dry non-conductive object (wooden broom handle, dry cardboard, rubber mat) to separate the victim from the live wire.',
      'Once safe, check if the person is breathing and has a pulse.',
      'If not breathing, call emergency services (108/112) and begin CPR if trained.',
      'Treat electrical entry and exit burn wounds with cool sterile cloths.'
    ],
    thingsToAvoid: [
      'DO NOT touch the victim with bare hands or conductive metal objects while they are touching live power.',
      'DO NOT use wet objects or stand on damp ground while attempting a rescue.',
      'DO NOT move a victim who fell from height unless in immediate danger.'
    ],
    whenToSeekHelp: [
      'Call emergency ambulance (108/112) immediately for ALL high-voltage electric shocks.',
      'Victim experienced loss of consciousness, confusion, irregular heartbeat, or respiratory distress.',
      'Presence of severe burn wounds on skin where electrical current entered or exited.'
    ],
    quickTip: 'High voltage lines (over 1000V) can arc through the air; maintain at least 30 feet distance until power company cuts supply.'
  },
  {
    id: 'heat_exhaustion',
    title: 'Heat Exhaustion & Heatstroke',
    iconName: 'Sun',
    situation: 'Overheating of the body due to prolonged high ambient temperature, high humidity, or dehydration.',
    immediateSteps: [
      'Move the person immediately to a cool, shaded, or air-conditioned area.',
      'Remove or loosen heavy, excess clothing.',
      'Cool the body by spraying or wiping skin with cool water and fanning them vigorously.',
      'Apply cold packs or damp cloths to ice-point areas: neck, armpits, and groin.',
      'If conscious and able to swallow, give small sips of cool water or ORS (oral rehydration salts) solution.'
    ],
    thingsToAvoid: [
      'DO NOT give icy drinks or force liquids if the person is drowsy, vomiting, or unconscious.',
      'DO NOT give fever-reducing medicines like aspirin or paracetamol; they do not treat heatstroke.',
      'DO NOT leave the person alone in hot environments.'
    ],
    whenToSeekHelp: [
      'High body temperature (104°F / 40°C or higher).',
      'Confusion, slurred speech, delirium, seizures, or loss of consciousness (signs of medical emergency Heatstroke).',
      'Vomiting prevents drinking fluids or symptoms worsen after 30 minutes of cooling.'
    ],
    quickTip: 'Heatstroke is a medical emergency that can be fatal without rapid cooling and hospital care.'
  },
  {
    id: 'snake_bites',
    title: 'Snake Bites',
    iconName: 'AlertTriangle',
    situation: 'Venomous or non-venomous bite from snakes common in outdoor or flood emergency zones.',
    immediateSteps: [
      'Keep the victim calm and strictly still. Anxiety and movement speed up venom spread through the lymphatic system.',
      'Immobilize the bitten limb using a splint or sling, keeping it at or slightly below heart level.',
      'Remove rings, watches, anklets, or tight clothing near the bite before swelling occurs.',
      'Clean the bite area gently with soap and clean water.',
      'Note the snake\'s color, shape, and head markings from a safe distance for doctor identification.',
      'Transport the casualty immediately to the nearest hospital with anti-snake venom (ASV).'
    ],
    thingsToAvoid: [
      'DO NOT cut, slash, or burn the bite wound.',
      'DO NOT try to suck out venom with mouth or mechanical pumps.',
      'DO NOT apply tight tourniquets or ice packs; this causes severe localized tissue necrosis.',
      'DO NOT give alcohol, coffee, or herbal remedies.'
    ],
    whenToSeekHelp: [
      'Seek immediate hospital emergency care for EVERY snake bite.',
      'Watch for symptoms: fang marks, burning pain, swelling, double vision, difficulty breathing, or drooping eyelids.'
    ],
    quickTip: 'Rapid hospital transport is the only proven cure. Modern hospitals treat bites with universal Anti-Snake Venom (ASV).'
  },
  {
    id: 'choking',
    title: 'Choking Emergency',
    iconName: 'ShieldAlert',
    situation: 'Airway blockage caused by food, small objects, or foreign debris preventing breathing.',
    immediateSteps: [
      'Determine if the person can cough or speak: If coughing loudly, encourage them to keep coughing.',
      'If unable to speak, cough, or breathe (hands clutching throat sign):',
      '1. Stand behind the person and lean them slightly forward.',
      '2. Give up to 5 sharp BACK BLOWS between shoulder blades using the heel of your hand.',
      '3. Give up to 5 ABDOMINAL THRUSTS (Heimlich Maneuver): Place a fist just above the navel, grasp fist with other hand, and pull inward and upward sharply.',
      '4. Alternate 5 back blows and 5 abdominal thrusts until object is dislodged.',
      'For pregnant women or obese individuals: Perform CHEST THRUSTS over lower breastbone instead of abdominal thrusts.'
    ],
    thingsToAvoid: [
      'DO NOT slap their back if they are coughing strongly; coughing is the best natural way to clear airway.',
      'DO NOT perform blind finger sweeps inside the mouth; you may push the object deeper.'
    ],
    whenToSeekHelp: [
      'Person loses consciousness: Call 108/112 immediately, lower them gently to ground, and start CPR.',
      'Medical evaluation is needed after abdominal thrusts to check for internal injuries.'
    ],
    quickTip: 'For infants under 1 year: Use 5 gentle back blows followed by 5 two-finger chest thrusts while supporting baby head face-down on your forearm.'
  }
];
