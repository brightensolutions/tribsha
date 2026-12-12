# Home page photos: one unique image per slot

These are the 26 photo slots on the home page after the hero (the hero images stay as they are).
Generate each image in your AI image tool (ChatGPT, Midjourney, Gemini, Firefly…), save it in this
folder (`public/images/home/`) with the exact file name shown, and it appears on the site automatically.
Any of .jpg, .jpeg, .png, .webp or .avif works; .webp keeps the site fastest.
Until a file is added, that slot keeps showing the photo it used before.

There are two looks:

- **Sections 1–5 (23 images): black and white with one plum object, and no faces**, matching the hero.
- **Section 6 (3 images): full natural colour**, so the industries feel fresh and alive.

---

## How to write each prompt

Each prompt = **the scene (from the tables) + the style block for that section**, pasted together.
The *Plum object* column names the one item that stays purple. If the tool colours other things
purple too, regenerate, or add: "only the [object] is purple".

### Style A: black and white with plum accent, no faces (use for sections 1–5)

> Professional corporate photograph for a premium business consulting website. Black and white,
> high-end monochrome with rich deep blacks, clean bright whites and smooth grey tones, gentle film
> grain. Selective colour: ONLY the [PLUM OBJECT] is in deep plum purple (hex #4B176B); every other
> part of the image is fully black and white, including skin, clothing and background.
> NO FACES: no face is visible anywhere in the image. People appear only as hands, forearms, torsos
> cropped below the chin, figures seen from behind, or silhouettes. Indian setting and Indian
> business attire (shirt cuffs, kurta sleeves, bangles, wristwatches show the people are Indian).
> Close-up, detail-focused composition, soft directional window light, shallow depth of field,
> clean uncluttered frame with negative space. Shot on a full-frame camera, 50mm lens,
> editorial magazine quality. No text, no readable writing, no logos, no watermarks, no brand names.

### Style B: full colour, zoomed-out wide shot with 1 or 2 people (use for section 6 only)

> Zoomed-out wide-angle editorial photograph for a premium business consulting website. Full natural
> colour, soft natural or ambient light, realistic colours, gentle warm grade. The place fills the
> frame; only ONE or TWO Indian people are in the scene, working naturally, shown full body and small
> in the frame (they take up no more than about one quarter of the image height). They stand on the
> RIGHT third of the frame. NO close-ups, no portraits, no half-body framing, no one looking at the
> camera. Candid and unposed. One subtle touch of deep plum purple (#4B176B) in their clothing.
> Wide cinematic composition with lots of space and depth. Keep the left 40% of the frame simple and
> calm (open sky, soft wall, blurred space), with no people there.
> Shot from a distance on a full-frame camera, 24mm lens. Clean edges with no borders or white strips.
> No text, no readable writing, no logos, no watermarks.

### Easier option: generate in colour

Black and white with one coloured object is hard for most AI tools. You can instead generate every
section 1–5 image in normal colour (keep the plum object in the prompt, drop the "black and white"
sentences), and have it converted afterwards: everything turns black and white except the plum.

### Sizes

**3:2** = 1800×1200 · **4:5** = 1600×2000 · **4:3** = 1800×1350 · **21:9** = 2560×1100 (industries: at least 2560 px wide, as they span the full screen)

### Tips for a consistent, professional set

- Generate all images of one section in a single session, so faces, light and tone match.
- Reject images with extra fingers, warped faces, fake-looking text or obvious AI gloss.
- Keep the purple to one object. Several purple items look cheap; one looks intentional.
- Check every image for stray faces (in reflections, screens or the background) and regenerate if any appear.
- Show variety through hands: different ages, men and women, rings, bangles, watches and cuffs.

---

## 1. Three forces. One ecosystem. (Style A, three cards, image on top of each card)

| File name | Ratio | Plum object | Scene |
|---|---|---|---|
| `pillar-connect` | 3:2 | the folder held under one arm | Close-up of two Indian businessmen's hands in a firm handshake, crisp shirt cuffs and a wristwatch, cropped at the chest, a softly blurred trade hall behind. |
| `pillar-grow` | 3:2 | the marker in the hand | Over-the-shoulder view of a woman's hand drawing a rising arrow on a glass board in a meeting room, colleagues' shoulders blurred in the foreground, no faces. |
| `pillar-govern` | 3:2 | the leather-bound report | Top-down view of a boardroom table: hands resting on an open report, a fountain pen, reading glasses and a cup of chai, polished wood surface. |

## 2. Business growth (Style A, four tall cards; NO PEOPLE; text sits on the lower half, so keep the main subject in the upper half)

Add this line to each prompt in sections 2 and 3: **"No people, no hands, no human figures anywhere in the image; only objects, places and machinery."**

| File name | Ratio | Business shown | Plum object | Scene |
|---|---|---|---|---|
| `growth-reach` | 4:5 | Logistics, new markets | the lead truck | A wide new highway at dawn stretching toward a distant Indian city skyline, a line of cargo trucks heading toward it, the first truck in front, long road perspective, soft morning haze. |
| `growth-depth` | 4:5 | Retail, market share | the product packs filling the middle shelf | A clean modern supermarket aisle, the eye-level shelf filled edge to edge with one brand's neatly faced product packs (no readable labels), other shelves orderly and softly blurred. |
| `growth-return` | 4:5 | Sales, turnover | the stack of shopping bags | A premium retail billing counter: a card payment machine, a receipt curling from the printer (no readable text), a neat stack of folded shopping bags, warm store lights blurred behind. |
| `growth-channels` | 4:5 | Franchise, outlets | the shop awning | A newly opened franchise outlet storefront at dusk, lights glowing inside, an awning over the entrance, clean glass, matching outlets of the same design softly visible down the street. |

## 3. Business excellence (Style A, four tall cards; NO PEOPLE; keep the main subject in the upper half)

| File name | Ratio | Business shown | Plum object | Scene |
|---|---|---|---|---|
| `excellence-people` | 4:5 | Hospitality, team readiness | one apron | A row of freshly pressed staff uniforms and aprons hanging on matching hooks in a hotel back-of-house room, name badges clipped on (no readable text), soft side light. |
| `excellence-process` | 4:5 | Agri packhouse, processing | the crates on the line | A spotless produce packhouse: a stainless-steel grading conveyor carrying fresh tomatoes into neatly stacked crates, overhead industrial lights, long line receding. |
| `excellence-alignment` | 4:5 | Restaurant kitchen, aligned operations | one row of containers | A professional restaurant kitchen at prep time: stainless counters with perfectly aligned ingredient containers, knives laid out in a row, gleaming pans hanging above, everything in order. |
| `excellence-foundations` | 4:5 | Manufacturing, structure | one steel beam | Looking up inside a modern factory under construction: a strong geometric grid of steel columns and beams against a clear sky through the roof frame, bold architectural lines. |

## 4. A clear path to scale (Style A, four steps, wide image beside the text; NO PEOPLE, generic and symbolic)

Add this line to each prompt: **"No people, no hands, no human figures anywhere in the image; a clean still-life or place only."**

| File name | Ratio | Step | Plum object | Scene |
|---|---|---|---|---|
| `step-1-understand` | 4:3 | Understand your market and business | the magnifying glass | A magnifying glass resting on printed market charts and graphs (no readable text) on a clean desk, a tablet and a notebook beside it, soft window light from the side. |
| `step-2-connect` | 4:3 | Connect you to the right markets | the bridge towers | A modern cable-stayed bridge spanning a wide river toward a city skyline at dawn, seen from a low angle, the bridge leading the eye across the frame. |
| `step-3-build` | 4:3 | Build the capability to deliver | one tool in the row | A row of precision tools laid out neatly on a dark workbench (spanner, calipers, screwdriver, measuring tape), perfectly aligned, dramatic side light. |
| `step-4-govern` | 4:3 | Govern it so growth lasts | the wax seal | A closed leather document folder sealed with a wax seal, a fountain pen resting beside it on a polished desk, calm, orderly, timeless. |

## 5. Services built for growth (Style A, tall panel; title and text sit on the lower half, so keep the main detail in the upper half)

| File name | Ratio | Plum object | Scene |
|---|---|---|---|
| `service-exhibitions` | 4:5 | the booth's back wall panel | A sleek, empty, minimal exhibition booth at a trade show with spotlights, a display plinth and two visitors seen from behind walking past. |
| `service-franchise` | 4:5 | the café door | The glass entrance of a newly opened café in an Indian city, a hand turning the hanging door sign (no readable text), warm interior blurred behind. |
| `service-procurement` | 4:5 | the clipboard | Close-up of a hand letting grain run through its fingers above an open sack in a warehouse, a clipboard resting on the next sack. |
| `service-contract-farming` | 4:5 | the clipboard | Close-up handshake between a farmer's weathered hand and a field officer's hand holding a clipboard, a vast crop field and sky behind. |
| `service-market-research` | 4:5 | the tablet | Over-the-shoulder view of a researcher holding a tablet in a busy local market, colourful stalls and shoppers blurred with their backs to the camera. |
| `service-audits` | 4:5 | the highlighter pen | Close-up of a hand highlighting a line in a printed report, a calculator and laptop beside it on a tidy desk. |
| `service-sops` | 4:5 | the binder being pulled out | A hand pulling one binder from a long row of neatly lined-up binders (no readable labels) on an office shelf, strong side light. |
| `service-people` | 4:5 | the mentor's sweater sleeve | Over-the-shoulder view of two colleagues at a laptop, the mentor's hand pointing at the screen (no readable content), shoulders and hands only. |

## 6. Industries section (Style B, full colour, full-width background; the white content box covers the left 40%, so put the people on the right third and keep the left side calm)

| File name | Ratio | People | Scene |
|---|---|---|---|
| `industry-agriculture` | 21:9 | 1–2 | A vast green vegetable farm in India at early morning, wide view with rows of crops running into the distance and soft open sky; on the right third, one or two farm workers (one in a plum headscarf) shown full body and small, bending to harvest into crates. |
| `industry-food-processing` | 21:9 | 1–2 | A wide view of a clean, bright, modern Indian food processing hall with long stainless-steel conveyor lines and stacked crates receding into the distance; on the right third, one or two workers in white coats, hairnets and plum aprons shown full body and small, sorting produce on the line. |
| `industry-hospitality` | 21:9 | 1–2 | A wide view of an elegant, empty Indian hotel restaurant before evening service, set tables, warm pendant lights and tall windows; on the right third, one or two staff (one in a plum waistcoat) shown full body and small, setting a table. |

## 7. About page: "Who we are" photo (Style A, black and white with plum accent, NO PEOPLE)

Save as `public/images/about-who.webp` (it replaces the current black-and-white building photo).

| File name | Ratio | Plum object | Scene |
|---|---|---|---|
| `about-who` | 4:5 | the glass panels of one tower | Looking up at modern glass office towers in an Indian business district on a clear day, strong geometric lines, trees at the base, one tower's glass glowing in deep plum, everything else black and white. A white card will cover the lower quarter, so keep the bottom simple. |

## 8. Industry pages (Agriculture, Food processing, Hospitality)

Save these in `public/images/industries/` with the file names below (as .webp, or send them to be converted).
Until a file is added, its spot shows an existing photo.

### Banner images (Style B, full colour, wide 16:9, 2560×1440)

These fill the whole screen behind a centred white headline, so:
- keep the **centre of the image calm** (soft, not busy) so the text reads clearly,
- zoomed-out scenes; at most 1 or 2 people, small in the frame, no close-ups,
- no text, logos or borders.

| File name | Scene |
|---|---|
| `agriculture-banner-1` | Endless green crop rows at sunrise with soft mist and a pale golden sky. |
| `agriculture-banner-2` | A field of golden wheat moving in the wind at golden hour, a lone tree on the horizon. |
| `agriculture-banner-3` | Aerial view of a patchwork of green and yellow farm plots with a winding village road. |
| `agriculture-banner-4` | A field of bright orange marigolds stretching into the distance, one farmer far away picking flowers. |
| `food-processing-banner-1` | A spotless, bright processing hall with long stainless-steel lines, viewed from one end, no people close. |
| `food-processing-banner-2` | Close view of colourful spices and grains moving along a clean conveyor belt, shallow depth of field. |
| `food-processing-banner-3` | A modern warehouse of neatly stacked sealed food cartons on tall racks, soft industrial light. |
| `food-processing-banner-4` | A clean quality-check lab with sample jars of grains and spices on a white counter, soft daylight. |
| `hospitality-banner-1` | An elegant Indian hotel lobby with marble floors, warm lights and tall plants, empty and calm. |
| `hospitality-banner-2` | A beautifully set fine-dining table with Indian dishes in brass bowls, warm candlelight, blurred restaurant behind. |
| `hospitality-banner-3` | A poolside resort terrace at dusk with soft lights and palm trees. |
| `hospitality-banner-4` | A modern open hotel kitchen at service time, gleaming steel and warm lights, chefs small in the background. |

### Capability sliders (full colour, wide 21:9, 2560×1100)

Each industry page has a full-width slider. A white text box covers the left 40%, so put the action on
the RIGHT half and keep the left side calm. Zoomed out, 1–2 people at most, small in the frame,
no close-ups, no text or logos.

| File name | Scene |
|---|---|
| `agriculture-farmers` | A wide marigold or vegetable field; on the right, a field officer and a farmer standing among the rows, talking and pointing at the crop. |
| `agriculture-lab` | A bright, modern agri testing lab with white counters, sample jars of grains and soil, and a microscope; on the right, one technician in a lab coat checking a sample. |
| `agriculture-procurement` | A large clean warehouse with neatly stacked jute sacks of grain; on the right, one person checking a sack with a clipboard. |
| `agriculture-markets` | A busy wholesale produce market (mandi) at morning with crates of fresh vegetables; on the right, a trader and a buyer agreeing a deal. |
| `food-processing-sourcing` | Trucks of fresh produce unloading at a processing plant's receiving dock at dawn; on the right, one supervisor checking crates. |
| `food-processing-quality` | A spotless quality-control area beside a packing line, with sample trays and checklists; on the right, one inspector in a white coat and hairnet. |
| `food-processing-distribution` | A modern distribution warehouse with tall racks of sealed cartons and a loading bay with a truck; on the right, one worker with a pallet jack. |
| `food-processing-markets` | A clean, premium food trade fair stall with packaged products on display; on the right, a seller showing a product to a buyer. |
| `hospitality-brand` | An inviting restaurant entrance at dusk with warm lights and an elegant facade (no readable signage); on the right, a host welcoming a couple. |
| `hospitality-consistency` | A professional hotel kitchen pass with identical plated dishes lined up under warm lights; on the right, one chef checking a plate. |
| `hospitality-supply` | A hotel storeroom with neatly organised shelves of fresh produce, grains and supplies; on the right, one staff member checking stock with a tablet. |
| `hospitality-outlets` | A city street at evening with two matching café outlets of the same design, warm light spilling out; one staff member on the right outside the door. |

### Collage images (full colour, tall 4:5, 1200×1500)

The first three images of each industry appear in the photo collage next to "How we partner".
Add to each prompt: **"Premium food and product photography, full colour, soft natural light, dark moody background, shallow depth of field, Indian setting, no text, no logos, no people."**

| File name | Scene |
|---|---|
| `agriculture-grains` | Heaps of rice, wheat and millets in rustic wooden bowls and jute sacks. |
| `agriculture-pulses` | Colourful lentils and pulses (toor, moong, masoor, chana) in brass bowls. |
| `agriculture-vegetables` | Freshly harvested vegetables in a woven basket, with water droplets. |
| `food-processing-spices` | Ground masalas (turmeric, chilli, garam masala) in neat round metal bowls, top view. |
| `food-processing-flours` | Atta, besan and rice flour in jars and on a wooden board with a scoop. |
| `food-processing-oils` | Glass bottles of mustard and groundnut oil with seeds scattered around. |
| `hospitality-hotels` | An elegant hotel room with a perfectly made bed, warm lamps and a city view. |
| `hospitality-fine-dining` | A plated Indian fine-dining dish on a dark plate, garnished, with a wine glass blurred behind. |
| `hospitality-cafes` | A cappuccino and pastry on a marble café table, warm café lights behind. |
