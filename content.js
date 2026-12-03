// MP-340 portfolio: ALL the text and image file names for the website.
// Edit the words between the quotes, save, then refresh index.html in the browser.
// Keep every quote, comma and bracket in place. See README.txt for help.

window.PORTFOLIO = {
  "meta": {
    "title": "MP-340",
    "subtitle": "Engineering design portfolio",
    "tagline": "An autonomous robot that sweeps up loose steel fasteners, recognises them with a camera and sorts them into bins with a magnetic robot arm.",
    "author": "",
    "dates": "Designed, built and programmed: September to November 2026",
    "pills": [
      "SCARA arm",
      "Computer vision",
      "Electromagnet gripper",
      "Raspberry Pi 5",
      "Magnetic belt conveyor",
      "3D printed"
    ],
    "heroImage": "images/demo-poster.jpg",
    "heroVideo": "images/demo-loop.mp4",
    "heroCaption": "The finished robot in action (final demo video).",
    "videos": [
      {
        "label": "Watch the final demo",
        "url": "https://youtube.com/shorts/BWwXDFQB53Q"
      },
      {
        "label": "Watch the prototype",
        "url": "https://youtube.com/shorts/6e6dx4nXNPg"
      }
    ],
    "stats": [
      {
        "value": "~10 s",
        "label": "per part, fully automatic"
      },
      {
        "value": "M3–M12",
        "label": "thread sizes read by the camera"
      },
      {
        "value": "5",
        "label": "chassis revisions in 2 weeks"
      },
      {
        "value": "<$700",
        "label": "cost"
      }
    ],
    "footer": "MP-340 · Engineering design portfolio"
  },
  "sections": [
    {
      "id": "challenge",
      "kicker": "01 · The challenge",
      "title": "Sorting fasteners from the floor takes time.",
      "images": [
        {
          "src": "images/bolt-on-plate.jpg",
          "caption": "The finished robot with a bolt on its lit pick plate, ready to be picked (still from the final demo video)."
        }
      ],
      "lists": [
        {
          "heading": "Design goals",
          "items": [
            "Collect steel fasteners from the floor with no human loading them",
            "Identify each part's type and thread size from a camera image",
            "Pick and sort every part into the correct bin with a robot arm",
            "Compact: everything on a round mobile base about 340 mm across",
            "Low cost: off-the-shelf parts and 3D printing, under about $700",
            "Safe and hands-off: starts sorting at power-on, easy to stop"
          ]
        },
        {
          "heading": "Constraints",
          "items": [
            "One Raspberry Pi 5 with only 1 GB of memory runs all the vision and planning",
            "Every printed part must fit a 220 × 220 mm print bed",
            "Parts must be magnetic steel (stainless steel barely responds to a magnet)"
          ]
        }
      ]
    },
    {
      "id": "how",
      "kicker": "02 · How it works",
      "title": "Four stages: collect, see, pick, sort",
      "cards": [
        {
          "title": "1 · Collect",
          "text": "A magnetic roller at the floor pulls steel parts onto a cleated TPU belt, which carries them up and drops them onto the pick plate."
        },
        {
          "title": "2 · See",
          "text": "A webcam looks down at a backlit white plate. Parts show up as dark shapes. Vision software finds each one, its type and its size."
        },
        {
          "title": "3 · Pick",
          "text": "The 2-joint SCARA arm moves over the part, a rack-and-pinion lift lowers the electromagnet, and the magnet grabs it."
        },
        {
          "title": "4 · Sort",
          "text": "The arm swings clockwise round the conveyor and releases the part over the washer, bolt or \"other\" bin."
        }
      ],
      "callouts": [
        {
          "label": "Why a SCARA arm?",
          "text": "Its two joints swing flat, like a human shoulder and elbow, which is fast and accurate for picking things off a table. The vertical lift is separate, so the heavy servos never have to hold the arm up against gravity."
        },
        {
          "label": "Why an electromagnet?",
          "text": "Screws, nuts and washers come in very different shapes. A magnet grabs all of them the same way, needs no precise aiming, and lets go the moment the power is switched off."
        }
      ]
    },
    {
      "id": "conveyor",
      "kicker": "03 · Conveyor",
      "title": "A magnet grabs, the belt lifts, the top lets go",
      "intro": "The conveyor is how MP-340 gets parts off the floor. Two 2-inch rollers sit between the front wedges, with one printed TPU belt wrapped round them. The bottom roller is magnetic and driven by a gear motor. The top roller has no magnets, so a part is held only until it reaches the top, then it drops onto the pick plate.",
      "stats": [
        {
          "value": "~42°",
          "label": "belt incline, floor to plate"
        },
        {
          "value": "6",
          "label": "cleats, 10 mm tall"
        },
        {
          "value": "489 mm",
          "label": "belt loop (19.25 in)"
        },
        {
          "value": "2–5 : 1",
          "label": "swappable gear reduction"
        }
      ],
      "cards": [
        {
          "title": "1 · Grab",
          "text": "As the robot drives forward, the bottom roller passes just above the floor. Magnet bars set flush in its surface pull steel parts up against the belt."
        },
        {
          "title": "2 · Lift",
          "text": "The belt climbs about 42° toward the back of the robot. Six 10 mm cleats hold each part on the slope, so it doesn't slide back once it leaves the magnets."
        },
        {
          "title": "3 · Release",
          "text": "The top roller has no magnets. As the belt turns over it, the part falls off onto the backlit pick plate, where the camera can see it."
        },
        {
          "title": "4 · Drive",
          "text": "A gear motor turns a small pinion that meshes with a 66-tooth gear built into the bottom roller. Swapping the pinion (13 to 33 teeth) sets the belt speed."
        }
      ],
      "table": {
        "head": [
          "Part",
          "Design",
          "Why"
        ],
        "rows": [
          [
            "Bottom roller",
            "Ø50.8 mm drum with Ø66.8 mm flanges; magnet bars in 12 slots flush with the surface; 66-tooth gear and a D-shaped motor socket",
            "Grabs parts at the floor and drives the belt"
          ],
          [
            "Top roller",
            "Same drum and flanges, no magnets, on 8 mm shafts and 608 bearings",
            "Lets parts go at the top"
          ],
          [
            "Belt",
            "One printed TPU loop: 1.6 mm (1/16 in) thick, 95.5 mm wide, 489 mm round the middle, 6 cleats 10 mm tall",
            "Flexes round a 2 in roller; fits between the 97 mm flanges without rubbing"
          ],
          [
            "Tension",
            "Top roller slides in a 15 mm slot; a printed spacer holds it 8.7 mm up",
            "No screw to reach; the same tension every time"
          ],
          [
            "Layout",
            "Rollers 162 mm apart, centre to centre, in the 110 mm channel between the wedges",
            "Short, steep path from the floor to the plate"
          ]
        ]
      },
      "images": [
        {
          "src": "images/conveyor-diagram.jpg",
          "caption": "Side view of the conveyor, drawn to scale from the CAD model, showing where a part is grabbed, lifted and released. Inset: the conveyor on the finished robot, with the red TPU belt, printed cleats and the gear teeth on the bottom roller."
        }
      ],
      "lists": [
        {
          "heading": "Design refinements",
          "items": [
            "Magnet bars set flush with the roller surface for full holding force through the belt",
            "Centred magnets and flanges on both rollers keep the belt tracking straight",
            "Shaft fits and a D-shaped motor socket sized from measured parts",
            "66-tooth roller gear with swappable pinions sets a controlled belt speed",
            "One solid TPU belt with printed-in cleats, after rubber and printed-link versions",
            "Printed spacers set the top roller, so there is no hard-to-reach tension screw"
          ]
        }
      ],
      "callouts": [
        {
          "label": "Why magnets only at the bottom?",
          "text": "The pull is needed at the floor, where parts have to be picked up, and not at the top, where they have to let go. With magnets only in the bottom roller, the cleats do the lifting and the part falls free over the top roller."
        },
        {
          "label": "Why a printed TPU belt?",
          "text": "One flexible loop with the cleats printed in has no joints to fail, bends round a 2-inch roller, and is sized exactly to sit between the roller flanges."
        }
      ]
    },
    {
      "id": "mechanical",
      "kicker": "04 · Mechanical design",
      "title": "",
      "images": [
        {
          "src": "images/cad-full.jpg",
          "caption": "Full CAD model: front wedges and conveyor, back chassis rev 5, SCARA arm over the pick plate, camera stand."
        },
        {
          "src": "images/lift.jpg",
          "caption": "Lift v3: 119 mm of vertical travel."
        },
        {
          "src": "images/battery-bay.jpg",
          "caption": "Rev 5 cut-away: batteries snap in under the plate."
        }
      ],
      "lists": [
        {
          "heading": "SCARA arm",
          "items": [
            "Two links: 120 mm + 105 mm, reach 57–223 mm",
            "Two Feetech STS3215 smart servos (30 kg·cm, built-in position sensors)",
            "A 6805 ball bearing in each joint takes the bending load off the servos"
          ]
        },
        {
          "heading": "Lift and gripper",
          "items": [
            "MG90S servo drives a 76-tooth gear on a 219 mm rack",
            "Lowers and raises smoothly at 50°/s so parts are not flung off",
            "12 V electromagnet on a spring-loaded puck that gives 8 mm, so tall parts don't stall the servo"
          ]
        },
        {
          "heading": "Chassis and conveyor",
          "items": [
            "340 mm round back half plus a front with two \"wedges\" around a 110 mm conveyor channel",
            "Overall 482 × 420 × 304 mm, two drive wheels and a swivel caster",
            "Conveyor: magnetic, gear-driven bottom roller and a plain top roller, with a one-piece printed TPU belt (see 03 · Conveyor)",
            "Backlit 3 mm opal acrylic pick plate so parts look like black silhouettes",
            "Every part prints without supports; M3 heat-set inserts throughout"
          ]
        }
      ],
      "callouts": [
        {
          "label": "Collision checking",
          "text": "The arm's planned paths, 11,592 poses, were checked against the full robot model before printing. Tightest gap: 3 mm over the conveyor belt."
        }
      ],
      "subsections": [
        {
          "heading": "Design iterations",
          "images": [
            {
              "src": "images/belt-iterations.jpg",
              "caption": "Belt development, left to right: plain rubber sheet, rubber with 3D-printed PLA cleats, rubber with TPU cleats, a fully printed TPU belt, and the final thinner fully printed TPU belt used on the robot."
            },
            {
              "src": "images/drum-iterations.jpg",
              "caption": "Drum iterations: diameter and length changed to fit the chassis, ending in the final drum with slots that hold the magnets (far right)."
            },
            {
              "src": "images/wedge-iterations.jpg",
              "caption": "Three versions of the left chassis wedge, adding bin compartments and more room for the electronics. Not shown: the final version, with more ergonomic bins and removable boxes that sit inside them so emptying is easy."
            }
          ]
        }
      ]
    },
    {
      "id": "electronics",
      "kicker": "05 · Electronics",
      "title": "One computer, two servo systems, one magnet, one microcontroller",
      "table": {
        "head": [
          "Part",
          "Job",
          "Connection"
        ],
        "rows": [
          [
            "Raspberry Pi 5",
            "Vision, arm planning, pick loop",
            "Main computer"
          ],
          [
            "2 × STS3215",
            "Shoulder and elbow",
            "Serial bus via Waveshare adapter (USB)"
          ],
          [
            "MG90S",
            "Lift",
            "GPIO12, hardware PWM (no jitter)"
          ],
          [
            "Electromagnet",
            "Gripper",
            "GPIO17 → transistor, flyback diode"
          ],
          [
            "USB webcam",
            "Looks at the plate",
            "USB, 1280 × 720"
          ],
          [
            "XIAO ESP32-C3",
            "Drives the wheels, avoids obstacles with 2 time-of-flight sensors",
            "Stop line from Pi GPIO4 (high = stop)"
          ],
          [
            "5 V 10 A buck",
            "Powers the Pi",
            "14 AWG into two 5 V pins"
          ],
          [
            "LiPo batteries",
            "12 V for servos and magnet; conveyor on its own switched circuit",
            "Switched"
          ]
        ]
      },
      "images": [
        {
          "src": "images/wiring.jpg",
          "caption": "Full circuit diagram."
        },
        {
          "src": "images/tray.jpg",
          "caption": "Electronics tray layout: Pi, buck converters, servo adapter and perfboard on printed posts."
        }
      ]
    },
    {
      "id": "software",
      "kicker": "06 · Software and computer vision",
      "title": "From camera pixels to a part in the right bin",
      "images": [
        {
          "src": "images/cv-screen.jpg",
          "caption": "The vision app finds each part, boxes it, and estimates its diameter and length."
        }
      ],
      "stats": [
        {
          "value": "11 fps",
          "label": "on a 1 GB Pi 5"
        },
        {
          "value": "±0.5 mm",
          "label": "size error, M8–M12"
        },
        {
          "value": "~4 mm",
          "label": "camera-to-arm accuracy"
        },
        {
          "value": "~2,400",
          "label": "lines of Python"
        }
      ],
      "lists": [
        {
          "heading": "Vision (pick_vision.py)",
          "items": [
            "Finds the plate's four corners and measures in millimetres (about 0.48 mm per pixel)",
            "Compares each frame with a learned picture of the empty plate, so uneven backlighting doesn't create fake parts",
            "Labels parts as bolt, screw, washer, nut or other, and snaps thread size to M3–M12",
            "Handles shiny heads, the camera's viewing angle, bolts tilted on their heads, and parts that touch",
            "Safety: if a hand or the arm is over the plate, it reports \"BLOCKED\" and gives the arm no targets"
          ]
        },
        {
          "heading": "Arm control (scara_picker.py, arm_api.py)",
          "items": [
            "Inverse kinematics turns an (x, y) target into shoulder and elbow angles",
            "A path planner keeps the shoulder out of a blocked zone so the arm always goes clockwise, never across the conveyor",
            "Camera-to-arm calibration from points touched with the arm tip",
            "Pick sequence: move → lower → magnet on, hold 1.15 s → lift → carry → drop → wait 1 s for the magnet to let go",
            "Waits until each joint has really arrived before the next step, and goes limp if it can't"
          ]
        },
        {
          "heading": "Autonomy (auto_pick.py + autostart)",
          "items": [
            "Picks a part only after it has been seen steadily for 2 seconds; stops the wheels first",
            "At power-on: checks the servos, camera and arm pose, starts the vision app, then starts sorting",
            "One file acts as a kill switch to stop it starting"
          ]
        }
      ]
    },
    {
      "id": "process",
      "kicker": "07 · Design process",
      "title": "Design, build, test, repeat",
      "intro": "Most parts were written as parametric code (OpenSCAD and Python), so changing one number rebuilt the part, and a script checked every revision for collisions before printing. The back chassis went through five revisions in about two weeks.",
      "cards": [
        {
          "image": "images/rev2.jpg",
          "title": "Rev 2 · 2 Nov",
          "text": "One-piece shell in two halves; pick plate sunk almost flush."
        },
        {
          "image": "images/rev3.jpg",
          "title": "Rev 3 · 4 Nov",
          "text": "Nine refinements: through screw holes, a cable path, camera clear of the arm."
        },
        {
          "image": "images/rev4.jpg",
          "title": "Rev 4 · 9 Nov",
          "text": "Third-wheel pocket, buck converter mount, alignment dowels, 13-page manual."
        },
        {
          "image": "images/rev5.jpg",
          "title": "Rev 5 · 15 Nov",
          "text": "Batteries snap in under a 22 mm plate; caster well; drill guide."
        }
      ],
      "images": [
        {
          "src": "images/prototype.jpg",
          "caption": "The first printed prototype, with the arm and built-in bins."
        },
        {
          "src": "images/timeline.jpg",
          "caption": "Project timeline, September to November 2026."
        }
      ]
    },
    {
      "id": "testing",
      "kicker": "08 · Testing",
      "title": "Verified at every stage",
      "images": [
        {
          "src": "images/arm-bench.jpg",
          "caption": "The arm on the bench during servo and calibration testing."
        }
      ],
      "lists": [
        {
          "heading": "Test methods",
          "items": [
            "Collision checks in CAD for every revision",
            "15-minute fit-test prints before large parts",
            "On-robot test menu: magnet, servos and lift checked one at a time",
            "Vision accuracy measured against caliper-measured parts",
            "Hover tests: the arm aims over a part without touching it",
            "Live pick-and-place runs"
          ]
        }
      ]
    },
    {
      "id": "results",
      "kicker": "09 · Results",
      "title": "It works: fully automatic sorting",
      "intro": "MP-340 picks and sorts loose steel fasteners fully automatically, and starts sorting on its own at power-on.",
      "stats": [
        {
          "value": "5",
          "label": "part types: bolt, screw, washer, nut, other"
        },
        {
          "value": "M3–M12",
          "label": "thread sizes identified"
        },
        {
          "value": "~10 s",
          "label": "per part, automatic"
        },
        {
          "value": "~2 min",
          "label": "to clear a 4-part plate"
        }
      ],
      "images": [
        {
          "src": "images/arm-bins.jpg",
          "caption": "Arm, lift and electromagnet above the sort bins (final demo video)."
        }
      ],
      "lists": [
        {
          "heading": "Next steps",
          "items": [
            "MOSFET switch and a separate 12 V supply for the magnet",
            "Cooling fan for the Pi (82 °C at full load) and a stiffer camera stand"
          ]
        }
      ]
    },
    {
      "id": "specs",
      "kicker": "Appendix",
      "title": "Specifications",
      "table": {
        "head": [
          "Key specification",
          "Value"
        ],
        "rows": [
          [
            "Overall size",
            "482 × 420 × 304 mm"
          ],
          [
            "Drive",
            "2 wheels (89.8 mm) + swivel caster"
          ],
          [
            "Arm",
            "2-joint SCARA, 120 + 105 mm, reach 57–223 mm"
          ],
          [
            "Arm servos",
            "2 × Feetech STS3215, 12 V, 30 kg·cm"
          ],
          [
            "Lift",
            "MG90S, rack and pinion, 119 mm stroke"
          ],
          [
            "Gripper",
            "12 V electromagnet, 8 mm spring float"
          ],
          [
            "Camera",
            "USB webcam, 1280 × 720, ~0.48 mm/pixel"
          ],
          [
            "Computer",
            "Raspberry Pi 5 (1 GB), Python + OpenCV"
          ],
          [
            "Vision speed",
            "55–65 ms per frame (~11 fps)"
          ],
          [
            "Part types",
            "Bolt, screw, washer, nut, other; M3–M12"
          ],
          [
            "Accuracy",
            "~3.8 mm average, camera to arm"
          ],
          [
            "Time per part",
            "~10 s automatic"
          ],
          [
            "Conveyor",
            "TPU belt 95.5 × 1.6 mm, 489 mm loop, 6 cleats; 2 in rollers; magnetic, gear-driven bottom roller"
          ],
          [
            "Obstacle sensing",
            "2 × VL53L0X time-of-flight, XIAO ESP32-C3"
          ],
          [
            "Materials",
            "PLA, supports-free; M3 heat-set inserts"
          ]
        ]
      },
      "lists": [
        {
          "heading": "Changed during the build",
          "items": [
            "Pi camera → USB webcam with a wider view",
            "Li-ion pack → two switched LiPo batteries",
            "5 A → 10 A buck converter for the Pi",
            "ESP32 dev board → smaller XIAO ESP32-C3",
            "Conveyor driver → its own switched circuit"
          ]
        }
      ]
    }
  ]
};
