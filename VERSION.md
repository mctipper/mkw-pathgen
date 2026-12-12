# Versioning

Details of each version released

## v1.0.0

First 'release'. Functional and deployed.

#### v1.0.1

Fix:
Prevented Rainbow Road single-track being part of the path when VS\* mode option was selected with include single-track checked. As there were only two options 'out of' Rainbow Road, this caused a single-track Rainbow Road to occur very frequently, when the only option 'in to' Rainbow Road is Peach Staduim->Rainbow Road, adding in another 3 lap Rainbow Road immediately afterwards is duplicative (albeit 'a valid choice').

### v1.1.0

Feature:
Added randomly generated titles to generated paths. Such as 'Goomba Shoe Classic' or 'FLUDD Gauntlet'. Adjective based on the type/length of path generated.

#### v1.1.1

Feature:
Send-to-new-tab icon for generated path.

Design:

- Fonts.
- Header design.
- Path title font and fixed text scaling.

#### v1.1.2

Feature:

- New track icons, from MarioWiki.com.
- New mario terms for generated path naming.

Design:

- Minor changes to track icon rendering, sizing, etc.

#### v1.1.3

Feature:

- Added "2 laps" suffix to Koopa Troopa Beach when not Grand Prix or Knockout Rally.

Fix:

- Fixed devcontainer build ordering.

### v1.2.0

Design:

- Redesigned desktop layout into a viewport-locked two-column view with the map on the left and fixed controls above a scrollable results list on the right.
- Stacked the map above controls and results on narrower/mobile viewports while keeping map overlays aligned.

### v1.3.0

Feature:

- Allow custom traversals of any length via interactive map.

Design:

- Reduced track list font size across all modes.
