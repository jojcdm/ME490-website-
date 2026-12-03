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
      "Magnetic conveyor",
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
          "text": "A cleated belt conveyor with 33 neodymium magnets lifts steel parts off the floor and drops them onto the pick plate."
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
      "id": "mechanical",
      "kicker": "03 · Mechanical design",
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
            "Conveyor: fixed magnet core inside a turning drum. Magnetic-force model: 4–12× the part's weight at the floor, under 1× at the top so parts let go",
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
      ]
    },
    {
      "id": "electronics",
      "kicker": "04 · Electronics",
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
      "kicker": "05 · Software and computer vision",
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
      "kicker": "06 · Design process",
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
      "kicker": "07 · Testing",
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
      "kicker": "08 · Results",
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
            "80 mm belt, 33 N52 magnets, cleats every 30 mm"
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
