/* Decimals unit content. Built from the Week 4 to 6 lesson decks, answer keys, cover page and AOL rubric. */
var UNIT = {
 "title": "Decimals",
 "sub": "PYP 5 Maths · Term 3",
 "intention": "The decimal system organises numbers using place value, so we can show whole numbers and parts of a whole in one base ten system.",
 "weeks": [
  {
   "wk": 4,
   "title": "Multiplication problems and dividing decimals",
   "dates": "25 – 29 January 2027",
   "out": [
    3,
    4,
    5
   ]
  },
  {
   "wk": 5,
   "title": "Dividing by decimals and the four operations",
   "dates": "1 – 5 February 2027",
   "out": [
    3,
    4,
    5
   ]
  },
  {
   "wk": 6,
   "title": "Road Trip task (AOL)",
   "dates": "8 – 12 February 2027",
   "out": [
    1,
    2,
    3,
    4,
    5
   ]
  }
 ],
 "outcomes": [
  {
   "n": 1,
   "can": "I can read, write, round, compare and order decimals.",
   "full": "Recognise, read, write, represent, round off, compare, and order decimal numbers"
  },
  {
   "n": 2,
   "can": "I can change decimals to fractions, and fractions to decimals.",
   "full": "Convert decimals to fractions and fractions to decimals (to thousandths)"
  },
  {
   "n": 3,
   "can": "I can explain what happens to the digits when I multiply or divide by 10, 100 or 1000.",
   "full": "Explain patterns in the placement of the decimal point when a decimal is multiplied or divided by a power of 10"
  },
  {
   "n": 4,
   "can": "I can round to check that my answer makes sense.",
   "full": "Round off decimal numbers to check the reasonableness of their answers"
  },
  {
   "n": 5,
   "can": "I can choose a strategy I understand and use it well to add, subtract, multiply and divide decimals.",
   "full": "Investigate a variety of strategies and become proficient in at least one appropriate and efficient operation strategy that they understand"
  }
 ],
 "levels": [
  "W1",
  "W2",
  "M",
  "E1",
  "E2"
 ],
 "rubric": [
  {
   "name": "Decimals as part of a whole",
   "full": "Understands the relationship between fractions and decimals and decimals as a part of the whole.",
   "me": [
    "I am still mixing up the place values.",
    "I understand some of it, but I am not always right.",
    "I know decimals are parts of a whole, and I mostly use place value correctly.",
    "I am accurate, and I can explain my thinking.",
    "I can connect fractions and decimals when I share costs, use money or solve real problems."
   ],
   "t": [
    "Shows little understanding; major place value confusion.",
    "Partial understanding; some correct ideas but inconsistent accuracy.",
    "Understands decimals as parts of a whole; mostly accurate place value use.",
    "Strong understanding; mostly accurate in reasoning and explanations.",
    "Deep conceptual understanding: correctly connects fractions and decimals when sharing costs, using money, or real-world meaning."
   ]
  },
  {
   "name": "Read, write, compare and order",
   "full": "Reads, writes, compares and orders decimal fractions to thousandths or beyond.",
   "me": [
    "I often make mistakes when I read, write or compare decimals.",
    "I can read and write decimals, but I need help to compare them.",
    "I can read, write and compare decimals, and use place value to support my answers.",
    "I am accurate and confident, and I use place value to prove my comparisons.",
    "I am very precise, and I explain my comparisons clearly with totals, shares and discounts."
   ],
   "t": [
    "Cannot reliably read, write, or compare decimals; frequent errors.",
    "Can read/write decimals but needs support with comparing.",
    "Correctly reads, writes, compares; uses place value understanding to support answers, with minor explanation gaps.",
    "Accurate and confident; uses place value to justify comparisons.",
    "Highly precise; explains comparisons clearly when working with totals, shares, and discounts."
   ]
  },
  {
   "name": "Four operations in real life",
   "full": "Uses mental and written strategies for the four operations in decimals in real-life situations.",
   "me": [
    "I am not sure which strategy to use, and I make many mistakes.",
    "I try strategies, but they only work some of the time.",
    "I use written strategies that fit the problem, and most of my answers are right.",
    "I use quick mental and written strategies, my answers are right, and I can explain them.",
    "I can switch between strategies, work clearly and precisely, and say why my method works."
   ],
   "t": [
    "Strategies missing or incorrect; many computational errors.",
    "Attempts strategies but inconsistently; some correct work but several errors.",
    "Uses appropriate written strategies; mostly accurate calculations.",
    "Uses efficient mental and written strategies; all calculations accurate with mostly clear reasoning and explanations.",
    "Flexible and fluent with strategies; work is exceptionally clear, efficient, and precise with justification."
   ]
  }
 ]
};
var LESSONS = [
 {
  "n": 1,
  "wk": 4,
  "no": 1,
  "key": "W4L1",
  "title": "Decimal multiplication word problems",
  "short": "Multiplication problems",
  "lo": "Solve word problems that need multiplication of decimals, choosing the right operation and showing each step.",
  "out": [
   4,
   5
  ],
  "crit": [
   2
  ],
  "symbols": [
   [
    "★ ◯",
    "Try another strategy: repeated addition, an area model, or split the decimal (2.35 × 4 = 2 × 4 + 0.35 × 4)."
   ],
   [
    "?",
    "Check your computation: the multiplication facts and the number of decimal places."
   ],
   [
    "→",
    "Explain what you did and why it matters: I … because … ."
   ],
   [
    "★★",
    "Underline the key words that show the operation (each, per, times, for every)."
   ],
   [
    "EST",
    "Estimate first: round the decimal to the nearest whole number, then compare."
   ]
  ],
  "donow": [
   {
    "tag": "Last lesson",
    "q": "A budget is AED 100. Tickets cost AED 64.80. How much is left?",
    "options": [
     "AED 36.20",
     "AED 35.20",
     "AED 45.20",
     "AED 35.80"
    ],
    "answer": 1,
    "ok": "100.00 − 64.80 = 35.20."
   },
   {
    "tag": "Last week",
    "q": "0.4 × 0.7 = ?",
    "options": [
     "2.8",
     "0.28",
     "0.028",
     "0.11"
    ],
    "answer": 1,
    "ok": "Tenths × tenths = hundredths: 28 hundredths."
   },
   {
    "tag": "Last unit",
    "q": "Best estimate for 3.9 × 5.1?",
    "options": [
     "2",
     "15",
     "20",
     "200"
    ],
    "answer": 2,
    "ok": "4 × 5 = 20."
   },
   {
    "tag": "Last year",
    "q": "7 × 8 = 56, so 70 × 8 = ?",
    "options": [
     "56",
     "560",
     "5600",
     "78"
    ],
    "answer": 1,
    "ok": "70 is 10 times 7, so the product is 10 times 56."
   }
  ],
  "hook": {
   "title": "Is AED 10 enough?",
   "text": [
    "Juice boxes cost AED 1.75 each.",
    "Hamad wants 6 juice boxes."
   ],
   "q": "Is AED 10 enough? Decide first, then prove it.",
   "hint": "Estimate: 2 × 6 = ? Is 1.75 more or less than 2?",
   "options": [
    "Yes, with change left",
    "Yes, exactly AED 10",
    "No, he needs more"
   ],
   "answer": 2,
   "explain": "1.75 × 6 = 10.50, so he needs AED 0.50 more. The estimate 2 × 6 = 12 tells you it will be close."
  },
  "know": [
   "Key words each, per, every, times and “of” often mean MULTIPLY.",
   "A bar model with equal parts shows a multiplication.",
   "Multiply as whole numbers, then count the decimal places.",
   "Two-step problems: multiply first, then add or subtract.",
   "Estimate first to check the size of the answer.",
   "Write the answer as a sentence with the unit."
  ],
  "ido": [
   {
    "title": "One-step problem",
    "problem": "The school team runs 5 laps of the field. Each lap is 246.75 m. How far do they run?",
    "steps": [
     [
      "Key word",
      "“Each” tells us to multiply."
     ],
     [
      "Estimate",
      "250 × 5 = 1250"
     ],
     [
      "Multiply",
      "24675 × 5 = 123375. Two decimal places, so 1233.75."
     ],
     [
      "Answer",
      "They run 1233.75 m."
     ]
    ]
   },
   {
    "title": "Two-step problem",
    "problem": "Anil weighs 56.74 kg. His father is 1.5 times as heavy. How much heavier is his father than Anil?",
    "steps": [
     [
      "Step 1: times → multiply",
      "56.74 × 1.5 = 85.11"
     ],
     [
      "Step 2: how much heavier → subtract",
      "85.11 − 56.74 = 28.37"
     ],
     [
      "Check with an estimate",
      "57 × 1.5 is about 85, and 85 − 57 = 28."
     ],
     [
      "Answer",
      "His father is 28.37 kg heavier."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "q": "6 books at AED 12.50 each",
    "wrong": "AED 18.50",
    "why": "They added 6 instead of multiplying. “Each” means multiply.",
    "fix": "6 × 12.50 = AED 75.00"
   },
   {
    "q": "4 bags of 3.25 kg",
    "wrong": "130 kg",
    "why": "The decimal places were not counted. The estimate 3 × 4 = 12 shows 130 is far too big.",
    "fix": "4 × 3.25 = 13 kg"
   }
  ],
  "wedo": {
   "intro": "There are 240 boxes with 25 bags of coffee in each box. Each bag weighs 0.62 kg. What is the total weight of the coffee?",
   "items": [
    {
     "q": "Step 1: how many bags? 240 × 25",
     "key": 6000,
     "a": "240 × 25 = 6000 bags"
    },
    {
     "q": "Step 2: total weight? 6000 × 0.62",
     "key": 3720,
     "a": "6000 × 0.62 = 3720 kg"
    }
   ],
   "note": "Finish with a sentence: “The coffee weighs … kg.”"
  },
  "cfu": [
   {
    "q": "Each ticket costs AED 12.50. Which calculation finds the cost of 3 tickets?",
    "options": [
     "12.50 + 3",
     "12.50 × 3",
     "12.50 ÷ 3",
     "12.50 − 3"
    ],
    "answer": 1,
    "why": [
     "Adding 3 only adds AED 3.",
     "“Each” → multiply: 12.50 × 3 = AED 37.50.",
     "Dividing shares the cost of one ticket.",
     "Subtracting makes it cheaper than one ticket."
    ],
    "ok": "“Each” → multiply: 12.50 × 3 = AED 37.50."
   },
   {
    "q": "Which key word usually means MULTIPLY?",
    "options": [
     "left",
     "each",
     "difference",
     "share"
    ],
    "answer": 1,
    "why": [
     "“Left” means subtract.",
     "“each / per / every / times” → multiply.",
     "“Difference” means subtract.",
     "“Share” means divide."
    ],
    "ok": "“each / per / every / times” → multiply."
   },
   {
    "q": "A bar model has 5 equal parts. Each part is 0.75 m. The whole bar is…",
    "options": [
     "5.75 m",
     "3.75 m",
     "0.15 m",
     "37.5 m"
    ],
    "answer": 1,
    "why": [
     "Added instead of multiplied.",
     "5 × 0.75 = 3.75 m",
     "Divided instead of multiplied.",
     "Place value: too big."
    ],
    "ok": "5 × 0.75 = 3.75 m"
   },
   {
    "q": "Best estimate: 6 bags at AED 9.95 each",
    "options": [
     "AED 50",
     "AED 60",
     "AED 6",
     "AED 600"
    ],
    "answer": 1,
    "why": [
     "Rounded 9.95 down.",
     "9.95 ≈ 10, 6 × 10 = 60.",
     "Place value: too small.",
     "Place value: too big."
    ],
    "ok": "9.95 ≈ 10, 6 × 10 = 60."
   }
  ],
  "cfuType": [
   {
    "q": "A pen costs AED 3.45. What do 4 pens cost?",
    "key": 13.8,
    "a": "3.45 × 4 = AED 13.80"
   },
   {
    "q": "Lina buys 2 juices at AED 4.60 each. She pays with AED 20. How much change does she get?",
    "key": 10.8,
    "a": "2 × 4.60 = 9.20; 20 − 9.20 = AED 10.80"
   }
  ],
  "youdo": {
   "help": "Key words · EST · bar model · multiply · answer sentence\nExample: 3 juices at AED 2.50 each → 3 × 2.50 = AED 7.50",
   "ready": [
    {
     "q": "A notebook costs AED 4.25. How much do 6 cost?",
     "key": 25.5,
     "a": "AED 25.50"
    },
    {
     "q": "A bottle holds 1.5 l. How much do 8 bottles hold?",
     "key": 12,
     "a": "12 l"
    },
    {
     "q": "Omar runs 2.4 km a day. How far does he run in 5 days?",
     "key": 12,
     "a": "12 km"
    }
   ],
   "steady": [
    {
     "q": "A bag of rice weighs 2.75 kg. How much do 12 bags weigh?",
     "key": 33,
     "a": "33 kg"
    },
    {
     "q": "Sara buys 3 books at AED 18.95 each. She pays with AED 100. How much change does she get?",
     "key": 43.15,
     "a": "Spent AED 56.85; change AED 43.15"
    }
   ],
   "go": [
    {
     "q": "A book cost AED 10.50 in 2024. Its price doubles every year. What will it cost in 2027?",
     "key": 84,
     "a": "10.50 × 2 × 2 × 2 = AED 84"
    },
    {
     "q": "A car uses 6.4 l of petrol per 100 km. Petrol costs AED 2.85 per litre. How much does petrol cost for 250 km?",
     "key": 45.6,
     "a": "6.4 × 2.5 = 16 l; 16 × 2.85 = AED 45.60"
    }
   ],
   "ext": {
    "q": "Pens cost AED 1.75 each, or AED 18.60 for a pack of 12. How much do you save by buying the pack?",
    "key": 2.4,
    "a": "12 × 1.75 = 21.00; 21.00 − 18.60 = AED 2.40"
   }
  },
  "rally": [
   [
    {
     "q": "A bag of flour weighs 2.25 kg. How much do 8 bags weigh?",
     "key": 18,
     "a": "18 kg"
    },
    {
     "q": "A bottle holds 1.75 L. How much do 6 bottles hold?",
     "key": 10.5,
     "a": "10.5 L"
    }
   ],
   [
    {
     "q": "4 cinema tickets cost AED 32.50 each. You pay with AED 150. What is your change?",
     "key": 20,
     "a": "130.00 → AED 20.00"
    },
    {
     "q": "3 shirts cost AED 45.75 each. You pay with AED 200. What is your change?",
     "key": 62.75,
     "a": "137.25 → AED 62.75"
    }
   ]
  ],
  "exit": [
   {
    "q": "A pencil case costs AED 7.80. What do 5 cost?",
    "options": [
     "AED 12.80",
     "AED 39",
     "AED 3.90",
     "AED 35.40"
    ],
    "answer": 1,
    "why": [
     "Added 5 instead of multiplying.",
     "7.80 × 5 = 39.00",
     "Place value: too small.",
     "Did 7 × 5 = 35 and 0.8 × 5 as 0.40."
    ],
    "ok": "7.80 × 5 = 39.00"
   },
   {
    "q": "Mariam needs 8 ribbons, each 0.75 m. She has 5 m. Is it enough?",
    "options": [
     "Yes – 8 × 0.75 = 4 m",
     "No – 8 × 0.75 = 6 m",
     "Yes – 8 × 0.75 = 0.6 m",
     "No – 8 + 0.75 = 8.75 m"
    ],
    "answer": 1,
    "why": [
     "8 × 0.75 is 6, not 4.",
     "She needs 6 m, so 1 m more.",
     "Too many decimal places.",
     "Added instead of multiplied."
    ],
    "ok": "She needs 6 m, so 1 m more."
   },
   {
    "q": "4 bottles each hold 1.5 L. How much more juice is needed to make 8 L?",
    "options": [
     "6 L",
     "2 L",
     "14 L",
     "2.5 L"
    ],
    "answer": 1,
    "why": [
     "Stopped after the first step.",
     "4 × 1.5 = 6, then 8 − 6 = 2 L.",
     "Added everything.",
     "Added 4 + 1.5 instead of multiplying."
    ],
    "ok": "4 × 1.5 = 6, then 8 − 6 = 2 L."
   },
   {
    "q": "Return bus $4.10 + 3D ticket $19.00 + glasses $1.00 = ?",
    "options": [
     "$24.10",
     "$23.10",
     "$22.05",
     "$25.10"
    ],
    "answer": 0,
    "why": [
     "4.10 + 19.00 + 1.00 = 24.10",
     "Forgot the glasses.",
     "Used the one-way fare.",
     "Carried 1 too many."
    ],
    "ok": "4.10 + 19.00 + 1.00 = 24.10",
    "tag": "Last lesson"
   }
  ],
  "plan": [
   [
    5,
    "Do Now",
    "Retrieval Grid: last lesson, last week, last unit, last year. Scan the whiteboards; no points.",
    "Answer on whiteboards with a letter and one reason."
   ],
   [
    4,
    "Turn & Talk",
    "Juice boxes cost AED 1.75 each. Hamad wants 6 juice boxes. Is AED 10 enough? Decide first, then prove it.",
    "Decide first, then prove it to a partner."
   ],
   [
    2,
    "Learning outcomes",
    "Share the outcome and the To Know points.",
    "Choose the To Know point they need most."
   ],
   [
    8,
    "I Do",
    "Model “one-step problem” and “two-step problem” with the picture model.",
    "Predict each next step before it is shown."
   ],
   [
    4,
    "Spot the mistake",
    "Show “AED 18.50” for 6 books at AED 12.50 each. Ask what went wrong.",
    "Explain the error and correct it."
   ],
   [
    7,
    "We Do",
    "There are 240 boxes with 25 bags of coffee in each box. Each bag weighs 0.62 kg. What is the total weight of the coffee?",
    "Draw the model, then calculate with a partner."
   ],
   [
    4,
    "Check for understanding",
    "Six short questions suggest Ready, Steady or Go. Change a route if needed.",
    "Answer alone, then see their route."
   ],
   [
    10,
    "You Do",
    "Ready: A notebook costs AED 4.25. How much do 6 cost? Steady: A bag of rice weighs 2.75 kg. How much do 12 bags weigh? Go: A book cost AED 10.50 in 2024. Its price doubles every year. What will it cost in 2027?",
    "Ready + one Steady, Steady + one Go, or Go + extension. Estimate first."
   ],
   [
    3,
    "Rally Coach",
    "Listen for coaching questions.",
    "Partner A solves, Partner B coaches, then swap."
   ],
   [
    3,
    "Exit Ticket",
    "Three questions on today and one from last lesson.",
    "One try, alone."
   ]
  ]
 },
 {
  "n": 2,
  "wk": 4,
  "no": 2,
  "key": "W4L2",
  "title": "Dividing by 10, 100 and 1000",
  "short": "Divide by 10, 100, 1000",
  "lo": "Divide whole numbers and decimals by 10, 100 and 1000 using place value.",
  "out": [
   3,
   4
  ],
  "crit": [
   0,
   1
  ],
  "symbols": [
   [
    "★ ◯",
    "Try another strategy: check by multiplying back, or use an equivalent division (4.8 ÷ 0.6 = 48 ÷ 6)."
   ],
   [
    "?",
    "Check your computation: is the decimal point straight up? Did you multiply BOTH numbers to make the divisor whole?"
   ],
   [
    "→",
    "Explain what you did and why it matters: I … because … ."
   ],
   [
    "★★",
    "Underline the key words that show the operation (share equally, each, per, how many)."
   ],
   [
    "EST",
    "Estimate first: round to friendly numbers, then compare with your answer."
   ]
  ],
  "donow": [
   {
    "tag": "Last lesson",
    "q": "A team runs 5 laps of 246.75 m. How far is that?",
    "options": [
     "1203.75 m",
     "1233.75 m",
     "251.75 m",
     "12 337.5 m"
    ],
    "answer": 1,
    "ok": "246.75 × 5 = 1233.75."
   },
   {
    "tag": "Last week",
    "q": "2.5 × 3 = ?",
    "options": [
     "6.15",
     "7.5",
     "0.75",
     "75"
    ],
    "answer": 1,
    "ok": "5 tenths × 3 = 15 tenths = 1.5; 6 + 1.5 = 7.5."
   },
   {
    "tag": "Last unit",
    "q": "Which is larger: 2/3 or 3/5?",
    "options": [
     "2/3",
     "3/5",
     "They are equal",
     "You cannot tell"
    ],
    "answer": 0,
    "ok": "2/3 = 10/15 and 3/5 = 9/15."
   },
   {
    "tag": "Last year",
    "q": "3600 ÷ 100 = ?",
    "options": [
     "360",
     "36",
     "3.6",
     "36 000"
    ],
    "answer": 1,
    "ok": "Each digit moves two places right."
   }
  ],
  "hook": {
   "title": "What really moves?",
   "text": [
    "Ahmed says: “When you divide by 10, the decimal point moves one place to the left.”"
   ],
   "q": "What is the best way to describe 45.6 ÷ 10?",
   "hint": "What happens to the value of each digit? Where does the 4 go?",
   "options": [
    "The decimal point moves left",
    "Every digit moves one place to the right",
    "A zero is taken off the end"
   ],
   "answer": 1,
   "explain": "Each digit becomes 10 times smaller, so every digit moves one place to the right: 45.6 → 4.56. The point stays where it is."
  },
  "know": [
   "Dividing by 10 moves every digit ONE place to the right (each digit is 10 times smaller).",
   "Dividing by 100 moves the digits two places; by 1000, three places.",
   "The decimal point stays where it is; the digits move.",
   "Write zeros as placeholders when needed: 7 ÷ 100 = 0.07.",
   "Dividing by 10 is the inverse of multiplying by 10.",
   "Check: the answer must be smaller than the number you started with."
  ],
  "ido": [
   {
    "title": "Digits move to the right",
    "problem": "456 ÷ 10, 100 and 1000",
    "steps": [
     [
      "÷ 10",
      "Each digit moves 1 place right → 45.6"
     ],
     [
      "÷ 100",
      "2 places right → 4.56"
     ],
     [
      "÷ 1000",
      "3 places right → 0.456"
     ],
     [
      "Notice",
      "The point stays; the digits move."
     ]
    ]
   },
   {
    "title": "Zeros as placeholders",
    "problem": "7 ÷ 100 and 3.2 ÷ 1000",
    "steps": [
     [
      "7 ÷ 100",
      "7 ones become 7 hundredths. Fill the empty tenths place with 0 → 0.07"
     ],
     [
      "3.2 ÷ 1000",
      "The digits move 3 places. Fill the empty places with zeros → 0.0032"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "q": "3.6 ÷ 100",
    "wrong": "0.36",
    "why": "The digits moved only one place. That is ÷ 10.",
    "fix": "3.6 ÷ 100 = 0.036"
   },
   {
    "q": "52 ÷ 1000",
    "wrong": "0.52",
    "why": "The digits moved two places instead of three, and the empty place needs a zero.",
    "fix": "52 ÷ 1000 = 0.052"
   }
  ],
  "wedo": {
   "intro": "Slide every digit on the place value chart, then write the answer.",
   "items": [
    {
     "q": "40.6 ÷ 10",
     "key": 4.06,
     "a": "4.06"
    },
    {
     "q": "40.6 ÷ 1000",
     "key": 0.0406,
     "a": "0.0406"
    },
    {
     "q": "0.4 ÷ 100",
     "key": 0.004,
     "a": "0.004"
    },
    {
     "q": "19.784 ÷ 10",
     "key": 1.9784,
     "a": "1.9784"
    }
   ],
   "note": "Say it together: “Each digit is 10 (or 100, or 1000) times smaller.”"
  },
  "cfu": [
   {
    "q": "23.5 ÷ 100 = ?",
    "options": [
     "2.35",
     "0.235",
     "2350",
     "0.0235"
    ],
    "answer": 1,
    "why": [
     "That is ÷ 10.",
     "Digits move 2 places right → 0.235.",
     "That is × 100.",
     "That is ÷ 1000."
    ],
    "ok": "Digits move 2 places right → 0.235."
   },
   {
    "q": "In 345.6, the digit 4 is worth…",
    "options": [
     "4",
     "40",
     "400",
     "0.4"
    ],
    "answer": 1,
    "why": [
     "4 is in the tens place.",
     "4 tens = 40.",
     "The hundreds digit is 3.",
     "The tenths digit is 6."
    ],
    "ok": "4 tens = 40."
   },
   {
    "q": "3.7 × 100 = ?",
    "options": [
     "3.700",
     "370",
     "37",
     "300.7"
    ],
    "answer": 1,
    "why": [
     "“Add two zeros” does not work for decimals.",
     "Digits move 2 places left.",
     "That is × 10.",
     "Only the ones digit moved."
    ],
    "ok": "Digits move 2 places left."
   },
   {
    "q": "Dividing by 10 makes every digit…",
    "options": [
     "10 times bigger",
     "10 times smaller",
     "1 smaller",
     "stay the same"
    ],
    "answer": 1,
    "why": [
     "That is × 10.",
     "Each digit moves ONE place to the right.",
     "That is − 1.",
     "The value does change."
    ],
    "ok": "Each digit moves ONE place to the right."
   }
  ],
  "cfuType": [
   {
    "q": "81.4 ÷ 10 = ?",
    "key": 8.14,
    "a": "8.14"
   },
   {
    "q": "6 ÷ 1000 = ?",
    "key": 0.006,
    "a": "0.006"
   }
  ],
  "youdo": {
   "help": "EST · count the places · fill zeros · check: smaller?\nExample: 5.3 ÷ 100 → digits move 2 places right → 0.053",
   "ready": [
    {
     "q": "68 ÷ 10",
     "key": 6.8,
     "a": "6.8"
    },
    {
     "q": "345 ÷ 100",
     "key": 3.45,
     "a": "3.45"
    },
    {
     "q": "2.4 ÷ 10",
     "key": 0.24,
     "a": "0.24"
    },
    {
     "q": "7 ÷ 100",
     "key": 0.07,
     "a": "0.07"
    }
   ],
   "steady": [
    {
     "q": "56.2 ÷ 100",
     "key": 0.562,
     "a": "0.562"
    },
    {
     "q": "8.7 ÷ 1000",
     "key": 0.0087,
     "a": "0.0087"
    },
    {
     "q": "1250 ÷ 1000",
     "key": 1.25,
     "a": "1.25"
    },
    {
     "q": "1000 identical coins weigh 7500 g. How much does one coin weigh?",
     "key": 7.5,
     "a": "7.5 g"
    }
   ],
   "go": [
    {
     "q": "What goes in the box? 36.4 ÷ ☐ = 0.364",
     "key": 100,
     "a": "100"
    },
    {
     "q": "What goes in the box? ☐ ÷ 1000 = 0.045",
     "key": 45,
     "a": "45"
    },
    {
     "q": "AED 245 is shared equally by 100 students. How much does each get?",
     "key": 2.45,
     "a": "AED 2.45"
    }
   ],
   "ext": {
    "q": "A stack of 1000 sheets of paper is 85 mm thick. How thick is one sheet? How thick are 100 sheets? Give both answers.",
    "key": {
     "all": [
      0.085,
      8.5
     ]
    },
    "a": "85 ÷ 1000 = 0.085 mm; 100 sheets = 8.5 mm"
   }
  },
  "rally": [
   [
    {
     "q": "456 ÷ 100",
     "key": 4.56,
     "a": "4.56"
    },
    {
     "q": "789 ÷ 1000",
     "key": 0.789,
     "a": "0.789"
    }
   ],
   [
    {
     "q": "3.2 ÷ 10",
     "key": 0.32,
     "a": "0.32"
    },
    {
     "q": "0.5 ÷ 100",
     "key": 0.005,
     "a": "0.005"
    }
   ]
  ],
  "exit": [
   {
    "q": "45 ÷ 100 = ?",
    "options": [
     "4.5",
     "0.45",
     "4500",
     "0.045"
    ],
    "answer": 1,
    "why": [
     "That is ÷ 10.",
     "Digits move 2 places right.",
     "Multiplied instead of dividing.",
     "That is ÷ 1000."
    ],
    "ok": "Digits move 2 places right."
   },
   {
    "q": "6.3 ÷ 10 = ?",
    "options": [
     "6.03",
     "0.63",
     "63",
     "0.063"
    ],
    "answer": 1,
    "why": [
     "Put a zero after the point instead of moving the digits.",
     "Digits move 1 place right.",
     "Multiplied instead.",
     "That is ÷ 100."
    ],
    "ok": "Digits move 1 place right."
   },
   {
    "q": "2.5 ÷ 1000 = ?",
    "options": [
     "0.0025",
     "0.025",
     "2500",
     "0.25"
    ],
    "answer": 0,
    "why": [
     "Digits move 3 places right.",
     "That is ÷ 100.",
     "Multiplied instead.",
     "That is ÷ 10."
    ],
    "ok": "Digits move 3 places right."
   },
   {
    "q": "Each box weighs 2.4 kg. 3 boxes weigh…",
    "options": [
     "5.4 kg",
     "7.2 kg",
     "0.72 kg",
     "6.12 kg"
    ],
    "answer": 1,
    "why": [
     "Added 3 instead of multiplying.",
     "2.4 × 3 = 7.2 kg",
     "Too many decimal places.",
     "Did 0.4 × 3 as 0.12."
    ],
    "ok": "2.4 × 3 = 7.2 kg",
    "tag": "Last lesson"
   }
  ],
  "plan": [
   [
    5,
    "Do Now",
    "Retrieval Grid: last lesson, last week, last unit, last year. Scan the whiteboards; no points.",
    "Answer on whiteboards with a letter and one reason."
   ],
   [
    4,
    "Turn & Talk",
    "Ahmed says: “When you divide by 10, the decimal point moves one place to the left.” What is the best way to describe 45.6 ÷ 10?",
    "Decide first, then prove it to a partner."
   ],
   [
    2,
    "Learning outcomes",
    "Share the outcome and the To Know points.",
    "Choose the To Know point they need most."
   ],
   [
    8,
    "I Do",
    "Model “digits move to the right” and “zeros as placeholders” with the picture model.",
    "Predict each next step before it is shown."
   ],
   [
    4,
    "Spot the mistake",
    "Show “0.36” for 3.6 ÷ 100. Ask what went wrong.",
    "Explain the error and correct it."
   ],
   [
    7,
    "We Do",
    "Slide every digit on the place value chart, then write the answer.",
    "Draw the model, then calculate with a partner."
   ],
   [
    4,
    "Check for understanding",
    "Six short questions suggest Ready, Steady or Go. Change a route if needed.",
    "Answer alone, then see their route."
   ],
   [
    10,
    "You Do",
    "Ready: 68 ÷ 10 Steady: 56.2 ÷ 100 Go: What goes in the box? 36.4 ÷ ☐ = 0.364",
    "Ready + one Steady, Steady + one Go, or Go + extension. Estimate first."
   ],
   [
    3,
    "Rally Coach",
    "Listen for coaching questions.",
    "Partner A solves, Partner B coaches, then swap."
   ],
   [
    3,
    "Exit Ticket",
    "Three questions on today and one from last lesson.",
    "One try, alone."
   ]
  ]
 },
 {
  "n": 3,
  "wk": 4,
  "no": 3,
  "key": "W4L3",
  "title": "Decimal divided by a whole number",
  "short": "Decimal ÷ whole number",
  "lo": "Divide a decimal by a whole number, bringing the decimal point straight up into the quotient.",
  "out": [
   4,
   5
  ],
  "crit": [
   0,
   2
  ],
  "symbols": [
   [
    "★ ◯",
    "Try another strategy: check by multiplying back, or use an equivalent division (4.8 ÷ 0.6 = 48 ÷ 6)."
   ],
   [
    "?",
    "Check your computation: is the decimal point straight up? Did you multiply BOTH numbers to make the divisor whole?"
   ],
   [
    "→",
    "Explain what you did and why it matters: I … because … ."
   ],
   [
    "★★",
    "Underline the key words that show the operation (share equally, each, per, how many)."
   ],
   [
    "EST",
    "Estimate first: round to friendly numbers, then compare with your answer."
   ]
  ],
  "donow": [
   {
    "tag": "Last lesson",
    "q": "45.6 ÷ 10 = ?",
    "options": [
     "45.06",
     "4.56",
     "456",
     "0.456"
    ],
    "answer": 1,
    "ok": "Digits move one place right; the point stays."
   },
   {
    "tag": "Last week",
    "q": "One bag weighs 0.62 kg. How much do 10 bags weigh?",
    "options": [
     "0.62 kg",
     "6.2 kg",
     "62 kg",
     "0.062 kg"
    ],
    "answer": 1,
    "ok": "× 10 moves each digit one place left."
   },
   {
    "tag": "Last unit",
    "q": "Highest common factor of 18 and 24?",
    "options": [
     "3",
     "6",
     "12",
     "72"
    ],
    "answer": 1,
    "ok": "Factors of 18: 1, 2, 3, 6, 9, 18 – 6 is the largest that also divides 24."
   },
   {
    "tag": "Last year",
    "q": "84 ÷ 4 = ?",
    "options": [
     "22",
     "21",
     "20",
     "24"
    ],
    "answer": 1,
    "ok": "80 ÷ 4 = 20 and 4 ÷ 4 = 1."
   }
  ],
  "hook": {
   "title": "Share the sandwich",
   "text": [
    "A sandwich is 1.5 m long.",
    "3 friends share it equally."
   ],
   "q": "How long is each piece?",
   "hint": "1.5 m = 150 cm. What is 150 ÷ 3? Change it back to metres.",
   "options": [
    "5 m",
    "0.5 m",
    "0.05 m"
   ],
   "answer": 1,
   "explain": "150 cm ÷ 3 = 50 cm = 0.5 m. Or: 15 tenths ÷ 3 = 5 tenths."
  },
  "know": [
   "Bring the decimal point straight up into the quotient before you divide.",
   "Then divide as you do with whole numbers.",
   "Write a zero in the quotient if the divisor does not go in (0.56 ÷ 7 = 0.08).",
   "Add zeros to the dividend to keep dividing (3.4 = 3.40).",
   "Estimate first: 25.6 ÷ 4 ≈ 24 ÷ 4 = 6.",
   "Check by multiplying back: 6.4 × 4 = 25.6."
  ],
  "ido": [
   {
    "title": "Bring the point straight up",
    "problem": "25.6 ÷ 4",
    "steps": [
     [
      "Estimate",
      "24 ÷ 4 = 6"
     ],
     [
      "Point",
      "Bring the point straight up."
     ],
     [
      "Divide",
      "25 ÷ 4 = 6 remainder 1, then 16 ÷ 4 = 4 → 6.4"
     ],
     [
      "Check",
      "6.4 × 4 = 25.6 ✓"
     ]
    ]
   },
   {
    "title": "Add a zero to keep dividing",
    "problem": "3.4 ÷ 4",
    "steps": [
     [
      "Ones",
      "4 does not go into 3, so write 0."
     ],
     [
      "Tenths",
      "34 tenths ÷ 4 = 8 remainder 2"
     ],
     [
      "Add a zero",
      "Write 3.4 as 3.40 and bring down the 0."
     ],
     [
      "Hundredths",
      "20 hundredths ÷ 4 = 5 → 0.85"
     ],
     [
      "Check",
      "0.85 × 4 = 3.40 ✓"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "q": "9.6 ÷ 8",
    "wrong": "12",
    "why": "The point was not brought up. The estimate 10 ÷ 8 is just over 1.",
    "fix": "9.6 ÷ 8 = 1.2"
   },
   {
    "q": "0.56 ÷ 7",
    "wrong": "0.8",
    "why": "7 does not go into 5 tenths, so the tenths place needs a 0.",
    "fix": "0.56 ÷ 7 = 0.08"
   }
  ],
  "wedo": {
   "intro": "Estimate, bring the point up, divide, then check by multiplying.",
   "items": [
    {
     "q": "15.9 ÷ 3",
     "key": 5.3,
     "a": "5.3"
    },
    {
     "q": "0.332 ÷ 4",
     "key": 0.083,
     "a": "0.083"
    },
    {
     "q": "7.5 ÷ 6",
     "key": 1.25,
     "a": "7.50 ÷ 6 = 1.25"
    }
   ],
   "note": "Use the picture for 0.332 ÷ 4: exchange first, then share."
  },
  "cfu": [
   {
    "q": "4.8 ÷ 6 = ?",
    "options": [
     "8",
     "0.8",
     "0.08",
     "1.25"
    ],
    "answer": 1,
    "why": [
     "The decimal point was forgotten.",
     "48 tenths ÷ 6 = 8 tenths = 0.8.",
     "Too many places.",
     "Divided the wrong way: 6 ÷ 4.8."
    ],
    "ok": "48 tenths ÷ 6 = 8 tenths = 0.8."
   },
   {
    "q": "8.4 ÷ 10 = ?",
    "options": [
     "0.84",
     "84",
     "8.04",
     "0.084"
    ],
    "answer": 0,
    "why": [
     "Digits move 1 place right.",
     "Multiplied instead.",
     "Put a zero after the point.",
     "That is ÷ 100."
    ],
    "ok": "Digits move 1 place right."
   },
   {
    "q": "12 ÷ 4 = 3, so 1.2 ÷ 4 = ?",
    "options": [
     "3",
     "0.3",
     "0.03",
     "30"
    ],
    "answer": 1,
    "why": [
     "Ignored the decimal point.",
     "1.2 is 12 tenths; 12 tenths ÷ 4 = 3 tenths.",
     "Too small – 12 tenths, not 12 hundredths.",
     "Too big."
    ],
    "ok": "1.2 is 12 tenths; 12 tenths ÷ 4 = 3 tenths."
   },
   {
    "q": "Best estimate for 19.8 ÷ 5",
    "options": [
     "about 4",
     "about 40",
     "about 0.4",
     "about 100"
    ],
    "answer": 0,
    "why": [
     "19.8 ≈ 20, 20 ÷ 5 = 4.",
     "Place value: too big.",
     "Place value: too small.",
     "Multiplied instead."
    ],
    "ok": "19.8 ≈ 20, 20 ÷ 5 = 4."
   }
  ],
  "cfuType": [
   {
    "q": "6.8 ÷ 4 = ?",
    "key": 1.7,
    "a": "1.7"
   },
   {
    "q": "0.45 ÷ 5 = ?",
    "key": 0.09,
    "a": "0.09"
   }
  ],
  "youdo": {
   "help": "EST · point straight up · divide · add zeros · check by multiplying\nExample: 7.2 ÷ 6 → 1.2, because 1.2 × 6 = 7.2",
   "ready": [
    {
     "q": "8.4 ÷ 2",
     "key": 4.2,
     "a": "4.2"
    },
    {
     "q": "6.3 ÷ 3",
     "key": 2.1,
     "a": "2.1"
    },
    {
     "q": "12.5 ÷ 5",
     "key": 2.5,
     "a": "2.5"
    },
    {
     "q": "0.9 ÷ 3",
     "key": 0.3,
     "a": "0.3"
    }
   ],
   "steady": [
    {
     "q": "25.6 ÷ 4",
     "key": 6.4,
     "a": "6.4"
    },
    {
     "q": "5.4 ÷ 12",
     "key": 0.45,
     "a": "0.45"
    },
    {
     "q": "9 erasers cost AED 15.30. What does 1 eraser cost?",
     "key": 1.7,
     "a": "AED 1.70"
    }
   ],
   "go": [
    {
     "q": "AED 78.60 is shared equally among 12 friends. How much does each get?",
     "key": 6.55,
     "a": "AED 6.55"
    },
    {
     "q": "78.05 ÷ 14",
     "key": 5.575,
     "a": "5.575"
    },
    {
     "q": "What goes in the box? ☐ ÷ 6 = 0.45",
     "key": 2.7,
     "a": "2.7 (0.45 × 6)"
    }
   ],
   "ext": {
    "q": "Four friends share a bill of AED 93.40 equally. Each also adds a AED 1.65 tip. How much does each person pay altogether?",
    "key": 25,
    "a": "93.40 ÷ 4 = 23.35; 23.35 + 1.65 = AED 25.00"
   }
  },
  "rally": [
   [
    {
     "q": "9.6 ÷ 4",
     "key": 2.4,
     "a": "2.4"
    },
    {
     "q": "8.4 ÷ 6",
     "key": 1.4,
     "a": "1.4"
    }
   ],
   [
    {
     "q": "15.75 ÷ 5",
     "key": 3.15,
     "a": "3.15"
    },
    {
     "q": "22.68 ÷ 7",
     "key": 3.24,
     "a": "3.24"
    }
   ],
   [
    {
     "q": "6.3 ÷ 9",
     "key": 0.7,
     "a": "0.7"
    },
    {
     "q": "4.8 ÷ 8",
     "key": 0.6,
     "a": "0.6"
    }
   ],
   [
    {
     "q": "AED 47.25 is shared equally by 5 children. How much does each get?",
     "key": 9.45,
     "a": "AED 9.45"
    },
    {
     "q": "AED 38.40 is shared equally by 6 children. How much does each get?",
     "key": 6.4,
     "a": "AED 6.40"
    }
   ]
  ],
  "exit": [
   {
    "q": "7.2 ÷ 3 = ?",
    "options": [
     "24",
     "2.4",
     "0.24",
     "2.04"
    ],
    "answer": 1,
    "why": [
     "Forgot to bring the point up.",
     "7.2 ÷ 3 = 2.4",
     "Point in the wrong place.",
     "Put a zero into the quotient."
    ],
    "ok": "7.2 ÷ 3 = 2.4"
   },
   {
    "q": "9.45 ÷ 5 = ?",
    "options": [
     "1.89",
     "18.9",
     "1.9",
     "0.189"
    ],
    "answer": 0,
    "why": [
     "9.45 ÷ 5 = 1.89",
     "Point not brought straight up.",
     "Stopped before the last digit.",
     "Point in the wrong place."
    ],
    "ok": "9.45 ÷ 5 = 1.89"
   },
   {
    "q": "4.2 ÷ 6 = ?",
    "options": [
     "7",
     "0.7",
     "0.07",
     "1.43"
    ],
    "answer": 1,
    "why": [
     "Ignored the point (42 ÷ 6).",
     "42 tenths ÷ 6 = 7 tenths = 0.7",
     "Too many places.",
     "Divided the wrong way: 6 ÷ 4.2."
    ],
    "ok": "42 tenths ÷ 6 = 7 tenths = 0.7"
   },
   {
    "q": "0.8 ÷ 10 = ?",
    "options": [
     "0.08",
     "8",
     "0.80",
     "0.008"
    ],
    "answer": 0,
    "why": [
     "Digits move 1 place right.",
     "Multiplied instead.",
     "“Add a zero” does not divide.",
     "That is ÷ 100."
    ],
    "ok": "Digits move 1 place right.",
    "tag": "Last lesson"
   }
  ],
  "plan": [
   [
    5,
    "Do Now",
    "Retrieval Grid: last lesson, last week, last unit, last year. Scan the whiteboards; no points.",
    "Answer on whiteboards with a letter and one reason."
   ],
   [
    4,
    "Turn & Talk",
    "A sandwich is 1.5 m long. 3 friends share it equally. How long is each piece?",
    "Decide first, then prove it to a partner."
   ],
   [
    2,
    "Learning outcomes",
    "Share the outcome and the To Know points.",
    "Choose the To Know point they need most."
   ],
   [
    8,
    "I Do",
    "Model “bring the point straight up” and “add a zero to keep dividing” with the picture model.",
    "Predict each next step before it is shown."
   ],
   [
    4,
    "Spot the mistake",
    "Show “12” for 9.6 ÷ 8. Ask what went wrong.",
    "Explain the error and correct it."
   ],
   [
    7,
    "We Do",
    "Estimate, bring the point up, divide, then check by multiplying.",
    "Draw the model, then calculate with a partner."
   ],
   [
    4,
    "Check for understanding",
    "Six short questions suggest Ready, Steady or Go. Change a route if needed.",
    "Answer alone, then see their route."
   ],
   [
    10,
    "You Do",
    "Ready: 8.4 ÷ 2 Steady: 25.6 ÷ 4 Go: AED 78.60 is shared equally among 12 friends. How much does each get?",
    "Ready + one Steady, Steady + one Go, or Go + extension. Estimate first."
   ],
   [
    3,
    "Rally Coach",
    "Listen for coaching questions.",
    "Partner A solves, Partner B coaches, then swap."
   ],
   [
    3,
    "Exit Ticket",
    "Three questions on today and one from last lesson.",
    "One try, alone."
   ]
  ]
 },
 {
  "n": 4,
  "wk": 5,
  "no": 1,
  "key": "W5L1",
  "title": "Dividing by a decimal",
  "short": "Dividing by a decimal",
  "lo": "Divide a whole number or a decimal by a decimal by first making the divisor a whole number.",
  "out": [
   3,
   4,
   5
  ],
  "crit": [
   0,
   2
  ],
  "symbols": [
   [
    "★ ◯",
    "Try another strategy: check by multiplying back, or use an equivalent division (4.8 ÷ 0.6 = 48 ÷ 6)."
   ],
   [
    "?",
    "Check your computation: is the decimal point straight up? Did you multiply BOTH numbers to make the divisor whole?"
   ],
   [
    "→",
    "Explain what you did and why it matters: I … because … ."
   ],
   [
    "★★",
    "Underline the key words that show the operation (share equally, each, per, how many)."
   ],
   [
    "EST",
    "Estimate first: round to friendly numbers, then compare with your answer."
   ]
  ],
  "donow": [
   {
    "q": "3.6 ÷ 4 = ?",
    "options": [
     "9",
     "0.9",
     "0.09",
     "1.11"
    ],
    "answer": 1,
    "why": [
     "Forgot the decimal point.",
     "36 tenths ÷ 4 = 9 tenths = 0.9",
     "Too many places.",
     "Divided the wrong way: 4 ÷ 3.6."
    ],
    "ok": "36 tenths ÷ 4 = 9 tenths = 0.9",
    "tag": "Hinge 1"
   },
   {
    "q": "To make 0.3 a WHOLE number, multiply it by…",
    "options": [
     "10",
     "100",
     "3",
     "0.1"
    ],
    "answer": 0,
    "why": [
     "0.3 × 10 = 3",
     "0.3 × 100 = 30 – works, but 10 is enough.",
     "0.3 × 3 = 0.9 – still a decimal.",
     "× 0.1 makes it smaller."
    ],
    "ok": "0.3 × 10 = 3",
    "tag": "Hinge 2"
   },
   {
    "q": "Which is the SAME as 4.8 ÷ 0.6?",
    "options": [
     "48 ÷ 6",
     "48 ÷ 0.6",
     "4.8 ÷ 6",
     "480 ÷ 6"
    ],
    "answer": 0,
    "why": [
     "Both numbers × 10: the answer does not change.",
     "Only one number was multiplied.",
     "Only the divisor was changed.",
     "4.8 × 100 but 0.6 × 10."
    ],
    "ok": "Both numbers × 10: the answer does not change.",
    "tag": "Hinge 3"
   }
  ],
  "hook": {
   "title": "Are these the same?",
   "text": [
    "Compare 4.8 ÷ 0.6 and 48 ÷ 6."
   ],
   "q": "Without calculating: do these have the same answer?",
   "hint": "Write 4.8 ÷ 0.6 as a fraction. Multiply the top and the bottom by 10.",
   "options": [
    "Yes, the same",
    "No, the first is smaller",
    "No, the first is bigger"
   ],
   "answer": 0,
   "explain": "4.8/0.6 = 48/6: both numbers are multiplied by 10, so the answer does not change. Both are 8."
  },
  "know": [
   "Multiply BOTH numbers by 10, 100 or 1000 so that the divisor is a whole number.",
   "The answer does not change: 4.8 ÷ 0.6 = 48 ÷ 6 = 8.",
   "Count the decimal places in the DIVISOR to choose × 10, × 100 or × 1000.",
   "Then divide as usual, bringing the decimal point straight up.",
   "Dividing by a number less than 1 gives a bigger answer.",
   "Check: quotient × divisor = dividend."
  ],
  "ido": [
   {
    "title": "Make the divisor whole",
    "problem": "225 ÷ 0.25",
    "steps": [
     [
      "Look at the divisor",
      "0.25 has 2 decimal places."
     ],
     [
      "× 100 both",
      "22500 ÷ 25"
     ],
     [
      "Divide",
      "22500 ÷ 25 = 900"
     ],
     [
      "Check",
      "900 × 0.25 = 225 ✓"
     ]
    ]
   },
   {
    "title": "Decimal ÷ decimal",
    "problem": "0.96 ÷ 0.3",
    "steps": [
     [
      "Look at the divisor",
      "0.3 has 1 decimal place, so × 10 both."
     ],
     [
      "Divide",
      "9.6 ÷ 3 = 3.2"
     ],
     [
      "Check",
      "3.2 × 0.3 = 0.96 ✓"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "q": "24 ÷ 0.4",
    "wrong": "6",
    "why": "Only the divisor was multiplied by 10. Both numbers must change.",
    "fix": "240 ÷ 4 = 60"
   },
   {
    "q": "9.48 ÷ 0.4",
    "wrong": "2.37",
    "why": "Only the divisor changed. Dividing by less than 1 makes the answer bigger than 9.48.",
    "fix": "94.8 ÷ 4 = 23.7"
   }
  ],
  "wedo": {
   "intro": "What do you multiply by to make the divisor whole? Do the same to the other number, then divide.",
   "items": [
    {
     "q": "57 ÷ 0.3",
     "key": 190,
     "a": "570 ÷ 3 = 190"
    },
    {
     "q": "6.86 ÷ 0.7",
     "key": 9.8,
     "a": "68.6 ÷ 7 = 9.8"
    },
    {
     "q": "0.075 ÷ 0.05",
     "key": 1.5,
     "a": "7.5 ÷ 5 = 1.5"
    }
   ],
   "note": "Keep the seesaw balanced: change both numbers in the same way."
  },
  "cfu": [
   {
    "q": "3.6 ÷ 0.4 = ?",
    "options": [
     "0.9",
     "9",
     "90",
     "1.44"
    ],
    "answer": 1,
    "why": [
     "Only one number was multiplied by 10.",
     "36 ÷ 4 = 9.",
     "One number was multiplied by 100.",
     "That is 3.6 × 0.4."
    ],
    "ok": "36 ÷ 4 = 9."
   },
   {
    "q": "To work out 7.35 ÷ 0.05, multiply both numbers by…",
    "options": [
     "5",
     "10",
     "100",
     "1000"
    ],
    "answer": 2,
    "why": [
     "That does not make 0.05 whole.",
     "0.05 × 10 = 0.5, still a decimal.",
     "0.05 × 100 = 5, a whole number.",
     "This works, but 100 is enough."
    ],
    "ok": "0.05 × 100 = 5, a whole number."
   },
   {
    "q": "Which is true about 6 ÷ 0.5?",
    "options": [
     "The answer is less than 6",
     "The answer is 6",
     "The answer is more than 6",
     "The answer is 3"
    ],
    "answer": 2,
    "why": [
     "Dividing by less than 1 gives a bigger answer.",
     "Only ÷ 1 keeps it the same.",
     "How many halves are in 6? 12.",
     "That is 6 ÷ 2."
    ],
    "ok": "How many halves are in 6? 12."
   }
  ],
  "cfuType": [
   {
    "q": "2.8 ÷ 0.7 = ?",
    "key": 4,
    "a": "28 ÷ 7 = 4"
   },
   {
    "q": "9 ÷ 0.03 = ?",
    "key": 300,
    "a": "900 ÷ 3 = 300"
   }
  ],
  "youdo": {
   "help": "EST · × both to make the divisor whole · divide · check by multiplying\nExample: 3.5 ÷ 0.5 → 35 ÷ 5 = 7",
   "ready": [
    {
     "q": "6 ÷ 0.5",
     "key": 12,
     "a": "12"
    },
    {
     "q": "2.4 ÷ 0.2",
     "key": 12,
     "a": "12"
    },
    {
     "q": "4.5 ÷ 0.9",
     "key": 5,
     "a": "5"
    },
    {
     "q": "12 ÷ 0.04",
     "key": 300,
     "a": "300"
    }
   ],
   "steady": [
    {
     "q": "45 ÷ 1.5",
     "key": 30,
     "a": "30"
    },
    {
     "q": "3.4 ÷ 0.02",
     "key": 170,
     "a": "170"
    },
    {
     "q": "9.48 ÷ 0.4",
     "key": 23.7,
     "a": "23.7"
    },
    {
     "q": "49.56 ÷ 2.1",
     "key": 23.6,
     "a": "23.6"
    }
   ],
   "go": [
    {
     "q": "A sweet costs AED 0.04. How many can you buy with AED 20?",
     "key": 500,
     "a": "500 sweets"
    },
    {
     "q": "1.278 ÷ 0.06",
     "key": 21.3,
     "a": "21.3"
    },
    {
     "q": "Write a division by a decimal that has the answer 40.",
     "kind": "open",
     "a": "For example 2 ÷ 0.05 = 40 or 8 ÷ 0.2 = 40"
    }
   ],
   "ext": {
    "q": "Which is greater: 3.6 ÷ 0.04 or 36 ÷ 0.4?",
    "kind": "mcq",
    "options": [
     "3.6 ÷ 0.04",
     "36 ÷ 0.4",
     "They are equal"
    ],
    "answer": 2,
    "a": "They are equal: both = 90. Multiplying both numbers by 10 does not change the quotient."
   }
  },
  "rally": [
   [
    {
     "q": "4.8 ÷ 0.6",
     "key": 8,
     "a": "8"
    },
    {
     "q": "6.3 ÷ 0.9",
     "key": 7,
     "a": "7"
    }
   ],
   [
    {
     "q": "15 ÷ 0.5",
     "key": 30,
     "a": "30"
    },
    {
     "q": "18 ÷ 0.3",
     "key": 60,
     "a": "60"
    }
   ],
   [
    {
     "q": "2.56 ÷ 0.8",
     "key": 3.2,
     "a": "3.2"
    },
    {
     "q": "3.15 ÷ 0.7",
     "key": 4.5,
     "a": "4.5"
    }
   ],
   [
    {
     "q": "7.2 ÷ 0.04",
     "key": 180,
     "a": "180"
    },
    {
     "q": "4.5 ÷ 0.05",
     "key": 90,
     "a": "90"
    }
   ]
  ],
  "exit": [
   {
    "q": "1.2 ÷ 0.4 = ?",
    "options": [
     "0.3",
     "3",
     "30",
     "0.03"
    ],
    "answer": 1,
    "why": [
     "“Division always makes smaller” – not with a divisor less than 1.",
     "12 ÷ 4 = 3",
     "Multiplied only one number by 10.",
     "Too many places."
    ],
    "ok": "12 ÷ 4 = 3"
   },
   {
    "q": "5 ÷ 0.5 = ?",
    "options": [
     "2.5",
     "10",
     "0.1",
     "1"
    ],
    "answer": 1,
    "why": [
     "Halved 5 instead – that is × 0.5.",
     "How many halves in 5? 10.",
     "Divided the wrong way.",
     "Not sure what to do with the point."
    ],
    "ok": "How many halves in 5? 10."
   },
   {
    "q": "4.8 ÷ 0.06 = ?",
    "options": [
     "8",
     "80",
     "0.8",
     "800"
    ],
    "answer": 1,
    "why": [
     "Multiplied only by 10.",
     "480 ÷ 6 = 80",
     "Place value: too small.",
     "Multiplied 4.8 by 1000."
    ],
    "ok": "480 ÷ 6 = 80"
   },
   {
    "q": "8.5 ÷ 5 = ?",
    "options": [
     "1.7",
     "17",
     "0.17",
     "1.07"
    ],
    "answer": 0,
    "why": [
     "8.5 ÷ 5 = 1.7",
     "Forgot the point.",
     "Point in the wrong place.",
     "Put a zero into the quotient."
    ],
    "ok": "8.5 ÷ 5 = 1.7",
    "tag": "Last lesson"
   }
  ],
  "plan": [
   [
    5,
    "Do Now",
    "Three hinge questions. If 1 in 5 choose the same wrong letter, re-teach it now.",
    "Answer on whiteboards with a letter and one reason."
   ],
   [
    4,
    "Turn & Talk",
    "Compare 4.8 ÷ 0.6 and 48 ÷ 6. Without calculating: do these have the same answer?",
    "Decide first, then prove it to a partner."
   ],
   [
    2,
    "Learning outcomes",
    "Share the outcome and the To Know points.",
    "Choose the To Know point they need most."
   ],
   [
    8,
    "I Do",
    "Model “make the divisor whole” and “decimal ÷ decimal” with the picture model.",
    "Predict each next step before it is shown."
   ],
   [
    4,
    "Spot the mistake",
    "Show “6” for 24 ÷ 0.4. Ask what went wrong.",
    "Explain the error and correct it."
   ],
   [
    7,
    "We Do",
    "What do you multiply by to make the divisor whole? Do the same to the other number, then divide.",
    "Draw the model, then calculate with a partner."
   ],
   [
    4,
    "Check for understanding",
    "Five short questions suggest Ready, Steady or Go. Change a route if needed.",
    "Answer alone, then see their route."
   ],
   [
    10,
    "You Do",
    "Ready: 6 ÷ 0.5 Steady: 45 ÷ 1.5 Go: A sweet costs AED 0.04. How many can you buy with AED 20?",
    "Ready + one Steady, Steady + one Go, or Go + extension. Estimate first."
   ],
   [
    3,
    "Rally Coach",
    "Listen for coaching questions.",
    "Partner A solves, Partner B coaches, then swap."
   ],
   [
    3,
    "Exit Ticket",
    "Three questions on today and one from last lesson.",
    "One try, alone."
   ]
  ]
 },
 {
  "n": 5,
  "wk": 5,
  "no": 2,
  "key": "W5L2",
  "title": "Decimal division word problems",
  "short": "Division problems",
  "lo": "Solve word problems that need division of decimals and decide what the answer means.",
  "out": [
   4,
   5
  ],
  "crit": [
   2
  ],
  "symbols": [
   [
    "★ ◯",
    "Try another strategy: check by multiplying back, or use an equivalent division (4.8 ÷ 0.6 = 48 ÷ 6)."
   ],
   [
    "?",
    "Check your computation: is the decimal point straight up? Did you multiply BOTH numbers to make the divisor whole?"
   ],
   [
    "→",
    "Explain what you did and why it matters: I … because … ."
   ],
   [
    "★★",
    "Underline the key words that show the operation (share equally, each, per, how many)."
   ],
   [
    "EST",
    "Estimate first: round to friendly numbers, then compare with your answer."
   ]
  ],
  "donow": [
   {
    "q": "Which key words usually mean DIVIDE?",
    "options": [
     "altogether",
     "share equally",
     "how much more",
     "times"
    ],
    "answer": 1,
    "why": [
     "“Altogether” = add.",
     "“share equally, per, split, how many in” → divide.",
     "= subtract.",
     "= multiply."
    ],
    "ok": "“share equally, per, split, how many in” → divide.",
    "tag": "Hinge 1"
   },
   {
    "q": "AED 18 shared equally by 4. Each gets…",
    "options": [
     "AED 4.50",
     "AED 72",
     "AED 4.20",
     "AED 14"
    ],
    "answer": 0,
    "why": [
     "18 ÷ 4 = 4.50",
     "Multiplied.",
     "Wrote the remainder 2 as .2",
     "Subtracted."
    ],
    "ok": "18 ÷ 4 = 4.50",
    "tag": "Hinge 2"
   },
   {
    "q": "How many 0.5 L cups can you fill from 3 L?",
    "options": [
     "1.5",
     "6",
     "3.5",
     "15"
    ],
    "answer": 1,
    "why": [
     "Multiplied 3 × 0.5.",
     "3 ÷ 0.5 = 6",
     "Added.",
     "Place value: too big."
    ],
    "ok": "3 ÷ 0.5 = 6",
    "tag": "Hinge 3"
   }
  ],
  "hook": {
   "title": "More or fewer than 50?",
   "text": [
    "Mia has 52.5 m of ribbon.",
    "She cuts it into pieces 1.25 m long."
   ],
   "q": "Before calculating: will she get more or fewer than 50 pieces?",
   "hint": "Each piece is MORE than 1 m.",
   "options": [
    "More than 50",
    "Fewer than 50",
    "Exactly 50"
   ],
   "answer": 1,
   "explain": "If each piece were 1 m, she would get 52 pieces. Each piece is longer, so she gets fewer: 52.5 ÷ 1.25 = 42."
  },
  "know": [
   "Key words share equally, each, per, split and “how many … in” often mean DIVIDE.",
   "Sharing: you know the total and the number of parts → find one part.",
   "Grouping: you know the total and the size of one part → find how many parts.",
   "A bar model shows the total and the equal parts.",
   "Decide what a remainder means: round down when counting whole items that fit.",
   "Check by multiplying; write the answer as a sentence with the unit."
  ],
  "ido": [
   {
    "title": "Sharing",
    "problem": "Rahul shares AED 78.60 equally among 12 friends. How much does each friend get?",
    "steps": [
     [
      "Sharing",
      "Total ÷ number of parts"
     ],
     [
      "Estimate",
      "72 ÷ 12 = 6"
     ],
     [
      "Divide",
      "78.60 ÷ 12 = 6.55"
     ],
     [
      "Check",
      "6.55 × 12 = 78.60. Each friend gets AED 6.55."
     ]
    ]
   },
   {
    "title": "Grouping with a remainder",
    "problem": "Each textbook is 2.5 cm thick. The shelf is 162 cm long. How many books fit? How much space is left?",
    "steps": [
     [
      "Grouping",
      "How many 2.5s are in 162?"
     ],
     [
      "Divide",
      "162 ÷ 2.5 = 1620 ÷ 25 = 64.8"
     ],
     [
      "What does it mean?",
      "Only whole books fit → 64 books."
     ],
     [
      "Space left",
      "162 − 64 × 2.5 = 162 − 160 = 2 cm"
     ]
    ]
   }
  ],
  "mistakes": [],
  "wedo": {
   "intro": "A pack of 15 balls costs AED 288.75 and a pack of 12 shuttlecocks costs AED 81. Aditya buys 1 ball and 2 shuttlecocks. How much does he pay?",
   "items": [
    {
     "q": "Cost of 1 ball: 288.75 ÷ 15",
     "key": 19.25,
     "a": "19.25"
    },
    {
     "q": "Cost of 1 shuttlecock: 81 ÷ 12",
     "key": 6.75,
     "a": "6.75"
    },
    {
     "q": "Total: 1 ball and 2 shuttlecocks",
     "key": 32.75,
     "a": "19.25 + 2 × 6.75 = AED 32.75"
    }
   ],
   "note": "Sharing or grouping? Find one part of each bar, then add."
  },
  "cfu": [
   {
    "q": "A 4.5 l jug fills glasses that hold 0.25 l each. Which calculation finds how many glasses?",
    "options": [
     "4.5 × 0.25",
     "4.5 ÷ 0.25",
     "0.25 ÷ 4.5",
     "4.5 − 0.25"
    ],
    "answer": 1,
    "why": [
     "Multiplying gives less than 4.5.",
     "How many 0.25s in 4.5 → divide: 18 glasses.",
     "The numbers are the wrong way round.",
     "That empties only one glass."
    ],
    "ok": "How many 0.25s in 4.5 → divide: 18 glasses."
   },
   {
    "q": "A 10 m rope is cut into 1.5 m pieces. 10 ÷ 1.5 = 6.67. How many whole pieces?",
    "options": [
     "6",
     "7",
     "6.67",
     "15"
    ],
    "answer": 0,
    "why": [
     "Only whole pieces count, so round down to 6.",
     "There is not enough rope for a 7th.",
     "You cannot have part of a whole piece.",
     "That is 10 × 1.5."
    ],
    "ok": "Only whole pieces count, so round down to 6."
   },
   {
    "q": "“AED 36 is shared by 8 children.” Is this sharing or grouping?",
    "options": [
     "Sharing: we know the number of parts",
     "Grouping: we know the size of each part",
     "Neither",
     "Multiplication"
    ],
    "answer": 0,
    "why": [
     "Total and number of parts are known → find one part: 4.50.",
     "We do not know how much each child gets yet.",
     "It is a division.",
     "Sharing means divide."
    ],
    "ok": "Total and number of parts are known → find one part: 4.50."
   }
  ],
  "cfuType": [
   {
    "q": "5 identical pens cost AED 13.75. What does 1 pen cost?",
    "key": 2.75,
    "a": "13.75 ÷ 5 = AED 2.75"
   },
   {
    "q": "How many 0.75 l bottles can be filled from 6 l?",
    "key": 8,
    "a": "6 ÷ 0.75 = 8"
   }
  ],
  "youdo": {
   "help": "Key words · sharing or grouping? · EST · divide · answer sentence\nExample: 4 bags weigh 6.8 kg → 6.8 ÷ 4 = 1.7 kg each",
   "ready": [
    {
     "q": "8 pencils cost AED 10. What does 1 pencil cost?",
     "key": 1.25,
     "a": "AED 1.25"
    },
    {
     "q": "6.4 m of rope is cut into 4 equal pieces. How long is each?",
     "key": 1.6,
     "a": "1.6 m"
    },
    {
     "q": "AED 25.50 is shared by 3 children. How much does each get?",
     "key": 8.5,
     "a": "AED 8.50"
    }
   ],
   "steady": [
    {
     "q": "Mia cuts 52.5 m of ribbon into 1.25 m pieces. How many pieces?",
     "key": 42,
     "a": "42 pieces"
    },
    {
     "q": "A baker uses 0.4 kg of sugar for 8 cupcakes. How much sugar per cupcake? How much for 20 cupcakes? Give both answers.",
     "key": {
      "all": [
       0.05,
       1
      ]
     },
     "a": "0.05 kg each; 1 kg for 20"
    }
   ],
   "go": [
    {
     "q": "8 cookies cost AED 6.40 plus a AED 1.20 packaging fee. What does one cookie cost, including the fee?",
     "key": 0.95,
     "a": "7.60 ÷ 8 = AED 0.95"
    },
    {
     "q": "A 2 l bottle costs AED 7.80. A 1.5 l bottle costs AED 6.15. Which is better value per litre?",
     "kind": "mcq",
     "options": [
      "The 2 l bottle",
      "The 1.5 l bottle",
      "They are the same"
     ],
     "answer": 0,
     "a": "AED 3.90 vs AED 4.10 per litre → the 2 l bottle"
    }
   ],
   "ext": {
    "q": "A 1.5 L bottle of juice costs AED 5.40. A 0.25 L carton costs AED 1.05. How much more per litre does the carton cost?",
    "key": 0.6,
    "a": "5.40 ÷ 1.5 = 3.60; 1.05 ÷ 0.25 = 4.20; AED 0.60 more per litre"
   }
  },
  "rally": [
   [
    {
     "q": "A 12.5 m rope is cut into 2.5 m pieces. How many pieces?",
     "key": 5,
     "a": "5 pieces"
    },
    {
     "q": "A 9.6 L tank fills 0.4 L cups. How many cups?",
     "key": 24,
     "a": "24 cups"
    }
   ],
   [
    {
     "q": "5 notebooks cost AED 23.75. What do 8 notebooks cost?",
     "key": 38,
     "a": "4.75 × 8 = AED 38.00"
    },
    {
     "q": "4 juices cost AED 13.80. What do 7 juices cost?",
     "key": 24.15,
     "a": "3.45 × 7 = AED 24.15"
    }
   ]
  ],
  "exit": [
   {
    "q": "A 4.5 m rope is cut into 0.75 m pieces. How many pieces?",
    "options": [
     "6",
     "3.375",
     "0.6",
     "60"
    ],
    "answer": 0,
    "why": [
     "450 ÷ 75 = 6",
     "Multiplied instead of dividing.",
     "Divided the wrong way.",
     "Place value: too big."
    ],
    "ok": "450 ÷ 75 = 6"
   },
   {
    "q": "AED 23.40 is shared by 6 friends. Each pays…",
    "options": [
     "AED 3.90",
     "AED 39",
     "AED 3.09",
     "AED 140.40"
    ],
    "answer": 0,
    "why": [
     "23.40 ÷ 6 = 3.90",
     "Forgot the point.",
     "Put a zero into the quotient.",
     "Multiplied."
    ],
    "ok": "23.40 ÷ 6 = 3.90"
   },
   {
    "q": "50 students; each bus holds 12. How many buses are needed?",
    "options": [
     "4.17",
     "4",
     "5",
     "4 r 2"
    ],
    "answer": 2,
    "why": [
     "You cannot hire part of a bus.",
     "4 buses leave 2 students behind.",
     "50 ÷ 12 = 4.17 → round UP to 5.",
     "Say what the remainder means."
    ],
    "ok": "50 ÷ 12 = 4.17 → round UP to 5."
   },
   {
    "q": "6 ÷ 0.2 = ?",
    "options": [
     "3",
     "30",
     "1.2",
     "0.3"
    ],
    "answer": 1,
    "why": [
     "Divided by 2 instead of 0.2.",
     "60 ÷ 2 = 30",
     "Multiplied.",
     "Divided the wrong way."
    ],
    "ok": "60 ÷ 2 = 30",
    "tag": "Last lesson"
   }
  ],
  "plan": [
   [
    5,
    "Do Now",
    "Three hinge questions. If 1 in 5 choose the same wrong letter, re-teach it now.",
    "Answer on whiteboards with a letter and one reason."
   ],
   [
    4,
    "Turn & Talk",
    "Mia has 52.5 m of ribbon. She cuts it into pieces 1.25 m long. Before calculating: will she get more or fewer than 50 pieces?",
    "Decide first, then prove it to a partner."
   ],
   [
    2,
    "Learning outcomes",
    "Share the outcome and the To Know points.",
    "Choose the To Know point they need most."
   ],
   [
    8,
    "I Do",
    "Model “sharing” and “grouping with a remainder” with the picture model.",
    "Predict each next step before it is shown."
   ],
   [
    9,
    "We Do",
    "A pack of 15 balls costs AED 288.75 and a pack of 12 shuttlecocks costs AED 81. Aditya buys 1 ball and 2 shuttlecocks. How much does he pay?",
    "Draw the model, then calculate with a partner."
   ],
   [
    4,
    "Check for understanding",
    "Five short questions suggest Ready, Steady or Go. Change a route if needed.",
    "Answer alone, then see their route."
   ],
   [
    12,
    "You Do",
    "Ready: 8 pencils cost AED 10. What does 1 pencil cost? Steady: Mia cuts 52.5 m of ribbon into 1.25 m pieces. How many pieces? Go: 8 cookies cost AED 6.40 plus a AED 1.20 packaging fee. What does one cookie cost, including the fee?",
    "Ready + one Steady, Steady + one Go, or Go + extension. Estimate first."
   ],
   [
    3,
    "Rally Coach",
    "Listen for coaching questions.",
    "Partner A solves, Partner B coaches, then swap."
   ],
   [
    3,
    "Exit Ticket",
    "Three questions on today and one from last lesson.",
    "One try, alone."
   ]
  ]
 },
 {
  "n": 6,
  "wk": 5,
  "no": 3,
  "key": "W5L3",
  "title": "Four operations review",
  "short": "Four operations review",
  "lo": "Choose and use the correct operations to solve multi-step problems with decimals.",
  "out": [
   4,
   5
  ],
  "crit": [
   1,
   2
  ],
  "symbols": [
   [
    "★ ◯",
    "Try another strategy: check with the inverse operation or a bar model."
   ],
   [
    "?",
    "Check your computation: line up points (+ −), count decimal places (×), make the divisor whole (÷)."
   ],
   [
    "→",
    "Explain what you did and why it matters: I … because … ."
   ],
   [
    "★★",
    "Underline the key words for EACH step and write the operation above them."
   ],
   [
    "EST",
    "Estimate first: round to whole numbers, then compare with your answer."
   ]
  ],
  "donow": [
   {
    "q": "“How many groups of 0.25 are in 3?” needs…",
    "options": [
     "×",
     "÷",
     "+",
     "−"
    ],
    "answer": 1,
    "why": [
     "× finds the total of equal groups.",
     "“How many … in …” → divide: 3 ÷ 0.25 = 12.",
     "Nothing is being joined.",
     "Nothing is being taken away."
    ],
    "ok": "“How many … in …” → divide: 3 ÷ 0.25 = 12.",
    "tag": "Hinge 1"
   },
   {
    "q": "6 bottles hold 1.25 L each. Which finds the TOTAL?",
    "options": [
     "6 + 1.25",
     "6 × 1.25",
     "6 ÷ 1.25",
     "1.25 − 6"
    ],
    "answer": 1,
    "why": [
     "Adding counts the bottle number as litres.",
     "Equal groups → multiply = 7.5 L.",
     "Division is for sharing.",
     "Nothing is taken away."
    ],
    "ok": "Equal groups → multiply = 7.5 L.",
    "tag": "Hinge 2"
   },
   {
    "q": "“Buy 3 pens at AED 2.50 and pay with AED 10. Change?” FIRST step?",
    "options": [
     "10 − 2.50",
     "3 × 2.50",
     "10 ÷ 3",
     "10 + 2.50"
    ],
    "answer": 1,
    "why": [
     "That subtracts only one pen.",
     "Find the cost first: 3 × 2.50 = 7.50.",
     "The money is not shared.",
     "Adding is not change."
    ],
    "ok": "Find the cost first: 3 × 2.50 = 7.50.",
    "tag": "Hinge 3"
   }
  ],
  "hook": {
   "title": "Which operations, in which order?",
   "text": [
    "Mia buys a notebook for AED 3.75 and markers for AED 4.60.",
    "She pays with AED 10."
   ],
   "q": "Which operations do you need, and in which order, to find her change?",
   "hint": "What do you find first? Which key words tell you?",
   "options": [
    "Add, then subtract",
    "Subtract, then add",
    "Multiply, then subtract"
   ],
   "answer": 0,
   "explain": "Add to find what she spends (AED 8.35), then subtract from AED 10. Her change is AED 1.65."
  },
  "know": [
   "ADD: altogether, total, in all. SUBTRACT: left, change, difference, how much more.",
   "MULTIPLY: you know ONE and want MANY (each, per, times).",
   "DIVIDE: you know MANY and want ONE, or how many groups (share, each, per).",
   "Plan the steps before you calculate.",
   "+ − line up the points; × count decimal places; ÷ make the divisor whole.",
   "Estimate, check, and write the answer with the unit."
  ],
  "ido": [
   {
    "title": "Plan, then calculate",
    "problem": "Liam runs 2.4 km, 3.15 km and 2.05 km on three days. He wants to run 12 km in four days. How far must he run on day 4?",
    "steps": [
     [
      "Plan",
      "Total so far (add), then what is left (subtract)."
     ],
     [
      "Estimate",
      "2 + 3 + 2 = 7; 12 − 7 = 5"
     ],
     [
      "Add",
      "2.40 + 3.15 + 2.05 = 7.60"
     ],
     [
      "Subtract",
      "12.00 − 7.60 = 4.40 → 4.4 km"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "q": "change from AED 40 for 5 toys at AED 6.50",
    "wrong": "33.50",
    "why": "They took away only one toy. Multiply first, then subtract.",
    "fix": "5 × 6.50 = 32.50; 40 − 32.50 = AED 7.50"
   },
   {
    "q": "0.4 kg of sugar for 8 cupcakes. How much per cupcake?",
    "wrong": "3.2 kg",
    "why": "They multiplied. MANY → ONE means divide.",
    "fix": "0.4 ÷ 8 = 0.05 kg"
   }
  ],
  "wedo": {
   "intro": "A recipe uses 0.25 l of milk for each batch. The chef wants to make 4 batches and has 0.3 l.",
   "items": [
    {
     "q": "a) How much milk is needed for 4 batches?",
     "key": 1,
     "a": "0.25 × 4 = 1.00 l"
    },
    {
     "q": "b) How much more does he need?",
     "key": 0.7,
     "a": "1.00 − 0.30 = 0.70 l"
    }
   ],
   "note": "Which bar shows multiplying? Which shows the difference?"
  },
  "cfu": [
   {
    "q": "A toy costs AED 6.50. Ava buys 5 toys and pays with AED 40. Which steps find her change?",
    "options": [
     "×, then −",
     "−, then ×",
     "+, then ÷",
     "÷, then −"
    ],
    "answer": 0,
    "why": [
     "5 × 6.50 = 32.50, then 40 − 32.50 = AED 7.50.",
     "Subtracting first takes away only one toy.",
     "Nothing is being shared.",
     "Nothing is being shared."
    ],
    "ok": "5 × 6.50 = 32.50, then 40 − 32.50 = AED 7.50."
   },
   {
    "q": "Which is lined up correctly for 12.5 + 6.75?",
    "options": [
     "12.50 + 6.75 = 19.25",
     "12.5 + 6.75 = 7.40",
     "12.5 + 6.75 = 18.80",
     "125 + 675 = 800"
    ],
    "answer": 0,
    "why": [
     "The points are lined up and the empty place is filled with 0.",
     "The last digits were lined up.",
     "5 tenths + 7 tenths = 12 tenths: carry 1.",
     "The points were ignored."
    ],
    "ok": "The points are lined up and the empty place is filled with 0."
   },
   {
    "q": "“6 identical tickets cost AED 57. What does one cost?” Which operation?",
    "options": [
     "+",
     "−",
     "×",
     "÷"
    ],
    "answer": 3,
    "why": [
     "Nothing is being joined.",
     "Nothing is being taken away.",
     "That would find the cost of more tickets.",
     "MANY → ONE: 57 ÷ 6 = AED 9.50."
    ],
    "ok": "MANY → ONE: 57 ÷ 6 = AED 9.50."
   }
  ],
  "cfuType": [
   {
    "q": "4 pens at AED 2.35 each. Pay with AED 20. Change?",
    "key": 10.6,
    "a": "4 × 2.35 = 9.40; 20 − 9.40 = AED 10.60"
   },
   {
    "q": "7.2 + 1.85 − 3.4 = ?",
    "key": 5.65,
    "a": "9.05 − 3.40 = 5.65"
   }
  ],
  "youdo": {
   "help": "Key words for EACH step · plan · EST · calculate · check\nExample: 2 pens at 1.50, pay 5 → 2 × 1.50 = 3; 5 − 3 = 2",
   "ready": [
    {
     "q": "4.5 + 3.27",
     "key": 7.77,
     "a": "7.77"
    },
    {
     "q": "10 − 6.35",
     "key": 3.65,
     "a": "3.65"
    },
    {
     "q": "3.4 × 5",
     "key": 17,
     "a": "17"
    },
    {
     "q": "12.6 ÷ 3",
     "key": 4.2,
     "a": "4.2"
    }
   ],
   "steady": [
    {
     "q": "Jenna buys a notebook (AED 2.45), pens (AED 1.30) and a marker (AED 0.95). How much does she spend?",
     "key": 4.7,
     "a": "AED 4.70"
    },
    {
     "q": "Maria has 7.6 m of ribbon. She cuts 3.25 m, then 0.45 m. How much is left?",
     "key": 3.9,
     "a": "3.9 m"
    },
    {
     "q": "(2.5 + 1.8) × 4",
     "key": 17.2,
     "a": "17.2"
    }
   ],
   "go": [
    {
     "q": "A baker has 5 kg of flour. He uses 0.45 kg per loaf and bakes 8 loaves. How much flour is left?",
     "key": 1.4,
     "a": "8 × 0.45 = 3.6; 5 − 3.6 = 1.4 kg"
    },
    {
     "q": "25.6 − (3.4 ÷ 0.2)",
     "key": 8.6,
     "a": "25.6 − 17 = 8.6"
    },
    {
     "q": "Liam has a full 1.75 l bottle. He drinks 0.9 l, then adds 0.25 l. How much is in it now?",
     "key": 1.1,
     "a": "1.1 l"
    }
   ],
   "ext": {
    "q": "Sara has AED 50. She buys 3 notebooks at AED 6.80 and 2 pens at AED 4.20. She shares the change equally with her brother. How much does each get?",
    "key": 10.6,
    "a": "20.40 + 8.40 = 28.80; 50 − 28.80 = 21.20; 21.20 ÷ 2 = AED 10.60"
   }
  },
  "rally": [
   [
    {
     "q": "3.6 + 4.75 − 2.1",
     "key": 6.25,
     "a": "6.25"
    },
    {
     "q": "8.4 − 2.65 + 1.3",
     "key": 7.05,
     "a": "7.05"
    }
   ],
   [
    {
     "q": "(4.5 + 1.5) × 2.5",
     "key": 15,
     "a": "15"
    },
    {
     "q": "(6.2 − 1.7) × 1.2",
     "key": 5.4,
     "a": "5.4"
    }
   ]
  ],
  "exit": [
   {
    "q": "3 pens at AED 2.50; pay with AED 10. Change?",
    "options": [
     "AED 7.50",
     "AED 2.50",
     "AED 1.50",
     "AED 17.50"
    ],
    "answer": 1,
    "why": [
     "Stopped after step 1 – that is the cost.",
     "10 − 7.50 = 2.50",
     "Regrouping slip.",
     "Added instead of subtracting."
    ],
    "ok": "10 − 7.50 = 2.50"
   },
   {
    "q": "A 12.6 m ribbon is cut into 3 equal pieces. 0.4 m is cut off one piece. How long is it now?",
    "options": [
     "4.2 m",
     "3.8 m",
     "4.6 m",
     "12.2 m"
    ],
    "answer": 1,
    "why": [
     "Stopped after step 1.",
     "12.6 ÷ 3 = 4.2, 4.2 − 0.4 = 3.8 m",
     "Added 0.4 instead.",
     "Took 0.4 from the whole ribbon."
    ],
    "ok": "12.6 ÷ 3 = 4.2, 4.2 − 0.4 = 3.8 m"
   },
   {
    "q": "2 bags of rice, 1.75 kg each. 0.6 kg is used. How much is left?",
    "options": [
     "2.9 kg",
     "1.15 kg",
     "3.5 kg",
     "4.1 kg"
    ],
    "answer": 0,
    "why": [
     "2 × 1.75 = 3.5, 3.5 − 0.6 = 2.9 kg",
     "Used only one bag.",
     "Stopped after step 1.",
     "Added the 0.6."
    ],
    "ok": "2 × 1.75 = 3.5, 3.5 − 0.6 = 2.9 kg"
   },
   {
    "q": "How many 0.2 m pieces can be cut from 3 m?",
    "options": [
     "15",
     "0.6",
     "1.5",
     "60"
    ],
    "answer": 0,
    "why": [
     "30 ÷ 2 = 15",
     "Multiplied.",
     "Divided by 2 instead of 0.2.",
     "Place value: too big."
    ],
    "ok": "30 ÷ 2 = 15",
    "tag": "Last lesson"
   }
  ],
  "plan": [
   [
    5,
    "Do Now",
    "Three hinge questions. If 1 in 5 choose the same wrong letter, re-teach it now.",
    "Answer on whiteboards with a letter and one reason."
   ],
   [
    4,
    "Turn & Talk",
    "Mia buys a notebook for AED 3.75 and markers for AED 4.60. She pays with AED 10. Which operations do you need, and in which order, to find her change?",
    "Decide first, then prove it to a partner."
   ],
   [
    2,
    "Learning outcomes",
    "Share the outcome and the To Know points.",
    "Choose the To Know point they need most."
   ],
   [
    8,
    "I Do",
    "Model “plan, then calculate” with the picture model.",
    "Predict each next step before it is shown."
   ],
   [
    4,
    "Spot the mistake",
    "Show “33.50” for change from AED 40 for 5 toys at AED 6.50. Ask what went wrong.",
    "Explain the error and correct it."
   ],
   [
    7,
    "We Do",
    "A recipe uses 0.25 l of milk for each batch. The chef wants to make 4 batches and has 0.3 l.",
    "Draw the model, then calculate with a partner."
   ],
   [
    4,
    "Check for understanding",
    "Five short questions suggest Ready, Steady or Go. Change a route if needed.",
    "Answer alone, then see their route."
   ],
   [
    10,
    "You Do",
    "Ready: 4.5 + 3.27 Steady: Jenna buys a notebook (AED 2.45), pens (AED 1.30) and a marker (AED 0.95). How much does she spend? Go: A baker has 5 kg of flour. He uses 0.45 kg per loaf and bakes 8 loaves. How much flour is left?",
    "Ready + one Steady, Steady + one Go, or Go + extension. Estimate first."
   ],
   [
    3,
    "Rally Coach",
    "Listen for coaching questions.",
    "Partner A solves, Partner B coaches, then swap."
   ],
   [
    3,
    "Exit Ticket",
    "Three questions on today and one from last lesson.",
    "One try, alone."
   ]
  ]
 },
 {
  "n": 7,
  "wk": 6,
  "no": 1,
  "key": "W6L1",
  "title": "Road Trip task (AOL)",
  "short": "Road Trip task (AOL)",
  "aol": true,
  "lo": "Apply the four operations with decimals to solve a real-life problem, showing all working.",
  "out": [
   1,
   2,
   3,
   4,
   5
  ],
  "crit": [
   0,
   1,
   2
  ],
  "symbols": [
   [
    "★ ◯",
    "Try another strategy: check with the inverse operation or a bar model."
   ],
   [
    "?",
    "Check your computation: line up points (+ −), count decimal places (×), make the divisor whole (÷)."
   ],
   [
    "→",
    "Explain what you did and why it matters: I … because … ."
   ],
   [
    "★★",
    "Underline the key words for EACH step and write the operation above them."
   ],
   [
    "EST",
    "Estimate first: round to whole numbers, then compare with your answer."
   ]
  ],
  "donow": [
   {
    "tag": "Last lesson",
    "q": "Liam ran 2.4 km, 3.15 km and 2.05 km. Total?",
    "options": [
     "7.24 km",
     "7.6 km",
     "6.6 km",
     "7.55 km"
    ],
    "answer": 1,
    "ok": "2.40 + 3.15 + 2.05 = 7.60."
   },
   {
    "tag": "Last week",
    "q": "1.5 ÷ 0.5 = ?",
    "options": [
     "0.75",
     "3",
     "0.3",
     "30"
    ],
    "answer": 1,
    "ok": "How many halves in 1.5? Three."
   },
   {
    "tag": "Last unit",
    "q": "Class A has 24, Class B 27 and Class C 25 students. Total?",
    "options": [
     "75",
     "76",
     "66",
     "86"
    ],
    "answer": 1,
    "ok": "24 + 27 + 25 = 76 (reading a table)."
   },
   {
    "tag": "Last year",
    "q": "Estimate: 612 − 289 is about …",
    "options": [
     "200",
     "300",
     "400",
     "900"
    ],
    "answer": 1,
    "ok": "600 − 300 = 300."
   }
  ],
  "hook": {
   "title": "Plan the road trip",
   "text": [
    "You and 3 friends are going on a road trip.",
    "Before you start, list everything you will need to calculate."
   ],
   "q": "Which plan is complete?",
   "hint": "There AND back? How many people? What is left at the end?",
   "options": [
    "Fuel one way, lunch for one person, tickets for 4",
    "Fuel there and back, lunch for 4, tickets for 4, the total, what is left",
    "Fuel and tickets only"
   ],
   "answer": 1,
   "explain": "Every cost is for 4 people, the car drives there and back, and the last part asks what is left."
  },
  "know": [
   "Read each part twice; underline the numbers and key words.",
   "Fuel: distance there AND back, then share between 4 friends.",
   "Meals and tickets: multiply by 4 people.",
   "Line up decimal points to add and subtract; count decimal places to multiply.",
   "Write money with 2 decimal places and answer in word form where asked.",
   "Check each answer with an estimate."
  ],
  "ido": [],
  "mistakes": [
   {
    "q": "Lining up",
    "wrong": "12.5 + 6.75 = 7.40",
    "why": "The last digits were lined up.",
    "fix": "Line up the points: 12.50 + 6.75 = 19.25"
   },
   {
    "q": "Decimal places",
    "wrong": "3.54 × 4 = 1416",
    "why": "The decimal places were not counted.",
    "fix": "2 places in the question → 14.16"
   },
   {
    "q": "Sharing",
    "wrong": "Total ÷ 2 because there are 2 trips",
    "why": "The cost is shared between people, not trips.",
    "fix": "Share between 4 friends: ÷ 4"
   },
   {
    "q": "There AND back",
    "wrong": "Fuel for one way only",
    "why": "The car also has to come home.",
    "fix": "Double the distance (or the fuel)"
   },
   {
    "q": "Money",
    "wrong": "$7.5",
    "why": "Money needs 2 decimal places.",
    "fix": "$7.50: seven dollars and fifty cents"
   }
  ],
  "task": [
   [
    "Part 1",
    "Fuel cost for the trip there and back; share between 4 friends",
    10
   ],
   [
    "Part 2",
    "Lunch: one combo meal × 4 people",
    8
   ],
   [
    "Parts 3 and 4",
    "Attraction tickets for 4 people; trip total",
    10
   ],
   [
    "Part 5",
    "Money saved from $250",
    5
   ],
   [
    "Shop A or B",
    "Best price after the discount coupon",
    10
   ],
   [
    "Check",
    "Check every part with the symbols",
    7
   ]
  ],
  "exit": [
   {
    "q": "A car uses 7.5 L of fuel for every 100 km. How much fuel for 300 km?",
    "options": [
     "22.5 L",
     "2.25 L",
     "7.8 L",
     "225 L"
    ],
    "answer": 0,
    "why": [
     "300 km is 3 lots of 100 km: 3 × 7.5 = 22.5 L",
     "Place value: too small.",
     "Added 0.3.",
     "Multiplied by 30."
    ],
    "ok": "300 km is 3 lots of 100 km: 3 × 7.5 = 22.5 L"
   },
   {
    "q": "Snacks: 4 packs at AED 3.75 each. Total?",
    "options": [
     "AED 15",
     "AED 12.75",
     "AED 7.75",
     "AED 150"
    ],
    "answer": 0,
    "why": [
     "3.75 × 4 = 15.00",
     "Did 3 × 4 and kept 0.75.",
     "Added 4.",
     "Place value: too big."
    ],
    "ok": "3.75 × 4 = 15.00"
   },
   {
    "q": "A hotel costs AED 360.80, split equally by 4. Each pays…",
    "options": [
     "AED 90.20",
     "AED 90.02",
     "AED 9.02",
     "AED 1443.20"
    ],
    "answer": 0,
    "why": [
     "360.80 ÷ 4 = 90.20",
     "Put the 2 in the hundredths.",
     "Point in the wrong place.",
     "Multiplied."
    ],
    "ok": "360.80 ÷ 4 = 90.20"
   },
   {
    "q": "Pay AED 50 for 2 items at AED 18.75. Change?",
    "options": [
     "AED 12.50",
     "AED 31.25",
     "AED 13.50",
     "AED 87.50"
    ],
    "answer": 0,
    "why": [
     "2 × 18.75 = 37.50, 50 − 37.50 = 12.50",
     "Took away only one item.",
     "Regrouping slip.",
     "Added instead."
    ],
    "ok": "2 × 18.75 = 37.50, 50 − 37.50 = 12.50",
    "tag": "Last lesson"
   }
  ],
  "plan": [
   [
    4,
    "Do Now",
    "Retrieval Grid. If your period is 50 minutes, do these first three parts the day before.",
    "Answer on whiteboards."
   ],
   [
    3,
    "Turn & Talk",
    "List every calculation the trip needs.",
    "Name the operation for each step."
   ],
   [
    3,
    "Common errors",
    "Show the five common errors.",
    "Choose the one they will watch for."
   ],
   [
    10,
    "Part 1",
    "Fuel cost for the trip there and back; share between 4 friends.",
    "Show all working and an estimate."
   ],
   [
    8,
    "Part 2",
    "Lunch: one combo meal × 4 people.",
    "Show all working and an estimate."
   ],
   [
    10,
    "Parts 3 and 4",
    "Attraction tickets for 4 people; trip total.",
    "Show all working and an estimate."
   ],
   [
    5,
    "Part 5",
    "Money saved from $250.",
    "Show all working and an estimate."
   ],
   [
    10,
    "Shop A or B",
    "Best price after the discount coupon.",
    "Show all working and an estimate."
   ],
   [
    7,
    "Check",
    "Check every part with the symbols.",
    "Use the five symbols to check before handing in."
   ]
  ]
 }
];
