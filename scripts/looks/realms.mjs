/** What moves on the sets for Faerûn and its adventures, by set. index.mjs says how they're written. */
export const REALMS = {
  /* ---- Adventures in Faerun ---- */
  icewind: /* glsl */`
    // Snow falling on the ice of Lac Dinneshere, with cracks far down in it
    vec3 deep;
    float crack = dndTiles((spot + (side.xy * 90.0) + dndShift(9.0)) / 24.0, deep) * 24.0;
    float drift = dndCloud(vec3(spot / 26.0, side.z * 9.0)).x;
    paint = mix(#6fb4d8, #cfeefa, smoothstep(0.25, 0.75, drift));
    paint = mix(paint, #f4fdff, smoothstep(2.2, 0.0, crack) * 0.7);
    paint = mix(paint, #3f86b4, smoothstep(0.55, 0.15, crack) * 0.8);
    vec3 which;
    vec2 far = dndPlace(spot + (side.yz * 90.0) + vec2(sin(time * 0.5) * 3.0, time * 4.0), 13.0, which);
    paint = mix(paint, #ffffff, dndIcon(@snowflake-2, dndTurn(far, time * 0.3)) * step(0.35, which.z) * 0.75);
    vec2 near = dndPlace(spot + (side.xz * 90.0) + vec2(sin(time * 0.4) * 5.0, time * 7.0), 25.0, which);
    float flake = dndIcon(@snowflake-1, dndTurn(near, (which.x * 6.28) + (time * 0.4)));
    paint = mix(paint, #ffffff, flake);
    shine = #a0dcff * flake * 0.12;`,
  calimshan: /* glsl */`
    // The Calim Desert at dusk: dunes that creep along, one behind another
    float y = q.y * 26.0;
    paint = mix(#f49a3c, #5c2070, smoothstep(-6.0, 34.0, y));
    paint = mix(paint, #ffe49c, smoothstep(5.5, 4.6, length(vec2(spot.x + 13.0, y - 24.0))));
    vec3 far = #a0405c, near = #f0b454;
    for ( int i = 0; i < 5; i++ ) {
      float n = float(i), t = n / 4.0;
      float ridge = 18.0 - (n * 10.5) + (sin((spot.x * mix(0.05, 0.075, t)) + (time * mix(0.06, 0.24, t)) + (n * 2.4) + (side.x * 9.0)) * mix(3.0, 6.0, t));
      ridge += abs(sin((spot.x * 0.028) + (time * 0.10 * t) + (n * 1.7))) * 4.0;
      float under = ridge - y;
      vec3 sand = mix(far, near, t);
      sand = mix(sand * 1.35, sand * 0.62, smoothstep(0.0, 11.0, under));
      sand *= 0.93 + (0.07 * sin((under * 2.4) + (sin(spot.x * 0.2) * 1.5)));
      paint = mix(paint, sand, smoothstep(0.0, 0.6, under));
    }
    float gust = smoothstep(0.62, 0.80, dndNoise(vec3((spot.x + (time * 16.0)) / 26.0, y / 4.0, side.y * 9.0)).x);
    paint = mix(paint, #ffe0a4, gust * 0.45);`,
  moonshae: /* glsl */`
    // The Sea of Moonshae, rolling in rows of curling waves
    vec2 p = (spot + (side.xy * 70.0)) / 8.5;
    float roll = floor(p.y * 2.0);
    p.x += time * 0.16;
    p.y += sin((time * 0.8) + (p.x * 0.7)) * 0.10;
    vec2 cell;
    float far = dndScales(vec2(p.x, -p.y), cell);
    float rings = 0.5 + (0.5 * sin((far * 21.0) - (time * 1.2)));
    vec3 own = dndHash(vec3(cell.y, 3.0, 5.0));
    paint = mix(#04303c, mix(#0c7470, #18988c, own.x), smoothstep(0.2, 0.8, rings));
    float foam = smoothstep(0.86, 0.95, far);
    paint = mix(paint, #dff8ea, foam);
    float moon = pow(0.5 + (0.5 * sin((cell.x * 0.6) + (cell.y * 0.4) + (time * 0.9))), 6.0);
    paint = mix(paint, #a8f4dc, moon * (1.0 - far) * 0.8);
    shine = #70e8d0 * moon * (1.0 - far) * 0.22;`,
  dalelands: /* glsl */`
    // The Dalelands: patchwork fields over hill after hill
    float y = spot.y;
    paint = mix(#fcd0a8, #5c9cd8, smoothstep(0.0, 38.0, y));
    float cloud = dndCloud(vec3((spot.x + (time * 2.2)) / 26.0, y / 9.0, side.x * 9.0)).x;
    paint = mix(paint, #fff4ec, smoothstep(0.52, 0.72, cloud));
    float peak = 19.0 + ((dndNoise(vec3((spot.x + (side.y * 90.0)) / 11.0, 3.0, 5.0)).x - 0.5) * 17.0) - y;
    paint = mix(paint, #88acd0, smoothstep(0.0, 0.8, peak));
    for ( int i = 0; i < 4; i++ ) {
      float n = float(i), t = n / 3.0, x = spot.x + (side.y * 90.0) + (time * mix(0.3, 1.5, t));
      float hill = 13.0 - (n * 14.0) + (sin((x * mix(0.09, 0.055, t)) + (n * 2.1) + (side.z * 9.0)) * mix(3.0, 5.5, t));
      float under = hill - y, on = smoothstep(0.0, 0.7, under);
      // Fields, each ploughed its own way, with hedges between them
      vec2 plot = vec2(x + (under * 0.7), under * 1.9) / mix(11.0, 19.0, t);
      vec3 own = dndHash(vec3(floor(plot), n + 2.0));
      vec3 crop = own.x < 0.40 ? #5c9c34 : own.x < 0.66 ? #a0c040 : own.x < 0.86 ? #ecc850 : #a87c44;
      float furrow = 0.5 + (0.5 * sin(dndTurn(plot, own.y * 3.0).x * mix(20.0, 26.0, t)));
      float breeze = smoothstep(0.5, 0.8, dndNoise(vec3((x - (time * 9.0)) / 15.0, under / 9.0, n)).x);
      crop *= mix(0.80, 1.0, furrow) + (breeze * 0.20);
      vec2 hedge = 0.5 - abs(fract(plot) - 0.5);
      crop = mix(crop, #28541c, smoothstep(0.10, 0.04, min(hedge.x, hedge.y)));
      paint = mix(paint, mix(#90b8b4, crop, mix(0.45, 1.0, t)), on);
    }`,
  baldursgate: /* glsl */`
    // Baldur's Gate by night: the city climbing its hill, its lights in the harbour, and ships coming in through the fog
    float y = q.y * 30.0 + 7.0, x = spot.x + (side.x * 90.0);
    float dusk = dndCloud(vec3((spot.x + (time * 1.5)) / 34.0, y / 12.0, side.y * 9.0)).x;
    paint = mix(#c06028, #14305c, smoothstep(0.0, 26.0, y));
    paint = mix(paint, #48708c, smoothstep(0.50, 0.75, dusk) * smoothstep(4.0, 20.0, y) * 0.8);
    float lit = 0.0;
    // Below the waterline it's the same city upside down, broken up by ripples
    float water = step(y, 0.0), up = abs(y);
    float ripple = (dndNoise(vec3(x / 9.0, (y * 1.1) + (time * 1.4), 4.0)).x - 0.5) * (2.0 + (up * 0.22)) * water;
    if ( water > 0.5 ) paint = mix(#a85428, #0c2038, smoothstep(0.0, 24.0, up));
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i), size = 6.0 + (n * 1.6), at = (x + ripple + (n * 3.3)) / size, cell = floor(at);
      vec3 own = dndHash(vec3(cell, n, 21.0));
      float hill = dndNoise(vec3(cell * size / 27.0, 2.0, 7.0)).x;
      float top = (mix(25.0, 7.0, n / 2.0) * mix(0.35, 1.0, hill)) + (own.x * 5.0), in_ = abs(fract(at) - 0.5) * size;
      // Some have a pitched roof, and a few a spire
      float roof = own.y < 0.25 ? 9.0 - (in_ * 5.0) : own.y < 0.8 ? 2.6 - (in_ * 0.9) : 0.0;
      float house = smoothstep(0.0, 0.6, top + max(roof, 0.0) - up);
      vec3 wall = mix(mix(#50404c, #100c18, n / 2.0), #06141c, water * 0.45);
      paint = mix(paint, wall, house * mix(1.0, 0.85, water));
      vec2 pane = vec2((x + ripple) / 1.9, up / 2.6);
      vec3 who = dndHash(vec3(floor(pane), n + 30.0));
      vec2 hole = abs(fract(pane) - 0.5);
      float window_ = step(hole.x, 0.27) * step(hole.y, 0.27) * step(0.60, who.x) * step(up, top - 0.6) * (0.7 + (0.3 * sin((time * 1.3) + (who.y * 40.0))));
      lit = max(lit * (1.0 - house), window_ * mix(1.0, 0.6, water));
      paint = mix(paint, mix(#ffa838, #ffe090, who.z), window_ * mix(1.0, 0.65, water));
    }
    float glint = smoothstep(0.62, 0.80, dndNoise(vec3(x / 6.0, (y * 1.7) + (time * 0.9), 8.0)).x) * water;
    paint = mix(paint, #f09c48, glint * 0.45 * smoothstep(30.0, 4.0, up));
    dndUnit = 11.0;
    float berth = ((spot.x - (time * 3.4)) / 62.0) + side.y;
    vec2 hull = vec2((fract(berth) - 0.5) * 62.0, y - 6.0 - (sin((time * 1.1) + floor(berth)) * 0.6)) / 11.0;
    float boat = dndIcon(@galleon, hull);
    paint = mix(paint, #08080e, boat);
    paint = mix(paint, #ffd070, exp(-dot(hull - vec2(-0.72, -0.30), hull - vec2(-0.72, -0.30)) * 60.0));
    float fog = smoothstep(0.45, 0.85, dndCloud(vec3((spot.x - (time * 3.0)) / 26.0, y / 6.0, (time * 0.08) + 3.0)).x) * smoothstep(17.0, 2.0, up);
    paint = mix(paint, #a0a8b8, fog * 0.55);
    shine = #ff9830 * lit * (1.0 - boat) * (1.0 - (fog * 0.5)) * 0.45;`,

  /* ---- Heroes of Faerun ---- */
  spellfire: /* glsl */`
    // Raw spellfire, pouring round a burning core of silver and blue
    float core = dndCore(60.0);
    float r = length(q), a = atan(q.y, q.x);
    vec3 rough = dndCloud(vec3(q * 1.7, (time * 0.35) + (side.x * 9.0)));
    float arm = 0.5 + (0.5 * sin((a * 3.0) + (r * 5.5) - (time * 1.7) + (rough.x * 5.0)));
    float flow = smoothstep(0.45, 1.0, arm) * smoothstep(0.15, 0.7, rough.y);
    paint = mix(#041838, #0c62a8, smoothstep(0.1, 0.9, arm));
    paint = mix(paint, #54e0ff, flow);
    paint = mix(paint, #f4ffff, smoothstep(0.55, 0.95, flow));
    vec3 which;
    float mote = 1.0 - smoothstep(0.03, 0.14, dndSpeck((dndDeep(10.0) - (vec3(0.3, 0.8, 0.4) * time * 7.0)) / 13.0, which));
    paint = mix(paint, #ffffff, mote);
    shine = (#30c0ff * ((flow * 0.5) + (core * 0.35))) + (#c0f0ff * mote * 0.8);
    rim = #60e0ff;
    glow = (#28b0ff * ((flow * 0.42) + (core * 0.15))) + (#a0e8ff * mote * 0.6);`,
  harpers: /* glsl */`
    // The Harpers' harp in silver, with moonlight passing over it
    paint = mix(#0c3040, #175468, dndCloud(vec3(spot / 28.0, side.x * 9.0)).x);
    float weave = sin((spot.x + spot.y) * 0.9) * sin((spot.x - spot.y) * 0.9);
    paint *= 1.0 + (0.12 * weave);
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0) + vec2(time * 0.8, 0.0), 27.0, which);
    float badge = dndIcon(@harp, at);
    float light = exp(-pow((fract((dot(spot, vec2(0.012, 0.007))) - (time * 0.16) + side.z) - 0.5) * 7.0, 2.0));
    paint = mix(paint, mix(#7890a4, #d4e4f0, light), badge);
    shine = #c0dcf4 * badge * light * 0.22;`,
  zhentarim: /* glsl */`
    // The Black Network's serpent: diamond scales in black and gold, sliding past
    vec2 p = spot + vec2(sin((spot.y * 0.06) + (time * 0.9) + (side.x * 6.0)) * 5.0, (time * 5.0) + (side.y * 60.0));
    p = vec2(p.x + p.y, p.x - p.y) / 9.0;
    vec2 cell = floor(p), at = abs(fract(p) - 0.5);
    float edge = 0.5 - max(at.x, at.y);
    vec3 own = dndHash(vec3(cell, 4.0));
    // Bigger diamonds of gold down its back
    vec2 back = abs(fract((p + 0.5) / 4.0 - 0.5) - 0.5) * 4.0;
    float gold = step(0.62, max(floor(back.x + 0.5), floor(back.y + 0.5)) / 2.0) * step(max(back.x, back.y), 2.0);
    vec3 scale = mix(mix(#0c0a10, #2c2834, own.x), mix(#a87414, #e8bc48, own.x), gold);
    float slide = pow(0.5 + (0.5 * sin((cell.x * 0.5) - (cell.y * 0.35) + (time * 1.4))), 8.0);
    paint = mix(#040306, scale * (0.7 + (edge * 1.2)), smoothstep(0.02, 0.10, edge));
    paint = mix(paint, mix(#6c6484, #fff0b0, gold), slide * smoothstep(0.10, 0.35, edge) * 0.7);
    shine = mix(#403c60, #ffc850, gold) * slide * edge * 0.35;`,
  emeraldenclave: /* glsl */`
    // The Emerald Enclave: green enamel stags in gold, and the wild growing back over everything
    vec2 p = spot + (side.xy * 90.0);
    vec3 moss = dndCloud(vec3(p / 17.0, 2.0));
    paint = mix(#04281c, #0c6c40, smoothstep(0.2, 0.8, moss.x));
    vec3 which;
    vec2 at = dndPlace(p, 34.0, which);
    float r = length(at), breath = 0.5 + (0.5 * sin((time * 0.9) + (which.x * 20.0)));
    float glaze = pow(max(0.0, 1.0 - length(at - vec2(-0.35, 0.40))), 2.0);
    float disc = smoothstep(1.00, 0.94, r), ring = dndLine((r - 1.00) * dndUnit, 0.85);
    // Stems that grow round the badges, putting out leaves on both sides as they go
    float grown = 0.0, leaves = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), size = 19.0 + (n * 6.0);
      vec2 way = dndTurn(p, 0.6 + (n * 1.7));
      float lane = floor(way.y / size), off = way.y - ((lane + 0.5) * size);
      vec3 own = dndHash(vec3(lane, n, 14.0));
      float along = way.x + (own.x * 60.0);
      off -= sin((along * 0.16) + (sin(time * 0.5 + own.y * 9.0) * 0.25)) * size * 0.26;
      float tip = fract((time * 0.035) + own.y) * 1.5, here = smoothstep(tip, tip - 0.12, fract(along / 190.0));
      grown = max(grown, dndLine(off, 0.9) * here);
      float beat = along / 7.0, odd = mod(floor(beat), 2.0) < 0.5 ? 1.0 : -1.0;
      vec2 leaf = dndTurn(vec2((fract(beat) - 0.5) * 7.0, (off * odd) - 3.0), -0.7);
      leaves = max(leaves, smoothstep(0.15, -0.15, (abs(leaf.y) - (1.5 * (1.0 - pow(leaf.x / 3.1, 2.0))))) * step(abs(leaf.x), 3.1) * here);
    }
    paint = mix(paint, #7c5c24, grown);
    paint = mix(paint, mix(#38b048, #b0e858, moss.y), leaves);
    paint = mix(paint, mix(#064c34, #18a868, clamp((breath * 0.4) + glaze + (at.y * 0.25), 0.0, 1.0)), disc);
    float stag = dndIcon(@stag-head, at * 1.22);
    vec3 gold = mix(#9c6c1c, #ffe898, clamp(0.45 + (at.y * 0.5) + (glaze * 0.4), 0.0, 1.0));
    paint = mix(paint, gold, max(ring, stag));
    paint = mix(paint, #ffffff, glaze * disc * (1.0 - stag) * 0.30);
    shine = (#20d880 * disc * (1.0 - stag) * breath * 0.12) + (#ffd060 * stag * breath * 0.12);`,
  lordsalliance: /* glsl */`
    // The Lords' Alliance: the cities' coats of arms, on red cloth that stirs in the wind
    vec2 p = spot + (side.xy * 90.0);
    float wave = sin((p.x * 0.10) + (p.y * 0.035) - (time * 1.5)) + (0.5 * sin((p.x * 0.047) - (time * 0.9)));
    p.y += wave * 1.4;
    paint = mix(#600c18, #c42830, clamp(0.5 + (wave * 0.35), 0.0, 1.0));
    vec2 lattice = abs(fract(vec2(p.x + p.y, p.x - p.y) / 11.0) - 0.5) * 11.0;
    paint = mix(paint, #e8a840, dndLine(5.5 - max(lattice.x, lattice.y), 0.28) * 0.45);
    vec3 which;
    vec2 at = dndPlace(p, 29.0, which) / 1.12;
    // A heater shield: straight sides that curve in to a point
    float half_ = at.y > 0.05 ? 0.80 : 0.80 * sqrt(max(1.0 - pow((0.05 - at.y) / 1.02, 2.0), 0.0));
    float in_ = min(half_ - abs(at.x), 0.90 - at.y) * dndUnit;
    float shield = smoothstep(-0.3, 0.3, in_), field = smoothstep(1.0, 1.5, in_);
    float id = floor(which.z * 5.99);
    vec3 one = id < 1.0 ? #1c50b0 : id < 2.0 ? #18808c : id < 3.0 ? #f0e4c8 : id < 4.0 ? #202038 : id < 5.0 ? #2c7c40 : #f0a838;
    vec3 two = id < 1.0 ? #0c2c78 : id < 2.0 ? #106070 : id < 3.0 ? #a82c30 : id < 4.0 ? #3c3c60 : id < 5.0 ? #f0e4c8 : #c85018;
    // Each field is parted its own way: down, across, slanting or quartered
    float part = id < 1.0 ? step(0.0, at.x) : id < 2.0 ? step(at.y, -0.25) : id < 3.0 ? step(0.0, at.x * at.y) : id < 4.0 ? step(abs(at.x), 0.36) : id < 5.0 ? step(0.0, at.x + at.y) : step(at.y, 0.0);
    float charge = id < 1.0 ? @moon : id < 2.0 ? @galleon : id < 3.0 ? @horse-head : id < 4.0 ? @castle : id < 5.0 ? @lion : @sun;
    dndUnit *= 0.66;
    float arms = dndIcon(charge, (at - vec2(0.0, 0.05)) / 0.66);
    vec3 metal = id < 3.0 && id >= 2.0 ? #281814 : id < 5.0 && id >= 4.0 ? #14301c : id >= 5.0 ? #781c10 : #fff0c0;
    float gleam = exp(-pow((fract((dot(p, vec2(0.010, 0.006))) - (time * 0.17)) - 0.5) * 8.0, 2.0));
    paint *= mix(0.55, 1.0, smoothstep(-3.0, 0.0, abs(in_ + 1.5) - 1.5));
    paint = mix(paint, mix(#a87820, #ffe8a0, clamp(0.5 + (at.y * 0.4) + (gleam * 0.5), 0.0, 1.0)), shield);
    paint = mix(paint, mix(one, two, part) * (1.0 + (wave * 0.10)), field);
    paint = mix(paint, metal, arms * field);
    paint = mix(paint, #ffffff, gleam * shield * 0.28);
    shine = #ffd890 * gleam * shield * 0.12;`,
  gauntlet: /* glsl */`
    // The Order of the Gauntlet: one shirt of bright mail that goes right round the die, as a holy light passes over
    vec3 pole = vec3(0.36, 0.80, 0.48), ahead = normalize(cross(pole, vec3(1.0, 0.0, 0.0))), v = normalize(dndSpot);
    float light = exp(-pow((fract((dot(dndSpot, vec3(0.004, 0.006, 0.003))) - (time * 0.15)) - 0.5) * 6.0, 2.0));
    // It's laid out like a sailor's map of the world, which keeps the rings round. They'd get too small towards its ends, so there
    // are half as many each time they've halved. A d2 is flat, so it doesn't need that
    float high = clamp(dot(v, pole), -0.999, 0.999), many = 72.0 * exp2(floor(log2(sqrt(1.0 - (high * high)))) + 1.0);
    vec2 mesh = vec2(atan(dot(v, cross(pole, ahead)), dot(v, ahead)), 0.5 * log((1.0 + high) / (1.0 - high))) * many / 6.2832;
    if ( dndReach > 80.0 ) mesh = spot / 6.4;
    // Rows of linked rings, each over the one before
    float link = 0.0, shade = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      vec2 cell = fract(mesh + (float(i) * 0.5)) - 0.5;
      float off = abs(length(cell) - 0.40), ring = smoothstep(0.13, 0.07, off);
      shade = mix(shade, 0.55 + (cell.y * 0.7) - (cell.x * 0.35), ring);
      link = max(link, ring);
    }
    paint = mix(#28303a, mix(#5c6874, #ccd8e0, clamp(shade + (light * 0.35), 0.0, 1.0)), link);
    // Their badge, wherever there's room beside the number: above it, in a corner, or in the middle of a d4
    vec3 where = vec3(0.0, 1.10, 0.38);
    if ( dndReach > 80.0 ) where = vec3(-0.68, 0.0, 0.22);
    else if ( dndReach > 55.0 ) where = vec3(0.0, 0.0, 0.40);
    else if ( dndReach > 50.0 ) where = vec3(-0.66, 0.66, 0.28);
    else if ( dndReach > 43.0 ) where = vec3(0.0, 0.88, 0.27);
    vec2 at = (q - where.xy) / where.z;
    dndUnit = where.z * dndReach;
    float r = length(at), disc = smoothstep(1.02, 0.98, r);
    paint = mix(paint, #0c1018, smoothstep(1.30, 1.10, r) * 0.6);
    paint = mix(paint, mix(#163c70, #3474b8, clamp(0.5 + (at.y * 0.35) + (light * 0.35), 0.0, 1.0)), disc);
    paint = mix(paint, mix(#a8783c, #ffe8b0, clamp(0.5 + (at.y * 0.5) + (light * 0.4), 0.0, 1.0)), dndLine((r - 1.01) * dndUnit, 0.7));
    dndUnit *= 0.80;
    float fist = dndIcon(@mailed-fist, dndTurn(at, -0.42) / 0.80);
    paint = mix(paint, mix(#c08c38, #f0cc80, light), fist);
    shine = (#fff0c0 * light * link * (1.0 - disc) * 0.10) + (#ffe0a0 * fist * light * 0.22);`,
  purpledragon: /* glsl */`
    // Cormyr's Purple Dragons: one beast cut from amethyst on each side, on a knight's plain steel
    float brushed = dndNoise(vec3(spot.x / 1.6, (spot.y / 30.0) + (side.x * 90.0), 3.0)).x;
    float light = 0.5 + (0.5 * sin((dot(dndSpot, vec3(0.022, 0.030, 0.017))) - (time * 0.7)));
    paint = mix(#4a5264, #98a4b8, clamp((brushed * 0.25) + (pow(light, 3.0) * 0.6), 0.0, 1.0));
    // It's wherever there's room beside the number: above it, in a corner, or in the middle of a d4
    vec3 where = vec3(0.0, 1.16, 0.45);
    if ( dndReach > 80.0 ) where = vec3(-0.68, 0.0, 0.23);
    else if ( dndReach > 55.0 ) where = vec3(0.0, 0.0, 0.42);
    else if ( dndReach > 50.0 ) where = vec3(-0.66, 0.66, 0.30);
    else if ( dndReach > 43.0 ) where = vec3(0.0, 0.90, 0.30);
    vec2 beast = (q - where.xy) / where.z;
    dndUnit = where.z * dndReach;
    float back = dndIcon(@wyvern, beast * 0.90), dragon = dndIcon(@wyvern, beast);
    // Light slides across the gem
    float glint = pow(0.5 + (0.5 * sin((time * 1.2) + (side.x * 30.0) - ((beast.x + beast.y) * 1.2))), 5.0);
    vec3 gem = mix(mix(#8420b0, #c860f0, clamp(0.5 + (beast.y * 0.5), 0.0, 1.0)), #ffd8ff, glint * 0.5);
    paint = mix(paint, #1c0c28, back);
    paint = mix(paint, gem, dragon);
    shine = #c050f0 * dragon * (0.10 + (glint * 0.30));`,
  dragoncult: /* glsl */`
    // The Cult of the Dragon: a dead dragon's wing, stretched over black bone, with the fire that raised it behind
    vec2 from = vec2((side.x - 0.5) * 40.0, 62.0);
    vec2 off = spot - from;
    float sway = sin((time * 0.8) + (side.y * 6.0)) * 0.05, a = atan(off.x, -off.y) + (sway * length(off) / 60.0), r = length(off);
    float ray = (a / 0.42) + side.z, finger = floor(ray + 0.5), away = abs(ray - finger) * 0.42 * r;
    vec3 fire = dndCloud(vec3(spot.x / 19.0, (spot.y / 26.0) - (time * 0.35), (time * 0.15) + (side.x * 9.0)));
    float heat = smoothstep(0.25, 0.80, fire.x), pulse = 0.75 + (0.25 * sin((time * 1.5) + (r * 0.05)));
    // The skin hangs in folds between the bones
    float fold = 0.5 + (0.5 * cos((ray - finger) * 6.2832)), pleat = 0.5 + (0.5 * sin((ray * 31.0) + (fire.y * 3.0)));
    paint = mix(#8c2c08, #f0901c, clamp((heat * 0.75) + (fold * 0.10) + (pleat * 0.12), 0.0, 1.0));
    paint = mix(paint, #ffe470, smoothstep(0.55, 1.0, heat) * 0.75 * pulse);
    // Veins that branch off the bones
    vec3 warp = dndNoise(vec3(spot / 8.0, side.y * 9.0));
    float vein = smoothstep(0.045, 0.01, abs(fract((r / 13.0) - (abs(ray - finger) * 1.1) + ((warp.x - 0.5) * 0.9)) - 0.5)) * smoothstep(0.0, 5.0, away);
    paint = mix(paint, #6c1c08, vein * 0.65);
    // And its skull, that looks out when the fire's high
    vec3 which;
    vec2 at = dndPlace(spot + (side.yz * 90.0), 43.0, which);
    float look = smoothstep(0.35, 0.75, 0.5 + (0.5 * sin((time * 0.55) + (which.x * 20.0))));
    float skull = dndIcon(@spiked-dragon-head, at) * look;
    paint = mix(paint, #2c0c08, skull * 0.82);
    float bone = dndLine(away, 1.5), lit = dndLine(away - 0.5, 0.35);
    paint = mix(paint, #181014, bone);
    paint = mix(paint, #6c5c58, lit * 0.8);
    float open = heat * heat * pulse * (1.0 - bone) * (1.0 - (skull * 0.9));
    shine = #ff8418 * open * 0.32;
    glow = #ff7810 * open * 0.36;`,

  /* ---- Arcana Unleashed ---- */
  spellduel: /* glsl */`
    // Two spells meeting head on, and sparks where neither gives way
    vec2 at = dndTurn(spot, side.x * 6.28);
    float push = (sin(time * 0.9) * 7.0) + (sin((time * 2.3) + (side.y * 6.0)) * 3.0);
    float left = smoothstep(2.0, -2.0, at.x - push);
    vec3 rough = dndNoise(vec3((at.x + (time * mix(-34.0, 34.0, left))) / 15.0, at.y / 6.0, time * 0.7));
    float beam = smoothstep(0.32, 0.78, rough.x);
    vec3 tone = mix(#20c4ff, #ff3cc0, left);
    paint = mix(mix(#0c2c60, #500c54, left), tone, beam * 0.85);
    paint = mix(paint, #ffffff, smoothstep(0.72, 0.92, rough.x) * 0.8);
    float jag = (dndNoise(vec3(at.y / 5.0, time * 3.0, 2.0)).x - 0.5) * 9.0;
    float clash = exp(-abs(at.x - push - jag) / 2.6);
    paint = mix(paint, #fffbe0, clash);
    shine = (tone * beam * 0.35) + (#ffe8b0 * clash * 0.8);
    rim = tone;
    glow = (tone * beam * 0.30) + (#ffd8a0 * clash * 0.7);`,
  familiars: /* glsl */`
    // Every wizard's best friend, padding, hopping and fluttering by
    vec3 mist = dndCloud(vec3(spot / 30.0, (time * 0.10) + (side.x * 9.0)));
    paint = mix(#54389c, #c08ae0, smoothstep(0.2, 0.8, mist.x));
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0) - vec2(time * 3.4, 0.0), 27.0, which);
    float id = which.z < 0.27 ? @cat : which.z < 0.50 ? @owl : which.z < 0.75 ? @frog : @raven;
    at.y -= abs(sin((time * 2.2) + (which.x * 9.0))) * (id == @frog ? 0.34 : 0.08);
    float pet = dndIcon(id, at);
    paint = mix(paint, #1c0f3c, pet);
    vec3 own;
    float mote = 1.0 - smoothstep(0.04, 0.16, dndSpeck((dndSpot + (vec3(0.6, 0.3, 0.5) * time * 2.0)) / 11.0, own));
    mote *= step(0.4, own.x) * (0.5 + (0.5 * sin((time * 2.4) + (own.z * 40.0)))) * (1.0 - pet);
    paint = mix(paint, #fff4c8, mote);
    shine = #ffe8a0 * mote * 0.5;`,
  endlesscity: /* glsl */`
    // The impossible city of its cover: steps that are also ceilings, as the light goes round
    vec2 cell, p = (spot + (side.xy * 120.0) + vec2(0.0, time * 1.3)) / 27.0;
    dndHexes(p, cell);
    vec2 middle = cell.x > 40.0 ? ((cell - 57.0 + 0.5) * vec2(1.0, 1.7320508)) : (cell * vec2(1.0, 1.7320508));
    vec2 at = p - middle;
    float a = atan(at.x, at.y) + 3.14159;
    float face = floor(a / 2.0944);
    vec2 along = dndTurn(at, (face * 2.0944) + 1.0472);
    // Which wall is lit goes round and round
    float sun = 0.5 + (0.5 * cos((face * 2.0944) - (time * 0.45)));
    vec3 stone = mix(#3c2c6c, #fcd0d8, sun);
    // One wall in three is a flight of steps
    float stair = mod(floor((along.y + 1.0) * 14.0), 2.0);
    stone *= face == 1.0 ? 0.72 + (0.34 * stair) : 1.0;
    vec3 own = dndHash(vec3(cell, face));
    float window = step(max(abs(along.x) * 1.4, abs(along.y - (along.y > 0.0 ? 0.30 : -0.30))), 0.075) * step(0.35, own.x) * (face == 1.0 ? 0.0 : 1.0);
    float lit = window * (0.7 + (0.3 * sin((time * 2.0) + (own.y * 40.0))));
    paint = mix(stone, #ffd070, window);
    float wedge = min(min(abs(sin(a * 1.5)) * length(at), dndHexes(p, cell)), 1.0);
    paint = mix(#2c1c50, paint, smoothstep(0.0, 0.035, wedge) * 0.7 + 0.3);
    shine = #ffb040 * lit * 0.6;`,

  /* ---- Arcana Unleashed: Deadfall ---- */
  redwizards: /* glsl */`
    // Thayan silk, woven with lilies and the marks of its zulkirs, which light up as they're spoken
    vec2 p = spot + (side.xy * 60.0) + vec2(0.0, sin((spot.x * 0.05) + (time * 0.6)) * 2.0);
    float fold = sin((spot.x * 0.11) + (sin((spot.y * 0.05) + (time * 0.5)) * 1.4) + (side.z * 6.0));
    paint = mix(#5c0410, #c41828, smoothstep(-1.0, 1.0, fold));
    vec3 which;
    vec2 at = dndPlace(p, 19.0, which);
    float woven = dndIcon(which.z < 0.62 ? @fleur-de-lys : @heptagram, at);
    float word = step(0.62, which.z) * pow(0.5 + (0.5 * sin((time * 0.9) + (which.x * 40.0))), 4.0);
    paint = mix(paint, mix(#7c0814, #f0a83c, 0.25 + (0.35 * smoothstep(0.0, 1.0, fold))), woven * 0.75);
    paint = mix(paint, #ffd878, woven * word);
    shine = #ff9030 * woven * word * 0.6;`,
  dreadlegion: /* glsl */`
    // Szass Tam's army in its ranks, waking as his order passes along them
    vec2 p = spot + (side.xy * 60.0) + vec2(0.0, time * 1.4);
    float rank = floor(p.y / 17.0);
    p.x += mod(rank, 2.0) * 8.5;
    vec2 cell = floor(p / 17.0), at = (fract(p / 17.0) - 0.5) * 2.1;
    dndUnit = 8.1;
    float skull = dndIcon(@death-skull, at);
    vec3 own = dndHash(vec3(cell, 6.0));
    paint = mix(#0a1014, #1c2c30, dndNoise(vec3(p / 14.0, 2.0)).x);
    vec3 bone = mix(#6c7468, #c8c8b0, (own.x * 0.4) + (at.y * 0.3) + 0.4);
    paint = mix(paint, bone, skull);
    // His order goes round the whole die, so it runs on from each side to the next
    vec3 axis = vec3(0.36, 0.80, 0.48), along = normalize(cross(axis, vec3(1.0, 0.0, 0.0)));
    float around = atan(dot(dndSpot, cross(axis, along)), dot(dndSpot, along));
    float order = pow(0.5 + (0.5 * sin((around * 2.0) + (dot(dndSpot, axis) * 0.025) - (time * 1.5))), 3.0);
    vec2 eye = vec2(abs(at.x) - 0.36, at.y - 0.02);
    float fire = exp(-dot(eye, eye) * 16.0) * order;
    paint = mix(paint, #7cf4ff, clamp(fire * 1.5, 0.0, 1.0));
    shine = #28d0f0 * fire * 1.1;
    glow = #28d0f0 * fire * 0.7;`,
  raisedead: /* glsl */`
    // Hands clawing their way up out of the green light of a mass grave
    float low = smoothstep(1.5, -1.3, q.y);
    vec3 fog = dndCloud(vec3((spot / 22.0) - vec2(0.0, time * 0.22), (time * 0.12) + (side.x * 9.0)));
    float light = low * mix(0.45, 1.2, fog.x);
    paint = mix(#020c06, #0c8c30, smoothstep(0.05, 0.75, light));
    paint = mix(paint, #a8ff78, smoothstep(0.60, 1.05, light));
    float hands = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), size = 22.0 - (n * 6.0);
      float column = floor((spot.x + (side.y * 60.0)) / size + (n * 0.5));
      vec3 own = dndHash(vec3(column, n, side.z * 20.0));
      float reach = sin((time * mix(0.35, 0.7, own.x)) + (own.y * 6.28));
      vec2 at = vec2(fract(((spot.x + (side.y * 60.0)) / size) + (n * 0.5)) - 0.5, (spot.y - (reach * 11.0) + 14.0 - (n * 30.0 * own.z)) / size) * 2.3;
      dndUnit = size / 2.3;
      float arm = step(abs(at.x + 0.02), 0.20) * step(at.y, -0.8);
      hands = max(hands, max(dndIcon(@skeletal-hand, dndTurn(at, sin((time * 1.3) + (own.z * 9.0)) * 0.16)), arm));
    }
    paint = mix(paint, mix(#04180a, #28502c, smoothstep(-0.5, 1.5, q.y)), hands * 0.92);
    shine = #28e048 * light * light * (1.0 - hands) * 0.45;
    rim = #48e860;
    glow = #28e048 * light * light * (1.0 - hands) * 0.35;`,

  /* ---- Phandelver and Below ---- */
  obelisk: /* glsl */`
    // The Shattered Obelisk: Netherese glyphs carved in black stone. They stay put, and the light inside climbs through them
    // It's teal at the top and lime at the foot
    vec3 magic = mix(#a4e828, #20d8b8, smoothstep(-0.9, 1.2, q.y));
    vec3 stone = dndNoise(dndSpot / 13.0);
    paint = mix(#050807, #1c2623, stone.x);
    float wide = 11.0, column = floor((spot.x / wide) + 0.5), x = spot.x - (column * wide);
    vec3 lane = dndHash(vec3(column, side.xy * 20.0));
    float row = (spot.y / wide) + (lane.x * 4.0);
    vec2 at = vec2(x, (fract(row) - 0.5) * wide);
    vec3 own = dndHash(vec3(column, floor(row), side.z * 20.0));
    // Each glyph is one of three: a pointed frame, a diamond, or a few straight strokes. Grooves run between the columns
    float frame = dndLine(abs(at.x) - 3.1, 0.40) * step(abs(at.y + 1.2), 3.0);
    frame = max(frame, dndLine((abs(at.x) * 0.8) + at.y - 4.2, 0.45) * step(abs(at.x), 3.4));
    frame = max(frame, dndLine(at.x, 0.40) * step(abs(at.y + 1.6), 1.9));
    float gem = abs(at.x) + (abs(at.y) * 0.8);
    float diamond = max(dndLine(gem - 3.6, 0.55), dndLine(gem - 1.3, 0.55));
    float stroke = dndLine(at.x - ((own.y - 0.5) * 4.0), 0.42) * step(abs(at.y), 4.0);
    stroke = max(stroke, dndLine(at.y - 2.2, 0.42) * step(abs(at.x), 3.3));
    stroke = max(stroke, dndLine((at.x * (own.y > 0.5 ? 1.0 : -1.0)) - at.y - 1.0, 0.55) * step(max(abs(at.x), abs(at.y)), 3.4));
    float glyph = own.x < 0.34 ? frame : own.x < 0.62 ? diamond : stroke;
    glyph = max(glyph, dndLine(abs(x) - (wide * 0.5), 0.38) * 0.7);
    // The light goes up in a point, like the obelisk's tip
    float climb = (spot.y + (abs(spot.x) * 0.55)) / 46.0;
    float lit = pow(0.5 + (0.5 * sin((climb * 6.28) - (time * 0.9) + (lane.y * 0.8))), 2.5);
    paint = mix(paint, mix(magic * 0.20, mix(magic, #ffffff, 0.20), lit), glyph * mix(0.75, 1.0, lit));
    paint += magic * lit * 0.05;
    shine = magic * glyph * lit * 0.85;
    rim = #30d090;
    glow = magic * glyph * lit * 0.75;`,
  farrealm: /* glsl */`
    // The Far Realm, where shapes and colours won't stay put
    vec3 bend = dndCloud(vec3(spot / 32.0, (time * 0.16) + (side.x * 9.0)));
    float band = (bend.x * 11.0) + (bend.y * 3.0) - (time * 0.45);
    float which = mod(floor(band), 5.0), edge = min(fract(band), 1.0 - fract(band));
    paint = which < 1.0 ? #ff4c9c : which < 2.0 ? #38185c : which < 3.0 ? #18b8b0 : which < 4.0 ? #f0d848 : #7830c0;
    paint *= mix(0.70, 1.12, fract(band));
    paint = mix(#160828, paint, smoothstep(0.02, 0.16, edge));
    // Suckers along it
    vec2 cell = floor(spot / 6.0);
    float pit = length(fract(spot / 6.0) - 0.5);
    float dot_ = smoothstep(0.30, 0.22, pit) * smoothstep(0.10, 0.16, pit) * step(2.5, which) * step(which, 3.5);
    paint = mix(paint, #7c5c10, dot_ * 0.7);
    shine = paint * smoothstep(0.3, 0.5, edge) * 0.10;`,
  waveecho: /* glsl */`
    // Wave Echo Cave: the sea's boom, seen as rings that spread from the number and on across the other sides, waking the crystals
    float rock = dndCloud(vec3((spot + (side.xy * 60.0)) / 13.0, 2.0)).x;
    paint = mix(#06181e, #16485a, rock);
    // How far this is round the die from its top
    float away = acos(clamp(dot(normalize(dndSpot), normalize(dndEye)), -1.0, 1.0)) * 85.0, rings = 0.0;
    if ( dndReach > 80.0 ) away = length(spot);
    for ( int i = 0; i < 2; i++ ) {
      float since = fract((time * 0.22) + (float(i) * 0.5)), far = away - (since * 170.0);
      rings += (exp(-abs(far) / 2.4) + (0.5 * exp(-abs(far + 10.0) / 2.0)) + (0.25 * exp(-abs(far + 19.0) / 1.6))) * (1.0 - since);
    }
    vec3 which;
    vec2 at = dndPlace(spot + (side.yz * 90.0), 24.0, which);
    float gem = dndIcon(@crystal-cluster, dndTurn(at, which.x * 6.28) * 1.25) * step(0.74, which.z);
    vec3 tone = mix(#38f0c8, #80b0ff, which.y);
    paint = mix(paint, #48c8d8, clamp(rings, 0.0, 1.0) * 0.70);
    paint = mix(paint, tone * mix(0.35, 1.1, clamp(rings * 1.5, 0.0, 1.0)), gem);
    shine = (#30b8d0 * rings * 0.22) + (tone * gem * min(rings, 1.0) * 0.7);`,

  /* ---- Tomb of Annihilation ---- */
  chult: /* glsl */`
    // The jungles of Chult, and something big moving behind the leaves
    float sun = dndCloud(vec3(spot / 28.0, (time * 0.10) + (side.x * 9.0))).x;
    paint = mix(#1c5010, #e8d858, smoothstep(0.30, 0.80, sun));
    float walk = (fract((time * 0.045) + side.y) - 0.5) * 210.0;
    dndUnit = 26.0;
    paint = mix(paint, #4c2c10, dndIcon(@dinosaur-rex, (spot - vec2(walk, abs(sin(time * 1.6)) * 2.5)) / 26.0));
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i);
      vec3 which;
      vec2 at = dndPlace(spot + (side.yz * 90.0) + (n * vec2(19.0, 11.0)), 25.0 + (n * 6.0), which);
      at = dndTurn(at, (which.x * 6.28) + (sin((time * mix(0.6, 1.0, which.y)) + (which.z * 9.0)) * 0.14));
      float leaf = dndIcon(@monstera-leaf, at) * step(0.28, which.z);
      vec3 green = mix(mix(#0c4820, #1c7c30, which.x), mix(#3c9c28, #94cc30, which.x), n / 2.0);
      paint = mix(paint, green * mix(0.75, 1.15, 0.5 + (at.y * 0.5)), leaf);
    }`,
  deathcurse: /* glsl */`
    // The Death Curse: souls dragged round and down into the Soulmonger
    float r = length(q), a = atan(q.y, q.x);
    float turn = a + (2.2 / (r + 0.35)) + (time * 0.45);
    float wisp = dndCloud(vec3(cos(turn) * 2.2, sin(turn) * 2.2, (r * 2.2) + (time * 0.55) + (side.x * 9.0))).x;
    paint = mix(#0c0418, #3c1c68, smoothstep(0.2, 0.8, wisp));
    float streak = smoothstep(0.55, 0.80, wisp);
    paint = mix(paint, #48b890, streak * 0.7);
    float light = streak * 0.35;
    for ( int i = 0; i < 6; i++ ) {
      float n = float(i), life = fract((n / 6.0) + (time * 0.10) + side.y);
      float away = mix(2.0, 0.5, life), angle = (n * 2.4) + (life * 5.0) + (side.z * 6.0);
      vec2 way = vec2(cos(angle), sin(angle));
      dndUnit = mix(11.0, 5.0, life);
      vec2 at = dndTurn(spot - (way * away * dndReach), -angle - 0.6) / dndUnit;
      float soul = dndIcon(@ghost, at) * smoothstep(0.0, 0.15, life) * smoothstep(1.0, 0.75, life);
      paint = mix(paint, #d8ffe8, soul);
      light = max(light, soul);
    }
    shine = #58f0b0 * light * 0.5;
    rim = #6048d0;
    glow = #48e0a0 * light * 0.45;`,
  ninegods: /* glsl */`
    // Omu's carved stone, with gold in the grooves and blocks that slide when nobody's looking
    vec2 p = spot + (side.xy * 60.0);
    vec2 cell = floor(p / 18.0);
    vec3 own = dndHash(vec3(cell, 5.0));
    float turn = floor((time * 0.16) + own.x), since = fract((time * 0.16) + own.x);
    float quarter = (turn + smoothstep(0.0, 0.10, since) + floor(own.y * 4.0)) * 1.5708;
    vec2 at = dndTurn(fract(p / 18.0) - 0.5, quarter) * 9.0;
    // A square spiral, as a stepped fret
    vec2 b = abs(at);
    float ring = max(b.x, b.y);
    float groove = smoothstep(0.55, 0.35, abs(fract((ring / 1.5) + 0.25) - 0.5) * 1.5);
    float gap = step(at.y, 0.0) * step(abs(at.x - (floor(ring / 1.5) * 1.5) + 0.75), 0.75);
    groove *= 1.0 - gap;
    float worn = dndCloud(vec3(p / 6.0, 3.0)).x;
    paint = mix(#6c7058, #b4b088, worn) * mix(0.85, 1.1, own.z);
    paint = mix(paint, #3c4c28, smoothstep(0.55, 0.75, dndCloud(vec3(p / 15.0, 8.0)).x) * 0.6);
    float light = pow(0.5 + (0.5 * sin((dot(spot, vec2(0.05, 0.04))) - (time * 1.1) + (side.z * 6.0))), 6.0);
    paint = mix(paint, mix(#3c2c10, #ffd458, 0.25 + (light * 0.75)), groove);
    vec2 border = min(fract(p / 18.0), 1.0 - fract(p / 18.0)) * 18.0;
    paint = mix(#1c1c14, paint, smoothstep(0.2, 0.8, min(border.x, border.y)));
    shine = #ffb830 * groove * light * 0.4;`,

  /* ---- Acquisitions Incorporated ---- */
  acqinc: /* glsl */`
    // Acquisitions Incorporated: the fine gold engraving of a banknote, weaving round each number
    vec3 deep = dndCloud((dndDeep(16.0) / 34.0) + (vec3(0.2, -0.3, 0.2) * time * 0.12));
    paint = mix(#04281c, #16704c, smoothstep(0.2, 0.8, deep.x));
    float r = length(q), a = atan(q.y, q.x), gold = 0.0;
    float gleam = exp(-pow((fract((dot(spot, vec2(0.006, 0.010))) - (time * 0.14) + side.z) - 0.5) * 6.0, 2.0));
    // Three bands, each of four strands that wave in and out. Every other band turns the other way
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i), waves = 10.0 + (n * 4.0), middle = 0.88 + (n * 0.46), high = 0.17 + (n * 0.03);
      float turn = (a * waves) + (time * (i == 1 ? -0.35 : 0.35));
      for ( int j = 0; j < 4; j++ ) {
        float at = turn + (float(j) * 1.5708), slope = high * waves * cos(at) / max(r, 0.2);
        float away = (r - middle - (high * sin(at))) / sqrt(1.0 + (slope * slope));
        gold = max(gold, dndLine(away * dndReach, 0.34));
      }
      gold = max(gold, dndLine((r - middle - 0.23) * dndReach, 0.40));
    }
    paint = mix(paint, mix(#b88428, #ffeaa0, clamp(0.25 + (gleam * 0.75), 0.0, 1.0)), gold * 0.9);
    shine = #ffc840 * gold * (0.04 + (gleam * 0.22));`,
  orrery: /* glsl */`
    // The Orrery of the Wanderer: gold rings and gears, each at its own speed, with jewels for planets
    vec3 dark = dndCloud(vec3((spot + (side.xy * 60.0)) / 22.0, time * 0.05));
    paint = mix(#0c0818, #3c2050, dark.x);
    vec3 spark = vec3(0.0);
    float r = length(spot), a = atan(spot.y, spot.x), unit = dndReach / 30.0;
    for ( int i = 0; i < 5; i++ ) {
      float n = float(i), way = mod(n, 2.0) < 0.5 ? 1.0 : -1.0;
      float big = (15.0 + (n * 10.5)) * unit, turn = a - (way * time * mix(0.42, 0.14, n / 4.0)) - (side.x * 20.0) - n;
      float wide = (n == 1.0 || n == 3.0 ? 2.6 : 1.1) * unit, off = r - big;
      // The wide rings have teeth outside, and marks cut into them
      float count = floor(big * 1.1), teeth = n == 1.0 || n == 3.0 ? smoothstep(-0.3, 0.3, sin(turn * count)) * 1.5 * unit : 0.0;
      float ring = dndLine(off - (teeth * 0.5), wide + (teeth * 0.5));
      float lit = 0.5 + (0.5 * sin((a * 2.0) + 0.9 + (time * 0.2)));
      vec3 gold = mix(#80500c, #ffe48c, clamp((lit * 0.75) + ((off / wide) * 0.2), 0.0, 1.0));
      paint = mix(paint, #08040c, smoothstep(wide + (3.5 * unit), wide, abs(off + 0.8)) * 0.5);
      paint = mix(paint, gold, ring);
      if ( wide > (2.0 * unit) ) {
        vec2 mark = vec2((fract(turn / 6.2832 * floor(count * 0.6)) - 0.5) * big * 6.2832 / floor(count * 0.6), off);
        vec3 own = dndHash(vec3(floor(turn / 6.2832 * floor(count * 0.6)), n, 5.0));
        float cut = max(dndLine(mark.x + ((own.x - 0.5) * 1.2), 0.32), dndLine(mark.y - ((own.y - 0.5) * 2.0), 0.32) * step(abs(mark.x), 1.2));
        paint = mix(paint, #5c3008, cut * step(abs(off), wide * 0.62) * 0.85);
      }
      // One jewel on each, and one opposite on the outer ones
      float half_ = n > 1.5 ? 3.1416 : 6.2832, near = (fract((turn / half_) + 0.5) - 0.5) * half_ * big;
      vec2 gem = vec2(near, off) / ((2.6 + (n * 0.35)) * unit);
      float ball = smoothstep(1.06, 0.94, length(gem));
      vec3 tone = i == 0 ? #ff5040 : i == 1 ? #48e090 : i == 2 ? #58a8ff : i == 3 ? #ffd050 : #d070ff;
      paint = mix(paint, #2c1804, smoothstep(1.4, 1.2, length(gem)));
      paint = mix(paint, mix(tone * 0.35, tone, clamp(1.1 - length(gem - vec2(-0.3, 0.35)), 0.0, 1.0)) + (0.7 * smoothstep(0.35, 0.05, length(gem - vec2(-0.3, 0.4)))), ball);
      spark = max(spark, tone * ball);
    }
    shine = spark * 0.28;`,
  darkmagic: /* glsl */`
    // Jim Darkmagic, of the New Hampshire Darkmagics: a swirl of magenta cape, doves, and bolts of pink
    vec2 p = spot + (side.xy * 90.0);
    vec3 swirl = dndNoise(vec3(spot / 34.0, (time * 0.15) + (side.z * 9.0)));
    float fold = sin((dot(spot, vec2(0.21, 0.09))) + (swirl.x * 9.0) - (time * 0.5));
    paint = mix(#3c0830, #d81c78, 0.5 + (0.5 * fold));
    paint = mix(paint, #ff80b8, pow(max(fold, 0.0), 8.0) * 0.55);
    float bolts = 0.0, halo = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), beat = (time * 0.42) + (n * 0.5) + side.y, go = floor(beat), since = fract(beat);
      vec3 own = dndHash(vec3(go, n, side.x * 20.0));
      vec2 at = dndTurn(spot - ((own.xy - 0.5) * dndReach * 1.4), own.z * 6.28);
      float jag = (dndNoise(vec3(at.x / 6.0, floor(time * 12.0), n)).x - 0.5) * 9.0;
      float front = step(at.x, (since * 420.0) - 80.0), there = smoothstep(0.55, 0.25, since) * front;
      bolts = max(bolts, dndLine(at.y - jag, 0.7) * there);
      halo = max(halo, exp(-abs(at.y - jag) / 2.6) * there);
    }
    paint = mix(paint, #ff90e0, halo * 0.8);
    paint = mix(paint, #ffffff, bolts);
    vec3 which;
    vec2 at = dndPlace(p - vec2(time * 5.0, sin(time * 0.7) * 4.0), 31.0, which);
    at.x /= 0.75 + (0.25 * abs(sin((time * 4.6) + (which.x * 9.0))));
    at = dndTurn(at, (which.y - 0.5) * 0.7);
    float dove = dndIcon(@dove, at) * step(0.25, which.z);
    paint = mix(paint, #2c0424, dndIcon(@dove, at + vec2(-0.10, 0.12)) * step(0.25, which.z) * 0.5);
    paint = mix(paint, mix(#d8c8ec, #ffffff, 0.6 + (at.y * 0.5)), dove);
    shine = #ff50c0 * ((halo * 0.45) + (bolts * 0.6)) * (1.0 - dove);`,

  /* ---- Waterdeep: Dragon Heist ---- */
  yawningportal: /* glsl */`
    // The Yawning Portal: looking down the well to Undermountain, as the rope goes down by torchlight
    float r = max(length(spot) / dndReach, 0.05), a = atan(spot.y, spot.x) + (side.x * 6.28);
    float deep = (log(r) * -4.2) + (time * 0.22), course = floor(deep);
    float count = 14.0, brick = (a / 6.2832 * count) + (mod(course, 2.0) * 0.5), at = fract(brick);
    vec3 own = dndHash(vec3(mod(floor(brick), count), course, 6.0));
    float joint = min(min(fract(deep), 1.0 - fract(deep)) * 1.1, min(at, 1.0 - at) * 1.9);
    float rough = dndNoise(vec3(brick * 3.0, deep * 4.0, 2.0)).x;
    vec3 stone = mix(#7c6a58, #d0b898, clamp((own.x * 0.6) + (rough * 0.4), 0.0, 1.0));
    paint = mix(#140e0a, stone, smoothstep(0.03, 0.12, joint));
    float light = 0.0, flames = 0.0;
    for ( int i = 0; i < 3; i++ ) {
      // Torches in brackets, going up past us
      float n = float(i), up = (time * 0.22 / 4.2) + (n / 3.0) + side.y, far = exp(((fract(up) * 2.0) - 1.35) * 1.45), where = (n * 2.6) + (floor(up) * 1.9) + (side.z * 6.0);
      vec2 off = spot - (vec2(cos(where), sin(where)) * far * dndReach);
      float size = 9.0 * far, flick = 0.85 + (0.15 * sin((time * 11.0) + (n * 4.0)) * sin(time * 7.3));
      light += exp(-dot(off, off) / (size * size * 11.0)) * flick;
      float lick = dndNoise(vec3(off.x / (size * 0.22), (off.y / (size * 0.3)) - (time * 4.0), n)).x;
      flames = max(flames, smoothstep(0.55, 0.15, (length(off / vec2(0.7, 1.15)) / (size * 0.42)) - ((lick - 0.5) * 0.7) - 0.25));
    }
    paint *= mix(#3c4058, #ffd090 * 1.45, clamp(light, 0.0, 1.0)) * smoothstep(0.12, 0.95, r);
    paint = mix(paint, mix(#ff7010, #fff0a0, flames), flames);
    shine = (#ff8820 * min(light, 1.0) * 0.10) + (#ff9828 * flames * 0.5);`,
  vaultofdragons: /* glsl */`
    // The Vault of Dragons: half a million gold coins, heaped up, that slip and glint
    paint = #4c2404;
    float glint = 0.0;
    for ( int i = 0; i < 5; i++ ) {
      float n = float(i), size = 17.0;
      vec2 p = spot + (side.xy * 90.0) + (n * vec2(11.3, 6.1));
      p.x += mod(floor(p.y / size), 2.0) * size * 0.5;
      vec2 cell = floor(p / size);
      vec3 own = dndHash(vec3(cell, n + (side.z * 30.0))), more = dndHash(vec3(cell, n + 60.0));
      vec2 at = (p / size) - cell - 0.5 - ((own.xy - 0.5) * 0.12);
      // Each lies at its own tilt, and rocks a little now and then
      float rock = sin((time * 0.8) + (own.z * 40.0)) * 0.05, tilt = mix(0.62, 1.0, more.x) + rock;
      at = dndTurn(at, more.y * 6.28);
      at.y /= tilt;
      float r = length(at) / 0.43, thick = length(vec2(at.x, at.y + (0.10 * (1.2 - tilt)) + 0.03)) / 0.43;
      float soft = 1.6 * dndPixel / (size * 0.43);
      float face = smoothstep(1.0 + soft, 1.0 - soft, r), under = smoothstep(1.0 + soft, 1.0 - soft, thick);
      float light = 0.5 + (0.5 * sin((more.y * 6.28) + (tilt * 4.0) + (time * 0.5) + (dot(spot, vec2(0.02, 0.03)))));
      paint *= 1.0 - (smoothstep(1.30, 0.95, length(at + 0.04) / 0.43) * 0.45);
      paint = mix(paint, #6c3808, under);
      vec3 gold = mix(#b87818, #ffd860, clamp((light * 0.8) + (at.y * 0.5), 0.0, 1.0));
      gold = mix(gold, #8c5410, smoothstep(0.07, 0.03, abs(r - 0.80)) * 0.75);
      dndUnit = size * 0.30;
      gold = mix(gold, #94580c, dndIcon(@dragon-head, at / 0.29) * 0.80);
      gold = mix(gold, #fff4c0, pow(light, 10.0) * 0.65);
      paint = mix(paint, gold, face);
      glint = mix(glint, pow(light, 10.0), face);
    }
    shine = #ffd050 * glint * 0.16;`,
  golorr: /* glsl */`
    // The Stone of Golorr, which is an aboleth, and it knows what you've forgotten
    vec2 p = spot + (side.xy * 90.0);
    vec3 hide = dndCloud(vec3(p / 19.0, 5.0));
    paint = mix(#2c6454, #8cc8a4, smoothstep(0.2, 0.8, hide.x));
    paint = mix(paint, #1c4840, smoothstep(0.62, 0.78, dndCloud(vec3(p / 7.0, 2.0)).x) * 0.45);
    float slick = pow(0.5 + (0.5 * sin((dot(spot, vec2(0.06, 0.09))) + (hide.y * 7.0) - (time * 0.6))), 8.0);
    paint = mix(paint, #d8fce0, slick * 0.40);
    vec3 which;
    vec2 at = dndPlace(p, 40.0, which);
    at = dndTurn(at, (which.x - 0.5) * 1.1);
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i);
      vec2 eye = (at - vec2(0.0, (n - 1.0) * 0.62)) / vec2(0.60, 0.27);
      // They open one after another, look about, then shut
      float when = fract((time * 0.11) + which.y - (n * 0.05)), open = smoothstep(0.0, 0.07, when) * smoothstep(0.86, 0.78, when);
      float lid = abs(eye.y) - ((1.0 - (eye.x * eye.x)) * open), soft = clamp(6.0 * dndPixel / dndUnit, 0.06, 0.35);
      float fold = smoothstep(0.75, 0.0, abs(lid)) * smoothstep(1.2, 0.6, abs(eye.x)) * (0.3 + (0.7 * open));
      float ball = smoothstep(soft, -soft, lid) * step(abs(eye.x), 1.0) * smoothstep(0.02, 0.15, open);
      float look = sin((time * 0.9) + (which.z * 20.0)) * 0.30, iris = length(vec2((eye.x - look) * 2.5, eye.y * 1.0));
      paint = mix(paint, #245848, fold * 0.35);
      vec3 inside = mix(#a0dcb0, #48886c, smoothstep(0.15, 0.85, iris));
      // Nearly the green of the stone, so they're only just there
      inside = mix(mix(#88c0a0, #3c7460, smoothstep(0.15, 0.85, abs(eye.x))), inside, smoothstep(1.02, 0.88, iris));
      inside = mix(inside, #1c4438, smoothstep(0.24, 0.13, abs(eye.x - look) + (abs(eye.y) * 0.10)));
      paint = mix(paint, inside, ball * 0.55);
    }`,

  /* ---- Icewind Dale: Rime of the Frostmaiden ---- */
  auril: /* glsl */`
    // Auril's spell: the aurora she weaves each night on her white roc's back, to keep the sun away
    vec2 at = q - vec2(0.0, dndLow);      // From the middle of the side
    bool square = abs(dndReach - 52.0) < 1.0, five = abs(dndReach - 44.2) < 1.0, coin = dndReach > 80.0, kite = dndLow > 0.5;
    float fine = max(dndPixel / dndReach, 0.010), quiet = smoothstep(0.30, 0.95, length(q * vec2(0.9, 1.0)));
    float since = max(dndSince, 0.0), blaze = dndBest * smoothstep(0.1, 1.0, since), dawn = dndWorst;
    // Clicked, a wave of light runs along the curtains from left to right, and swirls the snow
    float poke = min(dndPoke, 9.0), wind = smoothstep(0.0, 0.5, poke) * smoothstep(4.0, 2.4, poke);
    float wave = exp(-pow((q.x - (poke * 1.7) + 2.3) / 0.42, 2.0)) + (0.55 * exp(-pow((q.x - (poke * 1.7) + 4.0) / 0.34, 2.0)));
    wave *= smoothstep(4.2, 3.2, poke);
    // A clear, black night, with stars
    paint = mix(#0a2c50, #030818, smoothstep(-1.5, 1.2, q.y));
    vec3 own;
    float star = smoothstep(0.09, 0.02, dndSpeck(dndDeep(14.0) / 6.0, own)) * step(0.35, own.z) * (0.55 + (0.45 * sin((time * 1.2) + (own.x * 40.0))));
    paint = mix(paint, #e8f6ff, star * (1.0 - dawn));
    // Three curtains, the far one highest. Each has a bright lower edge, and rises from it in fine rays
    vec3 light = vec3(0.0);
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i), x = q.x + (side.x * 60.0) + (n * 23.0);
      vec3 sway = dndNoise(vec3(x * 0.85, (time * 0.07) + (n * 5.0), side.y * 50.0)), fold = dndNoise(vec3((x * 2.6) + (sway.y * 2.0), (time * 0.12) + n, side.z * 50.0));
      float foot = 0.72 - (n * 0.80) + ((sway.x - 0.5) * 1.25) + ((fold.x - 0.5) * 0.42) + (wave * 0.30), up = q.y - foot;
      float along = (x * 10.0) + (sway.y * 9.0) + (fold.y * 5.0);
      float ray = mix(dndNoise(vec3(along, time * 0.28, n + 9.0)).x, dndNoise(vec3(along * 2.9, time * 0.40, n + 19.0)).y, 0.42);
      ray = smoothstep(0.18, 0.82, ray);
      float tall = mix(0.24, 0.92, ray) * (1.0 + (0.60 * blaze) + (0.9 * wave)), rise = max(up, 0.0);
      // Where a curtain folds back on itself, we look through more of it
      float thick = 0.42 + (1.15 * smoothstep(0.35, 0.80, fold.z)) + (1.5 * wave);
      float veil = smoothstep(-0.075 - fine, 0.045, up) * exp(-rise / tall) * mix(0.30, 1.15, ray);
      float hem = smoothstep(-0.060 - fine, 0.020, up) * exp(-rise * 9.0);
      vec3 tone = mix(#18f088, #20a8f8, smoothstep(0.10, 0.55, rise));
      tone = mix(tone, #8a30f8, smoothstep(0.40, 1.05, rise + (0.35 * (sway.z - 0.5))));
      vec3 part = (tone * veil * 1.15) + (#90ffc8 * hem * 0.55 * mix(0.5, 1.2, ray));
      part += #e84cc0 * exp(-pow((up + 0.03) / 0.075, 2.0)) * 0.17 * mix(0.2, 1.2, ray) * smoothstep(0.30, 0.65, sway.y);
      light += part * thick * (0.72 + (0.14 * n));
    }
    light *= (1.0 + (1.0 * blaze)) * (1.0 - dawn) * mix(0.72, 1.0, quiet);
    light += mix(#10c888, #3070f0, smoothstep(-0.6, 1.2, q.y)) * 0.34 * blaze * smoothstep(-1.5, 0.7, q.y);
    light /= 1.0 + (0.22 * max(light.r, max(light.g, light.b)));
    paint += light;
    // On her lowest the spell breaks, and the sun comes up at last
    float rising = smoothstep(0.1, 1.0, dawn), ground = coin ? -0.95 : (kite ? -1.28 : -1.0);
    vec2 sun = vec2(0.0, ground - 0.55 + (0.50 * rising));
    if ( dawn > 0.0 ) {
      float far = length(q - sun), high = q.y - ground;
      vec3 morning = mix(#f08838, #c05878, smoothstep(0.0, 0.75, high));
      morning = mix(morning, #3c6098, smoothstep(0.45, 1.5, high));
      float cloud = dndCloud(vec3((q.x * 1.1) + (time * 0.03), q.y * 5.0, side.x * 40.0)).x;
      morning = mix(morning, morning * #ffd0b8 * 1.35, smoothstep(0.50, 0.72, cloud) * 0.6);
      float beam = dndNoise(vec3(atan(q.x - sun.x, q.y - sun.y) * 5.0, time * 0.15, 4.0)).x;
      morning += #ffb850 * exp(-far * 1.9) * mix(0.5, 1.3, beam) * rising;
      morning *= mix(vec3(0.46, 0.50, 0.80), vec3(1.0), quiet);
      morning = mix(morning, #fff0b0, smoothstep(0.34 + fine, 0.34 - fine, far) * rising);
      paint = mix(paint, morning, dawn);
    }
    // On her highest, her snowflake grows behind the number, in blue ice
    if ( blaze > 0.0 ) {
      float grown = 1.02 * smoothstep(0.05, 0.95, since), ice = 0.0, lit = 0.0, line = 0.0;
      for ( int i = 0; i < 2; i++ ) {
        float turn = (atan(q.x, q.y) / 1.0471976) + (float(i) * 0.5), arm = (fract(turn + 0.5) - 0.5) * 1.0471976, r = length(q);
        vec2 p = r * vec2(sin(arm), cos(arm));
        float reach = grown * (i == 0 ? 1.0 : 0.74), width = 0.0, x = abs(p.x);
        // A long blade with a spearhead, and two pairs of barbs that sweep outwards
        width = max(0.065 * step(p.y, reach * 0.84), min((reach - p.y) * 0.42, max(p.y - (reach * 0.74), 0.0) * 1.6));
        float blade = smoothstep(fine, -fine, x - width) * step(p.y, reach);
        for ( int j = 0; j < 2; j++ ) {
          float root = reach * (0.40 + (0.21 * float(j))), long_ = reach * (0.30 - (0.05 * float(j)));
          float out_ = (x * 0.80) + ((p.y - root) * 0.60), off = (x * 0.60) - ((p.y - root) * 0.80);
          blade = max(blade, smoothstep(fine, -fine, abs(off) - (0.058 * (1.0 - (out_ / max(long_, 0.01))))) * step(0.0, out_) * step(out_, long_));
        }
        // Each half of an arm catches the light differently, and its ridge is bright
        float facet = (p.x > 0.0 ? 0.35 : 0.95) + (0.25 * sin((floor(turn + 0.5) * 2.1) + (time * 0.9)));
        lit = mix(lit, facet * (i == 0 ? 1.0 : 0.7), blade * (i == 0 ? 1.0 : 1.0 - ice));
        line = max(line, blade * smoothstep(0.018, 0.004, x));
        ice = max(ice, blade);
      }
      vec3 steel = mix(#3a68a8, #d8f4ff, clamp(lit, 0.0, 1.0)) + (#a0ffe0 * 0.25 * light.g);
      paint *= 1.0 - (0.35 * blaze * smoothstep(1.15, 0.3, length(q)));
      paint = mix(paint, mix(steel, #f4feff, line * 0.7), ice * 0.92 * dndBest);
      shine += steel * ice * 0.10 * dndBest;
    }
    // Snow: small soft flakes far off, and a few fine crystals close by
    vec2 blown = vec2((sin((time * 0.5) + (spot.y * 0.05)) * 3.0), time * 2.6);
    for ( int i = 0; i < 2; i++ ) {
      float gust = i == 0 ? 1.0 : wind;      // The wave brings its own, which blows across
      if ( gust <= 0.0 ) continue;
      vec3 which, tiny;
      vec2 drift = spot + (side.yz * 90.0) + blown + (float(i) * vec2((-poke * 26.0) + 40.0, 9.0 * sin((poke * 2.2) + (spot.x * 0.07))));
      vec2 place = dndPlace(drift, i == 0 ? 17.0 : 12.0, which);
      float scale = mix(1.5, 3.2, which.x);
      dndUnit /= scale;
      float flake = dndIcon(@snowflake-2, dndTurn(place * scale, (time * (which.y - 0.5)) + (which.x * 6.0))) * step(i == 0 ? 0.74 : 0.64, which.z);
      vec2 dot_ = dndPlace((drift * 1.0) + vec2(time * 0.8, time * -1.0), 7.0, tiny);
      float soft = smoothstep(0.34, 0.05, length(dot_)) * step(0.80, tiny.z) * 0.55;
      paint = mix(paint, mix(#f0fcff, #ffe8d0, dawn), max(flake * 0.92, soft) * gust * mix(1.0, 0.45, dawn));
    }
    // Fine needles of frost grow in from the edges, and melt at dawn
    float deep = coin ? 1.0 - length(at) : 9.0, run = atan(at.x, at.y) * 1.0, count = coin ? 0.0 : (five ? 5.0 : (square || kite ? 4.0 : 3.0));
    for ( float i = 0.0; i < count; i++ ) {
      float turn = ((i + 0.5) * 6.2832 / count) + (square ? 0.7854 : 0.0), reach = 1.0;
      vec2 out_ = vec2(sin(turn), cos(turn));
      if ( kite ) { bool upper = i < 0.5 || i > 2.5; out_ = (upper ? vec2(0.8990, 0.4381) : vec2(0.4363, -0.8998)) * vec2(i < 1.5 ? 1.0 : -1.0, 1.0); reach = upper ? 1.0 : 2.075; }
      float away = reach - dot(at, out_);
      if ( away < deep ) { deep = away; run = dot(at, vec2(out_.y, -out_.x)) + (i * 5.3); }
    }
    float frost = 0.0, patch_ = dndNoise(vec3(run * 1.7, side.x * 30.0, 2.0)).x;
    for ( float i = 0.0; i < 3.0; i++ ) {
      float many = 7.0 * (1.0 + (i * 1.1)), lean = (mod(i, 2.0) * 1.4) - 0.7, place = (run + (deep * lean)) * many, one = floor(place);
      vec3 own_ = dndHash(vec3(one, i, side.y * 40.0));
      float long_ = (0.06 + (0.20 * own_.x * patch_)) * (1.0 - (0.18 * i)) * (1.0 - dawn) * (1.0 + (0.35 * blaze)), x = abs(place - one - 0.5) / many;
      float needle = smoothstep(fine, -fine, x - (0.016 * (1.0 - (deep / max(long_, 0.001))))) * step(deep, long_);
      // Short barbs along it, as on a feather
      float barb = smoothstep(fine * 1.4, 0.0, abs(fract((deep * 26.0) - (x * 30.0)) - 0.5) / 26.0) * step(x, 0.045 * (1.0 - (deep / max(long_, 0.001)))) * step(deep, long_);
      frost = max(frost, max(needle, barb * 0.7));
    }
    frost = max(frost, 0.55 * smoothstep(0.055, 0.0, deep) * (1.0 - dawn));
    paint = mix(paint, mix(#a8e0f0, #f4ffff, smoothstep(0.15, 0.0, deep)), frost * 0.72);
    shine += (light * 0.22) + (#ffb050 * 0.14 * dawn * exp(-length(q - sun) * 1.5));
    glow = (light * 0.34) + (#ff9838 * 0.20 * dawn * exp(-length(q - sun) * 1.2));`,
  chardalyn: /* glsl */`
    // Chardalyn: black crystal that takes any magic you give it, and Xardorok gave it the wrong kind
    vec2 p = dndTurn(spot + (side.xy * 90.0), 0.55 + (side.z * 0.4));
    vec3 bad = dndCloud((dndDeep(13.0) / 15.0) + vec3(0.0, time * 0.10, side.x * 9.0));
    float pulse = 0.65 + (0.35 * sin((time * 1.3) + (side.y * 9.0)));
    paint = #06040a;
    float cracks = 0.0;
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i), size = 19.0 - (n * 3.5), x = (p.x + (n * 8.0)) / size, column = floor(x);
      vec3 own = dndHash(vec3(column, n, 12.0));
      float long_ = 46.0 + (own.x * 24.0), y = (p.y / long_) + (own.y * 7.0) + (n * 0.4), which = floor(y);
      vec3 more = dndHash(vec3(column, which, n + 40.0));
      float at = (fract(x) - 0.5 - ((more.x - 0.5) * 0.3)) * size, up = fract(y) * long_, down = long_ - up;
      // A long shard, six sided, that comes to a point
      float wide = min(min(up * 0.9, down * 0.38), size * mix(0.26, 0.46, more.y));
      float shard = dndLine(at, max(wide - 0.3, 0.0));
      float facet = at < (-wide * 0.35) ? 0.0 : at < (wide * 0.40) ? 1.0 : 2.0;
      float catching = pow(0.5 + (0.5 * sin((time * 0.7) + (more.z * 30.0) + (facet * 2.1) + (up * 0.05))), 6.0);
      vec3 face = facet < 0.5 ? #342c48 : facet < 1.5 ? #1c1628 : #0c0a14;
      face = mix(face, #a8a0d8, catching * mix(0.75, 0.35, facet / 2.0));
      float inner = smoothstep(0.52, 0.80, bad.x) * pulse;
      face = mix(face, #6830e0, inner * 0.65);
      float edge = max(smoothstep(0.9, 0.2, abs(abs(at) - wide)), smoothstep(0.45, 0.1, min(abs(at + (wide * 0.35)), abs(at - (wide * 0.40)))) * 0.5);
      face = mix(face, #7c70a8, edge * 0.55);
      paint = mix(paint, face, shard);
      cracks = mix(cracks, inner, shard);
    }
    shine = #6828ff * cracks * 0.42;`,
  ythryn: /* glsl */`
    // Ythryn, that fell from the sky: rings of Netherese streets deep under the glacier, and its mythallar, still beating
    vec2 low = spot + dndShift(13.0) + ((side.xy - 0.5) * 16.0);
    float r = length(low), a = atan(low.y, low.x), beat = fract((time * 0.16) + side.z), wave = exp(-abs(r - (beat * 78.0)) / 5.0) * (1.0 - beat);
    float ring = floor(r / 6.4), count = 5.0 + floor(ring * 5.5), block = (a / 6.2832 * count) + (ring * 0.37);
    vec3 own = dndHash(vec3(mod(floor(block), count), ring, 9.0));
    vec2 in_ = vec2(min(fract(block), 1.0 - fract(block)) * r * 6.2832 / count, (0.5 - abs(fract(r / 6.4) - 0.5)) * 6.4);
    float house = smoothstep(0.7, 1.1, min(in_.x, in_.y)) * step(0.12, own.z);
    vec3 city = mix(#08283c, mix(#1c4058, #3c6478, own.x), house);
    float lit = house * step(0.55, own.y) * smoothstep(2.6, 1.6, length(in_ - vec2(2.6, 3.0)));
    city = mix(city, #ffd070, clamp((lit * (0.35 + (wave * 1.4))) + (wave * 0.35), 0.0, 1.0));
    float orb = smoothstep(5.2, 4.4, r);
    city = mix(city, mix(#ffb040, #ffffe0, smoothstep(4.0, 0.0, r)), orb);
    city += #ffb850 * exp(-r / 9.0) * 0.45;
    // The ice over it: clear in places, with cracks and trapped air
    vec3 ice = dndCloud(vec3((spot + (side.xy * 90.0)) / 27.0, 3.0));
    paint = mix(city, mix(#2c98b4, #c8f8ff, ice.y), smoothstep(0.38, 0.78, ice.x) * 0.72);
    paint = mix(paint, #58c0d8, 0.14);
    vec3 pane;
    float crack = dndTiles((spot + (side.yz * 90.0)) / 29.0, pane) * 29.0;
    paint = mix(paint, #e8ffff, smoothstep(0.8, 0.1, crack) * 0.75);
    paint = mix(paint, #c8f4ff, smoothstep(4.0, 0.0, crack) * 0.22);
    shine = #ffb848 * ((lit * (0.10 + (wave * 0.5))) + (orb * 0.45)) * (1.0 - (smoothstep(0.38, 0.78, ice.x) * 0.6));`,

  /* ---- Princes of the Apocalypse ---- */
  blackearth: /* glsl */`
    // The Cult of the Black Earth, whose sign is a triangle: carved slabs, with the earth's light moving in the seams between
    vec2 p = spot + (side.xy * 60.0);
    vec3 ways = vec3(p.y, (p.x * 0.8660) - (p.y * 0.5), (p.x * -0.8660) - (p.y * 0.5)) / 31.0;
    vec3 near = (0.5 - abs(fract(ways) - 0.5)) * 31.0;
    float seam = min(near.x, min(near.y, near.z));
    vec3 own = dndHash(floor(ways) + 20.0);
    float rough = dndCloud(vec3(p / 7.0, own.x * 20.0)).x;
    paint = mix(#17130f, #54483a, (own.x * 0.55) + (rough * 0.45));
    // Each slab's edge is cut at a slant, and some have the sign carved in them
    float cut_ = near.x < min(near.y, near.z) ? 1.45 : near.y < near.z ? 0.95 : 0.65;
    paint *= mix(cut_, 1.0, smoothstep(3.2, 4.0, seam));
    paint = mix(paint, #0c0906, dndLine(seam - 6.5, 0.45) * step(0.40, own.y) * 0.8);
    float light = smoothstep(0.40, 0.75, dndCloud(vec3(p / 32.0, time * 0.10)).x);
    float vein = smoothstep(1.7, 0.7, seam);
    paint = mix(paint, mix(#7c4a14, #ffb040, light), vein);
    shine = #ff9020 * light * ((vein * 0.55) + (exp(-seam * 0.45) * 0.10));`,
  crushingwave: /* glsl */`
    // The Cult of the Crushing Wave: row upon row, surging and drawing back
    float x = spot.x + (side.x * 90.0);
    paint = #0a3048;
    for ( int i = 0; i < 3; i++ ) {
      float row = floor(spot.y / 18.0) + 2.0 - float(i), odd = mod(row, 2.0);
      float surge = sin((time * 0.7) + (row * 1.3)), u = ((x + (surge * 8.0)) / 11.5) + (odd * 1.5708) + (time * 0.12);
      // Each crest leans the way it's going
      float lean = u + (0.45 * (1.0 - abs(sin(u))));
      float crest = (1.0 - abs(sin(lean))) * (8.5 + (2.0 * surge));
      float under = (row * 18.0) + crest - 3.0 - spot.y;
      float wet = smoothstep(-0.35, 0.35, under);
      vec3 water = mix(#2f93a8, #07304c, smoothstep(0.0, 18.0, under));
      water = mix(water, #0f5878, odd * 0.35);
      water = mix(water, #7cd0d4, max(dndLine(under - 4.0, 0.35), dndLine(under - 6.6, 0.25)) * 0.55);
      water = mix(water, #e4fbf8, smoothstep(1.5 + (crest * 0.18), 0.9 + (crest * 0.12), under));
      paint = mix(paint, water, wet);
    }
    shine = paint * 0.06;`,
  howlinghatred: /* glsl */`
    // The Cult of the Howling Hatred, whose sign is a whirlwind: its funnel turning behind each number, in a pale sky
    vec3 sky = dndCloud(vec3((spot.x / 34.0) - (time * 0.16), spot.y / 11.0, side.x * 9.0));
    paint = mix(#5c809c, #9cbcd0, smoothstep(0.25, 0.75, sky.x));
    float high = (spot.y / dndReach) + 1.0, sway = sin((time * 0.6) + (high * 1.8) + (side.y * 6.0)) * 0.09 * dndReach;
    float wide = dndReach * (0.12 + (0.66 * high * (0.45 + (0.55 * high))));
    float across = (spot.x - sway) / max(wide, 1.0), in_ = smoothstep(1.0, 0.92, abs(across)) * smoothstep(-0.02, 0.06, high);
    // Bands that wind round it, dipping towards us in front, with wind running along them
    float round_ = asin(clamp(across, -0.999, 0.999)), dip = cos(round_) * 0.16;
    float band = fract(((high + dip) * 3.4) + (round_ * 0.16) - (time * 0.10));
    float wind = dndNoise(vec3((round_ * 1.8) - (time * 1.2), (high + dip) * 9.0, side.z * 9.0)).x;
    vec3 body = mix(#c4d8e4, #ffffff, smoothstep(0.2, 0.7, wind));
    body = mix(body, #6c90ac, smoothstep(0.62, 0.92, band) * smoothstep(1.0, 0.97, band) * 0.75);
    body *= mix(1.0, 0.74, across * across * across * across);
    paint = mix(paint, #44647e, smoothstep(1.22, 1.0, abs(across)) * smoothstep(-0.02, 0.10, high) * 0.45);
    paint = mix(paint, body, in_);
    // Feathers of cloud torn off it
    paint = mix(paint, #dcecf4, smoothstep(0.60, 0.80, sky.y) * (1.0 - in_) * 0.6);`,
  eternalflame: /* glsl */`
    // The Cult of the Eternal Flame, whose sign is a brazier: an iron bowl under each number, always burning
    float bowl = (-0.66 * dndReach) + (spot.x * spot.x * 0.30 / dndReach), up = (spot.y - bowl) / dndReach;
    // Tongues that rise and narrow, one behind the other
    float heat = 0.0, white = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), size = mix(17.0, 11.0, n);
      float bend = (dndNoise(vec3(spot.x / 26.0, (spot.y / 24.0) - (time * 0.8), (n * 7.0) + (side.x * 9.0))).x - 0.5) * 20.0 * max(up, 0.0);
      float tongue = ((spot.x + bend) / size) + (n * 0.5) + side.y;
      float tall = mix(1.9, 1.15, n) * (0.65 + (0.55 * dndNoise(vec3(floor(tongue) * 3.7, time * 0.8, n + 3.0)).x));
      float thin = abs(fract(tongue) - 0.5) * 2.0;
      float body = smoothstep(0.0, 0.35, 1.0 - (up / tall) - (thin * thin * 0.75));
      heat = max(heat, body * mix(0.62, 1.0, n));
      white = max(white, smoothstep(0.35, 0.9, 1.0 - (up / (tall * 0.62)) - (thin * thin)) * n);
    }
    paint = mix(#240806, #7c1c08, smoothstep(1.9, 0.0, up));
    paint = mix(paint, #c43c08, smoothstep(0.05, 0.60, heat));
    paint = mix(paint, #ee7414, smoothstep(0.65, 1.0, heat));
    paint = mix(paint, #ffcc58, white * 0.85);
    float iron = smoothstep(0.35, -0.35, spot.y - bowl);
    vec3 metal = mix(#0e0c0e, #3c3438, dndNoise(vec3(spot / 5.0, 3.0)).x);
    paint = mix(paint, metal, iron);
    float lip = dndLine(spot.y - bowl + 0.9, 1.0);
    paint = mix(paint, #a8642c, lip);
    float hot = smoothstep(0.35, 0.95, heat) * (1.0 - iron);
    shine = (#ff5c10 * hot * 0.28) + (#ffb040 * white * (1.0 - iron) * 0.30);
    rim = #ff7820;
    glow = #ff5810 * ((hot * 0.14) + (white * (1.0 - iron) * 0.20));`,

  /* ---- Out of the Abyss ---- */
  neverlight: /* glsl */`
    // Neverlight Grove: great mushrooms that give the only light there is, and spores drifting up between them
    vec3 dark = dndCloud(vec3(spot / 24.0, (time * 0.05) + (side.x * 9.0)));
    paint = mix(#0a0820, #2c1450, smoothstep(0.25, 0.80, dark.x));
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i);
      vec3 which;
      vec2 at = dndPlace(spot + (side.xy * 90.0) + (n * 13.0), mix(23.0, 41.0, n), which);
      at = dndTurn(at, (which.x - 0.5) * 0.35);
      float breath = 0.65 + (0.35 * sin((time * 0.7) + (which.y * 6.2832)));
      vec3 tone = which.z < 0.45 ? #28c8c0 : which.z < 0.75 ? #b848d8 : #5c7cf0;
      vec2 dome = vec2(at.x / 0.86, (at.y - 0.05) / 0.72);
      float soft = 1.5 * dndPixel / dndUnit, cap = smoothstep(1.0 + soft, 1.0 - soft, length(dome)) * smoothstep(-soft, soft, at.y - 0.05 + (0.16 * dome.x * dome.x));
      float stem = smoothstep(soft, -soft, abs(at.x - (0.08 * sin(at.y * 3.0))) - 0.13 - (0.05 * at.y * at.y)) * step(-0.92, at.y) * step(at.y, 0.10);
      float under = exp(-abs(at.y + 0.02) * 5.0) * smoothstep(0.85, 0.3, abs(at.x)) * step(at.y, 0.10);
      float far = mix(0.32, 1.0, n);
      paint = mix(paint, mix(#38285c, tone, 0.45 + (under * 0.5)) * far, stem);
      vec3 skin = tone * mix(0.30, 0.85, smoothstep(0.2, 1.0, length(dome - vec2(-0.1, 0.1))));
      float dots = smoothstep(0.20, 0.12, length(vec2(abs(dome.x) - 0.42, dome.y - 0.42))) + smoothstep(0.20, 0.12, length(dome - vec2(0.0, 0.74)));
      skin = mix(skin, mix(tone, #ffffff, 0.45), dots * 0.8);
      paint = mix(paint, skin * far, cap);
      float light = ((cap * 0.35) + (under * 0.55) + (dots * cap * 0.4)) * breath * far;
      shine += tone * light * 0.55;
      glow = glow + (tone * light * 0.30);
    }
    vec3 own;
    float spore = smoothstep(0.13, 0.03, dndSpeck((dndDeep(6.0) - (dndUp * time * 2.2)) / 11.0, own)) * step(0.35, own.x);
    paint = mix(paint, #d8fff0, spore * 0.85);
    shine += #90ffe0 * spore * 0.5;
    glow = glow + (#60f0d0 * spore * 0.3);`
};
