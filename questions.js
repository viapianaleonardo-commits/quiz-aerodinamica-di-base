const QUESTIONS = [
  {
    "id": "Q1",
    "num": 1,
    "q": "The ISA",
    "opts": {
      "A": "assumes a sea level temperature of 25 degrees C.",
      "B": "is referenced from the equator.",
      "C": "is taken from 45 degrees latitude."
    },
    "ans": "C"
  },
  {
    "id": "Q2",
    "num": 2,
    "q": "When the pressure is half of that at sea level, what is the altitude?",
    "opts": {
      "A": "12,000 ft.",
      "B": "18,000 ft.",
      "C": "8,000 ft."
    },
    "ans": "B"
  },
  {
    "id": "Q3",
    "num": 3,
    "q": "If gauge pressure on a standard day at sea level is 25 PSI, the absolute pressure is",
    "opts": {
      "A": "39.7 PSI.",
      "B": "10.3 PSI.",
      "C": "43.8 PSI."
    },
    "ans": "A"
  },
  {
    "id": "Q4",
    "num": 4,
    "q": "For a fixed mass of gas at constant volume, pressure decreases",
    "opts": {
      "A": "inversely proportional to a change in temperature.",
      "B": "proportionally with a decrease in temperature.",
      "C": "with no direct relationship to temperature."
    },
    "ans": "B"
  },
  {
    "id": "Q5",
    "num": 5,
    "q": "As air gets colder, the service ceiling of an aircraft",
    "opts": {
      "A": "reduces slightly.",
      "B": "increases.",
      "C": "remains the same."
    },
    "ans": "B"
  },
  {
    "id": "Q6",
    "num": 6,
    "q": "What is sea level pressure?",
    "opts": {
      "A": "1012.3 mb.",
      "B": "1013.2 mb.",
      "C": "1032.2 mb."
    },
    "ans": "B"
  },
  {
    "id": "Q7",
    "num": 7,
    "q": "How does IAS at the point of stall vary with height?",
    "opts": {
      "A": "It decreases proportionally.",
      "B": "It is practically constant.",
      "C": "It increases proportionally."
    },
    "ans": "B"
  },
  {
    "id": "Q8",
    "num": 8,
    "q": "What is the lapse rate with regard to temperature?",
    "opts": {
      "A": "4 degrees C per 1000 ft.",
      "B": "1.98 degrees C per 1000 ft.",
      "C": "1.98 degrees F per 1000 ft."
    },
    "ans": "B"
  },
  {
    "id": "Q9",
    "num": 9,
    "q": "Standard sea level temperature is",
    "opts": {
      "A": "20 degrees Celsius.",
      "B": "0 degrees Celsius.",
      "C": "15 degrees Celsius."
    },
    "ans": "C"
  },
  {
    "id": "Q10",
    "num": 10,
    "q": "As altitude increases, pressure",
    "opts": {
      "A": "decreases exponentially.",
      "B": "reduces at a constant rate.",
      "C": "rises exponentially."
    },
    "ans": "A"
  },
  {
    "id": "Q11",
    "num": 11,
    "q": "Lapse rate usually refers to",
    "opts": {
      "A": "density.",
      "B": "pressure.",
      "C": "temperature."
    },
    "ans": "C"
  },
  {
    "id": "Q12",
    "num": 12,
    "q": "Temperature above 36,000 feet will",
    "opts": {
      "A": "increase exponentially.",
      "B": "decrease exponentially.",
      "C": "remain constant."
    },
    "ans": "C"
  },
  {
    "id": "Q13",
    "num": 13,
    "q": "With increasing altitude pressure decreases and",
    "opts": {
      "A": "temperature decreases at the same rate as pressure.",
      "B": "temperature decreases but at a lower rate than pressure reduces.",
      "C": "temperature stays constant up to 36,000 ft."
    },
    "ans": "B"
  },
  {
    "id": "Q14",
    "num": 14,
    "q": "Under ISA conditions, what is the air temperature at 30,000 ft?",
    "opts": {
      "A": "-60degreesC.",
      "B": "0degreesC.",
      "C": "-45degreesC."
    },
    "ans": "C"
  },
  {
    "id": "Q15",
    "num": 15,
    "q": "At what altitude is the tropopause?",
    "opts": {
      "A": "36,000 ft.",
      "B": "57,000 ft.",
      "C": "63,000 ft."
    },
    "ans": "A"
  },
  {
    "id": "Q16",
    "num": 16,
    "q": "What approximate percentage of oxygen is in the atmosphere?",
    "opts": {
      "A": "12%.",
      "B": "21%.",
      "C": "78%."
    },
    "ans": "B"
  },
  {
    "id": "Q17",
    "num": 17,
    "q": "Which has the greater density?",
    "opts": {
      "A": "Air at low altitude.",
      "B": "Air at high altitude.",
      "C": "Density is constant at all altitudes."
    },
    "ans": "A"
  },
  {
    "id": "Q18",
    "num": 18,
    "q": "At what altitude does stratosphere commence approximately?",
    "opts": {
      "A": "Sea level.",
      "B": "36,000 ft.",
      "C": "63,000 ft."
    },
    "ans": "B"
  },
  {
    "id": "Q19",
    "num": 19,
    "q": "A pressure of one atmosphere is equal to",
    "opts": {
      "A": "14.7 psi.",
      "B": "1 inch of Hg.",
      "C": "100 millibar."
    },
    "ans": "A"
  },
  {
    "id": "Q20",
    "num": 20,
    "q": "The millibar is a unit of",
    "opts": {
      "A": "atmospheric temperature.",
      "B": "pressure altitude.",
      "C": "barometric pressure."
    },
    "ans": "C"
  },
  {
    "id": "Q21",
    "num": 21,
    "q": "With an increase in altitude under I.S.A. conditions the temperature in the troposphere",
    "opts": {
      "A": "stays constant.",
      "B": "decreases.",
      "C": "rises."
    },
    "ans": "B"
  },
  {
    "id": "Q22",
    "num": 22,
    "q": "A barometer indicates",
    "opts": {
      "A": "pressure.",
      "B": "density.",
      "C": "temperature."
    },
    "ans": "A"
  },
  {
    "id": "Q23",
    "num": 23,
    "q": "Which condition is the actual amount of water vapour in a mixture of air and water?",
    "opts": {
      "A": "Relative humidity.",
      "B": "Absolute humidity.",
      "C": "Dew point."
    },
    "ans": "B"
  },
  {
    "id": "Q24",
    "num": 24,
    "q": "Which will weigh the least?",
    "opts": {
      "A": "98 parts of dry air and 2 parts of water vapour.",
      "B": "50 parts of dry air and 50 parts of water vapour.",
      "C": "35 parts of dry air and 65 parts of water vapour."
    },
    "ans": "C"
  },
  {
    "id": "Q25",
    "num": 25,
    "q": "Which is the ratio of the water vapour actually present in the atmosphere to the amount that would be present if the air were saturated at the prevailing temperature and pressure?",
    "opts": {
      "A": "Absolute humidity.",
      "B": "Dew point.",
      "C": "Relative humidity."
    },
    "ans": "C"
  },
  {
    "id": "Q26",
    "num": 26,
    "q": "The speed of sound in the atmosphere",
    "opts": {
      "A": "changes with a change in air pressure.",
      "B": "varies with the frequency of sound waves.",
      "C": "changes with a change in temperature."
    },
    "ans": "C"
  },
  {
    "id": "Q27",
    "num": 27,
    "q": "Which statement concerning heat and/or temperature is true?",
    "opts": {
      "A": "Temperature is a measure of the kinetic energy of the molecules of any substance.",
      "B": "Temperature is a measure of the potential energy of the molecules of a substance.",
      "C": "Temperature and heat have an inverse relationship to each other."
    },
    "ans": "A"
  },
  {
    "id": "Q28",
    "num": 28,
    "q": "What is absolute humidity?",
    "opts": {
      "A": "The temperature at which humid air must be cooled to reach saturation.",
      "B": "The ratio of water vapor present to the maximum possible amount.",
      "C": "The amount of water vapor, usually discussed per unit volume."
    },
    "ans": "C"
  },
  {
    "id": "Q29",
    "num": 29,
    "q": "The temperature to which humid air must be cooled at constant pressure to become saturated is called",
    "opts": {
      "A": "relative humidity.",
      "B": "dew point.",
      "C": "absolute humidity."
    },
    "ans": "B"
  },
  {
    "id": "Q30",
    "num": 30,
    "q": "Above 65,800 ft temperature",
    "opts": {
      "A": "decreases by 1.98 degrees C per 1000 ft up to 105,000 ft.",
      "B": "remains constant up to 105,000 ft.",
      "C": "increases by 0.303 degrees C per 1000 ft up to 105,000 ft."
    },
    "ans": "C"
  },
  {
    "id": "Q31",
    "num": 31,
    "q": "At sea level, ISA atmospheric pressure is",
    "opts": {
      "A": "14.7 kPa.",
      "B": "10 Bar.",
      "C": "14.7 PSI."
    },
    "ans": "C"
  },
  {
    "id": "Q32",
    "num": 32,
    "q": "On a very hot day with ambient temperature higher than ISA, the pressure altitude is 20,000 ft. How much will the density altitude be?",
    "opts": {
      "A": "exactly 20,000ft.",
      "B": "greater than 20,000ft.",
      "C": "less than 20,000ft."
    },
    "ans": "B"
  },
  {
    "id": "Q33",
    "num": 33,
    "q": "The atmospheric zone immediately above the tropopause, where the temperature remains fairly constant, is called the",
    "opts": {
      "A": "stratosphere.",
      "B": "ionosphere.",
      "C": "troposphere."
    },
    "ans": "A"
  },
  {
    "id": "Q34",
    "num": 34,
    "q": "In the ISA the height of the tropopause is",
    "opts": {
      "A": "11,000 feet.",
      "B": "11,000 metres.",
      "C": "36,000 metres."
    },
    "ans": "B"
  },
  {
    "id": "Q35",
    "num": 35,
    "q": "In the ISA the sea level pressure is taken to be",
    "opts": {
      "A": "14 PSI.",
      "B": "1013.2 mb.",
      "C": "1.013 mb."
    },
    "ans": "B"
  },
  {
    "id": "Q36",
    "num": 36,
    "q": "Within the troposphere, the ISA temperature lapse rate with altitude is taken to be:",
    "opts": {
      "A": "exponential.",
      "B": "linear.",
      "C": "non-linear."
    },
    "ans": "B"
  },
  {
    "id": "Q37",
    "num": 37,
    "q": "Put in sequence from the ground up",
    "opts": {
      "A": "tropopause, stratosphere, troposphere.",
      "B": "tropopause, troposphere, stratosphere.",
      "C": "troposphere, tropopause, stratosphere."
    },
    "ans": "C"
  },
  {
    "id": "Q38",
    "num": 38,
    "q": "The International Standard Atmosphere can be described as",
    "opts": {
      "A": "the atmosphere at 45 degrees north latitude under standard sea-level conditions.",
      "B": "the atmosphere at the equator adjusted for seasonal temperature variation.",
      "C": "the atmosphere which can be used Worldwide to provide comparable performance results."
    },
    "ans": "C"
  },
  {
    "id": "Q39",
    "num": 39,
    "q": "The temperature lapse rate below the tropopause is",
    "opts": {
      "A": "1 degree C per 1000 ft.",
      "B": "2 degrees C per 1000 ft.",
      "C": "3 degrees C per 1000 ft."
    },
    "ans": "B"
  },
  {
    "id": "Q40",
    "num": 40,
    "q": "Above the tropopause air pressure",
    "opts": {
      "A": "reduces at a steady rate.",
      "B": "decreases exponentially.",
      "C": "rises exponentially."
    },
    "ans": "B"
  },
  {
    "id": "Q41",
    "num": 41,
    "q": "Which of the following is correct?",
    "opts": {
      "A": "Absolute pressure + Atmospheric pressure = Gauge pressure.",
      "B": "Absolute pressure = Gauge pressure + Atmospheric pressure.",
      "C": "Atmospheric pressure = Absolute pressure + Gauge pressure."
    },
    "ans": "B"
  },
  {
    "id": "Q42",
    "num": 42,
    "q": "As the altitude increases what happens of the ratio of Nitrogen to Oxygen?",
    "opts": {
      "A": "Increases with altitude.",
      "B": "Decreases at higher altitudes.",
      "C": "Stays the same."
    },
    "ans": "C"
  },
  {
    "id": "Q43",
    "num": 43,
    "q": "What happens to the density of air as altitude is increased?",
    "opts": {
      "A": "Decreases.",
      "B": "Stays the same.",
      "C": "Increases."
    },
    "ans": "A"
  },
  {
    "id": "Q44",
    "num": 44,
    "q": "An aircraft is travelling at a speed of 720 nautical miles per hour. To calculate speed in MPH you",
    "opts": {
      "A": "divide by 0.83.",
      "B": "multiply by 0.83.",
      "C": "multiply by 1.15."
    },
    "ans": "C"
  },
  {
    "id": "Q45",
    "num": 45,
    "q": "The CofP is the point where",
    "opts": {
      "A": "the lift can be said to act.",
      "B": "the three axis of rotation meet.",
      "C": "all the forces on an aircraft act."
    },
    "ans": "A"
  },
  {
    "id": "Q46",
    "num": 46,
    "q": "At stall, the wingtip stagnation point",
    "opts": {
      "A": "doesn't move from its position.",
      "B": "moves toward the lower surface of the wing.",
      "C": "moves toward the upper surface of the wing."
    },
    "ans": "B"
  },
  {
    "id": "Q47",
    "num": 47,
    "q": "The rigging angle of incidence of an elevator is",
    "opts": {
      "A": "the angle between the bottom surface of the elevator and the longitudinal datum.",
      "B": "the angle between the bottom surface of the elevator and the horizontal in the rigging position.",
      "C": "the angle between the mean chord line and the horizontal in the rigging position."
    },
    "ans": "C"
  },
  {
    "id": "Q48",
    "num": 48,
    "q": "Which of the following is true?",
    "opts": {
      "A": "Lift acts at right angles to the relative airflow and weight acts vertically down.",
      "B": "Lift acts perpendicular to the wing chord line and weight acts vertically downward.",
      "C": "Lift acts perpendicular to the relative airflow and weight acts normal to the aircraft centre line."
    },
    "ans": "A"
  },
  {
    "id": "Q49",
    "num": 49,
    "q": "What happens to air flowing at the speed of sound when it enters a converging duct?",
    "opts": {
      "A": "Velocity increases, pressure and density decreases.",
      "B": "Velocity, pressure and density increase.",
      "C": "Velocity decreases, pressure and density increase."
    },
    "ans": "C"
  },
  {
    "id": "Q50",
    "num": 50,
    "q": "As the angle of attack of an airfoil increases the centre of pressure",
    "opts": {
      "A": "remains stationary.",
      "B": "moves aft.",
      "C": "moves forward."
    },
    "ans": "C"
  },
  {
    "id": "Q51",
    "num": 51,
    "q": "Vapour trails from the wingtips of an aircraft in flight are caused by",
    "opts": {
      "A": "low pressure above the wing and high pressure below the wing causing vortices.",
      "B": "low pressure above the wing and high pressure below the wing causing a temperature rise.",
      "C": "high pressure above the wing and low pressure below the wing causing vortices."
    },
    "ans": "A"
  },
  {
    "id": "Q52",
    "num": 52,
    "q": "The chord line of a wing is a line that runs from",
    "opts": {
      "A": "the centre of the leading edge of the wing to the trailing edge.",
      "B": "the upper camber line of the wing to the trailing edge.",
      "C": "from one wing tip across the fuselage to the other."
    },
    "ans": "A"
  },
  {
    "id": "Q53",
    "num": 53,
    "q": "The angle of incidence of a wing is an angle formed by lines",
    "opts": {
      "A": "parallel to the chord line and longitudinal axis.",
      "B": "parallel to the chord line and vertical axis.",
      "C": "parallel to the chord line and lateral axis."
    },
    "ans": "A"
  },
  {
    "id": "Q54",
    "num": 54,
    "q": "The centre of pressure of an aerofoil is located",
    "opts": {
      "A": "30 - 40% of the chord line forward of the leading edge.",
      "B": "50% of the chord line back from the leading edge.",
      "C": "30 - 40% of the chord line back from the leading edge."
    },
    "ans": "C"
  },
  {
    "id": "Q55",
    "num": 55,
    "q": "Compressibility eﬀect is",
    "opts": {
      "A": "drag associated with the external form and shape of an aircraft in subsonic flight.",
      "B": "the increase in total drag of an aerofoil in transonic flight due to the formation of shock waves.",
      "C": "drag associated with the friction of air flowing over the wetted surface area of the aircraft structure."
    },
    "ans": "B"
  },
  {
    "id": "Q56",
    "num": 56,
    "q": "A high aspect ratio wing will give",
    "opts": {
      "A": "high profile and low induced drag.",
      "B": "low profile and high induced drag.",
      "C": "low profile and low induced drag."
    },
    "ans": "C"
  },
  {
    "id": "Q57",
    "num": 57,
    "q": "Aerofoil eﬃciency is defined by",
    "opts": {
      "A": "lift over drag.",
      "B": "lift over weight.",
      "C": "drag over lift."
    },
    "ans": "A"
  },
  {
    "id": "Q58",
    "num": 58,
    "q": "The relationship between induced drag and airspeed is, induced drag is",
    "opts": {
      "A": "directly proportional to the square of the airspeed.",
      "B": "directly proportional to airspeed alone.",
      "C": "inversely proportional to the square of the speed."
    },
    "ans": "C"
  },
  {
    "id": "Q59",
    "num": 59,
    "q": "What is the definition of Angle of Incidence?",
    "opts": {
      "A": "The angle the underside of the mainplane or tailplane makes with the horizontal.",
      "B": "The angle the underside of the mainplane or tailplane makes with the longitudinal datum line.",
      "C": "The angle the chord of the mainplane or tailplane makes with the horizontal."
    },
    "ans": "C"
  },
  {
    "id": "Q60",
    "num": 60,
    "q": "What is Boundary Layer?",
    "opts": {
      "A": "Separated layer of air that detaches at the leading edge and forms a stationary boundary region above the wing chord line.",
      "B": "Sluggish low energy air that sticks to the wing surface and gradually gets faster until it joins the free stream flow of air.",
      "C": "Turbulent air that moves rapidly from the leading edge to the trailing edge well above the wing surface in the free stream."
    },
    "ans": "B"
  },
  {
    "id": "Q61",
    "num": 61,
    "q": "What is the collective term for the fin and rudder and other surfaces aft of the centre of gravity that helps directional stability?",
    "opts": {
      "A": "Empennage and vertical stabiliser.",
      "B": "Forward fuselage keel area.",
      "C": "Eﬀective keel surface."
    },
    "ans": "C"
  },
  {
    "id": "Q62",
    "num": 62,
    "q": "A decrease in incidence toward the wing tip may be provided to",
    "opts": {
      "A": "prevent adverse yaw eﬀects during a coordinated turn.",
      "B": "retain lateral control eﬀectiveness at high angles of attack.",
      "C": "prevent spanwise flow across the upper wing surface."
    },
    "ans": "B"
  },
  {
    "id": "Q63",
    "num": 63,
    "q": "Low wing loading",
    "opts": {
      "A": "increases stalling speed, landing speed and the landing run.",
      "B": "increases lift, stalling speed and overall maneuverability.",
      "C": "decreases stalling speed, landing speed and landing run."
    },
    "ans": "C"
  },
  {
    "id": "Q64",
    "num": 64,
    "q": "As a general rule, if the aerodynamic angle of incidence (angle of attack) of an aerofoil is slightly increased, the centre of pressure will",
    "opts": {
      "A": "move laterally towards the wing tip area.",
      "B": "move forward towards the leading edge.",
      "C": "remain fixed and never change position."
    },
    "ans": "B"
  },
  {
    "id": "Q65",
    "num": 65,
    "q": "When does the angle of incidence change?",
    "opts": {
      "A": "It never changes.",
      "B": "When aircraft attitude changes.",
      "C": "During a climb or descent."
    },
    "ans": "A"
  },
  {
    "id": "Q66",
    "num": 66,
    "q": "As the angle of attack decreases, what happens to the centre of pressure?",
    "opts": {
      "A": "It moves rearwards.",
      "B": "It is not aﬀected.",
      "C": "It moves forwards."
    },
    "ans": "A"
  },
  {
    "id": "Q67",
    "num": 67,
    "q": "A decrease in pressure over the upper surface of a wing or aerofoil is responsible for",
    "opts": {
      "A": "approximately 2/3 (two thirds) of the lift obtained.",
      "B": "approximately 1/2 (one half) of the lift obtained.",
      "C": "approximately 1/3 (one third) of the lift obtained."
    },
    "ans": "A"
  },
  {
    "id": "Q68",
    "num": 68,
    "q": "At a constant true airspeed, which of the following types of drag increases as the aircraft gains altitude?",
    "opts": {
      "A": "Interference drag.",
      "B": "Parasite drag.",
      "C": "Induced drag."
    },
    "ans": "C"
  },
  {
    "id": "Q69",
    "num": 69,
    "q": "The layer of air over the surface of an aerofoil which is slower moving, in relation to the rest of the airflow, is known as",
    "opts": {
      "A": "transition layer.",
      "B": "camber layer.",
      "C": "boundary layer."
    },
    "ans": "C"
  },
  {
    "id": "Q70",
    "num": 70,
    "q": "What is a controlling factor of turbulence and skin friction?",
    "opts": {
      "A": "Countersunk rivets used on skin exterior.",
      "B": "Aspect ratio of the wing planform.",
      "C": "Fineness ratio of the fuselage profile."
    },
    "ans": "A"
  },
  {
    "id": "Q71",
    "num": 71,
    "q": "If the C of G is aft of the Centre of Pressure",
    "opts": {
      "A": "when the aircraft yaws the aerodynamic forces act forward of the Centre of Pressure.",
      "B": "changes in lift produce a pitching moment which acts to increase the change in lift.",
      "C": "when the aircraft sideslips, the C of G causes the nose to turn into the relative wind applying a restoring force."
    },
    "ans": "B"
  },
  {
    "id": "Q72",
    "num": 72,
    "q": "The upper part of the wing in comparison to the lower",
    "opts": {
      "A": "develops less overall lift.",
      "B": "develops equal lift.",
      "C": "develops more lift."
    },
    "ans": "C"
  },
  {
    "id": "Q73",
    "num": 73,
    "q": "What eﬀect would a forward CG have on an aircraft on landing?",
    "opts": {
      "A": "Increase stalling speed.",
      "B": "Reduce the stalling speed.",
      "C": "No eﬀect on the landing."
    },
    "ans": "A"
  },
  {
    "id": "Q74",
    "num": 74,
    "q": "QNH refers to",
    "opts": {
      "A": "setting the standard pressure of 1013.25 hPa so the altimeter reads pressure altitude above the standard datum plane.",
      "B": "setting the altimeter subscale to zero millibars so that the instrument reads height above ground level at all times.",
      "C": "setting the mean sea level atmospheric pressure so an altimeter reads the aerodrome altitude above mean sea level."
    },
    "ans": "C"
  },
  {
    "id": "Q75",
    "num": 75,
    "q": "QNE refers to",
    "opts": {
      "A": "setting the mean sea level atmospheric pressure in accordance with ICAO standard atmosphere i.e. 1013 millibars.",
      "B": "Setting an altimeter so it reads the aerodrome elevation above mean sea level on the ground.",
      "C": "Setting the pressure subscale to read the current local QFE pressure at the aerodrome."
    },
    "ans": "A"
  },
  {
    "id": "Q76",
    "num": 76,
    "q": "An aspect ratio of 8 : 1 would mean",
    "opts": {
      "A": "span 64, mean chord 8.",
      "B": "mean chord 64, span 8.",
      "C": "span squared 64, chord 8."
    },
    "ans": "A"
  },
  {
    "id": "Q77",
    "num": 77,
    "q": "QFE is",
    "opts": {
      "A": "airfield pressure.",
      "B": "standard sea-level pressure.",
      "C": "sea-level pressure."
    },
    "ans": "A"
  },
  {
    "id": "Q78",
    "num": 78,
    "q": "For any given speed, a decrease in aircraft weight, the induced drag will",
    "opts": {
      "A": "decrease.",
      "B": "remain the same.",
      "C": "increase."
    },
    "ans": "A"
  },
  {
    "id": "Q79",
    "num": 79,
    "q": "The amount of lift generated by a wing is",
    "opts": {
      "A": "greatest at the tip.",
      "B": "constant along the span.",
      "C": "greatest at the root."
    },
    "ans": "C"
  },
  {
    "id": "Q80",
    "num": 80,
    "q": "Induced Drag is",
    "opts": {
      "A": "greatest towards the tip and downwash decreases from tip to root.",
      "B": "greatest towards the wing tip and downwash is greatest towards the root.",
      "C": "greatest towards the wing root and downwash is greatest at the tip."
    },
    "ans": "A"
  },
  {
    "id": "Q81",
    "num": 81,
    "q": "Induced Drag is",
    "opts": {
      "A": "never equal to profile drag.",
      "B": "equal to profile drag at Vmd.",
      "C": "equal to profile drag at stalling angle."
    },
    "ans": "B"
  },
  {
    "id": "Q82",
    "num": 82,
    "q": "With an increase in aircraft weight",
    "opts": {
      "A": "Vmd will be at a higher speed.",
      "B": "Vmd will be at the same speed.",
      "C": "Vmd will be at a lower speed."
    },
    "ans": "A"
  },
  {
    "id": "Q83",
    "num": 83,
    "q": "For a given IAS an increase in altitude will result in",
    "opts": {
      "A": "an increase in induced drag.",
      "B": "no change in the induced drag.",
      "C": "an increase in profile drag."
    },
    "ans": "B"
  },
  {
    "id": "Q84",
    "num": 84,
    "q": "Stall inducers may be fitted to a wing",
    "opts": {
      "A": "at the root to cause the root to stall first.",
      "B": "at the tip to cause the root to stall first.",
      "C": "at the root to cause the tip to stall first."
    },
    "ans": "A"
  },
  {
    "id": "Q85",
    "num": 85,
    "q": "The optimum angle of attack of an aerofoil is the angle at which",
    "opts": {
      "A": "the aerofoil produces its maximum lift.",
      "B": "the aerofoil reaches its zero lift condition.",
      "C": "the highest lift/drag ratio is produced."
    },
    "ans": "C"
  },
  {
    "id": "Q86",
    "num": 86,
    "q": "Minimum total drag of an aircraft occurs",
    "opts": {
      "A": "when induced drag is at a minimum.",
      "B": "at the aircraft stalling speed.",
      "C": "when profile drag equals induced drag."
    },
    "ans": "C"
  },
  {
    "id": "Q87",
    "num": 87,
    "q": "If the weight of an aircraft is increased, the induced drag at a given speed",
    "opts": {
      "A": "will increase.",
      "B": "will decrease.",
      "C": "stays the same."
    },
    "ans": "A"
  },
  {
    "id": "Q88",
    "num": 88,
    "q": "The transition point on a wing is the point where",
    "opts": {
      "A": "the boundary layer flow changes from laminar to turbulent.",
      "B": "the flow divides to pass above and below the wing.",
      "C": "the flow separates from the wing surface."
    },
    "ans": "A"
  },
  {
    "id": "Q89",
    "num": 89,
    "q": "A laminar boundary layer will produce",
    "opts": {
      "A": "more skin friction drag than a turbulent one.",
      "B": "the same skin friction drag as a turbulent one.",
      "C": "less skin friction drag than a turbulent one."
    },
    "ans": "C"
  },
  {
    "id": "Q90",
    "num": 90,
    "q": "The boundary layer is",
    "opts": {
      "A": "thickest at the leading edge.",
      "B": "thickest at the trailing edge.",
      "C": "a constant thickness from leading edge to trailing edge."
    },
    "ans": "B"
  },
  {
    "id": "Q91",
    "num": 91,
    "q": "The amount of thrust produced by a jet engine or a propeller can be calculated using",
    "opts": {
      "A": "Newton's 3rd law.",
      "B": "Newton's 2nd law.",
      "C": "Newton's 1st law."
    },
    "ans": "B"
  },
  {
    "id": "Q92",
    "num": 92,
    "q": "An engine which produces an eﬄux of high speed will be",
    "opts": {
      "A": "less eﬃcient.",
      "B": "more eﬃcient.",
      "C": "unaﬀected by eﬄux speed."
    },
    "ans": "A"
  },
  {
    "id": "Q93",
    "num": 93,
    "q": "Wing loading is calculated by weight",
    "opts": {
      "A": "divided by total lift produced.",
      "B": "divided by gross wing area.",
      "C": "multiplied by gross wing area."
    },
    "ans": "B"
  },
  {
    "id": "Q94",
    "num": 94,
    "q": "Induced drag is",
    "opts": {
      "A": "not related to the aircraft's forward speed.",
      "B": "directly proportional to the aircraft's speed.",
      "C": "inversely proportional to the square of speed."
    },
    "ans": "C"
  },
  {
    "id": "Q95",
    "num": 95,
    "q": "As the angle of attack increases the stagnation point",
    "opts": {
      "A": "moves toward the upper surface.",
      "B": "remains in a fixed position.",
      "C": "moves towards the lower surface."
    },
    "ans": "C"
  },
  {
    "id": "Q96",
    "num": 96,
    "q": "The term pitch-up is due to",
    "opts": {
      "A": "compressibility eﬀect.",
      "B": "ground eﬀect.",
      "C": "longitudinal instability."
    },
    "ans": "C"
  },
  {
    "id": "Q97",
    "num": 97,
    "q": "In a steady climb at a steady IAS, the TAS is",
    "opts": {
      "A": "more than IAS.",
      "B": "the same as IAS.",
      "C": "less than IAS."
    },
    "ans": "A"
  },
  {
    "id": "Q98",
    "num": 98,
    "q": "An untapered straight wing will",
    "opts": {
      "A": "produce adverse yaw when banking.",
      "B": "stall at the root first.",
      "C": "stall at the tip first due to spanwise flow."
    },
    "ans": "B"
  },
  {
    "id": "Q99",
    "num": 99,
    "q": "With the ailerons away from the neutral, induced drag is",
    "opts": {
      "A": "higher on the lower wing plus profile drag also increases.",
      "B": "unchanged but the profile drag is somewhat higher.",
      "C": "higher on the upper wing plus profile drag increases."
    },
    "ans": "C"
  },
  {
    "id": "Q100",
    "num": 100,
    "q": "All the lift can be said to act through the",
    "opts": {
      "A": "centre of pressure.",
      "B": "centre of gravity.",
      "C": "the normal axis."
    },
    "ans": "A"
  },
  {
    "id": "Q101",
    "num": 101,
    "q": "The concept of thrust is explained by",
    "opts": {
      "A": "Bernoulli's theorem.",
      "B": "Newton's 3rd law.",
      "C": "Newton's 1st law."
    },
    "ans": "B"
  },
  {
    "id": "Q102",
    "num": 102,
    "q": "The camber of an aerofoil section is",
    "opts": {
      "A": "the angle which the aerofoil makes with the relative airflow.",
      "B": "the curvature of the median line of the aerofoil.",
      "C": "the angle of incidence towards the tip of a wing."
    },
    "ans": "B"
  },
  {
    "id": "Q103",
    "num": 103,
    "q": "As air flows over the upper cambered surface of an aerofoil, what happens to velocity and pressure?",
    "opts": {
      "A": "Velocity increases, pressure increases.",
      "B": "Velocity increases, pressure decreases.",
      "C": "Velocity decreases, pressure decreases."
    },
    "ans": "B"
  },
  {
    "id": "Q104",
    "num": 104,
    "q": "What is the force that tends to pull an aircraft down towards the earth?",
    "opts": {
      "A": "Thrust.",
      "B": "Weight.",
      "C": "Drag."
    },
    "ans": "B"
  },
  {
    "id": "Q105",
    "num": 105,
    "q": "The angle at which the chord line of the aerofoil is presented to the airflow is known as",
    "opts": {
      "A": "angle of attack.",
      "B": "resultant lift vector.",
      "C": "angle of incidence."
    },
    "ans": "A"
  },
  {
    "id": "Q106",
    "num": 106,
    "q": "The imaginary straight line which passes through an aerofoil section from leading edge to trailing edge is called",
    "opts": {
      "A": "the chord line.",
      "B": "the relative airflow direction.",
      "C": "the centre of pressure."
    },
    "ans": "A"
  },
  {
    "id": "Q107",
    "num": 107,
    "q": "What is the angle between the chord line of the wing, and the longitudinal axis of the aircraft, known as?",
    "opts": {
      "A": "Angle of dihedral.",
      "B": "Angle of attack.",
      "C": "Angle of incidence."
    },
    "ans": "C"
  },
  {
    "id": "Q108",
    "num": 108,
    "q": "Wing tip vortices create a type of drag known as",
    "opts": {
      "A": "form drag.",
      "B": "profile drag.",
      "C": "induced drag."
    },
    "ans": "C"
  },
  {
    "id": "Q109",
    "num": 109,
    "q": "As the angle of attack is increased (up to the stall point), which of the following is correct?",
    "opts": {
      "A": "Lift increases proportionally.",
      "B": "Pressure diﬀerence increases.",
      "C": "Both are correct."
    },
    "ans": "C"
  },
  {
    "id": "Q110",
    "num": 110,
    "q": "What type of drag, depends on the smoothness of the body, and surface area over which the air flows?",
    "opts": {
      "A": "Interference drag.",
      "B": "Induced drag.",
      "C": "Skin friction drag."
    },
    "ans": "C"
  },
  {
    "id": "Q111",
    "num": 111,
    "q": "When airflow velocity over an upper cambered surface of an aerofoil decreases, what takes place?",
    "opts": {
      "A": "Pressure decreases, lift increases.",
      "B": "Pressure increases, lift decreases.",
      "C": "Pressure increases, lift increases."
    },
    "ans": "B"
  },
  {
    "id": "Q112",
    "num": 112,
    "q": "When an aircraft stalls",
    "opts": {
      "A": "lift increases and drag decreases.",
      "B": "both lift and drag increase.",
      "C": "lift decreases and drag increases."
    },
    "ans": "C"
  },
  {
    "id": "Q113",
    "num": 113,
    "q": "An aircraft wing with an aspect ration of 6:1 is proportional so that",
    "opts": {
      "A": "the wing area is six times the span length.",
      "B": "the mean chord is six times the wing thickness.",
      "C": "the wing span is six times the mean chord."
    },
    "ans": "C"
  },
  {
    "id": "Q114",
    "num": 114,
    "q": "Upward and outward inclination of a mainplane is termed",
    "opts": {
      "A": "dihedral.",
      "B": "sweep.",
      "C": "stagger."
    },
    "ans": "A"
  },
  {
    "id": "Q115",
    "num": 115,
    "q": "Which of the following forces act on an aircraft in level flight?",
    "opts": {
      "A": "Lift, drag, and thrust only.",
      "B": "Lift, thrust, weight, but not drag.",
      "C": "Lift, thrust, weight, and drag."
    },
    "ans": "C"
  },
  {
    "id": "Q116",
    "num": 116,
    "q": "With reference to altimeters, QFE is",
    "opts": {
      "A": "setting the standard pressure of 1013.25 hPa so the altimeter displays pressure altitude above the standard datum.",
      "B": "setting the regional barometric pressure so the altimeter indicates height above the nearest terrain feature.",
      "C": "setting aerodrome atmospheric pressure so that an altimeter reads zero on landing and take oﬀ."
    },
    "ans": "C"
  },
  {
    "id": "Q117",
    "num": 117,
    "q": "Wing loading is",
    "opts": {
      "A": "WING AREA multiplied by WING CHORD.",
      "B": "GROSS WEIGHT divided by GROSS WING AREA.",
      "C": "the ultimate tensile strength of the wing structure."
    },
    "ans": "B"
  },
  {
    "id": "Q118",
    "num": 118,
    "q": "Weight is equal to",
    "opts": {
      "A": "mass * acceleration.",
      "B": "mass * gravity.",
      "C": "volume * gravity."
    },
    "ans": "B"
  },
  {
    "id": "Q119",
    "num": 119,
    "q": "Induced drag",
    "opts": {
      "A": "increases with increase in aircraft weight.",
      "B": "increases with an increase in airspeed.",
      "C": "reduces with increased angle of attack."
    },
    "ans": "A"
  },
  {
    "id": "Q120",
    "num": 120,
    "q": "Airflow over the upper surface of the wing generally",
    "opts": {
      "A": "flows toward the tip.",
      "B": "flows towards the root.",
      "C": "flows chordwise from leading to trailing edge."
    },
    "ans": "B"
  },
  {
    "id": "Q121",
    "num": 121,
    "q": "With an increase in aspect ratio for a given IAS, induced drag will",
    "opts": {
      "A": "reduce.",
      "B": "stay constant.",
      "C": "increase."
    },
    "ans": "A"
  },
  {
    "id": "Q122",
    "num": 122,
    "q": "If the density of the air is increased, the lift will",
    "opts": {
      "A": "remain the same.",
      "B": "increase.",
      "C": "decrease."
    },
    "ans": "B"
  },
  {
    "id": "Q123",
    "num": 123,
    "q": "All the factors that aﬀect the lift produced by an aerofoil are",
    "opts": {
      "A": "angle of attack, velocity, wing area, aerofoil shape, air density.",
      "B": "angle of attack, air temperature, velocity, wing area.",
      "C": "angle of attack, density, velocity, wing area."
    },
    "ans": "A"
  },
  {
    "id": "Q124",
    "num": 124,
    "q": "A wing section suitable for high speed would be",
    "opts": {
      "A": "thin with a pronounced high camber profile.",
      "B": "thick with a high camber and blunt leading edge.",
      "C": "thin with little or no camber."
    },
    "ans": "C"
  },
  {
    "id": "Q125",
    "num": 125,
    "q": "The induced drag of an aircraft",
    "opts": {
      "A": "increases if the aspect ratio is increased.",
      "B": "decreases with increasing speed.",
      "C": "increases with increasing speed."
    },
    "ans": "B"
  },
  {
    "id": "Q126",
    "num": 126,
    "q": "As the speed of an aircraft increases, the profile drag",
    "opts": {
      "A": "decreases initially then increases.",
      "B": "increases.",
      "C": "decreases."
    },
    "ans": "B"
  },
  {
    "id": "Q127",
    "num": 127,
    "q": "The stagnation point on an aerofoil is the point where",
    "opts": {
      "A": "the boundary layer changes from laminar to turbulent.",
      "B": "the suction pressure reaches a maximum.",
      "C": "the airflow is brought completely to rest."
    },
    "ans": "C"
  },
  {
    "id": "Q128",
    "num": 128,
    "q": "The stalling of an aerofoil is aﬀected by the",
    "opts": {
      "A": "transition speed ratio.",
      "B": "indicated airspeed.",
      "C": "angle of attack."
    },
    "ans": "C"
  },
  {
    "id": "Q129",
    "num": 129,
    "q": "The most fuel eﬃcient of the following types of engine is the",
    "opts": {
      "A": "turbo-jet engine.",
      "B": "turbo-fan engine.",
      "C": "ramjet engine."
    },
    "ans": "B"
  },
  {
    "id": "Q130",
    "num": 130,
    "q": "The quietest of the following types of engine is the",
    "opts": {
      "A": "turbo-jet engine.",
      "B": "turbo-prop engine.",
      "C": "turbo-fan engine."
    },
    "ans": "C"
  },
  {
    "id": "Q131",
    "num": 131,
    "q": "Forward motion of a glider is provided by",
    "opts": {
      "A": "the weight.",
      "B": "the drag.",
      "C": "the engine."
    },
    "ans": "A"
  },
  {
    "id": "Q132",
    "num": 132,
    "q": "Profile drag consists of what drag types?",
    "opts": {
      "A": "Form, induced and interference.",
      "B": "Form, induced and skin friction.",
      "C": "Form, skin friction and interference."
    },
    "ans": "C"
  },
  {
    "id": "Q133",
    "num": 133,
    "q": "An aircraft in straight and level flight is subject to",
    "opts": {
      "A": "a load factor of 1.",
      "B": "a load factor of 0.5.",
      "C": "a zero load factor."
    },
    "ans": "A"
  },
  {
    "id": "Q134",
    "num": 134,
    "q": "Aspect ratio is given by the formula:",
    "opts": {
      "A": "Mean Chord / Span.",
      "B": "Span^2 / Area.",
      "C": "Span^2 / Mean Chord."
    },
    "ans": "B"
  },
  {
    "id": "Q135",
    "num": 135,
    "q": "An aspect ratio of 8 means",
    "opts": {
      "A": "the mean chord is 8 times the span.",
      "B": "the span is 8 times the mean chord.",
      "C": "the area is 8 times the span."
    },
    "ans": "B"
  },
  {
    "id": "Q136",
    "num": 136,
    "q": "A high aspect ratio wing",
    "opts": {
      "A": "has a higher stall angle than a low aspect ratio wing.",
      "B": "is stiﬀer than a low aspect ratio wing.",
      "C": "has less induced drag than a low aspect ratio wing."
    },
    "ans": "C"
  },
  {
    "id": "Q137",
    "num": 137,
    "q": "Induced downwash",
    "opts": {
      "A": "reduces the eﬀective angle of attack of the wing.",
      "B": "increases the eﬀective angle of attack of the wing.",
      "C": "has no eﬀect on the angle of attack of the wing."
    },
    "ans": "A"
  },
  {
    "id": "Q138",
    "num": 138,
    "q": "Given 2 wings, the first with a span of 12m and a chord of 2 m. The second has a span of 6m and a chord of 1m. How do their Aspect Ratios compare?",
    "opts": {
      "A": "The first is higher.",
      "B": "They are the same.",
      "C": "The second is higher."
    },
    "ans": "B"
  },
  {
    "id": "Q139",
    "num": 139,
    "q": "The C of G moves in flight. The most likely cause of this is",
    "opts": {
      "A": "movement of passengers in the cabin.",
      "B": "consumption of fuel and oils.",
      "C": "redistribution of cargo in the hold."
    },
    "ans": "B"
  },
  {
    "id": "Q140",
    "num": 140,
    "q": "A straight rectangular wing, without any twist, will",
    "opts": {
      "A": "stall evenly along the entire span.",
      "B": "stall first at the tip.",
      "C": "stall first at the root."
    },
    "ans": "C"
  },
  {
    "id": "Q141",
    "num": 141,
    "q": "Aspect ratio of a wing is defined as the ratio of the",
    "opts": {
      "A": "wingspan to the mean chord.",
      "B": "wingspan to the wing root chord.",
      "C": "square of the chord divided by the wingspan."
    },
    "ans": "A"
  },
  {
    "id": "Q142",
    "num": 142,
    "q": "The airflow over the upper surface of a cambered wing",
    "opts": {
      "A": "increases in velocity and reduces in pressure.",
      "B": "increases in both velocity and pressure.",
      "C": "reduces in velocity and increases in pressure."
    },
    "ans": "A"
  },
  {
    "id": "Q143",
    "num": 143,
    "q": "With increased speed in level flight",
    "opts": {
      "A": "profile drag increases.",
      "B": "induced drag increases.",
      "C": "profile drag stays constant."
    },
    "ans": "A"
  },
  {
    "id": "Q144",
    "num": 144,
    "q": "The angle of attack of an aerofoil section is the angle between the",
    "opts": {
      "A": "wing undersurface and the oncoming airflow.",
      "B": "chord line and the relative airflow.",
      "C": "chord line and the fuselage longitudinal axis."
    },
    "ans": "B"
  },
  {
    "id": "Q145",
    "num": 145,
    "q": "A swept wing tends to stall first at the",
    "opts": {
      "A": "root.",
      "B": "centre section.",
      "C": "tip."
    },
    "ans": "C"
  },
  {
    "id": "Q146",
    "num": 146,
    "q": "The trailing vorticity shed by a pointed wing (taper ratio = 0) is",
    "opts": {
      "A": "concentrated into a single strong tip vortex.",
      "B": "shed almost entirely from the wing root.",
      "C": "spread fairly evenly along the whole span."
    },
    "ans": "C"
  },
  {
    "id": "Q147",
    "num": 147,
    "q": "The lift curve for a delta wing is",
    "opts": {
      "A": "more steep than that of a high aspect ratio wing.",
      "B": "less steep than that of a high aspect ratio wing.",
      "C": "the same as that of a high aspect ratio wing."
    },
    "ans": "B"
  },
  {
    "id": "Q148",
    "num": 148,
    "q": "A delta wing has",
    "opts": {
      "A": "a lower stall angle than a straight wing.",
      "B": "a higher stall angle than a straight wing.",
      "C": "the same stall angle than a straight wing."
    },
    "ans": "B"
  },
  {
    "id": "Q149",
    "num": 149,
    "q": "The speed of air over a swept wing which contributes to the lift is",
    "opts": {
      "A": "less than the aircraft speed.",
      "B": "the same as the aircraft speed.",
      "C": "more than the aircraft speed."
    },
    "ans": "A"
  },
  {
    "id": "Q150",
    "num": 150,
    "q": "For a given angle of attack, induced drag is",
    "opts": {
      "A": "greater on a high aspect ratio wing.",
      "B": "greater towards the wing root area.",
      "C": "greater on a low aspect ratio wing."
    },
    "ans": "C"
  },
  {
    "id": "Q151",
    "num": 151,
    "q": "In straight and level flight, the angle of attack of a swept wing is",
    "opts": {
      "A": "less than the aircraft angle to the horizontal.",
      "B": "more than the aircraft angle to the horizontal.",
      "C": "the same as the aircraft angle to the horizontal."
    },
    "ans": "A"
  },
  {
    "id": "Q152",
    "num": 152,
    "q": "Induced drag",
    "opts": {
      "A": "is equal to the profile drag at Vmd.",
      "B": "is equal to the profile drag at the stalling speed.",
      "C": "is never equal to the profile drag."
    },
    "ans": "A"
  },
  {
    "id": "Q153",
    "num": 153,
    "q": "A delta wing aircraft flying at the same speed (subsonic) and angle of attack as a swept wing aircraft of similar wing area will produce",
    "opts": {
      "A": "more lift due to higher vortex energy.",
      "B": "less lift.",
      "C": "the same amount of lift."
    },
    "ans": "B"
  },
  {
    "id": "Q154",
    "num": 154,
    "q": "The stagnation pressure is",
    "opts": {
      "A": "static pressure minus dynamic pressure.",
      "B": "dynamic pressure alone.",
      "C": "static pressure plus dynamic pressure."
    },
    "ans": "C"
  },
  {
    "id": "Q155",
    "num": 155,
    "q": "On a swept wing aircraft, due to the adverse pressure gradient, the boundary layer on the upper surface of the wing tends to flow",
    "opts": {
      "A": "towards the root.",
      "B": "towards the tip.",
      "C": "from trailing edge forward to the leading edge."
    },
    "ans": "B"
  },
  {
    "id": "Q156",
    "num": 156,
    "q": "If a swept wing stalls at the tips first, the aircraft will",
    "opts": {
      "A": "pitch nose up.",
      "B": "roll laterally.",
      "C": "pitch nose down."
    },
    "ans": "A"
  },
  {
    "id": "Q157",
    "num": 157,
    "q": "The thickness/chord ratio of the wing is also known as",
    "opts": {
      "A": "thickness ratio.",
      "B": "mean chord ratio.",
      "C": "aspect ratio."
    },
    "ans": "A"
  },
  {
    "id": "Q158",
    "num": 158,
    "q": "Flexure of a rearward swept wing will",
    "opts": {
      "A": "increase the lift and hence increase the flexure.",
      "B": "increase the lift and hence decrease the flexure.",
      "C": "decrease the lift and hence decrease the flexure."
    },
    "ans": "C"
  },
  {
    "id": "Q159",
    "num": 159,
    "q": "A High Aspect Ratio wing is a wing with",
    "opts": {
      "A": "short span, long chord.",
      "B": "long span, long chord.",
      "C": "long span, short chord."
    },
    "ans": "C"
  },
  {
    "id": "Q160",
    "num": 160,
    "q": "Stall commencing at the root is preferred because",
    "opts": {
      "A": "it provides the pilot with a warning of complete loss of lift.",
      "B": "it provides a clear aerodynamic warning of the approaching loss of aileron eﬀectiveness.",
      "C": "it will cause the aircraft to pitch nose up before the outer wing sections lose their lift."
    },
    "ans": "A"
  },
  {
    "id": "Q161",
    "num": 161,
    "q": "If the angle of attack of a wing is increased in flight, the",
    "opts": {
      "A": "CofP will move aft.",
      "B": "CofP will move forward.",
      "C": "C of G will shift aft."
    },
    "ans": "B"
  },
  {
    "id": "Q162",
    "num": 162,
    "q": "The Rams Horn Vortex on a forward swept wing will be",
    "opts": {
      "A": "more than a rearward swept wing.",
      "B": "less than a rearward swept wing.",
      "C": "the same as a rearward swept wing."
    },
    "ans": "B"
  },
  {
    "id": "Q163",
    "num": 163,
    "q": "For a cambered wing section the zero lift angle of attack will be",
    "opts": {
      "A": "positive.",
      "B": "zero.",
      "C": "negative."
    },
    "ans": "C"
  },
  {
    "id": "Q164",
    "num": 164,
    "q": "Airflow at low subsonic speed is taken to be",
    "opts": {
      "A": "compressible.",
      "B": "variable with altitude.",
      "C": "incompressible."
    },
    "ans": "C"
  },
  {
    "id": "Q165",
    "num": 165,
    "q": "If fluid flow through a venturi is said to be incompressible, the speed of the flow increases at the throat to",
    "opts": {
      "A": "compensate for a drop in static pressure.",
      "B": "maintain a constant volume flow rate.",
      "C": "allow for a rise in static pressure."
    },
    "ans": "B"
  },
  {
    "id": "Q166",
    "num": 166,
    "q": "To produce lift, an aerofoil must be",
    "opts": {
      "A": "asymmetrical in cross-section only.",
      "B": "symmetrical about the chord line.",
      "C": "either symmetrical or asymmetrical."
    },
    "ans": "C"
  },
  {
    "id": "Q167",
    "num": 167,
    "q": "Lift is dependent on",
    "opts": {
      "A": "the net area of the wing, the density of the fluid medium, and the velocity.",
      "B": "the area of the wing, the density of the fluid medium, and the square of the velocity.",
      "C": "the frontal area of the wing, the density of the fluid medium, and the velocity."
    },
    "ans": "B"
  },
  {
    "id": "Q168",
    "num": 168,
    "q": "A wing develops 10,000 N of lift at 100 knots. Assuming the wing remains at the same angle of attack and remains at the same altitude, how much lift will it develop at 300knots?",
    "opts": {
      "A": "30,000 N.",
      "B": "900,000 N.",
      "C": "90,000 N."
    },
    "ans": "C"
  },
  {
    "id": "Q169",
    "num": 169,
    "q": "The angle of attack is",
    "opts": {
      "A": "equal to the angle of incidence.",
      "B": "measured from the horizontal datum line.",
      "C": "diﬀerent from the angle of incidence."
    },
    "ans": "C"
  },
  {
    "id": "Q170",
    "num": 170,
    "q": "The diﬀerence between the mean camber line and the chord line of an aerofoil is",
    "opts": {
      "A": "neither are straight lines since both follow the curvature of the aerofoil.",
      "B": "they both may be curved depending on the specific aerofoil section design.",
      "C": "one is always straight and the other may be straight."
    },
    "ans": "C"
  },
  {
    "id": "Q171",
    "num": 171,
    "q": "If the C of G is calculated after loading as within limits for take oﬀ",
    "opts": {
      "A": "a further calculation is required prior to landing to allow for fuel and oil consumption.",
      "B": "a further calculation is required prior to landing to account for changes in flap configuration.",
      "C": "no further calculation is needed as fuel burn does not aﬀect the balance."
    },
    "ans": "A"
  },
  {
    "id": "Q172",
    "num": 172,
    "q": "The spanwise component of the airflow is",
    "opts": {
      "A": "greater at higher speeds.",
      "B": "not aﬀected by aircraft speed.",
      "C": "less at higher speeds."
    },
    "ans": "C"
  },
  {
    "id": "Q173",
    "num": 173,
    "q": "A wing fence",
    "opts": {
      "A": "acts as a lift dumping device on the upper wing surface.",
      "B": "reduces span wise flow on a swept wing thus reducing induced drag.",
      "C": "ducts high energy air through the wing to energise the boundary layer."
    },
    "ans": "B"
  },
  {
    "id": "Q174",
    "num": 174,
    "q": "With all conditions remaining the same, if the aircraft speed is halved, by what factor is the lift reduced?",
    "opts": {
      "A": "By a factor of 2.",
      "B": "By a factor of 4.",
      "C": "It remains unchanged at half speed."
    },
    "ans": "B"
  },
  {
    "id": "Q175",
    "num": 175,
    "q": "The boundary layer over an aerofoil is",
    "opts": {
      "A": "a layer of air close to the aerofoil which is moving at a velocity less than free stream air.",
      "B": "a layer of turbulent air close to the aerofoil which is moving at a velocity below the freestream.",
      "C": "a layer of air immediately adjacent to the aerofoil surface that remains completely stationary."
    },
    "ans": "A"
  },
  {
    "id": "Q176",
    "num": 176,
    "q": "On a swept wing aircraft, the fineness ratio of an aerofoil is",
    "opts": {
      "A": "highest at the root.",
      "B": "equal throughout the span.",
      "C": "highest at the tip."
    },
    "ans": "C"
  },
  {
    "id": "Q177",
    "num": 177,
    "q": "Streamlining will reduce",
    "opts": {
      "A": "induced drag.",
      "B": "skin friction.",
      "C": "form drag."
    },
    "ans": "C"
  },
  {
    "id": "Q178",
    "num": 178,
    "q": "If an aircraft has a gross weight of 3000 kg and is then subjected to a total weight of 6000 kg the load factor will be",
    "opts": {
      "A": "2G.",
      "B": "9G.",
      "C": "3G."
    },
    "ans": "A"
  },
  {
    "id": "Q179",
    "num": 179,
    "q": "Ice formed on the leading edge will cause the aircraft to",
    "opts": {
      "A": "stall at a higher speed.",
      "B": "stall at a lower speed.",
      "C": "stall at the normal stall speed and AOA."
    },
    "ans": "A"
  },
  {
    "id": "Q180",
    "num": 180,
    "q": "Under what conditions will an aircraft create best lift?",
    "opts": {
      "A": "Hot damp day at 1200 ft.",
      "B": "Cold dry day at 200 ft.",
      "C": "Cold wet day at 1200 ft."
    },
    "ans": "B"
  },
  {
    "id": "Q181",
    "num": 181,
    "q": "As Mach number increases, what is the eﬀect on boundary layer?",
    "opts": {
      "A": "Becomes more turbulent.",
      "B": "Decreases in thickness.",
      "C": "Becomes less turbulent."
    },
    "ans": "A"
  },
  {
    "id": "Q182",
    "num": 182,
    "q": "During a glide the following forces act on an aircraft",
    "opts": {
      "A": "lift and weight only.",
      "B": "lift, drag, weight.",
      "C": "lift, weight and thrust."
    },
    "ans": "B"
  },
  {
    "id": "Q183",
    "num": 183,
    "q": "If an aileron is moved downward",
    "opts": {
      "A": "the stalling angle of that wing is increased.",
      "B": "the stalling angle remains unchanged but the stalling speed is decreased.",
      "C": "the stalling angle of that wing is decreased."
    },
    "ans": "C"
  },
  {
    "id": "Q184",
    "num": 184,
    "q": "If the wing loading of an aircraft were reduced the stalling speed would",
    "opts": {
      "A": "increase.",
      "B": "not be aﬀected.",
      "C": "decrease."
    },
    "ans": "C"
  },
  {
    "id": "Q185",
    "num": 185,
    "q": "The lift on a wing is increased with",
    "opts": {
      "A": "an increase in temperature.",
      "B": "an increase in pressure.",
      "C": "an increase in humidity."
    },
    "ans": "B"
  },
  {
    "id": "Q186",
    "num": 186,
    "q": "The airflow behind a normal shockwave will",
    "opts": {
      "A": "always be subsonic and in the same direction as the original airflow.",
      "B": "always be supersonic and in the same direction as the original airflow.",
      "C": "always be subsonic and deflected from the direction of the original airflow."
    },
    "ans": "A"
  },
  {
    "id": "Q187",
    "num": 187,
    "q": "Induced drag can be reduced by the use of",
    "opts": {
      "A": "streamlining.",
      "B": "high aspect ratio wings.",
      "C": "fairings at junctions between fuselage and wings."
    },
    "ans": "B"
  },
  {
    "id": "Q188",
    "num": 188,
    "q": "Interference drag can be reduced by the use of",
    "opts": {
      "A": "fairings at junctions between fuselage and wings.",
      "B": "high aspect ratio wings reducing profile drag.",
      "C": "streamlining the overall fuselage shape."
    },
    "ans": "A"
  },
  {
    "id": "Q189",
    "num": 189,
    "q": "Gliding angle is the angle between",
    "opts": {
      "A": "ground and the glide path.",
      "B": "the fuselage axis and airflow.",
      "C": "the wing chord and the horizon."
    },
    "ans": "A"
  },
  {
    "id": "Q190",
    "num": 190,
    "q": "Lift is generated by a wing",
    "opts": {
      "A": "mostly on the bottom surface.",
      "B": "mostly on the top surface.",
      "C": "equally on both the top and bottom surfaces."
    },
    "ans": "B"
  },
  {
    "id": "Q191",
    "num": 191,
    "q": "The total drag of an aircraft",
    "opts": {
      "A": "changes with speed.",
      "B": "always increases with speed.",
      "C": "rises with the square of speed."
    },
    "ans": "A"
  },
  {
    "id": "Q192",
    "num": 192,
    "q": "_______ angle of attack is known as optimum angle of attack.",
    "opts": {
      "A": "5 to 7 degrees.",
      "B": "3 to 4 degrees.",
      "C": "10 to 12 degrees."
    },
    "ans": "B"
  },
  {
    "id": "Q193",
    "num": 193,
    "q": "Induced drag is ________ at root.",
    "opts": {
      "A": "lowest.",
      "B": "greatest.",
      "C": "neutral."
    },
    "ans": "A"
  },
  {
    "id": "Q194",
    "num": 194,
    "q": "Profile drag is _______ to speed.",
    "opts": {
      "A": "unaﬀected.",
      "B": "inversely proportional.",
      "C": "proportional."
    },
    "ans": "C"
  },
  {
    "id": "Q195",
    "num": 195,
    "q": "A shock stall occurs at",
    "opts": {
      "A": "large angles of attack.",
      "B": "small angles of attack.",
      "C": "both large and small angles equally."
    },
    "ans": "B"
  },
  {
    "id": "Q196",
    "num": 196,
    "q": "What happens to the wingtip stagnation point as the AOA increases?",
    "opts": {
      "A": "It moves down and under the leading edge.",
      "B": "It shifts aft beyond the trailing edge.",
      "C": "It stays fixed at the chord midpoint."
    },
    "ans": "A"
  },
  {
    "id": "Q197",
    "num": 197,
    "q": "The point at which airflow ceases to be laminar and becomes turbulent is the",
    "opts": {
      "A": "boundary point.",
      "B": "transition point.",
      "C": "separation point."
    },
    "ans": "B"
  },
  {
    "id": "Q198",
    "num": 198,
    "q": "Which of the following is true about Profile drag?",
    "opts": {
      "A": "Profile drag = Skin Drag + Form Drag.",
      "B": "Profile drag = skin drag + induced drag.",
      "C": "Profile drag = induced drag + Form drag."
    },
    "ans": "A"
  },
  {
    "id": "Q199",
    "num": 199,
    "q": "Which statement is true?",
    "opts": {
      "A": "Both induced drag and profile drag increase with the square of airspeed.",
      "B": "Profile drag increases with the square of the airspeed.",
      "C": "Induced drag increases with the square of the airspeed."
    },
    "ans": "B"
  },
  {
    "id": "Q200",
    "num": 200,
    "q": "Which statement is true?",
    "opts": {
      "A": "Rectangular wings stall at the root first.",
      "B": "Both tapered and rectangular wings stall at the tip first.",
      "C": "Tapered wings always stall at the root first."
    },
    "ans": "A"
  },
  {
    "id": "Q201",
    "num": 201,
    "q": "During inverted level flight an aircraft accelerometer shows",
    "opts": {
      "A": "-2g.",
      "B": "-1g.",
      "C": "0g."
    },
    "ans": "B"
  },
  {
    "id": "Q202",
    "num": 202,
    "q": "During straight and level flight an aircraft accelerometer shows",
    "opts": {
      "A": "4g.",
      "B": "1g.",
      "C": "2g."
    },
    "ans": "B"
  },
  {
    "id": "Q203",
    "num": 203,
    "q": "Which of the following is incorrect about induced drag?",
    "opts": {
      "A": "It will increase inversely to the square of the airspeed.",
      "B": "It will decrease in proportion to the square of the airspeed.",
      "C": "It will increase when the angle of attack is reduced."
    },
    "ans": "C"
  },
  {
    "id": "Q204",
    "num": 204,
    "q": "What produces the most lift at low speeds?",
    "opts": {
      "A": "High camber ratio.",
      "B": "Low aspect ratio.",
      "C": "High aspect ratio."
    },
    "ans": "A"
  },
  {
    "id": "Q205",
    "num": 205,
    "q": "If the angle of attack is zero, but lift is produced, the",
    "opts": {
      "A": "wing is symmetrical.",
      "B": "wing is cambered.",
      "C": "wing has a positive incidence angle."
    },
    "ans": "B"
  },
  {
    "id": "Q206",
    "num": 206,
    "q": "When is the angle of incidence the same as the angle of attack?",
    "opts": {
      "A": "Never, because the two angles are defined in completely diﬀerent reference frames.",
      "B": "In descent, since the flight path angle changes the relative airflow direction.",
      "C": "When relative airflow is parallel to longitudinal axis."
    },
    "ans": "C"
  },
  {
    "id": "Q207",
    "num": 207,
    "q": "Flaps at landing position",
    "opts": {
      "A": "decrease landing speed.",
      "B": "reduce both take oﬀ and landing speeds.",
      "C": "decrease take oﬀ speed."
    },
    "ans": "A"
  },
  {
    "id": "Q208",
    "num": 208,
    "q": "As a subsonic aircraft speeds-up, its Centre of Pressure",
    "opts": {
      "A": "moves aft.",
      "B": "moves forward.",
      "C": "is unaﬀected."
    },
    "ans": "A"
  },
  {
    "id": "Q209",
    "num": 209,
    "q": "Lowering of the flaps",
    "opts": {
      "A": "increases drag but not lift.",
      "B": "increases lift but not drag.",
      "C": "increases drag and lift."
    },
    "ans": "C"
  },
  {
    "id": "Q210",
    "num": 210,
    "q": "What do ruddervators do?",
    "opts": {
      "A": "Control yaw and roll.",
      "B": "Control pitch and yaw.",
      "C": "Control pitch and roll."
    },
    "ans": "B"
  },
  {
    "id": "Q211",
    "num": 211,
    "q": "What controls pitch and roll on a delta wing aircraft?",
    "opts": {
      "A": "Ailerons.",
      "B": "Elevons.",
      "C": "Elevators."
    },
    "ans": "B"
  },
  {
    "id": "Q212",
    "num": 212,
    "q": "What does a trim tab do?",
    "opts": {
      "A": "Moves the C of G within limits.",
      "B": "Increases overall control authority.",
      "C": "Eases control loading for pilot."
    },
    "ans": "C"
  },
  {
    "id": "Q213",
    "num": 213,
    "q": "How does a balance tab move?",
    "opts": {
      "A": "In the same direction as the control surface movement.",
      "B": "In the opposite direction proportional to the control surface it is attached to.",
      "C": "In the same direction proportional to the control surface it is attached to."
    },
    "ans": "B"
  },
  {
    "id": "Q214",
    "num": 214,
    "q": "If an aircraft is yawing to the left, where would you position the trim tab on the rudder?",
    "opts": {
      "A": "To the centre.",
      "B": "To the left.",
      "C": "To the right."
    },
    "ans": "B"
  },
  {
    "id": "Q215",
    "num": 215,
    "q": "If an aircraft is flying with a left wing low, where would you move the left aileron trim tab?",
    "opts": {
      "A": "Down.",
      "B": "Up.",
      "C": "It depends on airspeed."
    },
    "ans": "B"
  },
  {
    "id": "Q216",
    "num": 216,
    "q": "When a leading edge flap is fully extended, what is the slot in the wing for?",
    "opts": {
      "A": "To re-energise the boundary layer.",
      "B": "To generate additional lift.",
      "C": "To provide clearance for flap retraction."
    },
    "ans": "A"
  },
  {
    "id": "Q217",
    "num": 217,
    "q": "With respect to diﬀerential aileron control, which of the following is true?",
    "opts": {
      "A": "The up going and down going ailerons both deflect to the same angle.",
      "B": "The up going Aileron moves through a smaller angle than the down going aileron.",
      "C": "The down going aileron moves through a smaller angle than the up going aileron."
    },
    "ans": "C"
  },
  {
    "id": "Q218",
    "num": 218,
    "q": "The aeroplane fin is of symmetrical aerofoil section and will therefore provide a side-load",
    "opts": {
      "A": "only when the rudder control surface is deflected by the pilot.",
      "B": "if a suitable angle of attack develops due either yaw or rudder movement.",
      "C": "only if a suitable angle of attack develops due to yaw alone without rudder input."
    },
    "ans": "B"
  },
  {
    "id": "Q219",
    "num": 219,
    "q": "An aircraft left wing is flying low. The aileron trimmer control to the left aileron trim tab in the cockpit would be",
    "opts": {
      "A": "moved up causing the left aileron to move up.",
      "B": "moved up causing the left aileron to move down.",
      "C": "moved down causing the left aileron to move down."
    },
    "ans": "B"
  },
  {
    "id": "Q220",
    "num": 220,
    "q": "An elevator tab moves down",
    "opts": {
      "A": "to move the nose further down.",
      "B": "to counteract for the aircraft flying nose heavy.",
      "C": "to counteract for the aircraft flying tail heavy."
    },
    "ans": "B"
  },
  {
    "id": "Q221",
    "num": 221,
    "q": "The stall margin is controlled by",
    "opts": {
      "A": "the speed bug cursor and reference marker.",
      "B": "the engine pressure ratio limits.",
      "C": "angle of attack and flap position."
    },
    "ans": "C"
  },
  {
    "id": "Q222",
    "num": 222,
    "q": "Other than spoilers, where are speed brakes located?",
    "opts": {
      "A": "Underneath the fuselage belly near the main landing gear doors.",
      "B": "Either side of the fuselage or on the wing.",
      "C": "Mounted on the wing trailing edge inboard section."
    },
    "ans": "B"
  },
  {
    "id": "Q223",
    "num": 223,
    "q": "Due to a rising gust, what will happen to the angle of attack?",
    "opts": {
      "A": "Tend to decrease.",
      "B": "Stay the same.",
      "C": "Tend to increase."
    },
    "ans": "C"
  },
  {
    "id": "Q224",
    "num": 224,
    "q": "A device used do dump lift from an aircraft is",
    "opts": {
      "A": "leading edge flap.",
      "B": "trailing edge flap.",
      "C": "spoiler."
    },
    "ans": "C"
  },
  {
    "id": "Q225",
    "num": 225,
    "q": "The purpose of a slot in a wing is to",
    "opts": {
      "A": "provide a recess for the slat when retracted into the wing structure.",
      "B": "speed up the airflow over the upper surface and directly increase lift.",
      "C": "act as venturi, accelerate the air and re-energise boundary layer."
    },
    "ans": "C"
  },
  {
    "id": "Q226",
    "num": 226,
    "q": "Large flap deployment",
    "opts": {
      "A": "causes increased spanwise flow towards the tips on the upper wing surface.",
      "B": "causes increased span wise flow towards tips on wing lower surface.",
      "C": "has no significant eﬀect on spanwise flow patterns."
    },
    "ans": "B"
  },
  {
    "id": "Q227",
    "num": 227,
    "q": "Which part of the wing of a swept-wing aircraft stalls first?",
    "opts": {
      "A": "Tip stalls first.",
      "B": "Both stall together.",
      "C": "Root stalls first."
    },
    "ans": "A"
  },
  {
    "id": "Q228",
    "num": 228,
    "q": "During flight, an aircraft is yawing to the right. The aircraft would have a tendency to fly",
    "opts": {
      "A": "right wing low.",
      "B": "left wing low.",
      "C": "nose up attitude."
    },
    "ans": "A"
  },
  {
    "id": "Q229",
    "num": 229,
    "q": "In the reversed camber horizontal stabilizer",
    "opts": {
      "A": "there is a net upward force acting on the tailplane.",
      "B": "the elevator deflects the tail down producing an upward pitching force.",
      "C": "there is an increased tailplane down-force."
    },
    "ans": "C"
  },
  {
    "id": "Q230",
    "num": 230,
    "q": "When the trailing edge flap is extended",
    "opts": {
      "A": "CP moves rearward.",
      "B": "the CP moves forward.",
      "C": "the CP remains stationary."
    },
    "ans": "A"
  },
  {
    "id": "Q231",
    "num": 231,
    "q": "Servo tabs",
    "opts": {
      "A": "enable the pilot to bring the control surface back to its neutral trim position.",
      "B": "move in such a way as to help move the control surface.",
      "C": "provide artificial feel through aerodynamic loading."
    },
    "ans": "B"
  },
  {
    "id": "Q232",
    "num": 232,
    "q": "Spring Tabs",
    "opts": {
      "A": "provide artificial feel through spring mechanisms.",
      "B": "enable the pilot to bring the control surface back to its neutral trim position.",
      "C": "move in such a way as to help move the control surface."
    },
    "ans": "C"
  },
  {
    "id": "Q233",
    "num": 233,
    "q": "Extending a leading edge slat will have what eﬀect on the eﬀective angle of attack seen by the main wing at a given lift?",
    "opts": {
      "A": "Increase the angle of attack.",
      "B": "Decrease the angle of attack.",
      "C": "No eﬀect on angle of attack."
    },
    "ans": "B"
  },
  {
    "id": "Q234",
    "num": 234,
    "q": "To ensure that a wing stalls at the root first, stall wedges are",
    "opts": {
      "A": "installed on the wing leading edge at the wing root.",
      "B": "installed on the wing leading edge at the wing tip.",
      "C": "installed at the wing trailing edge at the wing root."
    },
    "ans": "A"
  },
  {
    "id": "Q235",
    "num": 235,
    "q": "Krueger flaps make up part of the",
    "opts": {
      "A": "wing lower surface leading edge.",
      "B": "wing lower surface trailing edge.",
      "C": "wing upper surface leading edge."
    },
    "ans": "A"
  },
  {
    "id": "Q236",
    "num": 236,
    "q": "In a turn, wing spoilers may be deployed",
    "opts": {
      "A": "to assist the up going aileron.",
      "B": "together with both up going and down going ailerons.",
      "C": "as an airbrake during the banked turn."
    },
    "ans": "A"
  },
  {
    "id": "Q237",
    "num": 237,
    "q": "Dutch roll is movement in",
    "opts": {
      "A": "yaw and pitch.",
      "B": "yaw and roll.",
      "C": "pitch and roll."
    },
    "ans": "B"
  },
  {
    "id": "Q238",
    "num": 238,
    "q": "What is the main purpose of a frise aileron?",
    "opts": {
      "A": "Increase drag on the up going aileron.",
      "B": "Decrease drag on the up going wing surface.",
      "C": "Help the pilot overcome aerodynamic hinge loads."
    },
    "ans": "A"
  },
  {
    "id": "Q239",
    "num": 239,
    "q": "Flap asymmetry causes the aircraft to",
    "opts": {
      "A": "pitch nose down abruptly.",
      "B": "go one wing down.",
      "C": "pitch nose up sharply."
    },
    "ans": "B"
  },
  {
    "id": "Q240",
    "num": 240,
    "q": "If an aircraft moves in yaw, what axis is it moving about?",
    "opts": {
      "A": "Longitudinal.",
      "B": "Lateral.",
      "C": "Normal."
    },
    "ans": "C"
  },
  {
    "id": "Q241",
    "num": 241,
    "q": "If an aircraft is aerodynamically stable",
    "opts": {
      "A": "aircraft returns to trimmed attitude.",
      "B": "CofP shifts aft of the datum.",
      "C": "control inputs become ineﬀective."
    },
    "ans": "A"
  },
  {
    "id": "Q242",
    "num": 242,
    "q": "What is the primary function of ground spoilers?",
    "opts": {
      "A": "To assist in braking on the ground.",
      "B": "To reduce aircraft ground speed.",
      "C": "To destroy the lift of the wing."
    },
    "ans": "C"
  },
  {
    "id": "Q243",
    "num": 243,
    "q": "Mass balance weights are used to",
    "opts": {
      "A": "balance the trailing edge of flying control surfaces.",
      "B": "counteract flutter on control surfaces.",
      "C": "balance the tabs."
    },
    "ans": "B"
  },
  {
    "id": "Q244",
    "num": 244,
    "q": "What is a slot used for?",
    "opts": {
      "A": "To increase the angle of attack during approach.",
      "B": "To increase the speed of the local airflow.",
      "C": "To reinforce the boundary layer."
    },
    "ans": "C"
  },
  {
    "id": "Q245",
    "num": 245,
    "q": "Angle of Attack is the angle between chord",
    "opts": {
      "A": "horizontal axis.",
      "B": "relative air flow.",
      "C": "tip path plane."
    },
    "ans": "B"
  },
  {
    "id": "Q246",
    "num": 246,
    "q": "A high lift device is used for",
    "opts": {
      "A": "take-oﬀ operations only.",
      "B": "take-oﬀ and landing.",
      "C": "landing operations only."
    },
    "ans": "B"
  },
  {
    "id": "Q247",
    "num": 247,
    "q": "How is a spoiler interconnected to other flight control systems?",
    "opts": {
      "A": "Spoiler to elevator.",
      "B": "Spoiler to aileron.",
      "C": "Spoiler to flap."
    },
    "ans": "B"
  },
  {
    "id": "Q248",
    "num": 248,
    "q": "What is aileron droop?",
    "opts": {
      "A": "The droop of ailerons with no hydraulics on.",
      "B": "Both ailerons deflected downward by the leading edge droop mechanism.",
      "C": "A single aileron moving to its lower stop."
    },
    "ans": "A"
  },
  {
    "id": "Q249",
    "num": 249,
    "q": "Earths atmosphere is",
    "opts": {
      "A": "3/5 oxygen, 2/5 nitrogen.",
      "B": "4/5 oxygen, 1/5 nitrogen.",
      "C": "1/5 oxygen, 4/5 nitrogen."
    },
    "ans": "C"
  },
  {
    "id": "Q250",
    "num": 250,
    "q": "An anti-balance tab is used",
    "opts": {
      "A": "to relieve hinge loads on the controls.",
      "B": "for trimming the aircraft during cruise flight.",
      "C": "to give more feel to the controls."
    },
    "ans": "C"
  },
  {
    "id": "Q251",
    "num": 251,
    "q": "The fin helps to give",
    "opts": {
      "A": "directional stability about the normal axis.",
      "B": "directional stability about the longitudinal axis.",
      "C": "longitudinal stability about the normal axis."
    },
    "ans": "A"
  },
  {
    "id": "Q252",
    "num": 252,
    "q": "If an aircraft moves in roll, it is moving about the",
    "opts": {
      "A": "longitudinal axis.",
      "B": "normal axis.",
      "C": "lateral axis."
    },
    "ans": "A"
  },
  {
    "id": "Q253",
    "num": 253,
    "q": "What eﬀect does lowering the flaps for take-oﬀ have?",
    "opts": {
      "A": "Increases lift and reduces drag.",
      "B": "Increases lift and drag.",
      "C": "Increase lift only."
    },
    "ans": "B"
  },
  {
    "id": "Q254",
    "num": 254,
    "q": "What eﬀect does lowering flaps for takeoﬀ have on aircraft speeds?",
    "opts": {
      "A": "Reduces takeoﬀ speeds only.",
      "B": "Reduces the landing speed only.",
      "C": "Reduces both takeoﬀ and landing speeds."
    },
    "ans": "A"
  },
  {
    "id": "Q255",
    "num": 255,
    "q": "When the flaps are lowered",
    "opts": {
      "A": "the lift vector moves rearward.",
      "B": "the lift vector is unaﬀected by flap position.",
      "C": "the lift vector shifts forward."
    },
    "ans": "A"
  },
  {
    "id": "Q256",
    "num": 256,
    "q": "At take-oﬀ, if the flaps are lowered there is a",
    "opts": {
      "A": "large increase in lift and drag.",
      "B": "large increase in lift and only a small increase in drag.",
      "C": "small increase in both lift and drag."
    },
    "ans": "B"
  },
  {
    "id": "Q257",
    "num": 257,
    "q": "Wing spoilers can be used",
    "opts": {
      "A": "to assist the down going aileron in a turn.",
      "B": "as ground spoilers on landing.",
      "C": "to supplement elevator pitch authority."
    },
    "ans": "B"
  },
  {
    "id": "Q258",
    "num": 258,
    "q": "Diﬀerential aileron control will",
    "opts": {
      "A": "reduce adverse yaw during aileron deflection.",
      "B": "prevent yawing in conjunction with rudder input.",
      "C": "produce a pitching moment in level flight."
    },
    "ans": "A"
  },
  {
    "id": "Q259",
    "num": 259,
    "q": "Dutch Roll aﬀects",
    "opts": {
      "A": "pitch and yaw simultaneously.",
      "B": "yaw and roll simultaneously.",
      "C": "pitch and roll simultaneously."
    },
    "ans": "B"
  },
  {
    "id": "Q260",
    "num": 260,
    "q": "Which of the following are primary control surfaces?",
    "opts": {
      "A": "Elevators, ailerons, rudder.",
      "B": "Roll spoilers, elevators, tabs.",
      "C": "Elevators, spoilers, trim tabs."
    },
    "ans": "A"
  },
  {
    "id": "Q261",
    "num": 261,
    "q": "An anti-servo tab",
    "opts": {
      "A": "assists the pilot to move the controls back to neutral.",
      "B": "moves opposite to the control surface, reducing pilot eﬀort.",
      "C": "deflects in the same direction as the control surface to aid the pilot."
    },
    "ans": "A"
  },
  {
    "id": "Q262",
    "num": 262,
    "q": "Slats",
    "opts": {
      "A": "keep the boundary layer from separating for longer.",
      "B": "increase the overall surface area and lift eﬀect of wing.",
      "C": "act as an air brake."
    },
    "ans": "A"
  },
  {
    "id": "Q263",
    "num": 263,
    "q": "Due to the change of lift forces resulting from the extension of flaps in flight",
    "opts": {
      "A": "nose should be lowered, reducing AOA.",
      "B": "nose should be raised, increasing AOA.",
      "C": "nose should remain level, maintaining same AOA."
    },
    "ans": "A"
  },
  {
    "id": "Q264",
    "num": 264,
    "q": "Flight spoilers",
    "opts": {
      "A": "can be deployed on the down going wing in a turn to increase lift on that wing.",
      "B": "can be used to decrease lift to allow controlled decent without reduction of airspeed.",
      "C": "can be used with diﬀerential ailerons to reduce adverse yaw in a turn."
    },
    "ans": "B"
  },
  {
    "id": "Q265",
    "num": 265,
    "q": "If the aircraft is flying nose heavy, which direction would you move the elevator trim tab?",
    "opts": {
      "A": "Up to move elevator down.",
      "B": "Up to move elevator up.",
      "C": "Down to move elevator up."
    },
    "ans": "C"
  },
  {
    "id": "Q266",
    "num": 266,
    "q": "Wing tip vortices are strongest when",
    "opts": {
      "A": "flying at high speed in straight and level flight.",
      "B": "flying into a strong headwind.",
      "C": "flying slowly at high angles of attack."
    },
    "ans": "C"
  },
  {
    "id": "Q267",
    "num": 267,
    "q": "Aerodynamic balance",
    "opts": {
      "A": "will reduce aerodynamic loading.",
      "B": "will increase control surface flutter.",
      "C": "will shift the CP aft of the hinge."
    },
    "ans": "A"
  },
  {
    "id": "Q268",
    "num": 268,
    "q": "A balance tab",
    "opts": {
      "A": "eﬀectively increases the total area of the control surface.",
      "B": "assists the pilot to move the controls.",
      "C": "is used to trim the aircraft about the appropriate axis."
    },
    "ans": "B"
  },
  {
    "id": "Q269",
    "num": 269,
    "q": "Elevons combine the functions of both",
    "opts": {
      "A": "rudder and elevator.",
      "B": "elevator and aileron.",
      "C": "rudder and aileron."
    },
    "ans": "B"
  },
  {
    "id": "Q270",
    "num": 270,
    "q": "Flutter can be reduced by using",
    "opts": {
      "A": "a horn balance.",
      "B": "mass balancing.",
      "C": "servo tabs."
    },
    "ans": "B"
  },
  {
    "id": "Q271",
    "num": 271,
    "q": "An elevator provides control about the",
    "opts": {
      "A": "longitudinal axis.",
      "B": "lateral axis.",
      "C": "horizontal stabilizer."
    },
    "ans": "B"
  },
  {
    "id": "Q272",
    "num": 272,
    "q": "The outboard ailerons on some large aircraft",
    "opts": {
      "A": "are isolated at high speeds.",
      "B": "are isolated to improve sensitivity.",
      "C": "are isolated at low speeds."
    },
    "ans": "A"
  },
  {
    "id": "Q273",
    "num": 273,
    "q": "Which wing increases drag when the ailerons are moved?",
    "opts": {
      "A": "Both wings increase drag but the wing with the up-going aileron has more.",
      "B": "Both wings experience an equal increase in drag.",
      "C": "Both wings increase drag but the wing with the down-going aileron increases more."
    },
    "ans": "C"
  },
  {
    "id": "Q274",
    "num": 274,
    "q": "Which flap will increase wing area and camber?",
    "opts": {
      "A": "Slot.",
      "B": "Split.",
      "C": "Fowler."
    },
    "ans": "C"
  },
  {
    "id": "Q275",
    "num": 275,
    "q": "Wing loading of an aircraft",
    "opts": {
      "A": "varies with dynamic loads from air currents.",
      "B": "is independent of altitude.",
      "C": "decreases with air density."
    },
    "ans": "B"
  },
  {
    "id": "Q276",
    "num": 276,
    "q": "An automatic slat will lift by itself when the angle of attack is",
    "opts": {
      "A": "high.",
      "B": "high or low angle of attack.",
      "C": "low."
    },
    "ans": "A"
  },
  {
    "id": "Q277",
    "num": 277,
    "q": "On aircraft fitted with spoilers for lateral control, roll to the right is caused by",
    "opts": {
      "A": "left spoilers extending, right spoilers remaining retracted.",
      "B": "right spoilers extending, left spoilers remaining retracted.",
      "C": "both left and right spoilers extending together."
    },
    "ans": "B"
  },
  {
    "id": "Q278",
    "num": 278,
    "q": "A split flap increases lift by increasing",
    "opts": {
      "A": "the angle of attachment of the lower hinged portion.",
      "B": "the total planform surface area of the wing beneath.",
      "C": "the camber of the upper wing surface and chord line."
    },
    "ans": "A"
  },
  {
    "id": "Q279",
    "num": 279,
    "q": "When the trailing edge flaps are lowered, the aircraft will",
    "opts": {
      "A": "pitch nose up.",
      "B": "pitch nose down.",
      "C": "yaw to one side."
    },
    "ans": "B"
  },
  {
    "id": "Q280",
    "num": 280,
    "q": "In aileron control",
    "opts": {
      "A": "the up going aileron moves further than down going aileron.",
      "B": "the down going aileron moves further than the up going.",
      "C": "both ailerons move equally assisted by the rudder."
    },
    "ans": "A"
  },
  {
    "id": "Q281",
    "num": 281,
    "q": "The aircraft is controlled about the lateral axis by the",
    "opts": {
      "A": "ailerons.",
      "B": "elevator.",
      "C": "rudder."
    },
    "ans": "B"
  },
  {
    "id": "Q282",
    "num": 282,
    "q": "The aircraft is controlled about the normal axis by the",
    "opts": {
      "A": "ailerons.",
      "B": "elevator.",
      "C": "rudder."
    },
    "ans": "C"
  },
  {
    "id": "Q283",
    "num": 283,
    "q": "Dutch roll is",
    "opts": {
      "A": "a combined yawing and rolling motion.",
      "B": "a longitudinal pitching oscillation.",
      "C": "a purely lateral rolling motion."
    },
    "ans": "A"
  },
  {
    "id": "Q284",
    "num": 284,
    "q": "The aircraft is controlled about the longitudinal axis by the",
    "opts": {
      "A": "ailerons.",
      "B": "elevator.",
      "C": "rudder."
    },
    "ans": "A"
  },
  {
    "id": "Q285",
    "num": 285,
    "q": "Ruddervators when moved, will move",
    "opts": {
      "A": "opposite to each other in all control inputs and flight regimes.",
      "B": "together in the same direction regardless of input.",
      "C": "either opposite each other or together, depending on the selection."
    },
    "ans": "C"
  },
  {
    "id": "Q286",
    "num": 286,
    "q": "As a consequence of the C of G being close to its aft limit",
    "opts": {
      "A": "the stick forces will be high in both fore and aft pitch due to high longitudinal stability.",
      "B": "the stick forces to manoeuvre longitudinally will be low because of reduced stability.",
      "C": "the stick forces when pitching the nose down will be very high."
    },
    "ans": "B"
  },
  {
    "id": "Q287",
    "num": 287,
    "q": "An anti-balance tab is moved",
    "opts": {
      "A": "via a fixed linkage.",
      "B": "hydraulically via a power control unit.",
      "C": "when the aircraft C.G. position changes."
    },
    "ans": "A"
  },
  {
    "id": "Q288",
    "num": 288,
    "q": "A servo tab is operated",
    "opts": {
      "A": "directly by the pilot to produce forces which in turn move the main control surfaces.",
      "B": "automatically, and moves in the same direction as the main control surfaces.",
      "C": "by a trim wheel and moves in the opposite direction to the main control sufraces when moved."
    },
    "ans": "A"
  },
  {
    "id": "Q289",
    "num": 289,
    "q": "On an aircraft with an all-moving tailplane, pitch up is caused by",
    "opts": {
      "A": "decreasing tailplane incidence.",
      "B": "forward movement of the control column.",
      "C": "increasing tailplane incidence."
    },
    "ans": "A"
  },
  {
    "id": "Q290",
    "num": 290,
    "q": "When checking full range of control surface movement, they must be positioned by",
    "opts": {
      "A": "physically moving them by hand until they rest against the primary stops.",
      "B": "pushing them by hand until the control surfaces are against the secondary stops.",
      "C": "operating the control cabin controls until the system is against the primary stops."
    },
    "ans": "C"
  },
  {
    "id": "Q291",
    "num": 291,
    "q": "An excess of aerodynamic balance would move the control surface centre of pressure",
    "opts": {
      "A": "rearwards, resulting in too much assistance.",
      "B": "rearwards, resulting in loss of assistance.",
      "C": "forwards, resulting in an unstable overbalance."
    },
    "ans": "C"
  },
  {
    "id": "Q292",
    "num": 292,
    "q": "A flying control mass balance weight",
    "opts": {
      "A": "keeps the control surface C of G close to the trailing edge as possible.",
      "B": "tends to move the control surface C of G close to the hinge line.",
      "C": "ensures the C of G always acts to aid the pilot and relieve control column load."
    },
    "ans": "B"
  },
  {
    "id": "Q293",
    "num": 293,
    "q": "The type of flap which extends rearwards when lowered is called a",
    "opts": {
      "A": "plain flap.",
      "B": "split flap.",
      "C": "Fowler flap."
    },
    "ans": "C"
  },
  {
    "id": "Q294",
    "num": 294,
    "q": "Which of the following trailing edge flaps give an increase in wing area?",
    "opts": {
      "A": "Split flap.",
      "B": "Fowler flap.",
      "C": "Slotted flap."
    },
    "ans": "B"
  },
  {
    "id": "Q295",
    "num": 295,
    "q": "Which of the following is not a primary flying control?",
    "opts": {
      "A": "Elevator.",
      "B": "Tailplane.",
      "C": "Rudder."
    },
    "ans": "B"
  },
  {
    "id": "Q296",
    "num": 296,
    "q": "A leading edge slat is a device for",
    "opts": {
      "A": "increasing the stalling angle of the wing.",
      "B": "reducing the stalling angle of the wing.",
      "C": "lowering overall wing parasite drag."
    },
    "ans": "A"
  },
  {
    "id": "Q297",
    "num": 297,
    "q": "A Krueger flap is",
    "opts": {
      "A": "a flap which extends rearwards but does not lower.",
      "B": "a leading edge flap which hinges forward.",
      "C": "a leading edge slat that extends forward."
    },
    "ans": "B"
  },
  {
    "id": "Q298",
    "num": 298,
    "q": "A tab which assists the pilot to move a flying control by moving automatically in the opposite direction to the control surface is called a",
    "opts": {
      "A": "balance tab.",
      "B": "trim tab.",
      "C": "anti-balance tab."
    },
    "ans": "A"
  },
  {
    "id": "Q299",
    "num": 299,
    "q": "What is attached to the rear of the vertical stabilizer?",
    "opts": {
      "A": "Elevator.",
      "B": "Aileron.",
      "C": "Rudder."
    },
    "ans": "C"
  },
  {
    "id": "Q300",
    "num": 300,
    "q": "What is fitted on the aircraft to enable the pilot to reduce his speed rapidly in event of severe turbulence, or speed tending to rise above the Never Exceed Limit?",
    "opts": {
      "A": "Lift dumpers.",
      "B": "Air brakes.",
      "C": "Wheel brakes."
    },
    "ans": "B"
  },
  {
    "id": "Q301",
    "num": 301,
    "q": "When spoilers are used asymmetrically, they combine with",
    "opts": {
      "A": "ailerons.",
      "B": "rudder.",
      "C": "elevators."
    },
    "ans": "A"
  },
  {
    "id": "Q302",
    "num": 302,
    "q": "What is used to correct any tendency of the aircraft to move towards an undesirable flight attitude?",
    "opts": {
      "A": "Trim tabs.",
      "B": "Spring tabs.",
      "C": "Balance tabs."
    },
    "ans": "A"
  },
  {
    "id": "Q303",
    "num": 303,
    "q": "The layer of air over the surface of an aerofoil which is slower moving, in relation to the rest of the airflow, is known as",
    "opts": {
      "A": "friction layer.",
      "B": "laminar layer.",
      "C": "boundary layer."
    },
    "ans": "C"
  },
  {
    "id": "Q304",
    "num": 304,
    "q": "A control surface which forms a slot when deployed is called a",
    "opts": {
      "A": "slat.",
      "B": "slot.",
      "C": "flap."
    },
    "ans": "A"
  },
  {
    "id": "Q305",
    "num": 305,
    "q": "Asymmetric flaps will cause",
    "opts": {
      "A": "the aircraft to descend.",
      "B": "the aircraft to ascend.",
      "C": "one wing to rise."
    },
    "ans": "C"
  },
  {
    "id": "Q306",
    "num": 306,
    "q": "Changes in aircraft weight",
    "opts": {
      "A": "cause corresponding changes in total drag due to the associated lift change.",
      "B": "will not aﬀect total drag since it is dependent only upon speed.",
      "C": "will only aﬀect total drag if the lift is kept constant."
    },
    "ans": "A"
  },
  {
    "id": "Q307",
    "num": 307,
    "q": "Spoiler panels are positioned so that when deployed",
    "opts": {
      "A": "roll response is not aﬀected.",
      "B": "pitch trim is not aﬀected.",
      "C": "drag is not increased."
    },
    "ans": "B"
  },
  {
    "id": "Q308",
    "num": 308,
    "q": "The aircraft stalling speed will",
    "opts": {
      "A": "remain fixed regardless of weight variation.",
      "B": "decrease with an increase in weight.",
      "C": "increase with an increase in weight."
    },
    "ans": "C"
  },
  {
    "id": "Q309",
    "num": 309,
    "q": "In a bank and turn",
    "opts": {
      "A": "additional lift is unnecessary if thrust compensates.",
      "B": "no extra lift is needed.",
      "C": "extra lift is required."
    },
    "ans": "C"
  },
  {
    "id": "Q310",
    "num": 310,
    "q": "The method employed to mass balance control surfaces is to",
    "opts": {
      "A": "secure balance weights aft of the hinge line.",
      "B": "attach weights forward of the hinge line.",
      "C": "install bias strips at the trailing edge."
    },
    "ans": "B"
  },
  {
    "id": "Q311",
    "num": 311,
    "q": "Control surface flutter may be caused by",
    "opts": {
      "A": "excessive play in trim tab attachments.",
      "B": "high static friction in the trim tab controls.",
      "C": "incorrect angular travel of trim tabs."
    },
    "ans": "A"
  },
  {
    "id": "Q312",
    "num": 312,
    "q": "A diﬀerential aileron control system results in",
    "opts": {
      "A": "aileron drag being reduced on the inner wing during a turn.",
      "B": "aileron drag being reduced on the outer wing in a turn.",
      "C": "aileron drag being oﬀset by small rudder inputs."
    },
    "ans": "B"
  },
  {
    "id": "Q313",
    "num": 313,
    "q": "The primary function of a flap is",
    "opts": {
      "A": "to trim the aircraft longitudinally.",
      "B": "to alter the position of the centre of gravity.",
      "C": "to alter the lift of an aerofoil."
    },
    "ans": "C"
  },
  {
    "id": "Q314",
    "num": 314,
    "q": "The angle of attack at which stall occurs",
    "opts": {
      "A": "can be varied by using flaps and slats.",
      "B": "depends on the overall weight of the aircraft.",
      "C": "cannot be varied, it remains always constant."
    },
    "ans": "A"
  },
  {
    "id": "Q315",
    "num": 315,
    "q": "The stalling speed of an aircraft",
    "opts": {
      "A": "is increased when it is heavier.",
      "B": "remains constant regardless of weight.",
      "C": "is decreased when it is heavier."
    },
    "ans": "A"
  },
  {
    "id": "Q316",
    "num": 316,
    "q": "A wing flap which has dropped or partially extended on one wing in flight will lead to",
    "opts": {
      "A": "a fixed banked attitude which would be corrected by use of the rudder.",
      "B": "a pitching moment which would be corrected by used of the elevators.",
      "C": "a steady rolling tendency which would be corrected by use of the ailerons."
    },
    "ans": "C"
  },
  {
    "id": "Q317",
    "num": 317,
    "q": "With an increase in the amount of flap deployment, the stalling angle of a wing",
    "opts": {
      "A": "remains the same.",
      "B": "increases.",
      "C": "decreases."
    },
    "ans": "C"
  },
  {
    "id": "Q318",
    "num": 318,
    "q": "Aerodynamic balance of a control surface may be achieved",
    "opts": {
      "A": "by a horn at the extremity of the surface forward of the hinge line.",
      "B": "by mass balance weights added aft of the hinge line on the surface.",
      "C": "by fitting a trimming strip at the trailing edge of the control surface."
    },
    "ans": "A"
  },
  {
    "id": "Q319",
    "num": 319,
    "q": "A control surface is provided with aerodynamic balancing to",
    "opts": {
      "A": "assist the pilot in moving the control.",
      "B": "improve the aircraft's static stability margin.",
      "C": "reduce the drag coeﬃcient when the surface is neutral."
    },
    "ans": "A"
  },
  {
    "id": "Q320",
    "num": 320,
    "q": "Downward displacement of an aileron",
    "opts": {
      "A": "increases the stalling angle of attack for that wing.",
      "B": "decreases the angle at which its wing will stall.",
      "C": "has no eﬀect on its wing stalling angle, only on stalling speed."
    },
    "ans": "B"
  },
  {
    "id": "Q321",
    "num": 321,
    "q": "Due to the tailplane angle of attack change, the flap-induced downwash on the tailplane",
    "opts": {
      "A": "will tend to cause an aircraft nose-up pitch.",
      "B": "may cause nose-down or nose-up pitch depending on initial tailplane loading.",
      "C": "will tend to cause a nose-down pitch moment."
    },
    "ans": "A"
  },
  {
    "id": "Q322",
    "num": 322,
    "q": "Due to the change in lift coeﬃcient accompanying extension of the flaps, to maintain the lift constant it would be necessary to",
    "opts": {
      "A": "raise the nose.",
      "B": "lower the nose.",
      "C": "keep pitch attitude constant."
    },
    "ans": "B"
  },
  {
    "id": "Q323",
    "num": 323,
    "q": "A diﬀerential aileron control is one which gives",
    "opts": {
      "A": "the down-going aileron more travel than the up-going.",
      "B": "equal aileron travel in each direction with variable stick force.",
      "C": "a larger aileron up travel than down."
    },
    "ans": "C"
  },
  {
    "id": "Q324",
    "num": 324,
    "q": "Which leading edge device delays boundary layer separation over the wing?",
    "opts": {
      "A": "Slat and flap combined.",
      "B": "Slat.",
      "C": "Flap."
    },
    "ans": "B"
  },
  {
    "id": "Q325",
    "num": 325,
    "q": "The balance tab is an auxiliary surface fitted to a main control surface",
    "opts": {
      "A": "operating automatically to assist the pilot in moving the controls.",
      "B": "operated independently at which point in the length of cable the tensiometer is applied.",
      "C": "operating automatically to provide feel to the controls."
    },
    "ans": "A"
  },
  {
    "id": "Q326",
    "num": 326,
    "q": "Aerodynamic balancing of flight controls is achieved by",
    "opts": {
      "A": "placing a mass balance ahead of the hinge point.",
      "B": "fitting a counterweight in the leading edge of the surface.",
      "C": "providing a portion of the control surface ahead of the hinge point."
    },
    "ans": "C"
  },
  {
    "id": "Q327",
    "num": 327,
    "q": "Aerodynamic balance is used to",
    "opts": {
      "A": "reduce the control hinge moment to zero.",
      "B": "make the flying controls easier to move.",
      "C": "prevent flutter of the control surfaces."
    },
    "ans": "B"
  },
  {
    "id": "Q328",
    "num": 328,
    "q": "A horn balance is",
    "opts": {
      "A": "a rod projecting forward from the control surface with a weight on the end.",
      "B": "a rod projecting upward from the main control surface to which the control cables are attached.",
      "C": "a projection of the outer edge of the control surface forward of the hinge line."
    },
    "ans": "C"
  },
  {
    "id": "Q329",
    "num": 329,
    "q": "A control surface is mass balanced by",
    "opts": {
      "A": "the attachment of weights acting directly on the hinge line.",
      "B": "fitting a balance tab to the trailing edge.",
      "C": "the attachment of weights acting forward of the hinge line."
    },
    "ans": "C"
  },
  {
    "id": "Q330",
    "num": 330,
    "q": "The purpose of anti-balance tabs is to",
    "opts": {
      "A": "relieve stick loads during high-speed flight.",
      "B": "provide longitudinal trim adjustments in flight.",
      "C": "give more feel to the control column."
    },
    "ans": "C"
  },
  {
    "id": "Q331",
    "num": 331,
    "q": "You have adjusted the elevator trim tab to correct for nose heavy. What was the direction of travel of the trim tab?",
    "opts": {
      "A": "The elevator trim tab has moved down.",
      "B": "The elevator trim tab has moved up.",
      "C": "The port tab has moved up and the starboard tab has moved down."
    },
    "ans": "A"
  },
  {
    "id": "Q332",
    "num": 332,
    "q": "The tropopause exists at about",
    "opts": {
      "A": "18,000 ft.",
      "B": "30,000 ft.",
      "C": "36,000 ft."
    },
    "ans": "C"
  },
  {
    "id": "Q333",
    "num": 333,
    "q": "Induced drag curve characteristics of a slender delta wing are such that there is",
    "opts": {
      "A": "an increase in gradient with airspeed.",
      "B": "no change in gradient with speed.",
      "C": "a decrease in gradient with airspeed."
    },
    "ans": "C"
  },
  {
    "id": "Q334",
    "num": 334,
    "q": "If an aircraft is yawing left, the trim tab on the rudder would be positioned",
    "opts": {
      "A": "to the right, deflecting the rudder left.",
      "B": "back to its neutral centre position.",
      "C": "to the left, moving the rudder right."
    },
    "ans": "C"
  },
  {
    "id": "Q335",
    "num": 335,
    "q": "Instability giving roll and yaw",
    "opts": {
      "A": "is dutch roll.",
      "B": "is longitudinal stability.",
      "C": "is lateral stability."
    },
    "ans": "A"
  },
  {
    "id": "Q336",
    "num": 336,
    "q": "Vortex generators are fitted to",
    "opts": {
      "A": "move transition point rearwards.",
      "B": "move the transition point forwards.",
      "C": "delay the onset of boundary layer separation."
    },
    "ans": "C"
  },
  {
    "id": "Q337",
    "num": 337,
    "q": "Leading edge flaps",
    "opts": {
      "A": "increase stalling angle of the wing.",
      "B": "decrease stalling angle of the wing.",
      "C": "do not change the stalling angle."
    },
    "ans": "A"
  },
  {
    "id": "Q338",
    "num": 338,
    "q": "Krueger flaps are on",
    "opts": {
      "A": "the leading edge.",
      "B": "either the leading or trailing edge.",
      "C": "the trailing edge only."
    },
    "ans": "A"
  },
  {
    "id": "Q339",
    "num": 339,
    "q": "A plain flap",
    "opts": {
      "A": "does not increase the wing area on deployment.",
      "B": "is attached to the leading edge of the wing.",
      "C": "forms part of lower trailing edge."
    },
    "ans": "A"
  },
  {
    "id": "Q340",
    "num": 340,
    "q": "A split flap, when deployed",
    "opts": {
      "A": "is used only on high speed aircraft with thin wing profiles.",
      "B": "increases lift without producing a corresponding increase in drag coeﬃcient.",
      "C": "increases drag with little lift coeﬃcient increase, from intermediate to fully down."
    },
    "ans": "C"
  },
  {
    "id": "Q341",
    "num": 341,
    "q": "A flying control mass balance weight",
    "opts": {
      "A": "keeps the control surface C of G as close to the trailing edge as possible.",
      "B": "tends to move the control surface C of G close to the hinge line.",
      "C": "tends to move the control surface C of G aft of the hinge line."
    },
    "ans": "B"
  },
  {
    "id": "Q342",
    "num": 342,
    "q": "An elevator controls the aircraft motion in",
    "opts": {
      "A": "yaw.",
      "B": "roll.",
      "C": "pitch."
    },
    "ans": "C"
  },
  {
    "id": "Q343",
    "num": 343,
    "q": "Air above Mach 0.7 is",
    "opts": {
      "A": "partially compressible.",
      "B": "incompressible.",
      "C": "compressible."
    },
    "ans": "C"
  },
  {
    "id": "Q344",
    "num": 344,
    "q": "Supersonic air passing through a divergent duct causes the",
    "opts": {
      "A": "pressure to increase, velocity to increase.",
      "B": "pressure to increase, velocity to decrease.",
      "C": "pressure to decrease, velocity to increase."
    },
    "ans": "C"
  },
  {
    "id": "Q345",
    "num": 345,
    "q": "A nose down change of trim (tuck-under) occurs due to shock induced",
    "opts": {
      "A": "tip stall on a delta wing aircraft.",
      "B": "root stall on a delta wing aircraft.",
      "C": "tip stall on a straight wing aircraft."
    },
    "ans": "B"
  },
  {
    "id": "Q346",
    "num": 346,
    "q": "A symmetrical aerofoil is accelerating through Mach 1 with an angle of attack of 0 degrees . A shock wave will form",
    "opts": {
      "A": "on both the upper and lower surface and will move aft to the point of maximum camber.",
      "B": "on the upper and lower surface and will move aft.",
      "C": "on the upper surface only and then move aft."
    },
    "ans": "B"
  },
  {
    "id": "Q347",
    "num": 347,
    "q": "Shock stall",
    "opts": {
      "A": "occurs at high speeds.",
      "B": "occurs only above Mach 1.",
      "C": "happens at low speeds."
    },
    "ans": "A"
  },
  {
    "id": "Q348",
    "num": 348,
    "q": "As you approach supersonic speed",
    "opts": {
      "A": "engine thrust is reduced.",
      "B": "total drag is increased.",
      "C": "overall lift is reduced."
    },
    "ans": "B"
  },
  {
    "id": "Q349",
    "num": 349,
    "q": "Mach trim in some aircraft assists",
    "opts": {
      "A": "lateral stability.",
      "B": "vertical stability.",
      "C": "longitudinal stability."
    },
    "ans": "C"
  },
  {
    "id": "Q350",
    "num": 350,
    "q": "When an aircraft exceeds its critical Mach number",
    "opts": {
      "A": "the nose pitches up because the CP moves Forward.",
      "B": "the aircraft buﬀets because the CP moves to the shock wave.",
      "C": "the nose pitches down because the CP moves rear."
    },
    "ans": "C"
  },
  {
    "id": "Q351",
    "num": 351,
    "q": "On a standard day, at which altitude will the speed of sound be the greatest?",
    "opts": {
      "A": "20,000 ft.",
      "B": "10,000 ft.",
      "C": "Sea level."
    },
    "ans": "C"
  },
  {
    "id": "Q352",
    "num": 352,
    "q": "Which of the following will increase the Critical Mach Number of an aerofoil?",
    "opts": {
      "A": "Using a thin airfoil and sweeping the wings back.",
      "B": "Reducing the fineness ratio and increasing wing thickness.",
      "C": "Increasing the aspect ratio while maintaining wing thickness."
    },
    "ans": "A"
  },
  {
    "id": "Q353",
    "num": 353,
    "q": "As an aircraft accelerates through the transonic region, the centre of pressure tends to",
    "opts": {
      "A": "shift forward.",
      "B": "move rearward.",
      "C": "remain fixed."
    },
    "ans": "B"
  },
  {
    "id": "Q354",
    "num": 354,
    "q": "Supersonic air going through an incipient shock wave will decrease its speed and",
    "opts": {
      "A": "decrease temperature and increase density.",
      "B": "increase temperature and decrease density.",
      "C": "increase temperature and increase density."
    },
    "ans": "C"
  },
  {
    "id": "Q355",
    "num": 355,
    "q": "An increase in mach number will cause the",
    "opts": {
      "A": "CofP to move rearwards giving more downwash on the tail plane.",
      "B": "CofP to move forwards giving less downwash on the tail plane.",
      "C": "CofP to move rearwards giving less downwash on the tail plane."
    },
    "ans": "C"
  },
  {
    "id": "Q356",
    "num": 356,
    "q": "At speeds above Mach 1, shockwaves will form above and below the wing",
    "opts": {
      "A": "at the trailing edge of the wing surfaces only.",
      "B": "at both the leading edge and the trailing edge.",
      "C": "at the leading edge of the wing surfaces only."
    },
    "ans": "B"
  },
  {
    "id": "Q357",
    "num": 357,
    "q": "Above the critical mach number, the drag coeﬃcient",
    "opts": {
      "A": "increases.",
      "B": "stays constant.",
      "C": "drops."
    },
    "ans": "A"
  },
  {
    "id": "Q358",
    "num": 358,
    "q": "Mach trim counters",
    "opts": {
      "A": "longitudinal instability.",
      "B": "vertical instability.",
      "C": "lateral instability."
    },
    "ans": "A"
  },
  {
    "id": "Q359",
    "num": 359,
    "q": "At high Mach Numbers above Mach 2.2, some aircraft metals",
    "opts": {
      "A": "expand in volume due to extreme thermal cycling.",
      "B": "lose their strength due to the kinetic heating eﬀect.",
      "C": "undergo fatigue cracking from acoustic vibrations."
    },
    "ans": "B"
  },
  {
    "id": "Q360",
    "num": 360,
    "q": "Mach trim operates",
    "opts": {
      "A": "in the longitudinal (pitch) sense.",
      "B": "in the lateral (roll) sense.",
      "C": "to reduce Dutch roll oscillations."
    },
    "ans": "A"
  },
  {
    "id": "Q361",
    "num": 361,
    "q": "To increase critical mach number",
    "opts": {
      "A": "the wings are swept.",
      "B": "elevons are installed.",
      "C": "spoilers are deployed."
    },
    "ans": "A"
  },
  {
    "id": "Q362",
    "num": 362,
    "q": "When approaching the speed of sound the",
    "opts": {
      "A": "pressure above the wing exceeds the pressure below the wing in places.",
      "B": "pressure above the wing can never exceed the pressure below the wing.",
      "C": "pressure above the wing equals the pressure below the wing."
    },
    "ans": "A"
  },
  {
    "id": "Q363",
    "num": 363,
    "q": "Airspeeds above the speed of sound, but not exceeding 4 times the speed of sound are",
    "opts": {
      "A": "supersonic.",
      "B": "hypersonic.",
      "C": "hyposonic."
    },
    "ans": "A"
  },
  {
    "id": "Q364",
    "num": 364,
    "q": "An aircraft experiences a large loss of lift and a big increase in drag in straight and level flight, what would be the most probable cause?",
    "opts": {
      "A": "Adverse atmospheric conditions at altitude.",
      "B": "Aircraft reached its critical mach number.",
      "C": "Severe head winds reducing groundspeed."
    },
    "ans": "B"
  },
  {
    "id": "Q365",
    "num": 365,
    "q": "A Mach Trimmer is a device which",
    "opts": {
      "A": "prevents the aircraft from exceeding its critical Mach number.",
      "B": "automatically compensates for trim changes in the transonic region.",
      "C": "disables trim control to prevent damage in the transonic speed range."
    },
    "ans": "B"
  },
  {
    "id": "Q366",
    "num": 366,
    "q": "Mach trimming is initiated by an input signal from the",
    "opts": {
      "A": "vertical gyro unit.",
      "B": "vertical gyro.",
      "C": "air data computer."
    },
    "ans": "C"
  },
  {
    "id": "Q367",
    "num": 367,
    "q": "Mach trim prevents",
    "opts": {
      "A": "the nose dropping during a low speed turn.",
      "B": "the nose dropping at high speed.",
      "C": "the nose pitching up at high speed."
    },
    "ans": "B"
  },
  {
    "id": "Q368",
    "num": 368,
    "q": "Critical Mach No. may be increased by",
    "opts": {
      "A": "using a higher thickness/chord ratio wing section.",
      "B": "sweeping back the wing.",
      "C": "using more powerful engines."
    },
    "ans": "B"
  },
  {
    "id": "Q369",
    "num": 369,
    "q": "Airflow either side of a normal shock wave is",
    "opts": {
      "A": "sonic upstream and downstream.",
      "B": "supersonic upstream, subsonic downstream.",
      "C": "subsonic upstream, supersonic downstream."
    },
    "ans": "B"
  },
  {
    "id": "Q370",
    "num": 370,
    "q": "Mach Number is defined as",
    "opts": {
      "A": "speed of sound at sea level divided by TAS.",
      "B": "IAS divided by the local speed of sound.",
      "C": "TAS divided by local speed of sound."
    },
    "ans": "C"
  },
  {
    "id": "Q371",
    "num": 371,
    "q": "The reason for sharp leading edged wings on high speed aircraft is to",
    "opts": {
      "A": "enable the shockwave to be accurately positioned.",
      "B": "enable the shockwave to stand detached ahead of the wing.",
      "C": "reduce the laminar boundary layer thickness on the wing surface."
    },
    "ans": "A"
  },
  {
    "id": "Q372",
    "num": 372,
    "q": "Critical Mach Number is defined as",
    "opts": {
      "A": "that Mach number at which the entire airflow over the aircraft becomes supersonic.",
      "B": "that free-stream Mach Number at which some part of the airflow over the aircraft becomes sonic.",
      "C": "the minimum Mach number at which the aircraft structure can safely withstand compressibility eﬀects."
    },
    "ans": "B"
  },
  {
    "id": "Q373",
    "num": 373,
    "q": "The transonic region is a region of",
    "opts": {
      "A": "all subsonic.",
      "B": "all supersonic.",
      "C": "mixed airflow."
    },
    "ans": "C"
  },
  {
    "id": "Q374",
    "num": 374,
    "q": "Immediately downstream of an oblique shockwave, air is generally",
    "opts": {
      "A": "supersonic.",
      "B": "the same speed as upstream.",
      "C": "subsonic."
    },
    "ans": "A"
  },
  {
    "id": "Q375",
    "num": 375,
    "q": "Wave drag",
    "opts": {
      "A": "increases in the supersonic region.",
      "B": "increases at the low speed stall.",
      "C": "increases in the transonic region."
    },
    "ans": "C"
  },
  {
    "id": "Q376",
    "num": 376,
    "q": "For increased Mcrit",
    "opts": {
      "A": "decrease thickness/chord ratio.",
      "B": "decrease sweepback angle.",
      "C": "decrease true airspeed."
    },
    "ans": "A"
  },
  {
    "id": "Q377",
    "num": 377,
    "q": "Symptoms of shock stall are",
    "opts": {
      "A": "speed loss, buﬀet, and centre of pressure shift.",
      "B": "buﬀet, loss of control, and instability.",
      "C": "low airspeed, stall warning, and wing drop."
    },
    "ans": "B"
  },
  {
    "id": "Q378",
    "num": 378,
    "q": "Sweepback increases Mcrit by",
    "opts": {
      "A": "decreasing the amount of airflow over the lowest point on the aerofoil section.",
      "B": "decreasing the amount of airflow over the highest point on the aerofoil section.",
      "C": "increasing the amount of airflow over the highest point on the aerofoil section."
    },
    "ans": "B"
  },
  {
    "id": "Q379",
    "num": 379,
    "q": "Mach number is",
    "opts": {
      "A": "the ratio of the aircrafts TAS to the speed of sound at the same atmospheric conditions.",
      "B": "the ratio of the aircrafts IAS to the speed of sound at the same atmospheric conditions.",
      "C": "the ratio of the aircrafts TAS to the speed of sound at sea level."
    },
    "ans": "A"
  },
  {
    "id": "Q380",
    "num": 380,
    "q": "The critical Mach number is",
    "opts": {
      "A": "the Mach number at which a shock wave forms at the aircraft leading edge.",
      "B": "the Mach number at which the whole aircraft reaches the local speed of sound in the freestream.",
      "C": "the aircraft Mach No. when the airflow reaches the speed of sound at some point on the aircraft."
    },
    "ans": "C"
  },
  {
    "id": "Q381",
    "num": 381,
    "q": "Above the Critical Mach No. the drag coeﬃcient will",
    "opts": {
      "A": "remain the same.",
      "B": "start to increase.",
      "C": "start to decrease."
    },
    "ans": "B"
  },
  {
    "id": "Q382",
    "num": 382,
    "q": "A wing of low thickness/chord ratio, the Critical Mach No. will be",
    "opts": {
      "A": "lower than a wing of high thickness/chord ratio.",
      "B": "higher than a wing of high thickness/chord ratio.",
      "C": "the same as a wing of high thickness/chord ratio."
    },
    "ans": "B"
  },
  {
    "id": "Q383",
    "num": 383,
    "q": "An aeroplane flying above the Critical Mach No. will usually experience",
    "opts": {
      "A": "a nose up pitch.",
      "B": "an oscillation in pitch.",
      "C": "a nose down pitch."
    },
    "ans": "C"
  },
  {
    "id": "Q384",
    "num": 384,
    "q": "Tuck-under can be counteracted by",
    "opts": {
      "A": "mach trim.",
      "B": "aileron reversal.",
      "C": "trim tabs."
    },
    "ans": "A"
  },
  {
    "id": "Q385",
    "num": 385,
    "q": "What causes tuck-under?",
    "opts": {
      "A": "Flap-back eﬀect.",
      "B": "Shock stall.",
      "C": "Aileron reversal."
    },
    "ans": "B"
  },
  {
    "id": "Q386",
    "num": 386,
    "q": "When does a shock stall occur?",
    "opts": {
      "A": "When forward speed exceeds Mach One.",
      "B": "At the critical Mach number of the aeroplane.",
      "C": "When the aircraft reaches the speed of sound during a dive."
    },
    "ans": "B"
  },
  {
    "id": "Q387",
    "num": 387,
    "q": "Air either side of an oblique shockwave is generally",
    "opts": {
      "A": "sonic.",
      "B": "supersonic.",
      "C": "subsonic."
    },
    "ans": "B"
  },
  {
    "id": "Q388",
    "num": 388,
    "q": "Downstream of a normal shock wave",
    "opts": {
      "A": "pressure decreases temperature increases.",
      "B": "pressure and temperature increase.",
      "C": "pressure and temperature decrease."
    },
    "ans": "B"
  },
  {
    "id": "Q389",
    "num": 389,
    "q": "Speed of sound varies with",
    "opts": {
      "A": "altitude.",
      "B": "temperature.",
      "C": "pressure."
    },
    "ans": "B"
  },
  {
    "id": "Q390",
    "num": 390,
    "q": "Immediately downstream of a normal shockwave, air is always",
    "opts": {
      "A": "subsonic.",
      "B": "supersonic.",
      "C": "the same speed as upstream."
    },
    "ans": "A"
  },
  {
    "id": "Q391",
    "num": 391,
    "q": "Increased sweepback",
    "opts": {
      "A": "improves tip stall tendencies.",
      "B": "raises Mcrit.",
      "C": "lowers stability."
    },
    "ans": "B"
  },
  {
    "id": "Q392",
    "num": 392,
    "q": "Aerodynamic heating",
    "opts": {
      "A": "increases as a function of airspeed.",
      "B": "increases proportionally with skin friction drag.",
      "C": "decreases with higher cruise altitude."
    },
    "ans": "A"
  },
  {
    "id": "Q393",
    "num": 393,
    "q": "To overcome ineﬀective control surface problems in the transonic region",
    "opts": {
      "A": "an all moving tailplane may be used.",
      "B": "hydraulically boosted elevators may be used.",
      "C": "Frise type ailerons may be fitted instead."
    },
    "ans": "A"
  },
  {
    "id": "Q394",
    "num": 394,
    "q": "An aircraft flying below the tropopause descends at a constant True Airspeed, its Mach. No. will",
    "opts": {
      "A": "stays constant.",
      "B": "rise.",
      "C": "decrease."
    },
    "ans": "C"
  },
  {
    "id": "Q395",
    "num": 395,
    "q": "To counter the eﬀect of a shift of centre of pressure as an aircraft flies through the transonic region, fuel is pumped",
    "opts": {
      "A": "forwards.",
      "B": "backwards.",
      "C": "sideways."
    },
    "ans": "B"
  },
  {
    "id": "Q396",
    "num": 396,
    "q": "An aircraft flying above the tropopause descends at a constant True Airspeed, its Mach No. will",
    "opts": {
      "A": "remain the same.",
      "B": "decrease steadily.",
      "C": "increase at a constant rate."
    },
    "ans": "A"
  },
  {
    "id": "Q397",
    "num": 397,
    "q": "In the troposphere, the velocity of sound with an increase in altitude will",
    "opts": {
      "A": "remain constant.",
      "B": "increase.",
      "C": "decrease."
    },
    "ans": "C"
  },
  {
    "id": "Q398",
    "num": 398,
    "q": "Mach number equals the ratio of",
    "opts": {
      "A": "indicated airspeed to ground speed.",
      "B": "calibrated airspeed to equivalent airspeed.",
      "C": "true airspeed to local sonic speed."
    },
    "ans": "C"
  },
  {
    "id": "Q399",
    "num": 399,
    "q": "Tuck-under is caused by",
    "opts": {
      "A": "tip stall on a straight wing aircraft.",
      "B": "tip stall on a swept wing aircraft.",
      "C": "root stall on a swept wing aircraft."
    },
    "ans": "C"
  },
  {
    "id": "Q400",
    "num": 400,
    "q": "The purpose of sweepback on an aerofoil is to",
    "opts": {
      "A": "decrease drag.",
      "B": "decrease Mcrit.",
      "C": "increase Mcrit."
    },
    "ans": "C"
  },
  {
    "id": "Q401",
    "num": 401,
    "q": "As the airspeed over a cambered wing is increased, a shock wave will appear initially",
    "opts": {
      "A": "directly at the leading edge radius.",
      "B": "along the trailing edge at the chord line.",
      "C": "near the point of maximum curvature."
    },
    "ans": "C"
  },
  {
    "id": "Q402",
    "num": 402,
    "q": "With a drop in ambient temperature, an aircraft service ceiling will",
    "opts": {
      "A": "drop.",
      "B": "rise.",
      "C": "stay the same."
    },
    "ans": "B"
  },
  {
    "id": "Q403",
    "num": 403,
    "q": "Climbs with forward speed require less power than vertical climbs, because of",
    "opts": {
      "A": "translational lift.",
      "B": "increased inertia.",
      "C": "forward momentum."
    },
    "ans": "A"
  },
  {
    "id": "Q404",
    "num": 404,
    "q": "What principle does the delta 3 hinge use?",
    "opts": {
      "A": "Triangular pitch lever.",
      "B": "Flapping actuators.",
      "C": "Oﬀset hinges."
    },
    "ans": "C"
  },
  {
    "id": "Q405",
    "num": 405,
    "q": "The bell stability augmentation system is based on",
    "opts": {
      "A": "flapping hinges.",
      "B": "oﬀset hinges.",
      "C": "gyroscopic forces."
    },
    "ans": "C"
  },
  {
    "id": "Q406",
    "num": 406,
    "q": "The diﬀerence between transient droop and static droop is",
    "opts": {
      "A": "overswing.",
      "B": "underswing.",
      "C": "droop compensation."
    },
    "ans": "B"
  },
  {
    "id": "Q407",
    "num": 407,
    "q": "The layer of air over the surface of an aerofoil which is slower moving, in relation to the rest of the airflow, is known as",
    "opts": {
      "A": "surface friction layer.",
      "B": "boundary layer.",
      "C": "laminar flow region."
    },
    "ans": "B"
  },
  {
    "id": "Q408",
    "num": 408,
    "q": "When an aerofoil stalls",
    "opts": {
      "A": "both lift and drag increase.",
      "B": "lift decreases and drag increases.",
      "C": "lift increases and drag decreases."
    },
    "ans": "B"
  },
  {
    "id": "Q409",
    "num": 409,
    "q": "Translational drift is",
    "opts": {
      "A": "the tendency for the aircraft to drift laterally.",
      "B": "the tendency for the aircraft to yaw to port.",
      "C": "the tendency for the aircraft to pitch nose up."
    },
    "ans": "A"
  },
  {
    "id": "Q410",
    "num": 410,
    "q": "The centre of pressure of an aerofoil is that point on the cord line",
    "opts": {
      "A": "which moves most with changes in angle of attack on a symmetrical section.",
      "B": "at which the highest static pressure is said to act.",
      "C": "at which the lift forces resultant is said to act."
    },
    "ans": "C"
  },
  {
    "id": "Q411",
    "num": 411,
    "q": "Dihedral wings combat instability in",
    "opts": {
      "A": "yaw.",
      "B": "side-slip.",
      "C": "pitch."
    },
    "ans": "B"
  },
  {
    "id": "Q412",
    "num": 412,
    "q": "An aircraft, which is longitudinally stable, will tend to return to level flight after a movement in which axis?",
    "opts": {
      "A": "Pitch.",
      "B": "Yaw.",
      "C": "Roll."
    },
    "ans": "A"
  },
  {
    "id": "Q413",
    "num": 413,
    "q": "The normal axis of an aircraft passes through",
    "opts": {
      "A": "the centre of gravity.",
      "B": "a point forward of the wing spar.",
      "C": "the centre of pressure location."
    },
    "ans": "A"
  },
  {
    "id": "Q414",
    "num": 414,
    "q": "Due to the change in downwash on an untapered wing (i.e. one of constant chord length) it will",
    "opts": {
      "A": "not provide any damping eﬀect when rolling.",
      "B": "not suﬀer adverse yaw eﬀects when turning.",
      "C": "tend to stall first at the root."
    },
    "ans": "C"
  },
  {
    "id": "Q415",
    "num": 415,
    "q": "Correcting for a disturbance which has caused a rolling motion about the longitudinal axis would re- establish which of the following?",
    "opts": {
      "A": "Lateral stability.",
      "B": "Longitudinal stability.",
      "C": "Directional stability."
    },
    "ans": "A"
  },
  {
    "id": "Q416",
    "num": 416,
    "q": "Porpoising is an oscillatory motion in the",
    "opts": {
      "A": "yaw plane.",
      "B": "roll plane.",
      "C": "pitch plane."
    },
    "ans": "C"
  },
  {
    "id": "Q417",
    "num": 417,
    "q": "Directional stability is maintained",
    "opts": {
      "A": "by the tailplane, and controlled by elevator deflection.",
      "B": "by the keel surface and fin, and controlled by the rudder.",
      "C": "by the dihedral of the mainplanes, and controlled by the ailerons."
    },
    "ans": "B"
  },
  {
    "id": "Q418",
    "num": 418,
    "q": "Longitudinal stability is given by",
    "opts": {
      "A": "the vertical fin.",
      "B": "the wing dihedral angle.",
      "C": "the horizontal tailplane."
    },
    "ans": "C"
  },
  {
    "id": "Q419",
    "num": 419,
    "q": "Lateral stability is given by",
    "opts": {
      "A": "the horizontal tailplane.",
      "B": "the ailerons.",
      "C": "the wing dihedral."
    },
    "ans": "C"
  },
  {
    "id": "Q420",
    "num": 420,
    "q": "Stability about the lateral axis is given by",
    "opts": {
      "A": "the vertical fin and rudder.",
      "B": "the horizontal tailplane.",
      "C": "the wing dihedral angle."
    },
    "ans": "B"
  },
  {
    "id": "Q421",
    "num": 421,
    "q": "Sweepback of the wings will",
    "opts": {
      "A": "decrease lateral stability.",
      "B": "have no eﬀect on lateral stability.",
      "C": "increase lateral stability."
    },
    "ans": "C"
  },
  {
    "id": "Q422",
    "num": 422,
    "q": "A high wing position gives",
    "opts": {
      "A": "more lateral stability than a low wing.",
      "B": "less lateral stability than a low wing.",
      "C": "the same lateral stability as a low wing."
    },
    "ans": "A"
  },
  {
    "id": "Q423",
    "num": 423,
    "q": "Directional stability may be increased with",
    "opts": {
      "A": "pitch dampers.",
      "B": "horn balance.",
      "C": "yaw dampers."
    },
    "ans": "C"
  },
  {
    "id": "Q424",
    "num": 424,
    "q": "Lateral stability may be increased with",
    "opts": {
      "A": "increased lateral dihedral.",
      "B": "increased lateral anhedral.",
      "C": "increased longitudinal dihedral."
    },
    "ans": "A"
  },
  {
    "id": "Q425",
    "num": 425,
    "q": "Longitudinal stability is increased if the",
    "opts": {
      "A": "CG is forward of the CP.",
      "B": "Thrust line acts below the total drag line.",
      "C": "CP moves forward of the CG."
    },
    "ans": "A"
  },
  {
    "id": "Q426",
    "num": 426,
    "q": "Directional stability is about the",
    "opts": {
      "A": "lateral axis.",
      "B": "longitudinal axis.",
      "C": "normal axis."
    },
    "ans": "C"
  },
  {
    "id": "Q427",
    "num": 427,
    "q": "Lateral stability is about the",
    "opts": {
      "A": "longitudinal axis.",
      "B": "normal axis.",
      "C": "lateral axis."
    },
    "ans": "A"
  },
  {
    "id": "Q428",
    "num": 428,
    "q": "Longitudinal stability is provided by the",
    "opts": {
      "A": "horizontal stabilizer.",
      "B": "vertical stabilizer.",
      "C": "wing dihedral."
    },
    "ans": "A"
  },
  {
    "id": "Q429",
    "num": 429,
    "q": "If the aircraft turns and side-slips",
    "opts": {
      "A": "the anhedral of the wing will correct the sideslip.",
      "B": "the keel surface area will correct the sideslip.",
      "C": "the dihedral of the wing will correct the sideslip."
    },
    "ans": "C"
  },
  {
    "id": "Q430",
    "num": 430,
    "q": "An aircraft disturbed from its normal flight path, and automatically returns to that normal flight path, without any action on the part of the pilot is known as",
    "opts": {
      "A": "aircraft stall.",
      "B": "aircraft instability.",
      "C": "aircraft stability."
    },
    "ans": "C"
  },
  {
    "id": "Q431",
    "num": 431,
    "q": "The fin gives stability about which axis?",
    "opts": {
      "A": "Longitudinal axis.",
      "B": "Lateral axis.",
      "C": "Normal axis."
    },
    "ans": "C"
  },
  {
    "id": "Q432",
    "num": 432,
    "q": "If the nose of the aircraft is rotated about its lateral axis, what is its directional movement?",
    "opts": {
      "A": "Rolling or banking.",
      "B": "Yawing left or right.",
      "C": "Climbing or diving."
    },
    "ans": "C"
  },
  {
    "id": "Q433",
    "num": 433,
    "q": "The function of an aircraft fin",
    "opts": {
      "A": "is to provide directional control about the normal axis.",
      "B": "is to ensure straight airflow across the rudder surface.",
      "C": "is to provide stability about the normal axis."
    },
    "ans": "C"
  },
  {
    "id": "Q434",
    "num": 434,
    "q": "Movement of an aircraft about its normal axis",
    "opts": {
      "A": "is rolling.",
      "B": "is yawing.",
      "C": "is pitching."
    },
    "ans": "B"
  },
  {
    "id": "Q435",
    "num": 435,
    "q": "If, after a disturbance, an aeroplane initially returns to its equilibrium state",
    "opts": {
      "A": "it has neutral stability with no tendency to move further.",
      "B": "it has static stability and may be dynamically stable.",
      "C": "it is neutrally unstable and will continue to diverge."
    },
    "ans": "B"
  },
  {
    "id": "Q436",
    "num": 436,
    "q": "Stability of an aircraft is",
    "opts": {
      "A": "the tendency of the aircraft to return to its original trimmed position after having been displaced.",
      "B": "the tendency of the aircraft to exceed its maximum angle of attack at low airspeed.",
      "C": "the ability of the aircraft to rotate freely about any of its three axes."
    },
    "ans": "A"
  },
  {
    "id": "Q437",
    "num": 437,
    "q": "The three axes concerned with stability of an aircraft have",
    "opts": {
      "A": "normal axis through C of G, lateral axis wing tip to wing tip, longitudinal axis nose to tail but oﬀset from C of G.",
      "B": "longitudinal, lateral and normal axis all passing through aircraft centre of gravity.",
      "C": "longitudinal axis nose to tail, lateral axis at furthest span, normal axis through centre of pressure."
    },
    "ans": "B"
  },
  {
    "id": "Q438",
    "num": 438,
    "q": "If an aircraft returns to a position of equilibrium it is said to be",
    "opts": {
      "A": "positively stable.",
      "B": "neutrally stable.",
      "C": "negatively stable."
    },
    "ans": "A"
  },
  {
    "id": "Q439",
    "num": 439,
    "q": "The high wing position on an aircraft",
    "opts": {
      "A": "has no eﬀect on lateral stability.",
      "B": "increases lateral stability.",
      "C": "reduces lateral stability."
    },
    "ans": "B"
  },
  {
    "id": "Q440",
    "num": 440,
    "q": "After a disturbance in pitch, an aircraft continues to oscillate at constant amplitude. It is",
    "opts": {
      "A": "longitudinally statically unstable.",
      "B": "longitudinally dynamically neutral.",
      "C": "laterally dynamically unstable."
    },
    "ans": "B"
  },
  {
    "id": "Q441",
    "num": 441,
    "q": "On an aircraft with an all-moving tailplane nose up pitch is caused by",
    "opts": {
      "A": "decreasing tailplane incidence.",
      "B": "increasing tailplane incidence.",
      "C": "upward deflection of the trim tab."
    },
    "ans": "A"
  },
  {
    "id": "Q442",
    "num": 442,
    "q": "What gives the aircraft directional stability?",
    "opts": {
      "A": "Vertical stabiliser.",
      "B": "Rudder assembly.",
      "C": "Horizontal stabiliser."
    },
    "ans": "A"
  },
  {
    "id": "Q443",
    "num": 443,
    "q": "In flight if the aircraft nose gets an upward gust of wind, what characteristic will have the greatest eﬀect to counteract it?",
    "opts": {
      "A": "The degree of wing sweepback.",
      "B": "Horizontal stabiliser and fuselage length.",
      "C": "Position of centre of pressure relative to the C of G."
    },
    "ans": "B"
  },
  {
    "id": "Q444",
    "num": 444,
    "q": "To correct dutch roll you must damp oscillation around",
    "opts": {
      "A": "the longitudinal axis.",
      "B": "the lateral axis.",
      "C": "the vertical axis."
    },
    "ans": "C"
  },
  {
    "id": "Q445",
    "num": 445,
    "q": "An elevator trim tab is used to",
    "opts": {
      "A": "counteract the eﬀects of propeller torque.",
      "B": "prevent airflow separation over the control surface.",
      "C": "reduce control column forces on the pilot."
    },
    "ans": "C"
  },
  {
    "id": "Q446",
    "num": 446,
    "q": "A high wing aircraft will be more",
    "opts": {
      "A": "laterally stable than a low wing aircraft.",
      "B": "longitudinally stable than a low wing aircraft.",
      "C": "directionally stable than a low wing aircraft."
    },
    "ans": "A"
  },
  {
    "id": "Q447",
    "num": 447,
    "q": "After an aircraft has been disturbed from its straight and level flight, it returns to its original attitude with a small amount of decreasing oscillation. The aircraft is",
    "opts": {
      "A": "statically stable but dynamically unstable.",
      "B": "statically unstable but dynamically stable.",
      "C": "statically stable and dynamically stable."
    },
    "ans": "C"
  },
  {
    "id": "Q448",
    "num": 448,
    "q": "If there is an increase of density, what eﬀect would there be in aerodynamic dampening?",
    "opts": {
      "A": "Decreased.",
      "B": "Increased.",
      "C": "None."
    },
    "ans": "B"
  },
  {
    "id": "Q449",
    "num": 449,
    "q": "Yawing is a rotation around",
    "opts": {
      "A": "the lateral axis obtained by the rudder.",
      "B": "the normal axis obtained by the rudder.",
      "C": "the normal axis obtained by the elevator."
    },
    "ans": "B"
  },
  {
    "id": "Q450",
    "num": 450,
    "q": "Lateral stability is reduced by increasing",
    "opts": {
      "A": "dihedral.",
      "B": "sweepback.",
      "C": "anhedral."
    },
    "ans": "C"
  },
  {
    "id": "Q451",
    "num": 451,
    "q": "Azimuth stability is dependent on",
    "opts": {
      "A": "dihedral angle of the wings.",
      "B": "keel and fin.",
      "C": "tailplane area."
    },
    "ans": "B"
  },
  {
    "id": "Q452",
    "num": 452,
    "q": "Sweepback of the wings will",
    "opts": {
      "A": "increase lateral stability at high speeds only.",
      "B": "not aﬀect lateral stability.",
      "C": "increase lateral stability at all speeds."
    },
    "ans": "C"
  },
  {
    "id": "Q453",
    "num": 453,
    "q": "If you have an aircraft that is more laterally stable then directionally stable it will tend to",
    "opts": {
      "A": "bank.",
      "B": "slip.",
      "C": "skid."
    },
    "ans": "C"
  },
  {
    "id": "Q454",
    "num": 454,
    "q": "A centre of gravity position close to its aft limit will cause the aircraft to",
    "opts": {
      "A": "pitch nose down and increase its longitudinal stability.",
      "B": "pitch nose up and decrease its longitudinal stability.",
      "C": "pitch nose up and increase its longitudinal stability."
    },
    "ans": "B"
  },
  {
    "id": "Q455",
    "num": 455,
    "q": "A sharply swept wing will promote",
    "opts": {
      "A": "excessive lateral instability.",
      "B": "excessive longitudinal stability.",
      "C": "excessive lateral stability."
    },
    "ans": "C"
  },
  {
    "id": "Q456",
    "num": 456,
    "q": "Which control surfaces provide lateral control , also longitudinal control and stability?",
    "opts": {
      "A": "Ruddervators.",
      "B": "Tailerons.",
      "C": "Flapperons."
    },
    "ans": "B"
  },
  {
    "id": "Q457",
    "num": 457,
    "q": "If, after a disturbance, an aeroplane initially returns to its equilibrium state",
    "opts": {
      "A": "it has neutral stability with no tendency to move further.",
      "B": "it has static stability and may be dynamically stable.",
      "C": "it is neutrally unstable and will continue to diverge."
    },
    "ans": "B"
  },
  {
    "id": "Q458",
    "num": 458,
    "q": "Yaw dampers are designed to",
    "opts": {
      "A": "prevent dutch roll.",
      "B": "assist rudder movement at speed.",
      "C": "reduce crabbing in crosswinds."
    },
    "ans": "A"
  },
  {
    "id": "Q459",
    "num": 459,
    "q": "Tuck under occurs when",
    "opts": {
      "A": "the outboard wing section stalls.",
      "B": "the centre of pressure moves forward.",
      "C": "the aircraft reaches Mcrit."
    },
    "ans": "C"
  },
  {
    "id": "Q460",
    "num": 460,
    "q": "The lateral axis is",
    "opts": {
      "A": "a straight line through the CG at right angles to the longitudinal and lateral axis.",
      "B": "a straight line through the CG from nose to tail.",
      "C": "a straight line through the CG parallel to a line joining the wingtips."
    },
    "ans": "C"
  },
  {
    "id": "Q461",
    "num": 461,
    "q": "The main factors which aﬀect longitudinal stability are",
    "opts": {
      "A": "design of the fuselage and position of the CG.",
      "B": "design of the mainplane and position of the CG.",
      "C": "design of the tailplane and position of the CG."
    },
    "ans": "C"
  },
  {
    "id": "Q462",
    "num": 462,
    "q": "A yawing motion provides what kind of Stability?",
    "opts": {
      "A": "Directional.",
      "B": "Lateral.",
      "C": "Longitudinal."
    },
    "ans": "A"
  },
  {
    "id": "Q463",
    "num": 463,
    "q": "Where would you find the normal axis?",
    "opts": {
      "A": "Through C of G at right angles to longitudinal and lateral axis.",
      "B": "Vertically through the centre of pressure at right angles to the chord line.",
      "C": "In line with the wing tips, passing through the C of G horizontally."
    },
    "ans": "A"
  },
  {
    "id": "Q464",
    "num": 464,
    "q": "When an aircraft is in a sideslip and is yawing,",
    "opts": {
      "A": "the fin and rudder will correct the yawing motion and restore directional equilibrium.",
      "B": "the eﬀective keel area will make the ac yaw further into the direction of the sideslip.",
      "C": "the dihedral angle of the wings will prevent further yaw motion and stop the sideslip."
    },
    "ans": "A"
  },
  {
    "id": "Q465",
    "num": 465,
    "q": "As a consequence of the C of G being close to its aft limit",
    "opts": {
      "A": "the stick forces to manoeuvre longitudinally will be low due to low stability.",
      "B": "the stick forces will be high in fore and aft pitch due to the high longitudinal stability.",
      "C": "the stick forces when pitching the nose down will be very high."
    },
    "ans": "A"
  },
  {
    "id": "Q466",
    "num": 466,
    "q": "With the C of G on its forward limit",
    "opts": {
      "A": "control loading depends on CofP position.",
      "B": "control loading is unaﬀected.",
      "C": "control loading increases."
    },
    "ans": "C"
  },
  {
    "id": "Q467",
    "num": 467,
    "q": "An undercarriage leg in flight produces 3 lbs of drag at 100kts. If speed is increased to 200kts the drag would be",
    "opts": {
      "A": "12 lbs.",
      "B": "9 lbs.",
      "C": "6 lbs."
    },
    "ans": "A"
  },
  {
    "id": "Q468",
    "num": 468,
    "q": "A stall warning device must be set to operate",
    "opts": {
      "A": "at a speed just above stalling speed.",
      "B": "at a speed just below stalling speed.",
      "C": "at precisely the stalling speed."
    },
    "ans": "A"
  },
  {
    "id": "Q469",
    "num": 469,
    "q": "In cruise the weight of an aeroplane is decreasing as fuel is used. A stall would occur",
    "opts": {
      "A": "at a lower speed.",
      "B": "at the same speed.",
      "C": "at a higher speed."
    },
    "ans": "A"
  },
  {
    "id": "Q470",
    "num": 470,
    "q": "As height increases, with angle of attack and speed constant",
    "opts": {
      "A": "lift stays constant.",
      "B": "lift increases.",
      "C": "lift decreases."
    },
    "ans": "C"
  },
  {
    "id": "Q471",
    "num": 471,
    "q": "On a swept wing aircraft if both wing tip sections lose lift simultaneously the aircraft will",
    "opts": {
      "A": "yaw uncontrollably.",
      "B": "pitch nose up.",
      "C": "pitch nose down."
    },
    "ans": "B"
  },
  {
    "id": "Q472",
    "num": 472,
    "q": "Lift on a delta wing aircraft",
    "opts": {
      "A": "increases with an increased angle of incidence (angle of attack).",
      "B": "decreases with an increase in angle of incidence (angle of attack).",
      "C": "remains unchanged with a change in angle of incidence (angle of attack)."
    },
    "ans": "A"
  },
  {
    "id": "Q473",
    "num": 473,
    "q": "On a straight wing aircraft, stall commences at the",
    "opts": {
      "A": "root on a high thickness ratio wing.",
      "B": "tip on a high thickness ratio wing.",
      "C": "tip on a low thickness ratio wing."
    },
    "ans": "A"
  },
  {
    "id": "Q474",
    "num": 474,
    "q": "On a high wing aircraft in a turn",
    "opts": {
      "A": "the up-going wing loses lift causing a de-stabilizing eﬀect.",
      "B": "the down-going wing gains lift causing a stabilizing eﬀect.",
      "C": "the down-going wing loses lift causing a de-stabilizing eﬀect."
    },
    "ans": "B"
  },
  {
    "id": "Q475",
    "num": 475,
    "q": "For the same angle of attack, the lift on a delta wing",
    "opts": {
      "A": "is greater than the lift on a high aspect ratio wing.",
      "B": "is lower than the lift on a high aspect ratio wing.",
      "C": "is the same as the lift on a high aspect ratio wing."
    },
    "ans": "B"
  },
  {
    "id": "Q476",
    "num": 476,
    "q": "During a turn, the stalling angle",
    "opts": {
      "A": "increases with bank angle.",
      "B": "decreases noticeably.",
      "C": "remains the same."
    },
    "ans": "C"
  },
  {
    "id": "Q477",
    "num": 477,
    "q": "The C of G moves in flight. The most likely cause of this is",
    "opts": {
      "A": "movement of passengers in the cabin.",
      "B": "movement of the centre of pressure.",
      "C": "consumption of fuel and oils."
    },
    "ans": "C"
  },
  {
    "id": "Q478",
    "num": 478,
    "q": "The three axis of an aircraft act through the",
    "opts": {
      "A": "C of G.",
      "B": "C of P.",
      "C": "stagnation point."
    },
    "ans": "A"
  },
  {
    "id": "Q479",
    "num": 479,
    "q": "When the weight of an aircraft increases, the minimum drag speed",
    "opts": {
      "A": "decreases.",
      "B": "increases.",
      "C": "is unaﬀected."
    },
    "ans": "B"
  },
  {
    "id": "Q480",
    "num": 480,
    "q": "An aircraft will have",
    "opts": {
      "A": "less gliding distance with a higher payload.",
      "B": "more gliding distance with a higher payload.",
      "C": "the same gliding distance if it has more payload."
    },
    "ans": "C"
  },
  {
    "id": "Q481",
    "num": 481,
    "q": "When an aircraft experiences induced drag",
    "opts": {
      "A": "air flows under the wing spanwise towards the tip and on top of the wing spanwise towards the root.",
      "B": "air flows under the wing spanwise towards the root and over the top spanwise towards the tip.",
      "C": "neither of the above since induced drag is not caused by spanwise flow patterns."
    },
    "ans": "A"
  },
  {
    "id": "Q482",
    "num": 482,
    "q": "What happens to load factor as you decrease turn radius at a constant airspeed?",
    "opts": {
      "A": "It increases.",
      "B": "It decreases.",
      "C": "It stays constant."
    },
    "ans": "A"
  },
  {
    "id": "Q483",
    "num": 483,
    "q": "If you steepen the angle of a banked turn without increasing airspeed or angle of attack, what will the aircraft do?",
    "opts": {
      "A": "It will maintain altitude and continue the turn.",
      "B": "It will sideslip with attendant loss of height.",
      "C": "It will stall immediately and enter a spin."
    },
    "ans": "B"
  },
  {
    "id": "Q484",
    "num": 484,
    "q": "An aircraft wing tends to stall first at",
    "opts": {
      "A": "the tip, because washout raises the tip incidence.",
      "B": "the tip, because the tip section is much thinner there.",
      "C": "the root, because washout lowers the tip incidence."
    },
    "ans": "C"
  },
  {
    "id": "Q485",
    "num": 485,
    "q": "To stop aircraft decreasing in height during a sideslip, the pilot can",
    "opts": {
      "A": "advance the throttle.",
      "B": "pull back on the stick.",
      "C": "apply opposite rudder."
    },
    "ans": "A"
  },
  {
    "id": "Q486",
    "num": 486,
    "q": "What control surface movements will make an aircraft fitted with ruddervators yaw to the left?",
    "opts": {
      "A": "Left ruddervator lowered, right ruddervator raised.",
      "B": "Right ruddervator lowered, left ruddervator raised.",
      "C": "Both ruddervators move upward together."
    },
    "ans": "A"
  },
  {
    "id": "Q487",
    "num": 487,
    "q": "When a leading edge slat opens, there is a gap between the slat and the wing. This is",
    "opts": {
      "A": "to provide clearance for the slat to retract back fully into the wing leading edge.",
      "B": "to allow air through to re-energize the boundary layer on top of the wing.",
      "C": "to maintain the overall planform area of the wing at the same value as when retracted."
    },
    "ans": "B"
  },
  {
    "id": "Q488",
    "num": 488,
    "q": "If the wing tips stall before the root on a swept wing aircraft, the aircraft will",
    "opts": {
      "A": "yaw uncontrollably.",
      "B": "pitch nose up.",
      "C": "pitch nose down."
    },
    "ans": "B"
  },
  {
    "id": "Q489",
    "num": 489,
    "q": "The thrust-drag couple overcomes the lift-weight couple. What direction of force is required to be produced by the tail of the aircraft to maintain straight and level flight?",
    "opts": {
      "A": "Upwards.",
      "B": "Downwards.",
      "C": "Sideways."
    },
    "ans": "A"
  },
  {
    "id": "Q490",
    "num": 490,
    "q": "Ignoring any small fin oﬀset, the vertical fin of a single engined aircraft is",
    "opts": {
      "A": "parallel with both the longitudinal axis and vertical axis.",
      "B": "parallel with the longitudinal axis but not the vertical axis.",
      "C": "parallel with the vertical axis but not the longitudinal axis."
    },
    "ans": "A"
  },
  {
    "id": "Q491",
    "num": 491,
    "q": "Aircraft flying in the transonic range most often utilize",
    "opts": {
      "A": "sweptback wings.",
      "B": "advanced supercritical airfoil sections.",
      "C": "high mounted wings."
    },
    "ans": "A"
  },
  {
    "id": "Q492",
    "num": 492,
    "q": "Which type of flap changes the area of the wing?",
    "opts": {
      "A": "Fowler.",
      "B": "Split.",
      "C": "Slotted."
    },
    "ans": "A"
  },
  {
    "id": "Q493",
    "num": 493,
    "q": "Forward swept wings tend to stall at the root first so the aircraft retains lateral control, so why are they never used on passenger aircraft?",
    "opts": {
      "A": "Because at high loads the wing tips wash in, causing the eﬀective angle of incidence to increase and concentrate excessive bending forces at the root.",
      "B": "Because at high loads the wing tips wash out, reducing the eﬀective angle of incidence at the tips and causing uncontrollable pitch-down moments.",
      "C": "Because at high loads their angle of incidence increases and the loads imposed on the wing can increase until they destroy it."
    },
    "ans": "C"
  },
  {
    "id": "Q494",
    "num": 494,
    "q": "An aircraft, which is longitudinally stable, will tend to return to level flight after a movement about which axis?",
    "opts": {
      "A": "Pitch.",
      "B": "Roll.",
      "C": "Yaw."
    },
    "ans": "A"
  },
  {
    "id": "Q495",
    "num": 495,
    "q": "Vortex generators on the wing are most eﬀective at",
    "opts": {
      "A": "high forward airspeeds in cruise.",
      "B": "low speed during ground taxi.",
      "C": "high angles of attack."
    },
    "ans": "C"
  },
  {
    "id": "Q496",
    "num": 496,
    "q": "Lateral control of an aircraft at high angle of attack can be maximized by using",
    "opts": {
      "A": "boundary layer fences.",
      "B": "vortex generators.",
      "C": "leading edge slots."
    },
    "ans": "B"
  },
  {
    "id": "Q497",
    "num": 497,
    "q": "Stall strips are always",
    "opts": {
      "A": "constructed from metallic alloy materials.",
      "B": "on the leading edge of a wing.",
      "C": "fitted forward of the ailerons on the inboard section."
    },
    "ans": "B"
  },
  {
    "id": "Q498",
    "num": 498,
    "q": "Due to the interference of the airflow on a high wing aircraft between the fuselage and the wings, the lateral stability of the aircraft in a gusty wind situation will cause",
    "opts": {
      "A": "the upper wing to increase its lift.",
      "B": "the upper wing to decrease its lift.",
      "C": "the lower wing to decrease its lift."
    },
    "ans": "B"
  },
  {
    "id": "Q499",
    "num": 499,
    "q": "An aircraft banks into a turn. No change is made to the airspeed or angle of attack. What will happen?",
    "opts": {
      "A": "The aircraft enters a side slip and begins to lose altitude.",
      "B": "The aircraft turns level with no loss of height.",
      "C": "The aircraft yaws and loses directional control."
    },
    "ans": "A"
  },
  {
    "id": "Q500",
    "num": 500,
    "q": "On a high winged aircraft, what eﬀect will the fuselage have on the up-going wing?",
    "opts": {
      "A": "The up-going wing will have a decrease in angle of attack and therefore a decrease in lift.",
      "B": "The down-going will have a decrease in angle of attack and therefore a decrease in lift.",
      "C": "The up-going wing will have an increase in angle of attack and therefore a decrease in lift."
    },
    "ans": "A"
  },
  {
    "id": "Q501",
    "num": 501,
    "q": "The angle of attack which gives the best L/D ratio",
    "opts": {
      "A": "decreases when density decreases.",
      "B": "in unaﬀected by density changes.",
      "C": "increases when density decreases."
    },
    "ans": "B"
  },
  {
    "id": "Q502",
    "num": 502,
    "q": "True stalling speed of an aircraft increases with altitude",
    "opts": {
      "A": "because lower temperature causes compressibility eﬀects.",
      "B": "because air density is reduced.",
      "C": "because increased humidity raises overall drag."
    },
    "ans": "B"
  },
  {
    "id": "Q503",
    "num": 503,
    "q": "The \"wing setting angle\" is commonly known as",
    "opts": {
      "A": "angle of incidence.",
      "B": "angle of attack.",
      "C": "angle of dihedral."
    },
    "ans": "A"
  },
  {
    "id": "Q504",
    "num": 504,
    "q": "On a very humid day, an aircraft taking oﬀ would require",
    "opts": {
      "A": "a shorter take oﬀ distance.",
      "B": "a longer take oﬀ run.",
      "C": "humidity has no measurable eﬀect on take oﬀ run length."
    },
    "ans": "B"
  },
  {
    "id": "Q505",
    "num": 505,
    "q": "An aircraft is flying at 350 MPH, into a head wind of 75 MPH, what will its ground speed be?",
    "opts": {
      "A": "175 mph.",
      "B": "275 mph.",
      "C": "200 mph."
    },
    "ans": "B"
  },
  {
    "id": "Q506",
    "num": 506,
    "q": "Which of the four forces act on an aircraft?",
    "opts": {
      "A": "Lift, weight, thrust and drag.",
      "B": "Weight, gravity, thrust and drag.",
      "C": "Lift, weight, gravity and drag."
    },
    "ans": "A"
  },
  {
    "id": "Q507",
    "num": 507,
    "q": "Correcting for a disturbance which has caused a rolling motion about the longitudinal axis would re-establish which of the following?",
    "opts": {
      "A": "Lateral stability.",
      "B": "Directional stability.",
      "C": "Longitudinal stability."
    },
    "ans": "A"
  },
  {
    "id": "Q508",
    "num": 508,
    "q": "To achieve the maximum distance in a glide, the recommended air speed is",
    "opts": {
      "A": "as close to the stalling speed as practical.",
      "B": "as high as possible without exceeding VNE.",
      "C": "the speed where the L/D ratio is maximum."
    },
    "ans": "C"
  },
  {
    "id": "Q509",
    "num": 509,
    "q": "Porpoising is an oscillatory motion in the",
    "opts": {
      "A": "pitch plane.",
      "B": "roll plane.",
      "C": "yaw plane."
    },
    "ans": "A"
  },
  {
    "id": "Q510",
    "num": 510,
    "q": "Due to the interference eﬀects of the fuselage, when a high wing aeroplane sideslips",
    "opts": {
      "A": "the accompanying rolling due to keel surface area produces a destabilizing eﬀect.",
      "B": "the accompanying lift changes on the wings produces a stabilizing eﬀect.",
      "C": "the accompanying rolling moment due to the fin is destabilizing."
    },
    "ans": "B"
  },
  {
    "id": "Q511",
    "num": 511,
    "q": "The power required in a horizontal turn",
    "opts": {
      "A": "is greater than that for level flight at the same airspeed.",
      "B": "must be the same as that for level flight at the same airspeed.",
      "C": "is less than that for level flight at the same airspeed."
    },
    "ans": "A"
  },
  {
    "id": "Q512",
    "num": 512,
    "q": "A wing mounted stall sensing device is located",
    "opts": {
      "A": "usually on the under surface.",
      "B": "always at the wing tip.",
      "C": "always on the top surface."
    },
    "ans": "A"
  },
  {
    "id": "Q513",
    "num": 513,
    "q": "For an aircraft in a glide",
    "opts": {
      "A": "thrust, drag, lift and weight act on the aircraft.",
      "B": "weight, lift and drag act on the aircraft.",
      "C": "weight and drag only act on the aircraft."
    },
    "ans": "B"
  },
  {
    "id": "Q514",
    "num": 514,
    "q": "If an aircraft in level flight loses engine power it will",
    "opts": {
      "A": "pitch nose up.",
      "B": "pitch nose down.",
      "C": "maintain pitch until drag builds up."
    },
    "ans": "B"
  },
  {
    "id": "Q515",
    "num": 515,
    "q": "The lift /drag ratio at stall",
    "opts": {
      "A": "increases.",
      "B": "decreases.",
      "C": "remains unchanged."
    },
    "ans": "B"
  },
  {
    "id": "Q516",
    "num": 516,
    "q": "On a straight unswept wing, stall occurs at",
    "opts": {
      "A": "the thick portion at the wing root.",
      "B": "the thick portion at the wing tip.",
      "C": "the thin portion at the wing tip."
    },
    "ans": "A"
  },
  {
    "id": "Q517",
    "num": 517,
    "q": "During a climb from a dive",
    "opts": {
      "A": "the thrust required is greater than required for level flight.",
      "B": "the thrust required is lower than for level flight.",
      "C": "the thrust required is the same as for level flight."
    },
    "ans": "B"
  },
  {
    "id": "Q518",
    "num": 518,
    "q": "When power is oﬀ, the aircraft will pitch",
    "opts": {
      "A": "nose down.",
      "B": "nose up.",
      "C": "trim level."
    },
    "ans": "A"
  },
  {
    "id": "Q519",
    "num": 519,
    "q": "Angle of attack on a down going wing in a roll",
    "opts": {
      "A": "increases.",
      "B": "decreases.",
      "C": "unaﬀected."
    },
    "ans": "A"
  },
  {
    "id": "Q520",
    "num": 520,
    "q": "As the angle of attack of a wing is increased in level flight",
    "opts": {
      "A": "the C of G moves aft and C of P forward.",
      "B": "the Cof P and transition point move forward.",
      "C": "the C of P advances and stagnation point moves aft."
    },
    "ans": "B"
  },
  {
    "id": "Q521",
    "num": 521,
    "q": "If the angle of attack is increased the Centre of Pressure will",
    "opts": {
      "A": "move forward.",
      "B": "move rearward.",
      "C": "remain stationary."
    },
    "ans": "A"
  },
  {
    "id": "Q522",
    "num": 522,
    "q": "A high aspect ratio wing has a",
    "opts": {
      "A": "increased induced drag.",
      "B": "decreased induced drag.",
      "C": "decreased skin friction."
    },
    "ans": "B"
  },
  {
    "id": "Q523",
    "num": 523,
    "q": "On an aircraft in an unpowered steady speed descent",
    "opts": {
      "A": "the total lift force equals the aircraft weight component.",
      "B": "the weight is balanced entirely by the drag component alone.",
      "C": "the weight equals the resultant of the lift and drag."
    },
    "ans": "C"
  },
  {
    "id": "Q524",
    "num": 524,
    "q": "When an aircraft rolls to enter a turn and power is not increased",
    "opts": {
      "A": "the vertical component of lift remains equal to the weight.",
      "B": "the vertical component of lift is greater than the weight.",
      "C": "the vertical component of lift is less than the weight."
    },
    "ans": "C"
  },
  {
    "id": "Q525",
    "num": 525,
    "q": "When an aircraft with a C of G forward of the C of P rolls, the nose of the aircraft will",
    "opts": {
      "A": "stay level.",
      "B": "rise.",
      "C": "drop."
    },
    "ans": "C"
  },
  {
    "id": "Q526",
    "num": 526,
    "q": "In a bank, the weight is",
    "opts": {
      "A": "increased.",
      "B": "decreased.",
      "C": "unchanged."
    },
    "ans": "C"
  },
  {
    "id": "Q527",
    "num": 527,
    "q": "L/D ratio is",
    "opts": {
      "A": "greater at supersonic cruise speeds.",
      "B": "higher at sub sonic speed.",
      "C": "unchanged across all flight regimes."
    },
    "ans": "B"
  },
  {
    "id": "Q528",
    "num": 528,
    "q": "The power required at low altitude for a given IAS is",
    "opts": {
      "A": "unchanged with altitude.",
      "B": "higher.",
      "C": "lower."
    },
    "ans": "C"
  },
  {
    "id": "Q529",
    "num": 529,
    "q": "If the stall speed is 75 knots what is the same stall speed in mph",
    "opts": {
      "A": "equals 75 x 0.87.",
      "B": "75 / 0.87.",
      "C": "equals 75 / 0.87 corrected for relative density."
    },
    "ans": "B"
  },
  {
    "id": "Q530",
    "num": 530,
    "q": "An untapered wing will",
    "opts": {
      "A": "produce no yaw eﬀect during banking.",
      "B": "show no change in induced drag when banked.",
      "C": "stall at the root first."
    },
    "ans": "C"
  },
  {
    "id": "Q531",
    "num": 531,
    "q": "The lift drag ratio is",
    "opts": {
      "A": "greater at transonic mach numbers only.",
      "B": "higher at sub sonic mach numbers.",
      "C": "constant across all speed ranges."
    },
    "ans": "B"
  },
  {
    "id": "Q532",
    "num": 532,
    "q": "The force opposing thrust is",
    "opts": {
      "A": "drag.",
      "B": "lift.",
      "C": "Weight."
    },
    "ans": "A"
  },
  {
    "id": "Q533",
    "num": 533,
    "q": "Movement of an aircraft about its lateral axis",
    "opts": {
      "A": "is pitching.",
      "B": "is rolling.",
      "C": "is yawing."
    },
    "ans": "A"
  },
  {
    "id": "Q534",
    "num": 534,
    "q": "Which of the following act in opposition to forward movement?",
    "opts": {
      "A": "Lift.",
      "B": "Gravity.",
      "C": "Drag."
    },
    "ans": "C"
  },
  {
    "id": "Q535",
    "num": 535,
    "q": "Directional control is provided by",
    "opts": {
      "A": "horizontal stabilizer.",
      "B": "rudder.",
      "C": "elevator."
    },
    "ans": "B"
  },
  {
    "id": "Q536",
    "num": 536,
    "q": "About which axis of the aircraft does a rolling motion take place?",
    "opts": {
      "A": "Normal axis.",
      "B": "Longitudinal axis.",
      "C": "Lateral axis."
    },
    "ans": "B"
  },
  {
    "id": "Q537",
    "num": 537,
    "q": "Which motion happens about the lateral axis?",
    "opts": {
      "A": "Pitching.",
      "B": "Yawing.",
      "C": "Rolling."
    },
    "ans": "A"
  },
  {
    "id": "Q538",
    "num": 538,
    "q": "Which of the following describes the \"Empennage\"?",
    "opts": {
      "A": "Nose section of an aircraft, including the cockpit, radome and forward avionics bay.",
      "B": "Tail section of the aircraft, including fin, rudder, tail plane and elevators.",
      "C": "The wings, including the ailerons, flaps and leading edge devices on each side."
    },
    "ans": "B"
  },
  {
    "id": "Q539",
    "num": 539,
    "q": "When an aircraft is in straight and level unaccelerated flight, which of the following is correct?",
    "opts": {
      "A": "Lift and weight are equal, and thrust and drag are equal.",
      "B": "Lift exceeds weight, and thrust exceeds drag.",
      "C": "Lift is greater than weight, while thrust is less than drag."
    },
    "ans": "A"
  },
  {
    "id": "Q540",
    "num": 540,
    "q": "What is the horizontal movement of the nose of the aircraft called?",
    "opts": {
      "A": "Rolling movement.",
      "B": "Pitching movement.",
      "C": "Yawing movement."
    },
    "ans": "C"
  },
  {
    "id": "Q541",
    "num": 541,
    "q": "When an aircraft is banked, the horizontal component of the lift",
    "opts": {
      "A": "will tend to make the aircraft follow a circular path.",
      "B": "will oppose the tendency of the aircraft to follow a curved path.",
      "C": "will oppose the weight, requiring additional total lift during the turn."
    },
    "ans": "A"
  },
  {
    "id": "Q542",
    "num": 542,
    "q": "Under the ICAO \"Q\" code there are which three settings?",
    "opts": {
      "A": "QFE, QNH, QNE.",
      "B": "QEF, QNH, QEN.",
      "C": "QE, QN, QQE."
    },
    "ans": "A"
  },
  {
    "id": "Q543",
    "num": 543,
    "q": "With increasing altitude the angle at which a wing will stall",
    "opts": {
      "A": "remains the same.",
      "B": "reduces with altitude.",
      "C": "increases with altitude."
    },
    "ans": "A"
  },
  {
    "id": "Q544",
    "num": 544,
    "q": "The thrust-drag couple overcomes the lift-weight couple. What force must the tail of the aircraft exert to maintain the aircraft in a level attitude?",
    "opts": {
      "A": "Down.",
      "B": "Up.",
      "C": "Sideways."
    },
    "ans": "B"
  },
  {
    "id": "Q545",
    "num": 545,
    "q": "Which atmospheric conditions will cause the true landing speed of an aircraft to be the greatest?",
    "opts": {
      "A": "Low temperature with low humidity.",
      "B": "High temperature with low humidity.",
      "C": "High temperature with high humidity."
    },
    "ans": "C"
  },
  {
    "id": "Q546",
    "num": 546,
    "q": "If all, or a significant part of a stall strip is missing on an aeroplane wing, a likely result will be",
    "opts": {
      "A": "increased lift on the opposite wing in the area of installation at high angles of attack.",
      "B": "asymmetrical aileron response at low angles of attack.",
      "C": "asymmetrical aileron control at or near stall angles of attack."
    },
    "ans": "C"
  },
  {
    "id": "Q547",
    "num": 547,
    "q": "Deployment of flaps will result in",
    "opts": {
      "A": "a decrease in stall angle.",
      "B": "an increase in stall angle.",
      "C": "a decrease in angle of attack."
    },
    "ans": "A"
  },
  {
    "id": "Q548",
    "num": 548,
    "q": "Krueger Flaps are normally fitted to",
    "opts": {
      "A": "the trailing edge of the wings.",
      "B": "the tips of the wings.",
      "C": "the leading edge of the wings."
    },
    "ans": "C"
  },
  {
    "id": "Q549",
    "num": 549,
    "q": "A wing with a very high aspect ratio (in comparison with a low aspect ratio wing) will have",
    "opts": {
      "A": "a low stall speed.",
      "B": "a high stall speed.",
      "C": "reduced lateral control at low airspeeds."
    },
    "ans": "A"
  },
  {
    "id": "Q550",
    "num": 550,
    "q": "After an aircraft has been disturbed from its straight and level flight, it returns to its original attitude with a small amount of decreasing oscillation. The aircraft is",
    "opts": {
      "A": "statically stable but dynamically unstable.",
      "B": "statically unstable but dynamically stable.",
      "C": "statically stable and dynamically stable."
    },
    "ans": "C"
  },
  {
    "id": "Q551",
    "num": 551,
    "q": "An increase in the speed at which an aerofoil passes through the air increases lift because",
    "opts": {
      "A": "the increased speed of the airflow creates a greater pressure diﬀerential between the upper and lower surfaces..",
      "B": "the increased speed of the airflow creates a smaller pressure diﬀerential between the upper and lower surfaces.",
      "C": "the increased velocity of the relative wind increases the eﬀective angle of attack."
    },
    "ans": "A"
  },
  {
    "id": "Q552",
    "num": 552,
    "q": "The Lift/Drag ratio of a wing at the stalling angle is",
    "opts": {
      "A": "of a negative value.",
      "B": "low.",
      "C": "high."
    },
    "ans": "B"
  },
  {
    "id": "Q553",
    "num": 553,
    "q": "An aircraft flying in \"ground eﬀect\" will produce",
    "opts": {
      "A": "more lift than a similar aircraft outside of ground eﬀect.",
      "B": "less lift than a similar aircraft outside of ground eﬀect.",
      "C": "the same lift as a similar aircraft outside of ground eﬀect."
    },
    "ans": "A"
  },
  {
    "id": "Q554",
    "num": 554,
    "q": "When maintaining level flight an increase in speed will",
    "opts": {
      "A": "cause the C of P to move aft.",
      "B": "cause the C of P to shift forward.",
      "C": "have no eﬀect on C of P position."
    },
    "ans": "A"
  },
  {
    "id": "Q555",
    "num": 555,
    "q": "Bernoulli`s equation shows that",
    "opts": {
      "A": "at constant velocity the kinetic energy of the air will change with a change in height.",
      "B": "with a change in speed at constant height both kinetic and potential energy will change.",
      "C": "with a change in velocity at constant height the static pressure will change."
    },
    "ans": "C"
  },
  {
    "id": "Q556",
    "num": 556,
    "q": "The maximum lift/drag ratio of a wing occurs",
    "opts": {
      "A": "at the angle of attack producing maximum total lift.",
      "B": "during the take oﬀ ground roll.",
      "C": "at an angle below which the wing develops max lift."
    },
    "ans": "C"
  },
  {
    "id": "Q557",
    "num": 557,
    "q": "A stalled aerofoil has a lift/drag ratio",
    "opts": {
      "A": "greater than the lift/drag ratio prior to the stall.",
      "B": "exactly zero since no lift is produced at all.",
      "C": "less than the lift/drag ratio prior to stall."
    },
    "ans": "C"
  },
  {
    "id": "Q558",
    "num": 558,
    "q": "At low forward speed",
    "opts": {
      "A": "increased downwash reduces tailplane eﬀectiveness.",
      "B": "increased downwash increases tailplane eﬀectiveness.",
      "C": "the tailplane operates in air undisturbed by the wing."
    },
    "ans": "A"
  },
  {
    "id": "Q559",
    "num": 559,
    "q": "On some modern aircraft a stall warning will automatically",
    "opts": {
      "A": "cause an automatic increase in thrust.",
      "B": "extend the outboard leading-edge slats.",
      "C": "cause a pitch nose down movement."
    },
    "ans": "C"
  },
  {
    "id": "Q560",
    "num": 560,
    "q": "The highest lift/drag ratio is greatest at",
    "opts": {
      "A": "low altitudes only.",
      "B": "the point just before the stalling angle of attack.",
      "C": "the optimum angle of attack."
    },
    "ans": "C"
  },
  {
    "id": "Q561",
    "num": 561,
    "q": "IAS for a stall will",
    "opts": {
      "A": "increase with altitude due to lower air density.",
      "B": "decrease with altitude as air becomes less dense.",
      "C": "roughly remain the same for all altitude."
    },
    "ans": "C"
  },
  {
    "id": "Q562",
    "num": 562,
    "q": "If the radius of a turn is reduced the load factor will",
    "opts": {
      "A": "increase.",
      "B": "decrease.",
      "C": "stay unchanged."
    },
    "ans": "A"
  },
  {
    "id": "Q563",
    "num": 563,
    "q": "A constant rate of climb is determined by",
    "opts": {
      "A": "aircraft gross weight.",
      "B": "prevailing wind speed aloft.",
      "C": "excess engine power."
    },
    "ans": "C"
  },
  {
    "id": "Q564",
    "num": 564,
    "q": "On a high winged aircraft in a banked turn, which of the following are true?",
    "opts": {
      "A": "The down-going wing loses lift producing a stabilizing eﬀect.",
      "B": "The up-going wing loses lift causing a stabilizing eﬀect.",
      "C": "The wing dihedral alone causes a stabilizing eﬀect."
    },
    "ans": "B"
  },
  {
    "id": "Q565",
    "num": 565,
    "q": "If an aircraft true airspeed is halved, its indicated airspeed is reduced by",
    "opts": {
      "A": "half.",
      "B": "a quarter.",
      "C": "a third."
    },
    "ans": "A"
  },
  {
    "id": "Q566",
    "num": 566,
    "q": "When a slat is retracted it moves",
    "opts": {
      "A": "towards the upper leading edge of the wing.",
      "B": "towards the lower leading edge of the wing.",
      "C": "towards the centre of the wing leading edge."
    },
    "ans": "A"
  },
  {
    "id": "Q567",
    "num": 567,
    "q": "In a turn the up-going wing causes a",
    "opts": {
      "A": "de-stabilizing eﬀect due to increased AoA.",
      "B": "de-stabilizing eﬀect due to decreased AoA.",
      "C": "stabilizing eﬀect due to decreased AoA."
    },
    "ans": "C"
  },
  {
    "id": "Q568",
    "num": 568,
    "q": "The stagnation pressure consists of",
    "opts": {
      "A": "dynamic and static air pressure.",
      "B": "static air pressure acting alone.",
      "C": "dynamic air pressure acting alone."
    },
    "ans": "A"
  },
  {
    "id": "Q569",
    "num": 569,
    "q": "An aircraft entering a level turn will require more lift",
    "opts": {
      "A": "only if airspeed increases.",
      "B": "only at high angles of attack.",
      "C": "in all cases."
    },
    "ans": "C"
  },
  {
    "id": "Q570",
    "num": 570,
    "q": "Pulling the control column and rotating to the left causes",
    "opts": {
      "A": "elevator down, left aileron down.",
      "B": "elevator up, left aileron up.",
      "C": "elevator down, left aileron up."
    },
    "ans": "B"
  },
  {
    "id": "Q571",
    "num": 571,
    "q": "If the aircraft is slipping in a turn",
    "opts": {
      "A": "the bank angle is too great.",
      "B": "the bank angle is too small.",
      "C": "the nose of the aircraft is positioned too low."
    },
    "ans": "A"
  },
  {
    "id": "Q572",
    "num": 572,
    "q": "In normal flight conditions, an increase in aircraft speed",
    "opts": {
      "A": "causes the nose of the aircraft to drop.",
      "B": "causes the nose of the aircraft to lift.",
      "C": "the nose remains in the same position."
    },
    "ans": "B"
  },
  {
    "id": "Q573",
    "num": 573,
    "q": "An aircraft sideslips. What helps to restore the aircraft?",
    "opts": {
      "A": "The fin gives a rolling movement that banks the aircraft further into the sideslip direction",
      "B": "Dihedral rolls the wings level and the fin produces a yawing moment that reduces the sideslip",
      "C": "The tailplane provides the primary restoring force by generating a diﬀerential pitching moment during sideslip"
    },
    "ans": "B"
  },
  {
    "id": "Q574",
    "num": 574,
    "q": "For an aircraft climbing at a constant IAS the Mach number will",
    "opts": {
      "A": "increase.",
      "B": "decrease.",
      "C": "remain constant."
    },
    "ans": "A"
  },
  {
    "id": "Q575",
    "num": 575,
    "q": "With the flaps lowered, the stalling speed will",
    "opts": {
      "A": "increase.",
      "B": "decrease.",
      "C": "not change."
    },
    "ans": "B"
  },
  {
    "id": "Q576",
    "num": 576,
    "q": "When flying close to the stall speed a pilot applies left rudder the aircraft will",
    "opts": {
      "A": "pitch nose up sharply.",
      "B": "roll to the left side.",
      "C": "stall the left wing."
    },
    "ans": "C"
  },
  {
    "id": "Q577",
    "num": 577,
    "q": "When an aircraft is in a bank, the upper wing produces more drag. To compensate",
    "opts": {
      "A": "the rudder is operated.",
      "B": "the ailerons are deflected further.",
      "C": "the angle of attack is increased."
    },
    "ans": "A"
  },
  {
    "id": "Q578",
    "num": 578,
    "q": "The International Standard Atmosphere (ISA) defines:",
    "opts": {
      "A": "Only the sea level temperature value of 15 degrees Celsius, with no reference to pressure or density variations",
      "B": "The actual weather conditions observed at any given location and altitude at a particular time of day",
      "C": "Standard values of temperature, pressure and density at sea level and their variation with altitude, used as a reference for aircraft performance"
    },
    "ans": "C"
  },
  {
    "id": "Q579",
    "num": 579,
    "q": "ISA sea-level temperature is:",
    "opts": {
      "A": "25°C (77°F / 298.15 K)",
      "B": "0°C (32°F / 273.15 K)",
      "C": "15°C (59°F / 288.15 K)"
    },
    "ans": "C"
  },
  {
    "id": "Q580",
    "num": 580,
    "q": "ISA sea-level pressure is:",
    "opts": {
      "A": "1013.25 hPa (29.92 in Hg / 14.696 psi / 760 mmHg)",
      "B": "1050 hPa, which corresponds to a high-pressure weather system typically found over continental regions",
      "C": "1000 hPa, a rounded value sometimes used for simplified calculations but not the ISA standard"
    },
    "ans": "A"
  },
  {
    "id": "Q581",
    "num": 581,
    "q": "ISA sea-level density is:",
    "opts": {
      "A": "1.0 kg/m³",
      "B": "1.225 kg/m³",
      "C": "2.0 kg/m³"
    },
    "ans": "B"
  },
  {
    "id": "Q582",
    "num": 582,
    "q": "In the ISA, the temperature lapse rate in the troposphere is:",
    "opts": {
      "A": "Approximately 0.5 degrees Celsius per 1,000 ft, giving a much slower temperature decrease with altitude than commonly assumed",
      "B": "1.98°C per 1,000 ft (approximately 2°C per 1,000 ft or 6.5°C per 1,000 m)",
      "C": "Approximately 3 degrees Celsius per 1,000 ft, resulting in a faster temperature decrease than the actual standard rate"
    },
    "ans": "B"
  },
  {
    "id": "Q583",
    "num": 583,
    "q": "The tropopause in the ISA occurs at:",
    "opts": {
      "A": "36,089 ft (11,000 m) where the temperature stops decreasing and remains constant at −56.5°C",
      "B": "20,000 ft, which is approximately the midpoint of the troposphere where temperature begins to stabilise",
      "C": "50,000 ft, placing the tropopause well into the stratosphere where ozone heating eﬀects dominate"
    },
    "ans": "A"
  },
  {
    "id": "Q584",
    "num": 584,
    "q": "Above the tropopause (in the lower stratosphere), ISA temperature:",
    "opts": {
      "A": "Remains constant at −56.5°C (216.65 K) up to approximately 65,000 ft",
      "B": "Continues to decrease at approximately 2°C per 1,000 ft throughout the stratosphere",
      "C": "Increases rapidly at approximately 3°C per 1,000 ft due to ozone absorption of ultraviolet radiation"
    },
    "ans": "A"
  },
  {
    "id": "Q585",
    "num": 585,
    "q": "The troposphere is:",
    "opts": {
      "A": "The lowest 5,000 ft of the atmosphere where temperature remains constant and no significant weather develops",
      "B": "The lowest layer of the atmosphere extending from the surface to approximately 36,000 ft, where most weather occurs",
      "C": "The atmospheric layer situated above the stratosphere, characterised by rising temperatures due to UV absorption"
    },
    "ans": "B"
  },
  {
    "id": "Q586",
    "num": 586,
    "q": "The stratosphere extends:",
    "opts": {
      "A": "From 100,000 ft upward to the edge of space at approximately 328,000 ft",
      "B": "From the tropopause (approximately 36,000 ft) upward to about 164,000 ft (50 km)",
      "C": "From sea level to approximately 10,000 ft in the lowest atmospheric layer"
    },
    "ans": "B"
  },
  {
    "id": "Q587",
    "num": 587,
    "q": "Atmospheric pressure decreases with altitude because:",
    "opts": {
      "A": "Gravity pulls air downward more strongly as altitude increases",
      "B": "Temperature always decreases at a constant rate regardless of the atmospheric layer",
      "C": "There is less weight of air above as altitude increases"
    },
    "ans": "C"
  },
  {
    "id": "Q588",
    "num": 588,
    "q": "The relationship between pressure and altitude:",
    "opts": {
      "A": "Pressure decreases approximately 1 hPa per 30 ft (or 1 in Hg per 1,000 ft) near sea level, but the rate decreases at higher altitudes",
      "B": "Pressure decreases at a perfectly linear and constant rate at all altitudes, losing approximately 1 hPa per 30 ft from sea level to the stratopause",
      "C": "Pressure increases with altitude because the expanding atmosphere at higher levels contains more widely spaced molecules exerting greater kinetic force"
    },
    "ans": "A"
  },
  {
    "id": "Q589",
    "num": 589,
    "q": "Air density decreases with altitude because:",
    "opts": {
      "A": "Both pressure and temperature increase with altitude, and higher pressure forces air molecules further apart reducing eﬀective density",
      "B": "There is significantly more water vapour present at higher altitudes which displaces heavier nitrogen and oxygen molecules",
      "C": "Both pressure and temperature decrease with altitude, and lower pressure means fewer air molecules per unit volume"
    },
    "ans": "C"
  },
  {
    "id": "Q590",
    "num": 590,
    "q": "The eﬀect of decreasing air density on aircraft performance:",
    "opts": {
      "A": "Increases the lift generated for a given airspeed and improves engine power output due to reduced backpressure on the exhaust",
      "B": "Has no measurable eﬀect on overall aircraft performance because modern engines and wing designs fully compensate for density changes at altitude",
      "C": "Reduces lift production for a given airspeed, reduces engine power output and increases the true airspeed for a given indicated airspeed"
    },
    "ans": "C"
  },
  {
    "id": "Q591",
    "num": 591,
    "q": "Temperature aﬀects air density because:",
    "opts": {
      "A": "Temperature has no eﬀect on air density because density depends solely on atmospheric pressure at a given altitude",
      "B": "Warmer air expands and becomes less dense; cooler air contracts and becomes more dense",
      "C": "Warmer air is always denser because heat energy compresses the molecules closer together"
    },
    "ans": "B"
  },
  {
    "id": "Q592",
    "num": 592,
    "q": "On a hot day compared to ISA conditions:",
    "opts": {
      "A": "Air density is lower, reducing lift and engine performance — longer takeoﬀ runs are required",
      "B": "There is no measurable eﬀect on aircraft performance or lift generation on hot days",
      "C": "Air density is higher due to thermal expansion, improving engine output and shortening the takeoﬀ run"
    },
    "ans": "A"
  },
  {
    "id": "Q593",
    "num": 593,
    "q": "On a cold day compared to ISA conditions:",
    "opts": {
      "A": "Air density is higher than ISA, potentially improving lift and engine performance",
      "B": "Temperature has no measurable eﬀect on aircraft performance or air density values",
      "C": "Air density is lower than ISA, reducing engine thrust output"
    },
    "ans": "A"
  },
  {
    "id": "Q594",
    "num": 594,
    "q": "Humidity aﬀects air density because:",
    "opts": {
      "A": "Humidity has no measurable eﬀect on air density at the temperatures and pressures found in normal aviation operations",
      "B": "Humid air is denser than dry air because water molecules are heavier than the nitrogen and oxygen they displace",
      "C": "Water vapour is less dense than dry air — humid air is less dense than dry air at the same temperature and pressure"
    },
    "ans": "C"
  },
  {
    "id": "Q595",
    "num": 595,
    "q": "Pressure altitude is:",
    "opts": {
      "A": "The altitude indicated when the altimeter is set to 29.92 in Hg (1013.25 hPa), representing altitude in the standard atmosphere",
      "B": "The height measured above the runway threshold elevation, used primarily during the approach and landing phases",
      "C": "The actual geometric altitude above mean sea level, corrected for both temperature and pressure deviations from standard"
    },
    "ans": "A"
  },
  {
    "id": "Q596",
    "num": 596,
    "q": "Density altitude is:",
    "opts": {
      "A": "The same as indicated altitude because both readings are derived from the same pitot-static instruments and require no temperature correction factor",
      "B": "Pressure altitude corrected for non-standard temperature — it represents the altitude in the ISA that has the same air density as the current conditions",
      "C": "Only relevant above 10,000 ft because the temperature variation below that altitude is negligible and has no meaningful eﬀect on air density values"
    },
    "ans": "B"
  },
  {
    "id": "Q597",
    "num": 597,
    "q": "High density altitude conditions:",
    "opts": {
      "A": "Occur at low temperature, high pressure and low humidity conditions where the increased air density improves overall aircraft performance",
      "B": "Occur with high temperature, low pressure and high humidity — aircraft performance is degraded (longer takeoﬀ, reduced climb rate)",
      "C": "Only occur at physically high airfield elevations above 5,000 ft and cannot be experienced at sea-level airports under any atmospheric conditions"
    },
    "ans": "B"
  },
  {
    "id": "Q598",
    "num": 598,
    "q": "The atmosphere is composed primarily of:",
    "opts": {
      "A": "Mostly carbon dioxide and water vapour, with only small traces of nitrogen and oxygen at higher altitudes",
      "B": "Nitrogen (approximately 78%) and oxygen (approximately 21%), with traces of argon, CO2 and other gases",
      "C": "Approximately 50% oxygen and 50% nitrogen in roughly equal proportions throughout the lower atmosphere"
    },
    "ans": "B"
  },
  {
    "id": "Q599",
    "num": 599,
    "q": "As altitude increases, the proportion of atmospheric gases:",
    "opts": {
      "A": "Remains essentially constant up to about 80 km (the homosphere), but the total number of molecules decreases",
      "B": "Changes significantly — oxygen concentration decreases at a much faster rate than nitrogen with increasing altitude",
      "C": "Reverses in proportion — nitrogen becomes less abundant than oxygen above the tropopause layer boundary"
    },
    "ans": "A"
  },
  {
    "id": "Q600",
    "num": 600,
    "q": "The speed of sound in air:",
    "opts": {
      "A": "Remains at a constant value at all altitudes and temperatures throughout the standard atmosphere model",
      "B": "Is determined only by the ambient static pressure, with no dependence on the air temperature",
      "C": "Depends only on temperature — it increases with increasing temperature (approximately 661 knots at ISA sea level)"
    },
    "ans": "C"
  },
  {
    "id": "Q601",
    "num": 601,
    "q": "At the tropopause (−56.5°C), the speed of sound is approximately:",
    "opts": {
      "A": "573 knots (295 m/s), which is lower than at sea level because the temperature is lower",
      "B": "661 knots, which is actually the speed of sound at ISA sea-level conditions where the temperature is 15°C",
      "C": "500 knots, derived from assuming a linear relationship between altitude and the speed of sound"
    },
    "ans": "A"
  },
  {
    "id": "Q602",
    "num": 602,
    "q": "The ISA is used in aerodynamics primarily to:",
    "opts": {
      "A": "Predict the actual weather conditions an aircraft will encounter at any given flight level or location",
      "B": "Provide a standard reference for comparing aircraft performance, calibrating instruments and defining operating limits",
      "C": "Determine current aviation fuel costs and calculate the economic operating parameters for airlines"
    },
    "ans": "B"
  },
  {
    "id": "Q603",
    "num": 603,
    "q": "QNH is:",
    "opts": {
      "A": "The atmospheric pressure measured at the top of the atmosphere where air density reaches zero and space begins",
      "B": "Is the standard pressure setting of 1013.25 hPa used at all altitudes",
      "C": "The pressure setting that causes the altimeter to indicate altitude above mean sea level at that location"
    },
    "ans": "C"
  },
  {
    "id": "Q604",
    "num": 604,
    "q": "QFE is:",
    "opts": {
      "A": "The pressure setting that causes the altimeter to read zero (height) when on the ground at a specific airfield",
      "B": "The standard sea-level pressure setting of 1013.25 hPa that causes the altimeter to read pressure altitude above mean sea level",
      "C": "The same as QNH since both reference the mean sea level datum for determining altitude in controlled airspace"
    },
    "ans": "A"
  },
  {
    "id": "Q605",
    "num": 605,
    "q": "QNE (standard pressure setting) is:",
    "opts": {
      "A": "1013.25 hPa (29.92 in Hg) — used for flight levels above the transition altitude",
      "B": "The local airfield barometric pressure used for setting the altimeter to read zero on the ground",
      "C": "The current sea-level pressure at the aircraft's position used at all times regardless of altitude"
    },
    "ans": "A"
  },
  {
    "id": "Q606",
    "num": 606,
    "q": "A flight level (e.g., FL350):",
    "opts": {
      "A": "Is the actual measured height above the ground directly beneath the aircraft",
      "B": "Is an altitude based on standard pressure (1013.25 hPa) — FL350 means 35,000 ft pressure altitude",
      "C": "Changes whenever local atmospheric pressure conditions vary from the standard datum"
    },
    "ans": "B"
  },
  {
    "id": "Q607",
    "num": 607,
    "q": "The transition altitude:",
    "opts": {
      "A": "Is always fixed at 18,000 feet above mean sea level in every country and airspace jurisdiction worldwide",
      "B": "Is the altitude above which aircraft set their altimeters to standard pressure (1013.25 hPa) and fly at flight levels",
      "C": "Is the altitude at which the ambient temperature ceases to decrease and becomes constant through the tropopause region"
    },
    "ans": "B"
  },
  {
    "id": "Q608",
    "num": 608,
    "q": "Bernoulli's principle applied to the atmosphere:",
    "opts": {
      "A": "States that in a streamline flow, as air velocity increases, static pressure decreases and vice versa (conservation of energy)",
      "B": "Has no practical application to the atmosphere because air is compressible and does not behave as an ideal fluid",
      "C": "States that static pressure always increases proportionally with air velocity due to the conservation of momentum in a streamline flow"
    },
    "ans": "A"
  },
  {
    "id": "Q609",
    "num": 609,
    "q": "Static pressure in the atmosphere:",
    "opts": {
      "A": "Is the pressure exerted equally in all directions by still (non-moving) air, and it decreases with altitude",
      "B": "Is the dynamic pressure component resulting from air movement only, not the static ambient pressure of still air",
      "C": "Increases steadily with altitude as the column of air above becomes compressed"
    },
    "ans": "A"
  },
  {
    "id": "Q610",
    "num": 610,
    "q": "Dynamic pressure is:",
    "opts": {
      "A": "The diﬀerence between atmospheric pressure and water vapour pressure, which aﬀects the density altitude calculation for performance charts",
      "B": "The pressure created by the movement of air (½ρV²), which adds to static pressure to give total (pitot) pressure",
      "C": "Identical in value to the static pressure at all airspeeds, since moving air does not create any additional pressure component"
    },
    "ans": "B"
  },
  {
    "id": "Q611",
    "num": 611,
    "q": "Total (pitot) pressure equals:",
    "opts": {
      "A": "Only the dynamic pressure component measured at the pitot inlet (½ρV²)",
      "B": "Static pressure plus dynamic pressure (Pt = Ps + ½ρV²)",
      "C": "Static pressure minus dynamic pressure (Pt = Ps − ½ρV²)"
    },
    "ans": "B"
  },
  {
    "id": "Q612",
    "num": 612,
    "q": "Indicated airspeed (IAS) is based on:",
    "opts": {
      "A": "The diﬀerence between true airspeed and groundspeed, corrected for the prevailing wind component along the track",
      "B": "The diﬀerence between pitot (total) pressure and static pressure — this measures dynamic pressure which relates to airspeed",
      "C": "The GPS-derived ground speed adjusted for magnetic variation and local atmospheric density at the current flight level"
    },
    "ans": "B"
  },
  {
    "id": "Q613",
    "num": 613,
    "q": "True airspeed (TAS):",
    "opts": {
      "A": "Is the actual speed of the aircraft through the air mass — it is higher than IAS at altitude because air density is lower",
      "B": "Is always a lower value than the indicated airspeed reading at any given altitude, because compressibility corrections always reduce the speed",
      "C": "Reads exactly the same as the indicated airspeed at every altitude, since the pitot-static system already corrects for air density changes"
    },
    "ans": "A"
  },
  {
    "id": "Q614",
    "num": 614,
    "q": "Equivalent airspeed (EAS):",
    "opts": {
      "A": "Is identical to ground speed corrected for wind eﬀects",
      "B": "Is calibrated airspeed corrected for compressibility eﬀects — it is used for structural load calculations",
      "C": "Only applies at speeds below 200 knots indicated airspeed in level flight"
    },
    "ans": "B"
  },
  {
    "id": "Q615",
    "num": 615,
    "q": "The relationship between TAS and IAS at altitude:",
    "opts": {
      "A": "TAS is greater than IAS at altitude because the lower density means the aircraft must fly faster to generate the same dynamic pressure",
      "B": "TAS is always a lower value than IAS at any altitude above sea level, because thinner air reduces the true speed",
      "C": "TAS and IAS remain exactly equal at every altitude because the pitot-static system automatically compensates for all density variations encountered in flight"
    },
    "ans": "A"
  },
  {
    "id": "Q616",
    "num": 616,
    "q": "Temperature inversion occurs when:",
    "opts": {
      "A": "Temperature drops rapidly to absolute zero at a specific altitude level",
      "B": "Temperature increases with altitude instead of the normal decrease — this can trap pollutants and aﬀect aircraft performance",
      "C": "Temperature remains constant across a narrow altitude band of about 100 ft before resuming its normal lapse rate"
    },
    "ans": "B"
  },
  {
    "id": "Q617",
    "num": 617,
    "q": "Wind shear is:",
    "opts": {
      "A": "A sudden change in wind speed and/or direction over a short distance, which can be hazardous during takeoﬀ and landing",
      "B": "A weather phenomenon that occurs only in association with mature thunderstorm cells and is never encountered in other atmospheric conditions",
      "C": "A steady uniform wind flowing from a single constant direction, providing a predictable and consistent headwind or tailwind component for landing"
    },
    "ans": "A"
  },
  {
    "id": "Q618",
    "num": 618,
    "q": "The eﬀect of altitude on engine performance:",
    "opts": {
      "A": "Naturally aspirated engines lose power as altitude increases due to decreasing air density reducing the mass of air entering the engine",
      "B": "Altitude has no significant eﬀect on turbine engine performance because the compressor compensates for changes in ambient air density automatically",
      "C": "All engines produce more power at higher altitudes because the lower ambient temperature increases thermodynamic eﬃciency of the combustion cycle"
    },
    "ans": "A"
  },
  {
    "id": "Q619",
    "num": 619,
    "q": "In ISA conditions at 10,000 ft, the temperature is approximately:",
    "opts": {
      "A": "0°C, assuming the lapse rate produces a steady decline to freezing at this altitude",
      "B": "15°C, which would mean no temperature change occurs with increasing altitude in ISA",
      "C": "−5°C (ISA sea level 15°C minus 2°C per 1,000 ft × 10)"
    },
    "ans": "C"
  },
  {
    "id": "Q620",
    "num": 620,
    "q": "Atmospheric pressure at 18,000 ft in ISA is approximately:",
    "opts": {
      "A": "The same as the standard sea-level value of 1013 hPa",
      "B": "One-quarter of the sea-level pressure (approximately 253 hPa)",
      "C": "Half of sea-level pressure (approximately 506 hPa)"
    },
    "ans": "C"
  },
  {
    "id": "Q621",
    "num": 621,
    "q": "The mesosphere extends:",
    "opts": {
      "A": "From approximately 50 km to 80 km altitude — temperature decreases with altitude in this layer",
      "B": "From approximately 20 km to 50 km altitude in the standard atmosphere model",
      "C": "From the earth's surface up to approximately 10 km altitude on a standard day"
    },
    "ans": "A"
  },
  {
    "id": "Q622",
    "num": 622,
    "q": "Viscosity of air:",
    "opts": {
      "A": "Is a measure of its resistance to flow (internal friction) — it aﬀects boundary layer behaviour on aircraft surfaces",
      "B": "Decreases to an eﬀectively zero value at high altitude, eliminating all boundary layer eﬀects on the aircraft wing surfaces",
      "C": "Has no significant eﬀect on aerodynamic performance because the boundary layer behaviour is independent of the fluid viscosity property"
    },
    "ans": "A"
  },
  {
    "id": "Q623",
    "num": 623,
    "q": "Compressibility of air:",
    "opts": {
      "A": "Is always a significant factor at all flight speeds including very low subsonic conditions well below Mach 0.3",
      "B": "Has no meaningful eﬀect on aerodynamic calculations because air density changes are negligible even at transonic flight speeds",
      "C": "Becomes significant at high speeds (above approximately Mach 0.3) — at low speeds, air behaves as an incompressible fluid"
    },
    "ans": "C"
  },
  {
    "id": "Q624",
    "num": 624,
    "q": "Air is considered an ideal gas for aerodynamic purposes because:",
    "opts": {
      "A": "It has no viscosity, meaning air molecules slide past each other with zero resistance, which simplifies the aerodynamic force equations",
      "B": "It is perfectly incompressible at all flight speeds, so its density remains constant regardless of pressure or temperature changes",
      "C": "It closely follows the ideal gas law (PV = nRT) relating pressure, volume and temperature under normal flight conditions"
    },
    "ans": "C"
  },
  {
    "id": "Q625",
    "num": 625,
    "q": "The ideal gas law states:",
    "opts": {
      "A": "Pressure × Volume = n × R × Temperature — for a fixed mass, pressure is proportional to density × temperature",
      "B": "Air density is independent of both pressure and temperature, remaining constant throughout the atmosphere at all altitudes and conditions",
      "C": "Absolute pressure equals the ambient temperature divided by the volume of the gas, with no dependence on density"
    },
    "ans": "A"
  },
  {
    "id": "Q626",
    "num": 626,
    "q": "Standard atmosphere tables are used by engineers to:",
    "opts": {
      "A": "Predict actual weather conditions at specific locations and times by using ISA as a baseline for meteorological forecasting models",
      "B": "Only calibrate altimeters by providing a reference pressure setting that accounts for non-standard atmospheric conditions",
      "C": "Look up the standard values of temperature, pressure, density and speed of sound at any given altitude for performance calculations"
    },
    "ans": "C"
  },
  {
    "id": "Q627",
    "num": 627,
    "q": "Adiabatic lapse rate:",
    "opts": {
      "A": "Is always identical to the ISA standard lapse rate of 1.98 degrees C per 1000 ft in all atmospheric conditions",
      "B": "Is the rate of temperature change in a parcel of air rising or descending without exchanging heat with its surroundings",
      "C": "Only applies within the stratosphere where temperature remains constant with altitude changes"
    },
    "ans": "B"
  },
  {
    "id": "Q628",
    "num": 628,
    "q": "The dry adiabatic lapse rate is approximately:",
    "opts": {
      "A": "Approximately 1°C per 1,000 ft, which is less steep than the standard ISA environmental lapse rate of 1.98°C",
      "B": "Approximately 6°C per 1,000 ft, which equals the saturated adiabatic lapse rate used for moist air calculations",
      "C": "3°C per 1,000 ft (9.8°C per 1,000 m), which is steeper than the ISA environmental lapse rate"
    },
    "ans": "C"
  },
  {
    "id": "Q629",
    "num": 629,
    "q": "ISA deviation (ISA±) is:",
    "opts": {
      "A": "The pressure diﬀerence between actual conditions and standard ISA values at a given altitude, used for calculating engine performance",
      "B": "The diﬀerence between actual temperature and ISA standard temperature at a given altitude, used to assess performance eﬀects",
      "C": "Always zero at all altitudes because the ISA model perfectly represents actual atmospheric conditions encountered in flight"
    },
    "ans": "B"
  },
  {
    "id": "Q630",
    "num": 630,
    "q": "At FL350 in ISA, the temperature is:",
    "opts": {
      "A": "−54.3°C (approximately −56.5°C at 36,089 ft, and FL350 is just below the tropopause)",
      "B": "−20°C, based on a reduced lapse rate that accounts for moisture content above the troposphere",
      "C": "15°C, which assumes the temperature remains at the standard sea-level value regardless of altitude"
    },
    "ans": "A"
  },
  {
    "id": "Q631",
    "num": 631,
    "q": "Air density ratio (sigma, σ) is:",
    "opts": {
      "A": "A constant value of 1.0 at every altitude in the standard atmosphere model used for calculations",
      "B": "The ratio of actual air density to ISA sea-level density (1.225 kg/m³), used in performance calculations",
      "C": "The ratio of true airspeed to indicated airspeed, used to correct airspeed indicator readings at altitude"
    },
    "ans": "B"
  },
  {
    "id": "Q632",
    "num": 632,
    "q": "Pressure ratio (delta, δ):",
    "opts": {
      "A": "Is always greater than 1 at any altitude in the atmosphere",
      "B": "Only applies to altitudes below 10,000 ft in the troposphere",
      "C": "Is actual static pressure divided by ISA sea-level pressure"
    },
    "ans": "C"
  },
  {
    "id": "Q633",
    "num": 633,
    "q": "Temperature ratio (theta, θ):",
    "opts": {
      "A": "Is equivalent to the pressure ratio, representing the same dimensional relationship between atmospheric variables",
      "B": "Is measured directly in degrees Celsius rather than as a dimensionless ratio of absolute temperatures",
      "C": "Is the ratio of actual temperature (in Kelvin) to ISA sea-level temperature (288.15 K)"
    },
    "ans": "C"
  },
  {
    "id": "Q634",
    "num": 634,
    "q": "Cabin altitude:",
    "opts": {
      "A": "Is the equivalent altitude of the air pressure maintained inside a pressurised aircraft cabin",
      "B": "Is always equal to the actual flight altitude regardless of pressurisation system operation",
      "C": "Refers to the vertical distance measured from the cabin floor to the overhead ceiling structure"
    },
    "ans": "A"
  },
  {
    "id": "Q635",
    "num": 635,
    "q": "Maximum cabin altitude for commercial aircraft is typically:",
    "opts": {
      "A": "8,000 ft (2,438 m) per regulations — higher cabin altitudes can cause hypoxia in passengers",
      "B": "Approximately 20,000 ft — this value applies only to military high-altitude reconnaissance aircraft with unpressurised cockpits",
      "C": "Sea level pressure altitude must be maintained at all times inside the cabin regardless of the aircraft's actual cruising altitude"
    },
    "ans": "A"
  },
  {
    "id": "Q636",
    "num": 636,
    "q": "The ozone layer is primarily found in:",
    "opts": {
      "A": "The troposphere, concentrated between ground level and approximately 11 km altitude",
      "B": "The stratosphere, between approximately 15 km and 35 km altitude",
      "C": "The mesosphere, located between approximately 50 km and 85 km altitude"
    },
    "ans": "B"
  },
  {
    "id": "Q637",
    "num": 637,
    "q": "Jet streams are:",
    "opts": {
      "A": "Low-altitude surface winds that form along coastlines due to diﬀerential heating between land and sea masses",
      "B": "Narrow bands of very high-speed winds (typically 100 to 200 knots) found near the tropopause",
      "C": "High-altitude winds found exclusively in the mesosphere above 50 kilometres that have no eﬀect on commercial aviation"
    },
    "ans": "B"
  },
  {
    "id": "Q638",
    "num": 638,
    "q": "Clear Air Turbulence (CAT):",
    "opts": {
      "A": "Occurs at high altitude, often near jet streams, without any visible indication such as clouds — it can be severe and unexpected",
      "B": "Is never dangerous and presents no significant hazard to aviation, as the turbulence is always light at altitude",
      "C": "Only occurs inside cumulonimbus clouds where strong convective currents generate the vertical shear needed for turbulence"
    },
    "ans": "A"
  },
  {
    "id": "Q639",
    "num": 639,
    "q": "Mountain waves:",
    "opts": {
      "A": "Are atmospheric waves generated downwind of mountain ranges that can produce severe turbulence and strong vertical currents",
      "B": "Only form over flat terrain where surface heating produces strong thermal updrafts in the boundary layer",
      "C": "Cannot aﬀect aircraft flying at normal cruise altitudes above the tropopause boundary"
    },
    "ans": "A"
  },
  {
    "id": "Q640",
    "num": 640,
    "q": "Icing conditions occur when:",
    "opts": {
      "A": "The aircraft surface temperature drops below minus forty degrees Celsius in clear dry air at high altitude cruise conditions",
      "B": "The aircraft flies through visible moisture (clouds, rain) at temperatures at or below freezing",
      "C": "The aircraft encounters moderate to heavy snowfall while flying below the freezing level in non-convective cloud formations"
    },
    "ans": "B"
  },
  {
    "id": "Q641",
    "num": 641,
    "q": "The altimeter setting region:",
    "opts": {
      "A": "Is the airspace where altimeters are always set to the standard pressure of 1013.25 hPa for vertical separation between aircraft",
      "B": "Is the airspace permanently above flight level 180 where only standard pressure settings are used regardless of local conditions",
      "C": "Is the airspace below the transition altitude where altimeters are set to local QNH for terrain clearance"
    },
    "ans": "C"
  },
  {
    "id": "Q642",
    "num": 642,
    "q": "Indicated altitude:",
    "opts": {
      "A": "Is the pressure altitude corrected for non-standard temperature to give true altitude above sea level",
      "B": "Is always identical to true altitude regardless of temperature or pressure variations in the atmosphere",
      "C": "Is the altitude read directly from the altimeter when set to the local altimeter setting (QNH)"
    },
    "ans": "C"
  },
  {
    "id": "Q643",
    "num": 643,
    "q": "True altitude:",
    "opts": {
      "A": "Can only be accurately measured by GPS equipment using satellite triangulation data in real time",
      "B": "Is always identical to indicated altitude regardless of atmospheric temperature or pressure deviation from ISA conditions",
      "C": "Is the actual height above mean sea level — it diﬀers from indicated altitude when conditions deviate from ISA"
    },
    "ans": "C"
  },
  {
    "id": "Q644",
    "num": 644,
    "q": "Absolute altitude:",
    "opts": {
      "A": "Is the height above the ground (terrain) — it varies with terrain elevation",
      "B": "Is always measured from mean sea level regardless of terrain or local ground elevation",
      "C": "Is the same as pressure altitude derived from the standard atmosphere pressure setting"
    },
    "ans": "A"
  },
  {
    "id": "Q645",
    "num": 645,
    "q": "Specific humidity is:",
    "opts": {
      "A": "Is the same measurement as relative humidity expressed diﬀerently",
      "B": "The mass of water vapour per unit mass of air — it decreases with altitude",
      "C": "Is the temperature of the dew point in the surrounding atmosphere"
    },
    "ans": "B"
  },
  {
    "id": "Q646",
    "num": 646,
    "q": "The ionosphere extends from:",
    "opts": {
      "A": "From 10 km to 50 km and has no eﬀect on communications",
      "B": "Approximately 60 km to 1,000 km altitude and aﬀects radio wave propagation",
      "C": "From sea level to 10 km altitude within the lower troposphere"
    },
    "ans": "B"
  },
  {
    "id": "Q647",
    "num": 647,
    "q": "Coriolis eﬀect on atmospheric circulation:",
    "opts": {
      "A": "Causes large-scale wind patterns to deflect to the right in the Northern Hemisphere and left in the Southern Hemisphere due to Earth's rotation",
      "B": "Causes large-scale wind patterns to flow in straight lines from high to low pressure areas without any lateral deflection in either hemisphere",
      "C": "Only aﬀects ocean currents and has no significant influence on atmospheric wind patterns, weather systems, or large-scale circulation cells"
    },
    "ans": "A"
  },
  {
    "id": "Q648",
    "num": 648,
    "q": "Atmospheric stability aﬀects flight because:",
    "opts": {
      "A": "Only aﬀects helicopter operations due to rotor downwash interactions",
      "B": "Stable air produces smooth flight but can trap pollutants; unstable air produces turbulence and convective weather",
      "C": "It has no practical eﬀect on fixed-wing flight operations at any altitude or in any weather conditions"
    },
    "ans": "B"
  },
  {
    "id": "Q649",
    "num": 649,
    "q": "The exosphere:",
    "opts": {
      "A": "Extends from the Earth's surface up to approximately 10 km altitude, where most weather phenomena and aviation activity occur",
      "B": "Is the outermost layer of the atmosphere, where molecules can escape into space — it extends from about 500 km upward",
      "C": "Is located between the troposphere and the stratosphere at approximately 20 km altitude above sea level"
    },
    "ans": "B"
  },
  {
    "id": "Q650",
    "num": 650,
    "q": "Standard temperature at 20,000 ft in ISA:",
    "opts": {
      "A": "15 degrees C, which assumes no temperature change from sea level at this altitude in ISA",
      "B": "-24.6 degrees C, from 15 degrees C less 1.98 degrees C per 1,000 ft over 20,000 ft",
      "C": "0 degrees C, calculated using a reduced lapse rate of 1 degree C per 1,000 ft from sea level"
    },
    "ans": "B"
  },
  {
    "id": "Q651",
    "num": 651,
    "q": "If the actual temperature at sea level is 30°C, the ISA deviation is:",
    "opts": {
      "A": "−15°C (ISA−15), assuming a lower standard sea-level baseline temperature",
      "B": "+15°C (ISA+15), as ISA standard is 15°C",
      "C": "+30°C (ISA+30), treating the actual temperature as the deviation value"
    },
    "ans": "B"
  },
  {
    "id": "Q652",
    "num": 652,
    "q": "Standard pressure at 5,000 ft in ISA is approximately:",
    "opts": {
      "A": "843 hPa (24.90 in Hg)",
      "B": "Remains at 1013 hPa (standard sea-level value)",
      "C": "Drops to 500 hPa (approximately half)"
    },
    "ans": "A"
  },
  {
    "id": "Q653",
    "num": 653,
    "q": "Latent heat released by condensation in the atmosphere:",
    "opts": {
      "A": "Cools the surrounding atmosphere by absorbing thermal energy from the air during the condensation phase change process",
      "B": "Has no measurable influence on weather patterns, cloud formation or atmospheric instability at any flight level",
      "C": "Provides energy for cloud development and can increase atmospheric instability, leading to convective weather and turbulence"
    },
    "ans": "C"
  },
  {
    "id": "Q654",
    "num": 654,
    "q": "The standard sea-level speed of sound is approximately:",
    "opts": {
      "A": "661 knots (340 m/s or 1,116 ft/s) at 15°C",
      "B": "Approximately 300 knots (154 m/s) at standard sea-level conditions",
      "C": "Approximately 500 knots (257 m/s) at standard sea-level temperature and pressure conditions"
    },
    "ans": "A"
  },
  {
    "id": "Q655",
    "num": 655,
    "q": "Subsidence inversion:",
    "opts": {
      "A": "Is a temperature inversion caused by descending air warming adiabatically, creating a stable layer that can cap convection",
      "B": "Is a temperature inversion caused by warm air overrunning cold surface air at a frontal boundary during lifting",
      "C": "Only occurs at the surface level as a radiation inversion during clear calm nights over land areas"
    },
    "ans": "A"
  },
  {
    "id": "Q656",
    "num": 656,
    "q": "The universal gas constant R in the ideal gas law:",
    "opts": {
      "A": "Varies with altitude because the changing atmospheric pressure and temperature at diﬀerent flight levels modifies the molecular interaction constant",
      "B": "Relates pressure, volume, temperature and the amount of gas substance — it has a fixed value of 8.314 J/ (mol·K)",
      "C": "Only applies above the tropopause where the temperature becomes constant, since below that altitude the gas behaviour deviates from ideal conditions"
    },
    "ans": "B"
  },
  {
    "id": "Q657",
    "num": 657,
    "q": "An aerofoil is:",
    "opts": {
      "A": "Any flat plate surface regardless of its shape, profile or orientation to the airflow direction",
      "B": "A shape designed to produce an aerodynamic force (lift) when moved through the air",
      "C": "Exclusively a body with a circular cross-section, such as a cylinder or a spherical leading edge"
    },
    "ans": "B"
  },
  {
    "id": "Q658",
    "num": 658,
    "q": "The chord line of an aerofoil is:",
    "opts": {
      "A": "A straight line connecting the leading edge to the trailing edge",
      "B": "A curved line following the mean camber of the upper surface",
      "C": "The line marking the thickest cross-section of the aerofoil"
    },
    "ans": "A"
  },
  {
    "id": "Q659",
    "num": 659,
    "q": "Camber is:",
    "opts": {
      "A": "The curvature of an aerofoil — specifically the distance between the chord line and the mean camber line",
      "B": "The maximum thickness of the aerofoil measured perpendicular to the chord line at any given section",
      "C": "The straight-line distance from the leading edge to the trailing edge of the aerofoil section"
    },
    "ans": "A"
  },
  {
    "id": "Q660",
    "num": 660,
    "q": "The mean camber line:",
    "opts": {
      "A": "Is the same as the chord line running from leading edge to trailing edge",
      "B": "Is the thickest point of the aerofoil measured perpendicular to the chord",
      "C": "Is the line equidistant between the upper and lower surfaces of the aerofoil"
    },
    "ans": "C"
  },
  {
    "id": "Q661",
    "num": 661,
    "q": "A symmetrical aerofoil:",
    "opts": {
      "A": "Has no chord line because symmetric profiles use only the camber line as their geometric reference for angle of attack",
      "B": "Always produces lift at zero angle of attack due to the Bernoulli eﬀect acting on its curved surfaces",
      "C": "Has equal curvature above and below the chord line (zero camber) — it produces zero lift at zero angle of attack"
    },
    "ans": "C"
  },
  {
    "id": "Q662",
    "num": 662,
    "q": "Mean Aerodynamic Chord (MAC):",
    "opts": {
      "A": "Is the chord of an imaginary rectangular wing that has the same aerodynamic characteristics as the actual wing",
      "B": "Is the shortest chord measured at the wing tip, used as the reference for aerodynamic calculations on tapered wings",
      "C": "Is the longest chord measured at the wing root, serving as the primary structural reference for wing loading analysis"
    },
    "ans": "A"
  },
  {
    "id": "Q663",
    "num": 663,
    "q": "The leading edge of an aerofoil is:",
    "opts": {
      "A": "The front edge that first contacts the relative airflow",
      "B": "The rear edge where airflow departs the wing section",
      "C": "The thickest point of the aerofoil cross-section measured from the chord"
    },
    "ans": "A"
  },
  {
    "id": "Q664",
    "num": 664,
    "q": "The trailing edge of an aerofoil is:",
    "opts": {
      "A": "The tip of the wing where the upper and lower surface pressure fields interact and create wingtip vortices",
      "B": "The front edge of the aerofoil where the oncoming airflow first contacts the wing section profile",
      "C": "The rear edge where airflow from upper and lower surfaces reunites"
    },
    "ans": "C"
  },
  {
    "id": "Q665",
    "num": 665,
    "q": "Relative airflow is:",
    "opts": {
      "A": "The direction and speed of airflow relative to the aerofoil — it is equal and opposite to the flight path of the aircraft",
      "B": "Always horizontal regardless of the aircraft's flight path, attitude or angle of climb or descent through the atmosphere",
      "C": "The wind direction measured at ground level by a weather station, which determines the angle of attack on the wing in flight"
    },
    "ans": "A"
  },
  {
    "id": "Q666",
    "num": 666,
    "q": "Angle of attack (AoA) is:",
    "opts": {
      "A": "The angle between the wing attachment point and the fuselage centreline datum",
      "B": "The angle between the chord line of the aerofoil and the relative airflow (free stream)",
      "C": "The pitch angle of the aircraft measured relative to the horizon"
    },
    "ans": "B"
  },
  {
    "id": "Q667",
    "num": 667,
    "q": "Free stream flow is:",
    "opts": {
      "A": "The undisturbed airflow ahead of the aerofoil that has not been aﬀected by the aerofoil's presence",
      "B": "The turbulent airflow contained within the boundary layer directly adjacent to the aircraft surface",
      "C": "The disturbed turbulent flow region behind the wing trailing edge in the near wake"
    },
    "ans": "A"
  },
  {
    "id": "Q668",
    "num": 668,
    "q": "Upwash is:",
    "opts": {
      "A": "The upward deflection of airflow ahead of and below the leading edge of the wing",
      "B": "The downward deflection of airflow behind and below the trailing edge of the wing due to pressure equalisation",
      "C": "Horizontal airflow moving parallel to the chord line with no vertical component at any point"
    },
    "ans": "A"
  },
  {
    "id": "Q669",
    "num": 669,
    "q": "Downwash is:",
    "opts": {
      "A": "Horizontal airflow moving parallel to the lower surface of the wing without any vertical deflection component",
      "B": "The downward deflection of airflow behind the trailing edge of the wing, resulting from the production of lift",
      "C": "The upward deflection of airflow ahead of the leading edge caused by the pressure field generated by the wing"
    },
    "ans": "B"
  },
  {
    "id": "Q670",
    "num": 670,
    "q": "Stagnation point on an aerofoil:",
    "opts": {
      "A": "Is located at the geometric centre of the wing planform area where the structural spar is positioned",
      "B": "Is the point on the leading edge where the airflow velocity is zero and static pressure equals total pressure",
      "C": "Is always located at the trailing edge where the upper and lower airflow streams rejoin after passing over the aerofoil"
    },
    "ans": "B"
  },
  {
    "id": "Q671",
    "num": 671,
    "q": "As airflow accelerates over the upper surface of a cambered aerofoil:",
    "opts": {
      "A": "The static pressure increases and velocity decreases over the upper surface, creating a high pressure region above the wing",
      "B": "The velocity increases and static pressure decreases (Bernoulli's principle), creating a region of lower pressure above the wing",
      "C": "Both static pressure and velocity increase simultaneously as the airflow passes over the curved upper surface"
    },
    "ans": "B"
  },
  {
    "id": "Q672",
    "num": 672,
    "q": "Lift is generated primarily by:",
    "opts": {
      "A": "The pressure diﬀerence between the lower pressure on the upper surface and the higher pressure on the lower surface",
      "B": "The weight of the column of air pressing down on the upper surface of the wing structure",
      "C": "Only the positive pressure developed on the lower surface pushing the wing upward from below"
    },
    "ans": "A"
  },
  {
    "id": "Q673",
    "num": 673,
    "q": "The lift equation is:",
    "opts": {
      "A": "L = ½ρV²SCL, where ρ is air density, V is airspeed, S is wing area, and CL is the lift coeﬃcient",
      "B": "L = T − D, where thrust minus drag determines the vertical lifting force acting perpendicular to the flight path direction",
      "C": "L = m × g, where the product of aircraft mass and gravitational acceleration gives the total aerodynamic lift produced"
    },
    "ans": "A"
  },
  {
    "id": "Q674",
    "num": 674,
    "q": "The lift coeﬃcient (CL) depends on:",
    "opts": {
      "A": "Only the total wing planform area, with no dependence on angle of attack or the aerofoil cross-sectional shape",
      "B": "Only the freestream airspeed, as the coeﬃcient is derived purely from dynamic pressure and does not vary with incidence",
      "C": "Angle of attack and aerofoil shape — it increases with increasing angle of attack up to the stalling angle"
    },
    "ans": "C"
  },
  {
    "id": "Q675",
    "num": 675,
    "q": "As angle of attack increases, CL:",
    "opts": {
      "A": "Decreases continuously as angle of attack increases, because higher angles always result in more flow separation and drag",
      "B": "Remains constant regardless of angle of attack changes, since the wing's fixed geometry determines the lift coeﬃcient",
      "C": "Increases approximately linearly up to the critical (stalling) angle, then decreases sharply as the wing stalls"
    },
    "ans": "C"
  },
  {
    "id": "Q676",
    "num": 676,
    "q": "The critical angle of attack (stalling angle):",
    "opts": {
      "A": "Is always exactly 15° for all conventional aerofoil sections regardless of their camber or thickness distribution",
      "B": "Is the angle of attack at which the wing reaches maximum CL — beyond this, airflow separates from the upper surface and lift decreases sharply",
      "C": "Varies with airspeed — a faster aircraft will stall at a significantly higher angle of attack than a slower one"
    },
    "ans": "B"
  },
  {
    "id": "Q677",
    "num": 677,
    "q": "A stall occurs when:",
    "opts": {
      "A": "The engine fails and the aircraft can no longer maintain powered flight, causing an immediate descent toward the ground",
      "B": "The critical angle of attack is exceeded, causing airflow separation from the upper surface and a sudden loss of lift",
      "C": "Airspeed reaches zero and the aircraft has no forward velocity remaining, resulting in a complete loss of all aerodynamic forces"
    },
    "ans": "B"
  },
  {
    "id": "Q678",
    "num": 678,
    "q": "A stall is primarily dependent on:",
    "opts": {
      "A": "Airspeed only — the wing can only stall when the aircraft slows below a fixed speed regardless of attitude or load factor",
      "B": "Angle of attack — a wing can stall at any airspeed if the critical angle of attack is exceeded",
      "C": "Altitude only — at higher altitudes the thinner air means the wing is always closer to the stalling condition"
    },
    "ans": "B"
  },
  {
    "id": "Q679",
    "num": 679,
    "q": "The stalling speed of an aircraft:",
    "opts": {
      "A": "Remains fixed at the same indicated airspeed regardless of changes in aircraft gross weight, altitude or manoeuvre load factor",
      "B": "Is determined exclusively by the pressure altitude at which the aircraft operates, with no dependence on weight or wing loading",
      "C": "Is the minimum speed at which the aircraft can maintain level flight at maximum CL, and it increases with weight and load factor"
    },
    "ans": "C"
  },
  {
    "id": "Q680",
    "num": 680,
    "q": "Drag is:",
    "opts": {
      "A": "The aerodynamic force acting parallel and opposite to the direction of flight, resisting the aircraft's motion through the air",
      "B": "An aerodynamic force acting perpendicular to the direction of flight, directed upward and opposing the aircraft's forward motion simultaneously",
      "C": "The gravitational force acting on the aircraft mass, identical in magnitude and direction to the weight vector"
    },
    "ans": "A"
  },
  {
    "id": "Q681",
    "num": 681,
    "q": "The drag equation is:",
    "opts": {
      "A": "D = ½ρV²SCD, where CD is the drag coeﬃcient",
      "B": "D = total lift minus engine thrust output",
      "C": "D = aircraft weight multiplied by the gravitational constant"
    },
    "ans": "A"
  },
  {
    "id": "Q682",
    "num": 682,
    "q": "Profile (parasite) drag:",
    "opts": {
      "A": "Is the drag component caused exclusively by the generation of lift, resulting from the downwash and wingtip vortices trailing behind the wing",
      "B": "Decreases proportionally as forward airspeed increases due to the reduction in boundary layer thickness at higher dynamic pressures",
      "C": "Is the drag caused by the shape and surface of the aircraft moving through the air — it includes form drag, skin friction and interference drag"
    },
    "ans": "C"
  },
  {
    "id": "Q683",
    "num": 683,
    "q": "Form drag is:",
    "opts": {
      "A": "Caused by the shape of the body — blunt shapes create more turbulence and separation than streamlined shapes",
      "B": "Drag produced solely by the deflection of flight control surfaces during manoeuvring",
      "C": "The frictional resistance of air sliding in a thin layer directly over the aircraft's wetted surface area"
    },
    "ans": "A"
  },
  {
    "id": "Q684",
    "num": 684,
    "q": "Skin friction drag is:",
    "opts": {
      "A": "Independent of surface roughness or boundary layer condition, depending only on the freestream velocity and air temperature",
      "B": "Caused by the overall external shape of the aircraft creating pressure diﬀerences between the forward and rear surfaces",
      "C": "Caused by the viscous friction of air molecules in contact with the aircraft surface within the boundary layer"
    },
    "ans": "C"
  },
  {
    "id": "Q685",
    "num": 685,
    "q": "Interference drag is:",
    "opts": {
      "A": "Additional drag created where diﬀerent aircraft components meet (wing-fuselage, engine-pylon junctions) due to disturbed airflow interactions",
      "B": "The drag produced only by the undercarriage and gear doors when they are extended during approach and landing",
      "C": "Drag caused by precipitation such as rain impacting the aircraft skin surfaces during flight operations"
    },
    "ans": "A"
  },
  {
    "id": "Q686",
    "num": 686,
    "q": "Induced drag is:",
    "opts": {
      "A": "Drag that results from the skin friction between the air molecules and the aircraft surface, depending on surface roughness and Reynolds number",
      "B": "Drag caused solely by the frontal shape of the aircraft, independent of whether the wings are generating lift or not in that flight condition",
      "C": "Drag caused by the production of lift — it results from the wingtip vortices that create a downward tilt of the local airflow"
    },
    "ans": "C"
  },
  {
    "id": "Q687",
    "num": 687,
    "q": "Induced drag is greatest at:",
    "opts": {
      "A": "At transonic speeds near the speed of sound when shock-induced separation creates strong pressure disturbances over the wing",
      "B": "At high speed and low angle of attack when the wing is generating its minimum lift coeﬃcient during cruise flight",
      "C": "Low speed and high angle of attack (when the aircraft is producing maximum lift coeﬃcient)"
    },
    "ans": "C"
  },
  {
    "id": "Q688",
    "num": 688,
    "q": "The relationship between parasite drag and speed:",
    "opts": {
      "A": "Parasite drag increases with the square of the airspeed (doubling speed quadruples parasite drag)",
      "B": "Parasite drag remains constant regardless of the aircraft's airspeed through the air",
      "C": "Parasite drag decreases with increasing airspeed due to streamlining of the airflow"
    },
    "ans": "A"
  },
  {
    "id": "Q689",
    "num": 689,
    "q": "The relationship between induced drag and speed:",
    "opts": {
      "A": "Induced drag decreases as airspeed increases (because the angle of attack required for the same lift decreases)",
      "B": "Induced drag remains at a constant value regardless of changes in the aircraft forward airspeed",
      "C": "Induced drag increases proportionally with airspeed because faster flight strengthens the wingtip vortex circulation"
    },
    "ans": "A"
  },
  {
    "id": "Q690",
    "num": 690,
    "q": "Total drag is:",
    "opts": {
      "A": "Only parasite drag, which includes form drag, skin friction and interference drag but excludes any liftdependent components",
      "B": "The sum of parasite drag and induced drag — it has a minimum value at a specific speed",
      "C": "Only induced drag, which is the drag created by the generation of lift including the eﬀect of wingtip vortices"
    },
    "ans": "B"
  },
  {
    "id": "Q691",
    "num": 691,
    "q": "The speed for minimum total drag:",
    "opts": {
      "A": "Is always the maximum operating speed since parasite drag is the only significant component at all flight regimes",
      "B": "Is always the stalling speed because induced drag reaches its minimum value at the lowest possible airspeed",
      "C": "Is the speed where parasite drag equals induced drag — this gives the maximum lift-to-drag ratio (L/D max)"
    },
    "ans": "C"
  },
  {
    "id": "Q692",
    "num": 692,
    "q": "Aspect ratio of a wing is:",
    "opts": {
      "A": "The ratio of wingspan to mean chord (AR = b/c or b²/S) — higher aspect ratio wings produce less induced drag",
      "B": "The ratio of maximum aerofoil thickness to chord length, which primarily determines the critical Mach number of the wing section",
      "C": "The angle of sweepback measured between the quarter-chord line and a line perpendicular to the aircraft longitudinal axis"
    },
    "ans": "A"
  },
  {
    "id": "Q693",
    "num": 693,
    "q": "A high aspect ratio wing:",
    "opts": {
      "A": "Has a long span relative to its chord and produces less induced drag, making it eﬃcient for gliders and long-range aircraft",
      "B": "Generates significantly more induced drag than a low aspect ratio wing because the longer span creates stronger tip vortices",
      "C": "Features a short wingspan with a wide chord, which is the typical planform used on high-speed fighter aircraft designs"
    },
    "ans": "A"
  },
  {
    "id": "Q694",
    "num": 694,
    "q": "Wingtip vortices:",
    "opts": {
      "A": "Are rotating masses of air formed at the wing tips where high-pressure air below the wing spills around to the low-pressure upper surface",
      "B": "Are formed only at supersonic flight speeds when shock waves interact with the wing planform and create rotating pressure disturbances at the tips",
      "C": "Are rotating airflows at the wing tips that influence spanwise lift distribution but have no measurable contribution to the overall drag coeﬃcient"
    },
    "ans": "A"
  },
  {
    "id": "Q695",
    "num": 695,
    "q": "Winglets reduce:",
    "opts": {
      "A": "Induced drag by reducing the strength of wingtip vortices, eﬀectively increasing the aerodynamic span",
      "B": "Parasite drag by smoothing the fuselage boundary layer and reducing the skin friction coeﬃcient along the airframe",
      "C": "Both the total lift and drag by equal proportions, resulting in no net change to the L/D ratio"
    },
    "ans": "A"
  },
  {
    "id": "Q696",
    "num": 696,
    "q": "The boundary layer is:",
    "opts": {
      "A": "Is the turbulent wake region directly behind the aircraft created by flow separation from the trailing edges of the wing and fuselage",
      "B": "A thin layer of air immediately adjacent to the aircraft surface where the flow velocity transitions from zero at the surface to the free stream velocity",
      "C": "Is the layer of undisturbed free-stream air located approximately ten thousand feet above the aircraft where temperature begins to stabilise"
    },
    "ans": "B"
  },
  {
    "id": "Q697",
    "num": 697,
    "q": "In a laminar boundary layer:",
    "opts": {
      "A": "The air flows in smooth, parallel layers with lower skin friction drag",
      "B": "There is no drag at all in a laminar boundary layer region",
      "C": "The air moves in turbulent, chaotic eddies with higher skin friction drag"
    },
    "ans": "A"
  },
  {
    "id": "Q698",
    "num": 698,
    "q": "In a turbulent boundary layer:",
    "opts": {
      "A": "The air flows in smooth parallel layers with minimal mixing between adjacent fluid streams in the boundary layer",
      "B": "The air flow is irregular and chaotic, producing higher skin friction drag but is more resistant to flow separation",
      "C": "Total drag is always lower than in a laminar boundary layer because the turbulent mixing reduces pressure recovery losses"
    },
    "ans": "B"
  },
  {
    "id": "Q699",
    "num": 699,
    "q": "The transition point on a wing:",
    "opts": {
      "A": "Is always located at the trailing edge where the boundary layer separates from the wing surface permanently",
      "B": "Is always fixed at the leading edge and does not move regardless of changes in speed or angle of attack",
      "C": "Is where the laminar boundary layer changes to turbulent — it moves forward with increasing speed and angle of attack"
    },
    "ans": "C"
  },
  {
    "id": "Q700",
    "num": 700,
    "q": "Flow separation occurs when:",
    "opts": {
      "A": "The airflow accelerates over the curved upper surface of the wing, reaching maximum velocity at the point of minimum static pressure",
      "B": "The boundary layer can no longer follow the surface contour due to adverse pressure gradient, causing the flow to detach from the surface",
      "C": "The aircraft decelerates below its normal operating speed, causing the laminar boundary layer to transition entirely to turbulent flow across the surface"
    },
    "ans": "B"
  },
  {
    "id": "Q701",
    "num": 701,
    "q": "A vortex generator:",
    "opts": {
      "A": "Is a device used exclusively on propeller blade surfaces to reduce tip losses and improve thrust at higher rotational speeds",
      "B": "Is a small fin mounted on the wing surface that creates small vortices to energise the boundary layer and delay flow separation",
      "C": "Generates large-scale wingtip vortices to increase the induced drag, which helps reduce airspeed during descent operations"
    },
    "ans": "B"
  },
  {
    "id": "Q702",
    "num": 702,
    "q": "Fineness ratio is:",
    "opts": {
      "A": "The ratio of the total aerodynamic lift produced to the total drag acting on the aircraft in steady flight",
      "B": "The ratio of wingspan to mean aerodynamic chord, also known as the wing aspect ratio of the planform",
      "C": "The ratio of the length of a body to its maximum diameter/thickness — a higher fineness ratio generally means lower form drag"
    },
    "ans": "C"
  },
  {
    "id": "Q703",
    "num": 703,
    "q": "Wing shape aﬀects performance:",
    "opts": {
      "A": "Only the aerofoil section profile matters for determining overall wing aerodynamic characteristics",
      "B": "Wing planform shape has no significant eﬀect on the aerodynamic properties of the aircraft in flight",
      "C": "Diﬀerent planforms (rectangular, tapered, elliptical, delta, swept) have diﬀerent lift distributions, stall characteristics and drag properties"
    },
    "ans": "C"
  },
  {
    "id": "Q704",
    "num": 704,
    "q": "An elliptical wing planform:",
    "opts": {
      "A": "Generates the highest induced drag of any wing shape because its spanwise lift distribution is non-uniform",
      "B": "Is only suitable for supersonic aircraft operating above Mach 1.0 at high altitude",
      "C": "Produces the most uniform lift distribution (elliptical) giving minimum induced drag, but is expensive to manufacture"
    },
    "ans": "C"
  },
  {
    "id": "Q705",
    "num": 705,
    "q": "A tapered wing:",
    "opts": {
      "A": "Approximates the elliptical lift distribution while being easier to manufacture — root chord is wider than tip chord",
      "B": "Has a wider tip chord than root chord giving better low-speed handling characteristics for training aircraft",
      "C": "Has exactly the same chord length from root to tip producing a uniform lift distribution across the entire span"
    },
    "ans": "A"
  },
  {
    "id": "Q706",
    "num": 706,
    "q": "A rectangular wing:",
    "opts": {
      "A": "Has a constant chord from root to tip — it tends to stall first at the root, giving good stall warning",
      "B": "Has the lowest induced drag of all wing planforms because its elliptical loading is achieved without any geometric twist",
      "C": "Stalls first at the tips rather than the root, which provides good stall warning through aileron buﬀet feedback"
    },
    "ans": "A"
  },
  {
    "id": "Q707",
    "num": 707,
    "q": "Wash-out (geometric twist) on a wing:",
    "opts": {
      "A": "Is a decrease in the angle of incidence from root to tip which makes the root stall first and keeps the ailerons working",
      "B": "Has no eﬀect on the stall behaviour or stall progression pattern across the span of the wing planform",
      "C": "Increases the angle of incidence progressively toward the tips, ensuring that the tip sections reach their stall angle first"
    },
    "ans": "A"
  },
  {
    "id": "Q708",
    "num": 708,
    "q": "Wash-in on a wing:",
    "opts": {
      "A": "Is the same as wash-out, both terms describing a decrease in incidence angle from the wing root to the tip",
      "B": "Decreases the angle of incidence progressively toward the tips to ensure the root section stalls before the tip does",
      "C": "Is an increase in the angle of incidence from root to tip — it is generally undesirable as it can cause tip stall first"
    },
    "ans": "C"
  },
  {
    "id": "Q709",
    "num": 709,
    "q": "The centre of pressure (CP) of an aerofoil:",
    "opts": {
      "A": "Is always located at the leading edge of the aerofoil regardless of the angle of attack or flight condition",
      "B": "Is fixed permanently at the 25% chord position known as the aerodynamic centre",
      "C": "Is the point on the chord line where the total aerodynamic force is considered to act"
    },
    "ans": "C"
  },
  {
    "id": "Q710",
    "num": 710,
    "q": "As angle of attack increases on a cambered aerofoil, the centre of pressure:",
    "opts": {
      "A": "Moves forward toward the leading edge (up to the stalling angle)",
      "B": "Shifts rearward toward the trailing edge as the lift coeﬃcient increases at higher angles",
      "C": "Remains at a fixed position regardless of the angle of attack or camber changes"
    },
    "ans": "A"
  },
  {
    "id": "Q711",
    "num": 711,
    "q": "At the stall, the centre of pressure:",
    "opts": {
      "A": "Moves forward as the wing reaches the critical angle, shifting the lift distribution toward the leading edge",
      "B": "Moves rearward suddenly as lift is lost and the pressure distribution changes dramatically",
      "C": "Stays at the same chordwise position regardless of angle of attack changes near the stall"
    },
    "ans": "B"
  },
  {
    "id": "Q712",
    "num": 712,
    "q": "On a symmetrical aerofoil, the centre of pressure:",
    "opts": {
      "A": "Remains fixed at approximately 50% of the chord regardless of angle of attack or airspeed changes",
      "B": "Remains at approximately 25% of the chord (the aerodynamic centre) regardless of angle of attack",
      "C": "Moves progressively forward with each increase in angle of attack until flow separation occurs at the trailing edge"
    },
    "ans": "B"
  },
  {
    "id": "Q713",
    "num": 713,
    "q": "The aerodynamic centre:",
    "opts": {
      "A": "Coincides with the aircraft centre of gravity at all flight conditions, since both points are fixed at the same structural location on the wing",
      "B": "Is the point on the aerofoil where the pitching moment coeﬃcient remains constant with changes in angle of attack — approximately 25% chord for subsonic flow",
      "C": "Shifts its chordwise position significantly as the angle of attack varies, tracking the centre of pressure throughout the entire lift range"
    },
    "ans": "B"
  },
  {
    "id": "Q714",
    "num": 714,
    "q": "The polar curve (drag polar) is:",
    "opts": {
      "A": "A graph plotting engine thrust available versus true airspeed, showing where excess thrust is available for climb performance",
      "B": "A graph plotting CL against CD for an aerofoil, showing the relationship between lift and drag at various angles of attack",
      "C": "A plot of outside air temperature versus pressure altitude, used to determine the density altitude for performance calculations"
    },
    "ans": "B"
  },
  {
    "id": "Q715",
    "num": 715,
    "q": "Maximum L/D ratio on the polar curve:",
    "opts": {
      "A": "Is found by drawing a tangent line from the origin to the polar curve — this gives the most eﬃcient operating point",
      "B": "Occurs at the point of maximum lift coeﬃcient on the polar curve, where the wing is operating at its highest possible CL",
      "C": "Is found at the zero angle of attack condition, where the drag coeﬃcient is at its absolute minimum value on the curve"
    },
    "ans": "A"
  },
  {
    "id": "Q716",
    "num": 716,
    "q": "Aerofoil contamination by ice, snow or frost:",
    "opts": {
      "A": "Increases drag and weight but has no eﬀect on lift, because the ice formation only adds mass without altering the airflow attachment over the wing",
      "B": "Only increases the aircraft weight slightly without any aerodynamic penalty, as modern de-icing systems prevent surface roughness from aﬀecting performance",
      "C": "Increases drag and weight, decreases lift by disrupting the smooth airflow over the wing, and can cause unpredictable stall behaviour"
    },
    "ans": "C"
  },
  {
    "id": "Q717",
    "num": 717,
    "q": "Frost on a wing surface:",
    "opts": {
      "A": "Disrupts the smooth laminar airflow even though it does not change the shape significantly — it can reduce lift by 30% or more",
      "B": "Is harmless because the thin frost layer does not change the wing shape enough to aﬀect the airflow pattern or stall characteristics in any way",
      "C": "Only aﬀects the external appearance of the aircraft and has no measurable impact on aerodynamic performance, lift generation, or stall speed"
    },
    "ans": "A"
  },
  {
    "id": "Q718",
    "num": 718,
    "q": "Ice accumulation on the leading edge:",
    "opts": {
      "A": "Changes the aerofoil shape, increases drag dramatically, decreases maximum CL and can reduce the stalling angle of attack",
      "B": "Increases lift by roughening the surface and energising the boundary layer flow over the upper wing surface",
      "C": "Has no aerodynamic eﬀect because modern wing designs are engineered to perform normally with moderate ice accumulation"
    },
    "ans": "A"
  },
  {
    "id": "Q719",
    "num": 719,
    "q": "Rain on a wing surface:",
    "opts": {
      "A": "Has no eﬀect on aerodynamic performance because water simply flows oﬀ the wing surface during flight",
      "B": "Increases lift by adding surface roughness that energises the boundary layer and delays flow separation",
      "C": "Can slightly reduce lift and increase drag due to the roughened surface and water film disrupting the boundary layer"
    },
    "ans": "C"
  },
  {
    "id": "Q720",
    "num": 720,
    "q": "Thrust is:",
    "opts": {
      "A": "The reaction force generated when exhaust gases are deflected upward by the wing surface beneath the engine",
      "B": "The aerodynamic force acting perpendicular to the direction of flight, similar in direction to the lift vector",
      "C": "The forward force produced by the engines that overcomes drag and propels the aircraft through the air"
    },
    "ans": "C"
  },
  {
    "id": "Q721",
    "num": 721,
    "q": "Weight is:",
    "opts": {
      "A": "Is the horizontal aerodynamic force acting parallel to the flight path in the forward direction, generated by the wing during cruise",
      "B": "The force due to gravity acting on the aircraft mass, directed vertically downward toward the centre of the Earth",
      "C": "Is only the gravitational force acting on the fuel mass carried in the wing tanks, excluding the contribution of the airframe structure"
    },
    "ans": "B"
  },
  {
    "id": "Q722",
    "num": 722,
    "q": "The aerodynamic resultant:",
    "opts": {
      "A": "Is the total weight of the aircraft acting through the centre of gravity, including all structural and payload components",
      "B": "Is the single force that represents the combined eﬀect of all aerodynamic forces (lift and drag) acting on the aerofoil",
      "C": "Is only the total drag force component, which acts parallel to the relative wind opposing the aircraft motion"
    },
    "ans": "B"
  },
  {
    "id": "Q723",
    "num": 723,
    "q": "The aerodynamic resultant can be resolved into:",
    "opts": {
      "A": "Lift (perpendicular to relative airflow) and drag (parallel and opposite to relative airflow)",
      "B": "Only a single resultant force acting along the chord line from leading to trailing edge",
      "C": "Thrust acting forward and weight acting downward on the airframe"
    },
    "ans": "A"
  },
  {
    "id": "Q724",
    "num": 724,
    "q": "The lift-to-drag ratio (L/D):",
    "opts": {
      "A": "Is a measure of aerodynamic eﬃciency — higher L/D means the aircraft generates more lift for each unit of drag",
      "B": "Is always a constant value for a given aircraft type, regardless of speed, altitude or configuration changes",
      "C": "Only depends on the engine power output and has no relationship to aerodynamic shape or wing design parameters"
    },
    "ans": "A"
  },
  {
    "id": "Q725",
    "num": 725,
    "q": "Typical L/D ratios for transport aircraft are:",
    "opts": {
      "A": "100:1, suggesting the aircraft generates 100 times more lift than drag during normal cruise flight",
      "B": "1:1, which would mean the aircraft produces equal amounts of lift and drag at all flight conditions",
      "C": "15:1 to 20:1, meaning the aircraft produces 15 to 20 times more lift than drag at the optimum angle of attack"
    },
    "ans": "C"
  },
  {
    "id": "Q726",
    "num": 726,
    "q": "The NACA (now NASA) aerofoil numbering system:",
    "opts": {
      "A": "Describes the aerofoil geometry using a series of digits indicating camber, camber position and thickness (e.g., NACA 2412)",
      "B": "Assigns a random identification number to each aerofoil profile for catalogue reference with no geometric meaning encoded",
      "C": "Indicates only the structural material composition and manufacturing method used to fabricate the wing section, not its shape"
    },
    "ans": "A"
  },
  {
    "id": "Q727",
    "num": 727,
    "q": "In the NACA 2412 designation:",
    "opts": {
      "A": "24 = the chord length as a percentage of wingspan; 12 = the total wing area in square feet divided by a reference factor",
      "B": "2 = maximum camber is 2% of chord; 4 = maximum camber is at 40% from the leading edge; 12 = maximum thickness is 12% of chord",
      "C": "All four digits together represent only the maximum thickness of the aerofoil as a percentage of chord, with no camber information encoded in the designation"
    },
    "ans": "B"
  },
  {
    "id": "Q728",
    "num": 728,
    "q": "Reynolds number in aerodynamics:",
    "opts": {
      "A": "Is the ratio of lift to drag at the critical Mach number — it indicates how close the airflow is to reaching supersonic speed locally",
      "B": "Is a dimensionless number relating the ratio of inertial forces to viscous forces — it determines whether flow is laminar or turbulent",
      "C": "Is a measure of the static air temperature divided by the local speed of sound squared, used primarily in engine performance calculations"
    },
    "ans": "B"
  },
  {
    "id": "Q729",
    "num": 729,
    "q": "A higher Reynolds number generally means:",
    "opts": {
      "A": "The aircraft is flying at a significantly lower airspeed than its normal cruise condition",
      "B": "The flow is more likely to be turbulent, which aﬀects drag and stall characteristics",
      "C": "The boundary layer flow is always fully laminar over the entire wing surface"
    },
    "ans": "B"
  },
  {
    "id": "Q730",
    "num": 730,
    "q": "The pressure distribution around an aerofoil at positive angle of attack:",
    "opts": {
      "A": "Shows increased pressure on the upper surface with reduced pressure on the lower surface, creating a net downward aerodynamic force on the section",
      "B": "Shows reduced pressure (suction) on the upper surface and increased pressure on the lower surface — the upper surface contributes most of the lift",
      "C": "Shows equal static pressure distribution on both the upper and lower surfaces, producing no net vertical force from pressure diﬀerences"
    },
    "ans": "B"
  },
  {
    "id": "Q731",
    "num": 731,
    "q": "Wing loading is:",
    "opts": {
      "A": "The total aircraft weight divided by the wing area (W/S) — it aﬀects stalling speed, climb rate and manoeuvrability",
      "B": "The total number of separate wing surfaces fitted to the aircraft, including canards and horizontal stabilisers",
      "C": "The structural weight of the wing assembly including spars, ribs, skin panels and fasteners"
    },
    "ans": "A"
  },
  {
    "id": "Q732",
    "num": 732,
    "q": "Higher wing loading results in:",
    "opts": {
      "A": "Has no measurable eﬀect on stalling speed, approach speed or ride quality in turbulent conditions",
      "B": "Higher stalling speed and higher approach speed, but better ride quality in turbulence",
      "C": "Produces a lower stalling speed and reduced approach speed due to the greater wing area per unit weight"
    },
    "ans": "B"
  },
  {
    "id": "Q733",
    "num": 733,
    "q": "Ground eﬀect occurs when:",
    "opts": {
      "A": "The aircraft is flying at normal cruise altitude well above the influence of any terrain or surface proximity eﬀects",
      "B": "The engine is producing maximum rated thrust during the takeoﬀ roll regardless of proximity to the ground",
      "C": "The aircraft is flying within approximately one wingspan of the ground surface, which reduces induced drag and increases lift"
    },
    "ans": "C"
  },
  {
    "id": "Q734",
    "num": 734,
    "q": "In ground eﬀect:",
    "opts": {
      "A": "Drag increases significantly in ground eﬀect because the ground disrupts the smooth airflow pattern beneath the wing",
      "B": "Lift decreases in ground eﬀect due to the compression of air between the wing and the runway surface",
      "C": "Induced drag is reduced because the ground interrupts the downwash and wingtip vortex formation, requiring less power to maintain flight"
    },
    "ans": "C"
  },
  {
    "id": "Q735",
    "num": 735,
    "q": "The coeﬃcient of lift at zero angle of attack for a cambered aerofoil:",
    "opts": {
      "A": "Is always zero for any aerofoil shape because lift cannot be produced without a positive angle of attack",
      "B": "Is negative for a cambered aerofoil, as the curved upper surface creates a downward force at zero incidence",
      "C": "Is positive because the camber produces lift even when the chord line is aligned with the airflow"
    },
    "ans": "C"
  },
  {
    "id": "Q736",
    "num": 736,
    "q": "The zero-lift angle of attack for a cambered aerofoil:",
    "opts": {
      "A": "Is always positive for cambered aerofoils, meaning some positive angle of attack is needed before lift is first generated",
      "B": "Is always zero degrees for all aerofoil shapes because lift only begins when the angle of attack exceeds zero",
      "C": "Is a small negative angle (typically −2° to −4°), meaning the aerofoil must be tilted nose-down before it produces zero lift"
    },
    "ans": "C"
  },
  {
    "id": "Q737",
    "num": 737,
    "q": "Tip stall on a swept wing:",
    "opts": {
      "A": "Cannot occur on swept wings because the spanwise flow component prevents any localised stall progression along the span",
      "B": "Always occurs first at the wing root on swept configurations due to higher local loading coeﬃcients",
      "C": "Occurs when the wing tips stall before the root, causing loss of aileron eﬀectiveness and potential pitch-up"
    },
    "ans": "C"
  },
  {
    "id": "Q738",
    "num": 738,
    "q": "Stall strips:",
    "opts": {
      "A": "Are fixed devices on the wing leading edge that promote root stall before tip stall to maintain aileron control",
      "B": "Are fixed devices that completely prevent stalling by maintaining attached airflow over the entire wing at all angles",
      "C": "Are moveable devices that deploy automatically from the wing leading edge when the angle of attack increases"
    },
    "ans": "A"
  },
  {
    "id": "Q739",
    "num": 739,
    "q": "A dorsal fin on the vertical stabiliser:",
    "opts": {
      "A": "Prevents sudden loss of directional stability at high angles of sideslip by maintaining airflow attachment",
      "B": "Reduces lift by disrupting the airflow pattern over the vertical tail surface at moderate sideslip angles",
      "C": "Is purely decorative and serves no aerodynamic function, being added for aesthetic reasons on commercial aircraft"
    },
    "ans": "A"
  },
  {
    "id": "Q740",
    "num": 740,
    "q": "Wing fences:",
    "opts": {
      "A": "Are vertical plates on the wing upper surface that prevent spanwise airflow migration and control the spread of separated flow",
      "B": "Are spanwise slots cut into the wing upper surface that energise the boundary layer and generate additional lift at high angles of attack",
      "C": "Are chordwise plates mounted only on propeller-driven aircraft to redirect slipstream airflow across the wing upper surface evenly"
    },
    "ans": "A"
  },
  {
    "id": "Q741",
    "num": 741,
    "q": "The eﬀect of wing sweep on stall:",
    "opts": {
      "A": "Swept wings tend to stall at the tips first due to spanwise flow component, which is undesirable",
      "B": "Wing sweep has no significant eﬀect on stall pattern or stall progression across the span",
      "C": "Swept wings always stall at the root first, which provides good aileron control throughout the stall"
    },
    "ans": "A"
  },
  {
    "id": "Q742",
    "num": 742,
    "q": "Slot and slat devices on the leading edge:",
    "opts": {
      "A": "Only function eﬀectively at high speed where the dynamic pressure is suﬃcient to energise the boundary layer through the slot",
      "B": "Allow higher angles of attack before stalling by directing high-energy air over the upper surface through a gap",
      "C": "Reduce the maximum achievable angle of attack by disrupting the laminar flow along the upper wing surface"
    },
    "ans": "B"
  },
  {
    "id": "Q743",
    "num": 743,
    "q": "The stall warning system typically uses:",
    "opts": {
      "A": "Only airspeed indications from the pitot-static system, which compare current speed against a fixed reference stall speed",
      "B": "An angle of attack vane or sensor that triggers a warning (stick shaker, horn) before the aircraft reaches the critical AoA",
      "C": "Pilot observation alone, relying on visual cues and control feel to detect the approaching stall condition"
    },
    "ans": "B"
  },
  {
    "id": "Q744",
    "num": 744,
    "q": "Aerodynamic balance of control surfaces:",
    "opts": {
      "A": "Has no practical purpose in modern aircraft design because powered hydraulic controls have eliminated the need for aerodynamic balancing",
      "B": "Reduces the hinge moment (pilot eﬀort) needed to move the control surface by placing some area ahead of the hinge line",
      "C": "Increases pilot eﬀort by adding mass ahead of the hinge line that the pilot must overcome during deflection"
    },
    "ans": "B"
  },
  {
    "id": "Q745",
    "num": 745,
    "q": "A horn balance on a control surface:",
    "opts": {
      "A": "Is an instrument that measures the angular deflection of the control surface relative to the neutral streamline position in flight",
      "B": "Is an audible warning device mounted in the cockpit that alerts the pilot when control surface loads are approaching design limits",
      "C": "Extends part of the surface ahead of the hinge line at the tip, providing aerodynamic balancing to reduce control forces"
    },
    "ans": "C"
  },
  {
    "id": "Q746",
    "num": 746,
    "q": "Tab balancing (servo tab, balance tab):",
    "opts": {
      "A": "Uses a small auxiliary surface on the trailing edge of the control surface to assist movement and reduce pilot control forces",
      "B": "Functions solely as a pitch trim device that adjusts the neutral position of the elevator for hands-oﬀ cruise flight",
      "C": "Engages a mechanical locking mechanism to hold the primary control surface rigidly in its current deflection angle during flight"
    },
    "ans": "A"
  },
  {
    "id": "Q747",
    "num": 747,
    "q": "Profile drag coeﬃcient (CDp):",
    "opts": {
      "A": "Decreases steadily with increasing angle of attack because a thinner boundary layer forms on the upper surface",
      "B": "Increases with angle of attack due to increased form drag and eventually massive flow separation at the stall",
      "C": "Remains constant at all angles of attack since the profile shape does not change during flight manoeuvres"
    },
    "ans": "B"
  },
  {
    "id": "Q748",
    "num": 748,
    "q": "The drag bucket:",
    "opts": {
      "A": "Is the range of low angle of attack where laminar-flow aerofoils achieve their minimum drag coeﬃcient",
      "B": "Is a physical container built into the wing root structure for collecting foreign object debris during flight",
      "C": "Is the maximum drag coeﬃcient point on the aerofoil polar curve"
    },
    "ans": "A"
  },
  {
    "id": "Q749",
    "num": 749,
    "q": "Span eﬃciency factor (Oswald factor, e):",
    "opts": {
      "A": "Accounts for the non-ideal lift distribution of a real wing — it is less than 1.0, indicating higher induced drag than an ideal elliptical wing",
      "B": "Only applies to delta wing configurations where the vortex lift from the leading edge creates a non-elliptical spanwise loading",
      "C": "Is always exactly 1.0 for real wings in flight because modern computational design optimises the lift distribution to be elliptical"
    },
    "ans": "A"
  },
  {
    "id": "Q750",
    "num": 750,
    "q": "Total drag coeﬃcient (CD) is:",
    "opts": {
      "A": "CD = CDp + CDi, where CDp is profile (parasite) drag coeﬃcient and CDi is induced drag coeﬃcient",
      "B": "CD equals the thrust coeﬃcient minus the lift coeﬃcient divided by the wing planform reference area",
      "C": "CD equals CL multiplied by the wing area then divided by the dynamic pressure acting on the airframe"
    },
    "ans": "A"
  },
  {
    "id": "Q751",
    "num": 751,
    "q": "Induced drag coeﬃcient (CDi) is related to CL by:",
    "opts": {
      "A": "CDi remains at a fixed value regardless of changes in the lift coeﬃcient, because it depends only on parasite drag",
      "B": "CDi = CL / AR, a simple linear ratio between the lift coeﬃcient and the wing aspect ratio with no squared term",
      "C": "CDi = CL² / (π × AR × e), showing that induced drag increases with the square of the lift coeﬃcient"
    },
    "ans": "C"
  },
  {
    "id": "Q752",
    "num": 752,
    "q": "The aerodynamic centre of a subsonic wing:",
    "opts": {
      "A": "Is located at the 50% chord point from the leading edge, coinciding with the maximum thickness position of the aerofoil",
      "B": "Is located at approximately 25% of the chord from the leading edge — the pitching moment about this point is constant",
      "C": "Shifts forward and aft along the chord as the angle of attack changes, following the centre of pressure movement closely"
    },
    "ans": "B"
  },
  {
    "id": "Q753",
    "num": 753,
    "q": "Streamlines around an aerofoil:",
    "opts": {
      "A": "Are lines tangent to the velocity vector at every point in the flow, showing the direction of airflow",
      "B": "Only exist within the thin boundary layer region directly adjacent to the aerofoil surface during attached flow conditions",
      "C": "Are always straight and parallel regardless of the aerofoil shape, angle of attack or flow velocity"
    },
    "ans": "A"
  },
  {
    "id": "Q754",
    "num": 754,
    "q": "Venturi eﬀect relates to aerofoils because:",
    "opts": {
      "A": "The Venturi principle applies only to incompressible liquids flowing through enclosed pipes and has no relevance to gas flow around aerofoils",
      "B": "Air accelerating through a constriction (like the narrowing over a cambered upper surface) decreases in pressure — the same principle generates lift",
      "C": "The Venturi eﬀect has no relationship to aerofoil theory because the air above a wing is not confined within a physical channel"
    },
    "ans": "B"
  },
  {
    "id": "Q755",
    "num": 755,
    "q": "The Kutta condition:",
    "opts": {
      "A": "Only applies to symmetrical aerofoils with zero camber operating at low angles of attack",
      "B": "States that the airflow must leave the trailing edge smoothly, establishing the circulation needed for lift generation",
      "C": "States that the airflow always stagnates completely at the trailing edge before separating from both surfaces"
    },
    "ans": "B"
  },
  {
    "id": "Q756",
    "num": 756,
    "q": "Circulation theory of lift:",
    "opts": {
      "A": "States that lift is generated solely by air molecules striking the lower surface of the wing and bouncing downward at an angle",
      "B": "Explains lift as the result of a circulatory flow pattern around the aerofoil superimposed on the free stream, creating a pressure diﬀerence",
      "C": "Only applies to supersonic flight regimes above Mach 1.0 where shock waves dominate the flow pattern around the aerofoil"
    },
    "ans": "B"
  },
  {
    "id": "Q757",
    "num": 757,
    "q": "The starting vortex:",
    "opts": {
      "A": "Is a theoretical vortex predicted by the Kutta condition that exists only in mathematical models and does not form in actual viscous airflow over wings",
      "B": "Is a vortex shed from the trailing edge when the aerofoil begins to move, equal and opposite to the bound circulation — it is predicted by Kelvin's theorem",
      "C": "Is a vortex that forms at the leading edge of the aerofoil when circulation is first established and then remains attached to the wing throughout flight"
    },
    "ans": "B"
  },
  {
    "id": "Q758",
    "num": 758,
    "q": "The bound vortex on a wing:",
    "opts": {
      "A": "Is a physical rotating air mass trapped on the upper wing surface that dissipates beyond the wingtip region",
      "B": "Only forms during supersonic flight regimes and has no relevance to subsonic lift generation on conventional wings",
      "C": "Is the theoretical circulation around the wing that generates lift — it is part of the horseshoe vortex system"
    },
    "ans": "C"
  },
  {
    "id": "Q759",
    "num": 759,
    "q": "The horseshoe vortex system:",
    "opts": {
      "A": "Consists of the bound vortex (along the wing span), the two trailing tip vortices and the starting vortex — it models the complete circulation producing lift",
      "B": "Only applies to propeller-driven aircraft where the rotating blades create a vortex system similar to a horseshoe shape",
      "C": "Is only the wingtip vortices trailing behind each wing, without including any bound vortex along the span or starting vortex"
    },
    "ans": "A"
  },
  {
    "id": "Q760",
    "num": 760,
    "q": "Lift per unit span on an infinite wing:",
    "opts": {
      "A": "Only depends on the total wing planform area and is independent of airspeed or circulation around the section",
      "B": "Is calculated from the circulation theory as L = ρVΓ, where Γ is the circulation strength (Kutta-Joukowski theorem)",
      "C": "Does not depend on the freestream airspeed and is governed entirely by the wing chord and angle of attack"
    },
    "ans": "B"
  },
  {
    "id": "Q761",
    "num": 761,
    "q": "Aspect ratio eﬀect on CL vs alpha curve:",
    "opts": {
      "A": "Higher AR wings have a steeper lift curve slope (more CL per degree of AoA) and reach CLmax at a lower angle of attack",
      "B": "Higher AR wings produce a flatter lift curve slope with less CL generated per degree of alpha, but they achieve a significantly higher CLmax before stalling occurs",
      "C": "Lower AR wings have a steeper lift curve slope and generate more lift per degree of angle of attack, reaching CLmax at a much higher stalling angle"
    },
    "ans": "A"
  },
  {
    "id": "Q762",
    "num": 762,
    "q": "A delta wing:",
    "opts": {
      "A": "Has a rectangular or straight-edged planform with a relatively high aspect ratio — it is best suited for lowspeed subsonic cruise",
      "B": "Has a triangular planform with very low aspect ratio — it can reach high angles of attack with vortex lift before stalling",
      "C": "Cannot generate any vortex lift because the leading-edge sweep angle is too shallow to produce stable vortex structures over the upper surface"
    },
    "ans": "B"
  },
  {
    "id": "Q763",
    "num": 763,
    "q": "Vortex lift on delta wings:",
    "opts": {
      "A": "Is generated by strong leading-edge vortices that create low pressure on the upper surface at high angles of attack",
      "B": "Is aerodynamically identical to conventional lift produced by cambered aerofoils through circulation and pressure distribution diﬀerences",
      "C": "Does not develop on delta wing planforms because the sharp leading edge prevents any stable vortex formation"
    },
    "ans": "A"
  },
  {
    "id": "Q764",
    "num": 764,
    "q": "The Coanda eﬀect:",
    "opts": {
      "A": "Only occurs with water flowing over solid surfaces, as the viscosity of air is too low to produce any measurable jet attachment along curved bodies",
      "B": "Is the tendency of a fluid jet to follow a curved surface, which contributes to airflow attachment on the upper surface of a wing",
      "C": "Is the opposite of Bernoulli's principle, causing high-velocity flow regions to have increased static pressure rather than decreased pressure on curved surfaces"
    },
    "ans": "B"
  },
  {
    "id": "Q765",
    "num": 765,
    "q": "Flap extension increases both lift and drag because:",
    "opts": {
      "A": "The increased camber raises CLmax but also increases the pressure diﬀerence and wake turbulence, raising drag",
      "B": "Flaps decrease both the lift coeﬃcient and the overall drag coeﬃcient simultaneously",
      "C": "Flaps only increase the lift coeﬃcient without producing any additional drag penalty"
    },
    "ans": "A"
  },
  {
    "id": "Q766",
    "num": 766,
    "q": "The zero-lift drag coeﬃcient (CD0):",
    "opts": {
      "A": "Is the drag coeﬃcient when no lift is being produced — it represents the minimum parasite drag of the aircraft",
      "B": "Is always equal to zero because at zero lift there can be no aerodynamic force acting on the aircraft surfaces",
      "C": "Is the same as the induced drag coeﬃcient, both representing the drag due to the generation of lift by the wing"
    },
    "ans": "A"
  },
  {
    "id": "Q767",
    "num": 767,
    "q": "Minimum drag speed:",
    "opts": {
      "A": "Is the speed at which total drag is minimum, occurring where parasite drag equals induced drag on the drag versus speed curve",
      "B": "Is the maximum speed achievable in level flight, occurring at the point where available thrust equals total aerodynamic drag on the curve",
      "C": "Is always equal to the stalling speed, because minimum drag only occurs when the wing is operating at its critical angle of attack"
    },
    "ans": "A"
  },
  {
    "id": "Q768",
    "num": 768,
    "q": "The polar equation of the drag polar:",
    "opts": {
      "A": "Is CD = CL multiplied by AR, representing the product of the lift coeﬃcient and the wing aspect ratio for any flight condition",
      "B": "Is CD = CD0 minus CL, showing that total drag decreases linearly as the lift coeﬃcient increases during normal flight",
      "C": "Is CD = CD0 + CL²/(π·e·AR), showing total drag as a function of the zero-lift drag coeﬃcient and the induced drag term"
    },
    "ans": "C"
  },
  {
    "id": "Q769",
    "num": 769,
    "q": "The Mach number eﬀect on CL:",
    "opts": {
      "A": "Above Mcrit, shock waves disrupt the pressure distribution, potentially reducing CL and causing a sudden change in pitching moment",
      "B": "Above Mcrit, shock waves have no eﬀect on CL because the pressure distribution remains unchanged through the transonic range",
      "C": "Mach number has no influence on CL since lift depends only on angle of attack and wing area, not on compressibility eﬀects"
    },
    "ans": "A"
  },
  {
    "id": "Q770",
    "num": 770,
    "q": "Wake turbulence behind a large aircraft:",
    "opts": {
      "A": "Is harmless to all following aircraft regardless of size, as the vortices dissipate within a few seconds of formation",
      "B": "Only exists at high altitude cruise levels where the air density is low enough for vortex formation to occur",
      "C": "Is caused by strong wingtip vortices that can roll a following smaller aircraft — separation distances are required"
    },
    "ans": "C"
  },
  {
    "id": "Q771",
    "num": 771,
    "q": "Wake turbulence is greatest:",
    "opts": {
      "A": "Behind heavy, slow, clean-configured aircraft (e.g., heavy jets on approach before landing gear and flap extension)",
      "B": "When the aircraft has flaps extended and landing gear deployed in the landing configuration",
      "C": "Behind light aircraft flying at high speed in clean aerodynamic configuration"
    },
    "ans": "A"
  },
  {
    "id": "Q772",
    "num": 772,
    "q": "The thickness-to-chord ratio of an aerofoil:",
    "opts": {
      "A": "Has no significant aerodynamic eﬀect on lift, drag or structural requirements of the wing design",
      "B": "Should always be made as thin as possible to minimise drag regardless of the required lift or structural considerations",
      "C": "Aﬀects the maximum lift coeﬃcient, drag characteristics and structural strength — thicker aerofoils can provide higher CLmax but more drag"
    },
    "ans": "C"
  },
  {
    "id": "Q773",
    "num": 773,
    "q": "A supercritical aerofoil has:",
    "opts": {
      "A": "No camber whatsoever, using a perfectly symmetrical profile to minimise wave drag in transonic flight conditions",
      "B": "A relatively flat upper surface to reduce the strength of shock waves at transonic speeds, delaying drag rise",
      "C": "A highly cambered upper surface with pronounced convex curvature that strengthens shock waves at transonic Mach numbers"
    },
    "ans": "B"
  },
  {
    "id": "Q774",
    "num": 774,
    "q": "The critical pressure coeﬃcient:",
    "opts": {
      "A": "Is the pressure coeﬃcient at which the boundary layer transitions from laminar to turbulent flow regardless of the local Mach number",
      "B": "Is always equal to 1.0 for any aerofoil shape because it is defined by the stagnation pressure at the leading edge of the wing",
      "C": "Is the pressure coeﬃcient at which the local airflow velocity reaches Mach 1.0 — exceeding this causes shock wave formation"
    },
    "ans": "C"
  },
  {
    "id": "Q775",
    "num": 775,
    "q": "Wave drag:",
    "opts": {
      "A": "Is the drag caused by shock wave formation at transonic and supersonic speeds — it is a component of pressure drag",
      "B": "Is the drag caused by ocean surface waves interacting with the lower fuselage during low-altitude maritime flight operations",
      "C": "Only occurs at subsonic speeds below the critical Mach number, where compressibility eﬀects first become measurable on the airframe"
    },
    "ans": "A"
  },
  {
    "id": "Q776",
    "num": 776,
    "q": "The drag divergence Mach number:",
    "opts": {
      "A": "Is the Mach number at which drag begins to rise sharply due to extensive shock wave formation, typically slightly above Mcrit",
      "B": "Is below Mcrit, occurring at a lower Mach number where compressibility eﬀects first become detectable in wind tunnel tests",
      "C": "Is always Mach 1.0 for all aircraft types, since drag rise only begins when the freestream flow becomes fully supersonic"
    },
    "ans": "A"
  },
  {
    "id": "Q777",
    "num": 777,
    "q": "Lift augmentation by boundary layer control:",
    "opts": {
      "A": "Produces no measurable increase in maximum lift coeﬃcient because the boundary layer state does not influence CLmax",
      "B": "Relies exclusively on mechanical high-lift devices such as flaps and slats, with no use of pneumatic methods",
      "C": "Includes blowing and suction techniques that energise or remove the boundary layer to delay separation and increase CLmax"
    },
    "ans": "C"
  },
  {
    "id": "Q778",
    "num": 778,
    "q": "The lift curve slope for a thin aerofoil (in radians):",
    "opts": {
      "A": "Is approximately 2π per radian (or about 0.11 per degree) for an infinite wing in incompressible flow",
      "B": "Varies unpredictably with each individual aerofoil profile, making theoretical prediction of lift impossible without testing",
      "C": "Is always exactly 1.0 per radian for every aerofoil, regardless of thickness, camber or flow conditions"
    },
    "ans": "A"
  },
  {
    "id": "Q779",
    "num": 779,
    "q": "Interference drag is:",
    "opts": {
      "A": "Is only relevant at supersonic speeds when the shock wave interactions between components create additional wave drag",
      "B": "Is the extra drag produced at a junction where the airflows around two adjoining aircraft components disturb each other",
      "C": "Is a theoretical concept that has been disproven and does not measurably contribute to an aircraft's total drag coeﬃcient"
    },
    "ans": "B"
  },
  {
    "id": "Q780",
    "num": 780,
    "q": "A laminar flow aerofoil:",
    "opts": {
      "A": "Is designed with the point of maximum thickness at approximately 10% of chord to promote early transition to turbulent flow",
      "B": "Cannot achieve or sustain laminar flow over any portion of its surface due to the inherent instability of the boundary layer",
      "C": "Is designed with the maximum thickness point further aft (40–50% chord) to maintain laminar flow over a larger portion, reducing skin friction"
    },
    "ans": "C"
  },
  {
    "id": "Q781",
    "num": 781,
    "q": "Surface roughness on the leading edge:",
    "opts": {
      "A": "Promotes early transition from laminar to turbulent flow, increasing skin friction drag and potentially reducing maximum lift",
      "B": "Delays transition from laminar to turbulent flow by smoothing out disturbances in the boundary layer near the leading edge",
      "C": "Has no measurable eﬀect on boundary layer behaviour because the flow is determined solely by the aerofoil's overall shape"
    },
    "ans": "A"
  },
  {
    "id": "Q782",
    "num": 782,
    "q": "Pressure recovery on the aft portion of an aerofoil:",
    "opts": {
      "A": "Accelerates the airflow further as it passes over the rear section of the aerofoil, continuing to reduce the local static pressure",
      "B": "Is a phenomenon that applies only to high-speed compressible flow and does not occur on conventional subsonic aircraft wing sections",
      "C": "Is the region where pressure increases back toward ambient as the flow decelerates — adverse pressure gradient in this region can cause separation"
    },
    "ans": "C"
  },
  {
    "id": "Q783",
    "num": 783,
    "q": "The adverse pressure gradient:",
    "opts": {
      "A": "Occurs where pressure increases in the direction of flow, opposing the flow and potentially causing boundary layer separation",
      "B": "Occurs in regions where the static pressure decreases in the flow direction, accelerating the boundary layer fluid",
      "C": "Has no eﬀect on whether the flow remains attached to the surface or separates from the aerofoil contour"
    },
    "ans": "A"
  },
  {
    "id": "Q784",
    "num": 784,
    "q": "The favourable pressure gradient:",
    "opts": {
      "A": "Occurs where pressure decreases in the direction of flow, accelerating the flow and keeping the boundary layer thin and attached",
      "B": "Occurs where static pressure increases in the flow direction, which accelerates the airflow and causes early boundary layer separation from the surface",
      "C": "Only occurs at supersonic speeds where expansion fans create regions of decreasing pressure that influence boundary layer transition downstream"
    },
    "ans": "A"
  },
  {
    "id": "Q785",
    "num": 785,
    "q": "Aspect ratio is defined as:",
    "opts": {
      "A": "AR = b²/S or equivalently AR = b/c̄, where b is wingspan, S is wing area and c̄ is mean chord",
      "B": "AR = thickness/chord, relating the wing's structural depth to its fore-and-aft dimension for strength calculations",
      "C": "AR = chord/span, which is the inverse of the correct relationship and would decrease as wingspan increases"
    },
    "ans": "A"
  },
  {
    "id": "Q786",
    "num": 786,
    "q": "Low aspect ratio wings:",
    "opts": {
      "A": "Have higher induced drag for a given lift coeﬃcient, but are structurally stronger and better suited for highspeed and manoeuvring flight",
      "B": "Are always more eﬃcient than high aspect ratio wings at all speeds because the shorter span reduces bending loads and structural weight penalties",
      "C": "Have lower induced drag per unit lift than high aspect ratio wings due to the stronger tip vortex circulation at the shorter wingspan"
    },
    "ans": "A"
  },
  {
    "id": "Q787",
    "num": 787,
    "q": "A flying wing (blended wing body):",
    "opts": {
      "A": "Eliminates the fuselage, integrating the payload into the wing to reduce parasite drag and improve aerodynamic eﬃciency",
      "B": "Produces more parasite drag than a conventional fuselage-wing arrangement due to its thick airfoil profile requirements",
      "C": "Requires a separate tail section and cannot integrate passenger cabin volume into the wing structure eﬀectively"
    },
    "ans": "A"
  },
  {
    "id": "Q788",
    "num": 788,
    "q": "The trailing vortex sheet:",
    "opts": {
      "A": "Exists only in the immediate vicinity of the wingtips and does not form along the inboard sections of the trailing edge span",
      "B": "Is the sheet of vorticity shed from the entire trailing edge of the wing that rolls up into the two strong tip vortices downstream",
      "C": "Is a purely theoretical concept that produces no measurable contribution to the induced drag or downwash experienced by following aircraft"
    },
    "ans": "B"
  },
  {
    "id": "Q789",
    "num": 789,
    "q": "Tip tanks (fuel tanks at wing tips):",
    "opts": {
      "A": "Have no measurable aerodynamic eﬀect because the mass at the tips is too small to influence the overall airflow pattern around the wing",
      "B": "Increase induced drag by adding weight outboard that shifts the spanwise lift distribution away from the elliptical ideal",
      "C": "Can reduce induced drag by eﬀectively increasing the span and modifying the spanwise lift distribution near the tips"
    },
    "ans": "C"
  },
  {
    "id": "Q790",
    "num": 790,
    "q": "Geometric twist versus aerodynamic twist:",
    "opts": {
      "A": "They are identical concepts with diﬀerent names — both refer to physically rotating the wing sections along the span to modify the lift distribution",
      "B": "Neither type of twist has any meaningful eﬀect on the spanwise lift distribution, as the overall wing planform shape is the only determining factor",
      "C": "Geometric twist is physical rotation of the aerofoil sections along the span; aerodynamic twist involves changing the aerofoil section shape"
    },
    "ans": "C"
  },
  {
    "id": "Q791",
    "num": 791,
    "q": "The Cl (section lift coeﬃcient) of an aerofoil:",
    "opts": {
      "A": "Applies to a 2D aerofoil section (infinite span), while CL applies to the 3D finite wing — CL is lower than Cl due to 3D eﬀects",
      "B": "Applies only to supersonic flow regimes where the shock wave structure around the aerofoil is dominant and subsonic lift equations no longer hold",
      "C": "Is always higher in value than the 3D wing CL because the finite span accelerates spanwise flow and increases the local circulation at each section"
    },
    "ans": "A"
  },
  {
    "id": "Q792",
    "num": 792,
    "q": "Drag count:",
    "opts": {
      "A": "Is a unit of drag coeﬃcient equal to one ten-thousandth of a CD (1 count = 0.0001 CD), commonly used to discuss small drag changes",
      "B": "Is the total number of individual drag-producing components and excrescences counted during an aerodynamic audit of the aircraft configuration",
      "C": "Is the total drag force measured in newtons acting on the aircraft at a given flight condition and airspeed"
    },
    "ans": "A"
  },
  {
    "id": "Q793",
    "num": 793,
    "q": "Spanwise flow on a swept wing:",
    "opts": {
      "A": "Flows from the wingtip inward toward the root due to the higher pressure at the tip compared to the fuselage junction region",
      "B": "Causes the boundary layer to migrate from root to tip, thickening the tip boundary layer and promoting tip stall",
      "C": "Does not occur on swept wings because the sweep angle prevents any cross-flow component from developing in the boundary layer"
    },
    "ans": "B"
  },
  {
    "id": "Q794",
    "num": 794,
    "q": "A boundary layer fence on a swept wing:",
    "opts": {
      "A": "Generates additional lift by redirecting the spanwise airflow into a chordwise direction that increases local circulation",
      "B": "Is only decorative on modern swept-wing transport aircraft and provides no measurable aerodynamic benefit during flight",
      "C": "Is a vertical plate on the upper surface that blocks spanwise boundary layer migration, controlling stall progression"
    },
    "ans": "C"
  },
  {
    "id": "Q795",
    "num": 795,
    "q": "The stagnation point moves:",
    "opts": {
      "A": "Downward and rearward on the lower surface as angle of attack increases, and forward and upward at negative angles",
      "B": "Upward along the leading edge as the angle of attack changes, remaining on the upper surface regardless of flow conditions",
      "C": "Forward and upward on the upper surface as angle of attack increases, and rearward and downward at negative angles of attack"
    },
    "ans": "A"
  },
  {
    "id": "Q796",
    "num": 796,
    "q": "Skin friction coeﬃcient:",
    "opts": {
      "A": "Remains at a constant value for all flow conditions regardless of Reynolds number, surface roughness or boundary layer state",
      "B": "Depends on Reynolds number and whether the flow is laminar or turbulent — turbulent boundary layers have higher skin friction",
      "C": "Is determined exclusively by the external surface colour and paint finish of the aircraft, with no dependence on flow conditions"
    },
    "ans": "B"
  },
  {
    "id": "Q797",
    "num": 797,
    "q": "The displacement thickness of the boundary layer:",
    "opts": {
      "A": "Has no physical meaning in boundary layer analysis and is only a mathematical artefact of the governing equations",
      "B": "Is the distance by which streamlines outside the boundary layer are displaced outward due to the velocity deficit within the boundary layer",
      "C": "Is defined as the total measured thickness of the boundary layer from the surface to the freestream velocity point"
    },
    "ans": "B"
  },
  {
    "id": "Q798",
    "num": 798,
    "q": "The momentum thickness of the boundary layer:",
    "opts": {
      "A": "Has no relation to the aerodynamic drag acting on the surface and is used only for heat transfer analysis purposes",
      "B": "Represents the loss of momentum within the boundary layer compared to the free stream — it is used to calculate drag",
      "C": "Is defined as exactly the same quantity as the displacement thickness, since both measure the identical boundary layer flow property"
    },
    "ans": "B"
  },
  {
    "id": "Q799",
    "num": 799,
    "q": "Form factor in drag estimation:",
    "opts": {
      "A": "Accounts for the pressure drag due to the shape of the body — bodies with more curvature and thickness have higher form factors",
      "B": "Is a correction factor used only for flat plate drag estimation and does not apply to curved threedimensional bodies like fuselages or nacelles",
      "C": "Is always equal to 1.0 regardless of body shape, because form drag is a fixed proportion of the total drag for all streamlined bodies"
    },
    "ans": "A"
  },
  {
    "id": "Q800",
    "num": 800,
    "q": "Interference drag can be reduced by:",
    "opts": {
      "A": "Removing all fairings and fillets so the airflow can pass freely between wing and fuselage junction areas",
      "B": "Using fillets (fairings) at wing-fuselage and nacelle junctions to smooth the airflow transition between components",
      "C": "Increasing the angle between intersecting components to create a sharper junction that accelerates the local airflow"
    },
    "ans": "B"
  },
  {
    "id": "Q801",
    "num": 801,
    "q": "An aerofoil at very high Reynolds numbers:",
    "opts": {
      "A": "Has no boundary layer because the extremely high Reynolds number energises the airflow enough to eliminate any velocity gradient near the surface",
      "B": "Cannot sustain any laminar flow region because high Reynolds numbers cause immediate transition to turbulence right at the leading edge stagnation point",
      "C": "Has a thin boundary layer and can maintain laminar flow further aft, though transition to turbulent flow still occurs before the trailing edge"
    },
    "ans": "C"
  },
  {
    "id": "Q802",
    "num": 802,
    "q": "Wind tunnel testing of aerofoils:",
    "opts": {
      "A": "Provides experimental data on lift, drag and pitching moment coeﬃcients at various angles of attack and Reynolds numbers",
      "B": "Only tests the structural strength and material fatigue resistance of aerofoil specimens under simulated aerodynamic loading conditions",
      "C": "Cannot measure drag forces because the balance system in a wind tunnel is only capable of resolving lift and side force components"
    },
    "ans": "A"
  },
  {
    "id": "Q803",
    "num": 803,
    "q": "Computational Fluid Dynamics (CFD):",
    "opts": {
      "A": "Cannot accurately predict drag forces on complex geometries and is only reliable for simple twodimensional flat plate flows",
      "B": "Is the same process as physical wind tunnel testing, both methods measuring forces directly on a scaled model of the aircraft",
      "C": "Uses numerical methods to solve the equations of fluid flow to predict aerodynamic forces, pressure distributions and flow patterns"
    },
    "ans": "C"
  },
  {
    "id": "Q804",
    "num": 804,
    "q": "The two-dimensional flow assumption:",
    "opts": {
      "A": "Accounts for three-dimensional eﬀects including tip vortices, finite span corrections and spanwise flow variations simultaneously",
      "B": "Simplifies analysis by assuming the aerofoil section is infinitely long (no tip eﬀects), providing baseline section data",
      "C": "Is a purely theoretical concept never applied in practical aerodynamic analysis or wind tunnel testing of aerofoil sections"
    },
    "ans": "B"
  },
  {
    "id": "Q805",
    "num": 805,
    "q": "The three-dimensional correction for finite wings:",
    "opts": {
      "A": "Accounts for the induced angle of attack and induced drag caused by tip vortices, reducing the eﬀective angle of attack",
      "B": "Is applicable only to delta wing planforms and has no relevance to rectangular, tapered or elliptical wing shapes",
      "C": "Produces results identical to a two-dimensional aerofoil analysis because span has no significant influence on lift and drag"
    },
    "ans": "A"
  },
  {
    "id": "Q806",
    "num": 806,
    "q": "An inverted aerofoil:",
    "opts": {
      "A": "Produces negative lift (downforce) — used on race cars and some aircraft components to press the vehicle toward the ground",
      "B": "Always produces positive lift in the upward direction regardless of its orientation relative to the oncoming airstream",
      "C": "Cannot produce any measurable aerodynamic force because the pressure distribution cancels out symmetrically on the upper and lower surfaces"
    },
    "ans": "A"
  },
  {
    "id": "Q807",
    "num": 807,
    "q": "The centre of pressure of a wing with flaps extended:",
    "opts": {
      "A": "Does not change when flaps are extended, because the flap acts independently of the main wing's pressure distribution",
      "B": "Shifts rearward because the additional lift is generated toward the trailing edge where the flap is located",
      "C": "Moves forward toward the leading edge because flap deflection concentrates the lift increase over the front spar region"
    },
    "ans": "B"
  },
  {
    "id": "Q808",
    "num": 808,
    "q": "Wake drag (total drag measured in the wake):",
    "opts": {
      "A": "Can be determined by measuring the momentum deficit in the wake behind the aerofoil using a wake rake survey",
      "B": "Cannot be measured directly and must always be estimated from theoretical calculations based on the aerofoil geometry",
      "C": "Is always zero in practice because the wake dissipates too rapidly to retain any measurable momentum deficit"
    },
    "ans": "A"
  },
  {
    "id": "Q809",
    "num": 809,
    "q": "A gap-sealed aileron:",
    "opts": {
      "A": "Has the gap between the aileron and the wing sealed to prevent high-pressure air from flowing through, reducing drag and improving eﬀectiveness",
      "B": "Functions identically to a Frise aileron by using a shaped leading edge to generate diﬀerential drag during deflection",
      "C": "Features a large intentional gap between the aileron and wing to ventilate the hinge area and reduce flutter tendency at high speed"
    },
    "ans": "A"
  },
  {
    "id": "Q810",
    "num": 810,
    "q": "The maximum thickness position on a conventional aerofoil:",
    "opts": {
      "A": "Is typically at 25% to 30% chord from the leading edge, aﬀecting the pressure distribution and transition point",
      "B": "Is always located at exactly 50% of the chord length from the leading edge on all conventional aerofoil profiles",
      "C": "Is found at the trailing edge where the upper and lower surfaces converge to their minimum thickness point"
    },
    "ans": "A"
  },
  {
    "id": "Q811",
    "num": 811,
    "q": "A reflex camber aerofoil:",
    "opts": {
      "A": "Has an upward curve at the trailing edge producing a nose-up pitching moment, used in flying wings and tailless aircraft for stability",
      "B": "Is identical to a standard cambered aerofoil section with a conventional trailing edge shape and similar pressure distribution",
      "C": "Has additional downward camber at the trailing edge region producing a strong nose-down pitching moment requiring a large tailplane"
    },
    "ans": "A"
  },
  {
    "id": "Q812",
    "num": 812,
    "q": "Whitcomb's area rule applied to transonic aircraft:",
    "opts": {
      "A": "Requires the total cross-sectional area distribution along the fuselage to follow a smooth curve, minimising wave drag — leading to waisted fuselages",
      "B": "Applies only to aircraft designed for sustained flight above Mach 2, where shock interactions dominate the drag characteristics completely",
      "C": "Requires the maximum cross-sectional area to be concentrated at the nose to minimise wave drag at transonic speeds"
    },
    "ans": "A"
  },
  {
    "id": "Q813",
    "num": 813,
    "q": "Shock-induced separation:",
    "opts": {
      "A": "Is a gradual process where the boundary layer slowly thickens and separates over several seconds without any sudden aerodynamic changes",
      "B": "Does not cause buﬀeting because the shock wave remains stationary and does not interact with the aircraft's control surfaces",
      "C": "Occurs when a shock wave on the wing causes the boundary layer to separate from the surface, creating a sudden increase in drag and buﬀeting"
    },
    "ans": "C"
  },
  {
    "id": "Q814",
    "num": 814,
    "q": "A normal shock on a wing surface:",
    "opts": {
      "A": "Causes a sudden increase in static pressure, decrease in velocity from supersonic to subsonic, and significant total pressure loss",
      "B": "Causes a sudden decrease in static pressure and an increase in velocity as the flow passes through the shock front region",
      "C": "Has no interaction with the boundary layer and does not influence flow separation or transition on the wing surface downstream"
    },
    "ans": "A"
  },
  {
    "id": "Q815",
    "num": 815,
    "q": "The transonic speed range:",
    "opts": {
      "A": "Extends from approximately Mach 0.75 to Mach 1.2, where mixed subsonic and supersonic flow exists around the aircraft",
      "B": "Covers the region below Mach 0.5 where compressibility eﬀects first appear on thick aerofoil sections at altitude",
      "C": "Is defined as exactly Mach 1.0 with no speed band above or below that single critical flight Mach number"
    },
    "ans": "A"
  },
  {
    "id": "Q816",
    "num": 816,
    "q": "Expansion fans (Prandtl-Meyer expansion):",
    "opts": {
      "A": "Occur when supersonic flow turns around a convex corner, causing the flow to accelerate and pressure to decrease — they are isentropic (no energy loss)",
      "B": "Cause the flow to decelerate through a sudden pressure increase as it turns around a convex corner — they are non-isentropic due to significant energy losses",
      "C": "Only occur in subsonic flow where the compressibility eﬀects allow gradual pressure changes around convex surfaces without forming shock waves or discontinuities"
    },
    "ans": "A"
  },
  {
    "id": "Q817",
    "num": 817,
    "q": "Sweepback reduces the eﬀective Mach number by:",
    "opts": {
      "A": "Making only the component of airflow perpendicular to the leading edge relevant for compressibility eﬀects — the eﬀective Mach is M × cos(sweep angle)",
      "B": "Increasing the actual freestream Mach number because the swept leading edge deflects the airflow outboard, accelerating it beyond the original flight speed component",
      "C": "Making the aircraft fly at a lower true airspeed for a given throttle setting, since the swept wing generates more drag than an equivalent straight wing"
    },
    "ans": "A"
  },
  {
    "id": "Q818",
    "num": 818,
    "q": "The sonic boom:",
    "opts": {
      "A": "Only occurs at the instant the aircraft accelerates through Mach 1 and ceases once steady supersonic flight is established",
      "B": "Is the audible noise produced by the engine exhaust gases expanding rapidly behind the aircraft at high altitude",
      "C": "Is the sound heard on the ground when the bow shock wave from a supersonic aircraft reaches the surface"
    },
    "ans": "C"
  },
  {
    "id": "Q819",
    "num": 819,
    "q": "The temperature at the stagnation point in high-speed flight:",
    "opts": {
      "A": "Remains equal to the ambient static air temperature because the kinetic heating eﬀect is negligible at all Mach numbers",
      "B": "Decreases toward absolute zero as the airspeed increases, due to the rapid expansion of air at the stagnation region",
      "C": "Increases significantly due to adiabatic compression — at Mach 2 the stagnation temperature can exceed 100°C above ambient"
    },
    "ans": "C"
  },
  {
    "id": "Q820",
    "num": 820,
    "q": "A forward-swept wing:",
    "opts": {
      "A": "Has no practical advantage over swept-back wings and is avoided in all modern aircraft designs for structural reasons",
      "B": "Always stalls at the wing tips first, resulting in loss of aileron control well before the root section stalls",
      "C": "Can delay tip stall because the root stalls first, maintaining aileron authority, but requires structural stiﬀness to prevent aeroelastic divergence"
    },
    "ans": "C"
  },
  {
    "id": "Q821",
    "num": 821,
    "q": "Blended wing body (BWB) designs:",
    "opts": {
      "A": "Follow the same conventional tube-and-wing structural layout with a distinct cylindrical fuselage and separately attached wing surfaces",
      "B": "Produce greater interference drag than conventional configurations because of the complex junction between the blended fuselage and wing",
      "C": "Integrate the fuselage and wing into a smooth shape, reducing interference drag and increasing the overall lift-to-drag ratio"
    },
    "ans": "C"
  },
  {
    "id": "Q822",
    "num": 822,
    "q": "Winglet height and shape:",
    "opts": {
      "A": "Are optimised to reduce induced drag with minimum additional profile drag and weight — taller winglets give more drag reduction up to a point",
      "B": "Must always be kept as short as possible to avoid adding excessive wetted area and structural weight to the wingtip",
      "C": "Have no measurable eﬀect on the induced drag coeﬃcient and serve mainly to improve directional stability at the tips"
    },
    "ans": "A"
  },
  {
    "id": "Q823",
    "num": 823,
    "q": "The eﬀect of trailing edge tab deflection on CL:",
    "opts": {
      "A": "Has no measurable eﬀect on CL because trailing edge tabs are too small to alter the overall pressure distribution around the aerofoil",
      "B": "A downward tab deflection increases the eﬀective camber and CL of the aerofoil section, similar to a flap but smaller in scale",
      "C": "Always decreases CL regardless of deflection direction, since the tab disrupts the smooth trailing edge flow and reduces circulation"
    },
    "ans": "B"
  },
  {
    "id": "Q824",
    "num": 824,
    "q": "Boundary layer trip strips:",
    "opts": {
      "A": "Always reduce total skin friction drag by forcing the boundary layer into laminar flow further downstream, which decreases surface shear stress across the aerofoil section",
      "B": "Are only used on wind tunnel models to simulate full-scale boundary layer behaviour and have no practical application on actual production aircraft surfaces",
      "C": "Are roughness elements intentionally placed on the surface to force transition from laminar to turbulent flow at a known location for testing or performance reasons"
    },
    "ans": "C"
  },
  {
    "id": "Q825",
    "num": 825,
    "q": "The influence of compressibility on drag divergence:",
    "opts": {
      "A": "Compressibility eﬀects have no influence on drag at any Mach number below 1.0 because the flow remains entirely subsonic throughout the entire flowfield",
      "B": "Total drag always decreases steadily with increasing Mach number as the airflow becomes more streamlined and better attached to the surfaces",
      "C": "Above Mcrit local shock waves form on the section and provoke flow separation so that total drag rises steeply at a higher drag divergence Mach number"
    },
    "ans": "C"
  },
  {
    "id": "Q826",
    "num": 826,
    "q": "In straight and level, unaccelerated flight:",
    "opts": {
      "A": "Lift equals weight, and thrust equals drag",
      "B": "Thrust exceeds drag, and lift exceeds weight.",
      "C": "Weight is greater than drag, with lift constant."
    },
    "ans": "A"
  },
  {
    "id": "Q827",
    "num": 827,
    "q": "For an aircraft to climb:",
    "opts": {
      "A": "Weight must be reduced by jettisoning fuel or payload before any sustained climb can be initiated",
      "B": "Lift must be significantly greater than weight to produce the climbing force that gains altitude during the manoeuvre",
      "C": "Thrust must exceed drag, and the excess thrust provides the climbing force, while lift continues to support weight"
    },
    "ans": "C"
  },
  {
    "id": "Q828",
    "num": 828,
    "q": "For an aircraft to descend:",
    "opts": {
      "A": "Both engines must be fully shut down so that zero thrust allows the aircraft to lose altitude under gravity alone",
      "B": "Drag exceeds thrust (or thrust is reduced), and a component of weight acts along the flight path to maintain speed",
      "C": "The total aerodynamic lift force must be reduced to exactly zero, allowing gravity to pull the aircraft downward without resistance"
    },
    "ans": "B"
  },
  {
    "id": "Q829",
    "num": 829,
    "q": "In a steady climb at constant speed:",
    "opts": {
      "A": "Lift exactly equals weight in a steady climb because the flight path angle does not aﬀect the force balance perpendicular to the wing chord",
      "B": "Lift is slightly less than weight because a component of weight acts along the flight path providing the force balanced by excess thrust",
      "C": "Lift must be greater than weight in a steady climb to provide the upward force needed to gain altitude at the constant climb rate specified"
    },
    "ans": "B"
  },
  {
    "id": "Q830",
    "num": 830,
    "q": "The rate of climb depends on:",
    "opts": {
      "A": "Only wing area, as a larger wing always produces a proportionally higher rate of climb at any given airspeed",
      "B": "Excess power (power available minus power required) — more excess power means a higher rate of climb",
      "C": "Only altitude, because the air density at a given height is the sole factor determining climb capability"
    },
    "ans": "B"
  },
  {
    "id": "Q831",
    "num": 831,
    "q": "The best rate of climb speed (Vy):",
    "opts": {
      "A": "Is always equal to stalling speed plus 10 knots regardless of aircraft configuration",
      "B": "Is the fastest speed the aircraft can safely fly during the climb phase of flight",
      "C": "Gives the greatest gain in altitude per unit time, corresponding to maximum excess power"
    },
    "ans": "C"
  },
  {
    "id": "Q832",
    "num": 832,
    "q": "The best angle of climb speed (Vx):",
    "opts": {
      "A": "Gives the greatest gain in altitude per unit horizontal distance, corresponding to maximum excess thrust",
      "B": "Is always higher than Vy at any given altitude and weight",
      "C": "Is equivalent to the normal cruising speed used in level flight operations"
    },
    "ans": "A"
  },
  {
    "id": "Q833",
    "num": 833,
    "q": "Glide ratio:",
    "opts": {
      "A": "Is always a fixed 1:1 ratio meaning the aircraft descends one unit of altitude for every unit of horizontal distance regardless of airspeed or configuration",
      "B": "Is the ratio of horizontal distance covered to altitude lost in unpowered flight — it equals the L/D ratio in still air",
      "C": "Is independent of the L/D ratio and instead depends solely on aircraft weight and wing loading at the trimmed glide condition"
    },
    "ans": "B"
  },
  {
    "id": "Q834",
    "num": 834,
    "q": "The best glide speed:",
    "opts": {
      "A": "Corresponds to the maximum airspeed the aircraft can achieve in a steep dive with idle power set",
      "B": "Is the minimum controllable airspeed just above the stall, where drag is at its lowest absolute value",
      "C": "Is the speed that gives the maximum L/D ratio, providing the greatest distance per unit of altitude lost"
    },
    "ans": "C"
  },
  {
    "id": "Q835",
    "num": 835,
    "q": "In a glide, with no engine power:",
    "opts": {
      "A": "The aircraft can only descend vertically with no forward motion when the engine is inoperative",
      "B": "The forward component of the weight vector provides the force to overcome drag and maintain airspeed",
      "C": "Lift provides both the vertical support and the forward propulsive force needed to maintain flight"
    },
    "ans": "B"
  },
  {
    "id": "Q836",
    "num": 836,
    "q": "A heavier aircraft gliding at best L/D speed:",
    "opts": {
      "A": "Glides a longer horizontal distance because the higher mass provides greater kinetic energy that sustains forward motion against drag",
      "B": "Glides a shorter distance since increased weight steepens the descent gradient and reduces the achievable glide ratio",
      "C": "Glides the same distance as a lighter one (same glide ratio) but at a higher airspeed and higher sink rate"
    },
    "ans": "C"
  },
  {
    "id": "Q837",
    "num": 837,
    "q": "The four forces acting on an aircraft in flight are:",
    "opts": {
      "A": "Lift, weight, thrust and drag",
      "B": "Lift, gravity, speed and altitude",
      "C": "Thrust, drag, power and momentum"
    },
    "ans": "A"
  },
  {
    "id": "Q838",
    "num": 838,
    "q": "Lift acts:",
    "opts": {
      "A": "Parallel to the relative airflow, acting in the same direction as the drag vector",
      "B": "Always directed vertically upward regardless of the aircraft's bank angle or flight path orientation",
      "C": "Perpendicular to the relative airflow and the wingspan, directed upward in level flight"
    },
    "ans": "C"
  },
  {
    "id": "Q839",
    "num": 839,
    "q": "Drag acts:",
    "opts": {
      "A": "Perpendicular to the relative airflow and directed downward toward the ground surface",
      "B": "Parallel and opposite to the relative airflow (rearward along the flight path)",
      "C": "Vertically downward regardless of the aircraft attitude or direction of travel"
    },
    "ans": "B"
  },
  {
    "id": "Q840",
    "num": 840,
    "q": "Weight acts:",
    "opts": {
      "A": "Acts opposite to the thrust vector along the longitudinal axis, resisting forward motion of the aircraft through the air",
      "B": "Acts perpendicular to the flight path at all times, providing the centripetal force required for any curvilinear flight trajectory",
      "C": "Vertically downward toward the centre of the Earth, through the aircraft's centre of gravity"
    },
    "ans": "C"
  },
  {
    "id": "Q841",
    "num": 841,
    "q": "In a steady-state banked turn:",
    "opts": {
      "A": "Lift must be less than weight in a banked turn because the horizontal component of lift reduces the vertical force available to support the aircraft",
      "B": "Lift must be greater than weight to provide both the vertical component (to support weight) and the horizontal component (centripetal force)",
      "C": "Lift remains equal to weight in the turn since the bank angle merely redirects the lift vector without changing its total magnitude"
    },
    "ans": "B"
  },
  {
    "id": "Q842",
    "num": 842,
    "q": "The centripetal force in a turn is provided by:",
    "opts": {
      "A": "Rudder deflection generating a side force on the vertical fin",
      "B": "Engine thrust being vectored inward toward the centre of the turn",
      "C": "The horizontal component of lift when the aircraft is banked"
    },
    "ans": "C"
  },
  {
    "id": "Q843",
    "num": 843,
    "q": "In a coordinated 60° bank turn:",
    "opts": {
      "A": "The load factor is 3G, requiring the wing to generate triple the aircraft weight in lift",
      "B": "The load factor remains 1G because banking does not change the vertical lift requirement",
      "C": "The load factor is 2G — the lift must be twice the weight to maintain altitude"
    },
    "ans": "C"
  },
  {
    "id": "Q844",
    "num": 844,
    "q": "Load factor (n or G) is:",
    "opts": {
      "A": "Is always equal to 1 in all phases of flight regardless of bank angle, speed or manoeuvring condition",
      "B": "The ratio of lift to weight (n = L/W) — in straight and level flight it is 1G",
      "C": "Is the total weight of the aircraft measured in newtons at the current flight configuration and fuel state"
    },
    "ans": "B"
  },
  {
    "id": "Q845",
    "num": 845,
    "q": "The load factor in a banked turn is:",
    "opts": {
      "A": "Equal to the bank angle divided by the aircraft weight in straight flight",
      "B": "Constant regardless of bank angle because lift always equals aircraft weight",
      "C": "Equal to 1/cos(bank angle) — as bank angle increases, load factor increases"
    },
    "ans": "C"
  },
  {
    "id": "Q846",
    "num": 846,
    "q": "At a 30° bank angle in a level turn:",
    "opts": {
      "A": "The load factor remains at 1G.",
      "B": "The load factor is approximately 1.15G",
      "C": "The load factor is approximately 2G."
    },
    "ans": "B"
  },
  {
    "id": "Q847",
    "num": 847,
    "q": "At a 45° bank angle:",
    "opts": {
      "A": "The load factor remains at 1G throughout.",
      "B": "The load factor is approximately 1.41G (√2)",
      "C": "The load factor reaches exactly 2G at 45 degrees."
    },
    "ans": "B"
  },
  {
    "id": "Q848",
    "num": 848,
    "q": "Stalling speed increases with load factor because:",
    "opts": {
      "A": "Higher load factor causes the boundary layer to separate earlier, reducing the critical angle of attack and lowering the stalling speed proportionally",
      "B": "Higher load factor means more lift is required, which requires a higher angle of attack or speed — the stalling speed increases by √n",
      "C": "Load factor aﬀects only the structural loading on the airframe but has no aerodynamic influence on the speed at which the wing stalls"
    },
    "ans": "B"
  },
  {
    "id": "Q849",
    "num": 849,
    "q": "The stalling speed in a 60° bank turn (2G):",
    "opts": {
      "A": "Is equal to the 1G stalling speed.",
      "B": "Is √2 (approximately 1.41) times the 1G stalling speed",
      "C": "Is exactly double the 1G stalling speed."
    },
    "ans": "B"
  },
  {
    "id": "Q850",
    "num": 850,
    "q": "The flight envelope (V-n diagram):",
    "opts": {
      "A": "Shows the planned route of the flight between departure and destination airports",
      "B": "Shows the relationship between airspeed and load factor, defining the safe operating limits of the aircraft",
      "C": "Shows the engine performance curves at various power settings and altitudes"
    },
    "ans": "B"
  },
  {
    "id": "Q851",
    "num": 851,
    "q": "The positive limit load factor for a normal category aircraft is:",
    "opts": {
      "A": "9G, which is the limit load factor typically reserved for aerobatic category aircraft",
      "B": "1G, representing straight and level unaccelerated flight with no manoeuvring margin",
      "C": "3.8G (the maximum positive G before structural damage may occur)"
    },
    "ans": "C"
  },
  {
    "id": "Q852",
    "num": 852,
    "q": "The positive limit load factor for a utility category aircraft is:",
    "opts": {
      "A": "2.5G",
      "B": "4.4G",
      "C": "6G"
    },
    "ans": "B"
  },
  {
    "id": "Q853",
    "num": 853,
    "q": "The positive limit load factor for an aerobatic category aircraft is:",
    "opts": {
      "A": "9G",
      "B": "6G",
      "C": "3.8G"
    },
    "ans": "B"
  },
  {
    "id": "Q854",
    "num": 854,
    "q": "The ultimate load factor is:",
    "opts": {
      "A": "Is defined as twice the limit load factor — the structure must withstand this load without any deformation whatsoever",
      "B": "1.5 times the limit load factor — the aircraft structure must withstand this without failure (but may sustain permanent deformation)",
      "C": "Is the load at which structural failure occurs immediately with no prior warning or permanent deformation"
    },
    "ans": "B"
  },
  {
    "id": "Q855",
    "num": 855,
    "q": "Exceeding the limit load factor:",
    "opts": {
      "A": "May cause permanent structural deformation — the aircraft should be inspected before further flight",
      "B": "Only matters during aerobatic flight manoeuvres and is not a concern for normal operations",
      "C": "Is always safe provided the aircraft continues to fly and the pilot maintains positive control"
    },
    "ans": "A"
  },
  {
    "id": "Q856",
    "num": 856,
    "q": "VA (manoeuvring speed) is:",
    "opts": {
      "A": "The maximum cruise speed at which the aircraft can fly continuously without exceeding structural or engine temperature limitations",
      "B": "The maximum speed at which full control deflection can be applied without exceeding the limit load factor",
      "C": "The stalling speed in the clean configuration, representing the lowest possible controllable flight speed in straight and level flight"
    },
    "ans": "B"
  },
  {
    "id": "Q857",
    "num": 857,
    "q": "Below VA:",
    "opts": {
      "A": "Structural damage will always occur with full control deflection regardless of the aircraft's current airspeed or configuration",
      "B": "The aircraft cannot stall at any speed below this limiting value",
      "C": "The aircraft will stall before the structural limit is reached when a full control input is applied"
    },
    "ans": "C"
  },
  {
    "id": "Q858",
    "num": 858,
    "q": "VNE (never exceed speed) is:",
    "opts": {
      "A": "The maximum speed the aircraft must never exceed in any phase of flight to avoid structural failure or flutter",
      "B": "The maximum speed permitted during cruise flight in still air at the aircraft's certified service ceiling",
      "C": "The speed at which the aircraft achieves the best glide ratio with all engines inoperative during descent"
    },
    "ans": "A"
  },
  {
    "id": "Q859",
    "num": 859,
    "q": "VNO (maximum structural cruising speed):",
    "opts": {
      "A": "Is the same speed as VNE, which means the aircraft may be operated up to this limit in all conditions",
      "B": "Represents the minimum speed permitted for cruise flight, below which the aircraft may not maintain adequate control authority",
      "C": "Is the speed that should not be exceeded except in smooth air — it is the upper limit for normal operations"
    },
    "ans": "C"
  },
  {
    "id": "Q860",
    "num": 860,
    "q": "Gust loads:",
    "opts": {
      "A": "Produce load factors that are independent of the aircraft's forward airspeed, since gust intensity alone determines the structural loading imposed",
      "B": "Are additional load factors imposed on the aircraft by sudden changes in wind (vertical gusts) — they increase with airspeed and gust velocity",
      "C": "Aﬀect the aircraft structure only while it is on the ground during taxiing and have no significance during airborne operations"
    },
    "ans": "B"
  },
  {
    "id": "Q861",
    "num": 861,
    "q": "The gust load factor depends on:",
    "opts": {
      "A": "Only the altitude at which the aircraft is operating, with no dependence on speed, wing loading, or gust intensity",
      "B": "Aircraft speed, wing loading, altitude (air density) and gust velocity — lighter wing loading means higher gust load factors",
      "C": "Only the physical size and gross weight of the aircraft, independent of its speed, altitude, or the atmospheric gust velocity"
    },
    "ans": "B"
  },
  {
    "id": "Q862",
    "num": 862,
    "q": "Lift augmentation devices include:",
    "opts": {
      "A": "Only ailerons, which modify the spanwise lift distribution for roll control purposes",
      "B": "Trailing edge flaps, leading edge slats/slots, Krueger flaps and blown flaps",
      "C": "Only spoilers, which dump lift on one wing to initiate a rolling moment"
    },
    "ans": "B"
  },
  {
    "id": "Q863",
    "num": 863,
    "q": "Trailing edge flaps increase lift by:",
    "opts": {
      "A": "Reducing the eﬀective wing area, which forces higher dynamic pressure across the remaining surface to maintain the required total lift",
      "B": "Increasing the eﬀective camber and sometimes the wing area, allowing lower approach speeds",
      "C": "Decreasing the overall camber of the wing section, which reduces the pressure diﬀerential and requires higher approach speeds"
    },
    "ans": "B"
  },
  {
    "id": "Q864",
    "num": 864,
    "q": "Plain flaps:",
    "opts": {
      "A": "Slide rearward along tracks to increase the eﬀective wing chord area without changing the section camber significantly",
      "B": "Are slotted devices that channel high-energy air from below the wing to delay flow separation on the flap surface",
      "C": "Hinge downward from the trailing edge, increasing camber and CL but also adding significant drag at large deflections"
    },
    "ans": "C"
  },
  {
    "id": "Q865",
    "num": 865,
    "q": "Split flaps:",
    "opts": {
      "A": "Deflect from the upper surface only, creating a spoiler eﬀect that reduces lift while increasing drag significantly",
      "B": "Operate identically to plain flaps, producing the same lift and drag characteristics at all deflection angles",
      "C": "Deflect from the lower surface only, producing high drag with good lift — useful for steepening the approach"
    },
    "ans": "C"
  },
  {
    "id": "Q866",
    "num": 866,
    "q": "Slotted flaps:",
    "opts": {
      "A": "Have a gap (slot) between the flap and the wing that directs high-energy air over the flap surface, delaying separation and producing higher CL",
      "B": "Only produce additional drag without any lift increase, because the slot bleeds energy from the upper surface boundary layer",
      "C": "Have no gap between the flap and the wing, functioning as a simple plain flap that rotates about a fixed hinge point"
    },
    "ans": "A"
  },
  {
    "id": "Q867",
    "num": 867,
    "q": "Fowler flaps:",
    "opts": {
      "A": "Only deflect downward from the trailing edge, increasing camber but not adding any additional wing chord or area",
      "B": "Move rearward and downward, increasing both camber and wing area for the highest CL increase of all flap types",
      "C": "Decrease wing area when deployed because the rearward translation of the flap creates a gap that reduces eﬀective span"
    },
    "ans": "B"
  },
  {
    "id": "Q868",
    "num": 868,
    "q": "Double- and triple-slotted Fowler flaps:",
    "opts": {
      "A": "Are simple mechanisms used only on light aircraft where the required lift augmentation for landing is relatively modest",
      "B": "Provide maximum lift augmentation by combining area increase, camber increase and boundary layer energising through multiple slots",
      "C": "Are mechanically simpler than plain flaps because they eliminate the need for complex actuation linkages"
    },
    "ans": "B"
  },
  {
    "id": "Q869",
    "num": 869,
    "q": "Leading edge slats:",
    "opts": {
      "A": "Are hinged panels fitted to the trailing edge of the wing that deflect downward to increase camber during approach",
      "B": "Decrease the maximum usable angle of attack by disturbing the upper surface airflow and promoting earlier boundary layer separation",
      "C": "Are moveable surfaces on the leading edge that extend forward to create a slot, allowing higher angles of attack before stalling"
    },
    "ans": "C"
  },
  {
    "id": "Q870",
    "num": 870,
    "q": "A fixed leading edge slot:",
    "opts": {
      "A": "Is a permanent gap between the wing leading edge and a small auxiliary aerofoil that energises the upper surface airflow to delay stalling",
      "B": "Is a moveable slat mechanism that retracts flush with the wing leading edge at high speed and deploys automatically at low speed",
      "C": "Decreases the maximum attainable lift coeﬃcient at all angles of attack by disrupting the smooth airflow over the wing upper surface"
    },
    "ans": "A"
  },
  {
    "id": "Q871",
    "num": 871,
    "q": "Krueger flaps:",
    "opts": {
      "A": "Are identical in function to automatic leading edge slats that deploy under aerodynamic load at high angles of attack",
      "B": "Are trailing edge high-lift devices that hinge downward from the rear spar to increase the eﬀective chord length of the wing",
      "C": "Are leading edge devices that hinge down and forward from the lower surface of the wing leading edge, increasing camber"
    },
    "ans": "C"
  },
  {
    "id": "Q872",
    "num": 872,
    "q": "Spoilers:",
    "opts": {
      "A": "Are panels on the upper wing surface that deploy upward to disrupt (spoil) the lift and increase drag",
      "B": "Are hinged panels mounted on the lower wing surface that deploy downward into the airstream to increase profile drag",
      "C": "Increase the total wing lift coeﬃcient when deployed by creating a higher pressure diﬀerential across the wing section"
    },
    "ans": "A"
  },
  {
    "id": "Q873",
    "num": 873,
    "q": "Roll spoilers (flight spoilers):",
    "opts": {
      "A": "Deploy asymmetrically to assist ailerons in roll control by reducing lift on the descending wing",
      "B": "Deploy symmetrically on both wings simultaneously to act as speed brakes during descent",
      "C": "Are only used during landing rollout to dump lift and improve braking eﬀectiveness on the runway"
    },
    "ans": "A"
  },
  {
    "id": "Q874",
    "num": 874,
    "q": "Ground spoilers (lift dumpers):",
    "opts": {
      "A": "Are primarily used during flight as in-flight speed brakes to reduce airspeed rapidly during descent and approach phases",
      "B": "Increase the total wing lift on touchdown by redirecting airflow over the upper surface to restore pressure recovery",
      "C": "Deploy symmetrically on touchdown to destroy remaining lift, increase drag and put weight on the wheels for eﬀective braking"
    },
    "ans": "C"
  },
  {
    "id": "Q875",
    "num": 875,
    "q": "Speed brakes:",
    "opts": {
      "A": "Are aerodynamic surfaces identical to trailing edge flaps that increase both lift and drag simultaneously during the approach phase",
      "B": "Are deployed to increase the maximum lift coeﬃcient of the wing, allowing lower approach and landing speeds",
      "C": "Are devices that increase drag to reduce airspeed or increase descent rate without significantly aﬀecting lift"
    },
    "ans": "C"
  },
  {
    "id": "Q876",
    "num": 876,
    "q": "The eﬀect of flap extension on stalling speed:",
    "opts": {
      "A": "Has no measurable eﬀect on the stalling speed because the stall is determined solely by the wing planform area and weight",
      "B": "Increases the stalling speed because the additional drag from extended flaps requires higher velocity to maintain controlled flight",
      "C": "Decreases the stalling speed because flaps increase the maximum CL, allowing the wing to produce the required lift at a lower speed"
    },
    "ans": "C"
  },
  {
    "id": "Q877",
    "num": 877,
    "q": "The eﬀect of flap extension on drag:",
    "opts": {
      "A": "Decreases drag because the extended surface redirects airflow more eﬃciently around the wing",
      "B": "Increases drag — the amount depends on flap type and deflection angle",
      "C": "Has no measurable eﬀect on the total drag of the aircraft at any deflection angle"
    },
    "ans": "B"
  },
  {
    "id": "Q878",
    "num": 878,
    "q": "Using flaps on takeoﬀ:",
    "opts": {
      "A": "Is never done on modern transport category aircraft because flaps create excessive drag that prevents acceleration during the ground roll",
      "B": "Increases lift at lower speeds allowing shorter takeoﬀ runs, but not full flap as the extra drag would reduce climb performance",
      "C": "Always uses full flap deflection to maximise lift, since the additional drag is oﬀset by the increased thrust from takeoﬀ power settings"
    },
    "ans": "B"
  },
  {
    "id": "Q879",
    "num": 879,
    "q": "Power-oﬀ stall versus power-on stall:",
    "opts": {
      "A": "Power-on stalling speed is higher because the propeller slipstream increases the eﬀective airspeed over the wing",
      "B": "Power-on stalling speed is lower because the vertical component of thrust helps support the aircraft weight, reducing the lift requirement",
      "C": "Power setting has no aerodynamic eﬀect on the stalling speed regardless of engine type or thrust line orientation"
    },
    "ans": "B"
  },
  {
    "id": "Q880",
    "num": 880,
    "q": "Stall speed increases with:",
    "opts": {
      "A": "Increased weight, higher load factor, forward CG, ice contamination and, in true airspeed, higher altitude",
      "B": "Lower altitude, because the denser air at low levels provides more aerodynamic damping and delays the stall",
      "C": "Decreased weight, since a lighter aircraft requires less lift and therefore reaches the critical angle sooner"
    },
    "ans": "A"
  },
  {
    "id": "Q881",
    "num": 881,
    "q": "Wing area directly aﬀects lift because:",
    "opts": {
      "A": "The wing planform area has no direct eﬀect on lift and is only relevant for calculating the structural weight of the wing",
      "B": "Only the mean aerodynamic chord matters in the lift equation, while the span dimension has no significant contribution",
      "C": "A larger wing area produces more lift at the same speed and angle of attack (L = ½ρV²SCL)"
    },
    "ans": "C"
  },
  {
    "id": "Q882",
    "num": 882,
    "q": "Propeller thrust is:",
    "opts": {
      "A": "The total weight of the propeller assembly including its hub and blade components",
      "B": "An aerodynamic force produced by the rotating propeller blades acting as small aerofoils accelerating air rearward",
      "C": "A forward force produced exclusively by jet exhaust gas expansion rather than rotating aerofoil blades"
    },
    "ans": "B"
  },
  {
    "id": "Q883",
    "num": 883,
    "q": "Propeller eﬃciency:",
    "opts": {
      "A": "Increases indefinitely with forward speed, as higher velocity always improves the propeller's eﬃciency at converting shaft power to thrust",
      "B": "Is highest at the design cruise speed and decreases at very low or very high speeds due to blade angle mismatch",
      "C": "Is always 100% across the entire operating speed range because modern propeller designs have optimised blade geometry"
    },
    "ans": "B"
  },
  {
    "id": "Q884",
    "num": 884,
    "q": "The thrust line of an engine:",
    "opts": {
      "A": "Is the direction in which thrust acts — if it is above or below the CG, it creates a pitching moment",
      "B": "Is always perfectly horizontal regardless of engine mounting angle, since thrust vectors are aligned during aircraft manufacture",
      "C": "Always passes directly through the CG so that no pitching moment is created when the engines are at any power setting"
    },
    "ans": "A"
  },
  {
    "id": "Q885",
    "num": 885,
    "q": "When thrust increases above drag:",
    "opts": {
      "A": "Nothing measurable happens because the aircraft is already in equilibrium and any thrust increase is absorbed by the airframe structure",
      "B": "The aircraft accelerates until a new equilibrium speed is reached where thrust again equals drag",
      "C": "The aircraft immediately enters a climb at constant speed, converting all excess thrust directly into altitude gain"
    },
    "ans": "B"
  },
  {
    "id": "Q886",
    "num": 886,
    "q": "Power required curve:",
    "opts": {
      "A": "Shows the power needed to maintain straight and level flight at various airspeeds — it has a U-shape with minimum at the speed for minimum power",
      "B": "Shows only the engine power output as a function of throttle position, without reference to the aerodynamic drag or speed of the aircraft in flight",
      "C": "Is always represented as a straight line increasing with speed, because power required is simply the product of constant drag and forward velocity"
    },
    "ans": "A"
  },
  {
    "id": "Q887",
    "num": 887,
    "q": "The speed for minimum power required in a propeller aircraft:",
    "opts": {
      "A": "Is the same as the maximum level flight speed because minimum power and minimum drag occur at the same airspeed",
      "B": "Is lower than the speed for minimum drag — it provides the maximum endurance (time airborne) in level flight",
      "C": "Is the speed at which the aircraft achieves its maximum range in still-air conditions during level flight"
    },
    "ans": "B"
  },
  {
    "id": "Q888",
    "num": 888,
    "q": "Maximum range speed for a jet aircraft:",
    "opts": {
      "A": "Is always the minimum controllable airspeed because flying slowly maximises the time airborne and therefore the distance covered per unit fuel",
      "B": "Is always the maximum operating speed because the aircraft covers the greatest ground distance in the shortest time at high Mach numbers",
      "C": "Is the speed at which the ratio of speed to drag is maximum and the greatest distance is flown per unit of fuel"
    },
    "ans": "C"
  },
  {
    "id": "Q889",
    "num": 889,
    "q": "Maximum endurance speed for a propeller aircraft:",
    "opts": {
      "A": "Is always a higher airspeed than maximum range speed because sustained flight requires more energy per unit time",
      "B": "Is the speed for minimum power required and gives the longest time airborne for a given fuel quantity",
      "C": "Is the aircraft's maximum permitted operating speed at any altitude"
    },
    "ans": "B"
  },
  {
    "id": "Q890",
    "num": 890,
    "q": "The eﬀect of weight on range:",
    "opts": {
      "A": "Increased weight requires more lift, which increases induced drag, reducing the range for a given fuel load",
      "B": "Weight has no aerodynamic influence on the achievable range for any given quantity of fuel carried aboard",
      "C": "Increased weight always improves range by providing greater inertia to maintain forward momentum"
    },
    "ans": "A"
  },
  {
    "id": "Q891",
    "num": 891,
    "q": "The eﬀect of headwind on range:",
    "opts": {
      "A": "Has no measurable eﬀect on the ground distance covered per unit of fuel burned",
      "B": "Reduces ground distance covered for a given fuel load, decreasing range",
      "C": "Increases range by reducing groundspeed"
    },
    "ans": "B"
  },
  {
    "id": "Q892",
    "num": 892,
    "q": "The eﬀect of tailwind on range:",
    "opts": {
      "A": "Increases ground distance covered for a given fuel load, increasing range",
      "B": "Has no measurable eﬀect on the ground distance covered per unit of fuel burned",
      "C": "Decreases range by increasing groundspeed"
    },
    "ans": "A"
  },
  {
    "id": "Q893",
    "num": 893,
    "q": "Absolute ceiling:",
    "opts": {
      "A": "Is always fixed at 40,000 ft for transport category aircraft regardless of weight or configuration",
      "B": "Is the altitude at which the rate of climb is zero — the aircraft cannot climb any higher",
      "C": "Is the maximum altitude at which the aircraft is able to take oﬀ from a runway"
    },
    "ans": "B"
  },
  {
    "id": "Q894",
    "num": 894,
    "q": "Service ceiling:",
    "opts": {
      "A": "Is the same as the absolute ceiling, where the aircraft can no longer climb at all and the rate of climb has decreased completely to zero feet per minute",
      "B": "Is the altitude at which the rate of climb decreases to 100 ft/min (50 ft/min for some aircraft) — practically the maximum useable altitude",
      "C": "Is always a fixed value of 30,000 ft for all aircraft types, as international regulations define this as the standard maximum permitted operating altitude"
    },
    "ans": "B"
  },
  {
    "id": "Q895",
    "num": 895,
    "q": "Best endurance in a jet aircraft:",
    "opts": {
      "A": "Is achieved at the minimum controllable airspeed, as fuel consumption in a jet is proportional to the square of the airspeed",
      "B": "Is achieved at the maximum operating speed, as jet engine fuel flow decreases with increasing thrust at higher Mach numbers",
      "C": "Is achieved at the speed for minimum drag (L/D max), as fuel consumption is proportional to thrust (drag)"
    },
    "ans": "C"
  },
  {
    "id": "Q896",
    "num": 896,
    "q": "Best range in a jet aircraft:",
    "opts": {
      "A": "Is achieved at the minimum possible airspeed just above the stall, where the time spent airborne per unit fuel is greatest",
      "B": "Is achieved at a speed slightly above minimum drag speed, where V/D is maximum",
      "C": "Is achieved at the maximum attainable cruise speed, where the distance covered per unit of time is at its highest value"
    },
    "ans": "B"
  },
  {
    "id": "Q897",
    "num": 897,
    "q": "Best endurance in a propeller aircraft:",
    "opts": {
      "A": "Is achieved at maximum level flight speed.",
      "B": "Is at the speed for minimum power required, as fuel consumption is proportional to power",
      "C": "Is at the speed for minimum drag, where the total aerodynamic resistance is lowest"
    },
    "ans": "B"
  },
  {
    "id": "Q898",
    "num": 898,
    "q": "Best range in a propeller aircraft:",
    "opts": {
      "A": "Is at the speed for minimum drag (L/D max), as fuel consumption is proportional to power and the best ratio of V/power occurs here",
      "B": "Is achieved at the stalling speed, since the lowest possible airspeed gives the longest airborne time and therefore the greatest range for any given fuel load",
      "C": "Is always at maximum speed, because covering ground quickly minimises the time airborne and therefore the total fuel consumed during the cruise segment"
    },
    "ans": "A"
  },
  {
    "id": "Q899",
    "num": 899,
    "q": "In a dive:",
    "opts": {
      "A": "The aircraft always decelerates because the increasing air density at lower altitudes creates a greater total drag force opposing motion",
      "B": "The component of weight along the flight path acts as additional thrust, accelerating the aircraft beyond level-flight maximum speed",
      "C": "The wing must produce maximum lift equal to the full aircraft weight to maintain the dive flight path angle"
    },
    "ans": "B"
  },
  {
    "id": "Q900",
    "num": 900,
    "q": "Terminal velocity in a dive:",
    "opts": {
      "A": "Is reached when drag equals the weight component along the flight path, and the aircraft stops accelerating",
      "B": "Cannot be reached by any certified aircraft because drag always exceeds the weight component along the flight path",
      "C": "Is always exactly equal to the speed of sound at the aircraft's current altitude regardless of dive angle or weight"
    },
    "ans": "A"
  },
  {
    "id": "Q901",
    "num": 901,
    "q": "Propeller P-factor (asymmetric thrust):",
    "opts": {
      "A": "Causes a yawing tendency because the descending blade (right side on conventional propellers) has a greater angle of attack and produces more thrust",
      "B": "Occurs exclusively at high forward airspeeds in cruise configuration, where the advancing blade generates a significant lateral force component on the airframe",
      "C": "Produces no measurable yawing or rolling tendency and therefore has no practical eﬀect on aircraft handling or directional trim requirements"
    },
    "ans": "A"
  },
  {
    "id": "Q902",
    "num": 902,
    "q": "Torque reaction from a propeller:",
    "opts": {
      "A": "Only produces a noticeable eﬀect during the takeoﬀ roll at low speeds",
      "B": "Tends to roll the aircraft in the opposite direction to propeller rotation, requiring aileron correction",
      "C": "Has no measurable eﬀect on the aircraft because the fuselage absorbs all rotational forces from the engine"
    },
    "ans": "B"
  },
  {
    "id": "Q903",
    "num": 903,
    "q": "Propeller slipstream:",
    "opts": {
      "A": "Produces a uniform column of accelerated air that flows straight back parallel to the fuselage only during stabilised cruise flight conditions",
      "B": "Creates a high-velocity airstream that flows symmetrically over the empennage with no measurable eﬀect on directional stability or yaw tendency",
      "C": "Creates a spiral of air that strikes the vertical stabiliser, causing a yawing moment that requires rudder correction, especially at high power/low speed"
    },
    "ans": "C"
  },
  {
    "id": "Q904",
    "num": 904,
    "q": "Gyroscopic precession of a propeller:",
    "opts": {
      "A": "Causes a pitching or yawing moment when the aircraft attitude changes, because the spinning propeller acts as a gyroscope",
      "B": "Has no practical eﬀect on the aircraft's flight characteristics because the propeller disc mass is negligible relative to the total airframe weight",
      "C": "Only occurs with jet engines where the high rotational speed of the turbine stages creates significant gyroscopic forces on the airframe"
    },
    "ans": "A"
  },
  {
    "id": "Q905",
    "num": 905,
    "q": "Centre of gravity (CG) position aﬀects trim because:",
    "opts": {
      "A": "Centre of gravity position has no influence on the pitching moment or the trim required to maintain balanced flight conditions",
      "B": "Only the vertical position of the CG relative to the thrust line aﬀects the longitudinal trim requirement of the aircraft",
      "C": "A CG forward or aft of the aerodynamic centre creates a pitching moment that must be trimmed out by the tailplane"
    },
    "ans": "C"
  },
  {
    "id": "Q906",
    "num": 906,
    "q": "Forward CG:",
    "opts": {
      "A": "Requires more tail-down force (more nose-up trim), increases stability but reduces elevator authority and increases stalling speed",
      "B": "Decreases stalling speed because the forward CG position increases the eﬀective wing loading on the main planes",
      "C": "Reduces stability by placing the CG closer to the neutral point and lowering the static margin of the aircraft"
    },
    "ans": "A"
  },
  {
    "id": "Q907",
    "num": 907,
    "q": "Aft CG:",
    "opts": {
      "A": "Reduces stability, reduces tail-down force requirement (less trim drag) and decreases stalling speed, but may lead to uncontrollable pitch-up",
      "B": "Increases stalling speed because the rearward CG position requires a higher nose-up pitch attitude during slow flight",
      "C": "Increases stability by moving the CG further from the neutral point, creating a larger restoring moment"
    },
    "ans": "A"
  },
  {
    "id": "Q908",
    "num": 908,
    "q": "Trim drag:",
    "opts": {
      "A": "Is the drag caused by the tail generating a down-force to balance the aircraft — it increases with more forward CG positions",
      "B": "Is the parasitic drag generated exclusively by the trim tab surface itself as it deflects into the airstream",
      "C": "Is always zero in steady flight because the tail forces balance out and produce no net drag contribution"
    },
    "ans": "A"
  },
  {
    "id": "Q909",
    "num": 909,
    "q": "The neutral point:",
    "opts": {
      "A": "Is always identical to the aerodynamic centre of the wing alone, located at approximately 25% of the mean aerodynamic chord",
      "B": "Is always fixed at 25% MAC regardless of aircraft configuration or loading condition",
      "C": "Is the CG position at which the aircraft has neutral static stability — aft of this point the aircraft is statically unstable"
    },
    "ans": "C"
  },
  {
    "id": "Q910",
    "num": 910,
    "q": "The static margin:",
    "opts": {
      "A": "Is always negative, indicating the CG is always behind the neutral point in conventional aircraft configurations",
      "B": "Is the distance between the CG and the neutral point expressed as a percentage of MAC — a positive static margin means the aircraft is statically stable",
      "C": "Is the same as the CG position expressed as a percentage of MAC, without any reference to the neutral point location"
    },
    "ans": "B"
  },
  {
    "id": "Q911",
    "num": 911,
    "q": "Power eﬀects on stability:",
    "opts": {
      "A": "Influence only the lateral and directional stability modes, with no measurable eﬀect on the longitudinal pitching moment",
      "B": "Produce no change in stability characteristics because thrust forces always act through the aircraft centre of gravity",
      "C": "Engine thrust changes can aﬀect the pitching moment depending on the thrust line position relative to the CG"
    },
    "ans": "C"
  },
  {
    "id": "Q912",
    "num": 912,
    "q": "The eﬀect of CG on control force:",
    "opts": {
      "A": "More forward CG requires more control force (heavier elevator) for pitch changes due to the longer moment arm",
      "B": "CG position has no measurable eﬀect on the control forces required for pitch attitude changes in normal flight",
      "C": "An aft CG position always requires more elevator force to achieve the same rate of pitch change during manoeuvres"
    },
    "ans": "A"
  },
  {
    "id": "Q913",
    "num": 913,
    "q": "Fuel burn during flight aﬀects CG because:",
    "opts": {
      "A": "The centre of gravity position is fixed by the structural design and does not shift regardless of how much fuel is consumed",
      "B": "Fuel consumption reduces the total aircraft weight but the balance point remains at its original datum location throughout the entire flight",
      "C": "As fuel is consumed the weight and CG position change — fuel system design and fuel management procedures help keep CG within limits"
    },
    "ans": "C"
  },
  {
    "id": "Q914",
    "num": 914,
    "q": "The eﬀect of altitude on TAS for a given IAS:",
    "opts": {
      "A": "TAS increases with altitude — at a given IAS, the aircraft is actually flying faster through the air at higher altitudes due to lower density",
      "B": "TAS decreases with altitude for a given IAS because the thinner air reduces the energy available to sustain the true forward velocity of the aircraft",
      "C": "TAS equals IAS at all altitudes since both measurements reference the same pitot-static pressure diﬀerential regardless of air density changes"
    },
    "ans": "A"
  },
  {
    "id": "Q915",
    "num": 915,
    "q": "The landing flare (round-out):",
    "opts": {
      "A": "Is a manoeuvre involving a rapid pitch-down input to increase the descent rate and align with the runway centreline during final approach",
      "B": "Is the transition from the approach descent to a nose-up attitude for touchdown, trading airspeed for lift to cushion the landing",
      "C": "Is a full-power climb initiated from the approach path to gain altitude and re-enter the circuit for another landing attempt"
    },
    "ans": "B"
  },
  {
    "id": "Q916",
    "num": 916,
    "q": "Hydroplaning (aquaplaning) occurs when:",
    "opts": {
      "A": "Only occurs at ground speeds above 200 knots when the tyre contact patch cannot displace water quickly enough",
      "B": "Happens when the aircraft is flying too slowly on approach, causing water spray from the wheels to aﬀect control surfaces",
      "C": "A layer of water on the runway prevents the tyres from contacting the surface, reducing braking and steering eﬀectiveness"
    },
    "ans": "C"
  },
  {
    "id": "Q917",
    "num": 917,
    "q": "Crosswind eﬀects on approach:",
    "opts": {
      "A": "Do not significantly aﬀect the landing approach and can be disregarded in normal flight planning conditions",
      "B": "Are only a concern when the surface wind component exceeds 30 knots measured perpendicular to the runway heading",
      "C": "The aircraft must crab into the wind or apply wing-low technique to maintain the runway centreline, then align before touchdown"
    },
    "ans": "C"
  },
  {
    "id": "Q918",
    "num": 918,
    "q": "Wind gradient (wind shear) on approach:",
    "opts": {
      "A": "Has no measurable eﬀect on aircraft speed or lift during the approach and landing phase of flight",
      "B": "Only occurs at high altitude cruise levels above the tropopause where temperature inversions are most common",
      "C": "A decreasing headwind during approach causes a sudden loss of airspeed and lift, requiring immediate power increase to prevent undershoot"
    },
    "ans": "C"
  },
  {
    "id": "Q919",
    "num": 919,
    "q": "High-speed flight regime (above Mach 0.75):",
    "opts": {
      "A": "Involves compressibility eﬀects where air can no longer be treated as incompressible, aﬀecting drag, stability and control",
      "B": "Only aﬀects military aircraft designed for sustained supersonic cruise, with no relevance to subsonic transport operations",
      "C": "Produces the same aerodynamic characteristics as low-speed flight since air behaves identically at all Mach numbers"
    },
    "ans": "A"
  },
  {
    "id": "Q920",
    "num": 920,
    "q": "Mach number is:",
    "opts": {
      "A": "A direct measurement of the aircraft's pressure altitude above mean sea level, derived from the static port reading",
      "B": "The ratio of engine thrust force to aerodynamic drag force, indicating the overall propulsive eﬃciency of the aircraft in flight",
      "C": "The ratio of the aircraft's true airspeed to the local speed of sound (Mach = TAS / speed of sound)"
    },
    "ans": "C"
  },
  {
    "id": "Q921",
    "num": 921,
    "q": "Critical Mach number (Mcrit):",
    "opts": {
      "A": "Is the lowest Mach number at which airflow over any part of the aircraft first reaches Mach 1.0 (the speed of sound locally)",
      "B": "Is defined as exactly Mach 1.0 for all aircraft configurations, because compressibility eﬀects only begin once the aircraft itself reaches sonic speed",
      "C": "Represents the maximum achievable speed of the aircraft in level flight, limited by the available engine thrust at cruise altitude"
    },
    "ans": "A"
  },
  {
    "id": "Q922",
    "num": 922,
    "q": "Above the critical Mach number:",
    "opts": {
      "A": "Drag decreases above the critical Mach number as the airflow accelerates and becomes more streamlined over the wing",
      "B": "Shock waves form on the wing surface causing a sudden increase in drag (wave drag), possible buﬀeting and changes in pitching moment",
      "C": "Nothing significant happens until the aircraft reaches Mach 1.0, when shock waves first begin to form on the wing surfaces"
    },
    "ans": "B"
  },
  {
    "id": "Q923",
    "num": 923,
    "q": "A shock wave:",
    "opts": {
      "A": "Is a gradual and continuous pressure change spread over a wide region of the flow field as the aircraft approaches transonic speeds",
      "B": "Is a thin region of abrupt pressure, temperature and density increase that forms when airflow decelerates from supersonic to subsonic",
      "C": "Is a phenomenon that only occurs in water and other liquid media due to their higher density and incompressible flow characteristics"
    },
    "ans": "B"
  },
  {
    "id": "Q924",
    "num": 924,
    "q": "Compressibility buﬀet (Mach buﬀet):",
    "opts": {
      "A": "Only develops below Mach 0.5 where the boundary layer transitions from laminar to turbulent due to pressure recovery",
      "B": "Is aerodynamically identical to low-speed buﬀet caused by flow separation at high angles of attack near the stall",
      "C": "Is caused by shock wave formation on the wing surface creating flow separation and turbulence felt as vibration"
    },
    "ans": "C"
  },
  {
    "id": "Q925",
    "num": 925,
    "q": "Tuck under (Mach tuck):",
    "opts": {
      "A": "Is a design limitation that has been eliminated on all modern transport category aircraft through the use of supercritical wing sections",
      "B": "Is a nose-down pitching tendency at transonic speeds caused by the aft shift of the centre of pressure as shock waves move rearward",
      "C": "Is a nose-up pitching tendency at transonic speeds caused by the forward movement of the centre of pressure ahead of the CG"
    },
    "ans": "B"
  },
  {
    "id": "Q926",
    "num": 926,
    "q": "Mach trim system:",
    "opts": {
      "A": "Only operates eﬀectively at subsonic flight speeds below Mcrit",
      "B": "Is a manual trim wheel located in the cockpit overhead panel",
      "C": "Automatically adjusts the stabiliser/elevator to compensate for the nose-down pitching tendency at transonic speeds"
    },
    "ans": "C"
  },
  {
    "id": "Q927",
    "num": 927,
    "q": "Wing sweep is used on high-speed aircraft to:",
    "opts": {
      "A": "Reduce the critical Mach number so that transonic drag rise occurs at a lower forward flight speed",
      "B": "Improve only the low-speed handling qualities during approach and landing, with no benefit at high Mach numbers",
      "C": "Increase the critical Mach number by eﬀectively reducing the component of airflow velocity perpendicular to the leading edge"
    },
    "ans": "C"
  },
  {
    "id": "Q928",
    "num": 928,
    "q": "Area rule (Whitcomb area rule):",
    "opts": {
      "A": "Only applies to aircraft operating in the subsonic speed range below the critical Mach number of the airframe",
      "B": "States that for minimum transonic drag, the total cross-sectional area of the aircraft should change smoothly along the fuselage (a 'waisted' shape)",
      "C": "States that the wing planform area should be maximised relative to the fuselage cross-section for minimum wave drag"
    },
    "ans": "B"
  },
  {
    "id": "Q929",
    "num": 929,
    "q": "Aerodynamic heating at high speed:",
    "opts": {
      "A": "Is not a practical concern for any manned aircraft operating within the current certified flight envelope of modern airframes",
      "B": "Is caused by air compression and friction — at speeds above Mach 2, skin temperatures can require special materials and cooling",
      "C": "Only becomes significant above Mach 5 in the hypersonic regime, well beyond the speed range of conventional jet transport aircraft"
    },
    "ans": "B"
  },
  {
    "id": "Q930",
    "num": 930,
    "q": "Supercritical aerofoils:",
    "opts": {
      "A": "Are designed exclusively for use on subsonic transport aircraft operating below Mach 0.6",
      "B": "Have a flattened upper surface and more cambered lower surface, designed to delay and weaken shock wave formation at transonic speeds",
      "C": "Have a conventional shape with increased upper surface camber and a flat lower surface for maximum low-speed lift generation"
    },
    "ans": "B"
  },
  {
    "id": "Q931",
    "num": 931,
    "q": "The coﬃn corner (Q-corner):",
    "opts": {
      "A": "Is a specific aerobatic manoeuvre involving a rapid pitch-up followed by a controlled stall and wing-over recovery at high altitude",
      "B": "Applies exclusively to military fighter aircraft performing high-g combat manoeuvres at supersonic speed and is not relevant to transport category aeroplanes",
      "C": "Is a narrow speed range at very high altitude where the low-speed stall buﬀet and high-speed Mach buﬀet converge, leaving very little margin"
    },
    "ans": "C"
  },
  {
    "id": "Q932",
    "num": 932,
    "q": "Supersonic flight (above Mach 1):",
    "opts": {
      "A": "Features a bow shock wave ahead of the aircraft and expansion fans where flow turns — drag is significantly higher than subsonic",
      "B": "Produces significantly less total aerodynamic drag than subsonic flight because shock waves compress the air and reduce skin friction losses",
      "C": "Is aerodynamically identical to subsonic flight conditions, with no formation of shock waves or expansion fans around the aircraft structure"
    },
    "ans": "A"
  },
  {
    "id": "Q933",
    "num": 933,
    "q": "A normal shock wave:",
    "opts": {
      "A": "Forms at an oblique angle to the airflow direction and results in a gradual pressure change with minimal energy dissipation",
      "B": "Is perpendicular to the airflow direction and causes a large pressure rise, speed decrease and energy loss",
      "C": "Causes a reduction in both static pressure and temperature while accelerating the airflow through the wave front"
    },
    "ans": "B"
  },
  {
    "id": "Q934",
    "num": 934,
    "q": "An oblique shock wave:",
    "opts": {
      "A": "Is always oriented perpendicular to the oncoming airflow direction regardless of the body shape or the upstream Mach number",
      "B": "Is angled to the airflow direction and causes a smaller pressure rise and speed decrease than a normal shock",
      "C": "Is a theoretical concept that does not actually form in real supersonic flow around aircraft or projectile shapes"
    },
    "ans": "B"
  },
  {
    "id": "Q935",
    "num": 935,
    "q": "The Mach cone angle:",
    "opts": {
      "A": "Decreases as Mach number increases — at higher speeds, the shock cone becomes more acute",
      "B": "Increases as the aircraft flies faster because the shock wave spreads outward at higher Mach numbers",
      "C": "Remains fixed at 90 degrees regardless of speed, forming a flat disc perpendicular to the flight path"
    },
    "ans": "A"
  },
  {
    "id": "Q936",
    "num": 936,
    "q": "Engine intake design for supersonic flight:",
    "opts": {
      "A": "Must decelerate supersonic airflow to subsonic speed before it enters the compressor, using ramps, cones or variable geometry",
      "B": "Must accelerate the incoming airflow to higher supersonic velocities before it enters the engine compressor stage",
      "C": "Is identical in design to a subsonic intake, using the same fixed-geometry pitot configuration at all flight speeds"
    },
    "ans": "A"
  },
  {
    "id": "Q937",
    "num": 937,
    "q": "Vortilons on the wing leading edge:",
    "opts": {
      "A": "Are fixed boundary layer trips installed to promote early transition from laminar to turbulent flow on the upper surface",
      "B": "Are small aerodynamic fences that generate vortices to delay the spanwise flow and control the stall pattern",
      "C": "Are retractable devices that extend from the leading edge at high angles of attack to increase the wing chord"
    },
    "ans": "B"
  },
  {
    "id": "Q938",
    "num": 938,
    "q": "Winglet cant angle:",
    "opts": {
      "A": "Must always be set at exactly ninety degrees vertical to the wing plane regardless of design speed or mission profile",
      "B": "Is the sweep angle of the main wing measured at the quarter-chord line, which determines the critical Mach number of the overall configuration",
      "C": "Is the angle at which the winglet is angled outward from vertical — it is optimised to balance vortex drag reduction against weight and interference drag"
    },
    "ans": "C"
  },
  {
    "id": "Q939",
    "num": 939,
    "q": "A raked wingtip:",
    "opts": {
      "A": "Is a blended tip shape that increases induced drag by allowing greater pressure equalisation between the upper and lower wing surfaces",
      "B": "Is a tip extension swept back more sharply than the wing, reducing induced drag similarly to a winglet but with less weight penalty",
      "C": "Is a square-cut wingtip design that provides the same aerodynamic benefits as a winglet but with a simpler structural design and lower manufacturing cost"
    },
    "ans": "B"
  },
  {
    "id": "Q940",
    "num": 940,
    "q": "Leading edge radius:",
    "opts": {
      "A": "Has no measurable eﬀect on the stall behaviour of an aerofoil since stall is determined only by the angle of attack and airspeed",
      "B": "Only aﬀects supersonic flow characteristics by determining the strength and position of the bow shock wave ahead of the aerofoil",
      "C": "Aﬀects the stall characteristics — a sharper leading edge gives a more abrupt stall, while a blunter leading edge gives a gentler stall"
    },
    "ans": "C"
  },
  {
    "id": "Q941",
    "num": 941,
    "q": "The lift distribution on an untwisted rectangular wing:",
    "opts": {
      "A": "Is flatter than elliptical, carrying more lift outboard and dropping away steeply at the tip, so its induced drag is above the elliptical minimum",
      "B": "Is perfectly constant from root to tip across the full wingspan, producing uniform induced downwash and the most eﬃcient drag characteristic",
      "C": "Is a perfectly elliptical distribution that matches the ideal planform, resulting in minimum induced drag and uniform downwash at all span stations"
    },
    "ans": "A"
  },
  {
    "id": "Q942",
    "num": 942,
    "q": "A pylon-mounted engine nacelle:",
    "opts": {
      "A": "Creates interference drag at the wing junction but can also produce a beneficial forward position of mass that relieves wing bending loads",
      "B": "Has no significant aerodynamic eﬀect on the wing because the pylon isolates engine airflow from the wing boundary layer completely",
      "C": "Always decreases total aircraft drag by smoothing the airflow under the wing and reducing pressure disturbances near the fuselage junction"
    },
    "ans": "A"
  },
  {
    "id": "Q943",
    "num": 943,
    "q": "The eﬀect of rain on aerofoil performance:",
    "opts": {
      "A": "Surface water always increases lift by creating a smoother boundary layer transition that reduces skin friction and improves pressure recovery",
      "B": "Surface water disrupts the boundary layer, increasing drag by 5 to 30 percent and potentially reducing CLmax",
      "C": "Has no measurable eﬀect on aerodynamic performance because raindrops are deflected by the airstream before contacting the wing surface"
    },
    "ans": "B"
  },
  {
    "id": "Q944",
    "num": 944,
    "q": "Aerofoil performance at low Reynolds numbers:",
    "opts": {
      "A": "Is essentially identical to performance at high Reynolds numbers because viscous eﬀects scale proportionally with flow velocity",
      "B": "Is degraded — separation bubbles and early transition reduce lift and increase drag, aﬀecting small UAVs and model aircraft more",
      "C": "Is consistently superior at low Reynolds numbers because the thinner boundary layer remains attached over a greater chord length"
    },
    "ans": "B"
  },
  {
    "id": "Q945",
    "num": 945,
    "q": "The pitching moment coeﬃcient (Cm) about the aerodynamic centre:",
    "opts": {
      "A": "Is always exactly zero for any cambered aerofoil regardless of the angle of attack or flow conditions encountered",
      "B": "Varies linearly with angle of attack in direct proportion to the lift coeﬃcient",
      "C": "Remains approximately constant with changing angle of attack — it depends only on the aerofoil's camber"
    },
    "ans": "C"
  },
  {
    "id": "Q946",
    "num": 946,
    "q": "Negative Cm0 (zero-lift pitching moment) for a positively cambered aerofoil:",
    "opts": {
      "A": "Indicates a nose-up pitching moment at zero lift, which requires the horizontal stabiliser to generate an upload for trim",
      "B": "Is always zero for any cambered aerofoil because the pressure distribution is balanced about the aerodynamic centre",
      "C": "Indicates a nose-down pitching moment, which is the typical case requiring a tail-down load from the tailplane for trim"
    },
    "ans": "C"
  },
  {
    "id": "Q947",
    "num": 947,
    "q": "Drag reduction by natural laminar flow:",
    "opts": {
      "A": "Has no practical fuel savings on real aircraft because maintaining laminar flow is impossible outside of controlled wind tunnel environments with smooth model surfaces",
      "B": "Can achieve 10 to 15 percent fuel savings by maintaining laminar flow over a large portion of the wing surface through careful aerofoil design",
      "C": "Only works in wind tunnel test conditions where the controlled low-turbulence airflow allows laminar boundary layers that cannot be sustained on actual aircraft in flight"
    },
    "ans": "B"
  },
  {
    "id": "Q948",
    "num": 948,
    "q": "The eﬀect of control surface deflection on the pressure distribution:",
    "opts": {
      "A": "Creates an asymmetric pressure change — deflection downward increases lift aft of the hinge and increases the total aerofoil lift",
      "B": "Has no measurable eﬀect on the chordwise pressure distribution over the aerofoil when the surface is deflected",
      "C": "Only aﬀects the total drag on the aerofoil, with no change in the lift force or pitching moment coeﬃcient"
    },
    "ans": "A"
  },
  {
    "id": "Q949",
    "num": 949,
    "q": "Leading edge droop:",
    "opts": {
      "A": "Is functionally identical to a leading edge slat, extending and retracting automatically based on the dynamic pressure acting on the device",
      "B": "Decreases low-speed lift by reducing the eﬀective angle of attack at the leading edge of the wing section",
      "C": "Is a hinged leading edge section that increases the eﬀective camber at high angles of attack, improving low-speed lift"
    },
    "ans": "C"
  },
  {
    "id": "Q950",
    "num": 950,
    "q": "Conical camber on delta wings:",
    "opts": {
      "A": "Is a design feature only used on straight, unswept wing planforms to improve their low-speed handling characteristics",
      "B": "Varies the camber along the span (more at the tips) to improve the lift distribution and reduce induced drag",
      "C": "Is applied at a constant value along the entire span from root to tip, providing a uniform lift increment across the wing"
    },
    "ans": "B"
  },
  {
    "id": "Q951",
    "num": 951,
    "q": "The downwash angle behind the wing:",
    "opts": {
      "A": "Remains at a constant value regardless of the lift being produced, since it is determined only by the wing geometry",
      "B": "Is proportional to the lift coeﬃcient and inversely proportional to the aspect ratio — it aﬀects the tail incidence and stability",
      "C": "Has no meaningful aerodynamic influence on the tailplane eﬀectiveness or on the overall longitudinal stability characteristics of the aircraft"
    },
    "ans": "B"
  },
  {
    "id": "Q952",
    "num": 952,
    "q": "Propeller wake contraction:",
    "opts": {
      "A": "Causes the slipstream to expand in diameter behind the propeller disc",
      "B": "Occurs because the slipstream behind a propeller accelerates and contracts in diameter, carrying more energy than the approaching air",
      "C": "Does not aﬀect the airflow or any aircraft components positioned behind the propeller disc area"
    },
    "ans": "B"
  },
  {
    "id": "Q953",
    "num": 953,
    "q": "An aircraft in a coordinated climb:",
    "opts": {
      "A": "Has total lift substantially greater than weight throughout the manoeuvre, with the surplus providing the climb gradient",
      "B": "Maintains the balance of forces where the excess of thrust over drag provides the climbing component while lift supports the weight component",
      "C": "Experiences zero net drag force because the thrust vector is aligned entirely along the vertical climbing component"
    },
    "ans": "B"
  },
  {
    "id": "Q954",
    "num": 954,
    "q": "Specific excess power (Ps):",
    "opts": {
      "A": "Represents only the total engine power output without accounting for drag or weight in the calculation",
      "B": "Is the excess power per unit weight available for climbing or accelerating — Ps = (T−D)V/W",
      "C": "Is a theoretical parameter with no practical use in aircraft performance planning"
    },
    "ans": "B"
  },
  {
    "id": "Q955",
    "num": 955,
    "q": "The parabolic drag polar:",
    "opts": {
      "A": "Assumes total drag coeﬃcient varies as CD = CD0 + kCL², which is a good approximation for most aircraft at subsonic speeds",
      "B": "Is a relationship that applies exclusively at supersonic flight speeds and does not represent subsonic drag characteristics of conventional aircraft",
      "C": "Assumes the total drag coeﬃcient is completely independent of the lift coeﬃcient, remaining constant at all angles of attack in flight"
    },
    "ans": "A"
  },
  {
    "id": "Q956",
    "num": 956,
    "q": "Energy height (specific energy):",
    "opts": {
      "A": "Only applies to military fighter aircraft because civil transport operations do not involve manoeuvres that require specific energy management techniques",
      "B": "Is the sum of kinetic energy and potential energy per unit weight — it represents the total energy state of the aircraft",
      "C": "Is defined solely as the aircraft altitude above mean sea level, without any consideration of the kinetic energy from forward velocity"
    },
    "ans": "B"
  },
  {
    "id": "Q957",
    "num": 957,
    "q": "The power curve for a propeller aircraft:",
    "opts": {
      "A": "Shows that power required remains constant across all airspeeds because drag and velocity changes cancel each other in propeller-driven flight",
      "B": "Shows that power required is proportional to V³ at high speed (parasite drag dominates) and proportional to 1/V at low speed (induced drag dominates)",
      "C": "Is always represented as a straight line from the origin because power varies in direct linear proportion to airspeed for propeller aircraft"
    },
    "ans": "B"
  },
  {
    "id": "Q958",
    "num": 958,
    "q": "Jet aircraft performance diﬀers from propeller because:",
    "opts": {
      "A": "Both jet and propeller aircraft produce thrust and power in identical proportions across the full speed range of the flight envelope",
      "B": "Thrust is approximately constant with speed for a jet, while a propeller produces approximately constant power",
      "C": "Jets produce less thrust than propeller aircraft at all speeds due to their lower propulsive eﬃciency at subsonic flight conditions"
    },
    "ans": "B"
  },
  {
    "id": "Q959",
    "num": 959,
    "q": "The specific fuel consumption (SFC) of a jet engine:",
    "opts": {
      "A": "Is always constant for all engines of the same thrust class regardless of operating conditions or ambient temperature",
      "B": "Is defined as fuel flow per unit of shaft power output rather than thrust",
      "C": "Is the fuel flow per unit thrust, measured in kg/(N·h) — lower SFC means better fuel eﬃciency"
    },
    "ans": "C"
  },
  {
    "id": "Q960",
    "num": 960,
    "q": "Brake specific fuel consumption (BSFC) for propeller engines:",
    "opts": {
      "A": "Is measured the same way as jet engine specific fuel consumption using thrust as the reference parameter",
      "B": "Is defined as the fuel consumed per unit of thrust output rather than shaft power delivered to the propeller",
      "C": "Is fuel flow per unit power output (shaft horsepower), measured in kg/(kW·h) — lower BSFC means better eﬃciency"
    },
    "ans": "C"
  },
  {
    "id": "Q961",
    "num": 961,
    "q": "The eﬀect of CG position on trim drag:",
    "opts": {
      "A": "An aft CG position always increases trim drag because the tail must produce more download to maintain equilibrium",
      "B": "A CG further forward requires more tail-down load for trim, which increases the tail's contribution to total drag",
      "C": "CG position has no meaningful eﬀect on trim drag since the horizontal stabiliser adjusts automatically for any CG shift"
    },
    "ans": "B"
  },
  {
    "id": "Q962",
    "num": 962,
    "q": "Mach number eﬀect on drag coeﬃcient:",
    "opts": {
      "A": "Above Mcrit, wave drag causes a sharp increase in CD known as the transonic drag rise",
      "B": "CD remains essentially constant throughout the entire transonic speed range from Mcrit to Mach 1.0",
      "C": "CD decreases above Mcrit as the airflow becomes fully supersonic over the wing"
    },
    "ans": "A"
  },
  {
    "id": "Q963",
    "num": 963,
    "q": "The Breguet range equation:",
    "opts": {
      "A": "Relates range to aircraft L/D ratio, SFC and fuel fraction — higher L/D and lower SFC give greater range",
      "B": "Does not include the lift-to-drag ratio as a variable, relying instead on thrust and wing area alone for the calculation",
      "C": "States that range equals the total fuel quantity carried, with no dependence on aerodynamic eﬃciency or engine fuel consumption rate"
    },
    "ans": "A"
  },
  {
    "id": "Q964",
    "num": 964,
    "q": "Endurance for a jet aircraft:",
    "opts": {
      "A": "Is maximised at the speed for minimum drag (L/D max), as jet fuel consumption is proportional to thrust",
      "B": "Does not depend on drag or thrust-specific fuel consumption and is governed entirely by the fuel tank capacity",
      "C": "Is maximised at the maximum airspeed the aircraft can achieve, where the thrust-to-drag ratio is at its peak"
    },
    "ans": "A"
  },
  {
    "id": "Q965",
    "num": 965,
    "q": "Climb gradient:",
    "opts": {
      "A": "Is the ratio of height gained to horizontal distance, usually expressed as a percentage or in feet per nautical mile",
      "B": "Only matters during the takeoﬀ phase and has no practical relevance to cruise or approach performance calculations",
      "C": "Is the same measurement as rate of climb, simply expressed with a diﬀerent sign convention for descending flight"
    },
    "ans": "A"
  },
  {
    "id": "Q966",
    "num": 966,
    "q": "The takeoﬀ distance depends on:",
    "opts": {
      "A": "Only the total available runway length, as all other variables such as weight and wind have negligible influence on the distance required",
      "B": "Aircraft weight, air density (density altitude), wind, runway slope, flap setting and engine thrust",
      "C": "Only the gross aircraft weight at the start of the takeoﬀ roll, independent of density altitude, wind or runway conditions"
    },
    "ans": "B"
  },
  {
    "id": "Q967",
    "num": 967,
    "q": "The landing distance depends on:",
    "opts": {
      "A": "Only the total aircraft weight and wing loading, with no significant contribution from any other variable",
      "B": "Primarily the pilot's technique during the flare, as aerodynamic and environmental factors have little measurable eﬀect",
      "C": "Approach speed, aircraft weight, air density, wind, runway condition (wet/dry/contaminated), braking and reverse thrust eﬀectiveness"
    },
    "ans": "C"
  },
  {
    "id": "Q968",
    "num": 968,
    "q": "The balanced field length:",
    "opts": {
      "A": "Is a performance metric only applicable to military aircraft operating from short or unprepared runway surfaces",
      "B": "Is the takeoﬀ distance that results when the accelerate-stop distance equals the accelerate-go distance (engine failure at V1)",
      "C": "Is the shortest possible takeoﬀ distance achievable when all engines are operating at maximum rated thrust"
    },
    "ans": "B"
  },
  {
    "id": "Q969",
    "num": 969,
    "q": "V1 (takeoﬀ decision speed):",
    "opts": {
      "A": "Is the rotation speed at which the pilot pulls back on the control column to raise the nose during the takeoﬀ roll",
      "B": "Is the stalling speed in the takeoﬀ configuration, representing the lowest speed at which the aircraft can sustain flight",
      "C": "Is the speed at which, if an engine fails, the pilot can either stop within the remaining runway or continue to takeoﬀ safely"
    },
    "ans": "C"
  },
  {
    "id": "Q970",
    "num": 970,
    "q": "VR (rotation speed):",
    "opts": {
      "A": "Is the speed at which the pilot raises the nose to initiate the takeoﬀ — it must be above the minimum control speed and stalling speed",
      "B": "Is the maximum speed achievable during the takeoﬀ roll, limited by engine thrust and runway friction coeﬃcient",
      "C": "Is the landing speed at which the aircraft crosses the threshold, determined by approach configuration and gross weight"
    },
    "ans": "A"
  },
  {
    "id": "Q971",
    "num": 971,
    "q": "V2 (takeoﬀ safety speed):",
    "opts": {
      "A": "Is the maximum structural speed above which the airframe may suﬀer permanent deformation or failure from aerodynamic loads",
      "B": "Is the normal cruising speed selected for best fuel eﬃciency during the en-route phase of a typical flight profile",
      "C": "Is the minimum speed at which the aircraft can maintain a positive climb gradient with one engine inoperative, after takeoﬀ"
    },
    "ans": "C"
  },
  {
    "id": "Q972",
    "num": 972,
    "q": "VREF (reference landing speed):",
    "opts": {
      "A": "Is the target threshold speed for landing, typically 1.3 times the stalling speed in the landing configuration",
      "B": "Is the maximum cruise speed the aircraft is certified to fly at during normal line operations",
      "C": "Is the takeoﬀ rotation speed at which the pilot begins to raise the nose for departure"
    },
    "ans": "A"
  },
  {
    "id": "Q973",
    "num": 973,
    "q": "The eﬀect of contaminated runway on landing distance:",
    "opts": {
      "A": "Has no measurable eﬀect on the stopping distance because modern anti-skid braking systems fully compensate for surface contamination",
      "B": "Standing water, slush, snow or ice significantly increase stopping distance due to reduced braking friction and potential hydroplaning",
      "C": "Reduces the required stopping distance because water and slush on the surface provide additional retarding force to the wheels"
    },
    "ans": "B"
  },
  {
    "id": "Q974",
    "num": 974,
    "q": "Rate of descent in a steady glide:",
    "opts": {
      "A": "Depends only on the engine power available and is unrelated to the aerodynamic characteristics of the airframe",
      "B": "Is determined by the weight, L/D ratio and air density — rate of descent = airspeed/glide ratio (approximately)",
      "C": "Remains constant at all speeds and weight conditions regardless of configuration changes or atmospheric density variations"
    },
    "ans": "B"
  },
  {
    "id": "Q975",
    "num": 975,
    "q": "The flight path angle in a climb:",
    "opts": {
      "A": "Is independent of both thrust and drag values and is determined solely by the aircraft weight and wing loading",
      "B": "Is always fixed at 45 degrees for all aircraft types during a standard maximum-rate climb to cruise altitude",
      "C": "Is the angle between the horizontal and the flight path — sin(γ) = (T−D)/W for a steady climb"
    },
    "ans": "C"
  },
  {
    "id": "Q976",
    "num": 976,
    "q": "Stability is:",
    "opts": {
      "A": "The tendency of an aircraft to return to its original flight condition after being disturbed",
      "B": "The ability of the aircraft to maintain straight and level flight conditions only",
      "C": "The ability of the aircraft to fly at any attitude regardless of control inputs"
    },
    "ans": "A"
  },
  {
    "id": "Q977",
    "num": 977,
    "q": "Static stability is:",
    "opts": {
      "A": "The initial tendency of an aircraft to continue moving away from its original equilibrium position",
      "B": "The same as dynamic stability, describing the aircraft's oscillatory response over time",
      "C": "The initial tendency of an aircraft to return toward its original equilibrium after a disturbance"
    },
    "ans": "C"
  },
  {
    "id": "Q978",
    "num": 978,
    "q": "Positive static stability means:",
    "opts": {
      "A": "The aircraft diverges further away from its original flight condition after displacement",
      "B": "The aircraft tends to remain in the new disturbed position indefinitely",
      "C": "After a disturbance, the aircraft initially tends to return toward its original condition"
    },
    "ans": "C"
  },
  {
    "id": "Q979",
    "num": 979,
    "q": "Neutral static stability means:",
    "opts": {
      "A": "After a disturbance, the aircraft tends to remain in the new position — neither returning nor diverging",
      "B": "After a disturbance, the aircraft immediately returns to its original trimmed condition with no residual displacement or oscillation",
      "C": "After a disturbance, the aircraft diverges rapidly and progressively further from its original attitude with increasing amplitude"
    },
    "ans": "A"
  },
  {
    "id": "Q980",
    "num": 980,
    "q": "Negative static stability means:",
    "opts": {
      "A": "The aircraft returns slowly to its original trimmed condition over several oscillation cycles",
      "B": "After a disturbance, the aircraft tends to continue diverging further from its original condition",
      "C": "The aircraft remains in the new disturbed position without any tendency to move further or return"
    },
    "ans": "B"
  },
  {
    "id": "Q981",
    "num": 981,
    "q": "Dynamic stability is:",
    "opts": {
      "A": "The behaviour of the aircraft over time following a disturbance — whether the oscillations decrease, remain constant or increase",
      "B": "Is the same concept as static stability, both terms describing whether the aircraft returns to equilibrium after a disturbance",
      "C": "Is only the initial tendency to return toward equilibrium immediately after the disturbance is applied to the aircraft"
    },
    "ans": "A"
  },
  {
    "id": "Q982",
    "num": 982,
    "q": "Positive dynamic stability:",
    "opts": {
      "A": "Means oscillations remain at constant amplitude indefinitely, neither growing nor decaying after the initial disturbance",
      "B": "Means oscillations increase in amplitude over time until the aircraft diverges completely from its original flight path",
      "C": "Means oscillations decrease in amplitude over time until the aircraft returns to its original condition (damped oscillations)"
    },
    "ans": "C"
  },
  {
    "id": "Q983",
    "num": 983,
    "q": "Neutral dynamic stability:",
    "opts": {
      "A": "Means oscillations continue at constant amplitude indefinitely without converging or diverging",
      "B": "Means the aircraft experiences no oscillations at all following the initial displacement",
      "C": "Means any oscillations that occur are damped out almost immediately after the disturbance"
    },
    "ans": "A"
  },
  {
    "id": "Q984",
    "num": 984,
    "q": "Negative dynamic stability:",
    "opts": {
      "A": "Means oscillations increase in amplitude over time — a dangerous condition that can lead to structural failure",
      "B": "Means oscillations decrease rapidly in amplitude, returning the aircraft to its original trimmed state quickly",
      "C": "Is aerodynamically identical to positive dynamic stability, with oscillations behaving the same way in both conditions"
    },
    "ans": "A"
  },
  {
    "id": "Q985",
    "num": 985,
    "q": "An aircraft can have positive static stability but negative dynamic stability:",
    "opts": {
      "A": "No — static and dynamic stability are always directly linked and cannot diﬀer for a given aircraft configuration",
      "B": "Yes — it may tend to return initially but the oscillations grow in amplitude each cycle (divergent oscillation)",
      "C": "This is aerodynamically impossible in practice."
    },
    "ans": "B"
  },
  {
    "id": "Q986",
    "num": 986,
    "q": "Longitudinal stability is:",
    "opts": {
      "A": "Is stability about the longitudinal axis (roll stability) relating to the tendency to return to wings-level after a lateral disturbance",
      "B": "Is stability about the vertical axis (yaw stability) relating to the tendency to maintain heading after a directional disturbance",
      "C": "Stability about the lateral axis (pitch stability) — the tendency to return to the trimmed angle of attack after a pitch disturbance"
    },
    "ans": "C"
  },
  {
    "id": "Q987",
    "num": 987,
    "q": "The primary contributor to longitudinal stability is:",
    "opts": {
      "A": "The ailerons, which provide lateral control by diﬀerentially adjusting lift on each wing during roll manoeuvres",
      "B": "The vertical stabiliser (fin), which provides directional stability by creating a restoring yaw moment in sideslip",
      "C": "The horizontal stabiliser (tailplane), which provides a restoring pitching moment when the angle of attack changes"
    },
    "ans": "C"
  },
  {
    "id": "Q988",
    "num": 988,
    "q": "A conventional tailplane provides longitudinal stability by:",
    "opts": {
      "A": "Generating a corrective pitching moment when the aircraft is disturbed in pitch — if the nose pitches up, the tail produces more lift to push it back down",
      "B": "Reducing overall parasite drag by streamlining the airflow around the rear fuselage, thereby improving cruise performance",
      "C": "Generating additional forward thrust during climb by redirecting airflow from the horizontal surfaces aft of the wing"
    },
    "ans": "A"
  },
  {
    "id": "Q989",
    "num": 989,
    "q": "The CG must be forward of the neutral point for:",
    "opts": {
      "A": "Negative stability — the CG must be behind the neutral point so that disturbances are amplified for responsiveness",
      "B": "Neutral stability — the CG should be exactly at the neutral point so the aircraft holds any new attitude",
      "C": "Positive static longitudinal stability — the further forward, the more stable (but less manoeuvrable)"
    },
    "ans": "C"
  },
  {
    "id": "Q990",
    "num": 990,
    "q": "Longitudinal dihedral (decalage) is:",
    "opts": {
      "A": "The angle of sweepback between the wing leading edge and a line perpendicular to the fuselage centreline",
      "B": "The upward angle of the wings relative to the horizontal, which provides lateral roll stability in a sideslip",
      "C": "The diﬀerence in angle of incidence between the wing and the tailplane — it contributes to longitudinal stability"
    },
    "ans": "C"
  },
  {
    "id": "Q991",
    "num": 991,
    "q": "The phugoid (long-period) oscillation:",
    "opts": {
      "A": "Is a rapid, high-frequency oscillation in pitch angle and airspeed that is usually poorly damped and requires immediate pilot input",
      "B": "Is a long-period oscillation involving changes in altitude and speed at nearly constant angle of attack, usually lightly damped",
      "C": "Only occurs during supersonic flight regimes when shock-induced pressure oscillations excite the longitudinal dynamic modes"
    },
    "ans": "B"
  },
  {
    "id": "Q992",
    "num": 992,
    "q": "The short-period oscillation:",
    "opts": {
      "A": "Is a slow, long-period oscillation in altitude and airspeed that occurs with nearly constant angle of attack",
      "B": "Is the same mode as the phugoid, both terms describing an identical dynamic oscillation in pitch and speed",
      "C": "Is a rapid oscillation in angle of attack and pitch that is usually well damped — if poorly damped, it is dangerous"
    },
    "ans": "C"
  },
  {
    "id": "Q993",
    "num": 993,
    "q": "The short-period mode should be:",
    "opts": {
      "A": "Well damped (positive dynamic stability) — a poorly damped short-period mode makes the aircraft diﬃcult to control",
      "B": "Negatively stable for manoeuvrability, allowing the pilot to change pitch attitude more rapidly during aggressive flight manoeuvres",
      "C": "Neutrally stable so the aircraft holds whatever pitch attitude it is placed in without returning to the trimmed condition"
    },
    "ans": "A"
  },
  {
    "id": "Q994",
    "num": 994,
    "q": "Lateral stability is:",
    "opts": {
      "A": "Is stability about the lateral axis running from wingtip to wingtip, governing the pitch response to disturbances",
      "B": "Is stability about the vertical axis from top to bottom, governing the yaw response to directional disturbances",
      "C": "Stability about the longitudinal axis (roll stability) — the tendency to return to wings-level after a roll disturbance"
    },
    "ans": "C"
  },
  {
    "id": "Q995",
    "num": 995,
    "q": "Dihedral is:",
    "opts": {
      "A": "The upward angle of the wings from root to tip when viewed from the front — it provides positive lateral (roll) stability",
      "B": "The sweep angle of the wing leading edge when viewed from above, which determines high-speed compressibility characteristics",
      "C": "The downward angle of the wings from root to tip when viewed from the front, known as anhedral, which provides positive lateral stability"
    },
    "ans": "A"
  },
  {
    "id": "Q996",
    "num": 996,
    "q": "How dihedral provides lateral stability:",
    "opts": {
      "A": "During a sideslip it decreases the eﬀective angle of attack on the upper wing only, while the lower wing remains at its original incidence angle",
      "B": "The lower wing in a sideslip experiences an increase in apparent weight due to the gravity component, which generates a restoring roll moment",
      "C": "In a sideslip following a roll, the lower wing meets the airflow at a higher eﬀective angle of attack, producing more lift and rolling the aircraft back to level"
    },
    "ans": "C"
  },
  {
    "id": "Q997",
    "num": 997,
    "q": "Anhedral is:",
    "opts": {
      "A": "The sweep angle of the wing measured between the leading edge and a line perpendicular to the fuselage centreline",
      "B": "The downward angle of the wings from root to tip — it reduces lateral stability, used on aircraft with excessive lateral stability (e.g., high-wing, swept-wing)",
      "C": "The same as dihedral, referring to the upward angle of the wings from root to tip as viewed from the front"
    },
    "ans": "B"
  },
  {
    "id": "Q998",
    "num": 998,
    "q": "A high-wing configuration:",
    "opts": {
      "A": "Inherently has more lateral stability than a low-wing because sideslip crossflow around the fuselage raises the lift on the windward wing",
      "B": "Has less lateral stability than a low-wing because the centre of gravity sits above the wing, creating an overturning tendency in sideslip",
      "C": "Has neutral lateral stability because the wing position relative to the CG has no eﬀect on the rolling moment generated during sideslip"
    },
    "ans": "A"
  },
  {
    "id": "Q999",
    "num": 999,
    "q": "A low-wing configuration:",
    "opts": {
      "A": "Has less inherent lateral stability and typically requires more dihedral to achieve the desired level of stability",
      "B": "Has greater inherent lateral stability than a high-wing layout and normally requires less dihedral angle to remain stable",
      "C": "Relies on fuselage blanking eﬀects alone to provide suﬃcient roll stability without any geometric dihedral"
    },
    "ans": "A"
  },
  {
    "id": "Q1000",
    "num": 1000,
    "q": "Wing sweep contributes to lateral stability because:",
    "opts": {
      "A": "In a sideslip the leading wing sees a smaller eﬀective sweep angle and a higher eﬀective aspect ratio than the trailing wing and so makes more lift",
      "B": "It reduces lateral stability by allowing the sideslip airflow to pass symmetrically over both wings without any rolling moment",
      "C": "It has no eﬀect on lateral stability because wing sweep only influences the longitudinal and directional axes of the aircraft"
    },
    "ans": "A"
  },
  {
    "id": "Q1001",
    "num": 1001,
    "q": "Keel eﬀect:",
    "opts": {
      "A": "Only applies to marine vessels and has no relevance to aircraft lateral stability because aircraft do not operate in a fluid with a free surface",
      "B": "Is the lateral stabilising eﬀect produced by fuselage and fin surfaces below the CG — side force below the CG creates a restoring roll moment in a sideslip condition",
      "C": "Is the lateral stabilising eﬀect of the fuselage and vertical tail surfaces above the CG — in a sideslip, the side force above the CG produces a restoring roll"
    },
    "ans": "C"
  },
  {
    "id": "Q1002",
    "num": 1002,
    "q": "Excessive lateral stability:",
    "opts": {
      "A": "Is always desirable as it ensures the aircraft will return to wings-level flight rapidly following any lateral disturbance",
      "B": "Can result in excessive Dutch roll tendency or sluggish roll response, making the aircraft diﬃcult to handle in crosswinds",
      "C": "Has no negative eﬀects on handling because lateral stability only influences directional characteristics, not roll response"
    },
    "ans": "B"
  },
  {
    "id": "Q1003",
    "num": 1003,
    "q": "The Dutch roll is:",
    "opts": {
      "A": "A coupled pitching and rolling oscillation where the aircraft alternately pitches nose-up with left roll and nose-down with right roll",
      "B": "An oscillation involving coupled yawing and rolling motions — the aircraft yaws and rolls from side to side",
      "C": "A pure yawing oscillation about the vertical axis with no associated rolling motion, damped entirely by the vertical stabiliser"
    },
    "ans": "B"
  },
  {
    "id": "Q1004",
    "num": 1004,
    "q": "Dutch roll is controlled by:",
    "opts": {
      "A": "Reducing wing span to decrease the roll moment of inertia, making the aircraft less susceptible to yaw-roll coupling",
      "B": "Increasing dihedral angle to provide stronger lateral stability that overcomes any yawing oscillation tendency",
      "C": "A yaw damper system that automatically applies rudder corrections to damp the yawing oscillation"
    },
    "ans": "C"
  },
  {
    "id": "Q1005",
    "num": 1005,
    "q": "Spiral instability:",
    "opts": {
      "A": "Is a rapid oscillation in roll and yaw that occurs at high speed due to excessive lateral stability overwhelming the directional stability",
      "B": "Is always immediately dangerous and requires the pilot to take emergency corrective action as soon as any bank angle develops",
      "C": "Is a condition where a small bank angle leads to a slowly developing spiral dive — it is caused by strong directional stability combined with weak lateral stability"
    },
    "ans": "C"
  },
  {
    "id": "Q1006",
    "num": 1006,
    "q": "Directional stability is:",
    "opts": {
      "A": "Stability about the lateral (pitch) axis, controlling the nose-up and nose-down tendency of the aircraft after a disturbance",
      "B": "Stability about the longitudinal (roll) axis, governing the tendency of the aircraft to return to wings-level after a bank",
      "C": "Stability about the vertical (normal) axis (yaw stability) — the tendency to return to aligned flight after a yaw disturbance"
    },
    "ans": "C"
  },
  {
    "id": "Q1007",
    "num": 1007,
    "q": "The primary contributor to directional stability is:",
    "opts": {
      "A": "The horizontal stabiliser (tailplane), which primarily controls pitch rate rather than providing a directional restoring moment",
      "B": "The vertical stabiliser (fin), which generates a side force that yaws the aircraft back toward aligned flight when sideslip occurs",
      "C": "The ailerons, which generate diﬀerential lift that counters any sideslip-induced yawing tendency"
    },
    "ans": "B"
  },
  {
    "id": "Q1008",
    "num": 1008,
    "q": "The vertical fin provides directional stability because:",
    "opts": {
      "A": "It produces a small forward thrust component during sideslip by deflecting the airflow rearward past the tail section",
      "B": "It reduces the overall structural weight of the tail assembly by acting as a load-bearing element for the empennage",
      "C": "When the aircraft sideslips, the fin produces a side force that creates a yawing moment to realign the aircraft with the airflow"
    },
    "ans": "C"
  },
  {
    "id": "Q1009",
    "num": 1009,
    "q": "Directional stability is also called:",
    "opts": {
      "A": "Pitch stability, referring to the aircraft's tendency to return to a trimmed angle of attack after a longitudinal disturbance",
      "B": "Roll stability, describing the aircraft's natural tendency to level its wings following a lateral displacement",
      "C": "Weathercock stability, because the aircraft tends to weathercock into the relative airflow like a wind vane"
    },
    "ans": "C"
  },
  {
    "id": "Q1010",
    "num": 1010,
    "q": "Fuselage contribution to directional stability:",
    "opts": {
      "A": "The fuselage has no significant eﬀect on directional stability because its side area is symmetrically balanced about the CG",
      "B": "The fuselage is generally destabilising in yaw because the centre of pressure of the fuselage side area is typically ahead of the CG",
      "C": "The fuselage is always stabilising in yaw because the forward fuselage side area generates a restoring moment toward the relative wind"
    },
    "ans": "B"
  },
  {
    "id": "Q1011",
    "num": 1011,
    "q": "Ventral fins:",
    "opts": {
      "A": "Reduce directional stability by creating additional side area below the centre of gravity",
      "B": "Are dorsal fins mounted on top of the fuselage to supplement the vertical stabiliser eﬀectiveness at low angles of attack",
      "C": "Are small fins added below the fuselage to increase directional stability, especially at high angles of attack"
    },
    "ans": "C"
  },
  {
    "id": "Q1012",
    "num": 1012,
    "q": "Dorsal fins:",
    "opts": {
      "A": "Are extensions of the vertical stabiliser blended into the fuselage, increasing the eﬀective fin area and preventing fin stall at high sideslip angles",
      "B": "Reduce directional stability by disrupting the airflow across the vertical stabiliser at moderate sideslip angles",
      "C": "Are horizontal surfaces mounted along the fuselage that primarily contribute to pitch trim and longitudinal balance"
    },
    "ans": "A"
  },
  {
    "id": "Q1013",
    "num": 1013,
    "q": "The three axes of an aircraft are:",
    "opts": {
      "A": "Only longitudinal and lateral, with no vertical axis defined",
      "B": "Longitudinal (roll), lateral (pitch), and vertical/normal (yaw)",
      "C": "Forward, backward, and sideways relative to the fuselage"
    },
    "ans": "B"
  },
  {
    "id": "Q1014",
    "num": 1014,
    "q": "Roll is rotation about:",
    "opts": {
      "A": "The longitudinal axis (nose to tail) — controlled primarily by ailerons",
      "B": "The vertical axis running top to bottom through the centre of gravity, controlled by the rudder pedals",
      "C": "The lateral axis running wingtip to wingtip, controlled primarily by elevator deflection"
    },
    "ans": "A"
  },
  {
    "id": "Q1015",
    "num": 1015,
    "q": "Pitch is rotation about:",
    "opts": {
      "A": "The vertical axis (nose to tail line) controlled primarily by the rudder through diﬀerential pressure on the vertical stabiliser",
      "B": "The longitudinal axis (fore and aft) controlled primarily by the ailerons through diﬀerential lift on the wings",
      "C": "The lateral axis (wingtip to wingtip) — controlled primarily by the elevator or stabilator"
    },
    "ans": "C"
  },
  {
    "id": "Q1016",
    "num": 1016,
    "q": "Yaw is rotation about:",
    "opts": {
      "A": "The lateral axis — controlled by the ailerons through roll input",
      "B": "The vertical (normal) axis — controlled primarily by the rudder",
      "C": "The longitudinal axis — controlled by the ailerons and spoilers"
    },
    "ans": "B"
  },
  {
    "id": "Q1017",
    "num": 1017,
    "q": "Ailerons control roll by:",
    "opts": {
      "A": "Changing engine power settings on each side to create an asymmetric thrust condition that rolls the aircraft into the turn",
      "B": "Deflecting diﬀerentially — the up-going aileron reduces lift on one wing while the down-going aileron increases lift on the other, creating a rolling moment",
      "C": "Deflecting symmetrically so both ailerons move in the same direction, creating a uniform change in wing camber"
    },
    "ans": "B"
  },
  {
    "id": "Q1018",
    "num": 1018,
    "q": "Adverse yaw:",
    "opts": {
      "A": "Is the tendency of the aircraft to yaw away from the direction of a turn when ailerons are applied, because the down-going aileron produces more drag",
      "B": "Is the tendency of the aircraft to pitch nose-down during a coordinated turn due to asymmetric lift distribution across the wingspan",
      "C": "Is a yawing moment that occurs only at high speed during rapid roll inputs when diﬀerential spoiler deflection creates asymmetric drag forces"
    },
    "ans": "A"
  },
  {
    "id": "Q1019",
    "num": 1019,
    "q": "Adverse yaw is corrected by:",
    "opts": {
      "A": "Coordinated rudder input in the direction of the turn, diﬀerential aileron design, or Frise ailerons",
      "B": "Reducing the bank angle to decrease the horizontal lift component and allow the vertical tail to counteract the yawing tendency",
      "C": "Increasing aileron deflection further on both wings equally, which generates symmetric drag and cancels out the yaw moment"
    },
    "ans": "A"
  },
  {
    "id": "Q1020",
    "num": 1020,
    "q": "Diﬀerential ailerons:",
    "opts": {
      "A": "Have more up-travel than down-travel, producing more drag on the down-going wing to counteract adverse yaw",
      "B": "Only deflect in the downward direction on both wings simultaneously to function as symmetric drag devices during flight",
      "C": "Move in equal amounts both upward and downward, producing symmetric drag on each wing during a roll input"
    },
    "ans": "A"
  },
  {
    "id": "Q1021",
    "num": 1021,
    "q": "Frise ailerons:",
    "opts": {
      "A": "Have a nose that only projects above the wing upper surface when the aileron is deflected downward, reducing drag on the up-going wing side",
      "B": "Are functionally identical to plain ailerons with no special shaping of the leading edge to produce any diﬀerential drag eﬀect whatsoever",
      "C": "Have a nose that projects below the wing when the aileron is deflected upward, increasing drag on the down-going wing to reduce adverse yaw"
    },
    "ans": "C"
  },
  {
    "id": "Q1022",
    "num": 1022,
    "q": "The elevator controls pitch by:",
    "opts": {
      "A": "Changing the lift force on the horizontal tail, creating a pitching moment about the lateral axis",
      "B": "Directly altering the wing's angle of attack and camber to modify the main lifting surface's pitch contribution",
      "C": "Controlling the engine throttle setting through a mechanical linkage connected to the pitch control column input"
    },
    "ans": "A"
  },
  {
    "id": "Q1023",
    "num": 1023,
    "q": "A stabilator (all-moving tailplane):",
    "opts": {
      "A": "Is a conventional fixed horizontal stabiliser with a separately hinged elevator attached at its trailing edge for pitch control",
      "B": "Is a pitch control device used exclusively on gliders and sailplanes where low-speed control authority is critical",
      "C": "Is a horizontal tail surface that pivots as a whole rather than using a separate elevator, providing powerful pitch control"
    },
    "ans": "C"
  },
  {
    "id": "Q1024",
    "num": 1024,
    "q": "The rudder controls yaw by:",
    "opts": {
      "A": "Deflecting to create a rolling moment about the longitudinal axis that banks the aircraft into the desired turn direction",
      "B": "Deflecting to create a side force on the vertical tail, yawing the aircraft about the vertical axis",
      "C": "Controlling the diﬀerential engine thrust on multi-engine aircraft to generate asymmetric forces for directional changes"
    },
    "ans": "B"
  },
  {
    "id": "Q1025",
    "num": 1025,
    "q": "Trim tabs:",
    "opts": {
      "A": "Are small surfaces on the trailing edge of primary controls that can only be adjusted on the ground before flight, requiring maintenance access to change the setting manually",
      "B": "Are small surfaces on the trailing edge of primary controls that can be adjusted to hold the control surface in a deflected position, reducing pilot control forces to zero",
      "C": "Are the primary flight control surfaces themselves, directly connected to the cockpit controls and responsible for generating the main aerodynamic forces for pitch, roll and yaw"
    },
    "ans": "B"
  },
  {
    "id": "Q1026",
    "num": 1026,
    "q": "A balance tab:",
    "opts": {
      "A": "Moves in the opposite direction to the control surface to reduce the hinge moment and lighten the control forces",
      "B": "Is identical in function and operation to a trim tab mounted on the same control surface",
      "C": "Moves in the same direction as the control surface to increase the hinge moment felt by the pilot"
    },
    "ans": "A"
  },
  {
    "id": "Q1027",
    "num": 1027,
    "q": "A servo tab:",
    "opts": {
      "A": "Is the only surface directly controlled by the pilot — it deflects into the airflow, which aerodynamically moves the main control surface",
      "B": "Is the same mechanism as a balance tab, both being pilot-operated surfaces that move in the same direction as the control",
      "C": "Is used exclusively for trimming and cannot provide the primary aerodynamic force to deflect the main control surface"
    },
    "ans": "A"
  },
  {
    "id": "Q1028",
    "num": 1028,
    "q": "An anti-servo tab:",
    "opts": {
      "A": "Moves in the opposite direction to the control surface, reducing the hinge moment and decreasing pilot control force",
      "B": "Moves opposite to the control surface deflection, functioning identically to a servo tab to reduce stick forces at all speeds",
      "C": "Moves in the same direction as the control surface, increasing the control force — used on stabilators to prevent oversensitivity"
    },
    "ans": "C"
  },
  {
    "id": "Q1029",
    "num": 1029,
    "q": "Spring tab:",
    "opts": {
      "A": "Is functionally identical to a trim tab and operates at all speeds by deflecting in the opposite direction to the control surface to reduce forces",
      "B": "Only works at low speeds where aerodynamic hinge moments are minimal, becoming completely ineﬀective as dynamic pressure increases with airspeed",
      "C": "Only becomes eﬀective at high speeds where aerodynamic loads are high — at low speeds the control surface moves directly, at high speeds the tab assists"
    },
    "ans": "C"
  },
  {
    "id": "Q1030",
    "num": 1030,
    "q": "Stick force per G:",
    "opts": {
      "A": "Only applies to military fighter aircraft because civil transport aircraft use hydraulic systems that eliminate stick force variations",
      "B": "Is a measure of longitudinal manoeuvre stability — it is the control force required to produce a unit change in load factor",
      "C": "Is always zero in straight and level flight since the aircraft is in equilibrium and no load factor change occurs naturally"
    },
    "ans": "B"
  },
  {
    "id": "Q1031",
    "num": 1031,
    "q": "Positive manoeuvre stability means:",
    "opts": {
      "A": "Stick force required to pull G decreases progressively as load factor increases, making it easier to apply more G",
      "B": "An increase in back stick force is required to increase load factor (pull more G) — the pilot must deliberately apply force",
      "C": "The aircraft can achieve increasing load factor without the pilot applying any additional stick force input whatsoever"
    },
    "ans": "B"
  },
  {
    "id": "Q1032",
    "num": 1032,
    "q": "Mass balance on control surfaces:",
    "opts": {
      "A": "Prevents flutter by moving the CG of the control surface to or ahead of the hinge line using counterweights",
      "B": "Is installed only for trimming purposes, providing a fixed aerodynamic oﬀset to maintain neutral hinge moments in cruise",
      "C": "Increases flutter tendency by adding weight aft of the hinge line, which amplifies aerodynamic oscillations at high speed"
    },
    "ans": "A"
  },
  {
    "id": "Q1033",
    "num": 1033,
    "q": "Flutter is:",
    "opts": {
      "A": "A dangerous, self-excited aeroelastic oscillation of a control surface or structural component that can lead to rapid structural failure",
      "B": "The same phenomenon as aerodynamic buﬀet, which is a mild vibration caused by turbulent airflow over the wing at high angles",
      "C": "A gentle low-frequency vibration occurring only at low airspeeds, caused by smooth laminar airflow separating from the control surface hinge line"
    },
    "ans": "A"
  },
  {
    "id": "Q1034",
    "num": 1034,
    "q": "Flutter prevention requires:",
    "opts": {
      "A": "Requires only mass balancing of the control surfaces without any consideration of structural stiﬀness or speed limitation",
      "B": "Adequate structural stiﬀness, mass balancing of control surfaces, and staying within airspeed limits",
      "C": "Requires only that the aircraft operate at low speeds well below the design manoeuvre speed at all times during flight"
    },
    "ans": "B"
  },
  {
    "id": "Q1035",
    "num": 1035,
    "q": "Aileron reversal:",
    "opts": {
      "A": "Occurs at very high speeds when aerodynamic forces on the aileron twist the wing in the opposite direction, reversing the rolling eﬀect",
      "B": "Only occurs at low speeds near the stall when the reduced dynamic pressure on the ailerons allows adverse yaw to dominate the rolling moment",
      "C": "Is the normal operating behaviour of ailerons at all speeds, where the up-going aileron generates more drag than the down-going one"
    },
    "ans": "A"
  },
  {
    "id": "Q1036",
    "num": 1036,
    "q": "Divergence:",
    "opts": {
      "A": "Is a static aeroelastic instability where aerodynamic twisting forces exceed the structural restoring forces, causing the structure to twist to failure",
      "B": "Is a dynamic aeroelastic instability involving coupled bending and torsion oscillations that increase in amplitude with airspeed",
      "C": "Is the same phenomenon as flutter but occurring at lower airspeeds and aﬀecting only the control surfaces rather than the primary structure"
    },
    "ans": "A"
  },
  {
    "id": "Q1037",
    "num": 1037,
    "q": "Canard configuration:",
    "opts": {
      "A": "Places a small foreplane ahead of the main wing — the foreplane stalls first, providing a natural stallprotection",
      "B": "Eliminates the need for any horizontal stabilising surface by relying entirely on the main wing for pitch control",
      "C": "Uses a conventional aft-mounted horizontal tailplane positioned behind and below the main wing for longitudinal pitch stability"
    },
    "ans": "A"
  },
  {
    "id": "Q1038",
    "num": 1038,
    "q": "A T-tail configuration:",
    "opts": {
      "A": "Places the horizontal stabiliser on top of the vertical fin — this can lead to deep stall issues where the elevator becomes blanked by the wing wake",
      "B": "Has the horizontal stabiliser mounted at the base of the vertical fin, close to the fuselage centreline",
      "C": "Is considered the most inherently stable tail configuration because the elevator always remains in undisturbed airflow"
    },
    "ans": "A"
  },
  {
    "id": "Q1039",
    "num": 1039,
    "q": "Deep stall:",
    "opts": {
      "A": "Only occurs on low-wing aircraft with conventional tail configurations during high-speed approach",
      "B": "Occurs on T-tail aircraft when the horizontal stabiliser becomes immersed in the wing's stalled wake, losing eﬀectiveness and preventing stall recovery",
      "C": "Is easy to recover from on all aircraft types provided the pilot applies standard stall recovery inputs of nosedown elevator and full power"
    },
    "ans": "B"
  },
  {
    "id": "Q1040",
    "num": 1040,
    "q": "Stick pusher:",
    "opts": {
      "A": "Is a device only fitted to propeller-driven aircraft to prevent torque-induced stalls during high-power climb operations",
      "B": "Is a safety device that automatically pushes the control column forward when the aircraft approaches a stall, preventing entry into a deep stall",
      "C": "Is a safety mechanism that automatically pulls the control column rearward when the aircraft exceeds maximum permitted airspeed during descent"
    },
    "ans": "B"
  },
  {
    "id": "Q1041",
    "num": 1041,
    "q": "Active stability systems:",
    "opts": {
      "A": "Reduce overall flight safety by adding complexity, weight and potential failure modes to the aircraft systems",
      "B": "Use sensors and computers to continuously adjust control surfaces to maintain stability, allowing aircraft to be designed with reduced natural stability for performance benefits",
      "C": "Are purely mechanical systems that use springs, weights and linkages to maintain stability without any electronic input"
    },
    "ans": "B"
  },
  {
    "id": "Q1042",
    "num": 1042,
    "q": "Fly-by-wire (FBW) and stability:",
    "opts": {
      "A": "Replaces all manual flight controls with a direct mechanical linkage that bypasses the flight computer entirely, oﬀering no stability input",
      "B": "Manages engine thrust output exclusively through electronic throttle scheduling, without any interaction with the flight control surfaces",
      "C": "Allows reduced natural stability for improved performance and fuel eﬃciency, as the flight control computer provides artificial stability augmentation"
    },
    "ans": "C"
  },
  {
    "id": "Q1043",
    "num": 1043,
    "q": "Relaxed static stability:",
    "opts": {
      "A": "Means the aircraft has maximum natural stability with the CG well forward of the neutral point for the safest handling qualities",
      "B": "Is not used on any operational aircraft because the risks of reduced stability margins outweigh any potential performance benefits",
      "C": "Means the aircraft is designed with a CG near or behind the neutral point (reduced static margin) for lower trim drag and better manoeuvrability, relying on FBW for stability"
    },
    "ans": "C"
  },
  {
    "id": "Q1044",
    "num": 1044,
    "q": "Wash-out improves lateral stability by:",
    "opts": {
      "A": "Promoting earlier stall at the wingtip so that aileron authority is lost first, causing an abrupt uncommanded roll departure",
      "B": "Maintaining a uniform angle of incidence across the full span, which keeps the boundary layer transition point constant",
      "C": "Ensuring the wing root stalls before the tip, maintaining aileron eﬀectiveness and preventing a sudden roll at the stall"
    },
    "ans": "C"
  },
  {
    "id": "Q1045",
    "num": 1045,
    "q": "Coupling between lateral and directional stability:",
    "opts": {
      "A": "Roll and yaw are closely linked — a roll creates a sideslip which triggers yaw response, and vice versa, making independent analysis insuﬃcient",
      "B": "Roll about the longitudinal axis and yaw about the vertical axis are completely independent motions with no aerodynamic interaction between them",
      "C": "Is a coupling eﬀect that only appears when the aircraft exceeds the speed of sound in supersonic or transonic flight regimes"
    },
    "ans": "A"
  },
  {
    "id": "Q1046",
    "num": 1046,
    "q": "The roll mode:",
    "opts": {
      "A": "Is the primary directional mode that determines how quickly the aircraft responds to and damps out yaw disturbances from the vertical axis",
      "B": "Is the primary lateral mode — it determines how quickly the aircraft responds to and damps out roll commands",
      "C": "Is the primary longitudinal mode controlling how the aircraft responds to pitch inputs and maintains trim equilibrium"
    },
    "ans": "B"
  },
  {
    "id": "Q1047",
    "num": 1047,
    "q": "The spiral mode:",
    "opts": {
      "A": "Is a slow divergent or convergent motion combining gentle roll and yaw — a divergent spiral mode (spiral instability) leads to an increasing bank and descending spiral",
      "B": "Is a rapid oscillation in pitch that occurs at frequencies too high for the pilot to follow, requiring immediate power reduction",
      "C": "Is always well damped on all aircraft types and never develops into a dangerous flight condition during normal operations"
    },
    "ans": "A"
  },
  {
    "id": "Q1048",
    "num": 1048,
    "q": "Weathercock stability requires the vertical tail area to be:",
    "opts": {
      "A": "As small as possible to minimise the additional weight and wetted area drag contribution of the empennage to the overall aircraft",
      "B": "Reduced to zero for best overall performance since modern fly-by-wire systems can provide all necessary directional control electronically",
      "C": "Large enough to provide suﬃcient restoring yaw moment for the range of sideslip angles encountered in flight"
    },
    "ans": "C"
  },
  {
    "id": "Q1049",
    "num": 1049,
    "q": "Rudder authority must be suﬃcient to:",
    "opts": {
      "A": "Maintain directional control during asymmetric thrust (engine failure), crosswind landings and spin recovery",
      "B": "Only to maintain wings-level flight during normal cruise operations",
      "C": "Only to provide yaw damping inputs during turbulence encounters"
    },
    "ans": "A"
  },
  {
    "id": "Q1050",
    "num": 1050,
    "q": "Minimum control speed (VMC):",
    "opts": {
      "A": "Is the stalling speed in the takeoﬀ configuration, which defines the minimum flyable airspeed for the departure phase",
      "B": "Only applies to four-engine aircraft where the thrust asymmetry from one engine failure is proportionally smaller than on twins",
      "C": "Is the minimum speed at which the aircraft can be controlled with one engine inoperative and the other at maximum thrust — it is primarily a directional control limit"
    },
    "ans": "C"
  },
  {
    "id": "Q1051",
    "num": 1051,
    "q": "The spiral dive recovery:",
    "opts": {
      "A": "Involves pulling back hard on the control column immediately to arrest the descent, applying maximum elevator deflection first",
      "B": "Involves first levelling the wings with aileron, then gently pulling out of the dive — pulling back first without levelling wings tightens the spiral",
      "C": "Requires applying full power before any control input to regain airspeed and arrest the descent rate"
    },
    "ans": "B"
  },
  {
    "id": "Q1052",
    "num": 1052,
    "q": "The spin is:",
    "opts": {
      "A": "Is a high-speed rolling manoeuvre performed above the stalling speed where the aircraft rotates rapidly about its longitudinal axis",
      "B": "An autorotation where the aircraft descends in a helical path while stalled, with one wing more stalled than the other",
      "C": "Is the same as a spiral dive where the aircraft descends in an increasingly tight turn with airspeed building progressively"
    },
    "ans": "B"
  },
  {
    "id": "Q1053",
    "num": 1053,
    "q": "Spin recovery (standard):",
    "opts": {
      "A": "Requires applying full power and pulling the stick fully aft to increase the angle of attack and break the autorotation",
      "B": "Involves reducing power, applying full rudder opposite to the spin direction, moving the stick forward to break the stall, then levelling the wings",
      "C": "Is the same recovery procedure as a spiral dive recovery, using identical control inputs in both situations"
    },
    "ans": "B"
  },
  {
    "id": "Q1054",
    "num": 1054,
    "q": "Angle of incidence:",
    "opts": {
      "A": "Is the fixed angle between the wing chord line and the fuselage longitudinal axis — it is set during manufacture and does not change in flight",
      "B": "Is the same as angle of attack since both describe the orientation of the chord line relative to the oncoming airflow direction in all flight conditions",
      "C": "Changes continuously during flight as the pilot adjusts pitch attitude, because the wing chord alignment to the fuselage is not permanently fixed"
    },
    "ans": "A"
  },
  {
    "id": "Q1055",
    "num": 1055,
    "q": "The diﬀerence between angle of attack and angle of incidence:",
    "opts": {
      "A": "Angle of attack varies with aircraft attitude and changes constantly; angle of incidence is a fixed design parameter",
      "B": "Angle of incidence varies continuously in flight as the pilot adjusts pitch attitude relative to the oncoming airflow",
      "C": "They are identical terms describing the same aerodynamic angle measurement"
    },
    "ans": "A"
  },
  {
    "id": "Q1056",
    "num": 1056,
    "q": "Static longitudinal stability requires:",
    "opts": {
      "A": "A nose-up pitching moment that increases with angle of attack, providing a positive Cm versus alpha slope for stability",
      "B": "A nose-down pitching moment with increasing angle of attack (Cm vs alpha slope is negative) and the CG forward of the neutral point",
      "C": "The centre of gravity positioned behind the neutral point, allowing the aircraft a wider range of stable trim conditions"
    },
    "ans": "B"
  },
  {
    "id": "Q1057",
    "num": 1057,
    "q": "Pitch damping:",
    "opts": {
      "A": "Is generated exclusively by the main wing surfaces, which resist pitch rate changes through variations in their local angle of attack distribution along the span",
      "B": "Is provided by the tailplane — as the aircraft pitches up, the tail moves downward, increasing its angle of attack and generating a restoring moment",
      "C": "Is a theoretical concept that does not exist in practice on conventional fixed-wing aircraft and requires active electronic flight control augmentation to be eﬀective"
    },
    "ans": "B"
  },
  {
    "id": "Q1058",
    "num": 1058,
    "q": "Tail volume coeﬃcient:",
    "opts": {
      "A": "Is a measure of the eﬀectiveness of the horizontal tail for longitudinal stability — it is the product of tail area and tail arm divided by wing area and MAC",
      "B": "Is a measure of the internal volume of the empennage structure used for determining available space for systems installation",
      "C": "Is a dimensionless ratio that only applies to T-tail configurations where the horizontal stabiliser sits above the vertical fin and rudder assembly"
    },
    "ans": "A"
  },
  {
    "id": "Q1059",
    "num": 1059,
    "q": "Yaw damping:",
    "opts": {
      "A": "Is provided solely by diﬀerential aileron deflection, which creates asymmetric drag forces that oppose any uncommanded yawing motion",
      "B": "Does not exist as an aerodynamic property on fixed-wing aircraft and must be entirely provided by electronic stability systems",
      "C": "Is the natural aerodynamic damping of yawing oscillations provided by the fin — as the aircraft yaws, the fin generates a restoring side force"
    },
    "ans": "C"
  },
  {
    "id": "Q1060",
    "num": 1060,
    "q": "The minimum control speed in the air (VMCA):",
    "opts": {
      "A": "Is determined solely by the lift capability of the wing and has no relationship to rudder authority or yawing moments",
      "B": "Does not depend on rudder eﬀectiveness or fin size, being set entirely by the engine thrust asymmetry alone",
      "C": "Is limited by the rudder authority available to counteract the yawing moment from the operative engine(s) with one engine inoperative"
    },
    "ans": "C"
  },
  {
    "id": "Q1061",
    "num": 1061,
    "q": "Roll damping:",
    "opts": {
      "A": "Occurs naturally because the descending wing has an increased eﬀective angle of attack (more lift) and the ascending wing has less, opposing the roll",
      "B": "Is provided solely by the electronic yaw damper system, as there is no natural aerodynamic mechanism that opposes rolling motion in flight",
      "C": "Does not exist as a natural aerodynamic phenomenon and must be entirely generated by active flight control computer inputs"
    },
    "ans": "A"
  },
  {
    "id": "Q1062",
    "num": 1062,
    "q": "Inertial coupling:",
    "opts": {
      "A": "Is the same as Dutch roll oscillation, where the aircraft yaws and rolls alternately due to an imbalance between directional and lateral stability at moderate speeds",
      "B": "Can occur during rapid rolls when the fuselage mass moments about the pitch and yaw axes exceed the aerodynamic restoring moments, leading to departure from controlled flight",
      "C": "Only occurs at low speeds near the stall, where reduced aerodynamic damping allows the fuselage mass distribution to dominate the aircraft response to control inputs"
    },
    "ans": "B"
  },
  {
    "id": "Q1063",
    "num": 1063,
    "q": "The eﬀect of wing sweep on stability:",
    "opts": {
      "A": "Sweepback increases both lateral (dihedral eﬀect) and directional stability, but can promote Dutch roll if lateral stability becomes excessive",
      "B": "Sweepback primarily reduces directional stability while improving lateral stability, and it has no significant connection to oscillatory modes like Dutch roll",
      "C": "Forward sweep increases directional stability without aﬀecting lateral stability, and it eliminates any tendency toward spiral divergence or yaw coupling"
    },
    "ans": "A"
  },
  {
    "id": "Q1064",
    "num": 1064,
    "q": "Spoiler-aileron mixing:",
    "opts": {
      "A": "Reduces overall roll rate because the spoiler panels create additional drag on the lowered wing that opposes the intended direction of roll initiation",
      "B": "Uses spoilers together with ailerons for roll control at high speeds, where aileron eﬀectiveness alone may be insuﬃcient or could cause wing twist",
      "C": "Is never used on transport category aircraft because their ailerons are powerful enough at all speeds to provide adequate roll control without supplementation"
    },
    "ans": "B"
  },
  {
    "id": "Q1065",
    "num": 1065,
    "q": "A ruddervator:",
    "opts": {
      "A": "Only provides yaw control about the vertical axis, with pitch authority handled separately by a conventional horizontal stabiliser and elevator",
      "B": "Is a conventional hinged rudder surface attached to a fixed vertical fin that deflects to generate side force for directional control only",
      "C": "Combines the functions of elevator and rudder on a V-tail, deflecting together for pitch and diﬀerentially for yaw"
    },
    "ans": "C"
  },
  {
    "id": "Q1066",
    "num": 1066,
    "q": "V-tail (butterfly tail) configuration:",
    "opts": {
      "A": "Is an arrangement only used on gliders and light sailplanes where the reduced empennage weight is most beneficial",
      "B": "Combines horizontal and vertical tail functions into two surfaces set in a V-shape, reducing wetted area but requiring control mixing",
      "C": "Is the same design concept as a T-tail, both placing the horizontal stabiliser at the top of the vertical fin"
    },
    "ans": "B"
  },
  {
    "id": "Q1067",
    "num": 1067,
    "q": "A stick shaker:",
    "opts": {
      "A": "Introduces vibration through the entire aircraft airframe structure to alert passengers and crew of severe turbulence conditions ahead",
      "B": "Vibrates the control column to warn the pilot of an impending stall, triggered by the angle of attack sensing system",
      "C": "Is an overspeed warning device that activates only when the aircraft exceeds its maximum operating Mach number or VMO"
    },
    "ans": "B"
  },
  {
    "id": "Q1068",
    "num": 1068,
    "q": "The eﬀect of ice on stability:",
    "opts": {
      "A": "Ice on the tail can reduce its eﬀectiveness, potentially leading to a tail stall and pitch-down on some aircraft when flaps are extended",
      "B": "Ice on the surfaces improves stability by adding mass below the centre of gravity and increasing the overall inertia of the aircraft",
      "C": "Ice formation only degrades wing lift performance but has no measurable eﬀect on the aircraft's directional or longitudinal stability"
    },
    "ans": "A"
  },
  {
    "id": "Q1069",
    "num": 1069,
    "q": "Longitudinal static stability — 'stick fixed' vs 'stick free':",
    "opts": {
      "A": "Both conditions are identical in their eﬀect on longitudinal stability because elevator position has no influence on the restoring moment",
      "B": "Stick-fixed stability considers the elevator locked; stick-free allows the elevator to float, which generally reduces the stability margin",
      "C": "Stick-free stability is always greater than stick-fixed because a floating elevator increases the tail's eﬀective angle of attack"
    },
    "ans": "B"
  },
  {
    "id": "Q1070",
    "num": 1070,
    "q": "Elevator float:",
    "opts": {
      "A": "Is a structural failure of the elevator hinges caused by excessive aerodynamic loading during high-speed manoeuvres",
      "B": "Increases stability by providing additional positive pitch damping at all flight speeds and configurations",
      "C": "Is the tendency of the elevator to trail (float) upward due to aerodynamic hinge moments, which reduces the tailplane's contribution to stability"
    },
    "ans": "C"
  },
  {
    "id": "Q1071",
    "num": 1071,
    "q": "Rudder lock:",
    "opts": {
      "A": "Is a deliberate mechanical locking mechanism that holds the rudder in the neutral position during cruise flight to reduce pilot workload",
      "B": "Can occur when the rudder is deflected fully and aerodynamic forces prevent it from being centred, usually at low speed with high sideslip",
      "C": "Cannot happen on modern transport aircraft because fly-by-wire systems automatically limit rudder deflection at all speeds"
    },
    "ans": "B"
  },
  {
    "id": "Q1072",
    "num": 1072,
    "q": "Power eﬀects on lateral-directional stability:",
    "opts": {
      "A": "Propeller slipstream and engine gyroscopic eﬀects create cross-coupling between roll and yaw that changes with power setting",
      "B": "Power setting has no measurable eﬀect on lateral or directional stability characteristics in any phase of flight",
      "C": "Only jet engines produce eﬀects that influence lateral stability during normal flight operations"
    },
    "ans": "A"
  },
  {
    "id": "Q1073",
    "num": 1073,
    "q": "The eﬀect of increased altitude on stability:",
    "opts": {
      "A": "Stability actually increases at higher altitudes because the thinner air provides less aerodynamic force to cause disturbances",
      "B": "Altitude has no measurable eﬀect on the stability characteristics or damping ratios of the aircraft at any flight condition",
      "C": "At higher altitudes, reduced air density reduces the damping eﬀectiveness of all aerodynamic surfaces, potentially reducing stability margins"
    },
    "ans": "C"
  },
  {
    "id": "Q1074",
    "num": 1074,
    "q": "Autorotation in a spin:",
    "opts": {
      "A": "Is maintained by the diﬀerence in angle of attack between the two wings — the inner (more stalled) wing has more drag, sustaining the yaw",
      "B": "Is maintained by the diﬀerence in airspeed between the two wings, where the outer faster wing generates less lift and causes the aircraft to roll inward",
      "C": "Is maintained by residual engine thrust acting asymmetrically on the airframe and producing a sustained yawing moment during the descent"
    },
    "ans": "A"
  },
  {
    "id": "Q1075",
    "num": 1075,
    "q": "Stability augmentation systems (SAS):",
    "opts": {
      "A": "Use sensors, computers and actuators to deliberately reduce the aircraft's natural stability for performance gains",
      "B": "Are purely mechanical systems with cable linkages and no electronic components or computing elements",
      "C": "Use sensors, computers and actuators to enhance the aircraft's natural stability characteristics, improving handling qualities"
    },
    "ans": "C"
  }
];
